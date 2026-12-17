import { verifyEvents } from "@ag-ui/client";
import { EventType } from "@ag-ui/core";
import { EventSchemas } from "@ag-ui/core/schemas";
import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";
import { from, lastValueFrom, toArray } from "rxjs";
import { describe, expect, it } from "vitest";
import { toAgUiEvents } from "./chat.ag-ui.js";
import { initialStreamState, processStreamEvent } from "./chat.stream.js";

const at = { timestamp: "2026-01-01T00:00:00Z" };
const run = { threadId: "t", runId: "r" };

const translate = async (events: ChatStreamEvent[]) => {
  const out = [];
  for await (const e of toAgUiEvents(
    // eslint-disable-next-line @typescript-eslint/require-await
    (async function* () {
      yield* events;
    })(),
    run,
  )) {
    out.push(EventSchemas.parse(e));
  }
  return out;
};

describe("toAgUiEvents", () => {
  it("produces a sequence the AG-UI client accepts", async () => {
    const [failed] = processStreamEvent(
      {
        event: "on_tool_error",
        name: "load_skill",
        run_id: "tool-1",
        data: { error: new Error("boom") },
      },
      initialStreamState(),
      "m",
    );
    const events = await translate([
      { ...at, type: "message_start", message_id: "m" },
      { ...at, type: "content_delta", content: "Looking" },
      {
        ...at,
        type: "tool_call_start",
        tool_call: { id: "tool-1", name: "load_skill", arguments: "{}" },
      },
      ...failed,
      { ...at, type: "content_delta", content: "Done" },
      { ...at, type: "message_end" },
    ]);

    // throws on an out-of-order event
    await lastValueFrom(from(events).pipe(verifyEvents(false), toArray()));
    expect(events).toContainEqual(
      expect.objectContaining({ content: "ERROR: boom" }),
    );
    expect(events.at(-1)?.type).toBe("RUN_FINISHED");
  });

  it("gives text after a tool call its own message id", async () => {
    const events = await translate([
      { ...at, type: "message_start", message_id: "m" },
      { ...at, type: "content_delta", content: "Looking" },
      {
        ...at,
        type: "tool_call_start",
        tool_call: { id: "t1", name: "load_skill", arguments: "{}" },
      },
      { ...at, type: "content_delta", content: "Done" },
      { ...at, type: "message_end" },
    ]);

    await lastValueFrom(from(events).pipe(verifyEvents(false), toArray()));
    expect(
      events.flatMap((e) =>
        e.type === EventType.TEXT_MESSAGE_CONTENT ? [e.messageId] : [],
      ),
    ).toEqual(["m", "m-text-1"]);
  });

  it("carries thinking, provider and token usage", async () => {
    const usedProvider = { provider: "openai" as const, model: "m1" };
    const usage = { total_tokens: 12 };
    const events = await translate([
      { ...at, type: "message_start", message_id: "m", usedProvider },
      { ...at, type: "content_delta", content: "Hmm", thinking: true },
      { ...at, type: "content_delta", content: "Yes" },
      { ...at, type: "message_end", usage },
    ]);

    await lastValueFrom(from(events).pipe(verifyEvents(false), toArray()));
    expect(events).toContainEqual(
      expect.objectContaining({
        type: "REASONING_MESSAGE_CONTENT",
        delta: "Hmm",
      }),
    );
    expect(events).toContainEqual(
      expect.objectContaining({ name: "chat-meta", value: { usage } }),
    );
  });

  it("ends the run on error", async () => {
    const events = await translate([{ ...at, type: "error", error: "down" }]);
    expect(events.map((e) => e.type)).toEqual(["RUN_STARTED", "RUN_ERROR"]);
  });
});
