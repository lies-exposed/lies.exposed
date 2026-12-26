import type * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box } from "../mui/index.js";

export interface BrowseListGridProps {
  /** Accessible section label (e.g. "Actors"). */
  label: string;
  children: React.ReactNode;
}

/**
 * BrowseListGrid — responsive card grid for the browse-list pages
 * (phase 4, HOM-2096): 3 columns at >= 1024px, 2 at tablet, 1 on
 * mobile 390 (342px cards, 24px gutters = space5).
 */
const BrowseListGrid: React.FC<BrowseListGridProps> = ({ label, children }) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label={label}
      sx={{
        display: "grid",
        gap: `${t.spacing.space5}px`,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
      }}
    >
      {children}
    </Box>
  );
};

export { BrowseListGrid };
