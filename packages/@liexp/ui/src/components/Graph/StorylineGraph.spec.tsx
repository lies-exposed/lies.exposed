import { EVENT_TYPES } from "@liexp/io/lib/http/Events/EventType.js";
import { type FlowGraphOutput } from "@liexp/io/lib/http/graphs/FlowGraph.js";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  buildStorylineModel,
  orderLanesByCooccurrence,
  StorylineGraph,
  toDate,
} from "./StorylineGraph.js";

const makeActor = (
  id: string,
  fullName: string,
  bornOn?: Date,
  diedOn?: Date,
) => ({ id, fullName, bornOn, diedOn, color: "ff0000" });

const makeGroup = (
  id: string,
  name: string,
  startDate?: Date,
  endDate?: Date,
) => ({
  id,
  name,
  startDate,
  endDate,
  color: "00ff00",
});

const makeKeyword = (id: string, tag: string) => ({
  id,
  tag,
  color: "0000ff",
});

const makeEvent = (
  id: string,
  title: string,
  date: Date,
  actors: readonly { id: string }[],
  groups: readonly { id: string }[] = [],
  keywords: readonly { id: string }[] = [],
) => ({
  id,
  label: title,
  title,
  date,
  type: EVENT_TYPES.DEATH,
  image: undefined,
  groupBy: [],
  actors,
  groups,
  keywords,
  selected: false,
  innerColor: "ffffff",
  outerColor: "000000",
});

const sampleGraph = (): FlowGraphOutput => {
  const actors = [
    makeActor(
      "actor-ada",
      "Ada Lovelace",
      new Date("1815-12-10"),
      new Date("1852-11-27"),
    ),
    makeActor(
      "actor-charles",
      "Charles Babbage",
      new Date("1791-12-26"),
      new Date("1871-10-18"),
    ),
  ];
  const groups = [
    makeGroup(
      "group-spec",
      "Analytical Society",
      new Date("1812-01-01"),
      new Date("1860-01-01"),
    ),
  ];
  const keywords = [makeKeyword("kw-computation", "computation")];
  const events = [
    makeEvent(
      "ev-1",
      "Analytical Engine",
      new Date("1837-01-01"),
      [actors[0]],
      groups,
      [keywords[0]],
    ),
    makeEvent(
      "ev-2",
      "Difference Engine",
      new Date("1849-06-15"),
      [actors[1]],
      [],
      [],
    ),
  ];
  return {
    events,
    actors,
    groups,
    keywords,
    media: [],
    eventLinks: [],
    selectedLinks: [],
    actorLinks: [],
    groupLinks: [],
    keywordLinks: [],
    startDate: new Date("1790-01-01"),
    endDate: new Date("1875-01-01"),
    totals: {} as FlowGraphOutput["totals"],
  } as unknown as FlowGraphOutput;
};

describe("toDate", () => {
  it("accepts Date and ISO string values and rejects invalid ones", () => {
    const d = new Date("2026-01-01T00:00:00.000Z");
    expect(toDate(d)).toBe(d);
    expect(toDate("2026-01-01")?.getUTCFullYear()).toBe(2026);
    expect(toDate("not-a-date")).toBeUndefined();
    expect(toDate(undefined)).toBeUndefined();
    expect(toDate(null)).toBeUndefined();
  });
});

describe("buildStorylineModel", () => {
  it("creates one lane per entity with the right kind and label", () => {
    const model = buildStorylineModel(sampleGraph());
    expect(model.lanes.map((l) => l.label).sort()).toEqual([
      "Ada Lovelace",
      "Analytical Society",
      "Charles Babbage",
      "computation",
    ]);
    expect(
      model.lanes.every((l) => ["actor", "group", "keyword"].includes(l.kind)),
    ).toBe(true);
    expect(model.lanes.filter((l) => l.kind === "actor")).toHaveLength(2);
  });

  it("uses real lifespan dates when present and derives spans from events otherwise", () => {
    const model = buildStorylineModel(sampleGraph());
    const ada = model.lanes.find((l) => l.label === "Ada Lovelace");
    const kw = model.lanes.find((l) => l.label === "computation");
    expect(ada?.explicitSpan).toBe(true);
    expect(ada?.start.getFullYear()).toBe(1815);
    expect(ada?.end.getFullYear()).toBe(1852);
    expect(kw?.explicitSpan).toBe(false);
    // derived from the single event that references it
    expect(kw?.start.getFullYear()).toBe(1837);
    expect(kw?.end.getFullYear()).toBe(1837);
  });

  it("computes a domain covering the graph date range", () => {
    const model = buildStorylineModel(sampleGraph());
    expect(model.domain.start.getFullYear()).toBe(1790);
    expect(model.domain.end.getFullYear()).toBe(1875);
  });

  it("handles an empty graph without throwing", () => {
    const model = buildStorylineModel({} as unknown as FlowGraphOutput);
    expect(model.lanes).toHaveLength(0);
    expect(model.events).toHaveLength(0);
  });
});

describe("orderLanesByCooccurrence", () => {
  const co = (pairs: readonly [string, string, number][]) => {
    const map = new Map<string, Map<string, number>>();
    for (const [a, b, weight] of pairs) {
      const rowA = map.get(a) ?? new Map<string, number>();
      rowA.set(b, weight);
      map.set(a, rowA);
      const rowB = map.get(b) ?? new Map<string, number>();
      rowB.set(a, weight);
      map.set(b, rowB);
    }
    return map;
  };

  it("places frequently co-occurring lanes next to each other", () => {
    const order = orderLanesByCooccurrence(
      ["d", "a", "c", "b"],
      co([
        ["a", "b", 5],
        ["b", "c", 3],
        ["a", "c", 1],
      ]),
    );
    const pos = new Map(order.map((id, i) => [id, i]));
    expect(order).toHaveLength(4);
    expect(new Set(order)).toEqual(new Set(["a", "b", "c", "d"]));
    expect(
      Math.abs((pos.get("a") ?? 0) - (pos.get("b") ?? 0)),
    ).toBeLessThanOrEqual(1);
    expect(
      Math.abs((pos.get("b") ?? 0) - (pos.get("c") ?? 0)),
    ).toBeLessThanOrEqual(1);
  });

  it("keeps the input order when there is no co-occurrence data", () => {
    const order = orderLanesByCooccurrence(["x", "y", "z"], new Map());
    expect(order).toEqual(["x", "y", "z"]);
  });

  it("returns small inputs untouched", () => {
    expect(orderLanesByCooccurrence(["only"], new Map())).toEqual(["only"]);
    expect(orderLanesByCooccurrence([], new Map())).toEqual([]);
  });
});

describe("StorylineGraph", () => {
  it("renders a lane label per entity and an axis", () => {
    const model = buildStorylineModel(sampleGraph());
    render(<StorylineGraph model={model} width={600} height={300} />);
    expect(screen.getAllByText("Ada Lovelace").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Charles Babbage").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Analytical Society").length).toBeGreaterThan(0);
    expect(screen.getAllByText("computation").length).toBeGreaterThan(0);
    expect(document.querySelectorAll("circle").length).toBeGreaterThan(0);
  });

  it("calls onNodeClick with the entity node when a lane bar is clicked", () => {
    const onNodeClick = vi.fn();
    const model = buildStorylineModel(sampleGraph());
    const { container } = render(
      <StorylineGraph
        model={model}
        width={600}
        height={300}
        onNodeClick={onNodeClick}
      />,
    );
    const rects = Array.from(container.querySelectorAll("rect"));
    const adaRect = rects.find((r) =>
      r.querySelector("title")?.textContent?.includes("Ada Lovelace"),
    );
    expect(adaRect).toBeDefined();
    fireEvent.click(adaRect as Element);
    expect(onNodeClick).toHaveBeenCalledTimes(1);
    const [, node] = onNodeClick.mock.calls[0];
    expect(node.id).toBe("actor-ada");
    expect(node.type).toBe("actor");
  });

  it("calls onEventClick when an event marker is clicked", () => {
    const onEventClick = vi.fn();
    const model = buildStorylineModel(sampleGraph());
    const { container } = render(
      <StorylineGraph
        model={model}
        width={600}
        height={300}
        onEventClick={onEventClick}
      />,
    );
    const circle = container.querySelector("circle");
    expect(circle).not.toBeNull();
    fireEvent.click(circle as Element);
    expect(onEventClick).toHaveBeenCalledTimes(1);
  });

  it("renders the empty state when there are no lanes", () => {
    const model = buildStorylineModel({} as unknown as FlowGraphOutput);
    render(<StorylineGraph model={model} width={600} height={300} />);
    expect(screen.getByText("No storyline data for this range.")).toBeDefined();
  });

  it("maps every lane kind to a node type used by the click handler", () => {
    const model = buildStorylineModel(sampleGraph());
    const kinds = new Set(model.lanes.map((l) => l.kind));
    expect([...kinds].sort()).toEqual(["actor", "group", "keyword"]);
  });
});
