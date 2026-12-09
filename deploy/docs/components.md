# 组件：执行节点、Agent 与外部服务

平台主体（core 与各数据面）装好之后，下面这些东西按需在别的机器上装，或者接外部服务。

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
