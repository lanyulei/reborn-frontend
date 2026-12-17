#!/usr/bin/env bash
# install.sh — Reborn 一键部署入口。选一种方式：
#   deploy/install.sh compose [选项]      单机 docker compose（一条命令装完；需要 Docker ≥ 23 与 compose 插件 ≥ 2.20）
#   deploy/install.sh binary  [选项]      二进制 + systemd（Linux；需要已有 PostgreSQL；root 运行）
#   deploy/install.sh helm    [选项]      Kubernetes（helm upgrade --install）
#   deploy/install.sh agent <类型> [选项]  在另一台机器上装执行节点 / Agent（job-runner | cicd-runner | provision-runner | k8s-agent）
# 其它操作直接用 scripts/ 下的脚本：compose-upgrade / compose-backup / compose-restore、binary-upgrade / binary-backup /
# binary-restore、build-images（构建镜像）、build-binaries（打二进制安装包）。文档在 docs/，总览见 README.md。
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
method=${1:-}
shift || true
case "$method" in
  compose) exec "$here/scripts/compose-install.sh" "$@" ;;
  binary) exec "$here/scripts/binary-install.sh" "$@" ;;
  helm) exec "$here/scripts/helm-install.sh" "$@" ;;
  agent) exec "$here/scripts/agent-install.sh" "$@" ;;
  -h|--help|"") sed -n '2,8p' "$0"; [[ -n "$method" ]] && exit 0; exit 1 ;;
  *) printf '未知的部署方式 %s（compose | binary | helm | agent）\n' "$method" >&2; exit 1 ;;
esac
