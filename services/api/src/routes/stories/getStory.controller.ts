import { StoryEntity } from "@liexp/backend/lib/entities/Story.entity.js";
import { StoryIO } from "@liexp/backend/lib/io/story.io.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import { Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal } from "typeorm";
import { type Route } from "../route.types.js";
import { getStoryViewer, whereVisibleStories } from "./storyVisibility.js";
import { AddEndpoint } from "#routes/endpoint.subscriber.js";

export const MakeGetStoryRoute: Route = (r, ctx) => {
  AddEndpoint(r)(Endpoints.Story.Get, ({ params: { id } }, r) => {
    const viewer = getStoryViewer(r)(ctx);

    return pipe(
      ctx.db.findOneOrFail(StoryEntity, {
        where: whereVisibleStories(viewer, { id: Equal(id) }, {}),
        relations: { featuredImage: true },
        loadRelationIds: {
          relations: [
            "creator",
            "keywords",
            "links",
            "events",
            "groups",
            "actors",
            "media",
          ],
        },
        withDeleted: viewer.type !== "anonymous",
      }),
      TE.chainEitherK(StoryIO.decodeSingle),
      TE.map((data) => ({
        body: {
          data,
        },
        statusCode: 200,
      })),
    );
  });
};
