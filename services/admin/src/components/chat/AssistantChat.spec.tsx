// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AssistantChat } from "./AssistantChat.js";

// jsdom lacks these; assistant-ui's viewport uses them
class NoopObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

type Event = Record<string, unknown>;

const deleted: string[] = [];

/** A fake SSE endpoint; `open` leaves the run unfinished until aborted */
const serve = (
  runs: { events: Event[]; open?: boolean; cut?: boolean }[],
  stored: Event[] = [],
  listed: Event[] = [],
) => {
  deleted.length = 0;
  const requests: {
    body: {
      threadId: string;
      runId: string;
      messages: { id: string }[];
      forwardedProps: Record<string, unknown>;
    };
    signal: AbortSignal;
  }[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string, init: RequestInit) => {
      if (init.method === "DELETE") {
        deleted.push(url);
        return Promise.resolve(Response.json({}));
      }
      if (url.includes("/conversations?") || url.endsWith("/conversations")) {
        return Promise.resolve(Response.json({ total: 1, data: listed }));
      }
      if (url.endsWith("/compact")) {
        return Promise.resolve(
          Response.json({
            data: { new_conversation_id: "compacted", summary: "the gist" },
          }),
        );
      }
      if (url.endsWith("/providers")) {
        const provider = {
          name: "openai",
          description: "",
          available: true,
          models: ["m1"],
          defaultModel: "m1",
        };
        return Promise.resolve(Response.json({ providers: [provider] }));
      }
      if (url.includes("/conversations/")) {
        return Promise.resolve(Response.json({ data: { messages: stored } }));
      }
      const body = JSON.parse(init.body as string);
      const signal = init.signal!;
      const { events, open, cut } = runs[requests.length];
      requests.push({ body, signal });
      const ids = { threadId: body.threadId, runId: body.runId };
      const all = [
        { type: "RUN_STARTED", ...ids },
        ...events,
        ...(open || cut ? [] : [{ type: "RUN_FINISHED", ...ids }]),
      ];
      return Promise.resolve(
        new Response(
          new ReadableStream({
            start(c) {
              for (const e of all) {
                c.enqueue(
                  new TextEncoder().encode(`data: ${JSON.stringify(e)}\n\n`),
                );
              }
              if (!open) return c.close();
              signal.addEventListener("abort", () =>
                c.error(new DOMException("aborted", "AbortError")),
              );
            },
          }),
          { headers: { "Content-Type": "text/event-stream" } },
        ),
      );
    }),
  );
  return requests;
};

const toolStart = [
  {
    type: "TOOL_CALL_START",
    toolCallId: "t1",
    toolCallName: "load_skill",
    parentMessageId: "m1",
  },
  { type: "TOOL_CALL_ARGS", toolCallId: "t1", delta: '{"skill_name":"x"}' },
  { type: "TOOL_CALL_END", toolCallId: "t1" },
];

const text = (delta: string, messageId = "m1") => [
  { type: "TEXT_MESSAGE_START", messageId, role: "assistant" },
  { type: "TEXT_MESSAGE_CONTENT", messageId, delta },
  { type: "TEXT_MESSAGE_END", messageId },
];

const renderChat = (path = "/assistant-chat") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AssistantChat />
    </MemoryRouter>,
  );

const send = async (message: string) => {
  await userEvent.type(screen.getByLabelText("Message"), message);
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
};

describe("AssistantChat", () => {
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", NoopObserver);
    Element.prototype.scrollTo = () => {};
    Element.prototype.scrollIntoView = () => {};
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows a failed tool and the streamed reply", async () => {
    serve([
      {
        events: [
          ...toolStart,
          {
            type: "TOOL_CALL_RESULT",
            messageId: "r1",
            toolCallId: "t1",
            content: "ERROR: boom",
            role: "tool",
          },
          ...text("the **reply**"),
        ],
      },
    ]);
    renderChat();
    await send("hi");

    // the shared tool view labels an expanded failure "Error"
    await userEvent.click(await screen.findByText("load_skill"));
    await screen.findByText("ERROR: boom");
    // markdown is rendered, not shown as source
    expect((await screen.findByText("reply")).tagName).toBe("STRONG");
  });

  it("keeps text from after a tool call below it", async () => {
    serve([
      {
        events: [
          ...text("before"),
          ...toolStart,
          ...text("after", "m1-text-1"),
        ],
      },
    ]);
    renderChat();
    await send("hi");

    const tool = await screen.findByText("load_skill");
    const follows = Node.DOCUMENT_POSITION_FOLLOWING;
    const after = await screen.findByText("after");
    expect(screen.getByText("before").compareDocumentPosition(tool)).toBe(
      follows,
    );
    expect(tool.compareDocumentPosition(after)).toBe(follows);
  });

  it("stops a running turn and continues the same thread", async () => {
    const requests = serve([
      { events: toolStart, open: true },
      { events: text("resumed", "m2") },
    ]);
    renderChat();
    await send("hi");

    await screen.findByText("Running…");
    await userEvent.click(screen.getByRole("button", { name: "Stop" }));
    await waitFor(() => expect(requests[0].signal.aborted).toBe(true));
    await screen.findByText("Stopped");
    expect(screen.queryByText(/connection to the agent was lost/)).toBeNull();

    await send("continue");
    await screen.findByText("resumed");
    expect(requests[1].body.threadId).toBe(requests[0].body.threadId);
  });

  it("shows a run error", async () => {
    serve([
      {
        events: [{ type: "RUN_ERROR", message: "remote failed" }],
        open: false,
      },
    ]);
    renderChat();
    await send("hi");

    await screen.findByText(/remote failed/);
  });

  it("shows the tool-loop guardrail message and resumes on continue", async () => {
    // The gateway's loop guard stops a repetitive tool turn with this
    // message (HOM-2023); the user must see it and "continue" must
    // resume the same thread instead of starting over.
    const guardrail =
      'Stopped early: the agent called the "api_find_actors" tool 3 times ' +
      "with (near-)identical arguments without making progress. Its progress " +
      'so far is kept — reply "continue" to resume, or narrow the request.';
    const requests = serve([
      { events: [{ type: "RUN_ERROR", message: guardrail }], open: false },
      { events: text("resumed", "m2") },
    ]);
    renderChat();
    await send("hi");

    await screen.findByText(/api_find_actors/);
    await send("continue");
    await screen.findByText("resumed");
    expect(requests[1].body.threadId).toBe(requests[0].body.threadId);
  });

  it("says when the connection is lost before the reply ends", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    serve([
      { events: text("half"), cut: true },
      { events: text("half again"), cut: true },
      { events: text("third try"), cut: true },
    ]);
    renderChat();
    await send("hi");

    // two automatic resumes (1s, then 3s backoff), then the message
    await vi.advanceTimersByTimeAsync(10_000);
    await screen.findByText(/connection to the agent was lost/);
    vi.useRealTimers();
  });

  it("resumes a dropped run on the same thread without user action", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const requests = serve([
      { events: text("half"), cut: true },
      { events: text("the rest", "m2") },
    ]);
    renderChat();
    await send("hi");

    await vi.advanceTimersByTimeAsync(1_000);
    await screen.findByText("the rest");
    expect(requests[1].body.threadId).toBe(requests[0].body.threadId);
    expect(screen.queryByText(/connection to the agent was lost/)).toBeNull();
    vi.useRealTimers();
  });

  it("gives up on a silent run", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const requests = serve([{ events: toolStart, open: true }]);
    renderChat();
    await send("hi");
    await screen.findByText("Running…");

    await vi.advanceTimersByTimeAsync(331_000);
    await screen.findByText(/Stream timeout/);
    expect(requests[0].signal.aborted).toBe(true);
    vi.useRealTimers();
  });

  it("loads the saved conversation and keeps its thread", async () => {
    localStorage.setItem("assistant-chat-thread", "saved-thread");
    const timestamp = "2026-01-01T00:00:00.000Z";
    const requests = serve(
      [{ events: text("again", "m2") }],
      [
        { id: "u1", role: "user", content: "old question", timestamp },
        {
          id: "a1",
          role: "assistant",
          content: "old answer",
          timestamp,
          tool_calls: [
            {
              id: "t1",
              type: "function",
              function: { name: "load_skill", arguments: "{}" },
              result: "ok",
            },
          ],
        },
      ],
    );
    renderChat();

    await screen.findByText("old question");
    await screen.findByText("old answer");
    await screen.findByText("load_skill");
    await send("more");
    await screen.findByText("again");
    expect(requests[0].body.threadId).toBe("saved-thread");
  });

  it("retries the latest reply under the same user message", async () => {
    const requests = serve([
      { events: text("first") },
      { events: text("second", "m2") },
    ]);
    renderChat();
    await send("hi");
    await screen.findByText("first");

    await userEvent.click(
      await screen.findByRole("button", { name: "Regenerate" }),
    );
    await screen.findByText("second");
    expect(screen.queryByText("first")).toBeNull();
    expect(requests[1].body.messages.at(-1)!.id).toBe(
      requests[0].body.messages.at(-1)!.id,
    );
  });

  it("starts a new thread on New chat", async () => {
    const requests = serve([{ events: text("one") }, { events: text("two") }]);
    renderChat();
    await send("hi");
    await screen.findByText("one");

    await userEvent.click(
      screen.getByRole("button", { name: "New conversation" }),
    );
    await send("hello");
    await screen.findByText("two");
    expect(requests[1].body.threadId).not.toBe(requests[0].body.threadId);
  });

  it("sends the chosen model and page context with a run", async () => {
    localStorage.setItem(
      "chat:settings",
      JSON.stringify({ provider: "openai", model: "m1" }),
    );
    const requests = serve([
      { events: text("one") },
      { events: text("two", "m2") },
    ]);
    renderChat("/actors/abc");
    const link = { resource: "actors", recordId: "abc", action: "edit" };

    await send("hi");
    await screen.findByText("one");
    expect(requests[0].body.forwardedProps).toEqual({
      aiConfig: { provider: "openai", model: "m1" },
      resource_link: link,
    });

    await userEvent.click(screen.getByTitle("Enable Context"));
    await send("again");
    await screen.findByText("two");
    expect(requests[1].body.forwardedProps.resource_context).toEqual(link);
  });

  it("shows thinking, the used provider and token usage", async () => {
    serve([
      {
        events: [
          {
            type: "CUSTOM",
            name: "chat-meta",
            value: {
              usedProvider: { provider: "openai", model: "served-model" },
              usage: { total_tokens: 42 },
            },
          },
          { type: "REASONING_START", messageId: "k" },
          {
            type: "REASONING_MESSAGE_START",
            messageId: "k",
            role: "reasoning",
          },
          {
            type: "REASONING_MESSAGE_CONTENT",
            messageId: "k",
            delta: "pondering",
          },
          { type: "REASONING_MESSAGE_END", messageId: "k" },
          { type: "REASONING_END", messageId: "k" },
          ...text("answer"),
        ],
      },
    ]);
    renderChat();
    await send("hi");

    await screen.findByText("answer");
    await screen.findByText("pondering");
    await screen.findByText(/42 tokens/);
    await screen.findByText(/served-model/);
  });

  it("opens and deletes a past conversation", async () => {
    serve(
      [],
      [],
      [
        {
          id: "past",
          created_at: "2026-01-01T00:00:00.000Z",
          updated_at: "2026-01-01T00:00:00.000Z",
          messages: [{ role: "user", content: "old topic" }],
        },
      ],
    );
    renderChat();

    await userEvent.click(screen.getByTitle("History"));
    const item = await screen.findByRole("menuitem", { name: /old topic/i });
    await userEvent.click(item);
    expect(localStorage.getItem("assistant-chat-thread")).toBe("past");

    await userEvent.click(await screen.findByTitle("History"));
    const deleteButton = screen.getByRole("button", {
      name: /^Delete conversation/,
    });
    await userEvent.click(deleteButton);
    await waitFor(() => expect(deleted[0]).toMatch(/conversations\/past$/));
    await waitFor(() =>
      expect(localStorage.getItem("assistant-chat-thread")).not.toBe("past"),
    );
  });

  it("compacts into a new thread", async () => {
    const requests = serve([{ events: text("one") }, { events: text("two") }]);
    renderChat();
    await send("hi");
    await screen.findByText("one");

    await userEvent.click(await screen.findByTitle(/Compact conversation/));
    await screen.findByText(/the gist/);
    await send("more");
    await screen.findByText("two");
    expect(requests[1].body.threadId).toBe("compacted");
  });

  it("compacts by itself on a context limit error", async () => {
    localStorage.setItem("chat:settings", '{"autoCompact":true}');
    serve([
      {
        events: [{ type: "RUN_ERROR", message: "context length exceeded" }],
        open: false,
      },
    ]);
    renderChat();
    await send("hi");

    await screen.findByText(/the gist/);
  });
});
