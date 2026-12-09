<!-- 同步自 deploy/docs/configuration.md，不要直接修改：改源文件后运行 node scripts/sync-help-docs.mjs -->

# 配置参考

运维可以设置的环境变量，按服务分组。出处：`backend/.env.example`、`deploy/compose/.env.example`、`deploy/systemd/reborn.env.example`、
`backend/kit/bootstrap/shared.yaml`、各服务的 `configs/config.yaml` 与 `internal/conf/conf.proto`、`deploy/compose/docker-compose.yml`。

## 1. 配置是怎么生效的

- 加载顺序，后者覆盖前者：`kit/bootstrap/shared.yaml`（编进二进制的共享基线）→ 服务自己的 `configs/config.yaml` → 环境变量。
- 环境变量只通过占位符生效：`REBORN_FOO_BAR` 去掉前缀后填给配置文件里的 `${FOO_BAR}`。配置文件里没有对应占位符的键，
  设置同名环境变量不起作用。下面只列确实有占位符（或由代码直接读取）的变量。
- 旧前缀 `KRATOS_` 过渡期仍被读取，新前缀优先，启动时每个旧前缀变量打一条 WARN；下一个大版本去掉。
- 配置只在启动时读取一次，改了要重启服务。
- 不走环境变量的配置（监听地址、超时、保留期、出站策略等）要改配置文件，见第 10 节。

各种部署里变量从哪来：

| 部署 | 来源 |
|---|---|
| 本地开发 | `backend/.env`（模板 `backend/.env.example`），各服务 Makefile 与 `scripts/dev-env.sh` 读取 |
| compose | `deploy/compose/.env`（模板 `compose/.env.example`），由 `compose/docker-compose.yml` 分发给各容器 |
| 二进制 | `/etc/reborn/reborn.env`（全部服务加载，模板 `systemd/reborn.env.example`）与 `/etc/reborn/<服务>.env`（只该服务加载，安装脚本生成） |
| Helm | 一个 Secret 加 `values.yaml`，见 `helm/reborn/README.md` |
| 执行节点 / Agent | `/etc/reborn/<类型>.env`，`agent-install.sh` 生成，见 components.md（见安装包内的 `deploy/docs/components.md`） |

compose 的两条规矩：值不加引号，不能含空格、`#`、`$`；可选键不想设置就注释掉，不要写成 `KEY=`（空值会盖掉缺省值）。
compose 文件只把它列出的变量传进容器，`.env` 里写了别的变量不会到达服务，各表的「compose」列标明了这一点。
二进制部署的 env 文件是 systemd 的 EnvironmentFile 格式：值可以含空格（数据库连接串就是），同样不加引号；写在 `reborn.env` 里的任何变量全部服务都能看到。

## 2. 全部服务

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_DATA_DATABASE_SOURCE` | 空 | 是 | PostgreSQL 连接串（key=value 形式），全部服务同库。compose 里由 `POSTGRES_PASSWORD` 与 `TZ` 拼出，不单独设置；二进制部署由 `--db` 写进 `reborn.env` |
| `REBORN_NOTIFY_MASTER_KEY` | 空 | 是（compose / 二进制强制） | 凭据加密主密钥，全部服务必须相同。启动时按库里 `system_key_check` 登记的指纹核对，不一致启动失败。支持 `新,旧` 写法做轮换。留空时服务能启动，但保存或读取加密凭据会报错 |
| `REBORN_BUS_URL` | 空 | 否 | 事件总线 NATS 地址。空 = 未接入，相关链路退回表轮询。compose 固定为 `nats://nats:4222`（core / monitor / job / cicd） |
| `SERVER_ROLES` | 空 = 全部角色 | 否 | 本进程启用的角色，逗号分隔，没有 `REBORN_` 前缀；写了不认识的角色名启动失败。各服务的角色见下表。compose 与二进制安装给 job、cicd 设了 `engine` |

各服务的角色：

| 服务 | 角色 |
|---|---|
| core | `api`、`worker` |
| notify | `api`、`relay`、`router`、`sender`、`dlqworker`、`maintenance` |
| cmdb | `scheduler`、`worker`、`webhook` |
| monitor | `planner`、`evaluator` |
| job | `engine`、`runner` |
| k8s | `api`、`worker` |
| ai | `api`、`worker` |
| cicd | `engine`、`runner` |

notify 与 cmdb 没有自己特有的环境变量，只用上面这一组。

## 3. core

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_SECURITY_JWT_SECRET` | 空 | 是 | JWT 签名密钥。未设置启动失败；更换后全部用户重新登录 | 传入 |
| `REBORN_SECURITY_FORCE_PASSWORD_CHANGE` | `false` | 否 | 见下文 | 传入，缺省 `true` |
| `REBORN_DATA_SCHEMA_CHECK` | `warn` | 否 | 见下文 | 传入，缺省 `warn` |
| `REBORN_K8S_INTERNAL_KEY` | 空 | 用容器平台时是 | core 与 k8s 之间的身份头签名密钥，至少 32 字节，两边一致，按指纹核对。空时集群登记可用，资源类接口返回 503 | 传入（必填） |
| `REBORN_AI_ADDR` | 空 | 否 | AI 数据面地址。空 = 未部署，助手接口返回 503，AI 摘要跳过 | 固定 `http://ai:8070` |
| `REBORN_AI_INTERNAL_KEY` | 空 | 用 AI 时是 | core 与 ai 之间的身份头签名密钥，至少 32 字节，两边一致，按指纹核对 | 传入（必填） |
| `REBORN_CICD_ENGINE_ADDR` | 空 | 否 | 持续交付引擎地址。空时流水线调试终端返回 409，其余不受影响 | 固定 `http://cicd:8080` |
| `REBORN_CICD_INTERNAL_KEY` | 空 | 用持续交付时是 | core 与 cicd 引擎之间的内部密钥。引擎侧读的变量名是 `REBORN_SERVER_INTERNAL_KEY`，取值要相同 | 传入（必填） |
| `REBORN_BUS_USER_CORE` / `REBORN_BUS_PASSWORD_CORE` | 空 | NATS 开认证时是 | core 的 NATS 用户与口令 | 用户固定 `core`，口令取 `NATS_PASSWORD_CORE` |
| `REBORN_TRUSTED_PROXIES` | 空 | 否 | 可信反向代理清单（CIDR / IP，逗号分隔）。配置后只在对端属于清单时采信 `X-Forwarded-For`；空 = 对端是回环或私网地址时取最右一段。通知管道的事件接入（`/ingress/`）也读它来区分来源地址，空 = 只认对端地址 | 可选传入 |
| `REBORN_MONITOR_SITE_URL` | 空 | 否 | 站点对外地址，告警通知里的详情链接与持续交付的代码平台 webhook 回调用它拼。空 = 站内相对路径，通知渠道里点不开 | 可选传入 |
| `REBORN_KNOWLEDGE_EMBEDDING_API_KEY` | 空 | 否 | 知识库向量化服务密钥（OpenAI 兼容 `/v1/embeddings`，1024 维）。空 = 检索只走全文。还需要数据库装有 pgvector | 可选传入 |
| `REBORN_KNOWLEDGE_EMBEDDING_BASE_URL` | `https://api.siliconflow.cn/v1` | 否 | 向量化服务地址 | 可选传入 |
| `REBORN_KNOWLEDGE_EMBEDDING_MODEL` | `BAAI/bge-m3` | 否 | 向量化模型；换模型后要在「知识库管理」里重建索引 | 可选传入 |
| `REBORN_KNOWLEDGE_RERANK_API_KEY` | 空 | 否 | 知识库检索重排密钥。空 = 保持融合排序。地址与模型没有环境变量，改配置文件 | 可选传入 |
| `REBORN_DATA_UPLOAD_S3_ACCESS_KEY` / `REBORN_DATA_UPLOAD_S3_SECRET_KEY` | 空 | 用 S3 时是 | 上传文件改用 S3 兼容对象存储时的凭据。驱动、endpoint、bucket 没有环境变量，要改配置文件的 `data.upload` | 可选传入 |
| `SERVER_LOOPS` | 空 = 全部分组 | 否 | `worker` 角色要跑的后台循环分组，逗号分隔，没有前缀：`oncall`、`file`、`workflow`、`ticket`、`monitor`、`k8s`、`job`、`knowledge`、`incident`、`agent`、`cicd`、`bus`。分开部署时每个分组都要有进程在跑，少一个那个域的后台工作就不发生且不报错 | 未传入 |

### REBORN_SECURITY_FORCE_PASSWORD_CHANGE

强制修改迁移预置的初始口令（`admin` / `Admin123!`）。

- `false`：只在登录应答与「当前登录者」里给提示。
- `true`：口令仍是预置值的账号可以登录，但除「当前登录者、修改本人密码、登出」之外的接口一律返回 403 `PASSWORD_CHANGE_REQUIRED`，改密后下一个请求立即放行。
- 取值只认 `true` / `false`，写错启动失败。

各部署的缺省值不一样：

| 部署 | 缺省 |
|---|---|
| 直接运行二进制、本地开发 | `false` |
| compose | `true`（模板里是 `true`；`.env` 里删掉这一行，compose 文件仍按 `true` 传入。要关闭须显式写 `false`） |
| 二进制安装脚本 | `true`（写在 `reborn.env` 里，改成 `false` 并重启 core 即关闭） |
| Helm | `false`（`security.forcePasswordChange`） |

### REBORN_DATA_SCHEMA_CHECK

core 启动时把数据库的迁移版本与程序内嵌迁移的最高版本比对（只有 core 内嵌迁移脚本，其它服务不查）。

- `off`：不查。
- `warn`（缺省）：只打一行日志（up to date / behind / dirty / 数据库比程序新），照常启动；`/healthz` 在不一致时多一行 `schema: …`，仍返回 200。
- `strict`：数据库落后或处于 dirty 状态时拒绝启动，并提示执行迁移。数据库比程序新不拦，滚动发布时旧实例要能共存。读不到版本表（权限、超时）只告警不拦。
- 其它取值是配置错误，启动失败。

compose 在 `compose/.env`、二进制在 `reborn.env` 里设置即可生效；三种安装脚本的顺序本身都保证 core 在迁移成功之后才启动。Helm 用 `security.schemaCheck` 设置。

### 审计数据保留期

没有环境变量，改 core 配置文件的 `data.audit_retention`。整段不写时各项取下表的缺省值。

| 键 | 缺省 | 管的数据 |
|---|---|---|
| `operation_log` | 180 天 | 操作日志 |
| `login_log` | 180 天 | 登录日志 |
| `config_change` | 365 天 | 资源模型变更审计、插件审计、值班变更记录 |

取值是时长（如 `15552000s`）。`0s` 表示永久保留、不清理；非零值不得小于 1 天，否则启动失败。过期数据由 core 后台每小时清理一次，删除后不可恢复，缩短保留期前先确认备份。

资源实例变更历史与容器操作审计的保留期不在这里：分别是 cmdb 的 `sync.history_retention` 与 k8s 的 `audit_retention`。

## 4. k8s（容器平台数据面）

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_K8S_INTERNAL_KEY` | 空 | 是 | 与 core 相同的那一把 | 传入（必填） |
| `REBORN_SERVER_HTTP_ADVERTISE_ADDR` | 空 = `http://<主机名>:8060` | 否 | core 回连本实例的地址。主机名解析不了时要显式填；多实例时每个实例填自己的。二进制安装写在 `k8s.env` 里 | 固定 `http://k8s:8060` |

## 5. ai（AI 数据面）

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_AI_INTERNAL_KEY` | 空 | 是 | 与 core 相同的那一把 | 传入（必填） |
| `REBORN_AI_CORE_ADDR` | `http://127.0.0.1:8010` | 否 | core 的地址（工具回环与内部接口） | 固定 `http://core:8010` |
| `REBORN_LLM_API_KEY` | 空 | 否 | 对话模型密钥。空 = 助手与智能体停用，服务照常启动。接入点与模型（缺省 `https://api.deepseek.com`、`deepseek-flash`）在 `ai/configs/config.yaml` 的 `llm` 段，没有环境变量 | 可选传入 |
| `REBORN_EMBEDDING_API_KEY` | 空 | 否 | 智能体记忆语义检索的向量化密钥（1024 维）。空 = 按时间召回。需要 pgvector ≥ 0.7.0 | 可选传入 |
| `REBORN_EMBEDDING_BASE_URL` | `https://api.siliconflow.cn/v1` | 否 | 向量化服务地址 | 可选传入 |
| `REBORN_EMBEDDING_MODEL` | `BAAI/bge-m3` | 否 | 向量化模型 | 可选传入 |

`REBORN_LLM_STRONG_API_KEY`、`REBORN_LLM_FAST_API_KEY`、`REBORN_LLM_FALLBACK_API_KEY` 出现在 env 模板和 compose 文件里，
但随仓库的 `ai/configs/config.yaml` 没有对应的占位符（只在注释里给了写法），所以单独设置它们不起作用：
要先在配置文件的 `llm.strong` / `llm.fast` / `llm.fallback` 段里加上 `api_key: ${LLM_STRONG_API_KEY:}` 这样的一行。

## 6. monitor 与 job

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_BUS_USER_MONITOR` / `REBORN_BUS_PASSWORD_MONITOR` | 空 | NATS 开认证时是 | monitor 的 NATS 用户与口令 | 用户固定 `monitor`，口令取 `NATS_PASSWORD_MONITOR` |
| `REBORN_BUS_USER_JOB` / `REBORN_BUS_PASSWORD_JOB` | 空 | NATS 开认证时是 | job 的 NATS 用户与口令 | 用户固定 `job`，口令取 `NATS_PASSWORD_JOB` |

作业执行节点（job 的 `runner` 角色，单独部署，`agent-install.sh job-runner` 生成）：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_RUNNER_ENGINE_URL` | 空 | 是 | 引擎的节点接入地址（引擎的 8051 端口） |
| `REBORN_RUNNER_TOKEN` | 空 | 是 | 节点接入令牌，格式 `<节点 ID>.<密钥>` |
| `REBORN_RUNNER_WORK_DIR` | 空 | 是 | 工作目录。SSH 口令会短暂落在里面，建议 tmpfs；一个目录只给一个节点进程用 |

## 7. cicd（持续交付）

引擎（`engine` 角色；compose 的 `cicd` profile、二进制的 `--with-cicd`、Helm 的 `cicd.enabled`）：

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_SERVER_INTERNAL_KEY` | 空 | 是 | 与 core 的 `REBORN_CICD_INTERNAL_KEY` 同一个值。二进制安装写在 `cicd.env` 里 | 取 `REBORN_CICD_INTERNAL_KEY` |
| `REBORN_SERVER_ADVERTISE_ADDR` | 空 | 否 | 其它实例与执行节点回连本实例的地址 | 固定 `http://cicd:8080` |
| `REBORN_SERVER_HTTP_ADDR` | `0.0.0.0:8080` | 否 | 监听地址（runner 角色同机运行时要改掉，安装脚本给 runner 写 `127.0.0.1:8082`） | 未传入 |
| `REBORN_CICD_CACHE_DIR` | 空 | 本地缓存驱动时是 | 依赖缓存与制品的本地目录（配置 `engine.cache.driver: local`） | 固定 `/app/cache`（卷 `cicdcache`） |
| `REBORN_ENGINE_CACHE_S3_ENDPOINT` / `_REGION` / `_BUCKET` / `_ACCESS_KEY` / `_SECRET_KEY` | 空 | S3 缓存驱动时是 | 多实例时把缓存放到 S3 兼容对象存储；驱动本身要在配置文件里改成 `s3` | 可选传入 |
| `REBORN_BUS_USER_CICD` / `REBORN_BUS_PASSWORD_CICD` | 空 | NATS 开认证时是 | cicd 的 NATS 用户与口令 | 用户固定 `cicd`，口令取 `NATS_PASSWORD_CICD` |

执行节点（`runner` 角色，单独部署，`agent-install.sh cicd-runner` 生成）：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_CICD_RUNNER_ENGINE_URL` | 空 | 是 | 引擎的节点接入地址（引擎的 8081 端口） |
| `REBORN_CICD_RUNNER_TOKEN` | 空 | 是 | 节点接入令牌，格式 `<节点 ID>.<密钥>` |
| `REBORN_CICD_RUNNER_WORK_DIR` | 空 | 是 | 工作目录（克隆代码、构建产物） |

## 8. 容器平台 Agent

`k8s/cmd/agent`，变量由程序直接读取，也可以用同名命令行参数；`agent-install.sh k8s-agent` 生成（转发节点模式），集群内模式用平台生成的安装命令。

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_SERVER_URL` | 空 | 数据面隧道入口地址 |
| `REBORN_REGISTER_TOKEN` | 空 | 注册令牌 |
| `REBORN_KUBECONFIG` | 空 = 集群内模式 | 中继模式下目标集群的 kubeconfig |
| `REBORN_STATE_DIR` | 空 | 中继模式下保存 Agent 令牌的目录（中继模式必填） |
| `REBORN_NAMESPACE` | `reborn-system` | 集群内模式下保存 Agent 令牌 Secret 的命名空间 |
| `REBORN_CA_FILE` | 空 = 系统根证书 | 校验隧道入口的 CA |
| `REBORN_INSECURE_SKIP_VERIFY` | 空 | `true` = 不校验隧道入口证书，只用于开发 |

## 9. 部署脚本专用

### compose（`deploy/compose/.env`）

这些不是服务的配置，而是 compose 文件与脚本用的。必填，`install.sh compose` 首次运行时自动生成：

| 变量 | 作用 |
|---|---|
| `POSTGRES_PASSWORD` | 数据库超级用户 postgres 的口令，全部服务用它连库。只在数据卷首次初始化时生效，之后改这里不会改库里的口令 |
| `REBORN_NOTIFY_MASTER_KEY`、`REBORN_SECURITY_JWT_SECRET`、`REBORN_K8S_INTERNAL_KEY`、`REBORN_AI_INTERNAL_KEY`、`REBORN_CICD_INTERNAL_KEY` | 见前文 |
| `NATS_PASSWORD_CORE`、`NATS_PASSWORD_MONITOR`、`NATS_PASSWORD_JOB`、`NATS_PASSWORD_CICD` | 各服务的 NATS 口令，同时交给 nats 容器和对应服务。须以字母开头、只含字母数字 |
| `NATS_PASSWORD_BUSCTL` | 运维工具 `kit/cmd/busctl` 的 NATS 账号口令 |

可选：

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_HTTP_PORT` | `80` | 对宿主机发布的端口（唯一入口） |
| `REBORN_HTTP_BIND` | `0.0.0.0` | 绑定的网卡地址 |
| `COMPOSE_PROFILES` | 空 | 打开的可选组件，逗号分隔：`cicd`（持续交付引擎）、`observability`（Prometheus） |
| `REBORN_IMAGE_PREFIX` | `ghcr.io/lanyulei/reborn` | 镜像名前缀。拉取时是镜像仓库里的名字（拉不到 ghcr.io 时换成镜像站 / 自己的仓库）；从源码构建时是本地镜像的名字 |
| `REBORN_VERSION` | `latest`（部署包安装时自动填包的版本） | 镜像版本号；生产请写固定版本 |
| `GOPROXY` | `https://proxy.golang.org,direct` | 构建时的 Go 模块代理 |
| `NPM_REGISTRY` | `https://registry.npmjs.org` | 构建时的 npm 源 |
| `ALPINE_MIRROR` | 空 | 构建时的 apk 镜像站主机名 |
| `BUILD_HTTP_PROXY`、`BUILD_HTTPS_PROXY`、`BUILD_NO_PROXY` | 空 | 构建时的 HTTP 代理，不进镜像、不影响运行 |
| `GO_IMAGE`、`RUNTIME_IMAGE`、`NODE_IMAGE`、`NGINX_IMAGE`、`POSTGRES_IMAGE`、`NATS_IMAGE` | 见模板 | 基础镜像，走私有仓库或镜像站时改 |
| `TZ` | `Asia/Shanghai` | 容器时区，也是数据库会话时区 |
| `POSTGRES_MAX_CONNECTIONS` | `200` | PostgreSQL 最大连接数。各服务单实例时最多约占 165 条：连接池上限合计 128、每实例 1 条心跳连接、选主锁的专用连接约 20 条，另留 10 条给迁移与人工连接；每多一个实例再加 17 条（notify 33 条），要多实例部署先把它调大 |
| `POSTGRES_SHARED_BUFFERS` | `256MB` | PostgreSQL 共享缓冲区 |
| `PROMETHEUS_PORT`、`PROMETHEUS_RETENTION`、`PROMETHEUS_IMAGE` | `9090`、`15d`、`prom/prometheus:v3.16.0` | 可选的自监控（profile `observability`） |

脚本开关（运行脚本时在命令前设置，不写进 `.env`）：

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_PROJECT` | `reborn` | compose 项目名。同机另起一套时换名字，数据卷随项目名隔离 |
| `REBORN_ENV_FILE` | `deploy/compose/.env` | env 文件路径 |
| `REBORN_PULL` / `REBORN_BUILD` | 都不设 | `REBORN_PULL=1` 拉取发布好的镜像；`REBORN_BUILD=1` 从源码构建（缺源码自动克隆）。都不设时本机有两份源码就构建，否则拉取 |
| `REBORN_WAIT` | `300` | 等待服务健康的秒数 |
| `REBORN_BACKEND_DIR`、`REBORN_FRONTEND_DIR` | 自动查找 | 源码目录。缺省：前端取 `deploy/` 的上一级，后端在各级上层目录里找 `reborn-backend` / `backend`，最后看 `deploy/.src/` |
| `REBORN_REF` | 部署包的版本标签，否则缺省分支 | 自动克隆源码时检出的分支 / 标签 |
| `REBORN_BACKEND_REPO`、`REBORN_FRONTEND_REPO` | GitHub 上的两个仓库 | 自动克隆的来源（fork、镜像站） |
| `REBORN_RELEASE_BASE` | `https://github.com/lanyulei/reborn-frontend/releases` | 下载安装包 / 解析最新版本的发布页（代理、镜像站、fork） |
| `REBORN_CHART` | `oci://ghcr.io/lanyulei/charts/reborn` | `helm-install.sh --oci` 用的 Chart 地址 |
| `REBORN_NO_FETCH` | `0` | `1` = 缺源码时直接报错，不自动克隆 |
| `BACKUP_INCLUDE_ENV` | `1` | `0` = `compose-backup.sh` 不把 `.env` 复制进备份目录 |
| `RESTORE_BUILD` | `0` | `1` = `compose-restore.sh` 先构建或拉取镜像 |

### 二进制

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_PREFIX` | `/opt/reborn` | 安装目录（等价于 `--prefix`） |
| `REBORN_WAIT` | `120` | 每个服务等健康的秒数 |
| `BACKUP_INCLUDE_ENV` | `1` | `0` = `binary-backup.sh` 不复制 `/etc/reborn` |

本地开发专用：`DEV_PG_PASSWORD`、`DEV_PG_PORT`、`DEV_NATS_PORT`、`DEV_NATS_HTTP_PORT`（`backend/deploy/docker-compose.dev.yml` 的口令与端口），
`SERVICES`（`make dev-run` 起哪些服务），`TEST_DATABASE_SOURCE`（集成测试库，缺省由开发库 DSN 把库名换成 `reborn_test` 得到）。

## 10. 只能在配置文件里改的项

镜像与安装包里带的是仓库里的 `configs/config.yaml`，也就是开发配置。上生产前请留意下面几项，它们没有环境变量（具体建议见 production.md（见安装包内的 `deploy/docs/production.md`））：

- 出站地址策略 `outbound`（core、notify、cmdb、monitor、k8s、ai 各有一段）：开发配置把 `allow_private` 与 `allow_loopback` 都打开了。
- job 的 `server.runner.allow_plaintext`、cicd 的 `server.runner.allow_plaintext`、k8s 的 `server.tunnel.allow_plaintext`：开发配置允许明文，生产应配证书。
- 上传文件的存储驱动 `data.upload.driver`（`local` / `s3`）及 S3 的 endpoint、bucket；cicd 的 `engine.cache.driver`。
- 模型接入点与模型名（`ai/configs/config.yaml` 的 `llm`）、各类超时、保留期、并发数。

改法：Helm 用各服务的 `configOverride` 整份替换；compose 加一个覆盖文件把改好的配置挂到容器的 `/app/configs/config.yaml`；二进制改 `/opt/reborn/current/configs/<服务>/config.yaml`（升级会被新包覆盖，建议改源码后重新打包）。
