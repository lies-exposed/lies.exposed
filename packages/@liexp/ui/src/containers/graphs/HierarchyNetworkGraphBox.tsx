import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { type SearchEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchEvent.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { KEYWORDS } from "@liexp/io/lib/http/Keyword.js";
import { type NetworkGroupBy } from "@liexp/io/lib/http/Network/Network.js";
import {
  type TemporalNetworkNode,
  type TemporalNetworkOutput,
} from "@liexp/io/lib/http/Network/TemporalNetwork.js";
import { type StatsType } from "@liexp/io/lib/http/Stats.js";
import { parseDate } from "@liexp/shared/lib/utils/date.utils.js";
import { ParentSize } from "@visx/responsive";
import * as React from "react";
import { DateRangeSlider } from "../../components/Common/DateRangePicker.js";
import {
  bucketForScale,
  EgoTimelineGraph,
  filterNetworkByRelationTypes,
  filterTemporalNetwork,
} from "../../components/Graph/EgoTimelineGraph.js";
import { type HierarchyNetworkGraphProps } from "../../components/Graph/HierarchyNetworkGraph.js";
import QueriesRenderer from "../../components/QueriesRenderer.js";
import {
  Box,
  Checkbox,
  FormControlLabel,
  Typography,
} from "../../components/mui/index.js";
import { type SearchEventsQueryInputNoPagination } from "../../state/queries/SearchEventsQuery.js";
import { type UseListQueryFn } from "../../state/queries/type.js";

export interface HierarchyNetworkGraphBoxProps extends Omit<
  HierarchyNetworkGraphProps,
  "events" | "actors" | "groups" | "keywords" | "graph" | "width" | "height"
> {
  count?: number;
  id: string;
  type: StatsType;
  relations?: NetworkGroupBy[];
  showRelations?: boolean;
  query: Omit<
    SearchEventsQueryInputNoPagination,
    "hash" | "startDate" | "endDate"
  > & {
    startDate: string;
    endDate: string;
  };
  onRelationsChange?: (relations: NetworkGroupBy[]) => void;
  onNodeClick?: (node: TemporalNetworkNode) => void;
}

const EMPTY_NETWORK: TemporalNetworkOutput = {
  nodes: [],
  edges: [],
  domain: { from: null, to: null },
};

export const HierarchyNetworkGraphBox: React.FC<
  HierarchyNetworkGraphBoxProps
> = ({
  count: _count,
  id,
  type: _type,
  relations: _relations = [
    ACTORS.literals[0],
    GROUPS.literals[0],
    KEYWORDS.literals[0],
  ],
  onRelationsChange,
  showRelations = true,
  query: { ids: _ids, eventType: _eventType, ...query },
  scale,
  onEventClick,
  onNodeClick,
}) => {
  const [range, setRange] = React.useState<
    { from: Date; to: Date } | undefined
  >(undefined);
  const [relations, setRelations] = onRelationsChange
    ? [_relations, onRelationsChange]
    : React.useState(_relations);

  React.useEffect(() => {
    setRange(undefined);
  }, [id, query.startDate, query.endDate]);

  const handleRelationChange =
    (r: NetworkGroupBy) =>
    (_: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
      setRelations(
        !checked ? relations.filter((rr) => rr !== r) : relations.concat(r),
      );
    };

  const startDate = parseDate(query.startDate);
  const endDate = parseDate(query.endDate);

  return (
    <Box style={{ width: "100%", height: "100%" }}>
      <QueriesRenderer
        queries={(Q) => ({
          temporal: Q.Networks.Custom.Temporal.useQuery(undefined, {
            ids: [id],
            from: query.startDate,
            to: query.endDate,
            bucket: bucketForScale(scale ?? "month"),
          }),
        })}
        render={({ temporal }) => {
          const network = temporal.data ?? EMPTY_NETWORK;
          const domainFrom = network.domain.from ?? startDate;
          const domainTo = network.domain.to ?? endDate;
          const effectiveRange = range ?? { from: startDate, to: endDate };

          return (
            <Box
              style={{
                height: "100%",
                width: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box style={{ padding: 8, flexShrink: 0 }}>
                <DateRangeSlider
                  key={`${domainFrom.getTime()}-${domainTo.getTime()}`}
                  from={startDate}
                  to={endDate}
                  minDate={domainFrom}
                  maxDate={domainTo}
                  onDateRangeChange={([from, to]) => {
                    setRange({
                      from: from ?? domainFrom,
                      to: to ?? domainTo,
                    });
                  }}
                />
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
                    {({ width, height }) => {
                      const visible = filterNetworkByRelationTypes(
                        filterTemporalNetwork(network, effectiveRange),
                        relations,
                      );
                      return (
                        <EgoTimelineGraph
                          width={width}
                          height={height}
                          network={visible}
                          scale={scale}
                          egoId={id}
                          onEventClick={
                            onEventClick !== undefined
                              ? (eventId) =>
                                  onEventClick({
                                    id: eventId,
                                  } as unknown as SearchEvent)
                              : undefined
                          }
                          onNodeClick={onNodeClick}
                        />
                      );
                    }}
                  </ParentSize>
                </Box>
                {showRelations ? (
                  <Box
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      padding: 16,
                    }}
                  >
                    <FormControlLabel
                      label={<Typography variant="caption">Actors</Typography>}
                      control={
                        <Checkbox
                          checked={relations.includes(ACTORS.literals[0])}
                          onChange={handleRelationChange(ACTORS.literals[0])}
                        />
                      }
                    />
                    <FormControlLabel
                      label={<Typography variant="caption">Groups</Typography>}
                      control={
                        <Checkbox
                          checked={relations.includes(GROUPS.literals[0])}
                          onChange={handleRelationChange(GROUPS.literals[0])}
                        />
                      }
                    />
                    <FormControlLabel
                      label={
                        <Typography variant="caption">Keywords</Typography>
                      }
                      control={
                        <Checkbox
                          checked={relations.includes(KEYWORDS.literals[0])}
                          onChange={handleRelationChange(KEYWORDS.literals[0])}
                        />
                      }
                    />
                  </Box>
                ) : null}
              </Box>
            </Box>
          );
        }}
      />
    </Box>
  );
};

interface HierarchyNetworkGraphBoxWithFiltersProps extends Omit<
  HierarchyNetworkGraphBoxProps,
  "relations" | "onRelationsChange"
> {
  relations?: NetworkGroupBy[];
  onRelationsChange?: (relations: NetworkGroupBy[]) => void;
  showFilter?: boolean;
  onQueryChange: (q: SearchEventsQueryInputNoPagination) => void;
}

export const HierarchyNetworkGraphBoxWithFilters: React.FC<
  HierarchyNetworkGraphBoxWithFiltersProps
> = ({
  count: _count,
  query,
  type,
  showFilter: _showFilter = true,
  onQueryChange: _onQueryChange,
  ...props
}) => {
  return (
    <Box
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
      }}
    >
      <HierarchyNetworkGraphBox {...props} type={type} query={query} />
    </Box>
  );
};

interface HierarchyNetworkGraphBoxWithQueryProps<
  P extends Record<string, unknown>,
> extends Omit<HierarchyNetworkGraphBoxProps, "id" | "query"> {
  useQuery: UseListQueryFn<unknown, P, unknown>;
  params: Partial<P>;
  eventsBoxQuery: Partial<SearchEventsQueryInputNoPagination>;
}

export const HierarchyNetworkGraphBoxWithQuery = <
  P extends Record<string, unknown>,
>({
  useQuery,
  params,
  eventsBoxQuery: query,
  ...props
}: HierarchyNetworkGraphBoxWithQueryProps<P>): React.ReactNode => {
  return (
    <QueriesRenderer
      queries={{
        items: useQuery({} as P, params, false),
      }}
      render={({ items: { data } }) => {
        return (
          <HierarchyNetworkGraphBox
            {...props}
            id={(data[0] as { id: string }).id}
            query={query as HierarchyNetworkGraphBoxProps["query"]}
          />
        );
      }}
    />
  );
};
