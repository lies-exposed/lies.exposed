import { LinkEntity } from "@liexp/backend/lib/entities/Link.entity.js";
import { MediaEntity } from "@liexp/backend/lib/entities/Media.entity.js";
import { type UserEntity } from "@liexp/backend/lib/entities/User.entity.js";
import { deleteFromSpace } from "@liexp/backend/lib/flows/space/deleteFromSpace.flow.js";
import { UserRepository } from "@liexp/backend/lib/services/entity-repository.service.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { OptionFromNullishToNull } from "@liexp/io/lib/http/Common/OptionFromNullishToNull.js";
import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Option, Schema } from "effect";
import * as O from "fp-ts/lib/Option.js";
import { Equal } from "typeorm";
import { asFlowInput, defineMcpTool } from "./helpers.js";
import type { ServerContext } from "#context/context.type.js";
import { createMediaFlow } from "#flows/media/createMedia.flow.js";
import { editMedia } from "#flows/media/editMedia.flow.js";
import { fetchManyMedia } from "#queries/media/fetchManyMedia.query.js";

// Tool names (mirrored from toolNames.constants.ts)
const FIND_MEDIA = "find_media";
const CREATE_MEDIA = "create_media";
const EDIT_MEDIA = "edit_media";
const DELETE_MEDIA = "delete_media";

const mediaToOutput = (media: MediaEntity) => ({
  id: media.id,
  location: media.location,
  label: media.label ?? media.location,
  description: media.description ?? undefined,
  thumbnail: media.thumbnail ?? undefined,
  type: media.type,
  extra: media.extra ?? undefined,
  events: (media.events ?? []).map((e) => (Schema.is(UUID)(e) ? e : e.id)),
  links: (media.links ?? []).map((l) => (Schema.is(UUID)(l) ? l : l.id)),
  keywords: (media.keywords ?? []).map((k) => (Schema.is(UUID)(k) ? k : k.id)),
  areas: (media.areas ?? []).map((a) => (Schema.is(UUID)(a) ? a : a.id)),
  creator:
    media.creator && Schema.is(UUID)(media.creator)
      ? media.creator
      : media.creator?.id,
  createdAt: media.createdAt.toISOString(),
  updatedAt: media.updatedAt.toISOString(),
});

export const registerMediaTools = (server: McpServer, ctx: ServerContext) => {
  // --- find_media ---
  const findMediaTool = defineMcpTool(
    Schema.Struct({
      query: OptionFromNullishToNull(Schema.String).annotations({
        description: "Full-text search query (matches label or description)",
      }),
      ids: OptionFromNullishToNull(Schema.Array(UUID)).annotations({
        description:
          "Fetch specific media by UUID (use this to get a record by id)",
      }),
      sort: OptionFromNullishToNull(
        Schema.Union(
          Schema.Literal("createdAt"),
          Schema.Literal("updatedAt"),
          Schema.Literal("label"),
          Schema.Literal("type"),
        ),
      ).annotations({
        description:
          'Sort field: "createdAt", "updatedAt", "label", or "type". Defaults to updatedAt',
      }),
      order: OptionFromNullishToNull(
        Schema.Union(Schema.Literal("ASC"), Schema.Literal("DESC")),
      ).annotations({
        description: 'Sort order: "ASC" for ascending or "DESC" for descending',
      }),
      start: OptionFromNullishToNull(Schema.Number).annotations({
        description: "Pagination start index",
      }),
      end: OptionFromNullishToNull(Schema.Number).annotations({
        description: "Pagination end index",
      }),
    }),
    async ({ query, ids, sort, order, start, end }) => {
      try {
        // fetchManyMedia expects effect Options for every query field; the
        // OptionFromNullishToNull fields above decode to exactly that. An
        // empty ids array means "no id filter" (as before the refactor).
        const mediaQuery = {
          q: query,
          ids: Option.isSome(ids) && ids.value.length > 0 ? ids : Option.none(),
          _sort: sort,
          _order: order,
          _start: start,
          _end: end,
        };

        const te = fetchManyMedia(mediaQuery)(ctx);
        const result = await pipe(
          te,
          fp.TE.map(([results, total]) => ({
            media: results.map(mediaToOutput),
            total,
          })),
        )();

        if (fp.E.isLeft(result)) {
          throw new Error(
            (result.left as Error).message ?? "Failed to find media",
          );
        }

        return {
          content: [
            {
              text: JSON.stringify(result.right),
              type: "text" as const,
            },
          ],
        };
      } catch (err) {
        ctx.logger.error.log("find_media error: %O", err);
        throw new Error(
          `Failed to find media: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  server.registerTool(
    FIND_MEDIA,
    {
      description:
        "Search and list media files in the database with filtering, sorting, and pagination.",
      annotations: { readOnlyHint: true },
      inputSchema: findMediaTool.inputSchema,
    },
    findMediaTool.handler,
  );

  // --- create_media ---
  const createMediaTool = defineMcpTool(
    Schema.Struct({
      location: Schema.String.annotations({
        description: "URL or path of the media file (required)",
      }),
      type: Schema.String.annotations({
        description: 'MIME type of the media (e.g., "image/jpeg", "video/mp4")',
      }),
      label: Schema.optional(Schema.String).annotations({
        description: "Display label for the media (defaults to location)",
      }),
      description: Schema.optional(Schema.String).annotations({
        description: "Description of the media content",
      }),
      thumbnail: Schema.optional(Schema.String).annotations({
        description: "URL of a thumbnail image",
      }),
      events: Schema.optional(Schema.Array(Schema.String)).annotations({
        description: "Array of event UUIDs to associate with this media",
      }),
      links: Schema.optional(Schema.Array(Schema.String)).annotations({
        description: "Array of link UUIDs to associate with this media",
      }),
      keywords: Schema.optional(Schema.Array(Schema.String)).annotations({
        description: "Array of keyword UUIDs to associate with this media",
      }),
      areas: Schema.optional(Schema.Array(Schema.String)).annotations({
        description: "Array of area UUIDs to associate with this media",
      }),
    }),
    async (
      {
        location,
        type,
        label,
        description,
        thumbnail,
        events,
        links,
        keywords,
        areas,
      },
      extra,
    ) => {
      if (!location) {
        throw new Error("Media location is required");
      }
      if (!type) {
        throw new Error("Media type is required");
      }

      try {
        // Build CreateMedia body for the flow (the CreateMedia schema uses
        // plain UndefinedOr fields, not Options)
        const createBody: Record<string, unknown> = {
          id: undefined,
          location,
          type,
          label: label ?? undefined,
          description: description ?? undefined,
          thumbnail: thumbnail ?? undefined,
          events: events ?? [],
          links: links ?? [],
          keywords: keywords ?? [],
          areas: areas ?? [],
          extra: undefined,
        };

        // Attribute the media to the authenticated caller, when known
        const callerId = extra?.authInfo?.extra?.userId;
        const found =
          typeof callerId === "string"
            ? await UserRepository.findOne({
                where: { id: Equal(callerId as UUID) },
              })(ctx)()
            : undefined;
        const creator: UserEntity | null =
          found && fp.E.isRight(found) ? O.toNullable(found.right) : null;

        const te = createMediaFlow(
          createBody as Parameters<typeof createMediaFlow>[0],
          creator,
        )(ctx);
        const result = await pipe(
          te,
          fp.TE.map((results: MediaEntity[]) => results.map(mediaToOutput)),
        )();

        if (fp.E.isLeft(result)) {
          if ((result.left as { status?: number }).status === 429) {
            throw new Error(
              `The source host rate-limited the request (HTTP 429) for ${location}. Retry later or use a different source URL.`,
            );
          }
          throw new Error(
            (result.left as Error).message ?? "Failed to create media",
          );
        }

        return {
          content: [
            {
              text: JSON.stringify(result.right),
              type: "text" as const,
            },
          ],
        };
      } catch (err) {
        ctx.logger.error.log("create_media error: %O", err);
        throw new Error(
          `Failed to create media: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  server.registerTool(
    CREATE_MEDIA,
    {
      description:
        "Create a new media entry in the database. The media will be processed and thumbnails generated.",
      annotations: { destructiveHint: true },
      inputSchema: createMediaTool.inputSchema,
    },
    createMediaTool.handler,
  );

  // --- edit_media ---
  // Optional fields that the editMedia flow reads as fp-ts Options
  // (O.filter/isSome/toUndefined/getOrElse) decode to Options via
  // OptionFromUndefinedOr; the handler fills omitted ones from the current
  // record so the flow always receives a complete EditMediaBody.
  const editMediaTool = defineMcpTool(
    Schema.Struct({
      id: UUID.annotations({
        description: "UUID of the media to edit (required)",
      }),
      type: Schema.OptionFromUndefinedOr(
        Schema.Union(
          Schema.Literal("image/jpg"),
          Schema.Literal("image/jpeg"),
          Schema.Literal("image/png"),
          Schema.Literal("audio/mp3"),
          Schema.Literal("audio/ogg"),
          Schema.Literal("video/mp4"),
          Schema.Literal("application/pdf"),
          Schema.Literal("iframe/video"),
        ),
      ).annotations({
        description:
          'New media type (e.g., "image/jpeg", "video/mp4") or undefined to keep current',
      }),
      thumbnail: Schema.OptionFromUndefinedOr(
        Schema.NullOr(Schema.String),
      ).annotations({
        description:
          "New thumbnail URL, null to remove, or undefined to keep current",
      }),
      location: Schema.OptionFromUndefinedOr(Schema.String).annotations({
        description: "New location URL or undefined to keep current",
      }),
      label: Schema.OptionFromUndefinedOr(Schema.String).annotations({
        description: "New display label or undefined to keep current",
      }),
      description: Schema.OptionFromUndefinedOr(
        Schema.NullOr(Schema.String),
      ).annotations({
        description:
          "New description, null to clear, or undefined to keep current",
      }),
      extra: Schema.OptionFromUndefinedOr(
        Schema.NullOr(Schema.Record({ key: Schema.String, value: Schema.Any })),
      ).annotations({
        description: "New extra metadata object or undefined to keep current",
      }),
      events: Schema.OptionFromUndefinedOr(Schema.Array(UUID)).annotations({
        description:
          "Array of event UUIDs to associate, or undefined to keep current",
      }),
      links: Schema.OptionFromUndefinedOr(Schema.Array(UUID)).annotations({
        description:
          "Array of link UUIDs to associate, or undefined to keep current",
      }),
      keywords: Schema.OptionFromUndefinedOr(Schema.Array(UUID)).annotations({
        description:
          "Array of keyword UUIDs to associate, or undefined to keep current",
      }),
      areas: Schema.OptionFromUndefinedOr(Schema.Array(UUID)).annotations({
        description:
          "Array of area UUIDs to associate, or undefined to keep current",
      }),
      creator: Schema.OptionFromUndefinedOr(Schema.NullOr(UUID)).annotations({
        description:
          "New creator UUID, null to remove, or undefined to keep current",
      }),
      overrideThumbnail: Schema.OptionFromUndefinedOr(
        Schema.Boolean,
      ).annotations({
        description: "If true, regenerate thumbnail from the media location",
      }),
      overrideExtra: Schema.OptionFromUndefinedOr(Schema.Boolean).annotations({
        description: "If true, regenerate extra metadata from the media",
      }),
      transfer: Schema.OptionFromUndefinedOr(Schema.Boolean).annotations({
        description:
          "If true, transfer media from external provider to local storage",
      }),
      transferThumbnail: Schema.OptionFromUndefinedOr(
        Schema.Boolean,
      ).annotations({
        description: "If true, transfer thumbnail from external provider",
      }),
      restore: Schema.OptionFromUndefinedOr(Schema.Boolean).annotations({
        description: "If true, restore a previously deleted media entry",
      }),
    }),
    async (input) => {
      try {
        // Fetch the existing media: the flow requires type/location/label and
        // full relation arrays, and saves relations as given, so omitted fields
        // must default to the current values (never to [] which would wipe them).
        const existingMedia = await ctx.db.manager.findOne(MediaEntity, {
          where: { id: Equal(input.id) },
          loadRelationIds: {
            relations: ["creator", "keywords", "links", "events", "areas"],
          },
        });

        if (!existingMedia) {
          throw new Error(`Media with id ${input.id} not found`);
        }

        const relationIds = (
          xs: readonly (string | { id: string })[] | null | undefined,
        ): readonly string[] =>
          (xs ?? []).map((x) => (typeof x === "string" ? x : x.id));

        // Merge omitted (None) fields with the current values so the flow
        // input is a complete EditMediaBody. Location stays a plain string:
        // locally stored media use non-URL paths.
        const flowInput = {
          type: fp.O.getOrElse(() => existingMedia.type)(input.type),
          thumbnail: input.thumbnail,
          location: fp.O.getOrElse<string>(() => existingMedia.location)(
            input.location,
          ),
          label: fp.O.getOrElse(
            () => existingMedia.label ?? existingMedia.location,
          )(input.label),
          description: input.description,
          extra: input.extra,
          events: fp.O.getOrElse(() => relationIds(existingMedia.events))(
            input.events,
          ),
          links: fp.O.getOrElse(() => relationIds(existingMedia.links))(
            input.links,
          ),
          keywords: fp.O.getOrElse(() => relationIds(existingMedia.keywords))(
            input.keywords,
          ),
          areas: fp.O.getOrElse(() => relationIds(existingMedia.areas))(
            input.areas,
          ),
          creator: input.creator,
          overrideThumbnail: input.overrideThumbnail,
          overrideExtra: input.overrideExtra,
          transfer: input.transfer,
          transferThumbnail: input.transferThumbnail,
          restore: input.restore,
        };

        // Call editMedia flow with context
        const te = editMedia(
          input.id,
          asFlowInput<Parameters<typeof editMedia>[1]>(flowInput),
        )(ctx);
        const result = await pipe(
          te,
          fp.TE.map((r) => mediaToOutput(r)),
        )();

        if (fp.E.isLeft(result)) {
          throw new Error(
            (result.left as Error).message ?? "Failed to edit media",
          );
        }

        return {
          content: [
            {
              text: JSON.stringify(result.right),
              type: "text" as const,
            },
          ],
        };
      } catch (err) {
        ctx.logger.error.log("edit_media error: %O", err);
        const msg = err instanceof Error ? err.message : String(err);
        const hint = /UQ_cc48323d43000dc682043798dc6|duplicate key/i.test(msg)
          ? " (another media already uses this location: find it with find_media and retire the duplicate with delete_media, using hard=true to free the location)"
          : "";
        throw new Error(`Failed to edit media: ${msg}${hint}`, {
          cause: err,
        });
      }
    },
  );

  server.registerTool(
    EDIT_MEDIA,
    {
      description:
        "Update an existing media entry in the database. Provide the media ID and any fields to update.",
      annotations: { destructiveHint: true },
      inputSchema: editMediaTool.inputSchema,
    },
    editMediaTool.handler,
  );

  // --- delete_media ---
  const deleteMediaTool = defineMcpTool(
    Schema.Struct({
      id: UUID.annotations({ description: "ID of the media to delete" }),
      hard: Schema.optional(Schema.Boolean).annotations({
        description:
          "If true, permanently delete the media (also removes its file and links), freeing its unique location. Otherwise soft delete (location stays reserved). Use to retire duplicate media.",
      }),
    }),
    async ({ id, hard }) => {
      try {
        const media = await ctx.db.manager.findOne(MediaEntity, {
          where: { id: Equal(id) },
          relations: { links: true },
          withDeleted: true,
        });
        if (!media) {
          throw new Error(`Media with id ${id} not found`);
        }

        if (hard) {
          const r = await pipe(
            fp.TE.Do,
            fp.TE.chain(() =>
              media.links.length > 0
                ? ctx.db.delete(
                    LinkEntity,
                    media.links.map((l) => l.id),
                  )
                : fp.TE.right(undefined),
            ),
            fp.TE.chain(() => deleteFromSpace(media)(ctx)),
            fp.TE.chain(() => ctx.db.delete(MediaEntity, id)),
          )();
          if (fp.E.isLeft(r)) {
            throw new Error((r.left as Error).message ?? "delete failed");
          }
        } else {
          const r = await ctx.db.softDelete(MediaEntity, id)();
          if (fp.E.isLeft(r)) {
            throw new Error((r.left as Error).message ?? "delete failed");
          }
        }

        return {
          content: [
            {
              text: JSON.stringify({ id, deleted: true, hard: !!hard }),
              type: "text" as const,
            },
          ],
        };
      } catch (err) {
        ctx.logger.error.log("delete_media error: %O", err);
        throw new Error(
          `Failed to delete media: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  server.registerTool(
    DELETE_MEDIA,
    {
      description:
        "Delete a media entry. Soft delete by default; hard=true permanently removes it and frees its location (use to collapse duplicate media rows).",
      annotations: { destructiveHint: true },
      inputSchema: deleteMediaTool.inputSchema,
    },
    deleteMediaTool.handler,
  );
};
