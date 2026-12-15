/** コンテナプラットフォーム · リソース詳細（名前空間 / ノード / ワークロード / Podおよび各種リソースの詳細ページと共通コンポーネント） */
export default {
  // ---- 共通 ----
  'pages.k8s.detail.tab.metadata': 'メタデータ',
  'pages.k8s.detail.basicInfo': '基本情報',
  'pages.k8s.detail.loading': '読み込み中',
  'pages.k8s.detail.index': '番号',
  'pages.k8s.detail.ip': 'IPアドレス',
  'pages.k8s.detail.capacity': '容量',
  'pages.k8s.detail.usage': '使用量',
  'pages.k8s.detail.used': '使用済み',
  'pages.k8s.detail.usedPercent': '使用済み：{percent}%',
  'pages.k8s.detail.noLimit': '上限なし',
  'pages.k8s.detail.noRequest': 'リクエストなし',
  'pages.k8s.detail.keyLabel': 'キー:',
  'pages.k8s.detail.valueLabel': '値:',
  'pages.k8s.detail.containerName': 'コンテナ：{name}',
  'pages.k8s.detail.containerEnv': 'コンテナ環境変数',
  'pages.k8s.detail.containerPorts': 'コンテナポート',
  'pages.k8s.detail.containerMounts': 'コンテナのマウント',
  'pages.k8s.detail.source': 'ソース',
  'pages.k8s.detail.target': 'ターゲット',
  'pages.k8s.detail.all': 'すべて',
  'pages.k8s.detail.resourceName': 'リソース名',
  'pages.k8s.detail.shell.empty': 'リソースの詳細はまだありません',

  // ---- ステータス原文 → テキスト ----
  'pages.k8s.detail.status.succeeded': '完了',
  'pages.k8s.detail.status.terminated': '終了済み',
  'pages.k8s.detail.status.containerCreating': 'コンテナ作成中',
  'pages.k8s.detail.status.podInitializing': '初期化中',
  'pages.k8s.detail.status.crashLoopBackOff': 'クラッシュループ',
  'pages.k8s.detail.status.imagePullFailed': 'イメージ取得失敗',
  'pages.k8s.detail.status.invalidImageName': 'イメージ名が無効',
  'pages.k8s.detail.status.createContainerConfigError': 'コンテナ設定エラー',
  'pages.k8s.detail.status.oomKilled': 'メモリ超過 (OOM)',
  'pages.k8s.detail.status.unschedulable': 'スケジュール不可',
  'pages.k8s.detail.status.notReady': '未レディ',
  'pages.k8s.detail.status.schedulingDisabled': 'スケジューリング禁止中',
  'pages.k8s.detail.status.active': 'アクティブ',
  'pages.k8s.detail.status.bound': 'バインド済み',
  'pages.k8s.detail.status.available': '利用可能',
  'pages.k8s.detail.status.released': '解放済み',
  'pages.k8s.detail.status.lost': '消失',

  // ---- 名前空間 ----
  'pages.k8s.detail.namespace.notFound': '名前空間が見つかりません',
  'pages.k8s.detail.namespace.resourceStatus': 'リソースステータス',
  'pages.k8s.detail.quota.cpuRequest': 'CPUリクエスト',
  'pages.k8s.detail.quota.cpuLimit': 'CPU制限',
  'pages.k8s.detail.quota.memoryRequest': 'メモリリクエスト',
  'pages.k8s.detail.quota.memoryLimit': 'メモリ制限',
  'pages.k8s.detail.quota.empty':
    'この名前空間にはクォータとデフォルトコンテナクォータがまだ設定されていません。名前空間リストの「クォータ」操作で設定できます。',
  'pages.k8s.detail.quota.defaultContainer': 'デフォルトコンテナクォータ',
  'pages.k8s.detail.quota.project': 'プロジェクトクォータ',
  'pages.k8s.detail.quota.resourceType': 'リソースタイプ',

  // ---- イベント ----
  'pages.k8s.detail.event.daysAgo': '{count} 日前',
  'pages.k8s.detail.event.hoursAgo': '{count} 時間前',
  'pages.k8s.detail.event.minutesAgo': '{count} 分前',
  'pages.k8s.detail.event.justNow': 'たった今',
  'pages.k8s.detail.event.normal': '正常',
  'pages.k8s.detail.event.warning': '警告',
  'pages.k8s.detail.event.lastTime': '発生日時',
  'pages.k8s.detail.event.source': 'ソース',
  'pages.k8s.detail.event.message': 'メッセージ',
  'pages.k8s.detail.event.search':
    'イベントタイプ / 理由 / ソース / メッセージを検索',

  // ---- レプリカ ----
  'pages.k8s.detail.replica.title': 'レプリカ',
  'pages.k8s.detail.replica.desired': '期待レプリカ数: {count}',
  'pages.k8s.detail.replica.current': '現在のレプリカ数: {count}',
  'pages.k8s.detail.replica.increase': 'レプリカを増やす',
  'pages.k8s.detail.replica.decrease': 'レプリカを減らす',
  'pages.k8s.detail.replica.unsupported':
    'このタイプでは手動でのレプリカ調整はできません',

  // ---- ワークロード ----
  'pages.k8s.detail.workload.stopped': '停止済み',
  'pages.k8s.detail.workload.updating': '更新中',
  'pages.k8s.detail.workload.starting': '起動中',
  'pages.k8s.detail.workload.env.configMap': 'ConfigMap {name} / {key}',
  'pages.k8s.detail.workload.env.secret': 'Secret {name} / {key}',
  'pages.k8s.detail.workload.env.field': 'フィールド {path}',
  'pages.k8s.detail.workload.env.resource': 'リソース {resource}',
  'pages.k8s.detail.workload.notFound': 'ワークロードが見つかりません',
  'pages.k8s.detail.workload.scaled': 'レプリカ数を更新しました',
  'pages.k8s.detail.workload.scale.title': 'レプリカ数を調整しますか？',
  'pages.k8s.detail.workload.scale.content':
    '現在の期待レプリカ数は {current} です。{next} に調整しますか？',
  'pages.k8s.detail.workload.scale.ok': '調整を確認',
  'pages.k8s.detail.workload.scale.noPermission':
    'レプリカを調整する権限がありません',
  'pages.k8s.detail.workload.containers': 'コンテナステータス管理',
  'pages.k8s.detail.workload.revisions': '変更履歴',
  'pages.k8s.detail.workload.metadata.title': 'ラベルとアノテーション',
  'pages.k8s.detail.workload.metadata.desc':
    'ワークロード自身のラベルとアノテーションです。',

  // ---- コンテナ（ワークロードテンプレート） ----
  'pages.k8s.detail.container.memory': 'メモリ {value}',
  'pages.k8s.detail.container.pull.always': '毎回イメージを取得',
  'pages.k8s.detail.container.pull.never': 'ローカルイメージのみ使用',
  'pages.k8s.detail.container.pull.ifNotPresent': 'ローカルイメージを優先',
  'pages.k8s.detail.container.volume.pvc': '永続ボリューム要求',
  'pages.k8s.detail.container.registry': 'レジストリアドレス',
  'pages.k8s.detail.container.requests': 'リソースリクエスト',
  'pages.k8s.detail.container.pullPolicy': 'イメージ取得ポリシー',
  'pages.k8s.detail.container.protocol': 'プロトコル',
  'pages.k8s.detail.container.volumeType': 'ボリュームタイプ：{type}',
  'pages.k8s.detail.container.readOnly': '（読み取り専用）',
  'pages.k8s.detail.container.current': 'コンテナ: {name}',
  'pages.k8s.detail.container.empty': 'コンテナがありません',

  // ---- Podテーブル / Pod詳細 ----
  'pages.k8s.detail.pod.nodeIp': 'ノードIP',
  'pages.k8s.detail.pod.nodeName': 'ノード名',
  'pages.k8s.detail.pod.containerLogs': 'コンテナログ',
  'pages.k8s.detail.pod.logsTitle': 'コンテナログ · {pod} / {container}',
  'pages.k8s.detail.pod.search': 'Pod名 / IP / ノード / ステータスを検索',
  'pages.k8s.detail.pod.image': 'イメージ：{image}',
  'pages.k8s.detail.pod.desiredCpu': '期待CPU',
  'pages.k8s.detail.pod.actualCpu': '実際のCPU',
  'pages.k8s.detail.pod.desiredMemory': '期待メモリ',
  'pages.k8s.detail.pod.actualMemory': '実際のメモリ',
  'pages.k8s.detail.pod.allocatedCpu': '割り当てCPU',
  'pages.k8s.detail.pod.allocatedMemory': '割り当てメモリ',
  'pages.k8s.detail.pod.cpuPolicy': 'CPUポリシー',
  'pages.k8s.detail.pod.memoryPolicy': 'メモリポリシー',
  'pages.k8s.detail.pod.collapseResources': 'リソース明細を折りたたむ',
  'pages.k8s.detail.pod.expandResources': 'リソース明細を展開',
  'pages.k8s.detail.pod.volumes': 'ボリューム',
  'pages.k8s.detail.pod.path': 'パス',
  'pages.k8s.detail.pod.noVolumes': 'ボリュームはありません',
  'pages.k8s.detail.pod.env.fieldRef': 'フィールド参照: {path}',
  'pages.k8s.detail.pod.env.resourceRef': 'リソース参照: {resource}',
  'pages.k8s.detail.pod.cond.scheduled': 'Podのスケジューリング完了',
  'pages.k8s.detail.pod.cond.scheduled.desc':
    'Podをクラスタ内のノードにスケジュールします。',
  'pages.k8s.detail.pod.cond.initialized': '初期化完了',
  'pages.k8s.detail.pod.cond.initialized.desc':
    'すべての初期化コンテナを起動します。',
  'pages.k8s.detail.pod.cond.containersReady': 'すべてのコンテナがレディ',
  'pages.k8s.detail.pod.cond.containersReady.desc':
    'Pod内のすべてのコンテナを起動します。',
  'pages.k8s.detail.pod.cond.ready': 'Podがレディ',
  'pages.k8s.detail.pod.cond.ready.desc':
    '実行を開始し、Podへのアクセスを許可します。',
  'pages.k8s.detail.pod.scheduleResult': 'スケジューリング結果',
  'pages.k8s.detail.pod.scheduledTo': '{node} にスケジュール',
  'pages.k8s.detail.pod.scheduleResultTip': 'Podのスケジューリング結果',
  'pages.k8s.detail.pod.statusInfo': 'ステータス情報',
  'pages.k8s.detail.pod.currentStatus': '現在のステータス',

  // ---- ヘルスチェック ----
  'pages.k8s.detail.probe.readiness.desc':
    '通過するとPodがトラフィックを受け取ります。',
  'pages.k8s.detail.probe.liveness.desc': '失敗するとコンテナを再起動します。',
  'pages.k8s.detail.probe.startup.desc':
    '設定すると、コンテナの起動が完了するまでReadinessとLivenessチェックを行いません。',
  'pages.k8s.detail.probe.times': '{value} 回',
  'pages.k8s.detail.probe.notConfigured': '未設定',
  'pages.k8s.detail.probe.initialDelay': '初期遅延',
  'pages.k8s.detail.probe.timeout': 'タイムアウト',
  'pages.k8s.detail.probe.period': '間隔',
  'pages.k8s.detail.probe.items': '{count} 項目',
  'pages.k8s.detail.probe.imageDefault': 'イメージのデフォルト値を使用',
  'pages.k8s.detail.probe.httpDetail': '{path}（ポート {port}）',
  'pages.k8s.detail.probe.tcpDetail': 'ポート {port}',
  'pages.k8s.detail.probe.exec': 'コマンド',
  'pages.k8s.detail.probe.generic': 'プローブ',

  // ---- QoS ----
  'pages.k8s.detail.qos.title': 'QoSクラス',
  'pages.k8s.detail.qos.help': 'QoSクラスの説明',
  'pages.k8s.detail.qos.guaranteed':
    'CPU / メモリのrequestとlimitがすべて設定されており等しい場合。リソース保障が最も高く、ノードのリソースが逼迫したときに最後に退避されます。',
  'pages.k8s.detail.qos.burstable':
    'requestまたはlimitが最低1つ設定されているがGuaranteedの条件を満たさない場合。空きリソース上でバースト的に使用できます。',
  'pages.k8s.detail.qos.bestEffort':
    'CPU / メモリのrequestとlimitが未設定の場合。リソース保障がなく、ノードのリソースが逼迫したときに最初に退避されます。',

  // ---- インプレースリソース変更 ----
  'pages.k8s.detail.resize.action': 'コンテナリソースを変更',
  'pages.k8s.detail.resize.noPermission': 'リソースを変更する権限がありません',
  'pages.k8s.detail.resize.noContainer':
    'コンテナのデータが存在しません。更新して再試行してください',
  'pages.k8s.detail.resize.windows':
    'Windows Podはインプレースのリソース変更に対応していません',
  'pages.k8s.detail.resize.terminating':
    'Podは削除中のため、リソースを変更できません',
  'pages.k8s.detail.resize.finished': '終了済みのPodはリソースを変更できません',
  'pages.k8s.detail.resize.notMainContainer':
    '初期化コンテナとエフェメラルコンテナはインプレースのリソース変更に対応していません',
  'pages.k8s.detail.resize.bestEffort':
    'BestEffortのPodはリソースを宣言しておらず、インプレース変更でリソースを追加するとQoSクラスが変わります。上位のワークロードテンプレートで調整してPodを再作成してください',
  'pages.k8s.detail.resize.cpuExceeds':
    'CPUリクエストはCPU制限を超えることはできません',
  'pages.k8s.detail.resize.memoryExceeds':
    'メモリリクエストはメモリ制限を超えることはできません',
  'pages.k8s.detail.resize.qosChange':
    'インプレース変更でQoSクラスを変えることはできません。現在は {current} で、変更後は {next} になります',

  // ---- ノード ----
  'pages.k8s.detail.node.notFound': 'ノードが見つかりません',
  'pages.k8s.detail.node.role.controlPlane': 'コントロールプレーンノード',
  'pages.k8s.detail.node.role.worker': 'ワーカーノード',
  'pages.k8s.detail.node.osImage': 'OSバージョン',
  'pages.k8s.detail.node.os': 'OSタイプ',
  'pages.k8s.detail.node.kernel': 'カーネルバージョン',
  'pages.k8s.detail.node.runtime': 'コンテナランタイム',
  'pages.k8s.detail.node.kubelet': 'kubeletバージョン',
  'pages.k8s.detail.node.kubeProxy': 'kube-proxyバージョン',
  'pages.k8s.detail.node.arch': 'システムアーキテクチャ',
  'pages.k8s.detail.node.tab.status': '稼働ステータス',
  'pages.k8s.detail.node.tab.capacity': 'リソース使用量',
  'pages.k8s.detail.node.cores': '{value} コア',
  'pages.k8s.detail.node.allocatableCpu': '割り当て可能CPU · 合計 {total}',
  'pages.k8s.detail.node.allocatableMemory':
    '割り当て可能メモリ · 合計 {total}',
  'pages.k8s.detail.node.allocatableStorage':
    '割り当て可能一時ストレージ · 合計 {total}',
  'pages.k8s.detail.node.allocatable': '割り当て可能リソース',
  'pages.k8s.detail.node.scheduled': 'スケジュール済み',
  'pages.k8s.detail.node.health': '健全性状態',
  'pages.k8s.detail.node.taints': 'テイント',
  'pages.k8s.detail.node.taintEffect': 'ポリシー:',
  'pages.k8s.detail.node.cond.memoryPressure': 'メモリプレッシャー',
  'pages.k8s.detail.node.cond.memoryPressure.desc':
    'ノードの空きメモリがしきい値未満かどうか。',
  'pages.k8s.detail.node.cond.diskPressure': 'ディスクプレッシャー',
  'pages.k8s.detail.node.cond.diskPressure.desc':
    'ノードの空きディスク容量またはInode数がしきい値未満かどうか。',
  'pages.k8s.detail.node.cond.pidPressure': 'プロセスプレッシャー',
  'pages.k8s.detail.node.cond.pidPressure.desc':
    'ノード上で作成できるプロセス数がしきい値未満かどうか。',
  'pages.k8s.detail.node.cond.ready.desc':
    'ノードがPodを受け入れられるかどうか。',

  // ---- Ingress / Service ----
  'pages.k8s.detail.ingress.rules': 'ルール',
  'pages.k8s.detail.ingress.protocol': 'プロトコル：{protocol}',
  'pages.k8s.detail.ingress.inaccessible': 'Serviceにアクセスできません',
  'pages.k8s.detail.ingress.noAddress':
    'ルールに直接アクセス可能なドメインまたはゲートウェイアドレスがありません',
  'pages.k8s.detail.ingress.path': 'パス：',
  'pages.k8s.detail.ingress.service': 'Service：',
  'pages.k8s.detail.ingress.port': 'ポート：',
  'pages.k8s.detail.ingress.visit': 'Serviceにアクセス',
  'pages.k8s.detail.service.port': 'Serviceポート',
  'pages.k8s.detail.service.nodePort': 'ノードポート',

  // ---- Job / CronJob ----
  'pages.k8s.detail.cronjob.concurrency.allow': '同時実行を許可',
  'pages.k8s.detail.cronjob.concurrency.forbid': '新しいJobをスキップ',
  'pages.k8s.detail.cronjob.concurrency.replace': '古いJobを置き換え',

  // ---- ストレージ ----
  'pages.k8s.detail.storage.reclaim.retain': '保持',
  'pages.k8s.detail.storage.reclaim.recycle': 'リサイクル',

  // ---- ネットワークポリシー ----
  'pages.k8s.detail.netpol.expressions': '{count} 個の式',
  'pages.k8s.detail.netpol.any': '任意',
  'pages.k8s.detail.netpol.anyPeer': '{label} 任意',
  'pages.k8s.detail.netpol.ports': 'ポート {ports}',
  'pages.k8s.detail.netpol.allPorts': 'ポート すべて',

  // ---- 基本情報列 ----
  'pages.k8s.detail.basic.apiVersion': 'APIバージョン',
  'pages.k8s.detail.basic.scope': 'スコープ',
  'pages.k8s.detail.basic.defaultClass': 'デフォルトストレージボリューム',
  'pages.k8s.detail.basic.provisioner': 'プロビジョナー',
  'pages.k8s.detail.basic.allowClone': 'ボリュームのクローンを許可',
  'pages.k8s.detail.basic.allowExpansion': 'ボリュームの拡張を許可',
  'pages.k8s.detail.basic.scReclaimPolicy': 'リクレーム方式',
  'pages.k8s.detail.basic.allowSnapshot': 'ボリュームのスナップショットを許可',
  'pages.k8s.detail.basic.accessModes': 'アクセスモード',
  'pages.k8s.detail.basic.pvReclaimPolicy': 'リクレームポリシー',
  'pages.k8s.detail.basic.claimRef': 'バインドされた要求',
  'pages.k8s.detail.basic.nodeAffinity': 'ノードアフィニティ',
  'pages.k8s.detail.basic.volumeMode': 'ボリュームモード',
  'pages.k8s.detail.basic.scaleTarget': 'スケールターゲット',
  'pages.k8s.detail.basic.minReplicas': '最小レプリカ',
  'pages.k8s.detail.basic.maxReplicas': '最大レプリカ',
  'pages.k8s.detail.basic.currentReplicas': '現在のレプリカ',
  'pages.k8s.detail.basic.desiredReplicas': '期待レプリカ',
  'pages.k8s.detail.basic.currentMetrics': '現在のメトリクス',
  'pages.k8s.detail.basic.podSelector': 'Podセレクター',
  'pages.k8s.detail.basic.policyTypes': 'ポリシータイプ',
  'pages.k8s.detail.basic.ingressRules': 'インバウンドルール',
  'pages.k8s.detail.basic.egressRules': 'アウトバウンドルール',
  'pages.k8s.detail.basic.default': 'デフォルト',
  'pages.k8s.detail.basic.controller': 'コントローラー',
  'pages.k8s.detail.basic.parameters': 'パラメータ参照',
  'pages.k8s.detail.basic.addressType': 'アドレスタイプ',
  'pages.k8s.detail.basic.endpoints': 'エンドポイント',
  'pages.k8s.detail.basic.readyEndpoints': 'レディエンドポイント',
  'pages.k8s.detail.basic.gatewayAddress': 'ゲートウェイアドレス',
  'pages.k8s.detail.basic.clusterIp': '仮想IPアドレス',
  'pages.k8s.detail.basic.externalIp': '外部IPアドレス',
  'pages.k8s.detail.basic.ipFamilyPolicy': 'IP Familyポリシー',
  'pages.k8s.detail.basic.internalTrafficPolicy': '内部トラフィックポリシー',
  'pages.k8s.detail.basic.externalTrafficPolicy': '外部トラフィックポリシー',
  'pages.k8s.detail.basic.trafficDistribution': 'トラフィック分布',
  'pages.k8s.detail.basic.sessionAffinity': 'セッションアフィニティ',
  'pages.k8s.detail.basic.selector': 'セレクター',
  'pages.k8s.detail.basic.backoffLimit': '最大リトライ回数',
  'pages.k8s.detail.basic.completions': 'Pod完了数',
  'pages.k8s.detail.basic.parallelism': '並列Pod数',
  'pages.k8s.detail.basic.activeDeadline': '最大実行時間（s）',
  'pages.k8s.detail.basic.schedule': 'スケジュール',
  'pages.k8s.detail.basic.startingDeadline': '最大起動遅延時間（s）',
  'pages.k8s.detail.basic.successfulHistory': '成功Jobの保持数',
  'pages.k8s.detail.basic.failedHistory': '失敗Jobの保持数',
  'pages.k8s.detail.basic.podIp': 'Pod IPアドレス',
  'pages.k8s.detail.basic.nodeIp': 'ノードIPアドレス',

  // ---- RBAC ----
  'pages.k8s.detail.rbac.apiGroups': 'APIグループ',
  'pages.k8s.detail.rbac.resources': 'リソース / 非リソースURL',
  'pages.k8s.detail.rbac.verbs': '操作',
  'pages.k8s.detail.rbac.risk': 'リスク',
  'pages.k8s.detail.rbac.rules': '権限ルール',
  'pages.k8s.detail.rbac.roleRef': 'ロール参照',
  'pages.k8s.detail.rbac.subjects': 'サブジェクト',
  'pages.k8s.detail.rbac.refRules': '参照ロールの権限ルール',

  // ---- リソースリストの空状態 / フォールバック ----
  'pages.k8s.detail.view.empty': 'このタイプのリソースはまだありません',
  'pages.k8s.detail.view.emptyNamespaced':
    '名前空間 {namespace} にはこのタイプのリソースがまだありません',
  'pages.k8s.detail.rollback.done': 'ワークロードをロールバックしました',
  'pages.k8s.detail.rollback.current': '現在の変更記録',
  'pages.k8s.detail.rollback.target': 'ターゲットの変更記録',
  'pages.k8s.detail.rollback.selectTarget':
    'ターゲットの変更記録を選択してください',

  // ---- 汎用リソース詳細（Job / CronJob / Service / ストレージ / ネットワークポリシーなど） ----
  'pages.k8s.detail.tab.resourceStatus': 'リソースステータス',
  'pages.k8s.detail.tab.scheduling': 'スケジューリング情報',
  'pages.k8s.detail.tab.health': 'ヘルスチェック',
  'pages.k8s.detail.tab.env': '環境変数',
  'pages.k8s.detail.tab.runs': '実行記録',
  'pages.k8s.detail.tab.claim': 'バインド関係',
  'pages.k8s.detail.tab.persistentVolumeClaims': '永続ボリューム要求',
  'pages.k8s.detail.tab.hpaTarget': 'ターゲットとメトリクス',
  'pages.k8s.detail.tab.networkPolicyRules': 'ルールサマリー',
  'pages.k8s.detail.tab.customResources': 'カスタムリソース',
  'pages.k8s.detail.tab.rbac': 'ルールとバインディング',
  'pages.k8s.detail.job.parallelismHint':
    'Jobの並列数は「YAMLを編集」で調整してください',
  'pages.k8s.detail.pvc.claimPodsTruncated':
    'この名前空間のPodが多いため、先頭の {n} 個のみチェックしました。',
  'pages.k8s.detail.rowsTruncated':
    'オブジェクト数が {n} を超えるため、名前順で先頭の部分のみ取得しており、ここのリストは不完全な可能性があります。',
  'pages.k8s.detail.netpol.noRules': 'ingress / egressルールはまだありません',
  'pages.k8s.detail.noEndpoints': 'エンドポイントはまだありません',
};
