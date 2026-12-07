// ---------------------------------------------------------------------------
// Tool-loop detection & wrap-up nudge (HOM-1780)
// ---------------------------------------------------------------------------

/**
 * Fraction of the LangGraph step budget at which the model receives a wrap-up
 * hint telling it to stop calling tools and answer with what it has.
 */
export const WRAP_UP_FRACTION = 0.8;

/** Step count (`langgraph_step`, 0-based) at which the wrap-up nudge fires. */
export const nudgeStepThreshold = (recursionLimit: number): number =>
  Math.max(2, Math.floor(recursionLimit * WRAP_UP_FRACTION));

/** Number of near-identical calls of the same tool that constitutes a loop. */
export const LOOP_REPEAT_THRESHOLD = 3;

/**
 * Bigram-Dice similarity at/above which two tool-call argument strings count
 * as near-identical. 0.8 separates minor rephrasings of the same query
 * (~0.86+) from unrelated calls (~0.1).
 */
export const LOOP_ARG_SIMILARITY = 0.8;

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

const normalizeToolArgs = (raw: string): string =>
  raw.trim().replace(/\s+/g, " ").slice(0, 500);

const charBigrams = (s: string): Map<string, number> => {
  const grams = new Map<string, number>();
  for (let i = 0; i + 1 < s.length; i++) {
    const g = s.slice(i, i + 2);
    grams.set(g, (grams.get(g) ?? 0) + 1);
  }
  return grams;
};

/**
 * Bigram-Dice (Sørensen) similarity in [0, 1]: 1 for identical strings, high
 * for minor edits of the same query, low for unrelated ones.
 */
export const toolArgSimilarity = (a: string, b: string): number => {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const gramsA = charBigrams(a);
  const gramsB = charBigrams(b);
  let overlap = 0;
  let totalA = 0;
  let totalB = 0;
  for (const [g, n] of gramsA) {
    totalA += n;
    const m = gramsB.get(g);
    if (m !== undefined) overlap += Math.min(n, m);
  }
  for (const n of gramsB.values()) totalB += n;
  return (2 * overlap) / (totalA + totalB);
};

/** Tool calls seen so far in one turn (tool name + normalized arguments). */
export interface ToolLoopTracker {
  calls: { tool: string; args: string }[];
}

export const initialToolLoopTracker = (): ToolLoopTracker => ({ calls: [] });

export type ToolCallVerdict =
  { detected: false } | { detected: true; tool: string; repeats: number };

/**
 * Record one tool call and report whether the turn is looping: the same tool
 * called LOOP_REPEAT_THRESHOLD times with near-identical (similarity >=
 * LOOP_ARG_SIMILARITY) arguments. The repeats need not be consecutive — the
 * research-loop incident interleaved the same query with other tools.
 */
export const trackToolCall = (
  tracker: ToolLoopTracker,
  tool: string,
  rawArgs: string,
): [ToolLoopTracker, ToolCallVerdict] => {
  const args = normalizeToolArgs(rawArgs);
  const calls = [...tracker.calls, { tool, args }];
  let repeats = 0;
  for (const c of calls) {
    if (
      c.tool === tool &&
      toolArgSimilarity(c.args, args) >= LOOP_ARG_SIMILARITY
    ) {
      repeats++;
    }
  }
  return [
    { calls },
    repeats >= LOOP_REPEAT_THRESHOLD
      ? { detected: true, tool, repeats }
      : { detected: false },
  ];
};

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
  return e?.name === "AbortError" || e?.message === "Abort";
};
