/** システムステータスページと初期パスワード強制変更のヒント（システム管理 → システムステータス） */
export default {
  'app.passwordChangeRequired':
    'このアカウントはまだ初期パスワードを使用しています。他の機能を引き続き利用するには、先にパスワードを変更してください',
  'enum.system.status.component.core': 'プラットフォームサービス（core）',
  'enum.system.status.component.database': 'データベース',
  'enum.system.status.component.event_bus': 'イベントバス',
  'enum.system.status.component.notify': '通知パイプライン',
  'enum.system.status.component.cmdb': 'リソース同期データプレーン',
  'enum.system.status.component.monitor': 'アラート評価エンジン',
  'enum.system.status.component.job': 'ジョブエンジン',
  'enum.system.status.component.job_runner': 'ジョブ実行ノード',
  'enum.system.status.component.k8s': 'コンテナプラットフォームデータプレーン',
  'enum.system.status.component.cicd': '継続的デリバリーエンジン',
  'enum.system.status.component.cicd_runner': '継続的デリバリー実行ノード',
  'enum.system.status.component.ai': 'AIデータプレーン',
  'enum.system.status.componentState.ok': '利用可能',
  'enum.system.status.componentState.down': '利用不可',
  'enum.system.status.componentState.not_configured': '未設定',
  'enum.system.status.componentState.unknown': '不明',
  'enum.system.status.feature.llm':
    '対話モデル（アシスタント、AI要約、エージェント）',
  'enum.system.status.feature.knowledge_embedding':
    'ナレッジベースベクトル検索',
  'enum.system.status.feature.knowledge_rerank': 'ナレッジベース検索のリランク',
  'enum.system.status.featureState.enabled': '有効',
  'enum.system.status.featureState.disabled': '無効',
  'enum.system.status.featureState.unknown': '不明',
  'enum.system.status.reason.unreachable': '接続不可',
  'enum.system.status.reason.disconnected': '接続が切断されています',
  'enum.system.status.reason.no_live_instance': '稼働中のインスタンスがない',
  'enum.system.status.reason.no_worker_instance':
    'バックグラウンドタスク（workerロール）を担うインスタンスがなく、定期タスクと通知が進行しません',
  'enum.system.status.reason.no_runner_registered':
    '実行ノードがまだ登録されていない',
  'enum.system.status.reason.internal_key_missing': '内部通信用キーが未設定',
  'enum.system.status.reason.addr_or_key_missing':
    'サービスアドレスまたはキーが未設定',
  'enum.system.status.reason.url_missing': '接続URLが未設定',
  'enum.system.status.reason.probe_failed': 'プローブ失敗またはタイムアウト',
  'enum.system.status.reason.ai_not_configured': 'AIデータプレーンが未設定',
  'enum.system.status.reason.ai_unreachable': 'AIデータプレーンに接続できない',
  'enum.system.status.reason.model_not_configured': 'モデルが未設定',
  'enum.system.status.reason.api_key_missing': 'モデルのAPIキーが未設定',
  'enum.system.status.reason.pgvector_missing':
    'データベースにpgvector拡張がインストールされていない',
  'enum.system.status.reason.not_configured': '未設定',
  'enum.system.status.schema.ok': '最新',
  'enum.system.status.schema.behind': '未実行のマイグレーションがある',
  'enum.system.status.schema.dirty': 'マイグレーションが途中で失敗した',
  'enum.system.status.schema.ahead': 'データベースがプログラムより新しい',
  'enum.system.status.schema.unknown': '不明',
  'pages.system.status.refresh': '更新',
  'pages.system.status.loadedAt': '{time}に更新',
  'pages.system.status.loadFailed':
    'システムステータスの読み込みに失敗しました',
  'pages.system.status.retry': '再試行',
  'pages.system.status.schema.title': 'バージョン情報',
  'pages.system.status.schema.dbVersion': 'データベーススキーマ',
  'pages.system.status.schema.binaryVersion': 'プログラム内蔵スキーマ',
  'pages.system.status.schema.pending': '未実行のマイグレーション',
  'pages.system.status.schema.hint.behind':
    'データベーススキーマがプログラムより古く、一部の機能でエラーが発生する可能性があります。バックエンドのディレクトリで make migrate を実行してアップグレードしてください。',
  'pages.system.status.schema.hint.dirty':
    '前回のマイグレーションが途中で失敗したため、データベーススキーマが不完全な可能性があります。マイグレーション出力を確認し、問題を解消してから make migrate を再実行してください。',
  'pages.system.status.schema.hint.ahead':
    'データベーススキーマが現在のプログラムより新しい状態です。通常はプログラムのバージョンをダウングレードしたことが原因です。データベースと一致するバージョンへプログラムをアップグレードしてください。',
  'pages.system.status.schema.hint.unknown':
    'データベーススキーマのバージョンを一時的に読み取れません。しばらくしてから再読み込みしてください。',
  'pages.system.status.components.title': '依存関係とデータプレーン',
  'pages.system.status.features.title': 'オプション機能',
  'pages.system.status.column.component': 'コンポーネント',
  'pages.system.status.column.feature': '機能',
  'pages.system.status.column.state': '状態',
  'pages.system.status.column.version': 'バージョン',
  'pages.system.status.column.instances': '稼働中インスタンス',
  'pages.system.status.column.reason': '説明',
};
