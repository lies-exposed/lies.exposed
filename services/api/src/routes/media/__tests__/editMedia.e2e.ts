import { MediaEntity } from "@liexp/backend/lib/entities/Media.entity.js";
import { ExtractMediaExtraPubSub } from "@liexp/backend/lib/pubsub/media/extractMediaExtra.pubSub.js";
import { GenerateThumbnailPubSub } from "@liexp/backend/lib/pubsub/media/generateThumbnail.pubSub.js";
import {
  saveUser,
  type UserTest,
} from "@liexp/backend/lib/test/utils/user.utils.js";
import { uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { ImageType } from "@liexp/io/lib/http/Media/MediaType.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import * as tests from "@liexp/test";
import { MediaArb } from "@liexp/test/lib/arbitrary/Media.arbitrary.js";
import { pipe } from "fp-ts/lib/function.js";
import { beforeAll, beforeEach, describe, expect, test } from "vitest";
import { type AppTest, GetAppTest } from "../../../../test/AppTest.js";
import { loginUser } from "../../../../test/utils/user.utils.js";

const imageExtra = {
  width: 2000,
  height: 1000,
  thumbnailWidth: 2000,
  thumbnailHeight: 1000,
  thumbnails: [],
  needRegenerateThumbnail: true,
};

describe("Edit Media", () => {
  let Test: AppTest, authorization: string;
  const users: UserTest[] = [];

  beforeAll(async () => {
    Test = await GetAppTest();
    const user = await saveUser(Test.ctx, ["admin:edit"]);
    users.push(user);
    ({ authorization } = await loginUser(Test)(user));
  });

  beforeEach(() => {
    Test.mocks.redis.publish.mockClear();
    Test.mocks.redis.publish.mockResolvedValue(1);
  });

  const saveMedia = async () => {
    const id = uuid();
    const [media] = tests.fc.sample(MediaArb, 1);
    const data = {
      ...media,
      id,
      type: ImageType.members[0].literals[0],
      location: `https://example.com/${id}.jpg`,
      thumbnail: `https://example.com/${id}-thumb.jpg`,
      label: `label-${id}`,
      description: `description-${id}`,
      creator: undefined,
      extra: imageExtra,
      events: [],
      links: [],
      keywords: [],
      areas: [],
      featuredInStories: [],
      socialPosts: [],
      deletedAt: undefined,
    };
    await pipe(Test.ctx.db.save(MediaEntity, [data]), throwTE);
    return data;
  };

  const edit = async (
    media: Awaited<ReturnType<typeof saveMedia>>,
    changes: Record<string, unknown>,
  ) => {
    const response = await Test.req
      .put(`/v1/media/${media.id}`)
      .set("Authorization", authorization)
      .send({
        type: media.type,
        location: media.location,
        thumbnail: media.thumbnail,
        label: media.label,
        description: media.description,
        extra: media.extra,
        events: [],
        links: [],
        keywords: [],
        areas: [],
        ...changes,
      });
    expect(response.status).toEqual(200);
    return response.body.data;
  };

  const publishedChannels = () =>
    Test.mocks.redis.publish.mock.calls.map(([channel]) => channel);

  test("Should publish a thumbnail generation when the extra asks for it", async () => {
    const media = await saveMedia();

    const data = await edit(media, {});

    expect(Test.mocks.redis.publish).toHaveBeenCalledExactlyOnceWith(
      GenerateThumbnailPubSub.channel,
      JSON.stringify({ id: media.id }),
    );
    expect(data.thumbnail).toEqual(media.thumbnail);
  });

  test("Should not publish once the flag is cleared", async () => {
    const media = await saveMedia();

    await edit(media, {
      extra: { ...imageExtra, needRegenerateThumbnail: false },
    });

    expect(publishedChannels()).toEqual([]);
  });

  test("Should keep an explicitly supplied new thumbnail", async () => {
    const media = await saveMedia();
    const thumbnail = `https://example.com/${media.id}-picked.jpg`;

    const data = await edit(media, { thumbnail });

    expect(data.thumbnail).toEqual(thumbnail);
    expect(publishedChannels()).toEqual([]);
  });

  test("Should not publish while the extra is being extracted again", async () => {
    const media = await saveMedia();

    await edit(media, { overrideExtra: true });

    expect(publishedChannels()).toEqual([ExtractMediaExtraPubSub.channel]);
  });

  test("Should save the media before publishing the generation", async () => {
    const media = await saveMedia();
    let labelAtPublish: string | null | undefined;
    Test.mocks.redis.publish.mockImplementationOnce(async () => {
      const saved = await pipe(
        Test.ctx.db.findOneOrFail(MediaEntity, { where: { id: media.id } }),
        throwTE,
      );
      labelAtPublish = saved.label;
      return 1;
    });

    await edit(media, { label: "edited label" });

    expect(labelAtPublish).toEqual("edited label");
  });
});
