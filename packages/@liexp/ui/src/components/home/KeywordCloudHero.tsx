import { type Keyword } from "@liexp/io/lib/http/index.js";
import type * as React from "react";
import { getHomeTokens, keywordColor } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { useNavigateTo } from "../../utils/history.utils.js";
import QueriesRenderer from "../QueriesRenderer.js";
import { Box, Link } from "../mui/index.js";
import { HomeEmptyState } from "./HomeEmptyState.js";

export interface KeywordCloudHeroProps {
  /** Max number of keywords to render (default 40). */
  count?: number;
  onClick?: (k: Keyword.Keyword) => void;
}

/**
 * KeywordCloudHero — multicolour keyword word cloud on `color.background`.
 *
 * Words cycle the keyword.1..6 palette, sizes mix subheading/heading/display
 * (larger words = more events), rows wrap for narrow viewports. Every word
 * links to `/keywords/:id`; hover brightens + underlines.
 */
const KeywordCloudHero: React.FC<KeywordCloudHeroProps> = ({
  count = 40,
  onClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const { navigateTo } = useNavigateTo();

  const handleClick = (k: Keyword.Keyword): void => {
    if (onClick) {
      onClick(k);
    } else {
      navigateTo(`/keywords/${k.id}`);
    }
  };

  return (
    <QueriesRenderer
      queries={(Q) => ({
        keywords: Q.Keyword.Custom.Distribution.useQuery(undefined, {
          _start: "0",
          _end: `${count}`,
        }),
      })}
      render={({ keywords }) => {
        const words = [...(keywords?.data ?? [])].sort(
          (a, b) => b.events - a.events,
        );

        if (words.length === 0) {
          return (
            <HomeEmptyState label="Keyword cloud" message="No keywords yet." />
          );
        }

        // Size tiers: top third display, middle third heading, rest subheading.
        const sizeFor = (index: number): number => {
          const tier = index / words.length;
          if (tier < 1 / 3) return t.fontSizes.display;
          if (tier < 2 / 3) return t.fontSizes.heading;
          return t.fontSizes.subheading;
        };

        return (
          <Box
            component="section"
            aria-label="Keyword cloud"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "center",
              gap: `${t.spacing.space3}px ${t.spacing.space4}px`,
              padding: `${t.spacing.space6}px 0`,
            }}
          >
            {words.map((w, i) => (
              <Link
                key={w.id}
                component="button"
                type="button"
                underline="none"
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(w);
                }}
                sx={{
                  fontSize: `${sizeFor(i)}px`,
                  fontWeight: t.fontWeights.semibold,
                  color: keywordColor(i),
                  lineHeight: 1.2,
                  transition: "filter 120ms ease-in-out",
                  cursor: "pointer",
                  "&:hover": {
                    filter: "brightness(1.1)",
                    textDecoration: "underline",
                  },
                }}
              >
                {w.tag}
              </Link>
            ))}
          </Box>
        );
      }}
    />
  );
};

export { KeywordCloudHero };
export default KeywordCloudHero;
