import { AIMessage } from "langchain";
import { describe, expect, it, vi } from "vitest";
import { retryEmptyReplyMiddleware } from "./retryEmptyReply.js";

const run = (handler: ReturnType<typeof vi.fn>) =>
  (
    retryEmptyReplyMiddleware.wrapModelCall as unknown as (
      request: unknown,
      handler: unknown,
    ) => Promise<AIMessage>
  )({}, handler);

describe("retryEmptyReplyMiddleware", () => {
  it("retries an empty stream and an empty reply", async () => {
    const handler = vi
      .fn()
      .mockRejectedValueOnce(
        new Error("Received empty response from chat model call."),
      )
      .mockResolvedValueOnce(new AIMessage(""))
      .mockResolvedValueOnce(new AIMessage("ok"));

    expect((await run(handler)).content).toBe("ok");
    expect(handler).toHaveBeenCalledTimes(3);
  });

  it("does not retry tool calls or other errors", async () => {
    const toolCall = vi.fn().mockResolvedValue(
      new AIMessage({
        content: "",
        tool_calls: [{ id: "c1", name: "t", args: {} }],
      }),
    );
    await run(toolCall);
    expect(toolCall).toHaveBeenCalledTimes(1);

    const failing = vi.fn().mockRejectedValue(new Error("boom"));
    await expect(run(failing)).rejects.toThrow("boom");
    expect(failing).toHaveBeenCalledTimes(1);
  });
});
