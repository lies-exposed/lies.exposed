import { EVENT_TYPES } from "@liexp/io/lib/http/Events/EventType.js";
import { type EventNetworkDatum } from "@liexp/io/lib/http/Network/Network.js";
import { type FlowGraphOutput } from "@liexp/io/lib/http/graphs/FlowGraph.js";
import { toColorHash } from "@liexp/shared/lib/utils/colors.js";
import { AxisBottom } from "@visx/axis";
import { Group } from "@visx/group";
import { scaleTime } from "@visx/scale";
import { Bar, Circle, Line } from "@visx/shape";
import { Text } from "@visx/text";
import { format, parseISO } from "date-fns";
import type * as React from "react";
import { type Theme, useTheme } from "../../theme/index.js";
import { Box, Typography } from "../mui/index.js";
import { AutoSizer } from "../utils/AutoSizer.js";

export type StorylineLaneKind = "actor" | "group" | "keyword";

export interface StorylineLane {
  id: string;
  label: string;
  kind: StorylineLaneKind;
  start: Date;
  end: Date;
  explicitSpan: boolean;
  color: string;
}

export interface StorylineEventMarker {
  id: string;
  title: string;
  date: Date;
  type: string;
  laneIds: readonly string[];
  source: EventNetworkDatum;
}

export interface StorylineModel {
  lanes: readonly StorylineLane[];
  events: readonly StorylineEventMarker[];
  domain: { start: Date; end: Date };
}

export interface StorylineNodeDatum {
  id: string;
  type: string;
  data: unknown;
}

export const toDate = (
  value: Date | string | null | undefined,
): Date | undefined => {
  if (value === null || value === undefined) {
    return undefined;
  }
  const d = value instanceof Date ? value : parseISO(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
};

const truncate = (value: string, max: number): string =>
  value.length > max ? `${value.slice(0, max - 1)}…` : value;

const numTicksForWidth = (width: number): number => {
  if (width <= 300) return 2;
  if (width > 300 && width <= 400) return 5;
  return 10;
};

type Cooccurrence = Map<string, Map<string, number>>;

const bumpCooccurrence = (
  cooccurrence: Cooccurrence,
  a: string,
  b: string,
): void => {
  if (a === b) return;
  const row = cooccurrence.get(a) ?? new Map<string, number>();
  row.set(b, (row.get(b) ?? 0) + 1);
  cooccurrence.set(a, row);
  const reverse = cooccurrence.get(b) ?? new Map<string, number>();
  reverse.set(a, (reverse.get(a) ?? 0) + 1);
  cooccurrence.set(b, reverse);
};

const cooccurrenceScore = (
  order: readonly string[],
  cooccurrence: Cooccurrence,
): number => {
  const position = new Map(order.map((id, index) => [id, index]));
  const counted = new Set<string>();
  let score = 0;
  for (const [a, partners] of cooccurrence) {
    for (const [b, weight] of partners) {
      const key = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (counted.has(key)) {
        continue;
      }
      counted.add(key);
      const pa = position.get(a);
      const pb = position.get(b);
      if (pa === undefined || pb === undefined) {
        continue;
      }
      score += weight / (1 + Math.abs(pa - pb));
    }
  }
  return score;
};

const improveByAdjacentSwaps = (
  order: readonly string[],
  cooccurrence: Cooccurrence,
): string[] => {
  let best = [...order];
  let bestScore = cooccurrenceScore(best, cooccurrence);
  let improved = true;
  let passes = 0;
  while (improved && passes < 8) {
    improved = false;
    passes += 1;
    for (let i = 0; i + 1 < best.length; i += 1) {
      const candidate = [...best];
      const tmp = candidate[i];
      candidate[i] = candidate[i + 1];
      candidate[i + 1] = tmp;
      const score = cooccurrenceScore(candidate, cooccurrence);
      if (score > bestScore + 1e-12) {
        best = candidate;
        bestScore = score;
        improved = true;
      }
    }
  }
  return best;
};

/**
 * Barycenter heuristic: repeatedly place each lane at the weighted average
 * position of its co-occurring partners, so entities that share events end up
 * in neighbouring lanes and the connector crossings drop. A final adjacent
 * swap pass hill-climbs the co-occurrence proximity score.
 */
export const orderLanesByCooccurrence = (
  laneIds: readonly string[],
  cooccurrence: Cooccurrence,
): string[] => {
  if (laneIds.length <= 2) {
    return [...laneIds];
  }
  let order = [...laneIds];
  for (let iteration = 0; iteration < 4; iteration += 1) {
    const position = new Map(order.map((id, index) => [id, index]));
    const scored = order.map((id, index) => {
      const partners = cooccurrence.get(id);
      if (partners === undefined || partners.size === 0) {
        return { id, index, barycenter: index };
      }
      let weighted = 0;
      let total = 0;
      partners.forEach((weight, partnerId) => {
        const p = position.get(partnerId);
        if (p !== undefined) {
          weighted += p * weight;
          total += weight;
        }
      });
      return {
        id,
        index,
        barycenter: total > 0 ? weighted / total : index,
      };
    });
    scored.sort((a, b) => a.barycenter - b.barycenter || a.index - b.index);
    const next = scored.map((s) => s.id);
    if (next.join("|") === order.join("|")) {
      break;
    }
    order = next;
  }
  return improveByAdjacentSwaps(order, cooccurrence);
};

export const buildStorylineModel = (graph: FlowGraphOutput): StorylineModel => {
  const rawEvents = graph.events ?? [];
  const actors = graph.actors ?? [];
  const groups = graph.groups ?? [];
  const keywords = graph.keywords ?? [];

  const laneIds = new Set<string>();
  const entityEventRange = new Map<string, { min: number; max: number }>();

  const noteEventDate = (id: string, time: number): void => {
    const range = entityEventRange.get(id);
    if (range === undefined) {
      entityEventRange.set(id, { min: time, max: time });
      return;
    }
    range.min = Math.min(range.min, time);
    range.max = Math.max(range.max, time);
  };

  const markers: StorylineEventMarker[] = rawEvents.map((event) => {
    const date = toDate(event.date) ?? new Date(NaN);
    const validDate = !Number.isNaN(date.getTime());
    if (validDate) {
      for (const actor of event.actors ?? []) {
        noteEventDate(String(actor.id), date.getTime());
      }
      for (const group of event.groups ?? []) {
        noteEventDate(String(group.id), date.getTime());
      }
      for (const keyword of event.keywords ?? []) {
        noteEventDate(String(keyword.id), date.getTime());
      }
    }
    return {
      id: String(event.id),
      title: event.title ?? String(event.id),
      date: validDate ? date : new Date(),
      type: String(event.type ?? ""),
      laneIds: [],
      source: event,
    };
  });

  const spanFor = (
    explicitStart: Date | undefined,
    explicitEnd: Date | undefined,
    id: string,
  ): { start: Date; end: Date; explicitSpan: boolean } => {
    const range = entityEventRange.get(id);
    const derivedStart = range !== undefined ? new Date(range.min) : undefined;
    const derivedEnd = range !== undefined ? new Date(range.max) : undefined;
    return {
      start: explicitStart ?? derivedStart ?? new Date(NaN),
      end: explicitEnd ?? derivedEnd ?? new Date(NaN),
      explicitSpan: explicitStart !== undefined || explicitEnd !== undefined,
    };
  };

  const lanes: StorylineLane[] = [
    ...actors.map((actor) => {
      const span = spanFor(
        toDate(actor.bornOn),
        toDate(actor.diedOn),
        String(actor.id),
      );
      return {
        id: String(actor.id),
        label: actor.fullName ?? String(actor.id),
        kind: "actor" as const,
        ...span,
        color: String(actor.color ?? ""),
      };
    }),
    ...groups.map((group) => {
      const span = spanFor(
        toDate(group.startDate),
        toDate(group.endDate),
        String(group.id),
      );
      return {
        id: String(group.id),
        label: group.name ?? String(group.id),
        kind: "group" as const,
        ...span,
        color: String(group.color ?? ""),
      };
    }),
    ...keywords.map((keyword) => {
      const span = spanFor(undefined, undefined, String(keyword.id));
      return {
        id: String(keyword.id),
        label: keyword.tag ?? String(keyword.id),
        kind: "keyword" as const,
        ...span,
        color: String(keyword.color ?? ""),
      };
    }),
  ];

  for (const lane of lanes) {
    laneIds.add(lane.id);
  }

  // Fill NaN spans (entities with no dates and no events) with the domain,
  // then compute the domain from everything we have.
  const domainDates = [
    toDate(graph.startDate),
    toDate(graph.endDate),
    ...lanes
      .filter(
        (l) =>
          !Number.isNaN(l.start.getTime()) || !Number.isNaN(l.end.getTime()),
      )
      .flatMap((l) =>
        [l.start, l.end].filter((d) => !Number.isNaN(d.getTime())),
      ),
    ...markers
      .filter((m) => !Number.isNaN(m.date.getTime()))
      .map((m) => m.date),
  ].filter((d): d is Date => d !== undefined);

  const domain =
    domainDates.length > 0
      ? {
          start: new Date(Math.min(...domainDates.map((d) => d.getTime()))),
          end: new Date(Math.max(...domainDates.map((d) => d.getTime()))),
        }
      : { start: new Date(), end: new Date() };

  const fixedLanes = lanes.map((lane) => ({
    ...lane,
    start: Number.isNaN(lane.start.getTime()) ? domain.start : lane.start,
    end: Number.isNaN(lane.end.getTime()) ? domain.end : lane.end,
  }));

  const cooccurrence: Cooccurrence = new Map();
  const orderedMarkers = markers.map((marker) => {
    const involved: string[] = [];
    for (const actor of marker.source.actors ?? []) {
      if (laneIds.has(String(actor.id))) involved.push(String(actor.id));
    }
    for (const group of marker.source.groups ?? []) {
      if (laneIds.has(String(group.id))) involved.push(String(group.id));
    }
    for (const keyword of marker.source.keywords ?? []) {
      if (laneIds.has(String(keyword.id))) involved.push(String(keyword.id));
    }
    for (const a of involved) {
      for (const b of involved) {
        bumpCooccurrence(cooccurrence, a, b);
      }
    }
    return { ...marker, laneIds: involved };
  });

  const order = orderLanesByCooccurrence(
    fixedLanes.map((l) => l.id),
    cooccurrence,
  );
  const laneById = new Map(fixedLanes.map((l) => [l.id, l]));
  const orderedLanes = order
    .map((id) => laneById.get(id))
    .filter((l): l is StorylineLane => l !== undefined);

  const orderedEvents = orderedMarkers.map((marker) => ({
    ...marker,
    laneIds: [...marker.laneIds].sort(
      (a, b) =>
        orderedLanes.findIndex((l) => l.id === a) -
        orderedLanes.findIndex((l) => l.id === b),
    ),
  }));

  return { lanes: orderedLanes, events: orderedEvents, domain };
};

const eventTypeColor = (type: string, theme: Theme): string => {
  const types = Object.values(EVENT_TYPES);
  const index = types.indexOf(type as (typeof types)[number]);
  const palette = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.info.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.error.main,
    theme.palette.text.secondary,
    theme.palette.grey[600],
  ];
  return index >= 0
    ? palette[index % palette.length]
    : theme.palette.primary.main;
};

const LANE_SHAPE: Record<StorylineLaneKind, string> = {
  actor: "Rounded bar",
  group: "Square bar",
  keyword: "Dashed bar",
};

const NODE_TYPE_BY_KIND: Record<StorylineLaneKind, string> = {
  actor: "actor",
  group: "group",
  keyword: "keyword",
};

export interface StorylineGraphProps {
  width: number;
  height: number;
  model: StorylineModel;
  selectedLaneIds?: ReadonlySet<string>;
  onNodeClick?: (e: React.MouseEvent, node: StorylineNodeDatum) => void;
  onEventClick?: (e: React.MouseEvent, marker: StorylineEventMarker) => void;
}

export const StorylineGraph: React.FC<StorylineGraphProps> = ({
  width,
  height,
  model,
  selectedLaneIds,
  onNodeClick,
  onEventClick,
}) => {
  const theme = useTheme();

  if (model.lanes.length === 0) {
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
          No storyline data for this range.
        </Typography>
      </Box>
    );
  }

  const marginLeft = 140;
  const marginRight = 24;
  const marginTop = 32;
  const marginBottom = 36;
  const plotWidth = Math.max(10, width - marginLeft - marginRight);
  const plotHeight = Math.max(10, height - marginTop - marginBottom);

  const xScale = scaleTime({
    domain: [model.domain.start, model.domain.end],
    range: [0, plotWidth],
  });
  const rowHeight = plotHeight / model.lanes.length;
  const barHeight = Math.min(20, rowHeight * 0.55);
  const laneIndex = new Map(model.lanes.map((l, i) => [l.id, i]));

  const renderLaneShape = (
    kind: StorylineLaneKind,
    props: React.SVGProps<SVGRectElement>,
  ): React.ReactElement => {
    switch (kind) {
      case "group":
        return <Bar rx={0} {...props} />;
      case "keyword":
        return <Bar rx={0} strokeDasharray="4 2" {...props} />;
      default:
        return <Bar rx={3} {...props} />;
    }
  };

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <Group left={marginLeft} top={marginTop}>
        <Group top={-24}>
          {(Object.keys(LANE_SHAPE) as StorylineLaneKind[]).map((kind, i) => (
            <Group key={kind} left={i * 110}>
              {renderLaneShape(kind, {
                x: 0,
                y: 2,
                width: 14,
                height: 10,
                fill: theme.palette.text.secondary,
                opacity: 0.7,
              })}
              <Text
                x={20}
                y={7}
                verticalAnchor="middle"
                fontSize={11}
                fill={theme.palette.text.secondary}
              >
                {kind[0].toUpperCase() + kind.slice(1)}
              </Text>
            </Group>
          ))}
        </Group>
        {model.events.map((marker) => {
          const involved = marker.laneIds
            .map((id) => laneIndex.get(id))
            .filter((i): i is number => i !== undefined);
          const x = xScale(marker.date);
          const color = eventTypeColor(marker.type, theme);
          const label = `${marker.title} (${format(marker.date, "MMM d, yyyy")})`;
          if (involved.length === 0) {
            return (
              <Circle
                key={marker.id}
                cx={x}
                cy={plotHeight / 2}
                r={5}
                fill={color}
                onClick={(e) => onEventClick?.(e, marker)}
                style={{
                  cursor: onEventClick !== undefined ? "pointer" : "default",
                }}
              >
                <title>{label}</title>
              </Circle>
            );
          }
          const top = Math.min(...involved) * rowHeight + rowHeight / 2;
          const bottom = Math.max(...involved) * rowHeight + rowHeight / 2;
          return (
            <Group key={marker.id}>
              <Line
                x1={x}
                x2={x}
                y1={top}
                y2={bottom}
                stroke={color}
                strokeWidth={1.5}
                opacity={0.45}
              />
              {involved.map((laneIdx) => (
                <Circle
                  key={`${marker.id}-${laneIdx}`}
                  cx={x}
                  cy={laneIdx * rowHeight + rowHeight / 2}
                  r={4.5}
                  fill={color}
                  stroke={theme.palette.background.paper}
                  strokeWidth={1}
                  onClick={(e) => onEventClick?.(e, marker)}
                  style={{
                    cursor: onEventClick !== undefined ? "pointer" : "default",
                  }}
                >
                  <title>{label}</title>
                </Circle>
              ))}
            </Group>
          );
        })}
        {model.lanes.map((lane, index) => {
          const selected = selectedLaneIds?.has(lane.id) ?? false;
          const x1 = xScale(lane.start);
          const x2 = Math.max(x1 + 2, xScale(lane.end));
          const fill =
            lane.color !== ""
              ? toColorHash(lane.color)
              : theme.palette.primary.main;
          const cursor = onNodeClick !== undefined ? "pointer" : "default";
          return (
            <Group key={lane.id} top={index * rowHeight}>
              <Text
                x={-10}
                y={rowHeight / 2}
                textAnchor="end"
                verticalAnchor="middle"
                fontSize={11}
                fill={
                  selected
                    ? theme.palette.primary.main
                    : theme.palette.text.primary
                }
                fontWeight={selected ? 700 : 400}
              >
                {truncate(lane.label, 22)}
              </Text>
              {renderLaneShape(lane.kind, {
                x: x1,
                y: (rowHeight - barHeight) / 2,
                width: x2 - x1,
                height: barHeight,
                fill,
                opacity: lane.explicitSpan ? 0.9 : 0.45,
                stroke: selected ? theme.palette.primary.main : fill,
                strokeWidth: selected ? 2 : 1,
                onClick: (e: React.MouseEvent) =>
                  onNodeClick?.(e, {
                    id: lane.id,
                    type: NODE_TYPE_BY_KIND[lane.kind],
                    data: lane,
                  }),
                style: { cursor },
                children: (
                  <title>{`${lane.label} — ${format(lane.start, "MMM yyyy")} – ${format(lane.end, "MMM yyyy")}`}</title>
                ),
              })}
            </Group>
          );
        })}
        <AxisBottom
          left={0}
          top={plotHeight}
          scale={xScale}
          hideZero
          numTicks={numTicksForWidth(plotWidth)}
          stroke={theme.palette.divider}
          tickStroke={theme.palette.divider}
          tickLabelProps={() => ({
            fill: theme.palette.text.secondary,
            textAnchor: "end",
            fontSize: 10,
          })}
        />
      </Group>
    </svg>
  );
};

export interface ResponsiveStorylineGraphProps extends Omit<
  StorylineGraphProps,
  "width" | "height"
> {
  style?: React.CSSProperties;
}

export const ResponsiveStorylineGraph: React.FC<
  ResponsiveStorylineGraphProps
> = ({ style, ...props }) => (
  <AutoSizer style={{ width: "100%", height: "100%", ...style }}>
    {({ width, height }) =>
      width > 0 && height > 0 ? (
        <StorylineGraph width={width} height={height} {...props} />
      ) : null
    }
  </AutoSizer>
);
