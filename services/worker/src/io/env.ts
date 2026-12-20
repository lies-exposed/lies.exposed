import { BACKEND_ENV, JWT_ENV } from "@liexp/backend/lib/io/ENV.js";
import { Schema } from "effect";

const CRON_ENVS = Schema.Struct({
  TEMP_FOLDER_CLEAN_UP_CRON: Schema.String,
  SOCIAL_POSTING_CRON: Schema.String,
  PROCESS_DONE_JOB_CRON: Schema.String,
  REGENERATE_MEDIA_THUMBNAILS_CRON: Schema.String,
  GITHUB_REPO_STATS_CRON: Schema.String,
}).annotations({ title: "CRON_ENVS" });

const REDIS_ENVS = Schema.Struct({
  REDIS_HOST: Schema.String,
  REDIS_CONNECT: Schema.BooleanFromString,
}).annotations({
  title: "REDIS_ENV",
});

const TG_BOT_ENVS = Schema.Struct({
  TG_BOT_TOKEN: Schema.String,
  TG_BOT_CHAT: Schema.String,
  TG_BOT_USERNAME: Schema.String,
  TG_BOT_POLLING: Schema.BooleanFromString,
  TG_BOT_BASE_API_URL: Schema.String,
  // Instagram integration: disabled unless IG_ENABLED is set to true.
  // Credentials are optional so the worker starts cleanly while disabled.
  IG_ENABLED: Schema.optionalWith(Schema.BooleanFromString, {
    default: () => false,
  }),
  IG_USERNAME: Schema.optional(Schema.String),
  IG_PASSWORD: Schema.optional(Schema.String),
}).annotations({
  title: "TG_BOT_ENV",
});

const GEO_CODE_ENVS = Schema.Struct({
  GEO_CODE_BASE_URL: Schema.String,
  GEO_CODE_API_KEY: Schema.String,
}).annotations({ title: "GEO_CODE_ENV" });

const AGENT_ENVS = Schema.Struct({
  AGENT_API_URL: Schema.String,
}).annotations({ title: "AGENT_ENVS" });

const SERVICES_ENVS = Schema.Struct({
  ...REDIS_ENVS.fields,
  ...TG_BOT_ENVS.fields,
  ...GEO_CODE_ENVS.fields,
  ...AGENT_ENVS.fields,
}).annotations({
  title: "SERVICES_ENVS",
});

export const ENV = Schema.extend(
  Schema.extend(BACKEND_ENV, JWT_ENV),
  Schema.Struct({
    WEB_URL: Schema.String,
    ...SERVICES_ENVS.fields,
    ...CRON_ENVS.fields,
    // error tracking
    SENTRY_DSN: Schema.optionalWith(Schema.NullOr(Schema.String), {
      default: () => null,
    }),
  }),
).annotations({
  title: "ENV",
});

export type ENV = typeof ENV.Type;
