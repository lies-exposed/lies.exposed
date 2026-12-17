import { EventType, type BaseEvent } from "@ag-ui/core";
import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";

/**
 * Translate our chat stream events into AG-UI protocol events, so the
 * existing stream flow (retry, loop detection, turn saving) is reused as is.
 * Provider and token usage have no AG-UI event, they go as a `chat-meta` one.
 */
export async function* toAgUiEvents(
  events: AsyncIterable<ChatStreamEvent>,
  run: { threadId: string; runId: string },
): AsyncGenerator<BaseEvent> {
  let messageId = run.runId;
  let textOpen = false;
  let sentText = false;
  // text resuming after a tool call gets its own id: clients append by id, and
  // would otherwise put it above the tool call
  let textId = messageId;
  let textSegment = 0;
  let afterTool = false;
  let reasoningId: string | undefined;
  let reasoningBlocks = 0;

  function* closeReasoning(): Generator<BaseEvent> {
    if (!reasoningId) return;
    yield { type: EventType.REASONING_MESSAGE_END, messageId: reasoningId };
    yield { type: EventType.REASONING_END, messageId: reasoningId };
    reasoningId = undefined;
  }

  function* reasoning(delta: string): Generator<BaseEvent> {
    if (!delta) return;
    if (!reasoningId) {
      yield* closeText();
      reasoningId = `${messageId}-reasoning-${reasoningBlocks++}`;
      yield { type: EventType.REASONING_START, messageId: reasoningId };
      yield {
        type: EventType.REASONING_MESSAGE_START,
        messageId: reasoningId,
        role: "reasoning",
      };
    }
    yield {
      type: EventType.REASONING_MESSAGE_CONTENT,
      messageId: reasoningId,
      delta,
    };
  }

  function* meta(e: ChatStreamEvent): Generator<BaseEvent> {
    if (!e.usedProvider && !e.usage) return;
    yield {
      type: EventType.CUSTOM,
      name: "chat-meta",
      value: { usedProvider: e.usedProvider, usage: e.usage },
    };
  }

  function* closeText(): Generator<BaseEvent> {
    if (!textOpen) return;
    textOpen = false;
    yield { type: EventType.TEXT_MESSAGE_END, messageId: textId };
  }

  function* text(delta: string): Generator<BaseEvent> {
    if (!delta) return;
    yield* closeReasoning();
    if (!textOpen) {
      textOpen = true;
      if (afterTool) textSegment++;
      afterTool = false;
      textId = textSegment ? `${messageId}-text-${textSegment}` : messageId;
      yield {
        type: EventType.TEXT_MESSAGE_START,
        messageId: textId,
        role: "assistant",
      };
    }
    sentText = true;
    yield {
      type: EventType.TEXT_MESSAGE_CONTENT,
      messageId: textId,
      delta,
    };
  }

  yield { type: EventType.RUN_STARTED, ...run };

  for await (const e of events) {
    if (e.type === "message_start") {
      messageId = e.message_id ?? messageId;
      yield* meta(e);
    } else if (e.type === "content_delta") {
      yield* e.thinking ? reasoning(e.content ?? "") : text(e.content ?? "");
    } else if (e.type === "tool_call_start" && e.tool_call) {
      const toolCallId = e.tool_call.id;
      yield* closeReasoning();
      yield* closeText();
      afterTool = sentText;
      yield {
        type: EventType.TOOL_CALL_START,
        toolCallId,
        toolCallName: e.tool_call.name,
        parentMessageId: messageId,
      };
      yield {
        type: EventType.TOOL_CALL_ARGS,
        toolCallId,
        delta: e.tool_call.arguments ?? "{}",
      };
      yield { type: EventType.TOOL_CALL_END, toolCallId };
    } else if (e.type === "tool_call_end" && e.tool_call) {
      yield {
        type: EventType.TOOL_CALL_RESULT,
        messageId: `${e.tool_call.id}-result`,
        toolCallId: e.tool_call.id,
        content: e.tool_call.result ?? "",
        role: "tool",
      };
    } else if (e.type === "error") {
      yield* closeReasoning();
      yield* closeText();
      yield {
        type: EventType.RUN_ERROR,
        message: e.error ?? "Unknown error",
        code: e.error_code,
      };
      // RUN_ERROR ends an AG-UI run
      return;
    } else if (e.type === "message_end") {
      // Reasoning-only answers never produced a visible delta
      if (!sentText) yield* text(e.content ?? "");
      yield* meta(e);
    }
  }

  yield* closeReasoning();
  yield* closeText();
  yield { type: EventType.RUN_FINISHED, ...run };
}
