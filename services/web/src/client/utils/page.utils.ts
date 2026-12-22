/**
 * Page list query matching a single CMS page by path. Shared by the SSR
 * prefetch and `PageTemplate` so both use the same query key.
 */
export const pageByPathQuery = (path: string) => ({
  path,
  _start: "0",
  _end: "1",
});
