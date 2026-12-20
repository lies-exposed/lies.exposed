import { ServerError } from "@liexp/backend/lib/errors/ServerError.js";
import { aiConfigToProviderOverride } from "@liexp/backend/lib/providers/ai/agent.factory.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import {
  type AIConfig,
  type AgentType,
  type ChatMessage,
  type ResourceContext,
  type ToolCall,
} from "@liexp/io/lib/http/Chat.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { isRight } from "fp-ts/lib/Either.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { AIMessage, HumanMessage, ToolMessage } from "langchain";
import { type AgentContext } from "../../context/context.type.js";
import { formatMemoriesForPrompt } from "../../memory/client.js";
import {
  resourcesFromContext,
  resourcesFromToolCalls,
  type ToolCallTrace,
} from "./conversation.resources.js";
import {
  appendTurn,
  dropLastExchange,
  getConversation,
} from "./conversation.store.js";

// ---------------------------------------------------------------------------
// In-memory conversation store
// ---------------------------------------------------------------------------

/**
 * Conversations live in Postgres (see conversation.store.ts). The LangGraph
 * checkpointer is still in-process, so ids whose thread was already fed to the
 * agent in this process are tracked here; any other stored conversation is
 * rehydrated from the DB on its first message after a restart.
 */
export const warmConversations = new Set<string>();

const DEFAULT_RECURSION_LIMIT = 100;

/** LangGraph step budget per turn (env `AGENT_RECURSION_LIMIT`, default 100). */
export const recursionLimitOf = (ctx: AgentContext): number => {
  const v = ctx.env.AGENT_RECURSION_LIMIT;
  return v !== undefined && Number.isFinite(v) && v > 0
    ? Math.floor(v)
    : DEFAULT_RECURSION_LIMIT;
};

/** Longest tool result kept with a stored conversation. */
const STORED_TOOL_RESULT_MAX_LENGTH = 2000;

const stringify = (value: unknown): string =>
  typeof value === "string" ? value : (JSON.stringify(value) ?? "");

/** A tool result is either plain text or a ToolMessage carrying it. */
const toolResultText = (result: unknown): string => {
  const content = (result as { content?: unknown } | null)?.content;
  return stringify(content ?? result).slice(0, STORED_TOOL_RESULT_MAX_LENGTH);
};

/** Tool calls of a turn, in the shape stored with its assistant message. */
export const toStoredToolCalls = (
  traces: readonly ToolCallTrace[],
): ToolCall[] =>
  traces.map((t) => ({
    id: uuid(),
    type: "function",
    function: { name: t.name, arguments: stringify(t.args ?? {}) },
    ...(t.result !== undefined ? { result: toolResultText(t.result) } : {}),
  }));

const parseArgs = (args: string): Record<string, unknown> => {
  try {
    const parsed: unknown = JSON.parse(args);
    return typeof parsed === "object" && parsed !== null
      ? (parsed as Record<string, unknown>)
      : { input: parsed };
  } catch {
    return { input: args };
  }
};

/** Rebuild the agent thread from a stored message, tool calls included. */
const toThreadMessages = (
  m: ChatMessage,
): (HumanMessage | AIMessage | ToolMessage)[] => {
  if (m.role === "user") return [new HumanMessage(m.content)];
  if (m.role !== "assistant") return [];
  const calls = m.tool_calls ?? [];
  return [
    ...(calls.length > 0
      ? [
          new AIMessage({
            content: "",
            tool_calls: calls.map((c) => ({
              id: c.id,
              name: c.function.name,
              args: parseArgs(c.function.arguments),
            })),
          }),
          ...calls.map(
            (c) =>
              new ToolMessage({
                tool_call_id: c.id,
                name: c.function.name,
                content: c.result ?? "No result: the turn stopped first.",
              }),
          ),
        ]
      : []),
    new AIMessage(m.content),
  ];
};

/**
 * Stored history to prepend to the agent input when the thread is cold. A
 * retry resets the thread first, so the replaced exchange is forgotten.
 */
export const loadHistoryForRehydrate = async (
  ctx: AgentContext,
  agent: unknown,
  turn: {
    userId: string | null;
    conversationId: string;
    message: string;
    regenerate?: boolean;
  },
): Promise<(HumanMessage | AIMessage | ToolMessage)[]> => {
  const { userId, conversationId } = turn;
  if (turn.regenerate) {
    const { checkpointer } = agent as {
      checkpointer?: { deleteThread?: (id: string) => Promise<void> };
    };
    await checkpointer?.deleteThread?.(conversationId);
    warmConversations.delete(conversationId);
  }
  if (warmConversations.has(conversationId)) return [];
  warmConversations.add(conversationId);
  const stored = await getConversation(userId, conversationId)(ctx)();
  if (stored._tag === "Left") {
    ctx.logger.warn.log(
      "Could not load conversation %s for rehydrate: %s",
      conversationId,
      stored.left.message,
    );
    return [];
  }
  if (stored.right._tag === "None") return [];
  const { messages } = stored.right.value;
  return (
    turn.regenerate ? dropLastExchange(messages, turn.message) : messages
  ).flatMap(toThreadMessages);
};

// ---------------------------------------------------------------------------
// Pure helpers
// ---------------------------------------------------------------------------

export const buildEnhancedMessage = (
  message: string,
  resource_context?: ResourceContext,
): string => {
  if (!resource_context) return message;
  const action = resource_context.action ?? "viewing";
  const { resource, recordId } = resource_context;

  if (!recordId) {
    return `${message}\n\n[Context: User is currently ${action} ${resource}]`;
  }

  // The user is acting on a specific record. Spell out that references like
  // "the given article", "this link", or "the current record" point to it, and
  // that the agent must fetch the record itself rather than asking the user for
  // data it can resolve via the MCP tools / scraper.
  return [
    message,
    "",
    `[Context: User is currently ${action} ${resource} with ID ${recordId}.`,
    `References such as "the given/current record", "this ${resource}", "the article", "the link", or "it" mean ${resource} record ${recordId}.`,
    `Resolve it yourself with the matching find MCP tool (e.g. findLinks, findActors) passing ids: ["${recordId}"] — and for links, scrape the URL it returns — instead of asking the user to paste the content.]`,
  ].join("\n");
};

// ---------------------------------------------------------------------------
// Agent resolution
// ---------------------------------------------------------------------------

/** Map agent type to mem0 scope for strict isolation between agents. */
const agentIdForScope = (agentType?: AgentType): string =>
  agentType === "researcher" ? "lies-exposed-researcher" : "lies-exposed-agent";

/**
 * Retrieve relevant memories for a user message. Returns the enhanced message
 * with injected memories, or the original message if memory is unavailable.
 */
export const injectMemories = async (
  message: string,
  ctx: AgentContext,
  agentType?: AgentType,
): Promise<string> => {
  const memoryClient = ctx.memoryClient;
  if (!memoryClient) return message;

  try {
    const result = await memoryClient.searchMemories(
      message,
      agentIdForScope(agentType),
      5,
    )();
    if (isRight(result)) {
      const results = result.right;
      if (results.length === 0) return message;
      const formatted = formatMemoriesForPrompt(results);
      return `${message}\n\n${formatted}`;
    }
    ctx.logger.warn.log("Memory search returned left: %s", String(result.left));
    return message;
  } catch (_error) {
    ctx.logger.warn.log("Memory retrieval failed, continuing without memories");
    return message;
  }
};

/** Provider/model reported to the client; falls back to the configured model. */
export const usedProviderOf = (
  ctx: AgentContext,
  aiConfig?: AIConfig,
): { provider: AIConfig["provider"]; model: string } | undefined =>
  aiConfig
    ? {
        provider: aiConfig.provider,
        model: aiConfig.model ?? ctx.env.LOCALAI_MODEL,
      }
    : undefined;

/**
 * Post-turn bookkeeping shared by the blocking and streaming paths: append the
 * exchange to the in-memory conversation store and fire-and-forget the exchange
 * to mem0. Memory failures never affect the response.
 */
export const recordTurn = (
  ctx: AgentContext,
  turn: {
    userId: string | null;
    conversationId: string;
    agentType?: AgentType;
    userMessage: ChatMessage;
    assistantMessage: ChatMessage;
    resourceContext?: ResourceContext;
    toolCalls?: readonly ToolCallTrace[];
    /** Stopped/failed turns are kept in history but not memorised. */
    skipMemory?: boolean;
    /** The turn is a retry of the latest one. */
    regenerate?: boolean;
  },
): void => {
  const { userId, conversationId, agentType, userMessage, assistantMessage } =
    turn;
  warmConversations.add(conversationId);
  const now = new Date().toISOString();
  void pipe(
    appendTurn(userId, {
      conversationId,
      agentType,
      regenerate: turn.regenerate,
      messages: [
        turn.resourceContext
          ? { ...userMessage, resource_context: turn.resourceContext }
          : userMessage,
        assistantMessage,
      ],
      resources: [
        ...resourcesFromContext(turn.resourceContext, now),
        ...resourcesFromToolCalls(turn.toolCalls ?? [], now),
      ],
    })(ctx),
    TE.mapLeft((e) => {
      ctx.logger.error.log(
        "Persisting conversation %s failed (non-fatal): %s",
        conversationId,
        e.message,
      );
    }),
  )();

  const memoryClient = ctx.memoryClient;
  if (!memoryClient || turn.skipMemory) return;
  void pipe(
    memoryClient.addMemory(
      `User: ${userMessage.content}\n\nAssistant: ${assistantMessage.content}`,
      agentIdForScope(agentType),
    ),
    TE.match(
      (e: unknown) => {
        ctx.logger.debug.log(
          "Memory storage failed (non-fatal): %s",
          String(e),
        );
      },
      () => {
        ctx.logger.debug.log(
          "Memory stored for conversation %s",
          conversationId,
        );
      },
    ),
  )();
};

const EMPTY_CHOICES_MAX_RETRIES = 2;

/**
 * LocalAI occasionally answers a chat completion with HTTP 200 and an empty
 * `choices` array; @langchain/core's BaseChatModel.invoke() then crashes
 * reading `.generations[0][0].message` of undefined. Two attempts to fix
 * this inside the langchain provider (subclassing ChatOpenAI, then patching
 * `configuration.fetch`) were both silently bypassed — createAgent/bindTools
 * ends up invoking the model through a path that discards non-serializable
 * overrides on the model instance (crash stack always names the base
 * `ChatOpenAI`, never our wrapper). Retrying the whole agent turn here, at
 * the one call site that can't be rebuilt out from under us, is the fix that
 * actually holds.
 *
 * Matching on `instanceof TypeError` was tried first and still didn't
 * retry in prod: the error crosses langgraph's `_runWithRetry` /
 * `PregelRunner` layers between the crash site and this call, which can
 * re-wrap it into something that no longer passes `instanceof TypeError`
 * even though the message survives intact. Match on message text alone —
 * specific enough not to collide with an unrelated real error.
 */
const isEmptyChoicesError = (error: unknown): boolean =>
  (error as { message?: unknown } | null)?.message ===
  "Cannot read properties of undefined (reading 'message')";

export const invokeAgentWithEmptyChoicesRetry = async (
  agent: unknown,
  input: unknown,
  config: unknown,
): Promise<unknown> => {
  // Keep the call on the agent object: ReactAgent.invoke uses private members,
  // so a detached `invoke` reference throws.
  const runnable = agent as {
    invoke: (...args: unknown[]) => Promise<unknown>;
  };
  for (let attempt = 1; attempt <= EMPTY_CHOICES_MAX_RETRIES + 1; attempt++) {
    try {
      return await runnable.invoke(input, config);
    } catch (error) {
      if (!isEmptyChoicesError(error) || attempt > EMPTY_CHOICES_MAX_RETRIES) {
        throw error;
      }
    }
  }
  throw new Error("unreachable");
};

/**
 * Converts the agent's final free-text answer into a JSON object matching the
 * caller-provided JSON schema, using the model's tool-calling based structured
 * output. Returns `undefined` on failure so callers can still fall back to
 * parsing the textual content.
 */
export const extractStructuredOutput = async (
  ctx: AgentContext,
  request: string,
  answer: string,
  outputSchema: Record<string, unknown>,
): Promise<unknown> => {
  try {
    const model = ctx.langchain.chat.withStructuredOutput(outputSchema, {
      name: "final_answer",
      method: "functionCalling",
    });
    return await model.invoke([
      {
        role: "system",
        content:
          "Convert the assistant answer below into the requested structured output. " +
          "Use ONLY information present in the answer. Use null for any value the answer does not state. Never invent values.",
      },
      {
        role: "user",
        content: `Original request:\n${request}\n\nAssistant answer:\n${answer}`,
      },
    ]);
  } catch (e) {
    ctx.logger.warn.log(
      "Structured output extraction failed, falling back to content: %s",
      e instanceof Error ? e.message : String(e),
    );
    return undefined;
  }
};

export const getOrCreateAgent =
  (agentType?: AgentType, aiConfig?: AIConfig) => (ctx: AgentContext) => {
    // Everything routes through the factory. With no type/config it resolves the
    // default "auto" supervisor agent; the factory caches compiled agents so the
    // checkpointer (conversation history) persists across requests.
    const override = aiConfig
      ? aiConfigToProviderOverride(aiConfig)
      : undefined;
    return pipe(
      ctx.agentFactory(agentType, override),
      TE.mapLeft(ServerError.fromUnknown),
    );
  };

/**
 * Compact trace of the tool calls an agent run made (name, args, and whether
 * the tool returned an error), so a failed or low-quality job can be debugged
 * from the logs without replaying the conversation.
 */
export const summarizeToolTrace = (
  messages: readonly unknown[],
): { tool: string; args: string; error: boolean }[] =>
  messages.flatMap((m) => {
    const msg = m as {
      tool_calls?: { name?: string; args?: unknown }[];
      _getType?: () => string;
      name?: string;
      content?: unknown;
    };
    const calls = (msg.tool_calls ?? []).map((c) => ({
      tool: c.name ?? "unknown",
      args: JSON.stringify(c.args ?? {}).slice(0, 200),
      error: false,
    }));
    if (msg._getType?.() === "tool") {
      const content =
        typeof msg.content === "string"
          ? msg.content
          : JSON.stringify(msg.content);
      if (/^error\b/i.test(content.trim())) {
        return [
          ...calls,
          {
            tool: msg.name ?? "unknown",
            args: content.slice(0, 200),
            error: true,
          },
        ];
      }
    }
    return calls;
  });

/**
 * Pair the tool calls of a finished agent run (AI message `tool_calls`) with
 * their ToolMessage results, for linking the records they touched.
 */
export const toolCallTraces = (
  messages: readonly unknown[],
): ToolCallTrace[] => {
  const results = new Map<string, unknown>();
  const calls: { id?: string; name: string; args: unknown }[] = [];
  for (const m of messages) {
    const msg = m as {
      tool_calls?: { id?: string; name?: string; args?: unknown }[];
      tool_call_id?: string;
      content?: unknown;
      _getType?: () => string;
    };
    for (const c of msg.tool_calls ?? []) {
      calls.push({ id: c.id, name: c.name ?? "unknown", args: c.args });
    }
    if (msg._getType?.() === "tool" && msg.tool_call_id) {
      results.set(msg.tool_call_id, msg.content);
    }
  }
  return calls.map((c) => ({
    name: c.name,
    args: c.args,
    result: c.id ? results.get(c.id) : undefined,
  }));
};
