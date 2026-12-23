import * as React from "react";

/**
 * Self-healing for stale deploys (Bugsink ADMIN-7).
 *
 * After a deploy replaces the hashed asset files, a tab left open on the old
 * index can fail to fetch chunks that no longer exist, e.g.
 * `TypeError: Failed to fetch dynamically imported module:
 * https://admin.lies.exposed/assets/Editor-CT5ifxh2.js`.
 *
 * These helpers retry the import once (covers transient network failures)
 * and then fall back to a single full page reload so the tab picks up the
 * new index.html and asset manifest. The reload is guarded against loops
 * when the failure is not a stale chunk.
 */

const CHUNK_LOAD_ERROR_PATTERNS: readonly RegExp[] = [
  /failed to fetch dynamically imported module/i, // Chrome, Edge, Safari
  /error loading dynamically imported module/i, // Firefox
  /failed to fetch module/i,
  /importing module already loaded/i,
];

/** True when a browser error message is a chunk-load failure. */
export const isChunkLoadErrorMessage = (message: string): boolean =>
  CHUNK_LOAD_ERROR_PATTERNS.some((pattern) => pattern.test(message));

/** True when an error value is a browser chunk-load failure. */
export const isChunkLoadError = (error: unknown): boolean =>
  isChunkLoadErrorMessage(
    error instanceof Error ? error.message : String(error),
  );

const RELOAD_GUARD_KEY = "admin:chunk-reload-at";
const RELOAD_GUARD_WINDOW_MS = 15_000;

/**
 * Reload the page at most once per short window, so a persistently failing
 * asset cannot trap the user in a reload loop, while a later deploy can
 * still self-heal.
 */
export const reloadForStaleChunks = (): void => {
  try {
    const last = sessionStorage.getItem(RELOAD_GUARD_KEY);
    if (last !== null && Date.now() - Number(last) < RELOAD_GUARD_WINDOW_MS) {
      return;
    }
    sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
  } catch {
    // Storage unavailable (e.g. private mode): allow the self-heal reload.
  }
  window.location.reload();
};

/**
 * Import a dynamic module with one retry, falling back to a full reload
 * when the chunk looks stale after a deploy.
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
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyWithChunkRetry<T extends React.ComponentType<any>>(
  loader: () => Promise<{ default: T }>,
): React.LazyExoticComponent<T> {
  return React.lazy(() => importWithChunkRetry(loader));
}
