#!/usr/bin/env bash
# Convert a KEY=VALUE env file into a Helm values fragment for the api service
# (the api.env map consumed by helm/templates/services/api/api-env.configmap.yaml).
#
# Fails loudly when the env file is missing or still contains placeholder values,
# so a missing gitignored env file can't produce empty Secrets (a real home-lab
# bug: empty Secrets applied from missing env files in worktrees).
#
# Usage: env-to-values.sh <src-env-file> <dst-values-fragment>

set -euo pipefail

src="${1:?usage: env-to-values.sh <src-env-file> <dst-values-fragment>}"
dst="${2:?usage: env-to-values.sh <src-env-file> <dst-values-fragment>}"

if [[ ! -f "$src" ]]; then
  echo "env-to-values: missing env file: $src" >&2
  echo "  gitignored environment files must exist before deploying (e.g. services/api/.env.prod)" >&2
  exit 1
fi

# Fail loud on placeholder values that were never replaced with real ones.
placeholder_keys=$(grep -iE '^[A-Za-z_][A-Za-z0-9_]*=.*(change-me|placeholder)' "$src" | cut -d= -f1 || true)
if [[ -n "$placeholder_keys" ]]; then
  echo "env-to-values: placeholder values found in $src (keys):" >&2
  echo "$placeholder_keys" | sed 's/^/  - /' >&2
  exit 1
fi

mkdir -p "$(dirname "$dst")"
{
  echo "# Generated from $src by scripts/helm/env-to-values.sh — do not edit."
  echo "api:"
  echo "  env:"
  while IFS= read -r line || [[ -n "$line" ]]; do
    [[ "$line" =~ ^[A-Za-z_][A-Za-z0-9_]*= ]] || continue
    key="${line%%=*}"
    value="${line#*=}"
    value="${value//\\/\\\\}"
    value="${value//\"/\\\"}"
    printf '    %s: "%s"\n' "$key" "$value"
  done < "$src"
} > "$dst"

echo "env-to-values: wrote $dst from $src"
