#!/usr/bin/env bash
# binary-install.sh — 在一台 Linux 主机上用二进制 + systemd 装好 Reborn（可重复执行）。root 运行。
#   deploy/install.sh binary --db 'host=127.0.0.1 user=postgres password=... dbname=reborn port=5432 sslmode=disable'
#   deploy/install.sh binary --version 1.2.0 --db '...'        指定版本（缺省：安装包 / 部署包自带的版本，否则最新发布）
#   deploy/install.sh binary --package reborn-1.2.0-linux-amd64.tar.gz --db '...'   用本地安装包（自己 build-binaries.sh 打的）
# 选项：
#   --version V        从 GitHub Releases 下载这个版本本机平台的安装包（校验 SHA256SUMS）；latest = 最新发布
#   --package PATH     本地安装包（.tar.gz 或解开后的目录）。缺省：本 deploy 目录的上一级（安装包自带 deploy/ 时）
#   --db DSN           PostgreSQL 连接串（libpq key=value；首次安装必填，之后取 /etc/reborn/reborn.env）
#   --nats URL         NATS 地址（可选，如 nats://127.0.0.1:4222；不填 = 不接事件总线）
#   --with-cicd        同时安装持续交付引擎（engine 角色）
#   --with-telemetry   同时安装日志链路数据面（日志 / 链路的检索；在 reborn.env 里补上它的地址与内部密钥）
#   --with-provision   同时安装资源编排执行引擎（engine 角色；执行节点用 scripts/agent-install.sh provision-runner 另装）
#   --http-port N      宿主机 nginx 的监听端口，缺省 80；--no-nginx 不配置 nginx
#   --prefix DIR       安装目录，缺省 /opt/reborn（或环境变量 REBORN_PREFIX）
#   --site-url URL     站点对外地址（通知里的链接、持续交付 webhook 回调）
# 需要：已有 PostgreSQL（≥ 16，建议装 pgvector；账号能 CREATE EXTENSION）；nginx（可选，提供页面）。
# 做的事：解包到 /opt/reborn/releases/<版本> → 建用户与目录 → 生成 /etc/reborn/reborn.env（密钥随机）→ 迁移数据库
# → 安装 systemd 单元 → 切换 current 链接 → 起 core 并等健康 → 起数据面 → 配置 nginx。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"
# shellcheck source=binary-lib.sh
. "$(dirname "$0")/binary-lib.sh"

package="" version="" dsn="" nats_url="" with_cicd=0 with_telemetry=0 with_provision=0 http_port=80 nginx=1 site_url_opt=""
while (( $# )); do
  case "$1" in
    --package) package=$2; shift 2 ;;
    --version) version=$2; shift 2 ;;
    --db) dsn=$2; shift 2 ;;
    --nats) nats_url=$2; shift 2 ;;
    --with-cicd) with_cicd=1; shift ;;
    --with-telemetry) with_telemetry=1; shift ;;
    --with-provision) with_provision=1; shift ;;
    --http-port) http_port=$2; shift 2 ;;
    --no-nginx) nginx=0; shift ;;
    --prefix) PREFIX=$2; shift 2 ;;
    --site-url) site_url_opt=$2; shift 2 ;;
    -h|--help) sed -n '2,21p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done

require_root
require_systemd
package=$(resolve_binary_package "$package" "$version")

services="$PLATFORM_SERVICES"
(( with_cicd )) && services="$services cicd"
(( with_telemetry )) && services="$services telemetry"
(( with_provision )) && services="$services provision"

ver=$(unpack_package "$package")
info "安装包版本 $ver → $PREFIX/releases/$ver"
# shellcheck disable=SC2086
ensure_user_and_dirs $services

# 共享 env：首次生成；已有则只补新密钥。
if [[ -f "$SHARED_ENV" ]]; then
  info "沿用已有的 ${SHARED_ENV}（不覆盖）"
  for key in REBORN_NOTIFY_MASTER_KEY REBORN_SECURITY_JWT_SECRET REBORN_K8S_INTERNAL_KEY REBORN_AI_INTERNAL_KEY REBORN_CICD_INTERNAL_KEY; do
    grep -qE "^#?$key=" "$SHARED_ENV" || { set_key "$SHARED_ENV" "$key" "$(rand_hex 32)"; info "已补上新密钥 $key"; }
  done
  [[ -n "$dsn" ]] && set_key "$SHARED_ENV" REBORN_DATA_DATABASE_SOURCE "$dsn"
else
  [[ -n "$dsn" ]] || die "首次安装必须用 --db 给出 PostgreSQL 连接串，例如 --db 'host=127.0.0.1 user=postgres password=xxx dbname=reborn port=5432 sslmode=disable'"
  tmp=$(mktemp "$ETC_DIR/.env.tmp.XXXXXX")
  cat "$PREFIX/releases/$ver/deploy/systemd/reborn.env.example" > "$tmp"
  for key in REBORN_NOTIFY_MASTER_KEY REBORN_SECURITY_JWT_SECRET REBORN_K8S_INTERNAL_KEY REBORN_AI_INTERNAL_KEY REBORN_CICD_INTERNAL_KEY; do
    set_key "$tmp" "$key" "$(rand_hex 32)"
  done
  set_key "$tmp" REBORN_DATA_DATABASE_SOURCE "$dsn"
  if [[ -n "$nats_url" ]]; then
    set_key "$tmp" REBORN_BUS_URL "$nats_url"
    for svc in CORE MONITOR JOB CICD; do
      pw="n$(rand_hex 24)"
      set_key "$tmp" "REBORN_BUS_USER_$svc" "$(printf '%s' "$svc" | tr '[:upper:]' '[:lower:]')"
      set_key "$tmp" "REBORN_BUS_PASSWORD_$svc" "$pw"
      set_key "$tmp" "NATS_PASSWORD_$svc" "$pw"
    done
    set_key "$tmp" NATS_PASSWORD_BUSCTL "n$(rand_hex 24)"
  fi
  [[ -n "$site_url_opt" ]] && set_key "$tmp" REBORN_MONITOR_SITE_URL "$site_url_opt"
  mv "$tmp" "$SHARED_ENV"
  info "已生成 ${SHARED_ENV}（全部密钥为随机值）"
fi
# 日志链路数据面：core 与数据面读同一把内部密钥；地址只在安装它时才写（没有地址 = 未部署，日志检索和链路检索页提示服务不可用）。已有值的不动。
if (( with_telemetry )); then
  [[ -n "$(shared_get REBORN_TELEMETRY_INTERNAL_KEY)" ]] || set_key "$SHARED_ENV" REBORN_TELEMETRY_INTERNAL_KEY "$(rand_hex 32)"
  [[ -n "$(shared_get REBORN_TELEMETRY_ADDR)" ]] || set_key "$SHARED_ENV" REBORN_TELEMETRY_ADDR "http://127.0.0.1:8090"
fi
# 资源编排执行引擎：core 调用引擎内部接口（实时候选项、状态导出 / 迁入）的签名密钥与地址，只在安装它时才写。已有值的不动。
if (( with_provision )); then ensure_provision_shared_env; fi
chmod 640 "$SHARED_ENV"
chown root:"$RUN_USER" "$SHARED_ENV"
[[ -z "$(shared_get REBORN_DATA_DATABASE_SOURCE)" ]] && die "$SHARED_ENV 里没有 REBORN_DATA_DATABASE_SOURCE"
for svc in $services; do write_service_env "$svc"; done
# nats-server 本机运行时用的配置副本。
cp "$PREFIX/releases/$ver/deploy/compose/nats/nats.conf" "$ETC_DIR/nats.conf"
sed -i 's#store_dir: /data/jetstream#store_dir: /var/lib/reborn/nats#' "$ETC_DIR/nats.conf"
mkdir -p "$VAR_DIR/nats" && chown "$RUN_USER:$RUN_USER" "$VAR_DIR/nats"
cp "$PREFIX/releases/$ver/deploy/systemd/reborn-nats.service" /etc/systemd/system/reborn-nats.service

info "执行数据库迁移"
run_migrate_binary "$PREFIX/releases/$ver" up || die "数据库迁移失败：检查连接串与账号权限（需要能 CREATE EXTENSION pg_trgm / btree_gist）；dirty 状态的处理见 docs/upgrade.md"

ln -sfn "releases/$ver" "$PREFIX/current"
# shellcheck disable=SC2086
install_units $services
systemctl enable --quiet reborn.target
# shellcheck disable=SC2086
start_services $services
(( nginx )) && install_nginx "$http_port"

host="<本机 IP 或域名>"
url="http://$host"; [[ "$http_port" != "80" ]] && url="$url:$http_port"
cat <<EOF

────────────────────────────────────────────────────────────────────────
 Reborn $ver 已就绪（二进制 / systemd）
   访问地址：  $url$( (( nginx )) || printf '（未配置 nginx：core 的 API 在 http://127.0.0.1:8010，前端静态文件在 %s/current/frontend）' "$PREFIX")
   登录账号：  admin
   初始口令：  Admin123!

 [必须] 初始口令是公开的：首次登录后立即修改 admin 的口令（已开启强制改密）。
 [必须] 备份 $SHARED_ENV ：其中的 REBORN_NOTIFY_MASTER_KEY 是凭据加密主密钥，丢失后库里加密保存的凭据全部无法解密。

 常用：systemctl status reborn.target     journalctl -u reborn@core -f     systemctl restart reborn@core
 升级：scripts/binary-upgrade.sh --version <新版本>    备份：scripts/binary-backup.sh    恢复：scripts/binary-restore.sh <备份目录>
 服务：$services
 没有随本机部署的：作业执行节点、持续交付执行节点、资源编排执行节点、容器平台 Agent（scripts/agent-install.sh，见 docs/components.md）。
────────────────────────────────────────────────────────────────────────
EOF
