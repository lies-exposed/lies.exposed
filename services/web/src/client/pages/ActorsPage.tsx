import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { ResettableErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import { AutocompleteActorInput } from "@liexp/ui/lib/components/Input/AutocompleteActorInput.js";
import {
  BrowseListCard,
  BrowseListLayout,
  BrowseListSkeleton,
} from "@liexp/ui/lib/components/home/index.js";
import { Box, Grid, Typography } from "@liexp/ui/lib/components/mui/index.js";
import { PageContentBox } from "@liexp/ui/lib/containers/PageContentBox.js";
import { ActorEventNetworkGraphBox } from "@liexp/ui/lib/containers/graphs/ActorEventNetworkGraphBox.js";
import { useEndpointQueries } from "@liexp/ui/lib/hooks/useEndpointQueriesProvider.js";
import { getHomeTokens, useTheme } from "@liexp/ui/lib/theme/index.js";
import { subYears } from "date-fns";
import type * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";
import { useNavigateToResource } from "../utils/location.utils.js";

const ActorsPage: React.FC<RouteComponentProps> = (_props) => {
  const navigateTo = useNavigateToResource();
  const Queries = useEndpointQueries();
  const actorsQuery = Queries.Actor.list.useQuery(undefined, {
    _end: "100",
  });

  const actors = actorsQuery.data?.data;

  return (
    <BrowseListLayout
      title="Actors"
      count={actors?.length}
      countNoun="actors"
      loading={actorsQuery.isLoading}
      loader={<BrowseListSkeleton label="Loading actors" />}
      error={
        actorsQuery.isError ? (
          <ResettableErrorBox
            error={actorsQuery.error}
            resetErrorBoundary={() => void actorsQuery.refetch()}
          />
        ) : undefined
      }
      empty={actors?.length === 0}
      emptyMessage="No actors yet."
      intro={<PageContentBox path="actors" />}
      search={
        <AutocompleteActorInput
          selectedItems={[]}
          onChange={(c) => {
            if (c[0]) {
              navigateTo.actors({ id: c[0].id });
            }
          }}
        />
      }
      footer={
        <ActorNetworkSection actors={actors ?? []} onNavigate={navigateTo} />
      }
    >
      {(actors ?? []).map((a) => (
        <BrowseListCard
          key={a.id}
          name={a.fullName}
          subtitle={a.username ? `@${a.username}` : undefined}
          avatarSrc={a.avatar?.thumbnail ?? a.avatar?.location ?? null}
          onClick={() => {
            navigateTo.actors({ id: a.id });
          }}
        />
      ))}
    </BrowseListLayout>
  );
};

interface ActorNetworkSectionProps {
  actors: readonly { id: string }[];
  onNavigate: ReturnType<typeof useNavigateToResource>;
}

/** Actor event network graph, kept in a surface card (phase 4). */
const ActorNetworkSection: React.FC<ActorNetworkSectionProps> = ({
  actors,
  onNavigate,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label="Actor network"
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
        Network
      </Typography>
      <Grid
        container
        sx={{ height: { xs: 300, sm: 400, md: 600 }, width: "100%" }}
      >
        <Grid size={{ xs: 12 }} style={{ height: "100%" }}>
          <ActorEventNetworkGraphBox
            params={{}}
            showRelations={false}
            count={100}
            relations={[ACTORS.literals[0]]}
            selectedActorIds={
              actors.map((a) => a.id) as unknown as React.ComponentProps<
                typeof ActorEventNetworkGraphBox
              >["selectedActorIds"]
            }
            query={{
              startDate: formatDate(subYears(new Date(), 1)),
              endDate: formatDate(new Date()),
            }}
            onEventClick={(e) => {
              onNavigate.events({ id: e.id }, { tab: 0 });
            }}
            onActorClick={(e) => {
              onNavigate.actors({ id: e.id }, { tab: 0 });
            }}
            onGroupClick={(e) => {
              onNavigate.groups({ id: e.id }, { tab: 0 });
            }}
            onKeywordClick={(e) => {
              onNavigate.keywords({ id: e.id }, { tab: 0 });
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default ActorsPage;
