// ---------------------------------------------------------------------------
// Wrap-up nudge (HOM-1780)
//
// Tool-loop detection used to live here too; it now lives in localai-gateway
// (loopGuardService — PROXY_LOOP_GUARD_ENABLED / PROXY_LOOP_MODE), so the
// agent no longer duplicates it.
// ---------------------------------------------------------------------------

/**
 * Fraction of the LangGraph step budget at which the model receives a wrap-up
 * hint telling it to stop calling tools and answer with what it has.
 */
export const WRAP_UP_FRACTION = 0.8;

/** Step count (`langgraph_step`, 0-based) at which the wrap-up nudge fires. */
export const nudgeStepThreshold = (recursionLimit: number): number =>
  Math.max(2, Math.floor(recursionLimit * WRAP_UP_FRACTION));

/**
 * Hint injected as a follow-up user message when the step budget is nearly
 * exhausted: the checkpointer keeps the partial progress, so the resumed turn
 * answers with what it has instead of burning steps until GraphRecursionError.
 */
export const WRAP_UP_HINT_MESSAGE =
  "You have used most of this turn's step budget. Stop calling tools now and " +
  "give your final answer with the information you already have. If the task " +
  "is not fully complete, summarise what you achieved and what remains — the " +
  'user can reply "continue" to resume.';

/** LangGraph super-step of a stream event's metadata, when present. */
const eventStepOf = (event: { metadata?: unknown }): number | null => {
  const s = (event.metadata as { langgraph_step?: unknown } | undefined)
    ?.langgraph_step;
  return typeof s === "number" && Number.isFinite(s) ? s : null;
};

export interface WrapUpState {
  /** Highest LangGraph step observed so far this turn. */
  steps: number;
  /** Whether the wrap-up hint has already been injected this turn. */
  nudged: boolean;
}

export const initialWrapUpState = (): WrapUpState => ({
  steps: 0,
  nudged: false,
});

/**
 * Track step usage and report when the wrap-up nudge is due (once per turn).
 * Events without `langgraph_step` metadata fall back to counting model calls
 * (one model call + its tool round ≈ 2 LangGraph steps).
 */
export const observeWrapUp = (
  state: WrapUpState,
  event: { event?: string; metadata?: unknown },
  threshold: number,
): [WrapUpState, boolean] => {
  const meta = eventStepOf(event);
  let steps = state.steps;
  if (meta !== null) {
    steps = Math.max(steps, meta);
  } else if (event.event === "on_chat_model_end") {
    steps += 2;
  }
  const next = { ...state, steps };
  if (!state.nudged && steps >= threshold) return [next, true];
  return [next, false];
};

/**
 * True for the abort errors LangGraph's teardown raises when the stream
 * consumer breaks out early (the underlying run is cancelled on purpose).
 */
export const isAbortLikeError = (error: unknown): boolean => {
  const e = error as { name?: unknown; message?: unknown } | null;
  return (
    e?.name === "AbortError" ||
    e?.message === "Abort" ||
    // DOMException aborts keep the message even when the name is lost in
    // wrapping (fetch aborts say "The operation was aborted.",
    // throwIfAborted says "This operation was aborted.") — ADMIN-9.
    e?.message === "The operation was aborted." ||
    e?.message === "This operation was aborted."
  );
};
