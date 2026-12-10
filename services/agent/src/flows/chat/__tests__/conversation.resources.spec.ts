import { describe, expect, test } from "vitest";
import {
  mergeResources,
  resourcesFromContext,
  resourcesFromToolCalls,
} from "../conversation.resources.js";

const NOW = "2026-12-07T10:00:00.000Z";
const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";

describe("conversation resources", () => {
  test("context link only for a record id", () => {
    expect(
      resourcesFromContext(
        { resource: "events", recordId: A, action: "edit" },
        NOW,
      ),
    ).toEqual([
      { resource: "events", recordId: A, relation: "context", lastSeenAt: NOW },
    ]);
    expect(
      resourcesFromContext({ resource: "events", recordId: null }, NOW),
    ).toEqual([]);
    expect(resourcesFromContext(undefined, NOW)).toEqual([]);
  });

  test("edit tool takes the id from its args", () => {
    expect(
      resourcesFromToolCalls(
        [
          {
            name: "edit_actor",
            args: JSON.stringify({ id: A, fullName: "x" }),
          },
        ],
        NOW,
      ),
    ).toEqual([
      {
        resource: "actors",
        recordId: A,
        relation: "modified",
        lastSeenAt: NOW,
      },
    ]);
  });

  test("matches hub-prefixed snake_case and legacy camelCase names", () => {
    const links = resourcesFromToolCalls(
      [
        {
          name: "lies_exposed-create_social_post",
          args: {},
          result: JSON.stringify({ id: A }),
        },
        { name: "editSocialPost", args: { id: B } },
        { name: "create_group_member", args: {}, result: { id: A } },
      ],
      NOW,
    );
    expect(links.map((l) => [l.resource, l.recordId])).toEqual([
      ["social-posts", A],
      ["social-posts", B],
    ]);
  });

  test("create tool takes the id from its result, any shape", () => {
    const links = resourcesFromToolCalls(
      [
        { name: "create_event", args: {}, result: JSON.stringify({ id: A }) },
        {
          name: "liexp__createLink",
          args: {},
          result: [{ type: "text", text: JSON.stringify({ data: { id: B } }) }],
        },
      ],
      NOW,
    );
    expect(links.map((l) => [l.resource, l.recordId])).toEqual([
      ["events", A],
      ["links", B],
    ]);
  });

  test("edit tool args wrapped in a LangChain input string", () => {
    expect(
      resourcesFromToolCalls(
        [{ name: "edit_event", args: { input: JSON.stringify({ id: B }) } }],
        NOW,
      ).map((l) => l.recordId),
    ).toEqual([B]);
  });

  test("ignores find/unknown tools and unparseable results", () => {
    expect(
      resourcesFromToolCalls(
        [
          { name: "find_actors", args: { ids: [A] }, result: "[]" },
          { name: "create_actor", args: {}, result: "Error: boom" },
          { name: "create_group_member", args: {}, result: { id: A } },
        ],
        NOW,
      ),
    ).toEqual([]);
  });

  test("merge de-duplicates on record and relation, keeping the latest", () => {
    const later = "2026-12-08T00:00:00.000Z";
    const merged = mergeResources(
      [
        {
          resource: "events",
          recordId: A,
          relation: "context",
          lastSeenAt: NOW,
        },
      ],
      [
        {
          resource: "events",
          recordId: A,
          relation: "context",
          lastSeenAt: later,
        },
        {
          resource: "events",
          recordId: A,
          relation: "modified",
          lastSeenAt: later,
        },
      ],
    );
    expect(merged).toHaveLength(2);
    expect(merged.find((r) => r.relation === "context")?.lastSeenAt).toBe(
      later,
    );
  });
});
