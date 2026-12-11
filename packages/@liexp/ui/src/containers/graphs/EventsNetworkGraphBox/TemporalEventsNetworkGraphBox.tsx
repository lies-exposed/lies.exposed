import {
  EDGE_ENDPOINT_TYPES,
  type EntityEdgeEndpointType,
  type EntityEdgeKind,
  type TemporalBucketUnit,
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { parseDate } from "@liexp/shared/lib/utils/date.utils.js";
import { ParentSize } from "@visx/responsive";
import * as React from "react";
import { DateRangeSlider } from "../../../components/Common/DateRangePicker.js";
import { ForcedNetworkGraph } from "../../../components/Common/Graph/ForcedNetworkGraph.js";
import { type NetworkScale } from "../../../components/Common/Graph/Network/Network.js";
import {
  advanceWindow,
  endpointTypeIndex,
  MS_PER_DAY,
  playbackWindow,
  resolveDomain,
  toForceGraph,
  windowedTemporalNetwork,
  type TemporalWindow,
} from "../../../components/Common/Graph/Network/temporalForce.js";
import { bucketForScale } from "../../../components/Graph/EgoTimelineGraph.js";
import QueriesRenderer from "../../../components/QueriesRenderer.js";
import {
  Box,
  Icons,
  IconButton,
  Typography,
} from "../../../components/mui/index.js";

const EMPTY_NETWORK: TemporalNetworkOutput = {
  nodes: [],
  edges: [],
  domain: { from: null, to: null },
};

const nodeRadiusFor = (weight: number): number =>
  Math.max(4, Math.min(28, 4 + Math.sqrt(Math.max(0, weight)) * 3));

const linkStrokeWidthFor = (value: number): number =>
  Math.max(1, Math.min(10, 1 + Math.sqrt(Math.max(0, value)) * 1.5));

interface TemporalNetworkGraphProps {
  id: string;
  network: TemporalNetworkOutput;
  fallbackDomain?: TemporalWindow;
  tau?: number;
  windowDays?: number;
  stepDays?: number;
  frameMs?: number;
  showPlayback?: boolean;
  onNodeClick?: (node: TemporalNetworkNode) => void;
}

/**
 * Scrubbable, playable view of a temporal network: the brush and the playback
 * button move a window across the buckets, and the force graph keeps node
 * positions stable while the window slides.
 */
const TemporalNetworkGraph: React.FC<TemporalNetworkGraphProps> = ({
  id,
  network,
  fallbackDomain,
  tau = 30,
  windowDays = 30,
  stepDays = 7,
  frameMs = 400,
  showPlayback = true,
  onNodeClick,
}) => {
  const [range, setRange] = React.useState<TemporalWindow | undefined>(
    undefined,
  );
  const [playing, setPlaying] = React.useState(false);

  const domain = React.useMemo(
    () => resolveDomain(network, fallbackDomain),
    [network, fallbackDomain],
  );
  const domainFrom = domain.from.getTime();
  const domainTo = domain.to.getTime();

  React.useEffect(() => {
    if (!playing) {
      return;
    }
    const stepMs = stepDays * MS_PER_DAY;
    const lengthMs = windowDays * MS_PER_DAY;
    const timer = globalThis.setInterval(() => {
      setRange((current) =>
        advanceWindow(
          current ?? playbackWindow(domain, lengthMs),
          domain,
          stepMs,
        ),
      );
    }, frameMs);
    return () => globalThis.clearInterval(timer);
  }, [playing, domain, stepDays, windowDays, frameMs]);

  const currentRange =
    range ??
    (showPlayback ? playbackWindow(domain, windowDays * MS_PER_DAY) : domain);

  const { nodes, links } = React.useMemo(() => {
    const visible = windowedTemporalNetwork(network, currentRange, tau);
    return toForceGraph(visible);
  }, [network, currentRange.from, currentRange.to, tau]);

  return (
    <Box
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        style={{
          padding: 8,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {showPlayback ? (
          <IconButton
            aria-label={playing ? "Pause playback" : "Play playback"}
            size="small"
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Icons.Pause /> : <Icons.PlayArrow />}
          </IconButton>
        ) : null}
        <Box style={{ flexGrow: 1, minWidth: 0 }}>
          <DateRangeSlider
            key={`${domainFrom}-${domainTo}-${currentRange.from.getTime()}-${currentRange.to.getTime()}`}
            from={currentRange.from}
            to={currentRange.to}
            minDate={domain.from}
            maxDate={domain.to}
            onDateRangeChange={([from, to]) => {
              setPlaying(false);
              setRange({ from: from ?? domain.from, to: to ?? domain.to });
            }}
          />
        </Box>
        <Typography variant="caption">
          {nodes.length} nodes · {links.length} edges
        </Typography>
      </Box>
      <Box
        style={{
          display: "flex",
          width: "100%",
          flexGrow: 1,
          minHeight: 0,
        }}
      >
        <Box style={{ display: "flex", flexGrow: 1, minWidth: 0 }}>
          <ParentSize debounceTime={1000}>
            {({ width, height }) => (
              <ForcedNetworkGraph
                id={`temporal-network-${id}`}
                stableLayout
                width={width}
                height={height}
                nodes={nodes.map((node, index) => ({
                  data: node,
                  index,
                  id: node.id,
                }))}
                links={links}
                nodeId={(n) => String((n.data as { id: string }).id)}
                nodeGroup={(n) =>
                  endpointTypeIndex(
                    (n.data as { type: EntityEdgeEndpointType }).type,
                  )
                }
                nodeGroups={EDGE_ENDPOINT_TYPES.map(String)}
                nodeTitle={(n) => (n.data as { label: string }).label}
                nodeRadius={(n) =>
                  nodeRadiusFor((n.data as { weight: number }).weight)
                }
                linkStrokeWidth={(l) => linkStrokeWidthFor(l.value ?? 0)}
                onClick={(n) =>
                  onNodeClick?.(n.data as unknown as TemporalNetworkNode)
                }
              />
            )}
          </ParentSize>
        </Box>
      </Box>
    </Box>
  );
};

export interface TemporalEventsNetworkGraphBoxQuery {
  /** Root entities of the network; defaults to a single entity built from `id`. */
  ids?: readonly string[];
  /** Inclusive lower bound of the network domain, ISO date. */
  from?: string;
  /** Inclusive upper bound of the network domain, ISO date. */
  to?: string;
  /** Bucket granularity; defaults to the one matching `scale`. */
  bucket?: TemporalBucketUnit;
  kinds?: readonly EntityEdgeKind[];
}

export interface TemporalEventsNetworkGraphBoxProps {
  /** Identifier of the entity the temporal network is rooted at. */
  id: string;
  query?: TemporalEventsNetworkGraphBoxQuery;
  /** Exponential decay constant, in days. `0` keeps every bucket at full weight. */
  tau?: number;
  /** Length of the playback window, in days. */
  windowDays?: number;
  /** How far the window moves per playback frame, in days. */
  stepDays?: number;
  /** Delay between playback frames, in milliseconds. */
  frameMs?: number;
  showPlayback?: boolean;
  scale?: NetworkScale;
  onNodeClick?: (node: TemporalNetworkNode) => void;
}

/** Time scrubbed force directed network over `GET /networks/temporal`. */
export const TemporalEventsNetworkGraphBox: React.FC<
  TemporalEventsNetworkGraphBoxProps
> = ({
  id,
  query = {},
  tau,
  windowDays,
  stepDays,
  frameMs,
  showPlayback,
  scale = "month",
  onNodeClick,
}) => {
  const fallbackDomain = React.useMemo<TemporalWindow>(
    () => ({
      from: query.from === undefined ? new Date() : parseDate(query.from),
      to: query.to === undefined ? new Date() : parseDate(query.to),
    }),
    [query.from, query.to],
  );

  return (
    <Box style={{ width: "100%", height: "100%" }}>
      <QueriesRenderer
        queries={(Q) => ({
          temporal: Q.Networks.Custom.Temporal.useQuery(undefined, {
            ids: query.ids ?? [id],
            from: query.from,
            to: query.to,
            bucket: query.bucket ?? bucketForScale(scale),
            kinds: query.kinds,
          }),
        })}
        render={({ temporal }) => (
          <TemporalNetworkGraph
            key={`${id}-${query.from ?? ""}-${query.to ?? ""}`}
            id={id}
            network={temporal.data ?? EMPTY_NETWORK}
            fallbackDomain={fallbackDomain}
            tau={tau}
            windowDays={windowDays}
            stepDays={stepDays}
            frameMs={frameMs}
            showPlayback={showPlayback}
            onNodeClick={onNodeClick}
          />
        )}
      />
    </Box>
  );
};
