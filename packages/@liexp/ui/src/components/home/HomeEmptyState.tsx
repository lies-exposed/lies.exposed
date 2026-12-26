import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box, Typography } from "../mui/index.js";

export interface HomeEmptyStateProps {
  /** Accessible section label (e.g. "Actors"). */
  label: string;
  /** Human-readable empty message (e.g. "No actors yet."). */
  message: string;
  /** Optional action below the message (phase 5: "Clear filters"). */
  action?: React.ReactNode;
}

/**
 * HomeEmptyState — shared empty state for the home data components
 * (phase 1, HOM-2000) and the Sources browse pages (phase 5, HOM-2097,
 * which adds the optional `action` slot). Loading and error states are
 * provided by the callers (BrowseListLayout / QueriesRenderer); this
 * covers the empty case that previously rendered an empty fragment.
 */
const HomeEmptyState: React.FC<HomeEmptyStateProps> = ({
  label,
  message,
  action,
}) => {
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
      {action != null ? (
        <Box sx={{ marginTop: `${t.spacing.space3}px` }}>{action}</Box>
      ) : null}
    </Box>
  );
};

export { HomeEmptyState };
export default HomeEmptyState;
