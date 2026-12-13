import { AIMessage, createMiddleware } from "langchain";

const MAX_RETRIES = 2;

/** Thrown by @langchain/core when a model stream yields no chunk at all. */
const EMPTY_STREAM_ERROR = "Received empty response from chat model call.";

/** A reply with nothing in it: no text, reasoning or tool call. */
export const isEmptyReply = (reply: unknown): boolean =>
  AIMessage.isInstance(reply) &&
  reply.content.length === 0 &&
  !reply.tool_calls?.length &&
  !reply.invalid_tool_calls?.length &&
  !reply.additional_kwargs.reasoning_content;

/**
 * OpenAI-compatible backends occasionally answer with no choices. The fetch
 * level retry only sees JSON responses, so cover streamed replies here.
 * Retrying is safe: an empty reply has shown nothing to the user.
 */
export const retryEmptyReplyMiddleware = createMiddleware({
  name: "retryEmptyReply",
  wrapModelCall: async (request, handler) => {
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const reply = await handler(request);
        if (!isEmptyReply(reply)) return reply;
      } catch (error) {
        if ((error as Error)?.message !== EMPTY_STREAM_ERROR) throw error;
      }
    }
    return handler(request);
  },
});
