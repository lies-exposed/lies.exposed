import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import {
  type Actor,
  type Group,
  type Keyword,
  type Media,
  type Story,
} from "@liexp/io/lib/http/index.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { parseISO } from "date-fns";
import { Schema } from "effect";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { BNEditor } from "../Common/BlockNote/index.js";
import {
  InlineRelationsPlugin,
  TOCPlugin,
} from "../Common/BlockNote/plugins/renderer/index.js";
import EditButton from "../Common/Button/EditButton.js";
import { Box, Grid, Typography, alpha } from "../mui/index.js";

export interface StoryPageContentProps {
  story: Story.Story;
  onActorClick: (k: Actor.Actor) => void;
  onGroupClick: (k: Group.Group) => void;
  onKeywordClick: (k: Keyword.Keyword) => void;
  onMediaClick: (m: Media.Media) => void;
  onEventClick: (m: SearchEvent.SearchEvent) => void;
}

/**
 * StoryPageContent — story detail body (phase 6 design spec, HOM-2101):
 * hero band over the featured image with a surface-token scrim gradient
 * so the title meets WCAG AA 4.5:1 on any image (light + dark via
 * getHomeTokens), Lora prose for the body, TOC sidebar and inline
 * relations. No new colours or fonts — phase 1 tokens only.
 */
export const StoryPageContent: React.FC<StoryPageContentProps> = ({
  story: {
    featuredImage,
    actors,
    groups,
    media,
    keywords,
    events,
    links,
    ...story
  },
  onActorClick,
  onGroupClick,
  onKeywordClick,
  onMediaClick,
  onEventClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const body = story.body;

  const date = formatDate(
    Schema.is(Schema.String)(story.createdAt)
      ? parseISO(story.createdAt)
      : story.createdAt,
  );

  /**
   * Scrim: surface-token gradient (0.92 → 0.78 alpha) over the featured
   * image. Keeps the title band above 4.5:1 against on.background in
   * both the light and dark variants regardless of the image.
   */
  const heroScrim = `linear-gradient(180deg, ${alpha(
    t.colors.surface,
    0.92,
  )} 0%, ${alpha(t.colors.surface, 0.78)} 100%)`;

  return (
    <Box sx={{ marginBottom: `${t.spacing.space7}px` }}>
      {/* Hero: featured image + token scrim band with the title. */}
      <Box
        component="section"
        aria-label="Story header"
        sx={{
          backgroundImage: featuredImage
            ? `url(${featuredImage.location})`
            : undefined,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundColor: t.colors.background,
          borderBottom: `1px solid ${t.colors.divider}`,
          padding: `${t.spacing.space5}px ${t.spacing.space4}px`,
        }}
      >
        <Box
          sx={{
            maxWidth: 1200,
            margin: "0 auto",
            background: heroScrim,
            borderRadius: `${t.radii.lg}px`,
            border: `1px solid ${t.colors.divider}`,
            padding: {
              xs: `${t.spacing.space4}px`,
              md: `${t.spacing.space6}px`,
            },
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontFamily: t.fontFamily,
              fontSize: { xs: t.fontSizes.heading, md: t.fontSizes.display },
              fontWeight: t.fontWeights.bold,
              lineHeight: 1.15,
              color: t.colors.onBackground,
              marginBottom: `${t.spacing.space2}px`,
            }}
          >
            {story.title}
          </Typography>
          <Typography
            component="p"
            sx={{
              fontFamily: t.fontFamilyProse,
              fontSize: t.fontSizes.body,
              color: t.colors.onMuted,
            }}
          >
            {date}
          </Typography>
        </Box>
      </Box>

      {/* Body grid: TOC sidebar / prose / relations. */}
      <Grid container sx={{ marginTop: `${t.spacing.space5}px` }}>
        <Grid size={{ xs: 12, md: 3, lg: 3, xl: 4 }}>
          {isValidValue(body) ? (
            <Box
              component="nav"
              aria-label="Table of contents"
              sx={{
                position: { md: "sticky" },
                top: `${t.spacing.space6}px`,
              }}
            >
              <TOCPlugin
                value={body}
                onClick={(k) => {
                  const header = document.getElementById(k);
                  if (header) {
                    header.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              />
            </Box>
          ) : null}
        </Grid>
        <Grid size={{ xs: 12, md: 8, lg: 6, xl: 6 }}>
          <Box sx={{ marginBottom: `${t.spacing.space6}px` }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                padding: `${t.spacing.space2}px`,
              }}
            >
              <EditButton
                admin={false}
                resourceName="stories"
                resource={story}
              />
            </Box>
            <Box
              sx={{
                marginBottom: `${t.spacing.space6}px`,
                fontFamily: t.fontFamilyProse,
                fontSize: t.fontSizes.body,
                lineHeight: 1.7,
                color: t.colors.onBackground,
              }}
            >
              {isValidValue(body) ? <BNEditor readOnly content={body} /> : null}
            </Box>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <InlineRelationsPlugin
            relations={{
              actors,
              groups,
              keywords,
              media,
              links,
              events: [...events],
              groupsMembers: [],
              areas: [],
            }}
            onActorClick={onActorClick}
            onGroupClick={onGroupClick}
            onKeywordClick={onKeywordClick}
            onMediaClick={onMediaClick}
            onEventClick={onEventClick}
          />
        </Grid>
      </Grid>
    </Box>
  );
};
