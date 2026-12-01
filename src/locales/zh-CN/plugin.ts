/** 插件管理页文案（系统管理 → 插件管理） */
export default {
  'enum.plugin.group.notify': '通知渠道',
  'enum.plugin.group.cmdb': '资源采集器',
  'enum.plugin.state.running': '运行中',
  'enum.plugin.state.stopped': '未运行',
  'enum.plugin.state.backoff': '退避中',
  'enum.plugin.state.quarantined': '已隔离',
  'enum.plugin.state.disabled': '已停用',
  'enum.plugin.state.failed': '加载失败',
  'pages.system.plugin.intro':
    '将插件文件（含清单与签名）放入各宿主实例的插件目录，系统自动发现，在「待登记」中确认即可，无需手工录入。版本与插件信息取自清单，加载时与程序逐项核对，不一致则不生效。',
  'pages.system.plugin.search.placeholder': '包名 / 备注',
  'pages.system.plugin.edit.title': '编辑插件包：{name}',
  'pages.system.plugin.detail.title': '插件包：{name}',
  'pages.system.plugin.detail.revision': '规格版本 {n}',
  'pages.system.plugin.detail.signed': '已签名',
  'pages.system.plugin.detail.unsigned': '未签名',
  'pages.system.plugin.column.name': '包名',
  'pages.system.plugin.column.group': '分组',
  'pages.system.plugin.column.version': '版本',
  'pages.system.plugin.column.items': '插件',
  'pages.system.plugin.column.instances': '实例',
  'pages.system.plugin.column.instances.tooltip':
    '近 2 分钟内有上报的宿主实例。加载失败、被隔离，或还没跟上当前规格版本的实例算异常。',
  'pages.system.plugin.instances.none': '暂无实例',
  'pages.system.plugin.instances.ok': '{total} 个正常',
  'pages.system.plugin.instances.failed': '{failed} / {total} 异常',
  'pages.system.plugin.action.detail': '详情',
  'pages.system.plugin.action.enable': '启用',
  'pages.system.plugin.action.disable': '停用',
  'pages.system.plugin.action.restart': '重启',
  'pages.system.plugin.enable.success': '已启用，各实例将在下一轮比对时生效',
  'pages.system.plugin.disable.title': '停用插件包「{name}」？',
  'pages.system.plugin.disable.description':
    '停用后各实例会停掉它的进程，引用这些插件的业务（如采集源）将执行失败，直到重新启用。',
  'pages.system.plugin.disable.success': '已停用，各实例将在下一轮比对时生效',
  'pages.system.plugin.restart.title': '重启插件包「{name}」？',
  'pages.system.plugin.restart.description':
    '各实例会换一个新进程：新进程就绪后才切换，在途的调用不受影响。',
  'pages.system.plugin.restart.success':
    '已请求重启，各实例将在下一轮比对时执行',
  'pages.system.plugin.delete.title': '删除插件包「{name}」？',
  'pages.system.plugin.delete.description':
    '删除后各实例会卸载它并停掉进程。仍被业务引用（如采集源的提供方）的插件包不能删除。',
  'pages.system.plugin.section.limits': '资源与调用上限',
  'pages.system.plugin.form.fileName': '文件名',
  'pages.system.plugin.form.signature': '签名',
  'pages.system.plugin.form.remark': '备注',
  'pages.system.plugin.limit.allDefault': '全部取缺省值',
  'pages.system.plugin.limit.memoryMb': '内存（MiB）',
  'pages.system.plugin.limit.memoryMb.tooltip':
    '进程的内存上限，超限的进程会被杀掉并按崩溃处理。16-65536。',
  'pages.system.plugin.limit.memoryMb.default': '缺省 256',
  'pages.system.plugin.limit.cpus': 'CPU（核）',
  'pages.system.plugin.limit.cpus.tooltip':
    '可用的 CPU 核数，可为小数。0.05-64。',
  'pages.system.plugin.limit.cpus.default': '缺省 1',
  'pages.system.plugin.limit.pids': '进程数',
  'pages.system.plugin.limit.pids.tooltip':
    '进程与线程总数上限，仅在宿主启用 cgroup 隔离时生效。16-4096。',
  'pages.system.plugin.limit.pids.default': '缺省 128',
  'pages.system.plugin.limit.maxConcurrency': '并发调用',
  'pages.system.plugin.limit.maxConcurrency.tooltip':
    '同时在途的调用数上限，超出的调用排队。1-1024。',
  'pages.system.plugin.limit.maxConcurrency.default': '缺省 16',
  'pages.system.plugin.limit.callTimeoutMs': '调用超时（毫秒）',
  'pages.system.plugin.limit.callTimeoutMs.tooltip':
    '单次调用的时长上限；连续超时的进程按卡死处理。100-600000。',
  'pages.system.plugin.limit.callTimeoutMs.default': '缺省 10000',
  'pages.system.plugin.limit.idleTimeoutS': '空闲回收（秒）',
  'pages.system.plugin.limit.idleTimeoutS.tooltip':
    '没有调用多久之后停掉进程，下次调用时自动拉起。留空表示不因空闲而停。最大 86400。',
  'pages.system.plugin.limit.idleTimeoutS.default': '缺省不回收',
  'pages.system.plugin.limit.maxResponseMb': '响应上限（MiB）',
  'pages.system.plugin.limit.maxResponseMb.tooltip':
    '单次调用响应体的大小上限。1-64。',
  'pages.system.plugin.limit.maxResponseMb.default': '缺省 4',
  'pages.system.plugin.instance.title': '实例状态',
  'pages.system.plugin.instance.tip':
    '由各宿主实例上报，每 10 秒自动刷新；状态最多滞后一个比对周期。有错误信息的行可以展开查看。',
  'pages.system.plugin.instance.empty':
    '还没有实例上报。请确认对应服务已启用插件运行时（plugin.enabled），并且能访问登记表。',
  'pages.system.plugin.instance.id': '实例',
  'pages.system.plugin.instance.outOfSync': '待更新',
  'pages.system.plugin.instance.notLoaded': '未加载',
  'pages.system.plugin.instance.isolation': '隔离方式',
  'pages.system.plugin.instance.memory': '内存',
  'pages.system.plugin.instance.starts': '启动次数',
  'pages.system.plugin.instance.reportTime': '上报时间',
  'pages.system.plugin.instance.stale': '已失联',
  'enum.plugin.discovery.new': '待登记',
  'enum.plugin.discovery.upgrade': '可升级',
  'enum.plugin.discovery.registered': '已登记',
  'enum.plugin.discovery.invalid': '不可用',
  'enum.plugin.audit.create': '登记',
  'enum.plugin.audit.upgrade': '升级',
  'enum.plugin.audit.update': '修改',
  'enum.plugin.audit.enable': '启用',
  'enum.plugin.audit.disable': '停用',
  'enum.plugin.audit.restart': '重启',
  'enum.plugin.audit.delete': '删除',
  'pages.system.plugin.discovery.title': '待登记',
  'pages.system.plugin.discovery.tip':
    '各宿主实例插件目录中发现的文件，每 10 秒刷新。拷贝完成并稳定两轮后才显示。「实例」列为：已有该文件的实例数 / 在线实例总数。',
  'pages.system.plugin.discovery.empty':
    '还没有发现任何文件。请确认对应服务已启用插件运行时（plugin.enabled），并把插件文件放进了它的插件目录。',
  'pages.system.plugin.discovery.file': '文件',
  'pages.system.plugin.discovery.bundle': '插件包 / 版本',
  'pages.system.plugin.discovery.coverage': '实例',
  'pages.system.plugin.discovery.sig.verified': '已验证',
  'pages.system.plugin.discovery.sig.unverified': '未验证',
  'pages.system.plugin.discovery.sig.none': '未签名',
  'pages.system.plugin.discovery.register': '登记',
  'pages.system.plugin.discovery.upgrade': '升级',
  'pages.system.plugin.discovery.register.title':
    '登记插件包「{name}」{version}？',
  'pages.system.plugin.discovery.register.description':
    '登记后各实例会在下一轮比对时加载它。要求签名的实例只加载签名验证通过的文件。',
  'pages.system.plugin.discovery.register.success':
    '已登记，各实例将在下一轮比对时加载',
  'pages.system.plugin.discovery.upgrade.title':
    '把插件包「{name}」升级到 {version}？',
  'pages.system.plugin.discovery.upgrade.description':
    '各实例会热替换到这份文件：新进程通过核对后才切换，起不来则继续用旧版本。新版本去掉的插件如果仍被业务引用，升级会被拒绝。',
  'pages.system.plugin.discovery.upgrade.success':
    '已升级，各实例将在下一轮比对时热替换',
  'pages.system.plugin.discovery.partial':
    '只有 {have} / {total} 个实例有这份文件，其余实例在文件到位之前会加载失败（已在运行的旧版本不受影响）。',
  'pages.system.plugin.host.warning': '有宿主实例不满足安全基线',
  'pages.system.plugin.host.conflict':
    '实例标识冲突（多个进程共用同一个标识，上报的状态会互相覆盖，请为每个实例配置不同的 plugin.instance_id）：',
  'pages.system.plugin.host.unsigned':
    '不要求签名（开发模式，能登记插件又能写插件目录的人即可执行任意代码）：',
  'pages.system.plugin.host.noCgroup':
    '没有 cgroup 隔离（资源上限降级为周期采样）：',
  'pages.system.plugin.audit.title': '操作记录',
  'pages.system.plugin.audit.time': '时间',
  'pages.system.plugin.audit.action': '操作',
  'pages.system.plugin.audit.operator': '操作人',
  'pages.system.plugin.audit.detail': '变更',
  'pages.system.plugin.discovery.unverified':
    '这份文件的签名没有通过验证（没有签名，或实例没有配置对应的公钥）：要求签名的实例会拒绝加载它。',
  'enum.plugin.discovery.previous': '旧版本',
  'pages.system.plugin.discovery.rollback': '回退',
  'pages.system.plugin.discovery.rollback.title':
    '把插件包「{name}」回退到 {version}？',
  'pages.system.plugin.discovery.rollback.description':
    '这是它升级之前用过的文件。各实例会热替换回这份文件：新进程通过核对后才切换，起不来则继续用当前版本。',
  'pages.system.plugin.discovery.rollback.success':
    '已回退，各实例将在下一轮比对时热替换',
};
