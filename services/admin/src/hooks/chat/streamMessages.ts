export const STREAM_LOST_MESSAGE =
  'The connection to the agent was lost before the reply finished. Send "continue" to resume.';
/**
 * How long a run may send nothing. Local models can take minutes to answer;
 * this stays above the proxy's 5 minute idle limit, so its error shows first.
 */
export const STREAM_TIMEOUT_MS = 330_000;

export const STREAM_TIMEOUT_MESSAGE =
  "Stream timeout (no data received for over 5 minutes) - the agent may be unresponsive";
