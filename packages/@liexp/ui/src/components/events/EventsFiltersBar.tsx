import {
  EVENT_TYPES,
  type EventType,
} from "@liexp/io/lib/http/Events/EventType.js";
import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box, IconButton, TextField, Typography } from "../mui/index.js";
import { EventTypeBadge } from "./EventTypeBadge.js";

/** All eight event-type literals, in display order. */
export const ALL_EVENT_TYPES: readonly EventType[] = [
  EVENT_TYPES.BOOK,
  EVENT_TYPES.DEATH,
  EVENT_TYPES.DOCUMENTARY,
  EVENT_TYPES.SCIENTIFIC_STUDY,
  EVENT_TYPES.PATENT,
  EVENT_TYPES.TRANSACTION,
  EVENT_TYPES.QUOTE,
  EVENT_TYPES.UNCATEGORIZED,
] as const;

export type EventsViewMode = "timeline" | "grid";

export interface EventsFiltersValue {
  /** Free-text search (q). */
  q?: string;
  /** Selected event types; empty/undefined = all. */
  eventTypes?: EventType[];
  /** Inclusive start date (yyyy-MM-dd). */
  startDate?: string;
  /** Inclusive end date (yyyy-MM-dd); defaults to today upstream. */
  endDate?: string;
  /** Explorer view mode. */
  view?: EventsViewMode;
}

export interface EventsFiltersBarProps {
  value: EventsFiltersValue;
  onChange: (value: EventsFiltersValue) => void;
  onClear: () => void;
  /** Optional result count caption (e.g. "1,024 events"). */
  resultCount?: number;
}

const toggleType = (
  types: EventType[] | undefined,
  type: EventType,
): EventType[] => {
  const current = types ?? [];
  return current.includes(type)
    ? current.filter((t) => t !== type)
    : current.concat([type]);
};

/**
 * EventsFiltersBar — the explorer filters band (phase 2 design spec):
 * search input, event-type chips, date range, view toggle, and an
 * active-filter summary with per-filter remove + "Clear all".
 *
 * Surface band, radius lg; chips use EventTypeBadge selected/unselected
 * states; all colours come from the phase 1 home tokens (light + dark).
 */
const EventsFiltersBar: React.FC<EventsFiltersBarProps> = ({
  value,
  onChange,
  onClear,
  resultCount,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const activeTypes = value.eventTypes ?? [];
  const hasActiveFilters =
    !!value.q || activeTypes.length > 0 || !!value.startDate || !!value.endDate;

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: t.radii.md,
      backgroundColor: t.colors.background,
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      "&:hover fieldset": { borderColor: t.colors.accentHover },
      "&.Mui-focused fieldset": { borderColor: t.colors.header },
    },
    "& .MuiInputLabel-root": {
      fontFamily: t.fontFamily,
      fontSize: t.fontSizes.body,
      "&.Mui-focused": { color: t.colors.header },
    },
    "& input": { color: t.colors.onBackground },
  } as const;

  const summaryChipSx = {
    display: "inline-flex",
    alignItems: "center",
    gap: `${t.spacing.space1}px`,
    borderRadius: t.radii.full,
    border: `1px solid ${t.colors.divider}`,
    backgroundColor: t.colors.surface,
    color: t.colors.onBackground,
    fontFamily: t.fontFamily,
    fontSize: t.fontSizes.caption,
    padding: `2px ${t.spacing.space2}px 2px ${t.spacing.space3}px`,
  } as const;

  return (
    <Box
      component="section"
      aria-label="Events filters"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: `${t.spacing.space3}px`,
        backgroundColor: t.colors.surface,
        borderRadius: t.radii.lg,
        border: `1px solid ${t.colors.divider}`,
        padding: `${t.spacing.space4}px`,
      }}
    >
      {/* Search + view toggle row */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: `${t.spacing.space3}px`,
        }}
      >
        <TextField
          size="small"
          label="Search events"
          value={value.q ?? ""}
          onChange={(e) => onChange({ ...value, q: e.target.value })}
          sx={{
            ...inputSx,
            flex: "1 1 320px",
            maxWidth: { xs: "100%", md: 320 },
          }}
          inputProps={{ "aria-label": "Search events" }}
        />
        <Box
          role="group"
          aria-label="View mode"
          sx={{
            display: "inline-flex",
            border: `1px solid ${t.colors.divider}`,
            borderRadius: t.radii.md,
            overflow: "hidden",
          }}
        >
          {(["timeline", "grid"] as const).map((mode) => {
            const selected = (value.view ?? "timeline") === mode;
            return (
              <Box
                key={mode}
                component="button"
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ ...value, view: mode })}
                sx={{
                  fontFamily: t.fontFamily,
                  fontSize: t.fontSizes.caption,
                  fontWeight: t.fontWeights.semibold,
                  textTransform: "capitalize",
                  padding: `${t.spacing.space2}px ${t.spacing.space3}px`,
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: selected
                    ? t.colors.header
                    : t.colors.surface,
                  color: selected ? t.colors.onHeader : t.colors.onBackground,
                  "&:focus-visible": {
                    outline: `2px solid ${t.colors.onBackground}`,
                    outlineOffset: "-2px",
                  },
                }}
              >
                {mode}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Event-type chips */}
      <Box
        role="group"
        aria-label="Event types"
        sx={{ display: "flex", flexWrap: "wrap", gap: `${t.spacing.space2}px` }}
      >
        {ALL_EVENT_TYPES.map((type) => (
          <EventTypeBadge
            key={type}
            type={type}
            compact
            selected={activeTypes.includes(type)}
            onClick={(t) =>
              onChange({ ...value, eventTypes: toggleType(activeTypes, t) })
            }
          />
        ))}
      </Box>

      {/* Date range */}
      <Box
        role="group"
        aria-label="Date range"
        sx={{ display: "flex", flexWrap: "wrap", gap: `${t.spacing.space3}px` }}
      >
        <TextField
          size="small"
          label="From"
          type="date"
          value={value.startDate ?? ""}
          onChange={(e) => onChange({ ...value, startDate: e.target.value })}
          sx={{ ...inputSx, flex: "1 1 160px", maxWidth: 220 }}
          InputLabelProps={{ shrink: true }}
          inputProps={{ "aria-label": "Start date" }}
        />
        <TextField
          size="small"
          label="To"
          type="date"
          value={value.endDate ?? ""}
          onChange={(e) => onChange({ ...value, endDate: e.target.value })}
          sx={{ ...inputSx, flex: "1 1 160px", maxWidth: 220 }}
          InputLabelProps={{ shrink: true }}
          inputProps={{ "aria-label": "End date" }}
        />
      </Box>

      {/* Active-filter summary */}
      {hasActiveFilters ? (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: `${t.spacing.space2}px`,
            borderTop: `1px solid ${t.colors.divider}`,
            paddingTop: `${t.spacing.space3}px`,
          }}
        >
          {value.q ? (
            <Box component="span" sx={summaryChipSx}>
              Search: {value.q}
              <IconButton
                size="small"
                aria-label="Clear search filter"
                onClick={() => onChange({ ...value, q: undefined })}
                sx={{
                  color: t.colors.onMuted,
                  padding: `${t.spacing.space1}px`,
                  "&:hover": { color: t.colors.onBackground },
                }}
              >
                ×
              </IconButton>
            </Box>
          ) : null}
          {activeTypes.map((type) => (
            <Box key={type} component="span" sx={summaryChipSx}>
              {type}
              <IconButton
                size="small"
                aria-label={`Clear ${type} filter`}
                onClick={() =>
                  onChange({
                    ...value,
                    eventTypes: activeTypes.filter((t) => t !== type),
                  })
                }
                sx={{
                  color: t.colors.onMuted,
                  padding: `${t.spacing.space1}px`,
                  "&:hover": { color: t.colors.onBackground },
                }}
              >
                ×
              </IconButton>
            </Box>
          ))}
          {value.startDate || value.endDate ? (
            <Box component="span" sx={summaryChipSx}>
              {[value.startDate, value.endDate].filter(Boolean).join(" → ")}
              <IconButton
                size="small"
                aria-label="Clear date filter"
                onClick={() =>
                  onChange({
                    ...value,
                    startDate: undefined,
                    endDate: undefined,
                  })
                }
                sx={{
                  color: t.colors.onMuted,
                  padding: `${t.spacing.space1}px`,
                  "&:hover": { color: t.colors.onBackground },
                }}
              >
                ×
              </IconButton>
            </Box>
          ) : null}
          <Box
            component="button"
            type="button"
            onClick={onClear}
            sx={{
              fontFamily: t.fontFamily,
              fontSize: t.fontSizes.caption,
              fontWeight: t.fontWeights.semibold,
              color: t.colors.header,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: `${t.spacing.space1}px ${t.spacing.space2}px`,
              borderRadius: t.radii.sm,
              "&:hover": { color: t.colors.accentHover },
              "&:focus-visible": {
                outline: `2px solid ${t.colors.onBackground}`,
                outlineOffset: "2px",
              },
            }}
          >
            Clear all
          </Box>
        </Box>
      ) : null}

      {resultCount !== undefined ? (
        <Typography
          component="p"
          sx={{
            fontFamily: t.fontFamily,
            fontSize: t.fontSizes.caption,
            color: t.colors.onMuted,
            margin: 0,
          }}
        >
          {resultCount.toLocaleString()} events
        </Typography>
      ) : null}
    </Box>
  );
};

export { EventsFiltersBar };
export default EventsFiltersBar;
