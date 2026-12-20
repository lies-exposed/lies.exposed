import { AreaEntity } from "@liexp/backend/lib/entities/Area.entity.js";
import { editArea } from "@liexp/backend/lib/flows/areas/editArea.flow.js";
import {
  CREATE_AREA,
  EDIT_AREA,
  FIND_AREAS,
} from "@liexp/backend/lib/providers/ai/toolNames.constants.js";
import { fetchAreas } from "@liexp/backend/lib/queries/areas/fetchAreas.query.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { type Area, type ListAreaQuery } from "@liexp/io/lib/http/Area.js";
import { OptionFromNullishToNull } from "@liexp/io/lib/http/Common/OptionFromNullishToNull.js";
import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import {
  removeUndefinedFromPayload,
  throwTE,
} from "@liexp/shared/lib/utils/fp.utils.js";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Schema } from "effect";
import * as O from "effect/Option";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal } from "typeorm";
import { asFlowInput, defineMcpTool } from "./helpers.js";
import type { ServerContext } from "#context/context.type.js";

const areaToOutput = (area: AreaEntity | Area): Record<string, unknown> => ({
  id: area.id,
  label: area.label,
  slug: area.slug,
  draft: area.draft ?? false,
  body: area.body ?? undefined,
  featuredImage: area.featuredImage
    ? typeof area.featuredImage === "string"
      ? area.featuredImage
      : {
          id: area.featuredImage.id,
          createdAt: area.featuredImage.createdAt.toISOString(),
          updatedAt: area.featuredImage.updatedAt.toISOString(),
        }
    : undefined,
  media: (area.media ?? []).map((m) => (typeof m === "string" ? m : m.id)),
  events: (area.events ?? []).map((e) => (typeof e === "string" ? e : e.id)),
  socialPosts: (area.socialPosts ?? []).map((s) =>
    typeof s === "string" ? s : s.id,
  ),
  geometry: area.geometry ?? undefined,
  createdAt: area.createdAt.toISOString(),
  updatedAt: area.updatedAt.toISOString(),
  deletedAt: area.deletedAt?.toISOString(),
});

export const registerAreasTools = (server: McpServer, ctx: ServerContext) => {
  // --- find_areas ---
  const findAreasTool = defineMcpTool(
    Schema.Struct({
      query: OptionFromNullishToNull(Schema.String).annotations({
        description: "Full-text search query",
      }),
      ids: OptionFromNullishToNull(Schema.Array(UUID)).annotations({
        description:
          "Fetch specific areas by UUID (use this to get a record by id)",
      }),
      sort: OptionFromNullishToNull(
        Schema.Union(
          Schema.Literal("label"),
          Schema.Literal("slug"),
          Schema.Literal("createdAt"),
          Schema.Literal("updatedAt"),
        ),
      ).annotations({
        description:
          'Sort field: "label", "slug", "createdAt", or "updatedAt". Defaults to createdAt',
      }),
      draft: OptionFromNullishToNull(Schema.Boolean).annotations({
        description: "Include draft",
      }),
      withDeleted: OptionFromNullishToNull(Schema.Boolean).annotations({
        description: "Include deleted",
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
    async (input) => {
      const { query, ids, draft, sort, order, start, end, withDeleted } = input;

      try {
        // OptionFromNullishToNull decodes each field to an Effect Option.
        // fetchAreas uses fp-ts Option, whose Some/None representations are
        // structurally compatible at runtime, so pass the decoded options
        // through without wrapping them a second time.
        const listQuery: ListAreaQuery = {
          q: query,
          ids: O.isSome(ids) && ids.value.length > 0 ? ids : O.none(),
          draft,
          withDeleted,
          _sort: sort,
          _order: order,
          _start: start,
          _end: end,
        };

        const result = await pipe(
          fetchAreas(listQuery, false)(ctx),
          fp.TE.map(([results, total]) => ({
            areas: results.map((a) => areaToOutput(a)),
            total,
          })),
          fp.TE.mapBoth(
            (e) => new Error(e.message ?? "Failed to find areas"),
            (text) => ({
              content: [
                {
                  text: JSON.stringify(text),
                  type: "text" as const,
                },
              ],
            }),
          ),
          throwTE,
        );

        return result;
      } catch (err) {
        ctx.logger.error.log("find_areas error: %O", err);
        throw new Error(
          `Failed to find areas: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  server.registerTool(
    FIND_AREAS,
    {
      description:
        "Search and list areas in the database with filtering, sorting, and pagination.",
      annotations: { readOnlyHint: true },
      inputSchema: findAreasTool.inputSchema,
    },
    findAreasTool.handler,
  );

  // --- create_area ---
  const createAreaTool = defineMcpTool(
    Schema.Struct({
      label: Schema.String.annotations({
        description: "Name of the area (e.g., country, city, region)",
      }),
      slug: Schema.String.annotations({
        description: "URL-friendly slug for the area",
      }),
      draft: OptionFromNullishToNull(Schema.Boolean).annotations({
        description:
          "Whether the area is a draft (not yet published). Defaults to true",
      }),
      geometry: OptionFromNullishToNull(Schema.Any).annotations({
        description:
          "GeoJSON geometry object for the area location (e.g., { type: 'Point', coordinates: [lng, lat] })",
      }),
      body: OptionFromNullishToNull(Schema.Any).annotations({
        description: "Full description as BlockNote document (array of blocks)",
      }),
    }),
    async ({ label, slug, draft, geometry, body }) => {
      if (!label || !slug) {
        throw new Error("label and slug are required");
      }

      try {
        // Check if area with same slug already exists
        const existingTE = ctx.db.findOne(AreaEntity, {
          where: { slug: Equal(slug) },
          loadRelationIds: true,
        });

        const existingResult = await pipe(
          existingTE,
          fp.TE.map((a) => fp.O.isSome(a)),
        )();

        if (fp.E.isLeft(existingResult)) {
          throw new Error("Failed to check existing area");
        }

        let area: AreaEntity;
        if (existingResult.right) {
          // Area with this slug already exists - return it
          const fetched = await pipe(
            existingTE,
            fp.TE.chain((a) =>
              fp.O.isSome(a)
                ? ctx.db.findOneOrFail(AreaEntity, {
                    where: { id: Equal(a.value.id) },
                    loadRelationIds: true,
                  })
                : TE.left(new Error("Area not found")),
            ),
          )();

          if (fp.E.isLeft(fetched)) {
            throw new Error("Failed to fetch existing area");
          }
          area = fetched.right;
        } else {
          // Create new area
          const areaPayload: Record<string, unknown> = {
            label,
            slug,
            draft: fp.O.getOrElse(() => true)(draft),
            geometry: fp.O.getOrElse(() => ({
              type: "Point",
              coordinates: [0, 0],
            }))(geometry),
            body: fp.O.toUndefined(body),
          };

          const saved = await pipe(
            ctx.db.save(AreaEntity, [removeUndefinedFromPayload(areaPayload)]),
            fp.TE.map(([a]) => a),
            fp.TE.chain((a) =>
              ctx.db.findOneOrFail(AreaEntity, {
                where: { id: Equal(a.id) },
                loadRelationIds: true,
              }),
            ),
          )();

          if (fp.E.isLeft(saved)) {
            throw new Error("Failed to save area");
          }
          area = saved.right;
        }

        return {
          content: [
            {
              text: JSON.stringify({ area: areaToOutput(area) }),
              type: "text" as const,
            },
          ],
        };
      } catch (err) {
        ctx.logger.error.log("create_area error: %O", err);
        throw new Error(
          `Failed to create area: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  server.registerTool(
    CREATE_AREA,
    {
      description: "Create a new area (geographic location) in the database.",
      inputSchema: createAreaTool.inputSchema,
    },
    createAreaTool.handler,
  );

  // --- edit_area ---
  // Fields mirror EditAreaBody so every optional field decodes to an
  // fp-ts-compatible Option: the editArea flow reads `_tag` off them via
  // fp.O.filter/map/chain/fold, and omitted fields keep their current values.
  const editAreaTool = defineMcpTool(
    Schema.Struct({
      id: UUID.annotations({
        description: "UUID of the area to edit (required)",
      }),
      label: Schema.OptionFromUndefinedOr(Schema.String).annotations({
        description: "New label for the area or null to keep current",
      }),
      slug: Schema.OptionFromUndefinedOr(Schema.String).annotations({
        description: "New slug for the area or null to keep current",
      }),
      draft: Schema.OptionFromUndefinedOr(Schema.Boolean).annotations({
        description: "New draft status or undefined to keep current",
      }),
      geometry: Schema.OptionFromUndefinedOr(Schema.Any).annotations({
        description: "New geometry or null to keep current",
      }),
      body: Schema.OptionFromUndefinedOr(Schema.NullOr(Schema.Any)).annotations(
        {
          description: "New body content or null to keep current",
        },
      ),
      featuredImage: Schema.OptionFromUndefinedOr(
        Schema.NullOr(UUID),
      ).annotations({
        description: "UUID of the featured image",
      }),
      media: Schema.OptionFromUndefinedOr(Schema.Array(UUID)).annotations({
        description: "Array of media UUIDs associated with this area",
      }),
      events: Schema.OptionFromUndefinedOr(Schema.Array(UUID)).annotations({
        description: "Array of event UUIDs associated with this area",
      }),
      updateGeometry: Schema.OptionFromUndefinedOr(Schema.Boolean).annotations({
        description:
          "If true, fetch new coordinates from the label using geocoding",
      }),
    }),
    async (input) => {
      try {
        // Call editArea flow with context
        const te = editArea(asFlowInput<Parameters<typeof editArea>[0]>(input))(
          ctx,
        );
        const result = await pipe(
          te,
          fp.TE.map((a) => areaToOutput(a)),
        )();

        if (fp.E.isLeft(result)) {
          throw new Error(
            (result.left as Error).message ?? "Failed to edit area",
          );
        }

        return {
          content: [
            {
              text: JSON.stringify({
                area: result.right,
              }),
              type: "text" as const,
            },
          ],
        };
      } catch (err) {
        ctx.logger.error.log("edit_area error: %O", err);
        throw new Error(
          `Failed to edit area: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  server.registerTool(
    EDIT_AREA,
    {
      description: "Update an existing area in the database.",
      annotations: { destructiveHint: true },
      inputSchema: editAreaTool.inputSchema,
    },
    editAreaTool.handler,
  );
};
