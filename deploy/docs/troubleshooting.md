# 排障

按现象查。各服务的日志：compose `docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml logs --tail 200 <服务>`；
二进制 `journalctl -u reborn@<服务> -n 200`；Helm `kubectl -n reborn logs deploy/reborn-<服务>`。

## 安装与构建

| 现象 | 原因与处理 |
|---|---|
| `拉取镜像失败` | 这个版本还没发布（看 Releases 页），或访问 ghcr.io 不通：在 `.env` 里把 `REBORN_IMAGE_PREFIX` 换成镜像站 / 自己的仓库，或 `REBORN_BUILD=1` 从源码构建 |
| `没有解析出最新版本` / 下载安装包失败 | 项目还没有发布，或 GitHub 不可达。`--version` 指定版本；`REBORN_RELEASE_BASE` 指向代理或镜像；或自己 `build-binaries.sh` 打包后 `--package` |
| `校验失败` | 下载不完整或被篡改；重试，仍失败则换 `REBORN_RELEASE_BASE` 来源 |
| `没有找到后端源码` / 克隆失败 | 从源码构建时两个仓库要在同一父目录（`reborn-backend` 或 `backend`），或 `REBORN_BACKEND_DIR` 指定；自动克隆走 GitHub，不通时 `REBORN_BACKEND_REPO` 指向镜像，或改用发布好的镜像（`REBORN_PULL=1`） |
| 明明想拉镜像却开始编译 | 本机检测到两份源码时缺省从源码构建；加 `REBORN_PULL=1` |
| 构建镜像卡在拉取依赖 | 国内网络设 `GOPROXY=https://goproxy.cn,direct`、`NPM_REGISTRY=https://registry.npmmirror.com`、`ALPINE_MIRROR=mirrors.aliyun.com`（首次生成 `.env` 时用环境变量，之后改 `compose/.env`），或 `BUILD_HTTP_PROXY` |
| `docker compose` 版本太低 | 需要 compose 插件 ≥ 2.20（`docker compose version`），旧的 `docker-compose` v1 不支持 |
| `安装包是 linux amd64 的，这台机器是 linux arm64` | 发布的安装包有 amd64 与 arm64 两种，`--version` 会自动选；手工下载时选对架构，自己打包用 `build-binaries.sh --arch arm64` |
| `.env 缺少必填键` | 对照 `compose/.env.example` 补；安装脚本只自动补文件里连键名都没有的密钥 |
| `build-binaries.sh` 前端构建失败 | 先在 `frontend/` 下 `pnpm install && pnpm run build` 看具体错误；只编后端用 `--skip-frontend` |

## 启动

| 现象 | 原因与处理 |
|---|---|
| 服务起不来，日志有 `master key fingerprint mismatch`（或类似密钥核对失败） | `REBORN_NOTIFY_MASTER_KEY` / `*_INTERNAL_KEY` 与库里 `system_key_check` 登记的不一致：用了别的 env 文件，或恢复备份时没有带回当时的密钥。换回正确的密钥；真丢了见 [backup-restore.md](backup-restore.md) 第 1 节的补救办法 |
| core 日志 `schema behind` / 拒绝启动 | 数据库没迁到程序的版本。重跑安装 / 升级脚本（它们先迁移再起 core）；`REBORN_DATA_SCHEMA_CHECK=strict` 时才会拒绝启动 |
| 迁移报 `dirty` | 见 [upgrade.md](upgrade.md) 第 7 节：修复数据库，`migrate force <失败前的版本>`，重跑 |
| 迁移报 `permission denied to create extension` | 连接账号不能建扩展：管理员先在库上 `CREATE EXTENSION pg_trgm; CREATE EXTENSION btree_gist;`（pgvector：`CREATE EXTENSION vector;`） |
| 数据面日志反复 `connect: connection refused` 到 core | 数据面比 core 先起或 core 没就绪。脚本按顺序起并等健康；手工起时先起 core。分机部署检查 `REBORN_AI_CORE_ADDR` 等地址 |
| `too many connections` | 连接数超了 PostgreSQL 的 `max_connections`。按 [production.md](production.md) 第 2 节的预算调大（compose 改 `POSTGRES_MAX_CONNECTIONS` 后重建 postgres 容器） |
| `SERVER_ROLES` 写错导致启动失败 | 角色名见 [配置参考](configuration.md) 第 2 节；留空等于全部角色 |
| 二进制：`reborn@xxx` 起了又退 | `journalctl -u reborn@xxx`。常见是 `/etc/reborn/reborn.env` 里值带了引号（EnvironmentFile 不要加引号），或工作目录 `/var/lib/reborn/<服务>` 权限不对（属主应为 `reborn`） |
| 二进制：进程写文件报 `read-only file system` | 单元文件 `ProtectSystem=strict`，只能写 `/var/lib/reborn/<服务>`。把目录挪到别处要在 `reborn@<服务>.service.d/` 的 drop-in 里加 `ReadWritePaths=` |

## 访问

| 现象 | 原因与处理 |
|---|---|
| 页面能开，登录后一直 403 | 强制改密：用初始口令登录的账号只能改密码。改完立即恢复。要关闭设 `REBORN_SECURITY_FORCE_PASSWORD_CHANGE=false` |
| 登录后一直被带到个人设置，提示先开启二次验证 | `REBORN_SECURITY_MFA_REQUIRE` 是 `admin` 或 `all` 而账号还没有开启：在安全设置里开启动态口令或通行密钥后立即恢复。要取消设回 `off` 并重启 core |
| 动态口令总是提示不正确 | core 主机或手机的时钟不准（允许前后各 30 秒）；同一个验证码用过一次即失效，等下一个。仍不行由管理员在用户管理里「重置二次验证」 |
| 个人设置里通行密钥不能添加 | 没有设置 `REBORN_SECURITY_MFA_RP_ID` / `REBORN_SECURITY_MFA_RP_ORIGINS`，或页面不是通过 https 访问，或来源与配置的不一致（改了域名、端口） |
| 页面能开，接口 502 | nginx 到 core 不通。compose 看 `core` 容器健康状态；二进制 `curl http://127.0.0.1:8010/healthz`，再看 `/etc/nginx/conf.d/reborn.conf` 的上游端口 |
| AI 对话没有流式输出 / 容器终端连不上 | 中间的反向代理没放开 SSE / WebSocket：`proxy_buffering off`、`proxy_read_timeout` 加大、放行 `Upgrade` 头，见 [production.md](production.md) 第 1 节 |
| 上传报 413 | 反向代理的 `client_max_body_size` 太小 |
| 登录日志里全是代理地址 | 把反向代理地址填进 `REBORN_TRUSTED_PROXIES` |
| 通知里的链接点不开 / webhook 回调不到 | `REBORN_MONITOR_SITE_URL` 没填或填的是内网地址 |
| 系统状态页里某数据面「未就绪」 | 对应服务没起、起了但 `/healthz` 不通，或分机部署地址不对。compose 看 `ps`；二进制 `systemctl status reborn.target` |
| 系统状态页「向量检索未配置」 | 只检查 `REBORN_KNOWLEDGE_EMBEDDING_API_KEY` 是否设置，不探测服务；配了还不行看 core 日志里的向量化请求错误 |
| 容器平台资源接口 503 | `REBORN_K8S_INTERNAL_KEY` 没设或 core 与 k8s 不一致 |
| 持续交付调试终端 409 | core 没配 `REBORN_CICD_ENGINE_ADDR` / `REBORN_CICD_INTERNAL_KEY`，或引擎没装（compose profile `cicd`、二进制 `--with-cicd`、Helm `cicd.enabled`） |
| 日志检索、链路检索页提示「日志链路服务不可用」 / 查询接口 503 `TELEMETRY_PLANE_UNAVAILABLE` | core 没配 `REBORN_TELEMETRY_ADDR`（没有地址 = 未部署，这是缺省状态），或 `REBORN_TELEMETRY_INTERNAL_KEY` 没设、不足 32 字节（core 日志里有 `telemetry.internal_key is missing or shorter than 32 bytes`），或数据面没装（compose profile `telemetry`、二进制 `--with-telemetry`、Helm `telemetry.enabled`）。改完要重启 core |
| 日志链路数据面日志里 `server.internal_key is missing`，查询全部失败 | 数据面自己没拿到 `REBORN_TELEMETRY_INTERNAL_KEY`：手工起 compose 时 `.env` 里要写这一项（脚本会自动补），值与 core 相同 |
| 日志 / 链路查询 400 `TELEMETRY_DATASOURCE_ADDRESS_BLOCKED` | 数据源的后端地址被数据面的出站地址策略拒绝：在它的配置文件 `outbound` 段放行后端所在的网段，见 [production.md](production.md) 第 5 节 |

## 执行节点与 Agent

| 现象 | 原因与处理 |
|---|---|
| 节点日志 `tls: first record does not look like a TLS handshake` 或 `http: server gave HTTP response to HTTPS client` | 一边明文一边 TLS。开发环境引擎 `allow_plaintext: true` 时 `--engine-url` 用 `http://`；生产配证书后两边都 https |
| 节点日志 `x509: certificate signed by unknown authority` | 私有 CA：k8s Agent 用 `--ca-file`，执行节点改配置文件 `runner.ca_file` |
| 节点日志 401 / `token rejected` | 令牌不对或节点被吊销；在平台重新签发并重跑 `agent-install.sh` |
| 节点连不上 8051 / 8081 / 8061 | compose 与 Helm 缺省没有对外发布这几个端口，要自行发布，见 [components.md](components.md) |
| 节点连不上资源编排引擎的 8101 | compose 只把它发布在宿主机回环地址上、二进制只监听回环地址、Helm 只有集群内的 Service：节点在本机时 `--engine-url` 用 `http://127.0.0.1:8101`（Helm 写 Service 名）；在别的机器上要按 [components.md](components.md) 第 9 节开放端口并配 TLS |
| cicd 执行节点 docker 执行器 `permission denied` | `reborn` 用户不在 `docker` 组（装 docker 之后再重跑 `agent-install.sh`），或 `/var/run/docker.sock` 权限 |
| 资源编排节点起不来，日志 `runner: container image must be pinned by digest` | 执行镜像要写成 `名字@sha256:…`：重跑 `agent-install.sh provision-runner`（它会解析并写好），或 `--executor-image` 给出完整的摘要写法 |
| 资源编排节点起不来，日志 `runner: proxy listen must be an IP address` | 脚本没取到容器网桥的网关地址（不是缺省网络、rootless 运行时）：用 `--proxy-listen` 给出一个容器能访问到的本机 IP |
| 资源编排节点在线，但运行失败，日志里有 `permission denied`（docker.sock）或 `executable file not found` | `reborn` 用户用不了容器运行时：docker 要在 `docker` 组（装好 docker 后重跑 `agent-install.sh`），podman / nerdctl 按其 rootless 说明配置 |
| 运行失败，日志里 `Failed to install provider` 或找不到 provider 的版本 | 模板用到的 provider（或版本）不在执行镜像里：按 [configuration.md](configuration.md) 资源编排一节的办法加进 `providers.tf`、重建镜像、重装各节点 |
| 批准含销毁的计划或销毁许可时提示「确认文字不符」 | 这类审批要原样输入资源栈名称 |
| 保存配置时提示「跨栈引用不合法」 | 只能上层引用下层（计算层 → 数据层 / 网络层，数据层 → 网络层），同层与反向不能引用；被引用的栈已经销毁、或输出名不在它当前的输出里也会这样 |
| 计划被拦截，提示资源没有设置标签 | 属于支持打标签的资源类型却没有 `tags`：模板里把 `var.platform_tags` 合并进它的 `tags`；类型清单见 `provision.taggable_types` |
| 作业执行报找不到 `ansible-playbook` | 节点机器装 `ansible-core`、`git`、`openssh-client` |

## 升级与备份

| 现象 | 原因与处理 |
|---|---|
| 升级后非管理员看不到某些页面 | core 与前端要一起发布（权限码变更）。确认 frontend 也更新了，清浏览器缓存 |
| 升级后采集任务解码失败 | core 与 cmdb 必须同版本 |
| `binary-upgrade.sh` 中途失败 | core 没就绪时 `current` 已指向新版本：修复后重跑，或 `--rollback` |
| `pg_dump: server version mismatch` | 二进制备份用的客户端版本低于服务器，装匹配版本的 `postgresql-client` |
| 恢复后服务拒绝启动 | 没有用备份时的密钥文件，见 [backup-restore.md](backup-restore.md) 第 4 节 |

## 清理重来

- compose（删除全部数据）：`docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml down -v`，然后删 `compose/.env`（里面的密钥与被删的库绑定）再重装。
- 二进制：`systemctl disable --now reborn.target reborn@*`，删 `/opt/reborn`、`/etc/reborn`、`/var/lib/reborn`、`/etc/systemd/system/reborn*`，数据库自行删除。
- Helm：`helm uninstall reborn -n reborn`，Secret 与 PVC 保留，彻底清理要删命名空间。
