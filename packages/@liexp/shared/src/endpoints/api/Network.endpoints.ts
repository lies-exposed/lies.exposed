import { OptionFromNullishToNull } from "@liexp/io/lib/http/Common/OptionFromNullishToNull.js";
import { ListOutput, Output } from "@liexp/io/lib/http/Common/Output.js";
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
import { GetListQuery } from "@liexp/io/lib/http/Query/index.js";
import { StatsType } from "@liexp/io/lib/http/Stats.js";
import { Endpoint, ResourceEndpoints } from "@ts-endpoint/core";
import { Schema } from "effect";

const SingleOutput = Output(NetworkGraphOutput).annotations({
  title: "Network",
});
const OutputList = ListOutput(Schema.Any, "NetworkList");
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

export const List = Endpoint({
  Method: "GET",
  getPath: () => "/networks",
  Input: {
    Query: Schema.Struct({
      ...GetListQuery.fields,
      type: StatsType,
      id: Schema.String,
    }),
  },
  Output: OutputList,
});

export const Create = Endpoint({
  Method: "POST",
  getPath: () => "/networks",
  Input: {
    Query: undefined,
    Body: Schema.Unknown,
  },
  Output: SingleOutput,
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

export const Delete = Endpoint({
  Method: "DELETE",
  getPath: ({ id }) => `/networks/${id}`,
  Input: {
    Query: undefined,
    Params: Schema.Struct({ id: UUID }),
  },
  Output: SingleOutput,
});

export const networks = ResourceEndpoints({
  Get,
  Edit,
  List,
  Create,
  Delete,
  Custom: {
    Temporal,
  },
});
