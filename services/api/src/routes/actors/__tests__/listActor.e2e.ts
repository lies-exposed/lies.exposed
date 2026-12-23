import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { type Actor } from "@liexp/io/lib/http/Actor.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import * as tests from "@liexp/test";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { MediaArb } from "@liexp/test/lib/arbitrary/Media.arbitrary.js";
import { describe, test, expect, beforeAll } from "vitest";
import { GetAppTest, type AppTest } from "../../../../test/AppTest.js";
import { getUserAuthorization } from "../../../../test/utils/jwt.utils.js";

describe("List Actor", () => {
  let Test: AppTest, authorizationToken: string, actors: Actor[];
  const avatars = tests.fc.sample(MediaArb, 100);

  beforeAll(async () => {
    Test = await GetAppTest();
    authorizationToken = getUserAuthorization(Test.ctx);

    actors = avatars.flatMap((avatar) =>
      tests.fc.sample(ActorArb, 1).map((a) => ({ ...a, avatar })),
    );

    await throwTE(
      Test.ctx.db.save(
        ActorEntity,
        actors.map((a) => ({
          ...a,
          memberIn: [],
          bornOn: undefined,
          diedOn: undefined,
          death: undefined,
          avatar: a.avatar,
          nationalities: [],
        })),
      ),
    );
  });

  test("Should return actors", async () => {
    const response = await Test.req
      .get("/v1/actors")
      .set("Authorization", authorizationToken);

    expect(response.status).toEqual(200);
    expect(response.body.data).toHaveLength(20);
    expect(response.body.total).toBeGreaterThanOrEqual(100);
  });

  test("Should accept plain-string filter values", async () => {
    const response = await Test.req
      .get(
        "/v1/actors?q=https:///publilc/actors/b53c56b1-c91a-44dd-91eb-f02d117438f7/ec9b6e60-457a-4b6c-b213-6a440e619967.jpg&_sort=createdAt",
      )
      .set("Authorization", authorizationToken);

    expect(response.status).toEqual(200);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(typeof response.body.total).toBe("number");
  });

  test("Should return a clean 400 validation error for an invalid plain-string filter", async () => {
    const response = await Test.req
      .get(
        "/v1/actors?ids=https:///publilc/actors/b53c56b1-c91a-44dd-91eb-f02d117438f7/ec9b6e60-457a-4b6c-b213-6a440e619967.jpg",
      )
      .set("Authorization", authorizationToken);

    expect(response.status).toEqual(400);
    expect(response.body.name).toEqual("APIError");
    expect(response.body.message).toEqual("Endpoint validation failed");
  });

  test("Should return a clean 400 validation error for an invalid plain-string sort", async () => {
    const response = await Test.req
      .get("/v1/actors?_sort=https:///publilc/actors/x/y.jpg")
      .set("Authorization", authorizationToken);

    expect(response.status).toEqual(400);
    expect(response.body.name).toEqual("APIError");
    expect(response.body.message).toEqual("Endpoint validation failed");
  });
});
