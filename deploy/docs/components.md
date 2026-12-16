# 组件：执行节点、Agent 与外部服务

平台主体（core 与各数据面）装好之后，下面这些东西按需在别的机器上装，或者接外部服务。可选的日志链路数据面随平台一起装，但缺省不启用，见第 8 节；资源编排的执行引擎与执行节点目前要手工部署，见第 9 节。

## 1. 一条命令

```bash
deploy/install.sh agent job-runner  --engine-url https://ops.example.com:8051 --token '<节点 ID>.<密钥>'
deploy/install.sh agent cicd-runner --engine-url https://ops.example.com:8081 --token '<节点 ID>.<密钥>'
deploy/install.sh agent k8s-agent   --server-url https://k8s-tunnel.example.com --token '<注册令牌>' --kubeconfig /path/kubeconfig
```

`scripts/agent-install.sh`：root 运行，需要 systemd。安装包缺省从 Releases 下载（版本取部署包自带的版本，`--version` 指定；要与平台同版本），
`--package` 用本地安装包（从安装包自带的 `deploy/` 里运行时自动取上一级）。它拷出对应的二进制与配置到
`/opt/reborn/agents/<类型>/`，写 `/etc/reborn/<类型>.env`（权限 640，属组 `reborn`），安装 `reborn-<类型>.service` 并启动。
令牌也可以用环境变量 `REBORN_AGENT_TOKEN` 传，避免落在 shell 历史里。通用选项：`--version`、`--package`、`--work-dir`、`--prefix`。
一行命令：`curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | REBORN_VERSION=<平台版本> REBORN_AGENT_TOKEN=<令牌> sudo bash -s -- agent job-runner --engine-url ...`。

```bash
systemctl status reborn-job-runner      journalctl -u reborn-cicd-runner -f      cat /etc/reborn/k8s-agent.env
```

目标机器不需要 Docker（cicd 执行节点的 docker 执行器除外），不需要源码。升级就是用新安装包重跑同一条命令（env 文件会被重写，请带上同样的参数）。

## 2. 作业执行节点（job runner）

- 机器要有 `ansible-core`、`git`、`openssh-client`（脚本只告警，不自动安装）。
- 先在平台「作业 → 执行节点」里登记节点，拿到 `<节点 ID>.<密钥>` 形式的令牌。
- `--engine-url` 是引擎的节点接入端口（8051）。compose 与 Helm 缺省没有对外发布这个端口，要自行发布（compose 覆盖文件加 `ports`；Helm 加一个 Service / Ingress）并配证书；二进制部署直接是主机的 8051。
- 工作目录缺省 `/dev/shm/reborn-job`（tmpfs，SSH 口令会短暂落在里面）。一个目录只给一个节点进程用。
- 引擎侧配置 `job/configs/config.yaml` 的 `server.runner`：开发配置 `allow_plaintext: true`，生产应配证书后关掉；节点侧的 CA 在 `runner.ca_file`。

## 3. 持续交付执行节点（cicd runner）

- 先装引擎：compose 的 `COMPOSE_PROFILES=cicd`、二进制的 `--with-cicd`、Helm 的 `cicd.enabled=true`。引擎还要 `REBORN_MONITOR_SITE_URL`（代码平台回调地址）。
- 机器要有 `docker`（docker 执行器）与 `git`。脚本把 `reborn` 用户加进 `docker` 组。
- 在平台「持续交付 → 执行节点」里登记节点拿令牌；`--engine-url` 是引擎的 8081 端口，发布方式同上。
- 节点自己也监听一个管理端口，脚本写死 `REBORN_SERVER_HTTP_ADDR=127.0.0.1:8082`，与同机的引擎（8080）不冲突。
- 工作目录缺省 `/var/lib/reborn/cicd-runner`（克隆代码、构建产物，要有足够磁盘）。
- 引擎的依赖缓存：单实例用本地目录（compose 卷 `cicdcache`、二进制 `/var/lib/reborn/cicd/cache`、Helm PVC）；多实例改 S3（`REBORN_ENGINE_CACHE_S3_*`，配置 `engine.cache.driver: s3`）。

## 4. 容器平台 Agent（k8s agent）

两种模式：

- 集群内模式：在平台「容器平台 → 集群 → 接入」里生成安装命令（一份 Deployment YAML，镜像 `<prefix>/k8s-agent:<tag>`，`build-images.sh` 会构建这个镜像），`kubectl apply` 即可。令牌存到 `reborn-system` 命名空间的 Secret。
- 转发节点模式：Agent 跑在一台能访问目标集群的主机上，用 kubeconfig 连集群。就是上面的 `agent-install.sh k8s-agent`，kubeconfig 会复制到 `/opt/reborn/agents/k8s-agent/kubeconfig`（600），Agent 令牌保存在 `--work-dir`（缺省 `/var/lib/reborn/k8s-agent`）。

`--server-url` 是 k8s 数据面的隧道入口（8061）。compose 与 Helm 没有对外发布它，要自行发布并配证书（`k8s/configs/config.yaml` 的 `server.tunnel`，开发配置 `allow_plaintext: true`）；
Agent 侧用 `--ca-file` 指定私有 CA，`--insecure` 只用于开发。

## 5. 向量化与模型服务（可选）

知识库向量检索、智能体记忆的语义检索需要一个 OpenAI 兼容的 `/v1/embeddings` 服务（1024 维，缺省模型 `BAAI/bge-m3`），对话与智能体需要一个对话模型。

- 云端：填 `REBORN_KNOWLEDGE_EMBEDDING_API_KEY`、`REBORN_EMBEDDING_API_KEY`、`REBORN_LLM_API_KEY`（接入点与模型见 [配置参考](configuration.md)）。
- 自建向量化（Ollama）：任意一台机器装 Ollama，`ollama pull bge-m3`，让它监听可达地址（`OLLAMA_HOST=0.0.0.0:11434`）；平台侧 `REBORN_KNOWLEDGE_EMBEDDING_BASE_URL=http://<主机>:11434/v1`、`REBORN_KNOWLEDGE_EMBEDDING_MODEL=bge-m3`、API key 填任意非空值（Ollama 不校验）。compose 里访问宿主机用 `http://host.docker.internal:11434/v1`（Linux 需要在 compose 覆盖文件里给 core 与 ai 加 `extra_hosts: ["host.docker.internal:host-gateway"]`）。
- 数据库要装 pgvector ≥ 0.7.0：compose 与 Helm 自带的 PostgreSQL 镜像已含；外部库自行 `CREATE EXTENSION vector`（迁移会在扩展可用时建向量列与索引，没有时退回全文检索）。
- 改了向量化配置要重启 core 与 ai；换模型后到「知识库管理」重建索引。「系统状态」页只显示这几项是否配置，不探测服务是否可达。

## 6. 对象存储（可选）

- core 上传文件：配置 `data.upload.driver: s3` 加 endpoint / bucket，凭据走 `REBORN_DATA_UPLOAD_S3_ACCESS_KEY` / `_SECRET_KEY`。core 多实例时必须用 S3 或共享卷。
- cicd 缓存：见第 3 节。

## 7. 自监控（可选）

每个服务都有 `/metrics`（Prometheus 格式）与 `/healthz`、`/livez`（core 只有 `/healthz`）。compose 的 `observability` profile 起一个 Prometheus，抓全部服务并带一组告警规则（`compose/observability/`），只绑定宿主机回环地址的 9090，自己接 Grafana / Alertmanager。
二进制与 Helm 部署把同一份 `prometheus.yml` 里的目标地址改掉即可复用；Helm 也可以给 Service 加抓取注解或写 ServiceMonitor。

## 8. 日志链路数据面（telemetry，可选）

日志检索与链路追踪的查询由这个服务执行。core 负责鉴权、算出当前用户能看的数据范围、记审计，然后把查询转发给它；它连接登记的数据源（Elasticsearch、Loki、Jaeger 等日志 / 链路后端）执行查询，把数据范围加进查询条件并逐行复核，按脱敏规则处理后返回，另外定时给数据源探活。

什么时候启用：要在平台里查日志、看链路时。不启用时 core 拿不到它的地址，日志与链路的菜单照常显示（只看权限）、日志检索和链路检索页提示「日志链路服务不可用」，其它页面上的「查看日志」「查看链路」入口隐藏，数据源、范围规则、脱敏规则等管理页面照常可用，其余功能不受影响。这是缺省状态，已有的部署升级后不用做任何改动。

| 部署方式 | 启用办法 |
|---|---|
| compose | `.env` 的 `COMPOSE_PROFILES` 加上 `telemetry`，重跑 `install.sh compose` 或 `scripts/compose-upgrade.sh`。脚本会在 `.env` 里补上 `REBORN_TELEMETRY_ADDR=http://telemetry:8090` 与随机的 `REBORN_TELEMETRY_INTERNAL_KEY`（已有值的不动） |
| 二进制 | `sudo ./install.sh binary --with-telemetry`（沿用已有 env，在 `reborn.env` 里补上地址 `http://127.0.0.1:8090` 与内部密钥，多起一个 `reborn@telemetry`） |
| Helm | `--set telemetry.enabled=true`。密钥自动生成并放进 Secret；用 `existingSecret` 时要先在自己的 Secret 里加上 `REBORN_TELEMETRY_INTERNAL_KEY` |

它连接什么：

- 端口只有一个 8090（内部查询接口，以及 `/healthz`、`/livez`、`/metrics`），只有 core 访问，不需要对外发布，也不经过前端 nginx。
- 数据库：读数据源、范围规则、脱敏规则等配置，写数据源探活结果。生产环境可以给它单独的数据库账号（角色 `telemetry_plane_role` 的成员）。
- 凭据加密主密钥：数据源的凭据由 core 加密保存，它解开后连接后端，所以主密钥必须与 core 相同。
- 内部密钥 `REBORN_TELEMETRY_INTERNAL_KEY`：core 给每次调用签名，它校验。两边读同一个变量，启动时按指纹核对。
- 日志 / 链路后端：按数据源里登记的地址出站访问，受它自己配置文件的出站地址策略 `outbound` 约束。
- 不接事件总线（NATS）。

要注意的几点：

- core 到它的调用有签名、没有加密。地址应当是容器网络内的服务名（compose）、集群内的 Service（Helm）或本机回环（二进制单机）；分机部署要跨主机时走内网，或在它前面放一层 TLS 并把 `REBORN_TELEMETRY_ADDR` 写成 `https://` 地址。
- 内部密钥登记指纹以后不要随意更换，换了 core 会拒绝启动。轮换办法是两边同时写成 `新,旧`；密钥丢了的补救办法见 [backup-restore.md](backup-restore.md)（`system_key_check` 里的名字是 `telemetry_internal`）。
- 出站地址策略：镜像与安装包里的开发配置放行私网与回环（日志 / 链路后端通常在内网）。生产环境建议用 `outbound.allow_cidrs` 收窄到后端所在的网段，改法见 [production.md](production.md) 第 5 节；被拒绝的查询返回 400 `TELEMETRY_DATASOURCE_ADDRESS_BLOCKED`。
- 可以跑多个实例：查询接口无状态，探活自己选主。每个实例约占 17 条数据库连接。并发查询数、导出计数、实时追踪时长这些限额在 core 的每个实例内各自计算。
- 与它相关的指标：数据面 `/metrics` 的 `telemetry_queries_total`（按操作与结果）、`telemetry_recheck_dropped_total`（复核时丢掉的范围外行数，持续增长说明数据源的范围注入没生效）、`telemetry_scope_hidden_total`（Jaeger 这类只能复核的数据源正常隐藏的行 / span 数）；core `/metrics` 的 `core_telemetry_audit_records_total{result=written|dropped|failed}`（查询审计的落库结果，`failed` 增长说明数据库写入有问题，此时导出与显示原文的查询会被拒绝）。
- 停用：compose 去掉 profile 的同时把 `.env` 里的 `REBORN_TELEMETRY_ADDR` 注释掉再重跑脚本（地址还在的话 core 仍会去连，查询报「数据面不可达」而不是「未部署」）；二进制同样注释掉地址、`systemctl disable --now reborn@telemetry` 并重启 core；Helm 设回 `telemetry.enabled=false`。内部密钥留着不用删。
- 自监控：compose 的 `observability` profile 缺省不抓它，打开 `telemetry` 后把 `compose/observability/prometheus.yml` 里 `telemetry:8090` 那两行的注释去掉。

## 9. 资源编排的执行引擎与执行节点（provision，可选）

资源编排（用 OpenTofu 模板创建、变更、销毁云上资源）除了 core 之外还需要两样东西：执行引擎和执行节点，都是同一个二进制 `provision`，用 `SERVER_ROLES` 区分角色。没有部署时，资源编排的页面可以打开、可以建模板和资源栈，但运行会一直停在「排队中」。

这一版的部署包（compose、二进制安装脚本、Helm、`agent-install.sh`）还没有包含它，需要自己从源码构建并用 systemd 或容器托管：

```bash
# 在后端仓库的 provision 目录构建
go build -o provision ./cmd/provision
```

执行引擎（`SERVER_ROLES=engine`）：

- 与 core 连同一个数据库，用同一把 `REBORN_NOTIFY_MASTER_KEY`（启动时按指纹核对）。生产环境可以给它单独的数据库账号（角色 `provision_engine_role` 的成员）。
- 必须直连 PostgreSQL，前面不能放事务级连接池：保留期清理的选主用会话级 advisory lock。每个实例占一个连接池（缺省上限 16）加一条选主用的专用连接。
- 两个监听：`8100` 只有 `/healthz`、`/livez`、`/metrics`；`8101` 是面向执行节点的协议端口，上面传输节点令牌、云凭据明文与状态文件，必须配证书（`server.runner.cert_file` / `key_file`），或者在前面终结 TLS 并显式写 `server.runner.allow_plaintext: true`，两者都没有则启动失败。
- 可以多实例部署。core 不直接连它，两者只通过数据库协作，所以不需要在 core 里配置它的地址。
- core 这边由 `worker` 角色的 `provision` 循环分组负责落账、派发与过期处理；用 `SERVER_LOOPS` 拆分 worker 时要保证有进程在跑这个分组。

执行节点（`SERVER_ROLES=runner`）：

- 部署在能访问云厂商接口的机器上，不连接数据库，不持有主密钥，只主动连接执行引擎的 `8101`。
- 先在界面的「资源编排 → 执行节点」登记节点得到令牌，再配置三个环境变量后启动：`REBORN_PROVISION_RUNNER_ENGINE_URL`（引擎的协议地址）、`REBORN_PROVISION_RUNNER_TOKEN`（令牌）、`REBORN_PROVISION_RUNNER_WORKDIR`（工作目录）。说明见 [configuration.md](configuration.md) 的资源编排一节。
- 缺省在容器里运行 OpenTofu：机器上要有容器运行时（docker、podman 或 nerdctl），并在配置文件的 `runner.container_image` 指定执行镜像。镜像里要有 `tofu` 和模板用到的 provider，建议按摘要固定（带 `@sha256:`）。没有容器运行时又没有显式写 `runner.allow_no_container: true` 时节点拒绝启动；这个开关只用于开发。
- 工作目录里在执行期间有云凭据与状态文件，建议放在 tmpfs 上；一个目录只给一个节点进程用。每次运行结束后它的子目录会被删除。
- 停止节点用正常的停止信号：它会先排空（不再领取新的运行，等正在执行的结束，最长等 `runner.drain_timeout`，缺省 2 小时）。systemd 单元的 `TimeoutStopSec` 要不小于这个值。强行杀掉正在执行的节点，那次运行的结果会记为未知，对应的资源栈要先做只读核对才能继续变更。

注意：

- 执行引擎的 `engine.stop_grace` 不得小于执行节点的 `runner.stop_grace`（两边缺省都是 300 秒）。
- 相关指标：引擎 `/metrics` 的 `provision_runner_api_requests_total`（节点协议请求，按操作与结果）、`provision_runs_total`（运行与状态事件）；core `/metrics` 的 `core_loop_backlog{loop="provision-settle"}`、`{loop="provision-launch"}`、`{loop="provision-expire"}`（待落账、待派发、待过期处理的积压）。
- 受保护的资源类型（销毁时需要销毁许可的有状态资源）有一份平台内置清单，其中的类型名还没有逐个对照各 provider 的实际资源类型核实。上线前请按所用 provider 的文档校对，并在 core 配置文件的 `provision.protected_types` 里覆盖。
