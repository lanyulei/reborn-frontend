/** 持續交付 P3 發布側：漸進式發布（灰度 / 藍綠）、GitOps 部署、發布後自動回滾 */
export default {
  'permission.cicd.app.gitops_external': '綁定外部設定倉庫',
  'pages.cicd.error.gitopsForbidden':
    '設定倉庫不是應用自己的程式碼倉庫，需要管理員或「綁定外部設定倉庫」權限才能儲存',
  'pages.cicd.gitops.external.hint':
    '設定倉庫與應用程式碼倉庫不同時，儲存需要「綁定外部設定倉庫」權限：提交用的是程式碼源的權杖，而不是你的個人身分。',
  'permission.cicd.release.promote': '推進灰度 / 藍綠',
  'permission.cicd.release.abort_rollout': '中止灰度 / 藍綠',
  'enum.cicd.deployMethod.6': 'GitOps（提交到設定倉庫）',
  'pages.cicd.error.rolloutState': '發布目前不能推進或中止',
  'pages.cicd.error.rolloutsNotInstalled': '目標叢集沒有安裝 Argo Rollouts',

  'pages.cicd.rollout.title': '灰度進度',
  'pages.cicd.rollout.strategy.rolling': '滾動更新',
  'pages.cicd.rollout.strategy.canary': '灰度',
  'pages.cicd.rollout.strategy.bluegreen': '藍綠',
  'pages.cicd.rollout.phase.progressing': '進行中',
  'pages.cicd.rollout.phase.paused': '已暫停',
  'pages.cicd.rollout.phase.healthy': '健康',
  'pages.cicd.rollout.phase.degraded': '異常',
  'pages.cicd.rollout.step.setWeight': '流量 {n}%',
  'pages.cicd.rollout.step.pause': '暫停 {text}',
  'pages.cicd.rollout.step.pauseManual': '等待人工推進',
  'pages.cicd.rollout.step.analysis': '分析',
  'pages.cicd.rollout.step.other': '其它步驟',
  'pages.cicd.rollout.weight': '新版本流量',
  'pages.cicd.rollout.waiting': '正在等待人工推進',
  'pages.cicd.rollout.column.phase': '階段',
  'pages.cicd.rollout.column.step': '步驟',
  'pages.cicd.rollout.column.ready': '就緒 / 期望',
  'pages.cicd.rollout.column.message': '說明',
  'pages.cicd.rollout.action.promote': '推進',
  'pages.cicd.rollout.action.promoteFull': '全量推進',
  'pages.cicd.rollout.action.abort': '中止',
  'pages.cicd.rollout.promote.done': '已推進',
  'pages.cicd.rollout.promoteFull.title': '跳過剩餘步驟，直接全量？',
  'pages.cicd.rollout.promoteFull.description':
    '新版本將立即承接全部流量，剩餘的放量與暫停步驟不再執行。',
  'pages.cicd.rollout.promoteFull.done': '已全量推進',
  'pages.cicd.rollout.abort.title': '中止這次灰度發布？',
  'pages.cicd.rollout.abort.description':
    '各目標回到穩定版本，穩定版本繼續對外提供服務；本次發布以失敗結束。',
  'pages.cicd.rollout.abort.done': '已中止',
  'pages.cicd.rollout.changeSubmitted':
    '目標叢集要求變更審批：已提交變更單，執行後生效',
  'pages.cicd.rollout.lastAction': '最近操作：{user} {action} · {time}',
  'pages.cicd.rollout.lastAction.promote': '推進',
  'pages.cicd.rollout.lastAction.promote-full': '全量推進',
  'pages.cicd.rollout.lastAction.abort': '中止',
  'pages.cicd.rollout.lastAction.changes': '變更單（執行後生效）',
  'pages.cicd.rollout.form.strategy': '發布策略',
  'pages.cicd.rollout.form.steps': '灰度步驟',
  'pages.cicd.rollout.form.steps.hint':
    '至多 20 步；暫停 0 秒 = 等待人工推進。留空使用預設：20% → 等待人工推進 → 50% → 暫停 60 秒 → 100%',
  'pages.cicd.rollout.form.steps.invalid':
    '每一步都要填值：流量 1-100，暫停 0-86400 秒',
  'pages.cicd.rollout.form.step.weight': '設定流量',
  'pages.cicd.rollout.form.step.pause': '暫停',
  'pages.cicd.rollout.form.step.seconds': '秒',
  'pages.cicd.rollout.form.step.add': '新增步驟',
  'pages.cicd.rollout.form.autoPromotion': '自動切流',
  'pages.cicd.rollout.form.autoPromotion.tooltip':
    '新版本就緒後自動切流；關閉時停下等人推進',
  'pages.cicd.rollout.form.previewService': '預覽 Service',
  'pages.cicd.rollout.form.previewService.tooltip':
    '另建一個指向新版本的 Service（應用名-preview），切流前可經它驗證',
  'pages.cicd.rollout.form.hint.canary':
    '灰度按副本數比例放量（不設定流量路由）：流量 20% 即約 20% 的副本換成新版本，副本數少時比例是近似的。',
  'pages.cicd.rollout.form.hint.bluegreen':
    '藍綠：新版本全部就緒後切流，切流前舊版本繼續對外提供服務。',
  'pages.cicd.rollout.form.hint.workload':
    'Rollout 的策略與步驟寫在叢集裡的 Rollout 物件上，發布時可在發布詳情裡推進或中止。',
  'pages.cicd.rollout.form.hint.common':
    '目標叢集須已安裝 Argo Rollouts。已有應用在 Deployment 與 Rollout 之間切換時，舊物件不會自動刪除，需要手動清理。',

  'pages.cicd.gitops.unavailable': '環境沒有 K8s 目標',
  'pages.cicd.gitops.hint':
    '發布時把本次映像提交到設定倉庫，由叢集裡的 GitOps 控制器（Argo CD / Flux）同步；平台在此方式下不直接寫叢集。',
  'pages.cicd.gitops.hint.detail':
    '環境須至少有一個 K8s 目標；此方式不做設定漂移檢測。',
  'pages.cicd.gitops.scmSource': '設定倉庫程式碼源',
  'pages.cicd.gitops.scmSource.tooltip':
    '可與應用自己的程式碼源不同；提交使用該程式碼源的令牌，須對設定倉庫有寫入權限',
  'pages.cicd.gitops.repo': '設定倉庫',
  'pages.cicd.gitops.branch': '目標分支',
  'pages.cicd.gitops.branch.tooltip':
    '分支須已存在，且程式碼源令牌可以直接推送',
  'pages.cicd.gitops.kind': '更新方式',
  'pages.cicd.gitops.kind.kustomize': 'Kustomize（images）',
  'pages.cicd.gitops.kind.yaml_path': 'YAML 路徑',
  'pages.cicd.gitops.kind.helm_value': 'Helm values',
  'pages.cicd.gitops.path': '檔案路徑',
  'pages.cicd.gitops.path.hint':
    '可用變數：{vars}；同一環境的多個目標展開到同一檔案時只提交一次',
  'pages.cicd.gitops.key': '欄位路徑',
  'pages.cicd.gitops.key.tooltip':
    '指到純量的點路徑，序列用索引（如 spec.template.spec.containers.0.image）；路徑須已存在',
  'pages.cicd.gitops.valueFormat': '寫入內容',
  'pages.cicd.gitops.valueFormat.image': '完整映像引用',
  'pages.cicd.gitops.valueFormat.tag': '只寫標籤',
  'pages.cicd.gitops.valueFormat.digest': '只寫摘要',
  'pages.cicd.gitops.doc': '文件索引',
  'pages.cicd.gitops.doc.tooltip':
    '進階：多文件 YAML 檔案裡要修改的文件，從 0 起',
  'pages.cicd.gitops.helmMode': '寫入方式',
  'pages.cicd.gitops.helmMode.image': '映像對應鍵',
  'pages.cicd.gitops.helmMode.tag': '標籤鍵',
  'pages.cicd.gitops.imageKey': '映像對應鍵',
  'pages.cicd.gitops.imageKey.tooltip':
    '如 image：寫其下的 repository 與 tag；檔案裡已有 digest / registry 鍵時一併寫',
  'pages.cicd.gitops.tagKey': '標籤鍵',
  'pages.cicd.gitops.tagKey.tooltip': '只放標籤的單個鍵，如 app.image.tag',
  'pages.cicd.gitops.imageName': '映像名',
  'pages.cicd.gitops.imageName.tooltip':
    '要比對的 images[].name；沒有符合項時追加一項',
  'pages.cicd.gitops.imageName.placeholder': '預設為映像倉庫位址',
  'pages.cicd.gitops.pin': '固定方式',
  'pages.cicd.gitops.pin.auto': '自動（有摘要時按摘要）',
  'pages.cicd.gitops.pin.digest': '摘要（digest）',
  'pages.cicd.gitops.pin.tag': '標籤（newTag）',
  'pages.cicd.gitops.commitMessage': '提交說明',
  'pages.cicd.gitops.commitMessage.tooltip':
    '可含發布變數；發布人的顯示名記在提交說明的 Released-by 尾註裡',
  'pages.cicd.gitops.commitMessage.placeholder':
    '留空使用預設說明（應用、版本、環境與發布 ID）',
  'pages.cicd.gitops.waitSync': '等待同步完成',
  'pages.cicd.gitops.waitSync.tooltip':
    '提交後等環境各 K8s 目標上的工作負載跑到新映像且就緒才算發布成功；關閉時提交即成功',
  'pages.cicd.gitops.commits': '設定倉庫提交',
  'pages.cicd.gitops.file.error': '無法預覽',
  'pages.cicd.gitops.file.unchanged': '無變化',
  'pages.cicd.gitops.file.unchanged.hint':
    '檔案已是目標內容，發布時不會產生提交。',

  'pages.cicd.autoRollback.title': '發布後自動回滾',
  'pages.cicd.autoRollback.mode': '自動回滾',
  'pages.cicd.autoRollback.mode.0': '關閉',
  'pages.cicd.autoRollback.mode.1': '發布失敗時',
  'pages.cicd.autoRollback.mode.2': '發布失敗或告警時',
  'pages.cicd.autoRollback.window': '告警觀察窗（秒）',
  'pages.cicd.autoRollback.window.tooltip': '發布成功後觀察多久，60-7200 秒',
  'pages.cicd.autoRollback.hint':
    '回滾以原發布人的身分經正常回滾流程發起，仍受策略、審批與環境鎖約束；發布單內的發布、人工中止的灰度不會自動回滾。',
  'pages.cicd.autoRollback.hint.alert':
    '告警模式：發布成功後的觀察窗內，出現可歸屬到該應用的嚴重告警（標籤 namespace + 工作負載，或 app=應用名）且在發布之後觸發時回滾。',
  'pages.cicd.autoRollback.tag.1': '失敗自動回滾',
  'pages.cicd.autoRollback.tag.2': '失敗 / 告警自動回滾',
  'pages.cicd.autoRollback.of': '本次發布是對一次發布的自動回滾。',
  'pages.cicd.autoRollback.viewOrigin': '檢視原發布',
  'pages.cicd.autoRollback.by': '本次發布已被自動回滾。',
  'pages.cicd.autoRollback.viewRollback': '檢視回滾發布',
  'pages.cicd.autoRollback.watching': '告警觀察中，至 {time}',
  'pages.cicd.autoRollback.note': '自動回滾：{note}',
};
