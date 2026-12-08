import { ActorRelationEntity } from "@liexp/backend/lib/entities/ActorRelation.entity.js";
import { EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { GroupMemberEntity } from "@liexp/backend/lib/entities/GroupMember.entity.js";
import {
  type EntityEdgeSource,
  type EntityEdgeSourceKind,
  mapEntityEdgeSource,
} from "@liexp/backend/lib/flows/entity-edges/entityEdge.mapper.js";
import { rebuildEntityEdges } from "@liexp/backend/lib/flows/entity-edges/rebuildEntityEdges.flow.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type EntityTarget, IsNull, type ObjectLiteral } from "typeorm";
import { type CommandFlow } from "./command.type.js";

const KINDS: EntityEdgeSourceKind[] = [
  "event",
  "group_member",
  "actor_relation",
];

type SourceRecord = EventV2Entity | GroupMemberEntity | ActorRelationEntity;

const CHUNK_SIZE = 50;

const ENTITY_BY_KIND: Record<
  EntityEdgeSourceKind,
  EntityTarget<ObjectLiteral>
> = {
  event: EventV2Entity,
  group_member: GroupMemberEntity,
  actor_relation: ActorRelationEntity,
};

const isKind = (value: string): value is EntityEdgeSourceKind =>
  (KINDS as string[]).includes(value);

const done = (
  kind: EntityEdgeSourceKind,
  totals: { sources: number; edges: number },
  processed: number,
): void => {
  // eslint-disable-next-line no-console
  console.log(
    `Done ${kind}: ${totals.sources} source(s), ${totals.edges} edge(s) (of ${processed} processed)`,
  );
};

export const backfillEntityEdges: CommandFlow = async (
  ctx,
  args,
): Promise<void> => {
  const isDryRun = args.includes("--dry-run");
  const isHelp = args.includes("--help") || args.includes("-h");
  const limitStr = args.find((a) => /^\d+$/.test(a));
  const kindArg =
    args.find((a) => a.startsWith("--kind="))?.slice("--kind=".length) ??
    args.find(isKind);

  if (isHelp) {
    // eslint-disable-next-line no-console
    console.log(`
Usage: backfill-entity-edges [kind] [limit] [options]

Rebuild the materialised entity_edge rows for every source record.

Arguments:
  kind          Optional source kind: event|group_member|actor_relation (default: all)
  limit         Optional number of sources to process per kind (default: all)

Options:
  --dry-run     Count the edges that would be written without touching the DB
  --help, -h    Show this help message

Each source's existing edges are deleted and re-inserted, so the command is
safe to re-run. Sources are processed in chunks of ${CHUNK_SIZE}.

Examples:
  backfill-entity-edges event 100 --dry-run   # Preview 100 events
  backfill-entity-edges                        # Rebuild every source kind
`);
    return;
  }

  if (kindArg !== undefined && !isKind(kindArg)) {
    throw new Error(
      `Invalid kind '${kindArg}'. Must be one of: ${KINDS.join(", ")}`,
    );
  }

  const kinds: EntityEdgeSourceKind[] =
    kindArg !== undefined ? [kindArg] : KINDS;
  const limit = limitStr !== undefined ? parseInt(limitStr, 10) : undefined;

  ctx.logger.info.log("Starting backfill-entity-edges", {
    kinds,
    limit,
    isDryRun,
  });

  const processSource = (
    source: EntityEdgeSource,
  ): TE.TaskEither<Error, number> =>
    isDryRun
      ? pipe(
          ctx.db.findOneOrFail(ENTITY_BY_KIND[source.kind], {
            where: { id: source.id },
          }),
          fp.TE.mapLeft((e) => new Error(String(e))),
          fp.TE.map(
            (record) =>
              mapEntityEdgeSource(source, record as SourceRecord).length,
          ),
        )
      : pipe(
          rebuildEntityEdges(source)(ctx),
          fp.TE.mapLeft((e) => new Error(String(e))),
          fp.TE.map((edges) => edges.length),
        );

  const processKind = (
    kind: EntityEdgeSourceKind,
  ): TE.TaskEither<Error, void> => {
    const totals = { sources: 0, edges: 0 };

    const loop = (
      skip: number,
      processed: number,
    ): TE.TaskEither<Error, void> => {
      const chunkSize = limit
        ? Math.min(CHUNK_SIZE, limit - processed)
        : CHUNK_SIZE;

      if (chunkSize <= 0) {
        done(kind, totals, processed);
        return TE.right(undefined);
      }

      return pipe(
        ctx.db.find(ENTITY_BY_KIND[kind], {
          where: { deletedAt: IsNull() },
          select: { id: true },
          order: { id: "ASC" as const },
          skip,
          take: chunkSize,
        }),
        fp.TE.mapLeft((e) => new Error(String(e))),
        fp.TE.chain((rows) => {
          if (rows.length === 0) {
            done(kind, totals, processed);
            return TE.right(undefined);
          }

          ctx.logger.info.log(
            "Processing %s chunk skip=%d size=%d",
            kind,
            skip,
            rows.length,
          );

          return pipe(
            rows.map((row) => processSource({ kind, id: row.id })),
            fp.A.sequence(fp.TE.ApplicativePar),
            fp.TE.chain((counts) => {
              totals.sources += rows.length;
              totals.edges += counts.reduce((acc, count) => acc + count, 0);

              ctx.logger.info.log(
                "%s chunk done — sources: %d, edges: %d | totals: %d/%d",
                kind,
                rows.length,
                counts.reduce((acc, count) => acc + count, 0),
                totals.sources,
                totals.edges,
              );

              return loop(skip + rows.length, processed + rows.length);
            }),
          );
        }),
      );
    };

    return loop(0, 0);
  };

  await pipe(
    kinds,
    fp.A.traverse(fp.TE.ApplicativePar)((kind) => processKind(kind)),
    throwTE,
  );
};
