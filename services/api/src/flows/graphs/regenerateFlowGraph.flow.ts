import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import {
  type GetNetworkQuery,
  type NetworkGroupBy,
} from "@liexp/io/lib/http/Network/Network.js";
import {
  type FlowGraphOutput,
  type FlowGraphType,
} from "@liexp/io/lib/http/graphs/FlowGraph.js";
import * as O from "effect/Option";
import { type TEReader } from "../flow.types.js";
import { createFlowGraph } from "./createFlowGraph.flow.js";

const defaultFlowGraphQuery: GetNetworkQuery = {
  ids: O.none(),
  startDate: O.none(),
  endDate: O.none(),
  relations: O.some([
    "actors",
    "groups",
    "keywords",
  ] as readonly NetworkGroupBy[]),
  groups: O.none(),
  actors: O.none(),
  keywords: O.none(),
  emptyRelations: O.none(),
};

export const regenerateFlowGraph = (
  type: FlowGraphType,
  id: UUID,
  isAdmin: boolean,
): TEReader<FlowGraphOutput> =>
  createFlowGraph(type, id, defaultFlowGraphQuery, isAdmin);
