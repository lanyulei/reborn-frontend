/** 通知管理模块页面文案（渠道 / 路由 / 静默 / 模板 / 订阅 / 来源 / 投递追踪） */
export default {
  // 跨页共用
  'pages.notify.common.channelOption': '{name}（{type}）',
  'pages.notify.common.biz': '业务',
  'pages.notify.common.biz.tooltip':
    '业务租户标识，按 biz 隔离路由/配额/模板解析；留空 = default',
  'pages.notify.common.biz.tooltip.restricted':
    '仅可在角色授予的通知业务范围内创建',
  'pages.notify.common.biz.tooltip.readonly': '业务租户标识，创建后不可修改',
  'pages.notify.common.biz.placeholder': '留空 = default',
  'pages.notify.common.biz.filterPlaceholder': '业务标识（精确）',
  'pages.notify.common.bizIdRule': '1-64 位小写字母/数字/下划线/连字符',
  'pages.notify.common.name': '名称',
  'pages.notify.common.name.placeholder': '可选，≤64 位，列表展示用',
  'pages.notify.common.description': '说明',
  'pages.notify.common.keyword.placeholder': '名称 / 事件匹配模式',
  'pages.notify.common.eventPattern': '事件匹配模式',
  'pages.notify.common.eventPattern.rule':
    '精确 / 前缀通配（monitor.alert.*）/ 全匹配（*）',
  'pages.notify.common.channel': '渠道',
  'pages.notify.common.deliveryChannel': '投递渠道',
  'pages.notify.common.eventId': '事件 ID',
  'pages.notify.common.eventId.placeholder': '按事件下钻（精确）',
  'pages.notify.common.dispatchId': '任务 ID',
  'pages.notify.common.dispatchId.placeholder': '按任务下钻（精确）',
  'pages.notify.common.recipient': '收件目标',
  'pages.notify.common.attempts': '尝试次数',
  'pages.notify.common.failReason': '失败原因',
  'pages.notify.common.viewDispatch': '查看任务',
  'pages.notify.common.viewDeliveryLog': '查看明细',
  'pages.notify.common.unlimited': '不限',
  'pages.notify.common.zeroUnlimited': '0 = 不限',
  'pages.notify.common.noDuplicate': '条目不可重复',
  'pages.notify.common.recipientLength': '每个收件人 1-255 位',

  // 通知渠道
  'pages.notify.channel.create.title': '新建渠道',
  'pages.notify.channel.edit.title': '编辑渠道：{name}',
  'pages.notify.channel.column.name': '渠道名称',
  'pages.notify.channel.column.type': '类型',
  'pages.notify.channel.column.config': '配置摘要',
  'pages.notify.channel.config.atMobiles': '@ {count} 个手机号',
  'pages.notify.channel.action.test': '测试',
  'pages.notify.channel.delete.title': '删除渠道',
  'pages.notify.channel.delete.description':
    '仍被路由引用的渠道需先从路由解绑；删除后名称可复用，历史投递记录不受影响，确定删除？',
  'pages.notify.channel.form.name.placeholder': '1-128 位，同业务内唯一',
  'pages.notify.channel.form.type': '渠道类型',
  'pages.notify.channel.form.type.tooltip':
    '决定配置结构与发送适配器，创建后不可修改',
  'pages.notify.channel.form.type.readonlyTooltip':
    '创建后不可修改，更换类型请新建渠道',
  'pages.notify.channel.form.host': 'SMTP 服务器',
  'pages.notify.channel.form.host.placeholder': '如 smtp.example.com',
  'pages.notify.channel.form.port': '端口',
  'pages.notify.channel.form.username': '认证用户名',
  'pages.notify.channel.form.fromAddr': '发件人地址',
  'pages.notify.channel.form.url': '目标地址',
  'pages.notify.channel.form.url.https': '必须以 https:// 开头',
  'pages.notify.channel.form.headers': '附加请求头',
  'pages.notify.channel.form.headers.tooltip':
    '随出站请求携带的自定义请求头，最多 16 对。Authorization、Cookie、X-API-Key 等凭据类请求头不能填在这里，校验来源请用下面的 HMAC 签名密钥',
  'pages.notify.channel.form.headers.add': '添加请求头',
  'pages.notify.channel.form.headers.key': '名称',
  'pages.notify.channel.form.headers.key.sensitive':
    '凭据类请求头不能填在这里，请改用 HMAC 签名密钥',
  'pages.notify.channel.form.headers.value': '值',
  'pages.notify.channel.form.headers.value.editPlaceholder':
    '留空保留原值；改了目标地址的主机须重填',
  'pages.notify.channel.form.timeout': '出站超时（秒）',
  'pages.notify.channel.form.timeout.tooltip': '1-10 秒；后端缺省 5',
  'pages.notify.channel.form.timeout.required': '请输入出站超时（1-10 秒）',
  'pages.notify.channel.form.atMobiles': '@ 提醒手机号',
  'pages.notify.channel.form.atMobiles.tooltip':
    '可选，最多 20 个、每个 5-32 位',
  'pages.notify.channel.form.atMobiles.placeholder': '输入手机号后回车，可多个',
  'pages.notify.channel.form.atMobiles.max': '最多 20 个',
  'pages.notify.channel.form.atMobiles.length': '每个手机号 5-32 位',
  'pages.notify.channel.form.secret.editPlaceholder':
    '留空保留原凭据，填写即轮换',
  'pages.notify.channel.form.secret.emailEditTooltip':
    '修改了 SMTP 服务器、端口，或关闭了 STARTTLS 时，须重新填写密码',
  'pages.notify.channel.form.signSecret': '签名密钥',
  'pages.notify.channel.form.signSecret.tooltip':
    '机器人安全设置里钉钉「加签」/ 飞书「签名校验」的密钥，机器人开启了才需要填；只写不读',
  'pages.notify.channel.form.signSecret.editPlaceholder':
    '留空保留原密钥，填写即轮换',
  'pages.notify.channel.form.signSecret.placeholder': '可选，1-512 位',
  'pages.notify.channel.form.clearSignSecret': '清除签名密钥',
  'pages.notify.channel.form.clearSignSecret.tooltip':
    '开启后保存将停用加签（忽略上方输入）',
  'pages.notify.channel.form.qps': '限流 QPS',
  'pages.notify.channel.form.burst': '突发上限',
  'pages.notify.channel.form.cardUrl': '卡片跳转链接',
  'pages.notify.channel.form.cardUrl.tooltip':
    '模板格式为卡片时生效，须 https；留空时钉钉/企微降级为 Markdown，飞书卡片无按钮',
  'pages.notify.channel.form.cardUrl.rule': '须以 https:// 开头',
  'pages.notify.channel.form.cardButton': '卡片按钮文字',
  'pages.notify.channel.form.cardButton.placeholder': '缺省“查看详情”',
  'pages.notify.channel.form.cardButton.needUrl': '请先填写卡片跳转链接',
  'pages.notify.channel.form.perMinute': '每分钟配额',
  'pages.notify.channel.form.perMinute.tooltip':
    'QPS 为 0 时生效；都为 0 则按渠道类型缺省（钉钉/企微 20 条/分钟，飞书 100 条/分钟）',
  'pages.notify.channel.form.perMinute.placeholder': '0 = 按类型缺省',
  'pages.notify.channel.test.title': '发送测试事件：{name}',
  'pages.notify.channel.test.defaultTitle': '通知渠道连通性测试',
  'pages.notify.channel.test.submit': '发送',
  'pages.notify.channel.test.created': '测试事件已创建',
  'pages.notify.channel.test.eventType': '事件类型',
  'pages.notify.channel.test.eventType.tooltip':
    '需有路由 event_pattern 覆盖该类型且渠道集合含本实例，才会实际投递',
  'pages.notify.channel.test.eventType.rule':
    '小写字母/数字开头的点分串，最长 128 位',
  'pages.notify.channel.test.eventTitle': '事件标题',
  'pages.notify.channel.test.recipients': '指定收件人',
  'pages.notify.channel.test.recipients.tooltip':
    '留空 = 交路由按收件策略解析（与生产事件同链路）。只能填：你自己（用户 ID，发到你资料里的邮箱）、绑定了本渠道的路由里的固定收件人；机器人与插件渠道还可以填 $bot（渠道自己的缺省目标）。其他邮箱或群标识会被拒绝',
  'pages.notify.channel.test.recipients.placeholder':
    '留空按路由解析；可选自己，或输入路由里的固定收件人后回车',
  'pages.notify.channel.test.recipients.self': '我自己（{name}）',
  'pages.notify.channel.test.recipients.bot': '渠道自己的缺省目标（$bot）',
  'pages.notify.channel.test.recipients.rejected':
    '测试事件没有发出，请检查「指定收件人」：只能填你自己的用户 ID、绑定了本渠道的路由里的固定收件人，机器人与插件渠道还可以填 $bot',
  'pages.notify.channel.test.hint':
    '测试事件会真实发给收件人；同一渠道 {seconds} 秒内只能测试一次。',
  'pages.notify.channel.test.recipients.max': '最多 20 个',
  'pages.notify.channel.test.payload': '附加载荷（JSON）',
  'pages.notify.channel.test.payload.tooltip':
    '可选，合并进事件 payload 的 test 上下文',
  'pages.notify.channel.test.payload.object': '须为 JSON 对象',
  'pages.notify.channel.test.payload.invalid': 'JSON 格式不正确',
  'pages.notify.channel.test.result.desc':
    '事件已进入异步投递链路（路由 → 模板 → 发送），可在「投递追踪」按事件 ID 查看发送任务与投递明细：',

  // 通知路由
  'pages.notify.route.create.title': '新建路由',
  'pages.notify.route.edit.title': '编辑路由：{name}',
  'pages.notify.route.column.severityMin': '严重级下限',
  'pages.notify.route.column.priority': '优先级',
  'pages.notify.route.column.recipient': '收件策略',
  'pages.notify.route.recipient.fixed': '固定 {count}',
  'pages.notify.route.recipient.subscription': '订阅者',
  'pages.notify.route.delete.title': '删除路由',
  'pages.notify.route.delete.description':
    '删除后在途发送任务照常完成，确定删除？',
  'pages.notify.route.form.severityMin.tooltip':
    '事件严重级 ≥ 下限才命中；缺省 1（提示）',
  'pages.notify.route.form.severityMin.placeholder': '缺省 1（提示）',
  'pages.notify.route.form.priority.tooltip':
    '1-9，1 最高；多条路由命中时取最高优先级，缺省 5',
  'pages.notify.route.form.priority.placeholder': '缺省 5',
  'pages.notify.route.form.tags': '标签匹配',
  'pages.notify.route.form.tags.tooltip':
    'payload 标签全部相等才命中（AND），最多 16 对；不填 = 无条件',
  'pages.notify.route.form.tags.add': '添加标签条件',
  'pages.notify.route.form.tags.key': '键',
  'pages.notify.route.form.tags.value': '值',
  'pages.notify.route.form.channels': '目标渠道',
  'pages.notify.route.form.channels.tooltip':
    '命中的渠道实例集合（须与路由同业务），每个启用渠道并发生成任务',
  'pages.notify.route.form.channels.placeholder': '选择渠道，1-50 个',
  'pages.notify.route.form.channels.max': '最多 50 个',
  'pages.notify.route.form.recipientFixed': '固定收件人',
  'pages.notify.route.form.recipientFixed.tooltip':
    '邮件渠道的收件地址：所选渠道含邮件时，必须填固定收件人或开启「追加订阅者」。短信 / 语音渠道填手机号（可带加号与国际区号，不带的按渠道的缺省区号补全），不是手机号的项这两类渠道不发。Webhook 发到渠道自己的地址，钉钉 / 企业微信 / 飞书机器人发到渠道自己绑定的群，都不看这里；插件渠道按这里的每一项各发一次（留空则发到渠道的缺省目标）',
  'pages.notify.route.form.recipientFixed.placeholder.email':
    '邮件渠道需要收件地址：输入后回车确认，最多 100 个',
  'pages.notify.route.form.recipientFixed.placeholder':
    '可选：输入后回车确认，最多 100 个',
  'pages.notify.route.form.recipientFixed.required':
    '含邮件渠道：请配置固定收件人，或开启「追加订阅者」',
  'pages.notify.route.form.recipientFixed.max': '最多 100 个',
  'pages.notify.route.form.recipientSubscription': '追加订阅者',
  'pages.notify.route.form.recipientSubscription.tooltip':
    '把订阅了这类事件并选了「邮件」的用户加为邮件渠道的收件人，与固定收件人去重；只对邮件渠道起作用',
  'pages.notify.route.form.aggregateWindow': '聚合窗口（秒）',
  'pages.notify.route.form.aggregateWindow.tooltip':
    '0 = 不聚合（缺省）；>0 须 30-300，事件带分组键时聚合微批',
  'pages.notify.route.form.aggregateWindow.placeholder': '缺省 0',
  'pages.notify.route.form.aggregateWindow.rule': '0 或 30-300',
  'pages.notify.route.form.suppressThreshold': '聚合抑制阈值',
  'pages.notify.route.form.suppressThreshold.tooltip':
    '分组计数超过后汇总转摘要模式，缺省 500',
  'pages.notify.route.form.suppressThreshold.placeholder': '缺省 500',
  'pages.notify.route.form.suppressDuration': '抑制时长（分钟）',
  'pages.notify.route.form.suppressDuration.tooltip':
    '超阈值后同分组键的静默窗口，缺省 30',
  'pages.notify.route.form.suppressDuration.placeholder': '缺省 30',

  // 通知静默
  'pages.notify.silence.create.title': '新建静默规则',
  'pages.notify.silence.edit.title': '编辑静默规则：{name}',
  'pages.notify.silence.column.severityMax': '严重级上限',
  'pages.notify.silence.column.timeWindow': '时间窗',
  'pages.notify.silence.window.summary': '{start}-{end}（{tz}）',
  'pages.notify.silence.window.always': '全程',
  'pages.notify.silence.delete.title': '删除静默规则',
  'pages.notify.silence.delete.description':
    '删除后该规则不再参与匹配，确定删除？',
  'pages.notify.silence.form.severityMax.tooltip':
    '该级及以下的事件才可被静默；缺省 2（警告）',
  'pages.notify.silence.form.severityMax.placeholder': '缺省 2（警告）',
  'pages.notify.silence.form.windowEnabled': '限制时间窗',
  'pages.notify.silence.form.windowEnabled.tooltip':
    '关闭 = 全程静默；更新保存时关闭即清除时间窗',
  'pages.notify.silence.form.windowStart': '窗口起点',
  'pages.notify.silence.form.windowStart.tooltip':
    '24 小时制 HH:MM，支持跨午夜（如 22:00→08:00 覆盖夜间）',
  'pages.notify.silence.form.windowEnd': '窗口终点',
  'pages.notify.silence.form.windowEnd.sameAsStart': '终点不能与起点相同',
  'pages.notify.silence.form.tz': '时区',
  'pages.notify.silence.form.tz.tooltip': 'IANA 时区名，缺省 UTC',
  'pages.notify.silence.form.tz.rule': 'IANA 时区名，如 Asia/Shanghai',

  // 通知模板
  'pages.notify.template.create.title': '新建模板',
  'pages.notify.template.edit.title': '编辑模板：{name}',
  'pages.notify.template.search.placeholder': '事件类型 / 渠道 / 标题',
  'pages.notify.template.column.eventType': '事件类型',
  'pages.notify.template.column.channelType': '渠道类型',
  'pages.notify.template.column.subject': '标题模板',
  'pages.notify.template.column.format': '输出格式',
  'pages.notify.template.form.format.tooltip':
    '邮件仅 HTML 生效（其余按纯文本）；群机器人：卡片 → 卡片消息、Markdown/HTML → Markdown、文本 → 文本；Webhook 原样透传',
  'pages.notify.template.column.version': '版本',
  'pages.notify.template.delete.title': '删除模板',
  'pages.notify.template.delete.description':
    '删除后三维组合可复用，历史投递记录不受影响，确定删除？',
  'pages.notify.template.form.eventType.tooltip':
    "精确匹配或 '*' 通配；'*' 之外的值为小写字母/数字开头的点分串",
  'pages.notify.template.form.eventType.placeholder':
    'monitor.alert.firing 或 *',
  'pages.notify.template.form.eventType.rule':
    "'*' 或小写字母/数字开头的点分串，最长 128 位",
  'pages.notify.template.form.channelType.tooltip':
    "三维覆盖的渠道维度，可选 '*' 通配",
  'pages.notify.template.form.subject.tooltip':
    '邮件主题/机器人标题，Go template 语法',
  'pages.notify.template.form.subject.placeholder': '告警：{title}',
  'pages.notify.template.form.body': '正文模板',
  'pages.notify.template.form.body.tooltip.title': 'Go template 语法',
  'pages.notify.template.form.body.tooltip.content':
    '可用变量：Title / Payload / Severity / Count / Samples / BizID / EventTime',
  'pages.notify.template.form.body.placeholder': '事件：{title}\n业务：{biz}',

  // 订阅管理
  'pages.notify.subscription.create.title': '新建订阅',
  'pages.notify.subscription.edit.title': '编辑订阅：{name}',
  'pages.notify.subscription.column.userId': '订阅人',
  'pages.notify.subscription.column.userId.tooltip':
    '用户 ID（本人或管理员代管）',
  'pages.notify.subscription.column.userId.placeholder':
    '用户 ID（缺省查本人）',
  'pages.notify.subscription.column.channelPrefs': '渠道偏好',
  'pages.notify.subscription.prefWithTarget': '{channel}：{target}',
  'pages.notify.subscription.delete.title': '删除订阅',
  'pages.notify.subscription.delete.description':
    '删除后同键可重建，确定删除？',
  'pages.notify.subscription.form.userId.tooltip':
    '留空 = 本人；指定他人须管理员（代管）',
  'pages.notify.subscription.form.userId.placeholder': '留空 = 本人',
  'pages.notify.subscription.form.userId.rule': '用户 ID 为 UUID 格式',
  'pages.notify.subscription.form.biz.tooltip':
    '订阅按业务隔离匹配；留空 = default',
  'pages.notify.subscription.form.eventPattern.tooltip':
    '精确 / 前缀通配（monitor.alert.*）/ 全匹配（*），与路由同式',
  'pages.notify.subscription.form.prefs.title': '渠道偏好（至少一项）',
  'pages.notify.subscription.form.email.tooltip':
    '订阅后收件地址取用户资料邮箱',
  'pages.notify.subscription.form.pref.none': '不订阅',
  'pages.notify.subscription.form.pref.subscribed': '订阅',
  'pages.notify.subscription.form.pref.subscribedDefault': '订阅（默认绑定）',
  'pages.notify.subscription.form.pref.target': '指定目标群',
  'pages.notify.subscription.form.target.label': '{channel}目标群',
  'pages.notify.subscription.form.target.tooltip':
    '$ 开头的群标识，如 $group:ops。钉钉 / 企业微信 / 飞书机器人渠道始终发到渠道自己绑定的群，这里的订阅与目标群不会改变消息发到哪个群',
  'pages.notify.subscription.form.target.placeholder':
    '选择「指定目标群」后填写',
  'pages.notify.subscription.msg.atLeastOne': '请至少为一个渠道配置订阅偏好',

  // 事件来源
  'pages.notify.producer.create.title': '新建来源',
  'pages.notify.producer.edit.title': '编辑来源：{name}',
  'pages.notify.producer.column.name': '名称',
  'pages.notify.producer.column.id': '来源 ID',
  'pages.notify.producer.column.id.tooltip':
    '外部推送时写进 Authorization 头：HMAC <来源 ID>:<签名>:<时间戳>。它不是密钥，可以随时在这里复制',
  'pages.notify.producer.column.whitelist': '事件白名单',
  'pages.notify.producer.column.limit': '接入限速',
  'pages.notify.producer.column.limit.tooltip':
    '每秒 / 每日（UTC）接入事件上限，超限 429',
  'pages.notify.producer.column.expireTime': '过期时间',
  'pages.notify.producer.neverExpire': '永不过期',
  'pages.notify.producer.limit.perSecond': '{n}/秒',
  'pages.notify.producer.limit.perDay': '{n}/日',
  'pages.notify.producer.limit.summary': '{qps} · {daily}',
  'pages.notify.producer.rotate.title': '轮换令牌',
  'pages.notify.producer.rotate.description':
    '旧令牌立即失效（≤10s 生效），新令牌仅展示一次，确定轮换？',
  'pages.notify.producer.rotate.success': '轮换成功',
  'pages.notify.producer.delete.title': '删除来源',
  'pages.notify.producer.delete.description':
    '删除后令牌随之作废（名称可复用），确定删除？',
  'pages.notify.producer.form.name.tooltip': '同业务内未删除行唯一',
  'pages.notify.producer.form.name.placeholder': '1-64 位',
  'pages.notify.producer.form.whitelist': '事件类型白名单',
  'pages.notify.producer.form.whitelist.tooltip':
    '空 = 不限事件类型（令牌范围仍限定业务）；条目为事件模式',
  'pages.notify.producer.form.whitelist.placeholder':
    'monitor.alert.*（回车确认，最多 32 项）',
  'pages.notify.producer.form.whitelist.max': '最多 32 项',
  'pages.notify.producer.form.qpsLimit': '每秒接入上限',
  'pages.notify.producer.form.qpsLimit.tooltip':
    '管道 ingress 按来源计数，超限 429；0 = 不限',
  'pages.notify.producer.form.dailyLimit': '每日接入上限',
  'pages.notify.producer.form.dailyLimit.tooltip': '按 UTC 日计数；0 = 不限',
  'pages.notify.producer.form.expireTime.tooltip':
    '留空 = 永不过期；更新保存时留空即清除过期时间',
  'pages.notify.producer.form.expireTime.past': '过期时间须晚于当前时间',
  'pages.notify.producer.token.title': '接入令牌：{name}',
  'pages.notify.producer.token.ok': '我已保存',
  'pages.notify.producer.token.warning':
    '令牌仅此一次展示：落库只存哈希，任何接口不可再取，丢失只能轮换重发，请立即妥善保存。',
  'pages.notify.producer.token.id': '来源 ID：{id}',
  'pages.notify.producer.token.hint':
    '数据面接入：Authorization: HMAC {id}:{sig}:{ts}（±5 分钟防重放）',

  // 通知事件
  'pages.notify.event.column.eventType': '事件类型',
  'pages.notify.event.column.eventType.placeholder': '事件类型（精确）',
  'pages.notify.event.column.title': '标题',
  'pages.notify.event.column.severity': '严重级',
  'pages.notify.event.column.status': '路由状态',
  'pages.notify.event.column.publishState': '发布状态',
  'pages.notify.event.column.source': '来源',
  'pages.notify.event.column.publishAttempts': '发布尝试',
  'pages.notify.event.column.createTime': '落库时间',
  'pages.notify.event.detail.nextPublishTime': '下次发布时间',
  'pages.notify.event.detail.dedupKey': '去重指纹',
  'pages.notify.event.detail.groupKey': '聚合分组键',
  'pages.notify.event.detail.recipients': '显式收件',
  'pages.notify.event.detail.recipients.empty': '—（走路由收件策略解析）',
  'pages.notify.event.detail.payload': '载荷',
  'pages.notify.event.detail.payload.empty': '—（无载荷）',
  'pages.notify.event.replay.action': '重发',
  'pages.notify.event.replay.title': '重发事件',
  'pages.notify.event.replay.description':
    '将按这条事件的内容新建一条事件，重新走一遍路由、模板和发送，命中的渠道会再收到一次通知。同一事件 {seconds} 秒内只能重发一次，确定重发？',
  'pages.notify.event.replay.success': '已重发，新事件见列表顶部',

  // 后端错误码
  'pages.notify.error.NOTIFY_TEST_TOO_FREQUENT':
    '操作过于频繁：同一渠道的测试、同一事件的重发 10 秒内只能进行一次，请稍后再试',

  // 发送任务
  'pages.notify.dispatch.column.channel.placeholder': '目标渠道',
  'pages.notify.dispatch.column.nextRetry': '下次重试',
  'pages.notify.dispatch.column.lastError': '最近失败原因',
  'pages.notify.dispatch.column.createTime': '生成时间',
  'pages.notify.dispatch.detail.pending': '—（发送时渲染）',
  'pages.notify.dispatch.detail.sendKey': '幂等键',
  'pages.notify.dispatch.detail.template': '渲染模板',
  'pages.notify.dispatch.detail.template.default': '内置默认模板',
  'pages.notify.dispatch.detail.agg': '聚合汇总',
  'pages.notify.dispatch.detail.agg.count': '{count} 条事件',
  'pages.notify.dispatch.detail.agg.digest': '摘要模式（超阈值，不列明细）',
  'pages.notify.dispatch.detail.agg.samples': '样本 {count} 条',
  'pages.notify.dispatch.detail.agg.single': '—（单事件）',
  'pages.notify.dispatch.detail.subject': '渲染标题',
  'pages.notify.dispatch.detail.body': '渲染正文',
  'pages.notify.dispatch.detail.raw': '原始快照',
  'pages.notify.dispatch.detail.raw.empty': '—（无快照）',

  // 死信队列
  'pages.notify.dlq.column.replayState': '重放状态',
  'pages.notify.dlq.column.createTime': '转入时间',
  'pages.notify.dlq.replay.action': '标记重放',
  'pages.notify.dlq.replay.description':
    '死信 worker 将重新生成发送任务，确定标记？',
  'pages.notify.dlq.replay.success': '已标记待重放',

  // 投递明细
  'pages.notify.deliveryLog.column.ok': '结果',
  'pages.notify.deliveryLog.column.attempt': '第几次尝试',
  'pages.notify.deliveryLog.column.latency': '耗时',
  'pages.notify.deliveryLog.latency.ms': '{ms} ms',
  'pages.notify.deliveryLog.column.providerMsgId': '渠道消息标识',
  'pages.notify.deliveryLog.column.createTime': '落库时间',
  'pages.notify.channel.form.plugin': '插件',
  'pages.notify.channel.form.plugin.tooltip':
    '由「插件管理」里登记在通知渠道分组下的插件发送。创建后不可修改。',
  'pages.notify.channel.form.plugin.disabled': '（已停用）',
  'pages.notify.channel.form.pluginConfig': '插件配置',
  'pages.notify.channel.form.pluginConfig.tooltip':
    'JSON 对象，结构由该渠道插件定义（见插件的说明）。不要把凭据写在这里，凭据填在下面。',
  'pages.notify.channel.form.pluginConfig.rule':
    '应为 JSON 对象（花括号包起来的键值对），不能是数组或其他类型',
  'pages.notify.channel.form.pluginConfig.tooLarge': '配置不能超过 64KB',
  'pages.notify.channel.telecom.provider': '供应商',
  'pages.notify.channel.telecom.provider.tooltip':
    '短信 / 语音由云厂商发出。创建后不可修改，换供应商须新建渠道',
  'pages.notify.channel.telecom.accessKeyId.editTooltip':
    '修改后必须同时重新填写供应商密钥',
  'pages.notify.channel.telecom.secret.rekey':
    '已修改访问密钥标识，请同时填写对应的供应商密钥',
  'pages.notify.channel.telecom.id.rule':
    '1-64 位字母、数字、下划线、点、短横线',
  'pages.notify.channel.telecom.region': '地域',
  'pages.notify.channel.telecom.region.tooltip':
    '腾讯云必填（如 ap-guangzhou）；阿里云可不填',
  'pages.notify.channel.telecom.region.aliyunPlaceholder':
    '可选，如 cn-hangzhou',
  'pages.notify.channel.telecom.region.rule': '1-32 位小写字母、数字、短横线',
  'pages.notify.channel.telecom.appId': '应用 ID',
  'pages.notify.channel.telecom.appId.tooltip':
    '腾讯云控制台里短信 / 语音应用的 SdkAppId',
  'pages.notify.channel.telecom.signName': '短信签名',
  'pages.notify.channel.telecom.signName.tooltip':
    '已在供应商处报备通过的签名，原样填写',
  'pages.notify.channel.telecom.templateCode': '模板编号',
  'pages.notify.channel.telecom.templateCode.tooltip':
    '已在供应商处报备通过的模板。正文在供应商那边，平台只往模板里填变量',
  'pages.notify.channel.telecom.templateCode.tencentPlaceholder': '模板 ID',
  'pages.notify.channel.telecom.countryCode': '缺省区号',
  'pages.notify.channel.telecom.countryCode.tooltip':
    '没带国际区号的号码按它补全，不带加号；留空为 86',
  'pages.notify.channel.telecom.countryCode.aliyunVoiceTooltip':
    '没带国际区号的号码按它补全，不带加号；留空为 86。阿里云语音只支持中国大陆号码',
  'pages.notify.channel.telecom.countryCode.rule': '1-4 位数字，不以 0 开头',
  'pages.notify.channel.telecom.params': '模板变量',
  'pages.notify.channel.telecom.params.aliyunTooltip':
    '与供应商模板里的变量一一对应，至多 16 个。阿里云按变量名传值，名字须与模板里的一致。取值一律压成一行，超过最大长度会被截断',
  'pages.notify.channel.telecom.params.tencentTooltip':
    '与供应商模板里的变量一一对应，至多 16 个。腾讯云按这里的顺序传值，名字只作标注，可用箭头调整顺序。取值一律压成一行，超过最大长度会被截断',
  'pages.notify.channel.telecom.params.add': '添加变量',
  'pages.notify.channel.telecom.params.name': '变量名',
  'pages.notify.channel.telecom.params.name.rule':
    '字母或下划线开头，只含字母、数字、下划线，至多 32 位',
  'pages.notify.channel.telecom.params.name.duplicate': '变量名不能重复',
  'pages.notify.channel.telecom.params.source': '取值来源',
  'pages.notify.channel.telecom.params.payload.placeholder':
    '字段路径，如 labels.instance',
  'pages.notify.channel.telecom.params.payload.rule':
    '点分路径，每段只含字母、数字、下划线、短横线，至多 8 段',
  'pages.notify.channel.telecom.params.const.placeholder': '固定文字',
  'pages.notify.channel.telecom.params.maxLen': '最大长度',
  'pages.notify.channel.telecom.source.title': '事件标题',
  'pages.notify.channel.telecom.source.subject': '渲染后的标题',
  'pages.notify.channel.telecom.source.body': '渲染后的正文',
  'pages.notify.channel.telecom.source.severity': '级别',
  'pages.notify.channel.telecom.source.time': '事件时间',
  'pages.notify.channel.telecom.source.count': '聚合条数',
  'pages.notify.channel.telecom.source.payload': '载荷字段',
  'pages.notify.channel.telecom.source.const': '固定文字',
  'pages.notify.channel.telecom.dailyLimit': '每日上限',
  'pages.notify.channel.telecom.dailyLimit.tooltip':
    '本渠道每天（按 UTC 日）至多发出的条数 / 通话数，0 为不限。到上限后当天的任务进入死信，可在次日重放',
  'pages.notify.channel.telecom.dailyLimit.placeholder':
    '留空为 1000，0 为不限',
  'pages.notify.channel.telecom.recipientInterval': '同一号码最小间隔（秒）',
  'pages.notify.channel.telecom.recipientInterval.tooltip':
    '同一号码两次通知之间至少隔多久，跨事件、跨同类型的渠道一起算；0 为不限。间隔内的通知显示为「已跳过」。同一事件的重试与重拨不受限制',
  'pages.notify.channel.telecom.recipientInterval.voicePlaceholder':
    '留空为 120，0 为不限',
  'pages.notify.channel.telecom.recipientInterval.smsPlaceholder':
    '留空为 0（不限）',
  'pages.notify.channel.telecom.recipientHourly': '同一号码每小时上限',
  'pages.notify.channel.telecom.recipientHourly.tooltip':
    '同一号码每小时至多收到的条数 / 通话数，跨同类型的渠道一起算；0 为不限。超出的显示为「已跳过」',
  'pages.notify.channel.telecom.recipientHourly.voicePlaceholder':
    '留空为 10，0 为不限',
  'pages.notify.channel.telecom.recipientHourly.smsPlaceholder':
    '留空为 30，0 为不限',
  'pages.notify.channel.telecom.showNumber': '主叫显示号码',
  'pages.notify.channel.telecom.showNumber.tooltip':
    '在阿里云购买的外呼号码；留空使用公共号码池',
  'pages.notify.channel.telecom.showNumber.placeholder': '可选',
  'pages.notify.channel.telecom.showNumber.rule': '只能是数字，可带加号',
  'pages.notify.channel.telecom.playTimes': '播报次数',
  'pages.notify.channel.telecom.playTimes.placeholder': '1-3，留空为 2',
  'pages.notify.channel.telecom.ackKey': '认领按键',
  'pages.notify.channel.telecom.ackKey.tooltip':
    '接听后按这个数字键即认领告警；留空不开启。模板的播报内容里要自己说明按哪个键。需要配置回调令牌，并且被叫号码要能对应到平台用户、且是这条告警的通知接收人',
  'pages.notify.channel.telecom.ackKey.placeholder': '单个数字，留空不开启',
  'pages.notify.channel.telecom.ackKey.rule': '只能是一个数字（0-9）',
  'pages.notify.channel.telecom.redial': '未接重拨次数',
  'pages.notify.channel.telecom.redial.tooltip':
    '无人接听、忙线、关机时再拨几次；0 为不重拨。需要配置回调令牌',
  'pages.notify.channel.telecom.redial.placeholder': '0-3，留空为 0',
  'pages.notify.channel.telecom.redialInterval': '重拨间隔（秒）',
  'pages.notify.channel.telecom.redialInterval.placeholder':
    '30-600，留空为 60',
  'pages.notify.channel.telecom.token': '回调令牌',
  'pages.notify.channel.telecom.token.tooltip':
    '供应商把通话结果、按键回传给平台时的唯一凭据，拼在回调地址末尾。必须用随机串，保存后不可再查看',
  'pages.notify.channel.telecom.token.placeholder':
    '24-128 位字母、数字、短横线、下划线',
  'pages.notify.channel.telecom.token.editPlaceholder':
    '已配置；留空保持不变，填写即更换',
  'pages.notify.channel.telecom.token.generate': '随机生成',
  'pages.notify.channel.telecom.token.rule':
    '24-128 位，只含字母、数字、短横线、下划线',
  'pages.notify.channel.telecom.token.required':
    '开启认领按键或未接重拨时必须配置回调令牌',
  'pages.notify.channel.telecom.token.clear': '清除回调令牌',
  'pages.notify.channel.telecom.token.clear.tooltip':
    '清除后供应商的回调不再被接受。开着认领按键或未接重拨时不能清除',
  'pages.notify.channel.telecom.callback.title': '供应商回调地址',
  'pages.notify.channel.telecom.callback.afterCreate':
    '保存后给出。地址里带渠道标识，创建完成才能确定',
  'pages.notify.channel.telecom.callback.tokenMark': '<回调令牌>',
  'pages.notify.channel.telecom.callback.tokenHidden':
    '回调令牌已配置，不可再查看。忘记了就填一个新的，并把供应商控制台里的地址一起换掉',
  'pages.notify.channel.telecom.callback.noToken':
    '还没有回调令牌：填写或随机生成一个后，这里给出完整地址',
  'pages.notify.channel.telecom.callback.desc':
    '在前面加上通知管道服务对外的域名（https），填到供应商控制台的通话回执 / 按键回调地址里；通知管道服务的 /callback/v1/voice/ 要能从公网访问。地址本身就是凭据，不要外传',
  'pages.notify.channel.telecom.callback.savedTitle': '请保存回调地址',
  'pages.notify.channel.telecom.callback.savedDesc':
    '这是唯一一次能看到带令牌的完整地址，关闭后只能看到路径。',
  'pages.notify.channel.test.telecom.sms':
    '会真的给你个人资料里的手机号发一条短信，并产生费用。测试只发给你自己',
  'pages.notify.channel.test.telecom.voice':
    '会真的给你个人资料里的手机号打一通电话，并产生费用。测试只打给你自己',
  'pages.notify.channel.test.telecom.noPhone':
    '你的个人资料里还没有手机号，请先到「个人资料」填写，否则测试发不出去',
  'pages.notify.dispatch.detail.userId': '对应用户',
  'pages.notify.dispatch.detail.receipts': '供应商回执',
  'pages.notify.dispatch.receipt.digit': '按键 {digit}',
  'pages.notify.dispatch.receipt.duration': '通话 {seconds} 秒',
  'pages.notify.dispatch.receipt.ack.pending': '认领待处理',
  'pages.notify.dispatch.receipt.ack.handled': '认领已处理（{time}）：{note}',
  'pages.notify.subscription.form.phone.tooltip':
    '发到个人资料里的手机号，没有可填的目标。资料里没有手机号时收不到',
  'pages.notify.template.form.channelType.telecom':
    '短信 / 语音的正文在供应商报备的模板里。这里渲染出的标题与正文是纯文本，只在渠道的模板变量选了「渲染后的标题 / 正文」时填进去，并被压成一行',
  'pages.notify.route.empty.noChannel':
    '还没有通知渠道，先创建一个才能配置路由',
  'pages.notify.channel.empty.new': '还没有通知渠道',
};
