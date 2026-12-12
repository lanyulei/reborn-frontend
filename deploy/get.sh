#!/usr/bin/env bash
# get.sh — 一行命令安装 Reborn：下载最新（或指定）版本的部署包到当前目录的 reborn-deploy/，然后交给 install.sh。
#   curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | bash -s -- compose
#   curl -fsSL .../deploy/get.sh | REBORN_VERSION=1.2.0 bash -s -- compose
#   curl -fsSL .../deploy/get.sh | sudo bash -s -- binary --db 'host=... user=... password=... dbname=reborn'
#   curl -fsSL .../deploy/get.sh | bash -s -- helm --set cicd.enabled=true --set telemetry.enabled=true
#   curl -fsSL .../deploy/get.sh | bash                 只下载部署包，不安装
# 后面的参数原样传给 reborn-deploy/install.sh（compose | binary | helm | agent ...）。
# 环境变量：REBORN_VERSION（版本，缺省最新发布）、REBORN_RELEASE_BASE（发布页，缺省 GitHub；可换成代理 / 镜像）、
#   REBORN_HOME（部署包放哪里，缺省 ./reborn-deploy）。已有同版本的部署包时直接复用，不重复下载。
# 想从源码装、或改过代码：git clone 两个仓库，直接运行 reborn-frontend/deploy/install.sh（见 deploy/docs/install.md）。
set -euo pipefail

base=${REBORN_RELEASE_BASE:-https://github.com/lanyulei/reborn-frontend/releases}
base=${base%/}
home=${REBORN_HOME:-$PWD/reborn-deploy}
version=${REBORN_VERSION:-}

info() { printf '\033[1;34m==>\033[0m %s\n' "$*"; }
die() { printf '\033[1;31m[错误]\033[0m %s\n' "$*" >&2; exit 1; }
command -v curl >/dev/null 2>&1 || die "需要 curl"
command -v tar >/dev/null 2>&1 || die "需要 tar"
sha256_of() { if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1; else shasum -a 256 "$1" | cut -d' ' -f1; fi; }

if [[ -z "$version" || "$version" == "latest" ]]; then
  url=$(curl -fsSLI --connect-timeout 15 -o /dev/null -w '%{url_effective}' "$base/latest" 2>/dev/null) || true
  case "$url" in
    */tag/v*) version=${url##*/tag/v} ;;
    *) die "没有解析出最新版本（$base 还没有发布，或网络不通）。用 REBORN_VERSION=<版本> 指定，或从源码安装" ;;
  esac
fi
version=${version#v}

if [[ -f "$home/VERSION" && "$(head -n 1 "$home/VERSION")" == "$version" ]]; then
  info "已有部署包 ${home}（版本 ${version}）"
else
  [[ -e "$home" ]] && die "$home 已存在但不是版本 $version 的部署包；换个 REBORN_HOME，或删掉它再试"
  tmp=$(mktemp -d)
  file="reborn-deploy-$version.tar.gz"
  info "下载 $base/download/v$version/$file"
  curl -fSL --retry 3 --connect-timeout 15 -o "$tmp/$file" "$base/download/v$version/$file" || die "下载失败：版本 v$version 不存在，或网络不通（可用 REBORN_RELEASE_BASE 指向代理）"
  curl -fsSL --retry 3 --connect-timeout 15 -o "$tmp/SHA256SUMS" "$base/download/v$version/SHA256SUMS" || die "下载 SHA256SUMS 失败"
  want=$(awk -v f="$file" '$2 == f || $2 == "*" f { print $1 }' "$tmp/SHA256SUMS" | head -n 1)
  have=$(sha256_of "$tmp/$file")
  [[ -n "$want" && "$want" == "$have" ]] || die "$file 校验失败（SHA256SUMS 里是 ${want:-没有这一项}，实际 ${have}）"
  mkdir -p "$tmp/x" && tar -xzf "$tmp/$file" -C "$tmp/x"
  mv "$tmp/x/reborn-deploy" "$home"
  rm -rf "$tmp"
  info "部署包已放到 ${home}（版本 ${version}）"
fi

if (( $# == 0 )); then
  cat <<EOF2

 下一步（任选一种）：
   $home/install.sh compose                       单机 docker compose
   sudo $home/install.sh binary --db '<连接串>'    二进制 + systemd（需要已有 PostgreSQL）
   $home/install.sh helm                          Kubernetes（Helm）
 文档：$home/docs/install.md
EOF2
  exit 0
fi
exec "$home/install.sh" "$@"
