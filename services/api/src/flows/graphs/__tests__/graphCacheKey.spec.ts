import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type NetworkGroupBy } from "@liexp/io/lib/http/Network/Network.js";
import * as O from "effect/Option";
import { describe, expect, test } from "vitest";
import {
  type GraphCacheKeyInput,
  graphCacheKey,
  normaliseGraphCacheKeyParts,
} from "../graphCacheKey.js";

type Query = GraphCacheKeyInput["query"];

const uuids = (...values: string[]): O.Option<readonly UUID[]> =>
  O.some(values.map((v) => v as UUID));

const rels = (
  ...values: NetworkGroupBy[]
): O.Option<readonly NetworkGroupBy[]> => O.some(values);

const q = (overrides: Partial<Query> = {}): Query => ({
  startDate: O.none(),
  endDate: O.none(),
  relations: O.none(),
  emptyRelations: O.none(),
  actors: O.none(),
  groups: O.none(),
  keywords: O.none(),
  ...overrides,
});

const key = (
  query: Query,
  isAdmin = false,
  type = "actors",
  ids: readonly (UUID | string)[] = ["network-1"],
) => graphCacheKey({ type, ids, query, isAdmin });

describe(graphCacheKey.name, () => {
  test("gives different keys for different actors", () => {
    expect(key(q({ actors: uuids("actor-a", "actor-b") }))).not.toBe(
      key(q({ actors: uuids("actor-c") })),
    );
  });

  test("gives different keys for different groups", () => {
    expect(key(q({ groups: uuids("group-a") }))).not.toBe(
      key(q({ groups: uuids("group-b") })),
    );
  });

  test("gives different keys for different keywords", () => {
    expect(key(q({ keywords: uuids("keyword-a") }))).not.toBe(
      key(q({ keywords: uuids("keyword-b") })),
    );
  });

  test("gives different keys for different start/end dates", () => {
    const base = q();
    expect(key(q({ startDate: O.some("2020-01-01") }))).not.toBe(key(base));
    expect(key(q({ endDate: O.some("2020-01-01") }))).not.toBe(key(base));
    expect(
      key(
        q({ startDate: O.some("2020-01-01"), endDate: O.some("2021-01-01") }),
      ),
    ).not.toBe(key(q({ startDate: O.some("2021-01-01"), endDate: O.none() })));
  });

  test("gives different keys for different relations and emptyRelations", () => {
    expect(key(q({ relations: rels("actors", "keywords") }))).not.toBe(
      key(q({ relations: rels("groups") })),
    );
    expect(key(q({ emptyRelations: O.some(true) }))).not.toBe(
      key(q({ emptyRelations: O.some(false) })),
    );
    expect(key(q({ emptyRelations: O.some(true) }))).not.toBe(key(q()));
  });

  test("gives different keys for admin and public requests", () => {
    const query = q({
      actors: uuids("actor-a"),
      startDate: O.some("2020-01-01"),
    });

    expect(key(query, true)).not.toBe(key(query, false));
    expect(key(query, true)).toBe(key(query, true));
  });

  test("gives different keys for different types and ids", () => {
    expect(key(q(), false, "actors")).not.toBe(key(q(), false, "groups"));
    expect(key(q(), false, "actors", ["network-1"])).not.toBe(
      key(q(), false, "actors", ["network-2"]),
    );
  });

  test("gives the same key for equivalent queries in a different order", () => {
    const a = key(
      q({
        actors: uuids("actor-b", "actor-a", "actor-a"),
        groups: uuids("group-b", "group-a"),
        keywords: uuids("keyword-b", "keyword-a"),
        relations: rels("keywords", "actors", "groups"),
        startDate: O.some("2020-06-01"),
        endDate: O.some("2021-06-01"),
      }),
    );

    const b = key(
      q({
        keywords: uuids("keyword-a", "keyword-b"),
        relations: rels("groups", "keywords", "actors"),
        groups: uuids("group-a", "group-b"),
        actors: uuids("actor-a", "actor-b"),
        endDate: O.some(new Date(Date.UTC(2021, 5, 1))),
        startDate: O.some(new Date(Date.UTC(2020, 5, 1))),
      }),
    );

    expect(a).toBe(b);
  });

  test("normalises every query field into sorted string parts", () => {
    const parts = normaliseGraphCacheKeyParts({
      type: " actors ",
      ids: ["network-2", "network-1"],
      query: q({
        actors: uuids("actor-b", "actor-a"),
        groups: uuids("group-a"),
        keywords: O.none(),
        relations: O.some(["keywords", "actors"] as const),
        startDate: O.some("2020-01-01"),
        endDate: O.none(),
        emptyRelations: O.some(true),
      }),
      isAdmin: true,
    });

    expect(Object.keys(parts)).toEqual([...Object.keys(parts)].sort());
    expect(parts).toMatchObject({
      type: "actors",
      ids: "network-1,network-2",
      actors: "actor-a,actor-b",
      groups: "group-a",
      keywords: "",
      relations: "actors,keywords",
      startDate: "2020-01-01T00:00:00.000Z",
      endDate: "",
      emptyRelations: "true",
      isAdmin: "true",
    });
  });

  test("is stable across calls", () => {
    const query = q({ actors: uuids("actor-a") });
    expect(key(query, true)).toBe(key(query, true));
  });
});
