import * as React from "react";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { Box, Button, Typography } from "../mui/index.js";
import { BrowseListSkeleton } from "./BrowseListSkeleton.js";
import { HomeEmptyState } from "./HomeEmptyState.js";

export interface BrowseListLayoutProps {
  /** Page h1 (single per page). */
  title: string;
  /** Entity count for the caption under the h1 (e.g. 408). */
  count?: number;
  /** Noun for the count caption (e.g. "actors" → "408 actors"). */
  countNoun?: string;
  /** Optional intro slot (e.g. PageContentBox CMS content), below the header. */
  intro?: React.ReactNode;
  /** Optional search slot (autocomplete), rendered in a surface card. */
  search?: React.ReactNode;
  /** Accessible label for the search landmark (defaults to `Search ${title}`). */
  searchAriaLabel?: string;
  /** Loading state; defaults to BrowseListSkeleton when not provided. */
  loading?: boolean;
  /** Custom loading node override. */
  loader?: React.ReactNode;
  /** Error state node (e.g. ResettableErrorBox). */
  error?: React.ReactNode;
  /** Empty-state flag; renders HomeEmptyState when true and no error. */
  empty?: boolean;
  /** Human-readable empty message. */
  emptyMessage?: string;
  /** Optional action inside the empty state (phase 5: "Clear filters"). */
  emptyAction?: React.ReactNode;
  /** Show-more page size (default 24). */
  pageSize?: number;
  /** Optional content after the list (e.g. a graph section in a surface card). */
  footer?: React.ReactNode;
  /** Full card list; sliced for the Show-more pagination. */
  children: React.ReactNode;
}

/**
 * BrowseListLayout — page shell for the browse-list pages (phase 4,
 * HOM-2096): <main> landmark, h1 + count caption, search slot, and
 * loading / empty / error states. Children are paginated client-side
 * ("Show more", page size 24).
 */
const BrowseListLayout: React.FC<BrowseListLayoutProps> = ({
  title,
  count,
  countNoun = "items",
  intro,
  search,
  searchAriaLabel,
  loading = false,
  loader,
  error,
  empty = false,
  emptyMessage = `No ${countNoun} yet.`,
  emptyAction,
  pageSize = 24,
  footer,
  children,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  const items = React.Children.toArray(children);
  const [visible, setVisible] = React.useState(pageSize);

  // Reset pagination when the underlying list changes (data refetch,
  // filter change, etc.).
  React.useEffect(() => {
    setVisible(pageSize);
  }, [items.length, pageSize]);

  const visibleItems = items.slice(0, visible);
  const remaining = items.length - visibleItems.length;

  return (
    <Box component="main" sx={{ width: "100%" }}>
      <Box sx={{ padding: `${t.spacing.space5}px 0` }}>
        <Box sx={{ marginBottom: `${t.spacing.space5}px` }}>
          <Typography
            component="h1"
            sx={{
              fontFamily: t.fontFamily,
              fontSize: { xs: t.fontSizes.heading, md: t.fontSizes.display },
              fontWeight: t.fontWeights.bold,
              color: t.colors.onBackground,
              marginBottom: count != null ? `${t.spacing.space1}px` : undefined,
            }}
          >
            {title}
          </Typography>
          {count != null ? (
            <Typography
              component="p"
              sx={{
                fontFamily: t.fontFamily,
                fontSize: t.fontSizes.caption,
                color: t.colors.onMuted,
              }}
            >
              {count} {countNoun}
            </Typography>
          ) : null}
        </Box>

        {intro != null ? (
          <Box sx={{ marginBottom: `${t.spacing.space4}px` }}>{intro}</Box>
        ) : null}

        {search != null ? (
          <Box
            role="search"
            aria-label={searchAriaLabel ?? `Search ${title}`}
            sx={{
              backgroundColor: t.colors.surface,
              border: `1px solid ${t.colors.divider}`,
              borderRadius: `${t.radii.md}px`,
              padding: `${t.spacing.space3}px`,
              marginBottom: `${t.spacing.space5}px`,
            }}
          >
            {search}
          </Box>
        ) : null}

        {loading ? (
          (loader ?? <BrowseListSkeleton label={`Loading ${title}`} />)
        ) : error != null ? (
          <Box role="alert">{error}</Box>
        ) : empty ? (
          <HomeEmptyState
            label={title}
            message={emptyMessage}
            action={emptyAction}
          />
        ) : (
          <>
            {items.length > 0 ? (
              <Box
                component="section"
                aria-label={title}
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
                {visibleItems}
              </Box>
            ) : null}

            {remaining > 0 ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: `${t.spacing.space5}px`,
                }}
              >
                <Button
                  onClick={() =>
                    setVisible((v) => Math.min(v + pageSize, items.length))
                  }
                  sx={{
                    fontFamily: t.fontFamily,
                    fontSize: t.fontSizes.body,
                    fontWeight: t.fontWeights.semibold,
                    color: t.colors.onBackground,
                    border: `1px solid ${t.colors.divider}`,
                    borderRadius: `${t.radii.full}px`,
                    padding: `${t.spacing.space2}px ${t.spacing.space5}px`,
                    textTransform: "none",
                    "&:hover": {
                      border: `1px solid ${t.colors.header}`,
                      backgroundColor: t.colors.surface,
                    },
                    "&:focus-visible": {
                      // Phase 5 design spec §9: focus ring in primary.
                      outline: `2px solid ${t.colors.header}`,
                      outlineOffset: "2px",
                    },
                  }}
                >
                  Show more
                  <Typography
                    component="span"
                    sx={{
                      position: "absolute",
                      width: "1px",
                      height: "1px",
                      overflow: "hidden",
                      clip: "rect(0 0 0 0)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {` (${remaining} remaining)`}
                  </Typography>
                </Button>
              </Box>
            ) : null}
          </>
        )}

        {footer != null ? (
          <Box sx={{ marginTop: `${t.spacing.space6}px` }}>{footer}</Box>
        ) : null}
      </Box>
    </Box>
  );
};

export { BrowseListLayout };
