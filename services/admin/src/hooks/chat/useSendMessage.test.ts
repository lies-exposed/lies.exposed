import type { ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";
import { act, renderHook } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { INITIAL_STATE, type StreamingChatState } from "./types.js";
import { useSendMessage } from "./useSendMessage.js";

vi.mock("@liexp/ui/lib/client/api.js", () => ({
  getAuthFromLocalStorage: vi.fn(() => "mock-token"),
}));
vi.mock("./reportChatError.js", () => ({
  reportChatClientError: vi.fn(),
  reportChatStreamError: vi.fn(),
}));

const event = (e: Partial<ChatStreamEvent>): string =>
  `data: ${JSON.stringify({ timestamp: "2026-01-01T00:00:00Z", ...e })}\n\n`;

const start = event({
  type: "message_start",
  message_id: "m1",
  conversation_id: "conv-1",
});
const delta = event({ type: "content_delta", content: "partial" });

const send = async (chunks: string[], breakStream = false) => {
  const encoder = new TextEncoder();
  const queue = [...chunks];
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      const next = queue.shift();
      if (next !== undefined) controller.enqueue(encoder.encode(next));
      else if (breakStream) controller.error(new TypeError("network error"));
      else controller.close();
    },
  });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(body)));

  const { result } = renderHook(() => {
    const [state, setState] = useState<StreamingChatState>(INITIAL_STATE);
    const { sendMessage } = useSendMessage({
      proxyUrl: "/stream",
      baseUrl: "http://localhost",
      autoCompactRef: { current: false },
      setState,
    });
    return { state, sendMessage };
  });
  await act(() =>
    result.current.sendMessage({ message: "hi", conversation_id: null }),
  );
  return result.current.state;
};

describe("useSendMessage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("keeps the server conversation id so the chat can continue", async () => {
    const state = await send([
      start,
      event({ type: "message_end", content: "done" }),
    ]);

    expect(state.conversationId).toBe("conv-1");
    expect(state.error).toBeNull();
  });

  it.each([
    ["ends early", false],
    ["breaks", true],
  ])("shows an error when the stream %s", async (_, breakStream) => {
    const state = await send([start, delta], breakStream);

    expect(state.error).toContain("lost");
    expect(state.isLoading).toBe(false);
    expect(state.conversationId).toBe("conv-1");
    expect(state.streamingContent).toBe("");
    expect(state.messages.at(-1)?.content).toBe("partial");
  });

  it("keeps the partial reply when the agent reports an error", async () => {
    const state = await send([
      start,
      delta,
      event({ type: "error", error: "remote down" }),
    ]);

    expect(state.error).toBe("remote down");
    expect(state.messages.at(-1)?.content).toBe("partial");
  });
});
