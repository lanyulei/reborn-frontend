<!-- 同步自 deploy/docs/upgrade.md，不要直接修改：改源文件后运行 node scripts/sync-help-docs.mjs -->

# 升级

路径都相对 `deploy/`。相关文档：安装（见安装包内的 `deploy/docs/install.md`）、[配置参考](configuration.md)、[备份与恢复](backup-restore.md)。

说明：`compose-upgrade.sh`、`binary-upgrade.sh` 还没有实际运行过，Helm Chart 的升级也没有在真实集群上做过。第一次升级请先在测试环境演练，并且一定先备份。

## 1. 原则

- 一个数据库、一套迁移，迁移脚本在 `backend/core/migrations`，编进 core 的二进制（compose 里的 `migrate` 容器用的就是 core 镜像；安装包里是 `bin/migrate`）。
- 发布顺序固定为：迁移 → core → 各数据面 → 前端。迁移只增不改，按新旧版本可以短暂并存来设计。
- core 与 cmdb 必须同一个版本一起发布。两边共享 `kit/cmdbcontract` 里的采集源配置结构，cmdb 以严格模式解码
  （遇到不认识的字段直接报错），字段有增删时只升一边会让采集任务解码失败。其它数据面也建议与 core 同版本。core 与前端也要一起发布（权限码、接口会一起变）。
- 所有服务用的共享密钥不能变，沿用原来的 env 文件（或 Secret）。
- 新版本新增的必填密钥，三个安装 / 升级脚本都会自动补进已有的 env 文件（只补文件里连键名都没有的）；非密钥的新选项不会自动加，请对照模板。

## 2. compose 部署

```bash
scripts/compose-backup.sh                    # 先备份，见 backup-restore.md
scripts/compose-upgrade.sh --version 1.3.0   # 把 .env 的 REBORN_VERSION 改成 1.3.0 并拉取该版本的镜像（latest = 最新发布）
```

源码部署（本机有两份源码）：把两个仓库都更新到目标版本的标签，再 `scripts/compose-upgrade.sh`（检测到源码就重新构建；`REBORN_PULL=1` 改为拉取）。
部署包本身也要换新：下载新版本的部署包覆盖 `scripts/`、`compose/docker-compose.yml` 等（`get.sh` 会把新版本解到新目录，把旧目录的 `compose/.env` 拷过去即可；`.env` 不在部署包里）。

脚本的顺序：

1. 补齐新版本新增的密钥，准备新镜像（拉取或构建）。
2. 用新镜像执行数据库迁移，这时旧服务还在运行。
3. 更新 core 并等它健康；没有就绪则停止，数据面与前端保持旧版本。
4. 依次更新 notify、cmdb、monitor、job、k8s、ai（打开了 `cicd` profile 时还有 cicd），逐个等健康。
5. 更新 frontend，最后把 compose 文件里其它改动一并对齐。

脚本可以重复执行。中途失败时修复原因后重跑即可。

升级后检查：

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml ps
```

再打开「系统管理 → 系统状态」，确认各组件就绪、数据库结构版本一致。

## 3. 二进制部署

```bash
sudo scripts/binary-backup.sh                                  # 先备份
sudo scripts/binary-upgrade.sh --version 1.3.0                 # 从 Releases 下载本机架构的安装包（latest = 最新发布）
sudo scripts/binary-upgrade.sh --package reborn-1.3.0-linux-amd64.tar.gz   # 或用本地安装包
```

顺序：下载 / 解包到 `/opt/reborn/releases/<版本>` → 补齐新增密钥 → 用新版本的 `bin/migrate` 迁移（旧服务仍在运行）→ 把 `current` 链接切到新版本
→ 重启 core 并等健康 → 逐个重启已启用的数据面 → 重载 nginx（前端静态文件随 `current` 切换）→ 清理旧版本，缺省保留最近 3 个（`--keep N`）。

core 没有就绪时脚本停止，数据面仍是旧版本但 `current` 已经指向新版本；查 `journalctl -u reborn@core` 修复后重跑，或者回退：

```bash
sudo scripts/binary-upgrade.sh --rollback      # 切回上一个版本并重启全部服务（不回退数据库，见第 7 节）
```

## 4. Helm 部署

```bash
helm upgrade reborn oci://ghcr.io/lanyulei/charts/reborn --version <新版本> -n reborn -f my-values.yaml
# 或部署包里的脚本：./install.sh helm --tag <新版本> [-f my-values.yaml] [--oci] [--build]
```

自己的取值照旧用 `-f my-values.yaml` 传入（不要依赖 `--reuse-values`，新版本 Chart 的新缺省值会被旧值盖住）。
迁移由 pre-upgrade 钩子的 Job 执行，成功后才更新各 Deployment。与脚本不同，Helm 在迁移完成后同时滚动更新全部服务。
细节见 helm/reborn/README.md（见安装包内的 `deploy/helm/reborn/README.md`） 的「升级」一节。

## 5. 源码部署与本地开发

```bash
cd backend
make migrate            # 把开发库与集成测试库（库名换成 reborn_test）都迁到最新；DSN 取 backend/.env
```

然后按「core → 数据面」的顺序重启各服务。在 `backend/core/` 目录下还有：

```bash
make migrate-version              # 当前版本与 dirty 状态
make migrate-down                 # 回退最近一个版本
make migrate-force VERSION=<n>    # 只写版本号、不执行 SQL，用于修复 dirty
```

## 6. 数据库结构版本核对

core 启动时可以核对数据库版本与自身内嵌迁移是否一致，由 `REBORN_DATA_SCHEMA_CHECK` 控制：

| 取值 | 行为 |
|---|---|
| `off` | 不查 |
| `warn`（缺省） | 打一行日志，照常启动；不一致时 `/healthz` 多一行 `schema: …`，系统状态页也会显示 |
| `strict` | 数据库落后或处于 dirty 状态时拒绝启动；数据库比程序新不拦 |

`strict` 适合自己编排发布顺序的部署，用来防止「忘了跑迁移就起了新版本」。三种安装脚本的顺序已经保证迁移先于 core。
取值说明详见 [配置参考](configuration.md)。

## 7. 迁移失败、dirty 与回滚

某个迁移脚本执行失败时，版本表会被标成 dirty，之后的迁移不会再执行。处理办法：先按报错修复数据库，把版本号写回失败之前的版本，再重跑。

compose：

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml \
  run --rm --no-deps migrate -conf /app/configs version
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml \
  run --rm --no-deps migrate -conf /app/configs force <失败前的版本号>
scripts/compose-upgrade.sh
```

二进制（环境变量取 `/etc/reborn/reborn.env`，下面的写法把它导出到当前 shell）：

```bash
set -a; . /etc/reborn/reborn.env; set +a
/opt/reborn/releases/<新版本>/bin/migrate -conf /opt/reborn/releases/<新版本>/configs/core version
/opt/reborn/releases/<新版本>/bin/migrate -conf /opt/reborn/releases/<新版本>/configs/core force <失败前的版本号>
sudo scripts/binary-upgrade.sh --package <新安装包>
```

源码部署：在 `backend/core/` 下 `make migrate-force VERSION=<失败前的版本号>`，再 `make migrate`。

回滚方面，实际上应当把迁移当作只能向前：

- 目前每个迁移都带 down 文件，但 down 一次只回退一个版本，而且不少 down 是有损或有条件的。例如预置数据类的迁移，down 只删除没被改动、没被使用的预置行，其余保留；删表删列的 down 会丢数据。逐个版本往回退没有做过验证。
- 回退最近一个版本的命令是存在的（把上面的 `force <版本号>` 换成 `down`；源码：`make migrate-down`），但要用新版本的镜像 / 二进制执行，旧版本里没有新迁移的 down 文件。
- 只回退程序、不回退数据库通常可行（`binary-upgrade.sh --rollback` 做的就是这个；compose 把源码切回旧版本重跑升级脚本，Helm 用 `helm rollback`）：迁移只增不改，`strict` 模式也不拦「数据库比程序新」。但这依赖具体版本的改动，没有逐版本保证，而且 core 与 cmdb 仍须回到同一个版本。
- 可靠的回滚办法是恢复升级前的备份（`compose-restore.sh` / `binary-restore.sh`），代价是丢掉升级之后产生的数据。所以升级前务必备份。

## 8. 本次版本注意事项

迁移编号到 0147。新增的迁移都是幂等的，不覆盖已有数据：

- 0142 云厂商枚举：给内置云资源模型的「云厂商」字段补上六个取值（华为云 huawei、百度智能云 baidu、火山引擎 volcengine、金山云 ksyun、天翼云 ctyun、移动云 ecloud）。只追加缺少的，管理员自己加的取值与展示名原样保留。
- 0143 预置角色：新增四个角色 `builtin_viewer`（只读访客）、`builtin_ops`（运维工程师）、`builtin_developer`（研发工程师）、`builtin_oncall`（值班响应）。只包含功能授权（页面、页面元素、接口），不预置数据范围；不会自动绑定给任何用户，也不改动已有角色、授权和用户绑定。已经有同编码的角色时整条跳过。
- 0144 内置智能体：新增四个智能体（故障初查、告警降噪分析、容量与到期巡检、运维日报），全部只读、缺省停用、只有手动触发器，启用之前不会运行也不会调用模型。同时新增一个账号 `builtin_agent`：不能登录（口令列不是合法的哈希），不绑定任何角色；要让智能体查得到数据，需要管理员给它授予只读角色。用户名 `builtin_agent` 已被占用时，账号和智能体都不会创建。
- 0145 内置作业脚本：脚本库新增七个只读脚本（系统概览、磁盘使用、进程排行、监听端口、服务状态、日志检索、连通性检查）。脚本不会自己运行，只有在「快速执行」里选用并提交时才执行，照常过高危命令规则与审批策略。
- 0147 审计中心权限码：登录日志、操作日志、资源变更审计、容器操作审计四个页面的菜单入口收拢到「审计中心」，页面权限码改到 `audit` 名下（`audit.operation_log`、`audit.login_log`、`audit.cmdb`、`audit.k8s`，以及元素 `audit.k8s.replay`）。迁移把已有角色授权里的旧码原样改写成新码，谁原来能看哪个页面升级后不变；接口权限码不变。系统管理、资源管理、容器平台里不再有这四个页面的菜单项，容器平台的「安全审计」分组改名为「变更与凭证」。页面地址改到 `/audit/` 之下，旧地址会自动跳转。core 与前端要一起发布：只升级其中一个时，非超级管理员会暂时看不到这四个页面。

配置变更类留痕的保留期有了缺省值：资源模型变更审计、插件审计、值班变更记录此前永久保留，现在缺省保留 365 天，升级后 core 会在后台分批删除更早的记录，删除后不可恢复。要继续永久保留，升级前在 core 配置文件里写上 `data.audit_retention.config_change: 0s`（见 `configuration.md`）。

升级前要检查的一件事：云采集新增了六家云厂商，`huawei`、`baidu`、`volcengine`、`ksyun`、`ctyun`、`ecloud` 现在是内置采集器的保留名，
新登记的插件不能再用这些名字。如果之前装过同名的 CMDB 采集插件，升级后的行为没有验证过，请在升级前查一下：

```sql
SELECT i.name, b.name AS bundle
  FROM plugin_item i JOIN plugin_bundle b ON b.id = i.bundle_id
 WHERE i.group_code = 'cmdb'
   AND i.name IN ('huawei', 'baidu', 'volcengine', 'ksyun', 'ctyun', 'ecloud');
```

compose 部署可以这样执行：

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml \
  exec -T postgres psql -U postgres -d reborn -c "<上面的 SQL>"
```

查到结果时，先把对应的插件改名或下线（连同引用它的采集源一起处理），再升级。没有装过插件的环境查询结果为空，可以直接升级。
`plugin_item` 表是迁移 0096 建的，从更早的版本升级上来时表不存在，也就不存在这个问题。

另外，这一版 core 与 cmdb 的采集源配置结构有增加（多地域、多类资源、六家新厂商），两个服务务必同版本发布。
