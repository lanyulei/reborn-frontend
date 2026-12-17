#!/usr/bin/env bash
# helm-install.sh — 一条命令把 Reborn 装进 Kubernetes（helm upgrade --install，可重复执行，也用于升级）。
#   deploy/install.sh helm                                   发布的镜像（ghcr.io/lanyulei/reborn）+ 本目录的 Chart；
#                                                            版本取部署包自带的版本，没有则最新发布
#   deploy/install.sh helm --tag 1.2.0 -f my-values.yaml --set cicd.enabled=true
#   deploy/install.sh helm --tag 1.2.0 --set telemetry.enabled=true        同时装日志链路数据面
#   deploy/install.sh helm --tag 1.2.0 --set provision.enabled=true \
#     --set provision.runnerProtocol.type=LoadBalancer                       同时装资源编排执行引擎，并把节点协议端口发布出去
#   deploy/install.sh helm --oci --tag 1.2.0                 Chart 也用发布的（oci://ghcr.io/lanyulei/charts/reborn）
#   deploy/install.sh helm --prefix registry.example.com/reborn --tag 1.2.0 --build   自己构建推送镜像再安装
# 选项：
#   --tag T          镜像版本（image.tag）。缺省见上；不要用 latest（升级时 Pod 不一定换镜像）
#   --prefix P       镜像名前缀（image.prefix），缺省 ghcr.io/lanyulei/reborn；集群拉不到 ghcr.io 时换成自己的仓库
#   --build          先 build-images.sh -p P -t T --push（需要 docker 与源码，且已 docker login；缺源码会自动克隆）
#   --oci            用发布到 OCI 仓库的 Chart（REBORN_CHART，缺省 oci://ghcr.io/lanyulei/charts/reborn）而不是本目录的
#   -n, --namespace  命名空间，缺省 reborn；--release 名，缺省 reborn
#   -f FILE          自己的 values 文件（可多次）；--set k=v（可多次，原样传给 helm）
#   --wait           等全部 Pod 就绪再返回（缺省开，--no-wait 关）；--timeout 缺省 15m
# 外部 PostgreSQL / NATS、Ingress、密钥等全部可调项见 helm/reborn/values.yaml 与 helm/reborn/README.md。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"

prefix=$DEFAULT_IMAGE_PREFIX tag="" build=0 oci=0 ns=reborn release=reborn wait=1 timeout=15m
values=() sets=()
while (( $# )); do
  case "$1" in
    --prefix) prefix=$2; shift 2 ;;
    --tag) tag=$2; shift 2 ;;
    --build) build=1; shift ;;
    --oci) oci=1; shift ;;
    -n|--namespace) ns=$2; shift 2 ;;
    --release) release=$2; shift 2 ;;
    -f|--values) values+=(-f "$2"); shift 2 ;;
    --set) sets+=(--set "$2"); shift 2 ;;
    --set-string) sets+=(--set-string "$2"); shift 2 ;;
    --wait) wait=1; shift ;;
    --no-wait) wait=0; shift ;;
    --timeout) timeout=$2; shift 2 ;;
    -h|--help) sed -n '2,21p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done
prefix=${prefix%/}
tag=${tag#v}
if [[ -z "$tag" ]]; then
  tag=$(deploy_version)
  if [[ -z "$tag" ]]; then
    (( build )) && die "--build 需要给出 --tag（要构建的版本号）"
    tag=$(latest_version)
    info "没有指定 --tag，使用最新发布 $tag"
  fi
fi
[[ "$tag" == "latest" ]] && die "--tag 不要用 latest：请写固定的版本号（见 ${RELEASE_BASE}）"
command -v helm >/dev/null 2>&1 || die "没有找到 helm（≥ 3.8）"
command -v kubectl >/dev/null 2>&1 || warn "没有找到 kubectl（看 Pod 状态需要它）"
kubectl cluster-info >/dev/null 2>&1 || warn "kubectl 连不上集群：helm 会用当前 kubeconfig 的上下文"

if (( build )); then
  "$DEPLOY_DIR/scripts/build-images.sh" -p "$prefix" -t "$tag" --push
fi

chart="$DEPLOY_DIR/helm/reborn"
args=(upgrade --install "$release")
if (( oci )); then
  args+=("$CHART_OCI" --version "$tag")
else
  args+=("$chart")
fi
args+=(--namespace "$ns" --create-namespace --set "image.prefix=$prefix" --set "image.tag=$tag")
(( ${#values[@]} )) && args+=("${values[@]}")
(( ${#sets[@]} )) && args+=("${sets[@]}")
(( wait )) && args+=(--wait --timeout "$timeout")
info "helm ${args[*]}"
helm "${args[@]}" || die "helm 安装 / 升级失败。迁移 Job 的日志：kubectl -n $ns logs job/$release-migrate"

cat <<EOF

 查看状态：kubectl -n $ns get pods -l app.kubernetes.io/instance=$release
 临时访问：kubectl -n $ns port-forward svc/$release-frontend 8080:80  →  http://127.0.0.1:8080（admin / Admin123!）
 [必须] 首次登录后立即修改 admin 的口令；备份密钥：kubectl -n $ns get secret $release -o yaml > reborn-secret.backup.yaml
 正式对外：打开 Ingress（values 里 ingress.enabled），示例见 helm/reborn/README.md。
EOF
