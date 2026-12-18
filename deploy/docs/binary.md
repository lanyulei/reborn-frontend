# 二进制 + systemd 部署

不用容器，直接在 Linux 主机上跑：每个服务一个 systemd 实例（`reborn@core`、`reborn@notify`、……），宿主机 nginx 提供页面并反向代理 API。
脚本 `scripts/binary-install.sh`（入口 `install.sh binary`）、`binary-upgrade.sh`、`binary-backup.sh`、`binary-restore.sh`，公共函数 `binary-lib.sh`。

## 前提

- Linux，systemd，root（或 sudo）。
- PostgreSQL ≥ 16，建议装 pgvector（≥ 0.7.0，知识库与智能体记忆的向量检索用它；没有也能跑，退回全文 / 按时间召回）。连接账号要能 `CREATE EXTENSION pg_trgm` / `btree_gist`，或者由管理员事先在库上装好这两个扩展。
- nginx（可选但建议）：安装脚本会写一份站点配置。没有 nginx 时前端静态文件在 `/opt/reborn/current/frontend`，自行配置任意 web 服务器（模板 `systemd/nginx-reborn.conf`）。
- NATS（可选）：事件总线，没有时相关链路退回表轮询。
- 开发机：Go（版本见各模块 `go.mod`）、Node ≥ 22 与 pnpm，用来打安装包。

PostgreSQL 的例子（Debian / Ubuntu，用 PGDG 源）：

```bash
sudo apt-get install -y postgresql-16 postgresql-16-pgvector
sudo -u postgres psql -c "CREATE DATABASE reborn;" -c "ALTER USER postgres PASSWORD '<口令>';"
```

## 安装包

每个版本在 [Releases](https://github.com/lanyulei/reborn-frontend/releases) 发布 `reborn-<版本>-linux-amd64.tar.gz` 与 `reborn-<版本>-linux-arm64.tar.gz`，安装脚本会按本机架构自动下载并按 `SHA256SUMS` 校验。自己打（改过代码、其它架构）：

```bash
scripts/build-binaries.sh --os linux --arch amd64 -t 1.0.0       # 缺源码会自动克隆到 deploy/.src/
# 国内网络：GOPROXY=https://goproxy.cn,direct NPM_REGISTRY=https://registry.npmmirror.com scripts/build-binaries.sh ...
```

产物 `deploy/dist/reborn-1.0.0-linux-amd64.tar.gz`，解开后：

```
reborn-1.0.0-linux-amd64/
  bin/        core migrate notify cmdb monitor job k8s ai cicd telemetry provision k8s-agent（纯 Go，静态链接）
  configs/    <服务>/config.yaml（仓库里的配置，密钥都从环境变量注入）
  frontend/   前端静态文件
  deploy/     本目录（安装脚本、systemd 模板、文档）
  VERSION、PLATFORM
```

`--skip-frontend` 只编后端（复用已有的 `frontend/dist`）。安装包自带 `deploy/`，目标机器上不需要源码。

## 安装

```bash
# 一行命令：下载部署包，再按本机架构下载最新版本的安装包
curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | \
  sudo bash -s -- binary --db 'host=127.0.0.1 user=postgres password=<口令> dbname=reborn port=5432 sslmode=disable'

# 或者先拿到安装包（下载或自己打的），从它自带的 deploy/ 里装
tar -xzf reborn-1.0.0-linux-amd64.tar.gz && cd reborn-1.0.0-linux-amd64/deploy
sudo ./install.sh binary \
  --db 'host=127.0.0.1 user=postgres password=<口令> dbname=reborn port=5432 sslmode=disable' \
  [--nats nats://127.0.0.1:4222] [--with-cicd] [--with-telemetry] [--with-provision] [--http-port 80] [--site-url https://ops.example.com]
```

| 选项 | 说明 |
|---|---|
| `--version V` | 从 Releases 下载这个版本（`latest` = 最新）。缺省：安装包 / 部署包自带的版本，否则最新发布 |
| `--package PATH` | 本地安装包（.tar.gz 或解开的目录）。从安装包自带的 `deploy/` 里运行时不用给 |
| `--db DSN` | PostgreSQL 连接串（libpq key=value）。首次安装必填，之后取 `/etc/reborn/reborn.env` |
| `--nats URL` | 接入事件总线。会生成各服务的 NATS 账号口令写进 env 文件；nats-server 的配置见下文 |
| `--with-cicd` | 一并安装持续交付引擎（engine 角色）。执行节点另行部署 |
| `--with-telemetry` | 一并安装日志链路数据面（日志与链路的检索），并在 `reborn.env` 里补上它的地址与内部密钥。见 [components.md](components.md) 第 8 节 |
| `--with-provision` | 一并安装资源编排执行引擎（engine 角色）。执行节点用 `scripts/agent-install.sh provision-runner` 另装。见 [components.md](components.md) 第 9 节 |
| `--http-port N` / `--no-nginx` | nginx 监听端口（缺省 80）/ 不配置 nginx |
| `--prefix DIR` | 安装目录，缺省 `/opt/reborn` |
| `--site-url URL` | 站点对外地址（通知里的链接、持续交付 webhook 回调） |

脚本做的事：解包到 `/opt/reborn/releases/<版本>` → 建用户 `reborn` 与目录 → 生成 `/etc/reborn/reborn.env`（密钥随机、权限 640）
→ 用新二进制迁移数据库 → 安装 `reborn@.service` 与 `reborn.target` → 把 `/opt/reborn/current` 指到新版本 → 起 core 并等 `/healthz`
→ 起数据面逐个等健康 → 写 nginx 站点配置并重载。可以重复执行。

## 布局

| 路径 | 内容 |
|---|---|
| `/opt/reborn/releases/<版本>/` | 安装包原样展开；`/opt/reborn/current` 是指向当前版本的符号链接 |
| `/etc/reborn/reborn.env` | 共享环境变量：数据库连接串、全部密钥、总线、可选功能。模板 `systemd/reborn.env.example` |
| `/etc/reborn/<服务>.env` | 服务自己的变量：`job.env` / `cicd.env` / `provision.env` 里 `SERVER_ROLES=engine`，`k8s.env` 里回连地址，`cicd.env` 里引擎密钥与缓存目录，`provision.env` 里节点协议端口的监听地址与 TLS 证书 |
| `/var/lib/reborn/<服务>/` | 工作目录。core 的上传文件在 `/var/lib/reborn/core/uploads`，cicd 的依赖缓存在 `/var/lib/reborn/cicd/cache` |
| `/etc/systemd/system/reborn@.service` | 模板单元；`reborn@<服务>.service.d/10-after-core.conf` 让数据面在 core 之后启动 |
| `/etc/nginx/conf.d/reborn.conf` | 站点配置（静态文件 + `/api/` → 8010、`/ingress/` 与 `/callback/v1/voice/` → 8020、`/webhook/v1/cmdb/` → 8030） |

日志走 journald：`journalctl -u reborn@core -f`。

## 日常

```bash
systemctl status reborn.target                 # 全部服务
systemctl restart reborn@core                  # 单个服务（改了 /etc/reborn 下的文件后要重启对应服务）
journalctl -u reborn@monitor -n 200 --no-pager
curl -s http://127.0.0.1:8010/healthz          # 各服务的就绪探针：8010 / 8020 / 8030 / 8040 / 8050 / 8060 / 8070 / 8080（装了日志链路数据面还有 8090）
```

| 操作 | 命令 |
|---|---|
| 升级 | `sudo scripts/binary-upgrade.sh --version 1.3.0`（或 `--package <本地安装包>`）：下载 / 解包 → 新 migrate 迁移（旧服务仍在跑）→ 切 `current` → 重启 core 等健康 → 逐个重启数据面 → 重载 nginx |
| 回退 | `sudo scripts/binary-upgrade.sh --rollback`：切回上一个版本并重启。数据库不回退，见 [upgrade.md](upgrade.md) 第 7 节 |
| 备份 / 恢复 | `sudo scripts/binary-backup.sh [目录]`（需要 postgresql-client）、`sudo scripts/binary-restore.sh <备份目录>`，见 [backup-restore.md](backup-restore.md) |
| 加装 cicd | `sudo ./install.sh binary --with-cicd`（沿用已有 env，只多起一个服务） |
| 加装日志链路数据面 | `sudo ./install.sh binary --with-telemetry`（沿用已有 env，补上 `REBORN_TELEMETRY_ADDR` 与 `REBORN_TELEMETRY_INTERNAL_KEY`，重启各服务并多起一个 `reborn@telemetry`） |
| 加装资源编排执行引擎 | `sudo ./install.sh binary --with-provision`（沿用已有 env，补上 `REBORN_PROVISION_ENGINE_ADDR` 与 `REBORN_PROVISION_INTERNAL_KEY`，重启各服务并多起一个 `reborn@provision`）。执行节点另装：`sudo scripts/agent-install.sh provision-runner --engine-url http://127.0.0.1:8101 --token '<节点 ID>.<密钥>'` |

升级会保留最近 3 个版本（`--keep N` 可调）。

## 事件总线（NATS）

可选。装 nats-server（放到 `/usr/local/bin`），安装脚本已经把配置复制到 `/etc/reborn/nats.conf`（数据目录 `/var/lib/reborn/nats`）、单元到 `/etc/systemd/system/reborn-nats.service`，口令从 `/etc/reborn/reborn.env` 的 `NATS_PASSWORD_*` 读：

```bash
sudo ./install.sh binary --nats nats://127.0.0.1:4222 ...     # 首次安装时给出地址，会生成口令
sudo systemctl enable --now reborn-nats
sudo systemctl restart reborn.target
```

已经装好再想加总线：在 `reborn.env` 里按模板填上 `REBORN_BUS_URL`、各服务的 `REBORN_BUS_USER_*` / `REBORN_BUS_PASSWORD_*` 与同值的 `NATS_PASSWORD_*`，起 nats，重启全部服务。

## 分机部署与多实例

- 分机：每台机器都跑安装脚本（同一份 `reborn.env`：主密钥、内部密钥、数据库连接串必须一致），然后在不需要的机器上 `systemctl disable --now reborn@<服务>`。服务之间的地址（`REBORN_AI_ADDR`、`REBORN_AI_CORE_ADDR`、`REBORN_CICD_ENGINE_ADDR`、`REBORN_TELEMETRY_ADDR`、`REBORN_PROVISION_ENGINE_ADDR`、k8s 的 `REBORN_SERVER_HTTP_ADVERTISE_ADDR`）改成对方可达的地址。core 到日志链路数据面、到资源编排执行引擎（8100）的调用有签名、没有加密，跨主机时走内网或加一层 TLS。
- 多实例：core、notify、cmdb、monitor、job（engine）、k8s、cicd（engine）、telemetry、provision（engine）都可以跑多个实例；ai 目前保持单实例。core 多实例时 `/var/lib/reborn/core/uploads` 必须是共享存储，或改用 S3；cicd 多实例时依赖缓存改用 S3。
- 数据库连接数按实例数预留，每个实例约 17 条（notify 33 条），详见 [production.md](production.md)。
- 服务必须直连 PostgreSQL（选主用会话级 advisory lock，不能经事务级连接池）。

## 服务配置文件

`/opt/reborn/current/configs/<服务>/config.yaml` 是仓库里的开发配置。上生产要收紧的几项（出站地址策略 `outbound`、job / cicd / k8s / provision 的 `allow_plaintext`、上传驱动等）见 [production.md](production.md)。
直接改 `current/configs` 下的文件升级时会被新版本覆盖；改完请记下，升级后比对。更稳的办法是改源码里的 `configs/config.yaml` 再打包。
