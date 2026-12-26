import { type NonEmptyArray } from "@liexp/core/lib/fp/utils/NonEmptyArray.utils.js";
import { EventType } from "@liexp/io/lib/http/Events/index.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { formatDate } from "@liexp/shared/lib/utils/date.utils.js";
import { ResettableErrorBox } from "@liexp/ui/lib/components/Common/ErrorBox.js";
import { AutocompleteGroupInput } from "@liexp/ui/lib/components/Input/AutocompleteGroupInput.js";
import {
  BrowseListCard,
  BrowseListLayout,
  BrowseListSkeleton,
} from "@liexp/ui/lib/components/home/index.js";
import { Box, Grid, Typography } from "@liexp/ui/lib/components/mui/index.js";
import { PageContentBox } from "@liexp/ui/lib/containers/PageContentBox.js";
import { GroupEventNetworkGraphBox } from "@liexp/ui/lib/containers/graphs/GroupEventNetworkGraphBox.js";
import { useEndpointQueries } from "@liexp/ui/lib/hooks/useEndpointQueriesProvider.js";
import { getHomeTokens, useTheme } from "@liexp/ui/lib/theme/index.js";
import { subYears } from "date-fns";
import type * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";
import { useNavigateToResource } from "../utils/location.utils.js";

const GroupsPage: React.FC<RouteComponentProps> = (_props) => {
  const navigateTo = useNavigateToResource();
  const Queries = useEndpointQueries();
  const groupsQuery = Queries.Group.list.useQuery(
    undefined,
    {
      _sort: "id",
      _order: "ASC",
      _end: "40",
    },
    false,
  );

  const groups = groupsQuery.data?.data;

  return (
    <BrowseListLayout
      title="Groups"
      count={groupsQuery.data?.total ?? groups?.length}
      countNoun="groups"
      loading={groupsQuery.isLoading}
      loader={<BrowseListSkeleton label="Loading groups" />}
      error={
        groupsQuery.isError ? (
          <ResettableErrorBox
            error={groupsQuery.error}
            resetErrorBoundary={() => void groupsQuery.refetch()}
          />
        ) : undefined
      }
      empty={groups?.length === 0}
      emptyMessage="No groups yet."
      intro={<PageContentBox path="groups" />}
      search={
        <AutocompleteGroupInput
          selectedItems={[]}
          onChange={(gg) => {
            if (gg[0]) {
              navigateTo.groups({ id: gg[0].id });
            }
          }}
        />
      }
      footer={
        <GroupNetworkSection groups={groups ?? []} onNavigate={navigateTo} />
      }
    >
      {(groups ?? []).map((g) => (
        <BrowseListCard
          key={g.id}
          name={g.name}
          subtitle={g.username ? `@${g.username}` : undefined}
          avatarSrc={typeof g.avatar === "string" ? g.avatar : null}
          badge={
            g.kind === "Public" || g.kind === "Private" ? g.kind : undefined
          }
          onClick={() => {
            navigateTo.groups({ id: g.id });
          }}
        />
      ))}
    </BrowseListLayout>
  );
};

interface GroupNetworkSectionProps {
  groups: readonly { id: string }[];
  onNavigate: ReturnType<typeof useNavigateToResource>;
}

/** Group event network graph, kept in a surface card (phase 4). */
const GroupNetworkSection: React.FC<GroupNetworkSectionProps> = ({
  groups,
  onNavigate,
}) => {
  const theme = useTheme();
  const t = getHomeTokens(theme);

  return (
    <Box
      component="section"
      aria-label="Group network"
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
      <Grid container style={{ height: 600 }}>
        <Grid size={{ xs: 12 }} style={{ height: "100%" }}>
          <GroupEventNetworkGraphBox
            showRelations={false}
            params={{}}
            count={100}
            relations={[GROUPS.literals[0]]}
            selectedGroupIds={
              groups.map((g) => g.id) as unknown as React.ComponentProps<
                typeof GroupEventNetworkGraphBox
              >["selectedGroupIds"]
            }
            query={{
              eventType: EventType.members.map(
                (t) => t.literals[0],
              ) as unknown as NonEmptyArray<EventType>,
              startDate: formatDate(subYears(new Date(), 2)),
              endDate: formatDate(new Date()),
            }}
            onGroupClick={(g) => {
              onNavigate.groups({ id: g.id });
            }}
            onActorClick={(a) => {
              onNavigate.actors({ id: a.id });
            }}
            onEventClick={(e) => {
              onNavigate.events({ id: e.id });
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default GroupsPage;
