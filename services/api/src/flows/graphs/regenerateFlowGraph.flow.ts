import { fp, pipe } from "@liexp/core/lib/fp/index.js";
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
import { createFlowGraph, getFilePath } from "./createFlowGraph.flow.js";

export const defaultFlowGraphQuery: GetNetworkQuery = {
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

const deleteFlowGraph =
  (
    type: FlowGraphType,
    id: UUID,
    query: GetNetworkQuery,
    isAdmin: boolean,
  ): TEReader<void> =>
  (ctx) => {
    return pipe(
      getFilePath(type, id, query, isAdmin)(ctx),
      ctx.fs.deleteObject,
    );
  };

export const regenerateFlowGraph = (
  type: FlowGraphType,
  id: UUID,
  isAdmin: boolean,
): TEReader<FlowGraphOutput> => {
  return pipe(
    deleteFlowGraph(type, id, defaultFlowGraphQuery, isAdmin),
    fp.RTE.chain(() =>
      createFlowGraph(type, id, defaultFlowGraphQuery, isAdmin),
    ),
  );
};
