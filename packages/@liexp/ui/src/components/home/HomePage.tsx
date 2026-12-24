import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { type Story } from "@liexp/io/lib/http/Story.js";
import {
  type Actor,
  type Group,
  type Keyword,
  type Media,
} from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import { PageContentBox } from "../../containers/PageContentBox.js";
import { getHomeCssVariables, getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";
import { ActorAvatarGrid } from "./ActorAvatarGrid.js";
import { EventsTimelineList } from "./EventsTimelineList.js";
import { KeywordCloudHero } from "./KeywordCloudHero.js";
import { MediaList } from "./MediaList.js";
import { OrganizationLogoRow } from "./OrganizationLogoRow.js";
import { StoryCardGrid } from "./StoryCardGrid.js";

export interface HomePageProps {
  /** CMS page path for the content section (default "index"). */
  cmsPath?: string;
  /** Max keywords in the hero cloud (default 40). */
  keywordCount?: number;
  /** Max actors in the avatar grid (default 20). */
  actorCount?: number;
  /** Max organisation logos (default 20). */
  organizationCount?: number;
  /** Max story cards (default 3). */
  storyCount?: number;
  /** Max events in the timeline (default 10). */
  eventCount?: number;
  /** Max media items (default 9). */
  mediaCount?: number;
  onKeywordClick?: (k: Keyword.Keyword) => void;
  onActorClick?: (a: Actor.Actor) => void;
  onGroupClick?: (g: Group.Group) => void;
  onStoryClick?: (s: Story) => void;
  onEventClick?: (e: SearchEvent.SearchEvent) => void;
  onMediaClick?: (m: Media.Media) => void;
}

/**
 * HomePage — composition root for the lies.exposed home page
 * (design-spec v3, HOM-1911/HOM-1914).
 *
 * Section order: PageContentBox (CMS content) → KeywordCloudHero →
 * ActorAvatarGrid → OrganizationLogoRow → StoryCardGrid → EventsTimelineList →
 * MediaList. The root Box applies the home design tokens as CSS variables
 * (light or dark variant per the theme's palette mode), `color.background`
 * and the Signika (UI) / Lora (prose) font stack. The home shell
 * (SiteHeader + HomeFooter) is rendered by App.tsx around this content
 * composition root for the home route.
 */
const HomePage: React.FC<HomePageProps> = ({
  cmsPath = "index",
  keywordCount = 40,
  actorCount = 20,
  organizationCount = 20,
  storyCount = 3,
  eventCount = 10,
  mediaCount = 9,
  onKeywordClick,
  onActorClick,
  onGroupClick,
  onStoryClick,
  onEventClick,
  onMediaClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      sx={{
        ...getHomeCssVariables(t),
        bgcolor: t.colors.background,
        color: t.colors.onBackground,
        fontFamily: t.fontFamily,
        minHeight: "60vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: `${t.spacing.space7}px`,
          padding: {
            xs: `${t.spacing.space5}px ${t.spacing.space4}px`,
            md: `${t.spacing.space7}px ${t.spacing.space5}px`,
          },
          maxWidth: 1440,
          margin: "0 auto",
          width: "100%",
        }}
      >
        <PageContentBox path={cmsPath} />
        <KeywordCloudHero count={keywordCount} onClick={onKeywordClick} />
        <ActorAvatarGrid count={actorCount} onClick={onActorClick} />
        <OrganizationLogoRow count={organizationCount} onClick={onGroupClick} />
        <StoryCardGrid count={storyCount} onClick={onStoryClick} />
        <EventsTimelineList count={eventCount} onClick={onEventClick} />
        <MediaList count={mediaCount} onClick={onMediaClick} />
      </Box>
    </Box>
  );
};

export { HomePage };
export default HomePage;
