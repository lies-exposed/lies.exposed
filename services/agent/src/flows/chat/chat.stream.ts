import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { type AIMessage } from "langchain";
import {
  emptyThinkState,
  makeContentDelta,
  parseThinkContent,
  type ThinkState,
} from "./chat.think.js";

/** Content part from a LangChain message (string or structured parts array). */
interface TextContentPart {
  type: string;
  text?: string;
}

/**
 * Guard: check whether a value looks like a content part with a `type` field.
 */
const isTextContentPart = (value: unknown): value is TextContentPart =>
  typeof value === "object" &&
  value !== null &&
  "type" in value &&
  typeof (value as TextContentPart).type === "string";

/**
 * Guard: check whether a value looks like an AIMessage (has `content`,
 * optional `usage_metadata`).
 */
const isAIMessageLike = (
  value: unknown,
): value is {
  content: string | unknown[];
  usage_metadata?: { input_tokens?: number; output_tokens?: number };
} => typeof value === "object" && value !== null && "content" in value;

// ---------------------------------------------------------------------------
// Stream event processing
// ---------------------------------------------------------------------------

interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
}

const addTokens = (a: TokenUsage, b: TokenUsage): TokenUsage => ({
  promptTokens: a.promptTokens + b.promptTokens,
  completionTokens: a.completionTokens + b.completionTokens,
});

const zeroTokens = (): TokenUsage => ({ promptTokens: 0, completionTokens: 0 });

/** Total usage of a run: finished model calls plus the one in flight. */
export const totalTokens = (state: StreamState): TokenUsage =>
  addTokens(state.completedTokens, state.tokens);

interface StreamState {
  contentAccumulator: string;
  /**
   * Reasoning-only text (`reasoning` deltas with empty `content`). Emitted as
   * `thinking` deltas; used as the final answer only when the model produced
   * no visible content at all.
   */
  reasoningAccumulator: string;
  /** Usage of the model call currently in flight (overwritten per chunk). */
  tokens: TokenUsage;
  /** Usage summed over model calls already finished in this run. */
  completedTokens: TokenUsage;
  think: ThinkState;
  /**
   * Whether the current model turn emitted token-by-token content via
   * `on_chat_model_stream`. Used to avoid re-emitting the full message at
   * `on_chat_model_end` for providers that genuinely stream. Reset at each
   * `on_chat_model_end`.
   */
  sawStreamDelta: boolean;
}

export const initialStreamState = (): StreamState => ({
  contentAccumulator: "",
  reasoningAccumulator: "",
  tokens: zeroTokens(),
  completedTokens: zeroTokens(),
  think: emptyThinkState(),
  sawStreamDelta: false,
});

/** Extract plain text from a message-like object's `content` (string or parts). */
const extractContentText = (raw: { content?: unknown }): string =>
  typeof raw.content === "string"
    ? raw.content
    : Array.isArray(raw.content)
      ? raw.content
          .filter(isTextContentPart)
          .map((part) => String(part.text ?? ""))
          .join("")
      : "";

const extractTokenUsage = (chunk: AIMessage): TokenUsage | null => {
  const meta =
    (isAIMessageLike(chunk) ? chunk.usage_metadata : undefined) ?? null;
  if (!meta || typeof meta !== "object") return null;
  const u = meta as { input_tokens?: number; output_tokens?: number };
  if (u.input_tokens === undefined && u.output_tokens === undefined)
    return null;
  return {
    promptTokens: u.input_tokens ?? 0,
    completionTokens: u.output_tokens ?? 0,
  };
};

/**
 * Summarise how a model call finished (finish reason, tool-call count, text
 * length and tail). Returns null when the payload is not an AI message.
 */
export const describeModelEnd = (
  data: unknown,
): {
  finishReason: string | null;
  toolCalls: number;
  contentLength: number;
  contentTail: string;
} | null => {
  const output = (data as { output?: unknown } | undefined)?.output;
  if (!output || !isAIMessageLike(output)) return null;
  const msg = output as {
    content?: unknown;
    tool_calls?: unknown[];
    response_metadata?: { finish_reason?: unknown };
  };
  const content = extractContentText(msg);
  const finish = msg.response_metadata?.finish_reason;
  return {
    finishReason: typeof finish === "string" ? finish : null,
    toolCalls: Array.isArray(msg.tool_calls) ? msg.tool_calls.length : 0,
    contentLength: content.length,
    contentTail: content.slice(-120),
  };
};

export const isSupervisorEvent = (event: { metadata?: unknown }): boolean =>
  (event.metadata as { langgraph_node?: string } | undefined)
    ?.langgraph_node === "supervisor";

/**
 * Pure per-event handler. Returns the list of events to yield and the updated
 * stream state. No side effects, easy to unit-test.
 */
export const processStreamEvent = (
  event: {
    event: string;
    name?: string;
    run_id?: string;
    data: unknown;
    metadata?: unknown;
  },
  state: StreamState,
  messageId: string,
): [ChatStreamEvent[], StreamState] => {
  if (event.event === "on_chat_model_stream") {
    if (isSupervisorEvent(event)) return [[], state];

    // LangGraph serializes AIMessageChunk as { lc, type, id, kwargs: { content, ... } }.
    // Support both the plain object form and the serialized form.
    const rawChunk = (event.data as { chunk?: Record<string, unknown> }).chunk;
    if (!rawChunk) return [[], state];
    const chunk = rawChunk as unknown as AIMessage;

    // Native streaming yields real AIMessageChunks: content is a string or an
    // array of content parts ([{ type: "text", text: "..." }]).
    const content: string =
      typeof rawChunk.content === "string"
        ? rawChunk.content
        : Array.isArray(rawChunk.content)
          ? rawChunk.content
              .filter(isTextContentPart)
              .map((part) => String(part.text ?? ""))
              .join("")
          : "";

    // Thinking-mode models (`rhino-coder`, `localai/fast`) stream into
    // `reasoning` and may leave `content` empty. Reasoning is surfaced as a
    // `thinking` delta, never as visible answer text; the flow falls back to
    // the accumulated reasoning only if no visible content shows up at all.
    const reasoning =
      typeof rawChunk.reasoning === "string"
        ? rawChunk.reasoning
        : Array.isArray(rawChunk.reasoning)
          ? rawChunk.reasoning
              .filter(isTextContentPart)
              .map((part) => String(part.text ?? ""))
              .join("")
          : "";

    const tokenUpdate = extractTokenUsage(chunk);
    const tokens = tokenUpdate ?? state.tokens;

    if (!content && !reasoning) {
      return [[], { ...state, tokens }];
    }

    if (!content) {
      return [
        [makeContentDelta(reasoning, messageId, true)],
        {
          ...state,
          reasoningAccumulator: state.reasoningAccumulator + reasoning,
          tokens,
          sawStreamDelta: true,
        },
      ];
    }

    const [deltaEvents, nextThink] = parseThinkContent(
      content,
      state.think,
      messageId,
    );

    return [
      deltaEvents,
      {
        ...state,
        contentAccumulator: state.contentAccumulator + content,
        tokens,
        think: nextThink,
        sawStreamDelta: true,
      },
    ];
  }

  // When the chat model does not stream token-by-token (streaming: false — the
  // mode we use so LocalAI reasoning models don't corrupt tool-call routing),
  // the full assistant message arrives here instead of via on_chat_model_stream.
  // Emit its visible content as a single content_delta. Skip turns whose content
  // is empty (e.g. a tool-call-only turn) and skip when this turn already
  // streamed deltas, to avoid duplicating content for genuine streaming providers.
  if (event.event === "on_chat_model_end") {
    const output = (event.data as { output?: unknown }).output;
    const tokenUpdate =
      output && isAIMessageLike(output)
        ? extractTokenUsage(output as AIMessage)
        : null;
    // The model call is over: commit its usage to the run total and reset the
    // in-flight counter so the next call in the tool loop adds, not overwrites.
    const completedTokens = addTokens(
      state.completedTokens,
      tokenUpdate ?? state.tokens,
    );
    const tokens = zeroTokens();

    if (state.sawStreamDelta || !output) {
      return [[], { ...state, tokens, completedTokens, sawStreamDelta: false }];
    }

    const content = extractContentText(output);
    if (!content) {
      return [[], { ...state, tokens, completedTokens, sawStreamDelta: false }];
    }

    const [deltaEvents, nextThink] = parseThinkContent(
      content,
      state.think,
      messageId,
    );
    return [
      deltaEvents,
      {
        ...state,
        contentAccumulator: state.contentAccumulator + content,
        tokens,
        completedTokens,
        think: nextThink,
        sawStreamDelta: false,
      },
    ];
  }

  if (event.event === "on_tool_start") {
    const rawInput = (event.data as { input: unknown }).input;
    // LangGraph passes tool input as a pre-serialized JSON string; pass it through
    // as-is. Only stringify if it's already a plain object.
    const arguments_ =
      typeof rawInput === "string" ? rawInput : JSON.stringify(rawInput);
    return [
      [
        {
          type: "tool_call_start",
          timestamp: new Date().toISOString(),
          tool_call: {
            id: event.run_id ?? uuid(),
            name: event.name ?? "unknown",
            arguments: arguments_,
          },
        } satisfies ChatStreamEvent,
      ],
      state,
    ];
  }

  if (event.event === "on_tool_end") {
    const toolOutput = (event.data as { output: unknown }).output;
    // LangGraph wraps tool results in ToolMessage objects; extract the plain string content.
    const extractResult = (output: unknown): string => {
      if (typeof output === "string") return output;
      if (!isAIMessageLike(output)) return JSON.stringify(output);
      const content = output.content;
      if (typeof content === "string") return content;
      if (Array.isArray(content)) {
        return content
          .filter(isTextContentPart)
          .map((c) => String(c.text ?? ""))
          .join("");
      }
      return JSON.stringify(output);
    };
    return [
      [
        {
          type: "tool_call_end",
          timestamp: new Date().toISOString(),
          tool_call: {
            id: event.run_id ?? uuid(),
            name: event.name ?? "unknown",
            result: extractResult(toolOutput),
          },
        } satisfies ChatStreamEvent,
      ],
      state,
    ];
  }

  // A tool that throws never reaches on_tool_end: report it as its result
  if (event.event === "on_tool_error") {
    const { error } = event.data as { error?: unknown };
    return [
      [
        {
          type: "tool_call_end",
          timestamp: new Date().toISOString(),
          tool_call: {
            id: event.run_id ?? uuid(),
            name: event.name ?? "unknown",
            result: `ERROR: ${error instanceof Error ? error.message : String(error)}`,
          },
        } satisfies ChatStreamEvent,
      ],
      state,
    ];
  }

  return [[], state];
};
