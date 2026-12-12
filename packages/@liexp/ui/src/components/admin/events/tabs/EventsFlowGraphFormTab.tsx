import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { type Event } from "@liexp/io/lib/http/Events/index.js";
import { type FlowGraphType } from "@liexp/io/lib/http/graphs/FlowGraph.js";
import { type Network } from "@liexp/io/lib/http/index.js";
import { toGetNetworkQuery } from "@liexp/shared/lib/helpers/event/event.helper.js";
import { getRelationIds } from "@liexp/shared/lib/helpers/event/getEventRelationIds.js";
import type * as React from "react";
import { EventsFlowGraphBox } from "../../../../containers/graphs/EventsFlowGraphBox.js";
import { useDataProvider } from "../../../../hooks/useDataProvider.js";
import { Grid } from "../../../mui/index.js";
import {
  Button,
  LoadingIndicator,
  useRecordContext,
  useRefresh,
} from "../../react-admin.js";

export const EventsFlowGraphFormTab: React.FC<{ type: FlowGraphType }> = ({
  type,
}) => {
  const record = useRecordContext();
  const refresh = useRefresh();
  const apiProvider = useDataProvider();

  const handleRegenerateFlow = (): void => {
    void apiProvider
      .put(`graphs/flows/${type}/${id}`, { regenerate: true })
      .then(() => {
        refresh();
      });
  };

  if (!record?.id) {
    return <LoadingIndicator />;
  }

  const id = String(record.id) as UUID;

  const query: Network.GetNetworkQuerySerialized =
    type === "events"
      ? toGetNetworkQuery(getRelationIds(record as Event))
      : {
          ids: null,
          keywords: type === "keywords" ? [id] : null,
          groups: type === "groups" ? [id] : null,
          actors: type === "actors" ? [id] : null,
          relations: ["actors", "groups", "keywords"],
          startDate: null,
          endDate: null,
          emptyRelations: null,
        };

  return (
    <Grid container width={"100%"}>
      <Grid size={{ md: 10 }}>
        <EventsFlowGraphBox
          type={type}
          id={id}
          query={query}
          onEventClick={() => {}}
        />
      </Grid>
      <Grid size={{ md: 2 }}>
        <Button
          variant="contained"
          label="Regenerate"
          onClick={handleRegenerateFlow}
        />
      </Grid>
    </Grid>
  );
};
