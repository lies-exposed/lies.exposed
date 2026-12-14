import type * as express from "express";

/** Signal aborted when the client goes away before the response is complete. */
export const abortOnDisconnect = (
  res: express.Response | undefined,
): AbortSignal => {
  const controller = new AbortController();
  res?.on("close", () => {
    if (!res.writableFinished) controller.abort();
  });
  return controller.signal;
};
