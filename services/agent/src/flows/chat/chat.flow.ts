import { ServerError } from "@liexp/backend/lib/errors/ServerError.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import {
  type AIConfig,
  type AgentType,
  type ChatMessage,
  type ChatResponse,
  type ResourceContext,
} from "@liexp/io/lib/http/Chat.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type AIMessage } from "langchain";
import { type AgentContext } from "../../context/context.type.js";
import {
  buildEnhancedMessage,
  extractStructuredOutput,
  getOrCreateAgent,
  injectMemories,
  invokeAgentWithEmptyChoicesRetry,
  loadHistoryForRehydrate,
  recordTurn,
  recursionLimitOf,
  summarizeToolTrace,
  toolCallTraces,
  toStoredToolCalls,
  usedProviderOf,
  warmConversations,
} from "./chat.agent.js";
import { toChatErrorEvent } from "./chat.errors.js";
import { type ToolCallTrace } from "./conversation.resources.js";
import {
  deleteConversation,
  getConversation,
  listConversations,
} from "./conversation.store.js";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Input shared by both chat entry points (blocking and streaming). */
export interface ChatPayload {
  userId?: string | null;
  message: string;
  conversation_id: string | null;
  resource_context?: ResourceContext;
  resource_link?: ResourceContext;
  aiConfig?: AIConfig;
  agent_type?: AgentType;
  regenerate?: boolean;
}

interface AssistantTurn {
  lastMessage: AIMessage;
  content: string;
  structured: unknown;
  toolCalls: ToolCallTrace[];
  /** Tool calls of this turn only, without earlier ones of the thread. */
  turnToolCalls: ToolCallTrace[];
}

// ---------------------------------------------------------------------------
// sendChatMessage stages
// ---------------------------------------------------------------------------

const runAgent = (
  ctx: AgentContext,
  agent: unknown,
  payload: ChatPayload,
  conversationId: string,
  messageId: string,
  messageWithMemories: string,
): TE.TaskEither<ServerError, unknown> =>
  TE.tryCatch(
    async () =>
      invokeAgentWithEmptyChoicesRetry(
        agent,
        {
          messages: [
            ...(await loadHistoryForRehydrate(ctx, agent, {
              userId: payload.userId ?? null,
              conversationId,
              message: payload.message,
              regenerate: payload.regenerate,
            })),
            messageWithMemories,
          ],
        },
        {
          // agent_type/message_id ride along in `configurable` so local tools
          // (e.g. report_tool_failure) can attribute what they do to this turn.
          configurable: {
            thread_id: conversationId,
            agent_type: payload.agent_type,
            message_id: messageId,
          },
          recursionLimit: recursionLimitOf(ctx),
        },
      ),
    ServerError.fromUnknown,
  );

const resolveAssistantTurn = (
  ctx: AgentContext,
  payload: ChatPayload & { output_schema?: Record<string, unknown> },
  conversationId: string,
  result: unknown,
): TE.TaskEither<ServerError, AssistantTurn> => {
  const { messages } = result as { messages: AIMessage[] };
  ctx.logger.info.log(
    "chat %s (%s): tool trace %O",
    conversationId,
    payload.agent_type ?? "default",
    summarizeToolTrace(messages),
  );
  const lastMessage = messages[messages.length - 1];
  const turnStart = messages.map((m): string => m.type).lastIndexOf("human");
  const turnToolCalls = toolCallTraces(messages.slice(turnStart + 1));
  const content =
    typeof lastMessage?.content === "string"
      ? lastMessage.content
      : JSON.stringify(lastMessage?.content ?? "No response");
  const outputSchema = payload.output_schema;
  if (!outputSchema) {
    return TE.right({
      lastMessage,
      content,
      structured: undefined,
      toolCalls: toolCallTraces(messages),
      turnToolCalls,
    });
  }
  return pipe(
    TE.tryCatch(
      () =>
        extractStructuredOutput(ctx, payload.message, content, outputSchema),
      ServerError.fromUnknown,
    ),
    TE.map((structured) => ({
      lastMessage,
      content,
      structured,
      toolCalls: toolCallTraces(messages),
      turnToolCalls,
    })),
  );
};

const buildChatResponse = (
  ctx: AgentContext,
  payload: ChatPayload,
  conversationId: string,
  turn: AssistantTurn,
): ChatResponse => {
  const { lastMessage, content, structured, toolCalls } = turn;
  const userMessage: ChatMessage = {
    id: uuid(),
    content: payload.message,
    role: "user",
    timestamp: new Date().toISOString(),
  };
  const assistantMessage: ChatMessage = {
    id: lastMessage.id ?? uuid(),
    content,
    role: "assistant",
    timestamp: new Date().toISOString(),
    ...(structured !== undefined ? { structured_output: structured } : {}),
    ...(turn.turnToolCalls.length > 0
      ? { tool_calls: toStoredToolCalls(turn.turnToolCalls) }
      : {}),
  };

  recordTurn(ctx, {
    userId: payload.userId ?? null,
    conversationId,
    agentType: payload.agent_type,
    userMessage,
    assistantMessage,
    resourceContext: payload.resource_context ?? payload.resource_link,
    toolCalls,
    regenerate: payload.regenerate,
  });

  return {
    message: assistantMessage,
    conversationId,
    usedProvider: usedProviderOf(ctx, payload.aiConfig),
  };
};

/** Keep a failed turn in history, as the streaming flow does. */
const recordFailedTurn = (
  ctx: AgentContext,
  payload: ChatPayload,
  conversationId: string,
  messageId: string,
  error: ServerError,
): void => {
  const timestamp = new Date().toISOString();
  const reason = toChatErrorEvent(error, "Unknown error").error;
  recordTurn(ctx, {
    userId: payload.userId ?? null,
    conversationId,
    agentType: payload.agent_type,
    userMessage: {
      id: uuid(),
      content: payload.message,
      role: "user",
      timestamp,
    },
    assistantMessage: {
      id: messageId,
      content: `_Turn stopped before completion: ${reason}_`,
      role: "assistant",
      timestamp,
    },
    resourceContext: payload.resource_context ?? payload.resource_link,
    skipMemory: true,
    regenerate: payload.regenerate,
  });
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export const sendChatMessage =
  (payload: ChatPayload & { output_schema?: Record<string, unknown> }) =>
  (ctx: AgentContext): TE.TaskEither<ServerError, ChatResponse> => {
    const conversationId = payload.conversation_id ?? uuid();
    // Generated upfront (like the streaming flow) so local tools can attribute
    // their work to this exact turn via `configurable.message_id`.
    const messageId = uuid();

    // Inject relevant memories from past conversations (gracefully degrades
    // when memory is not configured or unavailable).
    return pipe(
      TE.tryCatch(
        () =>
          injectMemories(
            buildEnhancedMessage(payload.message, payload.resource_context),
            ctx,
            payload.agent_type,
          ),
        ServerError.fromUnknown,
      ),
      TE.chain((messageWithMemories) =>
        pipe(
          getOrCreateAgent(payload.agent_type, payload.aiConfig)(ctx),
          TE.chain((agent) =>
            pipe(
              runAgent(
                ctx,
                agent,
                payload,
                conversationId,
                messageId,
                messageWithMemories,
              ),
              TE.chain((result) =>
                resolveAssistantTurn(ctx, payload, conversationId, result),
              ),
              TE.map((turn) =>
                buildChatResponse(ctx, payload, conversationId, turn),
              ),
              TE.mapLeft((e) => {
                recordFailedTurn(ctx, payload, conversationId, messageId, e);
                return e;
              }),
            ),
          ),
        ),
      ),
      TE.mapLeft((e) => {
        ctx.logger.error.log(
          "chat %s (%s) failed: %s\n%O",
          conversationId,
          payload.agent_type ?? "default",
          e.message,
          e.details,
        );
        return e;
      }),
    );
  };

export const getChatConversation = (
  userId: string | null,
  conversationId: string,
) => getConversation(userId, conversationId);

export const listChatConversations = (
  userId: string | null,
  query: { limit?: number; offset?: number; recordId?: string },
) => listConversations(userId, query);

export const deleteChatConversation =
  (userId: string | null, conversationId: string) =>
  (ctx: AgentContext): TE.TaskEither<Error, boolean> =>
    pipe(
      deleteConversation(userId, conversationId)(ctx),
      TE.map((deleted) => {
        warmConversations.delete(conversationId);
        return deleted;
      }),
    );
