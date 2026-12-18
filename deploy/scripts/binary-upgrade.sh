#!/usr/bin/env bash
# binary-upgrade.sh — 二进制部署升级到新的安装包（可重复执行；回退见 --rollback）。root 运行。
#   deploy/scripts/binary-upgrade.sh --version 1.3.0          从 GitHub Releases 下载并升级（latest = 最新发布）
#   deploy/scripts/binary-upgrade.sh --package reborn-1.3.0-linux-amd64.tar.gz   用本地安装包
#   deploy/scripts/binary-upgrade.sh --rollback            切回上一个版本（不回退数据库，见 docs/upgrade.md 第 7 节）
# 顺序：解包到 releases/<版本> → 用新版本的 migrate 迁移数据库（旧服务仍在运行）→ 切换 current 链接 → 重启 core 并等健康
# → 逐个重启数据面 → 重载 nginx（前端静态文件随 current 链接切换）。升级前建议先跑 binary-backup.sh。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"
# shellcheck source=binary-lib.sh
. "$(dirname "$0")/binary-lib.sh"

package="" version="" rollback=0 keep=3
while (( $# )); do
  case "$1" in
    --package) package=$2; shift 2 ;;
    --version) version=$2; shift 2 ;;
    --rollback) rollback=1; shift ;;
    --prefix) PREFIX=$2; shift 2 ;;
    --keep) keep=$2; shift 2 ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done

require_root
require_systemd
[[ -f "$SHARED_ENV" && -L "$PREFIX/current" ]] || die "这台机器还没有安装 Reborn（先 deploy/install.sh binary）"
services=$(enabled_services)
[[ -n "$services" ]] || die "没有已启用的 reborn@ 服务"
current=$(installed_version)

switch_and_restart() {
  local ver=$1
  ln -sfn "releases/$ver" "$PREFIX/current"
  # shellcheck disable=SC2086
  install_units $services
  # core 先起并等健康，再逐个重启数据面。
  local ordered="core" svc
  for svc in $services; do [[ "$svc" == "core" ]] || ordered="$ordered $svc"; done
  # shellcheck disable=SC2086
  start_services $ordered
  if command -v nginx >/dev/null 2>&1; then systemctl reload nginx 2>/dev/null || true; fi
}

if (( rollback )); then
  prev=$(ls -1t "$PREFIX/releases" | grep -v -x "$current" | head -n 1)
  [[ -n "$prev" ]] || die "没有可回退的版本"
  info "从 $current 回退到 ${prev}（数据库不回退：迁移只增不改，旧版本一般可以跑在新结构上；见 docs/upgrade.md 第 7 节）"
  switch_and_restart "$prev"
  info "回退完成：当前 $prev"
  exit 0
fi

package=$(resolve_binary_package "$package" "$version")
ver=$(unpack_package "$package")
[[ "$ver" != "$current" ]] || warn "安装包版本 $ver 与当前版本相同，将重新安装同一版本"
info "升级 $current → $ver"

# 新版本新增的密钥（文件里没有键名的才补）。
for key in REBORN_NOTIFY_MASTER_KEY REBORN_SECURITY_JWT_SECRET REBORN_K8S_INTERNAL_KEY REBORN_AI_INTERNAL_KEY REBORN_CICD_INTERNAL_KEY; do
  grep -qE "^#?$key=" "$SHARED_ENV" || { set_key "$SHARED_ENV" "$key" "$(rand_hex 32)"; info "已补上新密钥 $key"; }
done
# 装了资源编排执行引擎的旧安装：补上 core 调用引擎内部接口的签名密钥与地址（已有值的不动）。
case " $services " in *" provision "*) ensure_provision_shared_env ;; esac
for svc in $services; do write_service_env "$svc"; done

info "执行数据库迁移（新版本的 migrate；旧服务仍在运行）"
run_migrate_binary "$PREFIX/releases/$ver" up || die "数据库迁移失败，服务仍是旧版本 ${current}。dirty 状态的处理见 docs/upgrade.md 第 6 节"

switch_and_restart "$ver"

# 只保留最近几个版本（当前的不删）。
for old in $(ls -1t "$PREFIX/releases" | tail -n +$((keep + 1))); do
  [[ "$old" == "$ver" ]] && continue
  rm -rf "$PREFIX/releases/$old"
done
info "升级完成：当前 ${ver}（回退：scripts/binary-upgrade.sh --rollback）"
