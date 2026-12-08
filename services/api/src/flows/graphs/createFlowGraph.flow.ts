import * as path from "path";
import { getOlderThanOr } from "@liexp/backend/lib/flows/fs/getOlderThanOr.flow.js";
import { EventV2IO } from "@liexp/backend/lib/io/event/eventV2.io.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { type Logger } from "@liexp/core/lib/logger/index.js";
import type * as Actor from "@liexp/io/lib/http/Actor.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { EventTotalsMonoid } from "@liexp/io/lib/http/Events/EventTotals.js";
import type * as Events from "@liexp/io/lib/http/Events/index.js";
import type * as Group from "@liexp/io/lib/http/Group.js";
import type * as Keyword from "@liexp/io/lib/http/Keyword.js";
import type * as Media from "@liexp/io/lib/http/Media/index.js";
import {
  type GetNetworkQuery,
  type NetworkLink,
} from "@liexp/io/lib/http/Network/Network.js";
import {
  type FlowGraphOutput,
  type FlowGraphType,
} from "@liexp/io/lib/http/graphs/FlowGraph.js";
import { getTotals } from "@liexp/shared/lib/helpers/event/events-mapper.helper.js";
import { getRelationIds } from "@liexp/shared/lib/helpers/event/getEventRelationIds.js";
import {
  differenceInDays,
  subYears,
} from "@liexp/shared/lib/utils/date.utils.js";
import { cleanItemsFromSlateFields } from "../../utils/clean.utils.js";
import { fetchEventsByRelation } from "../events/fetchByRelations.flow.js";
import { fetchEventsRelations } from "../events/fetchEventsRelations.flow.js";
import { type Flow, type TEReader } from "../flow.types.js";
import { graphCacheKey } from "./graphCacheKey.js";
import { type ServerContext } from "#context/context.type.js";

interface NetworkLinkInput {
  source: string;
  target: string;
  fill: string;
  stroke: string;
  sourceType: NetworkLink["sourceType"];
  value: number;
  name?: string;
}

const ordByDate = pipe(
  fp.N.Ord,
  fp.Ord.contramap((n: Events.Event) => differenceInDays(n.date, new Date())),
);

/** Strict chronological ordering (oldest first), at millisecond resolution. */
const ordByDateAsc = pipe(
  fp.N.Ord,
  fp.Ord.contramap((n: Events.Event) => new Date(n.date).getTime()),
);

const updateMap =
  (m: Map<string, NetworkLinkInput[]>, sourceType: NetworkLink["sourceType"]) =>
  (
    ids: { id: string; color?: string; name?: string; fullName?: string }[],
    eId: string,
  ) => {
    return pipe(
      ids,
      fp.A.map((a) =>
        pipe(
          m,
          fp.Map.lookup(fp.S.Eq)(a.id),
          fp.O.chain((links) =>
            pipe(
              links,
              fp.A.last,
              fp.O.map((l) =>
                links.concat({
                  source: l.target,
                  stroke: a.color ?? "",
                  fill: a.color ?? "",
                  sourceType,
                  value: 1,
                  target: eId,
                }),
              ),
            ),
          ),
          fp.O.getOrElse(
            () =>
              [
                {
                  source: a.id,
                  name: a.name ?? a.fullName,
                  fill: a.color ?? "",
                  stroke: a.color ?? "",
                  sourceType,
                  value: 1,
                  target: eId,
                },
              ] as NetworkLinkInput[],
          ),
          (links): [string, NetworkLinkInput[]] => [a.id, links],
        ),
      ),
      fp.A.reduce(m, (acc, entry) =>
        pipe(acc, fp.Map.upsertAt(fp.S.Eq)(entry[0], entry[1])),
      ),
    );
  };

export const getFlowGraph =
  ({
    events,
    actors,
    groups,
    keywords,
    media,
  }: {
    events: readonly Events.Event[];
    actors: readonly Actor.Actor[];
    groups: readonly Group.Group[];
    keywords: readonly Keyword.Keyword[];
    media: readonly Media.Media[];
  }) =>
  (l: Logger): FlowGraphOutput => {
    l.debug.log("Actors %O", actors);

    const { startDate, endDate } = pipe(
      events,
      fp.A.sortBy([ordByDate]),
      (arr) => ({
        startDate: pipe(
          arr,
          fp.A.head,
          fp.O.map((ev) => ev.date),
          fp.O.getOrElse(() => subYears(new Date(), 1)),
        ),
        endDate: pipe(
          arr,
          fp.A.last,
          fp.O.map((ev) => ev.date),
          fp.O.getOrElse(() => new Date()),
        ),
      }),
    );

    const initialResult = {
      actorLinks: new Map<string, NetworkLinkInput[]>(),
      groupLinks: new Map<string, NetworkLinkInput[]>(),
      keywordLinks: new Map<string, NetworkLinkInput[]>(),
      totals: EventTotalsMonoid.empty,
    };

    const graph = pipe(
      events,
      fp.A.sortBy([ordByDateAsc]),
      fp.A.reduce(initialResult, (acc, n) => {
        const {
          actors: eventActors,
          groups: eventGroups,
          keywords: eventKeywords,
        } = getRelationIds(n);

        const actorLinks = updateMap(acc.actorLinks, "actors")(
          actors.filter((a) => eventActors.includes(a.id)),
          n.id,
        );
        const groupLinks = updateMap(acc.groupLinks, "groups")(
          groups.filter((g) => eventGroups.includes(g.id)),
          n.id,
        );

        const keywordLinks = updateMap(acc.keywordLinks, "keywords")(
          keywords.filter((g) => eventKeywords.includes(g.id)),
          n.id,
        );

        return {
          groupLinks,
          actorLinks,
          keywordLinks,
          totals: getTotals(acc.totals, n),
        };
      }),
    );

    l.debug.log("Actor links %O", graph.actorLinks);

    const actorLinks = pipe(
      fp.Map.toArray(fp.S.Ord)(graph.actorLinks),
      fp.A.map(([_k, links]) => links),
      fp.A.flatten,
    );

    l.debug.log("Actor links %O", actorLinks);

    const groupLinks = pipe(
      fp.Map.toArray(fp.S.Ord)(graph.groupLinks),
      fp.A.map(([_k, links]) => links),
      fp.A.flatten,
    );

    const keywordLinks = pipe(
      fp.Map.toArray(fp.S.Ord)(graph.keywordLinks),
      fp.A.map(([_k, links]) => links),
      fp.A.flatten,
    );

    return {
      startDate,
      endDate,
      events,
      groups: cleanItemsFromSlateFields(groups),
      actors: cleanItemsFromSlateFields(actors),
      keywords,
      media,
      eventLinks: [],
      selectedLinks: [],
      keywordLinks: keywordLinks as NetworkLink[],
      actorLinks: actorLinks as NetworkLink[],
      groupLinks: groupLinks as NetworkLink[],
      totals: graph.totals,
    };
  };

export const getFilePath: Flow<
  [FlowGraphType, UUID, GetNetworkQuery, boolean],
  string
> = (type, id, query, isAdmin) => (ctx) => {
  const networkId = graphCacheKey({ type, ids: [id], query, isAdmin });
  return path.resolve(
    ctx.config.dirs.cwd,
    `temp/graphs/flows/${type}/${networkId}.json`,
  );
};

export const createFlowGraph = (
  type: FlowGraphType,
  id: UUID,
  networkQuery: GetNetworkQuery,
  isAdmin: boolean,
): TEReader<FlowGraphOutput> => {
  const { relations, emptyRelations, ...query } = networkQuery;
  const createFlowGraphTask = pipe(
    fp.RTE.ask<ServerContext>(),
    fp.RTE.chainTaskEitherK(
      fetchEventsByRelation(type, [id], {
        ...query,
        relations,
        emptyRelations,
      }),
    ),
    fp.RTE.chainEitherK((results) => pipe(results, EventV2IO.decodeMany)),
    fp.RTE.chain((events) =>
      pipe(
        fetchEventsRelations(events, isAdmin),
        fp.RTE.chain((results) =>
          fp.RTE.fromReader((ctx: ServerContext) =>
            getFlowGraph({ ...results, events })(ctx.logger),
          ),
        ),
      ),
    ),
  );

  return pipe(
    fp.RTE.ask<ServerContext>(),
    fp.RTE.map(getFilePath(type, id, networkQuery, isAdmin)),
    fp.RTE.chain((fileName) =>
      getOlderThanOr(fileName, 6)(createFlowGraphTask),
    ),
  );
};
