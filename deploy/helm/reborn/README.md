# Reborn Helm Chart

把 Reborn 部署到 Kubernetes。一条命令：`helm upgrade --install reborn oci://ghcr.io/lanyulei/charts/reborn -n reborn --create-namespace`，或部署包里的 `deploy/install.sh helm`（`deploy/scripts/helm-install.sh`，可加 `--build` 自己构建推送镜像）。部署形态与 `deploy/compose/docker-compose.yml` 相同：

- 七个 Go 服务：core（8010）、notify（8020）、cmdb（8030）、monitor（8040）、job（8050，只跑 engine 角色）、k8s（8060）、ai（8070）
- 可选的持续交付引擎 cicd（8080，只跑 engine 角色；`cicd.enabled=true`）
- 可选的日志链路数据面 telemetry（8090，日志与链路的检索；`telemetry.enabled=true`）
- 可选的资源编排执行引擎 provision（8100 健康检查与指标，8101 执行节点协议；只跑 engine 角色，`provision.enabled=true`）
- 前端：nginx 提供页面，并把 `/api/` 转给 core、`/ingress/` 与 `/callback/v1/voice/`（语音通知的供应商回调）转给 notify、`/webhook/v1/cmdb/` 转给 cmdb；整个平台只有它需要对外
- 数据库迁移：升级前的 Job，加上 core 启动前的 initContainer
- 评估用的 PostgreSQL（pgvector）与 NATS JetStream，各一个单节点 StatefulSet，缺省开启，可以分别换成外部的

没有子 Chart 依赖，不需要 `helm dependency update`。全部可调项和说明在 `values.yaml` 里。

说明：这份 Chart 目前只做过离线校验（`helm lint`、`helm template`、渲染结果的类型与引用检查），还没有在真实集群上安装过。第一次使用请先在测试集群里走一遍。

## 镜像与 Chart 的来源

每个版本发布到 GitHub Container Registry：镜像 `ghcr.io/lanyulei/reborn/<服务名>:<版本>`（linux/amd64、linux/arm64），Chart `oci://ghcr.io/lanyulei/charts/reborn`（Chart 版本号与 appVersion 都是同一个版本号，`image.tag` 留空即用它）。缺省值就指向这里，不需要准备任何东西。

自己构建（改过代码、集群拉不到 ghcr.io）：`deploy/scripts/build-images.sh -p <前缀> -t <版本> --push` 构建全部镜像并推到集群能拉取的仓库（或 `helm-install.sh --build`），名字是 `<前缀>/<服务名>:<版本>`：

```
<前缀>/core  notify  cmdb  monitor  job  k8s  ai  cicd  telemetry  frontend  k8s-agent  k8s-shell
```

安装时用 `image.prefix`、`image.tag` 指过去（私有仓库另配 `image.pullSecrets`）。

## 安装

```bash
helm upgrade --install reborn oci://ghcr.io/lanyulei/charts/reborn --version 1.0.0 -n reborn --create-namespace
# 部署包 / 源码检出里的 Chart：
deploy/install.sh helm --tag 1.0.0
# 等价于：
helm upgrade --install reborn deploy/helm/reborn \
  --namespace reborn --create-namespace \
  --set image.prefix=ghcr.io/lanyulei/reborn \
  --set image.tag=1.0.0
```

缺省会带上自带的 PostgreSQL 和 NATS，并随机生成全部密钥。看启动进度：

```bash
kubectl -n reborn get pods -w
```

启动顺序由 initContainer 保证：core 先执行迁移再启动；其余数据面等 core 就绪后启动（共享密钥的指纹由 core 首次登记）。所以刚装完时数据面会在 `Init` 状态停一会儿，属于正常现象。

访问：缺省的 Service 是 ClusterIP，临时访问用端口转发：

```bash
kubectl -n reborn port-forward svc/reborn-frontend 8080:80
```

登录账号 `admin`，初始口令 `Admin123!`。初始口令是公开的；安装缺省开启强制改密（预置口令登录后只能看自己、改密、登出，改完即解除）。确需关闭时 `--set security.forcePasswordChange=false`。

正式对外提供服务时打开 Ingress（缺省关闭）：

```yaml
ingress:
  enabled: true
  className: nginx
  annotations:
    nginx.ingress.kubernetes.io/proxy-read-timeout: "3600"
    nginx.ingress.kubernetes.io/proxy-send-timeout: "3600"
    nginx.ingress.kubernetes.io/proxy-body-size: "0"
  hosts:
    - host: ops.example.com
  tls:
    - secretName: ops-example-com-tls
      hosts: [ops.example.com]
```

助手对话是 SSE、容器终端是 WebSocket，所以 Ingress 控制器的读超时和请求体上限要放开（上面是 ingress-nginx 的写法）。

## 密钥

全部密钥在一个 Secret 里，键名与 `deploy/compose/.env.example` 的变量名相同。

| 键 | 说明 |
|---|---|
| `POSTGRES_PASSWORD` | 数据库口令。自带 PostgreSQL 时只在数据卷首次初始化时生效 |
| `REBORN_NOTIFY_MASTER_KEY` | 凭据加密主密钥，全部服务一致。安装后不能更换，必须和数据库一起备份 |
| `REBORN_SECURITY_JWT_SECRET` | JWT 签名密钥，更换后全部用户重新登录 |
| `REBORN_K8S_INTERNAL_KEY` | core 与 k8s 之间的内部签名密钥 |
| `REBORN_AI_INTERNAL_KEY` | core 与 ai 之间的内部签名密钥 |
| `REBORN_CICD_INTERNAL_KEY` | core 与持续交付引擎之间的内部密钥（引擎读到的变量名是 `REBORN_SERVER_INTERNAL_KEY`） |
| `REBORN_TELEMETRY_INTERNAL_KEY` | core 与日志链路数据面之间的内部签名密钥（≥ 32 字节）。只有 `telemetry.enabled=true` 时需要；Chart 自己建 Secret 时启用后才生成 |
| `REBORN_PROVISION_INTERNAL_KEY` | core 与资源编排执行引擎之间的内部签名密钥（≥ 32 字节）。只有 `provision.enabled=true` 时使用；Chart 自己建 Secret 时启用后才生成。用 `existingSecret` 而没有这个键时两边照常启动，只是变量的实时候选项、状态的导出与迁入不可用 |
| `NATS_PASSWORD_CORE` / `_MONITOR` / `_JOB` / `_CICD` | 各服务的 NATS 口令（字母开头、只含字母数字） |
| `NATS_PASSWORD_BUSCTL` | 运维工具 busctl 的 NATS 口令，只有自带 NATS 时需要 |
| `REBORN_LLM_API_KEY` 等可选键 | 清单见 `values.yaml` 的 `secret.values`；不提供 = 对应功能关闭 |

两种用法：

1. 由 Chart 生成（缺省）。没有在 `secret.values` 里给出的必填键，首次安装时随机生成，规则和 `compose-install.sh` 一样；之后每次 `helm upgrade` 都沿用集群里已有的值。这个 Secret 带 `helm.sh/resource-policy: keep`，`helm uninstall` 不会删它。

   装完后请备份：

   ```bash
   kubectl -n reborn get secret reborn -o yaml > reborn-secret.backup.yaml
   ```

   「沿用已有的值」靠的是 Helm 的 `lookup`，只在连着集群安装 / 升级时有效。`helm template`、`--dry-run=client`，以及用 `helm template` 渲染清单的 GitOps 工具（例如 Argo CD）每次都会得到新的随机值，这些场景请用下面的方式。

2. 自己提供 Secret。先建好，再把名字填给 `existingSecret`，Chart 就不再建 Secret：

   ```bash
   kubectl -n reborn create secret generic reborn-secrets \
     --from-literal=POSTGRES_PASSWORD=$(openssl rand -hex 32) \
     --from-literal=REBORN_NOTIFY_MASTER_KEY=$(openssl rand -hex 32) \
     --from-literal=REBORN_SECURITY_JWT_SECRET=$(openssl rand -hex 32) \
     --from-literal=REBORN_K8S_INTERNAL_KEY=$(openssl rand -hex 32) \
     --from-literal=REBORN_AI_INTERNAL_KEY=$(openssl rand -hex 32) \
     --from-literal=REBORN_CICD_INTERNAL_KEY=$(openssl rand -hex 32) \
     --from-literal=NATS_PASSWORD_CORE=n$(openssl rand -hex 24) \
     --from-literal=NATS_PASSWORD_MONITOR=n$(openssl rand -hex 24) \
     --from-literal=NATS_PASSWORD_JOB=n$(openssl rand -hex 24) \
     --from-literal=NATS_PASSWORD_CICD=n$(openssl rand -hex 24) \
     --from-literal=NATS_PASSWORD_BUSCTL=n$(openssl rand -hex 24)

   helm install reborn deploy/helm/reborn -n reborn --set existingSecret=reborn-secrets
   ```

   可选键（如 `REBORN_LLM_API_KEY`）加进同一个 Secret 就会生效。Secret 的内容变了之后 Pod 不会自动重启，需要 `kubectl rollout restart`。

配置 AI 助手的例子（Chart 生成 Secret 时）：

```bash
helm upgrade reborn deploy/helm/reborn -n reborn --reuse-values \
  --set-string secret.values.REBORN_LLM_API_KEY=sk-xxxx
```

## 外部 PostgreSQL / NATS

自带的两个 StatefulSet 都是单节点，没有高可用也没有备份，只适合评估。生产环境换成外部的：

```yaml
postgresql:
  enabled: false
externalDatabase:
  host: pg.example.internal
  port: 5432
  user: reborn
  database: reborn
  sslmode: require

nats:
  enabled: false
externalNats:
  url: nats://nats.example.internal:4222
  auth:
    enabled: true      # NATS 不需要认证时设 false
  users:
    core: core
    monitor: monitor
    job: job
```

口令放进 Secret：`POSTGRES_PASSWORD`，以及 `NATS_PASSWORD_CORE` / `_MONITOR` / `_JOB`（启用 cicd 时还有 `_CICD`；用 `secret.values` 或 `existingSecret`）。

对外部数据库的要求：compose 用的是 PostgreSQL 16（其它版本没有验证过）；迁移会执行 `CREATE EXTENSION pg_trgm` 和 `btree_gist`，账号要有这个权限，或者由管理员事先装好；pgvector（≥ 0.7.0）可选，没有时向量检索自动停用。数据库口令不能含空格、单引号和反斜杠。连接数：notify 每个副本最多 32，其余服务每个副本最多 16。

对外部 NATS 的要求：开启 JetStream；各用户的发布 / 订阅权限照 `deploy/compose/nats/nats.conf` 配置。

要给各服务用各自的数据库账号（架构文档建议的生产做法），在对应服务的 `extraEnv` 里放一条 `REBORN_DATA_DATABASE_SOURCE`（建议 `valueFrom.secretKeyRef`），它会替换缺省的 DSN；迁移用的账号在 `migration.extraEnv` 里同样处理。

## 升级

```bash
helm upgrade reborn oci://ghcr.io/lanyulei/charts/reborn --version 1.1.0 -n reborn -f my-values.yaml
# 或：deploy/install.sh helm --tag 1.1.0 -f my-values.yaml
```

自己的取值每次都用 `-f` 传入，不要依赖 `--reuse-values`（新版本 Chart 的新缺省值会被旧值盖住）。

过程：先跑迁移 Job（pre-upgrade 钩子，用新版本的 core 镜像，此时旧服务仍在运行）；成功后才更新各个 Deployment，失败则升级中止、服务保持旧版本。失败的 Job 会留着，可以看日志：

```bash
kubectl -n reborn logs job/reborn-migrate
```

迁移停在 dirty 状态时，修复办法与 compose 部署相同（`/app/bin/migrate -conf /app/configs force <版本号>`），可以在 core 的 Pod 里执行。升级前建议先备份数据库。

和 `compose-upgrade.sh` 的差别：它按「core → 数据面 → 前端」逐个更新并等待健康；Helm 在迁移完成后同时更新全部 Deployment，各自滚动发布。迁移只增不改，新旧版本可以短暂并存。

上传目录用 ReadWriteOnce 的卷时（缺省），core 的发布策略是 Recreate，升级时 core 有短暂中断。

## 多副本

`values.yaml` 里每个服务的注释写了依据。概括：core、notify、cmdb、monitor、job、k8s、cicd、telemetry、provision、frontend 可以调 `replicaCount`；ai 固定 1 个副本（没有找到它的多实例说明）；自带的 PostgreSQL 和 NATS 固定 1 个副本。core 多副本时上传目录必须是共享卷（`core.uploads.accessModes: [ReadWriteMany]`）；cicd 多副本时依赖缓存必须用 S3（`cicd.cache.driver: s3`）。渲染时会按副本数核对数据库连接数（`postgresql.maxConnections`）。

## 生产环境的配置

各服务读的是镜像里的 `configs/config.yaml`，也就是仓库里的开发配置：出站地址策略放行了私网和回环，job 的 8051、k8s 的 8061、provision 的 8101 允许明文。要收紧这些，或者改用 S3 存储上传文件，把改好的完整配置放进对应服务的 `configOverride`，它会整份替换镜像里的那一份。密钥仍然只走 Secret。

## 卸载

```bash
helm uninstall reborn -n reborn
```

下面这些会留下，确认不再需要后手工删除：

```bash
kubectl -n reborn delete secret reborn                      # Chart 生成的密钥（secret.keep=true）
kubectl -n reborn delete pvc reborn-core-uploads            # 上传的文件（core.uploads.keep=true）
kubectl -n reborn delete pvc -l app.kubernetes.io/instance=reborn   # PostgreSQL 与 NATS 的数据卷
```

只卸载、不删这些东西，再用同一个 release 名装回来，数据和密钥会接着用。如果删了密钥却留着 PostgreSQL 的数据卷，重新生成的口令和库里的对不上，服务会连不上数据库。

## 持续交付引擎

```bash
deploy/install.sh helm --prefix ... --tag ... --set cicd.enabled=true --set features.monitorSiteUrl=https://ops.example.com
```

`features.monitorSiteUrl` 是代码平台回调 webhook 的地址，必须能从代码平台访问到。依赖缓存缺省是一个 PVC（`cicd.cache.persistence`），多副本时改 `cicd.cache.driver: s3`。执行节点在集群外用 `deploy/scripts/agent-install.sh cicd-runner` 部署，接入地址是 `<release>-cicd` Service 的 8081 端口，需要自行对外发布并终结 TLS（引擎配置 `server.runner.allow_plaintext` 缺省为 true，用 `cicd.configOverride` 收紧）。

## 日志链路数据面

```bash
deploy/install.sh helm --prefix ... --tag ... --set telemetry.enabled=true
```

缺省关闭：不启用时 core 的环境变量里没有它的地址，日志检索和链路检索页提示服务不可用，其余功能不受影响。启用后多一个 `<release>-telemetry` 的 Deployment 与 Service（8090，只在集群内），core 多出 `REBORN_TELEMETRY_ADDR`（指向这个 Service）与 `REBORN_TELEMETRY_INTERNAL_KEY`（取自 Secret）。core 到它的调用有签名、没有加密，所以只走集群内的 Service，不要把 8090 对外发布。

内部密钥在首次启用时随机生成并写进 Chart 建的 Secret，之后沿用；用 `existingSecret` 时要先在自己的 Secret 里加上 `REBORN_TELEMETRY_INTERNAL_KEY`（`openssl rand -hex 32`），否则 core 与数据面的 Pod 起不来。它需要数据库和主密钥，不接 NATS；每个副本按 17 条数据库连接计入 `postgresql.maxConnections` 的核对。镜像自带的开发配置放行私网与回环出站，生产环境用 `telemetry.configOverride` 贴一份完整配置，把 `outbound` 收窄到日志 / 链路后端所在的网段。

## 资源编排执行引擎

```bash
deploy/install.sh helm --prefix ... --tag ... --set provision.enabled=true
# 给集群外的执行节点用：把节点协议端口（8101）发布出去，并配 TLS
deploy/install.sh helm --prefix ... --tag ... --set provision.enabled=true \
  --set provision.runnerProtocol.type=LoadBalancer --set provision.tlsSecret=reborn-provision-tls
```

缺省关闭：不启用时资源编排的页面照常可用（模板、资源栈都能建），只是提交的运行一直停在「排队中」，其余功能不受影响。启用后多一个 `<release>-provision` 的 Deployment 与 Service（8100 健康检查与指标、8101 执行节点协议，都只在集群内）。它主要通过数据库与 core 协作，共用数据库连接串与主密钥（公共项），不接 NATS。只有三项功能要 core 直接调用它的 8100（变量的实时候选项、状态文件的导出、预检与迁入）：启用后 core 多出 `REBORN_PROVISION_ENGINE_ADDR`（指向这个 Service）与 `REBORN_PROVISION_INTERNAL_KEY`（取自 Secret，引擎读同一个键）；内部密钥在首次启用（或升级到带它的 Chart 版本）时随机生成，之后沿用，这次升级 core 与引擎会因为多了环境变量滚动重启一次。这条调用有签名、没有加密，只走集群内的 Service，不要把 8100 发布到集群外。三期功能的总开关是 `provision.phase3Enabled`（缺省 `false`，core、cmdb、引擎、执行节点全部升级完成后再打开），允许的 provider 来源清单是 `provision.providerSources`（缺省空 = 不限制）；每个副本按 17 条数据库连接计入 `postgresql.maxConnections` 的核对。

执行节点不在集群里：它要用宿主机的容器运行时起一次性容器跑 OpenTofu，装在集群外能连到 8101 的 Linux 机器上（`deploy/scripts/agent-install.sh provision-runner`）。节点协议端口上传输节点令牌、云凭据明文与状态文件，所以缺省只有集群内的 Service；`provision.runnerProtocol.type` 设为 `NodePort`（要给 `nodePort`）或 `LoadBalancer` 时另建一个 `<release>-provision-runner` 的 Service 把它发布出去。发布到不可信网络之前先配 TLS：`provision.tlsSecret` 填一个 TLS 类型 Secret 的名字（键 `tls.crt` / `tls.key`，证书里的名称对上执行节点 `--engine-url` 里的主机名），证书只读挂进 Pod、8101 以 TLS 监听；或者只在入口处终结 TLS。完整的说明见 `deploy/docs/components.md` 第 9 节。

## 没有包含的部分

- 作业执行节点、持续交付执行节点和容器平台 Agent：它们接入的端口（job 8051、cicd 8081、k8s 8061）只在集群内的 Service 上，对外发布与 TLS 需要自行处理；安装见 `deploy/docs/components.md`
- 资源编排执行节点：同样装在集群外（`provision.runnerProtocol` 只负责把端口发布出去）；执行镜像 `<prefix>/provision-executor:<tag>` 由发布流水线构建
- 自监控（compose 里可选的 Prometheus）：各服务的 `/metrics` 没有配 ServiceMonitor 或抓取注解
- PostgreSQL / NATS 的高可用与备份（compose 的 `compose-backup.sh` / `compose-restore.sh` 没有对应物，见 `deploy/docs/backup-restore.md`）
- NetworkPolicy、PodDisruptionBudget、HPA
- notify / cmdb 的插件运行时（需要 cgroup 委派，缺省就是关闭的）

## 校验

`ci/` 下是几组校验用的取值：

```bash
helm lint deploy/helm/reborn
helm template reborn deploy/helm/reborn -n reborn
for f in deploy/helm/reborn/ci/*.yaml; do helm template reborn deploy/helm/reborn -n reborn -f "$f" > /dev/null; done
```
