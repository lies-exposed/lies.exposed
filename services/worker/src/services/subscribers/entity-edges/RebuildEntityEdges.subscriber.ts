import { rebuildEntityEdges } from "@liexp/backend/lib/flows/entity-edges/rebuildEntityEdges.flow.js";
import { Subscriber } from "@liexp/backend/lib/providers/redis/Subscriber.js";
import { RebuildEntityEdgesPubSub } from "@liexp/backend/lib/pubsub/entity-edges/rebuildEntityEdges.pubSub.js";
import { fp } from "@liexp/core/lib/fp/index.js";
import { pipe } from "fp-ts/lib/function.js";
import { type RTE } from "../../../types.js";
import { toWorkerError } from "#io/worker.error.js";

export const RebuildEntityEdgesSubscriber = Subscriber(
  RebuildEntityEdgesPubSub,
  (payload): RTE<void> =>
    pipe(
      rebuildEntityEdges(payload),
      fp.RTE.mapLeft(toWorkerError),
      fp.RTE.map((): void => undefined),
    ),
);
