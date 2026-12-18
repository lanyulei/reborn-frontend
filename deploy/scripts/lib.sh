#!/usr/bin/env bash
# lib.sh — deploy/ 下全部脚本共用的函数（只被 source，不单独执行）。
#
# 项目是两个开源仓库：前端 reborn-frontend（deploy/ 就在这个仓库里）与后端 reborn-backend。
# 部署有两条路：
#   · 用发布好的制品（缺省，机器上不需要源码）：镜像在 ghcr.io/lanyulei/reborn/<服务>，二进制安装包与部署包在
#     GitHub Releases，Helm Chart 在 oci://ghcr.io/lanyulei/charts/reborn。
#   · 从源码构建：两份源码都在时直接用；缺哪份就 git clone 到 deploy/.src/（REBORN_NO_FETCH=1 关闭自动克隆）。
# 源码定位：REBORN_BACKEND_DIR / REBORN_FRONTEND_DIR 直接指定；否则前端取 deploy/ 的上一级，后端在 deploy/ 的各级
# 上层目录里找名为 reborn-backend 或 backend 的兄弟目录；最后看 deploy/.src/。
#
# 通用开关（都可选）：
#   REBORN_PROJECT       compose 项目名，缺省 reborn（同机另起一套时换名字，数据卷随项目名隔离）
#   REBORN_ENV_FILE      compose 的 env 文件路径，缺省 deploy/compose/.env
#   REBORN_PULL=1        拉取发布好的镜像（.env 里的 REBORN_IMAGE_PREFIX / REBORN_VERSION 指向镜像仓库）
#   REBORN_BUILD=1       从源码构建镜像。两个都不设：本机两份源码都在就构建，否则拉取
#   REBORN_WAIT          等待全部服务健康的秒数，缺省 300
#   REBORN_REF           自动克隆源码时用的分支 / 标签（缺省：部署包的版本对应的标签，否则仓库的缺省分支）
#   REBORN_BACKEND_REPO / REBORN_FRONTEND_REPO   源码仓库地址（fork 或镜像站）
#   REBORN_RELEASE_BASE  发布页地址，缺省 https://github.com/lanyulei/reborn-frontend/releases（可换成代理 / 镜像）
# shellcheck shell=bash

DEPLOY_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
COMPOSE_DIR="$DEPLOY_DIR/compose"
PROJECT=${REBORN_PROJECT:-reborn}
ENV_FILE=${REBORN_ENV_FILE:-$COMPOSE_DIR/.env}
PULL=${REBORN_PULL:-}
BUILD=${REBORN_BUILD:-}
WAIT_SECONDS=${REBORN_WAIT:-300}
NO_FETCH=${REBORN_NO_FETCH:-0}
SOURCE_REF=${REBORN_REF:-}
BACKEND_REPO=${REBORN_BACKEND_REPO:-https://github.com/lanyulei/reborn-backend.git}
FRONTEND_REPO=${REBORN_FRONTEND_REPO:-https://github.com/lanyulei/reborn-frontend.git}
RELEASE_BASE=${REBORN_RELEASE_BASE:-https://github.com/lanyulei/reborn-frontend/releases}
RELEASE_BASE=${RELEASE_BASE%/}
# 发布的镜像与 Chart 的位置（compose/.env.example 与 helm values 的缺省值和这里一致）。
DEFAULT_IMAGE_PREFIX=ghcr.io/lanyulei/reborn
CHART_OCI=${REBORN_CHART:-oci://ghcr.io/lanyulei/charts/reborn}
SRC_CACHE="$DEPLOY_DIR/.src"

# 长驻服务（都有健康检查），按依赖顺序排列；migrate 是一次性的，不在其中。
INFRA_SERVICES="postgres nats"
PLANE_SERVICES="notify cmdb monitor job k8s ai"
APP_SERVICES="core $PLANE_SERVICES frontend"
# 本机构建的镜像对应的服务（migrate 复用 core 的镜像）。
BUILD_SERVICES="core notify cmdb monitor job k8s ai frontend"
# 可选 profile 带的服务（.env 里 COMPOSE_PROFILES 打开后才会启动）。
PROFILE_SERVICES_cicd="cicd"
PROFILE_SERVICES_telemetry="telemetry"
PROFILE_SERVICES_provision="provision"
PROFILE_SERVICES_observability="prometheus"

# 全部 Go 服务：<服务名>:<模块目录>:<入口>:<健康检查端口>[:<额外入口>]。compose、镜像构建、二进制打包共用这一份。
GO_SERVICES="
core:core:cmd/server:8010:cmd/migrate
notify:notify:cmd/notify:8020
cmdb:cmdb:cmd/cmdb:8030
monitor:monitor:cmd/monitor:8040
job:job:cmd/job:8050
k8s:k8s:cmd/k8s:8060
ai:ai:cmd/ai:8070
cicd:cicd:cmd/cicd:8080
telemetry:telemetry:cmd/telemetry:8090
provision:provision:cmd/provision:8100
"

info() { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[警告]\033[0m %s\n' "$*" >&2; }
die() { printf '\033[1;31m[错误]\033[0m %s\n' "$*" >&2; exit 1; }

# ── 目录定位 ──────────────────────────────────────────────────────────────────

# deploy_version：部署包 / 安装包自带的版本号（deploy/VERSION，发布时写入；源码检出里没有这个文件）。
deploy_version() { [[ -f "$DEPLOY_DIR/VERSION" ]] && head -n 1 "$DEPLOY_DIR/VERSION" || true; }

is_backend() { [[ -n "$1" && -f "$1/kit/go.mod" && -f "$1/core/go.mod" ]]; }
is_frontend() { [[ -n "$1" && -f "$1/package.json" && -f "$1/config/config.ts" ]]; }

# locate_sources：按文件头说的顺序找两份源码，结果写进 BACKEND_DIR / FRONTEND_DIR（找不到为空）。
locate_sources() {
  local d name
  BACKEND_DIR=${REBORN_BACKEND_DIR:-}
  FRONTEND_DIR=${REBORN_FRONTEND_DIR:-}
  if [[ -z "$FRONTEND_DIR" ]] && is_frontend "$DEPLOY_DIR/.."; then FRONTEND_DIR=$(cd "$DEPLOY_DIR/.." && pwd); fi
  d=$(dirname "$DEPLOY_DIR")
  while :; do
    for name in reborn-backend backend; do
      if [[ -z "$BACKEND_DIR" ]] && is_backend "$d/$name"; then BACKEND_DIR="$d/$name"; fi
    done
    for name in reborn-frontend frontend; do
      if [[ -z "$FRONTEND_DIR" ]] && is_frontend "$d/$name"; then FRONTEND_DIR="$d/$name"; fi
    done
    [[ "$d" == "/" ]] && break
    d=$(dirname "$d")
  done
  if [[ -z "$BACKEND_DIR" ]] && is_backend "$SRC_CACHE/reborn-backend"; then BACKEND_DIR="$SRC_CACHE/reborn-backend"; fi
  if [[ -z "$FRONTEND_DIR" ]] && is_frontend "$SRC_CACHE/reborn-frontend"; then FRONTEND_DIR="$SRC_CACHE/reborn-frontend"; fi
  return 0
}
locate_sources

# have_sources：两份源码都在本机。
have_sources() { is_backend "$BACKEND_DIR" && is_frontend "$FRONTEND_DIR"; }

# source_ref：自动克隆时检出哪个分支 / 标签。显式指定 > 部署包的版本 > 前端检出正好在某个标签上 > 缺省分支（空）。
source_ref() {
  local v
  if [[ -n "$SOURCE_REF" ]]; then printf '%s' "$SOURCE_REF"; return; fi
  v=$(deploy_version)
  if [[ -n "$v" ]]; then printf 'v%s' "${v#v}"; return; fi
  if is_frontend "$FRONTEND_DIR"; then git -C "$FRONTEND_DIR" describe --tags --exact-match 2>/dev/null || true; fi
}

# clone_source REPO NAME：把仓库浅克隆到 deploy/.src/<NAME>（已有则原样使用）。
clone_source() {
  local repo=$1 dest="$SRC_CACHE/$2" ref
  ref=$(source_ref)
  command -v git >/dev/null 2>&1 || die "没有找到 git：无法获取源码 ${repo}（或用 REBORN_PULL=1 改用发布好的镜像）"
  mkdir -p "$SRC_CACHE"
  rm -rf "$dest"
  info "获取源码 ${repo}${ref:+（${ref}）} → $dest"
  if [[ -n "$ref" ]]; then
    git clone --quiet --depth 1 --branch "$ref" "$repo" "$dest" || die "克隆 $repo 的 $ref 失败（没有这个分支 / 标签时用 REBORN_REF 指定）"
  else
    git clone --quiet --depth 1 "$repo" "$dest" || die "克隆 $repo 失败（网络不通时可用 REBORN_BACKEND_REPO / REBORN_FRONTEND_REPO 指向镜像）"
  fi
}

# require_sources：需要构建时确认两份源码都在；缺的那份自动克隆（REBORN_NO_FETCH=1 时直接报错）。
require_sources() {
  if ! is_backend "$BACKEND_DIR"; then
    [[ -z "${REBORN_BACKEND_DIR:-}" ]] || die "REBORN_BACKEND_DIR=$REBORN_BACKEND_DIR 不是后端源码目录（要有 kit/go.mod 与 core/go.mod）"
    [[ "$NO_FETCH" != "1" ]] || die "没有找到后端源码：把 reborn-backend 克隆到前端仓库旁边，或用 REBORN_BACKEND_DIR 指定"
    clone_source "$BACKEND_REPO" reborn-backend
    BACKEND_DIR="$SRC_CACHE/reborn-backend"
  fi
  if ! is_frontend "$FRONTEND_DIR"; then
    [[ -z "${REBORN_FRONTEND_DIR:-}" ]] || die "REBORN_FRONTEND_DIR=$REBORN_FRONTEND_DIR 不是前端源码目录"
    [[ "$NO_FETCH" != "1" ]] || die "没有找到前端源码：用 REBORN_FRONTEND_DIR 指定"
    clone_source "$FRONTEND_REPO" reborn-frontend
    FRONTEND_DIR="$SRC_CACHE/reborn-frontend"
  fi
  is_backend "$BACKEND_DIR" && is_frontend "$FRONTEND_DIR" || die "获取到的源码不完整：$BACKEND_DIR / $FRONTEND_DIR"
}

# copy_deploy_dir DEST VERSION：把 deploy/ 复制成一份可以单独分发的部署包（不带密钥、备份、构建产物与源码缓存），
# 并写上版本号（deploy/VERSION：装哪个版本的镜像 / 安装包、自动克隆源码时检出哪个标签，都以它为准）。
copy_deploy_dir() {
  mkdir -p "$1"
  (cd "$DEPLOY_DIR" && tar -cf - --exclude='./dist' --exclude='./.src' --exclude='./VERSION' --exclude='./compose/.env' \
    --exclude='./compose/.env.*' --exclude='./compose/backups' --exclude='.DS_Store' .) | tar -xf - -C "$1"
  # 模板 .env.example 被上面的 .env.* 一并排除了，单独补回来。
  cp "$COMPOSE_DIR/.env.example" "$1/compose/.env.example"
  printf '%s\n' "${2#v}" > "$1/VERSION"
}

# ── 发布制品（GitHub Releases）────────────────────────────────────────────────

# http_get URL [FILE]：下载到文件（缺省输出到标准输出）。
http_get() {
  if command -v curl >/dev/null 2>&1; then
    if [[ -n "${2:-}" ]]; then curl -fSL --retry 3 --connect-timeout 15 -o "$2" "$1"; else curl -fsSL --retry 3 --connect-timeout 15 "$1"; fi
  elif command -v wget >/dev/null 2>&1; then
    if [[ -n "${2:-}" ]]; then wget -q -O "$2" "$1"; else wget -q -O - "$1"; fi
  else
    die "没有找到 curl 或 wget"
  fi
}

# latest_version：最新正式版的版本号（不带 v）。靠发布页 /latest 的跳转解析，不走 API（没有限流）。
latest_version() {
  local url
  command -v curl >/dev/null 2>&1 || die "解析最新版本需要 curl（或用 --version 直接指定）"
  url=$(curl -fsSLI --connect-timeout 15 -o /dev/null -w '%{url_effective}' "$RELEASE_BASE/latest" 2>/dev/null) || true
  case "$url" in
    */tag/v*) printf '%s' "${url##*/tag/v}" ;;
    *) die "没有解析出最新版本（$RELEASE_BASE 还没有发布，或网络不通）：用 --version 指定，或从源码构建" ;;
  esac
}

sha256_of() {
  if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1; else shasum -a 256 "$1" | cut -d' ' -f1; fi
}

# download_release VERSION FILE DEST_DIR：下载某个版本的发布文件并按同版本的 SHA256SUMS 校验。
download_release() {
  local ver=${1#v} file=$2 dest=$3 want have
  mkdir -p "$dest"
  info "下载 $RELEASE_BASE/download/v$ver/$file"
  http_get "$RELEASE_BASE/download/v$ver/$file" "$dest/$file" || die "下载 $file 失败（版本 v$ver 不存在，或网络不通；可用 REBORN_RELEASE_BASE 指向代理）"
  http_get "$RELEASE_BASE/download/v$ver/SHA256SUMS" "$dest/SHA256SUMS" || die "下载 SHA256SUMS 失败"
  want=$(awk -v f="$file" '$2 == f || $2 == "*" f { print $1 }' "$dest/SHA256SUMS" | head -n 1)
  have=$(sha256_of "$dest/$file")
  [[ -n "$want" && "$want" == "$have" ]] || die "$file 校验失败（SHA256SUMS 里是 ${want:-没有这一项}，实际 ${have}）"
}

# release_platform：本机对应的安装包平台后缀（linux-amd64 / linux-arm64）。
release_platform() {
  printf '%s-%s' "$(uname -s | tr '[:upper:]' '[:lower:]')" "$(uname -m | sed -e 's/x86_64/amd64/' -e 's/aarch64/arm64/')"
}

# fetch_binary_package VERSION：下载本机平台的二进制安装包，输出 tar.gz 的路径。VERSION 可以是 latest。
fetch_binary_package() {
  local ver=${1#v} dir file
  [[ "$ver" == "latest" ]] && ver=$(latest_version)
  file="reborn-$ver-$(release_platform).tar.gz"
  dir=$(mktemp -d)
  download_release "$ver" "$file" "$dir" >&2
  printf '%s' "$dir/$file"
}

# ── 小工具 ────────────────────────────────────────────────────────────────────

# version_ge A B：A >= B（按点分数字比较，忽略 v 前缀与后缀）。
version_ge() {
  local a b i x y
  a=$(printf '%s' "$1" | sed -E 's/^v//; s/[^0-9.].*$//')
  b=$(printf '%s' "$2" | sed -E 's/^v//; s/[^0-9.].*$//')
  for i in 1 2 3; do
    x=$(printf '%s' "$a" | cut -d. -f"$i"); y=$(printf '%s' "$b" | cut -d. -f"$i")
    x=${x:-0}; y=${y:-0}
    if (( 10#$x > 10#$y )); then return 0; fi
    if (( 10#$x < 10#$y )); then return 1; fi
  done
  return 0
}

# rand_hex N：N 字节的随机数，十六进制。
rand_hex() {
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -hex "$1"
  else
    head -c "$1" /dev/urandom | od -An -tx1 | tr -d ' \n'
  fi
}

# file_get FILE KEY：读 KEY=value 文件里的值（最后一次出现为准；没有则输出空）。
file_get() {
  [[ -f "$1" ]] || return 0
  sed -n -E "s/^$2=(.*)$/\1/p" "$1" | tail -n 1
}

# set_key FILE KEY VALUE：把「KEY=...」或「#KEY=...」那一行改成 KEY=VALUE；文件里没有这个键就追加。
set_key() {
  local file=$1 key=$2 value=$3 tmp
  tmp=$(mktemp)
  awk -v k="$key" -v v="$value" '
    !done && ($0 ~ "^#?" k "=") { print k "=" v; done = 1; next }
    { print }
    END { if (!done) print k "=" v }
  ' "$file" > "$tmp"
  cat "$tmp" > "$file"
  rm -f "$tmp"
}

# 各部署共用的密钥清单：十六进制的 32 字节随机数；NATS 口令以字母开头（配置解析器会把纯数字样子的值当成数字）。
HEX_KEYS="POSTGRES_PASSWORD REBORN_NOTIFY_MASTER_KEY REBORN_SECURITY_JWT_SECRET REBORN_K8S_INTERNAL_KEY REBORN_AI_INTERNAL_KEY REBORN_CICD_INTERNAL_KEY"
NATS_KEYS="NATS_PASSWORD_CORE NATS_PASSWORD_MONITOR NATS_PASSWORD_JOB NATS_PASSWORD_CICD NATS_PASSWORD_BUSCTL"

# generate_env TEMPLATE TARGET [PRESET_KEYS...]：按模板生成 env 文件（权限 600），必填密钥填随机值，
# PRESET_KEYS 里在当前 shell 有值的键原样写入。先在临时文件里写完再原子落位。
generate_env() {
  local template=$1 target=$2 key value tmp
  shift 2
  [[ -f "$template" ]] || die "没有找到模板 $template"
  mkdir -p "$(dirname "$target")"
  tmp=$(mktemp "$(dirname "$target")/.env.tmp.XXXXXX")
  chmod 600 "$tmp"
  cat "$template" > "$tmp"
  for key in $HEX_KEYS; do
    set_key "$tmp" "$key" "$(rand_hex 32)"
  done
  for key in $NATS_KEYS; do
    set_key "$tmp" "$key" "n$(rand_hex 24)"
  done
  for key in "$@"; do
    value=${!key:-}
    [[ -n "$value" ]] && set_key "$tmp" "$key" "$value"
  done
  mv "$tmp" "$target"
  info "已生成 ${target}（权限 600，全部必填密钥为随机值）"
}

# check_keys FILE KEY...：确认这些键在文件里都有值。
check_keys() {
  local file=$1 key missing=""
  shift
  for key in "$@"; do
    [[ -n "$(file_get "$file" "$key")" ]] || missing="$missing $key"
  done
  [[ -z "$missing" ]] || die "$file 缺少必填键：${missing}（按同目录的 .env.example 的说明补上；脚本不会改已有的 env 文件）"
}

# wait_http URL SECONDS：等某个 URL 返回 2xx。
wait_http() {
  local url=$1 secs=${2:-120} deadline
  deadline=$(( $(date +%s) + secs ))
  while :; do
    if command -v curl >/dev/null 2>&1; then
      curl -fsS -m 4 -o /dev/null "$url" 2>/dev/null && return 0
    else
      wget -q -T 4 -O /dev/null "$url" 2>/dev/null && return 0
    fi
    (( $(date +%s) >= deadline )) && return 1
    sleep 2
  done
}

# svc_field SERVICE N：取 GO_SERVICES 里某个服务的第 N 个字段（1 名字 2 模块 3 入口 4 端口 5 额外入口）。
svc_field() {
  printf '%s\n' "$GO_SERVICES" | awk -F: -v s="$1" -v n="$2" '$1 == s { print $n }'
}

# ── docker / compose ──────────────────────────────────────────────────────────

# check_docker：docker 引擎 ≥ 23.0（BuildKit 为缺省构建器：缓存挂载、就近的 .dockerignore、具名上下文），
# compose 插件 ≥ 2.20（service_completed_successfully、additional_contexts）。
check_docker() {
  command -v docker >/dev/null 2>&1 || die "没有找到 docker，请先安装 Docker Engine（≥ 23.0）与 compose 插件（≥ 2.20）"
  local sv cv
  sv=$(docker version --format '{{.Server.Version}}' 2>/dev/null) || die "连不上 docker 守护进程（没启动，或当前用户没有权限）"
  version_ge "$sv" 23.0 || die "Docker Engine 版本 $sv 过低，需要 ≥ 23.0"
  cv=$(docker compose version --short 2>/dev/null) || die "没有找到 docker compose 插件（需要 ≥ 2.20；旧的 docker-compose v1 不支持）"
  version_ge "$cv" 2.20 || die "docker compose 版本 $cv 过低，需要 ≥ 2.20"
  info "docker ${sv}，compose $cv"
}

# env_get KEY：读 compose env 文件里的值。
env_get() { file_get "$ENV_FILE" "$1"; }

# scrub_env：compose 插值时 shell 里的同名变量优先于 env 文件，「只有键名」的可选项也会从 shell 透传。
# 为了让部署只由 env 文件决定，把当前 shell 里这些前缀的变量清掉（脚本自己的开关已在上面读完），
# 然后导出 compose 文件里构建路径用的三个目录变量。
scrub_env() {
  local v
  for v in $(compgen -e | grep -E '^(REBORN_|KRATOS_|NATS_PASSWORD_|POSTGRES_|PROMETHEUS_|BUILD_|COMPOSE_PROFILES$|SERVER_ROLES$|SERVER_LOOPS$|GOPROXY$|NPM_REGISTRY$|ALPINE_MIRROR$|GO_IMAGE$|RUNTIME_IMAGE$|NODE_IMAGE$|NGINX_IMAGE$|NATS_IMAGE$|TZ$)' || true); do
    unset "$v"
  done
  export REBORN_DEPLOY_DIR="$DEPLOY_DIR"
  # 源码目录只在构建时需要；拉取镜像时给个存在的目录即可（compose 校验 context 时要求目录存在）。
  export REBORN_BACKEND_DIR="${BACKEND_DIR:-$DEPLOY_DIR}"
  export REBORN_FRONTEND_DIR="${FRONTEND_DIR:-$DEPLOY_DIR}"
}

# profiles：env 文件里打开的 profile（COMPOSE_PROFILES，逗号分隔）。
profiles() { env_get COMPOSE_PROFILES | tr ',' ' '; }

# profile_args：传给 docker compose 的 --profile 参数。
profile_args() {
  local p
  for p in $(profiles); do printf -- '--profile %s ' "$p"; done
}

# app_services：当前 env 文件下会启动的全部应用服务（含打开的 profile 带的）。
app_services() {
  local out=$APP_SERVICES p var
  for p in $(profiles); do
    var="PROFILE_SERVICES_$p"
    [[ -n "${!var:-}" ]] && out="$out ${!var}"
  done
  printf '%s' "$out"
}

# build_services：需要本机构建镜像的服务（cicd / telemetry / provision 只在打开 profile 时构建）。
build_services() {
  local out=$BUILD_SERVICES p
  for p in $(profiles); do
    [[ "$p" == "cicd" ]] && out="$out cicd"
    [[ "$p" == "telemetry" ]] && out="$out telemetry"
    [[ "$p" == "provision" ]] && out="$out provision"
  done
  printf '%s' "$out"
}

# profile_services：某个 profile 带的服务（空格分隔；不认识的 profile 输出空）。升级脚本按它逐个更新。
profile_services() {
  local var="PROFILE_SERVICES_$1"
  printf '%s' "${!var:-}"
}

# executor_image REF：把「名字[:标签]」换成按摘要固定的写法「名字@sha256:…」，执行节点只接受这种写法。先拉到本机
# （执行节点起容器时也要它在本机；拉取失败但本机已有时照常），再取它的摘要——多平台镜像取到的是清单列表的摘要，
# 两种架构的节点写同一个值。已经是「名字@sha256:…」的原样返回。取不到摘要时输出空。
executor_image() {
  local ref=$1
  case "$ref" in
    *@sha256:*) printf '%s' "$ref"; return 0 ;;
  esac
  docker pull --quiet "$ref" >/dev/null 2>&1 || warn "拉取执行镜像 ${ref} 失败（本机没有它时执行节点起不了容器）"
  docker image inspect --format '{{if .RepoDigests}}{{index .RepoDigests 0}}{{end}}' "$ref" 2>/dev/null
}

# ensure_telemetry_env：打开了 telemetry profile 时，补上 core 找到日志链路数据面要用的两项（已有值的不动）。
# 没打开 profile 时什么都不做：这两项不是必填，老的 env 文件不需要它们。
ensure_telemetry_env() {
  local p on=0
  for p in $(profiles); do
    [[ "$p" == "telemetry" ]] && on=1
  done
  (( on )) || return 0
  if [[ -z "$(env_get REBORN_TELEMETRY_INTERNAL_KEY)" ]]; then
    set_key "$ENV_FILE" REBORN_TELEMETRY_INTERNAL_KEY "$(rand_hex 32)"
    info "已在 $ENV_FILE 里生成 REBORN_TELEMETRY_INTERNAL_KEY（日志链路数据面的内部密钥）"
  fi
  if [[ -z "$(env_get REBORN_TELEMETRY_ADDR)" ]]; then
    set_key "$ENV_FILE" REBORN_TELEMETRY_ADDR "http://telemetry:8090"
    info "已在 $ENV_FILE 里写入 REBORN_TELEMETRY_ADDR=http://telemetry:8090"
  fi
}

# ensure_provision_env：打开了 provision profile 时，补上 core 调用执行引擎内部接口要用的两项（已有值的不动）：
# 两边共用的签名密钥，以及 core 找到引擎的地址（容器网络内的服务名，8100 不对宿主机发布）。有了它们，变量的
# 实时候选项、状态文件的导出 / 预检 / 迁入才可用。没打开 profile 时什么都不做：这两项不是必填。
ensure_provision_env() {
  local p on=0
  for p in $(profiles); do
    [[ "$p" == "provision" ]] && on=1
  done
  (( on )) || return 0
  if [[ -z "$(env_get REBORN_PROVISION_INTERNAL_KEY)" ]]; then
    set_key "$ENV_FILE" REBORN_PROVISION_INTERNAL_KEY "$(rand_hex 32)"
    info "已在 $ENV_FILE 里生成 REBORN_PROVISION_INTERNAL_KEY（core 与资源编排执行引擎之间的内部密钥）"
  fi
  if [[ -z "$(env_get REBORN_PROVISION_ENGINE_ADDR)" ]]; then
    set_key "$ENV_FILE" REBORN_PROVISION_ENGINE_ADDR "http://provision:8100"
    info "已在 $ENV_FILE 里写入 REBORN_PROVISION_ENGINE_ADDR=http://provision:8100"
  fi
}

# ensure_observability_env：打开了 observability profile 时，补上内置自监控数据源的地址（已有值的不动）。
# core 按这个地址幂等登记「Reborn 自监控」数据源（只在首次登记，用户删过就不复活——想找回时在页面上
# 手工新建一条指向同一地址的数据源即可，预置告警规则按「全部数据源」评估，不挑数据源）。
# 没打开 profile 时什么都不做。
ensure_observability_env() {
  local p on=0
  for p in $(profiles); do
    [[ "$p" == "observability" ]] && on=1
  done
  (( on )) || return 0
  if [[ -z "$(env_get REBORN_MONITOR_SELF_DATASOURCE_URL)" ]]; then
    set_key "$ENV_FILE" REBORN_MONITOR_SELF_DATASOURCE_URL "http://prometheus:9090"
    info "已在 $ENV_FILE 里写入 REBORN_MONITOR_SELF_DATASOURCE_URL=http://prometheus:9090（内置自监控数据源）"
  fi
}

# dc ...：带上项目名、env 文件、profile 与 compose 文件的 docker compose。
dc() {
  # shellcheck disable=SC2046
  docker compose -p "$PROJECT" --env-file "$ENV_FILE" $(profile_args) -f "$COMPOSE_DIR/docker-compose.yml" "$@"
}

# compose_cmd：给用户看的、等价于 dc 的命令行。
compose_cmd() { printf 'docker compose -p %s --env-file %s %s-f %s' "$PROJECT" "$ENV_FILE" "$(profile_args)" "$COMPOSE_DIR/docker-compose.yml"; }

require_env_file() {
  [[ -f "$ENV_FILE" ]] || die "没有找到 ${ENV_FILE}（先运行 deploy/install.sh compose；恢复到新环境时先把备份里的 env.backup 放到这个位置）"
}

# prepare_images_mode：决定镜像从哪来，结果在 PULL（1 拉取 / 0 构建）。必须在 scrub_env 之前调用：
# 构建时可能要先把源码克隆下来，scrub_env 再把目录导出给 compose。
prepare_images_mode() {
  if [[ "$PULL" == "1" && "$BUILD" == "1" ]]; then die "REBORN_PULL 与 REBORN_BUILD 只能设一个"; fi
  if [[ "$BUILD" == "1" ]]; then
    PULL=0
  elif [[ "$PULL" != "1" ]]; then
    if have_sources; then PULL=0; else PULL=1; fi
  fi
  if [[ "$PULL" == "1" ]]; then
    local ip iv
    ip=$(env_get REBORN_IMAGE_PREFIX); iv=$(env_get REBORN_VERSION)
    info "镜像来源：拉取发布好的镜像 ${ip:-$DEFAULT_IMAGE_PREFIX}/<服务>:${iv:-latest}（要从源码构建：REBORN_BUILD=1）"
  else
    require_sources
    info "镜像来源：从源码构建（后端 ${BACKEND_DIR}，前端 ${FRONTEND_DIR}；要改用发布好的镜像：REBORN_PULL=1）"
  fi
}

# build_or_pull：准备镜像（先调用过 prepare_images_mode）。
build_or_pull() {
  if [[ "$PULL" == "1" ]]; then
    info "拉取镜像"
    dc pull || die "拉取镜像失败。常见原因：这个版本还没有发布（看 ${RELEASE_BASE}）、访问 ghcr.io 不通（在 .env 里把 REBORN_IMAGE_PREFIX 换成镜像站 / 自己的仓库）。也可以从源码构建：REBORN_BUILD=1 重跑本脚本"
    return
  fi
  info "拉取基础设施镜像（postgres / nats）"
  # shellcheck disable=SC2086
  dc pull --quiet $INFRA_SERVICES || warn "拉取基础设施镜像失败，继续使用本机已有的镜像"
  info "构建镜像（首次需要下载依赖，可能要十几分钟）"
  # 一个一个地构建：compose 缺省把全部镜像并行构建，八路 Go / 前端编译同时跑会把小内存主机（以及 Docker Desktop
  # 的虚拟机）的内存吃光。模块缓存与编译缓存在各次构建之间共享，串行并不会重复下载。
  local svc
  for svc in $(build_services); do
    info "构建 ${svc}"
    dc build "$svc" || die "镜像 ${svc} 构建失败（网络问题可重跑本脚本，已完成的部分有缓存；国内网络见 .env 里的 GOPROXY / NPM_REGISTRY / ALPINE_MIRROR / BUILD_HTTPS_PROXY）"
  done
}

# service_state SVC：输出 healthy / unhealthy / starting / <容器状态> / missing。
service_state() {
  local cid
  cid=$(dc ps -q "$1" 2>/dev/null | head -n 1)
  [[ -n "$cid" ]] || { echo missing; return; }
  docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}{{.State.Status}}{{end}}' "$cid" 2>/dev/null || echo missing
}

# wait_healthy SVC...：等到列出的服务全部就绪；超时则打印各自的状态与最近日志并失败。
# 带健康检查的服务以 healthy 为准；没定义健康检查的（prometheus）容器在运行就算就绪——它们没有别的要求。
wait_healthy() {
  local deadline=$(( $(date +%s) + WAIT_SECONDS )) svc st pending
  while :; do
    pending=""
    for svc in "$@"; do
      st=$(service_state "$svc")
      [[ "$st" == "healthy" || "$st" == "running" ]] || pending="$pending $svc($st)"
    done
    [[ -z "$pending" ]] && return 0
    if (( $(date +%s) >= deadline )); then
      warn "等待 ${WAIT_SECONDS}s 后仍未就绪：$pending"
      for svc in "$@"; do
        st=$(service_state "$svc")
        if [[ "$st" != "healthy" ]]; then
          printf -- '----- %s 最近的日志 -----\n' "$svc" >&2
          dc logs --no-color --tail 30 "$svc" >&2 || true
        fi
      done
      return 1
    fi
    sleep 3
  done
}

# run_migrate：先确保数据库就绪，再跑一次性的迁移容器（可重复执行；失败即中止）。
run_migrate() {
  info "启动 postgres / nats 并等待就绪"
  # shellcheck disable=SC2086
  dc up -d $INFRA_SERVICES
  # shellcheck disable=SC2086
  wait_healthy $INFRA_SERVICES || die "基础设施没有就绪"
  info "执行数据库迁移"
  dc run --rm --no-deps migrate || die "数据库迁移失败（见上面的输出）。修复后重新运行本脚本；dirty 状态的处理办法见 docs/upgrade.md 第 6 节"
}

# start_all：按依赖顺序起全部服务并等待健康。
start_all() {
  info "启动全部服务"
  dc up -d --remove-orphans
  # shellcheck disable=SC2086
  wait_healthy $INFRA_SERVICES $(app_services) || die "有服务没有就绪。查看状态：$(compose_cmd) ps"
}

# site_url：安装后的访问地址。
site_url() {
  local port bind host
  port=$(env_get REBORN_HTTP_PORT); port=${port:-80}
  bind=$(env_get REBORN_HTTP_BIND); bind=${bind:-0.0.0.0}
  host=$bind
  [[ "$host" == "0.0.0.0" ]] && host="<本机 IP 或域名>"
  if [[ "$port" == "80" ]]; then printf 'http://%s' "$host"; else printf 'http://%s:%s' "$host" "$port"; fi
}
