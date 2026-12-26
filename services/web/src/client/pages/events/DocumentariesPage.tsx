import { DOCUMENTARY } from "@liexp/io/lib/http/Events/EventType.js";
import { type SearchDocumentaryEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchDocumentaryEvent.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { ResettableErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import {
  BrowseListCard,
  BrowseListLayout,
  BrowseListSkeleton,
} from "@liexp/ui/lib/components/home/index.js";
import { useEndpointQueries } from "@liexp/ui/lib/hooks/useEndpointQueriesProvider.js";
import type * as React from "react";
import { useNavigateToResource } from "../../utils/location.utils.js";

/**
 * DocumentariesPage — documentaries browse (phase 6 design spec,
 * HOM-2101): the phase 4 browse set listing Documentary-type events
 * (eventType filter DOCUMENTARY). Each card carries the new
 * "Documentary" badge (filled coral pill, text label, light + dark via
 * phase 1 tokens). Clicking a card opens the shared /events/:id detail
 * (EventTemplate).
 */
const DocumentariesPage: React.FC = () => {
  const navigateTo = useNavigateToResource();
  const Queries = useEndpointQueries();

  const documentariesQuery = Queries.Event.Custom.SearchEvents.useQuery(
    undefined,
    {
      eventType: [DOCUMENTARY.literals[0]],
      _start: "0",
      _end: "20",
    },
  );

  const documentaries = documentariesQuery.data?.data?.events as
    SearchDocumentaryEvent[] | undefined;
  const total = documentariesQuery.data?.data?.total;

  const onDocumentaryClick = (documentary: SearchDocumentaryEvent) => {
    navigateTo.events({ id: documentary.id }, { tab: 0 });
  };

  return (
    <BrowseListLayout
      title="Documentaries"
      count={total ?? documentaries?.length}
      countNoun="documentaries"
      loading={documentariesQuery.isLoading}
      loader={<BrowseListSkeleton label="Loading documentaries" />}
      error={
        documentariesQuery.isError ? (
          <ResettableErrorBox
            error={documentariesQuery.error}
            resetErrorBoundary={() => void documentariesQuery.refetch()}
          />
        ) : undefined
      }
      empty={(documentaries?.length ?? 0) === 0}
      emptyMessage="No documentaries yet."
    >
      {(documentaries ?? []).map((documentary) => (
        <BrowseListCard
          key={documentary.id}
          name={documentary.payload.title}
          subtitle={formatDate(documentary.date)}
          badge="Documentary"
          onClick={() => {
            onDocumentaryClick(documentary);
          }}
        />
      ))}
    </BrowseListLayout>
  );
};

export default DocumentariesPage;
