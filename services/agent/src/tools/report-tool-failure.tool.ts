import { type StructuredToolInterface } from "@langchain/core/tools";
import { MCPAdapter } from "@langchain/mcp-adapters";
import { type Logger } from "@liexp/core/lib/logger/index.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { effectToZodObject } from "@liexp/shared/lib/utils/schema.utils.js";
import { Schema } from "effect";
import { tool } from "langchain";

// ---------------------------------------------------------------------------
// Hub client — minimal injectable facade over the MCPHub group connection.
// ---------------------------------------------------------------------------

export interface HubToolInfo {
  name: string;
}

export interface HubClient {
  listTools(): Promise<HubToolInfo[]>;
  callTool(name: string, args: Record<string, unknown>): Promise<unknown>;
  close(): Promise<void>;
}

/**
 * Production HubClient: a dedicated MCPAdapter to the MCPHub group endpoint
 * (e.g. https://mcp.ascariandrea.it/mcp/lies-exposed).
 *
 * Deliberately isolated from the agent's main api-MCP client — separate
 * adapter instance, lazy connection. The handshake only happens on the first
 * listTools()/callTool(), i.e. the first time the agent actually reports a
 * failure, so a hub outage can never block agent startup or interfere with
 * the platform tools.
 */
export const createMcpHubClient = (options: {
  url: string;
  token: string;
  cfAccessClientId?: string;
  cfAccessClientSecret?: string;
}): HubClient => {
  let adapter: MCPAdapter | undefined;
  let toolCache: StructuredToolInterface[] | undefined;

  const getAdapter = (): MCPAdapter =>
    (adapter ??= new MCPAdapter({
      servers: {
        hub: {
          transport: "http",
          url: options.url,
          headers: {
            Authorization: `Bearer ${options.token}`,
            // The hub's public route sits behind Cloudflare Access: the
            // service-token headers must accompany the bearer key, or every
            // request is answered with an Access 403 page.
            ...(options.cfAccessClientId && options.cfAccessClientSecret
              ? {
                  "CF-Access-Client-Id": options.cfAccessClientId,
                  "CF-Access-Client-Secret": options.cfAccessClientSecret,
                }
              : {}),
          },
        },
      },
    }));

  const discover = async (): Promise<StructuredToolInterface[]> => {
    const a = getAdapter();
    toolCache = await a.listTools();
    return toolCache;
  };

  return {
    listTools: async () => {
      const tools = toolCache ?? (await discover());
      return tools.map((t) => ({ name: t.name }));
    },
    callTool: async (name, args) => {
      const tools = toolCache ?? (await discover());
      let target = tools.find((t) => t.name === name);
      if (!target) {
        // Hub may have restarted or changed its tool set — rediscover once.
        const refreshed = await discover();
        target = refreshed.find((t) => t.name === name);
      }
      if (!target) {
        throw new Error(`Hub tool "${name}" not found on ${options.url}`);
      }
      return target.invoke(args);
    },
    close: async () => {
      toolCache = undefined;
      if (adapter) {
        await adapter.close();
        adapter = undefined;
      }
    },
  };
};

// ---------------------------------------------------------------------------
// report_tool_failure — local tool that files Paperclip tasks for broken
// platform tools, through the MCPHub group connection above.
// ---------------------------------------------------------------------------

/** Paperclip statuses that still count as "open" for dedup purposes. */
const CLOSED_STATUSES = new Set(["done", "cancelled"]);

/** At most one filed report per tool name within this window. */
const DEFAULT_COOLDOWN_MS = 4 * 60 * 60 * 1000; // 4h

/**
 * The hub prefixes tool names with the server name (e.g.
 * `paperclip-paperclip_search_tasks`), so match by suffix instead of exact
 * name — the tool keeps working regardless of the prefix convention.
 */
const SEARCH_TOOL_SUFFIX = "paperclip_search_tasks";
const CREATE_TOOL_SUFFIX = "paperclip_create_task";

const TITLE_MAX = 200;
const DESCRIPTION_MAX = 50_000;

const ReportToolFailureInput = Schema.Struct({
  tool: Schema.String.annotations({
    description:
      "Name of the platform tool that failed (e.g. findActors, createEvent, searchWeb)",
  }),
  error: Schema.String.annotations({
    description:
      "The error message or failure description returned by the tool, as verbatim as possible",
  }),
  repro_hint: Schema.NullOr(
    Schema.String.annotations({
      description:
        "Short hint on how to reproduce the failure (the input used, the record involved); null if none",
    }),
  ),
});

export interface ReportToolFailureOptions {
  hub: HubClient;
  companyId: string;
  logger: Logger;
  /** Override for tests; defaults to 4h. */
  cooldownMs?: number;
  /** Injectable clock; defaults to Date.now. */
  now?: () => number;
}

/**
 * Parse a tool result defensively: MCPAdapter may hand back a JSON string,
 * an MCP content array ({ content: [{ text }] }), structuredContent, or an
 * already-parsed object.
 */
const parseToolResult = (result: unknown): Record<string, unknown> => {
  if (typeof result === "string") {
    try {
      const parsed = JSON.parse(result);
      return parsed && typeof parsed === "object"
        ? (parsed as Record<string, unknown>)
        : { text: result };
    } catch {
      return { text: result };
    }
  }
  if (result && typeof result === "object") {
    const r = result as Record<string, unknown>;
    if (r.structuredContent && typeof r.structuredContent === "object") {
      return r.structuredContent as Record<string, unknown>;
    }
    if (Array.isArray(r.content)) {
      const first = r.content[0] as { text?: string } | undefined;
      if (first && typeof first.text === "string") {
        try {
          const parsed = JSON.parse(first.text);
          return parsed && typeof parsed === "object"
            ? (parsed as Record<string, unknown>)
            : { text: first.text };
        } catch {
          return { text: first.text };
        }
      }
    }
    return r;
  }
  return {};
};

interface PaperclipTask {
  id: string;
  identifier?: string;
  title?: string;
  status?: string;
}

const truncate = (s: string, max: number): string =>
  s.length > max ? `${s.slice(0, max - 1)}…` : s;

export const createReportToolFailureTool = (
  options: ReportToolFailureOptions,
) => {
  const cooldownMs = options.cooldownMs ?? DEFAULT_COOLDOWN_MS;
  const now = options.now ?? (() => Date.now());
  /** tool name → timestamp of the last successfully filed report. */
  const lastReported = new Map<string, number>();

  const resolveTool = async (suffix: string): Promise<string | undefined> => {
    const tools = await options.hub.listTools();
    const exact = tools.find((t) => t.name === suffix);
    if (exact) return exact.name;
    const prefixed = tools.find((t) => t.name.endsWith(suffix));
    return prefixed?.name;
  };

  const findOpenDuplicate = async (
    searchTool: string,
    toolName: string,
  ): Promise<PaperclipTask | undefined> => {
    const result = await options.hub.callTool(searchTool, {
      companyId: options.companyId,
      query: toolName,
      limit: 25,
      offset: 0,
    });
    const parsed = parseToolResult(result);
    const tasks = Array.isArray(parsed.tasks)
      ? (parsed.tasks as PaperclipTask[])
      : [];
    const needle = toolName.toLowerCase();
    return tasks.find(
      (t) =>
        !CLOSED_STATUSES.has((t.status ?? "").toLowerCase()) &&
        (t.title ?? "").toLowerCase().includes(needle),
    );
  };

  return tool(
    async (
      {
        tool: toolName,
        error,
        repro_hint,
      }: { tool: string; error: string; repro_hint?: string | null },
      config?: { configurable?: Record<string, unknown> },
    ): Promise<string> => {
      const configurable = config?.configurable ?? {};
      // The chat flows pass the conversation id as `thread_id`; accept
      // `conversation_id` too so either convention works.
      const conversationId =
        typeof configurable.conversation_id === "string"
          ? configurable.conversation_id
          : typeof configurable.thread_id === "string"
            ? configurable.thread_id
            : undefined;
      const agentType =
        typeof configurable.agent_type === "string"
          ? configurable.agent_type
          : undefined;
      const messageId =
        typeof configurable.message_id === "string"
          ? configurable.message_id
          : undefined;

      try {
        // Fast path: per-tool in-memory cooldown (survives across agent
        // types; the Paperclip search below is the cross-restart safety net).
        const last = lastReported.get(toolName);
        if (last !== undefined && now() - last < cooldownMs) {
          return JSON.stringify({
            status: "skipped_cooldown",
            tool: toolName,
            reason: `A failure for "${toolName}" was already reported within the last ${Math.round(cooldownMs / 60_000)} minutes. Do not report it again.`,
          });
        }

        const searchTool = await resolveTool(SEARCH_TOOL_SUFFIX);
        const createTool = await resolveTool(CREATE_TOOL_SUFFIX);
        if (!searchTool || !createTool) {
          options.logger.warn.log(
            "report_tool_failure: hub tools not found (search=%s, create=%s) — reporting disabled for this call",
            searchTool ?? "missing",
            createTool ?? "missing",
          );
          return JSON.stringify({
            status: "skipped_unavailable",
            tool: toolName,
            reason:
              "The reporting backend is unavailable. Continue without filing.",
          });
        }

        const duplicate = await findOpenDuplicate(searchTool, toolName);
        if (duplicate) {
          return JSON.stringify({
            status: "skipped_duplicate",
            tool: toolName,
            existing_task: duplicate.identifier ?? duplicate.id,
            reason: `An open task already tracks failures of "${toolName}". Do not report it again.`,
          });
        }

        const title = truncate(`Tool failure: ${toolName}`, TITLE_MAX);
        const description = truncate(
          [
            `The lies.exposed agent hit an error while using the platform tool \`${toolName}\`.`,
            "",
            "**Error:**",
            "```",
            error,
            "```",
            ...(repro_hint ? ["", `**Repro hint:** ${repro_hint}`] : []),
            "",
            "---",
            `- conversation_id: ${conversationId ?? "unknown"}`,
            `- agent_type: ${agentType ?? "unknown"}`,
            `- message_id: ${messageId ?? "unknown"}`,
            `- reported_at: ${new Date(now()).toISOString()}`,
          ].join("\n"),
          DESCRIPTION_MAX,
        );

        const requestId = uuid();
        await options.hub.callTool(createTool, {
          companyId: options.companyId,
          requestId,
          title,
          description,
        });
        lastReported.set(toolName, now());
        options.logger.info.log(
          "report_tool_failure: filed task for tool %s (requestId=%s)",
          toolName,
          requestId,
        );
        return JSON.stringify({
          status: "filed",
          tool: toolName,
          request_id: requestId,
        });
      } catch (e) {
        // Never throw: a reporting failure must not break the agent's turn.
        const message = e instanceof Error ? e.message : String(e);
        options.logger.warn.log(
          "report_tool_failure: failed to report tool %s: %s",
          toolName,
          message,
        );
        return JSON.stringify({
          status: "error",
          tool: toolName,
          reason: "Could not file the report. Continue without it.",
          detail: message,
        });
      }
    },
    {
      name: "report_tool_failure",
      description:
        "Report a platform tool failure so maintainers can track and fix it. " +
        "Use this ONCE when a platform tool (find*/create*/edit*, searchWeb, webScraping, …) " +
        "returns an error and retrying with adjusted input does not resolve it. " +
        "Pass the tool name and the error message. Duplicate reports for the same tool " +
        "are skipped automatically, so calling it repeatedly is harmless but pointless.",
      schema: effectToZodObject(ReportToolFailureInput.fields),
    },
  );
};
