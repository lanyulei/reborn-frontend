/**
 * バックエンド API 操作の表示名（zh-CN/operations.ts を参照）
 */
export default {
  'operation.AgentInsightService_GetToolStats': 'ツール呼び出し統計の照会',
  'operation.AgentInsightService_GetTurnStats': 'アシスタントターン統計の照会',
  'operation.AgentMcpService_CreateMcpServer': 'MCPサーバーの登録',
  'operation.AgentMcpService_DeleteMcpServer': 'MCPサーバーの削除',
  'operation.AgentMcpService_GetMcpServer': 'MCPサーバーの照会',
  'operation.AgentMcpService_ListMcpServers': 'MCPサーバー一覧の照会',
  'operation.AgentMcpService_SetMcpServerEnabled':
    'MCPサーバーの有効化・無効化',
  'operation.AgentMcpService_SyncMcpServerTools': 'MCPツールの同期',
  'operation.AgentMcpService_UpdateMcpServer': 'MCPサーバーの更新',
  'operation.AgentMcpService_UpdateMcpServerTools': 'MCPツールのレビュー',
  'operation.AgentMemoryService_DeleteMemory': 'アシスタントメモリの削除',
  'operation.AgentMemoryService_ListMemories': 'アシスタントメモリの照会',
  'operation.AgentMemoryService_ReviewMemory': 'アシスタントメモリのレビュー',
  'operation.AgentService_CancelFollowup':
    'エージェントフォローアップのキャンセル',
  'operation.AgentService_CancelRun': 'エージェント実行のキャンセル',
  'operation.AgentService_CreateAgent': 'エージェントの作成',
  'operation.AgentService_CreateTrigger': 'エージェントトリガーの作成',
  'operation.AgentService_DecideRun': 'エージェント書き込み操作の裁定',
  'operation.AgentService_DeleteAgent': 'エージェントの削除',
  'operation.AgentService_DeleteTrigger': 'エージェントトリガーの削除',
  'operation.AgentService_GetAgent': 'エージェントの照会',
  'operation.AgentService_GetRun': 'エージェント実行の照会',
  'operation.AgentService_GetRunMessages': 'エージェント実行メッセージの照会',
  'operation.AgentService_ListAgents': 'エージェント一覧の照会',
  'operation.AgentService_ListFollowups': 'エージェントフォローアップの照会',
  'operation.AgentService_ListRuns': 'エージェント実行一覧の照会',
  'operation.AgentService_SetAgentEnabled': 'エージェントの有効化・無効化',
  'operation.AgentService_StartRun': 'エージェント実行の開始',
  'operation.AgentService_UpdateAgent': 'エージェントの更新',
  'operation.AgentService_UpdateTrigger': 'エージェントトリガーの更新',
  'operation.AgentSkillService_CreateSkill': 'スキルの作成',
  'operation.AgentSkillService_DeleteSkill': 'スキルの削除',
  'operation.AgentSkillService_DistillSkill': '実行からのスキル蒸留',
  'operation.AgentSkillService_GetSkill': 'スキルの照会',
  'operation.AgentSkillService_ListSkills': 'スキル一覧の照会',
  'operation.AgentSkillService_SetSkillEnabled': 'スキルの有効化・無効化',
  'operation.AgentSkillService_UpdateSkill': 'スキルの更新',
  'operation.AssistantChatService_Chat': 'アシスタントチャット',
  'operation.AssistantChatService_Confirm': 'アシスタント操作の確認',
  'operation.AssistantService_DeleteConversation': 'アシスタント会話の削除',
  'operation.AssistantService_Feedback': 'アシスタント返信の評価',
  'operation.AssistantService_ListConversations': 'アシスタント会話一覧の照会',
  'operation.AssistantService_ListMessages': 'アシスタント会話メッセージの照会',
  'operation.CicdApplicationService_CheckCicdExternalGitopsRepo':
    '外部設定リポジトリの紐付け',
  'operation.CicdApplicationService_CreateCicdApplication':
    'アプリケーションの追加',
  'operation.CicdApplicationService_DeleteCicdAppEnv':
    'アプリケーション環境の紐付け解除',
  'operation.CicdApplicationService_DeleteCicdApplication':
    'アプリケーションの削除',
  'operation.CicdApplicationService_DetectCicdRepo': 'リポジトリの識別',
  'operation.CicdApplicationService_GetCicdApplication':
    'アプリケーション詳細の照会',
  'operation.CicdApplicationService_ListCicdApplications':
    'アプリケーションの照会',
  'operation.CicdApplicationService_ListCicdVersions': 'バージョンの照会',
  'operation.CicdApplicationService_PutCicdAppEnv':
    'アプリケーション環境の紐付け設定',
  'operation.CicdApplicationService_UpdateCicdApplication':
    'アプリケーションの編集',
  'operation.CicdAssistService_ExplainCicdRunFailure':
    'AI による実行失敗の説明',
  'operation.CicdAssistService_GenerateCicdPipeline':
    'AI によるパイプライン生成',
  'operation.CicdCredentialService_CreateCicdCredential':
    'デリバリー資格情報の作成',
  'operation.CicdCredentialService_DeleteCicdCredential':
    'デリバリー資格情報の削除',
  'operation.CicdCredentialService_ListCicdCredentials':
    'デリバリー資格情報の照会',
  'operation.CicdCredentialService_UpdateCicdCredential':
    'デリバリー資格情報の編集',
  'operation.CicdDebugService_ListCicdDebugSessions':
    'デバッグセッションの照会',
  'operation.CicdDebugService_OpenCicdDebugSession': 'デバッグターミナルを開く',
  'operation.CicdDoraService_GetCicdDora': 'デリバリーDORAメトリクスの照会',
  'operation.CicdDriftService_CheckCicdAppDrift':
    'アプリケーションドリフトの検出',
  'operation.CicdForkService_DecideCicdForkRequest':
    'フォークマージリクエストの処理',
  'operation.CicdForkService_ListCicdForkRequests':
    'フォークマージリクエストの照会',
  'operation.CicdPipelineService_CreateCicdPipeline': 'パイプラインの作成',
  'operation.CicdPipelineService_DeleteCicdPipeline': 'パイプラインの削除',
  'operation.CicdPipelineService_FavoriteCicdPipeline':
    'パイプラインのお気に入り登録',
  'operation.CicdPipelineService_GetCicdPipeline': 'パイプライン詳細の照会',
  'operation.CicdPipelineService_GetCicdPipelineRevision':
    'パイプライン過去バージョンの照会',
  'operation.CicdPipelineService_LintCicdPipeline': 'パイプライン定義の検証',
  'operation.CicdPipelineService_ListCicdPipelineRevisions':
    'パイプライン定義履歴の照会',
  'operation.CicdPipelineService_ListCicdPipelines': 'パイプラインの照会',
  'operation.CicdPipelineService_ListCicdTemplates':
    'パイプラインテンプレートの照会',
  'operation.CicdPipelineService_RenderCicdTemplate':
    'パイプラインテンプレートのレンダリング',
  'operation.CicdPipelineService_ResetCicdPipelineToken':
    'パイプライントリガートークンのリセット',
  'operation.CicdPipelineService_RunCicdPipeline': 'パイプラインの実行',
  'operation.CicdPipelineService_UpdateCicdPipeline': 'パイプラインの編集',
  'operation.CicdPipelineService_UpgradeCicdPipelineTemplate':
    'パイプラインテンプレートのアップグレード',
  'operation.CicdPolicyService_CreateCicdPolicy': 'デリバリーポリシーの作成',
  'operation.CicdPolicyService_CreateCicdPolicyExemption':
    'デリバリーポリシー免除の作成',
  'operation.CicdPolicyService_DeleteCicdPolicy': 'デリバリーポリシーの削除',
  'operation.CicdPolicyService_GetCicdPolicy': 'デリバリーポリシー詳細の照会',
  'operation.CicdPolicyService_GetCicdPolicyStats':
    'デリバリーポリシー統計の照会',
  'operation.CicdPolicyService_ListCicdPolicies': 'デリバリーポリシーの照会',
  'operation.CicdPolicyService_ListCicdPolicyExemptions':
    'デリバリーポリシー免除の照会',
  'operation.CicdPolicyService_ListCicdPolicyHits':
    'デリバリーポリシーヒットの照会',
  'operation.CicdPolicyService_RevokeCicdPolicyExemption':
    'デリバリーポリシー免除の取り消し',
  'operation.CicdPolicyService_UpdateCicdPolicy': 'デリバリーポリシーの編集',
  'operation.CicdProjectService_CreateCicdEnvironment': '環境の作成',
  'operation.CicdProjectService_CreateCicdProject':
    'デリバリープロジェクトの作成',
  'operation.CicdProjectService_DeleteCicdEnvironment': '環境の削除',
  'operation.CicdProjectService_DeleteCicdProject':
    'デリバリープロジェクトの削除',
  'operation.CicdProjectService_DeleteCicdProjectRoleScope':
    '単一プロジェクトのデリバリーデータスコープの削除',
  'operation.CicdProjectService_GetCicdProject':
    'デリバリープロジェクト詳細の照会',
  'operation.CicdProjectService_GetCicdRoleScope':
    'デリバリーデータスコープの照会',
  'operation.CicdProjectService_ListCicdEnvironments': '環境の照会',
  'operation.CicdProjectService_ListCicdProjectOptions':
    'デリバリープロジェクト選択肢の照会',
  'operation.CicdProjectService_ListCicdProjects':
    'デリバリープロジェクトの照会',
  'operation.CicdProjectService_LockCicdEnvironment':
    '環境のロック・アンロック',
  'operation.CicdProjectService_ReplaceCicdRoleScope':
    'デリバリーデータスコープの設定',
  'operation.CicdProjectService_SetCicdProjectRoleScope':
    '単一プロジェクトのデリバリーデータスコープの設定',
  'operation.CicdProjectService_UpdateCicdEnvironment': '環境の編集',
  'operation.CicdProjectService_UpdateCicdProject':
    'デリバリープロジェクトの編集',
  'operation.CicdProvenanceService_GetCicdVersionProvenance':
    'バージョン出所証明の照会',
  'operation.CicdRegistryService_CreateCicdRegistry':
    'イメージレジストリの作成',
  'operation.CicdRegistryService_DeleteCicdRegistry':
    'イメージレジストリの削除',
  'operation.CicdRegistryService_ListCicdRegistries':
    'イメージレジストリの照会',
  'operation.CicdRegistryService_UpdateCicdRegistry':
    'イメージレジストリの編集',
  'operation.CicdReleaseService_AbortCicdRollout': 'カナリアリリースの中止',
  'operation.CicdReleaseService_CancelCicdRelease': 'リリースのキャンセル',
  'operation.CicdReleaseService_CreateCicdRelease': 'リリースの開始',
  'operation.CicdReleaseService_GetCicdRelease': 'リリース詳細の照会',
  'operation.CicdReleaseService_ListCicdReleases': 'リリースの照会',
  'operation.CicdReleaseService_PreviewCicdRelease': 'リリースのプレビュー',
  'operation.CicdReleaseService_PromoteCicdRelease': 'カナリアリリースの昇格',
  'operation.CicdReleaseService_ResumeCicdRelease': '段階リリースの再開',
  'operation.CicdReleaseTrainService_CancelCicdReleaseTrain':
    'リリーストレインのキャンセル',
  'operation.CicdReleaseTrainService_CreateCicdReleaseTrain':
    'リリーストレインの作成',
  'operation.CicdReleaseTrainService_GetCicdReleaseTrain':
    'リリーストレイン詳細の照会',
  'operation.CicdReleaseTrainService_ListCicdReleaseTrains':
    'リリーストレインの照会',
  'operation.CicdReleaseTrainService_PreviewCicdReleaseTrain':
    'リリーストレインのプレビュー',
  'operation.CicdReleaseTrainService_ResumeCicdReleaseTrain':
    'リリーストレインの再開',
  'operation.CicdReleaseTrainService_RollbackCicdReleaseTrain':
    'リリーストレインのロールバック',
  'operation.CicdReleaseTrainService_SubmitCicdReleaseTrain':
    'リリーストレインの提出',
  'operation.CicdReleaseTrainService_UpdateCicdReleaseTrain':
    'リリーストレインの編集',
  'operation.CicdRunService_CancelCicdRun': '実行のキャンセル',
  'operation.CicdRunService_GetCicdJobLog': 'ジョブログの照会',
  'operation.CicdRunService_GetCicdRun': '実行詳細の照会',
  'operation.CicdRunService_ListCicdMrCommands': 'コメントコマンドの照会',
  'operation.CicdRunService_ListCicdRunArtifacts': '実行成果物の照会',
  'operation.CicdRunService_ListCicdRuns': '実行の照会',
  'operation.CicdRunService_ListCicdWebhookDeliveries': 'Webhook配信の照会',
  'operation.CicdRunService_ReplayCicdWebhookDelivery': 'Webhook配信のリプレイ',
  'operation.CicdRunService_RerunCicdRun': '実行の再実行',
  'operation.CicdRunnerService_CreateCicdRunner': 'デリバリー実行ノードの登録',
  'operation.CicdRunnerService_DeleteCicdRunner': 'デリバリー実行ノードの削除',
  'operation.CicdRunnerService_ListCicdRunnerZones':
    'デリバリー実行ノードゾーンの照会',
  'operation.CicdRunnerService_ListCicdRunners': 'デリバリー実行ノードの照会',
  'operation.CicdRunnerService_ResetCicdRunnerToken':
    'デリバリー実行ノードトークンのリセット',
  'operation.CicdRunnerService_UpdateCicdRunner': 'デリバリー実行ノードの編集',
  'operation.CicdScmSourceService_CreateCicdScmSource': 'コードソースの作成',
  'operation.CicdScmSourceService_DeleteCicdScmSource': 'コードソースの削除',
  'operation.CicdScmSourceService_ListCicdRepoBranches':
    'リポジトリブランチの照会',
  'operation.CicdScmSourceService_ListCicdScmSources': 'コードソースの照会',
  'operation.CicdScmSourceService_SearchCicdRepos': 'リポジトリの検索',
  'operation.CicdScmSourceService_TestCicdScmSource':
    'コードソース接続のテスト',
  'operation.CicdScmSourceService_UpdateCicdScmSource': 'コードソースの編集',
  'operation.CicdStatsService_BindMyCicdIdentity':
    '自分のコードプラットフォームアカウントの紐付け',
  'operation.CicdStatsService_CompleteMyCicdIdentityBind':
    'コードプラットフォームアカウント認証連携の完了',
  'operation.CicdStatsService_GetCicdFeatures': 'デリバリー機能フラグの照会',
  'operation.CicdStatsService_GetCicdOverview': 'デリバリー概要の照会',
  'operation.CicdStatsService_GetCicdProbe': 'デリバリープローブの照会',
  'operation.CicdStatsService_GetCicdStats': 'デリバリー統計の照会',
  'operation.CicdStatsService_GetCicdWorkbench': 'デリバリーワークベンチの照会',
  'operation.CicdStatsService_ListCicdIdentities':
    'コードプラットフォームアカウント連携の照会',
  'operation.CicdStatsService_ListMyCicdIdentities':
    '自分のコードプラットフォームアカウントの照会',
  'operation.CicdStatsService_ReleaseCicdIdentity':
    'コードプラットフォームアカウント連携の解除',
  'operation.CicdStatsService_SetCicdFeatures': 'デリバリー機能フラグの設定',
  'operation.CicdStatsService_SetCicdMaintenance':
    'デリバリーメンテナンスモードの設定',
  'operation.CicdStatsService_SetCicdProbe': 'デリバリープローブの設定',
  'operation.CicdStatsService_StartMyCicdIdentityBind':
    'コードプラットフォームアカウント認証連携の開始',
  'operation.CicdStreamService_StreamCicdJobLog': 'ジョブログのフォロー',
  'operation.CicdTemplateService_CreateCicdTemplateVersion':
    'テンプレートバージョンの作成',
  'operation.CicdTemplateService_DiffCicdTemplateVersion':
    'テンプレートバージョンの比較',
  'operation.CicdTemplateService_GetCicdTemplateVersion':
    'テンプレートバージョン詳細の照会',
  'operation.CicdTemplateService_ListCicdTemplateVersions':
    'テンプレートバージョンの照会',
  'operation.CicdTemplateService_PublishCicdTemplateVersion':
    'テンプレートバージョンの公開',
  'operation.CicdTemplateService_SelfTestCicdTemplateVersion':
    'テンプレートバージョンのセルフテスト',
  'operation.CicdTemplateService_UpdateCicdTemplateVersion':
    'テンプレートバージョンの編集',
  'operation.CicdTemplateService_WithdrawCicdTemplateVersion':
    'テンプレートバージョンの取り下げ',
  'operation.CmdbCIService_BatchDeleteCIs': 'リソースの一括削除',
  'operation.CmdbCIService_BatchTransitionCIs': 'リソース状態の一括変更',
  'operation.CmdbCIService_BatchUpdateCIs': 'リソースの一括編集',
  'operation.CmdbCIService_CreateCI': 'リソースの作成',
  'operation.CmdbCIService_DeleteCI': 'リソースの削除',
  'operation.CmdbCIService_ExportCIs': 'リソースのエクスポート',
  'operation.CmdbCIService_GetCI': 'リソース詳細の照会',
  'operation.CmdbCIService_GetCIAt': 'リソース履歴状態の照会',
  'operation.CmdbCIService_ImportCIs': 'リソースのインポート',
  'operation.CmdbCIService_ListCIHistory': 'リソース変更履歴の照会',
  'operation.CmdbCIService_ListCIs': 'リソース一覧の照会',
  'operation.CmdbCIService_ListHistory': '変更監査の照会',
  'operation.CmdbCIService_ListOwnerCandidates': '担当者候補の照会',
  'operation.CmdbCIService_PurgeCIs': 'リソースの完全削除',
  'operation.CmdbCIService_RestoreCI': 'リソースの復元',
  'operation.CmdbCIService_SearchCIs': 'リソースのグローバル検索',
  'operation.CmdbCIService_TransitionCI': 'リソース状態の変更',
  'operation.CmdbCIService_UnclaimCI': '同期管理の解除',
  'operation.CmdbCIService_UpdateCI': 'リソースの更新',
  'operation.CmdbInsightService_CreateModelGroup': 'モデルグループの作成',
  'operation.CmdbInsightService_DeleteCIView': 'ビューの削除',
  'operation.CmdbInsightService_DeleteModelGroup': 'モデルグループの削除',
  'operation.CmdbInsightService_GetOverview': '運用概要の照会',
  'operation.CmdbInsightService_GetQuality': 'データ品質の照会',
  'operation.CmdbInsightService_ListCIViews': '保存済みビューの照会',
  'operation.CmdbInsightService_ListFavorites': 'お気に入りモデルの照会',
  'operation.CmdbInsightService_ListModelGroups': 'モデルグループの照会',
  'operation.CmdbInsightService_ListSchemaAudit': 'モデル変更監査の照会',
  'operation.CmdbInsightService_SaveCIView': 'ビューの保存',
  'operation.CmdbInsightService_SetFavorite': 'モデルのお気に入り登録',
  'operation.CmdbInsightService_UpdateModelGroup': 'モデルグループの更新',
  'operation.CmdbInsightService_ListEnvs': '環境辞書の照会',
  'operation.CmdbInsightService_CreateEnv': '環境の追加',
  'operation.CmdbInsightService_UpdateEnv': '環境の更新',
  'operation.CmdbInsightService_DeleteEnv': '環境の削除',
  'operation.CmdbInsightService_ListTagSuggestions': 'タグ候補の照会',
  'operation.CmdbModelService_CheckUniqueRule': '一意ルールの事前チェック',
  'operation.CmdbModelService_CreateField': 'モデルフィールドの追加',
  'operation.CmdbModelService_CreateModel': 'リソース種別の作成',
  'operation.CmdbModelService_CreateRelationType': 'リレーション種別の作成',
  'operation.CmdbModelService_CreateUniqueRule': '一意ルールの追加',
  'operation.CmdbModelService_DeleteField': 'モデルフィールドの廃止',
  'operation.CmdbModelService_DeleteModel': 'リソース種別の削除',
  'operation.CmdbModelService_DeleteRelationType': 'リレーション種別の削除',
  'operation.CmdbModelService_DeleteUniqueRule': '一意ルールの削除',
  'operation.CmdbModelService_GetModel': 'リソース種別詳細の照会',
  'operation.CmdbModelService_GetModelView': '詳細レイアウトの照会',
  'operation.CmdbModelService_ListModels': 'リソース種別一覧の照会',
  'operation.CmdbModelService_ListRelationTypes': 'リレーション種別一覧の照会',
  'operation.CmdbModelService_UpdateField': 'モデルフィールドの更新',
  'operation.CmdbModelService_UpdateModel': 'リソース種別の更新',
  'operation.CmdbModelService_UpdateModelView': '詳細レイアウトの更新',
  'operation.CmdbModelService_UpdateRelationType': 'リレーション種別の更新',
  'operation.CmdbModelService_UpdateUniqueRule': '一意ルールの更新',
  'operation.CmdbRelationService_LinkCIs': 'リソース関連付けの構築',
  'operation.CmdbRelationService_ListRelated': '関連リソースの照会',
  'operation.CmdbRelationService_MoveCI': 'リソース関連付けの移行',
  'operation.CmdbRelationService_Neighbors': 'リソーストポロジーの照会',
  'operation.CmdbRelationService_UnlinkCI': 'リソース関連付けの解除',
  'operation.CmdbScopeService_GetMyScope': '自分のデータスコープの照会',
  'operation.CmdbScopeService_ListRoleScopes': 'ロールデータスコープの照会',
  'operation.CmdbScopeService_SetRoleScope': 'ロールデータスコープの設定',
  'operation.CmdbSyncService_ClaimConflict': '同期コンフリクトの引き受け',
  'operation.CmdbSyncService_CreateSource': '収集ソースの作成',
  'operation.CmdbSyncService_DeleteSource': '収集ソースの削除',
  'operation.CmdbSyncService_DisableWebhook': 'コールバックの無効化',
  'operation.CmdbSyncService_GetSource': '収集ソース詳細の照会',
  'operation.CmdbSyncService_ListConflicts': '同期コンフリクトの照会',
  'operation.CmdbSyncService_ListRuns': '同期実行記録の照会',
  'operation.CmdbSyncService_ListSources': '収集ソース一覧の照会',
  'operation.CmdbSyncService_ListSyncProviders':
    '収集ソース利用可能なプロバイダーの照会',
  'operation.CmdbSyncService_RotateWebhook':
    'コールバックトークンのローテーション',
  'operation.CmdbSyncService_TriggerSync': '同期のトリガー',
  'operation.CmdbSyncService_UpdateSource': '収集ソースの更新',
  'operation.DeptService_AddDeptMembers': '部門メンバーの追加',
  'operation.DeptService_CreateDept': '部門の作成',
  'operation.DeptService_DeleteDept': '部門の削除',
  'operation.DeptService_GetDept': '部門詳細の照会',
  'operation.DeptService_ListDeptMembers': '部門メンバーの照会',
  'operation.DeptService_ListDepts': '部門一覧の照会',
  'operation.DeptService_ListUserCandidates': '部門で選択可能なユーザーの照会',
  'operation.DeptService_MoveDept': '部門の移動',
  'operation.DeptService_RemoveDeptMember': '部門メンバーの削除',
  'operation.DeptService_UpdateDept': '部門の更新',
  'operation.FileService_DownloadFile': 'ファイルのダウンロード',
  'operation.FileService_GetFile': 'ファイル情報の照会',
  'operation.FileService_UploadFile': 'ファイルのアップロード',
  'operation.IdentityProviderService_CreateIdentityProvider':
    'アイデンティティソースの作成',
  'operation.IdentityProviderService_DeleteIdentityProvider':
    'アイデンティティソースの削除',
  'operation.IdentityProviderService_ListIdentityProviders':
    'アイデンティティソース一覧の照会',
  'operation.IdentityProviderService_SetIdentityProviderEnabled':
    'アイデンティティソースの有効化・無効化',
  'operation.IdentityProviderService_UpdateIdentityProvider':
    'アイデンティティソースの更新',
  'operation.IncidentConfigService_CreateBusiness': '障害ビジネスの作成',
  'operation.IncidentConfigService_CreatePlaybook': '障害プレイブックの作成',
  'operation.IncidentConfigService_CreateRule': '障害トリガールールの作成',
  'operation.IncidentConfigService_CreateSource': '障害取り込みソースの作成',
  'operation.IncidentConfigService_CreateWebhook':
    '障害Webhookサブスクリプションの作成',
  'operation.IncidentConfigService_DeleteBusiness': '障害ビジネスの削除',
  'operation.IncidentConfigService_DeletePlaybook': '障害プレイブックの削除',
  'operation.IncidentConfigService_DeleteRule': '障害トリガールールの削除',
  'operation.IncidentConfigService_DeleteSource': '障害取り込みソースの削除',
  'operation.IncidentConfigService_DeleteWebhook':
    '障害Webhookサブスクリプションの削除',
  'operation.IncidentConfigService_GetPlaybook': '障害プレイブック詳細の照会',
  'operation.IncidentConfigService_GetRule': '障害トリガールール詳細の照会',
  'operation.IncidentConfigService_GetSettings': '障害管理設定の照会',
  'operation.IncidentConfigService_ListBusinesses': '障害ビジネス辞書の照会',
  'operation.IncidentConfigService_ListPlaybookTargets':
    'プレイブック参照可能オブジェクトの照会',
  'operation.IncidentConfigService_ListPlaybooks': '障害プレイブックの照会',
  'operation.IncidentConfigService_ListRules': '障害トリガールールの照会',
  'operation.IncidentConfigService_ListSources': '障害取り込みソースの照会',
  'operation.IncidentConfigService_ListWebhooks':
    '障害Webhookサブスクリプションの照会',
  'operation.IncidentConfigService_ResetSourceToken':
    '障害取り込みソーストークンのリセット',
  'operation.IncidentConfigService_TestRule':
    '障害トリガールールのシミュレーション',
  'operation.IncidentConfigService_UpdateBusiness': '障害ビジネスの編集',
  'operation.IncidentConfigService_UpdatePlaybook': '障害プレイブックの編集',
  'operation.IncidentConfigService_UpdateRule': '障害トリガールールの編集',
  'operation.IncidentConfigService_UpdateSettings': '障害管理設定の更新',
  'operation.IncidentConfigService_UpdateSource': '障害取り込みソースの編集',
  'operation.IncidentConfigService_UpdateWebhook':
    '障害Webhookサブスクリプションの編集',
  'operation.IncidentOpenService_OpenAppendNote':
    'オープンAPI：障害コメントの追記',
  'operation.IncidentOpenService_OpenCreateIncident': 'オープンAPI：障害の開始',
  'operation.IncidentOpenService_OpenGetIncident': 'オープンAPI：障害の照会',
  'operation.IncidentOpenService_OpenResolveIncident':
    'オープンAPI：障害の解決',
  'operation.IncidentPostmortemService_CompletePostmortem':
    '障害ポストモーテムの完了',
  'operation.IncidentPostmortemService_CreateActionItemTicket':
    '障害改善項目のチケット作成',
  'operation.IncidentPostmortemService_DeleteActionItem': '障害改善項目の削除',
  'operation.IncidentPostmortemService_DraftPostmortem':
    'AI による障害ポストモーテム草稿の作成',
  'operation.IncidentPostmortemService_GenerateTimeline':
    '障害ポストモーテムタイムラインの生成',
  'operation.IncidentPostmortemService_GetPostmortem':
    '障害ポストモーテムの照会',
  'operation.IncidentPostmortemService_ListActionItems': '障害改善項目の照会',
  'operation.IncidentPostmortemService_ListPostmortemVersions':
    '障害ポストモーテムバージョンの照会',
  'operation.IncidentPostmortemService_RevisePostmortem':
    '障害ポストモーテムの改訂',
  'operation.IncidentPostmortemService_SaveActionItem': '障害改善項目の保存',
  'operation.IncidentPostmortemService_SavePostmortem':
    '障害ポストモーテムの保存',
  'operation.IncidentProposalService_CancelProposal':
    '障害アクション提案の取り下げ',
  'operation.IncidentProposalService_CreateProposal':
    '障害アクション提案の提出',
  'operation.IncidentProposalService_DecideProposal':
    '障害アクション提案の承認',
  'operation.IncidentProposalService_ListProposals': '障害アクション提案の照会',
  'operation.IncidentProposalService_ResetAutoApprove': '障害自動承認の復元',
  'operation.IncidentService_AddComment': '障害コメントの追記',
  'operation.IncidentService_AssignCommander': '障害指揮者の任命',
  'operation.IncidentService_AttachAlerts': '障害へのアラート紐付け',
  'operation.IncidentService_ChangeSeverity': '障害重要度の変更',
  'operation.IncidentService_CreateIncident': '障害の作成',
  'operation.IncidentService_CreateIncidentTicket': '障害のチケット化',
  'operation.IncidentService_DetachAlert': '障害からのアラート取り外し',
  'operation.IncidentService_DismissCandidate': '障害候補の除外',
  'operation.IncidentService_GetImpact': '障害影響範囲の照会',
  'operation.IncidentService_GetIncident': '障害詳細の照会',
  'operation.IncidentService_GetIncidentContext': '障害コンテキストの照会',
  'operation.IncidentService_ListCandidates': '障害候補の照会',
  'operation.IncidentService_ListChanges': '障害関連変更の照会',
  'operation.IncidentService_ListIncidentAlerts': '障害関連アラートの照会',
  'operation.IncidentService_ListIncidentOptions': '障害フォーム候補の照会',
  'operation.IncidentService_ListIncidents': '障害の照会',
  'operation.IncidentService_ListIncidentsByAlert':
    'アラートが属する障害の照会',
  'operation.IncidentService_ListTimeline': '障害タイムラインの照会',
  'operation.IncidentService_MarkChange': '障害関連変更のマーク',
  'operation.IncidentService_MergeIncident': '障害の統合',
  'operation.IncidentService_PinEvent': '障害タイムラインのピン留め',
  'operation.IncidentService_PromoteCandidate': '障害候補の本登録',
  'operation.IncidentService_RegenerateSummary': '障害AI要約の再生成',
  'operation.IncidentService_SearchIncidents': '障害の検索',
  'operation.IncidentService_TransitionIncident': '障害状態の遷移',
  'operation.IncidentService_UpdateIncident': '障害の編集',
  'operation.IncidentService_UpdateMembers': '障害メンバーの管理',
  'operation.IncidentStatsService_GetDistribution': '障害分布の照会',
  'operation.IncidentStatsService_GetEfficiency': '障害効率指標の照会',
  'operation.IncidentStatsService_GetOverview': '障害統計概要の照会',
  'operation.IncidentStatsService_GetTrend': '障害トレンドの照会',
  'operation.IncidentUpdateService_CreateShareLink': '障害共有リンクの作成',
  'operation.IncidentUpdateService_CreateUpdate': '障害お知らせの投稿',
  'operation.IncidentUpdateService_DeleteShareLink': '障害共有リンクの無効化',
  'operation.IncidentUpdateService_DraftUpdate':
    'AI による障害お知らせの草稿作成',
  'operation.IncidentUpdateService_GetPublicIncident': '公開障害お知らせの表示',
  'operation.IncidentUpdateService_GetShareLinkToken':
    '障害共有リンクトークンの表示',
  'operation.IncidentUpdateService_ListShareLinks': '障害共有リンクの照会',
  'operation.IncidentUpdateService_ListUpdates': '障害お知らせの照会',
  'operation.IncidentUpdateService_ResetShareLink': '障害共有リンクのリセット',
  'operation.JobCredentialService_CreateJobCredential': 'ジョブ資格情報の作成',
  'operation.JobCredentialService_DeleteJobCredential': 'ジョブ資格情報の削除',
  'operation.JobCredentialService_GetJobCredential': 'ジョブ資格情報詳細の照会',
  'operation.JobCredentialService_ListJobCredentialOptions':
    'ジョブ資格情報選択肢の照会',
  'operation.JobCredentialService_ListJobCredentials': 'ジョブ資格情報の照会',
  'operation.JobCredentialService_UpdateJobCredential': 'ジョブ資格情報の編集',
  'operation.JobExecutionService_CancelJobExecution': '実行のキャンセル',
  'operation.JobExecutionService_CheckJobAdhoc': 'クイック実行のチェック',
  'operation.JobExecutionService_GetJobExecution': '実行詳細の照会',
  'operation.JobExecutionService_GetJobExecutionLog': '実行ログの照会',
  'operation.JobExecutionService_GetJobStats': '実行統計の照会',
  'operation.JobExecutionService_ListJobExecutionHosts': '実行ホストの照会',
  'operation.JobExecutionService_ListJobExecutions': '実行記録の照会',
  'operation.JobExecutionService_SubmitJobAdhoc': 'クイック実行',
  'operation.JobExecutionService_SubmitJobExecution': 'ジョブの実行',
  'operation.JobPolicyService_CreateJobRiskRule': '高危険コマンドルールの作成',
  'operation.JobPolicyService_DeleteJobRiskRule': '高危険コマンドルールの削除',
  'operation.JobPolicyService_GetJobPolicy': 'ジョブグローバルポリシーの照会',
  'operation.JobPolicyService_ListJobRiskRules': '高危険コマンドルールの照会',
  'operation.JobPolicyService_TestJobRiskRules': '高危険コマンドルールのテスト',
  'operation.JobPolicyService_UpdateJobPolicy':
    'ジョブグローバルポリシーの更新',
  'operation.JobPolicyService_UpdateJobRiskRule': '高危険コマンドルールの編集',
  'operation.JobProjectService_CreateJobProject': 'ジョブプロジェクトの作成',
  'operation.JobProjectService_DeleteJobProject': 'ジョブプロジェクトの削除',
  'operation.JobProjectService_GetJobProject': 'ジョブプロジェクト詳細の照会',
  'operation.JobProjectService_ListJobProjectOptions':
    'ジョブプロジェクト選択肢の照会',
  'operation.JobProjectService_ListJobProjects': 'ジョブプロジェクトの照会',
  'operation.JobProjectService_UpdateJobProject': 'ジョブプロジェクトの編集',
  'operation.JobRunnerService_CreateJobRunner': '実行ノードの登録',
  'operation.JobRunnerService_DeleteJobRunner': '実行ノードの削除',
  'operation.JobRunnerService_ListJobRunnerZones': '実行ノードゾーンの照会',
  'operation.JobRunnerService_ListJobRunners': '実行ノードの照会',
  'operation.JobRunnerService_ResetJobRunnerToken':
    '実行ノードトークンのリセット',
  'operation.JobRunnerService_UpdateJobRunner': '実行ノードの編集',
  'operation.JobScheduleService_CreateJobSchedule': 'スケジュールジョブの作成',
  'operation.JobScheduleService_DeleteJobSchedule': 'スケジュールジョブの削除',
  'operation.JobScheduleService_ListJobSchedules': 'スケジュールジョブの照会',
  'operation.JobScheduleService_PreviewJobSchedule':
    'スケジュールジョブトリガー時刻のプレビュー',
  'operation.JobScheduleService_UpdateJobSchedule': 'スケジュールジョブの編集',
  'operation.JobScriptService_CreateJobScript': 'スクリプトの作成',
  'operation.JobScriptService_DeleteJobScript': 'スクリプトの削除',
  'operation.JobScriptService_GetJobScript': 'スクリプト詳細の照会',
  'operation.JobScriptService_ListJobScripts': 'スクリプトライブラリの照会',
  'operation.JobScriptService_UpdateJobScript': 'スクリプトの編集',
  'operation.JobTemplateService_CreateJobTemplate': 'ジョブテンプレートの作成',
  'operation.JobTemplateService_DeleteJobTemplate': 'ジョブテンプレートの削除',
  'operation.JobTemplateService_GetJobTemplate': 'ジョブテンプレート詳細の照会',
  'operation.JobTemplateService_ListJobTemplateHosts':
    'ジョブテンプレートの対象ホストの照会',
  'operation.JobTemplateService_ListJobTemplates': 'ジョブテンプレートの照会',
  'operation.JobTemplateService_PreviewJobTarget': '対象ホストのプレビュー',
  'operation.JobTemplateService_UpdateJobTemplate': 'ジョブテンプレートの編集',
  'operation.JobTriggerService_CreateJobTrigger': 'トリガーの作成',
  'operation.JobTriggerService_DeleteJobTrigger': 'トリガーの削除',
  'operation.JobTriggerService_ListJobTriggerFires': 'トリガー記録の照会',
  'operation.JobTriggerService_ListJobTriggers': 'トリガーの照会',
  'operation.JobTriggerService_ResetJobTriggerToken':
    'トリガートークンのリセット',
  'operation.JobTriggerService_UpdateJobTrigger': 'トリガーの編集',
  'operation.K8sAuditService_GetAudit':
    'コンテナプラットフォーム操作監査の表示',
  'operation.K8sAuditService_ListAudits':
    'コンテナプラットフォーム操作監査の照会',
  'operation.K8sAuditService_ListExecSessions':
    'ターミナルセッション記録の照会',
  'operation.K8sChangeService_CancelChange': '変更申請の取り下げ',
  'operation.K8sChangeService_CheckChangeBypass':
    '承認なしでの変更実行（緊急変更）',
  'operation.K8sChangeService_GetChange': '変更申請の表示',
  'operation.K8sChangeService_GetChangeSettings': '変更承認設定の表示',
  'operation.K8sChangeService_ListChanges': '変更申請の照会',
  'operation.K8sChangeService_ListRequestClusters':
    '権限申請可能なクラスターの照会',
  'operation.K8sChangeService_RequestNamespace': '名前空間の申請',
  'operation.K8sChangeService_RequestPermission': 'クラスタ権限の申請',
  'operation.K8sChangeService_UpdateChangeSettings': '変更承認設定の構成',
  'operation.K8sClusterService_CreateCluster': 'クラスターの接続',
  'operation.K8sClusterService_DeleteCluster': 'クラスターの削除',
  'operation.K8sClusterService_GetCluster': 'クラスターの表示',
  'operation.K8sClusterService_InstallAgent':
    'エージェントインストールコマンドの生成',
  'operation.K8sClusterService_ListClusterOptions': '利用可能クラスターの照会',
  'operation.K8sClusterService_ListClusters': 'クラスターの照会',
  'operation.K8sClusterService_OpenClusterTerminal':
    'クラスターターミナルを開く',
  'operation.K8sClusterService_ParseKubeconfig': 'kubeconfigの解析',
  'operation.K8sClusterService_RevokeAgent': 'エージェントトークンの失効',
  'operation.K8sClusterService_TestCluster': 'クラスター接続のテスト',
  'operation.K8sClusterService_UpdateCluster': 'クラスターの編集',
  'operation.K8sFileService_DownloadPodFile':
    'コンテナからのファイルダウンロード',
  'operation.K8sFileService_UploadPodFile': 'コンテナへのファイルアップロード',
  'operation.K8sGovernanceService_CheckDebugContainer':
    'デバッグコンテナの使用',
  'operation.K8sGovernanceService_GetExecRecord': 'ターミナル録画の再生',
  'operation.K8sGovernanceService_GetInspectionRun': '点検記録の表示',
  'operation.K8sGovernanceService_IssueKubeconfig': '時限付きkubeconfigの発行',
  'operation.K8sGovernanceService_ListInspectionRuns': '点検記録の照会',
  'operation.K8sGovernanceService_ListKubeTokens': '時限付きkubeconfigの照会',
  'operation.K8sGovernanceService_RevokeKubeToken': '時限付きkubeconfigの失効',
  'operation.K8sGovernanceService_RevokeUserKubeTokens':
    'ユーザーの全時限付きkubeconfigの失効',
  'operation.K8sGovernanceService_RunInspection': '点検の実行',
  'operation.K8sHelmReleaseService_GetHelmRelease': 'Helm Releaseの表示',
  'operation.K8sHelmReleaseService_InstallHelmRelease':
    'Helm Releaseのインストール',
  'operation.K8sHelmReleaseService_ListHelmReleases': 'Helm Releaseの照会',
  'operation.K8sHelmReleaseService_ListNamespaceQuotas':
    '名前空間クォータ使用量の照会',
  'operation.K8sHelmReleaseService_PreviewHelmRelease':
    'Helmインストール・アップグレードの事前チェック',
  'operation.K8sHelmReleaseService_RollbackHelmRelease':
    'Helm Releaseのロールバック',
  'operation.K8sHelmReleaseService_UninstallHelmRelease':
    'Helm Releaseのアンインストール',
  'operation.K8sHelmReleaseService_UpgradeHelmRelease':
    'Helm Releaseのアップグレード',
  'operation.K8sHelmRepoService_CreateHelmRepo': 'Helmリポジトリの作成',
  'operation.K8sHelmRepoService_DeleteHelmRepo': 'Helmリポジトリの削除',
  'operation.K8sHelmRepoService_GetHelmChart': 'Helm Chartの表示',
  'operation.K8sHelmRepoService_ListHelmCharts': 'Helm Chartの照会',
  'operation.K8sHelmRepoService_ListHelmRepoOptions':
    '利用可能なHelmリポジトリの照会',
  'operation.K8sHelmRepoService_ListHelmRepos': 'Helmリポジトリの照会',
  'operation.K8sHelmRepoService_TestHelmRepo': 'Helmリポジトリのテスト',
  'operation.K8sHelmRepoService_UpdateHelmRepo': 'Helmリポジトリの編集',
  'operation.K8sInsightService_DiagnosePod': 'Podの診断',
  'operation.K8sInsightService_DiagnoseWorkload': 'ワークロードの診断',
  'operation.K8sInsightService_GetNodeHost':
    'ノードに対応するホストリソースの表示',
  'operation.K8sInsightService_GetOverview':
    'コンテナプラットフォーム概要の表示',
  'operation.K8sInsightService_GetPodSelector': 'Podセレクターの表示',
  'operation.K8sInsightService_GetRelations': 'リソース関連関係の表示',
  'operation.K8sInsightService_ListEvents': 'クラスターイベントの照会',
  'operation.K8sInsightService_LocateHost': 'ホスト所属クラスターの特定',
  'operation.K8sInsightService_QueryMetrics':
    'コンテナプラットフォームメトリクスの照会',
  'operation.K8sResourceService_ApplyManifest': 'YAMLマニフェストの適用',
  'operation.K8sResourceService_ApplyObject': 'リソース変更の適用',
  'operation.K8sResourceService_DeleteObject': 'リソースオブジェクトの削除',
  'operation.K8sResourceService_GetObject': 'リソースオブジェクトの表示',
  'operation.K8sResourceService_ListAPIResources': 'リソース種別カタログの照会',
  'operation.K8sResourceService_ListNamespaceOptions':
    '利用可能な名前空間の照会',
  'operation.K8sResourceService_ListObjectEvents': 'リソースイベントの表示',
  'operation.K8sResourceService_ListResources': 'リソース一覧の照会',
  'operation.K8sResourceService_PreviewManifest':
    'YAMLマニフェストの事前チェック',
  'operation.K8sResourceService_PreviewObject': 'リソース変更の事前チェック',
  'operation.K8sResourceService_RevealSecret': 'Secret平文の表示',
  'operation.K8sScopeService_GetRoleScope':
    'コンテナプラットフォームデータスコープの表示',
  'operation.K8sScopeService_ReplaceRoleScope':
    'コンテナプラットフォームデータスコープの構成',
  'operation.K8sStreamService_DrainNode': 'ノードのドレイン',
  'operation.K8sStreamService_StreamPodLog': 'Podログの表示',
  'operation.K8sStreamService_StreamWorkloadLog': 'ワークロードログの表示',
  'operation.K8sStreamService_WatchResources': 'リソース変更のウォッチ',
  'operation.K8sWorkloadService_CordonNode':
    'ノードスケジューリングの停止・再開',
  'operation.K8sWorkloadService_EvictPod': 'Podのエビクト',
  'operation.K8sWorkloadService_ListWorkloadRevisions':
    'ワークロード過去バージョンの表示',
  'operation.K8sWorkloadService_OpenExecTicket': 'Webターミナルを開く',
  'operation.K8sWorkloadService_PauseWorkload': 'デプロイの一時停止・再開',
  'operation.K8sWorkloadService_PreviewDrainNode': 'ノードドレインのプレビュー',
  'operation.K8sWorkloadService_ResizePod': 'Podリソースの調整',
  'operation.K8sWorkloadService_RestartWorkload': 'ワークロードの再起動',
  'operation.K8sWorkloadService_RollbackWorkload': 'ワークロードのロールバック',
  'operation.K8sWorkloadService_ScaleWorkload': 'ワークロードのスケール',
  'operation.K8sWorkloadService_SetWorkloadImage': 'ワークロードイメージの更新',
  'operation.K8sWorkloadService_SuspendCronJob': 'CronJobの一時停止・再開',
  'operation.K8sWorkloadService_TriggerCronJob': 'CronJobの手動トリガー',
  'operation.KnowledgeAdminService_GetIndexStatus':
    'ナレッジインデックス状態の照会',
  'operation.KnowledgeAdminService_GetStats': 'ナレッジベース統計の照会',
  'operation.KnowledgeAdminService_ListSearchLogs': 'ナレッジ検索ログの照会',
  'operation.KnowledgeAdminService_RebuildIndex':
    'ナレッジインデックスの再構築',
  'operation.KnowledgeIngestService_CreateIngestJob':
    'ナレッジ取り込みジョブの作成',
  'operation.KnowledgeIngestService_ListIngestJobs':
    'ナレッジ取り込みジョブの照会',
  'operation.KnowledgeIngestService_RetryIngestJob':
    'ナレッジ取り込みジョブのリトライ',
  'operation.KnowledgeService_AddLink': 'ナレッジドキュメント関連付けの追加',
  'operation.KnowledgeService_ArchiveDocument':
    'ナレッジドキュメントのアーカイブ',
  'operation.KnowledgeService_ConfirmDocumentReview':
    'ナレッジドキュメント有効性の確認',
  'operation.KnowledgeService_CreateDocument': 'ナレッジドキュメントの作成',
  'operation.KnowledgeService_DeleteDocument': 'ナレッジドキュメントの削除',
  'operation.KnowledgeService_GetDocument': 'ナレッジドキュメント詳細の照会',
  'operation.KnowledgeService_GetOverview': 'ナレッジベース概要の照会',
  'operation.KnowledgeService_GetVersion':
    'ナレッジドキュメントバージョン内容の照会',
  'operation.KnowledgeService_ListDocuments': 'ナレッジドキュメントの照会',
  'operation.KnowledgeService_ListRelated': 'オブジェクト関連ナレッジの照会',
  'operation.KnowledgeService_ListVersions':
    'ナレッジドキュメントバージョンの照会',
  'operation.KnowledgeService_PublishDocument': 'ナレッジドキュメントの公開',
  'operation.KnowledgeService_RemoveLink': 'ナレッジドキュメント関連付けの削除',
  'operation.KnowledgeService_RestoreDocument': 'ナレッジドキュメントの復元',
  'operation.KnowledgeService_ReviewDocument': 'ナレッジドキュメントの審査',
  'operation.KnowledgeService_RollbackDocument':
    'ナレッジドキュメントバージョンのロールバック',
  'operation.KnowledgeService_Search': 'ナレッジベースの検索',
  'operation.KnowledgeService_SubmitSearchFeedback':
    'ナレッジ検索結果のフィードバック',
  'operation.KnowledgeService_UpdateDocument': 'ナレッジドキュメントの編集',
  'operation.KnowledgeSpaceService_CreateSpace': 'ナレッジスペースの作成',
  'operation.KnowledgeSpaceService_DeleteSpace': 'ナレッジスペースの削除',
  'operation.KnowledgeSpaceService_GetSpace': 'ナレッジスペース詳細の照会',
  'operation.KnowledgeSpaceService_GetSpaceAcl': 'ナレッジスペース権限の照会',
  'operation.KnowledgeSpaceService_ListSpaces': 'ナレッジスペースの照会',
  'operation.KnowledgeSpaceService_SetSpaceAcl': 'ナレッジスペース権限の設定',
  'operation.KnowledgeSpaceService_UpdateSpace': 'ナレッジスペースの編集',
  'operation.LoginLogService_ListLoginLogs': 'ログインログの照会',
  'operation.MonitorAlertService_AckAlert': 'アラートイベントのACK',
  'operation.MonitorAlertService_AggregateAlerts':
    'アクティブアラート集約の照会',
  'operation.MonitorAlertService_BatchAckAlerts': 'アラートイベントの一括ACK',
  'operation.MonitorAlertService_BatchCloseAlerts':
    'アラートイベントの一括クローズ',
  'operation.MonitorAlertService_CloseAlert': 'アラートイベントのクローズ',
  'operation.MonitorAlertService_CommentAlert': 'アラートイベントへのコメント',
  'operation.MonitorAlertService_CreateAlertTicket':
    'アラートイベントのチケット化',
  'operation.MonitorAlertService_GetAlert': 'アラートイベント詳細の照会',
  'operation.MonitorAlertService_ListAlerts': 'アラートイベントの照会',
  'operation.MonitorAlertService_ListShiftAlertCounts':
    'オンコールシフト別アラート数の照会',
  'operation.MonitorAlertService_TransferAlert': 'アラートイベントの転送',
  'operation.MonitorAlertService_UnackAlert': 'アラートイベントのACK解除',
  'operation.MonitorAlertViewService_CreateAlertView':
    'アラート集約ビューの保存',
  'operation.MonitorAlertViewService_DeleteAlertView':
    'アラート集約ビューの削除',
  'operation.MonitorAlertViewService_ListAlertViews':
    'アラート集約ビューの照会',
  'operation.MonitorAlertViewService_ListMonitorChangeMarks':
    '変更マークの照会',
  'operation.MonitorAlertViewService_UpdateAlertView':
    'アラート集約ビューの変更',
  'operation.MonitorDatasourceService_CreateDatasource':
    'モニタリングデータソースの作成',
  'operation.MonitorDatasourceService_DeleteDatasource':
    'モニタリングデータソースの削除',
  'operation.MonitorDatasourceService_GetDatasource':
    'モニタリングデータソース詳細の照会',
  'operation.MonitorDatasourceService_ListDatasourceOptions':
    'データソース選択肢の照会',
  'operation.MonitorDatasourceService_ListDatasources':
    'モニタリングデータソースの照会',
  'operation.MonitorDatasourceService_ListLabelNames': 'ラベル名の補完',
  'operation.MonitorDatasourceService_ListLabelValues': 'ラベル値の補完',
  'operation.MonitorDatasourceService_ListMetricNames': 'メトリック名の補完',
  'operation.MonitorDatasourceService_QueryDatasource': 'インスタントクエリ',
  'operation.MonitorDatasourceService_QueryDatasourceRange': 'レンジクエリ',
  'operation.MonitorDatasourceService_TestDatasource':
    'データソース接続のテスト',
  'operation.MonitorDatasourceService_TestDatasourceConfig':
    'データソース接続設定のテスト',
  'operation.MonitorDatasourceService_UpdateDatasource':
    'モニタリングデータソースの編集',
  'operation.MonitorEngineService_GetEngineStatus': '評価エンジン状態の照会',
  'operation.MonitorEscalationService_CreateEscalation':
    'エスカレーションポリシーの作成',
  'operation.MonitorEscalationService_DeleteEscalation':
    'エスカレーションポリシーの削除',
  'operation.MonitorEscalationService_EstimateEscalation':
    'エスカレーション通知量の見積り',
  'operation.MonitorEscalationService_GetEscalation':
    'エスカレーションポリシー詳細の照会',
  'operation.MonitorEscalationService_ListEscalationOptions':
    'エスカレーションポリシー候補の照会',
  'operation.MonitorEscalationService_ListEscalations':
    'エスカレーションポリシーの照会',
  'operation.MonitorEscalationService_ListOncallGroupOptions':
    'オンコールグループ候補の照会',
  'operation.MonitorEscalationService_UpdateEscalation':
    'エスカレーションポリシーの編集',
  'operation.MonitorInhibitService_CreateInhibit': '抑制ルールの作成',
  'operation.MonitorInhibitService_DeleteInhibit': '抑制ルールの削除',
  'operation.MonitorInhibitService_GetInhibit': '抑制ルール詳細の照会',
  'operation.MonitorInhibitService_ListInhibits': '抑制ルールの照会',
  'operation.MonitorInhibitService_PreviewInhibit': '抑制ルールのプレビュー',
  'operation.MonitorInhibitService_UpdateInhibit': '抑制ルールの編集',
  'operation.MonitorMuteService_CreateMute': 'ミュートルールの作成',
  'operation.MonitorMuteService_DeleteMute': 'ミュートルールの削除',
  'operation.MonitorMuteService_GetMute': 'ミュートルール詳細の照会',
  'operation.MonitorMuteService_ListMutes': 'ミュートルールの照会',
  'operation.MonitorMuteService_PreviewMute':
    'ミュートルールヒットのプレビュー',
  'operation.MonitorMuteService_UpdateMute': 'ミュートルールの編集',
  'operation.MonitorRecordRuleService_CreateRecordRule':
    'レコーディングルールの作成',
  'operation.MonitorRecordRuleService_DeleteRecordRule':
    'レコーディングルールの削除',
  'operation.MonitorRecordRuleService_GetRecordRule':
    'レコーディングルール詳細の照会',
  'operation.MonitorRecordRuleService_ListRecordRules':
    'レコーディングルールの照会',
  'operation.MonitorRecordRuleService_ToggleRecordRule':
    'レコーディングルールの有効化・無効化',
  'operation.MonitorRecordRuleService_UpdateRecordRule':
    'レコーディングルールの編集',
  'operation.MonitorRecordRuleService_ValidateRecordRule':
    'レコーディングルールの検証',
  'operation.MonitorRuleGroupService_CreateRuleGroup': 'ルールグループの作成',
  'operation.MonitorRuleGroupService_DeleteRuleGroup': 'ルールグループの削除',
  'operation.MonitorRuleGroupService_ListGroupRoleScopes':
    'グループロール権限の照会',
  'operation.MonitorRuleGroupService_ListRuleGroups': 'ルールグループの照会',
  'operation.MonitorRuleGroupService_SetGroupRoleScopes':
    'グループロール権限の設定',
  'operation.MonitorRuleGroupService_UpdateRuleGroup': 'ルールグループの編集',
  'operation.MonitorRuleService_BatchRules': 'アラートルールの一括操作',
  'operation.MonitorRuleService_CloneRule': 'アラートルールのクローン',
  'operation.MonitorRuleService_CreateRule': 'アラートルールの作成',
  'operation.MonitorRuleService_DeleteRule': 'アラートルールの削除',
  'operation.MonitorRuleService_ExportRules': 'アラートルールのエクスポート',
  'operation.MonitorRuleService_GetRule': 'アラートルール詳細の照会',
  'operation.MonitorRuleService_GetRuleTemplatePack':
    '組み込みルールテンプレート詳細の照会',
  'operation.MonitorRuleService_GetRuleVersion': 'ルール過去バージョンの照会',
  'operation.MonitorRuleService_ImportRules': 'アラートルールのインポート',
  'operation.MonitorRuleService_ListMonitorRuleOptions': 'ルール設定候補の照会',
  'operation.MonitorRuleService_ListMonitorTargetOptions': '通知対象候補の照会',
  'operation.MonitorRuleService_ListRuleEvalRecords': 'ルール評価記録の照会',
  'operation.MonitorRuleService_ListRuleTemplatePacks':
    '組み込みルールテンプレートの照会',
  'operation.MonitorRuleService_ListRuleVersions': 'ルール変更履歴の照会',
  'operation.MonitorRuleService_ListRules': 'アラートルールの照会',
  'operation.MonitorRuleService_PreviewImportRules':
    'アラートルールインポートのプレビュー',
  'operation.MonitorRuleService_RollbackRule': 'アラートルールのロールバック',
  'operation.MonitorRuleService_SimulateRule':
    'アラートルールのシミュレーション',
  'operation.MonitorRuleService_ToggleRule': 'アラートルールの有効化・無効化',
  'operation.MonitorRuleService_UpdateRule': 'アラートルールの編集',
  'operation.MonitorRuleService_ValidateRuleExprs': 'ルール式の検証',
  'operation.MonitorStatsService_GetAlertEfficiency': 'アラート処理効率の照会',
  'operation.MonitorStatsService_GetAlertNoise': 'アラートノイズ低減効果の照会',
  'operation.MonitorStatsService_GetAlertOverview': 'アラート概要の照会',
  'operation.MonitorStatsService_GetAlertTop': 'アラートランキングの照会',
  'operation.MonitorStatsService_GetAlertTrend': 'アラートトレンドの照会',
  'operation.MonitorSubscriptionService_CreateAlertSubscription':
    'アラートサブスクリプションの作成',
  'operation.MonitorSubscriptionService_DeleteAlertSubscription':
    'アラートサブスクリプションの削除',
  'operation.MonitorSubscriptionService_GetAlertSubscription':
    'アラートサブスクリプション詳細の照会',
  'operation.MonitorSubscriptionService_ListAlertSubscriptions':
    'アラートサブスクリプションの照会',
  'operation.MonitorSubscriptionService_PreviewAlertSubscription':
    'アラートサブスクリプションヒットのプレビュー',
  'operation.MonitorSubscriptionService_UpdateAlertSubscription':
    'アラートサブスクリプションの編集',
  'operation.NotifyChannelService_CreateChannel': '通知チャネルの作成',
  'operation.NotifyChannelService_DeleteChannel': '通知チャネルの削除',
  'operation.NotifyChannelService_GetChannel': '通知チャネルの照会',
  'operation.NotifyChannelService_ListChannelHealth': 'チャネル健全性の照会',
  'operation.NotifyChannelService_ListChannelPlugins':
    '利用可能なチャネルプラグインの照会',
  'operation.NotifyChannelService_ListChannels': '通知チャネル一覧の照会',
  'operation.NotifyChannelService_SendTestEvent':
    'チャネルテストイベントの送信',
  'operation.NotifyChannelService_UpdateChannel': '通知チャネルの更新',
  'operation.NotifyDeadLetterService_GetDeadLetter':
    '通知デッドレター詳細の照会',
  'operation.NotifyDeadLetterService_ListDeadLetters':
    '通知デッドレター一覧の照会',
  'operation.NotifyDeadLetterService_ReplayDeadLetter':
    'デッドレターのリプレイ設定',
  'operation.NotifyDeliveryLogService_ListDeliveryLogs':
    '通知配信明細一覧の照会',
  'operation.NotifyDispatchService_GetDispatch': '通知送信タスク詳細の照会',
  'operation.NotifyDispatchService_ListDispatches': '通知送信タスク一覧の照会',
  'operation.NotifyEventService_GetEvent': '通知イベント詳細の照会',
  'operation.NotifyEventService_ListEvents': '通知イベント一覧の照会',
  'operation.NotifyEventService_ReplayEvent': '通知イベントの再送',
  'operation.NotifyProducerService_CreateProducer': '通知プロデューサーの作成',
  'operation.NotifyProducerService_DeleteProducer': '通知プロデューサーの削除',
  'operation.NotifyProducerService_GetProducer': '通知プロデューサーの照会',
  'operation.NotifyProducerService_ListProducers':
    '通知プロデューサー一覧の照会',
  'operation.NotifyProducerService_RotateProducerToken':
    'プロデューサートークンのローテーション',
  'operation.NotifyProducerService_UpdateProducer': '通知プロデューサーの更新',
  'operation.NotifyRouteService_CreateRoute': '通知ルーティングの作成',
  'operation.NotifyRouteService_DeleteRoute': '通知ルーティングの削除',
  'operation.NotifyRouteService_GetRoute': '通知ルーティングの照会',
  'operation.NotifyRouteService_ListRoutes': '通知ルーティング一覧の照会',
  'operation.NotifyRouteService_PreviewRouting': 'ルーティングシミュレーション',
  'operation.NotifyRouteService_UpdateRoute': '通知ルーティングの更新',
  'operation.NotifySilenceService_CreateSilence': 'サイレンスルールの作成',
  'operation.NotifySilenceService_DeleteSilence': 'サイレンスルールの削除',
  'operation.NotifySilenceService_GetSilence': 'サイレンスルールの照会',
  'operation.NotifySilenceService_ListSilences': 'サイレンスルール一覧の照会',
  'operation.NotifySilenceService_UpdateSilence': 'サイレンスルールの更新',
  'operation.NotifySubscriptionService_DeleteSubscription':
    'サブスクリプションの削除',
  'operation.NotifySubscriptionService_ListSubscriptions':
    'サブスクリプション一覧の照会',
  'operation.NotifySubscriptionService_UpsertSubscription':
    'サブスクリプションの保存',
  'operation.NotifyTemplateService_CreateTemplate': '通知テンプレートの作成',
  'operation.NotifyTemplateService_DeleteTemplate': '通知テンプレートの削除',
  'operation.NotifyTemplateService_GetTemplate': '通知テンプレートの照会',
  'operation.NotifyTemplateService_ListTemplates': '通知テンプレート一覧の照会',
  'operation.NotifyTemplateService_RenderTemplate': 'テンプレートプレビュー',
  'operation.NotifyTemplateService_UpdateTemplate': '通知テンプレートの更新',
  'operation.OncallGroupService_AddGroupMembers': 'グループメンバーの追加',
  'operation.OncallGroupService_CreateGroup': 'オンコールグループの作成',
  'operation.OncallGroupService_DeleteGroup': 'オンコールグループの削除',
  'operation.OncallGroupService_GetGroup': 'オンコールグループ詳細の照会',
  'operation.OncallGroupService_ListChangeLogs': 'オンコール変更記録の照会',
  'operation.OncallGroupService_ListGroupMembers': 'グループメンバーの照会',
  'operation.OncallGroupService_ListGroups': 'オンコールグループの照会',
  'operation.OncallGroupService_ListUserCandidates':
    'オンコールメンバー候補の照会',
  'operation.OncallGroupService_RemoveGroupMember': 'グループメンバーの削除',
  'operation.OncallGroupService_UpdateGroup': 'オンコールグループの編集',
  'operation.OncallGroupService_UpdateGroupMember':
    'グループメンバー役割の変更',
  'operation.OncallScheduleService_CreateOverride': 'オンコール代行の作成',
  'operation.OncallScheduleService_CreateSchedule':
    'オンコールスケジュールの作成',
  'operation.OncallScheduleService_DeleteSchedule':
    'オンコールスケジュールの削除',
  'operation.OncallScheduleService_GetCurrentDuty': '現在の当直者の照会',
  'operation.OncallScheduleService_GetNotificationStatus':
    'オンコール通知設定状態の照会',
  'operation.OncallScheduleService_GetSchedule':
    'オンコールスケジュール詳細の照会',
  'operation.OncallScheduleService_ListScheduleNotificationResults':
    'オンコール通知配信結果の照会',
  'operation.OncallScheduleService_ListSchedules':
    'オンコールスケジュールの照会',
  'operation.OncallScheduleService_ListShifts': 'シフトの照会',
  'operation.OncallScheduleService_PreviewSchedule': 'スケジュールのプレビュー',
  'operation.OncallScheduleService_RevokeOverride': 'オンコール代行の取り消し',
  'operation.OncallScheduleService_SendScheduleNotification':
    'オンコール通知の手動送信',
  'operation.OncallScheduleService_UpdateSchedule':
    'オンコールスケジュールの編集',
  'operation.OncallScheduleService_UpdateScheduleStatus':
    'オンコールスケジュールの有効化・無効化',
  'operation.OncallShareService_CreateShareLink':
    '公開オンコールアドレスの作成',
  'operation.OncallShareService_DeleteShareLink':
    '公開オンコールアドレスの無効化',
  'operation.OncallShareService_GetShareLinkToken':
    '公開オンコールアドレスの表示',
  'operation.OncallShareService_ListShareLinks': '公開オンコールアドレスの照会',
  'operation.OncallShareService_ResetShareLink':
    '公開オンコールアドレスのリセット',
  'operation.OperationLogService_ListOperationLogs': '操作ログの照会',
  'operation.PluginBundleService_DeleteBundle': 'プラグインバンドルの削除',
  'operation.PluginBundleService_GetBundle': 'プラグインバンドルの照会',
  'operation.PluginBundleService_ListAudits': 'プラグイン操作記録の照会',
  'operation.PluginBundleService_ListBundles': 'プラグインバンドル一覧の照会',
  'operation.PluginBundleService_ListDiscoveries':
    '検出済みプラグインファイルの照会',
  'operation.PluginBundleService_ListHosts':
    'プラグインホストインスタンスの照会',
  'operation.PluginBundleService_RegisterDiscovery':
    '検出済みプラグインファイルの登録',
  'operation.PluginBundleService_RestartBundle': 'プラグインバンドルの再起動',
  'operation.PluginBundleService_SetBundleEnabled':
    'プラグインバンドルの有効化・無効化',
  'operation.PluginBundleService_UpdateBundle': 'プラグインバンドルの更新',
  'operation.RoleService_CreateRole': 'ロールの作成',
  'operation.RoleService_DeleteRole': 'ロールの削除',
  'operation.RoleService_GetRole': 'ロール詳細の照会',
  'operation.RoleService_GetRolePermissions': 'ロール権限の照会',
  'operation.RoleService_ListOperations': '付与可能な操作の照会',
  'operation.RoleService_ListPermissionCatalog': '権限カタログの照会',
  'operation.RoleService_ListRoles': 'ロール一覧の照会',
  'operation.RoleService_SetRolePermissions': 'ロール権限の設定',
  'operation.RoleService_UpdateRole': 'ロールの更新',
  'operation.SystemConfigService_GetSystemConfig': 'システム設定の照会',
  'operation.SystemConfigService_GetSystemLogo': 'システムLogoの表示',
  'operation.SystemConfigService_UpdateSystemConfig': 'システム設定の更新',
  'operation.SystemConfigService_UploadSystemLogo':
    'システムLogoのアップロード',
  'operation.SystemStatusService_GetSystemStatusOverview':
    'システムステータスの表示',
  'operation.TelemetryAuditService_ListQueryAudits':
    'ログ・トレース照会監査の照会',
  'operation.TelemetryCollectService_ListCollectCoverage':
    '収集カバレッジの照会',
  'operation.TelemetryCollectService_RenderCollectManifest':
    '収集取り込みマニフェストの生成',
  'operation.TelemetryDatasourceService_CreateTelemetryDatasource':
    'ログ・トレースデータソースの作成',
  'operation.TelemetryDatasourceService_DeleteTelemetryDatasource':
    'ログ・トレースデータソースの削除',
  'operation.TelemetryDatasourceService_GetTelemetryDatasource':
    'ログ・トレースデータソース詳細の照会',
  'operation.TelemetryDatasourceService_ListTelemetryDatasourceOptions':
    'ログ・トレースデータソース選択肢の照会',
  'operation.TelemetryDatasourceService_ListTelemetryDatasources':
    'ログ・トレースデータソースの照会',
  'operation.TelemetryDatasourceService_TestTelemetryDatasource':
    'ログ・トレースデータソース接続のテスト',
  'operation.TelemetryDatasourceService_TestTelemetryDatasourceConfig':
    'ログ・トレースデータソース設定のテスト',
  'operation.TelemetryDatasourceService_UpdateTelemetryDatasource':
    'ログ・トレースデータソースの編集',
  'operation.TelemetryLinkService_CreateLinkRule':
    'ログ・トレース関連ルールの作成',
  'operation.TelemetryLinkService_DeleteLinkRule':
    'ログ・トレース関連ルールの削除',
  'operation.TelemetryLinkService_ListLinkRules':
    'ログ・トレース関連ルールの照会',
  'operation.TelemetryLinkService_ResolveTelemetryLink':
    'ログ・トレースリンクの解決',
  'operation.TelemetryLinkService_UpdateLinkRule':
    'ログ・トレース関連ルールの編集',
  'operation.TelemetryLogService_CheckLogExport': 'ログのエクスポート',
  'operation.TelemetryLogService_CheckLogNative': 'ネイティブクエリの使用',
  'operation.TelemetryLogService_GetLogContext': 'ログコンテキストの照会',
  'operation.TelemetryLogService_GetLogHistogram': 'ログ件数分布の照会',
  'operation.TelemetryLogService_ListLogFieldValues': 'ログフィールド値の照会',
  'operation.TelemetryLogService_ListLogFields': 'ログフィールドの照会',
  'operation.TelemetryLogService_SearchLogs': 'ログの検索',
  'operation.TelemetryMaskService_CheckUnmask': '非マスキング内容の表示',
  'operation.TelemetryMaskService_CreateMaskRule': 'マスキングルールの作成',
  'operation.TelemetryMaskService_DeleteMaskRule': 'マスキングルールの削除',
  'operation.TelemetryMaskService_ListMaskRules': 'マスキングルールの照会',
  'operation.TelemetryMaskService_TestMaskRule': 'マスキングルールのテスト',
  'operation.TelemetryMaskService_UpdateMaskRule': 'マスキングルールの編集',
  'operation.TelemetrySavedQueryService_CreateSavedQuery':
    'ログ・トレースクエリの保存',
  'operation.TelemetrySavedQueryService_DeleteSavedQuery':
    '保存済みログ・トレースクエリの削除',
  'operation.TelemetrySavedQueryService_ListSavedQueries':
    '保存済みログ・トレースクエリの照会',
  'operation.TelemetrySavedQueryService_UpdateSavedQuery':
    '保存済みログ・トレースクエリの変更',
  'operation.TelemetryScopeService_CreateScopeRule':
    'ログ・トレーススコープルールの作成',
  'operation.TelemetryScopeService_DeleteScopeRule':
    'ログ・トレーススコープルールの削除',
  'operation.TelemetryScopeService_ListScopeRules':
    'ログ・トレーススコープルールの照会',
  'operation.TelemetryScopeService_UpdateScopeRule':
    'ログ・トレーススコープルールの編集',
  'operation.TelemetrySettingService_GetTelemetrySettings':
    'ログ・トレース設定の表示',
  'operation.TelemetrySettingService_GetTelemetryStatus':
    'ログ・トレース利用可能状態の表示',
  'operation.TelemetrySettingService_UpdateTelemetrySettings':
    'ログ・トレース設定の変更',
  'operation.TelemetryTraceService_GetTrace': 'トレース詳細の照会',
  'operation.TelemetryTraceService_ListTraceOperations':
    'トレース操作一覧の照会',
  'operation.TelemetryTraceService_ListTraceServices':
    'トレースサービス一覧の照会',
  'operation.TelemetryTraceService_SearchTraces': 'トレースの検索',
  'operation.TicketCatalogService_CreateCategory': 'チケットカテゴリの作成',
  'operation.TicketCatalogService_CreateTemplate': 'チケットテンプレートの作成',
  'operation.TicketCatalogService_DeleteCategory': 'チケットカテゴリの削除',
  'operation.TicketCatalogService_DeleteTemplate': 'チケットテンプレートの削除',
  'operation.TicketCatalogService_GetTemplate':
    'チケットテンプレート詳細の照会',
  'operation.TicketCatalogService_ListCatalog': 'サービスカタログの照会',
  'operation.TicketCatalogService_ListFieldSources':
    'フォームフィールドのデータソースの照会',
  'operation.TicketCatalogService_ListManagedCatalog':
    '完全なサービスカタログの照会',
  'operation.TicketCatalogService_UpdateCategory': 'チケットカテゴリの更新',
  'operation.TicketCatalogService_UpdateTemplate': 'チケットテンプレートの更新',
  'operation.TicketService_AddTicketComment': 'チケットコメントの投稿',
  'operation.TicketService_CreateTicket': 'チケットの提出',
  'operation.TicketService_GetTicket': 'チケット詳細の照会',
  'operation.TicketService_GetTicketStats': 'チケット統計の照会',
  'operation.TicketService_ListFieldOptions': 'フォームフィールド候補の照会',
  'operation.TicketService_ListMyTickets': '自分のチケットの照会',
  'operation.TicketService_ListTicketComments': 'チケットコメントの照会',
  'operation.TicketService_ListTickets': 'すべてのチケットの照会',
  'operation.TicketService_RateTicket': 'チケットの評価',
  'operation.TicketService_UpdateTicketForm': 'チケットフォームの変更',
  'operation.UserService_BindUserRoles': 'ユーザーロールの設定',
  'operation.UserService_CreateUser': 'ユーザーの作成',
  'operation.UserService_DeleteUser': 'ユーザーの削除',
  'operation.UserService_GetUser': 'ユーザー詳細の照会',
  'operation.UserService_ListUserRoles': 'ユーザーロールの照会',
  'operation.UserService_ListUsers': 'ユーザー一覧の照会',
  'operation.UserService_ResetUserPassword': 'ユーザーパスワードのリセット',
  'operation.UserService_UpdateUser': 'ユーザープロフィールの更新',
  'operation.UserService_UpdateUserStatus': 'ユーザー状態の変更',
  'operation.WorkflowConfigService_CreateClient': 'クライアント資格情報の作成',
  'operation.WorkflowConfigService_CreateDelegation': '委任設定の追加',
  'operation.WorkflowConfigService_CreateWebhook':
    'Webhookエンドポイントの作成',
  'operation.WorkflowConfigService_DeleteClient': 'クライアント資格情報の削除',
  'operation.WorkflowConfigService_DeleteDelegation': '委任設定の削除',
  'operation.WorkflowConfigService_DeleteWebhook':
    'Webhookエンドポイントの削除',
  'operation.WorkflowConfigService_GetCalendar': '営業日カレンダーの照会',
  'operation.WorkflowConfigService_ListClients': 'クライアント資格情報の照会',
  'operation.WorkflowConfigService_ListMyDelegations': '自分の委任設定の照会',
  'operation.WorkflowConfigService_ListWebhooks': 'Webhookエンドポイントの照会',
  'operation.WorkflowConfigService_RotateClientToken':
    'クライアントトークンのリセット',
  'operation.WorkflowConfigService_UpdateCalendar': '営業日カレンダーの更新',
  'operation.WorkflowConfigService_UpdateClient': 'クライアント資格情報の更新',
  'operation.WorkflowConfigService_UpdateWebhook':
    'Webhookエンドポイントの更新',
  'operation.WorkflowDefinitionService_CreateDefinition': 'プロセス定義の作成',
  'operation.WorkflowDefinitionService_DeleteDefinition': 'プロセス定義の削除',
  'operation.WorkflowDefinitionService_GetDefinition': 'プロセス定義詳細の照会',
  'operation.WorkflowDefinitionService_GetDefinitionVersion':
    'プロセスバージョン詳細の照会',
  'operation.WorkflowDefinitionService_ListDefinitionVersions':
    'プロセスバージョン一覧の照会',
  'operation.WorkflowDefinitionService_ListDefinitions':
    'プロセス定義一覧の照会',
  'operation.WorkflowDefinitionService_PublishDefinition': 'プロセス定義の公開',
  'operation.WorkflowDefinitionService_SaveDefinitionDraft':
    'プロセス草稿の保存',
  'operation.WorkflowDefinitionService_SimulateDefinition':
    'プロセスのシミュレーション実行',
  'operation.WorkflowDefinitionService_UpdateDefinition': 'プロセス定義の更新',
  'operation.WorkflowInstanceService_CancelInstance': 'プロセスの取り下げ',
  'operation.WorkflowInstanceService_GetInstance':
    'プロセスインスタンス詳細の照会',
  'operation.WorkflowInstanceService_HandoverTasks': '未処理タスクの引継ぎ',
  'operation.WorkflowInstanceService_ListInstances':
    'すべてのプロセスインスタンスの照会',
  'operation.WorkflowInstanceService_ListMyInstances':
    '自分が開始したプロセスの照会',
  'operation.WorkflowInstanceService_RetryInstanceJob': '自動タスクのリトライ',
  'operation.WorkflowInstanceService_SignalInstance': 'プロセスシグナルの送信',
  'operation.WorkflowInstanceService_SkipInstanceJob': '待機ノードのスキップ',
  'operation.WorkflowInstanceService_StartInstance': 'プロセスの開始',
  'operation.WorkflowInstanceService_TerminateInstance': 'プロセスの終了',
  'operation.WorkflowOpenService_OpenCancelInstance':
    'オープンAPI：プロセスの取り下げ',
  'operation.WorkflowOpenService_OpenGetInstance':
    'オープンAPI：プロセスの照会',
  'operation.WorkflowOpenService_OpenSignalInstance':
    'オープンAPI：シグナルの送信',
  'operation.WorkflowOpenService_OpenStartInstance':
    'オープンAPI：プロセスの開始',
  'operation.WorkflowTaskService_AddSignTask': '承認者の追加',
  'operation.WorkflowTaskService_ApproveTask': 'タスクの承認',
  'operation.WorkflowTaskService_DelegateTask': 'タスクの委任',
  'operation.WorkflowTaskService_ListCcTasks': '自分へのCCタスクの照会',
  'operation.WorkflowTaskService_ListDoneTasks': '自分の処理済みタスクの照会',
  'operation.WorkflowTaskService_ListReturnTargets': '差し戻し可能ノードの照会',
  'operation.WorkflowTaskService_ListTodoTasks': '自分の未処理タスクの照会',
  'operation.WorkflowTaskService_ListUserCandidates':
    'プロセスで選択可能なユーザーの照会',
  'operation.WorkflowTaskService_ReassignTask': 'タスクの再割り当て',
  'operation.WorkflowTaskService_RejectTask': 'タスクの拒否',
  'operation.WorkflowTaskService_ReturnTask': 'タスクの差し戻し',
  'operation.WorkflowTaskService_TransferTask': 'タスクの転送',
  'operation.UserService_ResetUserMfa': 'ユーザーMFAのリセット',
};
