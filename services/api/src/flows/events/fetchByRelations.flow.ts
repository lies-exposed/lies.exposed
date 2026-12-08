import { type EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { infiniteSearchEventQuery } from "@liexp/backend/lib/queries/events/searchEventsV2.query.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { EVENTS } from "@liexp/io/lib/http/Events/index.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { KEYWORDS } from "@liexp/io/lib/http/Keyword.js";
import {
  type GetNetworkQuery,
  type NetworkType,
} from "@liexp/io/lib/http/Network/Network.js";
import * as O from "effect/Option";
import * as TE from "fp-ts/lib/TaskEither.js";
import { type TEReader } from "#flows/flow.types.js";
import { toControllerError } from "#io/ControllerError.js";

/** Accepts a plain date string or an effect Option of one. */
const dateOption = (
  d: O.Option<string> | string | null | undefined,
): O.Option<Date> => {
  if (d == null) {
    return O.none();
  }

  if (typeof d === "string") {
    return O.some(new Date(d));
  }

  const option = d;
  return O.isNone(option) ? O.none() : O.some(new Date(option.value));
};

export const fetchEventsByRelation =
  (
    type: NetworkType,
    ids: UUID[],
    { actors, groups, keywords, startDate, endDate }: GetNetworkQuery,
  ): TEReader<readonly EventV2Entity[]> =>
  (ctx) => {
    const nonEmptyIds = pipe(ids, fp.NEA.fromArray);

    return pipe(
      nonEmptyIds,
      TE.fromOption(() => toControllerError(new Error("ids can't be empty"))),
      TE.chain((ids) =>
        infiniteSearchEventQuery({
          order: { date: "ASC" },
          startDate: dateOption(startDate),
          endDate: dateOption(endDate),
          ids: type === EVENTS.literals[0] ? O.some(ids) : O.none(),
          actors:
            type === ACTORS.literals[0]
              ? pipe(
                  ids.concat(
                    pipe(
                      actors,
                      fp.O.map((kk): readonly UUID[] => kk),
                      fp.O.getOrElse((): readonly UUID[] => []),
                    ),
                  ),
                  O.some,
                )
              : O.none(),
          groups:
            type === GROUPS.literals[0]
              ? pipe(
                  ids.concat(
                    pipe(
                      groups,
                      fp.O.map((kk): readonly UUID[] => kk),
                      fp.O.getOrElse((): readonly UUID[] => []),
                    ),
                  ),
                  O.some,
                )
              : O.none(),
          keywords:
            type === KEYWORDS.literals[0]
              ? pipe(
                  ids.concat(
                    pipe(
                      keywords,
                      fp.O.map((kk): readonly UUID[] => kk),
                      fp.O.getOrElse((): readonly UUID[] => []),
                    ),
                  ),
                  O.some,
                )
              : O.none(),
        })(ctx),
      ),
    );
  };
