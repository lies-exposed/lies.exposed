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
import { Box, Container, Stack } from "../../components/mui/index.js";
import { InfiniteLinksListBox } from "../../containers/list/InfiniteLinksListBox.js";
import { reportBoundaryError } from "../../utils/error.utils.js";
import { SplitPageTemplate } from "../SplitPageTemplate.js";

export interface LinksPageTemplateProps {
  filter: Partial<EndpointQueryType<typeof Endpoints.Link.List>>;
  onFilterChange: (f: SearchFilters) => void;
  onItemClick: (l: Link.Link) => void;
}

export const LinksPageTemplate: React.FC<LinksPageTemplateProps> = ({
  filter: _filter,
  onFilterChange,
  onItemClick,
}) => {
  const filter = {
    ..._filter,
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
            onQueryClear={() => {}}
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
          <ErrorBoundary
            FallbackComponent={ErrorBox}
            onError={reportBoundaryError}
          >
            <InfiniteLinksListBox
              listProps={{ type: "masonry" }}
              params={undefined}
              filter={filter}
              onLinkClick={onItemClick}
            />
          </ErrorBoundary>
        </Container>
      </Box>
      <div />
    </SplitPageTemplate>
  );
};
