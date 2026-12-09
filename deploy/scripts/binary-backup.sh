#!/usr/bin/env bash
# binary-backup.sh — 二进制部署的备份（缺省到 /var/backups/reborn/<YYYYmmdd-HHMMSS>/）。服务不用停。
#   deploy/scripts/binary-backup.sh [输出根目录]
# 备份内容：reborn.dump（pg_dump 自定义格式）、roles.sql（集群级角色，不含口令）、uploads.tar.gz（core 的上传目录）、
# env.backup（/etc/reborn 整个目录，含凭据加密主密钥；BACKUP_INCLUDE_ENV=0 时不复制）。
# 需要本机有 pg_dump / pg_dumpall / pg_restore（postgresql-client），版本不低于服务器。
# !!! 主密钥必须和数据库一起备份：没有 REBORN_NOTIFY_MASTER_KEY，库里加密的凭据全部无法解密 !!!
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"
# shellcheck source=binary-lib.sh
. "$(dirname "$0")/binary-lib.sh"

require_root
[[ -f "$SHARED_ENV" ]] || die "没有找到 ${SHARED_ENV}（这台机器没有安装 Reborn）"
for tool in pg_dump pg_dumpall pg_restore; do
  command -v "$tool" >/dev/null 2>&1 || die "没有找到 ${tool}（安装 postgresql-client）"
done
out_root=${1:-/var/backups/reborn}
include_env=${BACKUP_INCLUDE_ENV:-1}
# libpq 不认识 TimeZone 这个键，去掉。
conn=$(shared_get REBORN_DATA_DATABASE_SOURCE | sed -E 's/ *TimeZone=[^ ]+//')
[[ -n "$conn" ]] || die "$SHARED_ENV 里没有 REBORN_DATA_DATABASE_SOURCE"

dest="$out_root/$(date +%Y%m%d-%H%M%S)"
umask 077
mkdir -p "$dest"

info "导出数据库 → $dest/reborn.dump"
pg_dump "$conn" -Fc > "$dest/reborn.dump"
[[ -s "$dest/reborn.dump" ]] || die "数据库导出是空的"
pg_dumpall --roles-only --no-role-passwords -d "$conn" > "$dest/roles.sql" 2>/dev/null || warn "导出角色失败（账号不是超级用户时正常），跳过 roles.sql"

if [[ -d "$VAR_DIR/core/uploads" ]]; then
  info "打包上传目录 → $dest/uploads.tar.gz"
  tar -C "$VAR_DIR/core" -czf "$dest/uploads.tar.gz" uploads
fi

if [[ "$include_env" == "1" ]]; then
  mkdir -p "$dest/env.backup"
  cp -a "$ETC_DIR"/. "$dest/env.backup/"
  chmod -R go-rwx "$dest/env.backup"
fi

pg_restore -l "$dest/reborn.dump" > /dev/null || die "备份校验失败：pg_restore 读不出 $dest/reborn.dump"
info "备份完成：$dest"
ls -lh "$dest"
if [[ "$include_env" == "1" ]]; then
  printf '\n !!! %s/env.backup 含凭据加密主密钥（REBORN_NOTIFY_MASTER_KEY）与全部口令，和 reborn.dump 必须一起保存 !!!\n' "$dest"
else
  printf '\n !!! 这次没有复制 /etc/reborn（BACKUP_INCLUDE_ENV=0）：请确认它已另行安全备份 !!!\n'
fi
