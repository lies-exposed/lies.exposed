import { ResettableErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import KeywordsDistributionGraph from "@liexp/ui/lib/components/Graph/KeywordDistributionGraph.js";
import { AutocompleteKeywordInput } from "@liexp/ui/lib/components/Input/AutocompleteKeywordInput.js";
import {
  BrowseListLayout,
  BrowseListSkeleton,
  KeywordTag,
} from "@liexp/ui/lib/components/home/index.js";
import { Box, Typography } from "@liexp/ui/lib/components/mui/index.js";
import { useEndpointQueries } from "@liexp/ui/lib/hooks/useEndpointQueriesProvider.js";
import { getHomeTokens, useTheme } from "@liexp/ui/lib/theme/index.js";
import * as React from "react";
import { useNavigateToResource } from "../utils/location.utils.js";

const KeywordsPage: React.FC = () => {
  const navigateTo = useNavigateToResource();
  const Queries = useEndpointQueries();
  const keywordsQuery = Queries.Keyword.list.useQuery(undefined, {
    _end: "24",
  });

  const keywords = keywordsQuery.data?.data;

  // Phase 4 (HOM-2096): alphabetical client-side sort for the keyword list.
  const sorted = React.useMemo(() => {
    if (keywords == null) {
      return undefined;
    }
    return [...keywords].sort((a, b) => a.tag.localeCompare(b.tag));
  }, [keywords]);

  return (
    <BrowseListLayout
      title="Keywords"
      count={sorted?.length}
      countNoun="keywords"
      loading={keywordsQuery.isLoading}
      loader={<BrowseListSkeleton label="Loading keywords" />}
      error={
        keywordsQuery.isError ? (
          <ResettableErrorBox
            error={keywordsQuery.error}
            resetErrorBoundary={() => void keywordsQuery.refetch()}
          />
        ) : undefined
      }
      empty={sorted?.length === 0}
      emptyMessage="No keywords yet."
      search={
        <AutocompleteKeywordInput
          selectedItems={[]}
          onChange={(k) => {
            if (k[0]) {
              navigateTo.keywords({ id: k[0].id });
            }
          }}
        />
      }
      footer={<KeywordDistributionSection onNavigate={navigateTo} />}
    >
      {(sorted ?? []).map((k, i) => (
        <KeywordTag
          key={k.id}
          text={k.tag}
          colorIndex={i}
          ariaLabel={`Keyword ${k.tag}`}
          onClick={() => {
            navigateTo.keywords({ id: k.id });
          }}
          style={{ width: "100%", justifyContent: "center" }}
        />
      ))}
    </BrowseListLayout>
  );
};

interface KeywordDistributionSectionProps {
  onNavigate: ReturnType<typeof useNavigateToResource>;
}

/** Keyword distribution graph, kept in a surface card (phase 4). */
const KeywordDistributionSection: React.FC<KeywordDistributionSectionProps> = ({
  onNavigate,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label="Keyword distribution"
      sx={{
        backgroundColor: t.colors.surface,
        border: `1px solid ${t.colors.divider}`,
        borderRadius: `${t.radii.lg}px`,
        padding: `${t.spacing.space4}px`,
      }}
    >
      <Typography
        component="h2"
        sx={{
          fontFamily: t.fontFamily,
          fontSize: t.fontSizes.subheading,
          fontWeight: t.fontWeights.semibold,
          color: t.colors.onBackground,
          marginBottom: `${t.spacing.space3}px`,
        }}
      >
        Distribution
      </Typography>
      <KeywordsDistributionGraph
        onClick={(k) => {
          onNavigate.keywords({ id: k.id });
        }}
      />
    </Box>
  );
};

export default KeywordsPage;
