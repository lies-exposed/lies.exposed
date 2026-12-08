import { mockedContext } from "@liexp/backend/lib/test/context.js";
import { fp } from "@liexp/core/lib/fp/index.js";
import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { UNCATEGORIZED } from "@liexp/io/lib/http/Events/EventType.js";
import {
  type GetNetworkQuery,
  type NetworkGroupBy,
} from "@liexp/io/lib/http/Network/Network.js";
import { throwRTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { GroupArb } from "@liexp/test/lib/arbitrary/Group.arbitrary.js";
import { KeywordArb } from "@liexp/test/lib/arbitrary/Keyword.arbitrary.js";
import { LinkArb } from "@liexp/test/lib/arbitrary/Link.arbitrary.js";
import { MediaArb } from "@liexp/test/lib/arbitrary/Media.arbitrary.js";
import { UUIDArb } from "@liexp/test/lib/arbitrary/common/UUID.arbitrary.js";
import { getEventArbitrary } from "@liexp/test/lib/arbitrary/events/index.arbitrary.js";
import * as O from "effect/Option";
import fc from "fast-check";
import { type TaskEither } from "fp-ts/lib/TaskEither.js";
import { type MockInstance, describe, expect, test, vi } from "vitest";
import { mockDeep } from "vitest-mock-extended";
import { type ServerContext } from "../../../context/context.type.js";
import { createNetworkGraph } from "../createNetworkGraph.flow.js";

const event = (): Record<string, unknown> => {
  const sample = fc.sample(
    getEventArbitrary(UNCATEGORIZED.literals[0]),
    1,
  )[0] as Record<string, unknown>;

  return {
    ...sample,
    date: new Date(Date.UTC(2020, 0, 1)),
    createdAt: new Date(Date.UTC(2020, 0, 1)),
    updatedAt: new Date(Date.UTC(2020, 0, 1)),
    keywords: [],
    media: [],
    links: [],
    deletedAt: null,
  };
};

const terminalResults: Record<string, () => unknown> = {
  getMany: () => Promise.resolve([]),
  getManyAndCount: () => Promise.resolve([[], 0]),
  getCount: () => Promise.resolve(0),
  getRawMany: () => Promise.resolve([]),
  getRawOne: () => Promise.resolve(null),
  getOne: () => Promise.resolve(null),
  getRawAndEntities: () => Promise.resolve({ entities: [], raw: [] }),
  getQuery: () => Promise.resolve(""),
  getQueryAndParameters: () => ["", []],
  getParameters: () => [],
  execute: () => Promise.resolve([]),
};

const makeQueryBuilder = (): Record<string, unknown> => {
  const target: Record<string, unknown> = {};
  const proxy: Record<string, unknown> = new Proxy(target, {
    get: (_t, prop: string) => {
      if (typeof prop !== "string") {
        return undefined;
      }

      if (prop === "then" || prop === "constructor") {
        return undefined;
      }

      if (prop in terminalResults) {
        return terminalResults[prop];
      }

      if (!(prop in target)) {
        target[prop] = () => proxy;
      }

      return target[prop];
    },
  });

  return proxy;
};

/** Mocks a context method as returning a TaskEither right value. */
const mockTE = <A>(fn: unknown, value: () => A): void => {
  (
    fn as MockInstance<(...args: unknown[]) => TaskEither<unknown, A>>
  ).mockImplementation(() => fp.TE.right(value()));
};

/** Tuple value that also carries the record fields queries read. */
const tupleWithResults = (row: unknown): unknown => {
  const results = [row];

  return Object.assign([results], {
    results,
    entities: results,
    raw: [],
    total: 1,
    count: 1,
  });
};

/** Record shape searchEventV2Query destructures out of db.execQuery. */
const searchEventOutput = (): Record<string, unknown> => {
  const row = event();
  const results = [row];

  return {
    results,
    entities: results,
    raw: [],
    total: 1,
    count: 1,
    uncategorized: 0,
    deaths: 0,
    scientificStudies: 0,
    patents: 0,
    documentaries: 0,
    transactions: 0,
    quotes: 0,
    books: 0,
    firstDate: { firstDate: new Date(Date.UTC(2020, 0, 1)) },
    lastDate: { lastDate: new Date(Date.UTC(2021, 0, 1)) },
  };
};

/** Brands plain strings as UUIDs, keeping the tuple shape. */
const ids = <const T extends readonly string[]>(
  values: T,
): { [K in keyof T]: UUID } =>
  values.map((value) => value as UUID) as { [K in keyof T]: UUID };

/** Samples one value from a fast-check arbitrary. */
const sample = <A>(arb: fc.Arbitrary<A>): A => fc.sample(arb, 1)[0];

/** Group and media rows share a query builder, so one row satisfies both. */
const groupAndMediaOutput = (): Record<string, unknown> => ({
  ...sample(GroupArb),
  ...sample(MediaArb),
  id: sample(UUIDArb),
});

/** db.execQuery is called by many queries, each destructuring its own shape. */
const mockExecQuery = (ctx: ServerContext): void => {
  vi.mocked(ctx.db.execQuery).mockImplementation((q) => {
    const source = String(q);

    if (source.includes("resultsQuery")) {
      return fp.TE.right(searchEventOutput());
    }

    if (source.includes("getRawOne")) {
      return fp.TE.right({
        firstDate: new Date(Date.UTC(2020, 0, 1)),
        lastDate: new Date(Date.UTC(2021, 0, 1)),
      });
    }

    if (source.includes("ActorEntity")) {
      return fp.TE.right(tupleWithResults(sample(ActorArb)));
    }

    if (source.includes("LinkEntity")) {
      return fp.TE.right(tupleWithResults(sample(LinkArb)));
    }

    if (source.includes("getRawAndEntities")) {
      return fp.TE.right(tupleWithResults(sample(KeywordArb)));
    }

    if (source.includes("getManyAndCount")) {
      return fp.TE.right(tupleWithResults(groupAndMediaOutput()));
    }

    return fp.TE.right(tupleWithResults(event()));
  });
};

const buildContext = (): ServerContext => {
  const ctx = mockedContext({
    db: mockDeep<ServerContext["db"]>(),
    fs: mockDeep<ServerContext["fs"]>(),
  }) as unknown as ServerContext;

  ctx.db.manager.createQueryBuilder = vi.fn(() =>
    makeQueryBuilder(),
  ) as unknown as typeof ctx.db.manager.createQueryBuilder;

  ctx.fs.resolve = vi.fn((filePath: string) => filePath);

  mockExecQuery(ctx);
  mockTE(ctx.db.find, () => [event()]);
  mockTE(ctx.db.findOneOrFail, () => event());

  mockTE(ctx.fs.objectExists, () => false);
  mockTE(ctx.fs.writeObject, () => undefined);
  mockTE(ctx.fs.getObject, () => "");
  mockTE(ctx.fs.deleteObject, () => undefined);

  return ctx;
};

const writtenPaths = (ctx: ServerContext): string[] =>
  ((ctx.fs.writeObject as unknown as MockInstance).mock.calls ?? []).map(
    (args) => String(args[0]),
  );

const cachePath = async (
  q: GetNetworkQuery,
  isAdmin: boolean,
  ids: UUID[] = ["00000000-0000-4000-8000-000000000001" as UUID],
): Promise<string[]> => {
  const ctx = buildContext();
  await throwRTE(ctx)(createNetworkGraph(ACTORS.literals[0], ids, q, isAdmin));
  return writtenPaths(ctx);
};

const query = (overrides: Partial<GetNetworkQuery> = {}): GetNetworkQuery => ({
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
  ...overrides,
});

describe(createNetworkGraph.name, () => {
  test("writes the cache file exactly once", async () => {
    const paths = await cachePath(query(), false);

    expect(paths).toHaveLength(1);
    expect(paths[0]).toMatch(/networks\/actors\/[0-9a-f]+\.json$/);
  });

  test("keys the cache file on isAdmin", async () => {
    const [publicPath] = await cachePath(query(), false);
    const [adminPath] = await cachePath(query(), true);

    expect(publicPath).not.toBe(adminPath);
  });

  test("keys the cache file on actors, groups, keywords and dates", async () => {
    const base = (await cachePath(query(), false))[0];

    const actors = (
      await cachePath(query({ actors: O.some(["a" as UUID]) }), false)
    )[0];
    const groups = (
      await cachePath(query({ groups: O.some(["g" as UUID]) }), false)
    )[0];
    const keywords = (
      await cachePath(query({ keywords: O.some(["k" as UUID]) }), false)
    )[0];
    const dates = (
      await cachePath(
        query({
          startDate: O.some("2020-01-01"),
          endDate: O.some("2021-01-01"),
        }),
        false,
      )
    )[0];

    expect(base).toMatch(/networks\/actors\/[0-9a-f]+\.json$/);
    expect(actors).not.toBe(base);
    expect(groups).not.toBe(base);
    expect(keywords).not.toBe(base);
    expect(dates).not.toBe(base);
  });

  test("gives the same cache file for equivalent queries in a different order", async () => {
    const [a] = await cachePath(
      query({
        actors: O.some(ids(["actor-b", "actor-a"])),
        groups: O.some(ids(["group-b", "group-a"])),
        keywords: O.some(ids(["keyword-b", "keyword-a"])),
        relations: O.some([
          "keywords",
          "actors",
          "groups",
        ] as readonly NetworkGroupBy[]),
        startDate: O.some("2020-06-01"),
        endDate: O.some("2021-06-01"),
      }),
      false,
    );

    const [b] = await cachePath(
      query({
        keywords: O.some(ids(["keyword-a", "keyword-b"])),
        relations: O.some([
          "groups",
          "keywords",
          "actors",
        ] as readonly NetworkGroupBy[]),
        groups: O.some(ids(["group-a", "group-b"])),
        actors: O.some(ids(["actor-a", "actor-b"])),
        startDate: O.some("2020-06-01T00:00:00.000Z"),
        endDate: O.some("2021-06-01T00:00:00.000Z"),
      }),
      false,
    );

    expect(a).toBe(b);
  });
});
