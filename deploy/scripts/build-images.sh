#!/usr/bin/env bash
# build-images.sh — 从源码构建全部镜像（十个服务 + 前端 + 容器平台 Agent + 集群终端工具镜像 + 资源编排执行镜像），
# 可选推送到镜像仓库。
# 发布流水线（.github/workflows/release.yml）用的就是它；自己 fork / 内网私有仓库也用它。
#   deploy/scripts/build-images.sh -t 1.2.0                           本机构建 ghcr.io/lanyulei/reborn/<服务>:1.2.0
#   deploy/scripts/build-images.sh -p registry.example.com/reborn -t 1.2.0 --push
#   deploy/scripts/build-images.sh -p ... -t 1.2.0 --platform linux/amd64,linux/arm64 --push --also-tag latest
#   deploy/scripts/build-images.sh --only core,frontend               只构建部分
# 选项：
#   -p, --prefix    镜像名前缀（compose 的 REBORN_IMAGE_PREFIX、Helm 的 image.prefix），缺省 ghcr.io/lanyulei/reborn
#   -t, --tag       版本号（REBORN_VERSION / image.tag），缺省 latest；也写进二进制的版本号
#   --also-tag T    同时打上另一个标签（可多次，如 latest）
#   --push          构建后推送（需先 docker login）
#   --only LIST     只构建这些（逗号分隔；可选值：core notify cmdb monitor job k8s ai cicd telemetry provision frontend
#                    k8s-agent k8s-shell provision-executor）
#   --platform P    目标平台（如 linux/arm64）。多个平台（逗号分隔）时用 buildx 直接构建并推送，必须同时给 --push
# 源码：本机有就用，没有会 git clone 到 deploy/.src/（见 lib.sh）。
# 构建加速用环境变量：GOPROXY、NPM_REGISTRY、ALPINE_MIRROR、BUILD_HTTP_PROXY / BUILD_HTTPS_PROXY，以及基础镜像
# GO_IMAGE / RUNTIME_IMAGE / NODE_IMAGE / NGINX_IMAGE（含义同 compose/.env.example）。资源编排执行镜像另有
# TOFU_VERSION（OpenTofu 版本，缺省 1.13.11，与 Dockerfile.provision-executor 里的校验和要一起改）与
# TOFU_RELEASE_BASE（OpenTofu 发布包的下载地址前缀）。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

prefix=$DEFAULT_IMAGE_PREFIX tag=latest push=0 only="" platform=""
also_tags=()
while (( $# )); do
  case "$1" in
    -p|--prefix) prefix=$2; shift 2 ;;
    -t|--tag) tag=$2; shift 2 ;;
    --also-tag) also_tags+=("$2"); shift 2 ;;
    --push) push=1; shift ;;
    --only) only=$2; shift 2 ;;
    --platform) platform=$2; shift 2 ;;
    -h|--help) sed -n '2,22p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done
prefix=${prefix%/}

check_docker
require_sources

want() { [[ -z "$only" ]] || [[ ",$only," == *",$1,"* ]]; }

build_args=(--build-arg "VERSION=$tag" --build-arg "GOPROXY=${GOPROXY:-https://proxy.golang.org,direct}" \
  --build-arg "ALPINE_MIRROR=${ALPINE_MIRROR:-}" --build-arg "GO_IMAGE=${GO_IMAGE:-golang:1.27-alpine}" \
  --build-arg "RUNTIME_IMAGE=${RUNTIME_IMAGE:-alpine:3.21}")
proxy_args=()
[[ -n "${BUILD_HTTP_PROXY:-}" ]] && proxy_args+=(--build-arg "HTTP_PROXY=$BUILD_HTTP_PROXY" --build-arg "http_proxy=$BUILD_HTTP_PROXY")
[[ -n "${BUILD_HTTPS_PROXY:-}" ]] && proxy_args+=(--build-arg "HTTPS_PROXY=$BUILD_HTTPS_PROXY" --build-arg "https_proxy=$BUILD_HTTPS_PROXY")
[[ -n "${BUILD_NO_PROXY:-}" ]] && proxy_args+=(--build-arg "NO_PROXY=$BUILD_NO_PROXY" --build-arg "no_proxy=$BUILD_NO_PROXY")
plat_args=()
[[ -n "$platform" ]] && plat_args+=(--platform "$platform")
# 多平台镜像没法留在本机的镜像库里：用 buildx 构建并直接推送。
multi=0
if [[ "$platform" == *,* ]]; then
  multi=1
  (( push )) || die "多平台构建（--platform ${platform}）必须同时给 --push"
  docker buildx version >/dev/null 2>&1 || die "多平台构建需要 docker buildx"
fi

# build_image IMAGE_NAME DOCKER_BUILD_ARGS...：构建一个镜像（含附加标签）；多平台时连推送一起做。
build_image() {
  local name=$1 image t
  shift
  image="$prefix/$name:$tag"
  local tags=(-t "$image")
  for t in ${also_tags[@]+"${also_tags[@]}"}; do tags+=(-t "$prefix/$name:$t"); done
  info "构建 $image"
  if (( multi )); then
    docker buildx build --push ${plat_args[@]+"${plat_args[@]}"} "${tags[@]}" --label "org.opencontainers.image.version=$tag" "$@" || die "镜像 $image 构建 / 推送失败"
  else
    docker build ${plat_args[@]+"${plat_args[@]}"} "${tags[@]}" --label "org.opencontainers.image.version=$tag" "$@" || die "镜像 $image 构建失败"
  fi
  built+=("$image")
  for t in ${also_tags[@]+"${also_tags[@]}"}; do built+=("$prefix/$name:$t"); done
}

built=()
# 一个一个地构建（并行会把小内存主机的内存吃光；缓存跨构建共享）。
for line in $GO_SERVICES; do
  IFS=: read -r name module entry port extra <<<"$line"
  want "$name" || continue
  build_image "$name" -f "$DEPLOY_DIR/docker/Dockerfile.service" "${build_args[@]}" ${proxy_args[@]+"${proxy_args[@]}"} \
    --build-arg "MODULE=$module" --build-arg "ENTRY=$entry" --build-arg "EXTRA_ENTRIES=${extra:-}" --build-arg "PORT=$port" \
    "$BACKEND_DIR"
done

if want frontend; then
  build_image frontend -f "$DEPLOY_DIR/docker/Dockerfile.frontend" --build-context "deploy=$DEPLOY_DIR/docker" \
    --build-arg "NPM_REGISTRY=${NPM_REGISTRY:-https://registry.npmjs.org}" --build-arg "COMMIT_HASH=$tag" \
    --build-arg "NODE_IMAGE=${NODE_IMAGE:-node:22-bookworm-slim}" --build-arg "NGINX_IMAGE=${NGINX_IMAGE:-nginxinc/nginx-unprivileged:1.28-alpine}" \
    ${proxy_args[@]+"${proxy_args[@]}"} "$FRONTEND_DIR"
fi

if want provision-executor; then
  # 资源编排的执行镜像（OpenTofu + 白名单 provider 的文件系统镜像目录）：不含源码，构建时要能访问 GitHub 与
  # registry.opentofu.org。两种架构的执行节点用同一个镜像名，节点按清单列表的摘要固定它。
  build_image provision-executor -f "$DEPLOY_DIR/docker/Dockerfile.provision-executor" --build-arg "TOFU_VERSION=${TOFU_VERSION:-1.13.11}" \
    --build-arg "TOFU_RELEASE_BASE=${TOFU_RELEASE_BASE:-https://github.com/opentofu/opentofu/releases/download}" \
    --build-arg "RUNTIME_IMAGE=${RUNTIME_IMAGE:-alpine:3.21}" --build-arg "ALPINE_MIRROR=${ALPINE_MIRROR:-}" \
    ${proxy_args[@]+"${proxy_args[@]}"} "$DEPLOY_DIR/docker/provision-executor"
fi

if want k8s-agent; then
  # 容器平台 Agent 的 Dockerfile 随 k8s 模块（distroless，没有 shell）。
  build_image k8s-agent -f "$BACKEND_DIR/k8s/Dockerfile.agent" --build-arg "VERSION=$tag" \
    --build-arg "GOPROXY=${GOPROXY:-https://proxy.golang.org,direct}" ${proxy_args[@]+"${proxy_args[@]}"} \
    --label "org.opencontainers.image.source=https://github.com/lanyulei/reborn-backend" "$BACKEND_DIR"
fi

if want k8s-shell; then
  # 集群终端的工具镜像（kubectl / helm），不含源码：集群不能访问公网时把它推到内网仓库。
  build_image k8s-shell -f "$DEPLOY_DIR/docker/Dockerfile.k8s-shell" --build-arg "ALPINE_MIRROR=${ALPINE_MIRROR:-}" \
    --build-arg "RUNTIME_IMAGE=${RUNTIME_IMAGE:-alpine:3.21}" --build-arg "GO_IMAGE=${GO_IMAGE:-golang:1.27-alpine}" \
    ${proxy_args[@]+"${proxy_args[@]}"} "$DEPLOY_DIR/docker/k8s-shell"
fi

if (( push && ! multi )); then
  for image in ${built[@]+"${built[@]}"}; do
    info "推送 $image"
    docker push "$image" || die "推送 $image 失败（先 docker login）"
  done
fi

info "完成：${#built[@]} 个镜像"
printf '  %s\n' ${built[@]+"${built[@]}"}
