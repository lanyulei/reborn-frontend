/** 鏈路檢索頁（/telemetry/trace）的文案：鍵以 pages.telemetry.trace. 開頭；公共與設定類頁面的文案在 ./telemetry */
export default {
  'pages.telemetry.trace.unknownService': '（未知服務）',

  // 查詢列
  'pages.telemetry.trace.query.datasource': '資料來源',
  'pages.telemetry.trace.query.datasource.placeholder': '選擇鏈路資料來源',
  'pages.telemetry.trace.query.range': '時間範圍',
  'pages.telemetry.trace.query.service': '服務',
  'pages.telemetry.trace.query.service.required': '服務（必選）',
  'pages.telemetry.trace.query.service.pick': '請選擇服務',
  'pages.telemetry.trace.query.service.input': '輸入服務名稱',
  'pages.telemetry.trace.query.operation': '操作',
  'pages.telemetry.trace.query.operation.needService': '先選擇服務',
  'pages.telemetry.trace.query.any': '全部',
  'pages.telemetry.trace.query.duration': '耗時範圍',
  'pages.telemetry.trace.query.duration.min': '最小',
  'pages.telemetry.trace.query.duration.max': '最大',
  'pages.telemetry.trace.query.durationOrder': '最大耗時不能小於最小耗時',
  'pages.telemetry.trace.query.status': '狀態',
  'pages.telemetry.trace.query.status.all': '全部',
  'pages.telemetry.trace.query.status.error': '僅錯誤',
  'pages.telemetry.trace.query.tags': '標籤',
  'pages.telemetry.trace.query.tags.placeholder':
    '輸入 鍵=值 後按 Enter，如 http.status_code=500，至多 10 個',
  'pages.telemetry.trace.query.tags.invalid':
    '標籤要寫成 鍵=值，鍵只能包含字母、數字和 _ . @ / -',
  'pages.telemetry.trace.query.limit': '筆數上限',
  'pages.telemetry.trace.query.search': '查詢',
  'pages.telemetry.trace.query.reset': '重設',
  'pages.telemetry.trace.query.openById': '依 TraceID 開啟',
  'pages.telemetry.trace.query.openById.placeholder': '貼上 TraceID 後按 Enter',
  'pages.telemetry.trace.query.openById.open': '開啟',
  'pages.telemetry.trace.query.openById.invalid':
    'TraceID 是 1 到 64 位十六進位字元',
  'pages.telemetry.trace.range.minutes': '近 {n} 分鐘',
  'pages.telemetry.trace.range.hours': '近 {n} 小時',
  'pages.telemetry.trace.range.days': '近 {n} 天',
  'pages.telemetry.trace.range.custom': '自訂',

  // 結果列表
  'pages.telemetry.trace.column.start': '起始時間',
  'pages.telemetry.trace.column.root': '入口服務 · 操作',
  'pages.telemetry.trace.column.duration': '總耗時',
  'pages.telemetry.trace.column.spans': 'Span 數',
  'pages.telemetry.trace.column.errors': '錯誤數',
  'pages.telemetry.trace.column.services': '涉及的服務',
  'pages.telemetry.trace.result.count': '{n} 條鏈路，查詢耗時 {ms} ms',
  'pages.telemetry.trace.result.limited':
    '已達到筆數上限 {limit}，可能還有更多，可以縮小時間範圍或增加條件',
  'pages.telemetry.trace.result.dropped':
    '另有 {n} 條鏈路不在你的資料範圍內，未顯示',
  'pages.telemetry.trace.result.empty': '沒有符合條件的鏈路',

  // 各種狀態
  'pages.telemetry.trace.state.noDatasource.title': '沒有可用的鏈路資料來源',
  'pages.telemetry.trace.state.noDatasource.desc':
    '還沒有接入鏈路資料來源，或你在已有的資料來源上沒有資料範圍，請聯絡管理員',
  'pages.telemetry.trace.state.noDatasource.manage': '前往資料來源',
  'pages.telemetry.trace.state.invalidDatasource.title':
    '網址裡的資料來源無法使用',
  'pages.telemetry.trace.state.choose.title': '請選擇資料來源',
  'pages.telemetry.trace.state.choose.desc':
    '無法確定這條鏈路在哪個資料來源裡，選擇一個資料來源後開啟',
  'pages.telemetry.trace.state.choose.searchDesc':
    '資料來源已停用、已刪除，或你在它上面沒有資料範圍，請在上方重新選擇',
  'pages.telemetry.trace.state.external.title': '這條鏈路在外部系統裡',
  'pages.telemetry.trace.state.external.desc':
    '依關聯規則，這條鏈路要到外部的鏈路系統裡檢視',
  'pages.telemetry.trace.state.external.searchDesc':
    '依關聯規則，這些鏈路要到外部的鏈路系統裡檢視；也可以在上方選擇資料來源後在這裡檢索',
  'pages.telemetry.trace.state.external.unsafe':
    '關聯規則給出的外部位址不是 http(s) 位址，無法開啟，請聯絡管理員檢查外鏈資料來源的位址範本',
  'pages.telemetry.trace.state.external.open': '開啟外部位址',
  'pages.telemetry.trace.state.unhealthy':
    '這個資料來源最近一次探活異常，查詢可能失敗',
  'pages.telemetry.trace.error.retry': '重試',
  'pages.telemetry.trace.error.needService.title': '請先選擇服務',
  'pages.telemetry.trace.error.needService.desc':
    'Jaeger 類資料來源只能依服務檢索鏈路，在查詢列選擇一個服務後再查詢',
  'pages.telemetry.trace.error.forbidden.title': '沒有可查的資料範圍',
  'pages.telemetry.trace.error.forbidden.desc':
    '你在這個資料來源上沒有可查的資料範圍，請聯絡管理員設定存取範圍',
  'pages.telemetry.trace.error.notFound.title': '查詢的物件不存在',
  'pages.telemetry.trace.error.notFound.desc': '資料來源不存在或已被刪除',
  'pages.telemetry.trace.error.traceNotFound.title': '沒有找到這條鏈路',
  'pages.telemetry.trace.error.traceNotFound.desc':
    '鏈路不存在、已過保留期，或其中沒有你資料範圍內的 span。也可能是它在另一個資料來源裡',
  'pages.telemetry.trace.error.invalid.title': '查詢條件有問題',
  'pages.telemetry.trace.error.invalid.desc': '請檢查查詢條件後重試',
  'pages.telemetry.trace.error.timeout.title': '查詢逾時',
  'pages.telemetry.trace.error.timeout.desc':
    '請縮小時間範圍或增加過濾條件後重試',
  'pages.telemetry.trace.error.busy.title': '查詢繁忙',
  'pages.telemetry.trace.error.busy.desc': '同時進行的查詢太多，請稍後重試',
  'pages.telemetry.trace.error.unreachable.title': '資料來源無法存取',
  'pages.telemetry.trace.error.unreachable.desc':
    '鏈路後端沒有回應，請稍後重試或聯絡管理員檢查資料來源',
  'pages.telemetry.trace.error.unavailable.title': '日誌鏈路服務無法使用',
  'pages.telemetry.trace.error.unavailable.desc':
    '日誌鏈路服務未部署或暫時無法使用，請聯絡管理員',
  'pages.telemetry.trace.error.audit.title': '查詢稽核暫時無法記錄',
  'pages.telemetry.trace.error.audit.desc':
    '顯示原文的查詢必須先記入稽核才會執行，這次沒有記錄成功。請稍後重試；一直不行請聯絡管理員檢查資料庫',
  'pages.telemetry.trace.error.other.title': '查詢失敗',
  'pages.telemetry.trace.error.other.desc': '請稍後重試',

  // 詳情
  'pages.telemetry.trace.detail.back': '返回檢索',
  'pages.telemetry.trace.detail.traceId': 'TraceID：{id}',
  'pages.telemetry.trace.summary.start': '起始時間',
  'pages.telemetry.trace.summary.duration': '總耗時',
  'pages.telemetry.trace.summary.spans': 'Span 數',
  'pages.telemetry.trace.summary.services': '服務數',
  'pages.telemetry.trace.summary.errors': '錯誤數',
  'pages.telemetry.trace.unmask.switch': '顯示原文',
  'pages.telemetry.trace.unmask.active':
    '正在顯示未遮罩的原文。這期間每次開啟鏈路都會記入查詢稽核，用完請及時關閉。',
  'pages.telemetry.trace.unmask.confirm.title': '顯示未遮罩的原文？',
  'pages.telemetry.trace.unmask.confirm.description':
    '開啟後，span 的屬性與事件不再依遮罩規則遮住敏感內容，並會立即重新載入這條鏈路。這次查詢會記入查詢稽核。',
  'pages.telemetry.trace.notice.hidden':
    '有 {n} 個 span 不在你的資料範圍內，已隱藏；它們的子 span 會顯示為斷開的根節點',
  'pages.telemetry.trace.notice.truncated':
    '鏈路過大，只顯示了前 {n} 個 span，其餘已截斷',
  'pages.telemetry.trace.waterfall.axis': '服務 · 操作',
  'pages.telemetry.trace.waterfall.expandAll': '展開全部',
  'pages.telemetry.trace.waterfall.collapseAll': '收合全部',
  'pages.telemetry.trace.waterfall.expand': '展開子 span',
  'pages.telemetry.trace.waterfall.collapse': '收合子 span',
  'pages.telemetry.trace.waterfall.errorsOnly': '只看錯誤',
  'pages.telemetry.trace.waterfall.search':
    '依服務或操作名稱搜尋，按 Enter 定位',
  'pages.telemetry.trace.waterfall.noMatch': '無符合',
  'pages.telemetry.trace.waterfall.prev': '上一個符合',
  'pages.telemetry.trace.waterfall.next': '下一個符合',
  'pages.telemetry.trace.waterfall.empty': '沒有可顯示的 span',
  'pages.telemetry.trace.side.services': '服務耗時占比',
  'pages.telemetry.trace.side.span': 'Span 詳情',
  'pages.telemetry.trace.side.pickSpan': '在瀑布圖裡點選一個 span 檢視詳情',
  'pages.telemetry.trace.breakdown.hint':
    '依服務彙總的自身耗時：span 的耗時減去被它的子 span 覆蓋的時間',
  'pages.telemetry.trace.breakdown.value':
    '{duration} · {percent}% · {spans} 個 span',
  'pages.telemetry.trace.span.id': 'Span ID',
  'pages.telemetry.trace.span.service': '服務',
  'pages.telemetry.trace.span.operation': '操作',
  'pages.telemetry.trace.span.kind': '類型',
  'pages.telemetry.trace.span.offset': '開始偏移',
  'pages.telemetry.trace.span.startTime': '開始時間',
  'pages.telemetry.trace.span.duration': '耗時',
  'pages.telemetry.trace.span.status': '狀態',
  'pages.telemetry.trace.span.error': '出錯',
  'pages.telemetry.trace.span.ok': '正常',
  'pages.telemetry.trace.span.orphan':
    '父 span 不在結果裡（被隱藏或被截斷），作為根節點顯示',
  'pages.telemetry.trace.span.viewLogs': '檢視日誌',
  'pages.telemetry.trace.span.attributes': '屬性',
  'pages.telemetry.trace.span.resource': '資源',
  'pages.telemetry.trace.span.events': '事件（{n}）',
  'pages.telemetry.trace.span.none': '無',
};
