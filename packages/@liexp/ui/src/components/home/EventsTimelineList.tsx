import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { SearchEventHelper } from "@liexp/shared/lib/helpers/event/searchEvent.helper.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { parseISO } from "date-fns";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Box, Typography } from "../mui/index.js";
import { HomeEmptyState } from "./HomeEmptyState.js";
import { KeywordTag } from "./KeywordTag.js";

export interface EventsTimelineListProps {
  /** Max number of events to render (default 10). */
  count?: number;
  onClick?: (e: SearchEvent.SearchEvent) => void;
}

const eventData = (e: SearchEvent.SearchEvent): Date =>
  typeof e.date === "string" ? parseISO(String(e.date)) : e.date;

/**
 * EventsTimelineList — latest events as dated timeline rows (design-spec
 * tokens): date meta (font.size.caption, on.muted) beside the event title
 * (font.size.body, semibold), keyword pills from the event's keywords, and
 * a coral timeline rule. Click → `/events/:id`.
 */
const EventsTimelineList: React.FC<EventsTimelineListProps> = ({
  count = 10,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { navigateTo } = useNavigateTo();

  const handleClick = (e: SearchEvent.SearchEvent): void => {
    if (onClick) {
      onClick(e);
    } else {
      navigateTo(`/events/${e.id}`);
    }
  };

  return (
    <QueriesRenderer
      queries={(Q) => ({
        events: Q.Event.Custom.SearchEvents.useQuery(undefined, {
          _sort: "updatedAt",
          _order: "DESC",
          _start: "0",
          _end: `${count}`,
        }),
      })}
      render={({ events }) => {
        const items = events?.data?.events ?? [];
        if (items.length === 0) {
          return <HomeEmptyState label="Events" message="No events yet." />;
        }

        return (
          <Box
            component="section"
            aria-label="Events timeline"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: `${t.spacing.space4}px`,
            }}
          >
            {items.map((e) => (
              <Box
                key={e.id}
                component="button"
                type="button"
                onClick={() => handleClick(e)}
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: `${t.spacing.space4}px`,
                  textAlign: "left",
                  border: "none",
                  borderLeft: `2px solid ${t.colors.header}`,
                  borderRadius: 0,
                  bgcolor: "transparent",
                  color: t.colors.onBackground,
                  padding: `${t.spacing.space3}px ${t.spacing.space4}px`,
                  cursor: "pointer",
                  transition: "background-color 120ms ease-in-out",
                  "&:hover": {
                    bgcolor: t.colors.surface,
                  },
                }}
              >
                <Typography
                  sx={{
                    minWidth: 96,
                    fontSize: t.fontSizes.caption,
                    fontWeight: t.fontWeights.semibold,
                    color: t.colors.onMuted,
                    whiteSpace: "nowrap",
                  }}
                >
                  {formatDate(eventData(e))}
                </Typography>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: t.fontSizes.body,
                      fontWeight: t.fontWeights.semibold,
                      lineHeight: 1.4,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {SearchEventHelper.getTitle(e)}
                  </Typography>
                  {e.keywords.length > 0 && (
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: `${t.spacing.space2}px`,
                        marginTop: `${t.spacing.space2}px`,
                      }}
                    >
                      {e.keywords.map((k, ki) => (
                        <KeywordTag key={k.id} text={k.tag} colorIndex={ki} />
                      ))}
                    </Box>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        );
      }}
    />
  );
};

export { EventsTimelineList };
export default EventsTimelineList;
