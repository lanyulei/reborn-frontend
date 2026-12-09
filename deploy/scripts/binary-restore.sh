#!/usr/bin/env bash
# binary-restore.sh — 从 binary-backup.sh 的备份目录恢复（覆盖数据库与上传目录）。root 运行。
#   deploy/scripts/binary-restore.sh <备份目录> [--yes]
# 恢复到一台全新的机器：先 deploy/install.sh binary 装好同版本或更新的程序（可以随便给个 --db，装完再把备份里的
# env.backup/ 整个目录放回 /etc/reborn），再运行本脚本。
# !!! 必须使用备份时的 /etc/reborn/reborn.env：主密钥与内部密钥按指纹核对，不一致服务拒绝启动、凭据也解不开 !!!
# 步骤：停全部服务 → 重建数据库 → 恢复角色与数据 → 恢复上传目录 → 迁移到当前版本 → 启动并等健康。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"
# shellcheck source=binary-lib.sh
. "$(dirname "$0")/binary-lib.sh"

src=${1:-}
confirm=${2:-}
[[ -n "$src" && -d "$src" && -s "$src/reborn.dump" ]] || die "用法：deploy/scripts/binary-restore.sh <备份目录> [--yes]（目录里要有 reborn.dump）"
src=$(cd "$src" && pwd)
require_root
require_systemd
[[ -f "$SHARED_ENV" && -L "$PREFIX/current" ]] || die "这台机器还没有安装 Reborn（先 deploy/install.sh binary）"
for tool in psql pg_restore; do
  command -v "$tool" >/dev/null 2>&1 || die "没有找到 ${tool}（安装 postgresql-client）"
done

if [[ -f "$src/env.backup/reborn.env" ]]; then
  for key in REBORN_NOTIFY_MASTER_KEY REBORN_K8S_INTERNAL_KEY REBORN_AI_INTERNAL_KEY; do
    [[ "$(file_get "$src/env.backup/reborn.env" "$key")" == "$(shared_get "$key")" ]] || die "$SHARED_ENV 里的 $key 与备份时的不一致：请先把 $src/env.backup/ 放回 /etc/reborn"
  done
else
  warn "备份目录里没有 env.backup/reborn.env：无法确认密钥与备份时一致；不一致时服务会启动失败"
fi
if [[ "$confirm" != "--yes" ]]; then
  printf '将用 %s 覆盖这台机器上 Reborn 的数据库与上传目录，现有数据会丢失。输入 yes 继续：' "$src"
  read -r answer
  [[ "$answer" == "yes" ]] || die "已取消"
fi

services=$(enabled_services)
conn=$(shared_get REBORN_DATA_DATABASE_SOURCE | sed -E 's/ *TimeZone=[^ ]+//')
dbname=$(printf '%s' "$conn" | sed -n -E 's/.*dbname=([^ ]+).*/\1/p'); dbname=${dbname:-reborn}
admin_conn=$(printf '%s' "$conn" | sed -E 's/dbname=[^ ]+/dbname=postgres/')

info "停止全部服务"
systemctl stop reborn.target 2>/dev/null || true
for svc in $services; do systemctl stop "reborn@$svc" 2>/dev/null || true; done

info "重建数据库 $dbname"
psql "$admin_conn" -v ON_ERROR_STOP=1 -q \
  -c "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '$dbname' AND pid <> pg_backend_pid()" \
  -c "DROP DATABASE IF EXISTS \"$dbname\"" \
  -c "CREATE DATABASE \"$dbname\"" > /dev/null
if [[ -s "$src/roles.sql" ]]; then
  info "恢复集群级角色（已存在的跳过；超级用户不动）"
  grep -vE '^(CREATE|ALTER) ROLE postgres( |;)' "$src/roles.sql" | psql "$admin_conn" -q > /dev/null 2>&1 || true
fi
info "恢复数据"
pg_restore -d "$conn" --no-owner --exit-on-error "$src/reborn.dump"

if [[ -s "$src/uploads.tar.gz" ]]; then
  info "恢复上传目录"
  mkdir -p "$VAR_DIR/core"
  rm -rf "$VAR_DIR/core/uploads"
  tar -C "$VAR_DIR/core" -xzf "$src/uploads.tar.gz"
  chown -R "$RUN_USER:$RUN_USER" "$VAR_DIR/core"
fi

info "执行数据库迁移（备份可能来自更早的版本）"
run_migrate_binary "$PREFIX/current" up || die "数据库迁移失败"
ordered="core"
for svc in $services; do [[ "$svc" == "core" ]] || ordered="$ordered $svc"; done
# shellcheck disable=SC2086
start_services $ordered
info "恢复完成"
