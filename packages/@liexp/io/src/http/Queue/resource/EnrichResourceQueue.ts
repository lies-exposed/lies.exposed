import { Schema } from "effect";
import { ACTORS } from "../../Actor.js";
import { UUID } from "../../Common/UUID.js";
import { GROUPS } from "../../Group.js";
import { LINKS } from "../../Link.js";
import { MEDIA } from "../../Media/Media.js";

export const OpenAIEnrichResourceQueueType = Schema.Literal(
  "openai-enrich-resource",
);
export type OpenAIEnrichResourceQueueType =
  typeof OpenAIEnrichResourceQueueType.Type;

/** The queue payload is the record id only: the agent reads the record itself. */
export const EnrichResourceQueueData = Schema.Struct({
  id: UUID,
});

export type EnrichResourceQueueData = typeof EnrichResourceQueueData.Type;

/**
 * Resources `openai-enrich-resource` knows how to enrich. The api queue routes
 * are keyed by (type, resource), so an unsupported resource is a 422 on params.
 */
export const EnrichResourceQueueResources = Schema.Union(
  LINKS,
  ACTORS,
  GROUPS,
  MEDIA,
).annotations({ title: "EnrichResourceQueueResources" });

export type EnrichResourceQueueResources =
  typeof EnrichResourceQueueResources.Type;

/**
 * Proposal for an existing link. Nulls mean "not extracted" (leave the field
 * alone), never "clear this field". Only empty fields are ever filled by the
 * worker, and `keywords` — resolved keyword identifiers — are merged additively.
 */
export const UpdateLinkAgentOutput = Schema.Struct({
  title: Schema.NullOr(Schema.String),
  description: Schema.NullOr(Schema.String),
  publishDate: Schema.NullOr(Schema.String),
  keywords: Schema.Array(UUID),
}).annotations({ title: "UpdateLinkAgentOutput" });

export type UpdateLinkAgentOutput = typeof UpdateLinkAgentOutput.Type;

/**
 * Proposal for an existing actor. Actors have no keyword relation, so there is
 * nothing to link there; `description` is the new excerpt text.
 */
export const UpdateActorAgentOutput = Schema.Struct({
  description: Schema.NullOr(Schema.String),
  bornOn: Schema.NullOr(Schema.String),
  diedOn: Schema.NullOr(Schema.String),
}).annotations({ title: "UpdateActorAgentOutput" });

export type UpdateActorAgentOutput = typeof UpdateActorAgentOutput.Type;

/** Proposal for an existing group. Groups have no keyword relation either. */
export const UpdateGroupAgentOutput = Schema.Struct({
  description: Schema.NullOr(Schema.String),
  startDate: Schema.NullOr(Schema.String),
  endDate: Schema.NullOr(Schema.String),
}).annotations({ title: "UpdateGroupAgentOutput" });

export type UpdateGroupAgentOutput = typeof UpdateGroupAgentOutput.Type;

/** Proposal for an existing media record. */
export const UpdateMediaAgentOutput = Schema.Struct({
  label: Schema.NullOr(Schema.String),
  description: Schema.NullOr(Schema.String),
  keywords: Schema.Array(UUID),
}).annotations({ title: "UpdateMediaAgentOutput" });

export type UpdateMediaAgentOutput = typeof UpdateMediaAgentOutput.Type;
