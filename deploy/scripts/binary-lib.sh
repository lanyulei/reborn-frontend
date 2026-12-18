#!/usr/bin/env bash
# binary-lib.sh — 二进制 / systemd 部署脚本共用的函数（只被 source）。安装布局：
#   /opt/reborn/releases/<版本>/{bin,configs,frontend,deploy}   安装包原样展开
#   /opt/reborn/current -> releases/<版本>                        升级即切换链接，回退也是
#   /etc/reborn/reborn.env                                         共享环境变量（密钥、数据库）
#   /etc/reborn/<服务>.env                                         服务自己的环境变量
#   /var/lib/reborn/<服务>                                         工作目录（core 的 uploads/ 在这里）
#   /etc/systemd/system/reborn@.service、reborn.target
# shellcheck shell=bash

PREFIX=${REBORN_PREFIX:-/opt/reborn}
ETC_DIR=/etc/reborn
VAR_DIR=/var/lib/reborn
SHARED_ENV="$ETC_DIR/reborn.env"
RUN_USER=reborn
PLATFORM_SERVICES="core notify cmdb monitor job k8s ai"
OPTIONAL_SERVICES="cicd telemetry provision"

require_root() { [[ $(id -u) -eq 0 ]] || die "请用 root 运行（sudo）"; }
require_systemd() {
  [[ "$(uname -s)" == "Linux" ]] || die "二进制部署只支持 Linux（systemd）；macOS 请用 docker compose 或本地开发方式"
  command -v systemctl >/dev/null 2>&1 || die "没有找到 systemctl：本脚本依赖 systemd 管理服务"
}

# load_env_file FILE：把 KEY=value 文件导出到当前 shell（值可含空格；systemd EnvironmentFile 的子集：不处理引号与转义）。
load_env_file() {
  local line key value
  while IFS= read -r line || [[ -n "$line" ]]; do
    [[ "$line" =~ ^[[:space:]]*# || -z "${line//[[:space:]]/}" ]] && continue
    key=${line%%=*}; value=${line#*=}
    [[ "$key" =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]] || continue
    export "$key=$value"
  done < "$1"
}

# shared_get KEY：读共享 env 文件里的值。
shared_get() { file_get "$SHARED_ENV" "$1"; }

# ensure_provision_shared_env：装了资源编排执行引擎时，补上 core 调用引擎内部接口要用的两项（已有值的不动）：两边共用的
# 签名密钥（都从 reborn.env 读同一个变量）与 core 找到引擎的地址（同机回环上的 8100）。有了它们，变量的实时候选项、
# 状态文件的导出 / 预检 / 迁入才可用。安装与升级脚本共用；调用方保证只在服务清单里有 provision 时调用。
ensure_provision_shared_env() {
  if [[ -z "$(shared_get REBORN_PROVISION_INTERNAL_KEY)" ]]; then
    set_key "$SHARED_ENV" REBORN_PROVISION_INTERNAL_KEY "$(rand_hex 32)"
    info "已在 $SHARED_ENV 里生成 REBORN_PROVISION_INTERNAL_KEY（core 与资源编排执行引擎之间的内部密钥）"
  fi
  if [[ -z "$(shared_get REBORN_PROVISION_ENGINE_ADDR)" ]]; then
    set_key "$SHARED_ENV" REBORN_PROVISION_ENGINE_ADDR "http://127.0.0.1:8100"
    info "已在 $SHARED_ENV 里写入 REBORN_PROVISION_ENGINE_ADDR=http://127.0.0.1:8100"
  fi
}

# svc_port SVC：健康检查端口。
svc_port() { svc_field "$1" 4; }

# installed_version：current 链接指向的版本。
installed_version() { [[ -L "$PREFIX/current" ]] && cat "$PREFIX/current/VERSION" 2>/dev/null || true; }

# enabled_services：已 enable 的 reborn@ 实例。
enabled_services() {
  systemctl list-unit-files 'reborn@*.service' --state=enabled --no-legend 2>/dev/null | sed -E 's/^reborn@([a-z0-9]+)\.service.*/\1/' | tr '\n' ' '
}

# resolve_binary_package PACKAGE VERSION：决定安装包从哪来，输出路径。
# 优先级：--package 的本地文件 > 安装包自带的 deploy/（上一级就是安装包）> 下载 --version 指定的版本
# > 下载部署包自带版本（deploy/VERSION）> 下载最新发布。
resolve_binary_package() {
  local package=$1 version=$2
  if [[ -n "$package" ]]; then
    [[ -z "$version" ]] || die "--package 与 --version 只能给一个"
    printf '%s' "$package"; return
  fi
  if [[ -z "$version" && -f "$DEPLOY_DIR/../VERSION" && -x "$DEPLOY_DIR/../bin/core" ]]; then
    (cd "$DEPLOY_DIR/.." && pwd); return
  fi
  [[ -n "$version" ]] || version=$(deploy_version)
  [[ -n "$version" ]] || version=latest
  fetch_binary_package "$version"
}

# unpack_package SRC：把安装包（tar.gz 或已解开的目录）放到 releases/<版本>，输出版本号。
unpack_package() {
  local src=$1 tmp dir ver
  [[ -n "$src" ]] || die "请用 --package 指定安装包（build-binaries.sh 的产物 .tar.gz，或解开后的目录）"
  if [[ -f "$src" ]]; then
    tmp=$(mktemp -d)
    tar -xzf "$src" -C "$tmp" || die "解包 $src 失败"
    dir=$(find "$tmp" -mindepth 1 -maxdepth 1 -type d | head -n 1)
  elif [[ -d "$src" ]]; then
    dir=$src
  else
    die "没有找到安装包 $src"
  fi
  [[ -f "$dir/VERSION" && -x "$dir/bin/core" && -x "$dir/bin/migrate" ]] || die "$src 不是 build-binaries.sh 生成的安装包（缺 VERSION 或 bin/core、bin/migrate）"
  if [[ -f "$dir/PLATFORM" ]]; then
    local want have
    want=$(cat "$dir/PLATFORM"); have="$(uname -s | tr '[:upper:]' '[:lower:]') $(uname -m | sed -e 's/x86_64/amd64/' -e 's/aarch64/arm64/')"
    [[ "$want" == "$have" ]] || die "安装包是 $want 的，这台机器是 $have"
  fi
  ver=$(cat "$dir/VERSION")
  mkdir -p "$PREFIX/releases"
  rm -rf "$PREFIX/releases/$ver"
  cp -R "$dir" "$PREFIX/releases/$ver"
  chmod -R a+rX "$PREFIX/releases/$ver"
  chmod 755 "$PREFIX/releases/$ver"/bin/*
  [[ -n "${tmp:-}" ]] && rm -rf "$tmp"
  printf '%s' "$ver"
}

# run_migrate_binary RELEASE_DIR ARGS...：用某个版本的 migrate 二进制跑迁移（环境变量取共享 env 文件）。
run_migrate_binary() {
  local dir=$1
  shift
  (
    load_env_file "$SHARED_ENV"
    exec "$dir/bin/migrate" -conf "$dir/configs/core" "$@"
  )
}

# ensure_user_and_dirs SERVICES...：运行用户与各目录。
ensure_user_and_dirs() {
  getent group "$RUN_USER" >/dev/null || groupadd --system "$RUN_USER"
  getent passwd "$RUN_USER" >/dev/null || useradd --system --gid "$RUN_USER" --home-dir "$VAR_DIR" --shell /usr/sbin/nologin "$RUN_USER"
  mkdir -p "$ETC_DIR" "$VAR_DIR" "$PREFIX/releases"
  chmod 750 "$ETC_DIR"
  local svc
  for svc in "$@"; do
    mkdir -p "$VAR_DIR/$svc"
    chown "$RUN_USER:$RUN_USER" "$VAR_DIR/$svc"
    chmod 750 "$VAR_DIR/$svc"
  done
  chown root:"$RUN_USER" "$ETC_DIR"
}

# write_service_env SVC：服务自己的 env 文件（已存在不动）。
write_service_env() {
  local svc=$1 f="$ETC_DIR/$1.env"
  [[ -f "$f" ]] && return 0
  case "$svc" in
    job) printf '# 作业引擎只跑 engine 角色；执行节点另行部署（agent-install.sh）。\nSERVER_ROLES=engine\n' > "$f" ;;
    cicd) printf '# 持续交付引擎只跑 engine 角色；执行节点另行部署（agent-install.sh）。\nSERVER_ROLES=engine\n# 与 reborn.env 里的 REBORN_CICD_INTERNAL_KEY 同一个值（引擎侧的变量名不同）。\nREBORN_SERVER_INTERNAL_KEY=%s\nREBORN_SERVER_ADVERTISE_ADDR=http://127.0.0.1:8080\n# 依赖缓存与制品的本地目录（多实例时改用 S3：REBORN_ENGINE_CACHE_S3_*）。\nREBORN_CICD_CACHE_DIR=%s/cicd/cache\n' "$(shared_get REBORN_CICD_INTERNAL_KEY)" "$VAR_DIR" > "$f" ;;
    telemetry) printf '# 日志链路数据面的专属环境变量（可选）。内部密钥 REBORN_TELEMETRY_INTERNAL_KEY 在 reborn.env 里（与 core 同一个变量）。\n# 生产环境可以在这里再写一条 REBORN_DATA_DATABASE_SOURCE，换成 telemetry_plane_role 的成员账号。\n' > "$f" ;;
    provision) printf '# 资源编排执行引擎只跑 engine 角色；执行节点另行部署（scripts/agent-install.sh provision-runner）。\n# 生产环境可以在这里再写一条 REBORN_DATA_DATABASE_SOURCE，换成 provision_engine_role 的成员账号。\nSERVER_ROLES=engine\n# 节点协议端口（8101）上传输节点令牌、云凭据明文与状态文件：缺省只监听回环地址（明文），给装在本机的节点用。\n# 远端节点要接入时：证书与私钥放到 /etc/reborn/provision/（属主 reborn，私钥权限 400），把下面 REBORN_SERVER_RUNNER_ADDR 改成\n# 0.0.0.0:8101 并打开后两行，防火墙上只对节点所在的网段开放 8101。\nREBORN_SERVER_RUNNER_ADDR=127.0.0.1:8101\n#REBORN_SERVER_RUNNER_CERT_FILE=/etc/reborn/provision/cert.pem\n#REBORN_SERVER_RUNNER_KEY_FILE=/etc/reborn/provision/key.pem\n' > "$f" ;;
    k8s) printf '# core 回连本实例的地址；多实例时每个实例填自己的可达地址。\nREBORN_SERVER_HTTP_ADVERTISE_ADDR=http://127.0.0.1:8060\n' > "$f" ;;
    *) printf '# %s 的专属环境变量（可选）。\n' "$svc" > "$f" ;;
  esac
  chmod 640 "$f"
  chown root:"$RUN_USER" "$f"
}

# install_units SERVICES...：模板单元、target、数据面「在 core 之后」的 drop-in。
install_units() {
  local tmpl="$PREFIX/current/deploy/systemd" svc
  sed "s#__PREFIX__#$PREFIX#g" "$tmpl/reborn@.service" > /etc/systemd/system/reborn@.service
  cp "$tmpl/reborn.target" /etc/systemd/system/reborn.target
  for svc in "$@"; do
    [[ "$svc" == "core" ]] && continue
    mkdir -p "/etc/systemd/system/reborn@$svc.service.d"
    printf '[Unit]\nAfter=reborn@core.service\n' > "/etc/systemd/system/reborn@$svc.service.d/10-after-core.conf"
  done
  systemctl daemon-reload
}

# start_services SERVICES...：core 先起并等健康，再起其余并逐个等。
start_services() {
  local svc port
  for svc in "$@"; do
    port=$(svc_port "$svc")
    info "启动 reborn@$svc"
    systemctl enable --quiet "reborn@$svc"
    systemctl restart "reborn@$svc"
    if ! wait_http "http://127.0.0.1:$port/healthz" "${WAIT_SECONDS:-120}"; then
      systemctl --no-pager status "reborn@$svc" >&2 || true
      journalctl -u "reborn@$svc" -n 30 --no-pager >&2 || true
      die "reborn@$svc 没有就绪（journalctl -u reborn@$svc 看日志）"
    fi
  done
}

# install_nginx PORT：渲染宿主机 nginx 站点配置并重载。
install_nginx() {
  local port=$1 conf_dir
  command -v nginx >/dev/null 2>&1 || { warn "没有找到 nginx：前端静态文件在 $PREFIX/current/frontend，请自行配置 web 服务器（模板 deploy/systemd/nginx-reborn.conf）"; return 0; }
  if [[ -d /etc/nginx/conf.d ]]; then conf_dir=/etc/nginx/conf.d
  elif [[ -d /etc/nginx/sites-enabled ]]; then conf_dir=/etc/nginx/sites-enabled
  else warn "找不到 nginx 的配置目录，跳过"; return 0; fi
  sed -e "s#__HTTP_PORT__#$port#g" -e "s#__ROOT__#$PREFIX/current/frontend#g" \
      -e "s#__CORE__#127.0.0.1:8010#g" -e "s#__NOTIFY__#127.0.0.1:8020#g" -e "s#__CMDB__#127.0.0.1:8030#g" \
      "$PREFIX/current/deploy/systemd/nginx-reborn.conf" > "$conf_dir/reborn.conf"
  # Debian 系的 default 站点也监听 80，会和这里冲突。
  [[ "$port" == "80" && -L /etc/nginx/sites-enabled/default ]] && rm -f /etc/nginx/sites-enabled/default
  nginx -t || die "nginx 配置检查失败（$conf_dir/reborn.conf）"
  systemctl enable --quiet nginx 2>/dev/null || true
  systemctl reload nginx 2>/dev/null || systemctl restart nginx
  info "nginx 已配置：$conf_dir/reborn.conf（端口 ${port}）"
}
