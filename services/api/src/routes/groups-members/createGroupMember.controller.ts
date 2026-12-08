import { GroupMemberEntity } from "@liexp/backend/lib/entities/GroupMember.entity.js";
import { authenticationHandler } from "@liexp/backend/lib/express/middleware/auth.middleware.js";
import { GroupMemberIO } from "@liexp/backend/lib/io/groupMember.io.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import { Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { removeUndefinedFromPayload } from "@liexp/shared/lib/utils/fp.utils.js";
import * as O from "fp-ts/lib/Option.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal } from "typeorm";
import { type Route } from "../route.types.js";
import {
  groupMemberSource,
  publishRebuildEntityEdges,
} from "#flows/entity-edges/publishRebuildEntityEdges.flow.js";
import { AddEndpoint } from "#routes/endpoint.subscriber.js";

export const MakeCreateGroupMemberRoute: Route = (
  r,
  { db, logger, jwt, redis, s3: _s3 },
) => {
  AddEndpoint(r, authenticationHandler(["admin:create"])({ logger, jwt }))(
    Endpoints.GroupMember.Create,
    ({ body }) => {
      const saveData = {
        ...removeUndefinedFromPayload(body),
        group: { id: body.group },
        actor: { id: body.actor },
        endDate: O.toNullable(body.endDate),
      };
      return pipe(
        db.save(GroupMemberEntity, [saveData]),
        TE.chain(([page]) =>
          db.findOneOrFail(GroupMemberEntity, {
            where: { id: Equal(page.id) },
            relations: { actor: true, group: true },
          }),
        ),
        TE.chainEitherK((g) => GroupMemberIO.decodeSingle(g)),
        TE.chainFirst((g) =>
          publishRebuildEntityEdges(groupMemberSource(g.id))({ redis, logger }),
        ),
        TE.map((page) => ({
          body: {
            data: page,
          },
          statusCode: 201,
        })),
      );
    },
  );
};
