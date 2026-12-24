import { type Story } from "@liexp/io/lib/http/Story.js";
import { getTextContentsCapped } from "@liexp/shared/lib/providers/blocknote/getTextContentsCapped.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { parseISO } from "date-fns";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Box, Typography } from "../mui/index.js";
import { HomeEmptyState } from "./HomeEmptyState.js";

export interface StoryCardGridProps {
  /** Max number of story cards to render (default 3). */
  count?: number;
  onClick?: (s: Story) => void;
}

const storyDate = (s: Story): Date =>
  typeof s.date === "string" ? parseISO(String(s.date)) : s.date;

/**
 * StoryCardGrid — latest stories as cards (design-spec colour tokens):
 * title (font.size.heading), excerpt (font.size.body, derived from the
 * BlockNote body) and a date meta line (font.size.caption). Surface cards
 * with radius.lg; hover ring `color.header`. Click → `/stories/:path`.
 */
const StoryCardGrid: React.FC<StoryCardGridProps> = ({
  count = 3,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { navigateTo } = useNavigateTo();

  const handleClick = (s: Story): void => {
    if (onClick) {
      onClick(s);
    } else {
      navigateTo(`/stories/${s.path}`);
    }
  };

  return (
    <QueriesRenderer
      queries={(Q) => ({
        stories: Q.Story.list.useQuery(
          undefined,
          {
            _sort: "updatedAt",
            _order: "DESC",
            _start: "0",
            _end: `${count}`,
            draft: "false",
          },
          true,
          "home-story-card-grid",
        ),
      })}
      render={({ stories }) => {
        const items = stories?.data ?? [];
        if (items.length === 0) {
          return <HomeEmptyState label="Stories" message="No stories yet." />;
        }

        return (
          <Box
            component="section"
            aria-label="Stories"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, 1fr)",
              },
              gap: `${t.spacing.space5}px`,
            }}
          >
            {items.map((s) => (
              <Box
                key={s.id}
                component="button"
                type="button"
                onClick={() => handleClick(s)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: `${t.spacing.space3}px`,
                  textAlign: "left",
                  border: "none",
                  borderRadius: t.radii.lg,
                  bgcolor: t.colors.surface,
                  color: t.colors.onBackground,
                  padding: `${t.spacing.space5}px`,
                  cursor: "pointer",
                  transition: "box-shadow 120ms ease-in-out",
                  "&:hover": {
                    boxShadow: `0 0 0 2px ${t.colors.header}`,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: t.fontSizes.heading,
                    fontWeight: t.fontWeights.bold,
                    lineHeight: 1.3,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {s.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: t.fontFamilyProse,
                    fontSize: t.fontSizes.body,
                    color: t.colors.onMuted,
                    lineHeight: 1.5,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {isValidValue(s.body)
                    ? getTextContentsCapped(s.body, 160)
                    : ""}
                </Typography>
                <Typography
                  sx={{
                    fontSize: t.fontSizes.caption,
                    color: t.colors.onMuted,
                    fontWeight: t.fontWeights.semibold,
                  }}
                >
                  {formatDate(storyDate(s))}
                </Typography>
              </Box>
            ))}
          </Box>
        );
      }}
    />
  );
};

export { StoryCardGrid };
export default StoryCardGrid;
