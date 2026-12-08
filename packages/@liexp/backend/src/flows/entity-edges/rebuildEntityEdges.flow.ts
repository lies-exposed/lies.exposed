import { pipe } from "@liexp/core/lib/fp/index.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { type ReaderTaskEither } from "fp-ts/lib/ReaderTaskEither.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal, type FindOptionsWhere } from "typeorm";
import { type DatabaseContext } from "../../context/db.context.js";
import { type LoggerContext } from "../../context/logger.context.js";
import { ActorRelationEntity } from "../../entities/ActorRelation.entity.js";
import { EntityEdgeEntity } from "../../entities/EntityEdge.entity.js";
import { EventV2Entity } from "../../entities/Event.v2.entity.js";
import { GroupMemberEntity } from "../../entities/GroupMember.entity.js";
import { ServerError } from "../../errors/ServerError.js";
import {
  mapEntityEdgeSource,
  type EntityEdgeSource,
} from "./entityEdge.mapper.js";

const loadSource =
  (source: EntityEdgeSource) =>
  <C extends DatabaseContext & LoggerContext>(
    ctx: C,
  ): TE.TaskEither<
    ServerError,
    EventV2Entity | GroupMemberEntity | ActorRelationEntity
  > => {
    switch (source.kind) {
      case "event":
        return pipe(
          ctx.db.findOneOrFail(EventV2Entity, {
            where: { id: source.id as UUID },
          }),
          TE.mapLeft(ServerError.fromUnknown),
        );
      case "group_member":
        return pipe(
          ctx.db.findOneOrFail(GroupMemberEntity, {
            where: { id: Equal(source.id as UUID) },
            relations: { actor: true, group: true },
          }),
          TE.mapLeft(ServerError.fromUnknown),
        );
      case "actor_relation":
        return pipe(
          ctx.db.findOneOrFail(ActorRelationEntity, {
            where: { id: Equal(source.id as UUID) },
            relations: { actor: true, relatedActor: true },
          }),
          TE.mapLeft(ServerError.fromUnknown),
        );
    }
  };

/**
 * Scopes the delete to the edges derived from a single source record, so a
 * source that maps to zero drafts still only removes its own edges instead of
 * every edge of that source kind.
 */
const deleteCriteria = (
  source: EntityEdgeSource,
): FindOptionsWhere<EntityEdgeEntity> => ({
  sourceKind: source.kind,
  sourceRecordId: source.id as UUID,
});

export const rebuildEntityEdges = <C extends DatabaseContext & LoggerContext>(
  source: EntityEdgeSource,
): ReaderTaskEither<C, ServerError, EntityEdgeEntity[]> => {
  return (ctx) =>
    pipe(
      loadSource(source)(ctx),
      TE.chain((record) => {
        const drafts = mapEntityEdgeSource(source, record);

        ctx.logger.debug.log(
          "Rebuilding %d entity edge(s) for source %s %s",
          drafts.length,
          source.kind,
          source.id,
        );

        return pipe(
          ctx.db.delete(EntityEdgeEntity, deleteCriteria(source)),
          TE.mapLeft(ServerError.fromUnknown),
          TE.chain(() =>
            pipe(
              ctx.db.save(EntityEdgeEntity, drafts),
              TE.mapLeft(ServerError.fromUnknown),
            ),
          ),
        );
      }),
    );
};
