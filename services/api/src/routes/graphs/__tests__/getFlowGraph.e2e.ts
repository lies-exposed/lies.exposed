import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { toActorEntity } from "@liexp/backend/lib/test/utils/entities/index.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { UncategorizedArb } from "@liexp/test/lib/arbitrary/events/Uncategorized.arbitrary.js";
import { fc } from "@liexp/test/lib/index.js";
import { beforeAll, describe, expect, test, vi } from "vitest";
import { GetAppTest, type AppTest } from "../../../../test/AppTest.js";
import { getUserAuthorization } from "../../../../test/utils/jwt.utils.js";

const EVENT_DATES = [
  "2020-01-15",
  "2021-03-10",
  "2022-05-20",
  "2023-07-04",
  "2024-09-12",
  "2025-11-30",
];

const actors = fc.sample(ActorArb, EVENT_DATES.length);

const events = fc
  .sample(UncategorizedArb, EVENT_DATES.length)
  .map((event, index) => ({
    ...event,
    date: new Date(EVENT_DATES[index]),
    draft: false,
    media: [],
    links: [],
    keywords: [],
    socialPosts: [],
    payload: {
      ...event.payload,
      actors: [actors[index].id],
      groups: [],
      groupsMembers: [],
    },
  }));

describe("GET /graphs/flows/:type/:id", () => {
  let Test: AppTest, authorizationToken: string;

  const getFlowGraph = async (
    id: UUID,
    query: Record<string, string>,
  ): Promise<readonly string[]> => {
    const response = await Test.req
      .get(`/v1/graphs/flows/actors/${id}`)
      .query(query)
      .set("Authorization", authorizationToken);

    expect(response.status).toEqual(200);

    return (response.body.data.events as { id: string }[])
      .map((e) => e.id)
      .sort();
  };

  beforeAll(async () => {
    vi.setConfig({ testTimeout: 30_000 });
    Test = await GetAppTest();
    authorizationToken = getUserAuthorization(Test.ctx);

    await throwTE(
      Test.ctx.db.save(
        ActorEntity,
        actors.map((a) => ({ ...a, memberIn: [] })).map(toActorEntity),
      ),
    );
    await throwTE(Test.ctx.db.save(EventV2Entity, events));
  });

  test("Returns every event for the actor when no date range is given", async () => {
    expect(await getFlowGraph(actors[0].id, {})).toEqual(
      events.map((e) => e.id).sort(),
    );
  });

  test("Excludes events outside the requested range", async () => {
    expect(
      await getFlowGraph(actors[1].id, {
        startDate: "2022-01-01",
        endDate: "2023-12-31",
      }),
    ).toEqual([events[2].id, events[3].id].sort());
  });

  test("Applies only startDate when endDate is omitted", async () => {
    expect(
      await getFlowGraph(actors[2].id, { startDate: "2023-01-01" }),
    ).toEqual([events[3].id, events[4].id, events[5].id].sort());
  });
});
