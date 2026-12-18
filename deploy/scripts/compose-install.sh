#!/usr/bin/env bash
# compose-install.sh — 一条命令在一台干净的 Docker 主机上装好 Reborn（可重复执行）。
#   deploy/install.sh compose            （等价于直接运行本脚本）
# 做的事：检查 docker / compose 版本 → 首次运行时生成 compose/.env（全部必填密钥用强随机值；已存在则原样保留，
# 只补上模板里新增的必填密钥）→ 准备镜像 → 数据库迁移 → 启动全部服务 → 等待健康 → 打印访问地址。
# 镜像来源：缺省拉取发布好的镜像（ghcr.io/lanyulei/reborn/<服务>:<版本>），机器上不需要源码；本机两份源码都在
# （前后端仓库克隆在一起）时改为从源码构建。REBORN_PULL=1 / REBORN_BUILD=1 可以强制其中一种，
# REBORN_BUILD=1 而缺源码时会自动 git clone。
# 首次生成 .env 时，可以用环境变量预先指定几个非密钥项（之后改 .env 即可）：
#   REBORN_HTTP_PORT=8080 GOPROXY=https://goproxy.cn,direct NPM_REGISTRY=https://registry.npmmirror.com \
#   ALPINE_MIRROR=mirrors.aliyun.com COMPOSE_PROFILES=cicd deploy/install.sh compose
# 其它开关（REBORN_PROJECT / REBORN_ENV_FILE / REBORN_WAIT / REBORN_REF 等）见 lib.sh。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

# 首次生成时可以从环境变量带入的非密钥项。
PRESET_KEYS="REBORN_HTTP_PORT REBORN_HTTP_BIND REBORN_IMAGE_PREFIX REBORN_VERSION COMPOSE_PROFILES GOPROXY NPM_REGISTRY ALPINE_MIRROR BUILD_HTTP_PROXY BUILD_HTTPS_PROXY BUILD_NO_PROXY GO_IMAGE RUNTIME_IMAGE NODE_IMAGE NGINX_IMAGE POSTGRES_IMAGE NATS_IMAGE TZ"

# fill_new_keys：从旧版本升上来的 .env 可能没有新加的必填密钥；文件里连键名都没有的才补（生成随机值并追加），
# 有键名但值为空的仍视为用户故意留空，报错让用户自己填。
fill_new_keys() {
  local key added=""
  for key in $HEX_KEYS; do
    grep -qE "^#?$key=" "$ENV_FILE" || { set_key "$ENV_FILE" "$key" "$(rand_hex 32)"; added="$added $key"; }
  done
  for key in $NATS_KEYS; do
    grep -qE "^#?$key=" "$ENV_FILE" || { set_key "$ENV_FILE" "$key" "n$(rand_hex 24)"; added="$added $key"; }
  done
  [[ -z "$added" ]] || info "已在 $ENV_FILE 末尾补上新版本需要的密钥：${added}"
}

check_docker
if [[ -f "$ENV_FILE" ]]; then
  info "沿用已有的 ${ENV_FILE}（不覆盖）"
  fill_new_keys
else
  # 部署包自带版本号：没有另外指定时就装这个版本的镜像（源码检出里没有 VERSION，模板缺省是 latest）。
  if [[ -z "${REBORN_VERSION:-}" && -n "$(deploy_version)" ]]; then REBORN_VERSION=$(deploy_version); fi
  # shellcheck disable=SC2086
  generate_env "$COMPOSE_DIR/.env.example" "$ENV_FILE" $PRESET_KEYS
fi
ensure_telemetry_env
ensure_provision_env
ensure_observability_env
# shellcheck disable=SC2086
check_keys "$ENV_FILE" $HEX_KEYS $NATS_KEYS
prepare_images_mode
scrub_env

build_or_pull
run_migrate
start_all

url=$(site_url)
cat <<EOF

────────────────────────────────────────────────────────────────────────
 Reborn 已就绪
   访问地址：  $url
   登录账号：  admin
   初始口令：  Admin123!

 [必须] 初始口令是公开的：首次登录后立即修改 admin 的口令。
        （.env 里 REBORN_SECURITY_FORCE_PASSWORD_CHANGE=true：登录后会强制先改密）

 [必须] 备份 $ENV_FILE ：
        其中的 REBORN_NOTIFY_MASTER_KEY 是凭据加密主密钥，丢失后库里加密保存的凭据全部无法解密。
        备份：scripts/compose-backup.sh    恢复：scripts/compose-restore.sh <备份目录>    升级：scripts/compose-upgrade.sh

 查看状态：$(compose_cmd) ps
 没有随本机部署的：作业执行节点、持续交付执行节点、资源编排执行节点、容器平台 Agent（见 docs/components.md）；
 AI 助手需要在 .env 里配置 REBORN_LLM_API_KEY；持续交付引擎、日志链路数据面、资源编排执行引擎在 .env 的
 COMPOSE_PROFILES 里加上 cicd / telemetry / provision 后重跑本脚本。
────────────────────────────────────────────────────────────────────────
EOF
