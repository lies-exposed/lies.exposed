import {
  EVENT_TYPES,
  type EventType,
} from "@liexp/io/lib/http/Events/EventType.js";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { EventIcon } from "../Common/Icons/index.js";
import { Box } from "../mui/index.js";

export interface EventTypeBadgeProps {
  /** Event type literal (Book, Death, Documentary, …). */
  type: EventType;
  /** Selected/active state — coral fill with on.header text. */
  selected?: boolean;
  /** Compact size for dense rows (smaller padding + font). */
  compact?: boolean;
  onClick?: (type: EventType) => void;
}

/** Human-readable label per event type (badges carry text, not icon-only). */
const TYPE_LABELS: Record<EventType, string> = {
  [EVENT_TYPES.BOOK]: "Book",
  [EVENT_TYPES.DEATH]: "Death",
  [EVENT_TYPES.DOCUMENTARY]: "Documentary",
  [EVENT_TYPES.SCIENTIFIC_STUDY]: "Scientific Study",
  [EVENT_TYPES.PATENT]: "Patent",
  [EVENT_TYPES.TRANSACTION]: "Transaction",
  [EVENT_TYPES.QUOTE]: "Quote",
  [EVENT_TYPES.UNCATEGORIZED]: "Uncategorized",
};

/**
 * EventTypeBadge — small pill (radius.full) with the event-type icon and a
 * text label (phase 2 design spec, component board "EventTypeBadge").
 *
 * Unselected: surface fill, divider border, on.background text.
 * Selected: header coral fill with on.header text (WCAG AA ≈ 5.9:1).
 */
const EventTypeBadge: React.FC<EventTypeBadgeProps> = ({
  type,
  selected = false,
  compact = false,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component={onClick ? "button" : "span"}
      type={onClick ? "button" : undefined}
      onClick={onClick ? () => onClick(type) : undefined}
      aria-label={`Event type: ${TYPE_LABELS[type]}`}
      aria-pressed={onClick ? selected : undefined}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${t.spacing.space1}px`,
        borderRadius: t.radii.full,
        border: `1px solid ${selected ? t.colors.header : t.colors.divider}`,
        backgroundColor: selected ? t.colors.header : t.colors.surface,
        color: selected ? t.colors.onHeader : t.colors.onBackground,
        fontFamily: t.fontFamily,
        fontSize: compact ? t.fontSizes.caption : t.fontSizes.body,
        fontWeight: t.fontWeights.semibold,
        lineHeight: 1.4,
        padding: compact
          ? `2px ${t.spacing.space2}px`
          : `${t.spacing.space1}px ${t.spacing.space3}px`,
        cursor: onClick ? "pointer" : "default",
        transition:
          "background-color 120ms ease-in-out, border-color 120ms ease-in-out",
        "&:hover": onClick ? { borderColor: t.colors.accentHover } : undefined,
        "&:focus-visible": {
          outline: `2px solid ${t.colors.onBackground}`,
          outlineOffset: "2px",
        },
      }}
    >
      <EventIcon
        type={type}
        width={compact ? 14 : 18}
        height={compact ? 14 : 18}
      />
      {TYPE_LABELS[type]}
    </Box>
  );
};

export { EventTypeBadge };
export default EventTypeBadge;
