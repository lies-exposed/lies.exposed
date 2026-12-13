import { type BaseMessage } from "@langchain/core/messages";
import { AIMessage, createMiddleware, ToolMessage } from "langchain";

export const INTERRUPTED_TOOL_RESULT =
  "Error: this tool call was interrupted before returning a result. Call it again if the result is still needed.";

/**
 * A turn stopped mid-tool (loop detection, step budget, crash, disconnect)
 * leaves an AI message whose `tool_calls` have no result in the thread.
 * Providers reject such a history, so answer each of them with an error
 * result right after the message that made the call.
 */
export const repairDanglingToolCalls = (
  messages: BaseMessage[],
): BaseMessage[] => {
  const answered = new Set(
    messages.flatMap((m) =>
      ToolMessage.isInstance(m) ? [m.tool_call_id] : [],
    ),
  );
  return messages.flatMap((m) => {
    if (!AIMessage.isInstance(m)) return [m];
    const missing = (m.tool_calls ?? []).flatMap((c) =>
      c.id && !answered.has(c.id)
        ? [
            new ToolMessage({
              tool_call_id: c.id,
              name: c.name,
              content: INTERRUPTED_TOOL_RESULT,
              status: "error",
            }),
          ]
        : [],
    );
    return [m, ...missing];
  });
};

export const repairToolCallsMiddleware = createMiddleware({
  name: "repairDanglingToolCalls",
  wrapModelCall: (request, handler) =>
    handler({
      ...request,
      messages: repairDanglingToolCalls(request.messages),
    }),
});
