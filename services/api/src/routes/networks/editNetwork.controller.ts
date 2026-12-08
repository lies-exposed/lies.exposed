import { RequestDecoder } from "@liexp/backend/lib/express/decoders/request.decoder.js";
import { authenticationHandler } from "@liexp/backend/lib/express/middleware/auth.middleware.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import {
  type NetworkGraphOutput,
  type NetworkType,
} from "@liexp/io/lib/http/Network/Network.js";
import {
  AdminRead,
  AdminEdit,
} from "@liexp/io/lib/http/auth/permissions/index.js";
import { Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import * as O from "effect/Option";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type TEControllerError } from "../../types/TEControllerError.js";
import { createEventNetworkGraph } from "#flows/networks/createEventNetworkGraph.flow.js";
import {
  createNetworkGraph,
  emptyGetNetworkQuery,
} from "#flows/networks/createNetworkGraph.flow.js";
import { AddEndpoint } from "#routes/endpoint.subscriber.js";
import { type Route } from "#routes/route.types.js";

export const MakeEditNetworkRoute: Route = (r, ctx) => {
  AddEndpoint(r, authenticationHandler([AdminEdit.literals[0]])(ctx))(
    Endpoints.Networks.Edit,
    ({ params: { type, id }, body }, req) => {
      const regenerate = O.getOrElse(body.regenerate, () => false);
      const getCreateNetworkT = (
        type: NetworkType,
        isAdmin: boolean,
      ): TEControllerError<NetworkGraphOutput> => {
        switch (type) {
          case "events": {
            return createEventNetworkGraph(id, isAdmin, regenerate)(ctx);
          }
        }

        return createNetworkGraph(
          type,
          [id],
          emptyGetNetworkQuery,
          isAdmin,
          regenerate,
        )(ctx);
      };

      return pipe(
        RequestDecoder.decodeNullableUser(req, [AdminRead.literals[0]])(ctx),
        TE.fromIO,
        TE.chain((user) => getCreateNetworkT(type, !!user)),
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
