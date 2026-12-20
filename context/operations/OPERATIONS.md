<!-- purpose: Dev and prod commands, environment setup, K8s access, migrations, queue operations. Read before running any infrastructure commands. -->
# Operations

<!-- exodia:section:intro -->
Two environments: `liexp.dev` (local Docker Compose, dev DB) and `lies.exposed` (production Kubernetes). Never run destructive operations against production without explicit user confirmation.

## Environments

<!-- exodia:section:environments -->

| Env | Runtime | DB access | Notes |
|-----|---------|-----------|-------|
| `liexp.dev` | Docker Compose | `mcp__api-liexp-dev-db__query` MCP tool | Dev only — not production |
| `lies.exposed` | Kubernetes (Helm) | No direct MCP access | Use kubectl |

See `context/operations/variants.yaml` for env-specific differences.

## Development Commands

<!-- exodia:section:dev-commands -->

```bash
# Start all infrastructure (DB, Redis)
docker compose up -d db.liexp.dev

# Start a service in dev mode
pnpm --filter api dev
pnpm --filter agent dev

# Build a package with its dependencies
pnpm --filter @liexp/shared... build

# Build all packages
pnpm -r build

# Run migrations (reads services/api/build/migrations: build api first)
pnpm --filter api migration:run

# Replace the local dev DB (compose db.liexp.dev) with a prod dump.
# pg_dump runs in the prod db pod via kubectl (context home-server); no local
# Postgres client needed. Dumps land in services/api/temp/db/dump (git-ignored).
pnpm --filter api db:restore:prod          # dump + restore (asks first)
pnpm --filter api db:dump:prod             # dump only
pnpm --filter api db:restore:prod --from <file.sql.gz>

# Lint / typecheck / test
pnpm --filter api run lint
pnpm --filter api run typecheck
pnpm --filter api run test
```

## Quality Checks

<!-- exodia:section:quality -->

```bash
pnpm format       # Prettier
pnpm lint         # ESLint across workspace
pnpm typecheck    # tsc across workspace
pnpm vitest       # Vitest tests
pnpm build        # Full build
```

Always run all five before committing.

### Pre-push hook (docker optional)

`.husky/pre-push` builds changed packages, runs knip, lint and `vitest --changed` (root `vitest.config.mjs` projects, which include api, agent and worker). Docker is **not** required: api/worker DB tests run on in-process PGlite and agent tests use a fake DB. The docker-based app smoke test (`scripts/healthcheck.sh`) is opt-in: `PREPUSH_HEALTHCHECK=1 git push`. There is no post-push hook.

## Kubernetes Access

<!-- exodia:section:kubernetes -->

See `docs/development/kubernetes.md` for full cluster access guide.

```bash
# List pods in production namespace
kubectl -n liexp get pods

# Tail a service log
kubectl -n liexp logs -f deployment/api

# Port-forward for local access
kubectl -n liexp port-forward svc/api 3010:3010
```

## LocalAI

<!-- exodia:section:localai -->

- Endpoint: `https://ai.lies.exposed/v1`
- Update model configs via API (`POST /models/edit/<model-name>`) — files on server are root-owned, no SSH/scp.
- After container restart, agent service also needs restart (Docker DNS re-resolution).
- See `MEMORY.md` → LocalAI section for model config gotchas.

## Queue Operations

<!-- exodia:section:queues -->

Queue status flow: `pending → processing → done → completed` (or `→ failed`).

```bash
# Check pending queue jobs (via API)
curl http://localhost:3010/v1/queues?status=pending

# Re-queue a failed job — use Admin UI or API
POST /v1/queues/:id { status: "pending" }
```

## Releases

<!-- exodia:section:releases -->

Release PRs are opened by release-please with a **human-owned fine-grained PAT** (`RELEASE_PLEASE_TOKEN`, falling back to `secrets.GITHUB_TOKEN` until that secret exists). A PR authored by `github-actions[bot]` gets every `pull_request` CI run it triggers held at `action_required` (zero jobs) until approved, so the checks required by the `no-push-force` ruleset never report and the release PR stays `BLOCKED`.

- PAT setup: **Contents** and **Pull requests** *Read & write* (add *Issues* only if labels fail to apply), repository access restricted to `lies-exposed/lies.exposed`, then `gh secret set RELEASE_PLEASE_TOKEN`.
- An already-stuck bot PR: approve its held run from the Actions tab, or merge it as admin.

## Provider Credentials (prod)

<!-- exodia:section:provider-credentials -->

Prod secrets live in `home-server` cluster, namespace `prod`, as `<service>-env` Secrets (HOM-1813/HOM-1887). Where each provider credential lives and how to rotate it:

| Credential | Secret(s) | Provider / rotation |
|------------|-----------|---------------------|
| `OPENAI_API_KEY` | `agent-env` | **LocalAI gateway**, not api.openai.com (`OPENAI_BASE_URL` → `localai-gateway.home-workstation.lan:30080`, model `rhino-coder`). The key is the shared `LOCALAI_API_KEY` on the `home-workstation` cluster (`local` ns): `localai-secret`, `localai-gateway-env`, plus consumers `immobiliare-mcp-env`, `paperclip-env`, `crypto-bot*-env`, `forex-bot-env`. Rotate = generate new key, patch all of them, rollout restart `localai`, `localai-gateway`, `immobiliare-mcp`, `paperclip`, `agent`. |
| `BRAVE_API_KEY` | `agent-env` | Brave Search API. Keys are dashboard-only: https://api-dashboard.search.brave.com/app/keys (create new → deploy → delete old). No management API. |
| `GEO_CODE_API_KEY` | `api-env`, `worker-env` | geocode.maps.co (`GEO_CODE_BASE_URL`). Key management is the account page https://geocode.maps.co/account/ (browser login). **Accepted risk (2026-12-20, HOM-1887): not rotated** — the key was exposed in ConfigMaps and the user decided to keep it. If ever replaced: regenerate at the account page, patch both secrets, rollout restart `api` + `worker`. |
| `TG_BOT_TOKEN` | `worker-env` | Bot @lies_exposed_bot. Rotate via @BotFather in Telegram (`/token` → select bot → regenerate); no API. |
| `TELEGRAM_API_ID` / `TELEGRAM_API_HASH` | `worker-env`, `telegram-bot-api-env` | **Accepted risk (2026-12-20, HOM-1887): not rotated.** Telegram pairs api_id+api_hash per app; the only reset path is registering a new app at https://my.telegram.org (browser login), which changes both values. The bot keeps working as long as both are updated together in the two secrets above, but the pair was exposed in ConfigMaps and is treated as acceptable until the next natural app re-registration. |
| `SPACE_ACCESS_KEY_ID` / `SPACE_ACCESS_KEY_SECRET` | `api-env`, `worker-env` | **Self-hosted Silo** (MinIO fork), NOT DigitalOcean Spaces. `home-server` cluster, ns `silo`: S3 `silo.silo.svc:80` (container port 9000), console `silo-console.silo.svc:9090` (container 9001); public `space.lies.exposed` / `space-console.lies.exposed`. `mc` is bundled in the silo pod (`/usr/bin/mc`); root creds in secret `silo-credentials` (`rootUser`/`rootPassword`). Rotate = `mc admin user svcacct add` for a new app key pair (root user `7PgXiNK9My58VAcMK8UL`, policy consoleAdmin), patch both prod secrets, rollout restart api+worker; full root rotation = patch `silo-credentials` + restart the silo deployment. Last rotated 2026-12-20 (HOM-1887): app key `dc5e2af5…`, root creds replaced. |
| `IG_USERNAME` / `IG_PASSWORD` | `api-env`, `worker-env` | Instagram via `instagram-private-api` (username/password login). Rotate = change the account password at instagram.com, then update both secrets and restart `api` + `worker`. |

After changing a secret: `kubectl -n prod rollout restart deployment/<svc>` (the chart has no checksum annotations), then verify `POST /v1/users/login` returns 201 + JWT and service logs are clean.

## L3 Data

<!-- exodia:section:l3 -->

- `variants.yaml`: environment-specific differences and config gotchas.
