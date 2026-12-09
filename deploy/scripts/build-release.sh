#!/usr/bin/env bash
# build-release.sh — 打出一个版本要发布到 GitHub Releases 的全部文件（发布流水线用；本机也可以跑来自查）。
#   deploy/scripts/build-release.sh -t 1.2.0
#   deploy/scripts/build-release.sh -t 1.2.0 --arch "amd64" -o /tmp/out
# 产物（缺省在 deploy/dist/）：
#   reborn-<版本>-linux-amd64.tar.gz    二进制安装包（install.sh binary / agent 用），每个 --arch 一个
#   reborn-<版本>-linux-arm64.tar.gz
#   reborn-deploy-<版本>.tar.gz         部署包：只有 deploy/ 目录（脚本、compose、Chart、文档），拉取镜像的部署用它
#   reborn-<版本>.tgz                   Helm Chart（版本号与 appVersion 都是 <版本>；本机有 helm 时才打）
#   SHA256SUMS                          以上文件的校验和（安装脚本下载后按它校验）
# 镜像不在这里：见 build-images.sh。版本号是不带 v 的语义化版本（标签是 v<版本>）。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

tag="" archs="amd64 arm64" out_dir="$DEPLOY_DIR/dist"
while (( $# )); do
  case "$1" in
    -t|--tag) tag=${2#v}; shift 2 ;;
    --arch) archs=$2; shift 2 ;;
    -o|--out) out_dir=$2; shift 2 ;;
    -h|--help) sed -n '2,11p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done
[[ -n "$tag" ]] || die "必须给出版本号：-t 1.2.0"
[[ "$tag" =~ ^[0-9]+\.[0-9]+\.[0-9]+([-+][0-9A-Za-z.-]+)?$ ]] || die "版本号 $tag 不是语义化版本（如 1.2.0、1.2.0-rc.1）"
mkdir -p "$out_dir"
out_dir=$(cd "$out_dir" && pwd)

# 前端只构建一次：第一个平台完整构建，其余平台复用同一份 dist。
first=1
for arch in $archs; do
  if (( first )); then
    "$DEPLOY_DIR/scripts/build-binaries.sh" -t "$tag" --os linux --arch "$arch" -o "$out_dir"
    first=0
  else
    "$DEPLOY_DIR/scripts/build-binaries.sh" -t "$tag" --os linux --arch "$arch" -o "$out_dir" --skip-frontend
  fi
done

info "打包部署包 reborn-deploy-$tag.tar.gz"
stage=$(mktemp -d)
copy_deploy_dir "$stage/reborn-deploy" "$tag"
tar -C "$stage" -czf "$out_dir/reborn-deploy-$tag.tar.gz" reborn-deploy
rm -rf "$stage"

files="reborn-deploy-$tag.tar.gz"
for arch in $archs; do files="$files reborn-$tag-linux-$arch.tar.gz"; done
if command -v helm >/dev/null 2>&1; then
  info "打包 Helm Chart reborn-$tag.tgz"
  helm package "$DEPLOY_DIR/helm/reborn" --version "$tag" --app-version "$tag" --destination "$out_dir" >/dev/null
  files="$files reborn-$tag.tgz"
else
  warn "没有找到 helm，跳过 Chart 打包"
fi

(
  cd "$out_dir"
  : > SHA256SUMS
  for f in $files; do printf '%s  %s\n' "$(sha256_of "$f")" "$f" >> SHA256SUMS; done
)
info "完成：$out_dir"
# shellcheck disable=SC2086
(cd "$out_dir" && ls -lh $files SHA256SUMS)
