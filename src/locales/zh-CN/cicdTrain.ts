/** 持续交付 P2：发布单 / 分批 / 主机部署 / 表单清单 */
export default {
  'menu.cicd.release-train-detail': '发布单详情',
  'permission.cicd.release.train': '管理发布单',
  'permission.cicd.release.resume': '继续分批发布',

  'enum.cicd.deployMethod.4': '表单生成标准清单',
  'enum.cicd.deployMethod.5': '主机（作业模板）',
  'enum.cicd.trainStatus.1': '草稿',
  'enum.cicd.trainStatus.2': '待审批',
  'enum.cicd.trainStatus.3': '执行中',
  'enum.cicd.trainStatus.4': '批间暂停',
  'enum.cicd.trainStatus.5': '成功',
  'enum.cicd.trainStatus.6': '失败',
  'enum.cicd.trainStatus.7': '已取消',
  'enum.cicd.trainStatus.8': '审批未通过',

  // 发布记录页签 / 发布详情的分批与发布单信息
  'pages.cicd.release.tab.releases': '发布记录',
  'pages.cicd.release.tab.trains': '发布单',
  'pages.cicd.release.column.train': '所属发布单',
  'pages.cicd.release.action.resume': '继续下一批',
  'pages.cicd.release.batchWaiting.hint':
    '当前批已完成，等待确认后继续部署下一批目标',
  'pages.cicd.release.resume.title': '继续部署下一批？',
  'pages.cicd.release.resume.description': '将对下一批部署目标应用同一镜像。',
  'pages.cicd.release.resume.done': '已继续下一批',

  // 发布单
  'pages.cicd.train.create': '新建发布单',
  'pages.cicd.train.edit.title': '编辑发布单：{title}',
  'pages.cicd.train.loadFailed': '发布单加载失败',
  'pages.cicd.train.column.title': '标题',
  'pages.cicd.train.column.batch': '批号',
  'pages.cicd.train.column.batches': '批次',
  'pages.cicd.train.column.release': '发布',
  'pages.cicd.train.column.error': '错误',
  'pages.cicd.train.filter.mine': '只看我发起的',
  'pages.cicd.train.batchProgress': '第 {current} / {total} 批',
  'pages.cicd.train.batchNo': '第 {n} 批',
  'pages.cicd.train.batchApps': '{n} 个应用',
  'pages.cicd.train.batchPrefix': '批',
  'pages.cicd.train.releaseMark': '发布单 · 第 {n} 批',
  'pages.cicd.train.openTrain': '查看发布单',
  'pages.cicd.train.openRelease': '查看发布',
  'pages.cicd.train.items': '发布条目',
  'pages.cicd.train.items.add': '添加应用',
  'pages.cicd.train.items.required': '至少一个条目',
  'pages.cicd.train.items.duplicateApp': '同一应用只能出现一次',
  'pages.cicd.train.items.hint':
    '同批并行、按批串行；任一条目失败即停止后续批次。应用须已绑定该环境。',
  'pages.cicd.train.item.pending': '待执行',
  'pages.cicd.train.form.hint':
    '发布单把一个环境里多个应用的发布汇总为一次预览、一次审批（环境需审批时），按批执行。',
  'pages.cicd.train.form.pauseBetween': '批间暂停',
  'pages.cicd.train.form.pauseBetween.tooltip':
    '每批完成后暂停，人工确认「继续下一批」后再执行',
  'pages.cicd.train.action.preview': '预览',
  'pages.cicd.train.action.submit': '提交',
  'pages.cicd.train.action.resume': '继续下一批',
  'pages.cicd.train.action.cancel': '取消发布单',
  'pages.cicd.train.action.rollback': '回滚',
  'pages.cicd.train.submit.title': '提交发布单？',
  'pages.cicd.train.submit.description':
    '环境需审批时将创建一张审批工单，通过后自动开始执行；否则立即开始第 1 批。',
  'pages.cicd.train.submitted': '已提交',
  'pages.cicd.train.resume.title': '继续执行第 {n} 批？',
  'pages.cicd.train.resume.description': '将开始部署下一批条目。',
  'pages.cicd.train.resumed': '已继续',
  'pages.cicd.train.cancel.title': '取消这张发布单？',
  'pages.cicd.train.cancel.description':
    '将尽力取消进行中的发布，已完成的条目不会自动回滚。',
  'pages.cicd.train.cancelled': '已请求取消',
  'pages.cicd.train.rollback.title': '回滚这张发布单？',
  'pages.cicd.train.rollback.description':
    '对发布成功的条目按批号倒序逐个创建回滚发布（各自走发布流程，含审批）。',
  'pages.cicd.train.rollback.done': '已创建 {n} 个回滚发布',
  'pages.cicd.train.rollback.partial': '部分条目未能创建回滚发布',
  'pages.cicd.train.pendingApproval.hint': '等待审批通过后自动开始执行',
  'pages.cicd.train.paused.hint': '第 {n} 批已完成，等待确认后继续下一批',
  'pages.cicd.train.preview.title': '预览：{title}',
  'pages.cicd.train.preview.approval':
    '环境要求审批，将为整单创建一张「{template}」工单',
  'pages.cicd.train.preview.summary': '共 {items} 个条目，分 {batches} 批执行',

  // 工作台
  'pages.cicd.workbench.trains': '发布单',

  // 项目 / 环境：合并请求保留、主机目标、分批
  'pages.cicd.project.form.retentionDaysMr': '合并请求运行保留天数',
  'pages.cicd.project.form.retentionDaysMr.tooltip':
    '合并请求触发的运行保留天数（缺省 30，其余运行按保留期）',
  'pages.cicd.env.target.kind.k8s': 'Kubernetes',
  'pages.cicd.env.target.kind.host': '主机',
  'pages.cicd.env.target.jobTemplate': '作业模板',
  'pages.cicd.env.target.params.key': '参数名',
  'pages.cicd.env.target.params.add': '添加参数映射',
  'pages.cicd.env.target.params.hint': '模板参数名 → 值，值可用变量：{vars}',
  'pages.cicd.env.batch': '分批发布',
  'pages.cicd.env.batchSize': '每批目标数',
  'pages.cicd.env.batchSize.tooltip': '多个部署目标时每批部署几个；0 = 不分批',
  'pages.cicd.env.batchPause': '批间暂停',
  'pages.cicd.env.batchPause.tooltip':
    '每批完成后等待人工确认「继续下一批」再继续；只在分批时有效',
  'pages.cicd.env.batchTag': '每批 {n} 个',
  'pages.cicd.env.batchTag.pause': '每批 {n} 个 · 批间暂停',

  // 应用环境绑定：表单清单 / 主机
  'pages.cicd.appEnv.hostUnavailable': '仅主机应用且环境有主机目标',
  'pages.cicd.appEnv.host.hint':
    '发布时按环境主机目标的作业模板执行，镜像 / 版本 / 制品等以参数映射注入。',
  'pages.cicd.appEnv.form.hint':
    '发布时按下列参数生成 Deployment + Service 标准清单并 apply（标签 app=应用名，镜像 = 发布镜像）。',
  'pages.cicd.appEnv.form.replicas': '副本数',
  'pages.cicd.appEnv.form.port': 'Service 端口',
  'pages.cicd.appEnv.form.targetPort': '容器端口',
  'pages.cicd.appEnv.form.targetPort.tooltip': '留空 = 同 Service 端口',
  'pages.cicd.appEnv.form.targetPort.same': '同 Service 端口',
  'pages.cicd.appEnv.form.serviceType': 'Service 类型',
  'pages.cicd.appEnv.form.cpu': 'CPU',
  'pages.cicd.appEnv.form.memory': '内存',
  'pages.cicd.appEnv.form.resources.tooltip':
    'requests = limits，K8s 数量格式（如 500m / 256Mi）；空 = 不限',
  'pages.cicd.appEnv.form.healthPath': '健康检查路径',
  'pages.cicd.appEnv.form.healthPath.tooltip':
    '就绪 / 存活探针的 HTTP 路径；空 = 不加探针',
  'pages.cicd.appEnv.form.env': '容器环境变量',
  'pages.cicd.appEnv.form.env.tooltip': `值可含 \${IMAGE} \${VERSION} \${APP} \${ENV} \${PROJECT} \${NAMESPACE}`,
};
