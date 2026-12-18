#!/usr/bin/env bash
# compose-upgrade.sh — 升级（可重复执行）。
#   deploy/scripts/compose-upgrade.sh --version 1.3.0   用发布好的镜像升到指定版本（把 .env 的 REBORN_VERSION 改成它）
#   deploy/scripts/compose-upgrade.sh                   按 .env 里的 REBORN_VERSION 重新拉取；本机有两份源码时改为重新构建
#   REBORN_BUILD=1 / REBORN_PULL=1                      强制从源码构建 / 拉取
# 顺序：准备新镜像 → 数据库迁移（用新镜像，旧服务此时仍在运行）→ core → 数据面 → 前端，逐个等健康。
# 迁移只增不改，按「迁移 → core → 数据面」的发布顺序设计；升级前建议先跑 compose-backup.sh。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

version=""
while (( $# )); do
  case "$1" in
    --version) version=${2#v}; shift 2 ;;
    -h|--help) sed -n '2,7p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done

check_docker
require_env_file
if [[ -n "$version" ]]; then
  [[ "$version" == "latest" ]] && version=$(latest_version)
  info "目标版本 ${version}（写入 $ENV_FILE 的 REBORN_VERSION，原值 $(env_get REBORN_VERSION)）"
  set_key "$ENV_FILE" REBORN_VERSION "$version"
fi
# 新版本新增的必填密钥：文件里没有键名的才补。
for key in $HEX_KEYS; do
  grep -qE "^#?$key=" "$ENV_FILE" || { set_key "$ENV_FILE" "$key" "$(rand_hex 32)"; info "已补上新密钥 $key"; }
done
for key in $NATS_KEYS; do
  grep -qE "^#?$key=" "$ENV_FILE" || { set_key "$ENV_FILE" "$key" "n$(rand_hex 24)"; info "已补上新密钥 $key"; }
done
ensure_telemetry_env
ensure_provision_env
ensure_observability_env
# shellcheck disable=SC2086
check_keys "$ENV_FILE" $HEX_KEYS $NATS_KEYS
prepare_images_mode
scrub_env

build_or_pull
run_migrate

info "更新 core"
dc up -d --no-deps core
wait_healthy core || die "core 没有就绪，已停止升级（数据面与前端仍是旧版本）"

for svc in $PLANE_SERVICES; do
  info "更新 $svc"
  dc up -d --no-deps "$svc"
  wait_healthy "$svc" || die "$svc 没有就绪，已停止升级"
done
for p in $(profiles); do
  # 每个 profile 带的服务：cicd / telemetry / provision 引擎、observability 的 Prometheus（没有健康检查，在运行即可）。
  svc=$(profile_services "$p")
  [[ -n "$svc" ]] || continue
  info "更新 $svc"
  dc up -d --no-deps "$svc"
  wait_healthy "$svc" || die "$svc 没有就绪，已停止升级"
done

info "更新 frontend"
dc up -d --no-deps frontend
wait_healthy frontend || die "frontend 没有就绪"

# 兜底：compose 文件里新增 / 改动的其它服务一并对齐。
start_all
info "升级完成：$(site_url)"
