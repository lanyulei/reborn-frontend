/** CI/CD P2：ポリシー / 免除 / フォーク承認 / テンプレートバージョン */
export default {
  // P2:cicdPolicy keys
  'menu.cicd.policy': 'ポリシー',
  'menu.cicd.policy-detail': 'ポリシー詳細',
  'menu.cicd.template': 'テンプレートバージョン',
  'menu.cicd.template-detail': 'テンプレートバージョン詳細',
  'menu.cicd.fork-request': 'フォーク承認',
  'menu.cicd.fork-request-detail': 'フォーク承認詳細',
  'permission.cicd.policy.edit': 'ポリシーの作成 / 編集 / 削除',
  'permission.cicd.policy.exempt': '免除の付与 / 取り消し',
  'permission.cicd.template.edit': 'テンプレートバージョンの管理',
  'permission.cicd.pipeline.fork_approve':
    'フォークマージリクエストの承認 / 拒否',

  'enum.cicd.policyKind.required_step': '必須ステップ',
  'enum.cicd.policyKind.image_allowlist': 'イメージ許可リスト',
  'enum.cicd.policyKind.quality_gate': '品質ゲート',
  'enum.cicd.policyKind.source_restriction': 'ソース制限',
  'enum.cicd.policyKind.release_window': 'リリースウィンドウ',
  'enum.cicd.policyKind.auto_deploy_scope': '自動デプロイ範囲',
  'enum.cicd.policyKind.rollback_approval': 'ロールバック承認',
  'enum.cicd.policyScope.global': 'グローバル',
  'enum.cicd.policyScope.project': 'プロジェクト',
  'enum.cicd.policyScope.env_class': '環境分類',
  'enum.cicd.policyMode.enforce': 'ブロック',
  'enum.cicd.policyMode.audit': '記録のみ',
  'enum.cicd.hitResult.blocked': 'ブロック',
  'enum.cicd.hitResult.audited': '記録',
  'enum.cicd.hitResult.exempted': '免除',
  'enum.cicd.forkStatus.1': '承認待ち',
  'enum.cicd.forkStatus.2': '承認済み',
  'enum.cicd.forkStatus.3': '拒否済み',
  'enum.cicd.tplStatus.draft': 'ドラフト',
  'enum.cicd.tplStatus.canary': 'カナリア',
  'enum.cicd.tplStatus.released': 'リリース済み',
  'enum.cicd.tplStatus.withdrawn': '取り下げ済み',
  'enum.cicd.tplStatus.builtin': '組み込み',

  // ポリシー一覧 / フォーム
  'pages.cicd.policy.create': 'ポリシーの作成',
  'pages.cicd.policy.edit.title': 'ポリシーの編集：{name}',
  'pages.cicd.policy.loadFailed': 'ポリシーの読み込みに失敗しました',
  'pages.cicd.policy.featureDisabled': 'ポリシー機能は無効です',
  'pages.cicd.policy.featureDisabled.description':
    '現在ポリシーは適用されません（ブロックもヒット記録も行いません）。概要の機能フラグで有効化できます。',
  'pages.cicd.policy.column.kind': 'ルール種別',
  'pages.cicd.policy.column.scope': 'スコープ',
  'pages.cicd.policy.column.envClass': '環境分類',
  'pages.cicd.policy.column.mode': 'モード',
  'pages.cicd.policy.column.hits30d': '直近 30 日のヒット',
  'pages.cicd.policy.column.hits30d.value':
    'ブロック {blocked} · 記録 {audited} · 免除 {exempted}',
  'pages.cicd.policy.column.activeExemptions': '有効な免除',
  'pages.cicd.policy.form.scope.tooltip':
    'グローバルはすべてのプロジェクトに適用されます。プロジェクト / 環境分類スコープは対応するプロジェクトまたは分類にのみ適用されます。下位レベルは上位を緩める方向には設定できません。',
  'pages.cicd.policy.form.mode.tooltip':
    'ブロック：ルール違反の実行 / リリースを阻止します。記録のみ：ドライランで、ヒットを記録するだけでブロックせず、影響範囲の確認に向いています。',
  'pages.cicd.policy.form.params': 'ルールパラメータ',
  'pages.cicd.policy.toggle.enforce': 'ブロックへ切替',
  'pages.cicd.policy.toggle.enforce.title':
    '「{name}」をブロックモードに切り替えますか？',
  'pages.cicd.policy.toggle.enforce.description':
    '切り替え後、ルール違反の実行 / リリースは阻止されます。',
  'pages.cicd.policy.toggle.audit': 'ドライランへ切替',
  'pages.cicd.policy.toggle.audit.title':
    '「{name}」をドライランに切り替えますか？',
  'pages.cicd.policy.toggle.audit.description':
    '切り替え後はヒットを記録するだけで、ブロックしません。',
  'pages.cicd.policy.delete.title': 'ポリシー「{name}」を削除しますか？',
  'pages.cicd.policy.delete.description':
    '削除したポリシーは以後適用されません。ヒット記録は監査のため保持されます。',
  'pages.cicd.policy.stats.blocked': 'ブロック',
  'pages.cicd.policy.stats.audited': '記録',
  'pages.cicd.policy.stats.exempted': '免除',
  'pages.cicd.policy.stats.activeExemptions': '有効な免除',
  'pages.cicd.policy.stats.period': '直近 {n} 日の合計',
  'pages.cicd.policy.stats.trend': '直近 7 日のヒット推移',
  'pages.cicd.policy.tab.hits': 'ヒット記録',
  'pages.cicd.policy.tab.exemptions': '免除',
  'pages.cicd.policy.hit.column.result': '結果',
  'pages.cicd.policy.hit.column.target': 'プロジェクト / アプリケーション',
  'pages.cicd.policy.hit.column.message': 'ヒット内容',
  'pages.cicd.policy.hit.column.where': '発生箇所',
  'pages.cicd.policy.hit.column.actor': '実行者',
  'pages.cicd.policy.hit.run': '実行',
  'pages.cicd.policy.hit.release': 'リリース',
  // パラメータ
  'pages.cicd.policy.params.step.mode': 'ステップソース',
  'pages.cicd.policy.params.step.mode.uses': '組み込みステップ',
  'pages.cicd.policy.params.step.mode.run': 'カスタムコマンド',
  'pages.cicd.policy.params.step.uses': '組み込みステップ',
  'pages.cicd.policy.params.step.uses.tooltip': '例：builtin/trivy@1',
  'pages.cicd.policy.params.step.with': 'ステップ入力',
  'pages.cicd.policy.params.step.with.add': '入力を追加',
  'pages.cicd.policy.params.step.run': 'コマンド',
  'pages.cicd.policy.params.step.image': 'イメージ',
  'pages.cicd.policy.params.step.name': 'ステップ名',
  'pages.cicd.policy.params.step.position': '挿入位置',
  'pages.cicd.policy.params.step.position.tooltip':
    'デフォルトでは最初のランナージョブのチェックアウト後に挿入されます。挿入されたステップの名前は [policy] で始まり、削除できません。',
  'pages.cicd.policy.params.step.position.first': '先頭（チェックアウト後）',
  'pages.cicd.policy.params.step.position.last': '末尾',
  'pages.cicd.policy.params.prefixes': '許可するイメージプレフィックス',
  'pages.cicd.policy.params.prefixes.tooltip':
    '1 行に 1 つ。ジョブ / ステップ / サービスのイメージはいずれかのプレフィックスに一致する必要があります。',
  'pages.cicd.policy.params.gate.hint':
    '空欄の項目はチェックしません。実行成功時にバージョン登録の前にチェックし、通過しない場合はバージョンを登録しません（その実行はリリースできません）。',
  'pages.cicd.policy.params.gate.maxFailedTests': '最大失敗テスト数',
  'pages.cicd.policy.params.gate.minCoverage': '最小カバレッジ',
  'pages.cicd.policy.params.gate.maxCritical': '最大重大脆弱性数',
  'pages.cicd.policy.params.gate.maxHigh': '最大高脆弱性数',
  'pages.cicd.policy.params.protectedBranches': '保護ブランチ',
  'pages.cicd.policy.params.protectedBranches.tooltip':
    'ワイルドカード可（例：main、release/*）。Enter またはカンマ区切り。',
  'pages.cicd.policy.params.allowTags': 'タグビルドを許可',
  'pages.cicd.policy.params.allowTags.tooltip':
    'Git タグからビルドされたバージョンもリリース可能になります。',
  'pages.cicd.policy.params.envClasses': '対象環境分類',
  'pages.cicd.policy.params.envClasses.prodDefault': '空欄 = 本番環境のみ。',
  'pages.cicd.policy.params.tz': 'タイムゾーン',
  'pages.cicd.policy.params.windows': 'リリース許可時間帯',
  'pages.cicd.policy.params.windows.tooltip':
    '空欄 = 時間帯の制限なし。フリーズ期間中は常に拒否されます。',
  'pages.cicd.policy.params.windows.add': '時間帯を追加',
  'pages.cicd.policy.params.windows.days': '曜日',
  'pages.cicd.policy.params.windows.start': '開始',
  'pages.cicd.policy.params.windows.end': '終了',
  'pages.cicd.policy.params.time.rule': '形式 HH:mm',
  'pages.cicd.policy.params.freeze': 'フリーズ期間',
  'pages.cicd.policy.params.freeze.tooltip':
    '期間中はリリースを常に拒否します。',
  'pages.cicd.policy.params.freeze.add': 'フリーズを追加',
  'pages.cicd.policy.params.freeze.from': '開始',
  'pages.cicd.policy.params.freeze.to': '終了',
  'pages.cicd.policy.params.freeze.reason': '理由',
  'pages.cicd.policy.params.autoDeploy.tooltip':
    'パイプライン内の platform/deploy の対象環境分類がこのリストに含まれている必要があります。',
  'pages.cicd.policy.params.skipApproval': 'ロールバック承認スキップ',
  'pages.cicd.policy.params.skipApproval.tooltip':
    'オンの場合、ロールバックは環境承認をスキップします。すべてのレベルがオンのときのみ適用されます。',
  'pages.cicd.policy.weekday.0': '日',
  'pages.cicd.policy.weekday.1': '月',
  'pages.cicd.policy.weekday.2': '火',
  'pages.cicd.policy.weekday.3': '水',
  'pages.cicd.policy.weekday.4': '木',
  'pages.cicd.policy.weekday.5': '金',
  'pages.cicd.policy.weekday.6': '土',

  // 免除
  'pages.cicd.exemption.create': '免除の作成',
  'pages.cicd.exemption.create.title': '免除の作成：{name}',
  'pages.cicd.exemption.form.project.tooltip':
    '空欄 = ポリシースコープ内のすべてのプロジェクト（スーパー管理者のみ空欄可）。',
  'pages.cicd.exemption.form.app': 'アプリケーションを限定',
  'pages.cicd.exemption.form.pipeline': 'パイプラインを限定',
  'pages.cicd.exemption.form.reason': '理由',
  'pages.cicd.exemption.form.expireTime': '有効期限',
  'pages.cicd.exemption.form.expireTime.tooltip':
    '最長 {n} 日で、期限切れ時に自動失効します。',
  'pages.cicd.exemption.form.hint':
    '免除には理由と期限が必須で、記録として残ります。ヒット時は「免除」と記録されます。',
  'pages.cicd.exemption.column.active': '状態',
  'pages.cicd.exemption.activeOnly': '有効のみ',
  'pages.cicd.exemption.column.scope': 'スコープ',
  'pages.cicd.exemption.column.creator': '作成',
  'pages.cicd.exemption.column.revoker': '取り消し',
  'pages.cicd.exemption.scope.allProjects': 'すべてのプロジェクト',
  'pages.cicd.exemption.status.active': '有効',
  'pages.cicd.exemption.status.revoked': '取り消し済み',
  'pages.cicd.exemption.status.expired': '期限切れ',
  'pages.cicd.exemption.revoke': '取り消し',
  'pages.cicd.exemption.revoke.title': 'この免除を取り消しますか？',
  'pages.cicd.exemption.revoke.description':
    '取り消すとブロックが直ちに再開されます。記録は監査のため保持されます。',
  'pages.cicd.exemption.revoked': '免除を取り消しました',

  // フォーク承認
  'pages.cicd.fork.hint':
    'フォークリポジトリのマージリクエストはデフォルトでパイプラインをトリガーしません。承認すると元のペイロードで 1 回だけトリガーされます（承認者の身分で実行）。',
  'pages.cicd.fork.loadFailed': '承認記録が存在しないか、表示できません',
  'pages.cicd.fork.column.mr': 'マージリクエスト',
  'pages.cicd.fork.column.app': 'アプリケーション',
  'pages.cicd.fork.column.author': '作成者',
  'pages.cicd.fork.column.sha': 'コミット',
  'pages.cicd.fork.column.decidedBy': '処理者',
  'pages.cicd.fork.column.delivery': '配信記録',
  'pages.cicd.fork.column.runs': '生成された実行',
  'pages.cicd.fork.openMr': 'マージリクエストを表示',
  'pages.cicd.fork.pending.title': '承認待ち',
  'pages.cicd.fork.pending.description':
    'フォークの実行は保護されたクレデンシャルにアクセスできません。承認前に変更内容が信頼できるか確認してください。',
  'pages.cicd.fork.approve': '承認',
  'pages.cicd.fork.approve.title': 'マージリクエスト !{iid} を承認しますか？',
  'pages.cicd.fork.approve.description':
    'あなたの身分で元のペイロードによりパイプライン実行が 1 回トリガーされます。',
  'pages.cicd.fork.approved': '承認し、実行をトリガーしました',
  'pages.cicd.fork.reject': '拒否',
  'pages.cicd.fork.reject.title': 'マージリクエスト !{iid} を拒否しますか？',
  'pages.cicd.fork.reject.description':
    '拒否すると実行はトリガーされません。記録は保持されます。',
  'pages.cicd.fork.rejected': '拒否しました',

  // テンプレートバージョン
  'pages.cicd.tplver.create': '新規バージョン',
  'pages.cicd.tplver.loadFailed':
    'テンプレートバージョンの読み込みに失敗しました',
  'pages.cicd.tplver.hint':
    'ドラフト → カナリア（選択したプロジェクトのみ表示）→ フル（同一テンプレートのフルバージョンは 1 つのみ）。取り下げても旧バージョンは自動復元されません。',
  'pages.cicd.tplver.filter.key': 'テンプレートで絞り込み',
  'pages.cicd.tplver.group.count': '{n} バージョン',
  'pages.cicd.tplver.column.version': 'バージョン',
  'pages.cicd.tplver.column.languages': '対象言語',
  'pages.cicd.tplver.column.params': 'パラメータ',
  'pages.cicd.tplver.column.usage': '使用中のパイプライン',
  'pages.cicd.tplver.column.selfTest': 'セルフテスト',
  'pages.cicd.tplver.column.canary': 'カナリアプロジェクト',
  'pages.cicd.tplver.selfTest.none': '未テスト',
  'pages.cicd.tplver.selfTest.run': '実行を表示',
  'pages.cicd.tplver.selfTest.started': 'セルフテストを開始しました',
  'pages.cicd.tplver.form.source': 'ソース',
  'pages.cicd.tplver.form.source.builtin': '組み込みテンプレート',
  'pages.cicd.tplver.form.source.version': '既存バージョン',
  'pages.cicd.tplver.form.source.pipeline': 'パイプラインから保存',
  'pages.cicd.tplver.form.builtinKey': '組み込みテンプレート',
  'pages.cicd.tplver.form.fromVersion': 'ソースバージョン',
  'pages.cicd.tplver.form.fromPipeline': 'ソースパイプライン',
  'pages.cicd.tplver.form.fromPipeline.tooltip':
    'プラットフォーム定義のパイプラインからのみ保存できます。YAML がコピーされ、パラメータ表は空で始まります。',
  'pages.cicd.tplver.form.key': 'テンプレート識別子',
  'pages.cicd.tplver.form.key.tooltip':
    '小文字英字で始まり、英字・数字・ハイフン、最大 32 文字。',
  'pages.cicd.tplver.form.key.rule':
    '小文字英字で始まり、英字・数字・ハイフンのみ',
  'pages.cicd.tplver.form.name.tooltip': '空欄 = ソースの名称を引き継ぎます。',
  'pages.cicd.tplver.form.note': 'メモ',
  'pages.cicd.tplver.section.info': '基本情報',
  'pages.cicd.tplver.tab.yaml': '定義',
  'pages.cicd.tplver.tab.params': 'パラメータ表',
  'pages.cicd.tplver.tab.diff': '比較',
  'pages.cicd.tplver.yaml.hint':
    "パラメータは $'{param.<code>}' で参照します。保存前にデフォルト値でレンダリングし、コンパイル検証します。",
  'pages.cicd.tplver.yaml.readonly':
    '編集できるのはドラフトのみです。変更するにはこのバージョンから新規バージョンを派生させてください。',
  'pages.cicd.tplver.param.code': 'コード',
  'pages.cicd.tplver.param.type': '型',
  'pages.cicd.tplver.param.required': '必須',
  'pages.cicd.tplver.param.default': 'デフォルト値',
  'pages.cicd.tplver.param.options': '選択肢',
  'pages.cicd.tplver.param.empty': 'パラメータはありません',
  'pages.cicd.tplver.param.add': 'パラメータを追加',
  'pages.cicd.tplver.diff.against': '比較対象',
  'pages.cicd.tplver.diff.against.default':
    '現在のフルバージョン（なければ組み込み）',
  'pages.cicd.tplver.diff.against.builtin': '組み込みテンプレート',
  'pages.cicd.tplver.diff.summary': '{label} との比較：+{added} / -{removed}',
  'pages.cicd.tplver.action.selfTest': 'セルフテスト',
  'pages.cicd.tplver.action.publish': 'リリース',
  'pages.cicd.tplver.action.withdraw': '取り下げ',
  'pages.cicd.tplver.publish.title': '{ref} をリリース',
  'pages.cicd.tplver.publish.canary': 'カナリアプロジェクト',
  'pages.cicd.tplver.publish.canary.tooltip':
    'プロジェクトを選ぶ → カナリア（それらにのみ表示）。選ばない → フル。',
  'pages.cicd.tplver.publish.canary.hint':
    'カナリアリリース：選択したプロジェクトのみがこのバージョンを表示・利用できます。',
  'pages.cicd.tplver.publish.released.hint':
    'フルリリース：同一テンプレートの現在のフルバージョンを置き換えます（旧バージョンは自動で取り下げ）。使用中のパイプラインにはアップグレードのヒントが表示されます。',
  'pages.cicd.tplver.publish.canaryDone': 'カナリアとしてリリースしました',
  'pages.cicd.tplver.publish.releasedDone': 'フルリリースしました',
  'pages.cicd.tplver.withdraw.title': '{ref} を取り下げますか？',
  'pages.cicd.tplver.withdraw.description':
    '取り下げ後は推奨されず、旧バージョンも自動復元されません。使用中のパイプラインには影響しません。',
  'pages.cicd.tplver.withdraw.reason': '取り下げ理由（任意）',
  'pages.cicd.tplver.withdraw.done': '取り下げました',

  // P3 パイプライン側：マトリクスジョブ / サプライチェーン / コメントコマンド / DORA
  'enum.cicd.policyKind.require_signature': '署名必須',
  'enum.cicd.policyKind.require_sbom': 'SBOM 必須',
};
