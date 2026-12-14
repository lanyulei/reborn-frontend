/** 日志检索页（/telemetry/log）的文案：键以 pages.telemetry.log. 开头；公共与配置类页面的文案在 ./telemetry */
export default {
  // 查询栏
  'pages.telemetry.log.datasource.placeholder': '选择数据源',
  'pages.telemetry.log.run': '查询',
  'pages.telemetry.log.share': '复制链接',
  'pages.telemetry.log.share.copied': '已复制当前查询的链接',
  'pages.telemetry.log.copyFailed': '复制失败，请手动选择内容后复制',
  'pages.telemetry.log.mode.builder': '过滤条件',
  'pages.telemetry.log.mode.native': '原生查询',
  'pages.telemetry.log.range.custom': '自定义',
  'pages.telemetry.log.range.last.minute': '最近 {count} 分钟',
  'pages.telemetry.log.range.last.hour': '最近 {count} 小时',
  'pages.telemetry.log.range.last.day': '最近 {count} 天',
  'pages.telemetry.log.range.unit.hour': '{count} 小时',
  'pages.telemetry.log.range.unit.day': '{count} 天',
  'pages.telemetry.log.range.tooLarge.hour':
    '时间跨度超过了这个数据源允许的 {count} 小时，请缩小时间范围',
  'pages.telemetry.log.range.tooLarge.day':
    '时间跨度超过了这个数据源允许的 {count} 天，请缩小时间范围',
  'pages.telemetry.log.keyword.placeholder':
    '关键字：正文里包含这段文字（回车查询）',
  'pages.telemetry.log.filter.add': '添加条件',
  'pages.telemetry.log.filter.field': '字段',
  'pages.telemetry.log.filter.value': '取值',
  'pages.telemetry.log.filter.values': '输入取值后回车，可输入多个',
  'pages.telemetry.log.filter.noValue': '不需要取值',
  'pages.telemetry.log.filter.group.std': '标准字段',
  'pages.telemetry.log.filter.group.raw': '原始字段',
  'pages.telemetry.log.filter.exists': '已有相同的过滤条件',
  'pages.telemetry.log.filter.limit': '过滤条件至多 20 个，每个至多 100 个取值',
  'pages.telemetry.log.filter.valueTooLong':
    '取值太长，不能用作过滤条件（至多 1024 字节）',
  'pages.telemetry.log.native.placeholder':
    '输入原生查询（回车查询，Shift + 回车换行）；留空 = 不加条件',
  'pages.telemetry.log.native.hint.elasticsearch': 'Lucene 查询串语法，例如',
  'pages.telemetry.log.native.hint.loki':
    'LogQL 日志查询（不接受指标查询），例如',
  'pages.telemetry.log.native.hint.clickhouse':
    '过滤条件片段（WHERE 后面的部分，不接受整条 SQL），例如',

  // 结果
  'pages.telemetry.log.view.list': '列表',
  'pages.telemetry.log.view.raw': '原始文本',
  'pages.telemetry.log.result.count': '已加载 {count} 行',
  'pages.telemetry.log.result.took': '首页耗时 {ms} ms',
  'pages.telemetry.log.result.dropped':
    '有 {count} 行不在你的数据范围内，已丢弃',
  'pages.telemetry.log.result.dropped.hint':
    '正常为 0。大于 0 说明数据源的字段映射与访问范围的条件对不上，请联系管理员核对。',
  'pages.telemetry.log.result.truncated': '部分内容过长，已截断',
  'pages.telemetry.log.result.columns': '显示字段为列',
  'pages.telemetry.log.result.columns.limit': '至多显示 {max} 个额外的列',
  'pages.telemetry.log.result.loadMore': '加载更多',
  'pages.telemetry.log.result.loadingMore': '加载中…',
  'pages.telemetry.log.result.end': '已全部加载，共 {count} 行',
  'pages.telemetry.log.result.capped':
    '已加载 {count} 行，达到这个数据源一次检索可取的上限；请缩小时间范围或增加过滤条件',
  'pages.telemetry.log.result.empty':
    '没有匹配的日志，试试放宽过滤条件或扩大时间范围',
  'pages.telemetry.log.result.idle': '查询已取消，点「查询」重新检索',
  'pages.telemetry.log.row.context': '查看上下文',
  'pages.telemetry.log.row.copy': '复制整行',
  'pages.telemetry.log.row.trace': '查看链路',
  'pages.telemetry.log.row.unfold': '展开全部（共 {count} 个字符）',
  'pages.telemetry.log.row.fold': '收起',
  'pages.telemetry.log.field.title': '字段（{count}）',
  'pages.telemetry.log.field.search': '搜索字段',
  'pages.telemetry.log.field.std': '标准',
  'pages.telemetry.log.field.include': '加入过滤',
  'pages.telemetry.log.field.exclude': '排除',
  'pages.telemetry.log.field.columnOn': '显示为列',
  'pages.telemetry.log.field.columnOff': '不再显示为列',
  'pages.telemetry.log.field.noValues': '当前条件下没有取值',
  'pages.telemetry.log.field.emptyValue': '（空）',

  // 直方图
  'pages.telemetry.log.histogram.title': '共 {count} 行',
  'pages.telemetry.log.histogram.brushHint': '按住拖动可框选时间范围',
  'pages.telemetry.log.histogram.keyboardHint':
    '日志数量直方图：左右方向键选择柱子，按住 Shift 扩大选择，回车把时间范围缩到所选的一段，Esc 取消',
  'pages.telemetry.log.export.cancelConfirm.title': '取消这次导出？',
  'pages.telemetry.log.export.cancelConfirm.description':
    '已导出 {count} 行。取消后不会生成文件，需要时得重新从头导出。',
  'pages.telemetry.log.export.cancelConfirm.keep': '继续导出',
  'pages.telemetry.log.histogram.total': '合计',
  'pages.telemetry.log.histogram.aria': '日志数量随时间的分布',
  'pages.telemetry.log.tone.error': '错误',
  'pages.telemetry.log.tone.warn': '警告',
  'pages.telemetry.log.tone.info': '信息',
  'pages.telemetry.log.tone.debug': '调试',
  'pages.telemetry.log.tone.other': '其它',

  // 上下文
  'pages.telemetry.log.context.title': '日志上下文',
  'pages.telemetry.log.context.empty': '没有找到这一行的上下文',
  'pages.telemetry.log.context.earlier': '加载更早的 {count} 行',
  'pages.telemetry.log.context.later': '加载更晚的 {count} 行',
  'pages.telemetry.log.context.noEarlier': '前面没有更多了',
  'pages.telemetry.log.context.noLater': '后面没有更多了',

  // 实时追踪
  'pages.telemetry.log.tail.switch': '实时追踪',
  'pages.telemetry.log.tail.title': '实时追踪',
  'pages.telemetry.log.tail.count': '已收到 {count} 行',
  'pages.telemetry.log.tail.trimmed': '只保留最近的行，已丢弃更早的 {count} 行',
  'pages.telemetry.log.tail.pause': '暂停',
  'pages.telemetry.log.tail.resume': '继续',
  'pages.telemetry.log.tail.phase.running': '等待新日志…',
  'pages.telemetry.log.tail.phase.paused': '已暂停（页面不可见时也会暂停）',
  'pages.telemetry.log.tail.phase.expired':
    '实时追踪已持续 {minutes} 分钟，自动停止。需要继续请关掉再打开',
  'pages.telemetry.log.tail.phase.failed': '实时追踪已停止',
  'pages.telemetry.log.tail.errorDetail': '（{detail}）',

  // 保存的查询
  'pages.telemetry.log.saved.title': '保存的查询',
  'pages.telemetry.log.saved.save': '保存当前查询',
  'pages.telemetry.log.saved.rename': '重命名',
  'pages.telemetry.log.saved.empty': '还没有保存的查询',
  'pages.telemetry.log.saved.shared': '公共',
  'pages.telemetry.log.saved.noDatasource': '未绑定数据源',
  'pages.telemetry.log.saved.name': '名称',
  'pages.telemetry.log.saved.name.placeholder': '给这个查询起个名字',
  'pages.telemetry.log.saved.name.required': '请输入名称',
  'pages.telemetry.log.saved.shared.label': '存为公共查询',
  'pages.telemetry.log.saved.shared.hint':
    '公共查询所有人可见，只有系统管理员可以修改与删除。',
  'pages.telemetry.log.saved.delete.title': '删除保存的查询「{name}」？',
  'pages.telemetry.log.saved.delete.description': '删除后无法恢复。',
  'pages.telemetry.log.saved.datasourceMissing':
    '这个查询保存时用的数据源已不可用，已改用当前数据源',

  // 导出
  'pages.telemetry.log.export.button': '导出',
  'pages.telemetry.log.export.title': '导出日志',
  'pages.telemetry.log.export.ndjson': 'NDJSON（每行一个 JSON 对象）',
  'pages.telemetry.log.export.csv': 'CSV（表格）',
  'pages.telemetry.log.export.hint':
    '按当前的数据源、时间范围与查询条件导出，至多 {max} 行。文件在浏览器里生成，导出期间请不要关闭页面。每次导出都会记入查询审计。',
  'pages.telemetry.log.export.unmask':
    '当前开着「显示原文」，导出的内容未脱敏。',
  'pages.telemetry.log.export.start': '开始导出',
  'pages.telemetry.log.export.restart': '重新导出',
  'pages.telemetry.log.export.cancel': '取消导出',
  'pages.telemetry.log.export.done': '已导出 {count} 行，文件已开始下载',
  'pages.telemetry.log.export.capped':
    '已导出 {count} 行，达到行数上限，后面可能还有数据。请缩小时间范围后分批导出',
  'pages.telemetry.log.export.cancelled': '导出已取消，没有生成文件',
  'pages.telemetry.log.export.failed': '导出失败，没有生成文件',

  // 显示原文
  'pages.telemetry.log.unmask.switch': '显示原文',
  'pages.telemetry.log.unmask.active':
    '正在显示未脱敏的原文。这期间的每次查询都会记入查询审计，用完请及时关闭。',
  'pages.telemetry.log.unmask.confirm.title': '显示未脱敏的原文？',
  'pages.telemetry.log.unmask.confirm.description':
    '打开后，查询结果不再按脱敏规则遮住敏感内容，并会立即按当前条件重新查询。这次以及之后的每次查询都会记入查询审计。',
  'pages.telemetry.log.unmask.confirm.ok': '显示原文',

  // 从其它页面跳转进来
  'pages.telemetry.log.link.external.title': '这个来源的日志在外部系统里查看',
  'pages.telemetry.log.link.external.hint':
    '按关联规则，这个来源对应的是外链型数据源。点右侧按钮在新窗口打开外部地址。',
  'pages.telemetry.log.link.external.invalid':
    '按关联规则，这个来源对应的是外链型数据源，但它给出的地址不是有效的 http / https 地址，请联系管理员检查地址模板。',
  'pages.telemetry.log.link.external.open': '打开外部地址',
  'pages.telemetry.log.link.noRule.title': '没有为这个来源配置关联规则',
  'pages.telemetry.log.link.noRule.hint':
    '已把带过来的集群、命名空间、容器组等条件保留为过滤条件，请自行选择数据源。需要自动落到对应的数据源，请管理员在「检索设置」里添加关联规则。',
  'pages.telemetry.log.link.failed.title':
    '没能按关联规则解析这次跳转，已保留带过来的条件',

  // 查不了的情形
  'pages.telemetry.log.block.noDatasource.title': '没有可查的日志数据源',
  'pages.telemetry.log.block.noDatasource.hint':
    '还没有启用的日志数据源，或你的角色在任何数据源上都没有访问范围。请联系管理员接入数据源，或为你的角色配置访问范围。',
  'pages.telemetry.log.block.toDatasource': '去接入数据源',
  'pages.telemetry.log.block.toScope': '去配置访问范围',
  'pages.telemetry.log.block.datasourceMissing.title': '链接里的数据源不可用',
  'pages.telemetry.log.block.datasourceMissing.hint':
    '它可能已被删除或停用，或你在它上面没有访问范围。请在上方重新选择数据源。',
  'pages.telemetry.log.block.rangeTooLarge.title': '时间跨度超过了数据源的上限',
  'pages.telemetry.log.block.rangeTooLarge.hint':
    '这个数据源单次查询的时间跨度不能超过 {limit}。请缩小时间范围，或请管理员调大数据源的「最大时间跨度（小时）」。',

  // 查询失败
  'pages.telemetry.log.error.unavailable.title': '日志链路服务不可用',
  'pages.telemetry.log.error.unavailable.hint':
    '请稍后重试；一直不行请联系管理员检查日志链路服务是否在运行。',
  'pages.telemetry.log.error.scope.title': '没有可查的数据范围',
  'pages.telemetry.log.error.scope.hint':
    '你的角色在这个数据源上没有访问范围。请联系管理员在「访问范围」里为你的角色配置规则。',
  'pages.telemetry.log.error.scopeComplex.title': '数据范围过于复杂',
  'pages.telemetry.log.error.scopeComplex.hint':
    '你的访问范围规则太多，这个数据源无法一次执行。请联系管理员合并访问范围规则。',
  'pages.telemetry.log.error.forbidden.title': '没有执行该操作的权限',
  'pages.telemetry.log.error.forbidden.hint':
    '原生查询、导出、显示原文各需要单独的权限，请联系管理员授予。',
  'pages.telemetry.log.error.invalid.title': '查询条件不合法',
  'pages.telemetry.log.error.invalid.hint': '请按下面的说明修改后重新查询。',
  'pages.telemetry.log.error.range.title': '时间跨度超过了数据源的上限',
  'pages.telemetry.log.error.range.hint':
    '请缩小时间范围，或请管理员调大数据源的「最大时间跨度（小时）」。',
  'pages.telemetry.log.error.timeout.title': '查询超时',
  'pages.telemetry.log.error.timeout.hint':
    '请缩小时间范围或增加过滤条件后重试。',
  'pages.telemetry.log.error.busy.title': '同时进行的查询太多',
  'pages.telemetry.log.error.busy.hint':
    '每个用户和每个数据源各有并发上限，请稍后重试。',
  'pages.telemetry.log.error.unreachable.title': '数据源无法访问',
  'pages.telemetry.log.error.unreachable.hint':
    '日志后端没有响应或返回了错误。请稍后重试；一直不行请联系管理员在「数据来源」里测试连接。',
  'pages.telemetry.log.error.datasource.title': '数据源不可用',
  'pages.telemetry.log.error.datasource.hint':
    '这个数据源已被停用或删除，请重新选择数据源。',
  'pages.telemetry.log.error.network.title': '网络异常',
  'pages.telemetry.log.error.network.hint':
    '没有收到服务器的响应，请检查网络后重试。',
  'pages.telemetry.log.error.unknown.title': '查询失败',
  'pages.telemetry.log.error.unknown.hint':
    '请稍后重试；一直不行请联系管理员。',
  'pages.telemetry.log.error.audit.title': '查询审计暂时无法记录',
  'pages.telemetry.log.error.audit.hint':
    '导出与显示原文的查询必须先记入审计才会执行，这次没有记录成功，查询没有执行。请稍后重试；一直不行请联系管理员检查数据库。',
  'pages.telemetry.log.export.retrying':
    '第 {n} 页请求失败，正在重试（{attempt}/{max}）',
};
