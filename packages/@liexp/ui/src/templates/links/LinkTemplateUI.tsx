import type * as http from "@liexp/io/lib/http/index.js";
import * as React from "react";
import { Avatar } from "../../components/Common/Avatar.js";
import { KeywordsBox } from "../../components/KeywordsBox.js";
import MediaElement from "../../components/Media/MediaElement.js";
import { EventsTabs } from "../../components/events/EventsTabs.js";
import { Box, Typography, Link, Stack } from "../../components/mui/index.js";
import { EventsPanelBox } from "../../containers/EventsPanel.js";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { SplitPageTemplate } from "../SplitPageTemplate.js";

export interface LinkTemplateUIProps {
  link: http.Link.Link;
  tab: number;
  onTabChange: (t: number) => void;
  onEventClick: (e: http.Events.SearchEvent.SearchEvent) => void;
  onKeywordClick: (k: http.Keyword.Keyword) => void;
}

export const LinkTemplateUI: React.FC<LinkTemplateUIProps> = ({
  link,
  tab,
  onTabChange,
  onEventClick,
  onKeywordClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  // Phase 3 (HOM-2073 §4): the Stories tab is hidden while Link has no
  // stories data (signed-in screens parked) — tabs stay General / Events.
  const hostname = React.useMemo(() => {
    try {
      return new URL(String(link.url)).hostname;
    } catch {
      return String(link.url);
    }
  }, [link.url]);

  return (
    <SplitPageTemplate
      resource={{ name: "media", item: link }}
      tabAriaLabel="Link views"
      renderTabs={({ tabs, value, onChange, ariaLabel }) => (
        <EventsTabs
          tabs={tabs}
          value={value}
          onChange={onChange}
          ariaLabel={ariaLabel}
        />
      )}
      aside={
        <Box>
          {link.image?.thumbnail ? (
            <MediaElement
              media={{
                ...link.image,
                label: link.image.label ?? link.image.location,
                events: [],
                links: [],
                keywords: [],
                featuredInStories: [],
                areas: [],
                creator: undefined,
                createdAt: new Date(),
                updatedAt: new Date(),
                deletedAt: undefined,
                extra: undefined,
                socialPosts: undefined,
              }}
              itemStyle={{ maxHeight: 200, minHeight: 200, width: "100%" }}
              disableZoom
            />
          ) : null}
          <KeywordsBox ids={link.keywords} onItemClick={onKeywordClick} />
        </Box>
      }
      tab={tab}
      onTabChange={onTabChange}
      tabs={[
        {
          label: "General",
        },
        {
          label: "Events",
        },
      ]}
    >
      {/* Phase 3 (HOM-2073 §4): link card with favicon, title and domain. */}
      <Box
        sx={{
          backgroundColor: t.colors.surface,
          border: `1px solid ${t.colors.divider}`,
          borderRadius: t.radii.lg,
          padding: `${t.spacing.space5}px`,
          marginBottom: `${t.spacing.space4}px`,
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            size="medium"
            src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`}
            aria-label={`${hostname} favicon`}
          >
            {hostname.charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Link
              href={String(link.url)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.title ?? hostname}
            </Link>
            <Typography
              component="div"
              sx={{
                fontSize: t.fontSizes.caption,
                color: t.colors.onMuted,
                fontFamily: t.fontFamily,
              }}
            >
              {hostname}
            </Typography>
          </Box>
        </Stack>
      </Box>
      <Box style={{ padding: 10 }}>
        <Typography style={{ marginBottom: 20 }}>{link.description}</Typography>
      </Box>
      <EventsPanelBox
        query={{
          hash: `link-${link.id}`,
          media: [],
          links: [link.id],
          actors: [],
          groups: [],
          groupsMembers: [],
          keywords: [],
          locations: [],
          _sort: "date",
          _order: "DESC",
        }}
        tab={0}
        onQueryChange={() => {}}
        onEventClick={onEventClick}
      />
    </SplitPageTemplate>
  );
};
