/* eslint-disable @typescript-eslint/no-explicit-any */
import { type Logger } from "@liexp/core/lib/logger/index.js";
import { describe, expect, test, vi } from "vitest";
import { getFlowGraph } from "../createFlowGraph.flow.js";

const logger = { debug: { log: vi.fn() } } as unknown as Logger;

describe("getFlowGraph", () => {
  test("keeps all >20 events and links them in chronological order", () => {
    const N = 30;
    const actor = { id: "actor-1", fullName: "A", color: "000000" };
    const events = Array.from({ length: N }).map((_, i) => ({
      id: `e-${i}`,
      type: "Uncategorized",
      date: new Date(Date.UTC(2020, 0, 1 + i)),
      payload: { actors: ["actor-1"], groups: [], groupsMembers: [] },
      keywords: [],
      media: [],
      links: [],
    }));
    // shuffle deterministically
    const shuffled = [...events].sort(
      (a, b) => ((+a.date * 7) % 13) - ((+b.date * 7) % 13),
    );

    const out = getFlowGraph({
      events: shuffled as any,
      actors: [actor as any],
      groups: [],
      keywords: [],
      media: [],
    })(logger);

    expect(out.events).toHaveLength(N);
    expect(out.actorLinks).toHaveLength(N);
    expect(out.startDate).toEqual(events[0].date);
    expect(out.endDate).toEqual(events[N - 1].date);
    expect(out.actorLinks.map((l) => l.target)).toEqual(
      events.map((e) => e.id),
    );
  });
});
