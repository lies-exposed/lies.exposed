import { Sentry } from "@liexp/backend/lib/providers/sentry.provider.js";
import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";
import { type AgentContext } from "../../context/context.type.js";
import { isAbortLikeError } from "./chat.tool-loop.js";

export interface ChatErrorMeta {
  conversationId?: string | null;
  agentType?: string | null;
  provider?: string | null;
  model?: string | null;
  messageLength?: number;
}

/**
 * Extract a machine-readable code from an unknown error. LangChain errors
 * carry `lc_error_code` (e.g. MESSAGE_COERCION_FAILURE). MCP transport/session
 * failures carry our own typed `error_code` (e.g. MCP_TOOLS_UNAVAILABLE, set by
 * AgentMCPError/toMcpFailure in @liexp/backend) so Bugsink fingerprints the
 * outage separately instead of lumping it under UNKNOWN (HOM-1599). Provider
 * SDK errors (e.g. the OpenAI SDK's APIError) carry the provider's own code as
 * `code` — the gateway's loop guard reports AGENT_TOOL_LOOP there (HOM-2030).
 */
export const getErrorCode = (error: unknown): string => {
  const tagged = (error as { error_code?: unknown } | null)?.error_code;
  if (typeof tagged === "string" && tagged.length > 0) return tagged;
  const code = (error as { lc_error_code?: unknown } | null)?.lc_error_code;
  if (typeof code === "string" && code.length > 0) return code;
  const providerCode = (error as { code?: unknown } | null)?.code;
  if (typeof providerCode === "string" && providerCode.length > 0)
    return providerCode;
  // Abort-like errors (DOMException "The operation was aborted.", ADMIN-9)
  // get a typed code so Bugsink fingerprints them apart from generic errors.
  return isAbortLikeError(error) ? "ABORTED" : "UNKNOWN";
};

const getErrorName = (error: unknown): string =>
  error instanceof Error ? error.name : typeof error;

/**
 * LangGraph aborts a run with `GraphRecursionError` (lc_error_code
 * GRAPH_RECURSION_LIMIT) when the agent loop exceeds `recursionLimit` steps —
 * i.e. the model kept calling tools without ever producing a final answer.
 */
const isRecursionLimitError = (error: unknown): boolean =>
  getErrorCode(error) === "GRAPH_RECURSION_LIMIT" ||
  getErrorName(error) === "GraphRecursionError";

const RECURSION_LIMIT_MESSAGE =
  "The agent reached its step limit before producing an answer (it kept calling tools). " +
  'Its progress so far is kept — reply "continue" to resume, or narrow the request.';

/**
 * The gateway's loop guard (localai-gateway `loopGuardService`,
 * PROXY_LOOP_GUARD_ENABLED / PROXY_LOOP_MODE) stops a turn when the model
 * keeps calling the same tool with near-identical arguments. It reports the
 * stop as a provider error coded `AGENT_TOOL_LOOP` (older builds:
 * `TOOL_LOOP`), which arrives here as the error code; a bare provider error
 * carrying only the message is possible too — match the code first, then the
 * message (HOM-2029 / HOM-2030 / HOM-2031). The message match is
 * case/separator tolerant ("AGENT_TOOL_LOOP", "tool loop", "loop guard", …)
 * and works on any error carrying a message string, not just Error instances.
 */
const TOOL_LOOP_CODES = new Set(["AGENT_TOOL_LOOP", "TOOL_LOOP"]);

const isToolLoopError = (error: unknown): boolean => {
  if (TOOL_LOOP_CODES.has(getErrorCode(error))) return true;
  const message = (error as { message?: unknown } | null)?.message;
  return (
    typeof message === "string" && /tool[-_ ]?loop|loop.?guard/i.test(message)
  );
};

const TOOL_LOOP_MESSAGE =
  "The agent's tool-loop guard stopped the turn early: it kept calling the same " +
  "tool with near-identical arguments without making progress. " +
  'Its progress so far is kept — reply "continue" to resume, or narrow the request.';
/** Build an SSE `error` event carrying structured error fields. */
export const toChatErrorEvent = (
  error: unknown,
  fallbackMessage: string,
): ChatStreamEvent => {
  const recursion = isRecursionLimitError(error);
  const toolLoop = !recursion && isToolLoopError(error);
  return {
    type: "error",
    timestamp: new Date().toISOString(),
    error: recursion
      ? RECURSION_LIMIT_MESSAGE
      : toolLoop
        ? TOOL_LOOP_MESSAGE
        : error instanceof Error
          ? error.message
          : fallbackMessage,
    error_code: recursion
      ? "GRAPH_RECURSION_LIMIT"
      : toolLoop
        ? "AGENT_TOOL_LOOP"
        : getErrorCode(error),
    error_name: getErrorName(error),
  };
};

/**
 * Report a chat error to Sentry. Never includes message text, API keys or
 * aiConfig secrets — only identifiers and sizes.
 */
export const captureChatError = (
  _ctx: AgentContext,
  error: unknown,
  meta: ChatErrorMeta,
): void => {
  if (!Sentry.isInitialized()) return;
  const errorCode = getErrorCode(error);
  Sentry.captureException(error, {
    tags: {
      feature: "ai-chat",
      error_code: errorCode,
      ...(meta.provider ? { provider: meta.provider } : {}),
      ...(meta.model ? { model: meta.model } : {}),
      ...(meta.agentType ? { agent_type: meta.agentType } : {}),
    },
    extra: {
      conversation_id: meta.conversationId ?? null,
      message_length: meta.messageLength ?? null,
    },
    fingerprint: ["ai-chat", errorCode, getErrorName(error)],
  });
};

/**
 * Report an MCP outage the agent degraded around (HOM-1599): the tool load
 * failed even after a fresh-session retry, so the chat turn continued on the
 * non-MCP tools instead of erroring. Reported as its own event — fingerprinted
 * `mcp-degraded` + the typed code — so it keeps showing up in Bugsink without
 * being masked by the removed failure event or grouped with generic
 * `UNKNOWN` agent failures.
 */
export const captureMcpDegraded = (
  error: unknown,
  meta: ChatErrorMeta,
): void => {
  if (!Sentry.isInitialized()) return;
  const errorCode = getErrorCode(error);
  Sentry.captureException(error, {
    tags: {
      feature: "ai-chat",
      error_code: errorCode,
      failure_kind: "mcp-degraded",
      ...(meta.agentType ? { agent_type: meta.agentType } : {}),
    },
    extra: { conversation_id: meta.conversationId ?? null },
    fingerprint: ["ai-chat", "mcp-degraded", errorCode],
  });
};
