import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { type FlowGraphOutput } from "@liexp/io/lib/http/graphs/FlowGraph.js";
import * as React from "react";
import {
  buildStorylineModel,
  type StorylineEventMarker,
  type StorylineNodeDatum,
  ResponsiveStorylineGraph,
} from "./StorylineGraph.js";

export interface EventFlowGraphProps {
  graph: FlowGraphOutput;
  filters: {
    actors: readonly string[];
    groups: readonly string[];
    keywords: readonly string[];
    minDate: Date;
    maxDate: Date;
  };
  onNodeClick?: (e: React.MouseEvent, node: StorylineNodeDatum) => void;
  onEventClick?: (e: SearchEvent.SearchEvent) => void;
  style?: React.CSSProperties;
}

export const EventsFlowGraph: React.FC<EventFlowGraphProps> = ({
  graph,
  filters,
  onNodeClick,
  onEventClick,
  style,
}) => {
  const model = React.useMemo(() => buildStorylineModel(graph), [graph]);

  const selectedLaneIds = React.useMemo(
    () =>
      new Set<string>([
        ...filters.actors,
        ...filters.groups,
        ...filters.keywords,
      ]),
    [filters],
  );

  const handleEventClick = React.useCallback(
    (_e: React.MouseEvent, marker: StorylineEventMarker) => {
      onEventClick?.(marker.source as unknown as SearchEvent.SearchEvent);
    },
    [onEventClick],
  );

  return (
    <ResponsiveStorylineGraph
      model={model}
      selectedLaneIds={selectedLaneIds}
      onNodeClick={onNodeClick}
      onEventClick={handleEventClick}
      style={{ minHeight: 600, ...style }}
    />
  );
};
