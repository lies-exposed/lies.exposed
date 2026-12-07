#!/usr/bin/env bash
#
# Dump the production database and restore it into the local dev database
# (docker compose service `db.liexp.dev`, see /compose.yml).
#
# pg_dump runs inside the prod `db` pod over `kubectl exec`, so no local
# Postgres client, port-forward or prod credentials are needed. The restore
# runs psql inside the local compose container.
#
# Usage (from repo root or services/api):
#   services/api/scripts/db-restore-from-prod.sh              # dump + restore
#   services/api/scripts/db-restore-from-prod.sh --dump-only  # just dump
#   services/api/scripts/db-restore-from-prod.sh --from <file.sql.gz>
#   ... -y  to skip the confirmation before wiping the local database

set -euo pipefail

CONTEXT="${KUBE_CONTEXT:-home-server}"
NAMESPACE="${KUBE_NAMESPACE:-prod}"
DB_SERVICE=db.liexp.dev
LOCAL_DB_USER=liexp
LOCAL_DB_NAME=liexp

API_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." >/dev/null 2>&1 && pwd)"
ROOT_DIR="$(cd "$API_DIR/../.." && pwd)"
DUMP_DIR="$API_DIR/temp/db/dump"

dump_only=false
from=""
yes=false

while [[ $# -gt 0 ]]; do
    case "$1" in
        --dump-only) dump_only=true; shift ;;
        --from) from="${2:?--from needs a file}"; shift 2 ;;
        -y|--yes) yes=true; shift ;;
        -h|--help) sed -n '2,15p' "$0"; exit 0 ;;
        *) echo "Unknown option: $1" >&2; exit 1 ;;
    esac
done

# --- dump ----------------------------------------------------------------------

if [[ -z "$from" ]]; then
    mkdir -p "$DUMP_DIR"
    from="$DUMP_DIR/prod_$(date +%Y%m%d%H%M%S).sql.gz"
    echo "Dumping ${CONTEXT}/${NAMESPACE} db -> ${from}"
    # -O: no ownership, -x: no grants (prod roles don't exist locally)
    kubectl --context "$CONTEXT" -n "$NAMESPACE" exec deploy/db -- \
        sh -c 'PGPASSWORD="$POSTGRES_PASSWORD" pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -O -x' \
        | gzip > "$from.partial"
    mv "$from.partial" "$from"
    echo "Dump written ($(du -h "$from" | cut -f1))"
fi

[[ -f "$from" ]] || { echo "Dump file not found: $from" >&2; exit 1; }

if [[ "$dump_only" = true ]]; then
    exit 0
fi

# --- restore -------------------------------------------------------------------

compose() { docker compose -f "$ROOT_DIR/compose.yml" "$@"; }

if [[ "$yes" != true ]]; then
    read -r -p "Replace local database '${LOCAL_DB_NAME}' with ${from##*/}? [y/N] " answer
    [[ "$answer" =~ ^[Yy]$ ]] || { echo "Aborted."; exit 1; }
fi

# compose.yml declares it external (same as scripts/docker/compose.sh)
docker network inspect reverseproxy >/dev/null 2>&1 || docker network create reverseproxy >/dev/null
compose up -d "$DB_SERVICE"
echo -n "Waiting for local Postgres"
until compose exec -T "$DB_SERVICE" pg_isready -U "$LOCAL_DB_USER" -q; do
    echo -n "."
    sleep 1
done
echo

compose exec -T "$DB_SERVICE" psql -U "$LOCAL_DB_USER" -d postgres -v ON_ERROR_STOP=1 -q \
    -c "DROP DATABASE IF EXISTS ${LOCAL_DB_NAME} WITH (FORCE)" \
    -c "CREATE DATABASE ${LOCAL_DB_NAME}"

echo "Restoring ${from##*/}"
gunzip -c "$from" \
    | compose exec -T "$DB_SERVICE" psql -U "$LOCAL_DB_USER" -d "$LOCAL_DB_NAME" -v ON_ERROR_STOP=1 -q >/dev/null

compose exec -T "$DB_SERVICE" psql -U "$LOCAL_DB_USER" -d "$LOCAL_DB_NAME" -Atc \
    "select 'restored: ' || (select count(*) from migrations) || ' migrations, last ' || (select name from migrations order by timestamp desc limit 1)"
echo "Run pending migrations with: pnpm --filter api migration:run"
