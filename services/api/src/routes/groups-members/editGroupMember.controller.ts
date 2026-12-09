import { GroupMemberEntity } from "@liexp/backend/lib/entities/GroupMember.entity.js";
import { authenticationHandler } from "@liexp/backend/lib/express/middleware/auth.middleware.js";
import { GroupMemberIO } from "@liexp/backend/lib/io/groupMember.io.js";
import { foldOptionals } from "@liexp/backend/lib/utils/foldOptionals.utils.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import { Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal } from "typeorm";
import {
  groupMemberSource,
  publishRebuildEntityEdges,
} from "#flows/entity-edges/publishRebuildEntityEdges.flow.js";
import { AddEndpoint } from "#routes/endpoint.subscriber.js";
import { type Route } from "#routes/route.types.js";

export const MakeEditGroupMemberRoute: Route = (r, ctx): void => {
  AddEndpoint(r, authenticationHandler(["admin:edit"])(ctx))(
    Endpoints.GroupMember.Edit,
    ({ params: { id }, body }) => {
      ctx.logger.debug.log("Edit group member %s with %O", id, body);

      const updateData = foldOptionals(body);
      return pipe(
        ctx.db.update(GroupMemberEntity, id, {
          ...updateData,
          group: { id: updateData.group },
          actor: { id: updateData.actor },
        }),
        TE.chain(() =>
          ctx.db.findOneOrFail(GroupMemberEntity, {
            where: { id: Equal(id) },
            relations: { actor: true, group: true },
          }),
        ),
        TE.chainEitherK((gm) => GroupMemberIO.decodeSingle(gm)),
        TE.chainFirst((gm) =>
          publishRebuildEntityEdges(groupMemberSource(gm.id))(ctx),
        ),
        TE.map((data) => ({
          body: {
            data,
          },
          statusCode: 200,
        })),
      );
    },
  );
};
