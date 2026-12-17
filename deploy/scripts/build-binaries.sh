#!/usr/bin/env bash
# build-binaries.sh — 编译全部 Go 服务与前端，打成一个二进制安装包（二进制 / systemd 部署用）。
#   deploy/scripts/build-binaries.sh                         当前机器的平台，版本号取 git 短哈希
#   deploy/scripts/build-binaries.sh -t 1.2.0 --os linux --arch amd64
#   deploy/scripts/build-binaries.sh --skip-frontend         只编后端（前端另行构建或复用上一次的 dist）
# 产物：deploy/dist/reborn-<版本>-<os>-<arch>.tar.gz，解开后是
#   reborn-<版本>-<os>-<arch>/
#     bin/        core migrate notify cmdb monitor job k8s ai cicd telemetry provision k8s-agent
#     configs/    <服务>/config.yaml（仓库里的配置；密钥都从环境变量注入）
#     frontend/   前端静态文件
#     deploy/     本目录（安装脚本、systemd 模板、文档），安装包自带、不依赖源码
#     VERSION
# 需要：Go（版本见 backend 各模块 go.mod）、Node ≥ 22 与 pnpm（前端）。纯 Go、无 cgo，可以交叉编译。
# 源码：本机有就用，没有会 git clone 到 deploy/.src/（见 lib.sh）。发布版本的安装包不用自己打，
# 直接从 https://github.com/lanyulei/reborn-frontend/releases 下载（install.sh binary --version <版本> 会自动下载）。
# 国内网络：GOPROXY=https://goproxy.cn,direct NPM_REGISTRY=https://registry.npmmirror.com。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

tag="" os="" arch="" skip_frontend=0 out_dir="$DEPLOY_DIR/dist"
while (( $# )); do
  case "$1" in
    -t|--tag) tag=$2; shift 2 ;;
    --os) os=$2; shift 2 ;;
    --arch) arch=$2; shift 2 ;;
    --skip-frontend) skip_frontend=1; shift ;;
    -o|--out) out_dir=$2; shift 2 ;;
    -h|--help) sed -n '2,17p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done

require_sources
command -v go >/dev/null 2>&1 || die "没有找到 go"
os=${os:-$(go env GOOS)}
arch=${arch:-$(go env GOARCH)}
tag=${tag#v}
if [[ -z "$tag" ]]; then
  tag=$(git -C "$BACKEND_DIR" rev-parse --short HEAD 2>/dev/null || date +%Y%m%d%H%M)
fi

name="reborn-$tag-$os-$arch"
stage="$out_dir/$name"
rm -rf "$stage"
mkdir -p "$stage/bin" "$stage/configs" "$stage/frontend"

# go.work 不入库（全新克隆里没有）：关掉 workspace，按各模块 go.mod 的 replace 解析，和镜像构建、发布流水线一致。
export CGO_ENABLED=0 GOOS=$os GOARCH=$arch GOFLAGS=-buildvcs=false GOWORK=off
export GOPROXY=${GOPROXY:-$(go env GOPROXY)}
ldflags="-s -w -X main.Version=$tag"

for line in $GO_SERVICES; do
  IFS=: read -r svc module entry port extra <<<"$line"
  info "编译 ${svc}（$module/${entry}）"
  (cd "$BACKEND_DIR/$module" && go build -trimpath -ldflags "$ldflags" -o "$stage/bin/$svc" "./$entry")
  for e in ${extra:-}; do
    (cd "$BACKEND_DIR/$module" && go build -trimpath -ldflags "$ldflags" -o "$stage/bin/$(basename "$e")" "./$e")
  done
  mkdir -p "$stage/configs/$svc"
  cp -R "$BACKEND_DIR/$module/configs/." "$stage/configs/$svc/"
done
info "编译 k8s-agent"
(cd "$BACKEND_DIR/k8s" && go build -trimpath -ldflags "$ldflags" -o "$stage/bin/k8s-agent" ./cmd/agent)

if (( skip_frontend )); then
  if [[ -d "$FRONTEND_DIR/dist" ]]; then
    warn "跳过前端构建，复用已有的 $FRONTEND_DIR/dist"
    cp -R "$FRONTEND_DIR/dist/." "$stage/frontend/"
  else
    warn "跳过前端构建，安装包里没有前端静态文件"
  fi
else
  command -v pnpm >/dev/null 2>&1 || die "没有找到 pnpm（前端构建需要 Node ≥ 22 与 pnpm；或加 --skip-frontend）"
  info "构建前端（pnpm install + pnpm build）"
  (
    cd "$FRONTEND_DIR"
    export CI=true HUSKY=0 DID_YOU_KNOW=none COMMIT_HASH="$tag"
    [[ -n "${NPM_REGISTRY:-}" ]] && export npm_config_registry="$NPM_REGISTRY"
    pnpm install --frozen-lockfile
    pnpm run build
  )
  cp -R "$FRONTEND_DIR/dist/." "$stage/frontend/"
fi

# 安装脚本与文档一起打包，安装机上不需要源码（compose 的密钥文件与备份不带）。
mkdir -p "$stage/deploy"
copy_deploy_dir "$stage/deploy" "$tag"
printf '%s\n' "$tag" > "$stage/VERSION"
printf '%s %s\n' "$os" "$arch" > "$stage/PLATFORM"

info "打包 $out_dir/$name.tar.gz"
(cd "$out_dir" && tar -czf "$name.tar.gz" "$name")
rm -rf "$stage"
ls -lh "$out_dir/$name.tar.gz"
cat <<EOF

 安装（在目标机器上，root）：
   tar -xzf $name.tar.gz && cd $name/deploy
   ./install.sh binary --db 'host=127.0.0.1 user=postgres password=... dbname=reborn port=5432 sslmode=disable'
EOF
