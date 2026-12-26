import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export interface BrowseListSkeletonProps {
  /** Accessible label, e.g. "Loading actors". */
  label: string;
  /** Number of skeleton cards (default 6). */
  count?: number;
}

/**
 * BrowseListSkeleton — loading state for the browse-list pages
 * (phase 4, HOM-2096): grid of shimmer card blocks on on.background 8%.
 * Honours prefers-reduced-motion (static blocks, no shimmer).
 */
const BrowseListSkeleton: React.FC<BrowseListSkeletonProps> = ({
  label,
  count = 6,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const block = (
    key: React.Key,
    width: string | number,
    height: string | number,
    radius: number,
  ) => (
    <Box
      key={key}
      className="browse-list-skeleton-block"
      sx={{
        width,
        height,
        borderRadius: `${radius}px`,
        backgroundColor: `${t.colors.onBackground}14`,
        animation: "browse-list-skeleton-shimmer 1.4s ease-in-out infinite",
        "@media (prefers-reduced-motion: reduce)": {
          animation: "none",
        },
      }}
    />
  );

  return (
    <Box
      component="section"
      aria-label={label}
      role="status"
      sx={{
        display: "grid",
        gap: `${t.spacing.space5}px`,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        "@keyframes browse-list-skeleton-shimmer": {
          "0%": { opacity: 1 },
          "50%": { opacity: 0.55 },
          "100%": { opacity: 1 },
        },
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <Box
          key={i}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: `${t.spacing.space3}px`,
            padding: `${t.spacing.space4}px`,
            backgroundColor: t.colors.surface,
            border: `1px solid ${t.colors.divider}`,
            borderRadius: `${t.radii.lg}px`,
          }}
        >
          {block(`circle-${i}`, 48, 48, t.radii.full)}
          {block(`title-${i}`, "70%", 20, t.radii.sm)}
          {block(`meta-${i}`, "45%", 14, t.radii.sm)}
        </Box>
      ))}
    </Box>
  );
};

export { BrowseListSkeleton };
