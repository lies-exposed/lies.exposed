import { RequestDecoder } from "@liexp/backend/lib/express/decoders/request.decoder.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import { type TemporalNetworkOutput } from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { AdminRead } from "@liexp/io/lib/http/auth/permissions/index.js";
import { Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type TEControllerError } from "../../types/TEControllerError.js";
import { createTemporalNetworkGraph } from "#flows/networks/createTemporalNetworkGraph.flow.js";
import { AddEndpoint } from "#routes/endpoint.subscriber.js";
import { type Route } from "#routes/route.types.js";

export const MakeGetTemporalNetworkRoute: Route = (r, ctx) => {
  AddEndpoint(r)(Endpoints.Networks.Custom.Temporal, ({ query }, req) => {
    const getTemporalNetwork = (
      isAdmin: boolean,
    ): TEControllerError<TemporalNetworkOutput> =>
      createTemporalNetworkGraph(query, isAdmin)(ctx);

    return pipe(
      RequestDecoder.decodeNullableUser(req, [AdminRead.literals[0]])(ctx),
      TE.fromIO,
      TE.chain((user) => getTemporalNetwork(!!user)),
      TE.map((data) => ({
        body: {
          data,
        },
        statusCode: 200,
      })),
    );
  });
};
