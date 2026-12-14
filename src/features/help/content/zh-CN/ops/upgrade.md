<!-- 同步自 deploy/docs/upgrade.md，不要直接修改：改源文件后运行 node scripts/sync-help-docs.mjs -->

# 升级

路径都相对 `deploy/`。相关文档：安装（见安装包内的 `deploy/docs/install.md`）、[配置参考](configuration.md)、[备份与恢复](backup-restore.md)。

> [!WARNING]
> `compose-upgrade.sh`、`binary-upgrade.sh` 还没有实际运行过，Helm Chart 的升级也没有在真实集群上做过。第一次升级请先在测试环境演练，并且一定先备份。

## 1. 原则

- 一个数据库、一套迁移，迁移脚本在 `backend/core/migrations`，编进 core 的二进制（compose 里的 `migrate` 容器用的就是 core 镜像；安装包里是 `bin/migrate`）。
- 发布顺序固定为：迁移 → core → 各数据面 → 前端。迁移只增不改，按新旧版本可以短暂并存来设计。
- core 与 cmdb 必须同一个版本一起发布。两边共享 `kit/cmdbcontract` 里的采集源配置结构，cmdb 以严格模式解码
  （遇到不认识的字段直接报错），字段有增删时只升一边会让采集任务解码失败。其它数据面也建议与 core 同版本。core 与前端也要一起发布（权限码、接口会一起变）。
- 所有服务用的共享密钥不能变，沿用原来的 env 文件（或 Secret）。
- 新版本新增的必填密钥，安装与升级脚本都会自动补进已有的 env 文件。只补文件里连键名都没有的；键名在（哪怕被注释掉或值为空）就不动，compose 下值为空的必填键会让脚本报错停下，要自己填。非密钥的新选项不会自动加，请对照模板。

升级前的检查：

1. 读第 8 节「本次版本注意事项」，按里面的要求先做检查或改配置。
2. 备份（[备份与恢复](backup-restore.md) 第 2 节）。回滚数据库的唯一可靠办法是恢复这份备份。
3. 改过服务配置文件的，记下改了什么。二进制部署升级后配置文件换成新包里的，要重新改；compose 的覆盖文件、Helm 的 `configOverride` 是整份替换，要对照新版本的配置文件补上新增的段。
4. 作业执行节点、交付执行节点的版本要与平台一致。平台升级后，在各节点上用新版本的安装包、带上同样的参数重跑 `agent-install.sh`（env 文件会被重写）。

## 2. compose 部署

```bash
scripts/compose-backup.sh                    # 先备份，见 backup-restore.md
scripts/compose-upgrade.sh --version 1.3.0   # 把 .env 的 REBORN_VERSION 改成 1.3.0 并拉取该版本的镜像（latest = 最新发布）
```

| 用法 | 行为 |
|---|---|
| `--version <版本>` | 把 `.env` 的 `REBORN_VERSION` 改成这个版本（带不带 `v` 都行；`latest` 会解析成最新发布的版本号）再升级 |
| 不带参数 | 按 `.env` 里现有的 `REBORN_VERSION` 重新拉取。本机有两份源码时改为重新构建 |
| 命令前加 `REBORN_PULL=1` / `REBORN_BUILD=1` | 强制拉取 / 强制从源码构建，两个不能同时设 |

前提：Docker Engine ≥ 23.0、compose 插件 ≥ 2.20，`compose/.env` 已存在（没有则脚本报错，先 `install.sh compose`）。

源码部署（本机有两份源码）：把两个仓库都更新到目标版本的标签，再 `scripts/compose-upgrade.sh`。
部署包本身也要换新：下载新版本的部署包覆盖 `scripts/`、`compose/docker-compose.yml` 等（`get.sh` 会把新版本解到新目录，把旧目录的 `compose/.env` 拷过去即可；`.env` 不在部署包里）。

脚本的顺序：

1. 补齐新版本新增的密钥，准备新镜像（拉取或构建）。
2. 用新镜像执行数据库迁移，这时旧服务还在运行。
3. 更新 core 并等它健康；没有就绪则停止，数据面与前端保持旧版本。
4. 依次更新 notify、cmdb、monitor、job、k8s、ai（打开了 `cicd`、`telemetry` profile 时还有 cicd、telemetry），逐个等健康。
5. 更新 frontend，最后把 compose 文件里其它改动一并对齐。

脚本可以重复执行。中途失败时修复原因后重跑即可：

| 停在哪一步 | 当时的状态 | 处理 |
|---|---|---|
| 拉取镜像失败 | 服务没有变（`.env` 的 `REBORN_VERSION` 已经改成新版本） | 版本号不存在，或访问不了镜像仓库（在 `.env` 里把 `REBORN_IMAGE_PREFIX` 换成镜像站或自己的仓库） |
| 迁移失败 | 服务全是旧版本，数据库可能处于 dirty 状态 | 见第 7 节 |
| core 没有就绪 | 数据库已是新结构，core 是新版本，数据面与前端是旧版本 | 看脚本打印的 core 日志，修复后重跑 |
| 某个数据面没有就绪 | 它之前的服务是新版本，之后的与前端是旧版本 | 同上 |

每个服务缺省等 300 秒（`REBORN_WAIT`）。

升级后检查：

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml ps
```

再打开「系统管理 → 系统状态」：「版本信息」应显示「已是最新」，「依赖与数据面」里已部署的组件应为「可用」，「版本」列是各服务实际在跑的版本号。

## 3. 二进制部署

```bash
sudo scripts/binary-backup.sh                                  # 先备份
sudo scripts/binary-upgrade.sh --version 1.3.0                 # 从 Releases 下载本机架构的安装包（latest = 最新发布）
sudo scripts/binary-upgrade.sh --package reborn-1.3.0-linux-amd64.tar.gz   # 或用本地安装包
```

| 选项 | 作用 |
|---|---|
| `--version V` | 从 Releases 下载这个版本本机架构的安装包并校验 SHA256SUMS；`latest` = 最新发布 |
| `--package PATH` | 用本地安装包（`.tar.gz` 或解开后的目录）。与 `--version` 只能给一个 |
| 两个都不给 | 从新安装包自带的 `deploy/` 里运行时就装这个包；否则下载部署包自带的版本，再否则下载最新发布 |
| `--rollback` | 切回上一个版本，见下文 |
| `--keep N` | 升级后保留最近几个版本的目录，缺省 3 |
| `--prefix DIR` | 安装目录，缺省 `/opt/reborn`（或环境变量 `REBORN_PREFIX`） |

前提：root 运行；本机已经用 `install.sh binary` 装过（有 `/etc/reborn/reborn.env` 和 `current` 链接）；至少有一个已启用的 `reborn@` 服务。安装包的平台与本机不符时脚本拒绝。

顺序：

1. 下载 / 解包到 `/opt/reborn/releases/<版本>`。
2. 补齐 `reborn.env` 里新增的密钥；已启用的服务缺 `/etc/reborn/<服务>.env` 的补上（已有的不动）。
3. 用新版本的 `bin/migrate` 迁移，这时旧服务仍在运行。迁移失败则停止，服务仍是旧版本。
4. 把 `current` 链接切到新版本，重新安装 systemd 单元。
5. 重启 core 并等 `/healthz` 就绪，再逐个重启已启用的数据面。
6. 重载 nginx（前端静态文件随 `current` 切换）。
7. 清理旧版本目录。

升级不会做的事：

- 不重新生成 nginx 站点配置（`reborn.conf` 保持安装时的内容）。
- 不动 NATS（`reborn-nats.service` 与 `/etc/reborn/nats.conf`）。
- 不保留改过的服务配置文件：`current/configs` 换成了新包里的，改动要重新做一遍（[配置参考](configuration.md) 第 10 节）。

core 没有就绪时脚本停止，数据面仍是旧版本但 `current` 已经指向新版本；查 `journalctl -u reborn@core` 修复后重跑，或者回退：

```bash
sudo scripts/binary-upgrade.sh --rollback      # 切回上一个版本并重启全部服务（不回退数据库，见第 7 节）
```

「上一个版本」指 `/opt/reborn/releases/` 下除当前版本之外最近改动过的那个目录，所以被 `--keep` 清理掉的版本回不去。只有一个版本时脚本报「没有可回退的版本」。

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

「系统管理 → 系统状态」的「版本信息」显示同一个核对结果，并列出「数据库结构」与「程序内置结构」两个版本号：

| 页面显示 | 含义 | 处理 |
|---|---|---|
| 已是最新 | 数据库与程序一致 | 无 |
| 有迁移未执行 | 数据库落后于程序，部分功能可能报错；「待执行迁移」是还没执行的迁移个数 | 执行迁移：重跑升级脚本即可 |
| 迁移中途失败 | 版本表处于 dirty 状态，结构可能不完整 | 见第 7 节 |
| 数据库比程序新 | 通常是程序回退了，或滚动发布中旧实例还在 | 把程序升到与数据库匹配的版本 |
| 未知 | 读不到版本表，或核对被设成了 `off` | 稍后刷新；确认 `REBORN_DATA_SCHEMA_CHECK` 的取值 |

页面上的提示文字写的是源码部署的命令（`make migrate`）；compose 与二进制部署请用本文对应小节的命令。

## 7. 迁移失败、dirty 与回滚

某个迁移脚本执行失败时，版本表会被标成 dirty，之后的迁移不会再执行。处理办法：先按报错修复数据库，把版本号写回失败之前的版本，再重跑。
迁移工具有四个子命令：`up`（执行全部未执行的迁移，可重复执行）、`version`（当前版本与 dirty 状态）、`force <版本号>`（只写版本号、不执行 SQL）、`down`（回退最近一个版本）。

升级脚本在迁移失败时提示「见 docs/upgrade.md 第 6 节」，指的就是本节。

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

迁移编号到 0156。新增的迁移都是幂等的，不覆盖已有数据：

- 0142 云厂商枚举：给内置云资源模型的「云厂商」字段补上六个取值（华为云 huawei、百度智能云 baidu、火山引擎 volcengine、金山云 ksyun、天翼云 ctyun、移动云 ecloud）。只追加缺少的，管理员自己加的取值与展示名原样保留。
- 0143 预置角色：新增四个角色 `builtin_viewer`（只读访客）、`builtin_ops`（运维工程师）、`builtin_developer`（研发工程师）、`builtin_oncall`（值班响应）。只包含功能授权（页面、页面元素、接口），不预置数据范围；不会自动绑定给任何用户，也不改动已有角色、授权和用户绑定。已经有同编码的角色时整条跳过。
- 0144 内置智能体：新增四个智能体（故障初查、告警降噪分析、容量与到期巡检、运维日报），全部只读、缺省停用、只有手动触发器，启用之前不会运行也不会调用模型。同时新增一个账号 `builtin_agent`：不能登录（口令列不是合法的哈希），不绑定任何角色；要让智能体查得到数据，需要管理员给它授予只读角色。用户名 `builtin_agent` 已被占用时，账号和智能体都不会创建。
- 0145 内置作业脚本：脚本库新增七个只读脚本（系统概览、磁盘使用、进程排行、监听端口、服务状态、日志检索、连通性检查）。脚本不会自己运行，只有在「快速执行」里选用并提交时才执行，照常过高危命令规则与审批策略。
- 0147 审计中心权限码：登录日志、操作日志、资源变更审计、容器操作审计四个页面的菜单入口收拢到「审计中心」，页面权限码改到 `audit` 名下（`audit.operation_log`、`audit.login_log`、`audit.cmdb`、`audit.k8s`，以及元素 `audit.k8s.replay`）。迁移把已有角色授权里的旧码原样改写成新码，谁原来能看哪个页面升级后不变；接口权限码不变。系统管理、资源管理、容器平台里不再有这四个页面的菜单项，容器平台的「安全审计」分组改名为「变更与凭证」。页面地址改到 `/audit/` 之下，旧地址会自动跳转。core 与前端要一起发布：只升级其中一个时，非超级管理员会暂时看不到这四个页面。
- 0148 三方登录：新增身份源（OIDC / LDAP / 飞书 / 钉钉 / 企业微信）与外部账号绑定的表。没有预置任何身份源，新建的身份源缺省停用，升级后登录方式不变。
- 0149 服务实例登记：core 与各数据面的每个进程周期性写一行心跳，系统状态页据此显示各数据面有没有在跑、是哪个版本、有几个在线实例。
- 0150 监控评估：评估任务多记一个「最近一次完成评估」的时刻，引擎据此容忍少数几轮连续的查询错误，待触发的持续时长不再因为中间一轮查询出错而从头起算。
- 0151 登录失败计数：防爆破的失败计数与短时锁定从各实例的内存改为存库，多实例共用一份。
- 0152 代码平台账号绑定验证：代码源可以登记一个 OAuth 应用，登记后用户绑定代码平台账号要到代码平台授权登录。已有的绑定全部标为未验证，仍然保留。
- 0153 预置角色「研发工程师」收回全局设置：`builtin_developer` 不再带交付总览页的「维护模式 / 探针」「功能开关」两个页面元素及对应的三个写接口，页面本身照常能看。只改这一个预置角色，管理员自建的角色不动。确实要让研发管理这些全局设置时，在角色管理里给相应角色重新勾上。
- 0154 受保护标签：交付应用新增受保护标签规则。存量应用未配置，等同于所有标签都受保护，行为与升级前一致。
- 0155 智能体：新增「输入里带有平台内用户可写的自由文本」标记，带这个标记的运行与会话里写操作不再自动放行，交给人裁决。存量运行与会话保持原行为。
- 0156 作业凭据使用范围：作业凭据新增「允许使用的角色」清单。存量凭据为空，等于不限制；配了之后，提交执行的人须是超级管理员或持有其中任一启用的角色，否则拒绝（403 `JOB_CREDENTIAL_FORBIDDEN`）。

短信与电话通知（迁移 0161）：通知渠道新增「短信」「语音电话」两种类型，由阿里云或腾讯云发出。升级时注意三点：

- 必须执行到迁移 0161。它新增短信 / 语音用到的表和发送任务的「已跳过」状态，不改动已有渠道、路由和订阅；不新建这两类渠道时，通知的行为与升级前一样。
- core 与 notify 必须升级到同一个版本。只升级 core 时，页面上能建出短信、语音渠道，但旧的 notify 不认识这两种类型，发不出去；只升级 notify 时没有入口可配置。
- 语音电话的通话结果、按键认领、未接重拨依赖云厂商回调 notify 的 `/callback/v1/voice/`。安装包自带的网关配置已经转发这个路径；二进制部署要重新套用站点配置模板，前面另有反向代理或 WAF 的要放行，见 [configuration.md](configuration.md) 的「语音通知的供应商回调」。

新增一个可选组件：日志链路数据面（telemetry，日志与链路的检索）。缺省不部署，升级不需要为它新增任何变量，core 的环境变量和启动行为与升级前一样。有相应菜单权限的用户（超级管理员与四个预置角色）会看到新增的「日志与链路」菜单，没启用这个组件时日志检索和链路检索页提示「日志链路服务不可用」；不想让某个角色看到，在角色管理里去掉它的菜单权限。要启用时再按 components.md（见安装包内的 `deploy/docs/components.md`） 第 8 节操作；compose 两个可选组件（`cicd`、`telemetry`）都打开时把 `POSTGRES_MAX_CONNECTIONS` 调到 220 以上。

统一的变更记录（迁移 0162）：各模块零散的配置变更留痕并到一张表 `audit_event`，在审计中心新增的「变更记录」页统一查看。升级时注意：

- 必须执行到迁移 0162。它新建 `audit_event`，把资源模型变更审计、插件操作记录、值班变更记录、代码平台账号绑定记录四张旧表里已有的记录复制进去（记录的 ID 和时间不变，可重复执行）。旧表本次不删，上面加了触发器：迁移之后还没换下去的旧版本进程、或回退到旧版本之后写进旧表的记录，会同步进新表，不会漏。新版本只读写新表。记录很多时这一步的耗时与旧表行数成正比。
- 用户、角色、角色授权的变更从这个版本开始记入变更记录（新建、修改、删除、启停、重置密码、绑定角色、修改授权），此前没有这类记录。
- 新增页面权限「变更记录」（`audit.event`）及两个接口权限（`audit.event.list_events`、`audit.event.list_modules`）。迁移不给任何已有角色授予它，升级后只有超级管理员能看到这个页面；需要的角色到角色管理里勾选。它能看到所有已接入模块的变更内容，按需授予。资源模型变更审计、插件详情、值班分组里原有的记录入口和权限不变。
- 日志与链路的「查询审计」页面归到审计中心：菜单权限码由 `telemetry.audit` 改为 `audit.telemetry`，迁移把已有角色授权原样改写，谁原来能看升级后不变；接口权限码不变。页面地址改为 `/audit/telemetry`，旧地址自动跳转。core 与前端要一起发布：只升级其中一个时，非超级管理员会暂时看不到这个页面。
- 保留期 `data.audit_retention.config_change`（缺省 365 天）现在管整张 `audit_event`，也就是所有模块的变更记录。代码平台账号绑定记录此前不清理，升级后同样按这个保留期清理；要永久保留就把它设为 `0s`。
- 回退：down 迁移会把新表里属于四张旧表的记录写回旧表再删除新表，用户、角色、授权的变更记录没有旧表可回，会丢失。只回退程序、不回退数据库是安全的。

成本管理（迁移 0163）：新增模块「成本管理」，把云账单按天拉到平台里，按产品、地域、项目、部门查看，并支持分摊规则与月度预算。升级时注意：

- 必须执行到迁移 0163（源码部署是 core 的 `make migrate`，三种安装脚本的升级流程自带）。它新建成本管理用到的表，给资源实例表加一个按外部标识查找的索引（账单资源靠它关联到 CMDB 资源），并预置一条通知路由「成本预算告警」和两个通知模板，不改动已有数据。这条路由只绑定迁移那一刻已启用的邮件渠道，当时没有邮件渠道的话要到通知路由里给它选上渠道，否则预算告警发不出去。
- 迁移给四个预置角色（编码没有改过的那几个）补上成本管理的授权：`builtin_viewer`、`builtin_developer`、`builtin_oncall` 得到成本概览和资源成本两个页面，只读，并且只看得到自己所在或负责的部门（含下级）名下的成本——还没有分摊规则时所有成本都是未分摊，这三个角色打开页面是空的；`builtin_ops` 另外得到「查看全部成本」、成本预算、分摊规则、账单账号的全部操作。自建的角色不动，需要的到角色管理里勾选；不想让预置角色看到，在角色管理里去掉对应的菜单权限。「查看全部成本」是成本概览下的按钮权限，它能看到所有账号和部门的金额，按需授予。
- 账单拉取是 core 的后台任务，不需要部署新的服务。接口拉取的云账号要求 core 能出站访问云厂商的账单接口：阿里云 `business.aliyuncs.com`、腾讯云 `billing.tencentcloudapi.com`（HTTPS，443 端口）。core 出不了公网时只能用「文件导入」账号上传账单文件。
- 账单账号的密钥用凭据加密主密钥（`REBORN_NOTIFY_MASTER_KEY`）加密保存。没有配置主密钥时不能新建接口拉取的账号（提示未配置加密主密钥），文件导入账号不受影响。
- core 与前端一起发布。没有账单账号时 core 不会访问任何云厂商的账单接口，其它模块的行为与升级前一样。

到期与闲置（迁移 0164）：成本管理新增页面「到期与闲置」，每小时扫描 CMDB 里的云主机、云数据库、云硬盘、弹性公网 IP，列出包年包月即将到期的资源，以及未挂载的云硬盘、未绑定的弹性公网 IP、已停机的云主机，并且每天提醒一次。升级时注意：

- 必须执行到迁移 0164。它新建两张表（`cost_finding`、`cost_advisor_setting`），预置一条通知路由「到期与闲置提醒」和一个通知模板（事件类型 `cost.advisor.digest`），不改动已有数据。这条路由只绑定迁移那一刻已启用的邮件渠道，当时没有邮件渠道的话要到通知路由里给它选上渠道，否则提醒发不出去。
- 迁移给四个预置角色（编码没有改过的那几个）补上授权：`builtin_viewer`、`builtin_developer`、`builtin_oncall` 得到「到期与闲置」页面，只读，并且只看得到归属在自己所在或负责的部门名下的资源；`builtin_ops` 另外得到「忽略与取消忽略」「修改设置」两个按钮权限。自建的角色不动，需要的到角色管理里勾选。
- 数据来自 CMDB 的云采集，不是账单：没有配置云采集源时这个页面是空的。近 30 天费用取自成本管理的账单，没有接入账单的资源只是不显示费用。
- core 与 cmdb 采集服务要一起升级。云主机的付费方式与到期时间是这个版本才开始采集的，阿里云、腾讯云的云主机要等升级后的下一次采集完成才有到期数据；只升级 core 的话云主机一直不会出现在「即将到期」里。前端同样要一起发布。
- 每日提醒缺省开启：升级后扫描到符合条件的资源，就会在上午 9 点（北京时间）之后发出当天的提醒，一天至多一封。设置里没有填提醒对象时交给通知路由「到期与闲置提醒」决定。不想收到的话，在「到期与闲置」页面的设置里关掉每日提醒。缺省的到期提前天数是 30、7、1 天，闲置观察天数是 7 天，所以闲置资源最早在升级 7 天后才会列出和提醒。

配置变更类留痕的保留期有了缺省值：资源模型变更审计、插件审计、值班变更记录（现在都在变更记录里，见上一段）此前永久保留，现在缺省保留 365 天，升级后 core 会在后台分批删除更早的记录，删除后不可恢复。要继续永久保留，升级前在 core 配置文件里写上 `data.audit_retention.config_change: 0s`（见 `configuration.md`）。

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
