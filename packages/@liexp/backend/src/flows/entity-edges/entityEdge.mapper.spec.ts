import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { describe, expect, it } from "vitest";
import { type ActorRelationEntity } from "../../entities/ActorRelation.entity.js";
import { type EventV2Entity } from "../../entities/Event.v2.entity.js";
import { type GroupMemberEntity } from "../../entities/GroupMember.entity.js";
import {
  mapActorRelationEdges,
  mapEntityEdgeSource,
  mapEventEdges,
  mapGroupMemberEdges,
  type EntityEdgeSource,
} from "./entityEdge.mapper.js";

const event = <T extends EventV2Entity["type"]>(
  type: T,
  payload: unknown,
  overrides: Partial<EventV2Entity> = {},
): EventV2Entity =>
  ({
    id: uuid(),
    date: new Date("2024-05-01T00:00:00.000Z"),
    type,
    payload,
    draft: false,
    keywords: [],
    ...overrides,
  }) as unknown as EventV2Entity;

describe(mapEventEdges.name, () => {
  it("maps a Transaction event to a directed transaction edge from -> to", () => {
    const from = uuid();
    const to = uuid();

    const edges = mapEventEdges(
      event("Transaction", {
        title: "Sale",
        total: 100,
        currency: "EUR",
        from: { type: "Actor", id: from },
        to: { type: "Group", id: to },
      }),
    );

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({
      sourceId: from,
      sourceType: "actor",
      targetId: to,
      targetType: "group",
      kind: "transaction",
      validFrom: new Date("2024-05-01T00:00:00.000Z"),
      validTo: new Date("2024-05-01T00:00:00.000Z"),
      eventId: edges[0].eventId,
      weight: 1,
      isDraft: false,
    });
  });

  it("maps Book authors to authorship edges towards the publisher", () => {
    const authorA = uuid();
    const authorB = uuid();
    const publisher = uuid();

    const edges = mapEventEdges(
      event("Book", {
        title: "A book",
        media: { pdf: uuid() },
        authors: [
          { type: "Actor", id: authorA },
          { type: "Group", id: authorB },
        ],
        publisher: { type: "Group", id: publisher },
      }),
    );

    expect(edges.map((e) => `${e.sourceId}->${e.targetId}:${e.kind}`)).toEqual([
      `${authorA}->${publisher}:authorship`,
      `${authorB}->${publisher}:authorship`,
    ]);
    expect(
      edges.every(
        (e) =>
          e.validFrom.toISOString() === new Date("2024-05-01").toISOString(),
      ),
    ).toBe(true);
  });

  it("falls back to co_occurrence edges when a Book has no publisher", () => {
    const authorA = uuid();
    const authorB = uuid();

    const edges = mapEventEdges(
      event("Book", {
        title: "A book",
        media: { pdf: uuid() },
        authors: [
          { type: "Actor", id: authorA },
          { type: "Actor", id: authorB },
        ],
      }),
    );

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({ kind: "co_occurrence" });
  });

  it("maps a Quote event to a quote edge from the speaker to the subject", () => {
    const speaker = uuid();
    const subject = uuid();

    const edges = mapEventEdges(
      event("Quote", {
        actor: speaker,
        subject: { type: "Actor", id: subject },
        quote: "hello",
      }),
    );

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({
      sourceId: speaker,
      sourceType: "actor",
      targetId: subject,
      targetType: "actor",
      kind: "quote",
    });
  });

  it("maps a Death event to a death edge towards the location area", () => {
    const victim = uuid();
    const location = uuid();

    const edges = mapEventEdges(event("Death", { victim, location }));

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({
      sourceId: victim,
      sourceType: "actor",
      targetId: location,
      targetType: "area",
      kind: "death",
    });
  });

  it("maps Patent owners to undirected co_occurrence edges", () => {
    const patent = uuid();
    const ownerA = uuid();
    const ownerB = uuid();
    const ownerGroup = uuid();

    const edges = mapEventEdges(
      event(
        "Patent",
        {
          title: "An invention",
          owners: {
            actors: [
              { type: "Actor", id: ownerA },
              { type: "Actor", id: ownerB },
            ],
            groups: [{ type: "Group", id: ownerGroup }],
          },
        },
        { id: patent },
      ),
    );

    expect(edges.map((e) => `${e.sourceId}->${e.targetId}:${e.kind}`)).toEqual([
      `${ownerA}->${ownerB}:co_occurrence`,
      `${ownerA}->${ownerGroup}:co_occurrence`,
      `${ownerB}->${ownerGroup}:co_occurrence`,
    ]);
    expect(
      edges.every(
        (e) =>
          e.sourceKind === "event" &&
          e.sourceRecordId === patent &&
          e.validFrom.toISOString() === new Date("2024-05-01").toISOString() &&
          e.validTo?.toISOString() === new Date("2024-05-01").toISOString(),
      ),
    ).toBe(true);
  });

  it("maps Documentary authors and subjects to co_occurrence edges", () => {
    const author = uuid();
    const subject = uuid();
    const authorGroup = uuid();
    const subjectGroup = uuid();

    const edges = mapEventEdges(
      event("Documentary", {
        title: "A documentary",
        authors: {
          actors: [{ type: "Actor", id: author }],
          groups: [{ type: "Group", id: authorGroup }],
        },
        subjects: {
          actors: [{ type: "Actor", id: subject }],
          groups: [{ type: "Group", id: subjectGroup }],
        },
      }),
    );

    expect(edges).toHaveLength(6);
    expect(edges.every((e) => e.kind === "co_occurrence")).toBe(true);
    expect(
      edges.every((e) => e.sourceKind === "event" && e.eventId !== undefined),
    ).toBe(true);
  });

  it("gives an uncategorized event an interval from payload.endDate", () => {
    const actor = uuid();
    const group = uuid();

    const edges = mapEventEdges(
      event(
        "Uncategorized",
        {
          title: "An event",
          actors: [actor],
          groups: [group],
          groupsMembers: [],
          endDate: new Date("2024-06-01T00:00:00.000Z"),
        },
        { draft: true },
      ),
    );

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({
      kind: "co_occurrence",
      validFrom: new Date("2024-05-01T00:00:00.000Z"),
      validTo: new Date("2024-06-01T00:00:00.000Z"),
      isDraft: true,
    });
  });

  it("emits entity -> keyword edges from the event keywords join", () => {
    const actor = uuid();
    const keyword = uuid();

    const edges = mapEventEdges(
      event(
        "Uncategorized",
        {
          title: "An event",
          actors: [actor],
          groups: [],
          groupsMembers: [],
        },
        { keywords: [keyword] },
      ),
    );

    expect(edges.map((e) => e.kind)).toEqual(["keyword"]);
    expect(edges[0]).toMatchObject({
      sourceId: actor,
      sourceType: "actor",
      targetId: keyword,
      targetType: "keyword",
    });
  });

  it("returns no edges for an event without relations", () => {
    const edges = mapEventEdges(
      event("Uncategorized", {
        title: "Empty",
        actors: [],
        groups: [],
        groupsMembers: [],
      }),
    );

    expect(edges).toEqual([]);
  });
});

describe(mapGroupMemberEdges.name, () => {
  it("maps a group member to a membership edge over its interval", () => {
    const actor = uuid();
    const group = uuid();

    const member = {
      actor: { id: actor },
      group: { id: group },
      startDate: new Date("2023-01-01T00:00:00.000Z"),
      endDate: new Date("2023-12-31T00:00:00.000Z"),
    } as unknown as GroupMemberEntity;

    const edges = mapGroupMemberEdges(member);

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({
      sourceId: actor,
      sourceType: "actor",
      targetId: group,
      targetType: "group",
      kind: "membership",
      validFrom: new Date("2023-01-01T00:00:00.000Z"),
      validTo: new Date("2023-12-31T00:00:00.000Z"),
    });
  });

  it("leaves an open ended membership unbounded", () => {
    const member = {
      actor: { id: uuid() },
      group: { id: uuid() },
      startDate: new Date("2023-01-01T00:00:00.000Z"),
      endDate: null,
    } as unknown as GroupMemberEntity;

    const [edge] = mapGroupMemberEdges(member);

    expect(edge.validTo).toBeNull();
  });
});

describe(mapActorRelationEdges.name, () => {
  it("maps an actor relation to a family edge over its interval", () => {
    const actor = uuid();
    const relatedActor = uuid();

    const relation = {
      type: "PARENT_CHILD",
      actor: { id: actor },
      relatedActor: { id: relatedActor },
      startDate: new Date("2020-01-01T00:00:00.000Z"),
      endDate: new Date("2021-01-01T00:00:00.000Z"),
    } as unknown as ActorRelationEntity;

    const edges = mapActorRelationEdges(relation);

    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({
      sourceId: actor,
      sourceType: "actor",
      targetId: relatedActor,
      targetType: "actor",
      kind: "family",
      validFrom: new Date("2020-01-01T00:00:00.000Z"),
      validTo: new Date("2021-01-01T00:00:00.000Z"),
    });
  });
});

describe(mapEntityEdgeSource.name, () => {
  it("dispatches on the source kind", () => {
    const source: EntityEdgeSource = { kind: "event", id: uuid() };

    expect(
      mapEntityEdgeSource(source, event("Uncategorized", { actors: [] })),
    ).toEqual([]);
  });
});
