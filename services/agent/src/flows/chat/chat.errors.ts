import { Sentry } from "@liexp/backend/lib/providers/sentry.provider.js";
import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";
import { type AgentContext } from "../../context/context.type.js";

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
 * outage separately instead of lumping it under UNKNOWN (HOM-1599).
 */
export const getErrorCode = (error: unknown): string => {
  const tagged = (error as { error_code?: unknown } | null)?.error_code;
  if (typeof tagged === "string" && tagged.length > 0) return tagged;
  const code = (error as { lc_error_code?: unknown } | null)?.lc_error_code;
  return typeof code === "string" && code.length > 0 ? code : "UNKNOWN";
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

/** Build an SSE `error` event carrying structured error fields. */
export const toChatErrorEvent = (
  error: unknown,
  fallbackMessage: string,
): ChatStreamEvent => {
  const recursion = isRecursionLimitError(error);
  return {
    type: "error",
    timestamp: new Date().toISOString(),
    error: recursion
      ? RECURSION_LIMIT_MESSAGE
      : error instanceof Error
        ? error.message
        : fallbackMessage,
    error_code: recursion ? "GRAPH_RECURSION_LIMIT" : getErrorCode(error),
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
 * Loop early-stop (HOM-1780): the chat flow detects the agent repeating the
 * same tool call with near-identical arguments and stops the turn before the
 * recursion budget is exhausted. Reported under its own code so looping turns
 * no longer inflate the GRAPH_RECURSION_LIMIT incident (Bugsink AGENT-2).
 */
export const TOOL_LOOP_ERROR_CODE = "AGENT_TOOL_LOOP";

export const toolLoopMessage = (tool: string, repeats: number): string =>
  `Stopped early: the agent called the "${tool}" tool ${repeats} times with (near-)identical ` +
  'arguments without making progress. Its progress so far is kept — reply "continue" to ' +
  "resume, or narrow the request.";

/** Build the SSE `error` event for a tool-loop early stop. */
export const toToolLoopErrorEvent = (
  tool: string,
  repeats: number,
): ChatStreamEvent => ({
  type: "error",
  timestamp: new Date().toISOString(),
  error: toolLoopMessage(tool, repeats),
  error_code: TOOL_LOOP_ERROR_CODE,
  error_name: "AgentToolLoop",
});

/**
 * Report a tool-loop early stop to Sentry (HOM-1780). Fingerprinted apart
 * from GRAPH_RECURSION_LIMIT — identifiers and counts only, never message
 * text or tool arguments.
 */
export const captureToolLoop = (
  error: unknown,
  meta: ChatErrorMeta & { tool?: string | null; repeats?: number },
): void => {
  if (!Sentry.isInitialized()) return;
  Sentry.captureException(error, {
    tags: {
      feature: "ai-chat",
      error_code: TOOL_LOOP_ERROR_CODE,
      failure_kind: "tool-loop",
      ...(meta.agentType ? { agent_type: meta.agentType } : {}),
    },
    extra: {
      conversation_id: meta.conversationId ?? null,
      tool: meta.tool ?? null,
      repeats: meta.repeats ?? null,
    },
    fingerprint: ["ai-chat", "tool-loop", meta.tool ?? "unknown"],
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
