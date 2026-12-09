#!/usr/bin/env bash
# agent-install.sh — 在另一台机器上安装执行节点 / Agent（systemd）。root 运行。一台机器一个节点进程。
#   作业执行节点（需要 ansible-core、git、openssh-client；密码凭据另需 sshpass）：
#     deploy/scripts/agent-install.sh job-runner --engine-url https://ops.example.com:8051 --token '<节点 ID>.<密钥>'
#   持续交付执行节点（需要 docker 与 git；运行用户会加入 docker 组）：
#     deploy/scripts/agent-install.sh cicd-runner --engine-url https://ops.example.com:8081 --token '<节点 ID>.<密钥>'
#   容器平台 Agent（转发节点模式：用 kubeconfig 连目标集群；集群内模式请用平台生成的安装命令）：
#     deploy/scripts/agent-install.sh k8s-agent --server-url https://k8s-tunnel.example.com --token '<注册令牌>' --kubeconfig /path/kubeconfig
# 通用选项：--version V（从 GitHub Releases 下载这个版本的安装包；缺省：本 deploy 目录自带的版本，否则最新发布）、
#   --package PATH（本地安装包，缺省本 deploy 目录的上一级）、--work-dir DIR、--ca-file FILE、--insecure（只用于开发）。
# 执行节点的版本要与平台一致：装平台时用了哪个版本，这里就给同一个 --version。
# 令牌也可以用环境变量给：REBORN_AGENT_TOKEN（不留在 shell 历史里）。
# 令牌在管理面生成：作业中心 → 执行节点；交付管理 → 执行节点；容器平台 → 集群接入（Agent 方式）。
set -euo pipefail
# shellcheck source=lib.sh
. "$(dirname "$0")/lib.sh"
# shellcheck source=binary-lib.sh
. "$(dirname "$0")/binary-lib.sh"

kind=${1:-}
shift || true
case "$kind" in job-runner|cicd-runner|k8s-agent) ;; *) sed -n '2,14p' "$0"; exit 1 ;; esac

package="" version="" engine_url="" server_url="" token=${REBORN_AGENT_TOKEN:-} work_dir="" kubeconfig="" ca_file="" insecure=0
while (( $# )); do
  case "$1" in
    --package) package=$2; shift 2 ;;
    --version) version=$2; shift 2 ;;
    --engine-url) engine_url=$2; shift 2 ;;
    --server-url) server_url=$2; shift 2 ;;
    --token) token=$2; shift 2 ;;
    --work-dir) work_dir=$2; shift 2 ;;
    --kubeconfig) kubeconfig=$2; shift 2 ;;
    --ca-file) ca_file=$2; shift 2 ;;
    --insecure) insecure=1; shift ;;
    --prefix) PREFIX=$2; shift 2 ;;
    -h|--help) sed -n '2,14p' "$0"; exit 0 ;;
    *) die "未知参数 $1（--help 看用法）" ;;
  esac
done

require_root
require_systemd
package=$(resolve_binary_package "$package" "$version")
[[ -n "$token" ]] || die "缺少令牌：--token 或环境变量 REBORN_AGENT_TOKEN"

# 解包：只要 bin/ 与 configs/。
if [[ -f "$package" ]]; then
  tmp=$(mktemp -d); tar -xzf "$package" -C "$tmp" || die "解包失败"
  pkg=$(find "$tmp" -mindepth 1 -maxdepth 1 -type d | head -n 1)
else
  pkg=$package
fi
[[ -f "$pkg/VERSION" ]] || die "$package 不是 build-binaries.sh 生成的安装包"
ver=$(cat "$pkg/VERSION")
dest="$PREFIX/agents/$kind"
mkdir -p "$dest/bin" "$dest/configs" "$ETC_DIR"
getent group "$RUN_USER" >/dev/null || groupadd --system "$RUN_USER"
getent passwd "$RUN_USER" >/dev/null || useradd --system --gid "$RUN_USER" --home-dir "$VAR_DIR" --shell /usr/sbin/nologin "$RUN_USER"

env_file="$ETC_DIR/$kind.env"
extra=""
case "$kind" in
  job-runner)
    [[ -n "$engine_url" ]] || die "作业执行节点需要 --engine-url（引擎的 8051 端口地址）"
    for t in ansible-playbook git ssh; do command -v "$t" >/dev/null 2>&1 || warn "没有找到 ${t}（作业执行需要 ansible-core、git、openssh-client）"; done
    work_dir=${work_dir:-/dev/shm/reborn-job}
    cp "$pkg/bin/job" "$dest/bin/job"; cp -R "$pkg/configs/job/." "$dest/configs/"
    bin="$dest/bin/job"; args="-conf $dest/configs"
    {
      printf 'SERVER_ROLES=runner\n'
      printf 'REBORN_RUNNER_ENGINE_URL=%s\n' "$engine_url"
      printf 'REBORN_RUNNER_TOKEN=%s\n' "$token"
      printf 'REBORN_RUNNER_WORK_DIR=%s\n' "$work_dir"
    } > "$env_file"
    ;;
  cicd-runner)
    [[ -n "$engine_url" ]] || die "持续交付执行节点需要 --engine-url（引擎的 8081 端口地址）"
    command -v docker >/dev/null 2>&1 || warn "没有找到 docker（docker 执行器需要它）"
    command -v git >/dev/null 2>&1 || warn "没有找到 git"
    work_dir=${work_dir:-$VAR_DIR/cicd-runner}
    cp "$pkg/bin/cicd" "$dest/bin/cicd"; cp -R "$pkg/configs/cicd/." "$dest/configs/"
    bin="$dest/bin/cicd"; args="-conf $dest/configs"
    {
      printf 'SERVER_ROLES=runner\n'
      printf 'REBORN_SERVER_HTTP_ADDR=127.0.0.1:8082\n'
      printf 'REBORN_CICD_RUNNER_ENGINE_URL=%s\n' "$engine_url"
      printf 'REBORN_CICD_RUNNER_TOKEN=%s\n' "$token"
      printf 'REBORN_CICD_RUNNER_WORK_DIR=%s\n' "$work_dir"
    } > "$env_file"
    getent group docker >/dev/null && { usermod -aG docker "$RUN_USER"; extra="SupplementaryGroups=docker"; }
    ;;
  k8s-agent)
    [[ -n "$server_url" ]] || die "容器平台 Agent 需要 --server-url（数据面隧道入口地址）"
    [[ -n "$kubeconfig" && -f "$kubeconfig" ]] || die "转发节点模式需要 --kubeconfig（集群内模式请用平台生成的安装命令）"
    work_dir=${work_dir:-$VAR_DIR/k8s-agent}
    cp "$pkg/bin/k8s-agent" "$dest/bin/k8s-agent"
    install -m 600 -o "$RUN_USER" -g "$RUN_USER" "$kubeconfig" "$dest/kubeconfig"
    bin="$dest/bin/k8s-agent"; args=""
    {
      printf 'REBORN_SERVER_URL=%s\n' "$server_url"
      printf 'REBORN_REGISTER_TOKEN=%s\n' "$token"
      printf 'REBORN_KUBECONFIG=%s\n' "$dest/kubeconfig"
      printf 'REBORN_STATE_DIR=%s\n' "$work_dir"
      [[ -n "$ca_file" ]] && printf 'REBORN_CA_FILE=%s\n' "$ca_file"
      (( insecure )) && printf 'REBORN_INSECURE_SKIP_VERIFY=true\n'
    } > "$env_file"
    ;;
esac
[[ -n "$ca_file" && "$kind" != "k8s-agent" ]] && warn "--ca-file 对执行节点无效：请改配置文件里的 runner.ca_file"
chmod 600 "$env_file"; chown root:root "$env_file"
# 执行节点读 env 文件需要属组可读。
chmod 640 "$env_file"; chown root:"$RUN_USER" "$env_file"
mkdir -p "$work_dir"; chown "$RUN_USER:$RUN_USER" "$work_dir"; chmod 700 "$work_dir"
chown -R "$RUN_USER:$RUN_USER" "$dest"
printf '%s\n' "$ver" > "$dest/VERSION"

sed -e "s#__KIND__#$kind#g" -e "s#__BIN__#$bin#g" -e "s#__ARGS__#$args#g" -e "s#__WORKDIR__#$work_dir#g" -e "s#__EXTRA__#$extra#g" \
  "$pkg/deploy/systemd/reborn-agent.service.tmpl" > "/etc/systemd/system/reborn-$kind.service"
[[ -n "${tmp:-}" ]] && rm -rf "$tmp"
systemctl daemon-reload
systemctl enable --quiet "reborn-$kind"
systemctl restart "reborn-$kind"
sleep 3
systemctl --no-pager --lines=5 status "reborn-$kind" || true
info "$kind $ver 已安装：systemctl status reborn-$kind    journalctl -u reborn-$kind -f    配置：$env_file"
