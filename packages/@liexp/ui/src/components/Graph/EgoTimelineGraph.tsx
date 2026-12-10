import { type NetworkGroupBy } from "@liexp/io/lib/http/Network/Network.js";
import {
  type EntityEdgeEndpointType,
  type EntityEdgeKind,
  type TemporalBucketUnit,
  type TemporalNetworkEdgeBucket,
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { AxisBottom } from "@visx/axis";
import { Group } from "@visx/group";
import { scaleTime } from "@visx/scale";
import { Bar, Circle } from "@visx/shape";
import { Text } from "@visx/text";
import { format } from "date-fns";
import * as React from "react";
import { useTheme } from "../../theme/index.js";
import { type NetworkScale } from "../Common/Graph/Network/Network.js";
import { Box, Typography } from "../mui/index.js";

export const SOLID_EDGE_KINDS: readonly EntityEdgeKind[] = [
  "membership",
  "family",
];

const TICK_FORMATS: Record<NetworkScale, string> = {
  all: "yyyy",
  year: "yyyy",
  month: "MMM yyyy",
  week: "MMM d",
  day: "MMM d",
};

const RELATION_NODE_TYPES: Record<NetworkGroupBy, EntityEdgeEndpointType[]> = {
  actors: ["actor"],
  groups: ["group", "group_member"],
  keywords: ["keyword"],
};

export interface EgoTimelineEvent {
  eventId: string;
  date: Date;
  weight: number;
}

export interface EgoTimelineSegment {
  t: Date;
  weight: number;
}

export interface EgoTimelineRow {
  id: string;
  label: string;
  type: EntityEdgeEndpointType;
  start: Date;
  end: Date;
  kinds: EntityEdgeKind[];
  solid: boolean;
  totalWeight: number;
  segments: EgoTimelineSegment[];
  events: EgoTimelineEvent[];
}

export const scaleForSpan = (spanMs: number): NetworkScale => {
  const days = spanMs / (1000 * 60 * 60 * 24);
  if (days > 3 * 365) {
    return "year";
  }
  if (days > 180) {
    return "month";
  }
  if (days > 42) {
    return "week";
  }
  return "day";
};

export const bucketForScale = (scale: NetworkScale): TemporalBucketUnit => {
  switch (scale) {
    case "day":
      return "day";
    case "week":
      return "week";
    case "month":
      return "month";
    default:
      return "year";
  }
};

export const buildEgoTimelineRows = (
  network: TemporalNetworkOutput,
): EgoTimelineRow[] => {
  const nodes = new Map(network.nodes.map((n) => [n.id, n]));
  const rows = new Map<
    string,
    {
      node?: TemporalNetworkNode;
      kinds: Set<EntityEdgeKind>;
      buckets: TemporalNetworkEdgeBucket[];
    }
  >();

  for (const edge of network.edges) {
    for (const id of [edge.source, edge.target]) {
      const existing = rows.get(id);
      if (existing === undefined) {
        rows.set(id, {
          node: nodes.get(id),
          kinds: new Set([edge.kind]),
          buckets: [...edge.buckets],
        });
      } else {
        existing.kinds.add(edge.kind);
        existing.buckets.push(...edge.buckets);
      }
    }
  }

  return [...rows.entries()]
    .filter(([, row]) => row.buckets.length > 0)
    .map<EgoTimelineRow>(([id, row]) => {
      const buckets = [...row.buckets].sort(
        (a, b) => a.t.getTime() - b.t.getTime(),
      );
      const kinds = [...row.kinds];
      return {
        id,
        label: row.node?.label ?? id,
        type: row.node?.type ?? ("actor" as EntityEdgeEndpointType),
        start: buckets[0].t,
        end: buckets[buckets.length - 1].t,
        kinds,
        solid: kinds.every((kind) => SOLID_EDGE_KINDS.includes(kind)),
        totalWeight: buckets.reduce((acc, b) => acc + b.weight, 0),
        segments: buckets.map((b) => ({ t: b.t, weight: b.weight })),
        events: buckets.flatMap((b) =>
          b.eventIds.map((eventId) => ({
            eventId,
            date: b.t,
            weight: b.weight,
          })),
        ),
      };
    })
    .sort(
      (a, b) =>
        a.start.getTime() - b.start.getTime() || a.id.localeCompare(b.id),
    );
};

export const filterTemporalNetwork = (
  network: TemporalNetworkOutput,
  range: { from: Date; to: Date },
): TemporalNetworkOutput => {
  const from = range.from.getTime();
  const to = range.to.getTime();
  const edges = network.edges
    .map((edge) => ({
      ...edge,
      buckets: edge.buckets.filter((b) => {
        const t = b.t.getTime();
        return t >= from && t <= to;
      }),
    }))
    .filter((edge) => edge.buckets.length > 0);
  const ids = new Set(edges.flatMap((e) => [e.source, e.target]));
  const nodes =
    edges.length > 0
      ? network.nodes.filter((n) => ids.has(n.id))
      : network.nodes;
  return { nodes, edges, domain: { from: range.from, to: range.to } };
};

export const filterNetworkByRelationTypes = (
  network: TemporalNetworkOutput,
  relations: readonly NetworkGroupBy[],
): TemporalNetworkOutput => {
  if (relations.length === 0) {
    return network;
  }
  const allowed = new Set(relations.flatMap((r) => RELATION_NODE_TYPES[r]));
  const nodes = network.nodes.filter((n) => allowed.has(n.type));
  const ids = new Set(nodes.map((n) => n.id));
  const edges = network.edges.filter(
    (e) => ids.has(e.source) && ids.has(e.target),
  );
  return { nodes, edges, domain: network.domain };
};

const truncate = (value: string, max: number): string =>
  value.length > max ? `${value.slice(0, max - 1)}…` : value;

export interface EgoTimelineGraphProps {
  width: number;
  height: number;
  network: TemporalNetworkOutput;
  scale?: NetworkScale;
  egoId?: string;
  onEventClick?: (eventId: string) => void;
  onNodeClick?: (node: TemporalNetworkNode) => void;
}

export const EgoTimelineGraph: React.FC<EgoTimelineGraphProps> = ({
  width,
  height,
  network,
  scale: scaleProp,
  egoId,
  onEventClick,
  onNodeClick,
}) => {
  const theme = useTheme();
  const rows = React.useMemo(() => buildEgoTimelineRows(network), [network]);
  const nodeById = React.useMemo(
    () =>
      new Map<string, TemporalNetworkNode>(network.nodes.map((n) => [n.id, n])),
    [network.nodes],
  );

  if (rows.length === 0) {
    return (
      <Box
        style={{
          width,
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          No temporal network data for this range.
        </Typography>
      </Box>
    );
  }

  const minDate = rows.reduce(
    (acc, r) => (r.start < acc ? r.start : acc),
    rows[0].start,
  );
  const maxDate = rows.reduce(
    (acc, r) => (r.end > acc ? r.end : acc),
    rows[0].end,
  );
  const scale =
    scaleProp ?? scaleForSpan(maxDate.getTime() - minDate.getTime());

  const marginLeft = 140;
  const marginRight = 24;
  const marginTop = 12;
  const marginBottom = 36;
  const plotWidth = Math.max(10, width - marginLeft - marginRight);
  const plotHeight = Math.max(10, height - marginTop - marginBottom);

  const xScale = scaleTime({
    domain: [minDate, maxDate],
    range: [0, plotWidth],
  });
  const rowHeight = plotHeight / rows.length;
  const barHeight = Math.min(20, rowHeight * 0.55);
  const maxWeight = Math.max(1, ...rows.map((r) => r.totalWeight));
  const primary = theme.palette.primary.main;
  const secondary = theme.palette.secondary.main;

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <Group left={marginLeft} top={marginTop}>
        {rows.map((row, index) => {
          const isEgo = egoId !== undefined && row.id === egoId;
          const x1 = xScale(row.start);
          const x2 = Math.max(x1 + 2, xScale(row.end));
          const barY = (rowHeight - barHeight) / 2;
          const handleNodeClick = () => {
            const node = nodeById.get(row.id);
            if (node !== undefined) {
              onNodeClick?.(node);
            }
          };
          const barCursor = onNodeClick !== undefined ? "pointer" : "default";
          return (
            <Group key={row.id} top={index * rowHeight}>
              <Text
                x={-10}
                y={rowHeight / 2}
                textAnchor="end"
                verticalAnchor="middle"
                fontSize={11}
                fill={isEgo ? primary : theme.palette.text.primary}
                fontWeight={isEgo ? 700 : 400}
              >
                {truncate(row.label, 22)}
              </Text>
              {row.solid ? (
                <Bar
                  x={x1}
                  y={barY}
                  width={x2 - x1}
                  height={barHeight}
                  rx={3}
                  fill={secondary}
                  opacity={0.9}
                  onClick={handleNodeClick}
                  style={{ cursor: barCursor }}
                >
                  <title>{row.label}</title>
                </Bar>
              ) : (
                <React.Fragment>
                  <Bar
                    x={x1}
                    y={barY}
                    width={x2 - x1}
                    height={barHeight}
                    rx={3}
                    fill={primary}
                    opacity={0.12}
                    onClick={handleNodeClick}
                    style={{ cursor: barCursor }}
                  >
                    <title>{row.label}</title>
                  </Bar>
                  {row.segments.map((segment, j) => {
                    const sx = xScale(segment.t);
                    const next = row.segments[j + 1];
                    const sw =
                      next !== undefined
                        ? Math.max(2, xScale(next.t) - sx)
                        : Math.max(2, x2 - sx);
                    return (
                      <Bar
                        key={`${row.id}-segment-${j}`}
                        x={sx}
                        y={barY}
                        width={Math.min(sw, x2 - sx)}
                        height={barHeight}
                        rx={1}
                        fill={primary}
                        opacity={Math.min(
                          1,
                          0.25 + 0.65 * (segment.weight / maxWeight),
                        )}
                      />
                    );
                  })}
                </React.Fragment>
              )}
              {row.events.map((event, j) => (
                <Circle
                  key={`${row.id}-event-${event.eventId}-${j}`}
                  cx={xScale(event.date)}
                  cy={rowHeight / 2 + ((j % 3) - 1) * 5}
                  r={3.5}
                  fill={row.solid ? secondary : primary}
                  stroke={theme.palette.background.paper}
                  strokeWidth={1}
                  onClick={() => onEventClick?.(event.eventId)}
                  style={{
                    cursor: onEventClick !== undefined ? "pointer" : "default",
                  }}
                >
                  <title>{`${format(event.date, "MMM d, yyyy")} — ${event.eventId}`}</title>
                </Circle>
              ))}
            </Group>
          );
        })}
        <AxisBottom
          top={plotHeight}
          scale={xScale}
          numTicks={Math.max(2, Math.floor(plotWidth / 110))}
          tickFormat={(value) => format(value as Date, TICK_FORMATS[scale])}
          stroke={theme.palette.divider}
          tickStroke={theme.palette.divider}
          tickLabelProps={() => ({
            fill: theme.palette.text.secondary,
            fontSize: 10,
            textAnchor: "middle",
          })}
        />
      </Group>
    </svg>
  );
};

export default EgoTimelineGraph;
