/* eslint-disable @typescript-eslint/no-explicit-any */
import { mockedContext } from "@liexp/backend/lib/test/context.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import { describe, expect, test, vi } from "vitest";
import { type ServerContext } from "../../../context/context.type.js";
import { fetchEventsByRelation } from "../fetchByRelations.flow.js";

const TOTAL = 45;
const { infiniteSearch } = vi.hoisted(() => ({ infiniteSearch: vi.fn() }));

vi.mock("@liexp/backend/lib/queries/events/searchEventsV2.query.js", () => ({
  infiniteSearchEventQuery: infiniteSearch,
}));

describe("fetchEventsByRelation", () => {
  test("requests the unpaginated walker with ASC date order and returns all >20 events", async () => {
    infiniteSearch.mockImplementation(
      () => () =>
        TE.right(
          Array.from({ length: TOTAL }).map((_, i) => ({ id: `e-${i}` })),
        ),
    );

    const ctx = mockedContext<ServerContext>(
      {} as any,
    ) as unknown as ServerContext;
    const result = await fetchEventsByRelation("actors", ["a" as any], {
      actors: { _tag: "None" },
      groups: { _tag: "None" },
      keywords: { _tag: "None" },
    } as any)(ctx)();

    expect(result._tag).toBe("Right");
    expect((result as any).right).toHaveLength(TOTAL);
    expect(infiniteSearch.mock.calls[0][0].order).toEqual({ date: "ASC" });
    expect(infiniteSearch.mock.calls[0][0].take).toBeUndefined();
  });
});
