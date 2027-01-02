<!-- purpose: Code conventions, fp-ts/Effect patterns, review rules, and idioms. Read before introducing new patterns or reviewing code. -->
# Design Patterns

<!-- exodia:section:intro -->
> **Progressive disclosure:** this file holds guardrails only (do/don't, 2-3 lines each). Detailed explanations in `docs/development/`.

<!-- exodia:section:body -->

## fp-ts Patterns

- Always use `pipe` for transformations. Never chain methods imperatively.
- Main types: `fp.TE` (TaskEither), `fp.RTE` (ReaderTaskEither), `fp.O` (Option), `fp.E` (Either), `fp.A` (Array).
- Import: `import { fp, pipe } from "@liexp/core/lib/fp/index.js"`.
- Backend flows are `ReaderTaskEither<Context, ServerError, Result>` — dependency-inject context, never import it directly.
- In tests: `await pipe(myFunction(input)(ctx), throwTE)` — use `throwTE` from `@liexp/shared/lib/utils/fp.utils.js`.

## Effect/Schema

- Use only for HTTP schema definitions. Never use Effect runtime in business logic pipelines.
- All structured output schemas: every property required. `Schema.NullOr(T)` not `Schema.optional(T)`.
- Date fields in schemas: `Schema.DateFromString`. No manual `new Date()` in commands.

## Import Rules

- Always `.js` extension on all imports (even `.ts` source files).
- Import order: external → `@liexp/*` packages → internal.
- Use `type` for type-only imports.
- Import from `lib/` paths (build output): `@liexp/core/lib/fp/index.js` — never `src/`.
- ESLint enforces this; violations are caught at lint time.

## Error Handling

- All internal errors extend `IOError` from `@ts-endpoint/core`.
- Express middleware: `errorHandler(ctx)` from `@liexp/backend`.
- Frontend: `toAPIError(error).message` — never raw `error.message`.
- React: `<ErrorBox error={error} />` or `<ErrorBoundary FallbackComponent={ErrorBox} />`.
- Only validate at boundaries: user input and external API responses.

## Code Quality

- No `console.log` — use the context logger: `ctx.logger.info.log(...)`.
- No comments unless the WHY is non-obvious. No docstrings.
- No `any` without explicit justification.
- No abstractions for < 3 use cases. Duplicate 2 times; abstract on the 3rd.
- Prefix unused variables with underscore: `_unused`.

## Endpoint / Route Pattern

- Custom endpoints: define in `packages/@liexp/shared/src/endpoints/api/`.
- Register with: `AddEndpoint(r)(Endpoints.Resource.Custom.EndpointName, handler)`.
- Flows (backend): `ReaderTaskEither<Context, ServerError, Result>` in `packages/@liexp/backend/src/flows/`.
- Frontend queries: `Queries.Resource.Custom.Name.useQuery(...)` via `useEndpointQueries()` hook.

## MCP Tools

- Define tools with `defineMcpTool(Schema.Struct({...}), handler)` (`services/api/src/routes/mcp/tools/helpers.ts`); it yields the Zod `inputSchema` for `server.registerTool` plus a typed handler `(input, extra?)`.
- Optional fields: `Schema.OptionFromNullishToNull` / `Schema.OptionFromUndefinedOr` so flows receive fp-ts-compatible Options (plain values crash flows reading `_tag`).
- Handler `extra` is the SDK `RequestHandlerExtra` — use `extra?.authInfo?.extra?.userId` for creator attribution.

## Seeders

- Seeders are for PG-table reference data only (e.g. `nations.seeder.ts`); content data (events, actors, groups, media, links) is ingested through the API/MCP tools into the DB.
- Seeder pattern: find-or-create by unique field; repair pass merges missing ManyToMany join rows (union), never replaces. ManyToMany relations assigned as entity instances, not UUID arrays.

## Actor vs Group

- Actor = individual person (fullName, unique username, nationalities, bornOn/diedOn). Group = organizational container (name, required 6-char hex color, `kind` Public|Private, members via GroupMemberEntity join with startDate/endDate).
- EventV2Entity actors/groups live in the payload JSON (`owners`/`authors`), NOT join tables — no event_actors/event_groups tables exist.

## Commit Conventions

Format: `<type>(<scope>): <description>`.
Types: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `build`, `revert`, `release`.
Scopes: `workspace`, `deps`, `deps-dev`, `core`, `shared`, `test`, `api`, `web`, `admin`, `worker`, `agent`, `ui`, `backend`.

## Pre-Commit Checklist

1. `pnpm format` (Prettier)
2. `pnpm lint` (ESLint)
3. `pnpm typecheck` (tsc)
4. `pnpm vitest` (tests)
5. `pnpm build` (compilation)

## L3 Data

<!-- exodia:section:l3 -->

- `reviews.jsonl`: findings from PR reviews that revealed bugs or near-misses.
