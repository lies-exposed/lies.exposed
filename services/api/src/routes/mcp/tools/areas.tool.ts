import { AreaEntity } from "@liexp/backend/lib/entities/Area.entity.js";
import { editArea } from "@liexp/backend/lib/flows/areas/editArea.flow.js";
import {
  FIND_AREAS,
  CREATE_AREA,
  EDIT_AREA,
} from "@liexp/backend/lib/providers/ai/toolNames.constants.js";
import { fetchAreas } from "@liexp/backend/lib/queries/areas/fetchAreas.query.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import {
  type Area,
  EditAreaBody,
  ListAreaQuery,
} from "@liexp/io/lib/http/Area.js";
import { UUID } from "@liexp/io/lib/http/Common/UUID.js";
import { removeUndefinedFromPayload } from "@liexp/shared/lib/utils/fp.utils.js";
import { effectToZodStruct } from "@liexp/shared/lib/utils/schema.utils.js";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Schema } from "effect";
import * as TE from "fp-ts/lib/TaskEither.js";
import { Equal } from "typeorm";
import { asFlowInput } from "./helpers.js";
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
  const findAreasInputSchema = effectToZodStruct(
    Schema.Struct({
      query: Schema.UndefinedOr(Schema.String).annotations({
        description: "Full-text search query",
      }),
      ids: Schema.optional(Schema.Array(Schema.String)).annotations({
        description:
          "Fetch specific areas by UUID (use this to get a record by id)",
      }),
      sort: Schema.optional(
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
      order: Schema.optional(
        Schema.Union(Schema.Literal("ASC"), Schema.Literal("DESC")),
      ).annotations({
        description: 'Sort order: "ASC" for ascending or "DESC" for descending',
      }),
      start: Schema.optional(Schema.Number).annotations({
        description: "Pagination start index",
      }),
      end: Schema.optional(Schema.Number).annotations({
        description: "Pagination end index",
      }),
    }),
  );

  server.registerTool(
    FIND_AREAS,
    {
      description:
        "Search and list areas in the database with filtering, sorting, and pagination.",
      annotations: { readOnlyHint: true },
      inputSchema: findAreasInputSchema,
    },
    async (opts) => {
      const { query, ids, sort, order, start, end } = opts ?? {};

      try {
        // Decode through the query schema so every field becomes an
        // fp-ts-compatible Option (fetchAreas and getORMOptions read `_tag`
        // off them via O.isSome/O.fold); plain values would crash on the
        // fields the caller omitted.
        const decodeQuery = Schema.decodeUnknownEither(ListAreaQuery);
        const decoded = decodeQuery({
          q: query,
          ids,
          _sort: sort,
          _order: order,
          _start: start,
          _end: end,
        });

        if (fp.E.isLeft(decoded)) {
          throw new Error(`Invalid find_areas input: ${decoded.left.message}`);
        }

        const te = fetchAreas(
          asFlowInput<Parameters<typeof fetchAreas>[0]>(decoded.right),
          false,
        )(ctx);
        const result = await pipe(
          te,
          fp.TE.map(([results, total]) => ({
            areas: results.map((a) => areaToOutput(a)),
            total,
          })),
        )();

        if (fp.E.isLeft(result)) {
          throw new Error(
            (result.left as Error).message ?? "Failed to find areas",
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
        ctx.logger.error.log("find_areas error: %O", err);
        throw new Error(
          `Failed to find areas: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err },
        );
      }
    },
  );

  // --- create_area ---
  const createAreaInputSchema = effectToZodStruct(
    Schema.Struct({
      label: Schema.String.annotations({
        description: "Name of the area (e.g., country, city, region)",
      }),
      slug: Schema.String.annotations({
        description: "URL-friendly slug for the area",
      }),
      draft: Schema.Boolean.annotations({
        description: "Whether the area is a draft (not yet published)",
      }),
      geometry: Schema.Union(
        Schema.Any,
        Schema.Null,
        Schema.Undefined,
      ).annotations({
        description:
          "GeoJSON geometry object for the area location (e.g., { type: 'Point', coordinates: [lng, lat] })",
      }),
      body: Schema.Union(Schema.Any, Schema.Null, Schema.Undefined).annotations(
        {
          description:
            "Full description as BlockNote document (array of blocks)",
        },
      ),
    }),
  );

  server.registerTool(
    CREATE_AREA,
    {
      description: "Create a new area (geographic location) in the database.",
      inputSchema: createAreaInputSchema,
    },
    async (opts) => {
      const { label, slug, draft, geometry, body } = opts ?? {};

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
            draft: draft ?? true,
            geometry: geometry ?? { type: "Point", coordinates: [0, 0] },
            body: body ?? undefined,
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

  // --- edit_area ---
  const editAreaInputSchema = effectToZodStruct(
    Schema.Struct({
      id: Schema.String.annotations({
        description: "UUID of the area to edit (required)",
      }),
      label: Schema.Union(
        Schema.String,
        Schema.Null,
        Schema.Undefined,
      ).annotations({
        description: "New label for the area or null to keep current",
      }),
      slug: Schema.Union(
        Schema.String,
        Schema.Null,
        Schema.Undefined,
      ).annotations({
        description: "New slug for the area or null to keep current",
      }),
      draft: Schema.Union(Schema.Boolean, Schema.Undefined).annotations({
        description: "New draft status or undefined to keep current",
      }),
      geometry: Schema.Union(
        Schema.Any,
        Schema.Null,
        Schema.Undefined,
      ).annotations({
        description: "New geometry or null to keep current",
      }),
      body: Schema.Union(Schema.Any, Schema.Null, Schema.Undefined).annotations(
        {
          description: "New body content or null to keep current",
        },
      ),
      featuredImage: Schema.Union(
        Schema.String,
        Schema.Null,
        Schema.Undefined,
      ).annotations({
        description: "UUID of the featured image",
      }),
      media: Schema.Union(
        Schema.Array(Schema.String),
        Schema.Undefined,
      ).annotations({
        description: "Array of media UUIDs associated with this area",
      }),
      events: Schema.Union(
        Schema.Array(Schema.String),
        Schema.Undefined,
      ).annotations({
        description: "Array of event UUIDs associated with this area",
      }),
      updateGeometry: Schema.Union(
        Schema.Boolean,
        Schema.Undefined,
      ).annotations({
        description:
          "If true, fetch new coordinates from the label using geocoding",
      }),
    }),
  );

  server.registerTool(
    EDIT_AREA,
    {
      description: "Update an existing area in the database.",
      annotations: { destructiveHint: true },
      inputSchema: editAreaInputSchema,
    },
    async (opts) => {
      const {
        id,
        label,
        slug,
        draft,
        geometry,
        body,
        featuredImage,
        media,
        events,
        updateGeometry,
      } = opts ?? {};

      if (!id) {
        throw new Error("Area ID is required");
      }

      try {
        // Decode through the flow's body schema so every optional field becomes
        // an fp-ts-compatible Option (the flow reads `_tag` off them via
        // fp.O.filter/map/chain) and leaves (UUID, geometry, BlockNote document)
        // are validated. Plain values would crash the flow's Option operations
        // or be silently stripped by foldOptionals.
        const decodeBody = Schema.decodeUnknownEither(
          Schema.Struct({ id: UUID, ...EditAreaBody.fields }),
        );
        const decoded = decodeBody({
          id,
          label,
          slug,
          draft,
          geometry,
          body,
          featuredImage,
          media,
          events,
          updateGeometry,
        });

        if (fp.E.isLeft(decoded)) {
          throw new Error(`Invalid edit_area input: ${decoded.left.message}`);
        }

        // Call editArea flow with context
        const te = editArea(
          asFlowInput<Parameters<typeof editArea>[0]>(decoded.right),
        )(ctx);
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
};
