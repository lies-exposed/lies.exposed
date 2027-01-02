import type * as React from "react";
import { getHomeTokens, keywordColor } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export interface KeywordTagProps {
  text: string;
  /** Palette index (keyword.1..6); cycled when omitted via `colorIndex % 6`. */
  colorIndex?: number;
  /** Click handler; receives the DOM event (stopPropagation available). */
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
  /** Accessible label (phase 4: e.g. "Keyword climate"). Defaults to text. */
  ariaLabel?: string;
}

/**
 * KeywordTag — pill tag used by KeywordCloudHero and EventsTimelineList.
 * radius.full (999), keyword palette background, dark on-color text.
 * Hover brightens the tag (+10% lightness via brightness filter).
 */
export const KeywordTag: React.FC<KeywordTagProps> = ({
  text,
  colorIndex,
  onClick,
  style,
  ariaLabel,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const color = keywordColor(colorIndex ?? text.length);
  return (
    <Box
      component={onClick ? "button" : "span"}
      onClick={onClick}
      type={onClick ? "button" : undefined}
      aria-label={ariaLabel}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        backgroundColor: color,
        color: t.colors.onHeader,
        borderRadius: t.radii.full,
        padding: `${t.spacing.space1}px ${t.spacing.space3}px`,
        fontSize: t.fontSizes.caption,
        fontWeight: t.fontWeights.semibold,
        lineHeight: 1.4,
        border: "none",
        cursor: onClick ? "pointer" : "default",
        transition: "filter 120ms ease-in-out",
        "&:hover": {
          filter: "brightness(1.1)",
        },
        "&:focus-visible": {
          outline: `2px solid ${t.colors.onBackground}`,
          outlineOffset: "2px",
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
        },
        ...style,
      }}
    >
      {text}
    </Box>
  );
};
