import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import {
  EDGE_ENDPOINT_TYPES,
  type EntityEdgeEndpointType,
  type EntityEdgeKind,
  type TemporalNetworkEdge,
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { describe, expect, it } from "vitest";
import {
  advanceWindow,
  decayFactor,
  decayTemporalNetwork,
  decayWeight,
  endpointTypeIndex,
  filterTemporalWindow,
  MS_PER_DAY,
  playbackWindow,
  resolveDomain,
  toForceGraph,
  windowedTemporalNetwork,
} from "./temporalForce.js";

const day = (iso: string): Date => new Date(`${iso}T00:00:00.000Z`);

const node = (
  id: string,
  type: EntityEdgeEndpointType,
  lifespan: [Date | null, Date | null] = [null, null],
): TemporalNetworkNode => ({
  id: id as UUID,
  type,
  label: id,
  lifespan,
});

const edge = (
  source: string,
  target: string,
  buckets: readonly { t: Date; weight: number }[],
  kind: EntityEdgeKind = "co_occurrence",
): TemporalNetworkEdge => ({
  source: source as UUID,
  target: target as UUID,
  kind,
  directed: true,
  buckets: buckets.map((bucket) => ({ ...bucket, eventIds: [] })),
});

const network = (
  nodes: readonly TemporalNetworkNode[],
  edges: readonly TemporalNetworkEdge[],
  domain: TemporalNetworkOutput["domain"] = { from: null, to: null },
): TemporalNetworkOutput => ({ nodes: [...nodes], edges: [...edges], domain });

describe("decayWeight", () => {
  const windowEnd = day("2024-02-01");

  it("decays a bucket exponentially against the end of the window", () => {
    expect(decayWeight(10, day("2024-01-02"), windowEnd, 30)).toBeCloseTo(
      10 * Math.exp(-30 / 30),
      6,
    );
    expect(decayWeight(10, day("2024-01-12"), windowEnd, 30)).toBeCloseTo(
      10 * Math.exp(-20 / 30),
      6,
    );
  });

  it("keeps the full weight for a bucket at the end of the window", () => {
    expect(decayWeight(7, windowEnd, windowEnd, 30)).toBe(7);
  });

  it("treats buckets after the window end as fresh", () => {
    expect(decayWeight(7, day("2024-03-01"), windowEnd, 30)).toBe(7);
  });

  it("disables decay for a non positive tau", () => {
    expect(decayWeight(7, day("2023-01-01"), windowEnd, 0)).toBe(7);
    expect(decayWeight(7, day("2023-01-01"), windowEnd, -5)).toBe(7);
  });

  it("decays older buckets more", () => {
    const older = decayWeight(10, day("2024-01-01"), windowEnd, 30);
    const newer = decayWeight(10, day("2024-01-25"), windowEnd, 30);
    expect(older).toBeLessThan(newer);
  });
});

describe("decayFactor", () => {
  it("returns 1 for no elapsed time and for a disabled decay", () => {
    expect(decayFactor(0, 30)).toBe(1);
    expect(decayFactor(1000, 0)).toBe(1);
    expect(decayFactor(-1000, 30)).toBe(1);
  });

  it("halves the weight after one tau", () => {
    expect(decayFactor(30 * MS_PER_DAY, 30)).toBeCloseTo(1 / Math.E, 6);
  });
});

describe("filterTemporalWindow", () => {
  const range = { from: day("2024-01-01"), to: day("2024-01-31") };

  it("keeps nodes whose lifespan overlaps the window", () => {
    const out = filterTemporalWindow(
      network(
        [
          node("open", "actor"),
          node("overlapping", "group", [day("2024-01-15"), day("2024-02-15")]),
          node("dead", "keyword", [day("2023-01-01"), day("2023-12-31")]),
          node("born", "event", [day("2024-06-01"), null]),
        ],
        [],
      ),
      range,
    );

    expect(out.nodes.map((n) => n.label)).toEqual(["open", "overlapping"]);
  });

  it("drops edge buckets outside the window and edges left without any", () => {
    const out = filterTemporalWindow(
      network(
        [node("a", "actor"), node("b", "group"), node("c", "keyword")],
        [
          edge("a", "b", [
            { t: day("2023-12-15"), weight: 3 },
            { t: day("2024-01-10"), weight: 5 },
            { t: day("2024-02-20"), weight: 2 },
          ]),
          edge("a", "c", [{ t: day("2024-05-01"), weight: 4 }]),
        ],
      ),
      range,
    );

    expect(out.edges).toHaveLength(1);
    expect(out.edges[0]?.buckets.map((b) => b.weight)).toEqual([5]);
  });

  it("drops edges whose endpoints were hidden by a lifespan", () => {
    const out = filterTemporalWindow(
      network(
        [node("a", "actor", [day("2024-01-01"), day("2024-01-10")])],
        [edge("a", "ghost", [{ t: day("2024-01-05"), weight: 1 }])],
      ),
      range,
    );

    expect(out.nodes.map((n) => n.label)).toEqual(["a"]);
    expect(out.edges).toHaveLength(0);
  });

  it("reports the window as the domain", () => {
    const out = filterTemporalWindow(network([], []), range);
    expect(out.domain).toEqual({ from: range.from, to: range.to });
  });
});

describe("decayTemporalNetwork", () => {
  it("decays every bucket against the end of the window", () => {
    const out = decayTemporalNetwork(
      network(
        [node("a", "actor")],
        [
          edge("a", "a", [
            { t: day("2024-01-02"), weight: 30 },
            { t: day("2024-02-01"), weight: 10 },
          ]),
        ],
      ),
      day("2024-02-01"),
      30,
    );

    expect(out.edges[0]?.buckets.map((b) => b.weight)).toEqual([
      30 * Math.exp(-1),
      10,
    ]);
  });
});

describe("windowedTemporalNetwork", () => {
  it("filters the window and then decays the surviving buckets", () => {
    const out = windowedTemporalNetwork(
      network(
        [node("a", "actor"), node("b", "group", [day("2024-01-10"), null])],
        [
          edge("a", "b", [
            { t: day("2023-06-01"), weight: 100 },
            { t: day("2024-01-22"), weight: 30 },
          ]),
        ],
      ),
      { from: day("2024-01-01"), to: day("2024-01-31") },
      30,
    );

    expect(out.nodes.map((n) => n.label)).toEqual(["a", "b"]);
    expect(out.edges[0]?.buckets).toHaveLength(1);
    expect(out.edges[0]?.buckets[0]?.weight).toBeCloseTo(
      30 * Math.exp(-9 / 30),
      6,
    );
  });
});

describe("playbackWindow", () => {
  const domain = { from: day("2024-01-01"), to: day("2024-04-01") };

  it("anchors the window at the start of the domain", () => {
    const out = playbackWindow(domain, 30 * MS_PER_DAY);
    expect(out.from).toEqual(domain.from);
    expect(out.to).toEqual(day("2024-01-31"));
  });

  it("clamps a window longer than the domain", () => {
    const out = playbackWindow(domain, 365 * MS_PER_DAY);
    expect(out.from).toEqual(domain.from);
    expect(out.to).toEqual(domain.to);
  });

  it("accepts a zero length window", () => {
    const out = playbackWindow(domain, 0);
    expect(out.from).toEqual(domain.from);
    expect(out.to).toEqual(domain.from);
  });
});

describe("advanceWindow", () => {
  const domain = { from: day("2024-01-01"), to: day("2024-02-01") };
  const step = 7 * MS_PER_DAY;

  it("moves the window forward keeping its length", () => {
    const out = advanceWindow(
      { from: day("2024-01-01"), to: day("2024-01-15") },
      domain,
      step,
    );
    expect(out.from).toEqual(day("2024-01-08"));
    expect(out.to).toEqual(day("2024-01-22"));
  });

  it("wraps around to the start of the domain once the window passes its end", () => {
    const out = advanceWindow(
      { from: day("2024-01-25"), to: day("2024-02-08") },
      domain,
      step,
    );
    expect(out.from).toEqual(day("2024-01-01"));
    expect(out.to).toEqual(day("2024-01-15"));
  });

  it("keeps a window as long as the domain in place", () => {
    const out = advanceWindow(domain, domain, step);
    expect(out.from).toEqual(domain.from);
    expect(out.to).toEqual(domain.to);
  });
});

describe("resolveDomain", () => {
  it("uses the response domain", () => {
    const out = resolveDomain(
      network([], [], { from: day("2024-01-01"), to: day("2024-03-01") }),
    );
    expect(out).toEqual({ from: day("2024-01-01"), to: day("2024-03-01") });
  });

  it("falls back to the node lifespans and the edge buckets", () => {
    const out = resolveDomain(
      network(
        [node("a", "actor", [day("2024-01-05"), null])],
        [edge("a", "a", [{ t: day("2024-06-01"), weight: 1 }])],
      ),
    );
    expect(out.from).toEqual(day("2024-01-05"));
    expect(out.to).toEqual(day("2024-06-01"));
  });

  it("falls back to the given range", () => {
    const out = resolveDomain(network([], []), {
      from: day("2023-01-01"),
      to: day("2023-12-31"),
    });
    expect(out).toEqual({ from: day("2023-01-01"), to: day("2023-12-31") });
  });

  it("returns a non empty window for an empty network without a fallback", () => {
    const out = resolveDomain(network([], []));
    expect(out.to.getTime()).toBeGreaterThan(out.from.getTime());
  });
});

describe("toForceGraph", () => {
  it("sums the incident edge weights onto the nodes", () => {
    const out = toForceGraph(
      network(
        [node("a", "actor"), node("b", "group"), node("lonely", "keyword")],
        [
          edge("a", "b", [
            { t: day("2024-01-01"), weight: 3 },
            { t: day("2024-01-08"), weight: 4 },
          ]),
          edge("b", "a", [{ t: day("2024-01-15"), weight: 5 }], "membership"),
        ],
      ),
    );

    expect(out.nodes.map((n) => [n.id, n.weight])).toEqual([
      ["a", 12],
      ["b", 12],
      ["lonely", 0],
    ]);
  });

  it("maps edges onto network links carrying the total weight", () => {
    const out = toForceGraph(
      network(
        [node("a", "actor"), node("event", "event")],
        [
          edge(
            "a",
            "event",
            [{ t: day("2024-01-01"), weight: 6 }],
            "authorship",
          ),
        ],
      ),
    );

    expect(out.links).toHaveLength(1);
    expect(out.links[0]).toMatchObject({
      value: 6,
      sourceType: "actors",
    });
  });

  it("maps every endpoint type onto a network type", () => {
    const out = toForceGraph(
      network(
        EDGE_ENDPOINT_TYPES.map((type) => node(type, type)),
        [],
      ),
    );

    expect(out.links).toHaveLength(0);
    expect(out.nodes.map((n) => n.type)).toEqual([...EDGE_ENDPOINT_TYPES]);
    expect(out.nodes.every((n) => n.label === n.id)).toBe(true);
  });
});

describe("endpointTypeIndex", () => {
  it("returns the ordinal position of an endpoint type", () => {
    expect(endpointTypeIndex("actor")).toBe(0);
    expect(endpointTypeIndex("event")).toBe(EDGE_ENDPOINT_TYPES.length - 1);
  });
});
