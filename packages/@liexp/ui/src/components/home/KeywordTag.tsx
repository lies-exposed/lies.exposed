import type * as React from "react";
import { homeTokens, keywordColor } from "../../theme/home.js";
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
        color: homeTokens.colors.onHeader,
        borderRadius: homeTokens.radii.full,
        padding: `${homeTokens.spacing.space1}px ${homeTokens.spacing.space3}px`,
        fontSize: homeTokens.fontSizes.caption,
        fontWeight: homeTokens.fontWeights.semibold,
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
