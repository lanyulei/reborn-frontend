/** コンテナプラットフォーム · ガバナンス（時限付きkubeconfig、点検、ターミナル録画の再生、デバッグコンテナ、ファイル転送、アラートルールテンプレート） */
export default {
  'menu.k8s.inspection': '点検',
  'menu.k8s.kubeconfig': 'アクセス資格情報',
  'permission.k8s.workload.debug': 'デバッグコンテナ',
  'permission.k8s.workload.file': 'ファイル転送',
  'permission.audit.k8s.replay': 'ターミナル録画の再生',
  'permission.k8s.inspection.run': '今すぐ点検',
  'permission.k8s.kubeconfig.issue': 'kubeconfigの発行',
  'pages.k8s.action.debug': 'デバッグコンテナ',
  'pages.k8s.action.debug.title': '{name} でデバッグコンテナを起動しますか？',
  'pages.k8s.action.debug.content':
    'このPodにエフェメラルコンテナを追加して入ります。shellを持たないコンテナのトラブルシュートに使用します。エフェメラルコンテナは単独で削除できず、Podが再作成されるまで残ります。',
  'pages.k8s.action.file': 'ファイル転送',
  'pages.k8s.exec.debug': 'デバッグ',
  'pages.k8s.file.title': 'ファイル転送 · {pod}',
  'pages.k8s.file.hint':
    'コンテナ内にtarが必要です。1回の上限は100 MBで、転送は監査に記録されます（内容は記録されません）。',
  'pages.k8s.file.download': 'ダウンロード',
  'pages.k8s.file.download.path': 'コンテナ内のファイルまたはディレクトリ',
  'pages.k8s.file.download.help':
    '絶対パスを入力してください。ディレクトリはtarにアーカイブされてダウンロードされます',
  'pages.k8s.file.downloaded': 'ダウンロードしました（{size}）',
  'pages.k8s.file.upload': 'アップロード',
  'pages.k8s.file.upload.dir': 'アップロード先ディレクトリ',
  'pages.k8s.file.upload.choose': 'ファイルを選択',
  'pages.k8s.file.uploaded': '{path} にアップロードしました',
  'pages.k8s.file.path.invalid':
    '正規の絶対パスを入力してください（. 、.. 、重複するスラッシュを含まない）',
  'pages.k8s.file.tooLarge': 'ファイルが転送上限の100 MBを超えています',
  'pages.k8s.error.fileTooLarge': 'ファイルが転送サイズの上限を超えています',
  'pages.k8s.error.approvalRequired': 'このクラスタの変更には承認が必要です',
  'pages.k8s.error.kubeTokenLimit':
    '有効なkubeconfigの数が上限に達しています。使用していないものから先に失効してください',
  'pages.k8s.error.inspectionBusy':
    'このクラスタには実行待ちまたは実行中の点検が既にあります',
  'pages.k8s.record.replay': '再生',
  'pages.k8s.record.title': 'ターミナル再生 · {pod}（{user}）',
  'pages.k8s.record.hint':
    'ターミナルの出力のみを録画し、キーボード入力は録画しません。アイドル間隔は圧縮済みで、今回の再生は監査に記録されました。',
  'pages.k8s.record.truncated':
    '出力が録画上限を超えたため、再生は不完全です。出力のみを録画し、キーボード入力は録画しません。',
  'pages.k8s.record.failed': '録画内容を読み込めません',
  'pages.k8s.audit.action.debug': 'デバッグコンテナ',
  'pages.k8s.audit.action.file_upload': 'ファイルのアップロード',
  'pages.k8s.audit.action.file_download': 'ファイルのダウンロード',
  'pages.k8s.audit.action.exec_replay': 'ターミナル録画の再生',
  'pages.k8s.audit.action.kubeconfig_issue': 'kubeconfigの発行',
  'pages.k8s.audit.action.kubeconfig_revoke': 'kubeconfigの失効',
  'pages.k8s.audit.action.inspect': '手動点検',
  'pages.k8s.kubeconfig.issue': 'kubeconfigを発行',
  'pages.k8s.kubeconfig.hint':
    '権限はあなたのプラットフォーム権限と同一です。有効期限切れ、失効、アカウント無効化後に直ちに無効になり、書き込み操作は監査に記録されます。',
  'pages.k8s.kubeconfig.ttl': '有効期間',
  'pages.k8s.kubeconfig.ttl.hours': '{n} 時間',
  'pages.k8s.kubeconfig.ttl.days': '{n} 日',
  'pages.k8s.kubeconfig.note': '用途メモ',
  'pages.k8s.kubeconfig.note.placeholder':
    '任意。例：ローカルから本番問題を調査',
  'pages.k8s.kubeconfig.cluster.placeholder':
    '資格情報を発行するクラスタを選択してください',
  'pages.k8s.kubeconfig.once':
    '内容は今回のみ表示されます。すぐに保存してください。有効期限：{time}。',
  'pages.k8s.kubeconfig.usage':
    '使い方：kubectl --kubeconfig <ファイル> get pods。port-forward / proxy には対応していません。承認が必要なクラスタでは変更できません（スーパー管理者を除く。その変更は緊急変更として監査に記録されます）。',
  'pages.k8s.kubeconfig.saved': '保存しました',
  'pages.k8s.kubeconfig.copied': 'コピーしました',
  'pages.k8s.kubeconfig.copyFailed':
    'コピーに失敗しました。手動で選択してコピーしてください',
  'pages.k8s.kubeconfig.download': 'ダウンロード',
  'pages.k8s.kubeconfig.status': 'ステータス',
  'pages.k8s.kubeconfig.active': '有効',
  'pages.k8s.kubeconfig.revoked': '失効済み',
  'pages.k8s.kubeconfig.expired': '期限切れ',
  'pages.k8s.kubeconfig.createTime': '発行日時',
  'pages.k8s.kubeconfig.expireTime': '有効期限',
  'pages.k8s.kubeconfig.lastUsed': '最終使用',
  'pages.k8s.kubeconfig.neverUsed': '未使用',
  'pages.k8s.kubeconfig.revoke': '失効',
  'pages.k8s.kubeconfig.revoke.title': 'このkubeconfigを失効させますか？',
  'pages.k8s.kubeconfig.revoke.content':
    '失効すると直ちに無効になり、使用中のkubectlは拒否されます。元に戻すことはできません。',
  'pages.k8s.kubeconfig.revoke.done': '失効しました',
  'pages.k8s.kubeconfig.activeOnly': '有効なもののみ表示',
  'pages.k8s.kubeconfig.all': 'すべてのユーザー',
  'pages.k8s.inspection.run': '今すぐ点検',
  'pages.k8s.inspection.run.title': 'クラスタ {name} を今すぐ点検しますか？',
  'pages.k8s.inspection.run.content':
    '点検はクラスタのノード、ワークロード、Pod、TLS証明書をページングして読み取ります。大きなクラスタでは数分かかります。',
  'pages.k8s.inspection.run.started': '点検を開始しました',
  'pages.k8s.inspection.running': '点検を実行中',
  'pages.k8s.inspection.pending':
    'この点検はまだ完了していません。完了すると自動的に結果が表示されます。',
  'pages.k8s.inspection.failed': '点検に失敗しました',
  'pages.k8s.inspection.none': '点検記録はまだありません',
  'pages.k8s.inspection.empty':
    '点検記録はまだありません。システムは毎日1回自動的に点検します。今すぐ点検することもできます。',
  'pages.k8s.inspection.trigger.1': '定時',
  'pages.k8s.inspection.trigger.2': '手動',
  'pages.k8s.inspection.status.1': '実行待ち',
  'pages.k8s.inspection.status.2': '実行中',
  'pages.k8s.inspection.status.3': '完了',
  'pages.k8s.inspection.status.4': '失敗',
  'pages.k8s.inspection.score': 'スコア',
  'pages.k8s.inspection.score.n': '{n} 点',
  'pages.k8s.inspection.severity.critical': '重大',
  'pages.k8s.inspection.severity.warning': '警告',
  'pages.k8s.inspection.severity.info': 'ヒント',
  'pages.k8s.inspection.objects': 'チェック範囲',
  'pages.k8s.inspection.objects.detail':
    '{nodes} ノード · {workloads} ワークロード · {pods} Pod · {certs} 枚の証明書',
  'pages.k8s.inspection.partial':
    'クラスタのオブジェクト数が点検の走査上限を超えたため、結果は不完全です。',
  'pages.k8s.inspection.scoped':
    '上部の統計はクラスタ全体を対象とした数値です。下部には、権限のある名前空間とクラスタレベルの所見のみ表示されます。',
  'pages.k8s.inspection.findings': '所見',
  'pages.k8s.inspection.clean': '問題は見つかりませんでした',
  'pages.k8s.inspection.message': '説明',
  'pages.k8s.inspection.more':
    '{shown} 件を表示、全 {total} 件（各チェック項目の保持は最大500件。残りはデータスコープ外です）',
  'pages.k8s.inspection.check.no_requests': 'リソースリクエスト未設定',
  'pages.k8s.inspection.check.no_requests.desc':
    'コンテナにCPUまたはメモリのリクエストが設定されていません：スケジューラがリソースを予約できず、ノードのリソースが逼迫したときに最初に退避されます。',
  'pages.k8s.inspection.check.no_limits': 'メモリ制限未設定',
  'pages.k8s.inspection.check.no_limits.desc':
    'コンテナにメモリ制限がありません：メモリリークが起きると、同じノード上の他のワークロードを圧迫します。',
  'pages.k8s.inspection.check.image_latest':
    'イメージがlatestを使用またはタグ未指定',
  'pages.k8s.inspection.check.image_latest.desc':
    'イメージタグが固定されていません：Pod再作成時に異なるバージョンを取得する可能性があり、正確なロールバックもできません。',
  'pages.k8s.inspection.check.single_replica': 'レプリカが1つのみ',
  'pages.k8s.inspection.check.single_replica.desc':
    'Deployment / StatefulSetのレプリカが1つのみです：ノード障害やローリングアップデート時にサービスが中断されます。',
  'pages.k8s.inspection.check.no_probe': 'プローブなし',
  'pages.k8s.inspection.check.no_probe.desc':
    'コンテナにReadinessプローブもLivenessプローブもありません：準備ができていないうちにトラフィックを受け取り、固まっても再起動されません。',
  'pages.k8s.inspection.check.cert_expiring':
    'TLS証明書がまもなく期限切れまたは期限切れ済み',
  'pages.k8s.inspection.check.cert_expiring.desc':
    'タイプが kubernetes.io/tls のSecret内の証明書が期限切れになるか、30日以内に期限が切れます。',
  'pages.k8s.inspection.check.pod_restarts': 'Podが頻繁に再起動',
  'pages.k8s.inspection.check.pod_restarts.desc':
    'コンテナの累積再起動回数が10回以上です。',
  'pages.k8s.inspection.check.pvc_pending': 'PVCが長時間Pending',
  'pages.k8s.inspection.check.pvc_pending.desc':
    'PVCが1時間以上Pendingの状態です：通常、一致するストレージクラスがないか容量が不足しています。',
  'pages.k8s.inspection.check.node_unhealthy': 'ノードが不健全',
  'pages.k8s.inspection.check.node_unhealthy.desc':
    'ノードがNotReady、またはメモリ / ディスク / PIDプレッシャーが発生しています。',
  'pages.k8s.inspection.check.version_skew': 'ノードのバージョン乖離',
  'pages.k8s.inspection.check.version_skew.desc':
    'ノードのkubeletバージョンがコントロールプレーンより2つ以上のマイナーバージョン古い、またはコントロールプレーンより新しいです。',
  'pages.k8s.alertLink': 'コンテナプラットフォームで対応するリソースを表示',
};
