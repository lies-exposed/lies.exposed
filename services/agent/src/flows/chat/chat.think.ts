import { type ChatStreamEvent } from "@liexp/io/lib/http/Chat.js";

export const makeContentDelta = (
  content: string,
  messageId: string,
  thinking = false,
): ChatStreamEvent => ({
  type: "content_delta",
  timestamp: new Date().toISOString(),
  content,
  message_id: messageId,
  ...(thinking ? { thinking: true } : {}),
});

/** State for the incremental <think>…</think> tag parser. */
export interface ThinkState {
  inside: boolean;
  buffer: string;
}

export const emptyThinkState = (): ThinkState => ({
  inside: false,
  buffer: "",
});

/**
 * Check whether `text` ends with a partial prefix of "<think>".
 * Returns the prefix length (0 = no partial match).
 */
const THINK_OPEN = "<think>";
export const trailingPartialTag = (text: string): number => {
  for (let i = THINK_OPEN.length - 1; i >= 1; i--) {
    if (text.endsWith(THINK_OPEN.slice(0, i))) return i;
  }
  return 0;
};

/**
 * Pure parser: consume `text` given current `state`, returning the events to
 * emit and the next state. No side effects.
 */
export const parseThinkContent = (
  text: string,
  state: ThinkState,
  messageId: string,
): [ChatStreamEvent[], ThinkState] => {
  const events: ChatStreamEvent[] = [];
  let remaining = state.buffer + text;
  let inside = state.inside;
  let buffer = "";

  while (remaining.length > 0) {
    if (inside) {
      const closeIdx = remaining.indexOf("</think>");
      if (closeIdx !== -1) {
        if (closeIdx > 0) {
          events.push(
            makeContentDelta(remaining.slice(0, closeIdx), messageId, true),
          );
        }
        inside = false;
        remaining = remaining.slice(closeIdx + "</think>".length);
      } else {
        // Whole remaining chunk is still inside the think block
        buffer = remaining;
        remaining = "";
      }
    } else {
      const openIdx = remaining.indexOf(THINK_OPEN);
      if (openIdx !== -1) {
        if (openIdx > 0) {
          events.push(makeContentDelta(remaining.slice(0, openIdx), messageId));
        }
        inside = true;
        remaining = remaining.slice(openIdx + THINK_OPEN.length);
      } else {
        const partial = trailingPartialTag(remaining);
        if (partial > 0) {
          const safe = remaining.slice(0, remaining.length - partial);
          if (safe) events.push(makeContentDelta(safe, messageId));
          buffer = remaining.slice(remaining.length - partial);
        } else {
          events.push(makeContentDelta(remaining, messageId));
        }
        remaining = "";
      }
    }
  }

  return [events, { inside, buffer }];
};
