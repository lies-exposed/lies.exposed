import { BOOK } from "@liexp/io/lib/http/Events/EventType.js";
import { type SearchBookEvent } from "@liexp/io/lib/http/Events/SearchEvents/SearchBookEvent.js";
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
 * BooksPage — books browse (phase 6 design spec, HOM-2101): the phase 4
 * browse set listing Book-type events (eventType filter BOOK). Each
 * card carries the new "Book" badge (filled coral pill, text label,
 * light + dark via phase 1 tokens). Clicking a card opens the shared
 * /events/:id detail (EventTemplate).
 */
const BooksPage: React.FC = () => {
  const navigateTo = useNavigateToResource();
  const Queries = useEndpointQueries();

  const booksQuery = Queries.Event.Custom.SearchEvents.useQuery(undefined, {
    eventType: [BOOK.literals[0]],
    _start: "0",
    _end: "20",
  });

  const books = booksQuery.data?.data?.events as SearchBookEvent[] | undefined;
  const total = booksQuery.data?.data?.total;

  const onBookClick = (book: SearchBookEvent) => {
    navigateTo.events({ id: book.id }, { tab: 0 });
  };

  return (
    <BrowseListLayout
      title="Books"
      count={total ?? books?.length}
      countNoun="books"
      loading={booksQuery.isLoading}
      loader={<BrowseListSkeleton label="Loading books" />}
      error={
        booksQuery.isError ? (
          <ResettableErrorBox
            error={booksQuery.error}
            resetErrorBoundary={() => void booksQuery.refetch()}
          />
        ) : undefined
      }
      empty={(books?.length ?? 0) === 0}
      emptyMessage="No books yet."
    >
      {(books ?? []).map((book) => (
        <BrowseListCard
          key={book.id}
          name={book.payload.title}
          subtitle={formatDate(book.date)}
          badge="Book"
          onClick={() => {
            onBookClick(book);
          }}
        />
      ))}
    </BrowseListLayout>
  );
};

export default BooksPage;
export { BooksPage };
