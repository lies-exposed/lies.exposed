import { Schema } from "effect";
import { RedisPubSub } from "../../providers/redis/RedisPubSub.js";

export const RebuildEntityEdgesPubSub = RedisPubSub(
  "entity-edges:rebuild",
  Schema.decodeUnknownEither(
    Schema.Struct({
      kind: Schema.Union(
        Schema.Literal("event"),
        Schema.Literal("group_member"),
        Schema.Literal("actor_relation"),
      ),
      id: Schema.String,
    }),
  ),
);
