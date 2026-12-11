import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { KEYWORDS } from "@liexp/io/lib/http/Keyword.js";
import {
  type NetworkLink,
  type NetworkType,
} from "@liexp/io/lib/http/Network/Network.js";
import {
  EDGE_ENDPOINT_TYPES,
  type EntityEdgeEndpointType,
  type TemporalNetworkEdge,
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";

const MS_PER_DAY = 86_400_000;

export { MS_PER_DAY };

/**
 * Maps a temporal endpoint type onto the network link type used by
 * `ForcedNetworkGraph`. Endpoint types are finer grained than network types,
 * so several of them collapse onto the same network type.
 */
export const ENDPOINT_TYPE_TO_NETWORK_TYPE: Record<
  EntityEdgeEndpointType,
  NetworkType
> = {
  actor: ACTORS.literals[0],
  group: GROUPS.literals[0],
  group_member: GROUPS.literals[0],
  keyword: KEYWORDS.literals[0],
  event: "events",
  area: GROUPS.literals[0],
};

/** A visible slice of the temporal domain. */
export interface TemporalWindow {
  from: Date;
  to: Date;
}

/** Node datum consumed by `ForcedNetworkGraph`. */
export interface TemporalForceNode {
  id: string;
  type: EntityEdgeEndpointType;
  label: string;
  lifespan: readonly [Date | null, Date | null];
  /** Sum of the decayed weights of every edge touching the node. */
  weight: number;
}

export interface TemporalForceGraph {
  nodes: TemporalForceNode[];
  links: NetworkLink[];
}

/**
 * Exponential decay factor for a bucket that is `deltaMs` older than the end of
 * the visible window. `tauDays` is the decay constant in days: a bucket one
 * `tau` old keeps `1/e` of its weight. A non positive `tau` disables decay.
 */
export const decayFactor = (deltaMs: number, tauDays: number): number => {
  if (tauDays <= 0) {
    return 1;
  }
  const deltaDays = Math.max(0, deltaMs) / MS_PER_DAY;
  return Math.exp(-deltaDays / tauDays);
};

/**
 * Weight of a single bucket relative to the end of the visible window.
 * Buckets after `windowEnd` are treated as fresh (no decay).
 */
export const decayWeight = (
  weight: number,
  bucketTime: Date,
  windowEnd: Date,
  tauDays: number,
): number =>
  weight * decayFactor(windowEnd.getTime() - bucketTime.getTime(), tauDays);

/** Total weight of an edge, summing its buckets. */
export const edgeWeight = (edge: TemporalNetworkEdge): number =>
  edge.buckets.reduce((acc, bucket) => acc + bucket.weight, 0);

/**
 * Hides everything outside `range`: nodes whose lifespan does not overlap the
 * window, and edge buckets that fall outside it. Edges left without buckets, or
 * whose endpoints were hidden, are dropped too.
 */
export const filterTemporalWindow = (
  network: TemporalNetworkOutput,
  range: TemporalWindow,
): TemporalNetworkOutput => {
  const from = range.from.getTime();
  const to = range.to.getTime();

  const nodes: TemporalNetworkNode[] = network.nodes.filter((node) => {
    const [born, died] = node.lifespan;
    if (born !== null && born.getTime() > to) {
      return false;
    }
    return died === null || died.getTime() >= from;
  });

  const ids = new Set(nodes.map((node) => String(node.id)));

  const edges: TemporalNetworkEdge[] = network.edges
    .map((edge) => ({
      ...edge,
      buckets: edge.buckets.filter((bucket) => {
        const t = bucket.t.getTime();
        return t >= from && t <= to;
      }),
    }))
    .filter(
      (edge) =>
        edge.buckets.length > 0 &&
        ids.has(String(edge.source)) &&
        ids.has(String(edge.target)),
    );

  return { nodes, edges, domain: { from: range.from, to: range.to } };
};

/** Applies the exponential decay to every bucket of every edge. */
export const decayTemporalNetwork = (
  network: TemporalNetworkOutput,
  windowEnd: Date,
  tauDays: number,
): TemporalNetworkOutput => ({
  ...network,
  edges: network.edges.map((edge) => ({
    ...edge,
    buckets: edge.buckets.map((bucket) => ({
      ...bucket,
      weight: decayWeight(bucket.weight, bucket.t, windowEnd, tauDays),
    })),
  })),
});

/** Window filter followed by decay: the network as the force graph sees it. */
export const windowedTemporalNetwork = (
  network: TemporalNetworkOutput,
  range: TemporalWindow,
  tauDays: number,
): TemporalNetworkOutput =>
  decayTemporalNetwork(filterTemporalWindow(network, range), range.to, tauDays);

/**
 * The time span the network covers: the response domain, falling back to the
 * node lifespans, the edge buckets, then `fallback`, then today.
 */
export const resolveDomain = (
  network: TemporalNetworkOutput,
  fallback?: TemporalWindow,
): TemporalWindow => {
  const dates: Date[] = [
    ...network.nodes.flatMap((node) =>
      node.lifespan.filter((side): side is Date => side !== null),
    ),
    ...network.edges.flatMap((edge) => edge.buckets.map((b) => b.t)),
    ...[network.domain.from, network.domain.to].filter(
      (side): side is Date => side !== null,
    ),
  ];

  if (dates.length === 0) {
    const from = fallback?.from ?? new Date();
    return { from, to: fallback?.to ?? new Date(from.getTime() + MS_PER_DAY) };
  }

  const times = dates.map((date) => date.getTime());
  const from = fallback?.from ?? new Date(Math.min(...times));
  const to = fallback?.to ?? new Date(Math.max(...times));

  return to.getTime() > from.getTime()
    ? { from, to }
    : { from, to: new Date(from.getTime() + MS_PER_DAY) };
};

/**
 * The first playback window of `lengthMs`, anchored at the start of the domain.
 * Longer windows are clamped to the domain.
 */
export const playbackWindow = (
  domain: TemporalWindow,
  lengthMs: number,
): TemporalWindow => {
  const span = domain.to.getTime() - domain.from.getTime();
  const length = Math.min(Math.max(lengthMs, 0), span);
  return { from: domain.from, to: new Date(domain.from.getTime() + length) };
};

/**
 * Moves a playback window forward by `stepMs`, wrapping around to the start of
 * the domain once the window would pass its end.
 */
export const advanceWindow = (
  range: TemporalWindow,
  domain: TemporalWindow,
  stepMs: number,
): TemporalWindow => {
  const span = domain.to.getTime() - domain.from.getTime();
  const length = Math.min(range.to.getTime() - range.from.getTime(), span);
  const from = range.from.getTime() + stepMs;
  if (from + length > domain.to.getTime()) {
    return playbackWindow(domain, length);
  }
  return { from: new Date(from), to: new Date(from + length) };
};

/**
 * Flattens a temporal network into the node/link shape `ForcedNetworkGraph`
 * consumes: node weight drives the radius, link value drives the stroke width.
 */
export const toForceGraph = (
  network: TemporalNetworkOutput,
): TemporalForceGraph => {
  const weights = new Map<string, number>();
  const nodeTypes = new Map<string, EntityEdgeEndpointType>();
  for (const node of network.nodes) {
    nodeTypes.set(String(node.id), node.type);
  }

  const links: NetworkLink[] = network.edges.map((edge) => {
    const value = edgeWeight(edge);
    const source = String(edge.source);
    const target = String(edge.target);
    weights.set(source, (weights.get(source) ?? 0) + value);
    weights.set(target, (weights.get(target) ?? 0) + value);
    return {
      source: edge.source,
      target: edge.target,
      value,
      fill: "",
      stroke: "",
      sourceType:
        ENDPOINT_TYPE_TO_NETWORK_TYPE[nodeTypes.get(source) ?? "actor"],
    };
  });

  const nodes: TemporalForceNode[] = network.nodes.map((node) => ({
    id: String(node.id),
    type: node.type,
    label: node.label,
    lifespan: node.lifespan,
    weight: weights.get(String(node.id)) ?? 0,
  }));

  return { nodes, links };
};

/** Ordinal index of an endpoint type, used as a node group for the colour scale. */
export const endpointTypeIndex = (type: EntityEdgeEndpointType): number => {
  const index = EDGE_ENDPOINT_TYPES.indexOf(type);
  return index === -1 ? 0 : index;
};
