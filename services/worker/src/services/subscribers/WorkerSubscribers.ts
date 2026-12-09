import { type Subscriber } from "@liexp/backend/lib/providers/redis/Subscriber.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { type RTE } from "../../types.js";
import { RebuildEntityEdgesSubscriber } from "./entity-edges/RebuildEntityEdges.subscriber.js";
import { CreateEventFromURLSubscriber } from "./event/createEventFromURL.subscriber.js";
import { SearchLinksSubscriber } from "./link/searchLinks.subscriber.js";
import { TakeLinkScreenshotSubscriber } from "./link/takeLinkScreeenshot.subscriber.js";
import { CreateMediaThumbnailSubscriber } from "./media/createThumbnail.subscriber.js";
import { ExtractMediaExtraSubscriber } from "./media/extractMediaExtra.subscriber.js";
import { GenerateThumbnailSubscriber } from "./media/generateThumbnail.subscriber.js";
import { TransferFromExternalProviderSubscriber } from "./media/transferFromExternalProvider.subscriber.js";
import { ExtractEntitiesWithNLPSubscriber } from "./nlp/extractEntitiesWithNLP.subscriber.js";
import { ProcessJobDoneSubscriber } from "./queue/processOpenAIJobDone.subscriber.js";
import { SearchFromWikipediaSubscriber } from "./searchFromWikipedia.subscriber.js";
import { PostToSocialPlatformsSubscriber } from "./social-post/PostToSocialPlatforms.subscriber.js";
import { CreateEntityStatsSubscriber } from "./stats/CreateEntityStats.subscriber.js";
import { type WorkerContext } from "#context/context.js";
import { type WorkerError } from "#io/worker.error.js";

type AnyWorkerSubscriber = Pick<
  Subscriber<WorkerContext, never, string, WorkerError>,
  "channel" | "subscribe"
>;

export const WorkerSubscribers: RTE<void> = (ctx) => {
  const subscribers: AnyWorkerSubscriber[] = [
    // links
    SearchLinksSubscriber,
    TakeLinkScreenshotSubscriber,
    // media
    GenerateThumbnailSubscriber,
    CreateMediaThumbnailSubscriber,
    ExtractMediaExtraSubscriber,
    TransferFromExternalProviderSubscriber,
    // event
    CreateEventFromURLSubscriber,
    // entity edges
    RebuildEntityEdgesSubscriber,
    // social posts
    PostToSocialPlatformsSubscriber,
    // admin
    // nlp
    ExtractEntitiesWithNLPSubscriber,
    // wikipedia
    SearchFromWikipediaSubscriber,
    // stats
    CreateEntityStatsSubscriber,
    // queue
    ProcessJobDoneSubscriber,
  ];

  return pipe(
    subscribers,
    fp.A.traverse(fp.TE.ApplicativePar)((sub) =>
      pipe(
        sub.subscribe(ctx),
        fp.TE.map((handler) => ({
          handler,
          channel: sub.channel,
        })),
      ),
    ),
    fp.TE.chainIOK((handlers) => () => {
      ctx.redis.client.on("message", (channel, message) => {
        ctx.logger.debug.log(`Received message on channel ${channel}`);
        void pipe(
          handlers.filter((h) => h.channel === channel),
          fp.A.traverse(fp.T.ApplicativePar)(
            (sub) => () => sub.handler(message),
          ),
          fp.TE.fromTask,
          throwTE,
        );
      });
    }),
  );
};
