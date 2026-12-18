# docker compose 部署

单机、一条命令。脚本 `scripts/compose-install.sh`（入口 `install.sh compose`），compose 文件 `compose/docker-compose.yml`，密钥在 `compose/.env`。

## 前提

- 一台 Linux 主机，Docker Engine ≥ 23.0，compose 插件 ≥ 2.20（脚本会检查版本；旧的 `docker-compose` v1 不支持）。
- bash、curl。有 `openssl` 时用它生成随机密钥，没有则读 `/dev/urandom`。
- 缺省从 `ghcr.io/lanyulei/reborn` 拉取发布好的镜像，不需要源码。要从源码构建时需要两个仓库的源码（见下）与访问基础镜像、Go / npm 依赖的网络。
- 资源：PostgreSQL 的参数按 2~4 GB 内存的小主机取值；从源码构建十个镜像可能要十几分钟。

## 安装

```bash
curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | bash -s -- compose
```

`get.sh` 把部署包解到 `./reborn-deploy/` 并执行 `install.sh compose`；`REBORN_VERSION=1.2.0` 指定版本。已经有部署包或源码检出时直接 `./install.sh compose`。

首次生成 `.env` 时可以用环境变量预先指定几个非密钥项（之后直接改 `compose/.env`）：

```bash
REBORN_HTTP_PORT=8080 COMPOSE_PROFILES=cicd,observability ./install.sh compose
```

脚本做的事：

1. 检查 docker 与 compose 版本。
2. 没有 `compose/.env` 时按 `compose/.env.example` 生成一份（权限 600），必填密钥全部填随机值，`REBORN_VERSION` 填部署包自带的版本；已有的 `.env` 不会被改，只补上新版本新增的密钥（文件里连键名都没有的那些），并检查必填键是否齐全。
3. 准备镜像：缺省按 `.env` 的 `REBORN_IMAGE_PREFIX` / `REBORN_VERSION` 拉取；本机检测到两份源码（前后端仓库克隆在同一父目录，或 `REBORN_BACKEND_DIR` / `REBORN_FRONTEND_DIR` 指定）时改为逐个构建。`REBORN_PULL=1` / `REBORN_BUILD=1` 强制其一；`REBORN_BUILD=1` 而缺源码时自动 `git clone` 到 `deploy/.src/`（`REBORN_REF` 指定分支 / 标签）。
4. 启动 PostgreSQL 与 NATS，执行数据库迁移。
5. 启动全部服务并等待健康（缺省最多等 300 秒，`REBORN_WAIT` 可调），最后打印访问地址。

从源码构建时的国内镜像源：`GOPROXY=https://goproxy.cn,direct NPM_REGISTRY=https://registry.npmmirror.com ALPINE_MIRROR=mirrors.aliyun.com`（首次生成 `.env` 时用环境变量，之后改 `.env`）。拉不到 ghcr.io 时把 `REBORN_IMAGE_PREFIX` 换成镜像站或自己的仓库（`scripts/build-images.sh -p <仓库> -t <版本> --push` 推上去）。

脚本可以重复执行。部署只由 `.env` 决定：运行脚本时 shell 里同名的 `REBORN_*` 等变量会被清掉，不会悄悄盖过 `.env`。

装好之后有这些东西：postgres（pgvector）、nats、七个服务（core / notify / cmdb / monitor / job / k8s / ai）和 frontend（nginx）。
只有 frontend 对宿主机发布端口（缺省 80，明文 HTTP）；对公网提供服务时请在前面放一层终结 TLS 的反向代理（示例见 [production.md](production.md)）。

可选组件在 `.env` 的 `COMPOSE_PROFILES` 里打开（逗号分隔），改完重跑安装脚本或升级脚本：

| profile | 服务 | 说明 |
|---|---|---|
| `cicd` | 持续交付引擎（engine 角色） | 还需要 `REBORN_MONITOR_SITE_URL`（代码平台回调的地址）。执行节点另行部署，见 [components.md](components.md) |
| `telemetry` | 日志链路数据面 | 日志与链路的检索。脚本会在 `.env` 里补上 `REBORN_TELEMETRY_ADDR` 与 `REBORN_TELEMETRY_INTERNAL_KEY`；不经脚本手工起服务时要自己写上这两项。说明见 [components.md](components.md) 第 8 节 |
| `provision` | 资源编排执行引擎（engine 角色） | 用 OpenTofu 模板管理云上资源。节点协议端口 8101 缺省只发布在宿主机回环地址上，给装在本机的执行节点用；远端节点要接入时配 TLS。脚本会在 `.env` 里补上 `REBORN_PROVISION_ENGINE_ADDR` 与 `REBORN_PROVISION_INTERNAL_KEY`（core 调用引擎内部接口用，8100 不对宿主机发布）；不经脚本手工起服务时要自己写上这两项。见 `compose/provision/README.md` 与 [components.md](components.md) 第 9 节 |
| `observability` | Prometheus + 告警规则 | 界面只绑定宿主机回环地址的 9090；配置在 `compose/observability/`。打开后脚本还会补上 `REBORN_MONITOR_SELF_DATASOURCE_URL`，core 据此登记内置自监控数据源，配合预置告警规则零外部数据源即可在告警页看到本平台自身的告警（见 [components.md](components.md) 第 7 节） |

没有包含：作业执行节点（job 的 runner 角色）、持续交付执行节点、资源编排执行节点、容器平台 Agent。作业的 8051 与持续交付的 8081 缺省只发布在宿主机回环地址上，同机体验用 `agent-install.sh` 装即可（见 [components.md](components.md) 第 2 / 3 节）；资源编排的 8101 同样只在回环地址上；k8s 的 Agent 端口（8061）没有对宿主机发布。

## 常用命令

脚本用的 compose 命令行要带项目名、env 文件与 compose 文件；打开了 profile 的还要带 `--profile`：

```bash
cd deploy
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml ps
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml logs --tail 100 core
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml restart notify
```

| 操作 | 命令 |
|---|---|
| 升级 | `scripts/compose-upgrade.sh --version 1.3.0`（拉取新版本镜像）；源码部署时更新两份源码后 `scripts/compose-upgrade.sh`，见 [upgrade.md](upgrade.md) |
| 备份 / 恢复 | `scripts/compose-backup.sh [目录]`、`scripts/compose-restore.sh <备份目录>`，见 [backup-restore.md](backup-restore.md) |
| 改配置 | 改 `compose/.env` 后重跑安装脚本；只有键名的可选项（如 `REBORN_LLM_API_KEY`）填上值才会传进容器 |
| 只构建镜像 | `scripts/build-images.sh [-p 前缀 -t 版本 --push]`（缺源码会自动克隆） |
| 同机第二套 | `REBORN_PROJECT=reborn-b REBORN_ENV_FILE=/path/b.env ./install.sh compose`（数据卷随项目名隔离；端口改掉） |

脚本开关（命令前设置，不写进 `.env`）：`REBORN_PROJECT`、`REBORN_ENV_FILE`、`REBORN_PULL`、`REBORN_BUILD`、`REBORN_WAIT`、`REBORN_REF`、`BACKUP_INCLUDE_ENV`、`RESTORE_BUILD`，完整清单见 [配置参考](configuration.md) 第 9 节。

## 装完必须做的两件事

1. 备份 `compose/.env`。其中的 `REBORN_NOTIFY_MASTER_KEY` 是凭据加密主密钥，丢了以后库里加密保存的凭据全部解不开，见 [backup-restore.md](backup-restore.md)。
2. 修改 admin 的口令（登录后会强制），见 [install.md](install.md) 第四节。

## 卸载与重置

- 停止并保留数据（之后重跑安装脚本即可原样恢复）：`cd deploy && docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml down`。
- 彻底卸载：同上加 `-v`（连 `pgdata` 等数据卷一起删，**库里的数据与加密凭据就此清空，不可恢复**），再按需删除部署目录 `reborn-deploy/`。先确认 `compose/backups/`（或自己备份的位置）里有需要的备份。
- 只重置数据库、保留程序与配置：`down -v` 后把 `.env` 里的 `POSTGRES_PASSWORD` 等保留原值重跑安装脚本（等价于全新安装：admin 口令回到预置值、全部业务数据清空）。

## 服务配置文件

各容器读的是镜像里的 `<模块>/configs/config.yaml`，也就是仓库里的开发配置（出站地址策略放行私网与回环；job 的 8051、cicd 的 8081、k8s 的 8061、provision 的 8101 允许明文）。要改它们，有两种办法：

- 改源码里的配置后从源码重新构建镜像（`REBORN_BUILD=1 scripts/compose-upgrade.sh`）。
- 加一个 compose 覆盖文件把改好的配置挂进容器的 `/app/configs/config.yaml`，运行时在 `-f` 后再加 `-f 覆盖文件`。

密钥永远只走 `.env`。
