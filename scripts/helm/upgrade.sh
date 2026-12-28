#!/usr/bin/env bash

set -e -x

dev=false
name=lies-exposed
namespace=prod
kubecontext=home-server

# Fail loud when the api env file is missing or still holds placeholder values,
# so a missing env file can't produce empty Secrets (home-lab pattern).
api_env=./services/api/.env.prod
if [[ ! -f "$api_env" ]]; then
  echo "upgrade: missing env file: $api_env" >&2
  echo "  see services/api/.env.example for the required keys" >&2
  exit 1
fi
if grep -qiE '^[A-Za-z_][A-Za-z0-9_]*=.*(change-me|placeholder)' "$api_env"; then
  echo "upgrade: placeholder values left in $api_env — replace them with real values" >&2
  exit 1
fi

cp -f ./services/api/.env.prod ./helm/config/env/api.env
cp -f ./services/web/.env.prod ./helm/config/env/web.env
cp -f ./services/admin/.env.prod ./helm/config/env/admin.env
cp -f ./services/admin/.env.server.prod ./helm/config/env/admin.server.env
cp -f ./services/ai-bot/.env.prod ./helm/config/env/ai-bot.env
cp -f ./services/agent/.env.prod ./helm/config/env/agent.env
cp -f ./services/worker/.env.prod ./helm/config/env/worker.env

# Loop through script arguments
while [[ $# -gt 0 ]]; do
    case "$1" in
        --dev)
            dev=true
            name=lies-exposed
            namespace=liexp-dev
            shift
            ;;
        *)
            other_args+=("$1")
            shift
            ;;
    esac
done

cmd="upgrade $name ./helm \
    --take-ownership \
    --namespace $namespace"

helm $cmd --kube-context $kubecontext "${other_args[@]}"
