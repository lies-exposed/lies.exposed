import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box, Typography } from "../mui/index.js";

export interface HomeEmptyStateProps {
  /** Accessible section label (e.g. "Actors"). */
  label: string;
  /** Human-readable empty message (e.g. "No actors yet."). */
  message: string;
}

/**
 * HomeEmptyState — shared empty state for the six home data components
 * (phase 1, HOM-2000). Loading and error states are already provided by
 * QueriesRenderer (Loader / ErrorBox); this covers the empty case that
 * previously rendered an empty fragment.
 */
const HomeEmptyState: React.FC<HomeEmptyStateProps> = ({ label, message }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label={label}
      sx={{
        padding: `${t.spacing.space6}px 0`,
        textAlign: "center",
        borderBottom: `1px solid ${t.colors.divider}`,
      }}
    >
      <Typography
        sx={{
          fontSize: t.fontSizes.body,
          color: t.colors.onMuted,
          lineHeight: 1.5,
        }}
      >
        {message}
      </Typography>
    </Box>
  );
};

export { HomeEmptyState };
export default HomeEmptyState;
