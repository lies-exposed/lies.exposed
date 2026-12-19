import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { uuid, UUID } from "@liexp/io/lib/http/Common/UUID.js";
import type * as Common from "@liexp/io/lib/http/Common/index.js";
import {
  type CreateEventLink,
  type EditEventCommon,
} from "@liexp/io/lib/http/Events/BaseEvent.js";
import type { CreateMedia } from "@liexp/io/lib/http/Media/Media.js";
import { Schema } from "effect";
import * as O from "effect/Option";
import { sequenceS } from "fp-ts/lib/Apply.js";
import * as TE from "fp-ts/lib/TaskEither.js";
import {
  type DeepPartial,
  type EntityTarget,
  In,
  type ObjectLiteral,
} from "typeorm";
import { type DatabaseContext } from "../../context/db.context.js";
import { type LoggerContext } from "../../context/logger.context.js";
import { type URLMetadataContext } from "../../context/urlMetadata.context.js";
import { KeywordEntity } from "../../entities/Keyword.entity.js";
import { LinkEntity } from "../../entities/Link.entity.js";
import { MediaEntity } from "../../entities/Media.entity.js";
import { ServerError } from "../../errors/ServerError.js";
import { type URLMetadataClient } from "../../providers/URLMetadata.provider.js";
import { DBError } from "../../providers/orm/index.js";

/**
 * Check that every requested UUID refers to an existing row, so a bad
 * reference fails with an actionable error instead of a raw FK violation
 * at save time (HOM-1915).
 */
const validateRelationIds =
  (entityClass: EntityTarget<{ id: UUID } & ObjectLiteral>, label: string) =>
  (ids: readonly UUID[]) =>
  (db: DatabaseContext["db"]): TE.TaskEither<DBError, void> => {
    if (ids.length === 0) return TE.right(undefined);
    return pipe(
      db.find(entityClass, {
        where: { id: In([...ids]) },
        select: { id: true },
      }),
      TE.chain((found) => {
        const present = new Set(found.map((e) => e.id));
        const missing = ids.filter((id) => !present.has(id));
        return missing.length > 0
          ? TE.left<DBError, void>(
              new DBError(`${label} not found: ${missing.join(", ")}`, {
                kind: "ClientError",
                status: "404",
                meta: missing,
              }),
            )
          : TE.right(undefined);
      }),
    );
  };

const fetchLinksT =
  (urlMetadata: URLMetadataClient) =>
  (
    links: readonly (Common.UUID | CreateEventLink)[],
  ): TE.TaskEither<DBError, readonly DeepPartial<LinkEntity>[]> => {
    return pipe(
      links,
      fp.A.reduce(
        { uuids: [] as UUID[], newLinks: [] as CreateEventLink[] },
        (acc, l) => {
          if (Schema.is(UUID)(l)) {
            return {
              ...acc,
              uuids: acc.uuids.concat(l),
            };
          }
          return {
            ...acc,
            newLinks: acc.newLinks.concat(l),
          };
        },
      ),
      ({ newLinks, uuids }) => {
        return pipe(
          sequenceS(TE.ApplicativePar)({
            linkWithMetadata: pipe(
              newLinks,
              fp.A.map((link) =>
                pipe(
                  urlMetadata.fetchMetadata(
                    link.url,
                    {},
                    ServerError.fromUnknown,
                  ),

                  TE.map((metadata) => ({
                    ...link,
                    ...metadata,
                    image: metadata.image
                      ? {
                          id: uuid(),
                          thumbnail: metadata.image,
                          location: metadata.image,
                        }
                      : null,
                    keywords: [],
                    events: [],
                    id: uuid(),
                  })),
                ),
              ),
              TE.sequenceSeqArray,
            ),

            linkUUIDs: pipe(
              uuids,
              fp.A.map((id): DeepPartial<LinkEntity> => ({ id })),
              TE.right,
            ),
          }),
          TE.map(({ linkWithMetadata, linkUUIDs }) =>
            linkUUIDs.concat(linkWithMetadata),
          ),
        );
      },
    );
  };

export const fetchRelationIds =
  (input: Pick<EditEventCommon, "links" | "keywords" | "media">) =>
  <C extends URLMetadataContext & LoggerContext & DatabaseContext>({
    urlMetadata,
    logger,
    db,
  }: C): TE.TaskEither<
    DBError,
    {
      keywords: readonly DeepPartial<KeywordEntity>[];
      links: readonly DeepPartial<LinkEntity>[];
      media: readonly DeepPartial<MediaEntity>[];
    }
  > => {
    logger.debug.log("Links %O", input.links);
    logger.debug.log("Media %O", input.media);
    logger.debug.log("Keywords %O", input.keywords);

    // Plain UUID references must point at existing rows; object literals
    // describe new rows and are created via cascade on save.
    const linkUuids = pipe(
      input.links,
      O.getOrElse<readonly (Common.UUID | CreateEventLink)[]>(() => []),
      fp.A.filter((l): l is Common.UUID => Schema.is(UUID)(l)),
    );
    const mediaUuids = pipe(
      input.media,
      O.getOrElse<readonly (Common.UUID | CreateMedia)[]>(() => []),
      fp.A.filter((m): m is Common.UUID => Schema.is(UUID)(m)),
    );
    const keywordUuids = pipe(
      input.keywords,
      O.getOrElse<readonly Common.UUID[]>(() => []),
    );

    return pipe(
      sequenceS(TE.ApplicativePar)({
        links: validateRelationIds(LinkEntity, "Link")(linkUuids)(db),
        media: validateRelationIds(MediaEntity, "Media")(mediaUuids)(db),
        keywords: validateRelationIds(KeywordEntity, "Keyword")(keywordUuids)(
          db,
        ),
      }),
      TE.chain(() =>
        sequenceS(TE.ApplicativePar)({
          links: pipe(
            input.links,
            O.getOrElse<readonly (Common.UUID | CreateEventLink)[]>(() => []),
            fetchLinksT(urlMetadata),
          ),
          media: pipe(
            input.media,
            O.getOrElse<readonly (Common.UUID | CreateMedia)[]>(() => []),
            fp.A.map((i) =>
              Schema.is(UUID)(i)
                ? { id: i }
                : {
                    ...i,
                    id: uuid(),
                  },
            ),
            TE.right,
            TE.map((m) => m as readonly DeepPartial<MediaEntity>[]),
          ),
          keywords: pipe(
            input.keywords,
            O.getOrElse((): UUID[] => []),
            fp.A.map((k) => ({ id: k })),
            TE.right,
          ),
        }),
      ),
    );
  };
