import { fp } from "@liexp/core/lib/fp/index.js";
import {
  isNonEmpty,
  type NonEmptyArray,
} from "@liexp/core/lib/fp/utils/NonEmptyArray.utils.js";
import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type SearchEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchEvent.js";
import { EventType } from "@liexp/io/lib/http/Events/index.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { KEYWORDS } from "@liexp/io/lib/http/Keyword.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { pipe } from "fp-ts/lib/function.js";
import * as React from "react";
import EventSliderModal from "../components/Modal/EventSliderModal.js";
import QueriesRenderer from "../components/QueriesRenderer.js";
import SEO from "../components/SEO.js";
import {
  EventExplorerCard,
  EventsFiltersBar,
  EventsTabs,
  type EventsViewMode,
} from "../components/events/index.js";
import { HomeEmptyState } from "../components/home/HomeEmptyState.js";
import EventsTimeline from "../components/lists/EventList/EventsTimeline.js";
import {
  Box,
  FormControlLabel,
  FormGroup,
  Grid,
  Stack,
  Switch,
  Typography,
} from "../components/mui/index.js";
import EventsAppBarBox from "../containers/EventsAppBarBox.js";
import { EventsNetworkGraphBox } from "../containers/graphs/EventsNetworkGraphBox/EventsNetworkGraphBox.js";
import { useEndpointQueries } from "../hooks/useEndpointQueriesProvider.js";
import { type SearchEventsQueryInputNoPagination } from "../state/queries/SearchEventsQuery.js";
import { SplitPageTemplate } from "../templates/SplitPageTemplate.js";
import { getHomeTokens } from "../theme/home.js";
import { styled, useTheme } from "../theme/index.js";

const PREFIX = "EventsPage";

const classes = {
  root: `${PREFIX}-root`,
  menuButton: `${PREFIX}-menuButton`,
  hide: `${PREFIX}-hide`,
  drawer: `${PREFIX}-drawer`,
  drawerPaper: `${PREFIX}-drawerPaper`,
  appBar: `${PREFIX}-appBar`,
  drawerOpen: `${PREFIX}-drawerOpen`,
  drawerClose: `${PREFIX}-drawerClose`,
  drawerContainer: `${PREFIX}-drawerContainer`,
  toolbar: `${PREFIX}-toolbar`,
  content: `${PREFIX}-content`,
  eventFiltersBox: `${PREFIX}-eventFiltersBox`,
};

const StyledGrid = styled(Grid)(({ theme }) => ({
  [`& .${classes.root}`]: {
    display: "flex",
    flexDirection: "row",
    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
    },
  },

  [`& .${classes.menuButton}`]: {
    marginRight: 36,
  },

  [`& .${classes.hide}`]: {
    display: "none",
  },

  [`& .${classes.drawer}`]: {
    width: drawerWidth,
    flexShrink: 0,
  },

  [`& .${classes.drawerPaper}`]: {
    width: drawerWidth,
  },

  [`& .${classes.appBar}`]: {
    paddingLeft: drawerWidth,
  },

  [`& .${classes.drawerOpen}`]: {
    width: drawerWidth,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },

  [`& .${classes.drawerClose}`]: {
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: theme.spacing(7) + 1,
    [theme.breakpoints.up("sm")]: {
      width: theme.spacing(9) + 1,
    },
  },

  [`& .${classes.drawerContainer}`]: {
    overflow: "auto",
  },

  [`& .${classes.toolbar}`]: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
  },

  [`& .${classes.content}`]: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    padding: 0,
    [theme.breakpoints.down("md")]: {
      paddingLeft: 0,
      paddingRight: 0,
    },
  },

  [`& .${classes.eventFiltersBox}`]: {
    display: "flex",
    flexDirection: "column",
  },
}));

// const MIN_DATE = formatDate(subYears(new Date(), 100));
// const MAX_DATE = formatDate(new Date());

const drawerWidth = 240;

export interface ExploreTemplateProps {
  hash: string;
  tab: number;
  params: SearchEventsQueryInputNoPagination;
  slide?: boolean;
  onQueryChange: (s: SearchEventsQueryInputNoPagination, t: number) => void;
  onQueryClear: () => void;
  onEventClick: (e: SearchEvent) => void;
}

const ExploreTemplate: React.FC<ExploreTemplateProps> = ({
  hash,
  params,
  tab,
  slide,
  onQueryChange,
  onQueryClear,
  onEventClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const [relations, setRelations] = React.useState([
    KEYWORDS.literals[0],
    GROUPS.literals[0],
    ACTORS.literals[0],
  ]);

  const [condensedList, setCondensedList] = React.useState(false);
  /** Phase 2 explorer view mode: timeline (default) or grid. */
  const [view, setView] = React.useState<EventsViewMode>("timeline");
  /** Grid view page size; "Show more" grows it by one page. */
  const [gridLimit, setGridLimit] = React.useState(12);

  const Queries = useEndpointQueries();

  return (
    <StyledGrid container justifyContent="center" style={{ height: "100%" }}>
      <SEO
        title="lies.exposed - events timeline"
        description="A chronological timeline of events related to crimes and lies."
        urlPath="events"
      />
      <QueriesRenderer
        queries={{
          filterActors: Queries.Actor.list.useQuery(
            undefined,
            {
              ids: params.actors ?? [],
              _end: (params.actors?.length ?? 0).toString(),
            },
            true,
          ),
          filterGroups: Queries.Group.list.useQuery(
            undefined,
            {
              ids: params.groups ?? [],
              _end: (params.groups?.length ?? 0).toString(),
            },
            true,
          ),
          filterGroupsMembers: Queries.GroupMember.list.useQuery(
            undefined,
            {
              ids: params.groupsMembers ?? [],
              _end: (params.groupsMembers?.length ?? 0).toString(),
            },
            true,
          ),
          filterKeywords: Queries.Keyword.list.useQuery(
            undefined,
            {
              ids: params.keywords ?? [],
              _sort: "updatedAt",
              _order: "DESC",
              _end: (params.keywords?.length ?? 0).toString(),
            },
            true,
          ),
          searchEvents: Queries.Event.Custom.SearchEvents.useQuery(
            undefined,
            {
              ...params,
              _start: "0",
              // Grid view renders the first `gridLimit` events; timeline view
              // only needs the total count (0 events fetched).
              _end: String(view === "grid" ? gridLimit : 0),
            },
            true,
          ),
        }}
        render={({
          filterActors,
          filterGroups,
          filterGroupsMembers,
          filterKeywords,
          searchEvents,
        }) => {
          const selectedKeywordIds = pipe(
            filterKeywords.data.map((d) => d.id),
            fp.O.fromPredicate(isNonEmpty),
            fp.O.toUndefined,
          ) as NonEmptyArray<UUID> | undefined;
          const selectedActorIds = pipe(
            [...filterActors.data.map((a) => a.id)],
            fp.O.fromPredicate(isNonEmpty),
            fp.O.toUndefined,
          ) as NonEmptyArray<UUID> | undefined;
          const selectedGroupIds = pipe(
            [...filterGroups.data.map((a) => a.id)],
            fp.O.fromPredicate(isNonEmpty),
            fp.O.toUndefined,
          ) as NonEmptyArray<UUID> | undefined;

          const events = searchEvents.data?.events ?? [];
          const total = searchEvents.data?.total;

          return (
            <Box
              className={classes.root}
              style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                height: "100%",
              }}
            >
              <Box
                component="header"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: `${t.spacing.space1}px`,
                  paddingBottom: `${t.spacing.space4}px`,
                }}
              >
                <Typography
                  component="h1"
                  sx={{
                    fontFamily: t.fontFamily,
                    fontSize: { xs: 28, md: t.fontSizes.display },
                    fontWeight: t.fontWeights.semibold,
                    color: t.colors.onBackground,
                    lineHeight: 1.2,
                    margin: 0,
                  }}
                >
                  Events
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    fontFamily: t.fontFamily,
                    fontSize: t.fontSizes.caption,
                    color: t.colors.onMuted,
                    margin: 0,
                  }}
                >
                  Filter by type, search and date range, then browse the
                  timeline or switch to grid view.
                </Typography>
              </Box>

              <Box sx={{ paddingBottom: `${t.spacing.space4}px` }}>
                <EventsFiltersBar
                  value={{
                    q: params.q ?? undefined,
                    eventTypes: (params.eventType ?? undefined) as
                      EventType[] | undefined,
                    startDate: params.startDate ?? undefined,
                    endDate: params.endDate ?? undefined,
                    view,
                  }}
                  onChange={(v) => {
                    setView(v.view ?? "timeline");
                    onQueryChange(
                      {
                        ...params,
                        q: v.q,
                        eventType:
                          v.eventTypes as SearchEventsQueryInputNoPagination["eventType"],
                        startDate: v.startDate,
                        endDate: v.endDate,
                      },
                      tab,
                    );
                  }}
                  onClear={() => {
                    setView("timeline");
                    onQueryClear();
                  }}
                  resultCount={total}
                />
              </Box>

              <SplitPageTemplate
                aside={
                  <Stack padding={2} spacing={2}>
                    <EventsAppBarBox
                      hash={hash}
                      defaultExpanded={true}
                      query={{ ...params, slide, hash }}
                      actors={filterActors.data.map((i) => ({
                        ...i,
                        selected: true,
                      }))}
                      groups={filterGroups.data.map((i) => ({
                        ...i,
                        selected: true,
                      }))}
                      groupsMembers={
                        (params.groupsMembers?.length ?? 0) > 0
                          ? filterGroupsMembers.data.map((i) => ({
                              ...i,
                              selected: true,
                            }))
                          : []
                      }
                      keywords={filterKeywords.data.map((i) => ({
                        ...i,
                        selected: true,
                      }))}
                      onQueryChange={(u) => {
                        onQueryChange(u, tab);
                      }}
                      onQueryClear={onQueryClear}
                      layout={{
                        searchBox: 10,
                        eventTypes: 12,
                        dateRangeBox: { columns: 12, variant: "picker" },
                        relations: 12,
                      }}
                    />
                  </Stack>
                }
                asideBottom={
                  <Stack
                    padding={2}
                    flexGrow={1}
                    alignItems={"flex-end"}
                    alignContent={"end"}
                  >
                    <FormGroup>
                      <FormControlLabel
                        control={
                          <Switch
                            size="small"
                            value={condensedList}
                            onChange={(e) => {
                              setCondensedList(e.target.checked);
                            }}
                          />
                        }
                        label="Condensed list"
                        labelPlacement="start"
                      />
                    </FormGroup>
                    <EventSliderModal
                      open={slide}
                      query={{ ...params, slide, hash }}
                      onQueryChange={(q) => {
                        onQueryChange(q, tab);
                      }}
                      onQueryClear={() => {
                        onQueryChange({ hash, slide: false }, 0);
                      }}
                      onClick={onEventClick}
                      onActorClick={() => {}}
                      onGroupClick={() => {}}
                      onKeywordClick={() => {}}
                      onGroupMemberClick={() => {}}
                    />
                  </Stack>
                }
                onTabChange={(tab) => {
                  onQueryChange(
                    {
                      ...params,
                      slide,
                      hash,
                    },
                    tab,
                  );
                }}
                tab={tab}
                tabs={[
                  {
                    label: "Events",
                  },
                  {
                    label: "Network",
                  },
                ]}
                renderTabs={({ tabs: tabLabels, value, onChange }) => (
                  <EventsTabs
                    tabs={tabLabels}
                    value={value}
                    onChange={onChange}
                    ariaLabel="Events explorer views"
                  />
                )}
                resource={{ name: "events", item: {} }}
              >
                {view === "grid" ? (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: `${t.spacing.space4}px`,
                    }}
                  >
                    {events.length === 0 ? (
                      <HomeEmptyState
                        label="Events"
                        message="No events match the current filters. Try clearing the filters or widening the date range."
                      />
                    ) : (
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(2, 1fr)",
                            lg: "repeat(3, 1fr)",
                          },
                          gap: `${t.spacing.space4}px`,
                        }}
                      >
                        {events.map((event) => (
                          <EventExplorerCard
                            key={event.id}
                            event={event}
                            variant="grid"
                            onEventClick={onEventClick}
                            onKeywordClick={(id) => {
                              onQueryChange(
                                {
                                  ...params,
                                  hash,
                                  slide,
                                  keywords: (params.keywords ?? []).concat([
                                    id,
                                  ]),
                                },
                                tab,
                              );
                            }}
                          />
                        ))}
                      </Box>
                    )}
                    {events.length > 0 &&
                    total !== undefined &&
                    events.length < total ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          paddingTop: `${t.spacing.space2}px`,
                        }}
                      >
                        <Box
                          component="button"
                          type="button"
                          onClick={() => {
                            setGridLimit((limit) => limit + 12);
                          }}
                          sx={{
                            fontFamily: t.fontFamily,
                            fontSize: t.fontSizes.body,
                            fontWeight: t.fontWeights.semibold,
                            color: t.colors.onBackground,
                            backgroundColor: t.colors.surface,
                            border: `1px solid ${t.colors.divider}`,
                            borderRadius: t.radii.full,
                            padding: `${t.spacing.space2}px ${t.spacing.space6}px`,
                            cursor: "pointer",
                            transition:
                              "border-color 120ms ease-in-out, background-color 120ms ease-in-out",
                            "&:hover": {
                              borderColor: t.colors.accentHover,
                              backgroundColor: t.colors.background,
                            },
                            "&:focus-visible": {
                              outline: `2px solid ${t.colors.onBackground}`,
                              outlineOffset: "2px",
                            },
                          }}
                        >
                          Show more
                        </Box>
                      </Box>
                    ) : null}
                  </Box>
                ) : (
                  <EventsTimeline
                    hash={hash}
                    queryParams={{ ...params, slide }}
                    onClick={onEventClick}
                    condensed={condensedList}
                    onActorClick={(actor) => {
                      onQueryChange(
                        {
                          ...params,
                          hash,
                          slide,
                          actors: (params.actors ?? []).concat([actor.id]),
                        },
                        tab,
                      );
                    }}
                    onGroupClick={(group) => {
                      onQueryChange(
                        {
                          ...params,
                          hash,
                          slide,
                          groups: (params.groups ?? []).concat([group.id]),
                        },
                        tab,
                      );
                    }}
                    onGroupMemberClick={() => {}}
                    onKeywordClick={(keyword) => {
                      onQueryChange(
                        {
                          ...params,
                          hash,
                          slide,
                          keywords: (params.keywords ?? []).concat([
                            keyword.id,
                          ]),
                        },
                        tab,
                      );
                    }}
                  />
                )}
                <Box style={{ maxHeight: "100%", height: "100%" }}>
                  <EventsNetworkGraphBox
                    relations={relations}
                    onRelationsChange={setRelations}
                    query={{
                      ids: undefined,
                      keywords: selectedKeywordIds,
                      actors: selectedActorIds,
                      groups: selectedGroupIds,
                      eventType: pipe(
                        params.eventType,
                        fp.O.fromPredicate(
                          (arr): arr is NonEmptyArray<EventType> =>
                            !!arr && isNonEmpty(arr),
                        ),
                        fp.O.getOrElse(
                          () =>
                            EventType.members.map(
                              (t) => t.literals[0],
                            ) as unknown as NonEmptyArray<EventType>,
                        ),
                      ),
                      startDate: params.startDate,
                      endDate: params.endDate ?? formatDate(new Date()),
                    }}
                    selectedKeywordIds={selectedKeywordIds}
                    selectedActorIds={selectedActorIds}
                    selectedGroupIds={selectedGroupIds}
                    type="events"
                    onEventClick={onEventClick}
                    onActorClick={(a) => {
                      onQueryChange(
                        {
                          ...params,
                          slide,
                          hash,
                          actors: [a.id],
                        },
                        tab,
                      );
                    }}
                    onKeywordClick={(k) => {
                      onQueryChange(
                        {
                          ...params,
                          slide,
                          hash,
                          keywords: [k.id],
                        },
                        tab,
                      );
                    }}
                    onGroupClick={(k) => {
                      onQueryChange(
                        {
                          ...params,
                          slide,
                          hash,
                          groups: params.groups
                            ? params.groups.concat(k.id)
                            : [k.id],
                        },
                        tab,
                      );
                    }}
                  />
                </Box>
              </SplitPageTemplate>
            </Box>
          );
        }}
      />
    </StyledGrid>
  );
};

export default ExploreTemplate;
