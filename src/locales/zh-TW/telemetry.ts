import telemetryLog from './telemetryLog';
import telemetryTrace from './telemetryTrace';

/** 日誌與鏈路追蹤：選單 / 元素權限 / 列舉 / 錯誤碼 / 設定類頁面（資料來源、存取範圍、查詢稽核、設定、採集接入） */
export default {
  // 選單 / 元素權限
  'menu.telemetry': '日誌與鏈路',
  'menu.telemetry.log': '日誌檢索',
  'menu.telemetry.trace': '鏈路檢索',
  'menu.telemetry.datasource': '資料來源',
  'menu.telemetry.collect': '採集接入',
  'menu.telemetry.scope': '存取範圍',
  'menu.telemetry.audit': '查詢稽核',
  'menu.telemetry.setting': '檢索設定',
  'permission.telemetry.log.save': '儲存查詢',
  'permission.telemetry.log.native': '原生查詢',
  'permission.telemetry.log.export': '匯出日誌',
  'permission.telemetry.log.unmask': '檢視未遮罩內容',
  'permission.telemetry.trace.save': '儲存查詢',
  'permission.telemetry.trace.unmask': '檢視未遮罩內容',
  'permission.telemetry.datasource.create': '新建資料來源',
  'permission.telemetry.datasource.update': '編輯 / 啟停資料來源',
  'permission.telemetry.datasource.delete': '刪除資料來源',
  'permission.telemetry.datasource.test': '測試連線',
  'permission.telemetry.collect.render': '產生接入清單',
  'permission.telemetry.scope.manage': '維護存取範圍',
  'permission.telemetry.setting.link': '維護關聯規則',
  'permission.telemetry.setting.mask': '維護遮罩規則',
  'permission.telemetry.setting.limits': '修改限額',

  // 列舉
  'enum.telemetry.signal.1': '日誌',
  'enum.telemetry.signal.2': '鏈路',
  'enum.telemetry.signal.3': '外連',
  'enum.telemetry.kind.elasticsearch': 'Elasticsearch / OpenSearch',
  'enum.telemetry.kind.loki': 'Loki',
  'enum.telemetry.kind.clickhouse': 'ClickHouse',
  'enum.telemetry.kind.jaeger': 'Jaeger',
  'enum.telemetry.kind.tempo': 'Tempo',
  'enum.telemetry.kind.link': '外部連結',
  'enum.telemetry.health.0': '未知',
  'enum.telemetry.health.1': '正常',
  'enum.telemetry.health.2': '異常',
  'enum.telemetry.authType.1': '無認證',
  'enum.telemetry.authType.2': 'Basic（使用者名稱 + 密碼）',
  'enum.telemetry.authType.3': 'Bearer（權杖）',
  'enum.telemetry.stdField.time': '時間',
  'enum.telemetry.stdField.level': '級別',
  'enum.telemetry.stdField.message': '正文',
  'enum.telemetry.stdField.service': '服務',
  'enum.telemetry.stdField.cluster': '叢集',
  'enum.telemetry.stdField.namespace': '命名空間',
  'enum.telemetry.stdField.pod': '容器組',
  'enum.telemetry.stdField.host': '主機',
  'enum.telemetry.stdField.trace_id': '鏈路 ID',
  'enum.telemetry.filterOp.eq': '等於',
  'enum.telemetry.filterOp.ne': '不等於',
  'enum.telemetry.filterOp.in': '屬於',
  'enum.telemetry.filterOp.not_in': '不屬於',
  'enum.telemetry.filterOp.contains': '包含',
  'enum.telemetry.filterOp.not_contains': '不包含',
  'enum.telemetry.filterOp.regex': '匹配正則',
  'enum.telemetry.filterOp.not_regex': '不匹配正則',
  'enum.telemetry.filterOp.exists': '有值',
  'enum.telemetry.filterOp.not_exists': '無值',
  'enum.telemetry.maskMode.1': '整體替換為 ***',
  'enum.telemetry.maskMode.2': '保留首尾',
  'enum.telemetry.auditStatus.1': '成功',
  'enum.telemetry.auditStatus.2': '失敗',
  'enum.telemetry.auditStatus.3': '拒絕',
  'enum.telemetry.auditOp.log.search': '檢索日誌',
  'enum.telemetry.auditOp.log.histogram': '日誌數量分佈',
  'enum.telemetry.auditOp.log.fields': '日誌欄位列表',
  'enum.telemetry.auditOp.log.field_values': '日誌欄位取值',
  'enum.telemetry.auditOp.log.context': '日誌上下文',
  'enum.telemetry.auditOp.trace.search': '檢索鏈路',
  'enum.telemetry.auditOp.trace.get': '鏈路詳情',
  'enum.telemetry.auditOp.trace.services': '鏈路服務列表',
  'enum.telemetry.auditOp.trace.operations': '鏈路操作列表',
  'enum.telemetry.collectMode.otel_operator': 'OpenTelemetry Operator 自動注入',
  'enum.telemetry.collectMode.ebpf': 'eBPF（Grafana Beyla）',

  // 通用：列表分隔符、「名称（补充说明）」
  'pages.telemetry.unavailable.title': '日誌鏈路服務不可用',
  'pages.telemetry.unavailable.desc':
    '服務未部署或暫時無法使用，請聯絡管理員。',
  'pages.telemetry.separator': '、',
  'pages.telemetry.nameWithDetail': '{name}（{detail}）',
  // 錯誤碼（後端 telemetry.v1.ErrorReason）
  'pages.telemetry.error.TELEMETRY_PLANE_UNAVAILABLE':
    '日誌鏈路服務未部署或暫時不可用，請聯絡管理員',
  'pages.telemetry.error.TELEMETRY_FORBIDDEN': '沒有執行該操作的權限',
  'pages.telemetry.error.TELEMETRY_VERSION_CONFLICT':
    '內容已被他人修改，請重新整理後重試',
  'pages.telemetry.error.TELEMETRY_NOT_IMPLEMENTED': '該功能尚未實現',
  'pages.telemetry.error.TELEMETRY_NOT_FOUND':
    '對象不存在，或不在你的資料範圍內',
  'pages.telemetry.error.TELEMETRY_INVALID_ARGUMENT': '參數不合法',
  'pages.telemetry.error.TELEMETRY_NAME_EXISTS': '名稱已存在',
  'pages.telemetry.error.TELEMETRY_SECRET_UNAVAILABLE':
    '憑證加密服務不可用，請聯絡管理員檢查金鑰設定',
  'pages.telemetry.error.TELEMETRY_SECRET_REQUIRED':
    '位址的協定、主機或連接埠已變更，需要重新填寫憑證與請求頭的值',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NOT_FOUND': '資料來源不存在',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NAME_EXISTS':
    '資料來源名稱已存在',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_IN_USE': '資料來源仍被引用',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_DISABLED': '資料來源已停用',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_UNREACHABLE': '資料來源無法存取',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_ADDRESS_BLOCKED':
    '該位址被出站存取策略拒絕，請聯絡管理員確認允許存取的位址範圍',
  'pages.telemetry.error.TELEMETRY_QUERY_INVALID': '查詢條件不合法',
  'pages.telemetry.error.TELEMETRY_QUERY_TIMEOUT':
    '查詢逾時，請縮小時間範圍或增加篩選條件後重試',
  'pages.telemetry.error.TELEMETRY_RANGE_TOO_LARGE':
    '時間範圍超過了資料來源允許的跨度',
  'pages.telemetry.error.TELEMETRY_SCOPE_DENIED':
    '你在這個資料來源上沒有可查的資料範圍，請聯絡管理員設定存取範圍',
  'pages.telemetry.error.TELEMETRY_SCOPE_TOO_COMPLEX':
    '你的資料範圍過於複雜，這個資料來源無法執行，請聯絡管理員合併存取範圍規則',
  'pages.telemetry.error.TELEMETRY_BUSY': '同時進行的查詢太多，請稍後重試',
  'pages.telemetry.error.TELEMETRY_UNSUPPORTED': '這類資料來源不支援該操作',
  'pages.telemetry.error.TELEMETRY_AUDIT_UNAVAILABLE':
    '查詢稽核暫時無法記錄，請稍後重試',

  // 公共
  'pages.telemetry.common.description': '說明',
  'pages.telemetry.common.yes': '是',
  'pages.telemetry.action.enable': '啟用',
  'pages.telemetry.action.disable': '停用',
  'pages.telemetry.link.viewLogs': '檢視日誌',
  'pages.telemetry.link.viewTraces': '檢視鏈路',
  'pages.telemetry.link.historyLogs': '歷史日誌',
  'pages.telemetry.link.relatedLogs': '檢視相關日誌',
  'pages.telemetry.link.logsColumn': '日誌',

  // 資料來源
  'pages.telemetry.datasource.column.name': '名稱',
  'pages.telemetry.datasource.column.kind': '類型',
  'pages.telemetry.datasource.column.signal': '訊號',
  'pages.telemetry.datasource.column.env': '環境',
  'pages.telemetry.datasource.column.url': '位址',
  'pages.telemetry.datasource.column.health': '健康狀態',
  'pages.telemetry.datasource.column.healthTime': '最近探活',
  'pages.telemetry.datasource.search.placeholder': '名稱 / 位址',
  'pages.telemetry.datasource.disabledSuffix': '（已停用）',
  'pages.telemetry.datasource.create.title': '新建資料來源',
  'pages.telemetry.datasource.edit.title': '編輯資料來源「{name}」',
  'pages.telemetry.datasource.test': '測試連線',
  'pages.telemetry.datasource.testing': '測試中…',
  'pages.telemetry.datasource.test.ok': '連線成功，耗時 {ms} ms',
  'pages.telemetry.datasource.test.failed': '連線失敗（耗時 {ms} ms）',
  'pages.telemetry.datasource.disable.title': '停用資料來源「{name}」？',
  'pages.telemetry.datasource.disable.description':
    '停用後不能再查詢這個資料來源，也不再探活；關聯跳轉不會再落到它。設定會保留，可以隨時重新啟用。',
  'pages.telemetry.datasource.delete.title': '刪除資料來源「{name}」？',
  'pages.telemetry.datasource.delete.description':
    '刪除後無法恢復。仍被存取範圍規則、關聯規則或已儲存的查詢引用的資料來源不能刪除。',
  'pages.telemetry.datasource.delete.inUse.title': '資料來源仍在使用，無法刪除',
  'pages.telemetry.datasource.delete.inUse.hint':
    '請先刪除或修改引用它的存取範圍規則、關聯規則與公共的已儲存查詢（個人的已儲存查詢會自動解除綁定）；只是暫時不用，可以改為停用。',
  'pages.telemetry.datasource.readonlyAccount':
    '請使用唯讀帳號：本模組只查詢、不寫入，帳號只需要讀取對應索引、資料表或租戶的權限。',
  'pages.telemetry.datasource.section.connection': '連線',
  'pages.telemetry.datasource.section.kind': '{kind} 設定',
  'pages.telemetry.datasource.section.mapping': '欄位對應',
  'pages.telemetry.datasource.section.scope': '資料範圍方式',
  'pages.telemetry.datasource.section.scope.hint':
    '誰能在這個資料來源上查到哪些資料，由存取範圍規則決定；這裡設定是否把使用者在容器平台的範圍也算進來。',
  'pages.telemetry.datasource.section.limits': '限額',
  'pages.telemetry.datasource.section.limits.hint': '留空取預設值。',
  'pages.telemetry.datasource.section.link': '跳轉位址',
  'pages.telemetry.datasource.form.url': '位址',
  'pages.telemetry.datasource.form.url.hint':
    '後端的根位址，不含查詢介面路徑，可以帶路徑前綴。',
  'pages.telemetry.datasource.form.url.rule':
    '須以 http:// 或 https:// 開頭，且不含空白字元',
  'pages.telemetry.datasource.form.url.noExtras':
    '位址不能帶使用者名稱密碼、查詢參數或 # 片段',
  'pages.telemetry.datasource.form.url.privateHost':
    '這是本機、內網或鏈路本地位址。能否存取由平台的出站存取策略決定，被拒絕時儲存會提示「該位址被出站存取策略拒絕」。',
  'pages.telemetry.datasource.form.authType': '認證方式',
  'pages.telemetry.datasource.form.authType.clickhouse':
    'ClickHouse 的使用者名稱與密碼選 Basic 填寫。',
  'pages.telemetry.datasource.form.timeout': '請求逾時（毫秒）',
  'pages.telemetry.datasource.form.username': '使用者名稱',
  'pages.telemetry.datasource.form.password': '密碼',
  'pages.telemetry.datasource.form.token': '權杖',
  'pages.telemetry.datasource.form.secret.kept': '已設定，留空則沿用',
  'pages.telemetry.datasource.form.secret.required': '請輸入憑證',
  'pages.telemetry.datasource.form.secret.addressChanged':
    '位址的協定、主機或連接埠已變更，請重新輸入憑證',
  'pages.telemetry.datasource.form.headers': '自訂請求頭',
  'pages.telemetry.datasource.form.headers.tooltip':
    '每次請求附帶的請求頭，至多 20 個，例如閘道要求的 X-API-Key。值加密儲存，儲存後不再回顯。不能設定 Authorization、Cookie、Host、Content-Type 等。',
  'pages.telemetry.datasource.form.headers.key': '請求頭名',
  'pages.telemetry.datasource.form.headers.value': '值',
  'pages.telemetry.datasource.form.headers.kept': '已設定，留空則沿用',
  'pages.telemetry.datasource.form.headers.add': '新增請求頭',
  'pages.telemetry.datasource.form.headers.rule':
    '請求頭名不能為空、重複或含非法字元（至多 64 個字元），不能是 Authorization、Cookie、Host、Content-Type 等；值至多 1024 個字元',
  'pages.telemetry.datasource.form.headers.valueRequired': '請填寫請求頭的值',
  'pages.telemetry.datasource.form.headers.maskLiteral':
    '請求頭的值不能是 ******',
  'pages.telemetry.datasource.form.headers.addressChanged':
    '位址的協定、主機或連接埠已變更，請重新填寫請求頭的值',
  'pages.telemetry.datasource.form.tlsSkipVerify': '跳過 TLS 憑證校驗',
  'pages.telemetry.datasource.form.tlsSkipVerify.tooltip':
    '後端使用自簽憑證時開啟。開啟後不再校驗憑證，只建議在內網使用。',
  'pages.telemetry.datasource.form.env.tooltip':
    '環境標籤，例如 prod、test，只用於展示與篩選。',
  'pages.telemetry.datasource.form.enabled.tooltip':
    '停用後不能查詢，也不再探活。',
  'pages.telemetry.datasource.form.es.index': '索引模式',
  'pages.telemetry.datasource.form.es.index.tooltip':
    '要查詢的索引，可以用萬用字元，多個用逗號分隔，例如 logs-*。',
  'pages.telemetry.datasource.form.es.index.rule':
    '只能包含字母、數字與 _ . * , : - + 等索引名字元，不含空白',
  'pages.telemetry.datasource.form.es.flavor': '發行版',
  'pages.telemetry.datasource.form.loki.parser': '行解析器',
  'pages.telemetry.datasource.form.loki.parser.tooltip':
    '日誌行是 JSON 或 logfmt 格式時選擇對應的解析器，解析出的欄位可以用來篩選；純文字選「不解析」。',
  'pages.telemetry.datasource.form.loki.parser.none': '不解析',
  'pages.telemetry.datasource.form.tenant': '租戶',
  'pages.telemetry.datasource.form.tenant.tooltip':
    '開啟了多租戶時填租戶 ID，隨 X-Scope-OrgID 請求頭傳送；沒有開啟則留空。',
  'pages.telemetry.datasource.form.tenant.rule': '只能包含字母、數字與 _ . | -',
  'pages.telemetry.datasource.form.ch.database': '資料庫名',
  'pages.telemetry.datasource.form.ch.table': '資料表名',
  'pages.telemetry.datasource.form.ch.schema': '資料表結構',
  'pages.telemetry.datasource.form.ch.schema.tooltip':
    'OpenTelemetry Collector 的 ClickHouse 匯出器建立的 otel_logs 表選「OpenTelemetry」；自己建立的表選「自訂」，欄名全部取自欄位對應。',
  'pages.telemetry.datasource.form.ch.schema.otel': 'OpenTelemetry',
  'pages.telemetry.datasource.form.ch.schema.custom': '自訂',
  'pages.telemetry.datasource.form.ch.attrsColumn': '日誌屬性欄',
  'pages.telemetry.datasource.form.ch.resourceColumn': '資源屬性欄',
  'pages.telemetry.datasource.form.ch.mapColumn.tooltip':
    '存放屬性的 Map 類型欄的欄名，沒有則留空。',
  'pages.telemetry.datasource.form.ident.rule':
    '須以字母或底線開頭，只含字母、數字、底線',
  'pages.telemetry.datasource.form.k8sScope': '併入容器平台的範圍',
  'pages.telemetry.datasource.form.k8sScope.tooltip':
    '開啟後，使用者在容器平台能看哪些叢集與命名空間，在這個資料來源上就能查哪些命名空間的資料，不需要再逐個角色設定存取範圍規則。',
  'pages.telemetry.datasource.form.k8sScope.needNamespace':
    '需要先在欄位對應裡填寫「命名空間」對應的欄位',
  'pages.telemetry.datasource.form.k8sScope.needCluster':
    '需要在欄位對應裡填寫「叢集」對應的欄位，或填寫下面的「所屬叢集」',
  'pages.telemetry.datasource.form.k8sCluster': '所屬叢集',
  'pages.telemetry.datasource.form.k8sCluster.tooltip':
    '這個資料來源只存放一個叢集的資料時，填該叢集在容器平台裡登記的名稱：範圍裡不再需要叢集欄位。存放多個叢集的資料則留空。',
  'pages.telemetry.datasource.form.limits.default': '預設 {value}',
  'pages.telemetry.datasource.form.limits.maxRangeHours':
    '最大時間跨度（小時）',
  'pages.telemetry.datasource.form.limits.maxRangeHours.tooltip':
    '單次查詢的時間範圍不能超過它，至多 8760。',
  'pages.telemetry.datasource.form.limits.concurrency': '並行查詢數',
  'pages.telemetry.datasource.form.limits.concurrency.tooltip':
    '這個資料來源上同時進行的查詢數，至多 100，用來保護後端。',
  'pages.telemetry.datasource.form.limits.pageSize': '每頁行數',
  'pages.telemetry.datasource.form.limits.pageSize.tooltip':
    '日誌檢索每次載入的行數，至多 500。',
  'pages.telemetry.datasource.form.limits.maxRows': '最多可取行數',
  'pages.telemetry.datasource.form.limits.maxRows.tooltip':
    '一次檢索連同翻頁最多能取到的行數，至多 100000。',
  'pages.telemetry.datasource.form.link.hint':
    '外連型資料來源不在本平台查詢，只把跳轉渲染成你已有系統的位址。可用佔位符：',
  'pages.telemetry.datasource.form.link.hint.tail':
    '時間是 Unix 毫秒，值會做 URL 編碼。',
  'pages.telemetry.datasource.form.link.logUrlTemplate': '日誌位址範本',
  'pages.telemetry.datasource.form.link.traceUrlTemplate': '鏈路位址範本',
  'pages.telemetry.datasource.form.link.required': '兩個位址範本至少填寫一個',

  // 欄位對應
  'pages.telemetry.mapping.hint.log':
    '把標準欄位對應到後端裡真實的欄位名。沒有對應的標準欄位不能用於篩選、存取範圍與關聯跳轉；「時間」「正文」決定日誌怎麼排序與顯示。',
  'pages.telemetry.mapping.hint.trace':
    '填 span 的資源屬性或屬性的鍵。沒有對應的標準欄位不能用於存取範圍與關聯跳轉。',
  'pages.telemetry.mapping.unmapped': '未對應',
  'pages.telemetry.mapping.rule':
    '須以字母、底線或 @ 開頭，只含字母、數字與 _ . @ / -，至多 128 個字元',
  'pages.telemetry.mapping.preset.placeholder': '用採集器預設集填入',
  'pages.telemetry.mapping.preset.hint':
    '預設集是各採集器預設設定下的欄位名，填入後請按實際欄位核對。',
  'pages.telemetry.mapping.preset.applied': '已按「{name}」的預設欄位名填入',
  'pages.telemetry.mapping.preset.fluentbit': 'Fluent Bit',
  'pages.telemetry.mapping.preset.vector': 'Vector',
  'pages.telemetry.mapping.preset.promtail': 'Promtail',
  'pages.telemetry.mapping.preset.otel': 'OpenTelemetry',

  // 存取範圍
  'pages.telemetry.scope.intro.title': '存取範圍規則怎樣生效',
  'pages.telemetry.scope.intro.none':
    '沒有任何規則的角色查不到資料（系統管理員不受限）。',
  'pages.telemetry.scope.intro.union':
    '一條規則裡的條件要同時滿足；多條規則、多個角色的範圍取聯集。',
  'pages.telemetry.scope.intro.k8s':
    '資料來源開啟了「併入容器平台的範圍」時，使用者在容器平台能看到的叢集與命名空間也會算進來。',
  'pages.telemetry.scope.column.role': '角色',
  'pages.telemetry.scope.column.datasource': '資料來源',
  'pages.telemetry.scope.column.conditions': '條件',
  'pages.telemetry.scope.allDatasources': '全部資料來源',
  'pages.telemetry.scope.unrestricted': '不受限',
  'pages.telemetry.scope.roleDeleted': '角色已刪除',
  'pages.telemetry.scope.datasourceDeleted': '資料來源已刪除',
  'pages.telemetry.scope.create.title': '新建範圍規則',
  'pages.telemetry.scope.edit.title': '編輯範圍規則',
  'pages.telemetry.scope.disable.title': '停用這條範圍規則？',
  'pages.telemetry.scope.disable.description':
    '停用後這條規則不再授予範圍；只靠它獲得範圍的使用者將查不到對應的資料。',
  'pages.telemetry.scope.delete.title': '刪除這條範圍規則？',
  'pages.telemetry.scope.delete.description':
    '刪除後無法恢復；只靠它獲得範圍的使用者將查不到對應的資料。',
  'pages.telemetry.scope.form.datasource.tooltip':
    '留空表示這條規則對全部資料來源生效。',
  'pages.telemetry.scope.form.conditions.tooltip':
    '每個條件是「欄位的值在所列取值之內」，各條件要同時滿足。資料來源沒有對應條件用到的欄位時，這條規則在該資料來源上不生效。',
  'pages.telemetry.scope.form.conditions.field': '欄位',
  'pages.telemetry.scope.form.conditions.values':
    '輸入取值後按 Enter，可輸入多個',
  'pages.telemetry.scope.form.conditions.add': '新增條件',
  'pages.telemetry.scope.form.conditions.unrestricted':
    '沒有新增條件：該角色在所選資料來源上不受限，可以查到全部資料。',
  'pages.telemetry.scope.form.conditions.rule.key': '請選擇條件的欄位',
  'pages.telemetry.scope.form.conditions.rule.duplicate':
    '同一個欄位只能出現一次',
  'pages.telemetry.scope.form.conditions.rule.empty':
    '每個條件至少填寫一個取值',
  'pages.telemetry.scope.form.conditions.rule.tooMany':
    '每個條件至多 500 個取值',
  'pages.telemetry.scope.form.conditions.rule.tooLong':
    '每個取值至多 253 個字元',

  // 查詢稽核
  'pages.telemetry.audit.timeRange.required': '請選擇時間範圍',
  'pages.telemetry.audit.timeRange.max': '時間範圍至多 {days} 天',
  'pages.telemetry.audit.column.time': '查詢時間',
  'pages.telemetry.audit.column.user': '使用者',
  'pages.telemetry.audit.search.user': '使用者名稱',
  'pages.telemetry.audit.column.datasource': '資料來源',
  'pages.telemetry.audit.column.signal': '訊號',
  'pages.telemetry.audit.column.op': '操作',
  'pages.telemetry.audit.column.status': '結果',
  'pages.telemetry.audit.column.reason': '原因',
  'pages.telemetry.audit.column.reasonCode': '錯誤碼',
  'pages.telemetry.audit.column.rows': '返回行數',
  'pages.telemetry.audit.column.dropped': '範圍外丟棄',
  'pages.telemetry.audit.column.dropped.tooltip':
    '後端返回了、但不在使用者資料範圍內而被丟棄的行數。正常為 0；大於 0 說明資料來源的欄位對應與範圍條件對不上。',
  'pages.telemetry.audit.column.duration': '耗時（ms）',
  'pages.telemetry.audit.column.clientIp': '來源 IP',
  'pages.telemetry.audit.column.queryRange': '查詢的時間範圍',
  'pages.telemetry.audit.column.id': '記錄 ID',
  'pages.telemetry.audit.filter.export': '只看匯出',
  'pages.telemetry.audit.filter.native': '只看原生查詢',
  'pages.telemetry.audit.filter.unmask': '只看顯示原文',
  'pages.telemetry.audit.tag.unmask': '顯示原文',
  'pages.telemetry.audit.tag.export': '匯出',
  'pages.telemetry.audit.tag.native': '原生查詢',
  'pages.telemetry.audit.query.empty': '沒有記錄查詢條件',

  // 設定
  'pages.telemetry.setting.tab.link': '關聯規則',
  'pages.telemetry.setting.tab.mask': '遮罩規則',
  'pages.telemetry.setting.tab.limits': '限額',
  'pages.telemetry.setting.limits.loadFailed': '設定載入失敗',
  'pages.telemetry.setting.limits.defaultRangeMinutes': '預設時間範圍（分鐘）',
  'pages.telemetry.setting.limits.defaultRangeMinutes.hint':
    '開啟檢索頁時預設查詢最近多久。範圍 {min} 到 {max}，預設 {fallback}。',
  'pages.telemetry.setting.limits.queryTimeoutSeconds': '查詢逾時（秒）',
  'pages.telemetry.setting.limits.queryTimeoutSeconds.hint':
    '單次查詢超過它即中止。範圍 {min} 到 {max}，預設 {fallback}。',
  'pages.telemetry.setting.limits.userConcurrency': '每使用者並行查詢數',
  'pages.telemetry.setting.limits.userConcurrency.hint':
    '每個使用者同時進行的查詢數，超出的請求會被拒絕。範圍 {min} 到 {max}，預設 {fallback}。',
  'pages.telemetry.setting.limits.exportMaxRows': '單次匯出行數上限',
  'pages.telemetry.setting.limits.exportMaxRows.hint':
    '一次匯出最多匯出多少行。範圍 {min} 到 {max}，預設 {fallback}。',
  'pages.telemetry.setting.limits.tailMaxMinutes': '即時追蹤最長時長（分鐘）',
  'pages.telemetry.setting.limits.tailMaxMinutes.hint':
    '即時追蹤持續到這個時長後自動停止。範圍 {min} 到 {max}，預設 {fallback}。',
  'pages.telemetry.setting.limits.auditRetentionDays': '查詢稽核保留天數',
  'pages.telemetry.setting.limits.auditRetentionDays.hint':
    '超過保留期的稽核記錄會被清理。範圍 {min} 到 {max}，預設 {fallback}。',

  // 關聯規則
  'pages.telemetry.link.column.name': '名稱',
  'pages.telemetry.link.column.signal': '跳轉到',
  'pages.telemetry.link.column.priority': '優先級',
  'pages.telemetry.link.column.match': '匹配條件',
  'pages.telemetry.link.column.datasource': '資料來源',
  'pages.telemetry.link.column.fieldMap': '欄位對照',
  'pages.telemetry.link.fallback': '兜底（恆命中）',
  'pages.telemetry.link.fieldMap.same': '同名欄位直接對照',
  'pages.telemetry.link.datasourceDeleted': '資料來源已刪除',
  'pages.telemetry.link.create.title': '新建關聯規則',
  'pages.telemetry.link.edit.title': '編輯關聯規則「{name}」',
  'pages.telemetry.link.disable.title': '停用關聯規則「{name}」？',
  'pages.telemetry.link.disable.description':
    '停用後跳轉不再匹配這條規則；沒有其他規則命中時，其他頁面上的日誌 / 鏈路入口會打不開對應的資料。',
  'pages.telemetry.link.delete.title': '刪除關聯規則「{name}」？',
  'pages.telemetry.link.delete.description':
    '刪除後無法恢復；沒有其他規則命中時，其他頁面上的日誌 / 鏈路入口會打不開對應的資料。',
  'pages.telemetry.link.form.priority.tooltip':
    '0 到 1000，數值大的先匹配；相同時先建立的在前。',
  'pages.telemetry.link.form.datasource.tooltip':
    '命中後使用的資料來源：與「跳轉到」同類型的資料來源，或外連型資料來源。',
  'pages.telemetry.link.form.match.tooltip':
    '上下文裡這些鍵的值都在所列取值之內才命中，例如 cluster 屬於 prod-1。不加條件就是兜底規則，任何上下文都命中。',
  'pages.telemetry.link.form.match.key': '上下文鍵，如 cluster',
  'pages.telemetry.link.form.match.values': '輸入取值後按 Enter，可輸入多個',
  'pages.telemetry.link.form.match.add': '新增匹配條件',
  'pages.telemetry.link.form.match.rule.key':
    '上下文鍵須以小寫字母開頭，只含小寫字母、數字、底線，至多 32 個字元',
  'pages.telemetry.link.form.match.rule.duplicate':
    '同一個上下文鍵只能出現一次',
  'pages.telemetry.link.form.match.rule.empty': '每個條件至少填寫一個取值',
  'pages.telemetry.link.form.match.rule.tooMany': '每個條件至多 50 個取值',
  'pages.telemetry.link.form.match.rule.tooLong': '每個取值至多 253 個字元',
  'pages.telemetry.link.form.fieldMap.tooltip':
    '上下文鍵對照資料來源的哪個欄位（標準欄位鍵或後端原始欄位名）。沒有列出的上下文鍵，與標準欄位同名的直接對照該標準欄位，其餘忽略。',
  'pages.telemetry.link.form.fieldMap.key': '上下文鍵，如 pod',
  'pages.telemetry.link.form.fieldMap.value':
    '欄位，如 pod 或 kubernetes.pod_name',
  'pages.telemetry.link.form.fieldMap.add': '新增欄位對照',
  'pages.telemetry.link.form.fieldMap.rule':
    '上下文鍵須以小寫字母開頭、只含小寫字母、數字、底線且不重複；欄位須是合法的欄位名',
  'pages.telemetry.link.resolve.title': '試算',
  'pages.telemetry.link.resolve.hint':
    '輸入一組上下文鍵值，看按當前規則會落到哪個資料來源、換算出哪些篩選條件。結果按你自己的資料範圍計算。',
  'pages.telemetry.link.resolve.traceId': '鏈路 ID（可選）',
  'pages.telemetry.link.resolve.key': '上下文鍵',
  'pages.telemetry.link.resolve.value': '值',
  'pages.telemetry.link.resolve.add': '新增上下文',
  'pages.telemetry.link.resolve.run': '試算',
  'pages.telemetry.link.resolve.contextRule':
    '上下文鍵須以小寫字母開頭、只含小寫字母、數字、底線且不重複；值至多 253 個字元',
  'pages.telemetry.link.resolve.traceIdRule': '鏈路 ID 須是 1 到 64 位十六進位',
  'pages.telemetry.link.resolve.unmatched': '沒有命中',
  'pages.telemetry.link.resolve.unmatched.hint':
    '可能的原因：沒有規則匹配這組上下文、命中的資料來源已停用，或你在命中的資料來源上沒有資料範圍。',
  'pages.telemetry.link.resolve.filters': '篩選條件',
  'pages.telemetry.link.resolve.noFilters': '沒有換算出篩選條件',
  'pages.telemetry.link.resolve.externalUrl': '跳轉位址',

  // 遮罩規則
  'pages.telemetry.mask.intro':
    '遮罩在返回結果前對日誌正文、欄位值與鏈路屬性生效，變更後至多 30 秒生效。內建規則只能啟用或停用；規則至多 50 條。遮罩靠正則匹配，只能擋住形態固定的內容，不能替代在應用裡不列印敏感資訊。',
  'pages.telemetry.mask.column.name': '名稱',
  'pages.telemetry.mask.column.pattern': '正則表達式',
  'pages.telemetry.mask.column.mode': '替換方式',
  'pages.telemetry.mask.column.datasources': '作用的資料來源',
  'pages.telemetry.mask.column.fields': '作用的欄位',
  'pages.telemetry.mask.builtin': '內建',
  'pages.telemetry.mask.allDatasources': '全部資料來源',
  'pages.telemetry.mask.allFields': '正文與全部欄位',
  'pages.telemetry.mask.mode.keep': '保留前 {head} 後 {tail} 個字元',
  'pages.telemetry.mask.create.title': '新建遮罩規則',
  'pages.telemetry.mask.edit.title': '編輯遮罩規則「{name}」',
  'pages.telemetry.mask.disable.title': '停用遮罩規則「{name}」？',
  'pages.telemetry.mask.disable.description':
    '停用後，這條規則原先遮住的內容會在檢索結果裡原樣顯示。',
  'pages.telemetry.mask.delete.title': '刪除遮罩規則「{name}」？',
  'pages.telemetry.mask.delete.description':
    '刪除後無法恢復，這條規則原先遮住的內容會在檢索結果裡原樣顯示。',
  'pages.telemetry.mask.form.pattern.tooltip':
    'Go RE2 語法，不支援前後斷言與反向引用，至多 512 個字元，不能匹配空字串。命中的片段按替換方式處理。',
  'pages.telemetry.mask.form.keepHead': '保留開頭字元數',
  'pages.telemetry.mask.form.keepTail': '保留結尾字元數',
  'pages.telemetry.mask.form.datasources.rule': '至多選擇 {max} 個資料來源',
  'pages.telemetry.mask.form.fields.tooltip':
    '只對這些欄位生效：message 指日誌正文，其餘填欄位或屬性的鍵。留空表示正文與全部欄位的值。',
  'pages.telemetry.mask.form.fields.rule':
    '至多 {max} 個，每個須是合法的欄位名',
  'pages.telemetry.mask.preview.title': '樣例預覽',
  'pages.telemetry.mask.preview.placeholder':
    '貼一段樣例文字，看按上面的正則與替換方式遮罩後的結果（不會儲存）',
  'pages.telemetry.mask.preview.run': '預覽',
  'pages.telemetry.mask.preview.matches': '命中 {count} 處',

  // 採集接入
  'pages.telemetry.collect.title': '產生接入清單',
  'pages.telemetry.collect.notes.title': '接入前請注意',
  'pages.telemetry.collect.note.restart_required':
    '自動注入只對新建立的容器組生效：加上註解後需要滾動重啟工作負載。',
  'pages.telemetry.collect.note.overhead':
    '採集會帶來額外的 CPU、記憶體與啟動耗時；取樣比例越高開銷越大。',
  'pages.telemetry.collect.note.verify_non_prod':
    '建議先在非生產環境驗證，並提前告知相關研發，再推到生產。',
  'pages.telemetry.collect.note.notify_developers':
    '接入會改變應用的啟動方式，請提前告知相關研發。',
  'pages.telemetry.collect.note.operator_required':
    '需要先在叢集裡安裝 OpenTelemetry Operator。',
  'pages.telemetry.collect.note.cert_manager_required':
    'OpenTelemetry Operator 依賴 cert-manager，需要先安裝。',
  'pages.telemetry.collect.note.privileged':
    'eBPF 採集需要特權容器與主機 PID 命名空間，請確認叢集的安全策略允許。',
  'pages.telemetry.collect.note.kernel_version':
    'eBPF 採集對節點核心版本有要求，請先確認節點核心滿足 Beyla 的要求。',
  'pages.telemetry.collect.note.sampling':
    '取樣比例決定保留多少鏈路，比例低時偶發問題可能採不到。',
  'pages.telemetry.collect.note.logs_disabled':
    '沒有填寫日誌接收位址，清單不包含日誌採集。',
  'pages.telemetry.collect.form.mode': '接入方式',
  'pages.telemetry.collect.mode.otel_operator.desc':
    '由 OpenTelemetry Operator 給容器組自動注入各語言的探針，不改程式碼，支援 Java、Python、Node.js、.NET。資料最完整，需要重啟工作負載。',
  'pages.telemetry.collect.mode.ebpf.desc':
    '以 DaemonSet 部署 Grafana Beyla，在核心層面觀測 HTTP / gRPC 呼叫，不改應用、不用重啟，任何語言都能採。只有入口與出口的呼叫，沒有應用內部的 span。',
  'pages.telemetry.collect.form.namespace': '安裝到的命名空間',
  'pages.telemetry.collect.form.namespace.tooltip':
    '採集元件安裝到叢集的哪個命名空間。',
  'pages.telemetry.collect.form.namespace.rule':
    '須是合法的命名空間名稱：小寫字母、數字與 -，以字母或數字開頭和結尾，至多 63 個字元',
  'pages.telemetry.collect.form.clusterName': '叢集名稱',
  'pages.telemetry.collect.form.clusterName.tooltip':
    '寫進採集資料的 k8s.cluster.name 屬性，須與存取範圍、關聯規則裡用的叢集名一致。',
  'pages.telemetry.collect.form.clusterName.rule':
    '只能包含字母、數字與 - _ .，以字母或數字開頭和結尾，至多 63 個字元',
  'pages.telemetry.collect.form.tracesEndpoint': '鏈路接收位址',
  'pages.telemetry.collect.form.endpoint.tooltip':
    '後端的 OTLP 接收位址：HTTP 寫完整位址，gRPC 寫 主機:連接埠。',
  'pages.telemetry.collect.form.endpoint.rule': '位址不能包含空白字元',
  'pages.telemetry.collect.form.logsEndpoint': '日誌接收位址',
  'pages.telemetry.collect.form.logsEndpoint.tooltip':
    '日誌的 OTLP 接收位址；留空則不採集日誌。',
  'pages.telemetry.collect.form.metricsRemoteWrite': '指標 Remote Write 位址',
  'pages.telemetry.collect.form.metricsRemoteWrite.tooltip':
    '填寫後由鏈路產生請求量、錯誤率、耗時指標，並寫到這個 Prometheus Remote Write 位址；留空則不產生。',
  'pages.telemetry.collect.form.metricsRemoteWrite.rule':
    '須以 http:// 或 https:// 開頭，且不含空白字元',
  'pages.telemetry.collect.form.samplingRatio': '取樣比例',
  'pages.telemetry.collect.form.samplingRatio.tooltip':
    '0 到 1，預設 0.1（保留十分之一的鏈路）。',
  'pages.telemetry.collect.form.languages': '自動注入的語言',
  'pages.telemetry.collect.form.languages.tooltip':
    '為所選語言各產生一段注入註解，加到對應工作負載的容器組範本上。',
  'pages.telemetry.collect.language.java': 'Java',
  'pages.telemetry.collect.language.python': 'Python',
  'pages.telemetry.collect.language.nodejs': 'Node.js',
  'pages.telemetry.collect.language.dotnet': '.NET',
  'pages.telemetry.collect.form.resources': '採集元件的資源配額',
  'pages.telemetry.collect.form.resources.default': '預設',
  'pages.telemetry.collect.form.cpuRequest': 'CPU 請求',
  'pages.telemetry.collect.form.cpuLimit': 'CPU 上限',
  'pages.telemetry.collect.form.memoryRequest': '記憶體請求',
  'pages.telemetry.collect.form.memoryLimit': '記憶體上限',
  'pages.telemetry.collect.form.cpu.rule': '如 100m 或 0.5',
  'pages.telemetry.collect.form.memory.rule': '如 128Mi 或 1Gi',
  'pages.telemetry.collect.render': '產生清單',
  'pages.telemetry.collect.result': '產生的清單',
  'pages.telemetry.collect.result.empty': '沒有產生任何檔案',
  'pages.telemetry.collect.download': '下載',
  'pages.telemetry.collect.fileKind.helm_values': 'Helm values',
  'pages.telemetry.collect.fileKind.helm_values.hint':
    '安裝 Helm Chart 時用 -f 指定。',
  'pages.telemetry.collect.fileKind.manifest': 'Kubernetes 清單',
  'pages.telemetry.collect.fileKind.manifest.hint':
    '用 kubectl apply -f 套用到叢集。',
  'pages.telemetry.collect.fileKind.annotation': '注入註解',
  'pages.telemetry.collect.fileKind.annotation.hint':
    '加到工作負載的容器組範本的 annotations 裡，然後滾動重啟。',
  'pages.telemetry.collect.fileKind.command': '命令',
  'pages.telemetry.collect.fileKind.command.hint':
    '在能存取叢集的終端裡按順序執行。',
  'pages.telemetry.collect.coverage.title': '接入狀態',
  'pages.telemetry.collect.coverage.logDatasource': '選擇日誌資料來源',
  'pages.telemetry.collect.coverage.traceDatasource': '選擇鏈路資料來源',
  'pages.telemetry.collect.coverage.range': '最近 {hours} 小時',
  'pages.telemetry.collect.coverage.refresh': '重新整理',
  'pages.telemetry.collect.coverage.pick':
    '選擇日誌資料來源和（或）鏈路資料來源，檢視各服務有沒有日誌、有沒有鏈路',
  'pages.telemetry.collect.coverage.summary':
    '共 {total} 個服務，其中 {noLogs} 個沒有日誌、{noTraces} 個沒有鏈路。只統計你的資料範圍內的服務。',
  'pages.telemetry.collect.coverage.truncated':
    '服務數超過 500，只顯示前 500 個',
  'pages.telemetry.collect.coverage.service': '服務',
  'pages.telemetry.collect.coverage.logs': '日誌',
  'pages.telemetry.collect.coverage.traces': '鏈路',
  'pages.telemetry.collect.coverage.has': '有',
  'pages.telemetry.collect.coverage.none': '沒有',

  ...telemetryLog,
  ...telemetryTrace,
};
