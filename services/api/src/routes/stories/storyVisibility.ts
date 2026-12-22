import { type JWTProviderContext } from "@liexp/backend/lib/context/jwt.context.js";
import { type LoggerContext } from "@liexp/backend/lib/context/logger.context.js";
import { type StoryEntity } from "@liexp/backend/lib/entities/Story.entity.js";
import { RequestDecoder } from "@liexp/backend/lib/express/decoders/request.decoder.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import {
  AdminCreate,
  AdminDelete,
  AdminEdit,
  AdminRead,
  type AuthPermission,
} from "@liexp/io/lib/http/auth/permissions/index.js";
import { type Request } from "express";
import * as E from "fp-ts/lib/Either.js";
import { Equal, type FindOptionsWhere, In, IsNull } from "typeorm";

const ADMIN_PERMISSIONS: AuthPermission[] = [
  AdminRead.literals[0],
  AdminCreate.literals[0],
  AdminEdit.literals[0],
  AdminDelete.literals[0],
];

/**
 * Who is reading stories: admins see everything, other signed-in users see
 * published stories plus their own, anonymous requests see published only.
 */
export type StoryViewer =
  { type: "admin" } | { type: "user"; id: UUID } | { type: "anonymous" };

export const getStoryViewer =
  <C extends LoggerContext & JWTProviderContext>(req: Request) =>
  (ctx: C): StoryViewer => {
    const auth = RequestDecoder.decodeUserOrServiceClient(req, [])(ctx)();
    if (E.isLeft(auth)) {
      return { type: "anonymous" };
    }

    const user = auth.right;
    if (user.permissions.some((p) => ADMIN_PERMISSIONS.includes(p))) {
      return { type: "admin" };
    }

    return { type: "user", id: "userId" in user ? user.userId : user.id };
  };

/**
 * Restrict a story `where` clause to the rows `viewer` is allowed to read.
 * The returned array is OR-ed by TypeORM.
 */
export const whereVisibleStories = (
  viewer: StoryViewer,
  where: FindOptionsWhere<StoryEntity>,
  requested: { draft?: boolean; creator?: UUID },
): FindOptionsWhere<StoryEntity>[] => {
  if (viewer.type === "admin") {
    return [where];
  }

  const clauses: FindOptionsWhere<StoryEntity>[] = [];

  if (requested.draft !== true) {
    // `deletedAt` is explicit because a signed-in user queries with deleted rows
    clauses.push({ ...where, draft: false, deletedAt: IsNull() });
  }

  if (
    viewer.type === "user" &&
    (requested.creator === undefined || requested.creator === viewer.id)
  ) {
    clauses.push({ ...where, creator: Equal(viewer.id) });
  }

  // an empty `where` array would match every row
  return clauses.length > 0 ? clauses : [{ id: In([]) }];
};
