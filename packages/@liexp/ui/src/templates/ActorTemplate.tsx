import {
  isNonEmpty,
  type NonEmptyArray,
} from "@liexp/core/lib/fp/utils/NonEmptyArray.utils.js";
import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import {
  EventType,
  type SearchEvent,
} from "@liexp/io/lib/http/Events/index.js";
import {
  type Actor,
  type Group,
  type Keyword,
} from "@liexp/io/lib/http/index.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { subYears } from "date-fns";
import { Schema } from "effect/index";
import * as React from "react";
import { ActorPageContent } from "../components/ActorPageContent.js";
import { DetailPageSkeleton } from "../components/Common/DetailPageSkeleton.js";
import QueriesRenderer from "../components/QueriesRenderer.js";
import SEO from "../components/SEO.js";
import { ActorFamilyTree } from "../components/actors/ActorFamilyTree.js";
import { EventsTabs } from "../components/events/EventsTabs.js";
import { HomeEmptyState } from "../components/home/HomeEmptyState.js";
import { Box, Grid, Link, Typography } from "../components/mui/index.js";
import { DeathBox } from "../containers/DeathBox.js";
import { EventsPanelBox } from "../containers/EventsPanel.js";
import { StatsPanelBox } from "../containers/StatsPanelBox.js";
import { EventsFlowGraphBox } from "../containers/graphs/EventsFlowGraphBox.js";
import { EventNetworkGraphBoxWithFilters } from "../containers/graphs/EventsNetworkGraphBox/EventsNetworkGraphBox.js";
import { type SearchEventsQueryInputNoPagination } from "../state/queries/SearchEventsQuery.js";
import { getHomeTokens } from "../theme/home.js";
import { useTheme } from "../theme/index.js";
import { SplitPageTemplate } from "./SplitPageTemplate.js";

export interface ActorTemplateProps {
  actor: Actor.Actor;
  tab: number;
  query: SearchEventsQueryInputNoPagination;
  onQueryChange: (q: SearchEventsQueryInputNoPagination, tab: number) => void;
  onTabChange: (t: number) => void;
  onActorClick: (a: Actor.Actor) => void;
  onGroupClick: (g: Group.Group) => void;
  onKeywordClick: (k: Keyword.Keyword) => void;
  onEventClick: (e: SearchEvent.SearchEvent) => void;
}

/**
 * ActorTemplate — phase 3 (HOM-2073 §2): pill tabs (EventsTabs pattern),
 * breadcrumb + @username/death meta row in the aside, loading skeleton /
 * empty / error states, mobile stacking (aside below main, 72px avatar).
 * Events is the default tab. All SplitPageTemplate usage is additive.
 */
export const ActorTemplate: React.FC<ActorTemplateProps> = ({
  actor,
  tab,
  onTabChange,
  query,
  onQueryChange,
  onActorClick,
  onGroupClick,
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
    isValidValue(actor.excerpt) ||
    isValidValue(actor.body) ||
    actor.death != null;

  return (
    <QueriesRenderer
      loader={<DetailPageSkeleton label="Loading actor" />}
      queries={(Queries) => ({
        groups: Queries.Group.list.useQuery(
          undefined,
          {
            members: [actor.id],
            _sort: "createdAt",
            _order: "DESC",
            _end: "20",
          },
          false,
          `actor-${actor.id}`,
        ),
        flowGraph: Queries.Graph.Custom.GetGraphByType.useQuery(
          { type: "actors", id: actor.id },
          {},
        ),
      })}
      render={({
        groups: { data: groups },
        flowGraph: { data: flowGraph },
      }) => {
        return (
          <Box
            display="flex"
            flexDirection="row"
            height="100%"
            style={{ paddingTop: 20 }}
          >
            <SEO
              title={actor.fullName}
              image={actor.avatar?.location}
              urlPath={`actors/${actor.id}`}
            />
            <SplitPageTemplate
              tab={tab}
              onTabChange={onTabChange}
              tabAriaLabel="Actor views"
              mobileAsideOrder="last"
              breadcrumb={<Link href="/actors">← All actors</Link>}
              asideSubtitle={
                <>
                  <Typography component="span">@{actor.username}</Typography>
                  {actor.death ? <DeathBox id={actor.death} /> : null}
                </>
              }
              aside={{
                id: actor.id,
                name: actor.fullName,
                avatar: actor.avatar,
                nationalities: actor.nationalities.filter((n) =>
                  Schema.is(UUID)(n),
                ),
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
                  label: "Events",
                },
                {
                  label: "Flow",
                },
                {
                  label: "General",
                },
                {
                  label: "Networks",
                },
                {
                  label: "Family Tree",
                },
              ]}
              resource={{
                name: ACTORS.literals[0],
                item: actor,
              }}
            >
              <EventsPanelBox
                query={{
                  ...query,
                  hash: `actor-${actor.id}`,
                  actors: query.actors
                    ? [...query.actors, actor.id]
                    : [actor.id],
                }}
                tab={0}
                onQueryChange={onQueryChange}
                onEventClick={onEventClick}
              />

              <Box sx={cardSx}>
                <EventsFlowGraphBox
                  type="actors"
                  id={actor.id}
                  query={{}}
                  onEventClick={onEventClick}
                />
              </Box>

              {hasContent || groups.length > 0 ? (
                <Box style={{ display: "flex" }}>
                  <Grid container>
                    <Grid size={6}>
                      <ActorPageContent
                        actor={actor}
                        groups={groups}
                        onGroupClick={onGroupClick}
                        onActorClick={onActorClick}
                      />
                    </Grid>
                    <Grid size={6}>
                      <StatsPanelBox
                        type="actors"
                        id={actor.id}
                        flowGraphData={flowGraph}
                        onKeywordClick={onKeywordClick}
                        onGroupClick={onGroupClick}
                        onActorClick={onActorClick}
                      />
                    </Grid>
                  </Grid>
                </Box>
              ) : (
                <HomeEmptyState
                  label="Actor content"
                  message="No content recorded for this actor."
                />
              )}

              <EventNetworkGraphBoxWithFilters
                type={ACTORS.literals[0]}
                query={{
                  ...query,
                  relations: ["actors", "groups", "keywords"],
                  actors:
                    query.actors && isNonEmpty(query.actors)
                      ? query.actors
                      : null,
                  groups:
                    query.groups && isNonEmpty(query.groups)
                      ? query.groups
                      : null,
                  keywords:
                    query.keywords && isNonEmpty(query.keywords)
                      ? query.keywords
                      : null,
                  eventType:
                    Array.isArray(query.eventType) &&
                    isNonEmpty(query.eventType)
                      ? query.eventType
                      : typeof query.eventType === "string"
                        ? [query.eventType]
                        : (EventType.members.map(
                            (t) => t.literals[0],
                          ) as unknown as NonEmptyArray<EventType>),
                  ids: [actor.id],
                  startDate: formatDate(subYears(new Date(), 2)),
                  endDate: formatDate(new Date()),
                }}
                onActorClick={onActorClick}
                onGroupClick={onGroupClick}
                onKeywordClick={onKeywordClick}
                onEventClick={onEventClick}
                onQueryChange={(q) => {
                  onQueryChange(
                    {
                      ...q,
                      actors: [actor.id, ...(q.actors ?? [])],
                    },
                    tab,
                  );
                }}
              />
              <Box sx={cardSx}>
                <ActorFamilyTree actorId={actor.id} />
              </Box>
            </SplitPageTemplate>
          </Box>
        );
      }}
    />
  );
};
