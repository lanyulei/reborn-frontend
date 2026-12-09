/** 持续交付 P2：总览指标 / 探针 / 功能开关 / 漂移 / AI / 制品 / 变更标注 */
export default {
  // P2:cicdInsight keys
  'permission.cicd.overview.features': '功能开关',
  'permission.cicd.pipeline.generate': 'AI 生成流水线',
  'permission.cicd.run.explain': 'AI 解释失败',
  'permission.cicd.run.debug': '调试终端',

  'pages.cicd.error.featureDisabled': '该功能已被管理员关闭',
  'pages.cicd.error.aiUnavailable': 'AI 助手暂不可用',
  'pages.cicd.error.debugUnavailable':
    '调试终端当前不可用：作业未失败、工作区已过期或执行节点已离线',

  // 总览：新增指标
  'pages.cicd.overview.queueWait': '排队等待（1 小时）',
  'pages.cicd.overview.queueWait.tooltip':
    '近 1 小时开始执行的作业从排队到开始的平均等待时间',
  'pages.cicd.overview.queueWait.p95': 'P95 {text}',
  'pages.cicd.overview.infraRate24h': '24 小时平台失败率',
  'pages.cicd.overview.infraRate24h.tooltip':
    '近 24 小时结束的作业里基础设施类失败所占比例；按作业计，不是运行数',
  'pages.cicd.overview.releaseRate7d': '7 天发布成功率',
  'pages.cicd.overview.releaseRate7d.tooltip': '近 7 天已结束发布中成功的比例',
  'pages.cicd.overview.capacityUsed': '容量使用',
  'pages.cicd.overview.capacityUsed.tooltip': '正在执行的作业数 / 节点总容量',
  'pages.cicd.overview.policyBlocks24h': '24 小时策略拦截',
  'pages.cicd.overview.policyBlocks24h.tooltip': '近 24 小时被策略拦截的次数',

  // 探针
  'pages.cicd.probe.title': '平台探针',
  'pages.cicd.probe.help':
    '选一条极小的、绑定了应用的流水线，按间隔以其负责人身份自动运行，先于用户发现平台问题；结果显示在这里。',
  'pages.cicd.probe.enabled': '启用探针',
  'pages.cicd.probe.pipeline': '探针流水线',
  'pages.cicd.probe.pipeline.placeholder':
    '搜索流水线（已启用、绑定了应用、非发布流水线）',
  'pages.cicd.probe.interval': '运行间隔（分钟）',
  'pages.cicd.probe.lastRun': '最近一次',
  'pages.cicd.probe.noRun': '尚未运行',
  'pages.cicd.probe.successRate24h': '24 小时成功率',
  'pages.cicd.probe.saved': '探针设置已保存',
  'pages.cicd.probe.featureOff': '探针功能已关闭，设置不会生效',

  // 功能开关
  'pages.cicd.features.title': '功能开关',
  'pages.cicd.features.help':
    '关闭的功能会隐藏入口并拒绝相关操作，已有数据保留；再次开启即恢复。',
  'pages.cicd.features.key.kubernetes_executor': 'Kubernetes 执行器',
  'pages.cicd.features.key.policy': '策略治理',
  'pages.cicd.features.key.debug_terminal': '调试终端',
  'pages.cicd.features.key.form_manifest': '表单生成清单',
  'pages.cicd.features.key.release_train': '发布单',
  'pages.cicd.features.key.ai': 'AI 助手',
  'pages.cicd.features.key.probe': '平台探针',
  'pages.cicd.features.confirm.title': '关闭「{name}」？',
  'pages.cicd.features.confirm.description':
    '关闭后相关入口会隐藏，正在使用该功能的操作会被拒绝。',
  'pages.cicd.features.saved': '功能开关已更新',
  'pages.cicd.features.noPermission': '需要「功能开关」权限',

  // 流水线模板引用 / 升级
  'pages.cicd.pipeline.template': '模板',
  'pages.cicd.pipeline.template.upgrade.available':
    '模板 {ref} 有新的已发布版本，可升级到最新版本。',
  'pages.cicd.pipeline.template.upgrade.action': '升级模板',
  'pages.cicd.pipeline.template.upgrade.confirm.title': '升级到模板最新版本？',
  'pages.cicd.pipeline.template.upgrade.confirm.description':
    '会用保存的模板参数重新渲染并覆盖当前定义；此前的定义可在「版本历史」里回看与恢复。',
  'pages.cicd.pipeline.template.upgraded': '已升级到模板最新版本',
  'pages.cicd.template.canary': '灰度',

  // AI：生成流水线
  'pages.cicd.assist.generate': '让助手生成',
  'pages.cicd.assist.generate.title': '让助手生成流水线',
  'pages.cicd.assist.generate.hint':
    '描述想要的流水线（做什么、怎么测、怎么构建、部署到哪），助手生成 YAML 并通过编译校验后由你确认采用；不会发送凭据与变量值。',
  'pages.cicd.assist.generate.description': '需求描述',
  'pages.cicd.assist.generate.description.placeholder':
    '例如：Go 服务，先跑单元测试，再构建镜像推送到仓库，成功后部署到 dev 环境',
  'pages.cicd.assist.generate.language': '主要语言',
  'pages.cicd.assist.generate.deployEnv': '部署环境',
  'pages.cicd.assist.generate.run': '生成',
  'pages.cicd.assist.generate.regenerate': '重新生成',
  'pages.cicd.assist.generate.apply': '采用',
  'pages.cicd.assist.generate.notes': '助手说明',
  'pages.cicd.assist.generate.lintOk': '编译校验通过',
  'pages.cicd.assist.generate.lintIssues':
    '编译校验未通过（{n} 个问题），采用后请修正',
  'pages.cicd.assist.generate.applied': '已填入定义',
  'pages.cicd.assist.generate.drawerHint': '将使用助手生成的定义创建流水线',
  'pages.cicd.assist.generate.projectRequired': '先选择项目',

  // AI：解释失败
  'pages.cicd.assist.explain': '让助手分析',
  'pages.cicd.assist.explain.title': '失败分析 #{number}',
  'pages.cicd.assist.explain.loading': '正在读取失败作业的步骤与日志尾部…',
  'pages.cicd.assist.explain.conclusion': '结论',
  'pages.cicd.assist.explain.causes': '可能原因',
  'pages.cicd.assist.explain.fixes': '修复建议',
  'pages.cicd.assist.explain.links': '相关链接',
  'pages.cicd.assist.explain.retry': '重新分析',
  'pages.cicd.assist.category.user': '代码 / 测试',
  'pages.cicd.assist.category.config': '定义 / 配置',
  'pages.cicd.assist.category.policy': '策略拦截',
  'pages.cicd.assist.category.infra': '平台问题',
  'pages.cicd.assist.category.waiting': '等待中',

  // 漂移
  'pages.cicd.drift.tag': '漂移',
  'pages.cicd.drift.expected': '期望镜像',
  'pages.cicd.drift.actual': '实际镜像',
  'pages.cicd.drift.checkedAt': '检测时间',
  'pages.cicd.drift.unknown': '无法取到',
  'pages.cicd.drift.check': '检测漂移',
  'pages.cicd.drift.check.tooltip':
    '把各环境当前发布的镜像与集群实际运行的镜像比较（后台每 10 分钟也会自动扫一轮）',
  'pages.cicd.drift.checked': '已检测 {n} 个环境，{drifted} 个有漂移',

  // 运行制品
  'pages.cicd.run.artifacts': '制品',
  'pages.cicd.run.artifacts.hint':
    '由 upload-artifact 步骤产出；归档由引擎保管，到期自动清理，这里只展示元数据。',
  'pages.cicd.run.artifact.name': '名称',
  'pages.cicd.run.artifact.job': '作业',
  'pages.cicd.run.artifact.size': '大小',
  'pages.cicd.run.artifact.entries': '条目数',
  'pages.cicd.run.artifact.expire': '到期时间',

  // 监控：变更标注
  'pages.monitor.alert.changeMark.release': '发布',
  'pages.monitor.alert.changeMark.rollback': '回滚',
  'pages.monitor.alert.changeMark.view': '查看',

  // P3 流水线侧：矩阵作业 / 供应链 / 评论命令 / DORA
  'pages.cicd.features.key.matrix': '矩阵作业',
  'pages.cicd.features.desc.matrix':
    '关闭后含矩阵作业（strategy.matrix）的流水线在创建运行时被拒绝',
  'pages.cicd.features.key.supply_chain': '供应链',
  'pages.cicd.features.desc.supply_chain': 'SBOM、镜像签名与版本的来源证明',
  'pages.cicd.features.key.progressive_delivery': '灰度 / 蓝绿发布',
  'pages.cicd.features.desc.progressive_delivery':
    '基于 Argo Rollouts 的灰度与蓝绿发布',
  'pages.cicd.features.key.gitops': 'GitOps 部署',
  'pages.cicd.features.desc.gitops':
    '把新镜像提交到配置仓库，由 Argo CD / Flux 同步',
  'pages.cicd.features.key.auto_rollback': '自动回滚',
  'pages.cicd.features.desc.auto_rollback':
    '发布失败或观察窗内出现新告警时自动回滚',
  'pages.cicd.features.key.mr_command': '评论命令',
  'pages.cicd.features.desc.mr_command':
    '在合并请求下评论 /retest、/cancel、/deploy',
  'pages.cicd.features.key.dora': 'DORA 指标',
  'pages.cicd.features.desc.dora':
    '部署频率、变更前置时间、变更失败率、服务恢复时间',
  'pages.cicd.dora.tab.runs': '运行统计',
  'pages.cicd.dora.tab.dora': 'DORA 指标',
  'pages.cicd.dora.allApps': '全部应用',
  'pages.cicd.dora.featureDisabled':
    'DORA 指标功能已关闭，请管理员在「交付总览 → 功能开关」中开启',
  'pages.cicd.dora.tier.elite': '精英',
  'pages.cicd.dora.tier.high': '高',
  'pages.cicd.dora.tier.medium': '中',
  'pages.cicd.dora.tier.low': '低',
  'pages.cicd.dora.tier.none': '数据不足',
  'pages.cicd.dora.previous': '上期 {value}',
  'pages.cicd.dora.previous.none': '上期无数据',
  'pages.cicd.dora.better': '改善',
  'pages.cicd.dora.worse': '变差',
  'pages.cicd.dora.frequency': '部署频率',
  'pages.cicd.dora.frequency.tooltip':
    '成功的部署发布数 ÷ 天数（不含回滚与仅配置的发布）',
  'pages.cicd.dora.perDay': '{n} 次/天',
  'pages.cicd.dora.deployments': '共 {n} 次部署',
  'pages.cicd.dora.leadTime': '变更前置时间',
  'pages.cicd.dora.leadTime.tooltip': '提交 → 发布成功的中位数（P50）',
  'pages.cicd.dora.failureRate': '变更失败率',
  'pages.cicd.dora.failureRate.tooltip':
    '（失败 + 成功后 24 小时内被回滚）÷（成功 + 失败）',
  'pages.cicd.dora.failureCounts': '失败 {failed} · 被回滚 {rolledBack}',
  'pages.cicd.dora.restore': '服务恢复时间',
  'pages.cicd.dora.restore.tooltip':
    '失败 / 被回滚的部署结束 → 同应用同环境下一次成功发布结束的中位数（P50）',
  'pages.cicd.dora.note.approx': '{n} 次发布缺少提交时间，按版本创建时间近似。',
  'pages.cicd.dora.note.unrestored':
    '{n} 次失败至今没有后续成功发布，未计入恢复时间。',
  'pages.cicd.dora.trend.deployments': '部署与失败',
  'pages.cicd.dora.trend.leadTime': '变更前置时间（P50）',
  'pages.cicd.dora.bucket.day': '按天',
  'pages.cicd.dora.bucket.week': '按周',
  'pages.cicd.dora.series.deployments': '部署',
  'pages.cicd.dora.series.failures': '失败 / 被回滚',
  'pages.cicd.dora.byApp': '应用排行（部署数前 20）',
};
