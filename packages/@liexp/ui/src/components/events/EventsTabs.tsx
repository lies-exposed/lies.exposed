import * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export interface EventsTab {
  label: string;
  /** Optional trailing count, e.g. Links (n). */
  count?: number;
}

export interface EventsTabsProps {
  tabs: EventsTab[];
  /** Selected tab index. */
  value: number;
  onChange: (index: number) => void;
  /** Accessible label for the tablist (default "Event views"). */
  ariaLabel?: string;
}

/**
 * EventsTabs — pill tab row (radius.full) per the phase 2 design spec:
 * General / Flow / Network / Links (n). Selected tab = header coral fill
 * with on.header text; unselected = surface fill with divider border.
 * Horizontal scroll on narrow viewports (mobile 390).
 *
 * Accessibility (WCAG 2.1 AA, phase 8 follow-up): WAI-ARIA tabs pattern —
 * roving tabindex (selected tab only in the tab order), ArrowLeft/ArrowRight
 * (wrapping), Home/End keyboard navigation, and tab ids + aria-controls
 * wired to the matching TabPanel ids (`simple-tab-${i}` /
 * `simple-tabpanel-${i}`, see components/Common/TabPanel.tsx).
 */
const EventsTabs: React.FC<EventsTabsProps> = ({
  tabs,
  value,
  onChange,
  ariaLabel = "Event views",
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const tabRefs = React.useRef<(HTMLElement | null)[]>([]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    index: number,
  ): void => {
    if (tabs.length === 0) return;
    let next: number;
    switch (e.key) {
      case "ArrowRight":
        next = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        next = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    onChange(next);
    // Move focus to the newly selected tab (controlled: the parent re-renders
    // with the new value; all tab elements already exist in the DOM).
    tabRefs.current[next]?.focus();
  };

  return (
    <Box
      role="tablist"
      aria-label={ariaLabel}
      sx={{
        display: "flex",
        flexDirection: "row",
        flexWrap: { xs: "nowrap", md: "wrap" },
        overflowX: "auto",
        // Constrain to the parent column so overflowX scrolls on narrow
        // viewports instead of the row overflowing both edges (390px).
        maxWidth: "100%",
        gap: `${t.spacing.space2}px`,
        paddingBottom: `${t.spacing.space1}px`,
      }}
    >
      {tabs.map((tab, i) => {
        const selected = i === value;
        return (
          <Box
            key={tab.label}
            role="tab"
            id={`simple-tab-${i}`}
            aria-controls={`simple-tabpanel-${i}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            component="button"
            type="button"
            onClick={() => onChange(i)}
            onKeyDown={(e: React.KeyboardEvent<HTMLElement>) =>
              handleKeyDown(e, i)
            }
            ref={(el: HTMLElement | null) => {
              tabRefs.current[i] = el;
            }}
            sx={{
              fontFamily: t.fontFamily,
              fontSize: t.fontSizes.body,
              fontWeight: selected
                ? t.fontWeights.semibold
                : t.fontWeights.regular,
              lineHeight: 1.4,
              whiteSpace: "nowrap",
              borderRadius: t.radii.full,
              border: `1px solid ${selected ? t.colors.header : t.colors.divider}`,
              backgroundColor: selected ? t.colors.header : t.colors.surface,
              color: selected ? t.colors.onHeader : t.colors.onBackground,
              padding: `${t.spacing.space2}px ${t.spacing.space4}px`,
              cursor: "pointer",
              transition:
                "background-color 120ms ease-in-out, border-color 120ms ease-in-out",
              "&:hover": { borderColor: t.colors.accentHover },
              "&:focus-visible": {
                outline: `2px solid ${t.colors.onBackground}`,
                outlineOffset: "2px",
              },
            }}
          >
            {tab.label}
            {tab.count !== undefined ? ` (${tab.count})` : null}
          </Box>
        );
      })}
    </Box>
  );
};

export { EventsTabs };
export default EventsTabs;
