#!/usr/bin/env bash

set -e -x

dev=false
name=lies-exposed
namespace=prod
kubecontext=home-server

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

# API service env: dev profile services/api/.env, prod profile services/api/.env.prod
# (gitignored). Converted to a helm values fragment (api.env) by env-to-values.sh,
# which fails loudly on a missing file or leftover placeholder values.
if [ "$dev" = true ]; then
    api_env=./services/api/.env
else
    api_env=./services/api/.env.prod
fi
./scripts/helm/env-to-values.sh "$api_env" ./helm/config/env/api.values.yaml

if [ "$dev" = true ]; then
    cmd="$cmd -f ./helm/config/env/api.values.yaml -f ./helm/values.default.yaml"
else
    cmd="$cmd -f ./helm/config/env/api.values.yaml"
fi

helm $cmd --kube-context $kubecontext "${other_args[@]}"
