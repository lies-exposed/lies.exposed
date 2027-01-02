# Migration Plan: adopt helmfile for the lies-exposed deploy

Status: **draft for approval** — no deploy config, chart, or scripts changed yet.
Reference pattern: home-lab `infrastructure/helmfile.yaml` (read-only reference).
Related: PR #4387 (env-files pattern, branch `delegate/lies-exposed-20261227-072938-522129`) — this plan preserves it.

## Recommended approach (summary)

- **Keep the single `helm/` chart as one helmfile release** (`lies-exposed`), not per-service releases. Splitting is noted as a future option.
- **Add `helmfile.yaml` at the repo root** (helmfile's default location; home-lab puts it in `infrastructure/` because that is its deploy root) with two environments: `default` → namespace `liexp-dev`, `prod` → namespace `prod`, both on kubeContext `home-server`. The `--dev` flag maps to `-e default`.
- **Copy the useful home-lab hooks into `scripts/helm/hooks/`** rather than referencing them cross-project (home-lab hooks resolve `REPO_ROOT` as `../..` and assume home-lab paths like `infrastructure/secrets/*.env`; lies-exposed's env files live at `services/*/.env.prod`).
- **Phase 1 changes no chart templates**: the env-files pattern from #4387 is preserved by a prepare hook that copies `.env.prod` files into `helm/config/env/*.env` before helmfile renders.
- **Roll out incrementally**: helmfile alongside the existing scripts → verify `helmfile diff` against the live release → one prod sync → retire `upgrade.sh`/`install.sh`.

## 1. Chart shape: one release, not per-service

**Decision: keep `helm/` as a single chart rendered as one release named `lies-exposed`.**

Justification:

- The chart is one cohesive application: api/web/admin/ai-bot/agent/worker share the `env.fromFile`/`env.resources` helpers, network policies, ingress, and shared PVs (db, redis, space, temp). home-lab splits into per-service releases because each is an independent app with its own chart (mem0, localai, trading-bot, …); lies-exposed's sub-services are coupled (api↔db↔redis↔space, worker cronjobs, telegram, storybook).
- One release keeps the diff/review surface small and maps 1:1 onto today's `helm upgrade lies-exposed ./helm` semantics — the migration risk is then only "helmfile drives helm", nothing else changes.
- helmfile still delivers its benefits with one release: declarative environment matrix, `helmfile diff` before sync, prepare/postsync hooks, per-env value overlays.

**Future option (not in scope):** split into per-service releases. helmfile supports multiple releases from the same chart with per-release values and `condition` toggles (home-lab does exactly this: `paperclip-weroad` reuses the workstation chart). That would first require chart work: `services.<name>.enabled` conditions in `values.yaml`, per-service label helpers, and per-release env overlays. Revisit when a service needs independent release cadence or the chart grows subcharts.

## 2. helmfile.yaml skeleton

Location: repo root `helmfile.yaml` (helmfile's default lookup path).

```yaml
environments:
  default:            # replaces `--dev`: namespace liexp-dev on home-server
    values:
      - namespace: liexp-dev
  prod:
    values:
      - namespace: prod

helmDefaults:
  kubeContext: home-server
  takeOwnership: true          # upgrade.sh passes --take-ownership
  syncArgs:
    - "--force-conflicts"      # helm 4 server-side apply; home-lab precedent
                               # (syncArgs, not args: args also reaches helm-diff)

hooks:
  # Global prepare hooks run before any release renders.
  - events: ["prepare"]
    showlogs: true
    command: "/bin/bash"
    args: ["scripts/helm/hooks/hook-refuse-worktree.sh"]
  - events: ["prepare"]
    showlogs: true
    command: "/bin/bash"
    args: ["scripts/helm/hooks/hook-copy-env-files.sh"]

releases:
  - name: lies-exposed
    namespace: "{{ .Values.namespace }}"
    chart: ./helm
    missingFileHandler: Warn   # default env has no values.default.yaml
    values:
      - ./helm/require-env-values.yaml.gotmpl   # guard: fail prod if the
                                                # gitignored values.prod.yaml
                                                # is missing (home-lab pattern)
      - ./helm/values.yaml
      - ./helm/values.{{ .Environment.Name }}.yaml
    cleanupOnFail: true
    atomic: false
    timeout: 600
```

Mapping notes:

- `--dev` → `-e default` (namespace `liexp-dev`); no flag → `-e prod` (namespace `prod`). Both on `home-server`, matching `upgrade.sh` today.
- `install.sh`'s `--dev` currently diverges (namespace `dev`, kubeconfig `config`) — see open questions; the plan standardises on the `upgrade.sh` mapping.
- `helm/values.*.yaml` is already gitignored (`.gitignore` line 70), so `values.prod.yaml` / `values.default.yaml` are per-machine files, exactly like home-lab's.
- The chart keeps reading `helm/config/env/*.env` via `env.fromFile` (gitignored, line 72) — unchanged from #4387.

## 3. Hooks: reuse from home-lab, copied into lies-exposed

**Decision: copy into `scripts/helm/hooks/` (adapted), do not reference home-lab's copies.** Home-lab hooks resolve `REPO_ROOT` as `../..` and assume home-lab paths (`infrastructure/secrets/*.env`, `workstation.lib.sh`); lies-exposed's env files live at `services/*/.env.prod`. Cross-project references would break in worktrees and CI.

| home-lab hook | Adopt? | How |
|---|---|---|
| `hook-apply-env-secret.sh` (env file → K8s Secret) | **Pattern yes, script no (phase 1)** | lies-exposed's chart renders env from files (`env.fromFile` → ConfigMap/Secret), not from a kubectl-managed Secret. The 1:1 mapping is the env-file→resources idea, realised by `hook-copy-env-files.sh` below. If the chart later moves to `envFrom: secretRef`, adopt this hook directly. |
| `hook-build-push-with-tag.sh` + `image-tag.sh` + `helm/image-tag.yaml.gotmpl` | **Phase 2** | Adopt when moving off `:latest` to git-sha tags. Requires chart template changes (consume `image.tag` values), so keep out of phase 1. |
| `hook-provision-db.sh` | **No (phase 1)** | It is CNPG-specific (`kubectl exec` into the CNPG primary). lies-exposed's `db` is a plain Postgres Deployment and the `api-migrations` helm hook Job (`typeorm migration:run`) already provisions schema. Revisit if the db moves to CNPG. |
| `hook-prune-docker.sh` / `hook-prune-registry.sh` | **Optional, phase 2** | Only meaningful with sha-tagged images (registry growth). With `:latest` there is little to prune. |
| `hook-refuse-worktree.sh` | **Yes, copy** | Global prepare hook; refuses sync/apply from a git worktree where the gitignored files (`values.prod.yaml`, `services/*/.env.prod`, `helm/config/*`) are missing. lies-exposed's `scripts/docker/deploy.sh` already has an equivalent guard — this generalises it to helmfile. |

New hook, adapted from the `cp` blocks in `upgrade.sh`/`install.sh`:

- `scripts/helm/hooks/hook-copy-env-files.sh` — copies `services/{api,web,admin,ai-bot,agent,worker}/.env.prod` (+ `admin/.env.server.prod`) into `helm/config/env/*.env`, keeping the fail-loud checks from #4387 (missing file → exit 1 pointing at `.env.example`; leftover `change-me`/`placeholder` values → exit 1). Runs as a prepare hook, i.e. before helmfile renders the chart (the chart reads these files at render time).

## 4. Preserving #4387

- `services/api/.env.example` stays the tracked, secret-free template (26 keys). No change.
- `services/api/.env.prod` (and the other services' `.env.prod`) stay gitignored and per-machine. No change.
- The deploy copies/renders them into the chart exactly as today: `hook-copy-env-files.sh` → `helm/config/env/*.env` (gitignored) → chart `env.fromFile` + `env.resources` split into ConfigMap (public keys) / Secret (the rest). No chart template changes in phase 1.
- The fail-loud placeholder checks move verbatim into the hook.

## 5. Incremental rollout order

1. **Phase 1 — add helmfile alongside the scripts (no behaviour change).**
   Add `helmfile.yaml`, `helm/require-env-values.yaml.gotmpl`, `scripts/helm/hooks/hook-refuse-worktree.sh`, `scripts/helm/hooks/hook-copy-env-files.sh`. Existing `upgrade.sh`/`install.sh` keep working.
   **Verification step: `helmfile -e prod diff` against the live release** (helm-diff plugin is installed, v3.15.15) — the diff must be empty or explainable (e.g. hook-Job resources). Also compare renders: `helmfile -e prod template` vs `helm template lies-exposed ./helm -n prod` (same values), and `helmfile -e default template` for the dev namespace.
2. **Phase 2 — first helmfile sync to prod.**
   `helmfile -e prod sync`, then verify pods via the `check-services` skill / `kubectl --context home-server -n prod get pods`. Keep the scripts until stable.
3. **Phase 3 — retire the scripts.**
   Delete `scripts/helm/upgrade.sh` + `install.sh` (or reduce to thin wrappers calling helmfile). Update `scripts/release.sh`, `docs/deployment/README.md`, `docs/deployment/helm.md`, and the `deploy-service` skill to the helmfile commands. Decide the fate of `install.sh`'s cluster prerequisites (intel device plugins NFD/GPU, cert-manager, stakater reloader): either a `scripts/helm/bootstrap-cluster.sh` (kubectl apply -k, run once per cluster) or reloader as a second helmfile release (home-lab precedent: `reloader-home-server`).

## 6. Risks / open questions

- **api-migrations hook Job**: it is a helm hook (`post-install,post-upgrade`, image `ghcr.io/lies-exposed/liexp-api:latest`, `imagePullPolicy: Always`). helm-diff may not surface hook resources — confirm the Job still runs after `helmfile sync` (check `kubectl get jobs -n prod`). Schema changes stay covered by `typeorm migration:run`.
- **silo (S3) ownership**: the silo controller is deployed by **home-lab's** helmfile (`home-server-silo` release, namespace `silo`), not by the lies-exposed chart — the chart only carries `space` PV/volume templates. Recommend home-lab stays the owner; lies-exposed consumes `silo.silo.svc.cluster.local` (already in `services/api/.env.prod`). Note: the `space` PV templates still `claimRef` namespace `minio-operator` (MinIO-era naming) — stale, cleanup candidate, out of scope here.
- **dev namespace inconsistency**: `install.sh --dev` uses namespace `dev` + kubeconfig `config`, while `upgrade.sh --dev` uses `liexp-dev` on `home-server`. The plan standardises on `upgrade.sh` (`-e default` = `liexp-dev` on home-server). Open question: is there a separate dev cluster behind the `config` kubeconfig? If yes, add a third environment (e.g. `dev-cluster`) rather than dropping it.
- **Image tagging**: phase 1 keeps `:latest` (GHCR, CI release-please pushes). Phase 2 option: adopt home-lab's git-sha tags (`image-tag.sh` + `image-tag.yaml.gotmpl`) — requires chart templates to consume `image.tag`, and then the prune hooks become worthwhile.
- **helm 4 server-side apply**: `--force-conflicts` is included preemptively (home-lab hit SSA managedFields conflicts from out-of-band patches; lies-exposed may not, but the flag is harmless and `syncArgs` keeps it away from helm-diff).
- **Per-machine gitignored files needed to render**: `helm/values.prod.yaml` (guard fails prod without it), `services/*/.env.prod`, `helm/config/certs/prod-db-ca-certificate.crt`, `helm/config/cloudflare/{tunnel.json,token.txt}`. `hook-refuse-worktree.sh` covers worktrees; document the list for fresh clones (docs/deployment update in phase 3).
- **`values.default.yaml`**: the `default` environment has no overlay file (`missingFileHandler: Warn` covers it), mirroring home-lab. If dev needs overrides, add a tracked `helm/values.default.yaml`.

## Out of scope

- Splitting the chart into per-service releases (future option, §1).
- Moving env to kubectl-managed Secrets (`hook-apply-env-secret.sh`) — only if the chart adopts `envFrom: secretRef`.
- CNPG migration for the db service.
- CI changes (release-please keeps pushing `:latest` to GHCR).
