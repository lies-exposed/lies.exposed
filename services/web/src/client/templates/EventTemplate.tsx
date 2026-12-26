import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { EventType } from "@liexp/io/lib/http/Events/index.js";
import { DetailPageSkeleton } from "@liexp/ui/lib/components/Common/DetailPageSkeleton.js";
import QueriesRenderer from "@liexp/ui/lib/components/QueriesRenderer.js";
import { EventTemplateUI } from "@liexp/ui/lib/templates/EventTemplate.js";
import { useRouteQuery } from "@liexp/ui/lib/utils/history.utils.js";
import type * as React from "react";
import { useNavigateToResource } from "../utils/location.utils.js";

const EventTemplate: React.FC<{ eventId: UUID }> = ({ eventId }) => {
  const navigateTo = useNavigateToResource();
  const { tab: _tab = "0", ...query } = useRouteQuery() as Record<
    string,
    string | string[]
  >;
  const tab =
    typeof _tab === "string"
      ? parseInt(_tab, 10)
      : _tab != null
        ? parseInt(String(_tab[0]), 10)
        : 0;
  const filters = {
    actors: query.actors ?? [],
    groups: query.groups ?? [],
    keywords: query.keywords ?? [],
    eventType: query.eventType ?? EventType.members.map((v) => v.literals[0]),
  } as unknown as Parameters<typeof EventTemplateUI>[0]["filters"];

  return (
    <QueriesRenderer
      loader={<DetailPageSkeleton label="Loading event" />}
      queries={(Q) => ({
        event: Q.Event.get.useQuery({ id: eventId }),
      })}
      render={({ event: { data: event } }) => {
        return (
          <EventTemplateUI
            filters={filters}
            event={event}
            tab={tab}
            onTabChange={(tab) => {
              navigateTo.events({ id: event.id }, { tab });
            }}
            onDateClick={() => {}}
            onActorClick={(a) => {
              navigateTo.actors({ id: a.id }, { tab: 0 });
            }}
            onGroupClick={(a) => {
              navigateTo.groups({ id: a.id }, { tab: 0 });
            }}
            onAreaClick={(a) => {
              navigateTo.areas({ id: a.id }, { tab: 0 });
            }}
            onKeywordClick={(a) => {
              navigateTo.keywords({ id: a.id }, { tab: 0 });
            }}
            onLinkClick={(l) => {
              navigateTo.links({ id: l.id }, { tab: 0 });
            }}
            onMediaClick={(m) => {
              navigateTo.media({ id: m.id }, { tab: 0 });
            }}
            onGroupMemberClick={(g) => {
              navigateTo.actors({ id: g.actor.id }, { tab: 0 });
            }}
            onEventClick={(e) => {
              navigateTo.events({ id: e.id }, { tab: 0 });
            }}
          />
        );
      }}
    />
  );
};

export default EventTemplate;
