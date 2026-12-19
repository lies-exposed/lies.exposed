---
name: verify-lies-exposed
description: Drive and prove lies.exposed behavior (admin web UI, public web site, REST API) on an isolated local stack with throwaway data. Use to verify a change in services/api, web, admin or the shared packages in the real app, to reproduce a UI/API bug, or to take screenshots and browser console/network logs.
---

# Verify lies.exposed

One CLI, `scripts/verify.mjs`, runs a private copy of api + web + admin against throwaway Postgres, Redis and S3 (PGSTY Silo, the image home.server runs), and drives it with a Playwright browser that aborts every non-loopback request.

Run everything from the repo root. In zsh, define a function, not a variable:

```sh
v() { node .claude/skills/verify-lies-exposed/scripts/verify.mjs "$@"; }
v help
```

## Safety rules

- Local, test data only. Never use `.env.prod` files or `pnpm dev:alpha`, and never point a command at `*.liexp.dev` or `compose.yml`'s volumes.
- The plain `.env` files are **not** all local: `services/api/.env` has `GEO_CODE_BASE_URL=https://geocode.maps.co` and `services/admin/.env` has `VITE_OPENAI_URL=https://ai.ascariandrea.it/v1`. The CLI overrides both. `v envcheck` lists such hosts and fails if one would reach a service.
- If you add an env var that names a host, add an override in `verify.mjs` and run `v envcheck`.

## Launch

Needs Docker, Node, pnpm, and dependencies installed (`pnpm install --frozen-lockfile`).

```sh
v envcheck
v start      # build, containers, migrations, seed user, api, web, admin, browser
```

Ready means `start` printed `ready` with the URLs and evidence directory. A warm start takes under a minute. The first one also installs Playwright into `~/.cache/lies-exposed-verify/harness` and pulls images. On failure `start` tears down by itself and names the evidence directory holding the logs.

Every start is from an empty database: all migrations run and one user is inserted (`verify` / `verify-local-only`, all admin permissions). There is no other data, so create what a journey needs.

|              | address                                             |
| ------------ | --------------------------------------------------- |
| api          | `http://127.0.0.1:14010/v1`                         |
| web          | `http://127.0.0.1:14020`                            |
| admin        | `http://127.0.0.1:14030` (hash routes: `/#/actors`) |
| postgres, s3 | `127.0.0.1:18432`, `127.0.0.1:19000`                |
| redis        | `127.0.0.2:6379` (the API hardcodes the port)       |

One stack per checkout. A second checkout needs `VERIFY_PORT_BASE=24000`, and still shares the Redis address, so run one at a time.

`start` runs `pnpm build` for api, web, admin and their packages. After editing source, `v stop && v start`.

S3 is [PGSTY Silo](https://github.com/pgsty/silo), which replaced MinIO on home.server. The CLI pins the cluster's image digest and starts it with the chart's command, one bucket `public` with a public policy, on loopback. The `MINIO_*` variable names, `mc` and `/minio/health/*` paths are Silo's own (it is a MinIO fork). When home-lab upgrades Silo (`infrastructure/helm/silo/values.yaml` there), update `S3_IMAGE` in `verify.mjs`.

Teardown: `v stop`.

## Doctor

```sh
v doctor
```

Read-only. Checks the env is loopback-only, the build matches HEAD and the sources, the containers run, each port belongs to our process, the seeded user can log in, and both apps answer. Run it first and whenever something looks off.

## Drive

```sh
v login                                   # through the real admin login form
v goto admin /#/keywords/create           # or: v goto web /actors/<id>
v snapshot main                           # accessibility tree; read it to pick selectors
v fill 'input[name="tag"]' 'verifytag'
v click 'role=button[name="Save"]'
v wait 'role=button[name="Delete"]' 15000   # the edit page
v url
v api GET /v1/keywords/<id> --anon        # second view of the stored value
v sql 'select id, tag from keyword'
```

- Handles that work here: form inputs by `input[name="<source>"]` (react-admin source names), `role=button[name="Save"]`, `role=menuitem[name="Actors"]` for the admin sidebar, `role=link[name="Create"]` on an empty list.
- `goto` waits until the network is quiet and reloads a page that loaded half-broken. After a `click` that opens a new page, run `v wait` for something on it. If that page shows `Failed to fetch dynamically imported module` or `Invalid hook call`, run `v reload`.
- `eval` is for reading page state. Do not use it to perform the action under test.
- `api` is for preconditions and for reading back. It does not prove a UI feature.

Pick the journey from [`features/`](features/README.md).

## Evidence

Each run writes to `~/.cache/lies-exposed-verify/<checkout-id>/evidence/<timestamp>/` (`v evidence` prints it):

| file            | content                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| `NN-<name>.png` | `v screenshot <name> [--full]`                                          |
| `actions.jsonl` | every browser command and its result                                    |
| `api.jsonl`     | every `v api` request and response                                      |
| `console.jsonl` | browser console and page errors (`v console --errors`)                  |
| `network.jsonl` | requests, statuses, bodies of writes, blocked hosts (`v network [filter | blocked]`) |
| `logs/`         | api, web, admin, browser, migration logs, copied on `stop`              |

A proof needs all of:

1. The real user path: admin login form and UI, not `api` or `sql`.
2. A screenshot before the action and one of the resulting state.
3. The write request the UI sent and its status (`v network /v1/<resource>`). A click that "worked" proves nothing: a rejected form stays put and shows only a short `Request failed` toast.
4. The stored value from a second view: `v sql` or `v api GET ... --anon`, and the public web page where there is one.

Report a journey that fails as failed, with that evidence. Never create the record through `api` and call the UI step passed.

Known noise, not failures: Vite HMR WebSocket errors to `:443`; `500` on `/api/proxy/agent/*` (no agent service); `ERR_FAILED` for blocked fonts and other external hosts.

## Cleanup

```sh
v stop
```

Stops only the processes it started (by recorded session id and start time) and removes its own containers and their data. Evidence stays. Never `pkill` or remove containers by hand unless `v stop` failed; then use the `liexp.verify=<checkout-id>` label.

## Not covered

- No worker, agent or ai-bot service: queue jobs stay pending, and admin AI buttons and chat do not work.
- The browser blocks external hosts, but the **API process does not**: features that fetch metadata from a URL, or search Wikipedia or RationalWiki, call out from the server. Stay away from them unless the change needs it.
- This stack is a stand-in. Not exercised: `compose.yml` and its images (its S3 is still a MinIO image, not Silo), the cluster's Helm chart (resources, probes, persistent volume, root keys), its `storybook` bucket and existing objects, TLS, the Cloudflare tunnel and the `space.lies.exposed` / `*.liexp.dev` hostnames, cross-origin cookie behavior under those names, production builds of web and admin (Vite dev server here), and an existing database with real data.

## Helpers

- `scripts/verify.mjs`: the CLI (`v help`).
- `scripts/browserd.mjs`: the browser daemon `start` launches. Do not run it directly.
