import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import {
  type EntityEdgeEndpointType,
  EntityEdgeEntity,
  type EntityEdgeKind,
} from "@liexp/backend/lib/entities/EntityEdge.entity.js";
import { KeywordEntity } from "@liexp/backend/lib/entities/Keyword.entity.js";
import { toActorEntity } from "@liexp/backend/lib/test/utils/entities/index.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { type UUID } from "@liexp/io/lib/http/Common/index.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { fc } from "@liexp/test/lib/index.js";
import { beforeAll, describe, expect, test } from "vitest";
import { GetAppTest, type AppTest } from "../../../../test/AppTest.js";
import { getUserAuthorization } from "../../../../test/utils/jwt.utils.js";

interface TemporalNode {
  id: string;
  type: string;
  label: string;
  lifespan: [string | null, string | null];
}

interface TemporalEdgeBucket {
  t: string;
  weight: number;
  eventIds: string[];
}

interface TemporalEdge {
  source: string;
  target: string;
  kind: string;
  directed: boolean;
  buckets: TemporalEdgeBucket[];
}

interface TemporalNetwork {
  nodes: TemporalNode[];
  edges: TemporalEdge[];
  domain: { from: string | null; to: string | null };
}

const actors = fc.sample(ActorArb, 4);
const [actorA, actorB, actorC, actorD] = actors.map((actor) => actor.id);
const keywordId = uuid();
const keywordTag = "climate";
const eventId = uuid();

const edge = (
  sourceId: UUID,
  targetId: UUID,
  targetType: EntityEdgeEndpointType,
  kind: EntityEdgeKind,
  validFrom: string,
  validTo: string | null,
  overrides: Partial<EntityEdgeEntity> = {},
): EntityEdgeEntity => ({
  id: uuid(),
  sourceKind: "event",
  sourceRecordId: uuid(),
  sourceId,
  sourceType: "actor",
  targetId,
  targetType,
  kind,
  validFrom: new Date(validFrom),
  validTo: validTo == null ? null : new Date(validTo),
  eventId: null,
  weight: 1,
  isDraft: false,
  deletedAt: null,
  createdAt: new Date(validFrom),
  updatedAt: new Date(validFrom),
  ...overrides,
});

const edges: EntityEdgeEntity[] = [
  edge(actorA, actorB, "actor", "co_occurrence", "2024-01-10", null),
  edge(actorB, actorC, "actor", "membership", "2023-06-01", null),
  edge(actorC, actorD, "actor", "family", "2025-02-01", "2025-02-28", {
    isDraft: true,
    weight: 2.5,
  }),
  edge(actorA, keywordId, "keyword", "keyword", "2024-03-01", "2024-03-31", {
    eventId,
  }),
];

const byId = (nodes: readonly TemporalNode[], id: string): TemporalNode => {
  const node = nodes.find((candidate) => candidate.id === id);
  expect(node).toBeDefined();
  return node!;
};

describe("GET /networks/temporal", () => {
  let Test: AppTest;
  let authorizationToken: string;

  const get = async (
    query: Record<string, unknown>,
    authenticated = true,
  ): Promise<TemporalNetwork> => {
    const request = Test.req.get("/v1/networks/temporal").query(query);
    const response = await (authenticated
      ? request.set("Authorization", authorizationToken)
      : request);

    expect(response.status).toEqual(200);

    return response.body.data as TemporalNetwork;
  };

  beforeAll(async () => {
    Test = await GetAppTest();
    authorizationToken = getUserAuthorization(Test.ctx);

    Test.mocks.redis.get.mockResolvedValue(null);
    Test.mocks.redis.set.mockResolvedValue("OK");

    await throwTE(
      Test.ctx.db.save(
        ActorEntity,
        actors.map((actor) => toActorEntity(actor)),
      ),
    );
    await throwTE(
      Test.ctx.db.save(KeywordEntity, [
        {
          id: keywordId,
          tag: keywordTag,
          color: null,
        },
      ]),
    );
    await throwTE(Test.ctx.db.save(EntityEdgeEntity, edges));
  }, 60_000);

  test("Returns the nodes, edges and domain of every edge", async () => {
    const data = await get({});

    expect(data.nodes.map((node) => `${node.type}:${node.id}`).sort()).toEqual(
      [
        `actor:${actorA}`,
        `actor:${actorB}`,
        `actor:${actorC}`,
        `actor:${actorD}`,
        `keyword:${keywordId}`,
      ].sort(),
    );

    expect(data.nodes.map((node) => node.label).sort()).toEqual(
      [...actors.map((actor) => actor.fullName), keywordTag].sort(),
    );

    expect(data.edges.map((edge) => edge.kind).sort()).toEqual([
      "co_occurrence",
      "family",
      "keyword",
      "membership",
    ]);

    expect(data.domain.from).not.toBeNull();
    expect(data.domain.to).not.toBeNull();
    expect(new Date(data.domain.from!).getTime()).toBeLessThanOrEqual(
      new Date(data.domain.to!).getTime(),
    );
  });

  test("Derives an open ended node lifespan from its edges", async () => {
    const data = await get({});

    expect(byId(data.nodes, actorB).lifespan).toEqual([
      "2023-06-01T00:00:00.000Z",
      null,
    ]);
    expect(byId(data.nodes, actorD).lifespan).toEqual([
      "2025-02-01T00:00:00.000Z",
      "2025-02-28T00:00:00.000Z",
    ]);
  });

  test("Buckets edges by the requested unit inside the requested range", async () => {
    const data = await get({
      bucket: "day",
      from: "2024-01-01",
      to: "2024-01-31",
    });

    const occurrence = data.edges.find((edge) => edge.kind === "co_occurrence");

    expect(occurrence).toBeDefined();
    expect(occurrence?.buckets).toHaveLength(22);

    const times = (occurrence?.buckets ?? []).map((bucket) =>
      new Date(bucket.t).getTime(),
    );
    expect(
      times.every(
        (time, index) => index === 0 || time - times[index - 1] === 86_400_000,
      ),
    ).toBe(true);

    expect(data.domain).toEqual({
      from: "2024-01-01T00:00:00.000Z",
      to: "2024-01-31T00:00:00.000Z",
    });
  });

  test("Marks edges between differing endpoint types as directed", async () => {
    const data = await get({ "kinds[]": ["keyword"] });

    expect(data.edges).toHaveLength(1);
    expect(data.edges[0]).toMatchObject({
      source: actorA,
      target: keywordId,
      kind: "keyword",
      directed: true,
    });
    expect(data.edges[0]?.buckets[0]?.eventIds).toEqual([eventId]);
    expect(byId(data.nodes, keywordId).type).toEqual("keyword");
  });

  test("Keeps only the requested edge kinds", async () => {
    const data = await get({ "kinds[]": ["membership", "family"] });

    expect(data.edges.map((edge) => edge.kind).sort()).toEqual([
      "family",
      "membership",
    ]);
    expect(data.nodes.map((node) => node.id).sort()).toEqual(
      [actorB, actorC, actorD].sort(),
    );
  });

  test("Restricts the network to the requested ids at depth 1", async () => {
    const data = await get({ "ids[]": [actorA] });

    expect(data.edges.map((edge) => edge.kind).sort()).toEqual([
      "co_occurrence",
      "keyword",
    ]);
    expect(data.nodes.map((node) => node.id).sort()).toEqual(
      [actorA, actorB, keywordId].sort(),
    );
  });

  test("Walks further out from the requested ids as depth grows", async () => {
    const data = await get({ "ids[]": [actorA], depth: 2 });

    expect(data.edges.map((edge) => edge.kind).sort()).toEqual([
      "co_occurrence",
      "keyword",
      "membership",
    ]);
    expect(data.nodes.map((node) => node.id).sort()).toEqual(
      [actorA, actorB, actorC, keywordId].sort(),
    );
  });

  test("Hides draft edges from anonymous callers", async () => {
    const anonymous = await get({}, false);
    const admin = await get({});

    expect(anonymous.edges.map((edge) => edge.kind).sort()).toEqual([
      "co_occurrence",
      "keyword",
      "membership",
    ]);
    expect(admin.edges.map((edge) => edge.kind).sort()).toEqual([
      "co_occurrence",
      "family",
      "keyword",
      "membership",
    ]);
  });

  test("Caches the response in redis under a query scoped key", async () => {
    Test.mocks.redis.get.mockReset();
    Test.mocks.redis.set.mockClear();
    Test.mocks.redis.get.mockResolvedValue(null);

    await get({ bucket: "week" });

    expect(Test.mocks.redis.set).toHaveBeenCalledTimes(1);
    expect(
      String(Test.mocks.redis.set.mock.calls[0]?.[0]).startsWith(
        "cache:networks:temporal:",
      ),
    ).toBe(true);

    Test.mocks.redis.get.mockResolvedValue(
      JSON.stringify({
        nodes: [],
        edges: [],
        domain: { from: null, to: null },
      }),
    );

    const cached = await get({ bucket: "week" });

    expect(cached).toEqual({
      nodes: [],
      edges: [],
      domain: { from: null, to: null },
    });
    expect(Test.mocks.redis.set).toHaveBeenCalledTimes(1);
  });

  test("Uses a distinct cache key per query and caller", async () => {
    Test.mocks.redis.get.mockReset();
    Test.mocks.redis.set.mockClear();
    Test.mocks.redis.get.mockResolvedValue(null);

    await get({ bucket: "year" });
    await get({ bucket: "year" }, false);
    await get({ bucket: "year", depth: 3 });

    const keys = Test.mocks.redis.set.mock.calls.map((call) => String(call[0]));

    expect(new Set(keys).size).toEqual(3);
  });
});
