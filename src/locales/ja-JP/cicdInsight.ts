/** CI/CD P2：概要指標 / プローブ / 機能フラグ / ドリフト / AI / アーティファクト / 変更マーク */
export default {
  // P2:cicdInsight keys
  'permission.cicd.overview.features': '機能フラグ',
  'permission.cicd.pipeline.generate': 'AI パイプライン生成',
  'permission.cicd.run.explain': 'AI 失敗分析',
  'permission.cicd.run.debug': 'デバッグターミナル',

  'pages.cicd.error.featureDisabled':
    'この機能は管理者によって無効化されています',
  'pages.cicd.error.aiUnavailable': 'AI アシスタントは現在利用できません',
  'pages.cicd.error.debugUnavailable':
    'デバッグターミナルは現在利用できません：ジョブが失敗していない、ワークスペースの期限切れ、またはランナーがオフラインです',

  // 概要：新しい指標
  'pages.cicd.overview.queueWait': 'キュー待ち（1 時間）',
  'pages.cicd.overview.queueWait.tooltip':
    '直近 1 時間に開始したジョブの、キューに入ってから開始までの平均待機時間',
  'pages.cicd.overview.queueWait.p95': 'P95 {text}',
  'pages.cicd.overview.infraRate24h': '24 時間のプラットフォーム失敗率',
  'pages.cicd.overview.infraRate24h.tooltip':
    '直近 24 時間に終了したジョブのうちインフラ系失敗の割合。ジョブ単位で、実行数ではありません',
  'pages.cicd.overview.releaseRate7d': '7 日間のリリース成功率',
  'pages.cicd.overview.releaseRate7d.tooltip':
    '直近 7 日間に終了したリリースのうち成功の割合',
  'pages.cicd.overview.capacityUsed': '容量使用',
  'pages.cicd.overview.capacityUsed.tooltip':
    '実行中のジョブ数 / ランナー総容量',
  'pages.cicd.overview.policyBlocks24h': '24 時間のポリシーブロック',
  'pages.cicd.overview.policyBlocks24h.tooltip':
    '直近 24 時間にポリシーがブロックした回数',

  // プローブ
  'pages.cicd.probe.title': 'プラットフォームプローブ',
  'pages.cicd.probe.help':
    'アプリケーションにバインドしたごく小さいパイプラインを 1 本選び、間隔をおいてその担当者として自動実行し、ユーザーの前にプラットフォームの問題を発見します。結果はここに表示されます。',
  'pages.cicd.probe.enabled': 'プローブを有効化',
  'pages.cicd.probe.pipeline': 'プローブパイプライン',
  'pages.cicd.probe.pipeline.placeholder':
    'パイプラインを検索（有効・アプリケーションバインド済み・非リリースパイプライン）',
  'pages.cicd.probe.interval': '実行間隔（分）',
  'pages.cicd.probe.lastRun': '直近の実行',
  'pages.cicd.probe.noRun': '未実行',
  'pages.cicd.probe.successRate24h': '24 時間の成功率',
  'pages.cicd.probe.saved': 'プローブ設定を保存しました',
  'pages.cicd.probe.featureOff':
    'プローブ機能が無効のため、設定は反映されません',

  // 機能フラグ
  'pages.cicd.features.title': '機能フラグ',
  'pages.cicd.features.help':
    '無効化した機能は入口を隠し関連操作を拒否します。既存データは保持され、再度有効化すると復旧します。',
  'pages.cicd.features.key.kubernetes_executor': 'Kubernetes エグゼキューター',
  'pages.cicd.features.key.policy': 'ポリシーガバナンス',
  'pages.cicd.features.key.debug_terminal': 'デバッグターミナル',
  'pages.cicd.features.key.form_manifest': 'フォーム生成マニフェスト',
  'pages.cicd.features.key.release_train': 'リリーストレイン',
  'pages.cicd.features.key.ai': 'AI アシスタント',
  'pages.cicd.features.key.probe': 'プラットフォームプローブ',
  'pages.cicd.features.confirm.title': '「{name}」を無効化しますか？',
  'pages.cicd.features.confirm.description':
    '無効化すると関連入口は隠され、その機能を使う操作は拒否されます。',
  'pages.cicd.features.saved': '機能フラグを更新しました',
  'pages.cicd.features.noPermission': '「機能フラグ」権限が必要です',

  // パイプラインテンプレート参照 / アップグレード
  'pages.cicd.pipeline.template': 'テンプレート',
  'pages.cicd.pipeline.template.upgrade.available':
    'テンプレート {ref} に新しいリリース済みバージョンがあり、最新へアップグレードできます。',
  'pages.cicd.pipeline.template.upgrade.action': 'テンプレートをアップグレード',
  'pages.cicd.pipeline.template.upgrade.confirm.title':
    'テンプレートの最新バージョンへアップグレードしますか？',
  'pages.cicd.pipeline.template.upgrade.confirm.description':
    '保存済みのテンプレートパラメータで再レンダリングし、現在の定義を上書きします。以前の定義は「バージョン履歴」で確認・復元できます。',
  'pages.cicd.pipeline.template.upgraded':
    'テンプレートの最新バージョンへアップグレードしました',
  'pages.cicd.template.canary': 'カナリア',

  // AI：パイプライン生成
  'pages.cicd.assist.generate': 'アシスタントに生成させる',
  'pages.cicd.assist.generate.title': 'アシスタントにパイプラインを生成させる',
  'pages.cicd.assist.generate.hint':
    '欲しいパイプラインを記述します（何をするか、どうテストするか、どうビルドするか、どこへデプロイするか）。アシスタントが YAML を生成し、コンパイル検証を通ってからあなたが採用を確認します。クレデンシャルと変数値は送信されません。',
  'pages.cicd.assist.generate.description': '要件の記述',
  'pages.cicd.assist.generate.description.placeholder':
    '例：Go サービス。まずユニットテストを実行し、次にイメージをビルドしてレジストリへプッシュ、成功後に dev 環境へデプロイ',
  'pages.cicd.assist.generate.language': '主な言語',
  'pages.cicd.assist.generate.deployEnv': 'デプロイ環境',
  'pages.cicd.assist.generate.run': '生成',
  'pages.cicd.assist.generate.regenerate': '再生成',
  'pages.cicd.assist.generate.apply': '採用',
  'pages.cicd.assist.generate.notes': 'アシスタントの説明',
  'pages.cicd.assist.generate.lintOk': 'コンパイル検証に通過しました',
  'pages.cicd.assist.generate.lintIssues':
    'コンパイル検証を通過していません（{n} 件の問題）。採用後に修正してください',
  'pages.cicd.assist.generate.applied': '定義に反映しました',
  'pages.cicd.assist.generate.drawerHint':
    'アシスタントが生成した定義でパイプラインを作成します',
  'pages.cicd.assist.generate.projectRequired':
    '先にプロジェクトを選択してください',

  // AI：失敗分析
  'pages.cicd.assist.explain': 'アシスタントに分析させる',
  'pages.cicd.assist.explain.title': '失敗分析 #{number}',
  'pages.cicd.assist.explain.loading':
    '失敗したジョブのステップとログ末尾を読み込んでいます…',
  'pages.cicd.assist.explain.conclusion': '結論',
  'pages.cicd.assist.explain.causes': '考えられる原因',
  'pages.cicd.assist.explain.fixes': '修正の提案',
  'pages.cicd.assist.explain.links': '関連リンク',
  'pages.cicd.assist.explain.retry': '再分析',
  'pages.cicd.assist.category.user': 'コード / テスト',
  'pages.cicd.assist.category.config': '定義 / 設定',
  'pages.cicd.assist.category.policy': 'ポリシーブロック',
  'pages.cicd.assist.category.infra': 'プラットフォームの問題',
  'pages.cicd.assist.category.waiting': '待機中',

  // ドリフト
  'pages.cicd.drift.tag': 'ドリフト',
  'pages.cicd.drift.expected': '期待イメージ',
  'pages.cicd.drift.actual': '実際のイメージ',
  'pages.cicd.drift.checkedAt': '検査時刻',
  'pages.cicd.drift.unknown': '取得できません',
  'pages.cicd.drift.check': 'ドリフトを検査',
  'pages.cicd.drift.check.tooltip':
    '各環境に現在リリースされているイメージと、クラスタで実際に動いているイメージを比較します（バックグラウンドでも 10 分ごとに自動スキャンします）',
  'pages.cicd.drift.checked':
    '{n} 個の環境を検査し、{drifted} 個にドリフトがありました',

  // 実行アーティファクト
  'pages.cicd.run.artifacts': 'アーティファクト',
  'pages.cicd.run.artifacts.hint':
    'upload-artifact ステップで生成されます。アーカイブはエンジンが管理し、期限切れ時に自動的にクリーンアップされます。ここにはメタデータのみ表示されます。',
  'pages.cicd.run.artifact.name': '名称',
  'pages.cicd.run.artifact.job': 'ジョブ',
  'pages.cicd.run.artifact.size': 'サイズ',
  'pages.cicd.run.artifact.entries': 'エントリ数',
  'pages.cicd.run.artifact.expire': '有効期限',

  // 監視：変更マーク
  'pages.monitor.alert.changeMark.release': 'リリース',
  'pages.monitor.alert.changeMark.rollback': 'ロールバック',
  'pages.monitor.alert.changeMark.view': '表示',

  // P3 パイプライン側：マトリクスジョブ / サプライチェーン / コメントコマンド / DORA
  'pages.cicd.features.key.matrix': 'マトリクスジョブ',
  'pages.cicd.features.desc.matrix':
    '無効化すると、マトリクスジョブ（strategy.matrix）を含むパイプラインは実行作成時に拒否されます',
  'pages.cicd.features.key.supply_chain': 'サプライチェーン',
  'pages.cicd.features.desc.supply_chain':
    'SBOM、イメージ署名とバージョンの来歴',
  'pages.cicd.features.key.progressive_delivery':
    'カナリア / ブルーグリーンリリース',
  'pages.cicd.features.desc.progressive_delivery':
    'Argo Rollouts を使ったカナリアとブルーグリーンのリリース',
  'pages.cicd.features.key.gitops': 'GitOps デプロイ',
  'pages.cicd.features.desc.gitops':
    '新しいイメージを設定リポジトリへコミットし、Argo CD / Flux が同期します',
  'pages.cicd.features.key.auto_rollback': '自動ロールバック',
  'pages.cicd.features.desc.auto_rollback':
    'リリース失敗時や観察期間中に新しいアラートが出たときに自動でロールバックします',
  'pages.cicd.features.key.mr_command': 'コメントコマンド',
  'pages.cicd.features.desc.mr_command':
    'マージリクエストに /retest、/cancel、/deploy をコメントします',
  'pages.cicd.features.key.dora': 'DORA 指標',
  'pages.cicd.features.desc.dora':
    'デプロイ頻度、変更のリードタイム、変更失敗率、サービス復元時間',
  'pages.cicd.dora.tab.runs': '実行統計',
  'pages.cicd.dora.tab.dora': 'DORA 指標',
  'pages.cicd.dora.allApps': 'すべてのアプリケーション',
  'pages.cicd.dora.featureDisabled':
    'DORA 指標機能が無効です。管理者に「概要 → 機能フラグ」での有効化を依頼してください',
  'pages.cicd.dora.tier.elite': 'エリート',
  'pages.cicd.dora.tier.high': '高',
  'pages.cicd.dora.tier.medium': '中',
  'pages.cicd.dora.tier.low': '低',
  'pages.cicd.dora.tier.none': 'データ不足',
  'pages.cicd.dora.previous': '前期 {value}',
  'pages.cicd.dora.previous.none': '前期のデータなし',
  'pages.cicd.dora.better': '改善',
  'pages.cicd.dora.worse': '悪化',
  'pages.cicd.dora.frequency': 'デプロイ頻度',
  'pages.cicd.dora.frequency.tooltip':
    '成功したデプロイリリース数 ÷ 日数（ロールバックと設定のみのリリースを除く）',
  'pages.cicd.dora.perDay': '{n} 回/日',
  'pages.cicd.dora.deployments': '合計 {n} 回のデプロイ',
  'pages.cicd.dora.leadTime': '変更のリードタイム',
  'pages.cicd.dora.leadTime.tooltip':
    'コミット → リリース成功までの中央値（P50）',
  'pages.cicd.dora.failureRate': '変更失敗率',
  'pages.cicd.dora.failureRate.tooltip':
    '（失敗 + 成功後 24 時間以内にロールバック）÷（成功 + 失敗）',
  'pages.cicd.dora.failureCounts': '失敗 {failed} · ロールバック {rolledBack}',
  'pages.cicd.dora.restore': 'サービス復元時間',
  'pages.cicd.dora.restore.tooltip':
    '失敗 / ロールバックされたデプロイの終了 → 同じアプリケーション同じ環境での次のリリース成功の終了までの中央値（P50）',
  'pages.cicd.dora.note.approx':
    '{n} 件のリリースにコミット時刻がなく、バージョン作成時刻で近似しています。',
  'pages.cicd.dora.note.unrestored':
    '{n} 件の失敗は以後のリリース成功がまだなく、復元時間に含めていません。',
  'pages.cicd.dora.trend.deployments': 'デプロイと失敗',
  'pages.cicd.dora.trend.leadTime': '変更のリードタイム（P50）',
  'pages.cicd.dora.bucket.day': '日別',
  'pages.cicd.dora.bucket.week': '週別',
  'pages.cicd.dora.series.deployments': 'デプロイ',
  'pages.cicd.dora.series.failures': '失敗 / ロールバック',
  'pages.cicd.dora.byApp': 'アプリケーションランキング（デプロイ数上位 20）',
};
