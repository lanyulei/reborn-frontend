/** 插件管理頁文案（系統管理 → 插件管理） */
export default {
  'enum.plugin.group.notify': '通知渠道',
  'enum.plugin.group.cmdb': '資源採集器',
  'enum.plugin.state.running': '運行中',
  'enum.plugin.state.stopped': '未運行',
  'enum.plugin.state.backoff': '退避中',
  'enum.plugin.state.quarantined': '已隔離',
  'enum.plugin.state.disabled': '已停用',
  'enum.plugin.state.failed': '載入失敗',
  'pages.system.plugin.intro':
    '將插件檔案（含清單與簽名）放入各宿主實例的插件目錄，系統自動發現，在「待登記」中確認即可，無需手動輸入。版本與插件資訊取自清單，載入時與程式逐項核對，不一致則不生效。',
  'pages.system.plugin.search.placeholder': '包名 / 備註',
  'pages.system.plugin.edit.title': '編輯插件包：{name}',
  'pages.system.plugin.detail.title': '插件包：{name}',
  'pages.system.plugin.detail.revision': '規格版本 {n}',
  'pages.system.plugin.detail.signed': '已簽名',
  'pages.system.plugin.detail.unsigned': '未簽名',
  'pages.system.plugin.column.name': '包名',
  'pages.system.plugin.column.group': '分組',
  'pages.system.plugin.column.version': '版本',
  'pages.system.plugin.column.items': '插件',
  'pages.system.plugin.column.instances': '實例',
  'pages.system.plugin.column.instances.tooltip':
    '近 2 分鐘內有上報的宿主實例。載入失敗、被隔離，或還沒跟上目前規格版本的實例算異常。',
  'pages.system.plugin.instances.none': '暫無實例',
  'pages.system.plugin.instances.ok': '{total} 個正常',
  'pages.system.plugin.instances.failed': '{failed} / {total} 異常',
  'pages.system.plugin.action.detail': '詳情',
  'pages.system.plugin.action.enable': '啟用',
  'pages.system.plugin.action.disable': '停用',
  'pages.system.plugin.action.restart': '重啟',
  'pages.system.plugin.enable.success': '已啟用，各實例將在下一輪比對時生效',
  'pages.system.plugin.disable.title': '停用插件包「{name}」？',
  'pages.system.plugin.disable.description':
    '停用後各實例會停掉它的程序，引用這些插件的業務（如採集源）將執行失敗，直到重新啟用。',
  'pages.system.plugin.disable.success': '已停用，各實例將在下一輪比對時生效',
  'pages.system.plugin.restart.title': '重啟插件包「{name}」？',
  'pages.system.plugin.restart.description':
    '各實例會換一個新程序：新程序就緒後才切換，進行中的呼叫不受影響。',
  'pages.system.plugin.restart.success':
    '已請求重啟，各實例將在下一輪比對時執行',
  'pages.system.plugin.delete.title': '刪除插件包「{name}」？',
  'pages.system.plugin.delete.description':
    '刪除後各實例會卸載它並停掉程序。仍被業務引用（如採集源的提供方）的插件包不能刪除。',
  'pages.system.plugin.section.limits': '資源與呼叫上限',
  'pages.system.plugin.form.fileName': '檔名',
  'pages.system.plugin.form.signature': '簽名',
  'pages.system.plugin.form.remark': '備註',
  'pages.system.plugin.limit.allDefault': '全部取預設值',
  'pages.system.plugin.limit.memoryMb': '記憶體（MiB）',
  'pages.system.plugin.limit.memoryMb.tooltip':
    '程序的記憶體上限，超限的程序會被終止並按崩潰處理。16-65536。',
  'pages.system.plugin.limit.memoryMb.default': '預設 256',
  'pages.system.plugin.limit.cpus': 'CPU（核）',
  'pages.system.plugin.limit.cpus.tooltip':
    '可用的 CPU 核數，可為小數。0.05-64。',
  'pages.system.plugin.limit.cpus.default': '預設 1',
  'pages.system.plugin.limit.pids': '程序數',
  'pages.system.plugin.limit.pids.tooltip':
    '程序與執行緒總數上限，僅在宿主啟用 cgroup 隔離時生效。16-4096。',
  'pages.system.plugin.limit.pids.default': '預設 128',
  'pages.system.plugin.limit.maxConcurrency': '並行呼叫',
  'pages.system.plugin.limit.maxConcurrency.tooltip':
    '同時進行中的呼叫數上限，超出的呼叫排隊。1-1024。',
  'pages.system.plugin.limit.maxConcurrency.default': '預設 16',
  'pages.system.plugin.limit.callTimeoutMs': '呼叫逾時（毫秒）',
  'pages.system.plugin.limit.callTimeoutMs.tooltip':
    '單次呼叫的時長上限；連續逾時的程序按卡死處理。100-600000。',
  'pages.system.plugin.limit.callTimeoutMs.default': '預設 10000',
  'pages.system.plugin.limit.idleTimeoutS': '閒置回收（秒）',
  'pages.system.plugin.limit.idleTimeoutS.tooltip':
    '沒有呼叫多久之後停掉程序，下次呼叫時自動拉起。留空表示不因閒置而停。最大 86400。',
  'pages.system.plugin.limit.idleTimeoutS.default': '預設不回收',
  'pages.system.plugin.limit.maxResponseMb': '回應上限（MiB）',
  'pages.system.plugin.limit.maxResponseMb.tooltip':
    '單次呼叫回應內容的大小上限。1-64。',
  'pages.system.plugin.limit.maxResponseMb.default': '預設 4',
  'pages.system.plugin.instance.title': '實例狀態',
  'pages.system.plugin.instance.tip':
    '由各宿主實例上報，每 10 秒自動重新整理；狀態最多落後一個比對週期。有錯誤資訊的列可以展開查看。',
  'pages.system.plugin.instance.empty':
    '還沒有實例上報。請確認對應服務已啟用插件執行環境（plugin.enabled），並且能存取登記表。',
  'pages.system.plugin.instance.id': '實例',
  'pages.system.plugin.instance.outOfSync': '待更新',
  'pages.system.plugin.instance.notLoaded': '未載入',
  'pages.system.plugin.instance.isolation': '隔離方式',
  'pages.system.plugin.instance.memory': '記憶體',
  'pages.system.plugin.instance.starts': '啟動次數',
  'pages.system.plugin.instance.reportTime': '上報時間',
  'pages.system.plugin.instance.stale': '已失聯',
  'enum.plugin.discovery.new': '待登記',
  'enum.plugin.discovery.upgrade': '可升級',
  'enum.plugin.discovery.registered': '已登記',
  'enum.plugin.discovery.invalid': '不可用',
  'enum.plugin.audit.create': '登記',
  'enum.plugin.audit.upgrade': '升級',
  'enum.plugin.audit.update': '修改',
  'enum.plugin.audit.enable': '啟用',
  'enum.plugin.audit.disable': '停用',
  'enum.plugin.audit.restart': '重啟',
  'enum.plugin.audit.delete': '刪除',
  'pages.system.plugin.discovery.title': '待登記',
  'pages.system.plugin.discovery.tip':
    '各宿主實例插件目錄中發現的檔案，每 10 秒重新整理。複製完成並穩定兩輪後才顯示。「實例」欄為：已有該檔案的實例數 / 線上實例總數。',
  'pages.system.plugin.discovery.empty':
    '還沒有發現任何檔案。請確認對應服務已啟用插件執行環境（plugin.enabled），並把插件檔案放進了它的插件目錄。',
  'pages.system.plugin.discovery.file': '檔案',
  'pages.system.plugin.discovery.bundle': '插件包 / 版本',
  'pages.system.plugin.discovery.coverage': '實例',
  'pages.system.plugin.discovery.sig.verified': '已驗證',
  'pages.system.plugin.discovery.sig.unverified': '未驗證',
  'pages.system.plugin.discovery.sig.none': '未簽名',
  'pages.system.plugin.discovery.register': '登記',
  'pages.system.plugin.discovery.upgrade': '升級',
  'pages.system.plugin.discovery.register.title':
    '登記插件包「{name}」{version}？',
  'pages.system.plugin.discovery.register.description':
    '登記後各實例會在下一輪比對時載入它。要求簽名的實例只載入簽名驗證通過的檔案。',
  'pages.system.plugin.discovery.register.success':
    '已登記，各實例將在下一輪比對時載入',
  'pages.system.plugin.discovery.upgrade.title':
    '把插件包「{name}」升級到 {version}？',
  'pages.system.plugin.discovery.upgrade.description':
    '各實例會熱替換到這份檔案：新程序通過核對後才切換，起不來則繼續用舊版本。新版本去掉的插件如果仍被業務引用，升級會被拒絕。',
  'pages.system.plugin.discovery.upgrade.success':
    '已升級，各實例將在下一輪比對時熱替換',
  'pages.system.plugin.discovery.partial':
    '只有 {have} / {total} 個實例有這份檔案，其餘實例在檔案到位之前會載入失敗（已在運行的舊版本不受影響）。',
  'pages.system.plugin.host.warning': '有宿主實例不滿足安全基線',
  'pages.system.plugin.host.conflict':
    '實例標識衝突（多個程序共用同一個標識，上報的狀態會互相覆蓋，請為每個實例設定不同的 plugin.instance_id）：',
  'pages.system.plugin.host.unsigned':
    '不要求簽名（開發模式，能登記插件又能寫插件目錄的人即可執行任意程式碼）：',
  'pages.system.plugin.host.noCgroup':
    '沒有 cgroup 隔離（資源上限降級為週期取樣）：',
  'pages.system.plugin.audit.title': '操作記錄',
  'pages.system.plugin.audit.time': '時間',
  'pages.system.plugin.audit.action': '操作',
  'pages.system.plugin.audit.operator': '操作人',
  'pages.system.plugin.audit.detail': '變更',
  'pages.system.plugin.discovery.unverified':
    '這份檔案的簽名沒有通過驗證（沒有簽名，或實例沒有設定對應的公鑰）：要求簽名的實例會拒絕載入它。',
  'enum.plugin.discovery.previous': '舊版本',
  'pages.system.plugin.discovery.rollback': '回退',
  'pages.system.plugin.discovery.rollback.title':
    '把插件包「{name}」回退到 {version}？',
  'pages.system.plugin.discovery.rollback.description':
    '這是它升級之前用過的檔案。各實例會熱替換回這份檔案：新程序通過核對後才切換，起不來則繼續用目前版本。',
  'pages.system.plugin.discovery.rollback.success':
    '已回退，各實例將在下一輪比對時熱替換',
};
