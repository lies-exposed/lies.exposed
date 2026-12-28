import React from "react";

/**
 * HOM-2028: durable client-side recovery for dynamically imported modules.
 *
 * After a deployment, chunks from the previous release are gone. A browser
 * tab that was opened before the deploy still holds the old entrypoint, so
 * `React.lazy` imports fail with "error loading dynamically imported module"
 * (Safari) or "Failed to fetch dynamically imported module" (Chrome/Firefox).
 *
 * `lazyWithChunkRetry` wraps `React.lazy`: a chunk-load failure retries the
 * import once (covers transient network failures), then falls back to a
 * single full page reload per release (guarded by sessionStorage so a
 * genuinely broken deploy cannot cause a reload loop). The reload picks up
 * the new index.html, which references the current chunk hashes.
 *
 * `index.tsx` additionally wires `isChunkLoadErrorMessage` +
 * `reloadForStaleChunks` into window-level error listeners, covering chunks
 * loaded inside third-party libraries (e.g. the BlockNote editor) that are
 * not wrapped by `lazyWithChunkRetry`.
 */

const CHUNK_RELOAD_KEY_PREFIX = "admin:chunk-reload:";

const CHUNK_LOAD_ERROR_PATTERNS: readonly RegExp[] = [
  /failed to fetch dynamically imported module/i, // Chrome, Edge, Safari
  /error loading dynamically imported module/i, // Firefox
  /failed to fetch module/i,
  /importing module already loaded/i,
  /importing module already failed/i,
];

/** True when a browser error message is a chunk-load failure. */
export const isChunkLoadErrorMessage = (message: string): boolean =>
  CHUNK_LOAD_ERROR_PATTERNS.some((pattern) => pattern.test(message));

/** True when an error value is a browser chunk-load failure. */
const isChunkLoadError = (error: unknown): boolean => {
  if (!error) return false;
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : String(error as { toString(): string });
  return (
    isChunkLoadErrorMessage(message) ||
    (error as { name?: string }).name === "ChunkLoadError"
  );
};

/**
 * Reload the page at most once per release, so a persistently failing asset
 * cannot trap the user in a reload loop, while a later deploy can still
 * self-heal (the guard key includes the release version).
 */
export const reloadForStaleChunks = (): void => {
  const key = `${CHUNK_RELOAD_KEY_PREFIX}${
    import.meta.env.VITE_VERSION ?? "unknown"
  }`;
  try {
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      window.location.reload();
    }
  } catch {
    // Storage unavailable (e.g. private mode): allow the self-heal reload.
    window.location.reload();
  }
};

/**
 * Import a dynamic module with one retry, falling back to the stale-deploy
 * reload when the chunk stays unavailable after a deploy.
 */
export const importWithChunkRetry = async <T>(
  loader: () => Promise<T>,
): Promise<T> => {
  try {
    return await loader();
  } catch (error) {
    if (!isChunkLoadError(error)) {
      throw error;
    }
    try {
      return await loader();
    } catch (retryError) {
      if (!isChunkLoadError(retryError)) {
        throw retryError;
      }
      reloadForStaleChunks();
      throw retryError;
    }
  }
};

/**
 * `React.lazy` wrapper adding chunk-load retry and stale-deploy auto-reload.
 * The generic mirrors React.lazy's own signature (`ComponentType<any>`).
 */
export const lazyWithChunkRetry = <
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  T extends React.ComponentType<any>,
>(
  factory: () => Promise<{ default: T }>,
): React.LazyExoticComponent<T> =>
  React.lazy(() => importWithChunkRetry(factory));
