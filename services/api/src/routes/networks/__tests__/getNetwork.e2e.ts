import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { toActorEntity } from "@liexp/backend/lib/test/utils/entities/index.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { UncategorizedArb } from "@liexp/test/lib/arbitrary/events/Uncategorized.arbitrary.js";
import { fc } from "@liexp/test/lib/index.js";
import { beforeAll, describe, expect, test } from "vitest";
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

const actor = fc.sample(ActorArb, 1)[0];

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
      actors: [actor.id],
      groups: [],
      groupsMembers: [],
    },
  }));

const formatDate = (date: Date): string => date.toISOString().slice(0, 10);

const fixtureIds = new Set(events.map((e) => e.id));

const expectedIds = (dates: readonly string[]): readonly string[] =>
  events
    .filter((e) => dates.includes(formatDate(e.date)))
    .map((e) => e.id)
    .sort();

describe("GET /networks/:type", () => {
  let Test: AppTest, authorizationToken: string;

  const getNetwork = async (query: Record<string, string>) => {
    const response = await Test.req
      .get("/v1/networks/actors")
      .query(query)
      .set("Authorization", authorizationToken);

    expect(response.status).toEqual(200);

    return (response.body.data.events as { id: string }[])
      .map((e) => e.id)
      .filter((id) => fixtureIds.has(id))
      .sort();
  };

  beforeAll(async () => {
    Test = await GetAppTest();
    authorizationToken = getUserAuthorization(Test.ctx);

    await throwTE(
      Test.ctx.db.save(
        ActorEntity,
        [{ ...actor, memberIn: [] }].map(toActorEntity),
      ),
    );
    await throwTE(Test.ctx.db.save(EventV2Entity, events));
  });

  test("Returns every event when no date range is given", async () => {
    expect(await getNetwork({})).toEqual(expectedIds(EVENT_DATES));
  }, 30_000);

  test("Excludes events outside the requested range", async () => {
    expect(
      await getNetwork({
        startDate: "2022-01-01",
        endDate: "2023-12-31",
      }),
    ).toEqual(expectedIds(["2022-05-20", "2023-07-04"]));
  }, 30_000);

  test("Applies only startDate when endDate is omitted", async () => {
    expect(await getNetwork({ startDate: "2023-01-01" })).toEqual(
      expectedIds(["2023-07-04", "2024-09-12", "2025-11-30"]),
    );
  }, 30_000);

  test("Applies only endDate when startDate is omitted", async () => {
    expect(await getNetwork({ endDate: "2022-12-31" })).toEqual(
      expectedIds(["2020-01-15", "2021-03-10", "2022-05-20"]),
    );
  }, 30_000);
});
