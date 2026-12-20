import { ActorEntity } from "@liexp/backend/lib/entities/Actor.entity.js";
import { MediaEntity } from "@liexp/backend/lib/entities/Media.entity.js";
import { toActorEntity } from "@liexp/backend/lib/test/utils/entities/index.js";
import { saveUser } from "@liexp/backend/lib/test/utils/user.utils.js";
import { type UUID, uuid } from "@liexp/io/lib/http/Common/UUID.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { ActorArb } from "@liexp/test/lib/arbitrary/Actor.arbitrary.js";
import { fc } from "@liexp/test/lib/index.js";
import * as IO from "fp-ts/lib/IO.js";
import { pipe } from "fp-ts/lib/function.js";
import { beforeAll, describe, expect, test } from "vitest";
import { type AppTest, GetAppTest } from "../../../../test/AppTest.js";
import {
  createAgentServiceClient,
  createServiceClientTokenWithUserId,
} from "../../../utils/serviceClientTokenGenerator.js";

/**
 * Helper to send an MCP tool call request and return the parsed response.
 * Follows the MCP protocol: initialize, then initialize notification, then tool call.
 */
async function callMcpTool(
  Test: AppTest,
  token: string,
  toolName: string,
  args: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  // The endpoint is stateless: no initialize handshake or session is needed.
  // A stale `mcp-session-id` (e.g. from before an API restart) must be ignored.
  const toolRequest = {
    jsonrpc: "2.0",
    id: Math.floor(Math.random() * 100000),
    method: "tools/call",
    params: {
      name: toolName,
      arguments: args,
    },
  };

  const response = await Test.req
    .post("/mcp")
    .set("Authorization", `Bearer ${token}`)
    .set("Content-Type", "application/json")
    .set("Accept", "application/json, text/event-stream")
    .set("mcp-session-id", "stale-session-id-from-before-restart")
    .send(toolRequest);

  // Authentication should pass (not 401/403)
  expect([401, 403]).not.toContain(response.status);

  if (response.status !== 200) {
    Test.ctx.logger.debug.log(
      `Tool ${toolName} response status:`,
      response.status,
    );
    Test.ctx.logger.debug.log("Response body:", response.body);
  }

  // Parse the JSON-RPC response
  const body = response.body as Record<string, unknown>;
  if (body.error) {
    throw new Error(
      `MCP tool ${toolName} error: ${JSON.stringify(body.error)}`,
    );
  }

  const resultBody = body.result as Record<string, unknown> | undefined;
  const content = resultBody?.content as readonly {
    text?: string;
    type?: string;
  }[];
  if (!content || content.length === 0) {
    throw new Error(`MCP tool ${toolName} returned no content`);
  }

  const text = content[0].text;
  if (typeof text !== "string") {
    throw new Error(`MCP tool ${toolName} returned non-string content`);
  }

  // If the text looks like an error message, handle it gracefully
  if (
    text.startsWith("Failed to") ||
    text.startsWith("Error:") ||
    text.startsWith("MCP error")
  ) {
    throw new Error(`MCP tool ${toolName} returned error: ${text}`);
  }

  return JSON.parse(text);
}

describe("MCP CRUD Tools E2E Tests", () => {
  let Test: AppTest;
  let serviceClientToken: string;

  beforeAll(async () => {
    Test = await GetAppTest();

    const { token } = pipe(
      createAgentServiceClient({ jwt: Test.ctx.jwt }),
      IO.chainFirst((result) =>
        IO.of(
          Test.ctx.logger.debug.log(
            "Created service client for CRUD tests:",
            result.serviceClient.id,
          ),
        ),
      ),
    )();

    serviceClientToken = token;
  });

  // ============================================================
  // Actors CRUD
  // ============================================================
  describe("Stateless transport", () => {
    test("initialize returns no session and tools/list works without one", async () => {
      const headers = {
        Authorization: `Bearer ${serviceClientToken}`,
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      };
      const init = await Test.req
        .post("/mcp")
        .set(headers)
        .send({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: {
            protocolVersion: "2024-11-05",
            capabilities: {},
            clientInfo: { name: "test-client", version: "1.0.0" },
          },
        });
      expect(init.status).toBe(200);
      expect(init.headers["mcp-session-id"]).toBeUndefined();

      const list = await Test.req
        .post("/mcp")
        .set(headers)
        .set("mcp-session-id", "stale-session-id")
        .send({ jsonrpc: "2.0", id: 2, method: "tools/list" });
      expect(list.status).toBe(200);
      expect(
        (list.body as { result: { tools: unknown[] } }).result.tools.length,
      ).toBeGreaterThan(0);
    });

    test("GET /mcp is not allowed (no SSE sessions)", async () => {
      const res = await Test.req
        .get("/mcp")
        .set("Authorization", `Bearer ${serviceClientToken}`);
      expect(res.status).toBe(405);
    });
  });

  describe("Actors CRUD", () => {
    test("findActors - returns paginated results", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_actors",
        {},
      );
      expect(result).toHaveProperty("actors");
      expect(Array.isArray(result.actors)).toBe(true);
      expect(result).toHaveProperty("total");
      expect(typeof result.total).toBe("number");
    });

    test("findActors - ids filter restricts results to given UUIDs", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_actors",
        {
          ids: ["00000000-0000-4000-8000-000000000000"],
        },
      );
      expect(result.actors).toEqual([]);
      expect(result.total).toBe(0);
    });

    test("findActors - validates input schema (invalid sort field)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "find_actors", {
          sort: "invalidField",
        }),
      ).rejects.toThrow();
    });

    test("createActor - validates input schema (missing required fields)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "create_actor", {}),
      ).rejects.toThrow();
    });

    test("createActor - persists an actor from minimal fields and it is findable", async () => {
      // Regression for HOM-1913: create_actor with only the required fields
      // (username/fullName/color) used to fall through to the search-only
      // branch and return { success: true } without saving anything.
      const username = `tapie-${Date.now()}`;
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "create_actor",
        {
          username,
          fullName: "Bernard Tapie",
          color: "8e44ad",
        },
      );

      // A persisted actor is returned as a full record, not { success: true }.
      expect(result).not.toHaveProperty("success");
      expect(result.username).toBe(username);
      expect(result.fullName).toBe("Bernard Tapie");
      expect(typeof result.id).toBe("string");

      // The created actor must be retrievable via find_actors by fullName.
      const found = await callMcpTool(Test, serviceClientToken, "find_actors", {
        fullName: "Tapie",
      });
      expect(found.total).toBeGreaterThanOrEqual(1);
      expect(
        (found.actors as { username: string }[]).some(
          (a) => a.username === username,
        ),
      ).toBe(true);
    });

    test("createActor - persists an actor with all optional fields", async () => {
      const username = `full-actor-${Date.now()}`;
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "create_actor",
        {
          username,
          fullName: "Full Field Actor",
          color: "13ac44",
          excerpt: [
            {
              type: "paragraph",
              id: "b1",
              props: {},
              content: [{ type: "text", text: "short bio" }],
              children: [],
            },
          ],
          nationalities: [],
          body: [
            {
              type: "paragraph",
              id: "b2",
              props: {},
              content: [{ type: "text", text: "long bio" }],
              children: [],
            },
          ],
          bornOn: "1943-11-10",
          diedOn: "2021-05-19",
        },
      );

      expect(result).not.toHaveProperty("success");
      expect(result.username).toBe(username);
      expect(typeof result.id).toBe("string");

      const found = await callMcpTool(Test, serviceClientToken, "find_actors", {
        ids: [result.id as string],
      });
      expect(found.total).toBe(1);
    });

    test("editActor - validates input schema (missing id)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "edit_actor", {
          fullName: "No ID actor",
        }),
      ).rejects.toThrow();
    });
  });

  // ============================================================
  // Groups CRUD
  // ============================================================
  describe("Groups CRUD", () => {
    test("findGroups - returns paginated results", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_groups",
        {},
      );
      expect(result).toHaveProperty("groups");
      expect(Array.isArray(result.groups)).toBe(true);
      expect(result).toHaveProperty("total");
    });

    test("findGroups - ids filter restricts results to given UUIDs", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_groups",
        {
          ids: ["00000000-0000-4000-8000-000000000000"],
        },
      );
      expect(result.groups).toEqual([]);
      expect(result.total).toBe(0);
    });

    test("findGroups - pages with start/end as JSON numbers", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const ids = await Promise.all(
        ["a", "b"].map(async (tag) => {
          const created = (await callMcpTool(
            Test,
            serviceClientToken,
            "create_group",
            {
              name: `MCP Paging ${tag} ${suffix}`,
              username: `mcp-paging-${tag}-${suffix}`,
              color: "00ff00",
              kind: "Public",
            },
          )) as { group: { id: string } };
          return created.group.id;
        }),
      );

      const first = (await callMcpTool(
        Test,
        serviceClientToken,
        "find_groups",
        {
          ids,
          sort: "id",
          order: "ASC",
          start: 0,
          end: 1,
        },
      )) as { groups: { id: string }[]; total: number };

      expect(first.groups.length).toBe(1);
      expect(first.total).toBe(ids.length);

      const second = (await callMcpTool(
        Test,
        serviceClientToken,
        "find_groups",
        {
          ids,
          sort: "id",
          order: "ASC",
          start: 1,
          end: 1,
        },
      )) as { groups: { id: string }[] };

      expect(second.groups.length).toBe(1);
      expect(second.groups[0].id).not.toBe(first.groups[0].id);
    });

    test("findGroups - pages with start/end as strings", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const ids = await Promise.all(
        ["a", "b"].map(async (tag) => {
          const created = (await callMcpTool(
            Test,
            serviceClientToken,
            "create_group",
            {
              name: `MCP PagingStr ${tag} ${suffix}`,
              username: `mcp-pagingstr-${tag}-${suffix}`,
              color: "0000ff",
              kind: "Public",
            },
          )) as { group: { id: string } };
          return created.group.id;
        }),
      );

      const first = (await callMcpTool(
        Test,
        serviceClientToken,
        "find_groups",
        {
          ids,
          sort: "id",
          order: "ASC",
          start: "0",
          end: "1",
        },
      )) as { groups: { id: string }[] };

      expect(first.groups.length).toBe(1);

      const second = (await callMcpTool(
        Test,
        serviceClientToken,
        "find_groups",
        {
          ids,
          sort: "id",
          order: "ASC",
          start: "1",
          end: "1",
        },
      )) as { groups: { id: string }[] };

      expect(second.groups.length).toBe(1);
      expect(second.groups[0].id).not.toBe(first.groups[0].id);

      // unparsable offsets are rejected instead of silently paging with NaN
      await expect(
        callMcpTool(Test, serviceClientToken, "find_groups", {
          ids,
          start: "abc",
        }),
      ).rejects.toThrow();
    });

    test("findLinks - accepts paging arguments", async () => {
      const result = await callMcpTool(Test, serviceClientToken, "find_links", {
        start: 0,
        end: 5,
      });
      expect(Array.isArray(result.links)).toBe(true);

      const asStrings = await callMcpTool(
        Test,
        serviceClientToken,
        "find_links",
        {
          start: "0",
          end: "5",
        },
      );
      expect(Array.isArray(asStrings.links)).toBe(true);
    });

    test("findEvents - accepts paging arguments", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_events",
        {
          start: 0,
          end: 5,
        },
      );
      expect(Array.isArray(result.events)).toBe(true);

      const asStrings = await callMcpTool(
        Test,
        serviceClientToken,
        "find_events",
        { start: "0", end: "5" },
      );
      expect(Array.isArray(asStrings.events)).toBe(true);
    });

    test("findGroups - validates input schema (invalid sort field)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "find_groups", {
          sort: "invalidField",
        }),
      ).rejects.toThrow();
    });

    test("createGroup - validates input schema (missing required fields)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "create_group", {}),
      ).rejects.toThrow();
    });

    test("createGroup/editGroup - edit applies fields and string body becomes BlockNote", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_group",
        {
          name: `MCP Group ${suffix}`,
          username: `mcp-group-${suffix}`,
          color: "ff0000",
          kind: "Public",
        },
      )) as { group: { id: string } };

      const edited = (await callMcpTool(
        Test,
        serviceClientToken,
        "edit_group",
        {
          id: created.group.id,
          name: `MCP Group Edited ${suffix}`,
          body: "first\nsecond",
        },
      )) as { group: { name: string; body: unknown } };

      expect(edited.group.name).toBe(`MCP Group Edited ${suffix}`);
      expect(Array.isArray(edited.group.body)).toBe(true);
    });

    test("editGroup - adds a member given as a plain object", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const actor = await pipe(
        fc.sample(ActorArb, 1)[0],
        toActorEntity,
        (a) => ({ ...a, id: uuid() }),
        (a) => Test.ctx.db.save(ActorEntity, [a]),
        throwTE,
      );
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_group",
        {
          name: `MCP Group ${suffix}`,
          username: `mcp-group-m-${suffix}`,
          color: "ff0000",
          kind: "Public",
        },
      )) as { group: { id: string } };

      const edited = (await callMcpTool(
        Test,
        serviceClientToken,
        "edit_group",
        {
          id: created.group.id,
          members: [
            { actor: actor[0].id, startDate: "2020-01-01", body: "founder" },
          ],
        },
      )) as { group: { members: unknown[] } };

      expect(edited.group.members).toHaveLength(1);
    });

    test("createGroupMember - adds actor to group with role body", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_group",
        {
          name: `MCP Members ${suffix}`,
          username: `mcp-members-${suffix}`,
          color: "00ff00",
          kind: "Public",
        },
      )) as { group: { id: string } };

      const [actor] = fc.sample(ActorArb, 1).map(toActorEntity);
      await throwTE(Test.ctx.db.save(ActorEntity, [actor]));

      const result = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_group_member",
        {
          group: created.group.id,
          actor: actor.id,
          startDate: "2020-01-02",
          body: "President",
        },
      )) as {
        groupMember: {
          id: string;
          group: string;
          actor: string;
          body: unknown;
        };
      };

      expect(result.groupMember.group).toBe(created.group.id);
      expect(result.groupMember.actor).toBe(actor.id);
      expect(Array.isArray(result.groupMember.body)).toBe(true);
    });

    test("createGroupMember - rejects invalid start date", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "create_group_member", {
          group: "00000000-0000-4000-8000-000000000000",
          actor: "00000000-0000-4000-8000-000000000001",
          startDate: "not-a-date",
        }),
      ).rejects.toThrow();
    });

    test("editGroup - validates input schema (missing id)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "edit_group", {
          name: "No ID group",
        }),
      ).rejects.toThrow();
    });
  });

  // ============================================================
  // Events CRUD
  // ============================================================
  describe("Events CRUD", () => {
    test("findEvents - returns paginated results", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_events",
        {},
      );
      expect(result).toHaveProperty("events");
      expect(Array.isArray(result.events)).toBe(true);
      expect(result).toHaveProperty("total");
    });

    test("createEvent - validates input schema (missing required fields)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "create_event", {}),
      ).rejects.toThrow();
    });

    test("createEvent - rejects a Death event without victim", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "create_event", {
          type: "Death",
          date: "2024-01-01",
        }),
      ).rejects.toThrow();
    });

    test("createEvent/editEvent - persist the type-specific payload", async () => {
      const [victim, other] = fc.sample(ActorArb, 2).map(toActorEntity);
      await throwTE(Test.ctx.db.save(ActorEntity, [victim, other]));

      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_event",
        {
          type: "Death",
          date: "2024-01-01",
          victim: victim.id,
          excerpt: "line one\nline two",
        },
      )) as { event: { id: string; payload: { victim: string } } };

      expect(created.event.payload.victim).toBe(victim.id);

      // the event must be really persisted: fetchable by id
      const found = (await callMcpTool(
        Test,
        serviceClientToken,
        "find_events",
        {
          ids: [created.event.id],
        },
      )) as { events: { id: string; payload: { victim: string } }[] };
      expect(found.events.map((e) => e.id)).toEqual([created.event.id]);

      // payload edits must not be silently dropped
      const edited = (await callMcpTool(
        Test,
        serviceClientToken,
        "edit_event",
        {
          id: created.event.id,
          victim: other.id,
        },
      )) as { event: { payload: { victim: string } } };
      expect(edited.event.payload.victim).toBe(other.id);
    });

    test("editEvent - validates input schema (missing id)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "edit_event", {
          name: "No ID event",
        }),
      ).rejects.toThrow();
    });

    test("editEvent - links: accepts existing UUIDs, reports missing ones (HOM-1915)", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_event",
        {
          type: "Uncategorized",
          title: "HOM-1915 links regression event",
          date: "2024-01-01",
        },
      )) as { event: { id: string } };

      const link = (await callMcpTool(Test, serviceClientToken, "create_link", {
        url: `https://example.com/hom-1915-event-${suffix}`,
      })) as { link: { id: string } };

      // a valid link UUID must be accepted and reflected on the event
      const edited = (await callMcpTool(
        Test,
        serviceClientToken,
        "edit_event",
        {
          id: created.event.id,
          links: [link.link.id],
        },
      )) as { event: { id: string; links: string[] } };
      expect(edited.event.id).toBe(created.event.id);
      expect(edited.event.links).toEqual([link.link.id]);

      // before the fix, a nonexistent link UUID failed with the opaque
      // "Failed to edit event: Failed to edit event" (raw FK violation)
      await expect(
        callMcpTool(Test, serviceClientToken, "edit_event", {
          id: created.event.id,
          links: ["00000000-0000-4000-8000-000000000000"],
        }),
      ).rejects.toThrow(/Link not found/);
    });
  });

  // ============================================================
  // Links CRUD
  // ============================================================
  describe("Links CRUD", () => {
    test("findLinks - returns paginated results", async () => {
      const result = await callMcpTool(
        Test,
        serviceClientToken,
        "find_links",
        {},
      );
      expect(result).toHaveProperty("links");
      expect(Array.isArray(result.links)).toBe(true);
      expect(result).toHaveProperty("total");
    });

    test("findLinks - ids filter restricts results to given UUIDs", async () => {
      const result = await callMcpTool(Test, serviceClientToken, "find_links", {
        ids: ["00000000-0000-4000-8000-000000000000"],
      });
      expect(result.links).toEqual([]);
      expect(result.total).toBe(0);
    });

    test("findLinks - validates input schema (invalid sort)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "find_links", {
          sort: "invalidField",
        }),
      ).rejects.toThrow();
    });

    test("createLink - validates input schema (missing url)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "create_link", {}),
      ).rejects.toThrow();
    });

    test("createLink - persists the link so find_links can retrieve it (HOM-1915)", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_link",
        {
          url: `https://example.com/hom-1915-${suffix}`,
        },
      )) as { link: { id: string }; created: boolean };

      expect(created.created).toBe(true);
      expect(created.link.id).toBeTruthy();

      // the link must be really persisted: fetchable by id
      const found = (await callMcpTool(Test, serviceClientToken, "find_links", {
        ids: [created.link.id],
      })) as { links: { id: string }[]; total: number };
      expect(found.total).toBe(1);
      expect(found.links[0].id).toBe(created.link.id);
    });

    test("editLink - validates input schema (missing id)", async () => {
      await expect(
        callMcpTool(Test, serviceClientToken, "edit_link", {
          title: "No ID link",
        }),
      ).rejects.toThrow();
    });
  });

  describe("Areas CRUD", () => {
    test("findAreas - returns paginated results filtered by ids", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_area",
        {
          label: `MCP Area ${suffix}`,
          slug: `mcp-area-${suffix}`,
          draft: true,
          geometry: { type: "Point", coordinates: [9.0, 45.0] },
        },
      )) as { area: { id: string; label: string } };

      const found = (await callMcpTool(Test, serviceClientToken, "find_areas", {
        ids: [created.area.id],
      })) as { areas: { id: string; label: string }[]; total: number };

      expect(found.total).toBe(1);
      expect(found.areas[0].id).toBe(created.area.id);
      expect(found.areas[0].label).toBe(`MCP Area ${suffix}`);
    });

    test("editArea - updates label and keeps other fields (HOM-1890)", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_area",
        {
          label: `MCP Area ${suffix}`,
          slug: `mcp-area-${suffix}`,
          draft: true,
        },
      )) as { area: { id: string; label: string; slug: string } };

      // Minimal edit: only id + label. Before the fix this crashed with
      // "Cannot read properties of undefined (reading '_tag')" because the
      // handler passed plain values where the flow expects fp-ts Options.
      const edited = (await callMcpTool(Test, serviceClientToken, "edit_area", {
        id: created.area.id,
        label: `Renamed Area ${suffix}`,
      })) as {
        area: { id: string; label: string; slug: string; draft: boolean };
      };

      expect(edited.area.id).toBe(created.area.id);
      expect(edited.area.label).toBe(`Renamed Area ${suffix}`);
      expect(edited.area.slug).toBe(`mcp-area-${suffix}`);
      expect(edited.area.draft).toBe(true);
    });

    test("editArea - updateGeometry fetches coordinates via geocoding", async () => {
      const suffix = Math.random().toString(36).slice(2, 8);
      const created = (await callMcpTool(
        Test,
        serviceClientToken,
        "create_area",
        {
          label: `MCP Geo Area ${suffix}`,
          slug: `mcp-geo-area-${suffix}`,
          draft: true,
        },
      )) as { area: { id: string } };

      Test.mocks.axios.get.mockResolvedValueOnce({
        status: 200,
        data: [
          {
            display_name: "Bergamo, Italy",
            place_id: "1",
            lat: "45.7",
            lon: "9.6",
          },
        ],
      });

      const edited = (await callMcpTool(Test, serviceClientToken, "edit_area", {
        id: created.area.id,
        label: "Bergamo",
        updateGeometry: true,
        geometry: { type: "Point", coordinates: [0, 0] },
      })) as { area: { geometry: { type: string; coordinates: number[] } } };

      expect(edited.area.geometry).toEqual({
        type: "Point",
        coordinates: [9.6, 45.7],
      });
    });
  });

  describe("Media edit", () => {
    test("editMedia - updates description and keeps location/label", async () => {
      const user = await saveUser(Test.ctx, ["admin:create"]);
      const { token } = createServiceClientTokenWithUserId(
        "agent",
        ["admin:read", "mcp:tools"],
        user.id,
      )(Test.ctx)();

      Test.mocks.axios.get.mockResolvedValueOnce({ status: 200, data: {} });
      Test.mocks.redis.publish.mockResolvedValue(1);

      const id = Math.random().toString(36).slice(2);
      const created = await callMcpTool(Test, token, "create_media", {
        location: `https://www.youtube.com/watch?v=${id}`,
        type: "iframe/video",
        label: `mcp-${id}`,
      });
      const [{ id: mediaId }] = (created.media ?? created) as { id: string }[];

      const edited = (await callMcpTool(Test, token, "edit_media", {
        id: mediaId,
        description: "edited by agent",
      })) as { description?: string; label?: string };

      expect(edited.description).toBe("edited by agent");
      expect(edited.label).toBe(`mcp-${id}`);
    });
  });

  describe("Media creator attribution", () => {
    test("createMedia - attributes media to the authenticated caller", async () => {
      const user = await saveUser(Test.ctx, ["admin:create"]);
      const { token } = createServiceClientTokenWithUserId(
        "agent",
        ["admin:read", "mcp:tools"],
        user.id,
      )(Test.ctx)();

      Test.mocks.axios.get.mockResolvedValueOnce({
        status: 200,
        data: {},
      });
      Test.mocks.redis.publish.mockResolvedValue(1);

      const id = Math.random().toString(36).slice(2);
      const result = await callMcpTool(Test, token, "create_media", {
        location: `https://www.youtube.com/watch?v=${id}`,
        type: "iframe/video",
        label: `mcp-${id}`,
      });

      const media = (result.media ?? result) as { creator?: string }[];
      const saved = await Test.ctx.db.manager.findOne(MediaEntity, {
        where: { id: (media[0] as unknown as { id: UUID }).id },
        relations: { creator: true },
      });
      expect(saved?.creator?.id).toBe(user.id);
    });
  });
});
