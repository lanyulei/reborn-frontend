# 生产部署

安装脚本装出来的是一套能用的缺省配置。对外提供服务之前，下面几项按顺序过一遍。

## 1. TLS 与反向代理

三种部署缺省都是明文 HTTP（compose 的 frontend 容器、二进制的宿主机 nginx、Helm 的 ClusterIP）。在前面放一层终结 TLS 的反向代理，或者直接改成 HTTPS：

- compose：`REBORN_HTTP_BIND=127.0.0.1`，让 frontend 只在本机回环口上发布，宿主机 nginx / Caddy 做 TLS 后转到 `http://127.0.0.1:<REBORN_HTTP_PORT>`。
- 二进制：直接改 `/etc/nginx/conf.d/reborn.conf`（脚本生成的那份）加 `listen 443 ssl` 与证书；升级不会覆盖它。
- Helm：`ingress.enabled=true` 配 TLS，见 Chart README。

反向代理要满足三点，缺一则对应功能异常：

- SSE 与 WebSocket：关闭响应缓冲（`proxy_buffering off`）、读超时放到 1 小时以上（`proxy_read_timeout 3600s`）、放行 `Upgrade` / `Connection` 头。AI 对话、日志 / 终端、容器 exec 都走这些。
- 请求体上限：上传附件与制品至少 `client_max_body_size 100m`（随业务调整）。
- 把真实客户端地址传下去（`X-Forwarded-For`），并在 core 里把代理地址填进 `REBORN_TRUSTED_PROXIES`，否则登录日志与审计里记的是代理的地址。

宿主机 nginx 终结 TLS、后面是 compose 的例子：

```nginx
server {
    listen 443 ssl;
    server_name ops.example.com;
    ssl_certificate     /etc/ssl/ops.example.com.crt;
    ssl_certificate_key /etc/ssl/ops.example.com.key;
    client_max_body_size 100m;
    location / {
        proxy_pass http://127.0.0.1:8080;        # compose 的 REBORN_HTTP_PORT
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection $connection_upgrade;
        proxy_buffering off;
        proxy_read_timeout 3600s;
    }
}
server { listen 80; server_name ops.example.com; return 301 https://$host$request_uri; }
```

（`$connection_upgrade` 需要在 http 段里 `map $http_upgrade $connection_upgrade { default upgrade; '' close; }`。）

然后把站点地址告诉平台：`REBORN_MONITOR_SITE_URL=https://ops.example.com`（通知链接、webhook 回调）。

## 2. 数据库

- 生产换外部 PostgreSQL（≥ 16，装 pgvector），自带的单节点只适合评估。compose 没有外部库的开关：把 `postgres` 服务从 compose 文件去掉，`REBORN_DATA_DATABASE_SOURCE` 直接写进各服务的 environment（或用覆盖文件）。Helm 用 `externalDatabase`。二进制本来就是外部库。
- 服务必须直连 PostgreSQL（选主用会话级 advisory lock，不能经事务级连接池如 pgbouncer transaction 模式）。
- 连接数预算：全部服务单实例约 165 条（连接池合计 128、心跳每实例 1 条、选主锁约 20 条、迁移与人工 10 条）；每多一个实例加 17 条，notify 33 条。`max_connections` 要高于这个数。Helm 渲染时会按副本数核对 `postgresql.maxConnections`。
- 连接账号需要能 `CREATE EXTENSION pg_trgm` / `btree_gist`（以及 `vector`），或由管理员事先建好；可以给各服务用权限更小的独立账号，二进制部署在 `/etc/reborn/<服务>.env` 里覆盖 `REBORN_DATA_DATABASE_SOURCE`（迁移用的账号权限最高）。
- 备份按 [backup-restore.md](backup-restore.md)，并真的演练一次恢复。

主机规格参考（缺省全套、中小规模几百台资源、评估到轻生产）：2 核 / 4 GB 内存 / 20 GB 磁盘起（PostgreSQL 占大头，`shared_buffers` 缺省按 2~4 GB 主机取的 256MB）；资源或 CI 多时 4 核 / 8 GB。十个 Go 服务本身每个常驻几十 MB；打开 cicd / telemetry / provision / observability 各加一个容器，其中持续交付构建的负载在执行节点上、资源编排的 OpenTofu 在一次性容器里，都不占平台主机。

## 3. 事件总线

NATS 不是必需的：没有它相关链路退回表轮询，延迟高一些。要用的话：

- compose 与 Helm 自带单节点（JetStream 数据在卷里，不备份，在途事件丢失可接受）。
- 外部 NATS（集群）：Helm 用 `externalNats`；compose 改 `REBORN_BUS_URL` 与各账号；二进制在 `reborn.env` 填 `REBORN_BUS_URL` 与 `REBORN_BUS_USER_*` / `REBORN_BUS_PASSWORD_*`。账号与权限按 `compose/nats/nats.conf` 的样子建（core / monitor / job / cicd 各一个用户，口令只含字母数字且以字母开头）。

## 4. 多实例与分机

哪些服务能跑多个实例：core、notify、cmdb、monitor、job（engine）、k8s、cicd（engine）、telemetry、provision（engine）都可以，后台循环靠选主互斥；ai 保持单实例。

- core 多实例：上传目录要共享（RWX 卷或 S3）。登录会话无状态（JWT），不需要会话亲和。
- k8s 多实例：每个实例的 `REBORN_SERVER_HTTP_ADVERTISE_ADDR` 填自己可达的地址（core 要按实例回连）。
- cicd 多实例：缓存改 S3；每个实例的 `REBORN_SERVER_ADVERTISE_ADDR` 填自己的。
- telemetry 多实例：查询接口无状态，`REBORN_TELEMETRY_ADDR` 指向它们前面的负载均衡（Helm 里就是 Service）。core 到它的调用有签名、没有加密，跨主机时走内网或终结 TLS。
- 分开部署 core 的后台循环（`SERVER_LOOPS`）时，每个分组都要有进程在跑，少一个那个域的后台工作就静默停止。
- 多实例由 Helm 的 `replicaCount` 或二进制分机部署实现；compose 不支持。连接数按上一节预留。

## 5. 收紧服务配置

镜像 / 安装包里的 `configs/config.yaml` 是开发配置，没有环境变量开关，要改文件（改法见 [配置参考](configuration.md) 第 10 节）。至少看这几项：

| 服务 | 项 | 开发配置 | 生产建议 |
|---|---|---|---|
| core、notify、cmdb、monitor、k8s、ai | `outbound.allow_private` / `allow_loopback` | 允许访问私网与回环 | 按需关闭或列白名单（通知 webhook、采集源、监控数据源的目标地址由用户填写，这是 SSRF 的边界）。用了内置自监控数据源（`REBORN_MONITOR_SELF_DATASOURCE_URL`）时，core 与 monitor 两边要放行该地址（容器网络的私网地址，用 `allow_cidrs` / `allow_hosts` 收窄到它），否则对它的测试连接与告警评估会被出站策略拒绝 |
| telemetry | `outbound.allow_private` / `allow_loopback` | 允许访问私网与回环 | 日志 / 链路后端通常在内网，不能简单关掉：关闭 `allow_private` 后用 `allow_cidrs` 只放行后端所在的网段（数据源地址由管理员填写，这同样是 SSRF 的边界）。被拒绝的查询返回 400 `TELEMETRY_DATASOURCE_ADDRESS_BLOCKED` |
| job | `server.runner.allow_plaintext` | `true` | 配证书后 `false`；节点侧 `runner.ca_file` |
| cicd | `server.runner.allow_plaintext` | `true` | 同上 |
| provision | `server.runner.allow_plaintext` | `true` | 同上。三种部署的安装脚本 / Chart 缺省都只把明文的 8101 开放在本机或集群内；远端节点要接入时配证书（compose 的 `compose/provision/`、二进制的 `/etc/reborn/provision/`、Helm 的 `provision.tlsSecret`） |
| k8s | `server.tunnel.allow_plaintext` | `true` | 配证书后 `false`；Agent 侧 `--ca-file` |
| core | `data.upload.driver` | `local` | 多实例用 `s3` |
| core | `data.audit_retention` | 180 / 180 / 365 天 | 按合规要求 |
| ai | `llm` 接入点与模型 | DeepSeek 公网接入点 | 换成实际使用的接入点；内网模型服务要同时放行 `outbound` |

镜像与版本：生产固定到发布的版本号（`REBORN_VERSION` / `image.tag`），不要用 `latest`；镜像按版本号拉取后可以进一步用摘要（`docker inspect` 看 `RepoDigests`）钉死。内网环境把发布的镜像同步到私有仓库（`docker pull` + `docker tag` + `docker push`，或 `build-images.sh --push` 自建），再改 `REBORN_IMAGE_PREFIX` / `image.prefix`。

环境变量层面：`REBORN_SECURITY_FORCE_PASSWORD_CHANGE=true`（三种部署的缺省都已开）、`REBORN_DATA_SCHEMA_CHECK=strict`（自己编排发布顺序时）、`REBORN_TRUSTED_PROXIES`、`REBORN_SECURITY_MFA_REQUIRE=admin` 或 `all`（要求开启登录二次验证；先让管理员各自开启并保存好恢复码再打开，见 [configuration.md](configuration.md) 第 3 节）。

## 6. 主机与运行加固

- 密钥文件权限：`compose/.env` 600、`/etc/reborn/*` 640 且属主 root，脚本已这样设；不要把它们提交进任何仓库。
- 二进制部署的单元文件带 `NoNewPrivileges`、`ProtectSystem=strict`、只能写 `/var/lib/reborn/<服务>`。如果把上传目录或缓存目录挪到别处，要在 drop-in 里补 `ReadWritePaths=`。
- compose：只有 frontend 发布端口；数据库与 NATS 不对宿主机暴露。需要从宿主机连库时用 `docker compose exec postgres psql`。
- 执行节点与 Agent 的接入端口（8051 / 8081 / 8061）如果对公网开放，一定要配证书并关闭 `allow_plaintext`。
- 自监控：接上 `/metrics`（见 [components.md](components.md) 第 7 节），至少对 `/healthz` 做外部探活。

## 7. 上线前核对

1. 用非 admin 账号从外网地址登录，走一遍 HTTPS，确认 AI 对话（SSE）、容器终端（WebSocket）、上传附件都正常。
2. 「系统管理 → 系统状态」全部就绪，数据库结构版本一致。
3. 备份跑一次，恢复演练做一次。
4. admin 已改密；预置账号 `builtin_agent` 保持不能登录。
5. 密钥文件已离线保管（`REBORN_NOTIFY_MASTER_KEY` 丢了无法补救）。
