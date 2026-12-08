import { NODE_ENV } from "@liexp/core/lib/env/node-env.js";
import { fp, pipe } from "@liexp/core/lib/fp/index.js";
import { OptionFromNullishToNull } from "@liexp/io/lib/http/Common/OptionFromNullishToNull.js";
import { DecodeError } from "@liexp/io/lib/http/Error/DecodeError.js";
import { Schema } from "effect";
import { type Either } from "fp-ts/lib/Either.js";
import { type AIBotError } from "#common/error/index.js";

const ENV = Schema.Struct({
  NODE_ENV,
  DEBUG: OptionFromNullishToNull(Schema.String),
  API_TOKEN: OptionFromNullishToNull(Schema.String),
  AGENT_API_KEY: Schema.String,
  // Base URL of the agent chat backend ai-bot talks to. Kept out of the
  // JSON config so a deployment can repoint it without editing that file.
  AGENT_API_URL: Schema.optionalWith(Schema.String, {
    default: () => "http://agent.prod.svc.cluster.local/v1",
  }),
  // Bounds how long ai-bot waits for the agent chat backend's response, so it
  // must stay >= that backend's own request timeout.
  AGENT_REQUEST_TIMEOUT_MS: Schema.optional(Schema.NumberFromString),
  // error tracking
  SENTRY_DSN: Schema.optionalWith(Schema.NullOr(Schema.String), {
    default: () => null,
  }),
}).annotations({
  title: "ENV",
});
type ENV = typeof ENV.Type;

const parseENV = (env: unknown): Either<AIBotError, ENV> => {
  return pipe(
    env,
    Schema.decodeUnknownEither(ENV),
    fp.E.mapLeft((e) => DecodeError.of("Failed to parse process.env", e)),
  );
};

export { ENV, parseENV };
