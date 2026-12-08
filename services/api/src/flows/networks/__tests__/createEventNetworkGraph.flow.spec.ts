import { mockedContext } from "@liexp/backend/lib/test/context.js";
import { fp } from "@liexp/core/lib/fp/index.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { UNCATEGORIZED } from "@liexp/io/lib/http/Events/EventType.js";
import { throwRTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { getEventArbitrary } from "@liexp/test/lib/arbitrary/events/index.arbitrary.js";
import fc from "fast-check";
import { type TaskEither } from "fp-ts/lib/TaskEither.js";
import { type MockInstance, describe, expect, test, vi } from "vitest";
import { mockDeep } from "vitest-mock-extended";
import { type ServerContext } from "../../../context/context.type.js";
import { createEventNetworkGraph } from "../createEventNetworkGraph.flow.js";

/** Terminal query builder results, everything else chains back to the builder. */
const terminalResults: Record<string, () => Promise<unknown>> = {
  getMany: () => Promise.resolve([]),
  getManyAndCount: () => Promise.resolve([[], 0]),
  getCount: () => Promise.resolve(0),
  getRawMany: () => Promise.resolve([]),
  getRawOne: () => Promise.resolve(null),
  getOne: () => Promise.resolve(null),
  getRawAndEntities: () => Promise.resolve({ entities: [], raw: [] }),
  getQuery: () => Promise.resolve(""),
  getQueryAndParameters: () => Promise.resolve(["", []]),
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

const event = () => {
  const sample = fc.sample(getEventArbitrary(UNCATEGORIZED.literals[0]), 1)[0];

  return {
    ...sample,
    keywords: [],
    media: [],
    links: [],
    deletedAt: null,
  };
};

/** Mocks a context method as returning a TaskEither right value. */
const mockTE = <A>(fn: unknown, value: () => A): void => {
  (
    fn as MockInstance<(...args: unknown[]) => TaskEither<unknown, A>>
  ).mockImplementation(() => fp.TE.right(value()));
};

const buildContext = (): ServerContext => {
  const ctx = mockedContext({
    db: mockDeep<ServerContext["db"]>(),
    fs: mockDeep<ServerContext["fs"]>(),
  }) as unknown as ServerContext;

  ctx.db.manager.createQueryBuilder = vi.fn(() =>
    makeQueryBuilder(),
  ) as unknown as typeof ctx.db.manager.createQueryBuilder;

  mockTE(ctx.db.execQuery, () => [[], 0]);
  mockTE(ctx.db.findOneOrFail, () => event());
  mockTE(ctx.db.find, () => [event()]);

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

describe(createEventNetworkGraph.name, () => {
  test("writes the cache file exactly once", async () => {
    const ctx = buildContext();
    const id = "00000000-0000-4000-8000-000000000001" as UUID;

    const out = await throwRTE(ctx)(createEventNetworkGraph(id, false));

    expect(ctx.fs.writeObject).toHaveBeenCalledTimes(1);
    expect(writtenPaths(ctx)[0]).toMatch(/networks\/events\/[0-9a-f]+\.json$/);
    expect(out.events).toHaveLength(1);
  });

  test("keys the cache file on isAdmin", async () => {
    const id = "00000000-0000-4000-8000-000000000002" as UUID;

    const publicCtx = buildContext();
    await throwRTE(publicCtx)(createEventNetworkGraph(id, false));

    const adminCtx = buildContext();
    await throwRTE(adminCtx)(createEventNetworkGraph(id, true));

    const [publicPath] = writtenPaths(publicCtx);
    const [adminPath] = writtenPaths(adminCtx);

    expect(publicCtx.fs.writeObject).toHaveBeenCalledTimes(1);
    expect(adminCtx.fs.writeObject).toHaveBeenCalledTimes(1);
    expect(publicPath).not.toBe(adminPath);
  });
});
