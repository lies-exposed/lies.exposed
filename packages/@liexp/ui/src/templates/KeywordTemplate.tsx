import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type SearchEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchEvent.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { KEYWORDS } from "@liexp/io/lib/http/Keyword.js";
import {
  type Actor,
  type Group,
  type Keyword,
  type Media,
} from "@liexp/io/lib/http/index.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { subYears } from "date-fns";
import type * as React from "react";
import QueriesRenderer from "../components/QueriesRenderer.js";
import SEO from "../components/SEO.js";
import { EventsTabs } from "../components/events/EventsTabs.js";
import { Box, Grid } from "../components/mui/index.js";
import { EventsPanelBox } from "../containers/EventsPanel.js";
import { MediaBox } from "../containers/MediaBox.js";
import { StatsPanelBox } from "../containers/StatsPanelBox.js";
import { EventsFlowGraphBox } from "../containers/graphs/EventsFlowGraphBox.js";
import { EventNetworkGraphBoxWithFilters } from "../containers/graphs/EventsNetworkGraphBox/EventsNetworkGraphBox.js";
import { LinksListBox } from "../containers/link/LinksListBox.js";
import { type SearchEventsQueryInputNoPagination } from "../state/queries/SearchEventsQuery.js";
import { SplitPageTemplate } from "./SplitPageTemplate.js";

export interface KeywordTemplateProps {
  id: UUID;
  tab: number;
  onTabChange: (t: number) => void;
  onEventClick: (e: SearchEvent) => void;
  onKeywordClick: (k: Keyword.Keyword) => void;
  onActorClick: (k: Actor.Actor) => void;
  onGroupClick: (k: Group.Group) => void;
  onMediaClick: (m: Media.Media) => void;
  query: SearchEventsQueryInputNoPagination;
  onQueryChange: (q: SearchEventsQueryInputNoPagination, tab: number) => void;
}

export const KeywordTemplate: React.FC<KeywordTemplateProps> = ({
  id: keywordId,
  tab,
  onTabChange,
  onKeywordClick,
  onEventClick,
  onMediaClick,
  onActorClick,
  onGroupClick,
  query,
  onQueryChange,
}) => {
  return (
    <QueriesRenderer
      queries={(Q) => ({
        keyword: Q.Keyword.get.useQuery({ id: keywordId }),
        flowGraph: Q.Graph.Custom.GetGraphByType.useQuery(
          { type: "keywords", id: keywordId },
          {},
        ),
      })}
      render={({
        keyword: { data: keyword },
        flowGraph: { data: flowGraph },
      }) => {
        return (
          <Box
            display="flex"
            flexDirection="column"
            height="100%"
            style={{ paddingTop: 20 }}
          >
            <SEO
              title={`#${keyword.tag}`}
              urlPath={`keywords/${keyword.tag}`}
            />
            <SplitPageTemplate
              tab={tab}
              onTabChange={onTabChange}
              tabAriaLabel="Keyword views"
              renderTabs={({ tabs, value, onChange, ariaLabel }) => (
                <EventsTabs
                  tabs={tabs}
                  value={value}
                  onChange={onChange}
                  ariaLabel={ariaLabel}
                />
              )}
              aside={{
                id: keyword.id,
                name: `#${keyword.tag}`,
                nationalities: [],
              }}
              tabs={[
                { label: "General" },
                { label: "Flow" },
                { label: "Events" },
                { label: "Media" },
                { label: "Links" },
                { label: "Networks" },
              ]}
              resource={{
                name: KEYWORDS.literals[0],
                item: keyword,
              }}
            >
              <Box style={{ height: "100%" }}>
                <Grid container style={{ height: "100%" }}>
                  <Grid size={{ md: 4 }} offset={{ md: 8 }}>
                    <StatsPanelBox
                      type="keywords"
                      id={keywordId}
                      flowGraphData={flowGraph}
                      onActorClick={onActorClick}
                      onGroupClick={onGroupClick}
                      onKeywordClick={onKeywordClick}
                    />
                  </Grid>
                </Grid>
              </Box>

              <EventsFlowGraphBox
                type="keywords"
                id={keyword.id}
                query={{}}
                onEventClick={onEventClick}
              />

              <EventsPanelBox
                tab={tab}
                query={{
                  ...query,
                  hash: `keyword-${keywordId}`,
                  keywords: query.keywords
                    ? [...query.keywords, keyword.id]
                    : [keyword.id],
                }}
                onQueryChange={onQueryChange}
                onEventClick={onEventClick}
              />
              <MediaBox
                filter={{ keywords: [keyword.id] }}
                onClick={onMediaClick}
              />
              <LinksListBox
                filter={{ keywords: [keyword.id] }}
                onItemClick={() => {}}
                column={3}
              />

              <EventNetworkGraphBoxWithFilters
                type={KEYWORDS.literals[0]}
                query={{
                  ids: [keyword.id],
                  startDate: formatDate(subYears(new Date(), 2)),
                  endDate: formatDate(new Date()),
                }}
                relations={[GROUPS.literals[0], ACTORS.literals[0]]}
                onKeywordClick={onKeywordClick}
                onEventClick={onEventClick}
                onActorClick={onActorClick}
                onGroupClick={onGroupClick}
                onQueryChange={() => {}}
              />
            </SplitPageTemplate>
          </Box>
        );
      }}
    />
  );
};
