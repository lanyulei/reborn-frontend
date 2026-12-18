<!-- 同步自 deploy/docs/configuration.md，不要直接修改：改源文件后运行 node scripts/sync-help-docs.mjs -->

# 配置参考

运维可以设置的环境变量，按服务分组。出处：`backend/.env.example`、`deploy/compose/.env.example`、`deploy/systemd/reborn.env.example`、
`backend/kit/bootstrap/shared.yaml`、各服务的 `configs/config.yaml` 与 `internal/conf/conf.proto`、`deploy/compose/docker-compose.yml`。

## 1. 配置是怎么生效的 {#how}

- 加载顺序，后者覆盖前者：`kit/bootstrap/shared.yaml`（编进二进制的共享基线）→ 服务自己的 `configs/config.yaml` → 环境变量。
- 环境变量只通过占位符生效：`REBORN_FOO_BAR` 去掉前缀后填给配置文件里的 `${FOO_BAR}`。配置文件里没有对应占位符的键，
  设置同名环境变量不起作用。下面只列确实有占位符（或由代码直接读取）的变量。
- 旧前缀 `KRATOS_` 过渡期仍被读取，新前缀优先，启动时每个旧前缀变量打一条 WARN；下一个大版本去掉。
- 配置只在启动时读取一次，改了要重启服务。
- 不走环境变量的配置（监听地址、超时、保留期、出站策略等）要改配置文件，见第 10 节。
- 表里「缺省」一列是服务自身的缺省值（不设置这个变量时的取值）；部署脚本另外给了值的，在「compose」列或表后的说明里标出。

各种部署里变量从哪来：

| 部署 | 来源 |
|---|---|
| 本地开发 | `backend/.env`（模板 `backend/.env.example`），各服务 Makefile 与 `scripts/dev-env.sh` 读取 |
| compose | `deploy/compose/.env`（模板 `compose/.env.example`），由 `compose/docker-compose.yml` 分发给各容器 |
| 二进制 | `/etc/reborn/reborn.env`（全部服务加载，模板 `systemd/reborn.env.example`）与 `/etc/reborn/<服务>.env`（只该服务加载，安装脚本生成） |
| Helm | 一个 Secret 加 `values.yaml`，见 `helm/reborn/README.md` |
| 执行节点 / Agent | `/etc/reborn/<类型>.env`，`agent-install.sh` 生成，见 components.md（见安装包内的 `deploy/docs/components.md`） |

compose 的 `.env` 有三条规矩：

- 值不加引号，不能含空格、`#`、`$`。
- 可选键不想设置就注释掉，不要写成 `KEY=`（空值会盖掉缺省值）。
- compose 文件只把它列出的变量传进容器，`.env` 里写了别的变量不会到达服务，各表的「compose」列标明了这一点。

compose 的部署脚本只认 `.env`：运行脚本时 shell 里同名的变量（`REBORN_*`、`NATS_PASSWORD_*`、`POSTGRES_*`、`TZ` 等）会被清掉，不会盖过 `.env` 里的值。
例外是首次生成 `.env` 时可以从 shell 带入的几个非密钥项，以及第 9 节的脚本开关。

二进制部署的 env 文件是 systemd 的 EnvironmentFile 格式：值可以含空格（数据库连接串就是），同样不加引号，可选键同样不要写成 `KEY=`。
写在 `reborn.env` 里的任何变量全部服务都能看到；同一个变量在 `<服务>.env` 里再写一次，对该服务以后者为准。改完要重启对应的服务（`systemctl restart reborn@<服务>`）。

## 2. 全部服务 {#common}

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_DATA_DATABASE_SOURCE` | 空 | 是 | PostgreSQL 连接串（key=value 形式），全部服务同库。compose 里由 `POSTGRES_PASSWORD` 与 `TZ` 拼出，不单独设置；二进制部署由 `--db` 写进 `reborn.env` |
| `REBORN_NOTIFY_MASTER_KEY` | 空 | 是（compose / 二进制强制） | 凭据加密主密钥，全部服务必须相同。启动时按库里 `system_key_check` 登记的指纹核对，不一致启动失败。支持 `新,旧` 写法做轮换。留空时服务能启动，但保存或读取加密凭据会报错 |
| `REBORN_BUS_URL` | 空 | 否 | 事件总线 NATS 地址。空 = 未接入，相关链路退回表轮询。compose 固定为 `nats://nats:4222`（core / monitor / job / cicd）。core 的 `/healthz` 在未接入时多一行 `bus: not configured`、连不上时多一行 `bus: unavailable`，仍返回 200 |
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
| telemetry | `api`、`worker` |
| provision | `engine`、`runner` |

`SERVER_ROLES` 怎么用：

- 单机部署不用设置，一个进程跑全部角色。compose 与二进制安装只给 job、cicd 设了 `engine`，因为执行节点（`runner`）要单独部署在别的机器上。
- 拆开部署时，每个角色都要有进程在跑；core 至少要有一个进程带 `worker`，否则定时任务与通知不会推进（系统状态页会提示「没有实例承担后台任务」）。
- 配置文件里的 `server.roles` 是同一个设置，环境变量优先。

cmdb 没有自己特有的环境变量，只用上面这一组；notify 另外只读一个 `REBORN_TRUSTED_PROXIES`（见第 3 节）。

### 语音通知的供应商回调 {#voice-callback}

语音电话通知要知道通话结果（接没接、按了什么键），靠云厂商回调通知管道（notify）的 `POST /callback/v1/voice/<供应商>/<渠道 ID>/<回调令牌>`。没有这条回调，电话照样能打，但按键认领、未接重拨和通话结果都没有。这个功能没有新增环境变量，要做的只是让这个路径能从公网访问：

- 安装包自带的网关（compose 与 Helm 的 frontend，二进制安装写的 `/etc/nginx/conf.d/reborn.conf`）已经把 `/callback/v1/voice/` 转给 notify，并且对这个路径关闭了访问日志。回调地址的域名就是平台对外的访问地址。二进制部署升级后要重新套用站点配置模板（`systemd/nginx-reborn.conf`），已有的站点配置不会自动多出这一段。
- 平台前面还有自己的反向代理、负载均衡或 WAF 时，放行这个路径的 POST 请求，不要改写路径，并同样对它关闭访问日志或把路径打码：地址的最后一段是回调令牌，是这个入口唯一的凭据，记进日志等于把凭据写进了日志。
- 必须用 https 对外。只想对云厂商开放时，可以在网关上按云厂商公布的回调来源地址做白名单。
- 不用语音通知，或不需要通话结果时，可以在外层网关上不放行这个路径；没有配置回调令牌的渠道，回调一律被拒绝。

回调令牌在页面上的语音渠道里配置和轮换，见帮助文档的「短信与电话通知」。

## 3. core {#core}

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_SECURITY_JWT_SECRET` | 空 | 是 | JWT 签名密钥。未设置启动失败；更换后全部用户重新登录 | 传入 |
| `REBORN_SECURITY_FORCE_PASSWORD_CHANGE` | `false` | 否 | 见下文 | 传入，缺省 `true` |
| `REBORN_DATA_SCHEMA_CHECK` | `warn` | 否 | 见下文 | 传入，缺省 `warn` |
| `REBORN_SECURITY_MFA_REQUIRE` | `off` | 否 | 谁必须开启登录二次验证：`off` / `admin` / `all`，见下文 | 可选传入 |
| `REBORN_SECURITY_MFA_ISSUER` | `Reborn` | 否 | 动态口令在验证器 App 里显示的名称，见下文 | 可选传入 |
| `REBORN_SECURITY_MFA_RP_ID` | 空 | 用通行密钥时是 | 通行密钥（WebAuthn）的站点域名。空 = 不启用通行密钥，见下文 | 可选传入 |
| `REBORN_SECURITY_MFA_RP_ORIGINS` | 空 | 设置了上一项时是 | 允许发起通行密钥验证的页面来源，逗号分隔，见下文 | 可选传入 |
| `REBORN_K8S_INTERNAL_KEY` | 空 | 用容器平台时是 | core 与 k8s 之间的身份头签名密钥，至少 32 字节，两边一致，按指纹核对。空时集群登记可用，资源类接口返回 503 | 传入（必填） |
| `REBORN_AI_ADDR` | 空 | 否 | AI 数据面地址。空 = 未部署，助手接口返回 503，AI 摘要跳过 | 固定 `http://ai:8070` |
| `REBORN_AI_INTERNAL_KEY` | 空 | 用 AI 时是 | core 与 ai 之间的身份头签名密钥，至少 32 字节，两边一致，按指纹核对 | 传入（必填） |
| `REBORN_CICD_ENGINE_ADDR` | 空 | 否 | 持续交付引擎地址。空时流水线调试终端返回 409，其余不受影响 | 缺省 `http://cicd:8080`，`.env` 里写了就用写的 |
| `REBORN_CICD_INTERNAL_KEY` | 空 | 用持续交付时是 | core 与 cicd 引擎之间的内部密钥。引擎侧读的变量名是 `REBORN_SERVER_INTERNAL_KEY`，取值要相同 | 传入（必填） |
| `REBORN_TELEMETRY_ADDR` | 空 | 否 | 日志链路数据面地址，如 `http://127.0.0.1:8090`。空 = 未部署：日志与链路的查询接口返回 503 `TELEMETRY_PLANE_UNAVAILABLE`，前端的日志与链路菜单照常显示（只看权限），日志检索和链路检索页提示服务不可用，其它页面上的「查看日志」「查看链路」入口隐藏；数据源、范围规则等管理接口照常可用。调用有签名、没有加密，地址要填容器网络内 / 集群内 / 回环地址，或带 TLS 的 `https://` 地址 | 可选传入（打开 `telemetry` profile 时脚本写 `http://telemetry:8090`） |
| `REBORN_TELEMETRY_INTERNAL_KEY` | 空 | 用日志链路时是 | core 与日志链路数据面之间的身份头签名密钥，至少 32 字节，两边读同一个变量，按指纹核对。空或不足 32 字节时 core 照常启动，查询接口返回 503 | 可选传入（打开 `telemetry` profile 时脚本生成） |
| `REBORN_PROVISION_ENGINE_ADDR` | 空 | 否 | 资源编排执行引擎内部接口的地址（`http(s)://主机:端口`，即引擎的 8100 监听），对应配置 `provision.engine_addr`。空 = 变量的实时候选项、状态的导出与迁入不可用（接口返回 503），其余功能照常。调用有签名、没有加密，地址要填容器网络内 / 集群内 / 回环地址，或带 TLS 的 `https://` 地址 | 可选传入（打开 `provision` profile 时脚本写 `http://provision:8100`） |
| `REBORN_PROVISION_INTERNAL_KEY` | 空 | 用上一项的功能时是 | core 与资源编排执行引擎之间的身份头签名密钥，至少 32 字节，两边读同一个变量，对应配置 `provision.internal_key`。空或不足 32 字节时 core 照常启动，上一项的几个功能停用。轮换时两边同时写成 `新,旧`（逗号分隔） | 可选传入（打开 `provision` profile 时脚本生成） |
| `REBORN_PROVISION_PHASE3_ENABLED` | `false` | 否 | 资源编排三期功能（导入与移出资源、迁入状态文件、迁出平台、拆分与合并资源栈）写入口的总开关，对应配置 `provision.phase3_enabled`，只接受 `true` / `false`。core、cmdb、执行引擎、执行节点全部升级到本版本并执行完迁移后再改成 `true`，说明见第 10 节 | 可选传入 |
| `REBORN_PROVISION_PROVIDER_SOURCES` | 空 = 不限制 | 否 | 资源编排：平台允许的 provider 来源清单，逗号分隔，对应配置 `provision.provider_sources`，写法与匹配规则见第 10 节。Helm 里是 `provision.providerSources`（列表） | 可选传入 |
| `REBORN_BUS_USER_CORE` / `REBORN_BUS_PASSWORD_CORE` | 空 | NATS 开认证时是 | core 的 NATS 用户与口令 | 用户固定 `core`，口令取 `NATS_PASSWORD_CORE` |
| `REBORN_TRUSTED_PROXIES` | 空 | 否 | 可信反向代理清单（CIDR / IP，逗号分隔）。配置后只在对端属于清单时采信 `X-Forwarded-For`；空 = 对端是回环或私网地址时取最右一段。notify 也读它：事件接入（`/ingress/`）按它区分来源地址，空 = 只认对端地址 | 可选传入（core 与 notify） |
| `REBORN_MONITOR_SITE_URL` | 空 | 否 | 站点对外地址，告警通知里的详情链接与持续交付的代码平台 webhook 回调用它拼。空 = 站内相对路径，通知渠道里点不开 | 可选传入 |
| `REBORN_MONITOR_SELF_DATASOURCE_URL` | 空 | 否 | 部署内置自监控数据源（observability 自带的 Prometheus）的查询地址。非空时 core 幂等登记「Reborn 自监控」数据源，配合迁移预置的告警规则零外部数据源即可体验告警链路；空 = 不登记。删过该数据源后不复活，想找回就手工新建一条指向同一地址的 | 可选传入（打开 `observability` profile 时脚本写 `http://prometheus:9090`） |
| `REBORN_KNOWLEDGE_EMBEDDING_API_KEY` | 空 | 否 | 知识库向量化服务密钥（OpenAI 兼容 `/v1/embeddings`，1024 维）。空 = 检索只走全文。还需要数据库装有 pgvector | 可选传入 |
| `REBORN_KNOWLEDGE_EMBEDDING_BASE_URL` | `https://api.siliconflow.cn/v1` | 否 | 向量化服务地址 | 可选传入 |
| `REBORN_KNOWLEDGE_EMBEDDING_MODEL` | `BAAI/bge-m3` | 否 | 向量化模型；换模型后要在「知识库管理」里重建索引 | 可选传入 |
| `REBORN_KNOWLEDGE_RERANK_API_KEY` | 空 | 否 | 知识库检索重排密钥。空 = 保持融合排序。地址与模型没有环境变量，改配置文件 | 可选传入 |
| `REBORN_KNOWLEDGE_HELP_SYNC_BASE_URL` | 空 | 否 | 前端站点的内网地址，core 从这里读内置帮助文档并同步进知识库。空 = 不同步，见下文 | 传入，缺省 `http://frontend:8080` |
| `REBORN_DATA_UPLOAD_S3_ACCESS_KEY` / `REBORN_DATA_UPLOAD_S3_SECRET_KEY` | 空 | 用 S3 时是 | 上传文件改用 S3 兼容对象存储时的凭据。驱动、endpoint、bucket 没有环境变量，要改配置文件的 `data.upload` | 可选传入 |
| `SERVER_LOOPS` | 空 = 全部分组 | 否 | `worker` 角色要跑的后台循环分组，逗号分隔，没有前缀：`oncall`、`file`、`workflow`、`ticket`、`monitor`、`k8s`、`job`、`knowledge`、`incident`、`agent`、`cicd`、`telemetry`、`cost`、`cmdb`、`provision`、`bus`。写了不认识的分组名启动失败。分开部署时每个分组都要有进程在跑，少一个那个域的后台工作就不发生且不报错（只在启动日志里有一条 WARN 列出没启用的分组） | 未传入 |

二进制部署的 `reborn.env` 模板已经把服务之间的地址写成本机回环：`REBORN_AI_ADDR=http://127.0.0.1:8070`、`REBORN_AI_CORE_ADDR=http://127.0.0.1:8010`、`REBORN_CICD_ENGINE_ADDR=http://127.0.0.1:8080`。分机部署时改成对方可达的地址。
`REBORN_TELEMETRY_ADDR` 在模板里是注释掉的，`--with-telemetry` 安装日志链路数据面时脚本才填上（`http://127.0.0.1:8090`）。
`REBORN_PROVISION_ENGINE_ADDR` 与 `REBORN_PROVISION_INTERNAL_KEY` 同样是注释掉的，`--with-provision` 安装资源编排执行引擎时脚本才填上（地址 `http://127.0.0.1:8100`，密钥随机生成）；已经装了引擎的旧安装由 `binary-upgrade.sh` 补上。

### REBORN_SECURITY_FORCE_PASSWORD_CHANGE {#force-password-change}

强制修改迁移预置的初始口令（`admin` / `Admin123!`）。

- `false`：只在登录应答与「当前登录者」里给提示。
- `true`：口令仍是预置值的账号可以登录，但除「当前登录者、修改本人密码、登出」之外的接口一律返回 403 `PASSWORD_CHANGE_REQUIRED`，页面提示「当前账号仍在使用初始密码，请先修改密码，修改后才能继续使用其他功能」。改密后立即解除；改密前签发的令牌随口令改变而失效，用新口令重新登录。
- 取值只认 `true` / `false`，写错启动失败。

各部署的缺省值不一样：

| 部署 | 缺省 |
|---|---|
| 直接运行二进制、本地开发 | `false` |
| compose | `true`（模板里是 `true`；`.env` 里删掉这一行，compose 文件仍按 `true` 传入。要关闭须显式写 `false`） |
| 二进制安装脚本 | `true`（写在 `reborn.env` 里，改成 `false` 并重启 core 即关闭） |
| Helm | `false`（`security.forcePasswordChange`） |

### 登录二次验证（REBORN_SECURITY_MFA_*） {#mfa}

用户在口令（或 LDAP、三方登录）之外再过一道验证：动态口令（验证器 App 的 6 位验证码）、通行密钥（WebAuthn：指纹、面容、系统密码或硬件安全密钥），以及两者都不在身边时用的一次性恢复码。口令登录、LDAP 登录、三方登录一律生效，没有按登录方式豁免。不做任何配置时，用户可以在个人设置里自愿开启动态口令。

`REBORN_SECURITY_MFA_REQUIRE` 决定谁必须开启：

- `off`（缺省）：自愿。
- `admin`：超级管理员必须开启。
- `all`：所有账号必须开启。
- 必须开启而还没有开启的账号可以登录，但除「当前登录者、修改本人密码、登出、二次验证自助接口」之外的接口一律返回 403 `MFA_ENROLLMENT_REQUIRED`，页面跳到个人设置的安全设置并提示先开启；开启后立即解除，不用重新登录。
- 强制范围是「人」：内置的机器账号（如 `builtin_agent`，用户列表里带「机器账号」标记）没有可失窃的第二因子，不适用强制开启，也不受它拦截。
- 取值只认这三个，写错启动失败。

`REBORN_SECURITY_MFA_ISSUER` 是动态口令在验证器 App 里显示的名称，缺省 `Reborn`。它只影响之后新绑定的条目，已经绑定的不变。

通行密钥要两项都设置才启用：

- `REBORN_SECURITY_MFA_RP_ID`：站点域名，不带协议与端口，如 `ops.example.com`。通行密钥与它绑定：改了之后已登记的通行密钥全部失效，用户要用动态口令或恢复码登录后重新登记。
- `REBORN_SECURITY_MFA_RP_ORIGINS`：浏览器地址栏里的页面来源（协议 + 主机 + 非缺省端口），逗号分隔，如 `https://ops.example.com`。除 `localhost` 外必须是 https，主机必须等于 `REBORN_SECURITY_MFA_RP_ID` 或是它的子域，否则启动失败。经反向代理访问时填用户实际访问的地址，不是 core 的监听地址。
- 没有设置时个人设置里的「通行密钥」不可添加，动态口令不受影响。

其它要知道的：

- 动态口令的密钥用凭据加密主密钥（`REBORN_NOTIFY_MASTER_KEY`）加密保存。没有配置主密钥时不能绑定动态口令；主密钥丢失或换成不相干的值后，已绑定的动态口令无法校验，用户只能用恢复码或通行密钥登录，或由管理员重置。
- 动态口令按时间计算，允许前后各 30 秒的偏差：core 所在主机的时钟要准（NTP）。
- 用户丢了验证器且没有恢复码时，由有「重置二次验证」权限的管理员在用户管理里重置；重置会同时吊销该用户的刷新令牌，已经打开的页面最长在访问令牌有效期（`security.jwt.access_ttl`，缺省 15 分钟）之后要求重新登录；要立即失效，同时重置密码。超级管理员的二次验证只能由另一个超级管理员重置，所以设成 `admin` / `all` 之前，至少保证有两个超级管理员，或把恢复码保存好。
- 登录第二步没有通过记在登录日志里，结果为「二次验证未通过」；同一次登录的第二步须在 5 分钟内完成、至多试五次；同一账号 15 分钟内累计失败 5 次，之后 15 分钟内该账号的二次验证一律返回 429（管理员重置二次验证会解除）。

各部署怎么设置：

| 部署 | 设置方式 |
|---|---|
| 直接运行二进制、本地开发 | 环境变量，或 core 配置文件的 `security.mfa`（`require`、`issuer`、`rp_id`、`rp_origins`） |
| compose | 写进 `.env`（模板里有注释掉的示例） |
| 二进制安装脚本 | 写进 `reborn.env` 并重启 core |
| Helm | `security.mfa.require` / `issuer` / `rpId` / `rpOrigins` |

### REBORN_DATA_SCHEMA_CHECK {#schema-check}

core 启动时把数据库的迁移版本与程序内嵌迁移的最高版本比对（只有 core 内嵌迁移脚本，其它服务不查）。

- `off`：不查。
- `warn`（缺省，留空也按它）：只打一行日志（up to date / behind / dirty / 数据库比程序新），照常启动；`/healthz` 在不一致时多一行 `schema: …`，仍返回 200。
- `strict`：数据库落后或处于 dirty 状态时拒绝启动，并提示执行迁移。数据库比程序新不拦，滚动发布时旧实例要能共存。读不到版本表（权限、超时）只告警不拦。
- 其它取值是配置错误，启动失败。

compose 在 `compose/.env`、二进制在 `reborn.env` 里设置即可生效；三种安装脚本的顺序本身都保证 core 在迁移成功之后才启动。Helm 用 `security.schemaCheck` 设置。

核对结果也显示在「系统管理 → 系统状态」的「版本信息」里（各种结果的含义见 [升级](upgrade.md) 第 6 节）；设成 `off` 时那里显示「未知」。

### 审计数据保留期 {#audit-retention}

没有环境变量，改 core 配置文件的 `data.audit_retention`。整段不写时各项取下表的缺省值。

| 键 | 缺省 | 管的数据 |
|---|---|---|
| `operation_log` | 180 天 | 操作日志 |
| `login_log` | 180 天 | 登录日志 |
| `config_change` | 365 天 | 审计中心的变更记录（所有模块：用户与角色、资源模型、插件、值班、代码平台账号绑定等） |

取值是时长（如 `15552000s`）。`0s` 表示永久保留、不清理；非零值不得小于 1 天，否则启动失败。过期数据由 core 后台每小时清理一次，删除后不可恢复，缩短保留期前先确认备份。

资源实例变更历史与容器操作审计的保留期不在这里：分别是 cmdb 的 `sync.maintenance.history_retention` 与 k8s 的 `plane.audit_retention`。各服务的保留期汇总见第 10 节。

### 成本管理的账单拉取 {#cost-bills}

没有专有的环境变量，也不需要部署新的服务：账单由 core 的后台任务按天拉取。有两点依赖：

- 出站访问：接口拉取的账单账号要求 core 能访问云厂商的账单接口，阿里云 `business.aliyuncs.com`、腾讯云 `billing.tencentcloudapi.com`、AWS `ce.us-east-1.amazonaws.com`、华为云 `bss.myhuaweicloud.com`（HTTPS，443 端口）。出不了公网的环境只能用「文件导入」账号上传账单文件。
- 凭据加密：账单账号的密钥用 `REBORN_NOTIFY_MASTER_KEY`（见第 2 节）加密保存。主密钥为空时不能新建接口拉取的账号，已有账号也无法拉取；文件导入账号不受影响。

账单明细（按资源、按天的行，表 `cost_line`）按计费日按月分区，当月与未来两个月的分区由 core 后台每小时预建。保留期在 core 配置文件的 `cost.line_retention`，没有环境变量；不配置或 `0s` 表示永久保留，非零值不得小于 93 天（`8035200s`），否则启动失败。超过保留期的整月分区由后台每小时整个删除：按天汇总与报表不受影响，只有资源成本页、导出与按资源下钻查不到被删月份的明细；已锁定的账期不豁免。

### 帮助文档同步进知识库 {#help-sync}

前端构建时会生成一份内置帮助文档的清单（`/help-kb/manifest.json`）。core 的后台任务 `knowledge-help-sync`（`knowledge` 分组）定时从 `REBORN_KNOWLEDGE_HELP_SYNC_BASE_URL` 指向的前端站点读这份清单，按内容摘要对账，把帮助文档同步进每种语言一个的只读知识空间，用户侧的表现见 内置帮助文档（见安装包内的 `deploy/guide/knowledge-overview.md`）。

- 地址填 core 能访问到的前端内网地址，只接受 `http://` 或 `https://`，不能带账号或查询参数，写错启动失败。请求不跟随重定向，也不走代理环境变量。
- compose 缺省 `http://frontend:8080`，在 `.env` 里写 `REBORN_KNOWLEDGE_HELP_SYNC_BASE_URL=`（留空）关闭。Helm 缺省集群内的前端 Service，`features.knowledgeHelpSync.enabled=false` 关闭，`features.knowledgeHelpSync.baseUrl` 改地址。二进制部署缺省不同步，在 `/etc/reborn/reborn.env` 里填 `http://127.0.0.1:<nginx 监听的端口>` 后重启 core。
- 周期缺省 10 分钟（`knowledge.help_sync.interval`，下限 1 分钟），单次请求超时 10 秒（`knowledge.help_sync.timeout`），这两项只能在配置文件里改。
- 首次同步写入全部文档，之后只写有变化的。一轮最多写 50 篇，没写完时立即接着下一轮。多实例时同一时刻只有一个实例执行。
- 读不到清单或清单不合法时保持知识库现状，下一轮重试，不会删除已同步的内容。单篇文档的摘要对不上或超过大小上限时只跳过这一篇；下载失败则中止本轮，下一轮重试。
- 关闭后已同步的空间和文档保留不动，只是不再更新。

## 4. k8s（容器平台数据面） {#k8s}

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_K8S_INTERNAL_KEY` | 空 | 是 | 与 core 相同的那一把 | 传入（必填） |
| `REBORN_SERVER_HTTP_ADVERTISE_ADDR` | 空 = `http://<主机名>:8060` | 否 | core 回连本实例的地址。主机名解析不了时要显式填；多实例时每个实例填自己的。二进制安装写在 `k8s.env` 里 | 固定 `http://k8s:8060` |

## 5. ai（AI 数据面） {#ai}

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

## 6. monitor 与 job {#monitor-job}

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_BUS_USER_MONITOR` / `REBORN_BUS_PASSWORD_MONITOR` | 空 | NATS 开认证时是 | monitor 的 NATS 用户与口令 | 用户固定 `monitor`，口令取 `NATS_PASSWORD_MONITOR` |
| `REBORN_BUS_USER_JOB` / `REBORN_BUS_PASSWORD_JOB` | 空 | NATS 开认证时是 | job 的 NATS 用户与口令 | 用户固定 `job`，口令取 `NATS_PASSWORD_JOB` |

作业执行节点（job 的 `runner` 角色，单独部署，`agent-install.sh job-runner` 生成）：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_RUNNER_ENGINE_URL` | 空 | 是 | 引擎的节点接入地址（引擎的 8051 端口） |
| `REBORN_RUNNER_TOKEN` | 空 | 是 | 节点接入令牌，格式 `<节点 ID>.<密钥>` |
| `REBORN_RUNNER_WORK_DIR` | 空 | 是 | 工作目录。SSH 口令会短暂落在里面，建议 tmpfs；一个目录只给一个节点进程用。`agent-install.sh` 缺省给 `/dev/shm/reborn-job` |

## 7. cicd（持续交付） {#cicd}

引擎（`engine` 角色；compose 的 `cicd` profile、二进制的 `--with-cicd`、Helm 的 `cicd.enabled`）：

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_SERVER_INTERNAL_KEY` | 空 | 用调试终端时是 | 与 core 的 `REBORN_CICD_INTERNAL_KEY` 同一个值，至少 32 字节，按指纹核对。空 = 调试终端停用。二进制安装写在 `cicd.env` 里 | 取 `REBORN_CICD_INTERNAL_KEY` |
| `REBORN_SERVER_ADVERTISE_ADDR` | 空 = `http://<主机名>:<监听端口>` | 否 | core 回连本实例的地址（调试终端用）。主机名解析不了时要显式填；多实例时每个实例填自己的。二进制安装在 `cicd.env` 里写 `http://127.0.0.1:8080` | 固定 `http://cicd:8080` |
| `REBORN_SERVER_HTTP_ADDR` | `0.0.0.0:8080` | 否 | 监听地址（只有 `/healthz` 与 `/metrics`）。引擎与执行节点同机运行时给其中一个换端口，安装脚本给执行节点写 `127.0.0.1:8082` | 未传入 |
| `REBORN_CICD_CACHE_DIR` | `/tmp/reborn-cicd-cache` | 否 | 依赖缓存与制品的本地目录（配置 `engine.cache.driver: local` 时使用）。要放在持久化的盘上；二进制安装在 `cicd.env` 里写 `/var/lib/reborn/cicd/cache` | 固定 `/app/cache`（卷 `cicdcache`） |
| `REBORN_ENGINE_CACHE_S3_ENDPOINT` / `_REGION` / `_BUCKET` / `_ACCESS_KEY` / `_SECRET_KEY` | 空 | S3 缓存驱动时是 | 多实例时把缓存放到 S3 兼容对象存储；驱动本身要在配置文件里改成 `s3` | 可选传入 |
| `REBORN_BUS_USER_CICD` / `REBORN_BUS_PASSWORD_CICD` | 空 | NATS 开认证时是 | cicd 的 NATS 用户与口令 | 用户固定 `cicd`，口令取 `NATS_PASSWORD_CICD` |

执行节点（`runner` 角色，单独部署，`agent-install.sh cicd-runner` 生成）：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_CICD_RUNNER_ENGINE_URL` | 空 | 是 | 引擎的节点接入地址（引擎的 8081 端口） |
| `REBORN_CICD_RUNNER_TOKEN` | 空 | 是 | 节点接入令牌，格式 `<节点 ID>.<密钥>` |
| `REBORN_CICD_RUNNER_WORK_DIR` | 空 | 是 | 工作目录（克隆代码、构建产物）。`agent-install.sh` 缺省给 `/var/lib/reborn/cicd-runner` |
| `REBORN_CICD_RUNNER_EXECUTOR` | `docker` | 否 | 执行器：`docker`（每个作业在本机容器里跑）或 `kubernetes`（节点跑在集群内，每个作业一个 Pod） |
| `REBORN_CICD_RUNNER_K8S_NAMESPACE` | 空 = ServiceAccount 所在的命名空间 | 否 | `kubernetes` 执行器创建作业 Pod 的命名空间 |
| `REBORN_CICD_RUNNER_K8S_KUBECONFIG` | 空 = 集群内模式 | 否 | `kubernetes` 执行器用的 kubeconfig |

### telemetry（日志链路数据面） {#telemetry}

可选组件（compose 的 `telemetry` profile、二进制的 `--with-telemetry`、Helm 的 `telemetry.enabled`），缺省不部署，说明见 components.md（见安装包内的 `deploy/docs/components.md`） 第 8 节。它没有自己专有的环境变量，只读下面三个，都与别的服务共用：

| 变量 | 缺省 | 必填 | 作用 | compose |
|---|---|---|---|---|
| `REBORN_TELEMETRY_INTERNAL_KEY` | 空 | 是 | 与 core 的同名变量是同一个值，至少 32 字节，按指纹核对。空或不足 32 字节时服务照常启动，但拒绝全部请求（日志里有 `server.internal_key is missing`）。轮换时两边同时写成 `新,旧`（逗号分隔） | 可选传入 |
| `REBORN_DATA_DATABASE_SOURCE` | 空 | 是 | 见第 2 节。它只读数据源、范围规则等配置表，只写数据源探活结果；生产环境可以单独给它换成 `telemetry_plane_role` 的成员账号 | 同其它服务 |
| `REBORN_NOTIFY_MASTER_KEY` | 空 | 是 | 见第 2 节。数据源的凭据由 core 加密保存，它用主密钥解开后连接后端 | 同其它服务 |

它不接事件总线。监听地址（缺省 `0.0.0.0:8090`）、出站地址策略 `outbound` 等只能在配置文件里改，见第 10 节。

### provision（资源编排） {#provision}

可选组件，部署办法见 components.md（见安装包内的 `deploy/docs/components.md`） 第 9 节。一个二进制两种角色。

执行引擎（`engine` 角色）读下面三个，前两个与别的服务共用：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_DATA_DATABASE_SOURCE` | 空 | 是 | 见第 2 节。生产环境可以单独给它换成 `provision_engine_role` 的成员账号。必须直连 PostgreSQL；数据库要先迁移到最新（这一版的引擎要求至少 0200） |
| `REBORN_NOTIFY_MASTER_KEY` | 空 | 是 | 见第 2 节。云账号凭据、敏感变量、状态文件都用它加密；没有它引擎不启动 |
| `REBORN_PROVISION_INTERNAL_KEY` | 空 | 否 | core 调用引擎内部接口（变量的实时候选项、状态的导出与迁入）时身份头的签名密钥，至少 32 字节，与 core 读同一个变量、同一个值。空 = 这几个内部接口停用，其余功能不受影响。启用引擎时由安装脚本（compose 的 `.env`、二进制的 `/etc/reborn/reborn.env`）或 Chart（Secret）自动生成，升级时沿用；轮换时两边同时写成 `新,旧`（逗号分隔）。这些接口挂在 8100 监听上，只有签名认证、没有传输加密，见 components.md（见安装包内的 `deploy/docs/components.md`） 第 9 节 |

执行节点协议端口（8101，上面传输节点令牌、云凭据明文与状态文件）怎么监听，三个可选项：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_SERVER_RUNNER_ADDR` | `0.0.0.0:8101` | 否 | 监听地址。二进制部署的安装脚本写成 `127.0.0.1:8101`（只给本机的节点用）；compose 容器里保持缺省，由 `ports` 决定发布到宿主机的哪里 |
| `REBORN_SERVER_RUNNER_CERT_FILE` | 空 | 否 | TLS 证书（PEM）的路径，与下一项成对。配了就以 TLS 监听 |
| `REBORN_SERVER_RUNNER_KEY_FILE` | 空 | 否 | TLS 私钥（PEM）的路径。没有证书时是明文监听（镜像 / 安装包里的配置写了 `allow_plaintext: true`），所以只应开放在本机或可信网络内 |

执行节点（`runner` 角色，单独部署；`scripts/agent-install.sh provision-runner` 会把下面这些写进 `/etc/reborn/provision-runner.env`）：

| 变量 | 缺省 | 必填 | 作用 |
|---|---|---|---|
| `REBORN_PROVISION_RUNNER_ENGINE_URL` | 空 | 是 | 执行引擎的节点协议地址，如 `https://provision-engine.example.com:8101`。用 `http://` 连非本机地址时节点照常启动，但会在日志里告警：接入令牌、云凭据与状态文件都走这条连接 |
| `REBORN_PROVISION_RUNNER_TOKEN` | 空 | 是 | 接入令牌（`<节点 ID>.<密钥>`），在界面的「资源编排 → 执行节点」登记或重置节点时得到 |
| `REBORN_PROVISION_RUNNER_WORKDIR` | 空 | 是 | 工作目录。执行期间里面有云凭据与状态文件，建议 tmpfs；一个目录只给一个节点进程用 |
| `REBORN_PROVISION_RUNNER_CONTAINER_IMAGE` | 空 | 容器方式必填 | 执行镜像，必须按摘要固定：`名字@sha256:…`。官方镜像是 `ghcr.io/lanyulei/reborn/provision-executor:<版本>`（内含 OpenTofu 与 provider），安装脚本会把它拉到本机并解析出摘要 |
| `REBORN_PROVISION_RUNNER_PROXY_LISTEN` | 空 | 容器方式必填 | 状态转发口监听的本机 IP，执行容器要能访问到它。通常是容器网桥的网关地址（docker 的 docker0 是 `172.17.0.1`），安装脚本自动取 |
| `REBORN_PROVISION_RUNNER_PROXY_ADVERTISE` | 同上一项 | 否 | 执行容器里访问转发口用的主机名或 IP。上一项是 `0.0.0.0` 一类的未指定地址时必填 |
| `REBORN_PROVISION_RUNNER_PROVIDER_MIRROR` | 空 | 否 | 执行器眼里的 provider 文件系统镜像目录。官方执行镜像里是 `/opt/reborn/provider-mirror`：设置后只从它安装 provider，不访问外网 |
| `REBORN_PROVISION_RUNNER_CONTAINER_RUNTIME` | `docker` | 否 | 容器运行时的命令（`docker` / `podman` / `nerdctl`），要在节点的 `PATH` 里 |
| `REBORN_PROVISION_RUNNER_CONTAINER_NETWORK` | `bridge` | 否 | 执行容器的网络，要能访问云接口与上面的转发口地址 |
| `REBORN_PROVISION_RUNNER_CONTAINER_MEMORY` | `2g` | 否 | 执行容器的内存上限 |
| `REBORN_PROVISION_RUNNER_CA_FILE` | 系统根证书 | 否 | 校验引擎 TLS 证书的 CA 文件（PEM）。引擎用私有 CA 签发证书时填 |
| `REBORN_SERVER_HTTP_ADDR` | `0.0.0.0:8100` | 否 | 节点自己也有一个只有 `/healthz`、`/livez`、`/metrics` 的监听。节点与引擎装在同一台机器时两种角色都会监听 8100，安装脚本给节点写的是 `127.0.0.1:8102` |

执行镜像与 provider（离线环境）：

- 节点不在运行时下载 OpenTofu 与 provider，两者都在执行镜像里。镜像由 `scripts/build-images.sh --only provision-executor` 构建（发布流水线也调它）：OpenTofu 按版本号与 SHA256 下载（`Dockerfile.provision-executor` 顶部的构建参数），provider 按 `docker/provision-executor/.terraform.lock.hcl` 下载并核对校验和，放进镜像的 `/opt/reborn/provider-mirror`。构建机要能访问 GitHub 与 `registry.opentofu.org`（后者只用来查询 provider 的下载地址与校验和）；下载支持断点续传。
- 缺省带的是阿里云（`registry.opentofu.org/aliyun/alicloud`）与腾讯云（`registry.opentofu.org/tencentcloudstack/tencentcloud`）两个 provider 的当前版本。看一个镜像里带了什么：`docker run --rm --entrypoint cat <镜像> /opt/reborn/provider-mirror/PROVIDERS.txt`。模板的「允许的 provider」只能填镜像里有的，否则执行时 `tofu init` 失败。
- 要加别的 provider 或换版本：改 `docker/provision-executor/providers.tf`，在同目录用 OpenTofu 重新生成锁文件（`rm .terraform.lock.hcl && tofu init`，它会经注册中心的签名核对 provider）并把两份文件一起提交；重建镜像，然后在各节点机器上重跑 `agent-install.sh provision-runner` 换成新的摘要。升级 OpenTofu：改 `TOFU_VERSION` 与两个 `TOFU_SHA256_*`（取自 OpenTofu 发布页的 `SHA256SUMS`）。
- 内网环境：把发布的执行镜像同步到私有仓库（`docker pull` + `docker tag` + `docker push`），装节点时 `--executor-image <私有仓库>/provision-executor:<版本>`。节点机器不能访问任何镜像仓库时，在能访问的机器上 `docker save`，拷到节点机器 `docker load`，再 `--executor-image '名字@sha256:…'`。

并发数、收尾宽限、单次运行内对云接口的并发度等其余选项没有环境变量，在配置文件里改，见第 10 节。

## 8. 容器平台 Agent {#k8s-agent}

`k8s/cmd/agent`，变量由程序直接读取，没有配置文件。除注册令牌只能走环境变量外，其余各项也可以用对应的命令行参数给（`--server-url`、`--kubeconfig`、`--state-dir`、`--namespace`、`--ca-file`、`--insecure-skip-verify`）。
`agent-install.sh k8s-agent` 生成的是中继模式（Agent 跑在集群外的转发节点上，用 kubeconfig 连目标集群）；集群内模式用平台生成的安装命令。

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_SERVER_URL` | 空 | 数据面隧道入口地址 |
| `REBORN_REGISTER_TOKEN` | 空 | 注册令牌 |
| `REBORN_KUBECONFIG` | 空 = 集群内模式 | 中继模式下目标集群的 kubeconfig |
| `REBORN_STATE_DIR` | 空 | 中继模式下保存 Agent 令牌的目录（中继模式必填） |
| `REBORN_NAMESPACE` | `reborn-system` | 集群内模式下保存 Agent 令牌 Secret 的命名空间 |
| `REBORN_CA_FILE` | 空 = 系统根证书 | 校验隧道入口的 CA |
| `REBORN_INSECURE_SKIP_VERIFY` | 空 | `true` = 不校验隧道入口证书，只用于开发 |

## 9. 部署脚本专用 {#deploy-scripts}

### compose（`deploy/compose/.env`） {#compose}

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
| `COMPOSE_PROFILES` | 空 | 打开的可选组件，逗号分隔：`cicd`（持续交付引擎）、`telemetry`（日志链路数据面）、`observability`（Prometheus） |
| `REBORN_IMAGE_PREFIX` | `ghcr.io/lanyulei/reborn` | 镜像名前缀。拉取时是镜像仓库里的名字（拉不到 ghcr.io 时换成镜像站 / 自己的仓库）；从源码构建时是本地镜像的名字 |
| `REBORN_VERSION` | `latest`（部署包安装时自动填包的版本） | 镜像版本号；生产请写固定版本 |
| `GOPROXY` | `https://proxy.golang.org,direct` | 构建时的 Go 模块代理 |
| `NPM_REGISTRY` | `https://registry.npmjs.org` | 构建时的 npm 源 |
| `ALPINE_MIRROR` | 空 | 构建时的 apk 镜像站主机名 |
| `BUILD_HTTP_PROXY`、`BUILD_HTTPS_PROXY`、`BUILD_NO_PROXY` | 空 | 构建时的 HTTP 代理，不进镜像、不影响运行 |
| `GO_IMAGE`、`RUNTIME_IMAGE`、`NODE_IMAGE`、`NGINX_IMAGE`、`POSTGRES_IMAGE`、`NATS_IMAGE` | 见模板 | 基础镜像，走私有仓库或镜像站时改 |
| `TZ` | `Asia/Shanghai` | 容器时区，也是数据库会话时区 |
| `POSTGRES_MAX_CONNECTIONS` | `200` | PostgreSQL 最大连接数。七个服务各一个实例时最多约占 165 条：连接池上限合计 128（notify 32，其余各 16）、每实例 1 条心跳连接、选主锁的专用连接约 20 条，另留 10 条给迁移与人工连接；打开 cicd 后约 185 条，再打开 telemetry 约 200 条（两个都开时请调到 220 以上）。每多一个实例再加 17 条（notify 33 条），要多实例部署先把它调大 |
| `POSTGRES_SHARED_BUFFERS` | `256MB` | PostgreSQL 共享缓冲区 |
| `PROMETHEUS_PORT`、`PROMETHEUS_RETENTION`、`PROMETHEUS_IMAGE` | `9090`、`15d`、`prom/prometheus:v3.16.0` | 可选的自监控（profile `observability`）：端口只绑定宿主机的回环地址，数据保留 15 天；打开后脚本同时补上 `REBORN_MONITOR_SELF_DATASOURCE_URL`（内置自监控数据源，见上表） |
| `REBORN_JOB_RUNNER_BIND`、`REBORN_JOB_RUNNER_PORT` | `127.0.0.1`、`8051` | 作业引擎的执行节点协议端口发布在宿主机的哪里。缺省只在回环地址上，给同机的执行节点用（`agent-install.sh job-runner --engine-url http://127.0.0.1:8051`）；节点在别的机器上时改 BIND 并给引擎配 TLS |
| `REBORN_CICD_RUNNER_BIND`、`REBORN_CICD_RUNNER_PORT` | `127.0.0.1`、`8081` | 持续交付引擎的执行节点协议端口，口径同上（`agent-install.sh cicd-runner --engine-url http://127.0.0.1:8081`） |

首次运行 `install.sh compose` 生成 `.env` 时，下面这些非密钥项可以在命令前用环境变量带入（之后直接改 `.env`）：
`REBORN_HTTP_PORT`、`REBORN_HTTP_BIND`、`REBORN_IMAGE_PREFIX`、`REBORN_VERSION`、`COMPOSE_PROFILES`、`GOPROXY`、`NPM_REGISTRY`、`ALPINE_MIRROR`、`BUILD_HTTP_PROXY`、`BUILD_HTTPS_PROXY`、`BUILD_NO_PROXY`、六个基础镜像变量、`TZ`。

脚本开关（运行脚本时在命令前设置，不写进 `.env`）：

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_PROJECT` | `reborn` | compose 项目名。同机另起一套时换名字，数据卷随项目名隔离 |
| `REBORN_ENV_FILE` | `deploy/compose/.env` | env 文件路径 |
| `REBORN_PULL` / `REBORN_BUILD` | 都不设 | `REBORN_PULL=1` 拉取发布好的镜像；`REBORN_BUILD=1` 从源码构建（缺源码自动克隆）。都不设时本机有两份源码就构建，否则拉取 |
| `REBORN_WAIT` | `300` | 等待服务健康的秒数，超时后脚本打印没就绪的服务与它最近的日志并失败 |
| `REBORN_BACKEND_DIR`、`REBORN_FRONTEND_DIR` | 自动查找 | 源码目录。缺省：前端取 `deploy/` 的上一级，后端在各级上层目录里找 `reborn-backend` / `backend`，最后看 `deploy/.src/` |
| `REBORN_REF` | 部署包的版本标签，否则缺省分支 | 自动克隆源码时检出的分支 / 标签 |
| `REBORN_BACKEND_REPO`、`REBORN_FRONTEND_REPO` | GitHub 上的两个仓库 | 自动克隆的来源（fork、镜像站） |
| `REBORN_RELEASE_BASE` | `https://github.com/lanyulei/reborn-frontend/releases` | 下载安装包 / 解析最新版本的发布页（代理、镜像站、fork） |
| `REBORN_CHART` | `oci://ghcr.io/lanyulei/charts/reborn` | `helm-install.sh --oci` 用的 Chart 地址 |
| `REBORN_NO_FETCH` | `0` | `1` = 缺源码时直接报错，不自动克隆 |
| `BACKUP_INCLUDE_ENV` | `1` | `0` = `compose-backup.sh` 不把 `.env` 复制进备份目录 |
| `RESTORE_BUILD` | `0` | `1` = `compose-restore.sh` 先准备镜像（拉取或构建，规则同 `REBORN_PULL` / `REBORN_BUILD`） |
| `REBORN_HOME` | `./reborn-deploy` | 只对 `get.sh` 有效：部署包解到哪里 |
| `REBORN_VERSION` | 最新发布 | `get.sh` 下载哪个版本的部署包；首次生成 `.env` 时也会写进去。升级用脚本的 `--version` |
| `REBORN_AGENT_TOKEN` | 空 | `agent-install.sh` 的令牌，代替 `--token`（不留在 shell 历史里） |

### 二进制 {#binary}

| 变量 | 缺省 | 作用 |
|---|---|---|
| `REBORN_PREFIX` | `/opt/reborn` | 安装目录（等价于 `--prefix`） |
| `REBORN_WAIT` | `300` | 每个服务等 `/healthz` 就绪的秒数 |
| `BACKUP_INCLUDE_ENV` | `1` | `0` = `binary-backup.sh` 不复制 `/etc/reborn` |

本地开发专用：`DEV_PG_PASSWORD`、`DEV_PG_PORT`、`DEV_NATS_PORT`、`DEV_NATS_HTTP_PORT`（`backend/deploy/docker-compose.dev.yml` 的口令与端口），
`SERVICES`（`make dev-run` 起哪些服务），`TEST_DATABASE_SOURCE`（集成测试库，缺省由开发库 DSN 把库名换成 `reborn_test` 得到）。

## 10. 只能在配置文件里改的项 {#file-only}

镜像与安装包里带的是仓库里的 `configs/config.yaml`，也就是开发配置。上生产前请留意下面几项，它们没有环境变量（具体建议见 production.md（见安装包内的 `deploy/docs/production.md`））：

- 出站地址策略 `outbound`（core、notify、cmdb、monitor、k8s、ai、telemetry 各有一段）：开发配置把 `allow_private` 与 `allow_loopback` 都打开了。
- job 的 `server.runner.allow_plaintext`、cicd 的 `server.runner.allow_plaintext`、k8s 的 `server.tunnel.allow_plaintext`：开发配置允许明文，生产应配证书。
- 上传文件的存储驱动 `data.upload.driver`（`local` / `s3`）及 S3 的 endpoint、bucket；cicd 的 `engine.cache.driver`（`local` / `s3`，留空 = 关闭依赖缓存）。每个上传文件记录自己的驱动，切换后旧文件仍按原驱动读取：切到 `s3` 后本地上传目录要保留，切回 `local` 后 S3 配置也要保留。
- 模型接入点与模型名（`ai/configs/config.yaml` 的 `llm`）、各类超时、保留期、并发数。

### 改法 {#file-only-edit}

| 部署 | 做法 |
|---|---|
| Helm | 各服务的 `configOverride`，整份替换镜像里的配置文件 |
| compose | 加一个覆盖文件，把改好的配置挂到容器的 `/app/configs/config.yaml` |
| 二进制 | 改 `/opt/reborn/current/configs/<服务>/config.yaml`。升级会换成新包里的文件，升级后要重新改一遍，或改源码后重新打包 |

配置文件里的时长一律写成秒（如 `900s`、`15552000s`），不支持 `15m`、`180d` 这类简写。改完重启对应的服务。

### 数据保留期一览 {#retention}

过期数据由各服务后台定期清理，删除后不可恢复。缩短保留期之前先确认备份。

| 服务 | 配置键 | 缺省 | 管的数据 | 永久保留 |
|---|---|---|---|---|
| core | `data.audit_retention.operation_log` | 180 天 | 操作日志 | `0s` |
| core | `data.audit_retention.login_log` | 180 天 | 登录日志 | `0s` |
| core | `data.audit_retention.config_change` | 365 天 | 审计中心的变更记录（所有模块） | `0s` |
| core | `knowledge.search_log_retention` | 90 天 | 知识库检索日志 | — |
| core | `knowledge.ingest_job_retention` | 30 天 | 已结束的知识库文件导入任务 | `0s` |
| core | `oncall.deleted_schedule_shift_retention` | 30 天 | 已删除值班表的班次 | `0s` |
| core | `cost.line_retention` | 永久 | 成本管理的账单明细（按资源、按天的行；按天汇总与报表不受影响） | `0s` |
| cmdb | `sync.maintenance.history_retention` | 365 天 | 资源实例变更历史 | `0s` |
| cmdb | `sync.maintenance.run_retention` | 180 天 | 同步任务与运行记录（每个采集源最近一次运行始终保留） | `0s` |
| k8s | `plane.audit_retention` | 180 天 | 容器操作审计与终端会话记录 | `0s` |
| job | `engine.log_retention` | 90 天 | 已结束执行的日志 | `0s` |
| provision | `engine.log_retention` | 90 天 | 资源编排已结束运行的日志与资源进度（状态版本不随它清理，永久保留） | `0s` |
| provision | `engine.audit_retention` | 90 天 | 资源编排从云厂商拉取、已有结论的操作审计事件 | — |
| monitor | `engine.maintenance.alert_retention` | 180 天 | 非活跃告警及其通知记录 | `0s` |
| monitor | `engine.maintenance.eval_record_retention` | 7 天 | 规则的判定记录 | — |
| notify | `pipeline.maintenance.retention.event` / `dispatch` / `dlq` | 各 180 天 | 通知事件、发送任务、死信 | — |
| notify | `pipeline.maintenance.retention.delivery_log` | 90 天 | 投递日志 | — |

「—」表示配置文件里没有写明永久保留的写法，不要填 `0s`。

### 其它常用项 {#misc}

| 服务 | 配置键 | 缺省 | 作用 |
|---|---|---|---|
| core | `security.jwt.access_ttl` / `refresh_ttl` | `900s` / `604800s` | 访问令牌与刷新令牌的有效期（15 分钟 / 7 天） |
| core | `security.jwt.issuer` | `reborn` | 令牌签发方标识。改它会让已签发的全部令牌立即失效，用户重新登录 |
| core | `k8s.agent.server_url` / `k8s.agent.image` | 空 | 容器平台 Agent 隧道入口的对外地址（所有集群都要能访问到）与 Agent 镜像 |
| core | `k8s.kubeconfig.server_url` / `max_ttl` | 空 / `604800s` | 写进限时 kubeconfig 的平台对外地址（留空由前端按当前站点地址拼接）；限时 kubeconfig 的最长有效期，上限 7 天。集群终端也用 `server_url` 作为集群访问平台的地址：留空时只有单独填了「平台访问地址」的集群能用集群终端。http 与 https 都可以；http 时终端的会话凭据在工具容器组与平台之间明文传输，生产环境建议 https |
| core | `k8s.kubeconfig.ca_cert` | 空 | 平台对外地址的 CA 证书（PEM）。平台用内部 CA 签发的证书时填写，会写进限时 kubeconfig 和集群终端的 kubeconfig；公共 CA 签发的证书不用填 |
| core | `k8s.shell.image` | 空 = `ghcr.io/lanyulei/reborn/k8s-shell:latest` | 集群终端的工具镜像（`build-images.sh` 会构建，镜像名 `<prefix>/k8s-shell`）。集群拉不到官方镜像时，把它同步到内网仓库后填在这里；也可以在「编辑集群」里按集群单独指定 |
| core | `k8s.allowed_origins` | `["localhost:8000"]` | Web 终端 WebSocket 额外允许的 Origin 主机（同源始终允许） |
| core | `monitor.ci_match_attrs` | `["ip"]` | 可用于「告警关联资源」的资源属性（字段编码） |
| core | `monitor.engine_notify_roles` | 空 = 全部可用的超级管理员 | 平台自监控通知（数据源持续不可用、规则持续评估失败）的收件角色编码 |
| core | `cmdb.env_strict` | `false` | 环境字典的严格模式：`true` 时资源（新建 / 编辑 / 导入 / 批量编辑）与采集源的「环境」必须是模型管理「环境」页签里启用的项，否则 400 `CMDB_ENV_UNKNOWN`；容器集群不受约束。缺省字典只作候选项。升级时存量的环境标识已回填进字典 |
| cmdb | `sync.scheduler.stale_multiplier` | `3` | 资源连续多少个同步周期没有被同步到即标记为「陈旧」 |
| cmdb | `sync.scheduler.stale_notify_cycles` | `0` | 资源连续多少个同步周期没有被同步到即给负责人发 `cmdb.ci.stale` 通知，之后每满这么多周期再提醒一次；`0` = 不发。小于 `stale_multiplier` 时按 `stale_multiplier` 计 |
| k8s | `plane.workload_guard` | `off` | `enforce` = 非集群管理员经平台创建或更新工作负载时，拒绝特权容器、hostPath 卷、主机网络等危险配置（403） |
| k8s | `plane.max_file_mb` | `100` | 容器文件传输的单次大小上限（MB） |
| k8s | `plane.inspection_interval` / `inspection_disabled` | `86400s` / `false` | 定时巡检间隔；`true` = 只保留手动触发 |
| job | `runner.capacity` | `2` | 一个作业执行节点同时执行的任务数（在节点上的配置文件里改） |
| core | `provision.plan_ttl` | `86400s` | 资源编排：变更计划的有效期，生成后超过它没有执行即过期（10 分钟到 7 天） |
| core | `provision.permit_ttl` | `86400s` | 资源编排：销毁许可的缺省有效期（申请时可另行指定，至多 7 天） |
| core | `provision.cooling` | `1800s` | 资源编排：生产环境整栈销毁批准后的冷静期，须小于 `plan_ttl` |
| core | `provision.run_timeout` | `7200s` | 资源编排：一次运行的最长时限（1 分钟到 24 小时）。模板版本发布时可以自定时限，自定的优先于这一项 |
| core | `provision.blast_count` / `blast_percent` | `5` / `30` | 资源编排：一次销毁或替换的资源超过这么多个，或栈内不少于 10 个资源时超过这个百分比，计划要升级审批 |
| core | `provision.warn_resources` / `max_resources` | `200` / `500` | 资源编排：执行后栈内资源数超过前者给出提示；会新增资源且超过后者则拦截 |
| core | `provision.protected_types` | 内置清单 | 资源编排：任何环境里都受保护的有状态资源类型（销毁或替换需要销毁许可）。内置清单未逐个对照 provider 核实，上线前请校对后覆盖 |
| core | `provision.deletion_guard_attrs` | `deletion_protection`、`delete_protection` | 资源编排：云上删除保护属性的名字。新建有状态资源时这些属性为 false，生产环境拦截，其它环境提示 |
| core | `provision.check_interval` | `3600s` | 资源编排：定时只读核对的间隔（5 分钟到 30 天），每个有资源、没有在途运行的栈距上次核对超过它即由平台提交一次核对；`0s` = 关闭定时核对（审计日志等事件触发的核对不受影响） |
| core | `provision.check_max_queued` | `20` | 资源编排：平台自己发起、仍在排队的核对运行达到这么多时暂不再提交（1 到 1000），免得灌满执行节点的队列 |
| core | `provision.orphan_grace` | `1800s` | 资源编排：审计日志里平台身份创建的资源，在所属运行结束后过了这么久仍不在状态里才记为孤儿资源（1 分钟到 24 小时） |
| core | `provision.require_audit` | `false` | 资源编排：为真时，没有接入操作审计日志的云账号不能用来新建资源栈，它名下的栈也不能提交变更计划（销毁、回滚与只读核对不受限）。缺省关闭，保持升级前的行为 |
| core | `provision.inventory_fallback_off` | `false` | 资源编排：为真时关闭「登记兜底」。缺省开着：云账号没有关联资源管理的云采集源时，平台为它建一个推送型采集源（「资源编排 · 账号名」），执行之后把栈管着的资源清单写进去 |
| core | `provision.provider_sources` | 空 = 不限制 | 资源编排：平台允许的 provider 来源清单，至多 200 项。每一项是来源地址的前缀，如 `registry.opentofu.org/hashicorp/`（整个命名空间）或 `registry.opentofu.org/aliyun/alicloud`（单个 provider）；主机名不分大小写，省略主机名的（`hashicorp/aws`）按 `registry.opentofu.org` 补齐。匹配规则：来源地址与某一项相等，或以「某一项 + `/`」开头。配置后清单之外的 provider 在发布模板版本、重新校验、提交任何运行时被拒绝，已批准的计划在派发时作废。不配置与升级前一致；格式不合法时 core 启动失败。环境变量 `REBORN_PROVISION_PROVIDER_SOURCES`（逗号分隔），Helm 是 `provision.providerSources`。生产环境建议配置，并同时给执行节点配 `runner.provider_mirror`。收紧之前先确认没有存量资源栈在用要移除的 provider，否则这些栈连销毁计划也提交不了 |
| core | `provision.validate_required` | `false` | 资源编排：为真时，新建资源栈、保存配置时换模板版本，只接受执行器校验通过的模板版本（未校验、校验中、不通过的都拒绝）；沿用原版本只改变量的不受影响。缺省关闭，校验结果只作提示 |
| core | `provision.phase3_enabled` | `false` | 资源编排：三期功能（导入与移出资源、迁入状态文件、迁出平台、拆分与合并资源栈）写入口的总开关。关闭时这些接口返回 403，提示功能尚未开启。滚动升级期间保持关闭，core、cmdb、执行引擎、执行节点全部升级完成并执行完迁移后再打开：旧版本的实例不认识这些新的运行类型，提前打开可能让旧实例把迁出后的栈记成已同步。环境变量 `REBORN_PROVISION_PHASE3_ENABLED`，Helm 是 `provision.phase3Enabled` |
| core | `provision.engine_addr` | 空 | 资源编排：执行引擎内部接口的地址（`http(s)://主机:端口`，即引擎的 8100 监听）。空 = 变量的实时候选项、状态的导出与迁入不可用（接口返回 503），其余功能照常。环境变量 `REBORN_PROVISION_ENGINE_ADDR`；启用引擎时由安装脚本或 Chart 填好 |
| core | `provision.internal_key` | 空 | 资源编排：core 与执行引擎之间身份头的签名密钥，至少 32 字节，与引擎的 `server.internal_key` 同一个值。不要写明文：两边都从环境变量 `REBORN_PROVISION_INTERNAL_KEY` 读，启用引擎时由安装脚本或 Chart 自动生成。空 = 上一项的几个功能停用 |
| core | `provision.export_rate_per_hour` | `10` | 资源编排：每个用户每小时至多导出几次资源栈的状态（导出包里有状态明文与敏感值），1 到 1000。超限返回 429；失败的那次也计入 |
| provision | `server.internal_key` | 空 | 资源编排：执行引擎校验 core 身份头的签名密钥，环境变量 `REBORN_PROVISION_INTERNAL_KEY`，见第 7 节 |
| provision | `engine.audit_interval` | `60s` | 资源编排：执行引擎拉取云操作审计日志的周期，只拉开了「接入审计日志」的云账号 |
| core | `provision.taggable_types` | 内置清单 | 资源编排：支持打标签的资源类型。计划里这些类型的资源被新建、修改、替换却没有设置标签即拦截；清单外的类型只在「设了标签却没带栈标签」时拦截。内置清单覆盖阿里云、腾讯云的常见类型，未逐个对照 provider 核实，上线前校对后覆盖 |
| provision | `server.runner.addr` | `0.0.0.0:8101` | 执行引擎面向执行节点的协议监听 |
| provision | `server.runner.cert_file` / `key_file` / `allow_plaintext` | 空 / 空 / `true` | 协议监听的 TLS 证书与私钥。没有证书时 `allow_plaintext` 为真就明文监听（镜像 / 安装包带的是开发配置），为假则启动失败；证书、私钥与监听地址可用环境变量覆盖，见第 7 节 |
| provision | `engine.lease` | `60s` | 运行的租约。执行节点超过它没有上报即判为失联，运行记为结果未知，不会重新派发（下限 10 秒）。多个引擎实例的取值必须一致 |
| provision | `engine.stop_grace` | `300s` | 节点收尾宽限。节点失联后，栈在「运行开始时间 + 运行时限 + 它」之前不允许新的变更；不得小于节点的 `runner.stop_grace` |
| provision | `runner.capacity` | `2` | 一个执行节点同时执行的运行数（在节点上的配置文件里改，下同） |
| provision | `engine.parallelism` | `10` | 单次运行内执行器对云接口的并发度（1 到 64），由平台下发给执行节点。10 是执行器的缺省值（不下发）。同一云账号被限流时调低云账号的并发上限，不要调高它 |
| provision | `runner.executor_path` | 空 = 在 `PATH` 里找 `tofu` | OpenTofu 可执行文件：容器方式下是执行镜像里的路径 |
| provision | `runner.container_runtime` / `container_image` | `docker` / 空 | 容器运行时与执行镜像（内含 OpenTofu 与所需 provider）。镜像必须按摘要固定（`名字@sha256:…`），容器方式必填；两者可用环境变量 `REBORN_PROVISION_RUNNER_CONTAINER_RUNTIME` / `_CONTAINER_IMAGE` 覆盖 |
| provision | `runner.provider_mirror` | 空 | 执行器眼里的 provider 文件系统镜像目录（官方执行镜像里是 `/opt/reborn/provider-mirror`）。设置后只从它安装 provider，不访问外网；环境变量 `REBORN_PROVISION_RUNNER_PROVIDER_MIRROR` |
| provision | `runner.container_network` / `container_memory` / `container_pids_limit` | `bridge` / `2g` / `512` | 执行容器的网络、内存上限、进程数上限。网络要能访问云接口与 `proxy_advertise` |
| provision | `runner.proxy_listen` / `proxy_advertise` | 空 / 同前者 | 状态转发口监听的本机 IP（容器方式必填，通常是容器网桥的网关地址）与容器里访问它用的主机名或 IP。环境变量 `REBORN_PROVISION_RUNNER_PROXY_LISTEN` / `_PROXY_ADVERTISE` |
| provision | `runner.allow_no_container` | `false` | `true` = 不用容器，直接以子进程运行 OpenTofu。仅限开发 |
| provision | `runner.ca_file` | 空 = 系统根证书 | 校验执行引擎 TLS 证书的 CA 文件 |
| provision | `runner.stop_grace` / `drain_timeout` | `300s` / `7200s` | 中止一次运行后等 OpenTofu 收尾的时长；进程停止时等在途运行结束的时长 |
| job | `runner.strict_host_key` | `false` | `false` = 首次连接自动记录主机公钥，之后公钥变化即拒绝；`true` = 只连接 `known_hosts` 里已有公钥的主机 |
| cicd | `runner.capacity` | `2` | 一个交付执行节点同时运行的作业数（在节点上的配置文件里改） |
| cicd | `runner.debug_retention` | `3600s` | 失败作业的工作区保留多久供调试终端使用（docker 执行器）；`0` = 不保留 |
| ai | `llm.max_concurrent_runs` | `8` | 每个 ai 实例同时进行的对话数上限 |
| ai | `complete.daily_prompt_token_budget` / `daily_completion_token_budget` | `500000` / `100000` | 一次性补全每个调用方每日的输入 / 输出 token 预算，全部实例共用；超限返回 429 |
| notify / cmdb | `plugin.enabled` | `false` | 插件运行时。启用时必须配 `trusted_keys`（只加载带有效签名的插件包）与 `cgroup_parent`，否则启动失败 |
