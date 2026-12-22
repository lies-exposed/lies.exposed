import { StoryEntity } from "@liexp/backend/lib/entities/Story.entity.js";
import { saveUser } from "@liexp/backend/lib/test/utils/user.utils.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { beforeAll, describe, expect, test } from "vitest";
import { GetAppTest, type AppTest } from "../../../../test/AppTest.js";
import { loginUser } from "../../../../test/utils/user.utils.js";

describe("Read Story draft visibility", () => {
  let Test: AppTest;
  let admin: string;
  let author: string;
  let otherUser: string;
  let authorId: string;

  const published = uuid();
  const draft = uuid();
  const deletedPublished = uuid();
  const ids = [published, draft, deletedPublished];
  const draftPath = `draft-${draft}`;

  const idsOf = (body: { data: { id: string }[] }) =>
    body.data.map((s) => s.id).filter((id) => ids.some((i) => i === id));

  const list = async (query: Record<string, string>, token?: string) => {
    const req = Test.req.get("/v1/stories").query({ _end: "100", ...query });
    const response = await (token ? req.set("Authorization", token) : req);
    expect(response.status).toBe(200);
    return response.body;
  };

  const get = (id: string, token?: string) => {
    const req = Test.req.get(`/v1/stories/${id}`);
    return token ? req.set("Authorization", token) : req;
  };

  beforeAll(async () => {
    Test = await GetAppTest();

    const login = async (user: Awaited<ReturnType<typeof saveUser>>) =>
      (await loginUser(Test)(user)).authorization;

    const authorUser = await saveUser(Test.ctx, ["event-suggestion:create"]);
    authorId = authorUser.id;
    author = await login(authorUser);
    otherUser = await login(
      await saveUser(Test.ctx, ["event-suggestion:create"]),
    );
    admin = await login(await saveUser(Test.ctx, ["admin:read"]));

    const story = (id: typeof published, path: string, isDraft: boolean) => ({
      id,
      title: path,
      path,
      draft: isDraft,
      date: new Date(),
      body: [],
      creator: { id: authorUser.id },
      keywords: [],
      actors: [],
      groups: [],
      media: [],
      events: [],
      links: [],
    });

    await throwTE(
      Test.ctx.db.save(StoryEntity, [
        story(published, `published-${published}`, false),
        story(draft, draftPath, true),
        story(deletedPublished, `deleted-${deletedPublished}`, false),
      ]),
    );
    await throwTE(Test.ctx.db.softDelete(StoryEntity, [deletedPublished]));
  });

  test.each([
    ["no filter", {}],
    ["draft=true", { draft: "true" }],
    ["withDeleted=true", { withDeleted: "true" }],
  ])("anonymous list with %s never returns drafts", async (_, query) => {
    const body = await list(query);

    expect(body.data.filter((s: { draft: boolean }) => s.draft)).toEqual([]);
    expect(idsOf(body)).not.toContain(deletedPublished);
    expect(body.total).toBe(body.data.length);
  });

  test("anonymous list returns published stories", async () => {
    expect(idsOf(await list({}))).toEqual([published]);
  });

  test("anonymous lookup by path or creator does not return a draft", async () => {
    expect((await list({ path: draftPath })).data).toEqual([]);
    expect(idsOf(await list({ creator: authorId }))).toEqual([published]);
  });

  test("anonymous get by id returns 404 for a draft", async () => {
    expect((await get(draft)).status).toBe(404);
    expect((await get(published)).status).toBe(200);
  });

  test("an invalid token is treated as anonymous", async () => {
    expect((await get(draft, "Bearer nope")).status).toBe(404);
    expect((await list({ path: draftPath }, "Bearer nope")).data).toEqual([]);
  });

  test("another user cannot read the draft", async () => {
    expect((await get(draft, otherUser)).status).toBe(404);
    expect((await get(deletedPublished, otherUser)).status).toBe(404);
    expect(idsOf(await list({}, otherUser))).toEqual([published]);
    expect((await list({ draft: "true" }, otherUser)).data).toEqual([]);
    expect(
      idsOf(await list({ creator: authorId, withDeleted: "true" }, otherUser)),
    ).toEqual([published]);
  });

  test("the author reads their own draft", async () => {
    expect((await get(draft, author)).status).toBe(200);
    expect(idsOf(await list({ path: draftPath }, author))).toEqual([draft]);
    expect(idsOf(await list({ draft: "true" }, author))).toEqual([draft]);
  });

  test("an admin reads every draft", async () => {
    expect((await get(draft, admin)).status).toBe(200);
    expect(idsOf(await list({ draft: "true" }, admin))).toEqual([draft]);
    expect(idsOf(await list({ withDeleted: "true" }, admin))).toHaveLength(3);
  });
});
