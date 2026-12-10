import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { GroupEntity } from "@liexp/backend/lib/entities/Group.entity.js";
import { KeywordEntity } from "@liexp/backend/lib/entities/Keyword.entity.js";
import { LinkEntity } from "@liexp/backend/lib/entities/Link.entity.js";
import { MediaEntity } from "@liexp/backend/lib/entities/Media.entity.js";
import { QueueEntity } from "@liexp/backend/lib/entities/Queue.entity.js";
import { QueueIO } from "@liexp/backend/lib/io/queue.io.js";
import {
  toActorEntity,
  toGroupEntity,
  toKeywordEntity,
  toLinkEntity,
  toMediaEntity,
} from "@liexp/backend/lib/test/utils/entities/index.js";
import { fp } from "@liexp/core/lib/fp/index.js";
import { type UUID } from "@liexp/io/lib/http/Common/UUID.js";
import type * as Queue from "@liexp/io/lib/http/Queue/index.js";
import { getTextContents } from "@liexp/shared/lib/providers/blocknote/getTextContents.js";
import { toInitialValue } from "@liexp/shared/lib/providers/blocknote/utils.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { KeywordArb } from "@liexp/test/lib/arbitrary/Keyword.arbitrary.js";
import { Arbs, fc } from "@liexp/test/lib/index.js";
import { pipe } from "fp-ts/lib/function.js";
import { Equal } from "typeorm";
import { beforeAll, describe, expect, test } from "vitest";
import {
  processDoneJob,
  processOpenAIJobsDone,
} from "../src/jobs/processOpenAIJobsDone.job.js";
import { type WorkerTest, GetAppTest } from "./WorkerTest.js";

/**
 * Calendar day of a `date` column value. The pg driver returns local
 * midnight, so `toISOString()` shifts it a day back when TZ is east of UTC.
 */
const localDay = (d: Date | string | null | undefined): string | undefined =>
  typeof d === "string"
    ? d.slice(0, 10)
    : d
      ? [d.getFullYear(), d.getMonth() + 1, d.getDate()]
          .map((n) => String(n).padStart(2, "0"))
          .join("-")
      : undefined;

const ENRICH_TYPE = "openai-enrich-resource";

const getTest = async (): Promise<WorkerTest> => GetAppTest();

const deleteQueueRow = async (Test: WorkerTest, id: UUID): Promise<void> => {
  await pipe(Test.ctx.db.delete(QueueEntity, [{ id }]), throwTE);
};

const saveKeywords = async (
  Test: WorkerTest,
  count: number,
): Promise<KeywordEntity[]> =>
  pipe(
    Test.ctx.db.save(
      KeywordEntity,
      fc.sample(KeywordArb, count).map(toKeywordEntity),
    ),
    throwTE,
  );

const saveDoneEnrichJob = async (
  Test: WorkerTest,
  id: UUID,
  resource: Queue.QueueResourceNames,
  result: Record<string, unknown> | null,
): Promise<Queue.Queue> => {
  const [job] = await pipe(
    Test.ctx.db.save(QueueEntity, [
      {
        id,
        type: ENRICH_TYPE,
        resource,
        status: "done",
        prompt: null,
        model: null,
        data: { id },
        result,
        error: null,
      },
    ]),
    throwTE,
  );
  return pipe(
    QueueIO.decodeSingle(job),
    fp.TE.fromEither,
    fp.TE.mapLeft((e) => new Error(e.message)),
    throwTE,
  );
};

const loadQueueRow = async (
  Test: WorkerTest,
  id: UUID,
): Promise<{ status: string } | undefined> => {
  const rows = await pipe(
    Test.ctx.db.execQuery<{ status: string }[]>((em) =>
      em.query(
        `SELECT status FROM queue WHERE id = $1 AND type = $2 LIMIT 1;`,
        [id, ENRICH_TYPE],
      ),
    ),
    throwTE,
  );
  return rows[0];
};

/**
 * The keyword join table is owned by the keyword side, so reading it through
 * the relation is the only way to tell a surviving link from a replaced one.
 */
const loadKeywordIdsFor = async (
  Test: WorkerTest,
  Entity: typeof LinkEntity | typeof MediaEntity,
  id: UUID,
): Promise<Set<string>> => {
  const relations = await pipe(
    Test.ctx.db.findOneOrFail(Entity, {
      where: { id: Equal(id) },
      relations: { keywords: true },
    }),
    throwTE,
  );
  return new Set((relations.keywords ?? []).map((k) => String(k.id)));
};

const saveLink = async (
  Test: WorkerTest,
  overrides: Record<string, unknown> = {},
): Promise<LinkEntity> => {
  const [link] = fc.sample(Arbs.Link.LinkArb, 1).map((l) => ({
    ...toLinkEntity({ ...l, image: undefined }),
    image: null,
    title: "Existing title",
    description: "Existing description",
    publishDate: new Date("2024-01-01T00:00:00.000Z"),
    ...overrides,
  }));
  const [saved] = await pipe(
    Test.ctx.db.save(LinkEntity, [link as LinkEntity]),
    throwTE,
  );
  return saved;
};

const saveMedia = async (
  Test: WorkerTest,
  overrides: Record<string, unknown> = {},
): Promise<MediaEntity> => {
  const [media] = fc.sample(Arbs.Media.MediaArb, 1).map((m) => ({
    ...toMediaEntity(m),
    label: "Existing label",
    description: "Existing description",
    ...overrides,
  }));
  const [saved] = await pipe(
    Test.ctx.db.save(MediaEntity, [media as MediaEntity]),
    throwTE,
  );
  return saved;
};

const saveActor = async (
  Test: WorkerTest,
  overrides: Record<string, unknown> = {},
): Promise<ActorEntity> => {
  const [actor] = fc.sample(Arbs.Actor.ActorArb, 1).map((a) => ({
    ...toActorEntity(a),
    avatar: null,
    bornOn: null,
    diedOn: null,
    excerpt: toInitialValue("Existing biography"),
    ...overrides,
  }));
  const [saved] = await pipe(
    Test.ctx.db.save(ActorEntity, [actor as ActorEntity]),
    throwTE,
  );
  return saved;
};

const saveGroup = async (
  Test: WorkerTest,
  overrides: Record<string, unknown> = {},
): Promise<GroupEntity> => {
  const [group] = fc.sample(Arbs.Group.GroupArb, 1).map((g) => ({
    ...toGroupEntity(g),
    avatar: null,
    startDate: null,
    endDate: null,
    excerpt: toInitialValue("Existing summary"),
    ...overrides,
  }));
  const [saved] = await pipe(
    Test.ctx.db.save(GroupEntity, [group as GroupEntity]),
    throwTE,
  );
  return saved;
};

describe("processDoneJob - openai-enrich-resource", () => {
  let Test: WorkerTest;

  beforeAll(async () => {
    Test = await getTest();
  });

  test("Should fill only the empty link fields and keep the filled ones", async () => {
    const link = await saveLink(Test, { title: null, description: "" });
    const job = await saveDoneEnrichJob(Test, link.id, "links", {
      title: "AI title",
      description: "AI description",
      publishDate: "2025-05-05",
      keywords: [],
    });

    try {
      await pipe(processDoneJob(job)(Test.ctx), throwTE);

      const stored = await pipe(
        Test.ctx.db.findOneOrFail(LinkEntity, {
          where: { id: Equal(link.id) },
        }),
        throwTE,
      );
      expect(stored.title).toEqual("AI title");
      expect(stored.description).toEqual("AI description");
      // the admin's publish date survives: only empty dates are filled.
      expect(stored.publishDate?.toISOString()).toEqual(
        "2024-01-01T00:00:00.000Z",
      );

      const queueRow = await loadQueueRow(Test, link.id);
      expect(queueRow?.status).toEqual("completed");
    } finally {
      await deleteQueueRow(Test, link.id);
    }
  });

  test("Should merge link keywords additively and drop invented ids", async () => {
    const [existing] = await saveKeywords(Test, 1);
    const [proposed] = await saveKeywords(Test, 1);
    const link = await saveLink(Test, { keywords: [{ id: existing.id }] });

    const job = await saveDoneEnrichJob(Test, link.id, "links", {
      title: null,
      description: null,
      publishDate: null,
      keywords: [proposed.id, "not-a-uuid"],
    });

    try {
      await pipe(processDoneJob(job)(Test.ctx), throwTE);

      const keywordIds = await loadKeywordIdsFor(Test, LinkEntity, link.id);
      expect(keywordIds.has(String(existing.id))).toBe(true);
      expect(keywordIds.has(String(proposed.id))).toBe(true);
      expect(keywordIds.size).toEqual(2);

      const stored = await pipe(
        Test.ctx.db.findOneOrFail(LinkEntity, {
          where: { id: Equal(link.id) },
        }),
        throwTE,
      );
      expect(stored.title).toEqual("Existing title");
    } finally {
      await deleteQueueRow(Test, link.id);
    }
  });

  test("Should merge media keywords and keep the filled label and description", async () => {
    const [existing] = await saveKeywords(Test, 1);
    const [proposed] = await saveKeywords(Test, 1);
    const media = await saveMedia(Test, { keywords: [{ id: existing.id }] });

    const job = await saveDoneEnrichJob(Test, media.id, "media", {
      label: "AI label",
      description: "AI description",
      keywords: [proposed.id, `${proposed.id}x`],
    });

    try {
      await pipe(processDoneJob(job)(Test.ctx), throwTE);

      const keywordIds = await loadKeywordIdsFor(Test, MediaEntity, media.id);
      expect(keywordIds.has(String(existing.id))).toBe(true);
      expect(keywordIds.has(String(proposed.id))).toBe(true);
      expect(keywordIds.size).toEqual(2);

      const stored = await pipe(
        Test.ctx.db.findOneOrFail(MediaEntity, {
          where: { id: Equal(media.id) },
        }),
        throwTE,
      );
      expect(stored.label).toEqual("Existing label");
      expect(stored.description).toEqual("Existing description");
    } finally {
      await deleteQueueRow(Test, media.id);
    }
  });

  test("Should write an actor excerpt only when it is empty", async () => {
    const withText = await saveActor(Test);
    const empty = await saveActor(Test, { excerpt: null });

    const jobs = [
      await saveDoneEnrichJob(Test, withText.id, "actors", {
        description: "AI biography",
        bornOn: "1900-01-01",
        diedOn: "1970-01-01",
      }),
      await saveDoneEnrichJob(Test, empty.id, "actors", {
        description: "AI biography",
        bornOn: "1901-02-02",
        diedOn: null,
      }),
    ];

    try {
      for (const job of jobs) {
        await pipe(processDoneJob(job)(Test.ctx), throwTE);
      }

      const filled = await pipe(
        Test.ctx.db.findOneOrFail(ActorEntity, {
          where: { id: Equal(empty.id) },
        }),
        throwTE,
      );
      expect(getTextContents(filled.excerpt as never)).toContain(
        "AI biography",
      );
      expect(localDay(filled.bornOn)).toEqual("1901-02-02");
      expect(filled.diedOn).toBeNull();

      const untouched = await pipe(
        Test.ctx.db.findOneOrFail(ActorEntity, {
          where: { id: Equal(withText.id) },
        }),
        throwTE,
      );
      expect(getTextContents(untouched.excerpt as never)).toContain(
        "Existing biography",
      );
      // the proposal still fills the dates an actor has none of.
      expect(localDay(untouched.bornOn)).toEqual("1900-01-01");
      expect(localDay(untouched.diedOn)).toEqual("1970-01-01");
    } finally {
      await deleteQueueRow(Test, withText.id);
      await deleteQueueRow(Test, empty.id);
    }
  });

  test("Should write a group excerpt only when it is empty", async () => {
    const empty = await saveGroup(Test, { excerpt: null });
    const withText = await saveGroup(Test);

    const jobs = [
      await saveDoneEnrichJob(Test, empty.id, "groups", {
        description: "AI summary",
        startDate: "1990-01-01",
        endDate: null,
      }),
      await saveDoneEnrichJob(Test, withText.id, "groups", {
        description: "AI summary",
        startDate: null,
        endDate: "2000-01-01",
      }),
    ];

    try {
      for (const job of jobs) {
        await pipe(processDoneJob(job)(Test.ctx), throwTE);
      }

      const filled = await pipe(
        Test.ctx.db.findOneOrFail(GroupEntity, {
          where: { id: Equal(empty.id) },
        }),
        throwTE,
      );
      expect(getTextContents(filled.excerpt as never)).toContain("AI summary");
      expect(localDay(filled.startDate)).toEqual("1990-01-01");
      expect(filled.endDate).toBeNull();

      const untouched = await pipe(
        Test.ctx.db.findOneOrFail(GroupEntity, {
          where: { id: Equal(withText.id) },
        }),
        throwTE,
      );
      expect(getTextContents(untouched.excerpt as never)).toContain(
        "Existing summary",
      );
      expect(localDay(untouched.endDate)).toEqual("2000-01-01");
    } finally {
      await deleteQueueRow(Test, empty.id);
      await deleteQueueRow(Test, withText.id);
    }
  });
});

describe("processOpenAIJobsDone - openai-enrich-resource", () => {
  let Test: WorkerTest;

  beforeAll(async () => {
    Test = await getTest();
  });

  test("Should leave a done enrich-resource job for the admin to review", async () => {
    const link = await saveLink(Test, { title: null });
    await saveDoneEnrichJob(Test, link.id, "links", {
      title: "Title the cron must not apply",
      description: null,
      publishDate: null,
      keywords: [],
    });

    try {
      await processOpenAIJobsDone()(Test.ctx)();

      const queueRow = await loadQueueRow(Test, link.id);
      expect(queueRow?.status).toEqual("done");

      const stored = await pipe(
        Test.ctx.db.findOneOrFail(LinkEntity, {
          where: { id: Equal(link.id) },
        }),
        throwTE,
      );
      expect(stored.title).toBeNull();
    } finally {
      await deleteQueueRow(Test, link.id);
    }
  });
});
