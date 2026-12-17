# Reborn 部署

Reborn 是两个开源仓库：前端 [reborn-frontend](https://github.com/lanyulei/reborn-frontend)（本目录 `deploy/` 在这里）与后端 [reborn-backend](https://github.com/lanyulei/reborn-backend)。
部署不需要克隆源码：每个版本都发布镜像（`ghcr.io/lanyulei/reborn/<服务>`）、二进制安装包、部署包与 Helm Chart（[Releases](https://github.com/lanyulei/reborn-frontend/releases)）。

## 一行安装

```bash
# 单机 docker compose（Docker ≥ 23）
curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | bash -s -- compose
# 二进制 + systemd（Linux，需要已有 PostgreSQL ≥ 16）
curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | sudo bash -s -- binary --db 'host=127.0.0.1 user=postgres password=... dbname=reborn'
# Kubernetes
helm upgrade --install reborn oci://ghcr.io/lanyulei/charts/reborn -n reborn --create-namespace
```

`get.sh` 把部署包解到当前目录的 `reborn-deploy/` 再调用其中的 `install.sh`；`REBORN_VERSION=1.2.0` 指定版本。之后的升级、备份、恢复都用 `reborn-deploy/scripts/` 下的脚本。

| 方式 | 适合 | 入口 | 详细 |
|---|---|---|---|
| docker compose | 单机、评估、小团队生产 | `install.sh compose` | [docs/docker-compose.md](docs/docker-compose.md) |
| 二进制 + systemd | 不能用容器的主机、已有 PostgreSQL 的环境 | `install.sh binary --db '<连接串>'` | [docs/binary.md](docs/binary.md) |
| Kubernetes（Helm） | 多副本、生产 | `install.sh helm` 或 `helm install oci://…` | [docs/kubernetes.md](docs/kubernetes.md) |
| 执行节点 / Agent | 作业执行节点、交付执行节点、容器平台 Agent | `install.sh agent <类型> ...` | [docs/components.md](docs/components.md) |

先读 [docs/install.md](docs/install.md)：选型、前提、装完要做的事，以及哪些路径真实跑过。

## 从源码部署

改过代码，或者拉不到 ghcr.io：把两个仓库克隆到一起，脚本检测到两份源码就从源码构建（compose）；也可以 `build-images.sh --push` 推到自己的镜像仓库后照常拉取。

```bash
git clone https://github.com/lanyulei/reborn-backend.git
git clone https://github.com/lanyulei/reborn-frontend.git
reborn-frontend/deploy/install.sh compose          # 本机构建全部镜像（首次十几分钟）
```

只克隆了前端时 `REBORN_BUILD=1` 会把后端自动克隆到 `deploy/.src/`。源码位置也可以用 `REBORN_BACKEND_DIR` / `REBORN_FRONTEND_DIR` 指定。

## 目录

```
deploy/
├── get.sh                一行安装：下载部署包并调用 install.sh
├── install.sh            一键入口：compose | binary | helm | agent
├── docs/                 部署文档（安装、三种方式、组件、生产、配置参考、升级、备份恢复、排障、发布）
├── scripts/
│   ├── lib.sh                    公共函数（源码定位与自动克隆、发布包下载校验、密钥生成、compose 封装）
│   ├── compose-install.sh        compose 安装；compose-upgrade.sh 升级；compose-backup.sh / compose-restore.sh
│   ├── binary-lib.sh             二进制部署公共函数
│   ├── binary-install.sh         二进制安装；binary-upgrade.sh（含 --rollback）；binary-backup.sh / binary-restore.sh
│   ├── helm-install.sh           helm upgrade --install 封装
│   ├── agent-install.sh          作业执行节点 / 交付执行节点 / 资源编排执行节点 / 容器平台 Agent 的 systemd 安装
│   ├── build-images.sh           从源码构建（多平台、推送）全部镜像，发布流水线与自建仓库共用
│   ├── build-binaries.sh         编译全部服务与前端，打成二进制安装包
│   └── build-release.sh          打出一个版本的全部发布文件（安装包、部署包、Chart、SHA256SUMS）
├── compose/              docker-compose.yml、.env.example（密钥模板）、nats/nats.conf、observability/（Prometheus）、provision/（执行引擎的 TLS 证书）
├── docker/               Dockerfile.service（十个 Go 服务共用）、Dockerfile.frontend、Dockerfile.provision-executor（资源编排执行镜像）、nginx/ 配置模板
├── helm/reborn/          Helm Chart（也发布为 oci://ghcr.io/lanyulei/charts/reborn）
└── systemd/              reborn@.service 模板单元、reborn.target、reborn.env.example、宿主机 nginx 配置、Agent 单元模板
```

发布流程（维护者）见 [docs/release.md](docs/release.md)：两个仓库打同一个 `v<版本>` 标签，前端仓库的 Actions 构建并发布全部制品。

## 约定

- 全部密钥由安装脚本生成，只存在 env 文件 / Secret 里，不进仓库、不进镜像。`REBORN_NOTIFY_MASTER_KEY` 是凭据加密主密钥，丢了库里加密保存的凭据全部作废，必须随数据库备份一起保管。
- 一个 PostgreSQL、一套迁移（编在 core 里）。发布顺序固定：迁移 → core → 数据面 → 前端。脚本都按这个顺序做。
- 脚本可重复执行；已有的 env 文件不会被覆盖，只补新版本新增的密钥。
- 下载的发布文件都按同版本的 `SHA256SUMS` 校验；镜像按版本号拉取，不要在生产用 `latest`。
- 服务的非密钥配置来自各模块的 `configs/config.yaml`（随镜像 / 安装包）。上生产前要收紧的几项见 [docs/production.md](docs/production.md)。
