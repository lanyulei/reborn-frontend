<!-- 同步自 deploy/docs/backup-restore.md，不要直接修改：改源文件后运行 node scripts/sync-help-docs.mjs -->

# 备份与恢复

compose 部署用 `scripts/compose-backup.sh` / `compose-restore.sh`，二进制部署用 `scripts/binary-backup.sh` / `binary-restore.sh`。路径都相对 `deploy/`。
相关文档：安装（见安装包内的 `deploy/docs/install.md`）、[升级](upgrade.md)、[配置参考](configuration.md)。

> [!WARNING]
> 这四个脚本还没有实际运行过。在依赖它们之前，请先按第 5 节做一次恢复演练。

Helm 部署没有对应的备份脚本，见第 6 节。

## 1. 要备份什么 {#what-to-backup}

三样东西缺一不可：

| 内容 | 位置 | 丢了的后果 |
|---|---|---|
| 数据库 `reborn` | PostgreSQL | 全部业务数据 |
| 上传目录 | core 的 `uploads`（compose 是数据卷；二进制在 `/var/lib/reborn/core/uploads`）：系统 logo、头像、附件 | 已上传的文件 |
| 密钥文件 | compose：`compose/.env`；二进制：`/etc/reborn/` 整个目录；Helm：Secret | 见下 |

密钥文件里各个密钥的分量不一样：

- `REBORN_NOTIFY_MASTER_KEY`（凭据加密主密钥）不可替代。通知渠道、云账号、集群令牌、作业凭据、代码平台凭据等都用它做 AES-256-GCM 加密后存库，
  没有这把密钥，这些密文解不开，只能在界面上把凭据逐个重新录入。资源编排的状态文件也用它加密：丢了这把密钥，平台就不再知道每个资源栈管着云上的哪些资源，无法重新录入，只能把资源逐个重新纳管。它的指纹还登记在库里的 `system_key_check` 表，各服务启动时核对，不一致直接启动失败。
- `REBORN_K8S_INTERNAL_KEY`、`REBORN_AI_INTERNAL_KEY`、`REBORN_CICD_INTERNAL_KEY`，以及启用了日志链路数据面时的 `REBORN_TELEMETRY_INTERNAL_KEY` 是服务之间的签名密钥，不加密落库的数据，但同样按指纹核对：换了值，服务会拒绝启动。
  真丢了可以补救：停掉相关服务，删除 `system_key_check` 里对应的行（`name` 分别是 `k8s_internal`、`ai_internal`、`cicd_internal`、`telemetry_internal`），再用新密钥先启动 core（由它重新登记）。
- `REBORN_SECURITY_JWT_SECRET` 丢了可以换新的，代价是全部用户重新登录。
- `POSTGRES_PASSWORD`（compose）与各 `NATS_PASSWORD_*`：恢复到全新环境时用备份里的值初始化即可；在现有数据卷上换值不会改库里已有的口令。

所以数据库备份必须和当时的密钥文件放在一起保管。只有数据库、没有主密钥的备份是不完整的。

## 2. 备份 {#backup}

compose（服务不用停；postgres 容器必须在运行且健康，本机要有 core 的镜像，脚本用它起一个临时容器打包上传目录）：

```bash
scripts/compose-backup.sh                 # 输出到 compose/backups/<项目名>-<YYYYmmdd-HHMMSS>/
scripts/compose-backup.sh /data/backups   # 指定输出根目录
```

二进制（root；本机要有 `pg_dump` / `pg_dumpall` / `pg_restore`，版本不低于服务器）：

```bash
sudo scripts/binary-backup.sh                 # 输出到 /var/backups/reborn/<YYYYmmdd-HHMMSS>/
sudo scripts/binary-backup.sh /data/backups
```

备份目录里有：

| 文件 | 内容 |
|---|---|
| `reborn.dump` | `pg_dump` 自定义格式，数据库 `reborn` 的全部内容 |
| `roles.sql` | 集群级角色定义，不含口令（迁移创建的 NOLOGIN 组角色不在库级备份里）。连接账号不是超级用户时可能导出失败，脚本跳过并告警 |
| `uploads.tar.gz` | core 的本地上传目录。二进制部署里 `/var/lib/reborn/core/uploads` 不存在时没有这个文件 |
| `env.backup` | compose：当前的 `.env` 文件；二进制：`/etc/reborn` 整个目录。权限 600 / 700；`BACKUP_INCLUDE_ENV=0` 时不复制 |

备份目录按仅属主可读写创建。脚本最后会用 `pg_restore -l` 校验导出的归档能被读出，读不出即报错；数据库导出为空同样报错。

没有备份的内容：

- NATS JetStream 里在途的事件。
- Prometheus 的数据（可选的自监控）。
- 持续交付引擎的依赖缓存与制品（可重建）。
- 存在 S3 兼容对象存储里的上传文件（上传驱动改成 `s3` 之后的文件不在 `uploads` 里，由对象存储自己的手段保护）。
- 镜像、安装包与源码。恢复时需要能重新构建、拉取或拿到对应版本的安装包。

`env.backup` 是明文密钥：备份目录要按密钥的等级保管（加密、限制访问、异地存放）。
如果不想让密钥和数据落在同一个地方，用 `BACKUP_INCLUDE_ENV=0`，但必须另行把密钥文件安全地存一份，并且能和这份数据库备份对应上。

## 3. 备份计划建议 {#schedule}

- 每天一次，放在业务低峰；升级前再手工做一次。
- 脚本不清理旧备份，保留多少份、怎么清理需要自己安排。
- 备份要离开本机：同一块盘上的备份挡不住磁盘故障。
- 定期做恢复演练，没有恢复过的备份不算数。

cron 的例子（路径换成实际的；compose 的运行用户要有 docker 权限，二进制的用 root）：

```
0 3 * * * /srv/reborn/deploy/scripts/compose-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
0 3 * * * /opt/reborn/current/deploy/scripts/binary-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
```

## 4. 恢复 {#restore}

```bash
scripts/compose-restore.sh <备份目录>          # 交互确认，输入 yes 继续
scripts/compose-restore.sh <备份目录> --yes    # 不询问
sudo scripts/binary-restore.sh <备份目录> [--yes]
```

> [!WARNING]
> 恢复会覆盖当前的数据库和上传目录，现有数据全部丢失，不能撤销。

前提：

| | compose | 二进制 |
|---|---|---|
| 运行身份 | 有 docker 权限的用户 | root |
| 环境 | `compose/.env` 已存在（或 `REBORN_ENV_FILE` 指的文件） | 已经用 `install.sh binary` 装好程序 |
| 工具 | Docker Engine ≥ 23.0、compose 插件 ≥ 2.20 | 本机有 `psql`、`pg_restore`（postgresql-client） |
| 备份目录 | 里面要有非空的 `reborn.dump` | 同左 |

脚本的步骤：

1. 比对密钥（见下），不一致就中止，这时什么都还没动。
2. 询问确认，输入 `yes` 才继续；加 `--yes` 跳过询问。
3. 停应用服务（compose 保留并确保 postgres、nats 在运行；二进制停全部已启用的 `reborn@` 服务）。
4. 断开现有连接，删除并重建数据库 `reborn`（二进制取连接串里的库名）。
5. 恢复角色：`roles.sql` 里已经存在的角色跳过，超级用户 `postgres` 不动。没有 `roles.sql` 时跳过这一步。
6. 恢复数据。任何一条出错即中止。
7. 恢复上传目录：清空现有上传目录再解包。备份里没有 `uploads.tar.gz` 时跳过，现有上传目录保持不动。
8. 把库迁到当前程序的版本（备份可能来自更早的版本）。
9. 启动服务并等健康（core 先起）。

从第 4 步起中途失败，数据库处于不完整的状态，服务是停着的：修复原因后重跑脚本即可，它每次都从重建数据库开始。

必须使用备份时的那份密钥文件。备份目录里有 `env.backup` 时，脚本会先比对 `REBORN_NOTIFY_MASTER_KEY`、`REBORN_K8S_INTERNAL_KEY`、
`REBORN_AI_INTERNAL_KEY` 三个键（二进制比对的是 `env.backup/reborn.env`），与当前的不一致就中止；没有 `env.backup` 时只给警告，密钥不对的话服务会启动失败。
`REBORN_CICD_INTERNAL_KEY`、`REBORN_TELEMETRY_INTERNAL_KEY` 与 `REBORN_SECURITY_JWT_SECRET` 脚本不比对，请自己确认用的是备份时的值。

恢复到一台全新的主机：

```bash
# compose
cp <备份目录>/env.backup compose/.env && chmod 600 compose/.env
RESTORE_BUILD=1 scripts/compose-restore.sh <备份目录>     # 本机还没有镜像时先准备镜像：缺省拉取，本机有两份源码时构建

# 二进制：先装好同版本或更新的程序（--db 随便给一个能连上的），再把备份里的 /etc/reborn 放回去
sudo ./install.sh binary --package <安装包> --db '<连接串>'
sudo rm -rf /etc/reborn && sudo cp -a <备份目录>/env.backup /etc/reborn
sudo scripts/binary-restore.sh <备份目录>
```

二进制恢复到新主机时还要留意两点：

- 放回去的 `reborn.env` 里是原主机的数据库连接串（`REBORN_DATA_DATABASE_SOURCE`），恢复脚本按它连库。新环境的数据库地址或账号不同时，先改这一行再运行恢复脚本。
- 备份脚本把 `env.backup` 的权限收紧成了仅属主可读。本机用 `reborn-nats.service` 跑 NATS 时，它以 `reborn` 用户读 `/etc/reborn/nats.conf`，放回去之后要恢复安装时的属组与权限：`sudo chown root:reborn /etc/reborn && sudo chmod 750 /etc/reborn && sudo chmod 644 /etc/reborn/nats.conf`。

注意：

- 备份来自比当前程序更新的版本时，不要恢复到旧版本的程序上；先把程序升到不低于备份时的版本。
- 恢复不处理 NATS：在途事件不在备份里。
- 恢复出来的是备份那一刻的状态，之后产生的数据没有了。
- 二进制恢复用 `reborn.env` 里的账号连库：重建数据库需要它有 `CREATEDB` 权限，否则先手工 `DROP DATABASE` / `CREATE DATABASE` 再跑脚本。

### 用了资源编排时：恢复之后要宣布数据恢复 {#provision-recovery}

资源编排把 OpenTofu 的状态文件存在数据库里。恢复出来的状态是备份那一刻的，备份之后执行过的变更没有记录在里面；直接继续变更，平台可能重复创建已有的资源，或者把它不认识的资源当成多余的。所以恢复之后按下面的顺序做：

1. 恢复之前先停掉资源编排的执行节点与执行引擎，确认没有运行在执行。
2. 恢复数据库，启动 core 与执行引擎。执行节点先不要启动，或者启动前先在界面的「资源编排 → 云账号」里暂停派发。
3. 在同一页的「全局开关」里点「宣布数据恢复」，输入 `RECOVER` 确认。全部未执行的变更计划与销毁许可随即作废。
4. 启动执行节点、恢复派发，然后在同一页点「发起一致性检查」：平台给恢复后还没有核对过、或处在「需要核对」的资源栈各提交一次只读核对，不必逐个栈去点。一次至多提交 200 个，栈更多时等这一批结束后再点一次。核对完成之前这些栈不能生成新的变更计划。
5. 核对一致的栈恢复正常。发现漂移的，说明备份之后它被变更过：对照云厂商控制台确认实际情况，再按帮助文档「资源栈与申请资源」里处理漂移的办法处理。

宣布数据恢复不可撤销，也不要在没有恢复过数据库的时候使用。

## 5. 恢复演练 {#drill}

目的是确认备份真的能恢复出一套可登录、凭据可用的系统。建议在另一台隔离的主机上做，步骤就是上一节「恢复到一台全新的主机」。

compose 在同一台主机上演练也可以，用另一个项目名和另一份 env 文件，数据卷按项目名隔离，不会碰正式环境的数据：

```bash
cp <备份目录>/env.backup /tmp/reborn-drill.env && chmod 600 /tmp/reborn-drill.env
# 编辑 /tmp/reborn-drill.env：把 REBORN_HTTP_PORT 改成一个空闲端口（如 18080）
REBORN_PROJECT=reborn-drill REBORN_ENV_FILE=/tmp/reborn-drill.env scripts/compose-restore.sh <备份目录> --yes
```

演练时要注意，恢复出来的是一套会真正干活的系统：它带着正式环境的通知渠道、监控规则、采集源、定时作业、流水线和凭据，启动后后台循环会照常运行，
可能向真实的渠道发通知、对真实的目标执行任务。请在断开外部网络的环境里做，或者验证完立即停掉。

验证清单：

1. 用备份时的账号能登录。
2. 「系统管理 → 系统状态」里，「依赖与数据面」已部署的组件为「可用」，「版本信息」显示「已是最新」。
3. 打开一个带凭据的配置（通知渠道、云账号或集群），用它的测试功能确认凭据解得开。
4. 随便打开一个附件或头像，确认上传文件恢复了。

清理演练环境（会删除演练项目的数据卷）：

```bash
docker compose -p reborn-drill --env-file /tmp/reborn-drill.env -f compose/docker-compose.yml down -v
rm /tmp/reborn-drill.env
```

## 6. Helm 部署 {#helm}

没有脚本，三样东西分别处理：

- 数据库：外部 PostgreSQL 用它自己的备份；Chart 自带的单节点 PostgreSQL 用 `kubectl -n reborn exec <postgres pod> -- pg_dump -U postgres -Fc reborn > reborn.dump`。
- 上传目录：core 的 PVC（`core.uploads`），或改用 S3 后由对象存储负责。`helm uninstall` 缺省保留这个 PVC（`core.uploads.keep`）。
- 密钥：`kubectl -n reborn get secret reborn -o yaml > reborn-secret.backup.yaml`。`helm uninstall` 不删这个 Secret（`secret.keep`），但删命名空间会。用 `existingSecret` 自己提供 Secret 的，备份那一个。

恢复：先用同一个 Secret（`kubectl apply -f reborn-secret.backup.yaml`）装好 Chart，缩到 0 副本或停掉数据面，`pg_restore` 回库，再 `helm upgrade` 让 pre-upgrade 迁移把库迁到当前版本。

> [!NOTE]
> 以上流程是按脚本的内容写的，脚本本身还没有实跑过。第一次演练时遇到的问题请以脚本的实际行为为准，并反馈修正本文。
