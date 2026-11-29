import { type ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { type EventV2Entity } from "@liexp/backend/lib/entities/Event.v2.entity.js";
import { type GroupEntity } from "@liexp/backend/lib/entities/Group.entity.js";
import { type StoryEntity } from "@liexp/backend/lib/entities/Story.entity.js";
import { QueueIO } from "@liexp/backend/lib/io/queue.io.js";
import { GetQueueProvider } from "@liexp/backend/lib/providers/queue.provider.js";
import {
  ActorRepository,
  EventRepository,
  GroupRepository,
  LinkRepository,
  MediaRepository,
  QueueRepository,
  StoryRepository,
  type EntityRepository,
} from "@liexp/backend/lib/services/entity-repository.service.js";
import { LoggerService } from "@liexp/backend/lib/services/logger/logger.service.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { ACTORS } from "@liexp/io/lib/http/Actor.js";
import { UUID, uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { DecodeError } from "@liexp/io/lib/http/Error/DecodeError.js";
import { SCIENTIFIC_STUDY } from "@liexp/io/lib/http/Events/EventType.js";
import { Event } from "@liexp/io/lib/http/Events/index.js";
import { GROUPS } from "@liexp/io/lib/http/Group.js";
import { APPROVED, LINKS } from "@liexp/io/lib/http/Link.js";
import { MEDIA } from "@liexp/io/lib/http/Media/Media.js";
import type * as Queue from "@liexp/io/lib/http/Queue/index.js";
import {
  DoneStatus,
  OpenAIUpdateEntitiesFromURLType,
  OpenAIUpdateEventQueueType,
} from "@liexp/io/lib/http/Queue/index.js";
import { OpenAIEnrichResourceQueueType } from "@liexp/io/lib/http/Queue/resource/EnrichResourceQueue.js";
import { toInitialValue } from "@liexp/shared/lib/providers/blocknote/utils.js";
import { Schema } from "effect";
import { Equal, In, Not, type FindOptionsWhere } from "typeorm";
import { type RTE } from "../types.js";
import { type CronJobTE } from "./cron-task.type.js";
import { type WorkerContext } from "#context/context.js";
import { toWorkerError } from "#io/worker.error.js";

const processDoneJobBlockNoteResult =
  <E extends ActorEntity | GroupEntity | StoryEntity | EventV2Entity>(
    dbService: EntityRepository<E>,
  ) =>
  (job: Queue.Queue): RTE<Queue.Queue> => {
    return pipe(
      fp.RTE.Do,
      fp.RTE.apS(
        "entity",
        dbService.findOneOrFail({
          where: { id: Equal(job.id) } as FindOptionsWhere<E>,
        }),
      ),
      fp.RTE.bind("excerpt", ({ entity }) => {
        const { result } = job;
        if (!result) {
          return fp.RTE.of(entity.excerpt);
        }

        return pipe(
          fp.RTE.right(
            toInitialValue(job.result.description ?? job.result.excerpt),
          ),
        );
      }),
      fp.RTE.chain(({ entity, excerpt }) =>
        dbService.save([
          {
            ...entity,
            excerpt,
          },
        ]),
      ),
      fp.RTE.map(() => job),
    );
  };

const toISODateOrNull = (value: unknown): Date | null => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(value)) {
    return null;
  }
  const date = new Date(value.substring(0, 10));
  return isNaN(date.getTime()) ? null : date;
};

/**
 * Fills the actor's birth/death dates from the AI result, only when they are
 * still empty: the ai-bot actor flow returns dates only when backed by a
 * cited source, and we never overwrite dates set by an admin.
 */
const processDoneJobActorDates = (job: Queue.Queue): RTE<void> => {
  const bornOn = toISODateOrNull(job.result?.bornOn);
  const diedOn = toISODateOrNull(job.result?.diedOn);
  if (!bornOn && !diedOn) {
    return fp.RTE.of(undefined);
  }
  return pipe(
    ActorRepository.findOneOrFail({ where: { id: Equal(job.id) } }),
    fp.RTE.chain((actor) => {
      const update = {
        ...(bornOn && !actor.bornOn ? { bornOn } : {}),
        ...(diedOn && !actor.diedOn ? { diedOn } : {}),
      };
      return Object.keys(update).length === 0
        ? fp.RTE.of(undefined)
        : pipe(
            ActorRepository.save([{ ...actor, ...update }]),
            fp.RTE.map(() => undefined),
          );
    }),
  );
};

const resolveToActorIds = (values: unknown[]): RTE<UUID[]> =>
  pipe(
    values,
    fp.A.traverse(fp.RTE.ApplicativeSeq)((value): RTE<UUID | null> => {
      if (Schema.is(UUID)(value)) return fp.RTE.of(value);
      if (typeof value !== "string") return fp.RTE.of(null);
      return pipe(
        ActorRepository.findOne({ where: { fullName: Equal(value) } }),
        fp.RTE.mapLeft(toWorkerError),
        fp.RTE.map((opt) => (fp.O.isSome(opt) ? opt.value.id : null)),
      );
    }),
    fp.RTE.map((results) => results.filter((id): id is UUID => id !== null)),
  );

const resolveToGroupIds = (values: unknown[]): RTE<UUID[]> =>
  pipe(
    values,
    fp.A.traverse(fp.RTE.ApplicativeSeq)((value): RTE<UUID | null> => {
      if (Schema.is(UUID)(value)) return fp.RTE.of(value);
      if (typeof value !== "string") return fp.RTE.of(null);
      return pipe(
        GroupRepository.findOne({ where: { name: Equal(value) } }),
        fp.RTE.mapLeft(toWorkerError),
        fp.RTE.map((opt) => (fp.O.isSome(opt) ? opt.value.id : null)),
      );
    }),
    fp.RTE.map((results) => results.filter((id): id is UUID => id !== null)),
  );

const normalizeEventPayload = (result: unknown): RTE<unknown> => {
  if (!result || typeof result !== "object") return fp.RTE.of(result);
  const r = result as Record<string, unknown>;
  const payload = r.payload;
  if (!payload || typeof payload !== "object") return fp.RTE.of(result);
  const p = payload as Record<string, unknown>;

  const actorValues: unknown[] = Array.isArray(p.actors) ? p.actors : [];
  const groupValues: unknown[] = Array.isArray(p.groups) ? p.groups : [];

  // ScientificStudy's payload has no `actors`/`groups` fields — the model
  // reports authors as plain names and the publisher as a plain org name
  // instead (payload.authors: UUID[], payload.publisher: UUID | undefined),
  // so they need the same name-to-id resolution under different keys.
  const isScientificStudy = r.type === SCIENTIFIC_STUDY.literals[0];
  const authorValues: unknown[] =
    isScientificStudy && Array.isArray(p.authors) ? p.authors : [];
  const publisherValues: unknown[] =
    isScientificStudy && typeof p.publisher === "string" ? [p.publisher] : [];

  const needsResolution =
    actorValues.some((v) => !Schema.is(UUID)(v)) ||
    groupValues.some((v) => !Schema.is(UUID)(v)) ||
    authorValues.some((v) => !Schema.is(UUID)(v)) ||
    publisherValues.some((v) => !Schema.is(UUID)(v));

  if (!needsResolution) return fp.RTE.of(result);

  return pipe(
    resolveToActorIds(actorValues),
    fp.RTE.bindTo("actors"),
    fp.RTE.bind("groups", () => resolveToGroupIds(groupValues)),
    fp.RTE.bind("authors", () => resolveToActorIds(authorValues)),
    fp.RTE.bind("publishers", () => resolveToGroupIds(publisherValues)),
    fp.RTE.map(({ actors, groups, authors, publishers }) =>
      isScientificStudy
        ? {
            ...r,
            payload: {
              ...p,
              authors,
              publisher: publishers[0],
            },
          }
        : {
            ...r,
            payload: { ...p, actors, groups },
          },
    ),
  );
};

const processDoneJobEventResult =
  (dbService: EntityRepository<EventV2Entity>) =>
  (job: Queue.Queue): RTE<Queue.Queue> =>
    pipe(
      // Review gate: `openai-update-event` jobs are applied manually (the
      // "process queue job" action) after an admin has reviewed the agent
      // result, so they must not flip a published event back to draft. The
      // create-from-URL/text/links flows have no event yet and keep injecting
      // `draft: true` as before.
      fp.RTE.Do,
      fp.RTE.bind("draft", () => {
        if (!Schema.is(OpenAIUpdateEventQueueType)(job.type)) {
          return fp.RTE.of(true);
        }
        return pipe(
          dbService.findOne({
            where: { id: Equal(job.id) },
          }),
          fp.RTE.mapLeft(toWorkerError),
          fp.RTE.map((existing) =>
            fp.O.isSome(existing) ? existing.value.draft : true,
          ),
        );
      }),
      fp.RTE.chain(({ draft }) =>
        pipe(
          normalizeEventPayload({ id: job.id, draft, ...job.result }),
          fp.RTE.chain((normalizedResult): RTE<Event> => (_ctx) => {
            const decoded = Schema.decodeUnknownEither(Event)(normalizedResult);
            if (fp.E.isLeft(decoded)) {
              return fp.TE.left(DecodeError.of("Event", decoded.left));
            }
            return fp.TE.right(decoded.right);
          }),
          fp.RTE.chain((event) =>
            dbService.save([
              {
                ...event,
                links: event.links.map((id) => ({ id })),
                media: event.media.map((id) => ({ id })),
                keywords: event.keywords.map((id) => ({ id })),
                socialPosts: event.socialPosts?.map((id) => ({ id })),
              },
            ]),
          ),
        ),
      ),
      fp.RTE.map(() => job),
    );

/**
 * Keeps only the keyword identifiers the agent actually resolved: an invented
 * or malformed UUID is dropped rather than created, so enrichment never spawns
 * junk keywords.
 */
const toExistingKeywordIds = (values: unknown): RTE<UUID[]> => {
  const ids = Array.isArray(values)
    ? values.filter((v): v is UUID => Schema.is(UUID)(v))
    : [];
  return fp.RTE.of([...new Set(ids.map(String))] as UUID[]);
};

const isEmptyText = (value: unknown): boolean =>
  value === null ||
  value === undefined ||
  (typeof value === "string" && value.trim() === "") ||
  (Array.isArray(value) && value.length === 0);

/** Existing relation ids plus the new ones, without duplicates. */
const mergeIds = (
  existing: readonly unknown[],
  added: readonly UUID[],
): UUID[] => {
  const ids = [...existing.map((v) => String(v)), ...added.map(String)];
  return [...new Set(ids)] as UUID[];
};

/** Text a proposal may fill a field with: null and non-strings are skipped. */
const toTextOrNull = (value: unknown): string | null =>
  typeof value === "string" && value.trim() !== "" ? value : null;

/**
 * Applies a reviewed `openai-enrich-resource` proposal. Every field is filled
 * only when the record has nothing there yet: an admin's value is never
 * overwritten, and relation lists are merged, never replaced.
 */
const processDoneJobEnrichedResource = (job: Queue.Queue): RTE<Queue.Queue> => {
  const result = (job.result ?? {}) as Record<string, unknown>;
  const title = toTextOrNull(result.title);
  const description = toTextOrNull(result.description);
  const label = toTextOrNull(result.label);

  if (Schema.is(LINKS)(job.resource)) {
    return pipe(
      fp.RTE.Do,
      fp.RTE.apS(
        "link",
        LinkRepository.findOneOrFail({
          where: { id: Equal(job.id) },
          loadRelationIds: { relations: ["keywords"] },
        }),
      ),
      fp.RTE.bind("keywordIds", () =>
        toExistingKeywordIds(result.keywords ?? []),
      ),
      fp.RTE.chain(({ link, keywordIds }) => {
        const publishDate = toISODateOrNull(result.publishDate);
        return LinkRepository.save([
          {
            ...link,
            ...(title && !link.title ? { title } : {}),
            ...(description && isEmptyText(link.description)
              ? { description }
              : {}),
            ...(publishDate && !link.publishDate ? { publishDate } : {}),
            keywords: mergeIds(link.keywords ?? [], keywordIds).map((id) => ({
              id,
            })),
          },
        ]);
      }),
      fp.RTE.map(() => job),
    );
  }

  if (Schema.is(MEDIA)(job.resource)) {
    return pipe(
      fp.RTE.Do,
      fp.RTE.apS(
        "media",
        MediaRepository.findOneOrFail({
          where: { id: Equal(job.id) },
          loadRelationIds: { relations: ["keywords"] },
        }),
      ),
      fp.RTE.bind("keywordIds", () =>
        toExistingKeywordIds(result.keywords ?? []),
      ),
      fp.RTE.chain(({ media, keywordIds }) =>
        MediaRepository.save([
          {
            ...media,
            ...(label && isEmptyText(media.label) ? { label } : {}),
            ...(description && isEmptyText(media.description)
              ? { description }
              : {}),
            keywords: mergeIds(media.keywords ?? [], keywordIds).map((id) => ({
              id,
            })),
          },
        ]),
      ),
      fp.RTE.map(() => job),
    );
  }

  if (job.resource === ACTORS.literals[0]) {
    return pipe(
      ActorRepository.findOneOrFail({ where: { id: Equal(job.id) } }),
      fp.RTE.chain((actor) =>
        ActorRepository.save([
          {
            ...actor,
            ...(description && isEmptyText(actor.excerpt)
              ? { excerpt: toInitialValue(description) }
              : {}),
            ...(toISODateOrNull(result.bornOn) && !actor.bornOn
              ? { bornOn: toISODateOrNull(result.bornOn) }
              : {}),
            ...(toISODateOrNull(result.diedOn) && !actor.diedOn
              ? { diedOn: toISODateOrNull(result.diedOn) }
              : {}),
          },
        ]),
      ),
      fp.RTE.map(() => job),
    );
  }

  if (job.resource === GROUPS.literals[0]) {
    return pipe(
      GroupRepository.findOneOrFail({ where: { id: Equal(job.id) } }),
      fp.RTE.chain((group) =>
        GroupRepository.save([
          {
            ...group,
            ...(description && isEmptyText(group.excerpt)
              ? { excerpt: toInitialValue(description) }
              : {}),
            ...(toISODateOrNull(result.startDate) && !group.startDate
              ? { startDate: toISODateOrNull(result.startDate) }
              : {}),
            ...(toISODateOrNull(result.endDate) && !group.endDate
              ? { endDate: toISODateOrNull(result.endDate) }
              : {}),
          },
        ]),
      ),
      fp.RTE.map(() => job),
    );
  }

  return fp.RTE.of(job);
};

export const processDoneJob = (job: Queue.Queue): RTE<Queue.Queue> => {
  return pipe(
    fp.RTE.right(job),
    fp.RTE.chain((job) => {
      if (Schema.is(OpenAIEnrichResourceQueueType)(job.type)) {
        return processDoneJobEnrichedResource(job);
      }

      if (Schema.is(OpenAIUpdateEntitiesFromURLType)(job.type)) {
        const linkId = (job.data as { linkId?: string }).linkId as
          UUID | undefined;
        if (!linkId) return fp.RTE.of(job);
        return pipe(
          LinkRepository.findOneOrFail({
            where: { id: Equal(linkId) },
            loadRelationIds: { relations: ["events"] },
          }),
          fp.RTE.chain((link) => {
            const draftStatus = link.status !== APPROVED.literals[0];
            const eventIds = link.events.map((e) =>
              typeof e === "object" ? String(e.id) : String(e),
            );
            if (eventIds.length === 0) return fp.RTE.right(job);
            return pipe(
              EventRepository.find({ where: { id: In(eventIds) } }),
              fp.RTE.chain((events) =>
                events.length > 0
                  ? EventRepository.save(
                      events.map((e) => ({ ...e, draft: draftStatus })),
                    )
                  : fp.RTE.right([]),
              ),
              fp.RTE.map(() => job),
            );
          }),
        );
      }

      if (Schema.is(MEDIA)(job.resource)) {
        return pipe(
          MediaRepository.save([{ id: job.id, description: job.result }]),
          fp.RTE.map(() => job),
        );
      }

      if (Schema.is(LINKS)(job.resource)) {
        const { thumbnailUrl, title, description, publishDate } =
          job.result ?? {};
        // Only merge values the model actually extracted: a blocked scrape
        // yields empty strings / null, which must not wipe existing data.
        const linkResult = {
          ...(title ? { title } : {}),
          ...(description ? { description } : {}),
          ...(publishDate ? { publishDate } : {}),
        };
        return pipe(
          fp.RTE.Do,
          fp.RTE.apS(
            "link",
            LinkRepository.findOneOrFail({
              where: { id: Equal(job.id) },
              loadRelationIds: { relations: ["image"] },
            }),
          ),
          fp.RTE.bind("image", ({ link }) => {
            // Never override an image already set on the link (e.g. the
            // screenshot taken on creation, or one picked by an admin).
            if (!thumbnailUrl || link.image) {
              return fp.RTE.of(undefined);
            }

            return pipe(
              MediaRepository.findOne({
                where: { location: Equal(thumbnailUrl) },
              }),
              fp.RTE.chain((existing) =>
                fp.O.isSome(existing)
                  ? fp.RTE.of(existing.value)
                  : pipe(
                      MediaRepository.save([
                        {
                          id: uuid(),
                          location: thumbnailUrl,
                          thumbnail: null,
                          label: null,
                          description: null,
                          type: "image/jpg" as const,
                          creator: null,
                          extra: null,
                        },
                      ]),
                      fp.RTE.map((saved) => saved[0]),
                    ),
              ),
            );
          }),
          fp.RTE.chain(({ link, image }) =>
            LinkRepository.save([
              {
                ...link,
                ...linkResult,
                ...(image ? { image: image.id } : {}),
              },
            ]),
          ),
          fp.RTE.map(() => job),
        );
      }

      if (job.resource === ACTORS.literals[0]) {
        return pipe(
          processDoneJobBlockNoteResult(ActorRepository)(job),
          fp.RTE.chain(() => processDoneJobActorDates(job)),
          fp.RTE.map(() => job),
        );
      }

      if (job.resource === "groups") {
        return pipe(
          processDoneJobBlockNoteResult(GroupRepository)(job),
          fp.RTE.map(() => job),
        );
      }

      if (job.resource === "stories") {
        return pipe(
          processDoneJobBlockNoteResult(StoryRepository)(job),
          fp.RTE.map(() => job),
        );
      }

      if (job.resource === "events") {
        return pipe(
          processDoneJobEventResult(EventRepository)(job),
          fp.RTE.map(() => job),
        );
      }

      return fp.RTE.of(job);
    }),
    fp.RTE.chainFirst((job) => {
      return pipe(
        GetQueueProvider.queue<Queue.Queue, WorkerContext>(job.type).updateJob(
          job,
          "completed",
        ),
        fp.RTE.mapLeft(toWorkerError),
      );
    }),
    LoggerService.RTE.info(["Job %s completed", job.id]),
  );
};

export const processOpenAIJobsDone: CronJobTE = () => {
  return pipe(
    fp.RTE.Do,
    fp.RTE.apS(
      "doneJobs",
      pipe(
        // `openai-update-event` and `openai-enrich-resource` jobs stay in
        // `done` until an admin reviews the agent result and triggers the
        // manual process action.
        QueueRepository.find({
          where: {
            status: In([DoneStatus.literals[0]]),
            type: Not(
              In([
                OpenAIUpdateEventQueueType.literals[0],
                OpenAIEnrichResourceQueueType.literals[0],
              ]),
            ),
          },
        }),
        fp.RTE.chainEitherK(QueueIO.decodeMany),
        fp.RTE.mapLeft(toWorkerError),
      ),
    ),
    fp.RTE.chain(({ doneJobs }) => {
      return pipe(
        doneJobs,
        fp.A.traverse(fp.RTE.ApplicativePar)((job) =>
          pipe(
            processDoneJob(job),
            fp.RTE.orElse((e): RTE<Queue.Queue> => (ctx) => {
              ctx.logger.error.log(
                "Error processing done job %s: %O",
                job.id,
                e,
              );
              return fp.TE.right(job);
            }),
          ),
        ),
      );
    }),
    fp.RTE.fold(
      (e) => (ctx) => {
        ctx.logger.error.log("Error processing embeddings queue task %O", e);
        return fp.T.of(undefined);
      },
      () => (ctx) => {
        ctx.logger.info.log("End processing embeddings queue task...");
        return fp.T.of(undefined);
      },
    ),
  );
};
