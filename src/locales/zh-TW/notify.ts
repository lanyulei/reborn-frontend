/** 通知管理模組頁面文案（頻道 / 路由 / 靜默 / 範本 / 訂閱 / 來源 / 投遞追蹤） */
export default {
  // 跨頁共用
  'pages.notify.common.channelOption': '{name}（{type}）',
  'pages.notify.common.biz': '業務',
  'pages.notify.common.biz.tooltip':
    '業務租戶標識，按 biz 隔離路由/配額/範本解析；留空 = default',
  'pages.notify.common.biz.tooltip.restricted':
    '僅可在角色授予的通知業務範圍內建立',
  'pages.notify.common.biz.tooltip.readonly': '業務租戶標識，建立後不可修改',
  'pages.notify.common.biz.placeholder': '留空 = default',
  'pages.notify.common.biz.filterPlaceholder': '業務標識（精確）',
  'pages.notify.common.bizIdRule': '1-64 位小寫字母/數字/底線/連字號',
  'pages.notify.common.name': '名稱',
  'pages.notify.common.name.placeholder': '選填，≤64 位，列表展示用',
  'pages.notify.common.description': '說明',
  'pages.notify.common.keyword.placeholder': '名稱 / 事件匹配模式',
  'pages.notify.common.eventPattern': '事件匹配模式',
  'pages.notify.common.eventPattern.rule':
    '精確 / 前綴萬用（monitor.alert.*）/ 全匹配（*）',
  'pages.notify.common.channel': '頻道',
  'pages.notify.common.deliveryChannel': '投遞頻道',
  'pages.notify.common.eventId': '事件 ID',
  'pages.notify.common.eventId.placeholder': '按事件下鑽（精確）',
  'pages.notify.common.dispatchId': '任務 ID',
  'pages.notify.common.dispatchId.placeholder': '按任務下鑽（精確）',
  'pages.notify.common.recipient': '收件目標',
  'pages.notify.common.attempts': '嘗試次數',
  'pages.notify.common.failReason': '失敗原因',
  'pages.notify.common.viewDispatch': '查看任務',
  'pages.notify.common.viewDeliveryLog': '查看明細',
  'pages.notify.common.unlimited': '不限',
  'pages.notify.common.zeroUnlimited': '0 = 不限',
  'pages.notify.common.noDuplicate': '條目不可重複',
  'pages.notify.common.recipientLength': '每個收件人 1-255 位',

  // 通知頻道
  'pages.notify.channel.create.title': '新建頻道',
  'pages.notify.channel.edit.title': '編輯頻道：{name}',
  'pages.notify.channel.column.name': '頻道名稱',
  'pages.notify.channel.column.type': '類型',
  'pages.notify.channel.column.config': '設定摘要',
  'pages.notify.channel.config.atMobiles': '@ {count} 個手機號',
  'pages.notify.channel.action.test': '測試',
  'pages.notify.channel.delete.title': '刪除頻道',
  'pages.notify.channel.delete.description':
    '仍被路由引用的頻道需先從路由解除綁定；刪除後名稱可重用，歷史投遞記錄不受影響，確定刪除？',
  'pages.notify.channel.form.name.placeholder': '1-128 位，同業務內唯一',
  'pages.notify.channel.form.type': '頻道類型',
  'pages.notify.channel.form.type.tooltip':
    '決定設定結構與發送適配器，建立後不可修改',
  'pages.notify.channel.form.type.readonlyTooltip':
    '建立後不可修改，更換類型請新建頻道',
  'pages.notify.channel.form.host': 'SMTP 伺服器',
  'pages.notify.channel.form.host.placeholder': '如 smtp.example.com',
  'pages.notify.channel.form.port': '連接埠',
  'pages.notify.channel.form.username': '認證使用者名稱',
  'pages.notify.channel.form.fromAddr': '寄件人地址',
  'pages.notify.channel.form.url': '目標地址',
  'pages.notify.channel.form.url.https': '必須以 https:// 開頭',
  'pages.notify.channel.form.headers': '附加請求標頭',
  'pages.notify.channel.form.headers.tooltip':
    '隨出站請求攜帶的自訂請求標頭，最多 16 對。Authorization、Cookie、X-API-Key 等憑證類請求標頭不能填在這裡，校驗來源請用下面的 HMAC 簽章金鑰',
  'pages.notify.channel.form.headers.add': '新增請求標頭',
  'pages.notify.channel.form.headers.key': '名稱',
  'pages.notify.channel.form.headers.key.sensitive':
    '憑證類請求標頭不能填在這裡，請改用 HMAC 簽章金鑰',
  'pages.notify.channel.form.headers.value': '值',
  'pages.notify.channel.form.headers.value.editPlaceholder':
    '留空保留原值；改了目標位址的主機須重填',
  'pages.notify.channel.form.timeout': '出站逾時（秒）',
  'pages.notify.channel.form.timeout.tooltip': '1-10 秒；後端預設 5',
  'pages.notify.channel.form.timeout.required': '請輸入出站逾時（1-10 秒）',
  'pages.notify.channel.form.atMobiles': '@ 提醒手機號',
  'pages.notify.channel.form.atMobiles.tooltip':
    '可選，最多 20 個、每個 5-32 位',
  'pages.notify.channel.form.atMobiles.placeholder':
    '輸入手機號後按 Enter，可多個',
  'pages.notify.channel.form.atMobiles.max': '最多 20 個',
  'pages.notify.channel.form.atMobiles.length': '每個手機號 5-32 位',
  'pages.notify.channel.form.secret.editPlaceholder':
    '留空保留原憑證，填寫即輪換',
  'pages.notify.channel.form.secret.emailEditTooltip':
    '修改了 SMTP 伺服器、連接埠，或關閉了 STARTTLS 時，須重新填寫密碼',
  'pages.notify.channel.form.signSecret': '簽章金鑰',
  'pages.notify.channel.form.signSecret.tooltip':
    '機器人安全設定裡釘釘「加簽」/ 飛書「簽章校驗」的金鑰，機器人開啟了才需要填；只寫不讀',
  'pages.notify.channel.form.signSecret.editPlaceholder':
    '留空保留原金鑰，填寫即輪換',
  'pages.notify.channel.form.signSecret.placeholder': '可選，1-512 位',
  'pages.notify.channel.form.clearSignSecret': '清除簽章金鑰',
  'pages.notify.channel.form.clearSignSecret.tooltip':
    '開啟後儲存將停用加簽（忽略上方輸入）',
  'pages.notify.channel.form.qps': '限流 QPS',
  'pages.notify.channel.form.burst': '突發上限',
  'pages.notify.channel.form.cardUrl': '卡片跳轉連結',
  'pages.notify.channel.form.cardUrl.tooltip':
    '範本格式為卡片時生效，須 https；留空時釘釘/企微降級為 Markdown，飛書卡片無按鈕',
  'pages.notify.channel.form.cardUrl.rule': '須以 https:// 開頭',
  'pages.notify.channel.form.cardButton': '卡片按鈕文字',
  'pages.notify.channel.form.cardButton.placeholder': '預設「查看詳情」',
  'pages.notify.channel.form.cardButton.needUrl': '請先填寫卡片跳轉連結',
  'pages.notify.channel.form.perMinute': '每分鐘配額',
  'pages.notify.channel.form.perMinute.tooltip':
    'QPS 為 0 時生效；都為 0 則按渠道類型預設（釘釘/企微 20 則/分鐘，飛書 100 則/分鐘）',
  'pages.notify.channel.form.perMinute.placeholder': '0 = 按類型預設',
  'pages.notify.channel.test.title': '發送測試事件：{name}',
  'pages.notify.channel.test.defaultTitle': '通知頻道連通性測試',
  'pages.notify.channel.test.submit': '發送',
  'pages.notify.channel.test.created': '測試事件已建立',
  'pages.notify.channel.test.eventType': '事件類型',
  'pages.notify.channel.test.eventType.tooltip':
    '需有路由 event_pattern 覆蓋該類型且頻道集合含本實例，才會實際投遞',
  'pages.notify.channel.test.eventType.rule':
    '小寫字母/數字開頭的點分串，最長 128 位',
  'pages.notify.channel.test.eventTitle': '事件標題',
  'pages.notify.channel.test.recipients': '指定收件人',
  'pages.notify.channel.test.recipients.tooltip':
    '留空 = 交路由按收件策略解析（與生產事件同鏈路）。只能填：你自己（使用者 ID，發到你資料裡的電子郵件）、綁定了本頻道的路由裡的固定收件人；機器人與插件頻道還可以填 $bot（頻道自己的預設目標）。其他電子郵件或群標識會被拒絕',
  'pages.notify.channel.test.recipients.placeholder':
    '留空按路由解析；可選自己，或輸入路由裡的固定收件人後按 Enter',
  'pages.notify.channel.test.recipients.self': '我自己（{name}）',
  'pages.notify.channel.test.recipients.bot': '頻道自己的預設目標（$bot）',
  'pages.notify.channel.test.recipients.rejected':
    '測試事件沒有發出，請檢查「指定收件人」：只能填你自己的使用者 ID、綁定了本頻道的路由裡的固定收件人，機器人與插件頻道還可以填 $bot',
  'pages.notify.channel.test.hint':
    '測試事件會真實發給收件人；同一頻道 {seconds} 秒內只能測試一次。',
  'pages.notify.channel.test.recipients.max': '最多 20 個',
  'pages.notify.channel.test.payload': '附加載荷（JSON）',
  'pages.notify.channel.test.payload.tooltip':
    '可選，合併進事件 payload 的 test 上下文',
  'pages.notify.channel.test.payload.object': '須為 JSON 物件',
  'pages.notify.channel.test.payload.invalid': 'JSON 格式不正確',
  'pages.notify.channel.test.result.desc':
    '事件已進入非同步投遞鏈路（路由 → 範本 → 發送），可在「投遞追蹤」按事件 ID 查看發送任務與投遞明細：',

  // 通知路由
  'pages.notify.route.create.title': '新建路由',
  'pages.notify.route.edit.title': '編輯路由：{name}',
  'pages.notify.route.column.severityMin': '嚴重級下限',
  'pages.notify.route.column.priority': '優先級',
  'pages.notify.route.column.recipient': '收件策略',
  'pages.notify.route.recipient.fixed': '固定 {count}',
  'pages.notify.route.recipient.subscription': '訂閱者',
  'pages.notify.route.delete.title': '刪除路由',
  'pages.notify.route.delete.description':
    '刪除後在途發送任務照常完成，確定刪除？',
  'pages.notify.route.form.severityMin.tooltip':
    '事件嚴重級 ≥ 下限才命中；預設 1（提示）',
  'pages.notify.route.form.severityMin.placeholder': '預設 1（提示）',
  'pages.notify.route.form.priority.tooltip':
    '1-9，1 最高；多條路由命中時取最高優先級，預設 5',
  'pages.notify.route.form.priority.placeholder': '預設 5',
  'pages.notify.route.form.tags': '標籤匹配',
  'pages.notify.route.form.tags.tooltip':
    'payload 標籤全部相等才命中（AND），最多 16 對；不填 = 無條件',
  'pages.notify.route.form.tags.add': '新增標籤條件',
  'pages.notify.route.form.tags.key': '鍵',
  'pages.notify.route.form.tags.value': '值',
  'pages.notify.route.form.channels': '目標頻道',
  'pages.notify.route.form.channels.tooltip':
    '命中的頻道實例集合（須與路由同業務），每個啟用頻道並行產生任務',
  'pages.notify.route.form.channels.placeholder': '選擇頻道，1-50 個',
  'pages.notify.route.form.channels.max': '最多 50 個',
  'pages.notify.route.form.recipientFixed': '固定收件人',
  'pages.notify.route.form.recipientFixed.tooltip':
    '郵件頻道的收件地址：所選頻道含郵件時，必須填固定收件人或開啟「追加訂閱者」。簡訊 / 語音頻道填手機號（可帶加號與國際區碼，不帶的按頻道的預設區碼補全），不是手機號的項這兩類頻道不發。Webhook 發到頻道自己的位址，釘釘 / 企業微信 / 飛書機器人發到頻道自己綁定的群，都不看這裡；插件頻道按這裡的每一項各發一次（留空則發到頻道的預設目標）',
  'pages.notify.route.form.recipientFixed.placeholder.email':
    '郵件頻道需要收件地址：輸入後按 Enter 確認，最多 100 個',
  'pages.notify.route.form.recipientFixed.placeholder':
    '可選：輸入後按 Enter 確認，最多 100 個',
  'pages.notify.route.form.recipientFixed.required':
    '含郵件頻道：請設定固定收件人，或開啟「追加訂閱者」',
  'pages.notify.route.form.recipientFixed.max': '最多 100 個',
  'pages.notify.route.form.recipientSubscription': '追加訂閱者',
  'pages.notify.route.form.recipientSubscription.tooltip':
    '把訂閱了這類事件並選了「郵件」的使用者加為郵件頻道的收件人，與固定收件人去重；只對郵件頻道起作用',
  'pages.notify.route.form.aggregateWindow': '聚合視窗（秒）',
  'pages.notify.route.form.aggregateWindow.tooltip':
    '0 = 不聚合（預設）；>0 須 30-300，事件帶分組鍵時聚合微批',
  'pages.notify.route.form.aggregateWindow.placeholder': '預設 0',
  'pages.notify.route.form.aggregateWindow.rule': '0 或 30-300',
  'pages.notify.route.form.suppressThreshold': '聚合抑制閾值',
  'pages.notify.route.form.suppressThreshold.tooltip':
    '分組計數超過後匯總轉摘要模式，預設 500',
  'pages.notify.route.form.suppressThreshold.placeholder': '預設 500',
  'pages.notify.route.form.suppressDuration': '抑制時長（分鐘）',
  'pages.notify.route.form.suppressDuration.tooltip':
    '超閾值後同分組鍵的靜默視窗，預設 30',
  'pages.notify.route.form.suppressDuration.placeholder': '預設 30',

  // 通知靜默
  'pages.notify.silence.create.title': '新建靜默規則',
  'pages.notify.silence.edit.title': '編輯靜默規則：{name}',
  'pages.notify.silence.column.severityMax': '嚴重級上限',
  'pages.notify.silence.column.timeWindow': '時間視窗',
  'pages.notify.silence.window.summary': '{start}-{end}（{tz}）',
  'pages.notify.silence.window.always': '全程',
  'pages.notify.silence.delete.title': '刪除靜默規則',
  'pages.notify.silence.delete.description':
    '刪除後該規則不再參與匹配，確定刪除？',
  'pages.notify.silence.form.severityMax.tooltip':
    '該級及以下的事件才可被靜默；預設 2（警告）',
  'pages.notify.silence.form.severityMax.placeholder': '預設 2（警告）',
  'pages.notify.silence.form.windowEnabled': '限制時間視窗',
  'pages.notify.silence.form.windowEnabled.tooltip':
    '關閉 = 全程靜默；更新儲存時關閉即清除時間視窗',
  'pages.notify.silence.form.windowStart': '視窗起點',
  'pages.notify.silence.form.windowStart.tooltip':
    '24 小時制 HH:MM，支援跨午夜（如 22:00→08:00 覆蓋夜間）',
  'pages.notify.silence.form.windowEnd': '視窗終點',
  'pages.notify.silence.form.windowEnd.sameAsStart': '終點不能與起點相同',
  'pages.notify.silence.form.tz': '時區',
  'pages.notify.silence.form.tz.tooltip': 'IANA 時區名，預設 UTC',
  'pages.notify.silence.form.tz.rule': 'IANA 時區名，如 Asia/Shanghai',

  // 通知範本
  'pages.notify.template.create.title': '新建範本',
  'pages.notify.template.edit.title': '編輯範本：{name}',
  'pages.notify.template.search.placeholder': '事件類型 / 頻道 / 標題',
  'pages.notify.template.column.eventType': '事件類型',
  'pages.notify.template.column.channelType': '頻道類型',
  'pages.notify.template.column.subject': '標題範本',
  'pages.notify.template.column.format': '輸出格式',
  'pages.notify.template.form.format.tooltip':
    '郵件僅 HTML 生效（其餘按純文字）；群機器人：卡片 → 卡片訊息、Markdown/HTML → Markdown、文字 → 文字；Webhook 原樣透傳',
  'pages.notify.template.column.version': '版本',
  'pages.notify.template.delete.title': '刪除範本',
  'pages.notify.template.delete.description':
    '刪除後三維組合可重用，歷史投遞記錄不受影響，確定刪除？',
  'pages.notify.template.form.eventType.tooltip':
    "精確匹配或 '*' 萬用；'*' 之外的值為小寫字母/數字開頭的點分串",
  'pages.notify.template.form.eventType.placeholder':
    'monitor.alert.firing 或 *',
  'pages.notify.template.form.eventType.rule':
    "'*' 或小寫字母/數字開頭的點分串，最長 128 位",
  'pages.notify.template.form.channelType.tooltip':
    "三維覆蓋的頻道維度，可選 '*' 萬用",
  'pages.notify.template.form.subject.tooltip':
    '郵件主旨/機器人標題，Go template 語法',
  'pages.notify.template.form.subject.placeholder': '告警：{title}',
  'pages.notify.template.form.body': '內文範本',
  'pages.notify.template.form.body.tooltip.title': 'Go template 語法',
  'pages.notify.template.form.body.tooltip.content':
    '可用變數：Title / Payload / Severity / Count / Samples / BizID / EventTime',
  'pages.notify.template.form.body.placeholder': '事件：{title}\n業務：{biz}',

  // 訂閱管理
  'pages.notify.subscription.create.title': '新建訂閱',
  'pages.notify.subscription.edit.title': '編輯訂閱：{name}',
  'pages.notify.subscription.column.userId': '訂閱人',
  'pages.notify.subscription.column.userId.tooltip':
    '使用者 ID（本人或管理員代管）',
  'pages.notify.subscription.column.userId.placeholder':
    '使用者 ID（預設查本人）',
  'pages.notify.subscription.column.channelPrefs': '頻道偏好',
  'pages.notify.subscription.prefWithTarget': '{channel}：{target}',
  'pages.notify.subscription.delete.title': '刪除訂閱',
  'pages.notify.subscription.delete.description':
    '刪除後同鍵可重建，確定刪除？',
  'pages.notify.subscription.form.userId.tooltip':
    '留空 = 本人；指定他人須管理員（代管）',
  'pages.notify.subscription.form.userId.placeholder': '留空 = 本人',
  'pages.notify.subscription.form.userId.rule': '使用者 ID 為 UUID 格式',
  'pages.notify.subscription.form.biz.tooltip':
    '訂閱按業務隔離匹配；留空 = default',
  'pages.notify.subscription.form.eventPattern.tooltip':
    '精確 / 前綴萬用（monitor.alert.*）/ 全匹配（*），與路由同式',
  'pages.notify.subscription.form.prefs.title': '頻道偏好（至少一項）',
  'pages.notify.subscription.form.email.tooltip':
    '訂閱後收件地址取使用者資料的電子郵件',
  'pages.notify.subscription.form.pref.none': '不訂閱',
  'pages.notify.subscription.form.pref.subscribed': '訂閱',
  'pages.notify.subscription.form.pref.subscribedDefault': '訂閱（預設綁定）',
  'pages.notify.subscription.form.pref.target': '指定目標群',
  'pages.notify.subscription.form.target.label': '{channel}目標群',
  'pages.notify.subscription.form.target.tooltip':
    '$ 開頭的群標識，如 $group:ops。釘釘 / 企業微信 / 飛書機器人頻道一律發到頻道自己綁定的群，這裡的訂閱與目標群不會改變訊息發到哪個群',
  'pages.notify.subscription.form.target.placeholder':
    '選擇「指定目標群」後填寫',
  'pages.notify.subscription.msg.atLeastOne': '請至少為一個頻道設定訂閱偏好',

  // 事件來源
  'pages.notify.producer.create.title': '新建來源',
  'pages.notify.producer.edit.title': '編輯來源：{name}',
  'pages.notify.producer.column.name': '名稱',
  'pages.notify.producer.column.id': '來源 ID',
  'pages.notify.producer.column.id.tooltip':
    '外部推送時寫進 Authorization 標頭：HMAC <來源 ID>:<簽章>:<時間戳>。它不是金鑰，可以隨時在這裡複製',
  'pages.notify.producer.column.whitelist': '事件白名單',
  'pages.notify.producer.column.limit': '接入限速',
  'pages.notify.producer.column.limit.tooltip':
    '每秒 / 每日（UTC）接入事件上限，超限 429',
  'pages.notify.producer.column.expireTime': '過期時間',
  'pages.notify.producer.neverExpire': '永不過期',
  'pages.notify.producer.limit.perSecond': '{n}/秒',
  'pages.notify.producer.limit.perDay': '{n}/日',
  'pages.notify.producer.limit.summary': '{qps} · {daily}',
  'pages.notify.producer.rotate.title': '輪換權杖',
  'pages.notify.producer.rotate.description':
    '舊權杖立即失效（≤10s 生效），新權杖僅顯示一次，確定輪換？',
  'pages.notify.producer.rotate.success': '輪換成功',
  'pages.notify.producer.delete.title': '刪除來源',
  'pages.notify.producer.delete.description':
    '刪除後權杖隨之作廢（名稱可重用），確定刪除？',
  'pages.notify.producer.form.name.tooltip': '同業務內未刪除行唯一',
  'pages.notify.producer.form.name.placeholder': '1-64 位',
  'pages.notify.producer.form.whitelist': '事件類型白名單',
  'pages.notify.producer.form.whitelist.tooltip':
    '空 = 不限事件類型（權杖範圍仍限定業務）；條目為事件模式',
  'pages.notify.producer.form.whitelist.placeholder':
    'monitor.alert.*（按 Enter 確認，最多 32 項）',
  'pages.notify.producer.form.whitelist.max': '最多 32 項',
  'pages.notify.producer.form.qpsLimit': '每秒接入上限',
  'pages.notify.producer.form.qpsLimit.tooltip':
    '管道 ingress 按來源計數，超限 429；0 = 不限',
  'pages.notify.producer.form.dailyLimit': '每日接入上限',
  'pages.notify.producer.form.dailyLimit.tooltip': '按 UTC 日計數；0 = 不限',
  'pages.notify.producer.form.expireTime.tooltip':
    '留空 = 永不過期；更新儲存時留空即清除過期時間',
  'pages.notify.producer.form.expireTime.past': '過期時間須晚於目前時間',
  'pages.notify.producer.token.title': '接入權杖：{name}',
  'pages.notify.producer.token.ok': '我已儲存',
  'pages.notify.producer.token.warning':
    '權杖僅此一次顯示：落庫只存雜湊，任何介面不可再取，遺失只能輪換重發，請立即妥善儲存。',
  'pages.notify.producer.token.id': '來源 ID：{id}',
  'pages.notify.producer.token.hint':
    '資料面接入：Authorization: HMAC {id}:{sig}:{ts}（±5 分鐘防重放）',

  // 通知事件
  'pages.notify.event.column.eventType': '事件類型',
  'pages.notify.event.column.eventType.placeholder': '事件類型（精確）',
  'pages.notify.event.column.title': '標題',
  'pages.notify.event.column.severity': '嚴重級',
  'pages.notify.event.column.status': '路由狀態',
  'pages.notify.event.column.publishState': '發布狀態',
  'pages.notify.event.column.source': '來源',
  'pages.notify.event.column.publishAttempts': '發布嘗試',
  'pages.notify.event.column.createTime': '落庫時間',
  'pages.notify.event.detail.nextPublishTime': '下次發布時間',
  'pages.notify.event.detail.dedupKey': '去重指紋',
  'pages.notify.event.detail.groupKey': '聚合分組鍵',
  'pages.notify.event.detail.recipients': '顯式收件',
  'pages.notify.event.detail.recipients.empty': '—（走路由收件策略解析）',
  'pages.notify.event.detail.payload': '載荷',
  'pages.notify.event.detail.payload.empty': '—（無載荷）',
  'pages.notify.event.replay.action': '重發',
  'pages.notify.event.replay.title': '重發事件',
  'pages.notify.event.replay.description':
    '將按這條事件的內容新建一條事件，重新走一遍路由、範本和發送，命中的頻道會再收到一次通知。同一事件 {seconds} 秒內只能重發一次，確定重發？',
  'pages.notify.event.replay.success': '已重發，新事件見列表頂部',

  // 後端錯誤碼
  'pages.notify.error.NOTIFY_TEST_TOO_FREQUENT':
    '操作過於頻繁：同一頻道的測試、同一事件的重發 10 秒內只能進行一次，請稍後再試',

  // 發送任務
  'pages.notify.dispatch.column.channel.placeholder': '目標頻道',
  'pages.notify.dispatch.column.nextRetry': '下次重試',
  'pages.notify.dispatch.column.lastError': '最近失敗原因',
  'pages.notify.dispatch.column.createTime': '產生時間',
  'pages.notify.dispatch.detail.pending': '—（發送時渲染）',
  'pages.notify.dispatch.detail.sendKey': '冪等鍵',
  'pages.notify.dispatch.detail.template': '渲染範本',
  'pages.notify.dispatch.detail.template.default': '內建預設範本',
  'pages.notify.dispatch.detail.agg': '聚合匯總',
  'pages.notify.dispatch.detail.agg.count': '{count} 條事件',
  'pages.notify.dispatch.detail.agg.digest': '摘要模式（超閾值，不列明細）',
  'pages.notify.dispatch.detail.agg.samples': '樣本 {count} 條',
  'pages.notify.dispatch.detail.agg.single': '—（單事件）',
  'pages.notify.dispatch.detail.subject': '渲染標題',
  'pages.notify.dispatch.detail.body': '渲染內文',
  'pages.notify.dispatch.detail.raw': '原始快照',
  'pages.notify.dispatch.detail.raw.empty': '—（無快照）',

  // 死信佇列
  'pages.notify.dlq.column.replayState': '重放狀態',
  'pages.notify.dlq.column.createTime': '轉入時間',
  'pages.notify.dlq.replay.action': '標記重放',
  'pages.notify.dlq.replay.description':
    '死信 worker 將重新產生發送任務，確定標記？',
  'pages.notify.dlq.replay.success': '已標記待重放',

  // 投遞明細
  'pages.notify.deliveryLog.column.ok': '結果',
  'pages.notify.deliveryLog.column.attempt': '第幾次嘗試',
  'pages.notify.deliveryLog.column.latency': '耗時',
  'pages.notify.deliveryLog.latency.ms': '{ms} ms',
  'pages.notify.deliveryLog.column.providerMsgId': '頻道訊息標識',
  'pages.notify.deliveryLog.column.createTime': '落庫時間',
  'pages.notify.channel.form.plugin': '插件',
  'pages.notify.channel.form.plugin.tooltip':
    '由「插件管理」裡登記在通知渠道分組下的插件傳送。建立後不可修改。',
  'pages.notify.channel.form.plugin.disabled': '（已停用）',
  'pages.notify.channel.form.pluginConfig': '插件設定',
  'pages.notify.channel.form.pluginConfig.tooltip':
    'JSON 物件，結構由該渠道插件定義（見插件的說明）。不要把憑證寫在這裡，憑證填在下面。',
  'pages.notify.channel.form.pluginConfig.rule':
    '應為 JSON 物件（大括號包起來的鍵值對），不能是陣列或其他類型',
  'pages.notify.channel.form.pluginConfig.tooLarge': '設定不能超過 64KB',
  'pages.notify.channel.telecom.provider': '供應商',
  'pages.notify.channel.telecom.provider.tooltip':
    '簡訊 / 語音由雲端廠商發出。建立後不可修改，換供應商須新建頻道',
  'pages.notify.channel.telecom.accessKeyId.editTooltip':
    '修改後必須同時重新填寫供應商金鑰',
  'pages.notify.channel.telecom.secret.rekey':
    '已修改存取金鑰識別碼，請同時填寫對應的供應商金鑰',
  'pages.notify.channel.telecom.id.rule': '1-64 位字母、數字、底線、點、連字號',
  'pages.notify.channel.telecom.region': '地域',
  'pages.notify.channel.telecom.region.tooltip':
    '騰訊雲必填（如 ap-guangzhou）；阿里雲可不填',
  'pages.notify.channel.telecom.region.aliyunPlaceholder':
    '可選，如 cn-hangzhou',
  'pages.notify.channel.telecom.region.rule': '1-32 位小寫字母、數字、連字號',
  'pages.notify.channel.telecom.appId': '應用 ID',
  'pages.notify.channel.telecom.appId.tooltip':
    '騰訊雲主控台裡簡訊 / 語音應用的 SdkAppId',
  'pages.notify.channel.telecom.signName': '簡訊簽名',
  'pages.notify.channel.telecom.signName.tooltip':
    '已在供應商處報備通過的簽名，原樣填寫',
  'pages.notify.channel.telecom.templateCode': '範本編號',
  'pages.notify.channel.telecom.templateCode.tooltip':
    '已在供應商處報備通過的範本。內文在供應商那邊，平台只往範本裡填變數',
  'pages.notify.channel.telecom.templateCode.tencentPlaceholder': '範本 ID',
  'pages.notify.channel.telecom.countryCode': '預設區碼',
  'pages.notify.channel.telecom.countryCode.tooltip':
    '沒帶國際區碼的號碼按它補全，不帶加號；留空為 86',
  'pages.notify.channel.telecom.countryCode.aliyunVoiceTooltip':
    '沒帶國際區碼的號碼按它補全，不帶加號；留空為 86。阿里雲語音只支援中國大陸號碼',
  'pages.notify.channel.telecom.countryCode.rule': '1-4 位數字，不以 0 開頭',
  'pages.notify.channel.telecom.params': '範本變數',
  'pages.notify.channel.telecom.params.aliyunTooltip':
    '與供應商範本裡的變數一一對應，至多 16 個。阿里雲按變數名傳值，名稱須與範本裡的一致。取值一律壓成一行，超過最大長度會被截斷',
  'pages.notify.channel.telecom.params.tencentTooltip':
    '與供應商範本裡的變數一一對應，至多 16 個。騰訊雲按這裡的順序傳值，名稱只作標註，可用箭頭調整順序。取值一律壓成一行，超過最大長度會被截斷',
  'pages.notify.channel.telecom.params.add': '新增變數',
  'pages.notify.channel.telecom.params.name': '變數名',
  'pages.notify.channel.telecom.params.name.rule':
    '字母或底線開頭，只含字母、數字、底線，至多 32 位',
  'pages.notify.channel.telecom.params.name.duplicate': '變數名不能重複',
  'pages.notify.channel.telecom.params.source': '取值來源',
  'pages.notify.channel.telecom.params.payload.placeholder':
    '欄位路徑，如 labels.instance',
  'pages.notify.channel.telecom.params.payload.rule':
    '點分路徑，每段只含字母、數字、底線、連字號，至多 8 段',
  'pages.notify.channel.telecom.params.const.placeholder': '固定文字',
  'pages.notify.channel.telecom.params.maxLen': '最大長度',
  'pages.notify.channel.telecom.source.title': '事件標題',
  'pages.notify.channel.telecom.source.subject': '渲染後的標題',
  'pages.notify.channel.telecom.source.body': '渲染後的內文',
  'pages.notify.channel.telecom.source.severity': '級別',
  'pages.notify.channel.telecom.source.time': '事件時間',
  'pages.notify.channel.telecom.source.count': '彙總筆數',
  'pages.notify.channel.telecom.source.payload': '載荷欄位',
  'pages.notify.channel.telecom.source.const': '固定文字',
  'pages.notify.channel.telecom.dailyLimit': '每日上限',
  'pages.notify.channel.telecom.dailyLimit.tooltip':
    '本頻道每天（按 UTC 日）至多發出的筆數 / 通話數，0 為不限。到上限後當天的任務進入死信，可在次日重放',
  'pages.notify.channel.telecom.dailyLimit.placeholder':
    '留空為 1000，0 為不限',
  'pages.notify.channel.telecom.recipientInterval': '同一號碼最小間隔（秒）',
  'pages.notify.channel.telecom.recipientInterval.tooltip':
    '同一號碼兩次通知之間至少隔多久，跨事件、跨同類型的頻道一起算；0 為不限。間隔內的通知顯示為「已略過」。同一事件的重試與重撥不受限制',
  'pages.notify.channel.telecom.recipientInterval.voicePlaceholder':
    '留空為 120，0 為不限',
  'pages.notify.channel.telecom.recipientInterval.smsPlaceholder':
    '留空為 0（不限）',
  'pages.notify.channel.telecom.recipientHourly': '同一號碼每小時上限',
  'pages.notify.channel.telecom.recipientHourly.tooltip':
    '同一號碼每小時至多收到的筆數 / 通話數，跨同類型的頻道一起算；0 為不限。超出的顯示為「已略過」',
  'pages.notify.channel.telecom.recipientHourly.voicePlaceholder':
    '留空為 10，0 為不限',
  'pages.notify.channel.telecom.recipientHourly.smsPlaceholder':
    '留空為 30，0 為不限',
  'pages.notify.channel.telecom.showNumber': '主叫顯示號碼',
  'pages.notify.channel.telecom.showNumber.tooltip':
    '在阿里雲購買的外呼號碼；留空使用公共號碼池',
  'pages.notify.channel.telecom.showNumber.placeholder': '可選',
  'pages.notify.channel.telecom.showNumber.rule': '只能是數字，可帶加號',
  'pages.notify.channel.telecom.playTimes': '播報次數',
  'pages.notify.channel.telecom.playTimes.placeholder': '1-3，留空為 2',
  'pages.notify.channel.telecom.ackKey': '認領按鍵',
  'pages.notify.channel.telecom.ackKey.tooltip':
    '接聽後按這個數字鍵即認領告警；留空不開啟。範本的播報內容裡要自己說明按哪個鍵。需要設定回呼權杖，並且被叫號碼要能對應到平台使用者、且是這則告警的通知接收人',
  'pages.notify.channel.telecom.ackKey.placeholder': '單個數字，留空不開啟',
  'pages.notify.channel.telecom.ackKey.rule': '只能是一個數字（0-9）',
  'pages.notify.channel.telecom.redial': '未接重撥次數',
  'pages.notify.channel.telecom.redial.tooltip':
    '無人接聽、忙線、關機時再撥幾次；0 為不重撥。需要設定回呼權杖',
  'pages.notify.channel.telecom.redial.placeholder': '0-3，留空為 0',
  'pages.notify.channel.telecom.redialInterval': '重撥間隔（秒）',
  'pages.notify.channel.telecom.redialInterval.placeholder':
    '30-600，留空為 60',
  'pages.notify.channel.telecom.token': '回呼權杖',
  'pages.notify.channel.telecom.token.tooltip':
    '供應商把通話結果、按鍵回傳給平台時的唯一憑證，拼在回呼位址末尾。必須用隨機字串，儲存後不可再檢視',
  'pages.notify.channel.telecom.token.placeholder':
    '24-128 位字母、數字、連字號、底線',
  'pages.notify.channel.telecom.token.editPlaceholder':
    '已設定；留空保持不變，填寫即更換',
  'pages.notify.channel.telecom.token.generate': '隨機產生',
  'pages.notify.channel.telecom.token.rule':
    '24-128 位，只含字母、數字、連字號、底線',
  'pages.notify.channel.telecom.token.required':
    '開啟認領按鍵或未接重撥時必須設定回呼權杖',
  'pages.notify.channel.telecom.token.clear': '清除回呼權杖',
  'pages.notify.channel.telecom.token.clear.tooltip':
    '清除後供應商的回呼不再被接受。開著認領按鍵或未接重撥時不能清除',
  'pages.notify.channel.telecom.callback.title': '供應商回呼位址',
  'pages.notify.channel.telecom.callback.afterCreate':
    '儲存後提供。位址裡帶頻道識別碼，建立完成才能確定',
  'pages.notify.channel.telecom.callback.tokenMark': '<回呼權杖>',
  'pages.notify.channel.telecom.callback.tokenHidden':
    '回呼權杖已設定，不可再檢視。忘記了就填一個新的，並把供應商主控台裡的位址一起換掉',
  'pages.notify.channel.telecom.callback.noToken':
    '還沒有回呼權杖：填寫或隨機產生一個後，這裡提供完整位址',
  'pages.notify.channel.telecom.callback.desc':
    '在前面加上通知管道服務對外的網域（https），填到供應商主控台的通話回執 / 按鍵回呼位址裡；通知管道服務的 /callback/v1/voice/ 要能從公網存取。位址本身就是憑證，不要外傳',
  'pages.notify.channel.telecom.callback.savedTitle': '請保存回呼位址',
  'pages.notify.channel.telecom.callback.savedDesc':
    '這是唯一一次能看到帶權杖的完整位址，關閉後只能看到路徑。',
  'pages.notify.channel.test.telecom.sms':
    '會真的給你個人資料裡的手機號發一則簡訊，並產生費用。測試只發給你自己',
  'pages.notify.channel.test.telecom.voice':
    '會真的給你個人資料裡的手機號打一通電話，並產生費用。測試只打給你自己',
  'pages.notify.channel.test.telecom.noPhone':
    '你的個人資料裡還沒有手機號，請先到「個人資料」填寫，否則測試發不出去',
  'pages.notify.dispatch.detail.userId': '對應使用者',
  'pages.notify.dispatch.detail.receipts': '供應商回執',
  'pages.notify.dispatch.receipt.digit': '按鍵 {digit}',
  'pages.notify.dispatch.receipt.duration': '通話 {seconds} 秒',
  'pages.notify.dispatch.receipt.ack.pending': '認領待處理',
  'pages.notify.dispatch.receipt.ack.handled': '認領已處理（{time}）：{note}',
  'pages.notify.subscription.form.phone.tooltip':
    '發到個人資料裡的手機號，沒有可填的目標。資料裡沒有手機號時收不到',
  'pages.notify.template.form.channelType.telecom':
    '簡訊 / 語音的內文在供應商報備的範本裡。這裡渲染出的標題與內文是純文字，只在頻道的範本變數選了「渲染後的標題 / 內文」時填進去，並被壓成一行',
  'pages.notify.route.empty.noChannel':
    '還沒有通知渠道，先建立一個才能設定路由',
  'pages.notify.channel.empty.new': '還沒有通知渠道',
};
