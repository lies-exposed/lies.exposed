import { Schema } from "effect";
import { OptionFromNullishToNull } from "../Common/OptionFromNullishToNull.js";
import { UUID } from "../Common/UUID.js";

/**
 * Kinds of entity edge. Mirrored by the `EntityEdgeEntity` kind column, so the
 * entity re-exports these instead of declaring its own copy.
 */
export const EDGE_KINDS = [
  "co_occurrence",
  "membership",
  "family",
  "transaction",
  "authorship",
  "quote",
  "death",
  "keyword",
] as const;

export type EntityEdgeKind = (typeof EDGE_KINDS)[number];

export const EntityEdgeKind = Schema.Union(
  ...EDGE_KINDS.map((kind) => Schema.Literal(kind)),
).annotations({ title: "EntityEdgeKind" });

/** Endpoint types an edge can attach to. */
export const EDGE_ENDPOINT_TYPES = [
  "actor",
  "area",
  "group",
  "group_member",
  "keyword",
  "event",
] as const;

export type EntityEdgeEndpointType = (typeof EDGE_ENDPOINT_TYPES)[number];

export const EntityEdgeEndpointType = Schema.Union(
  ...EDGE_ENDPOINT_TYPES.map((type) => Schema.Literal(type)),
).annotations({ title: "EntityEdgeEndpointType" });

/**
 * Bucket width for temporal aggregations. `day`/`week`/`month`/`year` map to
 * the equivalent Postgres `date_trunc` unit.
 */
export const TEMPORAL_BUCKET_UNITS = ["day", "week", "month", "year"] as const;

export const TemporalBucketUnit = Schema.Union(
  ...TEMPORAL_BUCKET_UNITS.map((unit) => Schema.Literal(unit)),
).annotations({ title: "TemporalBucketUnit" });

export type TemporalBucketUnit = typeof TemporalBucketUnit.Type;

export const GetTemporalNetworkQuery = Schema.Struct({
  ids: OptionFromNullishToNull(Schema.Array(UUID)),
  from: OptionFromNullishToNull(Schema.String),
  to: OptionFromNullishToNull(Schema.String),
  bucket: OptionFromNullishToNull(TemporalBucketUnit),
  kinds: OptionFromNullishToNull(Schema.Array(EntityEdgeKind)),
  depth: OptionFromNullishToNull(Schema.NumberFromString),
}).annotations({ title: "GetTemporalNetworkQuery" });

export type GetTemporalNetworkQuery = typeof GetTemporalNetworkQuery.Type;
export type GetTemporalNetworkQueryEncoded =
  typeof GetTemporalNetworkQuery.Encoded;

/** Node lifespan: `[from, to]`, either side open ended (`null`). */
export const TemporalNodeLifespan = Schema.Tuple(
  Schema.NullOr(Schema.Date),
  Schema.NullOr(Schema.Date),
).annotations({ title: "TemporalNodeLifespan" });

export const TemporalNetworkNode = Schema.Struct({
  id: UUID,
  type: EntityEdgeEndpointType,
  label: Schema.String,
  lifespan: TemporalNodeLifespan,
}).annotations({ title: "TemporalNetworkNode" });

export type TemporalNetworkNode = typeof TemporalNetworkNode.Type;

/** One aggregated bucket on an edge: the bucket start, its weight and the events behind it. */
export const TemporalNetworkEdgeBucket = Schema.Struct({
  t: Schema.Date,
  weight: Schema.Number,
  eventIds: Schema.Array(UUID),
}).annotations({ title: "TemporalNetworkEdgeBucket" });

export type TemporalNetworkEdgeBucket = typeof TemporalNetworkEdgeBucket.Type;

export const TemporalNetworkEdge = Schema.Struct({
  source: UUID,
  target: UUID,
  kind: EntityEdgeKind,
  directed: Schema.Boolean,
  buckets: Schema.Array(TemporalNetworkEdgeBucket),
}).annotations({ title: "TemporalNetworkEdge" });

export type TemporalNetworkEdge = typeof TemporalNetworkEdge.Type;

/** The time window the response covers: the requested range, or the bucket span. */
export const TemporalNetworkDomain = Schema.Struct({
  from: Schema.NullOr(Schema.Date),
  to: Schema.NullOr(Schema.Date),
}).annotations({ title: "TemporalNetworkDomain" });

export type TemporalNetworkDomain = typeof TemporalNetworkDomain.Type;

export const TemporalNetworkOutput = Schema.Struct({
  nodes: Schema.Array(TemporalNetworkNode),
  edges: Schema.Array(TemporalNetworkEdge),
  domain: TemporalNetworkDomain,
}).annotations({ title: "TemporalNetworkOutput" });

export type TemporalNetworkOutput = typeof TemporalNetworkOutput.Type;
