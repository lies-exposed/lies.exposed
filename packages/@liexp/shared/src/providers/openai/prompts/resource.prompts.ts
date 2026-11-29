import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type PromptFn } from "./prompt.type.js";

/**
 * Prompts for the `openai-enrich-resource` queue: an agent reads an existing
 * record, the sources already attached to it and the web, then proposes field
 * updates. Like `UPDATE_EVENT_PROMPT`, the instructions live in the runtime
 * skill (services/agent/skills/resource-enrich.md) and these prompts only hand
 * over the identifiers — the output schema is enforced separately by ai-bot.
 */

export const ENRICH_RESOURCES: readonly [
  "link",
  "actor",
  "group",
  "media",
] = ["link", "actor", "group", "media"];

export type EnrichResourceKind = (typeof ENRICH_RESOURCES)[number];

const LABELS: Record<EnrichResourceKind, string> = {
  link: "link",
  actor: "actor",
  group: "group",
  media: "media record",
};

export const ENRICH_RESOURCE_PROMPT: PromptFn<{
  resource: EnrichResourceKind;
  id: UUID;
}> = ({ vars }) => {
  const label = LABELS[vars.resource];
  return `Call \`load_skill("resource-enrich")\` and run it for the ${label} ${vars.id}.
Follow the skill exactly: read the record, scrape only the sources already attached to it (a link's own URL, an actor's or group's linked events and their sources, a media file's content), verify every fact against those sources, resolve keyword names to the identifiers a lookup returned, and answer with the proposed values.
A value you could not extract stays null. This is a proposal only — do not create or edit any record.`;
};
