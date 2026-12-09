import { type RedisClient } from "@liexp/backend/lib/providers/redis/redis.provider.js";
import { mockedContext } from "@liexp/backend/lib/test/context.js";
import { pipe } from "@liexp/core/lib/fp/index.js";
import { throwTE } from "@liexp/shared/lib/utils/fp.utils.js";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mockDeep } from "vitest-mock-extended";
import { type ServerContext } from "../../../context/context.type.js";
import {
  actorRelationSource,
  eventSource,
  groupMemberSource,
  publishRebuildEntityEdges,
} from "../publishRebuildEntityEdges.flow.js";

type Ctx = Pick<ServerContext, "redis">;

describe(publishRebuildEntityEdges.name, () => {
  const redis = mockDeep<RedisClient>();
  const ctx = mockedContext<Ctx>({ redis });

  beforeEach(() => {
    vi.clearAllMocks();
    redis.client.publish.mockResolvedValue(1);
  });

  it("publishes a rebuild message for each source kind", async () => {
    const sources = [
      eventSource("11111111-1111-1111-1111-111111111111"),
      groupMemberSource("22222222-2222-2222-2222-222222222222"),
      actorRelationSource("33333333-3333-3333-3333-333333333333"),
    ];

    for (const source of sources) {
      await pipe(publishRebuildEntityEdges(source)(ctx), throwTE);
    }

    expect(redis.client.publish).toHaveBeenCalledTimes(3);
    expect(redis.client.publish).toHaveBeenCalledWith(
      "entity-edges:rebuild",
      JSON.stringify({ kind: "event", id: sources[0].id }),
    );
    expect(redis.client.publish).toHaveBeenCalledWith(
      "entity-edges:rebuild",
      JSON.stringify({ kind: "group_member", id: sources[1].id }),
    );
    expect(redis.client.publish).toHaveBeenCalledWith(
      "entity-edges:rebuild",
      JSON.stringify({ kind: "actor_relation", id: sources[2].id }),
    );
  });

  it("succeeds when publishing fails, so the write is not rolled back", async () => {
    const warn = vi.fn();
    ctx.logger.warn.log = warn;
    redis.client.publish.mockRejectedValue(new Error("redis is down"));

    const result = await pipe(
      publishRebuildEntityEdges(
        eventSource("44444444-4444-4444-4444-444444444444"),
      )(ctx),
      throwTE,
    );

    expect(result).toBeUndefined();
    expect(warn).toHaveBeenCalledOnce();

    const [message, kind, id] = warn.mock.calls[0] as [string, string, string];
    expect(message).toBe("Failed to publish entity edge rebuild for %s %s: %O");
    expect(kind).toBe("event");
    expect(id).toBe("44444444-4444-4444-4444-444444444444");
  });
});
