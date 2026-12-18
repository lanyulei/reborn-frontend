# Kubernetes（Helm）部署

Chart 在 `helm/reborn/`，全部可调项和说明在它的 [README](../helm/reborn/README.md) 与 `values.yaml` 里。这里只说入口与顺序。

## 一条命令

```bash
# 发布的 Chart 与镜像（ghcr.io），不需要下载任何东西
helm upgrade --install reborn oci://ghcr.io/lanyulei/charts/reborn -n reborn --create-namespace [--version 1.2.0] [-f my-values.yaml]

# 部署包 / 源码检出里的脚本（本目录的 Chart；版本缺省取部署包的版本，否则最新发布）
./install.sh helm [--tag 1.2.0] [-f my-values.yaml] [--set cicd.enabled=true]
./install.sh helm --oci --tag 1.2.0                                            # Chart 也用 OCI 仓库里的
./install.sh helm --prefix registry.example.com/reborn --tag 1.2.0 --build     # 自己构建推送镜像再安装
```

`scripts/helm-install.sh` 做的事：`--build` 时先 `build-images.sh -p <prefix> -t <tag> --push`（需要 docker，并已 `docker login`；缺源码会自动克隆），
再 `helm upgrade --install reborn <chart> -n reborn --create-namespace --set image.prefix=... --set image.tag=... --wait`。
同一条命令也用于升级（换 `--tag`）。

要点：

- 镜像名 `<prefix>/<服务>:<tag>`，服务：core notify cmdb monitor job k8s ai cicd telemetry provision frontend k8s-agent，每个版本发布 linux/amd64 与 linux/arm64。另有资源编排的执行镜像 `<prefix>/provision-executor:<tag>`（执行节点用，见 [components.md](components.md) 第 9 节）。缺省 `image.prefix` 是 `ghcr.io/lanyulei/reborn`，`image.tag` 留空时取 Chart 的 appVersion（发布的 Chart 里就是同一个版本号）。集群拉不到 ghcr.io 时用 `build-images.sh --push` 推到自己的仓库再改 `image.prefix`（私有仓库配 `image.pullSecrets`）。`--tag` 不要用 `latest`，否则升级时 Pod 不一定换镜像。
- 缺省带上自带的 PostgreSQL（pgvector）与 NATS 各一个单节点 StatefulSet，并随机生成全部密钥（存在名为 release 名的 Secret 里，`helm uninstall` 不删）。生产换外部的：`postgresql.enabled=false` + `externalDatabase`，`nats.enabled=false` + `externalNats`。
- 启动顺序由 initContainer 保证：core 先迁移再启动，数据面等 core 就绪。升级时迁移由 pre-upgrade 钩子的 Job 执行，失败则升级中止。
- 缺省的 Service 是 ClusterIP，临时访问 `kubectl -n reborn port-forward svc/reborn-frontend 8080:80`；正式对外打开 `ingress.enabled`（SSE 与 WebSocket 要放开读超时和请求体上限，README 里有 ingress-nginx 的写法）。
- 强制改密缺省关闭：`--set security.forcePasswordChange=true`。
- 持续交付引擎：`--set cicd.enabled=true --set features.monitorSiteUrl=https://ops.example.com`，多副本时 `cicd.cache.driver=s3`。
- 日志链路数据面：`--set telemetry.enabled=true`。core 会多出它的地址（集群内的 Service，8090）与内部密钥两个环境变量，密钥自动生成；用 `existingSecret` 时要先在 Secret 里加上 `REBORN_TELEMETRY_INTERNAL_KEY`。不启用时 core 的环境变量不变，日志检索和链路检索页提示服务不可用。生产环境用 `telemetry.configOverride` 收紧出站地址策略，见 [components.md](components.md) 第 8 节。
- 资源编排执行引擎：`--set provision.enabled=true`。不启用时资源编排的页面照常可用，只是提交的运行一直排队。启用后 core 会多出它的地址（集群内的 Service，8100）与内部密钥两个环境变量，密钥自动生成；用 `existingSecret` 时自己在 Secret 里加上 `REBORN_PROVISION_INTERNAL_KEY`（没有它只是变量的实时候选项、状态的导出与迁入不可用）。三期功能的开关是 `provision.phase3Enabled`（全部组件升级完成后再打开），允许的 provider 来源清单是 `provision.providerSources`。执行节点不在集群里：它要用宿主机的容器运行时，装在集群外能连到节点协议端口（8101）的 Linux 机器上；要给集群外的节点用时再发布这个端口（`provision.runnerProtocol.type=NodePort` 或 `LoadBalancer`），并配 TLS（`provision.tlsSecret`）。见 [components.md](components.md) 第 9 节。
- 多副本：各服务 `replicaCount`；core 多副本时上传目录要 RWX 卷（或改 S3）；渲染时按副本数核对 `postgresql.maxConnections`，不够直接报错。

## 装完

```bash
kubectl -n reborn get pods -w
kubectl -n reborn get secret reborn -o yaml > reborn-secret.backup.yaml     # [必须] 备份密钥
```

登录 `admin` / `Admin123!`，立即改密。

## 没有包含

- 作业执行节点、持续交付执行节点、容器平台 Agent：它们接入的端口（job 8051、cicd 8081、k8s 8061）只在集群内的 Service 上，对外发布与 TLS 需要自行处理；安装见 [components.md](components.md)。
- 资源编排执行节点：同样装在集群外。节点协议端口（8101）缺省只在集群内的 Service 上，Chart 可以另建一个 NodePort / LoadBalancer 发布它（`provision.runnerProtocol`）。
- 自监控：各服务的 `/metrics` 没有配 ServiceMonitor；按需给 Service 加抓取注解。
- PostgreSQL / NATS 的高可用与备份（见 [production.md](production.md)、[backup-restore.md](backup-restore.md)）。
- NetworkPolicy、PodDisruptionBudget、HPA。

## 校验

```bash
helm lint helm/reborn
for f in helm/reborn/ci/*.yaml; do helm template reborn helm/reborn -n reborn -f "$f" > /dev/null; done
helm template reborn oci://ghcr.io/lanyulei/charts/reborn --version 1.2.0 -n reborn > /dev/null   # 发布的 Chart
```
