import { type LoggerContext } from "@liexp/backend/lib/context/logger.context.js";
import { type RedisContext } from "@liexp/backend/lib/context/redis.context.js";
import { type EntityEdgeSource } from "@liexp/backend/lib/flows/entity-edges/entityEdge.mapper.js";
import { RebuildEntityEdgesPubSub } from "@liexp/backend/lib/pubsub/entity-edges/rebuildEntityEdges.pubSub.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type TEReader } from "#flows/flow.types.js";

/** The smallest context the publish flow needs. */
export type PublishContext = RedisContext & LoggerContext;

export const eventSource = (id: string): EntityEdgeSource => ({
  kind: "event",
  id,
});

export const groupMemberSource = (id: string): EntityEdgeSource => ({
  kind: "group_member",
  id,
});

export const actorRelationSource = (id: string): EntityEdgeSource => ({
  kind: "actor_relation",
  id,
});

/**
 * Publishes a rebuild message for a single source record so the worker
 * recomputes that record's materialised edges.
 *
 * Edge rebuilds are derived data: a failed publish is logged rather than
 * propagated, so a Redis hiccup never fails an otherwise successful write. The
 * `backfill-entity-edges` CLI can always recompute the edges afterwards.
 */
export const publishRebuildEntityEdges =
  <C extends PublishContext>(source: EntityEdgeSource): TEReader<void, C> =>
  (ctx) =>
    pipe(
      RebuildEntityEdgesPubSub.publish({
        kind: source.kind,
        id: source.id,
      })(ctx),
      TE.map(() => undefined),
      TE.orElse((e) =>
        pipe(
          TE.of(
            ctx.logger.warn.log(
              "Failed to publish entity edge rebuild for %s %s: %O",
              source.kind,
              source.id,
              e,
            ),
          ),
          TE.map(() => undefined),
        ),
      ),
    );
