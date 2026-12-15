/** CI/CD P2：リリーストレイン / バッチ / ホストデプロイ / フォームマニフェスト */
export default {
  'menu.cicd.release-train-detail': 'リリーストレイン詳細',
  'permission.cicd.release.train': 'リリーストレインの管理',
  'permission.cicd.release.resume': 'バッチリリースの再開',

  'enum.cicd.deployMethod.4': 'フォーム生成マニフェスト',
  'enum.cicd.deployMethod.5': 'ホスト（ジョブテンプレート）',
  'enum.cicd.trainStatus.1': 'ドラフト',
  'enum.cicd.trainStatus.2': '承認待ち',
  'enum.cicd.trainStatus.3': '実行中',
  'enum.cicd.trainStatus.4': 'バッチ間一時停止',
  'enum.cicd.trainStatus.5': '成功',
  'enum.cicd.trainStatus.6': '失敗',
  'enum.cicd.trainStatus.7': 'キャンセル済み',
  'enum.cicd.trainStatus.8': '承認却下',

  // リリース記録タブ / リリース詳細のバッチとトレイン情報
  'pages.cicd.release.tab.releases': 'リリース記録',
  'pages.cicd.release.tab.trains': 'リリーストレイン',
  'pages.cicd.release.column.train': '所属トレイン',
  'pages.cicd.release.action.resume': '次バッチへ',
  'pages.cicd.release.batchWaiting.hint':
    '現在のバッチは完了しました。確認後に次のバッチのターゲットへデプロイします',
  'pages.cicd.release.resume.title': '次のバッチをデプロイしますか？',
  'pages.cicd.release.resume.description':
    '次のバッチのターゲットに同じイメージを適用します。',
  'pages.cicd.release.resume.done': '次バッチを開始しました',

  // リリーストレイン
  'pages.cicd.train.create': 'リリーストレインの作成',
  'pages.cicd.train.edit.title': 'リリーストレインの編集：{title}',
  'pages.cicd.train.loadFailed': 'リリーストレインの読み込みに失敗しました',
  'pages.cicd.train.column.title': 'タイトル',
  'pages.cicd.train.column.batch': 'バッチ番号',
  'pages.cicd.train.column.batches': 'バッチ',
  'pages.cicd.train.column.release': 'リリース',
  'pages.cicd.train.column.error': 'エラー',
  'pages.cicd.train.filter.mine': '自分が開始したもののみ',
  'pages.cicd.train.batchProgress': 'バッチ {current} / {total}',
  'pages.cicd.train.batchNo': 'バッチ {n}',
  'pages.cicd.train.batchApps': '{n} アプリケーション',
  'pages.cicd.train.batchPrefix': 'バッチ',
  'pages.cicd.train.releaseMark': 'トレイン · バッチ {n}',
  'pages.cicd.train.openTrain': 'リリーストレインを表示',
  'pages.cicd.train.openRelease': 'リリースを表示',
  'pages.cicd.train.items': 'リリース項目',
  'pages.cicd.train.items.add': 'アプリケーションを追加',
  'pages.cicd.train.items.required': '少なくとも 1 つの項目',
  'pages.cicd.train.items.duplicateApp':
    '同じアプリケーションは 1 回しか出現できません',
  'pages.cicd.train.items.hint':
    '同じバッチ内は並列、バッチ間は直列に実行します。1 つでも失敗すると以後のバッチは停止します。アプリケーションはその環境にバインド済みである必要があります。',
  'pages.cicd.train.item.pending': '待機中',
  'pages.cicd.train.form.hint':
    'リリーストレインは 1 つの環境にある複数アプリケーションのリリースを 1 回のプレビューと 1 回の承認（環境が承認を要求する場合）にまとめ、バッチごとに実行します。',
  'pages.cicd.train.form.pauseBetween': 'バッチ間一時停止',
  'pages.cicd.train.form.pauseBetween.tooltip':
    '各バッチ完了後に一時停止し、誰かが「次バッチへ」を確認してから実行します',
  'pages.cicd.train.action.preview': 'プレビュー',
  'pages.cicd.train.action.submit': '提出',
  'pages.cicd.train.action.resume': '次バッチへ',
  'pages.cicd.train.action.cancel': 'トレインのキャンセル',
  'pages.cicd.train.action.rollback': 'ロールバック',
  'pages.cicd.train.submit.title': 'このリリーストレインを提出しますか？',
  'pages.cicd.train.submit.description':
    '環境が承認を要求する場合は承認チケットが作成され、承認後に自動で実行を開始します。要求しない場合はすぐバッチ 1 を開始します。',
  'pages.cicd.train.submitted': '提出しました',
  'pages.cicd.train.resume.title': 'バッチ {n} を続行しますか？',
  'pages.cicd.train.resume.description':
    '次のバッチの項目のデプロイを開始します。',
  'pages.cicd.train.resumed': '続行しました',
  'pages.cicd.train.cancel.title': 'このリリーストレインをキャンセルしますか？',
  'pages.cicd.train.cancel.description':
    '進行中のリリースは可能な範囲でキャンセルします。完了済みの項目は自動ロールバックされません。',
  'pages.cicd.train.cancelled': 'キャンセルを要求しました',
  'pages.cicd.train.rollback.title':
    'このリリーストレインをロールバックしますか？',
  'pages.cicd.train.rollback.description':
    'リリース成功した項目に対しバッチ番号の降順でロールバックリリースを 1 件ずつ作成します（それぞれ承認を含む通常のリリースフローで実行されます）。',
  'pages.cicd.train.rollback.done':
    '{n} 件のロールバックリリースを作成しました',
  'pages.cicd.train.rollback.partial':
    '一部の項目はロールバックリリースを作成できませんでした',
  'pages.cicd.train.pendingApproval.hint': '承認後に自動で実行を開始します',
  'pages.cicd.train.paused.hint':
    'バッチ {n} は完了しました。確認後に次のバッチへ進みます',
  'pages.cicd.train.preview.title': 'プレビュー：{title}',
  'pages.cicd.train.preview.approval':
    '環境が承認を要求するため、トレイン全体に 1 件の「{template}」チケットを作成します',
  'pages.cicd.train.preview.summary':
    '全 {items} 項目を {batches} バッチで実行します',

  // ワークベンチ
  'pages.cicd.workbench.trains': 'リリーストレイン',

  // プロジェクト / 環境：マージリクエスト保持、ホストターゲット、バッチ
  'pages.cicd.project.form.retentionDaysMr': 'マージリクエスト実行の保持日数',
  'pages.cicd.project.form.retentionDaysMr.tooltip':
    'マージリクエストでトリガーされた実行の保持日数（デフォルト 30。他の実行は保持期間に従います）',
  'pages.cicd.env.target.kind.k8s': 'Kubernetes',
  'pages.cicd.env.target.kind.host': 'ホスト',
  'pages.cicd.env.target.jobTemplate': 'ジョブテンプレート',
  'pages.cicd.env.target.params.key': 'パラメータ名',
  'pages.cicd.env.target.params.add': 'パラメータマッピングを追加',
  'pages.cicd.env.target.params.hint':
    'テンプレートパラメータ名 → 値。値には変数を使用できます：{vars}',
  'pages.cicd.env.batch': 'バッチデプロイ',
  'pages.cicd.env.batchSize': 'バッチあたりのターゲット数',
  'pages.cicd.env.batchSize.tooltip':
    '複数のデプロイターゲットがある場合に 1 バッチで何件デプロイするか。0 = バッチに分けない',
  'pages.cicd.env.batchPause': 'バッチ間一時停止',
  'pages.cicd.env.batchPause.tooltip':
    '各バッチ完了後に「次バッチへ」の手動確認を待ってから続行します。バッチ分割時のみ有効です',
  'pages.cicd.env.batchTag': 'バッチあたり {n} 件',
  'pages.cicd.env.batchTag.pause': 'バッチあたり {n} 件 · バッチ間一時停止',

  // アプリケーション環境バインド：フォームマニフェスト / ホスト
  'pages.cicd.appEnv.hostUnavailable':
    'ホストアプリケーションで環境にホストターゲットがある場合のみ',
  'pages.cicd.appEnv.host.hint':
    'リリース時は環境のホストターゲットのジョブテンプレートで実行します。イメージ / バージョン / アーティファクトなどはパラメータマッピングで注入されます。',
  'pages.cicd.appEnv.form.hint':
    'リリース時は以下の項目から標準の Deployment + Service マニフェストを生成して apply します（ラベル app=アプリケーション名、イメージ = リリースイメージ）。',
  'pages.cicd.appEnv.form.replicas': 'レプリカ数',
  'pages.cicd.appEnv.form.port': 'Service ポート',
  'pages.cicd.appEnv.form.targetPort': 'コンテナポート',
  'pages.cicd.appEnv.form.targetPort.tooltip': '空欄 = Service ポートと同じ',
  'pages.cicd.appEnv.form.targetPort.same': 'Service ポートと同じ',
  'pages.cicd.appEnv.form.serviceType': 'Service 種別',
  'pages.cicd.appEnv.form.cpu': 'CPU',
  'pages.cicd.appEnv.form.memory': 'メモリ',
  'pages.cicd.appEnv.form.resources.tooltip':
    'requests = limits、K8s の量形式（例：500m / 256Mi）。空欄 = 無制限',
  'pages.cicd.appEnv.form.healthPath': 'ヘルスチェックパス',
  'pages.cicd.appEnv.form.healthPath.tooltip':
    'readiness / liveness プローブの HTTP パス。空欄 = プローブなし',
  'pages.cicd.appEnv.form.env': 'コンテナ環境変数',
  'pages.cicd.appEnv.form.env.tooltip': `値には \${IMAGE} \${VERSION} \${APP} \${ENV} \${PROJECT} \${NAMESPACE} を含められます`,
};
