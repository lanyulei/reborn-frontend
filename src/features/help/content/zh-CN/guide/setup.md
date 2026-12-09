# 初始化配置

装好之后要先做的几件事。各依赖和数据面是否就绪可以在 [系统状态](/system/status) 里查看。

## 修改管理员的初始密码 {#admin-password}

在 [个人设置](/account/settings?tab=security) 的「安全设置」里修改。初始密码是公开的，装好后第一件事就是改掉它。

## 创建部门和用户 {#users}

- 在 [部门管理](/system/dept) 里建部门。
- 在 [用户管理](/system/user) 里建用户，并给用户绑定角色。
- 角色在 [角色管理](/system/role) 里维护。系统预置了只读访客、运维工程师、研发工程师、值班响应四个角色，它们不会自动绑定给任何用户。

需要接入企业账号体系时，在 [登录方式](/system/identity) 里配置。

## 启用通知渠道并测试 {#notify}

在 [通知渠道](/notify/channel) 里新建并启用一个渠道，然后用这一行的「测试」发一条通知，确认能收到。

## 添加监控数据源 {#monitor-datasource}

在监控告警的 [数据源管理](/monitor/datasource) 里添加。告警规则和指标查询都依赖数据源。

## 接入容器集群 {#k8s-cluster}

在容器平台的 [集群列表](/k8s/cluster) 里接入。

## 添加资源 {#cmdb}

两种方式任选：在 [资源同步](/cmdb/sync) 里添加同步源，或者在 [资源实例](/cmdb/ci) 里手工录入。

## 创建值班表 {#oncall}

在 [值班分组](/oncall/group) 里先建分组，再进入分组详情创建值班表。

## 系统标题与页脚 {#branding}

系统标题、Logo、页脚文案在 [系统配置](/system/config) 里修改。
