import { type Media } from "@liexp/io/lib/http/index.js";
import { type Endpoints } from "@liexp/shared/lib/endpoints/api/index.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { type EndpointQueryType } from "@ts-endpoint/core";
import type * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { mediaTypeToBadgeKind } from "../components/Common/EntityBadge.js";
import { ErrorBox, ResettableErrorBox } from "../components/Common/ErrorBox.js";
import SearchFiltersBar, {
  type SearchFilters,
} from "../components/Common/Filters/SearchFiltersBox.js";
import {
  BrowseListCard,
  BrowseListLayout,
  BrowseListSkeleton,
} from "../components/home/index.js";
import { Box, Stack } from "../components/mui/index.js";
import { PageContentBox } from "../containers/PageContentBox.js";
import { useEndpointQueries } from "../hooks/useEndpointQueriesProvider.js";
import { reportBoundaryError } from "../utils/error.utils.js";
import { SplitPageTemplate } from "./SplitPageTemplate.js";

export interface MediaSearchTemplateProps {
  /**
   * Phase 5 design spec §4: the media `type` filter lives in SearchFilters,
   * so the prop is the endpoint query intersected with SearchFilters
   * (additive — the original endpoint-query fields are unchanged).
   */
  filter: Partial<EndpointQueryType<typeof Endpoints.Link.List>> &
    Partial<SearchFilters>;
  onFilterChange: (f: SearchFilters) => void;
  onMediaClick: (m: Media.Media) => void;
  perPage?: number;
}

/**
 * MediaSearchTemplate — the /media browse page (phase 5 design spec §4).
 * Keeps the SplitPageTemplate shell (aside = filter rail, main = list) and
 * the props contract; the list is the phase 4 BrowseListLayout grid of
 * BrowseListCards (whole card is one anchor to /media/:id).
 */
const MediaSearchTemplate: React.FC<MediaSearchTemplateProps> = ({
  filter,
  onFilterChange,
  onMediaClick,
  perPage = 50,
}) => {
  const Queries = useEndpointQueries();
  const mediaQuery = Queries.Media.list.useQuery(undefined, filter, false);
  const media = mediaQuery.data?.data;

  const handleFilterChange = (f: SearchFilters): void => {
    onFilterChange(f);
  };

  const handleClearFilters = (): void => {
    onFilterChange({
      keywords: [],
      actors: [],
      groups: [],
      q: undefined,
      type: undefined,
      startDate: undefined,
      endDate: undefined,
      _order: "DESC",
      _sort: "createdAt",
    });
  };

  return (
    <SplitPageTemplate
      aside={
        <Stack style={{ width: "100%" }} spacing={1}>
          <Box
            style={{
              width: "100%",
              marginBottom: 20,
            }}
          >
            <SearchFiltersBar
              query={filter}
              showMediaTypeFilter
              layout={{ dateRangeBox: { variant: "picker", columns: 12 } }}
              onQueryChange={handleFilterChange}
              onQueryClear={handleClearFilters}
            />
          </Box>
        </Stack>
      }
      tab={0}
      tabs={[
        {
          label: "Search",
        },
      ]}
      resource={{ name: "media", item: { id: "" } }}
      onTabChange={() => {}}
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
        <ErrorBoundary
          FallbackComponent={ErrorBox}
          onError={reportBoundaryError}
        >
          <BrowseListLayout
            title="Media"
            count={mediaQuery.data?.total ?? media?.length}
            countNoun="media"
            loading={mediaQuery.isLoading}
            loader={<BrowseListSkeleton label="Loading media" />}
            error={
              mediaQuery.isError ? (
                <ResettableErrorBox
                  error={mediaQuery.error}
                  resetErrorBoundary={() => {
                    void mediaQuery.refetch();
                  }}
                />
              ) : undefined
            }
            empty={media?.length === 0}
            emptyMessage="No media found. Try clearing filters."
            pageSize={perPage}
            intro={<PageContentBox path="media" />}
          >
            {(media ?? []).map((m) => (
              <BrowseListCard
                key={m.id}
                name={m.label ?? "Untitled media"}
                subtitle={
                  [m.location, formatDate(m.createdAt)]
                    .filter((s) => s != null && s !== "")
                    .join(" · ") || undefined
                }
                imageSrc={m.thumbnail ?? null}
                imageAlt={m.label ?? "Untitled media"}
                badge={mediaTypeToBadgeKind(m.type)}
                href={`/media/${m.id}`}
                onClick={() => onMediaClick(m)}
              />
            ))}
          </BrowseListLayout>
        </ErrorBoundary>
      </Box>
      <div />
    </SplitPageTemplate>
  );
};

export default MediaSearchTemplate;
