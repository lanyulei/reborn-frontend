/** 链路检索页（/telemetry/trace）的文案：键以 pages.telemetry.trace. 开头；公共与配置类页面的文案在 ./telemetry */
export default {
  'pages.telemetry.trace.unknownService': '（未知服务）',

  // 查询栏
  'pages.telemetry.trace.query.datasource': '数据源',
  'pages.telemetry.trace.query.datasource.placeholder': '选择链路数据源',
  'pages.telemetry.trace.query.range': '时间范围',
  'pages.telemetry.trace.query.service': '服务',
  'pages.telemetry.trace.query.service.required': '服务（必选）',
  'pages.telemetry.trace.query.service.pick': '请选择服务',
  'pages.telemetry.trace.query.service.input': '输入服务名',
  'pages.telemetry.trace.query.operation': '操作',
  'pages.telemetry.trace.query.operation.needService': '先选择服务',
  'pages.telemetry.trace.query.any': '全部',
  'pages.telemetry.trace.query.duration': '耗时范围',
  'pages.telemetry.trace.query.duration.min': '最小',
  'pages.telemetry.trace.query.duration.max': '最大',
  'pages.telemetry.trace.query.durationOrder': '最大耗时不能小于最小耗时',
  'pages.telemetry.trace.query.status': '状态',
  'pages.telemetry.trace.query.status.all': '全部',
  'pages.telemetry.trace.query.status.error': '仅错误',
  'pages.telemetry.trace.query.tags': '标签',
  'pages.telemetry.trace.query.tags.placeholder':
    '输入 键=值 后回车，如 http.status_code=500，至多 10 个',
  'pages.telemetry.trace.query.tags.invalid':
    '标签要写成 键=值，键只能包含字母、数字和 _ . @ / -',
  'pages.telemetry.trace.query.limit': '条数上限',
  'pages.telemetry.trace.query.search': '查询',
  'pages.telemetry.trace.query.reset': '重置',
  'pages.telemetry.trace.query.openById': '按 TraceID 打开',
  'pages.telemetry.trace.query.openById.placeholder': '粘贴 TraceID 后回车',
  'pages.telemetry.trace.query.openById.open': '打开',
  'pages.telemetry.trace.query.openById.invalid':
    'TraceID 是 1 到 64 位十六进制字符',
  'pages.telemetry.trace.range.minutes': '近 {n} 分钟',
  'pages.telemetry.trace.range.hours': '近 {n} 小时',
  'pages.telemetry.trace.range.days': '近 {n} 天',
  'pages.telemetry.trace.range.custom': '自定义',

  // 结果列表
  'pages.telemetry.trace.column.start': '起始时间',
  'pages.telemetry.trace.column.root': '入口服务 · 操作',
  'pages.telemetry.trace.column.duration': '总耗时',
  'pages.telemetry.trace.column.spans': 'Span 数',
  'pages.telemetry.trace.column.errors': '错误数',
  'pages.telemetry.trace.column.services': '涉及的服务',
  'pages.telemetry.trace.result.count': '{n} 条链路，查询耗时 {ms} ms',
  'pages.telemetry.trace.result.limited':
    '已达到条数上限 {limit}，可能还有更多，可以缩小时间范围或增加条件',
  'pages.telemetry.trace.result.dropped':
    '另有 {n} 条链路不在你的数据范围内，未显示',
  'pages.telemetry.trace.result.empty': '没有符合条件的链路',

  // 各种状态
  'pages.telemetry.trace.state.noDatasource.title': '没有可用的链路数据源',
  'pages.telemetry.trace.state.noDatasource.desc':
    '还没有接入链路数据源，或你在已有的数据源上没有数据范围，请联系管理员',
  'pages.telemetry.trace.state.noDatasource.manage': '前往数据源',
  'pages.telemetry.trace.state.invalidDatasource.title': '地址里的数据源不可用',
  'pages.telemetry.trace.state.choose.title': '请选择数据源',
  'pages.telemetry.trace.state.choose.desc':
    '无法确定这条链路在哪个数据源里，选择一个数据源后打开',
  'pages.telemetry.trace.state.choose.searchDesc':
    '数据源已停用、已删除，或你在它上面没有数据范围，请在上方重新选择',
  'pages.telemetry.trace.state.external.title': '这条链路在外部系统里',
  'pages.telemetry.trace.state.external.desc':
    '按关联规则，这条链路要到外部的链路系统里查看',
  'pages.telemetry.trace.state.external.searchDesc':
    '按关联规则，这些链路要到外部的链路系统里查看；也可以在上方选择数据源后在这里检索',
  'pages.telemetry.trace.state.external.unsafe':
    '关联规则给出的外部地址不是 http(s) 地址，无法打开，请联系管理员检查外链数据源的地址模板',
  'pages.telemetry.trace.state.external.open': '打开外部地址',
  'pages.telemetry.trace.state.unhealthy':
    '这个数据源最近一次探活异常，查询可能失败',
  'pages.telemetry.trace.error.retry': '重试',
  'pages.telemetry.trace.error.needService.title': '请先选择服务',
  'pages.telemetry.trace.error.needService.desc':
    'Jaeger 类数据源只能按服务检索链路，在查询栏选择一个服务后再查询',
  'pages.telemetry.trace.error.forbidden.title': '没有可查的数据范围',
  'pages.telemetry.trace.error.forbidden.desc':
    '你在这个数据源上没有可查的数据范围，请联系管理员配置访问范围',
  'pages.telemetry.trace.error.notFound.title': '查询的对象不存在',
  'pages.telemetry.trace.error.notFound.desc': '数据源不存在或已被删除',
  'pages.telemetry.trace.error.traceNotFound.title': '没有找到这条链路',
  'pages.telemetry.trace.error.traceNotFound.desc':
    '链路不存在、已过保留期，或其中没有你数据范围内的 span。也可能是它在另一个数据源里',
  'pages.telemetry.trace.error.invalid.title': '查询条件有问题',
  'pages.telemetry.trace.error.invalid.desc': '请检查查询条件后重试',
  'pages.telemetry.trace.error.timeout.title': '查询超时',
  'pages.telemetry.trace.error.timeout.desc':
    '请缩小时间范围或增加过滤条件后重试',
  'pages.telemetry.trace.error.busy.title': '查询繁忙',
  'pages.telemetry.trace.error.busy.desc': '同时进行的查询太多，请稍后重试',
  'pages.telemetry.trace.error.unreachable.title': '数据源无法访问',
  'pages.telemetry.trace.error.unreachable.desc':
    '链路后端没有响应，请稍后重试或联系管理员检查数据源',
  'pages.telemetry.trace.error.unavailable.title': '日志链路服务不可用',
  'pages.telemetry.trace.error.unavailable.desc':
    '日志链路服务未部署或暂时不可用，请联系管理员',
  'pages.telemetry.trace.error.audit.title': '查询审计暂时无法记录',
  'pages.telemetry.trace.error.audit.desc':
    '显示原文的查询必须先记入审计才会执行，这次没有记录成功。请稍后重试；一直不行请联系管理员检查数据库',
  'pages.telemetry.trace.error.other.title': '查询失败',
  'pages.telemetry.trace.error.other.desc': '请稍后重试',

  // 详情
  'pages.telemetry.trace.detail.back': '返回检索',
  'pages.telemetry.trace.detail.traceId': 'TraceID：{id}',
  'pages.telemetry.trace.summary.start': '起始时间',
  'pages.telemetry.trace.summary.duration': '总耗时',
  'pages.telemetry.trace.summary.spans': 'Span 数',
  'pages.telemetry.trace.summary.services': '服务数',
  'pages.telemetry.trace.summary.errors': '错误数',
  'pages.telemetry.trace.unmask.switch': '显示原文',
  'pages.telemetry.trace.unmask.active':
    '正在显示未脱敏的原文。这期间每次打开链路都会记入查询审计，用完请及时关闭。',
  'pages.telemetry.trace.unmask.confirm.title': '显示未脱敏的原文？',
  'pages.telemetry.trace.unmask.confirm.description':
    '打开后，span 的属性与事件不再按脱敏规则遮住敏感内容，并会立即重新加载这条链路。这次查询会记入查询审计。',
  'pages.telemetry.trace.notice.hidden':
    '有 {n} 个 span 不在你的数据范围内，已隐藏；它们的子 span 会显示为断开的根节点',
  'pages.telemetry.trace.notice.truncated':
    '链路过大，只显示了前 {n} 个 span，其余已截断',
  'pages.telemetry.trace.waterfall.axis': '服务 · 操作',
  'pages.telemetry.trace.waterfall.expandAll': '展开全部',
  'pages.telemetry.trace.waterfall.collapseAll': '折叠全部',
  'pages.telemetry.trace.waterfall.expand': '展开子 span',
  'pages.telemetry.trace.waterfall.collapse': '折叠子 span',
  'pages.telemetry.trace.waterfall.errorsOnly': '只看错误',
  'pages.telemetry.trace.waterfall.search': '按服务或操作名搜索，回车定位',
  'pages.telemetry.trace.waterfall.noMatch': '无匹配',
  'pages.telemetry.trace.waterfall.prev': '上一个匹配',
  'pages.telemetry.trace.waterfall.next': '下一个匹配',
  'pages.telemetry.trace.waterfall.empty': '没有可显示的 span',
  'pages.telemetry.trace.side.services': '服务耗时占比',
  'pages.telemetry.trace.side.span': 'Span 详情',
  'pages.telemetry.trace.side.pickSpan': '在瀑布图里点击一个 span 查看详情',
  'pages.telemetry.trace.breakdown.hint':
    '按服务汇总的自身耗时：span 的耗时减去被它的子 span 覆盖的时间',
  'pages.telemetry.trace.breakdown.value':
    '{duration} · {percent}% · {spans} 个 span',
  'pages.telemetry.trace.span.id': 'Span ID',
  'pages.telemetry.trace.span.service': '服务',
  'pages.telemetry.trace.span.operation': '操作',
  'pages.telemetry.trace.span.kind': '类型',
  'pages.telemetry.trace.span.offset': '开始偏移',
  'pages.telemetry.trace.span.startTime': '开始时间',
  'pages.telemetry.trace.span.duration': '耗时',
  'pages.telemetry.trace.span.status': '状态',
  'pages.telemetry.trace.span.error': '出错',
  'pages.telemetry.trace.span.ok': '正常',
  'pages.telemetry.trace.span.orphan':
    '父 span 不在结果里（被隐藏或被截断），作为根节点显示',
  'pages.telemetry.trace.span.viewLogs': '查看日志',
  'pages.telemetry.trace.span.attributes': '属性',
  'pages.telemetry.trace.span.resource': '资源',
  'pages.telemetry.trace.span.events': '事件（{n}）',
  'pages.telemetry.trace.span.none': '无',
};
