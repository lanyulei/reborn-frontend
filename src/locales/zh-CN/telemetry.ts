import telemetryLog from './telemetryLog';
import telemetryTrace from './telemetryTrace';

/** 日志与链路追踪：菜单 / 元素权限 / 枚举 / 错误码 / 配置类页面（数据源、访问范围、查询审计、设置、采集接入） */
export default {
  // 菜单 / 元素权限
  'menu.telemetry': '日志与链路',
  'menu.telemetry.log': '日志检索',
  'menu.telemetry.trace': '链路检索',
  'menu.telemetry.datasource': '数据来源',
  'menu.telemetry.collect': '采集接入',
  'menu.telemetry.scope': '访问范围',
  'menu.telemetry.audit': '查询审计',
  'menu.telemetry.setting': '检索设置',
  'permission.telemetry.log.save': '保存查询',
  'permission.telemetry.log.native': '原生查询',
  'permission.telemetry.log.export': '导出日志',
  'permission.telemetry.log.unmask': '查看未脱敏内容',
  'permission.telemetry.trace.save': '保存查询',
  'permission.telemetry.trace.unmask': '查看未脱敏内容',
  'permission.telemetry.datasource.create': '新建数据源',
  'permission.telemetry.datasource.update': '编辑 / 启停数据源',
  'permission.telemetry.datasource.delete': '删除数据源',
  'permission.telemetry.datasource.test': '测试连接',
  'permission.telemetry.collect.render': '生成接入清单',
  'permission.telemetry.scope.manage': '维护访问范围',
  'permission.telemetry.setting.link': '维护关联规则',
  'permission.telemetry.setting.mask': '维护脱敏规则',
  'permission.telemetry.setting.limits': '修改限额',

  // 枚举
  'enum.telemetry.signal.1': '日志',
  'enum.telemetry.signal.2': '链路',
  'enum.telemetry.signal.3': '外链',
  'enum.telemetry.kind.elasticsearch': 'Elasticsearch / OpenSearch',
  'enum.telemetry.kind.loki': 'Loki',
  'enum.telemetry.kind.clickhouse': 'ClickHouse',
  'enum.telemetry.kind.jaeger': 'Jaeger',
  'enum.telemetry.kind.tempo': 'Tempo',
  'enum.telemetry.kind.link': '外部链接',
  'enum.telemetry.health.0': '未知',
  'enum.telemetry.health.1': '正常',
  'enum.telemetry.health.2': '异常',
  'enum.telemetry.authType.1': '无认证',
  'enum.telemetry.authType.2': 'Basic（用户名 + 密码）',
  'enum.telemetry.authType.3': 'Bearer（令牌）',
  'enum.telemetry.stdField.time': '时间',
  'enum.telemetry.stdField.level': '级别',
  'enum.telemetry.stdField.message': '正文',
  'enum.telemetry.stdField.service': '服务',
  'enum.telemetry.stdField.cluster': '集群',
  'enum.telemetry.stdField.namespace': '命名空间',
  'enum.telemetry.stdField.pod': '容器组',
  'enum.telemetry.stdField.host': '主机',
  'enum.telemetry.stdField.trace_id': '链路 ID',
  'enum.telemetry.filterOp.eq': '等于',
  'enum.telemetry.filterOp.ne': '不等于',
  'enum.telemetry.filterOp.in': '属于',
  'enum.telemetry.filterOp.not_in': '不属于',
  'enum.telemetry.filterOp.contains': '包含',
  'enum.telemetry.filterOp.not_contains': '不包含',
  'enum.telemetry.filterOp.regex': '匹配正则',
  'enum.telemetry.filterOp.not_regex': '不匹配正则',
  'enum.telemetry.filterOp.exists': '有值',
  'enum.telemetry.filterOp.not_exists': '无值',
  'enum.telemetry.maskMode.1': '整体替换为 ***',
  'enum.telemetry.maskMode.2': '保留首尾',
  'enum.telemetry.auditStatus.1': '成功',
  'enum.telemetry.auditStatus.2': '失败',
  'enum.telemetry.auditStatus.3': '拒绝',
  'enum.telemetry.auditOp.log.search': '检索日志',
  'enum.telemetry.auditOp.log.histogram': '日志数量分布',
  'enum.telemetry.auditOp.log.fields': '日志字段列表',
  'enum.telemetry.auditOp.log.field_values': '日志字段取值',
  'enum.telemetry.auditOp.log.context': '日志上下文',
  'enum.telemetry.auditOp.trace.search': '检索链路',
  'enum.telemetry.auditOp.trace.get': '链路详情',
  'enum.telemetry.auditOp.trace.services': '链路服务列表',
  'enum.telemetry.auditOp.trace.operations': '链路操作列表',
  'enum.telemetry.collectMode.otel_operator': 'OpenTelemetry Operator 自动注入',
  'enum.telemetry.collectMode.ebpf': 'eBPF（Grafana Beyla）',

  // 通用：列表分隔符、「名称（补充说明）」
  'pages.telemetry.unavailable.title': '日志链路服务不可用',
  'pages.telemetry.unavailable.desc': '服务未部署或暂时不可用，请联系管理员。',
  'pages.telemetry.separator': '、',
  'pages.telemetry.nameWithDetail': '{name}（{detail}）',
  // 错误码（后端 telemetry.v1.ErrorReason）
  'pages.telemetry.error.TELEMETRY_PLANE_UNAVAILABLE':
    '日志链路服务未部署或暂时不可用，请联系管理员',
  'pages.telemetry.error.TELEMETRY_FORBIDDEN': '没有执行该操作的权限',
  'pages.telemetry.error.TELEMETRY_VERSION_CONFLICT':
    '内容已被他人修改，请刷新后重试',
  'pages.telemetry.error.TELEMETRY_NOT_IMPLEMENTED': '该功能尚未实现',
  'pages.telemetry.error.TELEMETRY_NOT_FOUND':
    '对象不存在，或不在你的数据范围内',
  'pages.telemetry.error.TELEMETRY_INVALID_ARGUMENT': '参数不合法',
  'pages.telemetry.error.TELEMETRY_NAME_EXISTS': '名称已存在',
  'pages.telemetry.error.TELEMETRY_SECRET_UNAVAILABLE':
    '凭据加密服务不可用，请联系管理员检查密钥配置',
  'pages.telemetry.error.TELEMETRY_SECRET_REQUIRED':
    '地址的协议、主机或端口已变更，需要重新填写凭据与请求头的值',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NOT_FOUND': '数据源不存在',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NAME_EXISTS': '数据源名称已存在',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_IN_USE': '数据源仍被引用',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_DISABLED': '数据源已停用',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_UNREACHABLE': '数据源无法访问',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_ADDRESS_BLOCKED':
    '该地址被出站访问策略拒绝，请联系管理员确认允许访问的地址范围',
  'pages.telemetry.error.TELEMETRY_QUERY_INVALID': '查询条件不合法',
  'pages.telemetry.error.TELEMETRY_QUERY_TIMEOUT':
    '查询超时，请缩小时间范围或增加过滤条件后重试',
  'pages.telemetry.error.TELEMETRY_RANGE_TOO_LARGE':
    '时间范围超过了数据源允许的跨度',
  'pages.telemetry.error.TELEMETRY_SCOPE_DENIED':
    '你在这个数据源上没有可查的数据范围，请联系管理员配置访问范围',
  'pages.telemetry.error.TELEMETRY_SCOPE_TOO_COMPLEX':
    '你的数据范围过于复杂，这个数据源无法执行，请联系管理员合并访问范围规则',
  'pages.telemetry.error.TELEMETRY_BUSY': '同时进行的查询太多，请稍后重试',
  'pages.telemetry.error.TELEMETRY_UNSUPPORTED': '这类数据源不支持该操作',
  'pages.telemetry.error.TELEMETRY_AUDIT_UNAVAILABLE':
    '查询审计暂时无法记录，请稍后重试',

  // 公共
  'pages.telemetry.common.description': '说明',
  'pages.telemetry.common.yes': '是',
  'pages.telemetry.action.enable': '启用',
  'pages.telemetry.action.disable': '停用',
  'pages.telemetry.link.viewLogs': '查看日志',
  'pages.telemetry.link.viewTraces': '查看链路',
  'pages.telemetry.link.historyLogs': '历史日志',
  'pages.telemetry.link.relatedLogs': '查看相关日志',
  'pages.telemetry.link.logsColumn': '日志',

  // 数据源
  'pages.telemetry.datasource.column.name': '名称',
  'pages.telemetry.datasource.column.kind': '类型',
  'pages.telemetry.datasource.column.signal': '信号',
  'pages.telemetry.datasource.column.env': '环境',
  'pages.telemetry.datasource.column.url': '地址',
  'pages.telemetry.datasource.column.health': '健康状态',
  'pages.telemetry.datasource.column.healthTime': '最近探活',
  'pages.telemetry.datasource.search.placeholder': '名称 / 地址',
  'pages.telemetry.datasource.disabledSuffix': '（已停用）',
  'pages.telemetry.datasource.create.title': '新建数据源',
  'pages.telemetry.datasource.edit.title': '编辑数据源「{name}」',
  'pages.telemetry.datasource.test': '测试连接',
  'pages.telemetry.datasource.testing': '测试中…',
  'pages.telemetry.datasource.test.ok': '连接成功，耗时 {ms} ms',
  'pages.telemetry.datasource.test.failed': '连接失败（耗时 {ms} ms）',
  'pages.telemetry.datasource.disable.title': '停用数据源「{name}」？',
  'pages.telemetry.datasource.disable.description':
    '停用后不能再查询这个数据源，也不再探活；关联跳转不会再落到它。配置会保留，可以随时重新启用。',
  'pages.telemetry.datasource.delete.title': '删除数据源「{name}」？',
  'pages.telemetry.datasource.delete.description':
    '删除后无法恢复。仍被访问范围规则、关联规则或保存的查询引用的数据源不能删除。',
  'pages.telemetry.datasource.delete.inUse.title': '数据源仍在使用，无法删除',
  'pages.telemetry.datasource.delete.inUse.hint':
    '请先删除或修改引用它的访问范围规则、关联规则与公共的保存查询（个人的保存查询会自动解除绑定）；只是暂时不用，可以改为停用。',
  'pages.telemetry.datasource.readonlyAccount':
    '请使用只读账号：本模块只查询、不写入，账号只需要读取对应索引、表或租户的权限。',
  'pages.telemetry.datasource.section.connection': '连接',
  'pages.telemetry.datasource.section.kind': '{kind} 配置',
  'pages.telemetry.datasource.section.mapping': '字段映射',
  'pages.telemetry.datasource.section.scope': '数据范围方式',
  'pages.telemetry.datasource.section.scope.hint':
    '谁能在这个数据源上查到哪些数据，由访问范围规则决定；这里设置是否把用户在容器平台的范围也算进来。',
  'pages.telemetry.datasource.section.limits': '限额',
  'pages.telemetry.datasource.section.limits.hint': '留空取缺省值。',
  'pages.telemetry.datasource.section.link': '跳转地址',
  'pages.telemetry.datasource.form.url': '地址',
  'pages.telemetry.datasource.form.url.hint':
    '后端的根地址，不含查询接口路径，可以带路径前缀。',
  'pages.telemetry.datasource.form.url.rule':
    '须以 http:// 或 https:// 开头，且不含空白字符',
  'pages.telemetry.datasource.form.url.noExtras':
    '地址不能带用户名密码、查询参数或 # 片段',
  'pages.telemetry.datasource.form.url.privateHost':
    '这是本机、内网或链路本地地址。能否访问由平台的出站访问策略决定，被拒绝时保存会提示「该地址被出站访问策略拒绝」。',
  'pages.telemetry.datasource.form.authType': '认证方式',
  'pages.telemetry.datasource.form.authType.clickhouse':
    'ClickHouse 的用户名与密码选 Basic 填写。',
  'pages.telemetry.datasource.form.timeout': '请求超时（毫秒）',
  'pages.telemetry.datasource.form.username': '用户名',
  'pages.telemetry.datasource.form.password': '密码',
  'pages.telemetry.datasource.form.token': '令牌',
  'pages.telemetry.datasource.form.secret.kept': '已设置，留空则沿用',
  'pages.telemetry.datasource.form.secret.required': '请输入凭据',
  'pages.telemetry.datasource.form.secret.addressChanged':
    '地址的协议、主机或端口已变更，请重新输入凭据',
  'pages.telemetry.datasource.form.headers': '自定义请求头',
  'pages.telemetry.datasource.form.headers.tooltip':
    '每次请求附带的请求头，至多 20 个，例如网关要求的 X-API-Key。值加密保存，保存后不再回显。不能设置 Authorization、Cookie、Host、Content-Type 等。',
  'pages.telemetry.datasource.form.headers.key': '请求头名',
  'pages.telemetry.datasource.form.headers.value': '值',
  'pages.telemetry.datasource.form.headers.kept': '已设置，留空则沿用',
  'pages.telemetry.datasource.form.headers.add': '添加请求头',
  'pages.telemetry.datasource.form.headers.rule':
    '请求头名不能为空、重复或含非法字符（至多 64 个字符），不能是 Authorization、Cookie、Host、Content-Type 等；值至多 1024 个字符',
  'pages.telemetry.datasource.form.headers.valueRequired': '请填写请求头的值',
  'pages.telemetry.datasource.form.headers.maskLiteral':
    '请求头的值不能是 ******',
  'pages.telemetry.datasource.form.headers.addressChanged':
    '地址的协议、主机或端口已变更，请重新填写请求头的值',
  'pages.telemetry.datasource.form.tlsSkipVerify': '跳过 TLS 证书校验',
  'pages.telemetry.datasource.form.tlsSkipVerify.tooltip':
    '后端使用自签证书时打开。打开后不再校验证书，只建议在内网使用。',
  'pages.telemetry.datasource.form.env.tooltip':
    '环境标签，例如 prod、test，只用于展示与筛选。',
  'pages.telemetry.datasource.form.enabled.tooltip':
    '停用后不能查询，也不再探活。',
  'pages.telemetry.datasource.form.es.index': '索引模式',
  'pages.telemetry.datasource.form.es.index.tooltip':
    '要查询的索引，可以用通配符，多个用逗号分隔，例如 logs-*。',
  'pages.telemetry.datasource.form.es.index.rule':
    '只能包含字母、数字与 _ . * , : - + 等索引名字符，不含空白',
  'pages.telemetry.datasource.form.es.flavor': '发行版',
  'pages.telemetry.datasource.form.loki.parser': '行解析器',
  'pages.telemetry.datasource.form.loki.parser.tooltip':
    '日志行是 JSON 或 logfmt 格式时选择对应的解析器，解析出的字段可以用来过滤；纯文本选「不解析」。',
  'pages.telemetry.datasource.form.loki.parser.none': '不解析',
  'pages.telemetry.datasource.form.tenant': '租户',
  'pages.telemetry.datasource.form.tenant.tooltip':
    '开启了多租户时填租户 ID，随 X-Scope-OrgID 请求头发送；没有开启则留空。',
  'pages.telemetry.datasource.form.tenant.rule': '只能包含字母、数字与 _ . | -',
  'pages.telemetry.datasource.form.ch.database': '库名',
  'pages.telemetry.datasource.form.ch.table': '表名',
  'pages.telemetry.datasource.form.ch.schema': '表结构',
  'pages.telemetry.datasource.form.ch.schema.tooltip':
    'OpenTelemetry Collector 的 ClickHouse 导出器建的 otel_logs 表选「OpenTelemetry」；自己建的表选「自定义」，列名全部取自字段映射。',
  'pages.telemetry.datasource.form.ch.schema.otel': 'OpenTelemetry',
  'pages.telemetry.datasource.form.ch.schema.custom': '自定义',
  'pages.telemetry.datasource.form.ch.attrsColumn': '日志属性列',
  'pages.telemetry.datasource.form.ch.resourceColumn': '资源属性列',
  'pages.telemetry.datasource.form.ch.mapColumn.tooltip':
    '存放属性的 Map 类型列的列名，没有则留空。',
  'pages.telemetry.datasource.form.ident.rule':
    '须以字母或下划线开头，只含字母、数字、下划线',
  'pages.telemetry.datasource.form.k8sScope': '并入容器平台的范围',
  'pages.telemetry.datasource.form.k8sScope.tooltip':
    '打开后，用户在容器平台能看哪些集群与命名空间，在这个数据源上就能查哪些命名空间的数据，不需要再逐个角色配置访问范围规则。',
  'pages.telemetry.datasource.form.k8sScope.needNamespace':
    '需要先在字段映射里填写「命名空间」对应的字段',
  'pages.telemetry.datasource.form.k8sScope.needCluster':
    '需要在字段映射里填写「集群」对应的字段，或填写下面的「所属集群」',
  'pages.telemetry.datasource.form.k8sCluster': '所属集群',
  'pages.telemetry.datasource.form.k8sCluster.tooltip':
    '这个数据源只存放一个集群的数据时，填该集群在容器平台里登记的名称：范围里不再需要集群字段。存放多个集群的数据则留空。',
  'pages.telemetry.datasource.form.limits.default': '缺省 {value}',
  'pages.telemetry.datasource.form.limits.maxRangeHours':
    '最大时间跨度（小时）',
  'pages.telemetry.datasource.form.limits.maxRangeHours.tooltip':
    '单次查询的时间范围不能超过它，至多 8760。',
  'pages.telemetry.datasource.form.limits.concurrency': '并发查询数',
  'pages.telemetry.datasource.form.limits.concurrency.tooltip':
    '这个数据源上同时进行的查询数，至多 100，用来保护后端。',
  'pages.telemetry.datasource.form.limits.pageSize': '每页行数',
  'pages.telemetry.datasource.form.limits.pageSize.tooltip':
    '日志检索每次加载的行数，至多 500。',
  'pages.telemetry.datasource.form.limits.maxRows': '最多可取行数',
  'pages.telemetry.datasource.form.limits.maxRows.tooltip':
    '一次检索连同翻页最多能取到的行数，至多 100000。',
  'pages.telemetry.datasource.form.link.hint':
    '外链型数据源不在本平台查询，只把跳转渲染成你已有系统的地址。可用占位符：',
  'pages.telemetry.datasource.form.link.hint.tail':
    '时间是 Unix 毫秒，值会做 URL 编码。',
  'pages.telemetry.datasource.form.link.logUrlTemplate': '日志地址模板',
  'pages.telemetry.datasource.form.link.traceUrlTemplate': '链路地址模板',
  'pages.telemetry.datasource.form.link.required': '两个地址模板至少填写一个',

  // 字段映射
  'pages.telemetry.mapping.hint.log':
    '把标准字段对应到后端里真实的字段名。没有映射的标准字段不能用于过滤、访问范围与关联跳转；「时间」「正文」决定日志怎么排序与显示。',
  'pages.telemetry.mapping.hint.trace':
    '填 span 的资源属性或属性的键。没有映射的标准字段不能用于访问范围与关联跳转。',
  'pages.telemetry.mapping.unmapped': '未映射',
  'pages.telemetry.mapping.rule':
    '须以字母、下划线或 @ 开头，只含字母、数字与 _ . @ / -，至多 128 个字符',
  'pages.telemetry.mapping.preset.placeholder': '用采集器预设填充',
  'pages.telemetry.mapping.preset.hint':
    '预设是各采集器缺省配置下的字段名，填充后请按实际字段核对。',
  'pages.telemetry.mapping.preset.applied': '已按「{name}」的缺省字段名填充',
  'pages.telemetry.mapping.preset.fluentbit': 'Fluent Bit',
  'pages.telemetry.mapping.preset.vector': 'Vector',
  'pages.telemetry.mapping.preset.promtail': 'Promtail',
  'pages.telemetry.mapping.preset.otel': 'OpenTelemetry',

  // 访问范围
  'pages.telemetry.scope.intro.title': '访问范围规则怎样生效',
  'pages.telemetry.scope.intro.none':
    '没有任何规则的角色查不到数据（系统管理员不受限）。',
  'pages.telemetry.scope.intro.union':
    '一条规则里的条件要同时满足；多条规则、多个角色的范围取并集。',
  'pages.telemetry.scope.intro.k8s':
    '数据源打开了「并入容器平台的范围」时，用户在容器平台能看到的集群与命名空间也会算进来。',
  'pages.telemetry.scope.column.role': '角色',
  'pages.telemetry.scope.column.datasource': '数据源',
  'pages.telemetry.scope.column.conditions': '条件',
  'pages.telemetry.scope.allDatasources': '全部数据源',
  'pages.telemetry.scope.unrestricted': '不受限',
  'pages.telemetry.scope.roleDeleted': '角色已删除',
  'pages.telemetry.scope.datasourceDeleted': '数据源已删除',
  'pages.telemetry.scope.create.title': '新建范围规则',
  'pages.telemetry.scope.edit.title': '编辑范围规则',
  'pages.telemetry.scope.disable.title': '停用这条范围规则？',
  'pages.telemetry.scope.disable.description':
    '停用后这条规则不再授予范围；只靠它获得范围的用户将查不到对应的数据。',
  'pages.telemetry.scope.delete.title': '删除这条范围规则？',
  'pages.telemetry.scope.delete.description':
    '删除后无法恢复；只靠它获得范围的用户将查不到对应的数据。',
  'pages.telemetry.scope.form.datasource.tooltip':
    '留空表示这条规则对全部数据源生效。',
  'pages.telemetry.scope.form.conditions.tooltip':
    '每个条件是「字段的值在所列取值之内」，各条件要同时满足。数据源没有映射条件用到的字段时，这条规则在该数据源上不生效。',
  'pages.telemetry.scope.form.conditions.field': '字段',
  'pages.telemetry.scope.form.conditions.values': '输入取值后回车，可输入多个',
  'pages.telemetry.scope.form.conditions.add': '添加条件',
  'pages.telemetry.scope.form.conditions.unrestricted':
    '没有添加条件：该角色在所选数据源上不受限，可以查到全部数据。',
  'pages.telemetry.scope.form.conditions.rule.key': '请选择条件的字段',
  'pages.telemetry.scope.form.conditions.rule.duplicate':
    '同一个字段只能出现一次',
  'pages.telemetry.scope.form.conditions.rule.empty':
    '每个条件至少填写一个取值',
  'pages.telemetry.scope.form.conditions.rule.tooMany':
    '每个条件至多 500 个取值',
  'pages.telemetry.scope.form.conditions.rule.tooLong':
    '每个取值至多 253 个字符',

  // 查询审计
  'pages.telemetry.audit.timeRange.required': '请选择时间范围',
  'pages.telemetry.audit.timeRange.max': '时间范围至多 {days} 天',
  'pages.telemetry.audit.column.time': '查询时间',
  'pages.telemetry.audit.column.user': '用户',
  'pages.telemetry.audit.search.user': '用户名',
  'pages.telemetry.audit.column.datasource': '数据源',
  'pages.telemetry.audit.column.signal': '信号',
  'pages.telemetry.audit.column.op': '操作',
  'pages.telemetry.audit.column.status': '结果',
  'pages.telemetry.audit.column.reason': '原因',
  'pages.telemetry.audit.column.reasonCode': '错误码',
  'pages.telemetry.audit.column.rows': '返回行数',
  'pages.telemetry.audit.column.dropped': '范围外丢弃',
  'pages.telemetry.audit.column.dropped.tooltip':
    '后端返回了、但不在用户数据范围内而被丢弃的行数。正常为 0；大于 0 说明数据源的字段映射与范围条件对不上。',
  'pages.telemetry.audit.column.duration': '耗时（ms）',
  'pages.telemetry.audit.column.clientIp': '来源 IP',
  'pages.telemetry.audit.column.queryRange': '查询的时间范围',
  'pages.telemetry.audit.column.id': '记录 ID',
  'pages.telemetry.audit.filter.export': '只看导出',
  'pages.telemetry.audit.filter.native': '只看原生查询',
  'pages.telemetry.audit.filter.unmask': '只看显示原文',
  'pages.telemetry.audit.tag.unmask': '显示原文',
  'pages.telemetry.audit.tag.export': '导出',
  'pages.telemetry.audit.tag.native': '原生查询',
  'pages.telemetry.audit.query.empty': '没有记录查询条件',

  // 设置
  'pages.telemetry.setting.tab.link': '关联规则',
  'pages.telemetry.setting.tab.mask': '脱敏规则',
  'pages.telemetry.setting.tab.limits': '限额',
  'pages.telemetry.setting.limits.loadFailed': '设置加载失败',
  'pages.telemetry.setting.limits.defaultRangeMinutes': '缺省时间范围（分钟）',
  'pages.telemetry.setting.limits.defaultRangeMinutes.hint':
    '打开检索页时缺省查询最近多久。范围 {min} 到 {max}，缺省 {fallback}。',
  'pages.telemetry.setting.limits.queryTimeoutSeconds': '查询超时（秒）',
  'pages.telemetry.setting.limits.queryTimeoutSeconds.hint':
    '单次查询超过它即中止。范围 {min} 到 {max}，缺省 {fallback}。',
  'pages.telemetry.setting.limits.userConcurrency': '每用户并发查询数',
  'pages.telemetry.setting.limits.userConcurrency.hint':
    '每个用户同时进行的查询数，超出的请求会被拒绝。范围 {min} 到 {max}，缺省 {fallback}。',
  'pages.telemetry.setting.limits.exportMaxRows': '单次导出行数上限',
  'pages.telemetry.setting.limits.exportMaxRows.hint':
    '一次导出最多导出多少行。范围 {min} 到 {max}，缺省 {fallback}。',
  'pages.telemetry.setting.limits.tailMaxMinutes': '实时追踪最长时长（分钟）',
  'pages.telemetry.setting.limits.tailMaxMinutes.hint':
    '实时追踪持续到这个时长后自动停止。范围 {min} 到 {max}，缺省 {fallback}。',
  'pages.telemetry.setting.limits.auditRetentionDays': '查询审计保留天数',
  'pages.telemetry.setting.limits.auditRetentionDays.hint':
    '超过保留期的审计记录会被清理。范围 {min} 到 {max}，缺省 {fallback}。',

  // 关联规则
  'pages.telemetry.link.column.name': '名称',
  'pages.telemetry.link.column.signal': '跳转到',
  'pages.telemetry.link.column.priority': '优先级',
  'pages.telemetry.link.column.match': '匹配条件',
  'pages.telemetry.link.column.datasource': '数据源',
  'pages.telemetry.link.column.fieldMap': '字段对应',
  'pages.telemetry.link.fallback': '兜底（恒命中）',
  'pages.telemetry.link.fieldMap.same': '同名字段直接对应',
  'pages.telemetry.link.datasourceDeleted': '数据源已删除',
  'pages.telemetry.link.create.title': '新建关联规则',
  'pages.telemetry.link.edit.title': '编辑关联规则「{name}」',
  'pages.telemetry.link.disable.title': '停用关联规则「{name}」？',
  'pages.telemetry.link.disable.description':
    '停用后跳转不再匹配这条规则；没有其它规则命中时，其它页面上的日志 / 链路入口会打不开对应的数据。',
  'pages.telemetry.link.delete.title': '删除关联规则「{name}」？',
  'pages.telemetry.link.delete.description':
    '删除后无法恢复；没有其它规则命中时，其它页面上的日志 / 链路入口会打不开对应的数据。',
  'pages.telemetry.link.form.priority.tooltip':
    '0 到 1000，数值大的先匹配；相同时先创建的在前。',
  'pages.telemetry.link.form.datasource.tooltip':
    '命中后使用的数据源：与「跳转到」同类型的数据源，或外链型数据源。',
  'pages.telemetry.link.form.match.tooltip':
    '上下文里这些键的值都在所列取值之内才命中，例如 cluster 属于 prod-1。不加条件就是兜底规则，任何上下文都命中。',
  'pages.telemetry.link.form.match.key': '上下文键，如 cluster',
  'pages.telemetry.link.form.match.values': '输入取值后回车，可输入多个',
  'pages.telemetry.link.form.match.add': '添加匹配条件',
  'pages.telemetry.link.form.match.rule.key':
    '上下文键须以小写字母开头，只含小写字母、数字、下划线，至多 32 个字符',
  'pages.telemetry.link.form.match.rule.duplicate':
    '同一个上下文键只能出现一次',
  'pages.telemetry.link.form.match.rule.empty': '每个条件至少填写一个取值',
  'pages.telemetry.link.form.match.rule.tooMany': '每个条件至多 50 个取值',
  'pages.telemetry.link.form.match.rule.tooLong': '每个取值至多 253 个字符',
  'pages.telemetry.link.form.fieldMap.tooltip':
    '上下文键对应数据源的哪个字段（标准字段键或后端原始字段名）。没有列出的上下文键，与标准字段同名的直接对应该标准字段，其余忽略。',
  'pages.telemetry.link.form.fieldMap.key': '上下文键，如 pod',
  'pages.telemetry.link.form.fieldMap.value':
    '字段，如 pod 或 kubernetes.pod_name',
  'pages.telemetry.link.form.fieldMap.add': '添加字段对应',
  'pages.telemetry.link.form.fieldMap.rule':
    '上下文键须以小写字母开头、只含小写字母、数字、下划线且不重复；字段须是合法的字段名',
  'pages.telemetry.link.resolve.title': '试算',
  'pages.telemetry.link.resolve.hint':
    '输入一组上下文键值，看按当前规则会落到哪个数据源、换算出哪些过滤条件。结果按你自己的数据范围计算。',
  'pages.telemetry.link.resolve.traceId': '链路 ID（可选）',
  'pages.telemetry.link.resolve.key': '上下文键',
  'pages.telemetry.link.resolve.value': '值',
  'pages.telemetry.link.resolve.add': '添加上下文',
  'pages.telemetry.link.resolve.run': '试算',
  'pages.telemetry.link.resolve.contextRule':
    '上下文键须以小写字母开头、只含小写字母、数字、下划线且不重复；值至多 253 个字符',
  'pages.telemetry.link.resolve.traceIdRule': '链路 ID 须是 1 到 64 位十六进制',
  'pages.telemetry.link.resolve.unmatched': '没有命中',
  'pages.telemetry.link.resolve.unmatched.hint':
    '可能的原因：没有规则匹配这组上下文、命中的数据源已停用，或你在命中的数据源上没有数据范围。',
  'pages.telemetry.link.resolve.filters': '过滤条件',
  'pages.telemetry.link.resolve.noFilters': '没有换算出过滤条件',
  'pages.telemetry.link.resolve.externalUrl': '跳转地址',

  // 脱敏规则
  'pages.telemetry.mask.intro':
    '脱敏在返回结果前对日志正文、字段值与链路属性生效，变更后至多 30 秒生效。内置规则只能启用或停用；规则至多 50 条。脱敏靠正则匹配，只能挡住形态固定的内容，不能替代在应用里不打印敏感信息。',
  'pages.telemetry.mask.column.name': '名称',
  'pages.telemetry.mask.column.pattern': '正则表达式',
  'pages.telemetry.mask.column.mode': '替换方式',
  'pages.telemetry.mask.column.datasources': '作用的数据源',
  'pages.telemetry.mask.column.fields': '作用的字段',
  'pages.telemetry.mask.builtin': '内置',
  'pages.telemetry.mask.allDatasources': '全部数据源',
  'pages.telemetry.mask.allFields': '正文与全部字段',
  'pages.telemetry.mask.mode.keep': '保留前 {head} 后 {tail} 个字符',
  'pages.telemetry.mask.create.title': '新建脱敏规则',
  'pages.telemetry.mask.edit.title': '编辑脱敏规则「{name}」',
  'pages.telemetry.mask.disable.title': '停用脱敏规则「{name}」？',
  'pages.telemetry.mask.disable.description':
    '停用后，这条规则原先遮住的内容会在检索结果里原样显示。',
  'pages.telemetry.mask.delete.title': '删除脱敏规则「{name}」？',
  'pages.telemetry.mask.delete.description':
    '删除后无法恢复，这条规则原先遮住的内容会在检索结果里原样显示。',
  'pages.telemetry.mask.form.pattern.tooltip':
    'Go RE2 语法，不支持前后断言与反向引用，至多 512 个字符，不能匹配空串。命中的片段按替换方式处理。',
  'pages.telemetry.mask.form.keepHead': '保留开头字符数',
  'pages.telemetry.mask.form.keepTail': '保留结尾字符数',
  'pages.telemetry.mask.form.datasources.rule': '至多选择 {max} 个数据源',
  'pages.telemetry.mask.form.fields.tooltip':
    '只对这些字段生效：message 指日志正文，其余填字段或属性的键。留空表示正文与全部字段的值。',
  'pages.telemetry.mask.form.fields.rule':
    '至多 {max} 个，每个须是合法的字段名',
  'pages.telemetry.mask.preview.title': '样例预览',
  'pages.telemetry.mask.preview.placeholder':
    '贴一段样例文本，看按上面的正则与替换方式脱敏后的结果（不会保存）',
  'pages.telemetry.mask.preview.run': '预览',
  'pages.telemetry.mask.preview.matches': '命中 {count} 处',

  // 采集接入
  'pages.telemetry.collect.title': '生成接入清单',
  'pages.telemetry.collect.notes.title': '接入前请注意',
  'pages.telemetry.collect.note.restart_required':
    '自动注入只对新创建的容器组生效：加上注解后需要滚动重启工作负载。',
  'pages.telemetry.collect.note.overhead':
    '采集会带来额外的 CPU、内存与启动耗时；采样比例越高开销越大。',
  'pages.telemetry.collect.note.verify_non_prod':
    '建议先在非生产环境验证，并提前告知相关研发，再推到生产。',
  'pages.telemetry.collect.note.notify_developers':
    '接入会改变应用的启动方式，请提前告知相关研发。',
  'pages.telemetry.collect.note.operator_required':
    '需要先在集群里安装 OpenTelemetry Operator。',
  'pages.telemetry.collect.note.cert_manager_required':
    'OpenTelemetry Operator 依赖 cert-manager，需要先安装。',
  'pages.telemetry.collect.note.privileged':
    'eBPF 采集需要特权容器与主机 PID 命名空间，请确认集群的安全策略允许。',
  'pages.telemetry.collect.note.kernel_version':
    'eBPF 采集对节点内核版本有要求，请先确认节点内核满足 Beyla 的要求。',
  'pages.telemetry.collect.note.sampling':
    '采样比例决定保留多少链路，比例低时偶发问题可能采不到。',
  'pages.telemetry.collect.note.logs_disabled':
    '没有填写日志接收地址，清单不包含日志采集。',
  'pages.telemetry.collect.form.mode': '接入方式',
  'pages.telemetry.collect.mode.otel_operator.desc':
    '由 OpenTelemetry Operator 给容器组自动注入各语言的探针，不改代码，支持 Java、Python、Node.js、.NET。数据最完整，需要重启工作负载。',
  'pages.telemetry.collect.mode.ebpf.desc':
    '以 DaemonSet 部署 Grafana Beyla，在内核层面观测 HTTP / gRPC 调用，不改应用、不用重启，任何语言都能采。只有入口与出口的调用，没有应用内部的 span。',
  'pages.telemetry.collect.form.namespace': '安装到的命名空间',
  'pages.telemetry.collect.form.namespace.tooltip':
    '采集组件安装到集群的哪个命名空间。',
  'pages.telemetry.collect.form.namespace.rule':
    '须是合法的命名空间名称：小写字母、数字与 -，以字母或数字开头和结尾，至多 63 个字符',
  'pages.telemetry.collect.form.clusterName': '集群名称',
  'pages.telemetry.collect.form.clusterName.tooltip':
    '写进采集数据的 k8s.cluster.name 属性，须与访问范围、关联规则里用的集群名一致。',
  'pages.telemetry.collect.form.clusterName.rule':
    '只能包含字母、数字与 - _ .，以字母或数字开头和结尾，至多 63 个字符',
  'pages.telemetry.collect.form.tracesEndpoint': '链路接收地址',
  'pages.telemetry.collect.form.endpoint.tooltip':
    '后端的 OTLP 接收地址：HTTP 写完整地址，gRPC 写 主机:端口。',
  'pages.telemetry.collect.form.endpoint.rule': '地址不能包含空白字符',
  'pages.telemetry.collect.form.logsEndpoint': '日志接收地址',
  'pages.telemetry.collect.form.logsEndpoint.tooltip':
    '日志的 OTLP 接收地址；留空则不采集日志。',
  'pages.telemetry.collect.form.metricsRemoteWrite': '指标 Remote Write 地址',
  'pages.telemetry.collect.form.metricsRemoteWrite.tooltip':
    '填写后由链路生成请求量、错误率、耗时指标，并写到这个 Prometheus Remote Write 地址；留空则不生成。',
  'pages.telemetry.collect.form.metricsRemoteWrite.rule':
    '须以 http:// 或 https:// 开头，且不含空白字符',
  'pages.telemetry.collect.form.samplingRatio': '采样比例',
  'pages.telemetry.collect.form.samplingRatio.tooltip':
    '0 到 1，缺省 0.1（保留十分之一的链路）。',
  'pages.telemetry.collect.form.languages': '自动注入的语言',
  'pages.telemetry.collect.form.languages.tooltip':
    '为所选语言各生成一段注入注解，加到对应工作负载的容器组模板上。',
  'pages.telemetry.collect.language.java': 'Java',
  'pages.telemetry.collect.language.python': 'Python',
  'pages.telemetry.collect.language.nodejs': 'Node.js',
  'pages.telemetry.collect.language.dotnet': '.NET',
  'pages.telemetry.collect.form.resources': '采集组件的资源配额',
  'pages.telemetry.collect.form.resources.default': '缺省',
  'pages.telemetry.collect.form.cpuRequest': 'CPU 请求',
  'pages.telemetry.collect.form.cpuLimit': 'CPU 上限',
  'pages.telemetry.collect.form.memoryRequest': '内存请求',
  'pages.telemetry.collect.form.memoryLimit': '内存上限',
  'pages.telemetry.collect.form.cpu.rule': '如 100m 或 0.5',
  'pages.telemetry.collect.form.memory.rule': '如 128Mi 或 1Gi',
  'pages.telemetry.collect.render': '生成清单',
  'pages.telemetry.collect.result': '生成的清单',
  'pages.telemetry.collect.result.empty': '没有生成任何文件',
  'pages.telemetry.collect.download': '下载',
  'pages.telemetry.collect.fileKind.helm_values': 'Helm values',
  'pages.telemetry.collect.fileKind.helm_values.hint':
    '安装 Helm Chart 时用 -f 指定。',
  'pages.telemetry.collect.fileKind.manifest': 'Kubernetes 清单',
  'pages.telemetry.collect.fileKind.manifest.hint':
    '用 kubectl apply -f 应用到集群。',
  'pages.telemetry.collect.fileKind.annotation': '注入注解',
  'pages.telemetry.collect.fileKind.annotation.hint':
    '加到工作负载的容器组模板的 annotations 里，然后滚动重启。',
  'pages.telemetry.collect.fileKind.command': '命令',
  'pages.telemetry.collect.fileKind.command.hint':
    '在能访问集群的终端里按顺序执行。',
  'pages.telemetry.collect.coverage.title': '接入状态',
  'pages.telemetry.collect.coverage.logDatasource': '选择日志数据源',
  'pages.telemetry.collect.coverage.traceDatasource': '选择链路数据源',
  'pages.telemetry.collect.coverage.range': '最近 {hours} 小时',
  'pages.telemetry.collect.coverage.refresh': '刷新',
  'pages.telemetry.collect.coverage.pick':
    '选择日志数据源和（或）链路数据源，查看各服务有没有日志、有没有链路',
  'pages.telemetry.collect.coverage.summary':
    '共 {total} 个服务，其中 {noLogs} 个没有日志、{noTraces} 个没有链路。只统计你的数据范围内的服务。',
  'pages.telemetry.collect.coverage.truncated':
    '服务数超过 500，只显示前 500 个',
  'pages.telemetry.collect.coverage.service': '服务',
  'pages.telemetry.collect.coverage.logs': '日志',
  'pages.telemetry.collect.coverage.traces': '链路',
  'pages.telemetry.collect.coverage.has': '有',
  'pages.telemetry.collect.coverage.none': '没有',

  ...telemetryLog,
  ...telemetryTrace,
};
