import { URL } from "@liexp/io/lib/http/Common/URL.js";
import { Schema } from "effect";

export const AIBotConfig = Schema.Struct({
  api: Schema.Struct({
    url: URL,
    mcp: URL,
  }),
}).annotations({
  title: "AIBotConfig",
});

export type AIBotConfig = typeof AIBotConfig.Encoded;
