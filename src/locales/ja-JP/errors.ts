/** バックエンドエラーコード（Kratos Status.reason）の共通文言：各ドメインのリクエスト層で個別処理されていないエラーコードは @/services/system/errorReasons がここにフォールバックします。キー：app.reason.<REASON> */
export default {
  'app.reason.AGENT_SKILL_NOT_FOUND': 'スキルが存在しないか、削除されています',
  'app.reason.AGENT_SKILL_NAME_EXISTS': 'スキル名は既に使用されています',
  'app.reason.AGENT_SKILL_INVALID': 'スキルの内容が無効です',
  'app.reason.AGENT_MCP_SERVER_NOT_FOUND':
    'MCP サーバーが存在しないか、削除されています',
  'app.reason.AGENT_MCP_SERVER_NAME_EXISTS':
    'MCP サーバー名は既に使用されています',
  'app.reason.AGENT_MCP_SERVER_INVALID': 'MCP サーバーの設定が無効です',
  'app.reason.AGENT_MCP_TOOL_NOT_FOUND':
    'レビュー対象のツールが同期済みツール一覧にありません。先にツールを同期してください',
  'app.reason.AGENT_MCP_SYNC_FAILED':
    '同期に失敗しました：MCP サーバーに接続できないか、サーバーがエラーを返しました',
  'app.reason.AGENT_NOT_FOUND': 'Agent が存在しないか、削除されています',
  'app.reason.AGENT_NAME_EXISTS': 'Agent 名は既に使用されています',
  'app.reason.AGENT_INVALID': 'Agent またはトリガーの設定が無効です',
  'app.reason.AGENT_TRIGGER_NOT_FOUND': 'トリガーが存在しません',
  'app.reason.AGENT_RUN_NOT_FOUND': '実行履歴が存在しません',
  'app.reason.AGENT_RUN_STATE':
    '実行の現在の状態ではこの操作はできません。更新してから再試行してください',
  'app.reason.AGENT_MEMORY_NOT_FOUND': 'メモリが存在しません',
  'app.reason.AGENT_MEMORY_STATE':
    'このメモリはレビュー待ちの状態ではありません',
  'app.reason.ASSISTANT_DISABLED':
    'AI アシスタントにモデルサービスが設定されていません。管理者に連絡してください',
  'app.reason.ASSISTANT_CONVERSATION_NOT_FOUND': '会話が存在しません',
  'app.reason.ASSISTANT_RUN_BUSY':
    'この会話は返信中です。しばらくしてから再試行してください',
  'app.reason.ASSISTANT_CONFIRMATION_NOT_PENDING':
    'この操作は既に処理済みのため、再確認は不要です',
  'app.reason.ASSISTANT_LLM_UNAVAILABLE':
    'モデルサービスは一時的に利用できません。しばらくしてから再試行してください',
  'app.reason.AI_PLANE_UNAVAILABLE':
    'AI サービスが未デプロイまたは一時的に利用できません。管理者に連絡してください',
  'app.reason.CICD_PROJECT_NOT_FOUND':
    'プロジェクトが存在しないか、データスコープの範囲外です',
  'app.reason.CICD_PROJECT_INVALID': 'プロジェクトの内容が無効です',
  'app.reason.CICD_SCOPE_INVALID': 'データスコープが無効です',
  'app.reason.CICD_ENV_NOT_FOUND': '環境が存在しません',
  'app.reason.CICD_ENV_INVALID': '環境設定が無効です',
  'app.reason.CICD_CREDENTIAL_NOT_FOUND': 'クレデンシャルが存在しません',
  'app.reason.CICD_CREDENTIAL_INVALID': 'クレデンシャルの内容が無効です',
  'app.reason.CICD_SCM_NOT_FOUND': 'コードソースが存在しません',
  'app.reason.CICD_SCM_INVALID': 'コードソースの設定が無効です',
  'app.reason.CICD_REGISTRY_NOT_FOUND': 'イメージレジストリが存在しません',
  'app.reason.CICD_REGISTRY_INVALID': 'イメージレジストリの設定が無効です',
  'app.reason.CICD_RUNNER_NOT_FOUND': 'ランナーが存在しません',
  'app.reason.CICD_RUNNER_INVALID': 'ランナーの設定が無効です',
  'app.reason.CICD_APP_NOT_FOUND': 'アプリケーションが存在しません',
  'app.reason.CICD_APP_INVALID': 'アプリケーションの内容が無効です',
  'app.reason.CICD_APP_ENV_INVALID': 'アプリケーションの環境バインドが無効です',
  'app.reason.CICD_PIPELINE_NOT_FOUND': 'パイプラインが存在しません',
  'app.reason.CICD_PIPELINE_UNAUTHORIZED':
    '呼び出しトークンまたは署名が無効です',
  'app.reason.CICD_RUN_NOT_FOUND': '実行履歴が存在しません',
  'app.reason.CICD_JOB_NOT_FOUND': 'ジョブが存在しません',
  'app.reason.CICD_VERSION_NOT_FOUND': 'バージョンが存在しません',
  'app.reason.CICD_RELEASE_NOT_FOUND': 'リリースが存在しません',
  'app.reason.CICD_WEBHOOK_UNAUTHORIZED': 'Webhook 署名が無効です',
  'app.reason.CICD_WEBHOOK_INVALID': 'Webhook の内容を解析できません',
  'app.reason.CICD_POLICY_NOT_FOUND': 'ポリシーが存在しません',
  'app.reason.CICD_POLICY_INVALID': 'ポリシーの内容が無効です',
  'app.reason.CICD_POLICY_BLOCKED': 'リクエストがポリシーにブロックされました',
  'app.reason.CICD_EXEMPTION_NOT_FOUND': '免除が存在しません',
  'app.reason.CICD_EXEMPTION_INVALID': '免除の内容が無効です',
  'app.reason.CICD_TRAIN_NOT_FOUND': 'リリーストレインが存在しません',
  'app.reason.CICD_TRAIN_INVALID': 'リリーストレインの内容が無効です',
  'app.reason.CICD_TRAIN_STATE':
    'リリーストレインの現在の状態ではこの操作はできません。更新してから再試行してください',
  'app.reason.CICD_FORK_NOT_FOUND':
    'フォークマージリクエストの承認記録が存在しません',
  'app.reason.CICD_FORK_DECIDED':
    'このフォークマージリクエストは既に処理済みです',
  'app.reason.CICD_TEMPLATE_NOT_FOUND': 'テンプレートバージョンが存在しません',
  'app.reason.CICD_TEMPLATE_INVALID': 'テンプレートの内容が無効です',
  'app.reason.CICD_TEMPLATE_STATE':
    'テンプレートバージョンの現在の状態ではこの操作はできません',
  'app.reason.CICD_ARTIFACT_NOT_FOUND': 'アーティファクトが存在しません',
  'app.reason.CICD_DEBUG_TICKET_INVALID':
    'デバッグターミナルのチケットが無効、使用済みまたは期限切れです。開き直してください',
  'app.reason.CICD_GITOPS_INVALID':
    'GitOps の設定が無効、または構成ファイルを設定どおりに変更できません',
  'app.reason.CICD_GITOPS_CONFLICT':
    '構成ファイルが他の人によって頻繁に変更されています。しばらくしてから再試行してください',
  'app.reason.CICD_GITOPS_FILE_NOT_FOUND':
    '構成ファイルまたは対象ブランチが存在しません',
  'app.reason.CMDB_MODEL_NOT_FOUND': 'リソースタイプが存在しません',
  'app.reason.CMDB_MODEL_CODE_EXISTS':
    'リソースタイプのコードは既に使用されています',
  'app.reason.CMDB_MODEL_IN_USE':
    'このリソースタイプにはまだリソースまたは関係定義があるため削除できません',
  'app.reason.CMDB_FIELD_NOT_FOUND': 'フィールドが存在しません',
  'app.reason.CMDB_FIELD_CODE_EXISTS':
    'フィールドコードはこのタイプ内で既に使用されています',
  'app.reason.CMDB_FIELD_INVALID': 'フィールド定義が無効です',
  'app.reason.CMDB_RELATION_TYPE_NOT_FOUND': '関係タイプが存在しません',
  'app.reason.CMDB_RELATION_TYPE_CODE_EXISTS':
    '関係タイプのコードは既に使用されています',
  'app.reason.CMDB_RELATION_TYPE_IN_USE':
    'この関係タイプにはまだ関係があるため削除できません',
  'app.reason.CMDB_CI_NOT_FOUND': 'リソースが存在しません',
  'app.reason.CMDB_CI_INVALID':
    'リソースの属性がフィールド定義に一致していません',
  'app.reason.CMDB_CI_DUPLICATE':
    'リソース名または一意キーが同タイプの他のリソースと重複しています',
  'app.reason.CMDB_CI_VERSION_CONFLICT':
    'このリソースは他の人によって変更されました。更新してから再試行してください',
  'app.reason.CMDB_CI_TRANSITION_INVALID':
    'この状態への変更は許可されていません',
  'app.reason.CMDB_CI_IN_USE': 'リソースにはまだ関係があるため削除できません',
  'app.reason.CMDB_RELATION_NOT_ALLOWED':
    'この関係タイプではこの 2 種類のリソースは接続できません',
  'app.reason.CMDB_RELATION_EXISTS': '関係は既に存在します',
  'app.reason.CMDB_RELATION_NOT_FOUND': '関係が存在しません',
  'app.reason.CMDB_RELATION_CARDINALITY':
    'この関係タイプが許可する関連数を超えています',
  'app.reason.CMDB_VIEW_INVALID': '詳細レイアウトの設定が無効です',
  'app.reason.CMDB_SCOPE_FORBIDDEN':
    'このリソースのタイプまたは環境がデータスコープの範囲外です',
  'app.reason.CMDB_SOURCE_NOT_FOUND': '採集ソースが存在しません',
  'app.reason.CMDB_SOURCE_NAME_EXISTS': '採集ソース名は既に使用されています',
  'app.reason.CMDB_SOURCE_INVALID': '採集ソースの設定が無効です',
  'app.reason.CMDB_SOURCE_VERSION_CONFLICT':
    '採集ソースは他の人によって変更されました。更新してから再試行してください',
  'app.reason.CMDB_SYNC_BUSY':
    'この採集ソースには待機中または実行中の同期タスクが既にあります',
  'app.reason.CMDB_SECRET_UNAVAILABLE':
    '暗号化マスターキーが未設定のため、採集ソースのクレデンシャルを保存できません',
  'app.reason.CMDB_GROUP_NOT_FOUND': 'モデルグループが存在しません',
  'app.reason.CMDB_GROUP_CODE_EXISTS':
    'モデルグループのコードは既に使用されています',
  'app.reason.CMDB_GROUP_IN_USE':
    '内蔵グループ、またはまだモデルを含むグループは削除できません',
  'app.reason.CMDB_UNIQUE_RULE_NOT_FOUND': '一意ルールが存在しません',
  'app.reason.CMDB_UNIQUE_RULE_INVALID': '一意ルールが無効です',
  'app.reason.CMDB_UNIQUE_RULE_EXISTS':
    'ルール名またはフィールドの組み合わせが既存のルールと重複しています',
  'app.reason.CMDB_UNIQUE_RULE_CONFLICT':
    '既存のリソースがこのルールの下で重複しています。先にデータを整理してください',
  'app.reason.CMDB_FIELD_IN_USE':
    'フィールドが一意ルールに参照されているため、廃止や機密扱いへの変更はできません',
  'app.reason.CMDB_UNIQUE_RULE_BUSY':
    'このタイプには書き込み中のリソース（同期中など）があります。しばらくしてから再試行してください',
  'app.reason.FILE_NOT_FOUND': 'ファイルが存在しないか、削除されています',
  'app.reason.FILE_TYPE_NOT_ALLOWED':
    'このファイルタイプはサポートされていません',
  'app.reason.FILE_FORBIDDEN': 'このファイルへのアクセス権がありません',
  'app.reason.FILE_NAME_INVALID': 'ファイル名が無効です',
  'app.reason.FILE_QUOTA_EXCEEDED':
    '未送信の一時ファイルが多すぎます。先に送信するか、しばらくしてから再試行してください',
  'app.reason.JOB_CREDENTIAL_NOT_FOUND': 'クレデンシャルが存在しません',
  'app.reason.JOB_CREDENTIAL_NAME_EXISTS':
    'クレデンシャル名は既に使用されています',
  'app.reason.JOB_CREDENTIAL_INVALID': 'クレデンシャルの内容が無効です',
  'app.reason.JOB_CREDENTIAL_FORBIDDEN':
    'このクレデンシャルの利用を許可されたロールの範囲にあなたはいません',
  'app.reason.JOB_PROJECT_NOT_FOUND': 'プロジェクトが存在しません',
  'app.reason.JOB_PROJECT_NAME_EXISTS': 'プロジェクト名は既に使用されています',
  'app.reason.JOB_PROJECT_INVALID': 'プロジェクトの設定が無効です',
  'app.reason.JOB_TEMPLATE_NOT_FOUND': 'ジョブテンプレートが存在しません',
  'app.reason.JOB_TEMPLATE_NAME_EXISTS':
    'ジョブテンプレート名は既に使用されています',
  'app.reason.JOB_TEMPLATE_INVALID': 'ジョブテンプレートの設定が無効です',
  'app.reason.JOB_TARGET_INVALID': '対象ホストが無効です',
  'app.reason.JOB_PARAMS_INVALID': '実行パラメータが無効です',
  'app.reason.JOB_EXECUTION_NOT_FOUND': '実行履歴が存在しません',
  'app.reason.JOB_ADHOC_INVALID': 'クイック実行の内容が無効です',
  'app.reason.JOB_RUNNER_NOT_FOUND': 'ランナーが存在しません',
  'app.reason.JOB_RUNNER_NAME_EXISTS': 'ランナー名は既に使用されています',
  'app.reason.JOB_RUNNER_INVALID': 'ランナーの設定が無効です',
  'app.reason.JOB_SCRIPT_NOT_FOUND': 'スクリプトが存在しません',
  'app.reason.JOB_SCRIPT_NAME_EXISTS': 'スクリプト名は既に使用されています',
  'app.reason.JOB_SCRIPT_INVALID': 'スクリプトの内容が無効です',
  'app.reason.JOB_RISK_RULE_NOT_FOUND': '危険コマンドルールが存在しません',
  'app.reason.JOB_RISK_RULE_NAME_EXISTS':
    '危険コマンドルール名は既に使用されています',
  'app.reason.JOB_RISK_RULE_INVALID': '危険コマンドルールが無効です',
  'app.reason.JOB_POLICY_INVALID': 'グローバルポリシーが無効です',
  'app.reason.JOB_SCHEDULE_NOT_FOUND': '定期ジョブが存在しません',
  'app.reason.JOB_SCHEDULE_NAME_EXISTS': '定期ジョブ名は既に使用されています',
  'app.reason.JOB_TRIGGER_NOT_FOUND': 'トリガーが存在しません',
  'app.reason.JOB_TRIGGER_NAME_EXISTS': 'トリガー名は既に使用されています',
  'app.reason.JOB_TRIGGER_UNAUTHORIZED': '呼び出しトークンまたは署名が無効です',
  'app.reason.JOB_TRIGGER_DISABLED': 'トリガーは無効化されています',
  'app.reason.K8S_CLUSTER_INVALID': 'クラスターの設定が無効です',
  'app.reason.K8S_SCOPE_INVALID': 'データスコープが無効です',
  'app.reason.K8S_AUDIT_NOT_FOUND': '監査記録が存在しません',
  'app.reason.K8S_TIME_RANGE_INVALID':
    '検索の時間範囲が無効です：期間は 90 日を超えられず、開始時刻は終了時刻より前である必要があります',
  'app.reason.K8S_TICKET_INVALID':
    'ターミナルチケットが無効または期限切れです。ターミナルを開き直してください',
  'app.reason.K8S_INVALID_ARGUMENT': 'リクエストパラメータが無効です',
  'app.reason.K8S_NOT_FOUND': 'リソースオブジェクトが存在しません',
  'app.reason.K8S_UNSUPPORTED': 'このリソースはこの操作をサポートしていません',
  'app.reason.K8S_UPSTREAM_ERROR': 'クラスターがエラーを返しました',
  'app.reason.K8S_HELM_REPO_INVALID': 'Helm リポジトリの設定が無効です',
  'app.reason.K8S_CHANGE_NOT_FOUND':
    '変更申請が存在しないか、閲覧する権限がありません',
  'app.reason.K8S_CHANGE_INVALID': '申請の内容が無効です',
  'app.reason.K8S_CHANGE_STATE': '変更申請の現在の状態ではこの操作はできません',
  'app.reason.K8S_CHANGE_BYPASS_FORBIDDEN':
    'このクラスターの変更には承認が必要で、緊急変更（承認省略）の権限があなたにはありません',
  'app.reason.K8S_CHANGE_TEMPLATE_UNAVAILABLE':
    '承認に使うチケットテンプレートが利用できません',
  'app.reason.K8S_CHANGE_REQUEST_DISABLED':
    'セルフサービス申請はまだ開放されていません',
  'app.reason.K8S_KUBE_TOKEN_NOT_FOUND': 'アクセストークンが存在しません',
  'app.reason.K8S_KUBE_TOKEN_INVALID': 'アクセストークンのパラメータが無効です',
  'app.reason.K8S_INSPECTION_NOT_FOUND': '点検記録が存在しません',
  'app.reason.K8S_EXEC_RECORD_NOT_FOUND':
    'ターミナルセッションが存在しないか、録画がありません',
  'app.reason.K8S_FILE_INVALID': 'ファイル転送のパラメータが無効です',
  'app.reason.K8S_APPROVAL_REQUIRED':
    'このクラスターの変更には承認が必要なため、直接書き込めません',
  'app.reason.K8S_SHELL_IMAGE_PULL':
    'クラスターターミナルの起動に失敗しました：クラスターがツールイメージを取得できません',
  'app.reason.K8S_SHELL_START_FAILED':
    'クラスターターミナルの起動に失敗しました：ツールのポッドを作成または起動できませんでした',
  'app.reason.K8S_SHELL_PLATFORM_UNREACHABLE':
    'クラスターターミナルの起動に失敗しました：ツールコンテナがプラットフォームのアクセスアドレスに接続できません',
  'app.reason.KNOWLEDGE_SPACE_NOT_FOUND':
    'ナレッジスペースが存在しないか、閲覧する権限がありません',
  'app.reason.KNOWLEDGE_SPACE_CODE_EXISTS':
    'スペースのコードは既に使用されています',
  'app.reason.KNOWLEDGE_SPACE_NOT_EMPTY':
    'スペースにはまだドキュメントがあるため削除できません',
  'app.reason.KNOWLEDGE_DOCUMENT_NOT_FOUND':
    'ドキュメントが存在しないか、閲覧する権限がありません',
  'app.reason.KNOWLEDGE_SLUG_EXISTS':
    'この識別子はこのスペース内で既に使用されています',
  'app.reason.KNOWLEDGE_FORBIDDEN':
    'このスペースまたはドキュメントに必要な権限がありません',
  'app.reason.KNOWLEDGE_INVALID_STATE':
    'ドキュメントの現在の状態ではこの操作はできません',
  'app.reason.KNOWLEDGE_SECRET_DETECTED':
    '本文にシークレットまたはパスワードと思われる内容が検出されたため、保存を拒否しました',
  'app.reason.KNOWLEDGE_VERSION_NOT_FOUND': 'バージョンが存在しません',
  'app.reason.KNOWLEDGE_LINK_EXISTS': '関連は既に存在します',
  'app.reason.KNOWLEDGE_LINK_NOT_FOUND': '関連が存在しません',
  'app.reason.KNOWLEDGE_INGEST_NOT_FOUND': 'インポートタスクが存在しません',
  'app.reason.KNOWLEDGE_INGEST_UNSUPPORTED':
    'このファイルタイプはインポートできません',
  'app.reason.KNOWLEDGE_SEARCH_LOG_NOT_FOUND': '検索記録が存在しません',
  'app.reason.KNOWLEDGE_CONTENT_TOO_LARGE': '本文が長さの上限を超えています',
  'app.reason.KNOWLEDGE_ACL_INVALID': '権限設定が無効です',
  'app.reason.KNOWLEDGE_INVALID': '内容が無効です',
  'app.reason.KNOWLEDGE_DOCUMENT_CONFLICT':
    'ドキュメントは他の人によって変更されました。更新してから再試行してください',
  'app.reason.NOTIFY_CHANNEL_NOT_FOUND': '通知チャネルが存在しません',
  'app.reason.NOTIFY_CHANNEL_NAME_EXISTS': 'チャネル名は既に使用されています',
  'app.reason.NOTIFY_CHANNEL_CONFIG_INVALID': 'チャネルの設定が無効です',
  'app.reason.NOTIFY_SECRET_UNAVAILABLE':
    '暗号化マスターキーが未設定のため、チャネルのクレデンシャルを保存できません',
  'app.reason.NOTIFY_TEMPLATE_NOT_FOUND': '通知テンプレートが存在しません',
  'app.reason.NOTIFY_TEMPLATE_SPEC_EXISTS':
    'このイベントタイプとチャネルタイプのテンプレートは既に存在します',
  'app.reason.NOTIFY_TEMPLATE_INVALID': 'テンプレートが無効です',
  'app.reason.NOTIFY_ROUTE_NOT_FOUND': '通知ルーティングが存在しません',
  'app.reason.NOTIFY_ROUTE_INVALID': 'ルーティングの設定が無効です',
  'app.reason.NOTIFY_SILENCE_NOT_FOUND': 'サイレンスルールが存在しません',
  'app.reason.NOTIFY_SILENCE_INVALID': 'サイレンスルールが無効です',
  'app.reason.NOTIFY_SUBSCRIPTION_NOT_FOUND':
    'サブスクリプションが存在しません',
  'app.reason.NOTIFY_SUBSCRIPTION_INVALID':
    'サブスクリプションの設定が無効です',
  'app.reason.NOTIFY_SUBSCRIPTION_FORBIDDEN':
    '自分のサブスクリプションのみ管理できます',
  'app.reason.NOTIFY_PRODUCER_NOT_FOUND': 'プロデューサーが存在しません',
  'app.reason.NOTIFY_PRODUCER_NAME_EXISTS':
    'プロデューサー名は既に使用されています',
  'app.reason.NOTIFY_PRODUCER_INVALID': 'プロデューサーの設定が無効です',
  'app.reason.NOTIFY_DLQ_NOT_FOUND': 'デッドレターが存在しません',
  'app.reason.NOTIFY_DLQ_INVALID_STATE':
    'このデッドレターは既にリプレイキューに入っているか、リプレイが完了しています',
  'app.reason.NOTIFY_CHANNEL_DISABLED': 'チャネルは無効化されています',
  'app.reason.NOTIFY_EVENT_INVALID': 'イベントの内容が無効です',
  'app.reason.NOTIFY_CHANNEL_IN_USE':
    'チャネルはまだ通知ルーティングに参照されているため、先にルーティングから外してください',
  'app.reason.NOTIFY_BIZ_FORBIDDEN':
    'このビジネスラインはあなたが管理できる範囲外です',
  'app.reason.NOTIFY_BIZ_REQUIRED':
    '先にビジネスラインを選択してから検索してください',
  'app.reason.NOTIFY_TIME_RANGE_INVALID': '検索の期間は 90 日を超えられません',
  'app.reason.NOTIFY_EVENT_NOT_FOUND':
    'イベントが存在しないか、保持期間に従って削除されました',
  'app.reason.NOTIFY_DISPATCH_NOT_FOUND': '送信タスクが存在しません',
  'app.reason.ONCALL_GROUP_NOT_FOUND': 'オンコールグループが存在しません',
  'app.reason.ONCALL_GROUP_NAME_EXISTS': 'グループ名は既に使用されています',
  'app.reason.ONCALL_GROUP_IN_USE':
    'グループにはまだスケジュールがあるため削除できません',
  'app.reason.ONCALL_FORBIDDEN': 'グループ管理者権限が必要です',
  'app.reason.ONCALL_MEMBER_INVALID': 'メンバーが無効です',
  'app.reason.ONCALL_MEMBER_NOT_FOUND': 'メンバーがグループ内にいません',
  'app.reason.ONCALL_MEMBER_IN_USE':
    'メンバーがまだスケジュールのローテーション名簿にいるため外せません',
  'app.reason.ONCALL_LAST_ADMIN':
    'グループには少なくとも 1 名の管理者が必要です',
  'app.reason.ONCALL_SCHEDULE_NOT_FOUND': 'スケジュールが存在しません',
  'app.reason.ONCALL_SCHEDULE_NAME_EXISTS':
    'スケジュール名はこのグループ内で既に使用されています',
  'app.reason.ONCALL_SCHEDULE_INVALID': 'スケジュールの設定が無効です',
  'app.reason.ONCALL_SHIFT_NOT_FOUND': 'シフトが存在しません',
  'app.reason.ONCALL_OVERRIDE_INVALID': '代行リクエストが無効です',
  'app.reason.ONCALL_SHIFT_CONFLICT':
    'シフトは他の人によって変更されました。更新してから再試行してください',
  'app.reason.ONCALL_SHARE_LINK_NOT_FOUND':
    '公開リンクが存在しないか、期限切れまたは失効しています',
  'app.reason.ONCALL_SHARE_LINK_INVALID': '公開リンクのパラメータが無効です',
  'app.reason.ONCALL_TIME_RANGE_INVALID':
    '検索の時間範囲が無効か、上限を超えています',
  'app.reason.ONCALL_GROUP_INVALID': 'グループのパラメータが無効です',
  'app.reason.ONCALL_SECRET_UNAVAILABLE':
    '暗号化マスターキーが未設定のため、公開リンクを保存または閲覧できません',
  'app.reason.PLUGIN_BUNDLE_NOT_FOUND': 'プラグインバンドルが存在しません',
  'app.reason.PLUGIN_BUNDLE_NAME_EXISTS':
    'プラグインバンドル名は既に使用されています',
  'app.reason.PLUGIN_ITEM_NAME_EXISTS':
    'プラグイン名は既に別のプラグインバンドルで使用されています',
  'app.reason.PLUGIN_BUNDLE_INVALID': 'プラグインバンドルが無効です',
  'app.reason.PLUGIN_BUNDLE_IN_USE':
    'プラグインはまだ業務データに参照されているため、削除や取り外しはできません',
  'app.reason.PLUGIN_BUNDLE_DISABLED':
    'プラグインバンドルは無効化されています。先に有効化してください',
  'app.reason.PLUGIN_DISCOVERY_NOT_FOUND':
    'このファイルを報告したオンラインのインスタンスはありません',
  'app.reason.PLUGIN_BUNDLE_DIGEST_EXISTS':
    'この実行可能ファイルは既に別のプラグインバンドルに登録されています',
  'app.reason.USER_NOT_FOUND': 'ユーザーが存在しません',
  'app.reason.USER_EXISTS': 'ユーザー名は既に使用されています',
  'app.reason.USER_EMAIL_EXISTS': 'メールアドレスは既に使用されています',
  'app.reason.USER_PHONE_EXISTS': '電話番号は既に使用されています',
  'app.reason.ROLE_NOT_FOUND': 'ロールが存在しません',
  'app.reason.ROLE_CODE_EXISTS': 'ロールのコードは既に使用されています',
  'app.reason.INVALID_CREDENTIALS':
    'ユーザー名またはパスワードが正しくありません',
  'app.reason.ACCOUNT_DISABLED':
    'アカウントは無効化されています。管理者に連絡してください',
  'app.reason.PERMISSION_DENIED': 'この操作を実行する権限がありません',
  'app.reason.OPERATION_INVALID': '付与対象に未登録の API が含まれています',
  'app.reason.GRANT_INVALID':
    '付与対象に未登録のメニューまたはページ要素が含まれています',
  'app.reason.USER_SELF_OPERATION':
    '現在サインインしているアカウントに対してこの操作はできません',
  'app.reason.ROLE_BUILTIN_PROTECTED': '内蔵ロールは削除できません',
  'app.reason.DEPT_NOT_FOUND': '部署が存在しません',
  'app.reason.DEPT_NAME_EXISTS': '同じ上位部署の下に同名の部署が既にあります',
  'app.reason.DEPT_CODE_EXISTS': '部署のコードは既に使用されています',
  'app.reason.DEPT_HAS_CHILDREN':
    '部署にはまだ下位部署があるため削除できません',
  'app.reason.DEPT_HAS_MEMBERS': '部署にはまだメンバーがいるため削除できません',
  'app.reason.DEPT_MOVE_INVALID':
    '部署を自身またはその下位部署の下へ移動することはできません',
  'app.reason.DEPT_DEPTH_EXCEEDED': '部署の階層が上限を超えています',
  'app.reason.DEPT_LIMIT_EXCEEDED': '部署数が上限を超えています',
  'app.reason.IMAGE_TYPE_INVALID': 'この画像形式はサポートされていません',
  'app.reason.PASSWORD_MISMATCH': '現在のパスワードが正しくありません',
  'app.reason.ROLE_GRANT_CONFLICT':
    'ロールの付与は他の人によって変更されました。更新してから再試行してください',
  'app.reason.IDENTITY_PROVIDER_NOT_FOUND':
    'サインイン方式が存在しないか、有効化されていません',
  'app.reason.IDENTITY_PROVIDER_CODE_EXISTS':
    'サインイン方式のコードは既に使用されています',
  'app.reason.IDENTITY_PROVIDER_INVALID': 'サインイン方式の設定が無効です',
  'app.reason.EXTERNAL_AUTH_FAILED':
    '外部サインインが完了しませんでした。再試行してください',
  'app.reason.EXTERNAL_ACCOUNT_UNBOUND':
    'この外部アカウントはまだプラットフォームアカウントに連携されていません',
  'app.reason.EXTERNAL_IDENTITY_BOUND':
    '連携の競合：この外部アカウントは既に他のユーザーに連携されているか、あなたは既にこのサインイン方式の別アカウントを連携しています',
  'app.reason.TICKET_CATEGORY_NOT_FOUND': 'チケットカテゴリが存在しません',
  'app.reason.TICKET_CATEGORY_NAME_EXISTS': 'カテゴリ名は既に使用されています',
  'app.reason.TICKET_CATEGORY_IN_USE':
    'カテゴリにはまだテンプレートがあるため削除できません',
  'app.reason.TICKET_TEMPLATE_NOT_FOUND': 'チケットテンプレートが存在しません',
  'app.reason.TICKET_TEMPLATE_NAME_EXISTS':
    'テンプレート名は既に使用されています',
  'app.reason.TICKET_TEMPLATE_INVALID': 'テンプレートのフォーム定義が無効です',
  'app.reason.TICKET_TEMPLATE_UNAVAILABLE':
    'テンプレートは無効化されているため、チケットを起案できません',
  'app.reason.TICKET_NOT_FOUND': 'チケットが存在しません',
  'app.reason.TICKET_FORBIDDEN': 'このチケットを閲覧する権限がありません',
  'app.reason.TICKET_FORM_INVALID': 'フォームの内容が検証を通過しませんでした',
  'app.reason.TICKET_LIMIT_EXCEEDED': '数量が上限に達しました',
  'app.reason.TICKET_COMMENT_RATE_LIMITED':
    'コメントの投稿が頻繁すぎます。しばらくしてから再試行してください',
  'app.reason.TICKET_RATING_UNAVAILABLE':
    '現在は評価できません：起案者のみがチケット完了後に 1 回評価できます',
  'app.reason.TICKET_FORM_LOCKED': '現在フォームを変更できません',
  'app.reason.TICKET_CATEGORY_BUILTIN': '内蔵チケットカテゴリは削除できません',
  'app.reason.TICKET_TEMPLATE_BUILTIN':
    '内蔵チケットテンプレートは削除できませんが、無効化はできます',
  'app.reason.WORKFLOW_DEFINITION_NOT_FOUND':
    'ワークフローまたはそのバージョンが存在しません',
  'app.reason.WORKFLOW_DEFINITION_KEY_EXISTS':
    'ワークフローのキーは既に使用されています',
  'app.reason.WORKFLOW_DEFINITION_INVALID':
    'ワークフロー定義が検証を通過しませんでした',
  'app.reason.WORKFLOW_DEFINITION_UNAVAILABLE':
    'ワークフローは未公開または無効化されているため、開始できません',
  'app.reason.WORKFLOW_DEFINITION_CONFLICT':
    'ワークフロー定義は他の人によって変更されました。更新してから再試行してください',
  'app.reason.WORKFLOW_DEFINITION_IN_USE':
    'ワークフローにはまだ実行中のインスタンスがあるため削除できません',
  'app.reason.WORKFLOW_INSTANCE_NOT_FOUND':
    'ワークフローインスタンスが存在しません',
  'app.reason.WORKFLOW_INSTANCE_NOT_RUNNING':
    'ワークフローインスタンスは終了しているため、操作できません',
  'app.reason.WORKFLOW_INSTANCE_FORBIDDEN':
    'このワークフローインスタンスを閲覧または操作する権限がありません',
  'app.reason.WORKFLOW_INSTANCE_LIMIT':
    'ワークフローインスタンスのタスク数または 1 回の進行ステップ数が上限を超えました。ワークフローにループがないか確認してください',
  'app.reason.WORKFLOW_BUSINESS_DUPLICATE':
    'この業務オブジェクトでは既にワークフローが開始されています',
  'app.reason.WORKFLOW_VARIABLES_INVALID': 'ワークフロー変数が無効です',
  'app.reason.WORKFLOW_TASK_NOT_FOUND': 'タスクが存在しません',
  'app.reason.WORKFLOW_TASK_NOT_PENDING':
    'タスクは既に処理済みか、まだあなたの番ではありません',
  'app.reason.WORKFLOW_TASK_NOT_ASSIGNEE': 'このタスクの処理者ではありません',
  'app.reason.WORKFLOW_TASK_TARGET_INVALID':
    '転送先または差し戻しノードが無効です',
  'app.reason.WORKFLOW_SIGNAL_NOT_AWAITED':
    'ワークフローインスタンスにこのシグナルを待っているノードはありません',
  'app.reason.WORKFLOW_JOB_NOT_FOUND': 'ジョブが存在しないか、完了しています',
  'app.reason.WORKFLOW_DELEGATION_NOT_FOUND': '代理設定が存在しません',
  'app.reason.WORKFLOW_DELEGATION_INVALID': '代理設定が無効です',
  'app.reason.WORKFLOW_CALENDAR_INVALID': '営業日カレンダーの設定が無効です',
  'app.reason.WORKFLOW_WEBHOOK_NOT_FOUND':
    'Webhook エンドポイントが存在しません',
  'app.reason.WORKFLOW_WEBHOOK_NAME_EXISTS':
    'Webhook エンドポイント名は既に使用されています',
  'app.reason.WORKFLOW_WEBHOOK_INVALID':
    'Webhook エンドポイントの設定が無効です',
  'app.reason.WORKFLOW_WEBHOOK_IN_USE':
    'Webhook エンドポイントはまだ公開済みワークフローに参照されています',
  'app.reason.WORKFLOW_SECRET_UNAVAILABLE':
    '暗号化マスターキーが未設定のため、署名キーを保存できません',
  'app.reason.WORKFLOW_SUBPROCESS_UNAVAILABLE':
    'サブワークフローを開始できません：未公開、無効化、またはネストが深すぎます',
  'app.reason.WORKFLOW_CLIENT_NOT_FOUND': '連携クレデンシャルが存在しません',
  'app.reason.WORKFLOW_CLIENT_NAME_EXISTS':
    '連携クレデンシャル名は既に使用されています',
  'app.reason.WORKFLOW_CLIENT_INVALID': '連携クレデンシャルの設定が無効です',
  'app.reason.WORKFLOW_CLIENT_UNAUTHORIZED':
    'トークンがない、無効、またはクレデンシャルが無効化されています',
  'app.reason.WORKFLOW_CLIENT_FORBIDDEN':
    'このクレデンシャルにはこのワークフローを開始する権限がないか、そのユーザーは既に利用できません',
  'app.reason.WORKFLOW_GRAPH_TOO_LARGE':
    'ワークフロー図がサイズの上限を超えています',
  'app.reason.WORKFLOW_NO_ASSIGNEE': 'ユーザータスクの処理者が見つかりません',
  'app.reason.WORKFLOW_DEFINITION_BUILTIN':
    '内蔵ワークフローは削除できませんが、無効化はできます',
  'app.reason.VALIDATOR': 'リクエストパラメータが無効です',
  'app.reason.CODEC': 'リクエストの内容を解析できません',
  'app.reason.MFA_CHALLENGE_INVALID':
    '認証がタイムアウトしたか、試行回数が多すぎます。再サインインしてください',
  'app.reason.MFA_CODE_INVALID':
    '認証に失敗しました：認証コードが誤り、期限切れ、または使用済みです',
  'app.reason.MFA_ENROLLMENT_REQUIRED': '先に二段階認証を有効にしてください',
  'app.reason.MFA_VERIFICATION_REQUIRED':
    '先に既存の認証方式で本人確認を行ってください',
  'app.reason.MFA_UNAVAILABLE': 'この認証方式は利用できません',
  'app.reason.MFA_STATE_INVALID':
    '現在の状態ではこの操作はできません。更新してから再試行してください',
};
