#!/usr/bin/env bash
# compose-restore.sh — 从 compose-backup.sh 生成的备份目录恢复（覆盖当前项目的数据库与上传目录）。
#   deploy/scripts/compose-restore.sh <备份目录> [--yes]
# 恢复到一套全新的环境：先把备份里的 env.backup 放到 compose/.env（或 REBORN_ENV_FILE 指的位置），再运行本脚本；
# 本机还没有镜像时加 RESTORE_BUILD=1（先拉取发布好的镜像；本机有源码或 REBORN_BUILD=1 时构建）。
#
# !!! 必须使用备份时的那份 .env !!!
# REBORN_NOTIFY_MASTER_KEY / REBORN_K8S_INTERNAL_KEY / REBORN_AI_INTERNAL_KEY 的指纹登记在库里，服务启动时核对：
# 换了密钥，服务会拒绝启动，库里加密的凭据也解不开。备份目录里有 env.backup 时本脚本会先比对这三个键。
#
# 步骤：停应用服务 → 重建数据库 reborn → 恢复角色与数据 → 恢复上传目录 → 迁移到当前镜像的版本 → 启动并等健康。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

src=${1:-}
confirm=${2:-}
[[ -n "$src" && -d "$src" && -s "$src/reborn.dump" ]] || die "用法：deploy/scripts/compose-restore.sh <备份目录> [--yes]（目录里要有 reborn.dump）"
src=$(cd "$src" && pwd)

check_docker
require_env_file

# 共享密钥比对（值不打印）。
if [[ -f "$src/env.backup" ]]; then
  for key in REBORN_NOTIFY_MASTER_KEY REBORN_K8S_INTERNAL_KEY REBORN_AI_INTERNAL_KEY; do
    old=$(file_get "$src/env.backup" "$key")
    [[ "$old" == "$(env_get "$key")" ]] || die "$ENV_FILE 里的 $key 与备份时的不一致：请使用备份里的 env.backup（恢复后服务按指纹核对密钥，不一致无法启动）"
  done
else
  warn "备份目录里没有 env.backup：无法确认当前 .env 的密钥与备份时一致；不一致时服务会启动失败"
fi

if [[ "$confirm" != "--yes" ]]; then
  printf '将用 %s 覆盖项目 %s 的数据库与上传目录，现有数据会丢失。输入 yes 继续：' "$src" "$PROJECT"
  read -r answer
  [[ "$answer" == "yes" ]] || die "已取消"
fi
build=${RESTORE_BUILD:-0}
if [[ "$build" == "1" ]]; then prepare_images_mode; fi
scrub_env
if [[ "$build" == "1" ]]; then build_or_pull; fi

info "停止应用服务"
# shellcheck disable=SC2086
dc stop $(app_services) 2>/dev/null || true
info "启动 postgres / nats 并等待就绪"
# shellcheck disable=SC2086
dc up -d $INFRA_SERVICES
# shellcheck disable=SC2086
wait_healthy $INFRA_SERVICES || die "基础设施没有就绪"

info "重建数据库 reborn"
dc exec -T postgres psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q \
  -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'reborn' AND pid <> pg_backend_pid()" \
  -c "DROP DATABASE IF EXISTS reborn" \
  -c "CREATE DATABASE reborn" > /dev/null

if [[ -s "$src/roles.sql" ]]; then
  info "恢复集群级角色（已存在的跳过；超级用户 postgres 不动）"
  grep -vE '^(CREATE|ALTER) ROLE postgres( |;)' "$src/roles.sql" \
    | dc exec -T postgres psql -U postgres -d postgres -q > /dev/null 2>&1 || true
fi

info "恢复数据"
dc exec -T postgres pg_restore -U postgres -d reborn --no-owner --exit-on-error < "$src/reborn.dump"

if [[ -s "$src/uploads.tar.gz" ]]; then
  info "恢复上传目录"
  dc run --rm --no-deps -T --entrypoint sh core -c 'find /app/uploads -mindepth 1 -delete && tar -C /app -xzf -' < "$src/uploads.tar.gz"
fi

info "执行数据库迁移（备份可能来自更早的版本）"
dc run --rm --no-deps migrate || die "数据库迁移失败"
start_all
info "恢复完成：$(site_url)"
