import { GetLogger } from "@liexp/core/lib/logger/Logger.js";
import { describe, expect, test } from "vitest";
import {
  createReportToolFailureTool,
  type HubClient,
} from "../report-tool-failure.tool.js";

// ---------------------------------------------------------------------------
// Fakes
// ---------------------------------------------------------------------------

interface FakeHubCall {
  name: string;
  args: Record<string, unknown>;
}

const makeFakeHub = (options: {
  tools?: string[];
  searchResult?: unknown;
  createResult?: unknown;
  searchError?: Error;
  createError?: Error;
}): HubClient & { calls: FakeHubCall[] } => {
  const calls: FakeHubCall[] = [];
  const tools = options.tools ?? [
    "paperclip-paperclip_search_tasks",
    "paperclip-paperclip_create_task",
  ];
  return {
    calls,
    listTools: () => Promise.resolve(tools.map((name) => ({ name }))),
    callTool: (name, args) => {
      calls.push({ name, args });
      if (name.endsWith("paperclip_search_tasks")) {
        if (options.searchError) throw options.searchError;
        return Promise.resolve(options.searchResult ?? { tasks: [] });
      }
      if (name.endsWith("paperclip_create_task")) {
        if (options.createError) throw options.createError;
        return Promise.resolve(
          options.createResult ?? { id: "task-1", identifier: "HOM-1" },
        );
      }
      throw new Error(`Unexpected hub tool: ${name}`);
    },
    close: () => Promise.resolve(),
  };
};

const logger = GetLogger("test-report-tool-failure");

const makeClock = (start = Date.parse("2026-01-01T00:00:00Z")) => {
  let t = start;
  return {
    now: () => t,
    advance: (ms: number) => {
      t += ms;
    },
  };
};

const COOLDOWN_MS = 4 * 60 * 60 * 1000; // 4h

const makeTool = (
  hub: HubClient,
  clock: ReturnType<typeof makeClock>,
  defaultProjectId?: string,
) =>
  createReportToolFailureTool({
    hub,
    companyId: "company-1",
    logger,
    cooldownMs: COOLDOWN_MS,
    now: clock.now,
    ...(defaultProjectId ? { defaultProjectId } : {}),
  });

interface ToolInput {
  tool: string;
  error: string;
  repro_hint?: string | null;
  project?: string;
}

const invoke = (
  tool: ReturnType<typeof makeTool>,
  input: ToolInput,
  configurable: Record<string, unknown> = {},
) => tool.invoke({ repro_hint: null, ...input }, { configurable });

const parse = async (
  tool: ReturnType<typeof makeTool>,
  input: ToolInput,
  configurable?: Record<string, unknown>,
) =>
  JSON.parse(await invoke(tool, input, configurable)) as Record<
    string,
    unknown
  >;

const createCall = (hub: { calls: FakeHubCall[] }) =>
  hub.calls.find((c) => c.name.endsWith("paperclip_create_task"));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("report_tool_failure", () => {
  test("files a task on first failure, with attribution from configurable", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(
      tool,
      {
        tool: "find_actors",
        error: "500 Internal Server Error",
        repro_hint: "searched for 'Alice'",
      },
      { thread_id: "conv-1", agent_type: "platform", message_id: "msg-1" },
    );

    expect(result.status).toBe("filed");
    expect(result.tool).toBe("find_actors");
    expect(typeof result.request_id).toBe("string");
    expect(result.request_id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/,
    );

    // search then create
    expect(hub.calls).toHaveLength(2);
    expect(hub.calls[0].name.endsWith("paperclip_search_tasks")).toBe(true);
    expect(hub.calls[0].args).toMatchObject({
      companyId: "company-1",
      query: "find_actors",
      limit: 25,
      offset: 0,
    });

    const create = createCall(hub);
    expect(create).toBeDefined();
    expect(create?.args.companyId).toBe("company-1");
    expect(create?.args.title).toContain("find_actors");
    expect(String(create?.args.title).length).toBeLessThanOrEqual(200);
    const description = String(create?.args.description);
    expect(description).toContain("500 Internal Server Error");
    expect(description).toContain("searched for 'Alice'");
    expect(description).toContain("conv-1");
    expect(description).toContain("platform");
    expect(description).toContain("msg-1");
    expect(description.length).toBeLessThanOrEqual(50_000);
  });

  test("null repro_hint still files", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, {
      tool: "find_actors",
      error: "boom",
      repro_hint: null,
    });

    expect(result.status).toBe("filed");
    expect(String(createCall(hub)?.args.description)).not.toContain(
      "Repro hint",
    );
  });

  test("second failure within cooldown is skipped without hub calls", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const first = await parse(tool, { tool: "find_actors", error: "boom" });
    expect(first.status).toBe("filed");
    const callsAfterFirst = hub.calls.length;

    const second = await parse(tool, { tool: "find_actors", error: "boom" });
    expect(second.status).toBe("skipped_cooldown");
    expect(hub.calls).toHaveLength(callsAfterFirst); // no new hub calls

    // A different tool is not affected by the cooldown
    const other = await parse(tool, { tool: "create_event", error: "boom" });
    expect(other.status).toBe("filed");
  });

  test("cooldown expires and the tool can be filed again", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    await parse(tool, { tool: "find_actors", error: "boom" });
    clock.advance(COOLDOWN_MS); // exactly at the boundary

    const again = await parse(tool, { tool: "find_actors", error: "boom" });
    expect(again.status).toBe("filed");
    expect(
      hub.calls.filter((c) => c.name.endsWith("paperclip_create_task")),
    ).toHaveLength(2);
  });

  test("skips filing when an open task already tracks the tool (dedup)", async () => {
    const hub = makeFakeHub({
      searchResult: {
        tasks: [
          {
            id: "t1",
            identifier: "HOM-1145",
            title: "Tool failure: find_actors — boom",
            status: "in_progress",
          },
        ],
      },
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("skipped_duplicate");
    expect(result.existing_task).toBe("HOM-1145");
    expect(createCall(hub)).toBeUndefined();
  });

  test("closed statuses (done/cancelled) do not block filing", async () => {
    const hub = makeFakeHub({
      searchResult: {
        tasks: [
          {
            id: "t1",
            title: "Tool failure: find_actors — boom",
            status: "done",
          },
          {
            id: "t2",
            title: "Tool failure: find_actors — boom",
            status: "cancelled",
          },
        ],
      },
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("filed");
    expect(createCall(hub)).toBeDefined();
  });

  test("open statuses other than done/cancelled count as duplicates", async () => {
    for (const status of [
      "backlog",
      "todo",
      "in_progress",
      "in_review",
      "blocked",
    ]) {
      const hub = makeFakeHub({
        searchResult: {
          tasks: [
            { id: "t1", title: "Tool failure: find_actors — boom", status },
          ],
        },
      });
      const clock = makeClock();
      const tool = makeTool(hub, clock);

      const result = await parse(tool, { tool: "find_actors", error: "boom" });
      expect(result.status).toBe("skipped_duplicate");
    }
  });

  test("resolves hub tools by suffix (prefixed names)", async () => {
    const hub = makeFakeHub({
      tools: [
        "paperclip-paperclip_search_tasks",
        "paperclip-paperclip_create_task",
      ],
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("filed");
    expect(hub.calls.map((c) => c.name)).toEqual([
      "paperclip-paperclip_search_tasks",
      "paperclip-paperclip_create_task",
    ]);
  });

  test("resolves hub tools without any prefix", async () => {
    const hub = makeFakeHub({
      tools: ["paperclip_search_tasks", "paperclip_create_task"],
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("filed");
  });

  test("parses search results delivered as a JSON string", async () => {
    const hub = makeFakeHub({
      searchResult: JSON.stringify({
        tasks: [
          {
            id: "t1",
            identifier: "HOM-9",
            title: "Tool failure: find_actors — boom",
            status: "todo",
          },
        ],
      }),
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("skipped_duplicate");
    expect(result.existing_task).toBe("HOM-9");
  });

  test("parses search results delivered as an MCP content array", async () => {
    const hub = makeFakeHub({
      searchResult: {
        content: [
          {
            text: JSON.stringify({
              tasks: [
                {
                  id: "t1",
                  identifier: "HOM-10",
                  title: "Tool failure: find_actors — boom",
                  status: "backlog",
                },
              ],
            }),
          },
        ],
      },
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("skipped_duplicate");
  });

  test("parses search results delivered as structuredContent", async () => {
    const hub = makeFakeHub({
      searchResult: {
        structuredContent: {
          tasks: [
            {
              id: "t1",
              identifier: "HOM-11",
              title: "Tool failure: find_actors — boom",
              status: "todo",
            },
          ],
        },
      },
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("skipped_duplicate");
  });

  test("reports unavailable backend when hub exposes no matching tools", async () => {
    const hub = makeFakeHub({ tools: ["some-other-tool"] });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("skipped_unavailable");
    expect(hub.calls).toHaveLength(0); // no search/create attempted
  });

  test("never throws: hub search failure degrades to an error result", async () => {
    const hub = makeFakeHub({ searchError: new Error("connection refused") });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("error");
    expect(String(result.detail)).toContain("connection refused");
  });

  test("never throws: hub create failure degrades to an error result", async () => {
    const hub = makeFakeHub({ createError: new Error("502 bad gateway") });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("error");
    expect(String(result.detail)).toContain("502 bad gateway");
  });

  test("missing configurable fields degrade to 'unknown' in the description", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("filed");
    const description = String(createCall(hub)?.args.description);
    expect(description).toContain("conversation_id: unknown");
    expect(description).toContain("agent_type: unknown");
    expect(description).toContain("message_id: unknown");
  });

  test("truncates overlong titles and descriptions", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, {
      tool: "x".repeat(300),
      error: "e".repeat(60_000),
    });

    expect(result.status).toBe("filed");
    const create = createCall(hub);
    expect(String(create?.args.title).length).toBeLessThanOrEqual(200);
    expect(String(create?.args.description).length).toBeLessThanOrEqual(50_000);
  });

  test("dedupes per tool AND error signature: distinct errors file distinct tasks", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const first = await parse(tool, { tool: "find_actors", error: "500 boom" });
    expect(first.status).toBe("filed");

    // Same tool, different error, past the cooldown: a distinct problem gets
    // its own task instead of collapsing into the first one.
    clock.advance(COOLDOWN_MS);
    const second = await parse(tool, {
      tool: "find_actors",
      error: "422 unprocessable",
    });
    expect(second.status).toBe("filed");

    const creates = hub.calls.filter((c) =>
      c.name.endsWith("paperclip_create_task"),
    );
    expect(creates).toHaveLength(2);
    expect(String(creates[0].args.title)).toContain("500 boom");
    expect(String(creates[1].args.title)).toContain("422 unprocessable");
  });

  test("passes the project parameter through to search and create", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, {
      tool: "find_actors",
      error: "boom",
      project: "proj-42",
    });

    expect(result.status).toBe("filed");
    expect(result.project).toBe("proj-42");
    const search = hub.calls.find((c) =>
      c.name.endsWith("paperclip_search_tasks"),
    );
    expect(search?.args.projectId).toBe("proj-42");
    expect(createCall(hub)?.args.projectId).toBe("proj-42");
  });

  test("falls back to the configured default project", async () => {
    const hub = makeFakeHub({});
    const clock = makeClock();
    const tool = makeTool(hub, clock, "proj-default");

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("filed");
    expect(result.project).toBe("proj-default");
    expect(createCall(hub)?.args.projectId).toBe("proj-default");
  });

  test("echoes the created issue identifier in the response", async () => {
    const hub = makeFakeHub({
      createResult: { id: "task-99", identifier: "HOM-1810" },
    });
    const clock = makeClock();
    const tool = makeTool(hub, clock);

    const result = await parse(tool, { tool: "find_actors", error: "boom" });

    expect(result.status).toBe("filed");
    expect(result.issue).toBe("HOM-1810");
  });
});
