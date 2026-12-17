/** CI/CD：メニュー / 要素権限 / 列挙型 / 共通ログパネル / ワークベンチ / アプリケーション / パイプライン / 実行 / リリース / 統計 / 管理 */
export default {
  // メニュー / 要素権限
  'menu.cicd': 'CI/CD',
  'menu.cicd.workbench': 'ワークベンチ',
  'menu.cicd.app': 'アプリケーション',
  'menu.cicd.app-detail': 'アプリケーション詳細',
  'menu.cicd.pipeline': 'パイプライン',
  'menu.cicd.pipeline-detail': 'パイプライン詳細',
  'menu.cicd.run': '実行履歴',
  'menu.cicd.run-detail': '実行詳細',
  'menu.cicd.release': 'リリース履歴',
  'menu.cicd.release-detail': 'リリース詳細',
  'menu.cicd.stats': '統計',
  'menu.cicd.admin': '管理',
  'menu.cicd.project': 'プロジェクト',
  'menu.cicd.project-detail': 'プロジェクト詳細',
  'menu.cicd.integration': '連携',
  'menu.cicd.runner': 'ランナー',
  'menu.cicd.overview': '概要',
  'permission.cicd.app.create': 'アプリケーション登録',
  'permission.cicd.app.edit': 'アプリケーション / 環境バインドの編集',
  'permission.cicd.app.delete': 'アプリケーションの削除',
  'permission.cicd.app.release': 'リリース / ロールバック',
  'permission.cicd.app.lock': '環境のロック / ロック解除',
  'permission.cicd.pipeline.create': 'パイプラインの作成',
  'permission.cicd.pipeline.edit': 'パイプラインの編集',
  'permission.cicd.pipeline.delete': 'パイプラインの削除',
  'permission.cicd.pipeline.run': 'パイプラインの実行',
  'permission.cicd.pipeline.token': 'API トリガートークン',
  'permission.cicd.run.cancel': '実行のキャンセル',
  'permission.cicd.run.rerun': '再実行',
  'permission.cicd.release.cancel': 'リリースのキャンセル',
  'permission.cicd.project.create': 'プロジェクトの作成',
  'permission.cicd.project.edit': 'プロジェクトの編集',
  'permission.cicd.project.delete': 'プロジェクトの削除',
  'permission.cicd.project.env': '環境の管理',
  'permission.cicd.project.credential': 'プロジェクトクレデンシャル',
  'permission.cicd.project.scope': 'データスコープ',
  'permission.cicd.integration.scm': 'コードソースの管理',
  'permission.cicd.integration.registry': 'イメージレジストリの管理',
  'permission.cicd.integration.credential': 'グローバルクレデンシャルの管理',
  'permission.cicd.integration.webhook': 'webhook 配信',
  'permission.cicd.integration.identity':
    'コードプラットフォームアカウントバインドの管理',
  'permission.cicd.runner.create': 'ランナーの登録',
  'permission.cicd.runner.edit': 'ランナーの編集',
  'permission.cicd.runner.token': '接続トークンのリセット',
  'permission.cicd.runner.delete': 'ランナーの削除',
  'permission.cicd.overview.maintenance': 'メンテナンスモード / プローブ',

  // 列挙型
  'enum.cicd.envClass.dev': '開発',
  'enum.cicd.envClass.test': 'テスト',
  'enum.cicd.envClass.staging': 'ステージング',
  'enum.cicd.envClass.prod': '本番',
  'enum.cicd.level.1': 'ビューア',
  'enum.cicd.level.2': '開発',
  'enum.cicd.level.3': 'リリース',
  'enum.cicd.level.4': '管理者',
  'enum.cicd.appKind.1': 'コンテナサービス',
  'enum.cicd.appKind.2': '静的サイト',
  'enum.cicd.appKind.3': 'ホストアプリケーション',
  'enum.cicd.appKind.4': 'アーティファクトのみ',
  'enum.cicd.scmKind.1': 'GitLab',
  'enum.cicd.scmKind.2': 'GitHub',
  'enum.cicd.scmKind.3': 'Gitea',
  'enum.cicd.scmKind.4': 'Gitee',
  'enum.cicd.registryKind.1': '汎用 Registry',
  'enum.cicd.registryKind.2': 'Harbor',
  'enum.cicd.credentialKind.1': '単一シークレット',
  'enum.cicd.credentialKind.2': 'ユーザー名 + パスワード',
  'enum.cicd.executor.1': 'Docker',
  'enum.cicd.executor.2': 'Kubernetes',
  'enum.cicd.pipelineSource.1': 'プラットフォーム編集',
  'enum.cicd.pipelineSource.2': 'リポジトリファイル',
  'enum.cicd.deployMethod.1': 'イメージ更新',
  'enum.cicd.deployMethod.2': 'マニフェストディレクトリ',
  'enum.cicd.deployMethod.3': 'Helm',
  'enum.cicd.trigger.1': '手動',
  'enum.cicd.trigger.2': 'プッシュ',
  'enum.cicd.trigger.3': 'タグ',
  'enum.cicd.trigger.4': 'マージリクエスト',
  'enum.cicd.trigger.5': 'スケジュール',
  'enum.cicd.trigger.6': 'API',
  'enum.cicd.trigger.7': '上流',
  'enum.cicd.trigger.8': 'リリース',
  'enum.cicd.runStatus.1': '待機中',
  'enum.cicd.runStatus.2': 'キュー待ち',
  'enum.cicd.runStatus.3': '実行中',
  'enum.cicd.runStatus.4': '成功',
  'enum.cicd.runStatus.5': '失敗',
  'enum.cicd.runStatus.6': 'キャンセル済み',
  'enum.cicd.runStatus.7': '結果不明',
  'enum.cicd.jobStatus.1': '前提待ち',
  'enum.cicd.jobStatus.2': 'キュー待ち',
  'enum.cicd.jobStatus.3': '実行中',
  'enum.cicd.jobStatus.4': '外部待ち',
  'enum.cicd.jobStatus.5': '成功',
  'enum.cicd.jobStatus.6': '失敗',
  'enum.cicd.jobStatus.7': 'キャンセル済み',
  'enum.cicd.jobStatus.8': 'スキップ済み',
  'enum.cicd.jobStatus.9': '結果不明',
  'enum.cicd.stepStatus.0': '未開始',
  'enum.cicd.stepStatus.1': '実行中',
  'enum.cicd.stepStatus.2': '成功',
  'enum.cicd.stepStatus.3': '失敗',
  'enum.cicd.stepStatus.4': 'スキップ済み',
  'enum.cicd.stepStatus.5': 'キャンセル済み',
  'enum.cicd.failureClass.user': 'コード',
  'enum.cicd.failureClass.config': '設定',
  'enum.cicd.failureClass.policy': 'ポリシー',
  'enum.cicd.failureClass.infra': 'インフラ',
  'enum.cicd.releaseKind.1': 'リリース',
  'enum.cicd.releaseKind.2': 'ロールバック',
  'enum.cicd.releaseKind.3': '設定のみ適用',
  'enum.cicd.releaseStatus.1': '承認待ち',
  'enum.cicd.releaseStatus.2': 'キュー待ち',
  'enum.cicd.releaseStatus.3': '実行中',
  'enum.cicd.releaseStatus.4': '成功',
  'enum.cicd.releaseStatus.5': '失敗',
  'enum.cicd.releaseStatus.6': '承認却下',
  'enum.cicd.releaseStatus.7': 'キャンセル済み',
  'enum.cicd.deliveryResult.1': 'トリガー済み',
  'enum.cicd.deliveryResult.2': 'スキップ済み',
  'enum.cicd.deliveryResult.3': '失敗',
  'enum.cicd.webhookState.pending': '作成待ち',
  'enum.cicd.webhookState.pending.hint':
    'webhook はまだ自動作成されていません。コードプラットフォームでコードソースの配信アドレスを使って手動設定すれば同じようにトリガーでき、最初の配信を受け取るとここは「接続済み」になります',
  'enum.cicd.webhookState.ok': '接続済み',
  'enum.cicd.webhookState.ok.hint':
    'コードプラットフォームの webhook は接続済みです：自動作成されている、または手動設定した webhook の配信を受け取っています',
  'enum.cicd.webhookState.manual': '手動設定が必要',
  'enum.cicd.webhookState.manual.hint':
    'トークンの権限が不足しているため webhook を自動作成できません：コードプラットフォームでコードソースの配信アドレスを使って手動設定してください。設定すればすぐトリガーでき、最初の配信を受け取るとここは「接続済み」になります',
  'enum.cicd.webhookState.failed': '作成失敗',
  'enum.cicd.webhookState.failed.hint':
    'webhook の自動作成に失敗しました：コードプラットフォームでコードソースの配信アドレスを使って手動設定してください。設定すればすぐトリガーでき、最初の配信を受け取るとここは「接続済み」になります',

  // 共通ログパネル
  'component.log.keyword': 'キーワード検索',
  'component.log.toBottom': '末尾へ',
  'component.log.copy': 'すべてコピー',
  'component.log.copied': 'コピーしました',
  'component.log.copyFailed': 'コピーに失敗しました',
  'component.log.download': 'ダウンロード',
  'component.log.clear': 'クリア',
  'component.log.wrap': '折り返し',
  'component.log.lineNo': '行番号',
  'component.log.time': 'タイムスタンプ',
  'component.log.follow': '追従',
  'component.log.linkCopied': 'この行のリンクをコピーしました',
  'component.log.lines': '{n} 行',
  'component.log.dropped':
    '先頭の {n} 行を省略しました（全文はダウンロードしてください）',
  'component.log.empty': 'ログはありません',

  // 共通
  'pages.cicd.common.name': '名称',
  'pages.cicd.common.description': '説明',
  'pages.cicd.common.project': 'プロジェクト',
  'pages.cicd.common.needLevel':
    'このプロジェクトで少なくとも「{level}」レベルが必要です',
  'pages.cicd.common.variables': '変数',
  'pages.cicd.common.yes': 'はい',
  'pages.cicd.common.no': 'いいえ',
  'pages.cicd.common.loading': '読み込み中…',
  'pages.cicd.variables.add': '変数を追加',
  'pages.cicd.variables.invalid':
    '変数名は英字またはアンダースコアで始まり、英数字とアンダースコアのみで一意であること。値は 4096 文字まで',
  'pages.cicd.duration.day': '{n} 日',
  'pages.cicd.duration.hour': '{n} 時間',
  'pages.cicd.duration.minute': '{n} 分',
  'pages.cicd.duration.second': '{n} 秒',
  'pages.cicd.ago': '{text}前',
  'pages.cicd.ago.now': 'たった今',
  'pages.cicd.token.ok': '保存しました',
  'pages.cicd.token.warning':
    'トークンの平文は今回のみ表示され、閉じた後は再取得できません。今すぐ保存してください',
  'pages.cicd.maintenance.banner':
    'CI/CD はメンテナンスモードです：新しいトリガー（手動 / webhook / スケジュール / API）を受け付けません。進行中の実行は通常どおり続行します',

  // エラーコード
  'pages.cicd.error.conflict':
    'データが他の人によって更新されています。再読み込みして再試行してください',
  'pages.cicd.error.secretUnavailable':
    'サーバーにマスターキーが設定されていないため、シークレットを保存できません',
  'pages.cicd.error.forbidden': '権限がありません',
  'pages.cicd.error.maintenance':
    'CI/CD はメンテナンスモードのため、新しいトリガーを受け付けません',
  'pages.cicd.error.projectExists':
    '同名のプロジェクト名または識別子が既に存在します',
  'pages.cicd.error.projectInUse':
    'プロジェクトにアプリケーション、パイプライン、スタックが残っているため削除できません',
  'pages.cicd.error.envExists': '同名の環境が既に存在します',
  'pages.cicd.error.envInUse':
    'この環境にバインドされたアプリケーションが残っているため削除できません',
  'pages.cicd.error.envLocked': '環境はロックされています',
  'pages.cicd.error.credentialExists': '同名のクレデンシャルが既に存在します',
  'pages.cicd.error.scmExists': '同名のコードソースが既に存在します',
  'pages.cicd.error.scmInUse':
    'このコードソースを参照するアプリケーションが残っているため削除できません',
  'pages.cicd.error.scmUnreachable':
    'コードプラットフォームに到達できないか、トークンが無効です',
  'pages.cicd.error.registryExists': '同名のイメージレジストリが既に存在します',
  'pages.cicd.error.registryInUse':
    'このイメージレジストリを参照するアプリケーションが残っているため削除できません',
  'pages.cicd.error.runnerExists': '同名のランナーが既に存在します',
  'pages.cicd.error.appExists':
    'プロジェクト内に同名のアプリケーションが既に存在します',
  'pages.cicd.error.pipelineExists': '同名のパイプラインが既に存在します',
  'pages.cicd.error.pipelineInvalid': 'パイプライン定義が不正です',
  'pages.cicd.error.pipelineDisabled': 'パイプラインは無効化されています',
  'pages.cicd.error.inputsInvalid': '入力が不正です',
  'pages.cicd.error.runFinished': '実行は終了しています',
  'pages.cicd.error.runActive': '実行はまだ終了していません',
  'pages.cicd.error.quotaExceeded':
    'プロジェクトの同時実行数が上限に達したため、新しい実行はキューで待機します',
  'pages.cicd.error.releaseConflict':
    'このアプリケーションはこの環境で進行中のリリースがあります',
  'pages.cicd.error.releaseInvalid':
    'リリースが昇格順序を満たさないか、パラメータが不正です',
  'pages.cicd.error.releaseFinished': 'リリースは終了しています',
  'pages.cicd.error.approvalUnavailable': '承認フローが利用できません',

  // ワークベンチ
  'pages.cicd.workbench.apps': '自分の担当アプリケーション',
  'pages.cicd.workbench.allApps': 'すべてのアプリケーション',
  'pages.cicd.workbench.noApps': '担当するアプリケーションはまだありません',
  'pages.cicd.workbench.prodVersion': '本番バージョン',
  'pages.cicd.workbench.favorites': 'お気に入りのパイプライン',
  'pages.cicd.workbench.allPipelines': 'すべてのパイプライン',
  'pages.cicd.workbench.noFavorites':
    '一覧の星マークでお気に入りに追加できます',
  'pages.cicd.workbench.pending': '自分の対応待ち',
  'pages.cicd.workbench.noPending': '対応待ちの項目はありません',
  'pages.cicd.workbench.recentReleases': '自分の最近のリリース',
  'pages.cicd.workbench.noReleases': 'リリースを開始したことはまだありません',

  // アプリケーション
  'pages.cicd.app.create': 'アプリケーション登録',
  'pages.cicd.app.search.placeholder': '名称 / リポジトリ / 説明で検索',
  'pages.cicd.app.mine': '自分の担当のみ',
  'pages.cicd.app.column.repo': 'リポジトリ',
  'pages.cicd.app.column.owner': '担当者',
  'pages.cicd.app.column.webhook': 'webhook',
  'pages.cicd.app.column.lastRun': '最終ビルド',
  'pages.cicd.app.column.kind': '種類',
  'pages.cicd.app.neverBuilt': '未ビルド',
  'pages.cicd.app.currentVersion': '現在のバージョン',
  'pages.cicd.app.neverReleased': '未リリース',
  'pages.cicd.app.pendingConfig': '設定未反映',
  'pages.cicd.app.loadFailed': 'アプリケーションの読み込みに失敗しました',
  'pages.cicd.app.runMain': 'ビルドを実行',
  'pages.cicd.app.edit.title': 'アプリケーションの編集：{name}',
  'pages.cicd.app.delete.title': 'アプリケーション「{name}」を削除しますか？',
  'pages.cicd.app.delete.description':
    'プラットフォームによるこのアプリケーションの管理を解除します：パイプラインを無効化して削除し、未終了の実行とリリースをキャンセルします。コードプラットフォーム上の webhook は削除されないため、必要に応じて手動で削除してください。クラスタ内のワークロードはそのまま残り、実行とリリースの記録は保持期間どおり保持されます。',
  'pages.cicd.app.tab.envs': '環境',
  'pages.cicd.app.tab.versions': 'バージョン',
  'pages.cicd.app.tab.pipelines': 'パイプライン',
  'pages.cicd.app.tab.runs': '実行',
  'pages.cicd.app.tab.releases': 'リリース履歴',
  'pages.cicd.app.noEnvs':
    'プロジェクトにまだ環境がありません：まず「管理 → プロジェクト」で環境を追加してください',
  'pages.cicd.app.envUnbound': 'デプロイ方式は未バインドです',
  'pages.cicd.app.bindEnv': 'バインドする',
  'pages.cicd.app.form.name.tooltip':
    'デフォルトのワークロード名とイメージ名も兼ねます：小文字英字で始まり、英字・数字・ハイフン',
  'pages.cicd.app.form.name.rule':
    '小文字英字で始まり、小文字英字・数字・ハイフンのみ、最大 64 文字',
  'pages.cicd.app.form.defaultBranch': 'デフォルトブランチ',
  'pages.cicd.app.form.registry': 'イメージレジストリ',
  'pages.cicd.app.form.registry.tooltip':
    'ビルドしたイメージはここへプッシュされます。未選択の場合はビルドのみ行いプッシュしません',
  'pages.cicd.app.form.imageRepo': 'イメージパス',
  'pages.cicd.app.form.imageRepo.tooltip':
    'レジストリアドレスとタグを含みません。空欄 = <プロジェクト識別子>/<アプリケーション名>',
  'pages.cicd.app.form.owner.tooltip':
    '自動トリガーの実行と自動デプロイは担当者として実行されます：権限とデータスコープは担当者に対して判定されます',
  'pages.cicd.app.form.cmdbCi': 'CMDB リソース',
  'pages.cicd.app.form.cmdbCi.tooltip':
    '関連付ける CMDB リソース ID（任意）：障害と変更を関連付ける際に、これを使ってこのアプリケーションのリリースを特定します',
  'pages.cicd.app.form.enabled.tooltip':
    '無効化すると自動トリガーを受け付けなくなります',

  // 環境バインド
  'pages.cicd.appEnv.title': '環境バインド：{env}',
  'pages.cicd.appEnv.hint':
    '保存すると設定は「未反映」とマークされます：一回のリリース（または「設定のみ適用」）でクラスタに反映されます',
  'pages.cicd.appEnv.method': 'デプロイ方式',
  'pages.cicd.appEnv.workloadKind': 'ワークロード種別',
  'pages.cicd.appEnv.workloadName': 'ワークロード名',
  'pages.cicd.appEnv.workloadName.tooltip':
    '対象クラスタに既にあるワークロード。空欄 = アプリケーション名',
  'pages.cicd.appEnv.container': 'コンテナ名',
  'pages.cicd.appEnv.sameAsApp': 'アプリケーション名と同じ',
  'pages.cicd.appEnv.firstContainer': '最初のコンテナ',
  'pages.cicd.appEnv.manifestPath': 'マニフェストディレクトリ',
  'pages.cicd.appEnv.manifestPath.tooltip': `リポジトリ内の Kubernetes マニフェストディレクトリ。リリース時に \${IMAGE} などの変数をレンダリングしてマルチドキュメントを apply します`,
  'pages.cicd.appEnv.chartPath': 'Chart ディレクトリ',
  'pages.cicd.appEnv.chartPath.tooltip':
    'アプリケーションのコードリポジトリ内の Helm Chart ディレクトリ（モノリポの場合はアプリケーションサブディレクトリからの相対）。リリース時にバージョンのコミットからこのディレクトリを読み込んで Chart パッケージに固め、クラスタでレンダリングしてインストールします。Chart.yaml が必須で、最大 200 ファイル、合計 2 MiB まで。Helm リポジトリとはどちらか一方',
  'pages.cicd.appEnv.chartPath.oneOf':
    'Helm リポジトリを選択するか Chart ディレクトリを入力してください（どちらか一方）',
  'pages.cicd.appEnv.chart': 'Chart 名',
  'pages.cicd.appEnv.chartVersion': 'Chart バージョン',
  'pages.cicd.appEnv.releaseName': 'Release 名',
  'pages.cicd.appEnv.imageKey': 'イメージキー',
  'pages.cicd.appEnv.imageKey.tooltip':
    'values 内のイメージの親キー（例：image）。リリース時に repository / tag を注入します',
  'pages.cicd.appEnv.values': 'values 上書き',
  'pages.cicd.appEnv.values.tooltip': `YAML テキスト。\${IMAGE} などの変数を含められます`,
  'pages.cicd.appEnv.helmRepo': 'Helm リポジトリ',
  'pages.cicd.appEnv.configure': '設定',
  'pages.cicd.appEnv.unbind': 'バインド解除',
  'pages.cicd.appEnv.unbind.title': '「{env}」のバインドを解除しますか？',
  'pages.cicd.appEnv.unbind.description':
    '解除後はこの環境へリリースできません。クラスタ内のワークロードはそのまま残ります。',
  'pages.cicd.appEnv.unbound': 'バインド解除済み',

  // 環境ロック / 承認
  'pages.cicd.env.lock': '環境をロック',
  'pages.cicd.env.unlock': '環境のロックを解除',
  'pages.cicd.env.lock.title': '環境「{env}」をロックしますか？',
  'pages.cicd.env.lock.description':
    'ロック中はすべてのリリースが拒否され、ロック者と理由が表示されます（結合テスト中の上書き防止）。ロックとロック解除にはプロジェクトで少なくとも「開発」レベルが、本番系環境には「管理者」レベルが必要です。ロック解除はロック者または「管理者」レベルのみ行えます。',
  'pages.cicd.env.lock.reason': 'ロック理由（入力を推奨）',
  'pages.cicd.env.unlock.title': '環境「{env}」のロックを解除しますか？',
  'pages.cicd.env.unlock.description':
    '現在 {user} がロックしています：{reason}',
  'pages.cicd.env.locked': 'ロック済み',
  'pages.cicd.env.unlocked': 'ロック解除済み',
  'pages.cicd.env.lockedBy': '{user} がロック：{reason}',
  'pages.cicd.env.lockedTag': 'ロック中',
  'pages.cicd.env.approvalRequired': '要承認',

  // 接続ウィザード
  'pages.cicd.wizard.step.repo': 'リポジトリの選択',
  'pages.cicd.wizard.step.pipeline': 'ビルドパイプライン',
  'pages.cicd.wizard.step.app': 'アプリケーションと環境',
  'pages.cicd.wizard.prev': '前へ',
  'pages.cicd.wizard.next': '次へ',
  'pages.cicd.wizard.submit': '接続を完了',
  'pages.cicd.wizard.project.placeholder':
    'プロジェクトを選択（開発レベル以上が必要）',
  'pages.cicd.wizard.scm': 'コードソース',
  'pages.cicd.wizard.scm.placeholder': 'コードソースを選択',
  'pages.cicd.wizard.repo': 'リポジトリ',
  'pages.cicd.wizard.repo.tooltip':
    'リポジトリパス（group/project）。キーワードを入力して検索',
  'pages.cicd.wizard.repo.placeholder': 'キーワードでリポジトリを検索',
  'pages.cicd.wizard.repo.hint':
    '次のステップでリポジトリのルートを読み込み、言語・Dockerfile・既存のパイプラインファイルを識別し、テンプレートを推奨します。',
  'pages.cicd.wizard.subdir': 'サブディレクトリ',
  'pages.cicd.wizard.subdir.tooltip':
    'モノリポでアプリケーションがあるサブディレクトリ。空欄 = リポジトリルート',
  'pages.cicd.wizard.detected.language': '識別された言語',
  'pages.cicd.wizard.detected.unknown': '未識別',
  'pages.cicd.wizard.detected.pipelineFile': 'パイプラインファイル',
  'pages.cicd.wizard.mode.template': 'テンプレートから生成',
  'pages.cicd.wizard.mode.yaml': 'YAML を直接書く',
  'pages.cicd.wizard.mode.repo': 'リポジトリ内のファイルを使用',
  'pages.cicd.wizard.recommended': '推奨',
  'pages.cicd.wizard.pickTemplate': 'テンプレートを選択してください',
  'pages.cicd.wizard.yamlRequired': 'パイプライン定義を入力してください',
  'pages.cicd.wizard.repoPathRequired':
    'リポジトリ内のパイプラインファイルのパスを入力してください',
  'pages.cicd.wizard.templateParams': 'テンプレートパラメータ',
  'pages.cicd.wizard.preview':
    '生成された定義（接続後はパイプライン詳細で変更できます）',
  'pages.cicd.wizard.repoPath': 'リポジトリ内ファイルパス',
  'pages.cicd.wizard.repoPath.tooltip':
    'トリガーごとにコミットから読み込んでコンパイルします',
  'pages.cicd.wizard.repoPath.hint':
    '定義はコードとともにバージョン管理されます：定義の変更はコードのコミットです。',
  'pages.cicd.wizard.appInfo': 'アプリケーション情報',
  'pages.cicd.wizard.envBindings':
    '環境バインド（後でアプリケーション詳細で追加できます）',
  'pages.cicd.wizard.noEnvs':
    '選択したプロジェクトにはまだ環境がありません：接続後、まず「管理 → プロジェクト」で環境を追加し、アプリケーション詳細に戻ってバインドしてください。',
  'pages.cicd.wizard.runNow': '最初のビルドを今すぐトリガー',
  'pages.cicd.wizard.runNow.hint':
    'デフォルトブランチでメインビルドパイプラインを実行します。テンプレートから生成されたパイプラインはビルド成功後、テンプレートパラメータ「自动部署到」で指定した環境へ自動デプロイします（デフォルトは dev という名前の環境で、アプリケーションがバインド済みである必要があります）。',
  'pages.cicd.wizard.created': 'アプリケーションを接続しました',
  'pages.cicd.wizard.webhookHint.title': 'webhook の手動設定が必要です',

  // パイプライン
  'pages.cicd.pipeline.create': 'パイプラインの作成',
  'pages.cicd.pipeline.search.placeholder': '名称 / 説明で検索',
  'pages.cicd.pipeline.column.group': 'グループ',
  'pages.cicd.pipeline.column.tag': 'タグ',
  'pages.cicd.pipeline.column.recent': '最近の実行',
  'pages.cicd.pipeline.column.lastRun': '前回の実行',
  'pages.cicd.pipeline.column.owner': '担当者',
  'pages.cicd.pipeline.column.nextTime': '次回スケジュール',
  'pages.cicd.pipeline.favoriteOnly': 'お気に入りのみ',
  'pages.cicd.pipeline.favorite': 'お気に入りに追加',
  'pages.cicd.pipeline.unfavorite': 'お気に入りから削除',
  'pages.cicd.pipeline.main': 'メインビルド',
  'pages.cicd.pipeline.releasePipeline': 'リリースパイプライン',
  'pages.cicd.pipeline.lintError': '定義にエラー',
  'pages.cicd.pipeline.neverRun': '未実行',
  'pages.cicd.pipeline.action.run': '実行',
  'pages.cicd.pipeline.delete.title': 'パイプライン「{name}」を削除しますか？',
  'pages.cicd.pipeline.delete.description':
    '未終了の実行はキャンセルされます。実行記録はプロジェクトの保持期間どおり保持されます。',
  'pages.cicd.pipeline.edit.title': 'パイプラインの編集：{name}',
  'pages.cicd.pipeline.editInfo': '基本情報',
  'pages.cicd.pipeline.form.app': 'アプリケーションのバインド',
  'pages.cicd.pipeline.form.app.tooltip':
    'バインドするとそのアプリケーションのリポジトリをコードソースとし、ビルド成果物はそのアプリケーションのバージョンとして登録されます。バインドしない場合はツールパイプラインになります',
  'pages.cicd.pipeline.form.source': '定義ソース',
  'pages.cicd.pipeline.form.source.tooltip':
    'プラットフォーム編集：この画面で YAML を編集。リポジトリファイル：トリガーごとにコミットからリポジトリ内のファイルを読み込み',
  'pages.cicd.pipeline.form.repoPath': 'リポジトリ内ファイルパス',
  'pages.cicd.pipeline.form.owner.tooltip':
    'スケジュールトリガーは担当者として実行されます。空欄 = 現在のユーザー',
  'pages.cicd.pipeline.form.main.tooltip':
    'アプリケーションのメインビルドパイプライン：接続ウィザードの初回ビルドとアプリケーション詳細の「ビルドを実行」で実行されるものです。1 アプリケーションに 1 本だけです。プッシュ / タグ / マージリクエストは、メインビルドに限らずアプリケーション配下の有効でルールに一致するすべてのパイプラインをトリガーします',
  'pages.cicd.pipeline.loadFailed': 'パイプラインの読み込みに失敗しました',
  'pages.cicd.pipeline.triggers': 'トリガールール',
  'pages.cicd.pipeline.trigger.push': 'プッシュ {branches}',
  'pages.cicd.pipeline.trigger.tag': 'タグ {tags}',
  'pages.cicd.pipeline.trigger.mr': 'マージリクエスト → {targets}',
  'pages.cicd.pipeline.trigger.schedule': 'スケジュール {cron} {branch}',
  'pages.cicd.pipeline.trigger.manual': '手動',
  'pages.cicd.pipeline.trigger.none': '手動 / API でのみトリガー可能',
  'pages.cicd.pipeline.stats.title': '直近 30 日',
  'pages.cicd.pipeline.stats.summary':
    '{total} 回、成功率 {rate}、中央所要時間 {p50}、平均キュー待ち {queue}',
  'pages.cicd.pipeline.stats.brief': '{total} 回 · 成功率 {rate}',
  'pages.cicd.pipeline.stats.none': '直近 30 日の実行はありません',
  'pages.cicd.pipeline.tab.definition': '定義',
  'pages.cicd.pipeline.tab.runs': '実行履歴',
  'pages.cicd.pipeline.graph': '構造',
  'pages.cicd.pipeline.yaml.hint':
    'キャンバスと YAML は同じ定義です：編集が止まると自動検証され、通過しないと保存できません。作成済みの実行には影響しません',
  'pages.cicd.pipeline.yaml.discard': '変更を破棄',
  'pages.cicd.pipeline.saveBlocked':
    '定義にエラーがあります。検証の問題を先に修正してください',
  'pages.cicd.pipeline.stale.title':
    'パイプライン定義が他の人によって更新されました',
  'pages.cicd.pipeline.stale.description':
    '現在の未保存の編集は旧バージョンに基づいているため、保存は拒否されます。先に変更をバックアップし、「変更を破棄」で最新の定義を読み込んでから編集し直してください。',
  'pages.cicd.pipeline.lint.issues': '{n} 件の問題',
  'pages.cicd.pipeline.repoSource.hint':
    '定義はリポジトリファイル {path} 由来です：変更するにはコードをコミットしてください。ここに表示されるのは直近の実行がコンパイルした構造です。',
  'pages.cicd.pipeline.token.tooltip':
    'API トリガートークンの有効化 / リセット（現在のユーザーを担当者として実行）',
  'pages.cicd.pipeline.token.enable': 'API トリガー',
  'pages.cicd.pipeline.token.reset': 'トークンのリセット',
  'pages.cicd.pipeline.token.title': 'パイプライン「{name}」の呼び出しトークン',
  'pages.cicd.pipeline.token.label': '呼び出しトークン（Bearer）',
  'pages.cicd.pipeline.token.resetWarning': '旧トークンは直ちに無効になります',
  'pages.cicd.pipeline.token.reset.confirm.title':
    '呼び出しトークンをリセットしますか？',
  'pages.cicd.pipeline.token.reset.confirm.description':
    'リセット後、旧トークンは直ちに無効になり、旧トークンを使う外部呼び出しはすべて失敗します。新トークンに切り替えてください。',
  'pages.cicd.pipeline.token.usage': '呼び出し例（トークンの担当者として実行）',
  'pages.cicd.pipeline.run.title': '「{name}」を実行',
  'pages.cicd.pipeline.run.ref': 'ブランチ / タグ',
  'pages.cicd.pipeline.run.ref.tooltip':
    'デフォルトではアプリケーションのデフォルトブランチが入力されます。別のブランチやタグに変更できます',
  'pages.cicd.pipeline.run.started': '実行を作成しました',
  'pages.cicd.pipeline.editor.canvas': 'キャンバス',
  'pages.cicd.pipeline.editor.yaml': 'YAML',
  'pages.cicd.pipeline.editor.canvasUnavailable':
    'この定義はキャンバスで編集できません。YAML のみで編集してください',
  'pages.cicd.pipeline.tab.revisions': 'バージョン履歴',
  'pages.cicd.pipeline.revision.version': 'バージョン',
  'pages.cicd.pipeline.revision.actor': '操作者',
  'pages.cicd.pipeline.revision.compare': '現在と比較',
  'pages.cicd.pipeline.revision.restore': 'このバージョンに戻す',
  'pages.cicd.pipeline.revision.restore.title':
    'バージョン v{version} に戻しますか？',
  'pages.cicd.pipeline.revision.restore.description':
    '現在の未保存の変更は置き換えられます。戻した後も保存して初めて反映されます。',
  'pages.cicd.pipeline.revision.restored':
    'v{version} を読み込みました。保存すると反映されます',
  'pages.cicd.pipeline.revision.view.title': 'バージョン v{version}',
  'pages.cicd.pipeline.revision.compare.title': 'v{version} → 現在',
  'pages.cicd.pipeline.badge': '状態バッジ',
  'pages.cicd.pipeline.form.badge.tooltip':
    '有効にすると公開 SVG 状態バッジを生成し、README に埋め込めます',
  'pages.cicd.pipeline.badge.copy': 'Markdown をコピー',

  // キャンバスエディター
  'pages.cicd.editor.settings': 'トリガーと設定',
  'pages.cicd.editor.settings.name': 'パイプライン名（YAML）',
  'pages.cicd.editor.settings.name.tooltip': 'YAML の name。空欄可',
  'pages.cicd.editor.settings.timeout': '実行タイムアウト',
  'pages.cicd.editor.settings.concurrency': '同時実行',
  'pages.cicd.editor.settings.group': '同時実行グループ',
  'pages.cicd.editor.settings.group.tooltip':
    '同一グループは 1 実行のみ維持。空欄 = 無制限',
  'pages.cicd.editor.settings.cancelInProgress':
    '同グループの進行中の実行をキャンセル',
  'pages.cicd.editor.duration.tooltip': '例：90s、30m、2h。空欄でデフォルト値',
  'pages.cicd.editor.duration.invalid':
    '時間形式は 90s / 30m / 2h である必要があります',
  'pages.cicd.editor.timeout': 'タイムアウト',
  'pages.cicd.editor.env': '環境変数',
  'pages.cicd.editor.trigger.push': 'プッシュ',
  'pages.cicd.editor.trigger.branches': 'ブランチ',
  'pages.cicd.editor.trigger.globs.tooltip':
    'ワイルドカード可（例：main、release/*）。空欄は全件に一致',
  'pages.cicd.editor.trigger.paths': 'パス',
  'pages.cicd.editor.trigger.ignorePaths': '除外パス',
  'pages.cicd.editor.trigger.tag': 'タグ',
  'pages.cicd.editor.trigger.tags': 'タグルール',
  'pages.cicd.editor.trigger.mr': 'マージリクエスト',
  'pages.cicd.editor.trigger.mrBranches': '対象ブランチ',
  'pages.cicd.editor.trigger.mrDraft': 'ドラフトを含む',
  'pages.cicd.editor.trigger.schedule': 'スケジュール',
  'pages.cicd.editor.trigger.schedule.add': 'スケジュールを追加',
  'pages.cicd.editor.trigger.branch': 'ブランチ',
  'pages.cicd.editor.trigger.manual': '手動トリガー',
  'pages.cicd.editor.trigger.manual.tooltip':
    '画面 / API からの手動実行を許可し、入力パラメータを定義できます',
  'pages.cicd.editor.trigger.inputs': '入力パラメータ',
  'pages.cicd.editor.trigger.inputs.add': 'パラメータを追加',
  'pages.cicd.editor.trigger.input.code': 'パラメータコード',
  'pages.cicd.editor.trigger.input.required': '必須',
  'pages.cicd.editor.trigger.input.default': 'デフォルト値',
  'pages.cicd.editor.trigger.input.options': '選択肢',
  'pages.cicd.editor.source': 'トリガー',
  'pages.cicd.editor.stage.new': '新規ステージ',
  'pages.cicd.editor.stage.insert': 'ここにステージを挿入',
  'pages.cicd.editor.stage.moveLeft': '前へ移動',
  'pages.cicd.editor.stage.moveRight': '後ろへ移動',
  'pages.cicd.editor.job.new': '新規ジョブ',
  'pages.cicd.editor.job.serial': '直列ジョブ',
  'pages.cicd.editor.lane.moveUp': '上へ移動',
  'pages.cicd.editor.lane.moveDown': '下へ移動',
  'pages.cicd.editor.job.parallel': '並列ジョブ',
  'pages.cicd.editor.job.stepCount': '{n} ステップ',
  'pages.cicd.editor.job.issue.noImage': 'イメージが未設定です',
  'pages.cicd.editor.job.issue.noSteps': 'ステップがまだありません',
  'pages.cicd.editor.job.issue.missing': '未入力：{fields}',
  'pages.cicd.editor.issues': '{n} 件のジョブが未設定です',
  'pages.cicd.editor.step.section': 'ステップ',
  'pages.cicd.editor.step.addLink': 'ステップを追加',
  'pages.cicd.editor.step.empty':
    'ステップがありません。右上の「ステップを追加」から追加してください',
  'pages.cicd.editor.stage.rename': '名称変更',
  'pages.cicd.editor.stage.empty': 'ジョブなし',
  'pages.cicd.editor.stage.name.rule':
    'ステージ名は空白とスラッシュを含まず 32 文字以内で、重複できません',
  'pages.cicd.editor.stage.remove.title': 'ステージ「{name}」を削除しますか？',
  'pages.cicd.editor.stage.remove.description':
    'ステージ内の {n} 個のジョブも一緒に削除されます。',
  'pages.cicd.editor.job.script': 'スクリプトジョブ',
  'pages.cicd.editor.job.platform': 'プラットフォームアクション',
  'pages.cicd.editor.job.add': '{kind}を追加',
  'pages.cicd.editor.job.edit': 'ジョブの編集：{name}',
  'pages.cicd.editor.job.remove.title': 'ジョブ「{name}」を削除しますか？',
  'pages.cicd.editor.job.name.tooltip':
    '小文字英字で始まり、小文字英字・数字・アンダースコア・ハイフンのみ',
  'pages.cicd.editor.job.name.rule':
    '小文字英字で始まり、小文字英字・数字・_ と - のみ、最大 64 文字',
  'pages.cicd.editor.job.name.duplicate': '同名のジョブが既に存在します',
  'pages.cicd.editor.job.image': 'イメージ',
  'pages.cicd.editor.job.image.tooltip':
    'スクリプトステップはこのイメージで実行されます。組み込みステップのみの場合は空欄可',
  'pages.cicd.editor.job.zone': '実行ゾーン',
  'pages.cicd.editor.job.zone.tooltip':
    'このゾーンのランナーのみに割り当て。空欄 = 制限なし',
  'pages.cicd.editor.job.labels': 'ランナーラベル',
  'pages.cicd.editor.job.cpu': 'CPU',
  'pages.cicd.editor.job.cpu.tooltip': '例：2、0.5、500m',
  'pages.cicd.editor.job.cpu.invalid':
    'CPU 形式は 2 / 0.5 / 500m である必要があります',
  'pages.cicd.editor.job.memory': 'メモリ',
  'pages.cicd.editor.job.memory.tooltip': '例：512Mi、4Gi',
  'pages.cicd.editor.job.memory.invalid':
    'メモリ形式は 512Mi / 4Gi である必要があります',
  'pages.cicd.editor.job.if': '実行条件',
  'pages.cicd.editor.job.if.tooltip':
    "式。例：event == 'push' && branch == 'main'。空欄で常に実行",
  'pages.cicd.editor.job.services': 'サービスコンテナ',
  'pages.cicd.editor.job.services.add': 'サービスを追加',
  'pages.cicd.editor.step.script': 'スクリプト',
  'pages.cicd.editor.step.builtin': '組み込みステップ',
  'pages.cicd.editor.step.add': '{kind}を追加',
  'pages.cicd.editor.step.edit': 'ステップの編集：{name}',
  'pages.cicd.editor.step.name.auto': '空欄でスクリプトの 1 行目を使用',
  'pages.cicd.editor.step.run': 'スクリプト',
  'pages.cicd.editor.step.shell': 'Shell',
  'pages.cicd.editor.step.image.tooltip':
    'ジョブのイメージを上書き。空欄 = ジョブのイメージ',
  'pages.cicd.editor.step.workingDir': '作業ディレクトリ',
  'pages.cicd.editor.step.if': '実行条件',
  'pages.cicd.editor.step.if.tooltip':
    'always() は常に実行。failure() は前のステップが失敗したとき、success() は前のステップが成功したとき実行',
  'pages.cicd.editor.step.if.default': '前のステップ成功時',
  'pages.cicd.editor.step.continueOnError': '失敗しても続行',
  'pages.cicd.pipeline.editor.unavailable.syntax':
    'YAML に構文エラーがあります。修正するとキャンバスを使えます',
  'pages.cicd.pipeline.editor.unavailable.unknownKey':
    'キャンバスは {at} を認識できません。この定義は YAML のみで編集できます',
  'pages.cicd.pipeline.editor.unavailable.value':
    'キャンバスは {at} の値を読み解けません。この定義は YAML のみで編集できます',
  'pages.cicd.pipeline.editor.unavailable.shape':
    'キャンバスは {at} の構造を読み解けません。この定義は YAML のみで編集できます',
  'pages.cicd.pipeline.editor.unavailable.cycle':
    '{at} のジョブ依存が循環しています。修正するとキャンバスを使えます',
  'pages.cicd.editor.comments':
    'YAML のコメントはキャンバスで編集すると保持されません',
  'pages.cicd.editor.cycle.title': 'この変更はジョブを相互待機させます',
  'pages.cicd.editor.cycle.description':
    '変更後のジョブの前提関係が循環するため、適用されませんでした。関係するジョブの前提ジョブやステージを先に調整してください。',
  'pages.cicd.editor.loose': 'ステージなし',
  'pages.cicd.editor.loose.tooltip':
    'これらのジョブはどのステージにも属さず、順序は各自の前提ジョブのみで決まります',
  'pages.cicd.editor.job.custom': 'その他アクション / 参照ジョブ',
  'pages.cicd.editor.job.uses': '参照',
  'pages.cicd.editor.job.uses.tooltip':
    'プラットフォームアクションは platform/名前@バージョン、リポジトリ内のジョブ参照はそのパスを記述',
  'pages.cicd.editor.job.stage': 'ステージ',
  'pages.cicd.editor.job.stage.tooltip':
    '別のステージへ移すとそこで新しい行になります。ステージなしのジョブは前提ジョブのみで順序づけられます',
  'pages.cicd.editor.job.needs': '前提ジョブ',
  'pages.cicd.editor.job.needs.tooltip':
    '空欄でステージから自動導出。指定すると選択したジョブのみを待ち、前ステージの他のジョブは待ちません',
  'pages.cicd.editor.job.needs.auto': '自動：{names}',
  'pages.cicd.editor.job.needs.none': '自動：なし（最初に実行）',
  'pages.cicd.editor.job.needs.badge': '前提ジョブ指定済み：{names}',
  'pages.cicd.editor.job.remove.description':
    '次のジョブの前提に含まれているため、削除時に一緒に外れます：{names}',
  'pages.cicd.editor.job.executor': 'エグゼキューター',
  'pages.cicd.editor.job.executor.tooltip':
    'この方式でジョブを実行するランナーのみに割り当て。空欄 = 制限なし',
  'pages.cicd.editor.job.executor.any': '制限なし',
  'pages.cicd.editor.job.services.env': '環境変数。1 行につき 1 つの KEY=値',
  'pages.cicd.editor.job.services.command': '起動コマンド。1 行につき 1 引数',
  'pages.cicd.editor.matrix': 'マトリクス',
  'pages.cicd.editor.matrix.hint':
    '各次元の値の組み合わせで複数ジョブに展開されます。スクリプトでは matrix.次元名 で値を参照します',
  'pages.cicd.editor.matrix.add': '次元を追加',
  'pages.cicd.editor.matrix.key': '次元名',
  'pages.cicd.editor.matrix.key.rule':
    '英字またはアンダースコアで始まり、英字・数字・アンダースコアのみ、32 文字まで',
  'pages.cicd.editor.matrix.values': '値。Enter で区切る',
  'pages.cicd.editor.matrix.badge': 'マトリクス：{dims}',
  'pages.cicd.editor.matrixExclude': '除外組み合わせ',
  'pages.cicd.editor.matrixExclude.tooltip':
    '除外する組み合わせを 1 行に 1 つ（例：go=1.26, os=debian）。一部の次元のみ記述した場合は一致するものすべてが除外されます',
  'pages.cicd.editor.matrixInclude': '追加組み合わせ',
  'pages.cicd.editor.matrixInclude.tooltip':
    '追加の組み合わせを 1 行に 1 つ（例：go=1.27, os=alpine）',
  'pages.cicd.editor.matrix.combo.invalid':
    '各行を 次元=値 の形式で、複数はカンマ区切りで記述してください',
  'pages.cicd.editor.matrix.failFast': '1 件失敗したら残りを停止',
  'pages.cicd.editor.matrix.failFast.tooltip':
    'オフにすると残りの組み合わせは最後まで実行されます',
  'pages.cicd.editor.matrix.maxParallel': '同時実行上限',
  'pages.cicd.editor.matrix.maxParallel.tooltip':
    '同時に実行する上限数。空欄 = 無制限',
  'pages.cicd.editor.step.custom': 'その他組み込みステップ',
  'pages.cicd.editor.step.uses': '参照',
  'pages.cicd.editor.step.uses.tooltip':
    '組み込みステップの名前とバージョン（例：builtin/名前@1）',
  'pages.cicd.editor.with': 'パラメータ',
  'pages.cicd.editor.with.add': 'パラメータを追加',
  'pages.cicd.editor.with.invalid': 'パラメータ名は空または重複できません',

  // 組み込みステップ / プラットフォームジョブ
  'pages.cicd.builtin.build-image': 'イメージをビルド',
  'pages.cicd.builtin.build-image.context': 'ビルドコンテキスト',
  'pages.cicd.builtin.build-image.dockerfile': 'Dockerfile',
  'pages.cicd.builtin.build-image.tags': 'イメージタグ',
  'pages.cicd.builtin.build-image.tags.tooltip':
    'カンマ区切りの複数タグ。空欄 = アプリケーションイメージとバージョン',
  'pages.cicd.builtin.build-image.build_args': 'ビルド引数',
  'pages.cicd.builtin.build-image.build_args.tooltip':
    'カンマ区切りの KEY=VALUE',
  'pages.cicd.builtin.build-image.push': 'イメージレジストリへプッシュ',
  'pages.cicd.builtin.cache': 'キャッシュ',
  'pages.cicd.builtin.cache.key': 'キャッシュキー',
  'pages.cicd.builtin.cache.paths': 'キャッシュパス',
  'pages.cicd.builtin.cache.paths.tooltip': '1 行につき 1 つ',
  'pages.cicd.builtin.cache.restore_keys': 'フォールバックキー',
  'pages.cicd.builtin.cache.restore_keys.tooltip':
    '1 行につき 1 プレフィックス、最大 5 つ。主キーが未ヒットの場合は順にプレフィックス一致する直近使用のキャッシュを復元し、ジョブ成功後は主キーで保存されます',
  'pages.cicd.builtin.junit-report': 'テストレポート',
  'pages.cicd.builtin.junit-report.path': 'レポートパス',
  'pages.cicd.builtin.coverage-report': 'カバレッジレポート',
  'pages.cicd.builtin.coverage-report.path': 'レポートパス',
  'pages.cicd.builtin.coverage-report.format': '形式',
  'pages.cicd.builtin.coverage-report.format.tooltip':
    'lcov / cobertura / go / percent。空欄で内容から判別',
  'pages.cicd.builtin.trivy': 'イメージスキャン',
  'pages.cicd.builtin.trivy.image': 'イメージ',
  'pages.cicd.builtin.trivy.image.tooltip':
    '空欄でこのジョブがビルドしたイメージをスキャン',
  'pages.cicd.builtin.trivy.fail_on': '失敗しきい値',
  'pages.cicd.builtin.upload-artifact': 'アーティファクトをアップロード',
  'pages.cicd.builtin.upload-artifact.name': 'アーティファクト名',
  'pages.cicd.builtin.upload-artifact.name.tooltip':
    '同じ実行内の他ジョブはこの名前でダウンロードします。同名は上書き、7 日間保持',
  'pages.cicd.builtin.upload-artifact.paths': 'パス',
  'pages.cicd.builtin.download-artifact': 'アーティファクトをダウンロード',
  'pages.cicd.builtin.download-artifact.name': 'アーティファクト名',
  'pages.cicd.builtin.download-artifact.name.tooltip':
    'この実行の前提ジョブ（needs）がアップロードしたものである必要があります',
  'pages.cicd.builtin.download-artifact.path': '解凍先',
  'pages.cicd.builtin.download-artifact.path.tooltip':
    'ワークスペース内のディレクトリ。空欄 = ワークスペースルート',
  'pages.cicd.builtin.deploy': 'デプロイ',
  'pages.cicd.builtin.deploy.environment': '環境',
  'pages.cicd.builtin.wait': '待機',
  'pages.cicd.builtin.wait.seconds': '秒数',
  'pages.cicd.builtin.observe': '観察',
  'pages.cicd.builtin.observe.timeout': 'タイムアウト（秒）',

  // 実行
  'pages.cicd.run.column.number': '番号',
  'pages.cicd.run.column.pipeline': 'パイプライン',
  'pages.cicd.run.column.ref': 'ブランチ / タグ',
  'pages.cicd.run.column.branch': 'ブランチ',
  'pages.cicd.run.column.trigger': 'トリガー',
  'pages.cicd.run.column.actor': '実行者',
  'pages.cicd.run.column.progress': '進捗',
  'pages.cicd.run.column.duration': '所要時間',
  'pages.cicd.run.column.commit': 'コミット',
  'pages.cicd.run.column.startTime': '開始時刻',
  'pages.cicd.run.column.finishTime': '終了時刻',
  'pages.cicd.run.column.version': 'バージョン',
  'pages.cicd.run.column.mr': 'マージリクエスト',
  'pages.cicd.run.mine': '自分がトリガーしたもののみ',
  'pages.cicd.run.loadFailed': '実行の読み込みに失敗しました',
  'pages.cicd.run.release': 'リリース',
  'pages.cicd.run.cancelling': 'キャンセル中',
  'pages.cicd.run.action.cancel': '実行をキャンセル',
  'pages.cicd.run.action.rerun': '再実行',
  'pages.cicd.run.action.rerunFailed': '失敗したジョブのみ再実行',
  'pages.cicd.run.cancel.title': '実行 #{number} をキャンセルしますか？',
  'pages.cicd.run.cancel.description':
    'キュー中のジョブは直ちにキャンセルされ、実行中のジョブはランナーに中止が通知されます。',
  'pages.cicd.run.cancel.requested': 'キャンセルを要求しました',
  'pages.cicd.run.queuedFor': 'キュー待ち {text}',
  'pages.cicd.run.queuedHint':
    'キュー待ちが長くなっています：オンラインでラベル一致するランナーがあるか、プロジェクトの同時実行クォータが一杯でないか確認してください。',
  'pages.cicd.run.jobs': 'ジョブ',
  'pages.cicd.run.job.title': 'ジョブ詳細',
  'pages.cicd.run.job.pick': '上のジョブ図からジョブを選択してください',
  'pages.cicd.run.job.runner': 'ランナー {name}',
  'pages.cicd.run.job.externalRef': '関連するリリースを表示',
  'pages.cicd.run.job.outputs': '出力',
  'pages.cicd.run.job.platform':
    'プラットフォームアクション {uses}：プラットフォームが実行するため、コンテナログはありません',
  'pages.cicd.run.job.waitingExternal':
    '外部結果を待機中です（デプロイ完了 / 変更承認）',
  'pages.cicd.run.job.notStarted.1': '前提ジョブの完了を待機中',
  'pages.cicd.run.job.notStarted.2': 'キュー中。ランナーの取得待ち',
  'pages.cicd.run.job.notStarted.8':
    'スキップ済み：前提ジョブが未成功か条件不成立',

  // ジョブ図
  'pages.cicd.graph.noStage': 'ジョブ',
  'pages.cicd.graph.empty': 'ジョブなし',
  'pages.cicd.graph.needs': '依存：{needs}',
  'pages.cicd.graph.platform': 'プラットフォームアクション {uses}',
  'pages.cicd.graph.steps': '{n} ステップ',
  'pages.cicd.graph.attempt': '第 {n} 回',

  // ログ
  'pages.cicd.log.allSteps': 'すべてのステップ',
  'pages.cicd.log.jobLevel': 'ジョブ単位',
  'pages.cicd.log.truncated': 'ログが上限を超えたため切り詰めました',
  'pages.cicd.log.empty': 'ログはありません',
  'pages.cicd.log.waiting': 'ログを待機中…',
  'pages.cicd.log.retryHint': '接続が切断されました。再接続中：{error}',
  'pages.cicd.log.restarted':
    '—— ジョブは別のランナーで再実行されました。以下が新しい出力です ——',
  'pages.cicd.log.reconnect': '再接続',
  'pages.cicd.log.archiveFailed':
    'アーカイブログの読み込みに失敗しました：{error}',
  'pages.cicd.log.retry': '再試行',
  'pages.cicd.log.state.connecting': '接続中',
  'pages.cicd.log.state.open': 'ライブ',
  'pages.cicd.log.state.retrying': '再接続中',
  'pages.cicd.log.state.ended': '終了',
  'pages.cicd.log.state.failed': '接続失敗',

  // バージョン
  'pages.cicd.version.column.name': 'バージョン',
  'pages.cicd.version.column.image': 'イメージ',
  'pages.cicd.version.column.envs': '到達済み環境',
  'pages.cicd.version.column.reports': 'レポート',
  'pages.cicd.version.column.commit': 'コミット',
  'pages.cicd.version.notDeployed': '未デプロイ',
  'pages.cicd.version.tests': 'テスト {total}（失敗 {failed}）',
  'pages.cicd.version.coverage': 'カバレッジ {percent}%',
  'pages.cicd.version.vulns': '脆弱性 重大 {critical} / 高 {high}',
  'pages.cicd.version.releaseTo': '{env} へリリース',

  // リリース
  'pages.cicd.release.column.app': 'アプリケーション',
  'pages.cicd.release.column.env': '環境',
  'pages.cicd.release.column.version': 'バージョン',
  'pages.cicd.release.column.actor': '実行者',
  'pages.cicd.release.column.ticket': '承認チケット',
  'pages.cicd.release.column.changes': '変更チケット',
  'pages.cicd.release.column.run': 'リリース実行',
  'pages.cicd.release.from': '{version} から',
  'pages.cicd.release.loadFailed': 'リリースの読み込みに失敗しました',
  'pages.cicd.release.openRun': '実行を表示',
  'pages.cicd.release.runJobs': 'リリースパイプライン',
  'pages.cicd.release.action.release': 'リリース',
  'pages.cicd.release.action.rollback': 'ロールバック',
  'pages.cicd.release.action.rollback.tooltip':
    '過去のバージョンへロールバック',
  'pages.cicd.release.action.cancel': 'リリースをキャンセル',
  'pages.cicd.release.cancel.title': 'このリリースをキャンセルしますか？',
  'pages.cicd.release.cancel.description.approval':
    '承認チケットを取り下げます。',
  'pages.cicd.release.cancel.description.running':
    'リリース実行をキャンセルします。クラスタに適用済みの変更は自動的に戻りません。',
  'pages.cicd.release.cancel.requested': 'キャンセルを要求しました',
  'pages.cicd.release.submitted': 'リリースを開始しました',
  'pages.cicd.release.submittedApproval':
    '承認に提出しました。承認後に自動実行されます',
  'pages.cicd.release.pendingApproval.hint':
    '承認待ちです：承認されると自動的にキューへ入り実行されます。進捗はチケットで確認できます。',
  'pages.cicd.release.step.approval': '承認',
  'pages.cicd.release.step.queued': 'キュー',
  'pages.cicd.release.step.deploy': 'デプロイと観察',
  'pages.cicd.release.step.done': '完了',
  'pages.cicd.release.target.cluster': 'クラスタ / 名前空間',
  'pages.cicd.release.target.workload': 'ワークロード',
  'pages.cicd.release.target.image': 'イメージ',
  'pages.cicd.release.target.clusterApproval': 'クラスタは変更承認が必要',
  'pages.cicd.release.modal.title': '{app} → {env}',
  'pages.cicd.release.modal.ok': '開始',
  'pages.cicd.release.modal.pickVersion': 'リリースするバージョンを選択',
  'pages.cicd.release.modal.pickRelease': 'ロールバック先の過去リリースを選択',
  'pages.cicd.release.modal.configOnly':
    'バージョンを変更せず（現在 {version}）、最新の環境バインド設定のみをクラスタに適用します',
  'pages.cicd.release.modal.locked':
    '環境がロックされているためリリースできません',
  'pages.cicd.release.modal.promotionBlocked': '昇格順序を満たしていません',
  'pages.cicd.release.modal.skipPromotion':
    '昇格チェックのスキップを確認します（監査に記録されます）',
  'pages.cicd.release.modal.approval':
    'この環境は承認が必要です：開始するとチケット（{template}）を作成し、承認後に自動実行されます',
  'pages.cicd.release.modal.configChanged':
    '環境バインド設定が前回リリースと異なるため、今回合わせて反映されます',
  'pages.cicd.release.modal.ready': 'プレビュー完了。開始できます',
  'pages.cicd.release.modal.help.title': 'リリースはどう実行される？',
  'pages.cicd.release.modal.help.body':
    'リリースは「リリースパイプライン」の実行を 1 件作成します：先にデプロイし（イメージ更新 / マニフェスト適用 / Helm）、その後ワークロードの準備完了を観察します。すべてあなたとしてコンテナプラットフォーム経由で実行され、クラスタで変更承認が有効な場合は変更チケットになります。',

  // 統計
  'pages.cicd.stats.allProjects': 'すべてのプロジェクト',
  'pages.cicd.stats.allPipelines': 'すべてのパイプライン',
  'pages.cicd.stats.timezone': '日別集計（{tz}）',
  'pages.cicd.stats.total': '実行回数',
  'pages.cicd.stats.successRate': '成功率',
  'pages.cicd.stats.failed': '失敗 {n} · キャンセル {cancelled}',
  'pages.cicd.stats.p50': '中央所要時間',
  'pages.cicd.stats.p50.tooltip':
    '成功した実行の開始から終了までの所要時間の中央値',
  'pages.cicd.stats.p95': 'P95 所要時間',
  'pages.cicd.stats.queue': '平均キュー待ち',
  'pages.cicd.stats.queue.tooltip':
    '作成から最初のジョブ開始までの平均待機時間。高い場合はランナー不足かクォータが小さいことを示します',
  'pages.cicd.stats.releases': 'リリース回数',
  'pages.cicd.stats.releaseRate': '成功率 {rate}',
  'pages.cicd.stats.trend': '日別推移',
  'pages.cicd.stats.other': 'その他',
  'pages.cicd.stats.byFailureClass': '失敗分類',
  'pages.cicd.stats.byTrigger': 'トリガー元',
  'pages.cicd.stats.topFailedJobs': '最も失敗しやすいジョブ',

  // プロジェクト
  'pages.cicd.project.create': 'プロジェクトの作成',
  'pages.cicd.project.edit.title': 'プロジェクトの編集：{name}',
  'pages.cicd.project.column.code': '識別子',
  'pages.cicd.project.column.level': '自分のレベル',
  'pages.cicd.project.column.apps': 'アプリケーション',
  'pages.cicd.project.column.pipelines': 'パイプライン',
  'pages.cicd.project.column.maxConcurrent': '同時実行上限',
  'pages.cicd.project.column.retentionDays': '保持期間',
  'pages.cicd.project.days': '{n} 日',
  'pages.cicd.project.manage': '管理',
  'pages.cicd.project.myLevel': '自分のレベル：{level}',
  'pages.cicd.project.loadFailed': 'プロジェクトの読み込みに失敗しました',
  'pages.cicd.project.form.code.tooltip':
    '小文字英字で始まり、英字・数字・ハイフン、2〜32 文字。作成後変更できません（名前空間などの命名規則で参照されます）',
  'pages.cicd.project.form.code.rule':
    '小文字英字で始まり、小文字英字・数字・ハイフンのみ、2〜32 文字',
  'pages.cicd.project.form.maxConcurrent.tooltip':
    '同時実行数の上限。超過分はキューで待機します',
  'pages.cicd.project.form.retentionDays.tooltip':
    '実行とリリース記録の保持日数',
  'pages.cicd.project.form.cacheEnabled': '依存キャッシュを有効化',
  'pages.cicd.project.form.cacheEnabled.tooltip':
    'オフにするとこのプロジェクトのジョブはビルドキャッシュを使用しません',
  'pages.cicd.project.form.cacheQuota': 'キャッシュクォータ（MiB）',
  'pages.cicd.project.form.cacheQuota.tooltip':
    'ビルドキャッシュの使用上限。空欄 = サーバーのデフォルト（10240 MiB）',
  'pages.cicd.project.delete.title': 'プロジェクト「{name}」を削除しますか？',
  'pages.cicd.project.delete.description':
    'アプリケーション、パイプライン、スタックが残っている場合は削除できません。',
  'pages.cicd.project.tab.envs': '環境',
  'pages.cicd.project.tab.credentials': 'プロジェクトクレデンシャル',
  'pages.cicd.project.tab.scope': 'データスコープ',

  // 環境管理
  'pages.cicd.env.create': '環境の作成',
  'pages.cicd.env.edit.title': '環境の編集：{name}',
  'pages.cicd.env.column.class': '分類',
  'pages.cicd.env.column.position': '順序',
  'pages.cicd.env.form.name.tooltip':
    '小文字英字で始まり、英字・数字・ハイフン。作成後変更できません',
  'pages.cicd.env.form.name.rule':
    '小文字英字で始まり、小文字英字・数字・ハイフンのみ、最大 32 文字',
  'pages.cicd.env.form.class.tooltip':
    '本番系環境はデフォルトで承認が必要です。昇格チェックは順序上の前の環境を対象とします',
  'pages.cicd.env.form.position.tooltip':
    '昇格は順序の小さい方から大きい方へ：後の環境へリリースする前に、前の環境で同一バージョンのリリース成功が必要です',
  'pages.cicd.env.form.approval.tooltip':
    '分類のデフォルトは「{default}」。上書きできます',
  'pages.cicd.env.form.approvalTemplate': '承認チケットテンプレート',
  'pages.cicd.env.form.approvalTemplate.tooltip':
    'リリース時に開始者の名義でこのテンプレートのチケットを作成します。テンプレートの必須項目はシステムが代理入力可能である必要があります',
  'pages.cicd.env.targets': 'デプロイターゲット',
  'pages.cicd.env.targets.required': 'デプロイターゲットが 1 つ以上必要です',
  'pages.cicd.env.target.cluster': 'クラスタ',
  'pages.cicd.env.target.namespace': '名前空間',
  'pages.cicd.env.target.namespace.hint': `名前空間には \${PROJECT}（プロジェクト識別子）、\${ENV}（環境名）、\${APP}（アプリケーション名）の変数を使用できます`,
  'pages.cicd.env.target.add': 'ターゲットを追加',
  'pages.cicd.env.delete.title': '環境「{name}」を削除しますか？',
  'pages.cicd.env.delete.description':
    'バインドされたアプリケーションが残っている場合は削除できません。',

  // データスコープ
  'pages.cicd.scope.hint':
    'データスコープはロールに紐づきます：ロールを選び、このプロジェクトでのレベル（ビューア / 開発 / リリース / 管理者）を設定します。ユーザーのレベルは有効なロールすべての最高レベルになります。',
  'pages.cicd.scope.pickRole': 'ロールを選択',
  'pages.cicd.scope.noAccess': '権限なし',
  'pages.cicd.scope.empty':
    'このロールにはまだどのプロジェクトのデータスコープもありません',
  'pages.cicd.scope.loadFailed':
    'ロールのデータスコープの読み込みに失敗しました。現在変更できません',
  'pages.cicd.scope.revoke.title': 'このロールのアクセスを取り消しますか？',
  'pages.cicd.scope.revoke.description':
    'このロールはプロジェクト「{project}」にアクセスできなくなります。',

  // クレデンシャル
  'pages.cicd.credential.create': 'クレデンシャルの作成',
  'pages.cicd.credential.edit.title': 'クレデンシャルの編集：{name}',
  'pages.cicd.credential.column.name': '変数名',
  'pages.cicd.credential.column.kind': '種類',
  'pages.cicd.credential.column.protected': '保護',
  'pages.cicd.credential.global': 'グローバル',
  'pages.cicd.credential.form.name.tooltip':
    '環境変数としてジョブに注入されます：英字 / アンダースコアで始まり、英字・数字・アンダースコア。REBORN_ / CI_ で始めてはいけません',
  'pages.cicd.credential.form.name.rule':
    '英字またはアンダースコアで始まり、英字・数字・アンダースコアのみ、最大 64 文字',
  'pages.cicd.credential.form.username': 'ユーザー名',
  'pages.cicd.credential.form.username.tooltip':
    '<変数名>_USERNAME としても注入されます',
  'pages.cicd.credential.form.secret': 'シークレット',
  'pages.cicd.credential.form.secret.tooltip':
    '書き込み専用。ログに現れる値はマスクされます',
  'pages.cicd.credential.form.secret.keep': '空欄で元の値を保持',
  'pages.cicd.credential.form.protected.tooltip':
    'タグまたはアプリケーションのデフォルトブランチでトリガーされた実行と、すべてのリリース実行にのみ注入されます。他のブランチやマージリクエストでトリガーされた実行には渡されません。アプリケーション未バインドのパイプラインも、手動 / スケジュール / API トリガー時には注入されます',
  'pages.cicd.credential.delete.title':
    'クレデンシャル「{name}」を削除しますか？',
  'pages.cicd.credential.delete.description':
    '参照する実行は以後この変数を受け取りません。',

  // 連携
  'pages.cicd.integration.tab.scm': 'コードソース',
  'pages.cicd.integration.tab.registry': 'イメージレジストリ',
  'pages.cicd.integration.tab.credential': 'グローバルクレデンシャル',
  'pages.cicd.integration.tab.webhook': 'webhook 配信',
  'pages.cicd.integration.tab.identity': 'アカウントバインド',
  'pages.cicd.scm.create': 'コードソースの作成',
  'pages.cicd.scm.edit.title': 'コードソースの編集：{name}',
  'pages.cicd.scm.column.kind': '種類',
  'pages.cicd.scm.column.baseUrl': 'インスタンスアドレス',
  'pages.cicd.scm.column.token': 'トークン',
  'pages.cicd.scm.column.webhookUrl': '配信アドレス',
  'pages.cicd.scm.column.apps': 'アプリケーション数',
  'pages.cicd.scm.tokenSet': '設定済み',
  'pages.cicd.scm.tokenMissing': '未設定',
  'pages.cicd.scm.form.baseUrl.tooltip':
    '例：https://gitlab.example.com。GitHub は https://github.com またはエンタープライズ版アドレス',
  'pages.cicd.scm.form.token': 'アクセストークン',
  'pages.cicd.scm.form.token.tooltip':
    'リポジトリ読み取り、webhook 作成、コミットステータス書き戻しに使用。書き込み専用',
  'pages.cicd.scm.form.webhookSecret': 'webhook シークレット',
  'pages.cicd.scm.form.webhookSecret.tooltip':
    'コードプラットフォーム配信時の署名鍵。空欄でプラットフォームがランダム生成します',
  'pages.cicd.scm.form.webhookSecret.auto': '空欄で自動生成',
  'pages.cicd.scm.form.caCert': '自己署名 CA（PEM）',
  'pages.cicd.scm.form.caCert.tooltip':
    'インスタンスが自己署名証明書を使用する場合に入力します',
  'pages.cicd.scm.form.oauthClientId': 'OAuth アプリケーション ID',
  'pages.cicd.scm.form.oauthClientId.tooltip':
    'コードプラットフォームに OAuth アプリケーションを登録し、コールバックアドレスに下の「認可コールバックアドレス」を設定します。設定すると、ユーザーはコードプラットフォームでログイン認可しないとバインドできず、コメントコマンドは検証済みのバインドのみを認めます。空欄の場合はログイン名の手動入力のみで、バインドは未検証とマークされます。',
  'pages.cicd.scm.form.oauthClientSecret': 'OAuth アプリケーションシークレット',
  'pages.cicd.scm.form.oauthClientSecret.tooltip':
    '書き込み専用。アプリケーション ID またはインスタンスアドレスを変更した場合は再入力が必要です。',
  'pages.cicd.scm.form.callbackUrl': '認可コールバックアドレス',
  'pages.cicd.scm.form.callbackUrl.tooltip':
    'コードプラットフォームで OAuth アプリケーションを登録する際にこのアドレスを設定します。デプロイ時に設定するサイトアドレスで決まります',
  'pages.cicd.scm.form.callbackUrl.missing':
    'サイトアドレスが未設定のため認可バインドは利用できません。デプロイ管理者に連絡してください',
  'pages.cicd.scm.form.callbackUrl.afterSave': '保存後に編集画面で確認できます',
  'pages.cicd.scm.oauth': '認可バインド',
  'pages.cicd.identity.hint':
    '誰がどのコードプラットフォームアカウントをバインドしているか。ここではバインド解除のみ可能で、代理バインドはできません。解除後は本人が再バインドします。',
  'pages.cicd.identity.column.source': 'コードソース',
  'pages.cicd.identity.column.login': 'コードプラットフォームログイン名',
  'pages.cicd.identity.column.user': 'プラットフォームユーザー',
  'pages.cicd.identity.verified': '検証済み',
  'pages.cicd.identity.unverified': '未検証',
  'pages.cicd.identity.release': 'バインド解除',
  'pages.cicd.identity.release.title':
    '「{login}」と「{user}」のバインドを解除しますか？',
  'pages.cicd.identity.release.description':
    '解除後、このユーザーはこのコードソースのマージリクエストでコメントコマンドを使用できません。必要になったら本人が再バインドしてください。',
  'pages.cicd.identity.released': 'バインドを解除しました',
  'pages.cicd.error.identityTaken':
    'このコードプラットフォームアカウントは他のプラットフォームアカウントにバインドされています。本人の場合は管理者に解除を依頼してください',
  'pages.cicd.error.identityVerifyRequired':
    'このコードソースはコードプラットフォームでのログイン認可後にバインドする必要があり、ログイン名の手動入力はできません',
  'pages.cicd.error.identityAuthFailed':
    '認可バインドが完了していません：認可が期限切れもしくは使用済み、またはコードプラットフォームがアイデンティティを返しませんでした',
  'pages.cicd.error.identityNotFound':
    'このコードプラットフォームアカウントのバインドは存在しません',
  'pages.cicd.scm.test': '接続テスト',
  'pages.cicd.scm.testing': 'テスト中…',
  'pages.cicd.scm.test.ok': '接続成功。トークンアカウント：{login}',
  'pages.cicd.scm.test.failed': '接続失敗',
  'pages.cicd.scm.delete.title': 'コードソース「{name}」を削除しますか？',
  'pages.cicd.scm.delete.description':
    '参照するアプリケーションが残っている場合は削除できません。',
  'pages.cicd.registry.create': 'イメージレジストリの作成',
  'pages.cicd.registry.edit.title': 'イメージレジストリの編集：{name}',
  'pages.cicd.registry.column.kind': '種類',
  'pages.cicd.registry.column.server': 'アドレス',
  'pages.cicd.registry.form.server.tooltip':
    'プッシュアドレス host[:port]。例：harbor.example.com',
  'pages.cicd.registry.form.prefix': 'パスプレフィックス',
  'pages.cicd.registry.form.prefix.tooltip':
    '例：reborn/：イメージ参照 = アドレス/プレフィックス/イメージパス',
  'pages.cicd.registry.form.secret': 'パスワード',
  'pages.cicd.registry.form.insecure': '安全でない接続を許可',
  'pages.cicd.registry.form.insecure.tooltip':
    'HTTP または自己署名証明書のレジストリ',
  'pages.cicd.registry.anonymous': '匿名',
  'pages.cicd.registry.delete.title':
    'イメージレジストリ「{name}」を削除しますか？',
  'pages.cicd.registry.delete.description':
    '参照するアプリケーションが残っている場合は削除できません。',
  'pages.cicd.webhook.column.result': '結果',
  'pages.cicd.webhook.column.event': 'イベント',
  'pages.cicd.webhook.column.reason': '実行 / 理由',
  'pages.cicd.webhook.column.deliveryId': '配信 ID',
  'pages.cicd.webhook.replay': '再生',
  'pages.cicd.webhook.replay.title': 'この配信を再生しますか？',
  'pages.cicd.webhook.replay.description':
    '保持されている元のペイロードで再照合・トリガーします。トリガー済みの実行は取り消されません。',
  'pages.cicd.webhook.replayed': '再生しました',

  // ランナー
  'pages.cicd.runner.create': 'ランナーの登録',
  'pages.cicd.runner.edit.title': 'ランナーの編集：{name}',
  'pages.cicd.runner.column.online': '状態',
  'pages.cicd.runner.column.executor': 'エグゼキューター',
  'pages.cicd.runner.column.zone': 'ゾーン',
  'pages.cicd.runner.column.labels': 'ラベル',
  'pages.cicd.runner.column.project': '帰属',
  'pages.cicd.runner.column.load': '負荷',
  'pages.cicd.runner.column.load.tooltip': '実行中 / 容量',
  'pages.cicd.runner.column.lastSeen': '最終ハートビート',
  'pages.cicd.runner.column.hostname': 'ホスト名',
  'pages.cicd.runner.column.agentVersion': 'バージョン',
  'pages.cicd.runner.column.maintenance': 'メンテナンス',
  'pages.cicd.runner.online': 'オンライン',
  'pages.cicd.runner.offline': 'オフライン',
  'pages.cicd.runner.neverSeen': '未接続',
  'pages.cicd.runner.global': 'グローバル',
  'pages.cicd.runner.form.zone.tooltip':
    'ジョブの runs_on.zone でゾーンが指定された場合、同じゾーンのランナーのみに割り当てられます',
  'pages.cicd.runner.form.zone.rule':
    '英数字で始まり、英字・数字・ドット・アンダースコア・ハイフンのみ、最大 64 文字',
  'pages.cicd.runner.form.zone.placeholder': '例：cn-east',
  'pages.cicd.runner.form.labels.tooltip':
    'ジョブの runs_on.labels をすべて含むランナーのみに割り当てられます。例：docker、arm64',
  'pages.cicd.runner.form.project.tooltip':
    'プロジェクト専用ランナーはそのプロジェクトのジョブのみ取得します。空欄 = グローバル',
  'pages.cicd.runner.form.enabled.tooltip':
    '無効化すると新しいジョブは割り当てられません。進行中のジョブは通常どおり報告されます',
  'pages.cicd.runner.form.maintenance.tooltip':
    'メンテナンス中：手持ちのジョブを完了し、新しいジョブを取得しません',
  'pages.cicd.runner.disable.title': 'ランナー「{name}」を無効化しますか？',
  'pages.cicd.runner.disable.description':
    '無効化すると新しいジョブは割り当てられません。実行中のジョブは通常どおり完了します。',
  'pages.cicd.runner.resetToken': 'トークンのリセット',
  'pages.cicd.runner.resetToken.title':
    '「{name}」の接続トークンをリセットしますか？',
  'pages.cicd.runner.resetToken.description':
    '旧トークンは直ちに無効になります。ランナーは新トークンで再起動してください。',
  'pages.cicd.runner.delete.title': 'ランナー「{name}」を削除しますか？',
  'pages.cicd.runner.delete.description':
    'トークンは直ちに無効になります。このランナーで実行中のジョブはリース期限後に「結果不明」とマークされます。',
  'pages.cicd.runner.token.title.create': 'ランナー「{name}」を登録しました',
  'pages.cicd.runner.token.title.reset': 'ランナー「{name}」の新しいトークン',
  'pages.cicd.runner.token.label':
    '接続トークン（ランナー起動時に環境変数で注入）',
  'pages.cicd.runner.token.warning.reset': '旧トークンは直ちに無効になりました',
  'pages.cicd.runner.token.snippet':
    'ランナーマシン上で実行（docker と git が必要）：',

  // 概要 / メンテナンスモード
  'pages.cicd.overview.queued': 'キュー中のジョブ',
  'pages.cicd.overview.oldestQueued': '最長待機 {text}',
  'pages.cicd.overview.noQueue': '滞留なし',
  'pages.cicd.overview.running': '実行中のジョブ',
  'pages.cicd.overview.runners': 'オンラインランナー',
  'pages.cicd.overview.capacity': '総容量 {n}',
  'pages.cicd.overview.unknown': '結果不明',
  'pages.cicd.overview.unknown.tooltip':
    'ランナーとの連絡が切れた、リース期限切れのジョブ',
  'pages.cicd.overview.runs24h': '24 時間の実行',
  'pages.cicd.overview.infra24h': '24 時間のプラットフォーム失敗',
  'pages.cicd.overview.infra24h.tooltip':
    '直近 24 時間に終了したジョブのうちインフラ系失敗の件数（イメージ取得失敗、ランナー喪失、クラスタ到達不能など）。ジョブ単位で、実行数ではありません',
  'pages.cicd.overview.releases24h': '24 時間のリリース',
  'pages.cicd.overview.releaseFailed': '失敗 {n}、成功率 {rate}',
  'pages.cicd.maintenance.title': 'メンテナンスモード',
  'pages.cicd.maintenance.state.on': '有効：新しいトリガーを受け付けません',
  'pages.cicd.maintenance.state.off': '無効',
  'pages.cicd.maintenance.help':
    '有効にすると新しいトリガー（手動 / webhook / スケジュール / API）はすべて拒否され理由が表示されます。進行中の実行は継続します。エンジンのアップグレードやデータベースメンテナンスに使用します。',
  'pages.cicd.maintenance.noPermission': '「メンテナンスモード」権限が必要です',
  'pages.cicd.maintenance.confirm.title':
    'メンテナンスモードを有効にしますか？',
  'pages.cicd.maintenance.confirm.description':
    '期間中、新しいトリガーはすべて拒否され理由が表示されます。',
  'pages.cicd.maintenance.reason': '理由（ユーザーに表示されます）',
  'pages.cicd.maintenance.on': 'メンテナンスモードを有効にしました',
  'pages.cicd.maintenance.off': 'メンテナンスモードを無効にしました',

  // デバッグターミナル（実行詳細）
  'pages.cicd.debug.action': 'デバッグ',
  'pages.cicd.debug.title': 'デバッグターミナル',
  'pages.cicd.debug.close': '閉じる',
  'pages.cicd.debug.hint':
    'トリガーした本人のみ入場できます。コンテナにはクレデンシャルは注入されません。セッションは記録されます',
  'pages.cicd.debug.retainedUntil': 'ワークスペースは {time} まで保持',
  'pages.cicd.debug.banner':
    '{pipeline} / {job} をデバッグ（ワークスペースは {time} まで保持）',
  'pages.cicd.debug.sessions': 'デバッグセッション',
  'pages.cicd.debug.sessions.empty': 'デバッグセッションはまだありません',
  'pages.cicd.debug.column.user': 'ユーザー',
  'pages.cicd.debug.column.startTime': '開始',
  'pages.cicd.debug.column.duration': '継続時間',
  'pages.cicd.debug.column.endReason': '終了理由',
  'pages.cicd.debug.column.traffic': 'トラフィック',
  'pages.cicd.debug.traffic': '↑ {up} ↓ {down}',
  'pages.cicd.debug.recordTruncated': '録画が切り詰められました',
  'pages.cicd.debug.status.1': 'ランナー接続待ち',
  'pages.cicd.debug.status.2': 'ランナー接続済み',
  'pages.cicd.debug.status.3': '進行中',
  'pages.cicd.debug.status.4': '終了',

  // P3 パイプライン側：マトリクスジョブ / サプライチェーン / コメントコマンド / DORA
  'pages.cicd.matrix.progress': '{done}/{total} 成功',
  'pages.cicd.matrix.count': 'マトリクス ×{n}',
  'pages.cicd.builtin.sbom': 'SBOM を生成',
  'pages.cicd.builtin.sbom.image': 'イメージ',
  'pages.cicd.builtin.sbom.image.tooltip':
    '空欄でこのジョブがビルドしたイメージを使用（ダイジェストで参照）。docker エグゼキューターのみ対応',
  'pages.cicd.builtin.sbom.artifact': 'アーティファクト名',
  'pages.cicd.builtin.sbom.artifact.tooltip':
    'SBOM は実行アーティファクトとして保存されます（7 日間保持）。アーカイブ内のファイル名は sbom.cdx.json',
  'pages.cicd.builtin.sbom.format': '形式',
  'pages.cicd.builtin.sign': 'イメージ署名',
  'pages.cicd.builtin.sign.key': '署名鍵クレデンシャル',
  'pages.cicd.builtin.sign.key.tooltip':
    'cosign 秘密鍵（cosign.key 全文）を格納したシークレットクレデンシャル名。「保護」付きクレデンシャルとして作成し、署名は独立したジョブで行ってください。docker エグゼキューターのみ対応',
  'pages.cicd.builtin.sign.key_password': '鍵パスワードクレデンシャル',
  'pages.cicd.builtin.sign.key_password.tooltip':
    '秘密鍵パスワードを格納したクレデンシャル名。空欄 = 空パスワード',
  'pages.cicd.builtin.sign.image': 'イメージ',
  'pages.cicd.builtin.sign.image.tooltip':
    '空欄でこのジョブがビルドしたイメージを使用。ダイジェストを解決できない場合は署名を拒否します',
  'pages.cicd.builtin.sign.attest_sbom': 'SBOM を添付',
  'pages.cicd.builtin.sign.attest_sbom.tooltip':
    '空欄 = このジョブで前に同一イメージの SBOM を生成していた場合に自動添付。true で SBOM がない場合は失敗します',
  'pages.cicd.builtin.sign.attest_provenance': '来歴証明を添付',
  'pages.cicd.builtin.sign.attest_provenance.tooltip':
    'SLSA Provenance v1 をアテステーションとしてイメージに添付します',
  'pages.cicd.builtin.sign.tlog': 'トランスパレンシーログへアップロード',
  'pages.cicd.builtin.sign.tlog.tooltip':
    'Rekor へアップロード。自己構築環境には通常ないためデフォルトはオフです',
  'pages.cicd.supplyChain.signed': '署名済み',
  'pages.cicd.supplyChain.signed.tooltip':
    '署名鍵フィンガープリント {fingerprint}…',
  'pages.cicd.supplyChain.sbom.tooltip': 'SBOM：{n} コンポーネント',
  'pages.cicd.supplyChain.provenance': '来歴',
  'pages.cicd.supplyChain.provenance.title': '来歴 · {name}',
  'pages.cicd.supplyChain.statement.download':
    '来歴ステートメントをダウンロード',
  'pages.cicd.supplyChain.statement.hint':
    'ダウンロードする来歴ステートメント（in-toto / SLSA Provenance v1）は登録された事実から生成された署名なしのコピーです。署名付きアテステーションは builtin/sign によりイメージレジストリに添付されているため、上のコマンドで検証してください。',
  'pages.cicd.supplyChain.statement.none':
    '汎用アーティファクトバージョンには来歴ステートメントがありません。',
  'pages.cicd.supplyChain.featureDisabled':
    'サプライチェーン機能が無効です。管理者に「概要 → 機能フラグ」での有効化を依頼してください',
  'pages.cicd.supplyChain.section.version': 'バージョン',
  'pages.cicd.supplyChain.section.build': 'ビルド',
  'pages.cicd.supplyChain.section.source': 'ソース',
  'pages.cicd.supplyChain.section.signature': '署名',
  'pages.cicd.supplyChain.section.deployments': 'デプロイ記録',
  'pages.cicd.supplyChain.section.verify': '検証コマンド',
  'pages.cicd.supplyChain.digest': 'ダイジェスト',
  'pages.cicd.supplyChain.build.run': '実行',
  'pages.cicd.supplyChain.build.runner': 'ランナー',
  'pages.cicd.supplyChain.build.purged': '実行記録は削除されました',
  'pages.cicd.supplyChain.source.repo': 'リポジトリ URL',
  'pages.cicd.supplyChain.source.protected': '保護参照',
  'pages.cicd.supplyChain.source.unprotected': '非保護参照',
  'pages.cicd.supplyChain.sbom.format': '形式',
  'pages.cicd.supplyChain.sbom.components': 'コンポーネント数',
  'pages.cicd.supplyChain.sbom.artifact': 'アーティファクト',
  'pages.cicd.supplyChain.sbom.expire': '{time} に期限切れ',
  'pages.cicd.supplyChain.sbom.expired': 'アーティファクトは削除済み',
  'pages.cicd.supplyChain.sbom.viewRun': '実行ページで表示',
  'pages.cicd.supplyChain.sbom.attested': 'イメージに添付済み',
  'pages.cicd.supplyChain.sbom.hint':
    '本文は実行アーティファクト（sbom.cdx.json）で、パイプラインでは builtin/download-artifact で取得できます。イメージ添付後はイメージレジストリから取得できます',
  'pages.cicd.supplyChain.sbom.none':
    'SBOM 未生成（パイプラインに builtin/sbom@1 を追加）',
  'pages.cicd.supplyChain.sign.digest': '署名済みダイジェスト',
  'pages.cicd.supplyChain.sign.match': 'バージョンのダイジェストと一致',
  'pages.cicd.supplyChain.sign.mismatch': 'バージョンのダイジェストと不一致',
  'pages.cicd.supplyChain.sign.fingerprint': '鍵フィンガープリント',
  'pages.cicd.supplyChain.sign.credential': '署名クレデンシャル',
  'pages.cicd.supplyChain.sign.signedAt': '署名時刻',
  'pages.cicd.supplyChain.sign.provenance': '来歴をイメージに添付済み',
  'pages.cicd.supplyChain.sign.none':
    '未署名（パイプラインに builtin/sign@1 を追加）',
  'pages.cicd.supplyChain.deploy.current': '現在の実行',
  'pages.cicd.supplyChain.deploy.ticket': '承認チケット',
  'pages.cicd.supplyChain.deploy.time': '時刻',
  'pages.cicd.supplyChain.verify.signature':
    'イメージ署名を検証（公開鍵ファイル cosign.pub は自前で用意）',
  'pages.cicd.supplyChain.verify.attestation':
    '来歴アテステーションを検証して取得',
  'pages.cicd.supplyChain.policy.envClasses.tooltip':
    'これらの環境分類へのリリース（ロールバック含む）時にチェックします。空欄 = 全分類',
  'pages.cicd.supplyChain.policy.envClasses.all': 'すべての環境分類',
  'pages.cicd.supplyChain.policy.require_signature.help':
    'イメージバージョンは builtin/sign で署名済みで、署名のダイジェストがバージョンのダイジェストと一致している必要があります。ホストアーティファクトバージョンは対象外です。',
  'pages.cicd.supplyChain.policy.require_sbom.help':
    'イメージバージョンは builtin/sbom で SBOM が生成済みである必要があります。ホストアーティファクトバージョンは対象外です。',
  'pages.cicd.supplyChain.policy.keyFingerprints':
    '許可する鍵フィンガープリント',
  'pages.cicd.supplyChain.policy.keyFingerprints.tooltip':
    '任意。非空の場合、署名鍵のフィンガープリントが含まれている必要があります（公開鍵 DER の sha256、64 桁の十六進数、最大 20 個）。鍵交代時は先に新しいフィンガープリントを追加してください',
  'pages.cicd.supplyChain.policy.keyFingerprints.invalid':
    '各フィンガープリントは 64 桁の十六進数、最大 20 個です',
  'pages.cicd.mrCommand.tab': 'コメントコマンド',
  'pages.cicd.mrCommand.result.accepted': '受理済み',
  'pages.cicd.mrCommand.result.rejected': '拒否済み',
  'pages.cicd.mrCommand.result.ignored': '無視済み',
  'pages.cicd.mrCommand.column.command': 'コマンド',
  'pages.cicd.mrCommand.column.author': 'コメント者',
  'pages.cicd.mrCommand.column.message': '説明',
  'pages.cicd.mrCommand.column.links': '実行 / リリース',
  'pages.cicd.mrCommand.unbound': 'プラットフォームアカウント未バインド',
  'pages.cicd.mrCommand.arg.env': '環境',
  'pages.cicd.mrCommand.arg.app': 'アプリケーション',
  'pages.cicd.mrCommand.help.title':
    'マージリクエストにコメントし、コマンドは 1 行目に書きます（大文字小文字は区別なし）',
  'pages.cicd.mrCommand.help.retest':
    '各パイプラインの直近の実行を対象にします：失敗がある場合は失敗したジョブのみ再実行、すべて成功なら全体を再実行します',
  'pages.cicd.mrCommand.help.cancel':
    'このマージリクエストの進行中の実行をすべてキャンセルします',
  'pages.cicd.mrCommand.help.deploy':
    '現在の HEAD コミットの直近の成功実行が産出したバージョンを環境へリリースします。リポジトリに複数アプリケーションがバインドされている場合はアプリケーション名が必要です',
  'pages.cicd.mrCommand.help.help': 'コマンドの説明を返信します',
  'pages.cicd.mrCommand.rule.bind':
    '「個人設定 → アカウントバインド」の「コードプラットフォームアカウント」でコードソースのログイン名をバインドしたアカウントのみが認められます。コードソースに認可バインドが設定されている場合、コードプラットフォームでログイン認可されたバインドである必要もあります。メール / ユーザー名で自動マッチングしたマッピングは通知専用で、コマンドは実行できません。',
  'pages.cicd.mrCommand.rule.deploy':
    '/deploy は開発 / テスト系環境のみ対象で、通常のリリースフローどおりに実行されます（権限・ポリシー・承認・環境ロックがすべて適用されます）。',
  'pages.cicd.mrCommand.rule.fork':
    'フォークリポジトリのマージリクエストは /deploy できません。/retest は現在の HEAD コミットで承認済みの実行のみ再実行します。',
  'pages.cicd.mrCommand.rule.webhook':
    '早期に作成または手動設定した webhook にはコメントイベントのチェックが入っていないことがあります：コードプラットフォームのリポジトリ webhook 設定で手動でチェックしてください（GitLab「Comments」、GitHub「Issue comments」、Gitea「Issue Comment」と「Pull Request Comment」、Gitee「评论」）。プラットフォームが自動で追加することはありません。',
  'pages.cicd.runner.empty.new': '登録済みの実行ノードがまだありません',
  'pages.cicd.app.empty.new': 'オンボード済みアプリがまだありません',
};
