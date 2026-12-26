import { type Link } from "@liexp/io/lib/http/index.js";
import { type Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { type EndpointQueryType } from "@ts-endpoint/core";
import type * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorBox } from "../../components/Common/ErrorBox.js";
import SearchFiltersBar, {
  type SearchFilters,
} from "../../components/Common/Filters/SearchFiltersBox.js";
import { EventsTabs } from "../../components/events/EventsTabs.js";
import {
  BrowseListSkeleton,
  HomeEmptyState,
} from "../../components/home/index.js";
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "../../components/mui/index.js";
import { InfiniteLinksListBox } from "../../containers/list/InfiniteLinksListBox.js";
import { useEndpointQueries } from "../../hooks/useEndpointQueriesProvider.js";
import { getHomeTokens } from "../../theme/home.js";
import { useTheme } from "../../theme/index.js";
import { reportBoundaryError } from "../../utils/error.utils.js";
import { SplitPageTemplate } from "../SplitPageTemplate.js";

export interface LinksPageTemplateProps {
  filter: Partial<EndpointQueryType<typeof Endpoints.Link.List>>;
  onFilterChange: (f: SearchFilters) => void;
  onItemClick: (l: Link.Link) => void;
}

/**
 * LinksPageTemplate — the /links browse page (phase 5 design spec §6).
 * Keeps the SplitPageTemplate shell (aside = persistent filter rail,
 * main = masonry list) and the props contract; cards are semantic
 * stretched-link anchors to /links/:id.
 */
export const LinksPageTemplate: React.FC<LinksPageTemplateProps> = ({
  filter,
  onFilterChange,
  onItemClick,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);
  const Queries = useEndpointQueries();
  const linksQuery = Queries.Link.list.useQuery(undefined, filter, false);
  const total = linksQuery.data?.data ? linksQuery.data.total : undefined;

  const handleClearFilters = (): void => {
    onFilterChange({
      keywords: [],
      actors: [],
      groups: [],
      q: undefined,
      startDate: undefined,
      endDate: undefined,
      _order: "DESC",
      _sort: "createdAt",
    });
  };

  return (
    <SplitPageTemplate
      tabAriaLabel="Link views"
      renderTabs={({ tabs, value, onChange, ariaLabel }) => (
        <EventsTabs
          tabs={tabs}
          value={value}
          onChange={onChange}
          ariaLabel={ariaLabel}
        />
      )}
      aside={
        <Stack spacing={2} style={{ width: "100%" }} padding={2}>
          <SearchFiltersBar
            query={filter}
            layout={{ dateRangeBox: { variant: "picker", columns: 12 } }}
            onQueryChange={onFilterChange}
            onQueryClear={handleClearFilters}
          />
        </Stack>
      }
      tab={0}
      tabs={[
        {
          label: "Search",
        },
      ]}
      onTabChange={() => {}}
      resource={{ name: "links", item: {} }}
    >
      <Box
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          height: "100%",
          flexWrap: "wrap",
        }}
      >
        <Container style={{ display: "flex" }}>
          <Box component="main" sx={{ width: "100%" }}>
            <Box sx={{ marginBottom: `${t.spacing.space5}px` }}>
              <Typography
                component="h1"
                sx={{
                  fontFamily: t.fontFamily,
                  fontSize: {
                    xs: t.fontSizes.heading,
                    md: t.fontSizes.display,
                  },
                  fontWeight: t.fontWeights.bold,
                  color: t.colors.onBackground,
                }}
              >
                Links
              </Typography>
              {total != null ? (
                <Typography
                  component="p"
                  sx={{
                    fontFamily: t.fontFamily,
                    fontSize: t.fontSizes.caption,
                    color: t.colors.onMuted,
                  }}
                >
                  {total} links
                </Typography>
              ) : null}
            </Box>
            <ErrorBoundary
              FallbackComponent={ErrorBox}
              onError={reportBoundaryError}
            >
              <InfiniteLinksListBox
                listProps={{ type: "masonry" }}
                params={undefined}
                filter={filter}
                onLinkClick={onItemClick}
                loadingElement={<BrowseListSkeleton label="Loading links" />}
                emptyState={
                  <HomeEmptyState
                    label="Links"
                    message="No links found. Try clearing filters."
                    action={
                      <Button
                        onClick={handleClearFilters}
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
                        Clear filters
                      </Button>
                    }
                  />
                }
              />
            </ErrorBoundary>
          </Box>
        </Container>
      </Box>
      <div />
    </SplitPageTemplate>
  );
};

export default LinksPageTemplate;
