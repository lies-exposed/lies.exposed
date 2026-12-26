import React from "react";

/**
 * HOM-2028: durable client-side recovery for dynamically imported modules.
 *
 * After a deployment, chunks from the previous release are gone. A browser
 * tab that was opened before the deploy still holds the old entrypoint, so
 * `React.lazy` imports fail with "error loading dynamically imported module"
 * (Safari) or "Failed to fetch dynamically imported module" (Chrome/Firefox).
 *
 * `lazyWithChunkRetry` wraps `React.lazy` and, when the failure is a chunk
 * load error, reloads the page once per release (guarded by sessionStorage so
 * a genuinely broken deploy cannot cause a reload loop). The reload picks up
 * the new index.html, which references the current chunk hashes.
 */

const CHUNK_RELOAD_KEY_PREFIX = "admin:chunk-reload:";

const isChunkLoadError = (error: unknown): boolean => {
  if (!error) return false;
  const message = error instanceof Error ? error.message : "";
  return (
    /error loading dynamically imported module/i.test(message) ||
    /failed to fetch dynamically imported module/i.test(message) ||
    /importing module already failed/i.test(message) ||
    (error as { name?: string }).name === "ChunkLoadError"
  );
};

export const lazyWithChunkRetry = <
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  T extends React.ComponentType<any>,
>(
  factory: () => Promise<{ default: T }>,
): React.LazyExoticComponent<T> =>
  React.lazy(() =>
    factory().catch((error: unknown) => {
      if (!isChunkLoadError(error)) throw error;

      const key = `${CHUNK_RELOAD_KEY_PREFIX}${
        import.meta.env.VITE_VERSION ?? "unknown"
      }`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        window.location.reload();
      }
      throw error;
    }),
  );
