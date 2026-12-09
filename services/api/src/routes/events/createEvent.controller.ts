import { EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { RequestDecoder } from "@liexp/backend/lib/express/decoders/request.decoder.js";
import { authenticationHandler } from "@liexp/backend/lib/express/middleware/auth.middleware.js";
import { EventV2IO } from "@liexp/backend/lib/io/event/eventV2.io.js";
import { GetQueueProvider } from "@liexp/backend/lib/providers/queue.provider.js";
import { createEventQuery } from "@liexp/backend/lib/queries/events/createEvent.query.js";
import { UserRepository } from "@liexp/backend/lib/services/entity-repository.service.js";
import { LoggerService } from "@liexp/backend/lib/services/logger/logger.service.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import {
  type Event,
  EventFromURLBody,
  EVENTS,
} from "@liexp/io/lib/http/Events/index.js";
import { OpenAICreateEventFromURLType } from "@liexp/io/lib/http/Queue/event/CreateEventFromURLQueue.js";
import { PendingStatus } from "@liexp/io/lib/http/Queue/index.js";
import { AdminCreate } from "@liexp/io/lib/http/auth/permissions/index.js";
import { Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { Schema } from "effect";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal } from "typeorm";
import { type ControllerError } from "../../io/ControllerError.js";
import {
  eventSource,
  publishRebuildEntityEdges,
} from "#flows/entity-edges/publishRebuildEntityEdges.flow.js";
import { AddEndpoint } from "#routes/endpoint.subscriber.js";
import { type Route } from "#routes/route.types.js";

export const CreateEventRoute: Route = (r, ctx) => {
  AddEndpoint(r, authenticationHandler(["admin:create"])(ctx))(
    Endpoints.Event.Create,
    ({ body }, req) => {
      return pipe(
        RequestDecoder.decodeUserFromRequest(req, [AdminCreate.literals[0]])(
          ctx,
        ),
        TE.fromIOEither,
        TE.chain((u) =>
          UserRepository.findOneOrFail({ where: { id: Equal(u.id) } })(ctx),
        ),
        TE.chain(
          (_user): TE.TaskEither<ControllerError, { success: true } | Event> =>
            Schema.is(EventFromURLBody)(body)
              ? pipe(
                  uuid(),
                  TE.right,
                  TE.chainFirst((id) =>
                    GetQueueProvider.queue(
                      OpenAICreateEventFromURLType.literals[0],
                    ).addJob({
                      id,
                      status: PendingStatus.literals[0],
                      type: OpenAICreateEventFromURLType.literals[0],
                      resource: EVENTS.literals[0],
                      error: null,
                      result: null,
                      prompt: null,
                      data: {
                        type: body.type,
                        url: body.url,
                        date: body.date,
                      },
                    })(ctx),
                  ),
                  TE.map((_id) => ({ success: true })),
                )
              : pipe(
                  createEventQuery(body)(ctx),
                  TE.chain((data) => ctx.db.save(EventV2Entity, [data])),
                  TE.chain(([event]) =>
                    ctx.db.findOneOrFail(EventV2Entity, {
                      where: { id: Equal(event.id) },
                      loadRelationIds: {
                        relations: ["media", "links", "keywords"],
                      },
                    }),
                  ),
                  TE.chainEitherK(EventV2IO.decodeSingle),
                  TE.chainFirst((event) =>
                    publishRebuildEntityEdges(eventSource(event.id))(ctx),
                  ),
                ),
        ),
        LoggerService.TE.debug(ctx, "Create data %O"),
        TE.map((data) => ({
          body: {
            data,
          },
          statusCode: 201,
        })),
      );
    },
  );
};
