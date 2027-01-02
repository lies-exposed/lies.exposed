import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { getSearchEventRelations } from "@liexp/shared/lib/helpers/event/getSearchEventRelations.js";
import { SearchEventHelper } from "@liexp/shared/lib/helpers/event/searchEvent.helper.js";
import { getTextContents } from "@liexp/shared/lib/providers/blocknote/getTextContents.js";
import { isValidValue } from "@liexp/shared/lib/providers/blocknote/isValidValue.js";
import { formatAnyDateToShort } from "@liexp/shared/lib/utils/date.utils.js";
import { parseISO } from "date-fns";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { KeywordTag } from "../home/KeywordTag.js";
import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardMedia,
  Typography,
  useMuiMediaQuery,
} from "../mui/index.js";
import { EventTypeBadge } from "./EventTypeBadge.js";

export interface EventExplorerCardProps {
  event: SearchEvent.SearchEvent;
  /** "grid" = explorer grid card; "timeline" = dated timeline row. */
  variant?: "grid" | "timeline";
  /**
   * Optional client-side navigation handler. When provided, the card anchor's
   * default navigation is prevented and this handler takes over (callers
   * typically `navigate(...)`). When omitted, the anchor navigates natively.
   */
  onEventClick?: (e: SearchEvent.SearchEvent) => void;
  onKeywordClick?: (id: string) => void;
}

const eventDate = (e: SearchEvent.SearchEvent): Date =>
  typeof e.date === "string" ? parseISO(String(e.date)) : e.date;

/** Resolve the best media image for a card (thumbnail → location → undefined). */
const cardImage = (
  event: SearchEvent.SearchEvent,
  media: SearchEvent.SearchEvent["media"],
): string | undefined => {
  const first = media[0];
  return first?.thumbnail ?? first?.location ?? undefined;
};

/**
 * EventExplorerCard — the phase 2 explorer card (component board
 * "EventCard"): surface fill, radius lg, title (body, semibold, Signika),
 * 2-line prose excerpt (Lora), EventTypeBadge, keyword pills, and a
 * media thumbnail (16:9) when present.
 *
 * Timeline variant adds a dated meta row (caption, on.muted) beside a
 * coral vertical rule; grid variant is a plain card. Both are single
 * clickable surfaces (the whole card is the link) with a focus-visible
 * ring for keyboard users.
 *
 * Semantics (phase 8 follow-up, WCAG 2.1 AA): the card action is a real
 * anchor (`<a href="/events/:id">`), so middle-click / open-in-new-tab and
 * the accessible link role work; `onEventClick` remains available for
 * consumers that navigate client-side. Keyword pills stop propagation so
 * activating one filters without navigating to the event.
 */
const EventExplorerCard: React.FC<EventExplorerCardProps> = ({
  event,
  variant = "grid",
  onEventClick,
  onKeywordClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const isDesktop = useMuiMediaQuery("(min-width: 1024px)");

  const { actors, groups, media, keywords } = getSearchEventRelations(event);
  const title = SearchEventHelper.getTitle(event);
  const image = cardImage(event, media);
  const excerpt = isValidValue(event.excerpt)
    ? getTextContents(event.excerpt)
    : undefined;

  const isTimeline = variant === "timeline";

  const card = (
    <Card
      sx={{
        backgroundColor: t.colors.surface,
        borderRadius: t.radii.lg,
        border: `1px solid ${t.colors.divider}`,
        boxShadow: "none",
        transition: "border-color 120ms ease-in-out",
        "&:hover": { borderColor: t.colors.accentHover },
      }}
    >
      <CardActionArea
        component="a"
        href={`/events/${event.id}`}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          if (onEventClick) {
            e.preventDefault();
            onEventClick(event);
          }
        }}
        sx={{
          borderRadius: t.radii.lg,
          "&:focus-visible": {
            outline: `2px solid ${t.colors.onBackground}`,
            outlineOffset: "2px",
          },
        }}
      >
        {image ? (
          <CardMedia
            component="img"
            image={image}
            alt=""
            sx={{
              aspectRatio: "16 / 9",
              width: "100%",
              objectFit: "cover",
              borderTopLeftRadius: t.radii.lg,
              borderTopRightRadius: t.radii.lg,
            }}
          />
        ) : null}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: `${t.spacing.space3}px`,
            padding: `${t.spacing.space4}px`,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: `${t.spacing.space2}px`,
            }}
          >
            <EventTypeBadge type={event.type} compact />
            {isTimeline ? (
              <Typography
                component="time"
                dateTime={eventDate(event).toISOString()}
                sx={{
                  fontFamily: t.fontFamily,
                  fontSize: t.fontSizes.caption,
                  color: t.colors.onMuted,
                }}
              >
                {formatAnyDateToShort(eventDate(event))}
              </Typography>
            ) : null}
          </Box>

          <Typography
            component="h3"
            sx={{
              fontFamily: t.fontFamily,
              fontSize: t.fontSizes.body,
              fontWeight: t.fontWeights.semibold,
              color: t.colors.onBackground,
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            {title}
          </Typography>

          {excerpt ? (
            <Typography
              component="p"
              sx={{
                fontFamily: t.fontFamilyProse,
                fontSize: t.fontSizes.body,
                color: t.colors.onMuted,
                lineHeight: 1.5,
                margin: 0,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {excerpt}
            </Typography>
          ) : null}

          {keywords.length > 0 ? (
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: `${t.spacing.space2}px`,
              }}
            >
              {keywords.slice(0, isDesktop ? 6 : 3).map((k, i) => (
                <KeywordTag
                  key={k.id}
                  text={k.tag}
                  colorIndex={i}
                  onClick={
                    onKeywordClick
                      ? (e: React.MouseEvent) => {
                          // Keyword pill activates its filter without
                          // triggering the card's semantic link.
                          e.stopPropagation();
                          onKeywordClick(k.id);
                        }
                      : undefined
                  }
                />
              ))}
            </Box>
          ) : null}

          {actors.length > 0 || groups.length > 0 ? (
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: `${t.spacing.space3}px`,
              }}
            >
              {actors.length > 0 ? (
                <Box
                  role="group"
                  aria-label="Actors in this event"
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: `${t.spacing.space2}px`,
                  }}
                >
                  {actors.slice(0, 4).map((a) => (
                    <Box
                      key={a.id}
                      component="span"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: `${t.spacing.space1}px`,
                      }}
                    >
                      <Avatar
                        src={
                          typeof a.avatar === "object"
                            ? (a.avatar.thumbnail ?? a.avatar.location)
                            : undefined
                        }
                        sx={{
                          width: 24,
                          height: 24,
                          fontSize: t.fontSizes.caption,
                          fontFamily: t.fontFamily,
                          backgroundColor: t.colors.header,
                          color: t.colors.onHeader,
                        }}
                      >
                        {(a.fullName ?? a.username ?? "?")
                          .charAt(0)
                          .toUpperCase()}
                      </Avatar>
                      <Typography
                        sx={{
                          fontFamily: t.fontFamily,
                          fontSize: t.fontSizes.caption,
                          color: t.colors.onMuted,
                        }}
                      >
                        {a.fullName ?? a.username}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : null}
              {groups.length > 0 ? (
                <Box
                  role="group"
                  aria-label="Groups in this event"
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: `${t.spacing.space2}px`,
                  }}
                >
                  {groups.slice(0, 3).map((g) => (
                    <Box
                      key={g.id}
                      component="span"
                      sx={{ display: "inline-flex", alignItems: "center" }}
                    >
                      <Typography
                        sx={{
                          fontFamily: t.fontFamily,
                          fontSize: t.fontSizes.caption,
                          color: t.colors.onMuted,
                          border: `1px solid ${t.colors.divider}`,
                          borderRadius: t.radii.full,
                          padding: `2px ${t.spacing.space2}px`,
                        }}
                      >
                        {g.name}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ) : null}
            </Box>
          ) : null}
        </Box>
      </CardActionArea>
    </Card>
  );

  if (!isTimeline) {
    return card;
  }

  // Timeline variant: coral vertical rule + date meta above the card body.
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "stretch",
        gap: `${t.spacing.space4}px`,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: "2px",
          flexShrink: 0,
          alignSelf: "stretch",
          backgroundColor: t.colors.header,
          borderRadius: t.radii.sm,
        }}
      />
      <Box sx={{ flex: 1, minWidth: 0 }}>{card}</Box>
    </Box>
  );
};

export { EventExplorerCard };
export default EventExplorerCard;
