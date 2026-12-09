import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { AreaEntity } from "@liexp/backend/lib/entities/Area.entity.js";
import {
  ENTITY_EDGE_ENTITY_NAME,
  type EntityEdgeEndpointType,
  type EntityEdgeKind,
} from "@liexp/backend/lib/entities/EntityEdge.entity.js";
import { EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { GroupEntity } from "@liexp/backend/lib/entities/Group.entity.js";
import { GroupMemberEntity } from "@liexp/backend/lib/entities/GroupMember.entity.js";
import { KeywordEntity } from "@liexp/backend/lib/entities/Keyword.entity.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import {
  type GetTemporalNetworkQuery,
  type TemporalBucketUnit,
  type TemporalNetworkEdge,
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import * as O from "effect/Option";
import type * as TE from "fp-ts/lib/TaskEither.js";
import { In } from "typeorm";
import { temporalNetworkCacheKey } from "./temporalNetworkCacheKey.js";
import { type TEReader } from "#flows/flow.types.js";
import {
  type ControllerError,
  toControllerError,
} from "#io/ControllerError.js";

/** Redis TTL for a temporal network response, in seconds. */
const CACHE_TTL_SECONDS = 300;

const CACHE_KEY_PREFIX = "cache:networks:temporal";

const DEFAULT_BUCKET: TemporalBucketUnit = "month";

const DEFAULT_DEPTH = 1;

const BUCKET_INTERVAL: Record<TemporalBucketUnit, string> = {
  day: "1 day",
  week: "1 week",
  month: "1 month",
  year: "1 year",
};

export interface NormalisedTemporalQuery {
  readonly ids: readonly UUID[] | undefined;
  readonly from: Date | undefined;
  readonly to: Date | undefined;
  readonly bucket: TemporalBucketUnit;
  readonly kinds: readonly EntityEdgeKind[] | undefined;
  readonly depth: number;
}

interface RawEdgeRow {
  readonly t: Date;
  readonly id: UUID;
  readonly kind: EntityEdgeKind;
  readonly sourceId: UUID;
  readonly targetId: UUID;
  readonly sourceType: EntityEdgeEndpointType;
  readonly targetType: EntityEdgeEndpointType;
  readonly weight: number;
  readonly eventId: UUID | null;
  readonly validFrom: Date | null;
  readonly validTo: Date | null;
}

type LabelMap = Record<string, string>;

type NodeLabelLoader = (
  ids: readonly UUID[],
) => TE.TaskEither<ControllerError, LabelMap>;

interface NodeAccumulator {
  readonly id: UUID;
  readonly type: EntityEdgeEndpointType;
  readonly label: string;
  readonly from: Date | null;
  readonly to: Date | null;
}

interface EdgeAccumulator {
  readonly source: UUID;
  readonly target: UUID;
  readonly kind: EntityEdgeKind;
  readonly directed: boolean;
  readonly buckets: Map<
    string,
    { t: Date; weight: number; eventIds: Set<UUID> }
  >;
}

const parseDate = (value: string | Date): Date | undefined => {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
};

/** Applies the defaults and clamps the query into a fully resolved form. */
export const normaliseTemporalQuery = (
  query: GetTemporalNetworkQuery,
): NormalisedTemporalQuery => ({
  ids: O.isSome(query.ids) ? query.ids.value : undefined,
  from: O.isSome(query.from) ? parseDate(query.from.value) : undefined,
  to: O.isSome(query.to) ? parseDate(query.to.value) : undefined,
  bucket: O.isSome(query.bucket) ? query.bucket.value : DEFAULT_BUCKET,
  kinds: O.isSome(query.kinds) ? query.kinds.value : undefined,
  depth: Math.max(
    1,
    Math.floor(O.isSome(query.depth) ? query.depth.value : DEFAULT_DEPTH),
  ),
});

const endpointsOf = (
  row: RawEdgeRow,
): readonly (readonly [UUID, EntityEdgeEndpointType])[] =>
  [
    [row.sourceId, row.sourceType],
    [row.targetId, row.targetType],
  ] as const;

/**
 * Bucketed aggregation of the derived `entity_edge` table: every edge is expanded
 * into each bucket it spans, then collapsed back into `{ nodes, edges, domain }`.
 *
 * Node lifespans come from the edges touching the node (earliest `validFrom`,
 * latest `validTo`), so an open ended edge leaves one side `null`.
 */
const buildTemporalNetwork =
  (
    query: NormalisedTemporalQuery,
    isAdmin: boolean,
  ): TEReader<TemporalNetworkOutput> =>
  (ctx) => {
    // A depth of 1 can be pushed into SQL; deeper walks need the whole edge set.
    const idFilter =
      query.depth === 1 && query.ids != null
        ? query.ids.map((id) => String(id))
        : undefined;

    const sql = {
      text: `
        WITH filtered AS (
          SELECT
            e."id",
            e."kind",
            e."sourceId",
            e."targetId",
            e."sourceType",
            e."targetType",
            e."weight",
            e."eventId",
            e."validFrom",
            e."validTo",
            GREATEST(e."validFrom", COALESCE($1::timestamptz, e."validFrom")) AS "rangeFrom",
            LEAST(
              COALESCE(e."validTo", COALESCE($2::timestamptz, now())),
              COALESCE($2::timestamptz, now())
            ) AS "rangeTo"
          FROM ${ENTITY_EDGE_ENTITY_NAME} e
          WHERE e."deletedAt" IS NULL
            AND ($3::text[] IS NULL OR e."kind" = ANY($3::text[]))
            AND ($4::boolean OR e."isDraft" = false)
            AND (
              $5::text[] IS NULL
              OR e."sourceId" = ANY($5::text[])
              OR e."targetId" = ANY($5::text[])
            )
        )
        SELECT
          date_trunc($6::text, s.ts) AS "t",
          f."id",
          f."kind",
          f."sourceId",
          f."targetId",
          f."sourceType",
          f."targetType",
          f."weight",
          f."eventId",
          f."validFrom",
          f."validTo"
        FROM filtered f
        CROSS JOIN LATERAL generate_series(
          f."rangeFrom",
          GREATEST(f."rangeTo", f."rangeFrom"),
          $7::interval
        ) AS s(ts)
        ORDER BY "t" ASC
      `,
      values: [
        query.from ?? null,
        query.to ?? null,
        query.kinds != null ? query.kinds.map((kind) => String(kind)) : null,
        isAdmin,
        idFilter ?? null,
        query.bucket,
        BUCKET_INTERVAL[query.bucket],
      ],
    };

    return pipe(
      ctx.db.execQuery((em) => em.query(sql.text, sql.values)),
      fp.TE.mapLeft(toControllerError),
      fp.TE.chain((rows: RawEdgeRow[]) =>
        pipe(
          loadNodeLabels(rows)(ctx),
          fp.TE.map((labels) => aggregateTemporalNetwork(rows, labels, query)),
        ),
      ),
    );
  };

/** Event payloads are a union; only some of them carry a title. */
const eventLabel = (payload: unknown): string =>
  typeof payload === "object" &&
  payload !== null &&
  "title" in payload &&
  typeof payload.title === "string"
    ? (payload as { title: string }).title
    : "";

const toLabelMap =
  <T extends { id: UUID }>(label: (entity: T) => string) =>
  (entities: readonly T[]): LabelMap =>
    entities.reduce<LabelMap>((acc, entity) => {
      acc[String(entity.id)] = label(entity);
      return acc;
    }, {});

/** One batched label lookup per endpoint type present in the edge rows. */
const loadNodeLabels =
  (rows: readonly RawEdgeRow[]): TEReader<Record<string, LabelMap>> =>
  (ctx) => {
    const idsByType = rows.reduce<Record<string, Set<UUID>>>((acc, row) => {
      for (const [id, type] of endpointsOf(row)) {
        const ids = acc[type] ?? (acc[type] = new Set<UUID>());
        ids.add(id);
      }

      return acc;
    }, {});

    const loaders: readonly (readonly [
      EntityEdgeEndpointType,
      NodeLabelLoader,
    ])[] = [
      [
        "actor",
        (ids) =>
          pipe(
            ctx.db.find(ActorEntity, { where: { id: In(ids as UUID[]) } }),
            fp.TE.mapLeft(toControllerError),
            fp.TE.map(toLabelMap<ActorEntity>((actor) => actor.fullName)),
          ),
      ],
      [
        "group",
        (ids) =>
          pipe(
            ctx.db.find(GroupEntity, { where: { id: In(ids as UUID[]) } }),
            fp.TE.mapLeft(toControllerError),
            fp.TE.map(toLabelMap<GroupEntity>((group) => group.name)),
          ),
      ],
      [
        "area",
        (ids) =>
          pipe(
            ctx.db.find(AreaEntity, { where: { id: In(ids as UUID[]) } }),
            fp.TE.mapLeft(toControllerError),
            fp.TE.map(toLabelMap<AreaEntity>((area) => area.label)),
          ),
      ],
      [
        "keyword",
        (ids) =>
          pipe(
            ctx.db.find(KeywordEntity, { where: { id: In(ids as UUID[]) } }),
            fp.TE.mapLeft(toControllerError),
            fp.TE.map(
              toLabelMap<KeywordEntity>((keyword) => String(keyword.tag)),
            ),
          ),
      ],
      [
        "event",
        (ids) =>
          pipe(
            ctx.db.find(EventV2Entity, { where: { id: In(ids as UUID[]) } }),
            fp.TE.mapLeft(toControllerError),
            fp.TE.map(
              toLabelMap<EventV2Entity>((event) => eventLabel(event.payload)),
            ),
          ),
      ],
      [
        "group_member",
        (ids) =>
          pipe(
            ctx.db.find(GroupMemberEntity, {
              where: { id: In(ids as UUID[]) },
              relations: { actor: true, group: true },
            }),
            fp.TE.mapLeft(toControllerError),
            fp.TE.map(
              toLabelMap<GroupMemberEntity>(
                (member) =>
                  [member.actor?.fullName, member.group?.name]
                    .filter((part): part is string => typeof part === "string")
                    .join(" → ") || String(member.id),
              ),
            ),
          ),
      ],
    ];

    const types = loaders.map(([type]) => type);

    const labelTasks: readonly TE.TaskEither<ControllerError, LabelMap>[] =
      loaders.map(([type, loader]) =>
        loader(Array.from(idsByType[type] ?? new Set<UUID>())),
      );

    const combined: TE.TaskEither<ControllerError, readonly LabelMap[]> =
      fp.TE.sequenceArray(labelTasks);

    return pipe(
      combined,
      fp.TE.map((maps) =>
        maps.reduce<Record<string, LabelMap>>((acc, map, index) => {
          acc[types[index]] = map;
          return acc;
        }, {}),
      ),
    );
  };

const minDate = (a: Date | null, b: Date | null): Date | null => {
  if (a == null) {
    return b;
  }

  return b == null || b.getTime() < a.getTime() ? b : a;
};

const maxDate = (a: Date | null, b: Date | null): Date | null => {
  if (a == null) {
    return b;
  }

  return b == null || b.getTime() > a.getTime() ? b : a;
};

const bucketEnd = (t: Date, bucket: TemporalBucketUnit): Date => {
  const date = new Date(t.getTime());

  switch (bucket) {
    case "day":
      return new Date(date.getTime() + 24 * 60 * 60 * 1000);
    case "week":
      return new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000);
    case "month":
      date.setUTCMonth(date.getUTCMonth() + 1);
      return date;
    case "year":
      date.setUTCFullYear(date.getUTCFullYear() + 1);
      return date;
  }
};

const edgeKey = (row: RawEdgeRow): string =>
  `${String(row.sourceId)}|${String(row.targetId)}|${row.kind}`;

/** Breadth first walk over the edge rows, `depth` hops out from the seed ids. */
const selectEdgesByDepth = (
  rows: readonly RawEdgeRow[],
  ids: readonly UUID[] | undefined,
  depth: number,
): readonly RawEdgeRow[] => {
  if (ids == null || ids.length === 0) {
    return rows;
  }

  const sorted = [...rows].sort((a, b) => a.t.getTime() - b.t.getTime());
  const chosen: RawEdgeRow[] = [];
  const seen = new Set<string>();
  let frontier = new Set<string>(ids.map((id) => String(id)));

  for (let hop = 0; hop < depth && frontier.size > 0; hop++) {
    const next = new Set<string>();

    for (const row of sorted) {
      const key = edgeKey(row);
      if (seen.has(key)) {
        continue;
      }

      if (
        frontier.has(String(row.sourceId)) ||
        frontier.has(String(row.targetId))
      ) {
        seen.add(key);
        chosen.push(row);
        next.add(String(row.sourceId));
        next.add(String(row.targetId));
      }
    }

    frontier = next;
  }

  return chosen;
};

const aggregateTemporalNetwork = (
  rows: readonly RawEdgeRow[],
  labels: Record<string, LabelMap>,
  query: NormalisedTemporalQuery,
): TemporalNetworkOutput => {
  const selected = selectEdgesByDepth(rows, query.ids, query.depth);
  const nodes = new Map<string, NodeAccumulator>();
  const edges = new Map<string, EdgeAccumulator>();

  for (const row of selected) {
    for (const [id, type] of endpointsOf(row)) {
      const key = `${type}:${String(id)}`;
      const existing = nodes.get(key);
      nodes.set(key, {
        id: id,
        type: type,
        label: labels[type]?.[String(id)] ?? String(id),
        from:
          existing == null
            ? row.validFrom
            : minDate(existing.from, row.validFrom),
        to: existing == null ? row.validTo : maxDate(existing.to, row.validTo),
      });
    }

    const key = edgeKey(row);
    const existing = edges.get(key);
    const edge: EdgeAccumulator = existing ?? {
      source: row.sourceId,
      target: row.targetId,
      kind: row.kind,
      directed: row.sourceType !== row.targetType,
      buckets: new Map<
        string,
        { t: Date; weight: number; eventIds: Set<UUID> }
      >(),
    };

    const bucketKey = row.t.toISOString();
    const bucket = edge.buckets.get(bucketKey) ?? {
      t: row.t,
      weight: 0,
      eventIds: new Set<UUID>(),
    };
    bucket.weight += Number(row.weight ?? 1);
    if (row.eventId != null) {
      bucket.eventIds.add(row.eventId);
    }
    edge.buckets.set(bucketKey, bucket);
    edges.set(key, edge);
  }

  const times = selected
    .map((row) => row.t)
    .filter((t): t is Date => t instanceof Date)
    .sort((a, b) => a.getTime() - b.getTime());

  return {
    nodes: Array.from(nodes.values()).map((node): TemporalNetworkNode => ({
      id: node.id,
      type: node.type,
      label: node.label,
      lifespan: [node.from, node.to],
    })),
    edges: Array.from(edges.values()).map((edge): TemporalNetworkEdge => ({
      source: edge.source,
      target: edge.target,
      kind: edge.kind,
      directed: edge.directed,
      buckets: Array.from(edge.buckets.values())
        .sort((a, b) => a.t.getTime() - b.t.getTime())
        .map((bucket) => ({
          t: bucket.t,
          weight: bucket.weight,
          eventIds: Array.from(bucket.eventIds),
        })),
    })),
    domain: {
      from: query.from ?? (times.length > 0 ? times[0] : null),
      to:
        query.to ??
        (times.length > 0
          ? bucketEnd(times[times.length - 1], query.bucket)
          : null),
    },
  };
};

/** Cached responses are the JSON wire format, so dates arrive as ISO strings. */
const decodeCached = (raw: string): Promise<TemporalNetworkOutput> =>
  Promise.resolve(JSON.parse(raw) as TemporalNetworkOutput);

const setCache =
  (
    key: string,
    output: TemporalNetworkOutput,
  ): TEReader<TemporalNetworkOutput> =>
  (ctx) => {
    const fallback = (): TE.TaskEither<
      ControllerError,
      TemporalNetworkOutput
    > => fp.TE.of(output);

    return pipe(
      fp.TE.tryCatch(async () => {
        await ctx.redis.client.set(
          key,
          JSON.stringify(output),
          "EX",
          CACHE_TTL_SECONDS,
        );
      }, toControllerError),
      fp.TE.map(() => output),
      fp.TE.alt(fallback),
    );
  };

/**
 * Temporal network over the derived `entity_edge` table: edges bucketed by
 * `day`/`week`/`month`/`year`, nodes carrying a lifespan, cached in Redis under a
 * key derived from the full normalised query and the admin flag.
 */
export const createTemporalNetworkGraph =
  (
    query: GetTemporalNetworkQuery,
    isAdmin: boolean,
  ): TEReader<TemporalNetworkOutput> =>
  (ctx) => {
    const normalised = normaliseTemporalQuery(query);
    const key = `${CACHE_KEY_PREFIX}:${temporalNetworkCacheKey({
      ...normalised,
      isAdmin,
    })}`;

    const build = () =>
      pipe(
        buildTemporalNetwork(normalised, isAdmin)(ctx),
        fp.TE.chain((output) => setCache(key, output)(ctx)),
      );

    return pipe(
      ctx.redis.get(key),
      fp.TE.mapLeft(toControllerError),
      fp.TE.chain((cached) =>
        cached == null || cached.length === 0
          ? build()
          : pipe(
              fp.TE.tryCatch(() => decodeCached(cached), toControllerError),
              fp.TE.alt(build),
            ),
      ),
    );
  };
