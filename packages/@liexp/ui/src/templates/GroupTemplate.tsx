import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { Group, Keyword, type Actor } from "@liexp/io/lib/http/index.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { subYears } from "date-fns";
import * as React from "react";
import { DetailPageSkeleton } from "../components/Common/DetailPageSkeleton.js";
import { EntityBadge } from "../components/Common/EntityBadge.js";
import { GroupPageContent } from "../components/GroupPageContent.js";
import QueriesRenderer from "../components/QueriesRenderer.js";
import SEO from "../components/SEO.js";
import { EventsTabs } from "../components/events/EventsTabs.js";
import { HomeEmptyState } from "../components/home/HomeEmptyState.js";
import { Box, Grid, Link, Typography } from "../components/mui/index.js";
import { EventsPanelBox } from "../containers/EventsPanel.js";
import { StatsPanelBox } from "../containers/StatsPanelBox.js";
import { EventsFlowGraphBox } from "../containers/graphs/EventsFlowGraphBox.js";
import { EventNetworkGraphBoxWithFilters } from "../containers/graphs/EventsNetworkGraphBox/EventsNetworkGraphBox.js";
import { type SearchEventsQueryInputNoPagination } from "../state/queries/SearchEventsQuery.js";
import { getHomeTokens } from "../theme/home.js";
import { useTheme } from "../theme/index.js";
import { SplitPageTemplate } from "./SplitPageTemplate.js";

export interface GroupTemplateProps {
  group: Group.Group;
  tab: number;
  query: SearchEventsQueryInputNoPagination;
  onTabChange: (t: number) => void;
  onActorClick: (a: Actor.Actor) => void;
  onGroupClick: (g: Group.Group) => void;
  onKeywordClick: (k: Keyword.Keyword) => void;
  onEventClick: (e: SearchEvent.SearchEvent) => void;
  onQueryChange: (q: SearchEventsQueryInputNoPagination, tab: number) => void;
}

/**
 * GroupTemplate — phase 3 (HOM-2073 §3): pill tabs (EventsTabs pattern),
 * breadcrumb + EntityBadge/@username/start-date meta row in the aside,
 * loading skeleton / empty / error states, mobile stacking (aside below
 * main, 72px avatar). General is the default tab. All SplitPageTemplate
 * usage is additive.
 */
export const GroupTemplate: React.FC<GroupTemplateProps> = ({
  group,
  tab,
  onTabChange,
  query,
  onQueryChange,
  onGroupClick,
  onActorClick,
  onKeywordClick,
  onEventClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const cardSx = React.useMemo(
    () => ({
      backgroundColor: t.colors.surface,
      border: `1px solid ${t.colors.divider}`,
      borderRadius: t.radii.lg,
      padding: `${t.spacing.space5}px`,
    }),
    [t],
  );

  const hasContent =
    isValidValue(group.excerpt) ||
    isValidValue(group.body) ||
    (group.members?.length ?? 0) > 0;

  return (
    <QueriesRenderer
      loader={<DetailPageSkeleton label="Loading group" />}
      queries={(Q) => ({
        groupsMembers: Q.GroupMember.list.useQuery(
          undefined,
          {
            group: group.id,
          },
          false,
        ),
        flowGraph: Q.Graph.Custom.GetGraphByType.useQuery(
          { type: "groups", id: group.id },
          {},
        ),
      })}
      render={({ groupsMembers, flowGraph: { data: flowGraph } }) => {
        const members = groupsMembers.data;
        return (
          <Box
            display="flex"
            flexDirection="column"
            height="100%"
            style={{ paddingTop: 20 }}
          >
            <SEO
              title={group.name}
              image={group.avatar?.location}
              urlPath={`groups/${group.id}`}
            />
            <SplitPageTemplate
              tab={tab}
              onTabChange={onTabChange}
              tabAriaLabel="Group views"
              mobileAsideOrder="last"
              breadcrumb={<Link href="/groups">← All groups</Link>}
              asideSubtitle={
                <>
                  <EntityBadge kind={group.kind} />
                  {group.username ? (
                    <Typography component="span">@{group.username}</Typography>
                  ) : null}
                  {group.startDate ? (
                    <Typography component="span">
                      Started {formatDate(group.startDate)}
                    </Typography>
                  ) : null}
                </>
              }
              aside={{
                id: group.id,
                name: group.name,
                avatar: group.avatar,
                nationalities: [],
              }}
              renderTabs={({ tabs, value, onChange, ariaLabel }) => (
                <EventsTabs
                  tabs={tabs}
                  value={value}
                  onChange={onChange}
                  ariaLabel={ariaLabel}
                />
              )}
              tabs={[
                {
                  label: "General",
                },
                {
                  label: "Flow",
                },
                {
                  label: "Events",
                },
                {
                  label: "Networks",
                },
              ]}
              resource={{
                name: Group.GROUPS.literals[0],
                item: group,
              }}
            >
              {hasContent || members.length > 0 ? (
                <Grid
                  container
                  style={{
                    height: "100%",
                  }}
                >
                  <Grid size={{ md: 8 }}>
                    <GroupPageContent
                      group={group}
                      groupsMembers={[...members]}
                      funds={[]}
                      onMemberClick={onActorClick}
                      onGroupClick={onGroupClick}
                      ownedGroups={[]}
                    />
                  </Grid>

                  <Grid size={{ md: 4 }}>
                    <StatsPanelBox
                      type="groups"
                      id={group.id}
                      flowGraphData={flowGraph}
                      onActorClick={onActorClick}
                      onGroupClick={onGroupClick}
                      onKeywordClick={onKeywordClick}
                    />
                  </Grid>
                </Grid>
              ) : (
                <HomeEmptyState
                  label="Group content"
                  message="No content recorded for this group."
                />
              )}

              <Box sx={cardSx}>
                <EventsFlowGraphBox
                  type="groups"
                  id={group.id}
                  query={{}}
                  onEventClick={onEventClick}
                />
              </Box>

              <EventsPanelBox
                query={{
                  ...query,
                  hash: `group-${group.id}`,
                  groups: query.groups
                    ? [...query.groups, group.id]
                    : [group.id],
                }}
                tab={0}
                onQueryChange={onQueryChange}
                onEventClick={onEventClick}
              />

              <Box sx={cardSx}>
                <EventNetworkGraphBoxWithFilters
                  type={Group.GROUPS.literals[0]}
                  query={{
                    ids: [group.id],
                    startDate: formatDate(subYears(new Date(), 2)),
                    endDate: formatDate(new Date()),
                  }}
                  relations={[Keyword.KEYWORDS.literals[0]]}
                  onActorClick={onActorClick}
                  onGroupClick={onGroupClick}
                  onKeywordClick={onKeywordClick}
                  onEventClick={onEventClick}
                  onQueryChange={() => {}}
                />
              </Box>
            </SplitPageTemplate>
          </Box>
        );
      }}
    />
  );
};
