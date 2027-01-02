#!/usr/bin/env bash
# Global helmfile `prepare` hook: copy each service's gitignored .env.prod into
# helm/config/env/*.env, which the chart renders via env.fromFile/env.resources
# into the api-env/web-env/... ConfigMap+Secret pairs (PR #4387 env-files
# pattern). Runs before helmfile renders, so the chart sees fresh files.
#
# Keeps upgrade.sh/install.sh's fail-loud checks: a missing env file or leftover
# change-me/placeholder values aborts the run instead of producing empty
# Secrets (home-lab empty-Secrets bug).
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$REPO_ROOT"

# source env file -> helm/config/env target (same mapping as upgrade.sh)
SRC_FILES=(
  "services/api/.env.prod"
  "services/web/.env.prod"
  "services/admin/.env.prod"
  "services/admin/.env.server.prod"
  "services/ai-bot/.env.prod"
  "services/agent/.env.prod"
  "services/worker/.env.prod"
)
DST_FILES=(
  "helm/config/env/api.env"
  "helm/config/env/web.env"
  "helm/config/env/admin.env"
  "helm/config/env/admin.server.env"
  "helm/config/env/ai-bot.env"
  "helm/config/env/agent.env"
  "helm/config/env/worker.env"
)

missing=()
for src in "${SRC_FILES[@]}"; do
  [[ -f "$src" && -r "$src" ]] || missing+=("$src")
done
if ((${#missing[@]})); then
  echo "copy-env-files: missing env file(s):" >&2
  printf '  %s\n' "${missing[@]}" >&2
  echo "  see services/api/.env.example for the api keys; create the other" >&2
  echo "  services' .env.prod files the same way (gitignored, per-machine)." >&2
  exit 1
fi

# Fail loud on leftover placeholder values (#4387), in every env file.
for src in "${SRC_FILES[@]}"; do
  if grep -qiE '^[A-Za-z_][A-Za-z0-9_]*=.*(change-me|placeholder)' "$src"; then
    echo "copy-env-files: placeholder values left in $src — replace them with real values" >&2
    exit 1
  fi
done

mkdir -p helm/config/env
for i in "${!SRC_FILES[@]}"; do
  cp -f "${SRC_FILES[$i]}" "${DST_FILES[$i]}"
done

echo "copy-env-files: staged ${#SRC_FILES[@]} env files into helm/config/env/"
