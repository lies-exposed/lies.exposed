import { OptionFromNullishToNull } from "@liexp/io/lib/http/Common/OptionFromNullishToNull.js";
import { Output } from "@liexp/io/lib/http/Common/Output.js";
import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import {
  GetNetworkParams,
  GetNetworkQuery,
  NetworkGraphOutput,
} from "@liexp/io/lib/http/Network/Network.js";
import {
  GetTemporalNetworkQuery,
  TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { Endpoint, ResourceEndpoints } from "@ts-endpoint/core";
import { Schema } from "effect";

const SingleOutput = Output(NetworkGraphOutput).annotations({
  title: "Network",
});
const TemporalOutput = Output(TemporalNetworkOutput).annotations({
  title: "TemporalNetwork",
});

export const Temporal = Endpoint({
  Method: "GET",
  getPath: () => "/networks/temporal",
  Input: {
    Query: GetTemporalNetworkQuery,
    Params: undefined,
  },
  Output: TemporalOutput,
});

export const Get = Endpoint({
  Method: "GET",
  getPath: ({ type }) => `/networks/${type}`,
  Input: {
    Query: GetNetworkQuery,
    Params: GetNetworkParams,
  },
  Output: SingleOutput,
});

export const Edit = Endpoint({
  Method: "PUT",
  getPath: ({ type, id }) => `/networks/${type}/${id}`,
  Input: {
    Params: Schema.Struct({ ...GetNetworkParams.fields, id: UUID }),
    Body: Schema.Struct({
      regenerate: OptionFromNullishToNull(Schema.Boolean),
    }),
  },
  Output: SingleOutput,
});

export const networks = ResourceEndpoints({
  Get,
  Edit,
  Custom: {
    Temporal,
  },
});
