import { type UUID, uuid } from "@liexp/io/lib/http/Common/UUID.js";
import {
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  bucketForScale,
  buildEgoTimelineRows,
  EgoTimelineGraph,
  filterNetworkByRelationTypes,
  filterTemporalNetwork,
  scaleForSpan,
} from "./EgoTimelineGraph.js";

const makeNode = (
  id: UUID,
  type: TemporalNetworkNode["type"],
  label: string,
): TemporalNetworkNode => ({ id, type, label, lifespan: [null, null] });

const makeBucket = (
  t: Date,
  weight: number,
  eventIds: readonly UUID[],
): TemporalNetworkOutput["edges"][number]["buckets"][number] => ({
  t,
  weight,
  eventIds,
});

const makeEdge = (
  source: UUID,
  target: UUID,
  kind: TemporalNetworkOutput["edges"][number]["kind"],
  buckets: TemporalNetworkOutput["edges"][number]["buckets"],
): TemporalNetworkOutput["edges"][number] => ({
  source,
  target,
  kind,
  directed: false,
  buckets,
});

const sampleNetwork = (): TemporalNetworkOutput => {
  const ego = uuid();
  const other = uuid();
  const group = uuid();
  const keyword = uuid();
  const base = new Date("2026-06-01T00:00:00.000Z");
  const months = (n: number) =>
    new Date(base.getFullYear(), base.getMonth() - n, 1);
  return {
    nodes: [
      makeNode(ego, "actor", "Ada"),
      makeNode(other, "actor", "Charles"),
      makeNode(group, "group", "Analytical Society"),
      makeNode(keyword, "keyword", "computation"),
    ],
    edges: [
      makeEdge(ego, other, "co_occurrence", [
        makeBucket(months(4), 2, [uuid(), uuid()]),
        makeBucket(months(1), 5, [uuid(), uuid(), uuid(), uuid(), uuid()]),
      ]),
      makeEdge(ego, group, "membership", [makeBucket(months(8), 1, [uuid()])]),
      makeEdge(ego, keyword, "keyword", [makeBucket(months(2), 1, [uuid()])]),
      makeEdge(other, group, "family", [
        makeBucket(months(6), 3, [uuid(), uuid(), uuid()]),
      ]),
    ],
    domain: { from: null, to: null },
  };
};

describe("buildEgoTimelineRows", () => {
  const network = sampleNetwork();

  it("creates one row per connected node sorted by first co-occurrence", () => {
    const rows = buildEgoTimelineRows(network);
    expect(rows.map((r) => r.label)).toHaveLength(4);
    expect(new Set(rows.map((r) => r.label))).toEqual(
      new Set(["Ada", "Charles", "Analytical Society", "computation"]),
    );
    const starts = rows.map((r) => r.start.getTime());
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it("marks rows whose edge kinds are all solid kinds", () => {
    const rows = buildEgoTimelineRows(network);
    const solid = rows.filter((r) => r.solid).map((r) => r.label);
    expect(solid).toEqual(["Analytical Society"]);
  });

  it("computes the span, weights and flattened events per row", () => {
    const rows = buildEgoTimelineRows(network);
    const ada = rows.find((r) => r.label === "Ada");
    expect(ada).toBeDefined();
    if (ada === undefined) return;
    expect([...ada.kinds].sort()).toEqual([
      "co_occurrence",
      "keyword",
      "membership",
    ]);
    expect(ada.totalWeight).toBe(9);
    expect(ada.segments).toHaveLength(4);
    expect(ada.events).toHaveLength(9);
    expect(ada.events.every((e) => e.date instanceof Date)).toBe(true);
  });

  it("falls back to the node id when the node is missing", () => {
    const orphan = uuid();
    const rows = buildEgoTimelineRows({
      nodes: [],
      edges: [
        makeEdge(orphan, orphan, "co_occurrence", [
          makeBucket(new Date("2026-01-01"), 1, [uuid()]),
        ]),
      ],
      domain: { from: null, to: null },
    });
    expect(rows).toHaveLength(1);
    expect(rows[0].label).toBe(orphan);
  });
});

describe("filterTemporalNetwork", () => {
  it("keeps only buckets inside the range and prunes empty edges", () => {
    const network = sampleNetwork();
    const from = new Date("2026-04-01T00:00:00.000Z");
    const to = new Date("2026-06-30T00:00:00.000Z");
    const filtered = filterTemporalNetwork(network, { from, to });
    expect(filtered.edges.every((e) => e.buckets.length > 0)).toBe(true);
    const ids = new Set(filtered.nodes.map((n) => n.id));
    expect(
      filtered.edges.every((e) => ids.has(e.source) && ids.has(e.target)),
    ).toBe(true);
    expect(filtered.domain).toEqual({ from, to });
  });

  it("keeps all nodes when every bucket falls outside the range", () => {
    const network = sampleNetwork();
    const filtered = filterTemporalNetwork(network, {
      from: new Date("2030-01-01"),
      to: new Date("2030-12-31"),
    });
    expect(filtered.nodes).toHaveLength(network.nodes.length);
    expect(filtered.edges).toHaveLength(0);
  });
});

describe("filterNetworkByRelationTypes", () => {
  it("returns the network untouched when no relations are given", () => {
    const network = sampleNetwork();
    expect(filterNetworkByRelationTypes(network, [])).toBe(network);
  });

  it("keeps only actor nodes and edges between them", () => {
    const network = sampleNetwork();
    const filtered = filterNetworkByRelationTypes(network, ["actors"]);
    expect(filtered.nodes.map((n) => n.type)).toEqual(["actor", "actor"]);
    expect(filtered.edges).toHaveLength(1);
    expect(filtered.edges[0].kind).toBe("co_occurrence");
  });

  it("keeps group and group_member nodes for the groups relation", () => {
    const network = sampleNetwork();
    const filtered = filterNetworkByRelationTypes(network, ["groups"]);
    expect(filtered.nodes.map((n) => n.type).sort()).toEqual(["group"]);
  });
});

describe("scaleForSpan / bucketForScale", () => {
  const day = 24 * 60 * 60 * 1000;

  it("derives the axis scale from the visible span", () => {
    expect(scaleForSpan(5 * 365 * day)).toBe("year");
    expect(scaleForSpan(400 * day)).toBe("month");
    expect(scaleForSpan(90 * day)).toBe("week");
    expect(scaleForSpan(10 * day)).toBe("day");
  });

  it("maps scales to temporal bucket units", () => {
    expect(bucketForScale("day")).toBe("day");
    expect(bucketForScale("week")).toBe("week");
    expect(bucketForScale("month")).toBe("month");
    expect(bucketForScale("year")).toBe("year");
    expect(bucketForScale("all")).toBe("year");
  });
});

describe("EgoTimelineGraph", () => {
  it("renders one row label per connected node and an axis", () => {
    const network = sampleNetwork();
    const ego = network.nodes[0].id;
    render(
      <EgoTimelineGraph
        network={network}
        width={600}
        height={300}
        egoId={ego}
      />,
    );
    expect(screen.getAllByText("Ada").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Charles").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Analytical Society").length).toBeGreaterThan(0);
    expect(screen.getAllByText("computation").length).toBeGreaterThan(0);
    expect(document.querySelectorAll("circle").length).toBeGreaterThan(0);
  });

  it("calls onEventClick with the event id when a dot is clicked", () => {
    const onEventClick = vi.fn();
    const network = sampleNetwork();
    const { container } = render(
      <EgoTimelineGraph
        network={network}
        width={600}
        height={300}
        onEventClick={onEventClick}
      />,
    );
    const circle = container.querySelector("circle");
    expect(circle).not.toBeNull();
    fireEvent.click(circle as Element);
    expect(onEventClick).toHaveBeenCalledTimes(1);
    expect(typeof onEventClick.mock.calls[0][0]).toBe("string");
  });

  it("renders the empty state when the network has no rows", () => {
    render(
      <EgoTimelineGraph
        network={{ nodes: [], edges: [], domain: { from: null, to: null } }}
        width={600}
        height={300}
      />,
    );
    expect(
      screen.getByText("No temporal network data for this range."),
    ).toBeDefined();
  });
});
