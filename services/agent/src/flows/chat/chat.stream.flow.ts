import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { type AgentContext } from "../../context/context.type.js";
import {
  buildEnhancedMessage,
  getOrCreateAgent,
  injectMemories,
  loadHistoryForRehydrate,
  recordTurn,
  recursionLimitOf,
  toStoredToolCalls,
  usedProviderOf,
} from "./chat.agent.js";
import {
  type ChatErrorMeta,
  captureChatError,
  captureToolLoop,
  toChatErrorEvent,
  toToolLoopErrorEvent,
  TOOL_LOOP_ERROR_CODE,
} from "./chat.errors.js";
import { type ChatPayload } from "./chat.flow.js";
import { closeStoppedTurn } from "./chat.stopped-turn.js";
import {
  describeModelEnd,
  initialStreamState,
  processStreamEvent,
  totalTokens,
} from "./chat.stream.js";
import {
  initialToolLoopTracker,
  initialWrapUpState,
  isAbortLikeError,
  nudgeStepThreshold,
  observeWrapUp,
  trackToolCall,
  WRAP_UP_HINT_MESSAGE,
} from "./chat.tool-loop.js";
import { type ToolCallTrace } from "./conversation.resources.js";

export const sendChatMessageStream = (
  payload: ChatPayload & {
    /** Optional hook called with every raw LangGraph streamEvent before processing. */
    onRawEvent?: (event: unknown) => void;
    /** Aborted when the client stops the turn: cancels the run and model call. */
    signal?: AbortSignal;
    /** Client id to store the user message under, to recognise a retry. */
    userMessageId?: string;
  },
) => {
  return async function* (ctx: AgentContext): AsyncGenerator<ChatStreamEvent> {
    const conversationId = payload.conversation_id ?? uuid();
    const messageId = uuid();
    const enhancedMessage = buildEnhancedMessage(
      payload.message,
      payload.resource_context,
    );

    // Inject relevant memories from past conversations (gracefully degrades
    // when memory is not configured or unavailable).
    const errorMeta: ChatErrorMeta = {
      conversationId,
      agentType: payload.agent_type,
      provider: payload.aiConfig?.provider,
      model: payload.aiConfig?.model,
      messageLength: payload.message.length,
    };
    const messageWithMemories = await injectMemories(
      enhancedMessage,
      ctx,
      payload.agent_type,
    );

    ctx.logger.debug.log(
      "sendChatMessageStream — agent_type: %s, aiConfig: %O",
      payload.agent_type,
      payload.aiConfig,
    );

    // Turn state lives outside the `try` so a stopped or failed turn can still
    // be saved with whatever it produced.
    let startedAgent: Parameters<typeof closeStoppedTurn>[0] | undefined;
    let recorded = false;
    let failure = "the connection closed before the reply finished";
    // Accumulate visible (non-thinking) content from the content_delta events
    // we actually emit rather than from raw LangGraph chunks. This prevents
    // duplicates when LangGraph or the provider sends both per-token deltas
    // AND a final "summary" chunk that replays the full response.
    let visibleContent = "";
    // keeps text from before and after a tool call from running together
    let toolSinceText = false;
    // Tool calls seen in this turn, keyed by run id (start args + end result)
    const toolCalls = new Map<string, ToolCallTrace>();

    const saveTurn = (content: string, skipMemory: boolean): void => {
      recorded = true;
      recordTurn(ctx, {
        userId: payload.userId ?? null,
        conversationId,
        agentType: payload.agent_type,
        userMessage: {
          id: payload.userMessageId ?? uuid(),
          content: payload.message,
          role: "user",
          timestamp: new Date().toISOString(),
        },
        assistantMessage: {
          id: messageId,
          content,
          role: "assistant",
          timestamp: new Date().toISOString(),
          ...(toolCalls.size > 0
            ? { tool_calls: toStoredToolCalls([...toolCalls.values()]) }
            : {}),
        },
        resourceContext: payload.resource_context ?? payload.resource_link,
        toolCalls: [...toolCalls.values()],
        skipMemory,
        regenerate: payload.regenerate,
      });
    };

    try {
      const agentResult = await getOrCreateAgent(
        payload.agent_type,
        payload.aiConfig,
      )(ctx)();

      if (agentResult._tag === "Left") {
        ctx.logger.error.log("getOrCreateAgent failed: %O", agentResult.left);
        captureChatError(ctx, agentResult.left, errorMeta);
        yield {
          ...toChatErrorEvent(
            agentResult.left,
            "Failed to create agent with requested provider",
          ),
          error: "Failed to create agent with requested provider",
        } satisfies ChatStreamEvent;
        return;
      }

      const agent = agentResult.right;
      startedAgent = agent;

      yield {
        type: "message_start",
        timestamp: new Date().toISOString(),
        message_id: messageId,
        conversation_id: conversationId,
        role: "assistant",
        usedProvider: usedProviderOf(ctx, payload.aiConfig),
      } satisfies ChatStreamEvent;

      let state = initialStreamState();

      const history = await loadHistoryForRehydrate(ctx, agent, {
        userId: payload.userId ?? null,
        conversationId,
        message: payload.message,
        regenerate: payload.regenerate,
      });

      // Loop detection + wrap-up nudge (HOM-1780): repeated near-identical
      // tool calls stop the turn early with an actionable message instead of
      // burning the remaining budget; crossing nudgeStepThreshold of the step
      // budget breaks the run and resumes the same thread with a wrap-up hint.
      const recursionLimit = recursionLimitOf(ctx);
      const nudgeAt = nudgeStepThreshold(recursionLimit);
      let wrapUp = initialWrapUpState();
      let loopTracker = initialToolLoopTracker();
      const streamConfig = {
        version: "v2" as const,
        // agent_type/message_id ride along in `configurable` so local tools
        // (e.g. report_tool_failure) can attribute what they do to this turn.
        configurable: {
          thread_id: conversationId,
          agent_type: payload.agent_type,
          message_id: messageId,
        },
        recursionLimit,
        signal: payload.signal,
      };

      type SegmentOutcome =
        | { outcome: "completed" }
        | { outcome: "nudge" }
        | { outcome: "loop"; tool: string; repeats: number };

      const consumeSegment = async function* (
        messages: (
          (typeof history)[number] | { role: "user"; content: string } | string
        )[],
      ): AsyncGenerator<ChatStreamEvent, SegmentOutcome> {
        let loopStop: { tool: string; repeats: number } | null = null;
        let nudgeStop = false;
        try {
          for await (const event of agent.streamEvents(
            { messages },
            streamConfig,
          )) {
            if (!event) continue;

            ctx.logger.debug.log(
              "stream event [%s]: %O",
              event.event,
              event.data,
            );

            payload.onRawEvent?.(event);

            if (event.event === "on_tool_start") {
              const input = (event.data as { input?: unknown } | undefined)
                ?.input;
              const inputText =
                typeof input === "string"
                  ? input
                  : (JSON.stringify(input) ?? "");
              ctx.logger.info.log(
                "tool call: %s %s",
                event.name ?? "unknown",
                inputText.slice(0, 300),
              );
              const [nextTracker, verdict] = trackToolCall(
                loopTracker,
                event.name ?? "unknown",
                inputText,
              );
              loopTracker = nextTracker;
              if (verdict.detected) {
                ctx.logger.warn.log(
                  "chat %s: tool loop detected (%s x%d) — stopping turn early",
                  conversationId,
                  verdict.tool,
                  verdict.repeats,
                );
                loopStop = { tool: verdict.tool, repeats: verdict.repeats };
                break;
              }
            }

            if (event.event === "on_chat_model_end") {
              // Diagnose turns that end "midflight": a model call that returns no
              // tool calls ends the agent loop, so record why it stopped.
              const diag = describeModelEnd(event.data);
              if (diag) {
                ctx.logger.info.log("model call ended: %O", diag);
              }
            }

            const [nextWrapUp, nudgeDue] = observeWrapUp(
              wrapUp,
              event,
              nudgeAt,
            );
            wrapUp = nextWrapUp;
            if (nudgeDue) {
              ctx.logger.warn.log(
                "chat %s: wrap-up nudge at step %d of %d budget",
                conversationId,
                wrapUp.steps,
                recursionLimit,
              );
              nudgeStop = true;
              break;
            }

            const [events, nextState] = processStreamEvent(
              event,
              state,
              messageId,
            );
            state = nextState;
            for (const e of events) {
              yield e;
              if (e.type === "content_delta" && !e.thinking) {
                const paragraph = toolSinceText && visibleContent ? "\n\n" : "";
                visibleContent += paragraph + (e.content ?? "");
                toolSinceText = false;
              }
              if (
                (e.type === "tool_call_start" || e.type === "tool_call_end") &&
                e.tool_call
              ) {
                toolSinceText = true;
                const prev = toolCalls.get(e.tool_call.id);
                toolCalls.set(e.tool_call.id, {
                  name: e.tool_call.name,
                  args: prev?.args ?? e.tool_call.arguments,
                  result: prev?.result ?? e.tool_call.result,
                });
              }
            }
          }
        } catch (error) {
          // Breaking out of the stream cancels the underlying LangGraph run;
          // the cancellation can surface as an abort error from its teardown.
          // Expected on the intentional early stops — ignore it there only.
          if ((loopStop === null && !nudgeStop) || !isAbortLikeError(error)) {
            throw error;
          }
          ctx.logger.debug.log("stream abort acknowledged: %O", error);
        }
        if (loopStop !== null) {
          return {
            outcome: "loop",
            tool: loopStop.tool,
            repeats: loopStop.repeats,
          };
        }
        return { outcome: nudgeStop ? "nudge" : "completed" };
      };

      let outcome = yield* consumeSegment([...history, messageWithMemories]);

      if (outcome.outcome === "nudge") {
        // The checkpointer holds the partial progress; resuming the same
        // thread with the wrap-up hint lets the model produce a final answer
        // from what it has instead of running into GraphRecursionError.
        wrapUp = { ...wrapUp, nudged: true };
        outcome = yield* consumeSegment([
          { role: "user", content: WRAP_UP_HINT_MESSAGE },
        ]);
      }

      if (outcome.outcome === "loop") {
        captureToolLoop(new Error(TOOL_LOOP_ERROR_CODE), {
          ...errorMeta,
          tool: outcome.tool,
          repeats: outcome.repeats,
        });
        const loopEvent = toToolLoopErrorEvent(outcome.tool, outcome.repeats);
        failure = loopEvent.error ?? failure;
        yield { ...loopEvent, conversation_id: conversationId };
        return;
      }

      // Flush any buffered partial think-tag fragment that was never completed
      // (e.g. response ends with a bare "<" that looked like the start of <think>).
      if (state.think.buffer) {
        visibleContent += state.think.buffer;
      }

      const finalContent =
        visibleContent || state.reasoningAccumulator || "No response generated";

      ctx.logger.debug.log(
        "final content: %s (raw accumulator: %s)",
        finalContent,
        state.contentAccumulator,
      );

      saveTurn(finalContent, false);

      const { promptTokens, completionTokens } = totalTokens(state);

      yield {
        type: "message_end",
        timestamp: new Date().toISOString(),
        message_id: messageId,
        content: finalContent,
        usedProvider: usedProviderOf(ctx, payload.aiConfig),
        usage: {
          prompt_tokens: promptTokens,
          completion_tokens: completionTokens,
          total_tokens: promptTokens + completionTokens,
        },
      } satisfies ChatStreamEvent;
    } catch (error) {
      // A stop is not a failure: nothing to report, and nobody is listening
      if (payload.signal?.aborted) return;
      ctx.logger.error.log("stream error: %O", error);
      captureChatError(ctx, error, errorMeta);
      const errorEvent = toChatErrorEvent(error, "Unknown streaming error");
      failure = errorEvent.error ?? failure;
      yield {
        ...errorEvent,
        conversation_id: conversationId,
      } satisfies ChatStreamEvent;
    } finally {
      // Also runs when the consumer closes the generator mid-turn.
      if (startedAgent && !recorded) {
        // checked here too: a disconnect can close the generator at a `yield`
        if (payload.signal?.aborted) {
          failure = "stopped by the user";
          await closeStoppedTurn(startedAgent, conversationId).catch(
            (error: unknown) => {
              ctx.logger.warn.log("Could not close stopped turn: %O", error);
            },
          );
        }
        saveTurn(
          [visibleContent, `_Turn stopped before completion: ${failure}_`]
            .filter(Boolean)
            .join("\n\n"),
          true,
        );
      }
    }
  };
};
