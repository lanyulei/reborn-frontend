/** 持续交付 P3 发布侧：渐进式发布（灰度 / 蓝绿）、GitOps 部署、发布后自动回滚 */
export default {
  'permission.cicd.app.gitops_external': '绑定外部配置仓库',
  'pages.cicd.error.gitopsForbidden':
    '配置仓库不是应用自己的代码仓库，需要管理员或「绑定外部配置仓库」权限才能保存',
  'pages.cicd.gitops.external.hint':
    '配置仓库与应用代码仓库不同时，保存需要「绑定外部配置仓库」权限：提交用的是代码源的令牌，而不是你的个人身份。',
  'permission.cicd.release.promote': '推进灰度 / 蓝绿',
  'permission.cicd.release.abort_rollout': '中止灰度 / 蓝绿',
  'enum.cicd.deployMethod.6': 'GitOps（提交到配置仓库）',
  'pages.cicd.error.rolloutState': '发布当前不能推进或中止',
  'pages.cicd.error.rolloutsNotInstalled': '目标集群没有安装 Argo Rollouts',

  'pages.cicd.rollout.title': '灰度进度',
  'pages.cicd.rollout.strategy.rolling': '滚动更新',
  'pages.cicd.rollout.strategy.canary': '灰度',
  'pages.cicd.rollout.strategy.bluegreen': '蓝绿',
  'pages.cicd.rollout.phase.progressing': '进行中',
  'pages.cicd.rollout.phase.paused': '已暂停',
  'pages.cicd.rollout.phase.healthy': '健康',
  'pages.cicd.rollout.phase.degraded': '异常',
  'pages.cicd.rollout.step.setWeight': '流量 {n}%',
  'pages.cicd.rollout.step.pause': '暂停 {text}',
  'pages.cicd.rollout.step.pauseManual': '等待人工推进',
  'pages.cicd.rollout.step.analysis': '分析',
  'pages.cicd.rollout.step.other': '其它步骤',
  'pages.cicd.rollout.weight': '新版本流量',
  'pages.cicd.rollout.waiting': '正在等待人工推进',
  'pages.cicd.rollout.column.phase': '阶段',
  'pages.cicd.rollout.column.step': '步骤',
  'pages.cicd.rollout.column.ready': '就绪 / 期望',
  'pages.cicd.rollout.column.message': '说明',
  'pages.cicd.rollout.action.promote': '推进',
  'pages.cicd.rollout.action.promoteFull': '全量推进',
  'pages.cicd.rollout.action.abort': '中止',
  'pages.cicd.rollout.promote.done': '已推进',
  'pages.cicd.rollout.promoteFull.title': '跳过剩余步骤，直接全量？',
  'pages.cicd.rollout.promoteFull.description':
    '新版本将立即承接全部流量，剩余的放量与暂停步骤不再执行。',
  'pages.cicd.rollout.promoteFull.done': '已全量推进',
  'pages.cicd.rollout.abort.title': '中止这次灰度发布？',
  'pages.cicd.rollout.abort.description':
    '各目标回到稳定版本，稳定版本继续对外提供服务；本次发布以失败结束。',
  'pages.cicd.rollout.abort.done': '已中止',
  'pages.cicd.rollout.changeSubmitted':
    '目标集群要求变更审批：已提交变更单，执行后生效',
  'pages.cicd.rollout.lastAction': '最近操作：{user} {action} · {time}',
  'pages.cicd.rollout.lastAction.promote': '推进',
  'pages.cicd.rollout.lastAction.promote-full': '全量推进',
  'pages.cicd.rollout.lastAction.abort': '中止',
  'pages.cicd.rollout.lastAction.changes': '变更单（执行后生效）',
  'pages.cicd.rollout.form.strategy': '发布策略',
  'pages.cicd.rollout.form.steps': '灰度步骤',
  'pages.cicd.rollout.form.steps.hint':
    '至多 20 步；暂停 0 秒 = 等待人工推进。留空使用缺省：20% → 等待人工推进 → 50% → 暂停 60 秒 → 100%',
  'pages.cicd.rollout.form.steps.invalid':
    '每一步都要填值：流量 1-100，暂停 0-86400 秒',
  'pages.cicd.rollout.form.step.weight': '设置流量',
  'pages.cicd.rollout.form.step.pause': '暂停',
  'pages.cicd.rollout.form.step.seconds': '秒',
  'pages.cicd.rollout.form.step.add': '添加步骤',
  'pages.cicd.rollout.form.autoPromotion': '自动切流',
  'pages.cicd.rollout.form.autoPromotion.tooltip':
    '新版本就绪后自动切流；关闭时停下等人推进',
  'pages.cicd.rollout.form.previewService': '预览 Service',
  'pages.cicd.rollout.form.previewService.tooltip':
    '另建一个指向新版本的 Service（应用名-preview），切流前可经它验证',
  'pages.cicd.rollout.form.hint.canary':
    '灰度按副本数比例放量（不配置流量路由）：流量 20% 即约 20% 的副本换成新版本，副本数少时比例是近似的。',
  'pages.cicd.rollout.form.hint.bluegreen':
    '蓝绿：新版本全部就绪后切流，切流前旧版本继续对外提供服务。',
  'pages.cicd.rollout.form.hint.workload':
    'Rollout 的策略与步骤写在集群里的 Rollout 对象上，发布时可在发布详情里推进或中止。',
  'pages.cicd.rollout.form.hint.common':
    '目标集群须已安装 Argo Rollouts。已有应用在 Deployment 与 Rollout 之间切换时，旧对象不会自动删除，需要手动清理。',

  'pages.cicd.gitops.unavailable': '环境没有 K8s 目标',
  'pages.cicd.gitops.hint':
    '发布时把本次镜像提交到配置仓库，由集群里的 GitOps 控制器（Argo CD / Flux）同步；平台在此方式下不直接写集群。',
  'pages.cicd.gitops.hint.detail':
    '环境须至少有一个 K8s 目标；此方式不做配置漂移检测。',
  'pages.cicd.gitops.scmSource': '配置仓库代码源',
  'pages.cicd.gitops.scmSource.tooltip':
    '可与应用自己的代码源不同；提交使用该代码源的令牌，须对配置仓库有写权限',
  'pages.cicd.gitops.repo': '配置仓库',
  'pages.cicd.gitops.branch': '目标分支',
  'pages.cicd.gitops.branch.tooltip': '分支须已存在，且代码源令牌可以直接推送',
  'pages.cicd.gitops.kind': '更新方式',
  'pages.cicd.gitops.kind.kustomize': 'Kustomize（images）',
  'pages.cicd.gitops.kind.yaml_path': 'YAML 路径',
  'pages.cicd.gitops.kind.helm_value': 'Helm values',
  'pages.cicd.gitops.path': '文件路径',
  'pages.cicd.gitops.path.hint':
    '可用变量：{vars}；同一环境的多个目标展开到同一文件时只提交一次',
  'pages.cicd.gitops.key': '字段路径',
  'pages.cicd.gitops.key.tooltip':
    '指到标量的点路径，序列用下标（如 spec.template.spec.containers.0.image）；路径须已存在',
  'pages.cicd.gitops.valueFormat': '写入内容',
  'pages.cicd.gitops.valueFormat.image': '完整镜像引用',
  'pages.cicd.gitops.valueFormat.tag': '只写标签',
  'pages.cicd.gitops.valueFormat.digest': '只写摘要',
  'pages.cicd.gitops.doc': '文档下标',
  'pages.cicd.gitops.doc.tooltip':
    '高级：多文档 YAML 文件里要修改的文档，从 0 起',
  'pages.cicd.gitops.helmMode': '写入方式',
  'pages.cicd.gitops.helmMode.image': '镜像映射键',
  'pages.cicd.gitops.helmMode.tag': '标签键',
  'pages.cicd.gitops.imageKey': '镜像映射键',
  'pages.cicd.gitops.imageKey.tooltip':
    '如 image：写其下的 repository 与 tag；文件里已有 digest / registry 键时一并写',
  'pages.cicd.gitops.tagKey': '标签键',
  'pages.cicd.gitops.tagKey.tooltip': '只放标签的单个键，如 app.image.tag',
  'pages.cicd.gitops.imageName': '镜像名',
  'pages.cicd.gitops.imageName.tooltip':
    '要匹配的 images[].name；没有匹配项时追加一项',
  'pages.cicd.gitops.imageName.placeholder': '缺省为镜像仓库地址',
  'pages.cicd.gitops.pin': '固定方式',
  'pages.cicd.gitops.pin.auto': '自动（有摘要时按摘要）',
  'pages.cicd.gitops.pin.digest': '摘要（digest）',
  'pages.cicd.gitops.pin.tag': '标签（newTag）',
  'pages.cicd.gitops.commitMessage': '提交说明',
  'pages.cicd.gitops.commitMessage.tooltip':
    '可含发布变量；发布人的显示名记在提交说明的 Released-by 尾注里',
  'pages.cicd.gitops.commitMessage.placeholder':
    '留空使用缺省说明（应用、版本、环境与发布 ID）',
  'pages.cicd.gitops.waitSync': '等待同步完成',
  'pages.cicd.gitops.waitSync.tooltip':
    '提交后等环境各 K8s 目标上的工作负载跑到新镜像且就绪才算发布成功；关闭时提交即成功',
  'pages.cicd.gitops.commits': '配置仓库提交',
  'pages.cicd.gitops.file.error': '无法预览',
  'pages.cicd.gitops.file.unchanged': '无变化',
  'pages.cicd.gitops.file.unchanged.hint':
    '文件已是目标内容，发布时不会产生提交。',

  'pages.cicd.autoRollback.title': '发布后自动回滚',
  'pages.cicd.autoRollback.mode': '自动回滚',
  'pages.cicd.autoRollback.mode.0': '关闭',
  'pages.cicd.autoRollback.mode.1': '发布失败时',
  'pages.cicd.autoRollback.mode.2': '发布失败或告警时',
  'pages.cicd.autoRollback.window': '告警观察窗（秒）',
  'pages.cicd.autoRollback.window.tooltip': '发布成功后观察多久，60-7200 秒',
  'pages.cicd.autoRollback.hint':
    '回滚以原发布人的身份经正常回滚流程发起，仍受策略、审批与环境锁约束；发布单内的发布、人工中止的灰度不会自动回滚。',
  'pages.cicd.autoRollback.hint.alert':
    '告警模式：发布成功后的观察窗内，出现可归属到该应用的严重告警（标签 namespace + 工作负载，或 app=应用名）且在发布之后触发时回滚。',
  'pages.cicd.autoRollback.tag.1': '失败自动回滚',
  'pages.cicd.autoRollback.tag.2': '失败 / 告警自动回滚',
  'pages.cicd.autoRollback.of': '本次发布是对一次发布的自动回滚。',
  'pages.cicd.autoRollback.viewOrigin': '查看原发布',
  'pages.cicd.autoRollback.by': '本次发布已被自动回滚。',
  'pages.cicd.autoRollback.viewRollback': '查看回滚发布',
  'pages.cicd.autoRollback.watching': '告警观察中，至 {time}',
  'pages.cicd.autoRollback.note': '自动回滚：{note}',
};
