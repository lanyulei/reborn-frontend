/** 持續交付 P2：總覽指標 / 探針 / 功能開關 / 漂移 / AI / 製品 / 變更標註 */
export default {
  // P2:cicdInsight keys
  'permission.cicd.overview.features': '功能開關',
  'permission.cicd.pipeline.generate': 'AI 生成流水線',
  'permission.cicd.run.explain': 'AI 解釋失敗',

  'pages.cicd.error.featureDisabled': '該功能已被管理員關閉',
  'pages.cicd.error.aiUnavailable': 'AI 助手暫不可用',

  // 總覽：新增指標
  'pages.cicd.overview.queueWait': '排隊等待（1 小時）',
  'pages.cicd.overview.queueWait.tooltip':
    '近 1 小時開始執行的作業從排隊到開始的平均等待時間',
  'pages.cicd.overview.queueWait.p95': 'P95 {text}',
  'pages.cicd.overview.infraRate24h': '24 小時平台失敗率',
  'pages.cicd.overview.infraRate24h.tooltip':
    '近 24 小時結束的作業裡基礎設施類失敗所佔比例',
  'pages.cicd.overview.releaseRate7d': '7 天發布成功率',
  'pages.cicd.overview.releaseRate7d.tooltip': '近 7 天已結束發布中成功的比例',
  'pages.cicd.overview.capacityUsed': '容量使用',
  'pages.cicd.overview.capacityUsed.tooltip': '正在執行的作業數 / 節點總容量',
  'pages.cicd.overview.policyBlocks24h': '24 小時策略攔截',
  'pages.cicd.overview.policyBlocks24h.tooltip': '近 24 小時被策略攔截的次數',

  // 探針
  'pages.cicd.probe.title': '平台探針',
  'pages.cicd.probe.help':
    '選一條極小的流水線，按間隔以其負責人身份自動執行，先於使用者發現平台問題；結果顯示在這裡。',
  'pages.cicd.probe.enabled': '啟用探針',
  'pages.cicd.probe.pipeline': '探針流水線',
  'pages.cicd.probe.pipeline.placeholder': '搜尋流水線（已啟用、非發布流水線）',
  'pages.cicd.probe.interval': '執行間隔（分鐘）',
  'pages.cicd.probe.lastRun': '最近一次',
  'pages.cicd.probe.noRun': '尚未執行',
  'pages.cicd.probe.successRate24h': '24 小時成功率',
  'pages.cicd.probe.saved': '探針設定已儲存',
  'pages.cicd.probe.featureOff': '探針功能已關閉，設定不會生效',

  // 功能開關
  'pages.cicd.features.title': '功能開關',
  'pages.cicd.features.help':
    '關閉的功能會隱藏入口並拒絕相關操作，既有資料保留；再次開啟即恢復。',
  'pages.cicd.features.key.kubernetes_executor': 'Kubernetes 執行器',
  'pages.cicd.features.key.policy': '策略治理',
  'pages.cicd.features.key.debug_terminal': '偵錯終端',
  'pages.cicd.features.key.form_manifest': '表單生成清單',
  'pages.cicd.features.key.release_train': '發布單',
  'pages.cicd.features.key.ai': 'AI 助手',
  'pages.cicd.features.key.probe': '平台探針',
  'pages.cicd.features.confirm.title': '關閉「{name}」？',
  'pages.cicd.features.confirm.description':
    '關閉後相關入口會隱藏，正在使用該功能的操作會被拒絕。',
  'pages.cicd.features.saved': '功能開關已更新',
  'pages.cicd.features.noPermission': '需要「功能開關」權限',

  // 流水線模板引用 / 升級
  'pages.cicd.pipeline.template': '模板',
  'pages.cicd.pipeline.template.upgrade.available':
    '模板 {ref} 有新的已發布版本，可升級到最新版本。',
  'pages.cicd.pipeline.template.upgrade.action': '升級模板',
  'pages.cicd.pipeline.template.upgrade.confirm.title': '升級到模板最新版本？',
  'pages.cicd.pipeline.template.upgrade.confirm.description':
    '會用儲存的模板參數重新渲染並覆蓋目前定義；此前的定義可在「定義歷史」裡回看與恢復。',
  'pages.cicd.pipeline.template.upgraded': '已升級到模板最新版本',
  'pages.cicd.template.canary': '灰度',

  // AI：生成流水線
  'pages.cicd.assist.generate': '讓助手生成',
  'pages.cicd.assist.generate.title': '讓助手生成流水線',
  'pages.cicd.assist.generate.hint':
    '描述想要的流水線（做什麼、怎麼測、怎麼建置、部署到哪），助手生成 YAML 並通過編譯校驗後由你確認採用；不會傳送憑據與變數值。',
  'pages.cicd.assist.generate.description': '需求描述',
  'pages.cicd.assist.generate.description.placeholder':
    '例如：Go 服務，先跑單元測試，再建置映像推送到倉庫，成功後部署到 dev 環境',
  'pages.cicd.assist.generate.language': '主要語言',
  'pages.cicd.assist.generate.deployEnv': '部署環境',
  'pages.cicd.assist.generate.run': '生成',
  'pages.cicd.assist.generate.regenerate': '重新生成',
  'pages.cicd.assist.generate.apply': '採用',
  'pages.cicd.assist.generate.notes': '助手說明',
  'pages.cicd.assist.generate.lintOk': '編譯校驗通過',
  'pages.cicd.assist.generate.lintIssues':
    '編譯校驗未通過（{n} 個問題），採用後請修正',
  'pages.cicd.assist.generate.applied': '已填入定義',
  'pages.cicd.assist.generate.drawerHint': '將使用助手生成的定義建立流水線',
  'pages.cicd.assist.generate.projectRequired': '先選擇專案',

  // AI：解釋失敗
  'pages.cicd.assist.explain': '讓助手分析',
  'pages.cicd.assist.explain.title': '失敗分析 #{number}',
  'pages.cicd.assist.explain.loading': '正在讀取失敗作業的步驟與日誌尾部…',
  'pages.cicd.assist.explain.conclusion': '結論',
  'pages.cicd.assist.explain.causes': '可能原因',
  'pages.cicd.assist.explain.fixes': '修復建議',
  'pages.cicd.assist.explain.links': '相關連結',
  'pages.cicd.assist.explain.retry': '重新分析',
  'pages.cicd.assist.category.user': '程式碼 / 測試',
  'pages.cicd.assist.category.config': '定義 / 設定',
  'pages.cicd.assist.category.policy': '策略攔截',
  'pages.cicd.assist.category.infra': '平台問題',
  'pages.cicd.assist.category.waiting': '等待中',

  // 漂移
  'pages.cicd.drift.tag': '漂移',
  'pages.cicd.drift.expected': '期望映像',
  'pages.cicd.drift.actual': '實際映像',
  'pages.cicd.drift.checkedAt': '檢測時間',
  'pages.cicd.drift.unknown': '無法取得',
  'pages.cicd.drift.check': '檢測漂移',
  'pages.cicd.drift.check.tooltip':
    '把各環境目前發布的映像與叢集實際執行的映像比較（後台每 10 分鐘也會自動掃一輪）',
  'pages.cicd.drift.checked': '已檢測 {n} 個環境，{drifted} 個有漂移',

  // 執行製品
  'pages.cicd.run.artifacts': '製品',
  'pages.cicd.run.artifacts.hint':
    '由 upload-artifact 步驟產出；歸檔由引擎保管，到期自動清理，這裡只展示元資料。',
  'pages.cicd.run.artifact.name': '名稱',
  'pages.cicd.run.artifact.job': '作業',
  'pages.cicd.run.artifact.size': '大小',
  'pages.cicd.run.artifact.entries': '條目數',
  'pages.cicd.run.artifact.expire': '到期時間',

  // 監控：變更標註
  'pages.monitor.alert.changeMark.release': '發布',
  'pages.monitor.alert.changeMark.rollback': '回滾',
  'pages.monitor.alert.changeMark.view': '檢視',
};
