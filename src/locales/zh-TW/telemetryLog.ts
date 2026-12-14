/** 日志检索页（/telemetry/log）的文案：键以 pages.telemetry.log. 开头；公共与配置类页面的文案在 ./telemetry */
export default {
  // 查询栏
  'pages.telemetry.log.datasource.placeholder': '選擇資料來源',
  'pages.telemetry.log.run': '查詢',
  'pages.telemetry.log.share': '複製連結',
  'pages.telemetry.log.share.copied': '已複製目前查詢的連結',
  'pages.telemetry.log.copyFailed': '複製失敗，請手動選取內容後複製',
  'pages.telemetry.log.mode.builder': '篩選條件',
  'pages.telemetry.log.mode.native': '原生查詢',
  'pages.telemetry.log.range.custom': '自訂',
  'pages.telemetry.log.range.last.minute': '最近 {count} 分鐘',
  'pages.telemetry.log.range.last.hour': '最近 {count} 小時',
  'pages.telemetry.log.range.last.day': '最近 {count} 天',
  'pages.telemetry.log.range.unit.hour': '{count} 小時',
  'pages.telemetry.log.range.unit.day': '{count} 天',
  'pages.telemetry.log.range.tooLarge.hour':
    '時間跨度超過了這個資料來源允許的 {count} 小時，請縮小時間範圍',
  'pages.telemetry.log.range.tooLarge.day':
    '時間跨度超過了這個資料來源允許的 {count} 天，請縮小時間範圍',
  'pages.telemetry.log.keyword.placeholder':
    '關鍵字：正文裡包含這段文字（按 Enter 查詢）',
  'pages.telemetry.log.filter.add': '新增條件',
  'pages.telemetry.log.filter.field': '欄位',
  'pages.telemetry.log.filter.value': '取值',
  'pages.telemetry.log.filter.values': '輸入取值後按 Enter，可輸入多個',
  'pages.telemetry.log.filter.noValue': '不需要取值',
  'pages.telemetry.log.filter.group.std': '標準欄位',
  'pages.telemetry.log.filter.group.raw': '原始欄位',
  'pages.telemetry.log.filter.exists': '已有相同的篩選條件',
  'pages.telemetry.log.filter.limit': '篩選條件至多 20 個，每個至多 100 個取值',
  'pages.telemetry.log.filter.valueTooLong':
    '取值太長，不能用作篩選條件（至多 1024 位元組）',
  'pages.telemetry.log.native.placeholder':
    '輸入原生查詢（按 Enter 查詢，Shift + Enter 換行）；留空 = 不加條件',
  'pages.telemetry.log.native.hint.elasticsearch': 'Lucene 查詢字串語法，例如',
  'pages.telemetry.log.native.hint.loki':
    'LogQL 日誌查詢（不接受指標查詢），例如',
  'pages.telemetry.log.native.hint.clickhouse':
    '篩選條件片段（WHERE 後面的部分，不接受整條 SQL），例如',

  // 结果
  'pages.telemetry.log.view.list': '清單',
  'pages.telemetry.log.view.raw': '原始文字',
  'pages.telemetry.log.result.count': '已載入 {count} 行',
  'pages.telemetry.log.result.took': '首頁耗時 {ms} ms',
  'pages.telemetry.log.result.dropped':
    '有 {count} 行不在你的資料範圍內，已丟棄',
  'pages.telemetry.log.result.dropped.hint':
    '正常為 0。大於 0 說明資料來源的欄位對應與存取範圍的條件對不上，請聯絡管理員核對。',
  'pages.telemetry.log.result.truncated': '部分內容過長，已截斷',
  'pages.telemetry.log.result.columns': '將欄位顯示為資料欄',
  'pages.telemetry.log.result.columns.limit': '至多顯示 {max} 個額外的資料欄',
  'pages.telemetry.log.result.loadMore': '載入更多',
  'pages.telemetry.log.result.loadingMore': '載入中…',
  'pages.telemetry.log.result.end': '已全部載入，共 {count} 行',
  'pages.telemetry.log.result.capped':
    '已載入 {count} 行，達到這個資料來源一次檢索可取的上限；請縮小時間範圍或增加篩選條件',
  'pages.telemetry.log.result.empty':
    '沒有符合的日誌，試試放寬篩選條件或擴大時間範圍',
  'pages.telemetry.log.result.idle': '查詢已取消，點「查詢」重新檢索',
  'pages.telemetry.log.row.context': '檢視上下文',
  'pages.telemetry.log.row.copy': '複製整行',
  'pages.telemetry.log.row.trace': '檢視鏈路',
  'pages.telemetry.log.row.unfold': '展開全部（共 {count} 個字元）',
  'pages.telemetry.log.row.fold': '收合',
  'pages.telemetry.log.field.title': '欄位（{count}）',
  'pages.telemetry.log.field.search': '搜尋欄位',
  'pages.telemetry.log.field.std': '標準',
  'pages.telemetry.log.field.include': '加入篩選',
  'pages.telemetry.log.field.exclude': '排除',
  'pages.telemetry.log.field.columnOn': '顯示為資料欄',
  'pages.telemetry.log.field.columnOff': '不再顯示為資料欄',
  'pages.telemetry.log.field.noValues': '目前條件下沒有取值',
  'pages.telemetry.log.field.emptyValue': '（空）',

  // 直方图
  'pages.telemetry.log.histogram.title': '共 {count} 行',
  'pages.telemetry.log.histogram.brushHint': '按住拖曳可框選時間範圍',
  'pages.telemetry.log.histogram.keyboardHint':
    '日誌數量直方圖：左右方向鍵選擇柱子，按住 Shift 擴大選擇，Enter 把時間範圍縮到所選的一段，Esc 取消',
  'pages.telemetry.log.export.cancelConfirm.title': '取消這次匯出？',
  'pages.telemetry.log.export.cancelConfirm.description':
    '已匯出 {count} 行。取消後不會產生檔案，需要時得重新從頭匯出。',
  'pages.telemetry.log.export.cancelConfirm.keep': '繼續匯出',
  'pages.telemetry.log.histogram.total': '合計',
  'pages.telemetry.log.histogram.aria': '日誌數量隨時間的分布',
  'pages.telemetry.log.tone.error': '錯誤',
  'pages.telemetry.log.tone.warn': '警告',
  'pages.telemetry.log.tone.info': '資訊',
  'pages.telemetry.log.tone.debug': '偵錯',
  'pages.telemetry.log.tone.other': '其他',

  // 上下文
  'pages.telemetry.log.context.title': '日誌上下文',
  'pages.telemetry.log.context.empty': '沒有找到這一行的上下文',
  'pages.telemetry.log.context.earlier': '載入更早的 {count} 行',
  'pages.telemetry.log.context.later': '載入更晚的 {count} 行',
  'pages.telemetry.log.context.noEarlier': '前面沒有更多了',
  'pages.telemetry.log.context.noLater': '後面沒有更多了',

  // 实时追踪
  'pages.telemetry.log.tail.switch': '即時追蹤',
  'pages.telemetry.log.tail.title': '即時追蹤',
  'pages.telemetry.log.tail.count': '已收到 {count} 行',
  'pages.telemetry.log.tail.trimmed': '只保留最近的行，已丟棄更早的 {count} 行',
  'pages.telemetry.log.tail.pause': '暫停',
  'pages.telemetry.log.tail.resume': '繼續',
  'pages.telemetry.log.tail.phase.running': '等待新日誌…',
  'pages.telemetry.log.tail.phase.paused': '已暫停（頁面不可見時也會暫停）',
  'pages.telemetry.log.tail.phase.expired':
    '即時追蹤已持續 {minutes} 分鐘，自動停止。需要繼續請關掉再開啟',
  'pages.telemetry.log.tail.phase.failed': '即時追蹤已停止',
  'pages.telemetry.log.tail.errorDetail': '（{detail}）',

  // 保存的查询
  'pages.telemetry.log.saved.title': '已儲存的查詢',
  'pages.telemetry.log.saved.save': '儲存目前查詢',
  'pages.telemetry.log.saved.rename': '重新命名',
  'pages.telemetry.log.saved.empty': '還沒有已儲存的查詢',
  'pages.telemetry.log.saved.shared': '公用',
  'pages.telemetry.log.saved.noDatasource': '未綁定資料來源',
  'pages.telemetry.log.saved.name': '名稱',
  'pages.telemetry.log.saved.name.placeholder': '為這個查詢取個名字',
  'pages.telemetry.log.saved.name.required': '請輸入名稱',
  'pages.telemetry.log.saved.shared.label': '儲存為公用查詢',
  'pages.telemetry.log.saved.shared.hint':
    '公用查詢所有人可見，只有系統管理員可以修改與刪除。',
  'pages.telemetry.log.saved.delete.title': '刪除已儲存的查詢「{name}」？',
  'pages.telemetry.log.saved.delete.description': '刪除後無法復原。',
  'pages.telemetry.log.saved.datasourceMissing':
    '這個查詢儲存時用的資料來源已不可用，已改用目前的資料來源',

  // 导出
  'pages.telemetry.log.export.button': '匯出',
  'pages.telemetry.log.export.title': '匯出日誌',
  'pages.telemetry.log.export.ndjson': 'NDJSON（每行一個 JSON 物件）',
  'pages.telemetry.log.export.csv': 'CSV（表格）',
  'pages.telemetry.log.export.hint':
    '依目前的資料來源、時間範圍與查詢條件匯出，至多 {max} 行。檔案在瀏覽器裡產生，匯出期間請不要關閉頁面。每次匯出都會記入查詢稽核。',
  'pages.telemetry.log.export.unmask':
    '目前開著「顯示原文」，匯出的內容未遮罩。',
  'pages.telemetry.log.export.start': '開始匯出',
  'pages.telemetry.log.export.restart': '重新匯出',
  'pages.telemetry.log.export.cancel': '取消匯出',
  'pages.telemetry.log.export.done': '已匯出 {count} 行，檔案已開始下載',
  'pages.telemetry.log.export.capped':
    '已匯出 {count} 行，達到行數上限，後面可能還有資料。請縮小時間範圍後分批匯出',
  'pages.telemetry.log.export.cancelled': '匯出已取消，沒有產生檔案',
  'pages.telemetry.log.export.failed': '匯出失敗，沒有產生檔案',

  // 显示原文
  'pages.telemetry.log.unmask.switch': '顯示原文',
  'pages.telemetry.log.unmask.active':
    '正在顯示未遮罩的原文。這期間的每次查詢都會記入查詢稽核，用完請及時關閉。',
  'pages.telemetry.log.unmask.confirm.title': '顯示未遮罩的原文？',
  'pages.telemetry.log.unmask.confirm.description':
    '開啟後，查詢結果不再依遮罩規則遮住敏感內容，並會立即依目前條件重新查詢。這次以及之後的每次查詢都會記入查詢稽核。',
  'pages.telemetry.log.unmask.confirm.ok': '顯示原文',

  // 从其它页面跳转进来
  'pages.telemetry.log.link.external.title': '這個來源的日誌在外部系統裡檢視',
  'pages.telemetry.log.link.external.hint':
    '依關聯規則，這個來源對應的是外連型資料來源。點右側按鈕在新視窗開啟外部位址。',
  'pages.telemetry.log.link.external.invalid':
    '依關聯規則，這個來源對應的是外連型資料來源，但它給出的位址不是有效的 http / https 位址，請聯絡管理員檢查位址範本。',
  'pages.telemetry.log.link.external.open': '開啟外部位址',
  'pages.telemetry.log.link.noRule.title': '沒有為這個來源設定關聯規則',
  'pages.telemetry.log.link.noRule.hint':
    '已把帶過來的叢集、命名空間、容器組等條件保留為篩選條件，請自行選擇資料來源。需要自動落到對應的資料來源，請管理員在「檢索設定」裡新增關聯規則。',
  'pages.telemetry.log.link.failed.title':
    '沒能依關聯規則解析這次跳轉，已保留帶過來的條件',

  // 查不了的情形
  'pages.telemetry.log.block.noDatasource.title': '沒有可查的日誌資料來源',
  'pages.telemetry.log.block.noDatasource.hint':
    '還沒有啟用的日誌資料來源，或你的角色在任何資料來源上都沒有存取範圍。請聯絡管理員接入資料來源，或為你的角色設定存取範圍。',
  'pages.telemetry.log.block.toDatasource': '前往接入資料來源',
  'pages.telemetry.log.block.toScope': '前往設定存取範圍',
  'pages.telemetry.log.block.datasourceMissing.title': '連結裡的資料來源不可用',
  'pages.telemetry.log.block.datasourceMissing.hint':
    '它可能已被刪除或停用，或你在它上面沒有存取範圍。請在上方重新選擇資料來源。',
  'pages.telemetry.log.block.rangeTooLarge.title':
    '時間跨度超過了資料來源的上限',
  'pages.telemetry.log.block.rangeTooLarge.hint':
    '這個資料來源單次查詢的時間跨度不能超過 {limit}。請縮小時間範圍，或請管理員調大資料來源的「最大時間跨度（小時）」。',

  // 查询失败
  'pages.telemetry.log.error.unavailable.title': '日誌鏈路服務不可用',
  'pages.telemetry.log.error.unavailable.hint':
    '請稍後重試；一直不行請聯絡管理員檢查日誌鏈路服務是否在執行。',
  'pages.telemetry.log.error.scope.title': '沒有可查的資料範圍',
  'pages.telemetry.log.error.scope.hint':
    '你的角色在這個資料來源上沒有存取範圍。請聯絡管理員在「存取範圍」裡為你的角色設定規則。',
  'pages.telemetry.log.error.scopeComplex.title': '資料範圍過於複雜',
  'pages.telemetry.log.error.scopeComplex.hint':
    '你的存取範圍規則太多，這個資料來源無法一次執行。請聯絡管理員合併存取範圍規則。',
  'pages.telemetry.log.error.forbidden.title': '沒有執行該操作的權限',
  'pages.telemetry.log.error.forbidden.hint':
    '原生查詢、匯出、顯示原文各需要單獨的權限，請聯絡管理員授予。',
  'pages.telemetry.log.error.invalid.title': '查詢條件不合法',
  'pages.telemetry.log.error.invalid.hint': '請依下面的說明修改後重新查詢。',
  'pages.telemetry.log.error.range.title': '時間跨度超過了資料來源的上限',
  'pages.telemetry.log.error.range.hint':
    '請縮小時間範圍，或請管理員調大資料來源的「最大時間跨度（小時）」。',
  'pages.telemetry.log.error.timeout.title': '查詢逾時',
  'pages.telemetry.log.error.timeout.hint':
    '請縮小時間範圍或增加篩選條件後重試。',
  'pages.telemetry.log.error.busy.title': '同時進行的查詢太多',
  'pages.telemetry.log.error.busy.hint':
    '每個使用者和每個資料來源各有並行上限，請稍後重試。',
  'pages.telemetry.log.error.unreachable.title': '資料來源無法存取',
  'pages.telemetry.log.error.unreachable.hint':
    '日誌後端沒有回應或返回了錯誤。請稍後重試；一直不行請聯絡管理員在「資料來源」裡測試連線。',
  'pages.telemetry.log.error.datasource.title': '資料來源不可用',
  'pages.telemetry.log.error.datasource.hint':
    '這個資料來源已被停用或刪除，請重新選擇資料來源。',
  'pages.telemetry.log.error.network.title': '網路異常',
  'pages.telemetry.log.error.network.hint':
    '沒有收到伺服器的回應，請檢查網路後重試。',
  'pages.telemetry.log.error.unknown.title': '查詢失敗',
  'pages.telemetry.log.error.unknown.hint':
    '請稍後重試；一直不行請聯絡管理員。',
  'pages.telemetry.log.error.audit.title': '查詢稽核暫時無法記錄',
  'pages.telemetry.log.error.audit.hint':
    '匯出與顯示原文的查詢必須先記入稽核才會執行，這次沒有記錄成功，查詢沒有執行。請稍後重試；一直不行請聯絡管理員檢查資料庫。',
  'pages.telemetry.log.export.retrying':
    '第 {n} 頁請求失敗，正在重試（{attempt}/{max}）',
};
