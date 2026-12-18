# 组件：执行节点、Agent 与外部服务

平台主体（core 与各数据面）装好之后，下面这些东西按需在别的机器上装，或者接外部服务。可选的日志链路数据面（第 8 节）与资源编排的执行引擎（第 9 节）随平台一起装，但缺省不启用；资源编排的执行节点与其它节点一样装在别的机器上。

## 1. 一条命令

```bash
deploy/install.sh agent job-runner  --engine-url https://ops.example.com:8051 --token '<节点 ID>.<密钥>'
deploy/install.sh agent cicd-runner --engine-url https://ops.example.com:8081 --token '<节点 ID>.<密钥>'
deploy/install.sh agent provision-runner --engine-url https://ops.example.com:8101 --token '<节点 ID>.<密钥>'
deploy/install.sh agent k8s-agent   --server-url https://k8s-tunnel.example.com --token '<注册令牌>' --kubeconfig /path/kubeconfig
```

`scripts/agent-install.sh`：root 运行，需要 systemd。安装包缺省从 Releases 下载（版本取部署包自带的版本，`--version` 指定；要与平台同版本），
`--package` 用本地安装包（从安装包自带的 `deploy/` 里运行时自动取上一级）。它拷出对应的二进制与配置到
`/opt/reborn/agents/<类型>/`，写 `/etc/reborn/<类型>.env`（权限 640，属组 `reborn`），安装 `reborn-<类型>.service` 并启动。
令牌也可以用环境变量 `REBORN_AGENT_TOKEN` 传，避免落在 shell 历史里。通用选项：`--version`、`--package`、`--work-dir`、`--prefix`。
一行命令：`curl -fsSL https://raw.githubusercontent.com/lanyulei/reborn-frontend/main/deploy/get.sh | REBORN_VERSION=<平台版本> REBORN_AGENT_TOKEN=<令牌> sudo bash -s -- agent job-runner --engine-url ...`。

```bash
systemctl status reborn-job-runner      journalctl -u reborn-provision-runner -f      cat /etc/reborn/k8s-agent.env
```

目标机器不需要 Docker（cicd 与资源编排执行节点除外），不需要源码。资源编排执行节点只能装在 Linux 上，并且要能访问执行镜像所在的仓库。升级就是用新安装包重跑同一条命令（env 文件会被重写，请带上同样的参数）。

## 2. 作业执行节点（job runner）

- 机器要有 `ansible-core`、`git`、`openssh-client`（脚本只告警，不自动安装）。
- 先在平台「作业 → 执行节点」里登记节点，拿到 `<节点 ID>.<密钥>` 形式的令牌。
- `--engine-url` 是引擎的节点接入端口（8051）。三种部署缺省都把本机体验放在第一位：
  - 同机体验（评估、小团队）：compose 已把 8051 发布在宿主机回环地址（`REBORN_JOB_RUNNER_BIND` / `REBORN_JOB_RUNNER_PORT` 可改），`agent-install.sh job-runner --engine-url http://127.0.0.1:8051`；二进制部署引擎直接监听主机 8051。
  - 节点在别的机器上：compose 把 `REBORN_JOB_RUNNER_BIND` 改成节点可达的本机地址并给引擎配证书（`job/configs/config.yaml` 的 `server.runner` 段）；Helm 加一个 Service / Ingress。
- 工作目录缺省 `/dev/shm/reborn-job`（tmpfs，SSH 口令会短暂落在里面）。一个目录只给一个节点进程用。
- 引擎侧配置 `job/configs/config.yaml` 的 `server.runner`：开发配置 `allow_plaintext: true`，生产应配证书后关掉；节点侧的 CA 在 `runner.ca_file`。跨机器时务必配 TLS：节点令牌与作业凭据都经这个端口传输。

## 3. 持续交付执行节点（cicd runner）

- 先装引擎：compose 的 `COMPOSE_PROFILES=cicd`、二进制的 `--with-cicd`、Helm 的 `cicd.enabled=true`。引擎还要 `REBORN_MONITOR_SITE_URL`（代码平台回调地址）。
- 机器要有 `docker`（docker 执行器）与 `git`。脚本把 `reborn` 用户加进 `docker` 组。
- 在平台「持续交付 → 执行节点」里登记节点拿令牌；`--engine-url` 是引擎的 8081 端口。与作业节点同口径：compose 已把 8081 发布在宿主机回环地址（`REBORN_CICD_RUNNER_BIND` / `REBORN_CICD_RUNNER_PORT` 可改），同机体验用 `--engine-url http://127.0.0.1:8081`；跨机器时改 BIND、配证书（凭据经这个端口下发，务必 TLS）。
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

每个服务都有 `/metrics`（Prometheus 格式）与 `/healthz`、`/livez`（core 只有 `/healthz`）。

compose 的 `observability` profile 起一个 Prometheus，抓全部服务并带一组告警规则（`compose/observability/`），只绑定宿主机回环地址的 9090，自己接 Grafana / Alertmanager。打开这个 profile 还会联动平台自己的告警链路：

- 安装 / 升级脚本在 `.env` 里补上 `REBORN_MONITOR_SELF_DATASOURCE_URL=http://prometheus:9090`（已有值的不动）；
- core 据此在「监控 → 数据源」里幂等登记一条内置数据源「Reborn 自监控」（指向容器网络里的这个 Prometheus；删过就不复活，想找回就手工新建一条指向同一地址的数据源）；
- 迁移预置了「Reborn 自监控」规则分组与四条告警规则（服务不可用、后台循环积压、通知管道积压 / 饱和），数据源范围是「全部启用」，表达式只匹配本平台自身的指标——所以在用户自己的数据源上不会误告警，不装 observability 也可以安全保留。

也就是说：装好平台 → 打开 observability profile → 在通知里配一个渠道，不需要任何外部时序库，就能在「告警」页看到本平台自身的告警并收到通知，把「监控 → 告警 → 通知 → 值班」整条链路先跑通。Prometheus 侧的 `alerts.yml`（不带 Alertmanager 时告警发不出去）仍在，供直接对接自建监控体系时使用。

二进制与 Helm 部署把同一份 `prometheus.yml` 里的目标地址改掉即可复用；改完后把 `REBORN_MONITOR_SELF_DATASOURCE_URL`（二进制在 `reborn.env`）指向该 Prometheus 同样能登记内置数据源。Helm 没有自带 Prometheus，也可以给 Service 加抓取注解或写 ServiceMonitor 对接已有的监控体系。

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

资源编排（用 OpenTofu 模板创建、变更、销毁云上资源）除了 core 之外还需要两样东西：执行引擎和执行节点，都是同一个二进制 `provision`，用 `SERVER_ROLES` 区分角色。

什么时候启用：要在平台里申请、变更云上资源时。不启用时资源编排的页面可以打开、可以建模板和资源栈，其余功能不受影响，已有的部署升级后不用做任何改动；这时提交的运行会一直停在「排队中」，资源栈列表顶部会提示还没有启用的执行节点。

| 部署方式 | 启用办法 |
|---|---|
| compose | `.env` 的 `COMPOSE_PROFILES` 加上 `provision`，重跑 `install.sh compose` 或 `scripts/compose-upgrade.sh`。节点协议端口（8101）缺省只发布在宿主机的回环地址上。脚本会在 `.env` 里补上 `REBORN_PROVISION_ENGINE_ADDR=http://provision:8100` 与随机的 `REBORN_PROVISION_INTERNAL_KEY`（已有值的不动） |
| 二进制 | `sudo ./install.sh binary --with-provision`（沿用已有 env，多起一个 `reborn@provision`；`/etc/reborn/provision.env` 里缺省让节点协议端口只监听回环地址）。脚本会在 `/etc/reborn/reborn.env` 里补上 `REBORN_PROVISION_ENGINE_ADDR=http://127.0.0.1:8100` 与随机的 `REBORN_PROVISION_INTERNAL_KEY`（已有值的不动） |
| Helm | `--set provision.enabled=true`。core 会多出引擎的地址（集群内的 Service，8100）与内部密钥两个环境变量，密钥自动生成并放进 Secret；用 `existingSecret` 时自己在 Secret 里加上 `REBORN_PROVISION_INTERNAL_KEY`（没有它两边照常启动，只是下面说的三项功能不可用）。要给集群外的节点用时再加上 `--set provision.runnerProtocol.type=NodePort --set provision.runnerProtocol.nodePort=30101`（或 `LoadBalancer`） |

执行节点在三种部署里都不随平台安装：用第 1 节的 `agent-install.sh provision-runner` 装在能连到引擎 8101 端口的 Linux 机器上，可以就是 compose / 二进制部署的那台机器。

执行引擎（`SERVER_ROLES=engine`）：

- 与 core 连同一个数据库，用同一把 `REBORN_NOTIFY_MASTER_KEY`（启动时按指纹核对），不需要别的密钥。生产环境可以给它单独的数据库账号（角色 `provision_engine_role` 的成员）。
- 必须直连 PostgreSQL，前面不能放事务级连接池：保留期清理的选主用会话级 advisory lock。每个实例占一个连接池（缺省上限 16），另外最多占 3 条选主用的专用连接（保留期清理、审计拉取、审计清理各一条），按实例数预留。
- 两个监听：`8100` 只有 `/healthz`、`/livez`、`/metrics`；`8101` 是面向执行节点的协议端口，上面传输节点令牌、云凭据明文与状态文件。没有配证书时它以明文监听，所以三种部署的缺省都是只把它开放在本机（compose 发布在宿主机回环地址、二进制只监听回环地址、Helm 只有集群内的 Service）。节点在别的机器上、中间不是可信网络时配 TLS：证书放 `compose/provision/`（compose）、`/etc/reborn/provision/`（二进制），或给 Helm 一个 TLS Secret（`provision.tlsSecret`），再把端口对节点所在的网段开放。
- 可以多实例部署，各实例的 `engine.lease` 必须配置成同一个值。运行的派发、落账这些主流程里 core 不直接连它，两者只通过数据库协作。
- 只有三项功能要 core 直接调用引擎：变量的实时候选项、资源栈状态的导出、状态文件的预检与迁入。它们要 core 知道引擎的地址（`REBORN_PROVISION_ENGINE_ADDR`，引擎的 `8100` 监听），并且两边有同一把签名密钥（`REBORN_PROVISION_INTERNAL_KEY`，至少 32 字节，见 [configuration.md](configuration.md)）。按上表启用引擎时这两项由安装脚本或 Chart 配好，不用手工处理：compose 写在 `.env` 里（地址是容器网络内的服务名），二进制写在 `/etc/reborn/reborn.env` 里（地址是本机回环），Helm 的密钥在 Chart 建的 Secret 里、地址指向集群内的 Service。少了任何一项时这三项返回 503，其余功能照常。
- 这些内部接口只有签名认证、没有传输加密，而导出与迁入的内容是状态明文：三种部署的缺省都让 `8100` 只在内部可达（compose 不对宿主机发布、Helm 只有集群内的 Service；二进制部署在防火墙上不要对外开放它）。分机部署、core 要跨主机访问引擎时走可信内网，或在引擎前面加一层 TLS 并把 `REBORN_PROVISION_ENGINE_ADDR` 写成 `https://` 地址。
- 更换内部密钥：把 core 与引擎读到的 `REBORN_PROVISION_INTERNAL_KEY` 同时改成 `新,旧`（逗号分隔，第一把用于签名，两把都能通过校验），重启 core 与引擎；稳定后再去掉旧的那一把。compose 改 `.env` 后重跑 `scripts/compose-upgrade.sh`，二进制改 `/etc/reborn/reborn.env` 后重启 `reborn@core` 与 `reborn@provision`，Helm 用 `--set-string secret.values.REBORN_PROVISION_INTERNAL_KEY=...`（值里的逗号要写成 `\,`）或写在 values 文件里再 `helm upgrade`。
- 结束上报、状态写入、未采纳状态上传这类大请求体的接口有进程级的并发上限，满时返回 429，执行节点会自动重试，不需要处理。
- 云审计日志拉取：某个时段的事件过于密集、读不完时，引擎会跳过这一段并留一条说明（保留 24 小时，在云账号列表的审计接入进度里能看到），core 随后对相关的资源栈各安排一次只读核对。
- core 这边由 `worker` 角色的 `provision` 循环分组负责落账、派发与过期处理；用 `SERVER_LOOPS` 拆分 worker 时要保证有进程在跑这个分组。

执行节点（`SERVER_ROLES=runner`）：

- 部署在能访问云厂商接口的机器上，不连接数据库，不持有主密钥，只主动连接执行引擎的 `8101`。
- 先在界面的「资源编排 → 执行节点」登记节点得到令牌，然后 `scripts/agent-install.sh provision-runner --engine-url http://127.0.0.1:8101 --token '<节点 ID>.<密钥>'`。机器上要有 docker（或用 `--container-runtime` 指定 podman / nerdctl）：OpenTofu 在一次性容器里运行。脚本把 `reborn` 用户加进 docker 组，写 `/etc/reborn/provision-runner.env`，安装 `reborn-provision-runner.service`。
- 执行镜像：`<REBORN_IMAGE_PREFIX>/provision-executor:<版本>`，内含 OpenTofu 与阿里云、腾讯云的 provider，发布流水线与 `build-images.sh` 都会构建它。脚本把镜像拉到本机，并把摘要写进配置（节点只接受 `名字@sha256:…` 的写法）；节点机器不能访问镜像仓库时先自己 `docker load`，再用 `--executor-image '名字@sha256:…'` 指定。
- provider 只从执行镜像里的目录（`/opt/reborn/provider-mirror`）安装，不访问外网，所以模板用到的 provider 与版本必须在镜像里。要加别的 provider 或换版本，改 `docker/provision-executor/providers.tf`，重新生成锁文件并重建镜像，再在各节点上重跑 `agent-install.sh`（步骤见 [configuration.md](configuration.md) 的资源编排一节）。
- 状态转发口：执行容器里的 OpenTofu 经节点进程监听的本机端口读写状态。`--proxy-listen` 是容器能访问到的本机 IP，缺省取容器运行时缺省网桥的网关地址（docker 是 `172.17.0.1`）；用了别的网络或 rootless 运行时取不到时显式给出。
- 工作目录缺省 `/var/lib/reborn/provision-runner`（执行期间有云凭据与状态文件，建议 tmpfs 或加密卷）。一个目录只给一个节点进程用，每次运行结束后它的子目录会被删除。
- 节点与引擎之间：同机时走回环地址上的明文端口；跨机器且中间不是可信网络时给引擎配 TLS 证书，节点的 `--engine-url` 写 `https://`，私有 CA 用 `--ca-file`。
- 停止节点用正常的停止信号：它会先排空（不再领取新的运行，等正在执行的结束，最长等 `runner.drain_timeout`，缺省 2 小时）。systemd 单元的 `TimeoutStopSec` 要不小于这个值（安装脚本给资源编排节点写的是 7600 秒）。强行杀掉正在执行的节点，那次运行的结果会记为未知，对应的资源栈要先做只读核对才能继续变更。
- 停机时如果引擎暂时收不了未采纳状态，结束上报可能来不及发出：这次运行按「结果未知」处理，资源栈进入「需要核对」，最终状态保留在节点工作目录下的隔离目录里，需要人工取出处理。执行容器触发内存上限（`runner.container_memory`）被终止时，资源栈同样进入「需要核对」。

注意：

- 执行引擎的 `engine.stop_grace` 不得小于执行节点的 `runner.stop_grace`（两边缺省都是 300 秒）。
- 相关指标：引擎 `/metrics` 的 `provision_runner_api_requests_total`（节点协议请求，按操作与结果）、`provision_runs_total`（运行与状态事件）；core `/metrics` 的 `core_loop_backlog{loop="provision-settle"}`、`{loop="provision-launch"}`、`{loop="provision-expire"}`（待落账、待派发、待过期处理的积压）。
- 受保护的资源类型（销毁时需要销毁许可的有状态资源）有一份平台内置清单；支持打标签的资源类型也有一份（这些类型的资源没有设置标签时计划被拦截）。两份清单里的类型名都没有逐个对照各 provider 的实际资源类型核实。上线前请按所用 provider 的文档校对，并在 core 配置文件的 `provision.protected_types`、`provision.taggable_types` 里覆盖。
- 安全建议：生产环境的执行节点保持容器隔离（不要打开 `runner.allow_no_container`）、配置 provider 镜像目录（`runner.provider_mirror`，只从执行镜像里安装 provider），并限定平台允许的 provider 来源（core 的 `provision.provider_sources`：compose 与二进制写环境变量 `REBORN_PROVISION_PROVIDER_SOURCES`，逗号分隔；Helm 写 `provision.providerSources`）。
- 三期功能（导入与移出资源、迁入状态文件、迁出平台、拆分与合并资源栈）由 core 配置 `provision.phase3_enabled` 控制，缺省关闭；core、cmdb、执行引擎、执行节点全部升级完成并执行完迁移后再打开：compose 在 `.env`、二进制在 `/etc/reborn/reborn.env` 里写 `REBORN_PROVISION_PHASE3_ENABLED=true` 后重启 core（compose 重跑 `scripts/compose-upgrade.sh`），Helm 用 `--set provision.phase3Enabled=true`。
- 升级执行镜像（OpenTofu 或 provider 有安全更新时）：发布新版本后，在各节点机器上用新安装包重跑同一条 `agent-install.sh provision-runner`（带上同样的参数），脚本会换成新镜像的摘要。进行中的运行不会被中断。
