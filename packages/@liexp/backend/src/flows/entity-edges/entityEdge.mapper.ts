import { type ActorRelationType } from "@liexp/io/lib/http/ActorRelation.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { EVENT_TYPES } from "@liexp/io/lib/http/Events/EventType.js";
import type * as Events from "@liexp/io/lib/http/Events/index.js";
import { type ActorRelationEntity } from "../../entities/ActorRelation.entity.js";
import {
  type EDGE_SOURCE_KINDS,
  type EntityEdgeEndpointType,
  type EntityEdgeKind,
} from "../../entities/EntityEdge.entity.js";
import { type EventV2Entity } from "../../entities/Event.v2.entity.js";
import { type GroupMemberEntity } from "../../entities/GroupMember.entity.js";

export type EntityEdgeSourceKind = (typeof EDGE_SOURCE_KINDS)[number];

/** An edge before the originating source record is stamped onto it. */
export type EntityEdgeDraftFields = Omit<
  EntityEdgeDraft,
  "sourceKind" | "sourceRecordId"
>;

export interface EntityEdgeDraft {
  /** The kind of source record the edge was derived from. */
  sourceKind: EntityEdgeSourceKind;
  /** The id of the source record the edge was derived from. */
  sourceRecordId: UUID;
  sourceId: UUID;
  sourceType: EntityEdgeEndpointType;
  targetId: UUID;
  targetType: EntityEdgeEndpointType;
  kind: EntityEdgeKind;
  validFrom: Date;
  validTo: Date | null;
  eventId: UUID | null;
  /** Reserved for future use; the mapper currently writes a constant 1. */
  weight: number;
  isDraft: boolean;
}

export interface EntityEdgeSource {
  kind: EntityEdgeSourceKind;
  id: string;
}

export interface EntityEdgeEndpoint {
  id: UUID;
  type: EntityEdgeEndpointType;
}

const endpoint = (
  id: string,
  type: EntityEdgeEndpointType,
): EntityEdgeEndpoint => ({ id: id as UUID, type });

const ENDPOINT_TYPE_BY_ENTITY_TYPE: Record<string, EntityEdgeEndpointType> = {
  Actor: "actor",
  Group: "group",
  Area: "area",
};

const refEndpoint = (
  ref: unknown,
  fallback: EntityEdgeEndpointType,
): EntityEdgeEndpoint | undefined => {
  const id = toId(ref);

  if (id === undefined) {
    return undefined;
  }

  const type =
    typeof ref === "object" && ref !== null && "type" in ref
      ? (ENDPOINT_TYPE_BY_ENTITY_TYPE[(ref as { type: string }).type] ??
        fallback)
      : fallback;

  return endpoint(id, type);
};

const toId = (value: unknown): UUID | undefined => {
  if (typeof value === "string") {
    return value as UUID;
  }
  if (value !== null && typeof value === "object" && "id" in value) {
    const { id } = value;
    return typeof id === "string" ? (id as UUID) : undefined;
  }
  return undefined;
};

const ids = (value: unknown): UUID[] =>
  (Array.isArray(value) ? value : [value])
    .map((v) => toId(v))
    .filter((v): v is UUID => v !== undefined);

const uniqueEndpoints = (
  endpoints: EntityEdgeEndpoint[],
): EntityEdgeEndpoint[] =>
  endpoints.filter(
    (e, idx, arr) =>
      arr.findIndex((o) => o.id === e.id && o.type === e.type) === idx,
  );

const edge = (
  source: EntityEdgeEndpoint,
  target: EntityEdgeEndpoint,
  kind: EntityEdgeKind,
  validFrom: Date,
  validTo: Date | null,
  eventId: UUID | null,
  isDraft: boolean,
): EntityEdgeDraftFields => ({
  sourceId: source.id,
  sourceType: source.type,
  targetId: target.id,
  targetType: target.type,
  kind,
  validFrom,
  validTo,
  eventId,
  weight: 1,
  isDraft,
});

const withOrigin = (
  source: EntityEdgeSource,
  drafts: EntityEdgeDraftFields[],
): EntityEdgeDraft[] =>
  drafts.map((draft) => ({
    ...draft,
    sourceKind: source.kind,
    sourceRecordId: source.id as UUID,
  }));

const pairwise = (
  endpoints: EntityEdgeEndpoint[],
  kind: EntityEdgeKind,
  validFrom: Date,
  validTo: Date | null,
  eventId: UUID | null,
  isDraft: boolean,
): EntityEdgeDraftFields[] => {
  const edges: EntityEdgeDraftFields[] = [];

  for (let i = 0; i < endpoints.length; i++) {
    for (let j = i + 1; j < endpoints.length; j++) {
      edges.push(
        edge(
          endpoints[i],
          endpoints[j],
          kind,
          validFrom,
          validTo,
          eventId,
          isDraft,
        ),
      );
    }
  }

  return edges;
};

type BookPayload = Extract<Events.Event, { type: "Book" }>["payload"];
type QuotePayload = Extract<Events.Event, { type: "Quote" }>["payload"];
type DeathPayload = Extract<Events.Event, { type: "Death" }>["payload"];
type TransactionPayload = Extract<
  Events.Event,
  { type: "Transaction" }
>["payload"];
type PatentPayload = Extract<Events.Event, { type: "Patent" }>["payload"];
type DocumentaryPayload = Extract<
  Events.Event,
  { type: "Documentary" }
>["payload"];
type ScientificStudyPayload = Extract<
  Events.Event,
  { type: "ScientificStudy" }
>["payload"];
type UncategorizedPayload = Extract<
  Events.Event,
  { type: "Uncategorized" }
>["payload"];

interface EventEndpoints {
  actors: string[];
  groups: string[];
  groupsMembers: string[];
}

const eventEndpoints = (event: EventV2Entity): EventEndpoints => {
  switch (event.type) {
    case EVENT_TYPES.BOOK: {
      const payload = event.payload as BookPayload;
      return {
        actors: ids(payload.authors.filter((a) => a.type === "Actor")),
        groups: ids(payload.authors.filter((a) => a.type === "Group")),
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.QUOTE: {
      const payload = event.payload as QuotePayload;
      return {
        actors: ids(payload.actor),
        groups: ids(payload.subject?.type === "Group" ? payload.subject : []),
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.DEATH: {
      const payload = event.payload as DeathPayload;
      return {
        actors: ids(payload.victim),
        groups: [],
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.TRANSACTION: {
      const payload = event.payload as TransactionPayload;
      return {
        actors: ids(payload.from.type === "Actor" ? payload.from : []),
        groups: ids(
          [payload.from, payload.to].filter((s) => s.type === "Group"),
        ),
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.PATENT: {
      const payload = event.payload as PatentPayload;
      return {
        actors: ids(payload.owners.actors),
        groups: ids(payload.owners.groups),
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.DOCUMENTARY: {
      const payload = event.payload as DocumentaryPayload;
      return {
        actors: ids([...payload.authors.actors, ...payload.subjects.actors]),
        groups: ids([...payload.authors.groups, ...payload.subjects.groups]),
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.SCIENTIFIC_STUDY: {
      const payload = event.payload as ScientificStudyPayload;
      return {
        actors: ids(payload.authors),
        groups: ids(payload.publisher),
        groupsMembers: [],
      };
    }
    case EVENT_TYPES.UNCATEGORIZED:
    default: {
      const payload = event.payload as UncategorizedPayload;
      return {
        actors: ids(payload.actors),
        groups: ids(payload.groups),
        groupsMembers: ids(payload.groupsMembers),
      };
    }
  }
};

const eventInterval = (
  event: EventV2Entity,
): { validFrom: Date; validTo: Date | null } => {
  const validFrom = event.date ?? new Date(0);

  if (event.type !== EVENT_TYPES.UNCATEGORIZED) {
    return { validFrom, validTo: validFrom };
  }

  const payload = event.payload as UncategorizedPayload;
  const endDate = payload?.endDate;

  return { validFrom, validTo: endDate ? new Date(endDate) : validFrom };
};

const publisherId = (event: EventV2Entity): string[] => {
  switch (event.type) {
    case EVENT_TYPES.BOOK: {
      const payload = event.payload as BookPayload;
      return ids(payload.publisher);
    }
    case EVENT_TYPES.SCIENTIFIC_STUDY: {
      const payload = event.payload as ScientificStudyPayload;
      return ids(payload.publisher);
    }
    default:
      return [];
  }
};

export const mapEventEdges = (event: EventV2Entity): EntityEdgeDraft[] => {
  const { actors, groups, groupsMembers } = eventEndpoints(event);
  const { validFrom, validTo } = eventInterval(event);
  const eventId = toId(event.id) ?? null;
  const isDraft = event.draft === true;

  const endpoints = uniqueEndpoints([
    ...actors.map((id) => endpoint(id, "actor")),
    ...groups.map((id) => endpoint(id, "group")),
    ...groupsMembers.map((id) => endpoint(id, "group_member")),
  ]);

  if (endpoints.length === 0) {
    return [];
  }

  let edges: EntityEdgeDraftFields[];

  switch (event.type) {
    case EVENT_TYPES.TRANSACTION: {
      const payload = event.payload as TransactionPayload;
      const from = endpoints.find((e) => e.id === toId(payload.from));
      const to = endpoints.find((e) => e.id === toId(payload.to));

      edges =
        from && to
          ? [
              edge(
                from,
                to,
                "transaction",
                validFrom,
                validTo,
                eventId,
                isDraft,
              ),
            ]
          : pairwise(
              endpoints,
              "co_occurrence",
              validFrom,
              validTo,
              eventId,
              isDraft,
            );
      break;
    }
    case EVENT_TYPES.BOOK:
    case EVENT_TYPES.SCIENTIFIC_STUDY: {
      const payload = event.payload as BookPayload | ScientificStudyPayload;
      const authorEndpoints = uniqueEndpoints(
        ids(payload.authors).map((id) => endpoint(id, "actor")),
      );
      const publisherEndpoints = ids(publisherId(event)).map((id) =>
        endpoint(id, "group"),
      );

      edges =
        authorEndpoints.length > 0 && publisherEndpoints.length > 0
          ? authorEndpoints.flatMap((author) =>
              publisherEndpoints.map((publisher) =>
                edge(
                  author,
                  publisher,
                  "authorship",
                  validFrom,
                  validTo,
                  eventId,
                  isDraft,
                ),
              ),
            )
          : pairwise(
              endpoints,
              "co_occurrence",
              validFrom,
              validTo,
              eventId,
              isDraft,
            );
      break;
    }
    case EVENT_TYPES.QUOTE: {
      const payload = event.payload as QuotePayload;
      const speaker = refEndpoint(payload.actor, "actor");
      const subject = refEndpoint(payload.subject, "actor");

      edges =
        speaker && subject
          ? [
              edge(
                speaker,
                subject,
                "quote",
                validFrom,
                validTo,
                eventId,
                isDraft,
              ),
            ]
          : pairwise(
              endpoints,
              "co_occurrence",
              validFrom,
              validTo,
              eventId,
              isDraft,
            );
      break;
    }
    case EVENT_TYPES.DEATH: {
      const payload = event.payload as DeathPayload;
      const location = ids(payload.location);
      const victim =
        actors.length > 0 ? endpoint(actors[0], "actor") : undefined;

      edges = victim
        ? [
            edge(
              victim,
              location.length > 0
                ? endpoint(location[0], "area")
                : endpoint(victim.id, "actor"),
              "death",
              validFrom,
              validTo,
              eventId,
              isDraft,
            ),
          ]
        : [];
      break;
    }
    default: {
      edges = pairwise(
        endpoints,
        "co_occurrence",
        validFrom,
        validTo,
        eventId,
        isDraft,
      );
      break;
    }
  }

  return withOrigin({ kind: "event", id: event.id }, [
    ...edges,
    ...keywordEdgesFor(event, endpoints),
  ]);
};

const keywordEdgesFor = (
  event: EventV2Entity,
  endpoints: EntityEdgeEndpoint[],
): EntityEdgeDraftFields[] => {
  const keywords = ids(event.keywords);
  const { validFrom, validTo } = eventInterval(event);

  if (keywords.length === 0 || endpoints.length === 0) {
    return [];
  }

  return keywords.flatMap((keywordId) =>
    endpoints.map((entity) =>
      edge(
        entity,
        endpoint(keywordId, "keyword"),
        "keyword",
        validFrom,
        validTo,
        toId(event.id) ?? null,
        event.draft === true,
      ),
    ),
  );
};

export const mapGroupMemberEdges = (
  member: GroupMemberEntity,
  fallbackDate?: Date,
): EntityEdgeDraft[] => {
  const actorId = toId(member.actor);
  const groupId = toId(member.group);

  if (!actorId || !groupId) {
    return [];
  }

  const validFrom =
    member.startDate ?? fallbackDate ?? member.createdAt ?? new Date(0);

  return withOrigin({ kind: "group_member", id: member.id }, [
    edge(
      endpoint(actorId, "actor"),
      endpoint(groupId, "group"),
      "membership",
      validFrom,
      member.endDate ?? null,
      null,
      false,
    ),
  ]);
};

export const mapActorRelationEdges = (
  relation: ActorRelationEntity,
  _fallbackDate?: Date,
): EntityEdgeDraft[] => {
  const actorId = toId(relation.actor);
  const relatedActorId = toId(relation.relatedActor);

  if (!actorId || !relatedActorId) {
    return [];
  }

  return withOrigin({ kind: "actor_relation", id: relation.id }, [
    edge(
      endpoint(actorId, "actor"),
      endpoint(relatedActorId, "actor"),
      familyKind(relation.type),
      relation.startDate ?? relation.createdAt ?? new Date(0),
      relation.endDate ?? null,
      null,
      false,
    ),
  ]);
};

/**
 * Every {@link ActorRelationType} intentionally collapses to the single
 * `family` edge kind: the temporal edge model only distinguishes that the two
 * endpoints are family-related, while the finer-grained relation type
 * (PARENT_CHILD / SPOUSE / PARTNER) stays on the source `ActorRelationEntity`.
 */
const familyKind = (_type: ActorRelationType): EntityEdgeKind => "family";

export const mapEntityEdgeSource = (
  source: EntityEdgeSource,
  record: EventV2Entity | GroupMemberEntity | ActorRelationEntity,
): EntityEdgeDraft[] => {
  switch (source.kind) {
    case "event":
      return mapEventEdges(record as EventV2Entity);
    case "group_member":
      return mapGroupMemberEdges(record as GroupMemberEntity);
    case "actor_relation":
      return mapActorRelationEdges(record as ActorRelationEntity);
  }
};
