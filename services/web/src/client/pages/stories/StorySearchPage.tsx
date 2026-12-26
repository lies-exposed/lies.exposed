import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { ResettableErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import SEO from "@liexp/ui/lib/components/SEO.js";
import {
  BrowseListCard,
  BrowseListLayout,
  BrowseListSkeleton,
} from "@liexp/ui/lib/components/home/index.js";
import { PageContentBox } from "@liexp/ui/lib/containers/PageContentBox.js";
import { useEndpointQueries } from "@liexp/ui/lib/hooks/useEndpointQueriesProvider.js";
import type * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";
import { useNavigateToResource } from "../../utils/location.utils.js";

/**
 * StorySearchPage — stories browse (phase 6 design spec, HOM-2101):
 * the phase 4 browse set (BrowseListLayout + BrowseListCard +
 * BrowseListSkeleton + ResettableErrorBox + HomeEmptyState) listing
 * published stories only (draft:false keeps drafts out of the public
 * list; the API already filters drafts for anonymous viewers).
 */
const StorySearchPage: React.FC<RouteComponentProps> = () => {
  const navigateTo = useNavigateToResource();
  const Queries = useEndpointQueries();

  const storiesQuery = Queries.Story.list.useQuery(undefined, {
    draft: "false",
    _sort: "id",
    _order: "DESC",
    _end: "20",
  });

  const stories = storiesQuery.data?.data;

  return (
    <>
      <SEO title="Stories" image="" urlPath={`stories`} />
      <BrowseListLayout
        title="Stories"
        count={stories?.length}
        countNoun="stories"
        loading={storiesQuery.isLoading}
        loader={<BrowseListSkeleton label="Loading stories" />}
        error={
          storiesQuery.isError ? (
            <ResettableErrorBox
              error={storiesQuery.error}
              resetErrorBoundary={() => void storiesQuery.refetch()}
            />
          ) : undefined
        }
        empty={stories?.length === 0}
        emptyMessage="No stories yet."
        intro={<PageContentBox path="stories" />}
      >
        {(stories ?? []).map((s) => (
          <BrowseListCard
            key={s.id}
            name={s.title}
            subtitle={formatDate(s.date)}
            imageSrc={s.featuredImage?.location ?? null}
            imageAlt={s.title}
            onClick={() => {
              navigateTo.stories({ path: s.path });
            }}
          />
        ))}
      </BrowseListLayout>
    </>
  );
};

export default StorySearchPage;
