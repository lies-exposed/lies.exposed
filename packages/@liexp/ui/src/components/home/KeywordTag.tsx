import type * as React from "react";
import { getHomeTokens, keywordColor } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export interface KeywordTagProps {
  text: string;
  /** Palette index (keyword.1..6); cycled when omitted via `colorIndex % 6`. */
  colorIndex?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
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
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const color = keywordColor(colorIndex ?? text.length);
  return (
    <Box
      component={onClick ? "button" : "span"}
      onClick={onClick}
      type={onClick ? "button" : undefined}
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
        ...style,
      }}
    >
      {text}
    </Box>
  );
};
