import {
  type ConversationResource,
  type ResourceContext,
} from "@liexp/io/lib/http/Chat.js";

/**
 * Derive the platform records a chat turn touched, so conversations can be
 * looked up per record ("AI history" of an event, actor, ...).
 *
 * - `context`: the record the user was on (react-admin resource context)
 * - `modified`: records the agent created/edited through the API MCP tools
 */

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isUUID = (v: unknown): v is string =>
  typeof v === "string" && UUID_RE.test(v);

/** MCP tool entity suffix -> react-admin resource name. */
const TOOL_ENTITY_RESOURCE: Record<string, string> = {
  Actor: "actors",
  Area: "areas",
  Event: "events",
  Graph: "graphs",
  Group: "groups",
  Keyword: "keywords",
  Link: "links",
  Media: "media",
  SocialPost: "social-posts",
  Story: "stories",
};

// Tool names may carry an MCP server prefix (e.g. "liexp__createEvent").
const TOOL_NAME_RE = new RegExp(
  `(create|edit)(${Object.keys(TOOL_ENTITY_RESOURCE).join("|")})$`,
);

const parseJSON = (v: unknown): unknown => {
  if (typeof v !== "string") return v;
  try {
    return JSON.parse(v);
  } catch {
    return undefined;
  }
};

const idOf = (v: unknown, depth = 0): string | undefined => {
  if (depth > 3) return undefined;
  const o = parseJSON(v);
  // MCP content parts: [{ type: "text", text: "<json>" }]
  if (Array.isArray(o)) {
    const text = o
      .map((p: unknown) =>
        p && typeof p === "object" && "text" in p ? String(p.text) : "",
      )
      .join("");
    return text ? idOf(text, depth + 1) : undefined;
  }
  if (!o || typeof o !== "object") return undefined;
  const r = o as { id?: unknown; data?: { id?: unknown }; input?: unknown };
  if (isUUID(r.id)) return r.id;
  const nested = r.data?.id;
  if (isUUID(nested)) return nested;
  // LangChain tool input wrapper: { input: "<json args>" }
  return r.input !== undefined ? idOf(r.input, depth + 1) : undefined;
};

export interface ToolCallTrace {
  name: string;
  /** Tool input, as an object or a JSON string */
  args?: unknown;
  /** Tool output, usually the JSON text the MCP tool returned */
  result?: unknown;
}

export const resourcesFromToolCalls = (
  calls: readonly ToolCallTrace[],
  now: string,
): ConversationResource[] =>
  calls.flatMap((c): ConversationResource[] => {
    const match = TOOL_NAME_RE.exec(c.name);
    if (!match) return [];
    const [, op, entity] = match;
    const resource = TOOL_ENTITY_RESOURCE[entity];
    // edit: id is an input; create: id comes back in the result
    const recordId =
      op === "edit" ? (idOf(c.args) ?? idOf(c.result)) : idOf(c.result);
    return resource && recordId
      ? [{ resource, recordId, relation: "modified", lastSeenAt: now }]
      : [];
  });

export const resourcesFromContext = (
  ctx: ResourceContext | undefined,
  now: string,
): ConversationResource[] =>
  ctx?.recordId && isUUID(ctx.recordId)
    ? [
        {
          resource: ctx.resource,
          recordId: ctx.recordId,
          relation: "context",
          lastSeenAt: now,
        },
      ]
    : [];

/** Merge links, de-duplicating on (recordId, relation) and keeping the latest. */
export const mergeResources = (
  previous: readonly ConversationResource[],
  next: readonly ConversationResource[],
): ConversationResource[] => {
  const byKey = new Map<string, ConversationResource>();
  for (const r of [...previous, ...next]) {
    byKey.set(`${r.recordId}:${r.relation}`, r);
  }
  return [...byKey.values()];
};
