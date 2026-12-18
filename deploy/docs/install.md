# 安装

三种装法：单机 docker compose（一条命令）、二进制 + systemd、Kubernetes（Helm）。执行节点与容器平台 Agent 部署在别的机器上，另有一条命令。
相关文档：[配置参考](configuration.md)、[升级](upgrade.md)、[备份与恢复](backup-restore.md)、[生产部署](production.md)、[排障](troubleshooting.md)。

## 制品从哪来

Reborn 是两个仓库（[reborn-frontend](https://github.com/lanyulei/reborn-frontend)、[reborn-backend](https://github.com/lanyulei/reborn-backend)），每个版本在前端仓库的 [Releases](https://github.com/lanyulei/reborn-frontend/releases) 发布：

| 制品 | 位置 | 谁用 |
|---|---|---|
| 镜像 `ghcr.io/lanyulei/reborn/<服务>:<版本>`（linux/amd64、arm64） | GitHub Container Registry | compose、Helm |
| 部署包 `reborn-deploy-<版本>.tar.gz`（就是 `deploy/` 目录加一个 `VERSION`） | Releases | `get.sh`、compose / Helm 部署 |
| 二进制安装包 `reborn-<版本>-linux-<arch>.tar.gz`（含前端静态文件与部署包） | Releases | 二进制部署、执行节点 / Agent |
| Helm Chart `reborn-<版本>.tgz` | Releases 与 `oci://ghcr.io/lanyulei/charts/reborn` | Kubernetes |
| `SHA256SUMS` | Releases | 脚本下载后自动校验 |

因此部署机器上不需要 Go、Node 或源码。拿部署包的两种方式：一行命令 `curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | bash`（解到 `./reborn-deploy/`），或者克隆前端仓库用其中的 `deploy/`。下文的路径都相对这个目录。

要从源码构建（改过代码、拉不到 ghcr.io）：把两个仓库克隆到同一个父目录，compose 安装脚本检测到两份源码就自动改为本机构建；`REBORN_BUILD=1` 强制构建（缺的源码自动 `git clone` 到 `deploy/.src/`），`REBORN_PULL=1` 强制拉取。内网没有 GitHub 时用 `scripts/build-images.sh -p <自己的仓库> -t <版本> --push` 推到私有仓库，再把 `.env` 的 `REBORN_IMAGE_PREFIX`（或 Helm 的 `image.prefix`）指过去。

## 验证状态

先说清楚哪些路径真的跑过，哪些没有：

- compose：做过 compose 配置校验（含 `cicd`、`observability` profile）、脚本语法检查，并用 `docker/Dockerfile.service` 实际构建过 notify 镜像。从头到尾装完并登录这条完整路径还没有验证过。2026-12-18 起的部署包另做过：`bash -n` 全部安装 / 升级脚本、带假密钥的 `docker compose config` 渲染（核对作业 8051 / 持续交付 8081 的回环发布、`REBORN_MONITOR_SELF_DATASOURCE_URL` 的透传）。
- 发布制品：`build-release.sh` 用从 GitHub 自动克隆的两份源码实际打出过安装包、部署包、Chart 与 `SHA256SUMS`；用一个本地的假发布页跑通过「`get.sh` → 下载并校验部署包 → `install.sh binary` 自动下载并校验安装包 → 安装 → `binary-upgrade.sh --version latest`」，校验和不符会中止。`Dockerfile.service` 在 arm64 机器上交叉构建过 linux/amd64 镜像。`release.yml` 流水线本身、ghcr.io 上的镜像与 OCI Chart 要等第一个版本发布才能验证，发布后请按 [release.md](release.md) 的「发布后」核对。
- 二进制：`build-binaries.sh` 在开发机上交叉编译出过 linux/amd64 与 linux/arm64 安装包；`binary-install.sh` 在一个 Debian 容器里用模拟的 systemctl 跑通过「解包 → 生成密钥 → 迁移 → 起 core 与七个数据面（含 cicd）并等健康 → 重跑幂等」。没有在带真实 systemd 的主机上装过，nginx 部分没有跑过。
- Helm：`helm lint` 与全部 `ci/` 取值的 `helm template` 渲染通过，没有在真实集群上安装过。
- `agent-install.sh`、各 `*-upgrade.sh` / `*-backup.sh` / `*-restore.sh`：只做过语法检查与代码审阅，从未实跑。
- 资源编排（2026-12-17 加入部署包）：执行镜像（`docker/Dockerfile.provision-executor`）在 arm64 机器上构建过 linux/arm64，并交叉构建过 linux/amd64；镜像里的 OpenTofu 与两个 provider 都按锁文件核对过校验和。把执行节点直接跑在开发机上（Docker Desktop 的 Linux 容器）、连一台私有的引擎，真机跑通了登记节点 → 建栈 → 生成计划 → 他人审批 → 执行（容器里断网，只用镜像目录安装 provider）、含替换的计划要输入栈名、下层栈输出变化后上层栈「输入已过期」、宣布数据恢复后的一致性检查。没有验证：`provision` profile 的 compose 安装、`--with-provision` 的二进制安装、`agent-install.sh provision-runner`（需要带 systemd 与 Docker Engine 的 Linux 主机）与 Helm 的实际安装，这几样只做过语法检查、`helm lint` 与渲染。
- 本地开发（`backend/` 下 `make dev-up` / `make dev-run`）是日常在用的路径。

第一次使用请先在测试环境走一遍，遇到问题以脚本的实际行为为准，并反馈修正文档。

## 选型

| | docker compose | 二进制 + systemd | Kubernetes（Helm） |
|---|---|---|---|
| 机器 | 一台 Linux，Docker ≥ 23 | 一台或几台 Linux，systemd | 一个集群 |
| 数据库 / NATS | 随 compose 一起起（单节点） | 自备 PostgreSQL；NATS 可选 | Chart 自带评估用的单节点，生产换外部 |
| 多副本 | 不支持 | 手工分机部署 | `replicaCount` |
| 升级 | `compose-upgrade.sh` | `binary-upgrade.sh`（可回退） | `helm upgrade` |
| 备份 | `compose-backup.sh` | `binary-backup.sh` | 自行备份数据库与 Secret |

## 一、单机安装（docker compose）

```bash
curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | bash -s -- compose
# 已有部署包 / 源码检出：
./install.sh compose
```

改端口、顺带装持续交付引擎、从源码构建时的国内镜像源：

```bash
REBORN_HTTP_PORT=8080 COMPOSE_PROFILES=cicd ./install.sh compose
GOPROXY=https://goproxy.cn,direct NPM_REGISTRY=https://registry.npmmirror.com ALPINE_MIRROR=mirrors.aliyun.com REBORN_BUILD=1 ./install.sh compose
```

前提、脚本做了什么、常用命令见 [docker-compose.md](docker-compose.md)。

## 二、二进制 + systemd

目标机器上需要已有 PostgreSQL ≥ 16。安装脚本按本机架构下载对应版本的安装包：

```bash
curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | \
  sudo bash -s -- binary --db 'host=127.0.0.1 user=postgres password=... dbname=reborn port=5432 sslmode=disable'
# 或者手工下载安装包解开：
tar -xzf reborn-1.0.0-linux-amd64.tar.gz && cd reborn-1.0.0-linux-amd64/deploy && sudo ./install.sh binary --db '...'
```

自己打安装包：`scripts/build-binaries.sh --os linux --arch amd64 -t 1.0.0`。详见 [binary.md](binary.md)。

## 三、Kubernetes（Helm）

```bash
helm upgrade --install reborn oci://ghcr.io/lanyulei/charts/reborn -n reborn --create-namespace
# 或用部署包里的脚本 / Chart（可加 -f my-values.yaml、--set cicd.enabled=true）：
./install.sh helm
# 自己构建推送镜像再安装：
./install.sh helm --prefix registry.example.com/reborn --tag 1.0.0 --build
```

详见 [kubernetes.md](kubernetes.md) 与 [helm/reborn/README.md](../helm/reborn/README.md)。

## 四、首次登录与接下来做什么

- 地址：compose 与二进制是 `http://<主机 IP 或域名>`（改过端口则带端口）；Helm 缺省用 `kubectl port-forward`，正式对外要开 Ingress。
- 账号 `admin`，初始口令 `Admin123!`。这个口令是公开的。
- 三种部署缺省都打开了强制改密（`REBORN_SECURITY_FORCE_PASSWORD_CHANGE=true`）：用初始口令登录后，除了查看本人信息、修改本人密码、登出之外的接口都返回 403，改完密码立即恢复。

改完密码后打开「系统管理 → 系统状态」。这一页只读，分三块：

- 组件：数据库、事件总线和各数据面（notify / cmdb / monitor / job / k8s / ai / cicd）与各执行节点是否就绪，各有多少在线实例、什么版本。
- 可选能力：对话模型、知识库向量检索、知识库重排是否已配置。
- 数据库结构：与程序内嵌的迁移是否一致（落后、dirty、比程序新）。

接下来建议依次做：创建其他账号和部门、启用一个通知渠道并测试发送、把监控告警链路跑通（见下）、接入容器集群、添加资源同步源或录入资源、创建值班表。另外几点：

- 监控告警不需要先有时序库：装平台时带上 `COMPOSE_PROFILES=observability`（或事后打开再重跑安装 / 升级脚本），平台会用自带的 Prometheus 自动登记「Reborn 自监控」数据源，配合预置的「Reborn 自监控」告警规则（服务不可用、后台循环积压、通知管道积压 / 饱和），在「告警」页直接看到本平台自身的告警；配好通知渠道后整条「监控 → 告警 → 通知 → 值班」链路就通了。要监控自己的业务，再在「监控 → 数据源」里添加已有的 Prometheus / VictoriaMetrics。见 [components.md](components.md) 第 7 节。
- 迁移预置了四个按岗位划好的角色（只读访客、运维工程师、研发工程师、值班响应），创建账号后可以直接绑定；它们只含功能权限，资源可见范围、集群与命名空间档位等数据范围仍要在各自页面给角色划。
- AI 助手与智能体需要配置 `REBORN_LLM_API_KEY`（compose 在 `compose/.env`，二进制在 `/etc/reborn/reborn.env`，Helm 在 Secret），然后重跑安装脚本 / 重启 ai 服务。预置的四个智能体缺省停用。
- 作业执行节点可以就装在本机（compose 的 8051 / 二进制的 8051 都在回环地址上可直接接入，先在「作业 → 执行节点」登记拿令牌），也可以装在别的机器上；持续交付执行节点（8081）与容器平台 Agent 同理：见 [components.md](components.md)。
- 要在平台里管理云上资源（资源编排），再启用资源编排执行引擎（缺省不装，提交的运行一直排队）并装它的执行节点：见 [components.md](components.md) 第 9 节。
- 要在平台里查日志、看链路，再启用日志链路数据面（缺省不装，日志检索和链路检索页提示服务不可用）：见 [components.md](components.md) 第 8 节。
- 其它可选项（知识库向量化、站点对外地址等）见 [配置参考](configuration.md)。

## 五、本地开发

需要 Go 1.27、Docker（只用来起 PostgreSQL 与 NATS）；前端需要 Node ≥ 22 与 pnpm。

```bash
git clone https://github.com/lanyulei/reborn-backend.git backend
git clone https://github.com/lanyulei/reborn-frontend.git frontend
cd backend
cp .env.example .env     # 可选。没有 .env 时用一组固定的开发密钥，只适合本机
make dev-up              # 起 PostgreSQL（pgvector）+ NATS，等就绪，把开发库与集成测试库迁到最新
make dev-run             # 前台起全部服务，Ctrl-C 全部停
```

- 只起一部分服务：`SERVICES="core ai" make dev-run`。
- 只跑迁移：`make migrate`。有 `.env` 时以它里面的 `REBORN_DATA_DATABASE_SOURCE` 为准，指向哪个库迁移就打到哪个库。
- 停掉基础设施：`make dev-down`（保留数据）；`make dev-clean` 连数据卷一起删。
- 基础设施的口令与端口可以用 `DEV_PG_PASSWORD`、`DEV_PG_PORT`、`DEV_NATS_PORT` 覆盖（`backend/deploy/docker-compose.dev.yml`）。
- 自检：`make check-all`；集成测试：`make integration`。
- 服务端口：core 8010、notify 8020、cmdb 8030、monitor 8040、job 8050、k8s 8060、ai 8070、cicd 8080、telemetry 8090、provision 8100（后三个是可选组件；资源编排的节点协议端口是 8101）。

前端：

```bash
cd frontend
pnpm install
pnpm dev                 # 开发服务器在 8000 端口，/api 代理到 core 的 8010
```

登录账号同样是 `admin` / `Admin123!`。
