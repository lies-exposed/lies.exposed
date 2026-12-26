import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export interface DetailPageSkeletonProps {
  /** Accessible label, e.g. "Loading actor". */
  label: string;
  /** Whether to show the circular avatar block (default true). */
  showAvatar?: boolean;
}

/**
 * DetailPageSkeleton — loading state for entity detail pages (phase 3,
 * HOM-2073): avatar circle + title bar + body line shimmer blocks on
 * on.background 8%. Shimmer honours prefers-reduced-motion (static blocks).
 */
const DetailPageSkeleton: React.FC<DetailPageSkeletonProps> = ({
  label,
  showAvatar = true,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const block = (
    key: React.Key,
    width: string | number,
    height: string | number,
    radius: number,
    marginBottom: number,
  ) => (
    <Box
      key={key}
      sx={{
        width,
        height,
        borderRadius: radius,
        marginBottom: `${marginBottom}px`,
        backgroundColor: `${t.colors.onBackground}14`, // on.background ~8%
        animation: "detail-skeleton-shimmer 1.4s ease-in-out infinite",
        "@keyframes detail-skeleton-shimmer": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.55 },
        },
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
      aria-busy="true"
      sx={{ padding: `${t.spacing.space6}px 0`, width: "100%" }}
    >
      {showAvatar
        ? block("avatar", 100, 100, t.radii.full, t.spacing.space5)
        : null}
      {block("title", "60%", 34, t.radii.md, t.spacing.space4)}
      {block("subtitle", "35%", 12, t.radii.sm, t.spacing.space6)}
      {block("line-1", "100%", 16, t.radii.sm, t.spacing.space3)}
      {block("line-2", "92%", 16, t.radii.sm, t.spacing.space3)}
      {block("line-3", "78%", 16, t.radii.sm, t.spacing.space5)}
      {block("panel", "100%", 180, t.radii.lg, 0)}
    </Box>
  );
};

export { DetailPageSkeleton };
export default DetailPageSkeleton;
