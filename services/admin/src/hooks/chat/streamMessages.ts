export const STREAM_LOST_MESSAGE =
  'The connection to the agent was lost before the reply finished. Send "continue" to resume.';
/**
 * How long a run may send nothing. Local models can take minutes to answer;
 * this stays above the proxy's 5 minute idle limit, so its error shows first.
 */
export const STREAM_TIMEOUT_MS = 330_000;

export const STREAM_TIMEOUT_MESSAGE =
  "Stream timeout (no data received for over 5 minutes) - the agent may be unresponsive";

/**
 * How many times a run that closes without RUN_FINISHED (a dropped
 * connection, e.g. a rolling deploy) resumes itself before giving up and
 * showing STREAM_LOST_MESSAGE. The agent-side checkpointer keeps the turn,
 * so each resume continues the same conversation.
 */
export const MAX_AUTO_RESUME_ATTEMPTS = 2;

/** Delay before each auto-resume attempt; the last value repeats. */
export const AUTO_RESUME_BACKOFF_MS = [1_000, 3_000];
