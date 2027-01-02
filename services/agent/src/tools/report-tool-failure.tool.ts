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

interface HubToolInfo {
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
  project: Schema.optional(
    Schema.String.annotations({
      description:
        "Paperclip project to file the report under (project ID or name). Omit to use the configured default project.",
    }),
  ),
});

export interface ReportToolFailureOptions {
  hub: HubClient;
  companyId: string;
  logger: Logger;
  /** Default Paperclip project when the caller does not pass one. */
  defaultProjectId?: string;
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

/**
 * Dedupe signature: the first non-empty line of the error, collapsed and
 * capped. Two failures of the same tool with different signatures are
 * distinct problems and get distinct tickets (HOM-1810 feedback: dedup keyed
 * on tool name alone collapsed every future failure into one task).
 */
const errorSignature = (error: string): string => {
  const line = error
    .split("\n")
    .map((s) => s.trim())
    .find((s) => s !== "");
  return line ? truncate(line, 80) : "";
};

export const createReportToolFailureTool = (
  options: ReportToolFailureOptions,
) => {
  const cooldownMs = options.cooldownMs ?? DEFAULT_COOLDOWN_MS;
  const now = options.now ?? (() => Date.now());
  /** dedupe key (tool name + error signature) → last filed timestamp. */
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
    signature: string,
    projectId?: string,
  ): Promise<PaperclipTask | undefined> => {
    const result = await options.hub.callTool(searchTool, {
      companyId: options.companyId,
      ...(projectId ? { projectId } : {}),
      query: toolName,
      limit: 25,
      offset: 0,
    });
    const parsed = parseToolResult(result);
    const tasks = Array.isArray(parsed.tasks)
      ? (parsed.tasks as PaperclipTask[])
      : [];
    const needles = [toolName.toLowerCase(), signature.toLowerCase()].filter(
      Boolean,
    );
    return tasks.find((t) => {
      if (CLOSED_STATUSES.has((t.status ?? "").toLowerCase())) return false;
      const title = (t.title ?? "").toLowerCase();
      return needles.every((needle) => title.includes(needle));
    });
  };

  const reportTool = tool(
    async (
      {
        tool: toolName,
        error,
        repro_hint,
        project,
      }: {
        tool: string;
        error: string;
        repro_hint?: string | null;
        project?: string;
      },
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

      const candidate =
        typeof project === "string" && project.trim() !== ""
          ? project.trim()
          : options.defaultProjectId?.trim();
      const projectId = candidate && candidate !== "" ? candidate : undefined;
      const signature = errorSignature(error);
      const dedupeKey = `${toolName}
${signature}`;
      try {
        // Fast path: per-failure in-memory cooldown (survives across agent
        // types; the Paperclip search below is the cross-restart safety net).
        const last = lastReported.get(dedupeKey);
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

        const duplicate = await findOpenDuplicate(
          searchTool,
          toolName,
          signature,
          projectId,
        );
        if (duplicate) {
          return JSON.stringify({
            status: "skipped_duplicate",
            tool: toolName,
            existing_task: duplicate.identifier ?? duplicate.id,
            reason: `An open task already tracks failures of "${toolName}". Do not report it again.`,
          });
        }

        const title = truncate(
          `Tool failure: ${toolName}${signature ? ` — ${signature}` : ""}`,
          TITLE_MAX,
        );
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
            `- project: ${projectId ?? "unknown"}`,
            `- reported_at: ${new Date(now()).toISOString()}`,
          ].join("\n"),
          DESCRIPTION_MAX,
        );

        const requestId = uuid();
        const createResult = await options.hub.callTool(createTool, {
          companyId: options.companyId,
          requestId,
          title,
          description,
          ...(projectId ? { projectId } : {}),
        });
        lastReported.set(dedupeKey, now());
        const created = parseToolResult(createResult);
        const createdIssue =
          typeof created.identifier === "string" && created.identifier !== ""
            ? created.identifier
            : typeof created.id === "string" && created.id !== ""
              ? created.id
              : undefined;
        options.logger.info.log(
          "report_tool_failure: filed task for tool %s (requestId=%s, issue=%s)",
          toolName,
          requestId,
          createdIssue ?? "unknown",
        );
        return JSON.stringify({
          status: "filed",
          tool: toolName,
          request_id: requestId,
          ...(projectId ? { project: projectId } : {}),
          ...(createdIssue ? { issue: createdIssue } : {}),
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
        "Pass the tool name, the error message, and optionally the Paperclip project " +
        "to file it under. Reports for the same tool AND error are deduplicated " +
        "automatically, so calling it repeatedly for the same failure is harmless but pointless.",
      schema: effectToZodObject(ReportToolFailureInput.fields),
    },
  );
  // Tag the origin so the /chat/tools listing reports it as a hub tool
  reportTool.metadata = { ...reportTool.metadata, source: "hub" };
  return reportTool;
};
