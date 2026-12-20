import { extendBaseConfig } from "@liexp/backend/lib/test/vitest.base-config.js";

export default extendBaseConfig(import.meta.url, (toAlias) => ({
  root: toAlias("./"),
  test: {
    name: "admin-spec",
    env: { NODE_ENV: "test" },
    root: toAlias("./"),
    globals: true,
    watch: false,
    environment: "jsdom",
    setupFiles: [toAlias("./test/specSetup.ts")],
    // Must use forks (child process), not vmForks (V8 VM context):
    // MSW's SSE handler uses WritableStream (web stream API) which is not
    // available inside a V8 VM realm used by vmForks workers.
    pool: "forks",
    env: {
      NODE_ENV: "test",
    },
    include: [
      toAlias("./src/**/*.spec.ts"),
      toAlias("./src/**/*.spec.tsx"),
      toAlias("./src/**/*.test.ts"),
      toAlias("./src/**/*.test.tsx"),
    ],
    exclude: ["node_modules/**", "build/**", "**/*.e2e.*"],
    // Alias jsdom-incompatible UI components to lightweight stubs so spec
    // tests don't need to repeat vi.mock() calls in every file.
    alias: {
      "@liexp/ui/lib/components/admin/BlockNoteInput.js": toAlias(
        "./test/mocks/BlockNoteInput.mock.tsx",
      ),
      "@liexp/ui/lib/components/actors/ActorFamilyTree.js": toAlias(
        "./test/mocks/ActorFamilyTree.mock.tsx",
      ),
      "@liexp/ui/lib/components/admin/previews/GroupPreview.js": toAlias(
        "./test/mocks/GroupPreview.mock.tsx",
      ),
      "@liexp/ui/lib/components/admin/events/tabs/EventsFlowGraphFormTab.js":
        toAlias("./test/mocks/EventsFlowGraphFormTab.mock.tsx"),
      "@liexp/ui/lib/components/admin/events/tabs/EventsNetworkGraphFormTab.js":
        toAlias("./test/mocks/EventsNetworkGraphFormTab.mock.tsx"),
      "@liexp/ui/lib/components/admin/tabs/LazyFormTabContent.js": toAlias(
        "./test/mocks/LazyFormTabContent.mock.tsx",
      ),
    },
    coverage: {
      include: ["src/**/*.ts", "src/**/*.tsx"],
      exclude: ["src/**/*.e2e.*", "test/**", "node_modules/**", "build/**"],
      thresholds: {
        statements: 85,
        branches: 85,
        functions: 85,
        lines: 85,
      },
    },
  },
}));
