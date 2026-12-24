import { type NonEmptyArray } from "@liexp/core/lib/fp/utils/NonEmptyArray.utils.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { EventType } from "@liexp/io/lib/http/Events/index.js";
import { type http } from "@liexp/io/lib/index.js";
import { EventHelper } from "@liexp/shared/lib/helpers/event/event.helper.js";
import { EventsMapper } from "@liexp/shared/lib/helpers/event/events-mapper.helper.js";
import { getTextContentsCapped } from "@liexp/shared/lib/providers/blocknote/getTextContentsCapped.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import {
  formatAnyDateToShort,
  formatDate,
} from "@liexp/shared/lib/utils/date.utils.js";
import { subYears } from "date-fns";
import type * as React from "react";
import { EventPageContent } from "../components/EventPageContent.js";
import { GroupMembersList } from "../components/GroupMembersBox.js";
import { KeywordsBox } from "../components/KeywordsBox.js";
import SEO from "../components/SEO.js";
import { AreasMap } from "../components/area/index.js";
import { EventRelatedEvents } from "../components/events/EventRelatedEvents/EventRelatedEvents.js";
import { EventRelations } from "../components/events/EventRelations.js";
import { EventTypeBadge } from "../components/events/EventTypeBadge.js";
import { EventsTabs } from "../components/events/EventsTabs.js";
import { ActorList } from "../components/lists/ActorList.js";
import GroupList from "../components/lists/GroupList.js";
import {
  Box,
  Grid,
  Stack,
  Typography,
  useMuiMediaQuery,
} from "../components/mui/index.js";
import { EventsFlowGraphBox } from "../containers/graphs/EventsFlowGraphBox.js";
import { EventNetworkGraphBoxWithFilters } from "../containers/graphs/EventsNetworkGraphBox/EventsNetworkGraphBox.js";
import { LinksListBox } from "../containers/link/LinksListBox.js";
import { useConfiguration } from "../context/ConfigurationContext.js";
import { getHomeTokens } from "../theme/home.js";
import { styled, useTheme } from "../theme/index.js";
import { SplitPageTemplate } from "./SplitPageTemplate.js";

const PREFIX = "event-template-ui";
const classes = {
  root: `${PREFIX}-root`,
  title: `${PREFIX}-title`,
};

const StyledBox = styled(Box)(({ theme }) => ({
  [`&.${classes.root}`]: {
    height: "100%",
  },
  [`& .${classes.title}`]: {
    textAlign: "right",
    [theme.breakpoints.down("md")]: {
      textAlign: "left",
    },
  },
}));

export interface EventTemplateProps {
  event: http.Events.Event;
  tab: number;
  filters: {
    actors: UUID[];
    groups: UUID[];
    keywords: UUID[];
    eventType: EventType[];
  };
  onTabChange: (t: number) => void;
  onDateClick: (d: Date) => void;
  onActorClick: (a: http.Actor.Actor) => void;
  onGroupClick: (a: http.Group.Group) => void;
  onMediaClick: (m: http.Media.Media) => void;
  onLinkClick: (a: http.Link.Link) => void;
  onKeywordClick: (a: http.Keyword.Keyword) => void;
  onAreaClick: (a: http.Area.Area) => void;
  onGroupMemberClick: (g: http.GroupMember.GroupMember) => void;
  onEventClick: (e: http.Events.SearchEvent.SearchEvent) => void;
}

export const EventTemplateUI: React.FC<EventTemplateProps> = ({
  event,
  tab,
  onTabChange,
  onDateClick,
  onActorClick,
  onGroupClick,
  onGroupMemberClick,
  onKeywordClick,
  onEventClick,
  onLinkClick,
  filters,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const isDownSM = useMuiMediaQuery(theme.breakpoints.down("md"));
  const { date } = event;
  const conf = useConfiguration();

  return (
    <StyledBox className={classes.root}>
      <EventRelations event={event}>
        {({ actors, groups, groupsMembers, keywords, media, links, areas }) => {
          const searchEvent = EventsMapper.toSearchEvent(event, {
            actors,
            groups,
            media,
            links,
            areas,
            keywords,
          });

          const { title } = EventHelper.getCommonProps(event, {
            actors,
            groups,
            groupsMembers: [],
            keywords,
            media,
            links,
            areas,
          });
          const message = isValidValue(event.excerpt)
            ? getTextContentsCapped(event.excerpt, 230)
            : "";
          const seoImage =
            media[0]?.thumbnail ??
            media[0]?.location ??
            `${conf.platforms.web.url}/liexp-logo.png`;

          return (
            <Box style={{ height: "100%" }}>
              <SEO
                title={title}
                description={message}
                image={seoImage}
                urlPath={`/events/${event.id}`}
              />
              <SplitPageTemplate
                tab={tab}
                share={{ title, message }}
                aside={
                  <Grid
                    container
                    spacing={2}
                    style={{
                      display: "flex",
                      flexDirection: isDownSM ? undefined : "row",
                      alignItems: isDownSM ? "center" : "flex-end",
                      justifyContent: isDownSM ? "flex-start" : "flex-end",
                      paddingRight: 20,
                    }}
                  >
                    <Grid size={{ lg: 12, md: 12, sm: 2 }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="flex-end"
                        spacing={2}
                      >
                        <Box
                          className="date"
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            flexWrap: isDownSM ? "wrap" : undefined,
                            alignItems: "flex-end",
                            justifyContent: isDownSM
                              ? "flex-start"
                              : "flex-end",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            onDateClick(date);
                          }}
                        >
                          {formatAnyDateToShort(date)
                            .split(" ")
                            .map((chunk, k) => (
                              <Typography
                                key={k}
                                component="span"
                                sx={{
                                  fontFamily: t.fontFamily,
                                  fontSize: t.fontSizes.caption,
                                  fontWeight: t.fontWeights.semibold,
                                  color: t.colors.onMuted,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.04em",
                                  marginBottom: 0,
                                  marginLeft: k > 0 ? theme.spacing(1) : 0,
                                }}
                              >
                                {chunk}
                              </Typography>
                            ))}
                        </Box>
                        <EventTypeBadge type={event.type} />
                      </Stack>
                    </Grid>
                    <Grid
                      size={{
                        xs: 12,
                        sm: 10,
                        md: 12,
                        lg: 12,
                      }}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: isDownSM ? "flex-start" : "flex-end",
                      }}
                    >
                      <Typography
                        className={classes.title}
                        component="h1"
                        sx={{
                          fontFamily: t.fontFamily,
                          fontSize: { xs: 28, md: t.fontSizes.display },
                          fontWeight: t.fontWeights.semibold,
                          color: t.colors.onBackground,
                          lineHeight: 1.2,
                        }}
                      >
                        {title}
                      </Typography>
                      {event.keywords.length > 0 ? (
                        <Box style={{ display: "flex", flexDirection: "row" }}>
                          <KeywordsBox
                            ids={event.keywords}
                            onItemClick={onKeywordClick}
                            listStyle={{
                              display: "flex",
                              flexGrow: 1,
                              flexWrap: "wrap",
                              justifyContent: "flex-end",
                            }}
                          />
                        </Box>
                      ) : null}
                    </Grid>
                    {groups.length > 0 ? (
                      <Grid size={{ lg: 12, md: 12, sm: 3 }}>
                        <GroupList
                          groups={groups.map((g) => ({ ...g, selected: true }))}
                          style={{
                            display: "flex",
                            flexDirection: isDownSM ? "row" : "row-reverse",
                          }}
                          onItemClick={onGroupClick}
                        />
                      </Grid>
                    ) : null}
                    {actors.length > 0 ? (
                      <Grid size={{ lg: 12, md: 12, sm: 3 }}>
                        <ActorList
                          actors={actors.map((a) => ({ ...a, selected: true }))}
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            flexDirection: isDownSM ? "row" : "row-reverse",
                            maxWidth: "100%",
                          }}
                          onActorClick={onActorClick}
                        />
                      </Grid>
                    ) : null}
                    {areas.length > 0 ? (
                      <Grid
                        size={{ lg: 12, md: 12, sm: 3 }}
                        style={{ width: "100%" }}
                      >
                        <Box sx={{ width: "100%", height: "100%", padding: 2 }}>
                          <AreasMap
                            areas={areas}
                            height={200}
                            onMapClick={() => {}}
                          />
                        </Box>
                      </Grid>
                    ) : null}
                    {groupsMembers.length > 0 ? (
                      <Grid size={{ lg: 12, md: 12, sm: 3 }}>
                        <GroupMembersList
                          groupsMembers={groupsMembers}
                          style={{
                            display: "flex",
                            flexDirection: isDownSM ? "row" : "row-reverse",
                          }}
                          onItemClick={onGroupMemberClick}
                        />
                      </Grid>
                    ) : null}
                  </Grid>
                }
                onTabChange={onTabChange}
                tabs={[
                  {
                    label: "General",
                  },
                  {
                    label: "Flow",
                  },
                  {
                    label: "Network",
                  },
                  {
                    label: `Links (${event.links.length})`,
                  },
                ]}
                renderTabs={({ tabs: tabLabels, value, onChange }) => (
                  <EventsTabs
                    tabs={tabLabels}
                    value={value}
                    onChange={onChange}
                    ariaLabel="Event views"
                  />
                )}
                resource={{ name: "events", item: event }}
              >
                <Grid
                  size={{ lg: 8, md: 8, sm: 12 }}
                  style={{ height: "100%" }}
                >
                  <EventPageContent
                    event={searchEvent}
                    relations={{
                      media,
                      links,
                      actors,
                      groups,
                      groupsMembers,
                      keywords,
                      areas,
                    }}
                    onDateClick={onDateClick}
                    onGroupClick={onGroupClick}
                    onKeywordClick={onKeywordClick}
                    onActorClick={onActorClick}
                    onGroupMemberClick={() => {}}
                    onLinkClick={() => {}}
                    onAreaClick={() => {}}
                  />
                  <EventRelatedEvents
                    event={searchEvent}
                    relations={{
                      media,
                      links,
                      actors,
                      groups,
                      groupsMembers,
                      keywords,
                      areas,
                    }}
                    onEventClick={onEventClick}
                  />
                </Grid>

                <EventsFlowGraphBox
                  type="events"
                  id={event.id}
                  query={{}}
                  onEventClick={onEventClick}
                />

                <Box style={{ height: "100%" }}>
                  <EventNetworkGraphBoxWithFilters
                    type="events"
                    onActorClick={onActorClick}
                    onEventClick={onEventClick}
                    onGroupClick={onGroupClick}
                    selectedActorIds={filters.actors}
                    selectedGroupIds={filters.groups}
                    selectedKeywordIds={filters.keywords}
                    query={{
                      ids: [event.id],
                      eventType: EventType.members.map(
                        (t) => t.literals[0],
                      ) as unknown as NonEmptyArray<EventType>,
                      startDate: formatDate(subYears(new Date(), 1)),
                      endDate: formatDate(new Date()),
                    }}
                    onQueryChange={() => {}}
                  />
                </Box>

                <Box
                  style={{
                    display: "flex",
                    width: "100%",
                  }}
                >
                  <LinksListBox
                    filter={{ ids: event.links }}
                    defaultExpanded={true}
                    column={2}
                    onItemClick={onLinkClick}
                  />
                </Box>
              </SplitPageTemplate>
            </Box>
          );
        }}
      </EventRelations>
    </StyledBox>
  );
};
