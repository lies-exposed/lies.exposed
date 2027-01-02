#!/usr/bin/env bash
# Global helmfile `prepare` hook: refuse `helmfile sync|apply|destroy` from a
# linked git worktree, where the gitignored files (helm/values.prod.yaml,
# services/*/.env.prod) live in the main checkout. `template`, `diff`, `lint`
# etc. stay allowed. DEPLOY_ALLOW_WORKTREE=1 overrides.
#
# Adapted from home-lab's hook-refuse-worktree.sh; the worktree check mirrors
# scripts/docker/deploy.sh's preflight (git dir != git common dir).
#
# The subcommand is read from the parent (helmfile) command line: global hooks
# don't get {{.HelmfileCommand}}, and a global `presync` hook never runs
# (helmfile 1.8.2). Linux only (/proc).
set -euo pipefail

case " $(tr '\0' ' ' <"/proc/$PPID/cmdline") " in
  *" sync "* | *" apply "* | *" destroy "*) ;;
  *) exit 0 ;;
esac

if [[ "${DEPLOY_ALLOW_WORKTREE:-0}" == "1" ]]; then
  exit 0
fi

if [[ "$(git rev-parse --git-dir)" != "$(git rev-parse --git-common-dir)" ]]; then
  echo "refuse-worktree: running from a git worktree; gitignored files" >&2
  echo "  (helm/values.prod.yaml, services/*/.env.prod) live in the main checkout." >&2
  echo "  run helmfile sync/apply from the main checkout, or set DEPLOY_ALLOW_WORKTREE=1." >&2
  exit 1
fi
