/** 资源编排：菜单 / 元素权限 / 错误码 / 各页面文案（键以 pages.provision. 开头） */
export default {
  'menu.provision': 'リソース編成',
  'menu.provision.stack': 'スタック',
  'menu.provision.stack-detail': 'スタック詳細',
  'menu.provision.apply': 'リソース申請',
  'menu.provision.change': '変更履歴',
  'menu.provision.plan': '変更計画',
  'menu.provision.plan-detail': '変更計画詳細',
  'menu.provision.run': '実行履歴',
  'menu.provision.run-detail': '実行詳細',
  'menu.provision.pending-state': '未採用のステート',
  'menu.provision.permit': '破棄許可',
  'menu.provision.template': 'テンプレート',
  'menu.provision.account': 'クラウドアカウント',
  'menu.provision.runner': '実行ノード',
  'permission.provision.stack.create': 'リソースを申請',
  'permission.provision.stack.update': 'スタックを編集',
  'permission.provision.stack.delete': 'スタックを削除',
  'permission.provision.stack.plan': '変更を提出',
  'permission.provision.stack.destroy': '破棄を開始',
  'permission.provision.stack.check': '照合と同期',
  'permission.provision.stack.outputs': '出力値を表示',
  'permission.provision.plan.approve': '変更を承認',
  'permission.provision.plan.approve_elevated': '変更の上位承認',
  'permission.provision.plan.withdraw': '自分の変更を取り下げ',
  'permission.provision.plan.withdraw_any': '任意の変更を取り下げ',
  'permission.provision.plan.cancel_run': '待機中の実行を取り消し',
  'permission.provision.plan.stop_run': '実行中のタスクを中止',
  'permission.provision.plan.pending_state': '未採用のステートを処理',
  'permission.provision.permit.create': '破棄許可を申請',
  'permission.provision.permit.approve': '破棄許可を承認',
  'permission.provision.permit.approve_elevated': '破棄許可の上位承認',
  'permission.provision.permit.revoke': '破棄許可を無効化',
  'permission.provision.template.create': 'テンプレートを作成',
  'permission.provision.template.update': 'テンプレートを編集 / 有効・無効化',
  'permission.provision.template.delete': 'テンプレートを削除',
  'permission.provision.template.version': 'テンプレートバージョンを公開',
  'permission.provision.account.create': 'クラウドアカウントを作成',
  'permission.provision.account.update': 'クラウドアカウントを編集 / 一時停止',
  'permission.provision.account.delete': 'クラウドアカウントを削除',
  'permission.provision.account.pause': 'ディスパッチの一時停止 / 再開',
  'permission.provision.account.recover': 'データ復旧を宣言',
  'permission.provision.runner.create': '実行ノードを登録',
  'permission.provision.runner.update': '実行ノードを編集 / 有効・無効化',
  'permission.provision.runner.delete': '実行ノードを削除',
  'permission.provision.runner.token': '実行ノードのトークンをリセット',
  'pages.provision.error.PROVISION_NOT_FOUND':
    '対象が存在しないか、削除されています',
  'pages.provision.error.PROVISION_INVALID_ARGUMENT': 'パラメータが不正です',
  'pages.provision.error.PROVISION_NAME_EXISTS': '名前は既に使用されています',
  'pages.provision.error.PROVISION_VERSION_CONFLICT':
    '他のユーザーが変更しました。更新して再試行してください',
  'pages.provision.error.PROVISION_SECRET_UNAVAILABLE':
    '暗号化マスターキーが未設定のため、資格情報や機密変数を保存できません',
  'pages.provision.error.PROVISION_IN_USE':
    'まだ参照されているため削除できません',
  'pages.provision.error.PROVISION_TEMPLATE_REJECTED':
    'テンプレートバージョンの検査に失敗しました',
  'pages.provision.error.PROVISION_TEMPLATE_DISABLED': 'テンプレートは無効です',
  'pages.provision.error.PROVISION_VARIABLES_INVALID': '変数の値が不正です',
  'pages.provision.error.PROVISION_REFERENCE_INVALID':
    'スタック間参照が不正です',
  'pages.provision.error.PROVISION_STACK_BUSY':
    'スタックに未完了の実行または計画があるか、状態バージョンを復元中です。完了をお待ちください',
  'pages.provision.error.PROVISION_STACK_STATE':
    'スタックの現在の状態ではこの操作を実行できません',
  'pages.provision.error.PROVISION_FENCED':
    '失われた実行がまだクラウドリソースを変更している可能性があります。待機期間中は実行できません',
  'pages.provision.error.PROVISION_RUN_STATE':
    '実行の現在の状態ではこの操作を実行できません',
  'pages.provision.error.PROVISION_PLAN_STATE':
    '計画の現在の状態ではこの操作を実行できません',
  'pages.provision.error.PROVISION_APPROVAL_FORBIDDEN':
    'この項目は承認できません',
  'pages.provision.error.PROVISION_ALREADY_VOTED': '既に意思表示済みです',
  'pages.provision.error.PROVISION_PERMIT_STATE':
    '破棄許可の現在の状態ではこの操作を実行できません',
  'pages.provision.error.PROVISION_PENDING_STATE_STATE':
    'このステートは既に処理済みです',
  'pages.provision.error.PROVISION_CONFIRM_MISMATCH':
    '確認テキストが一致しません',
  'pages.provision.error.PROVISION_FORBIDDEN':
    'この操作はできません。スタックが所属するプロジェクトのメンバーでないか、レベルが足りません',
  'pages.provision.enum.stackStatus.empty': '空',
  'pages.provision.enum.stackStatus.synced': '同期済み',
  'pages.provision.enum.stackStatus.partial': '一部完了',
  'pages.provision.enum.stackStatus.needs_check': '照合が必要',
  'pages.provision.enum.stackStatus.drifted': 'ドリフトあり',
  'pages.provision.enum.stackStatus.destroyed': '破棄済み',
  'pages.provision.enum.tier.standard': '標準',
  'pages.provision.enum.tier.strict': '厳格',
  'pages.provision.enum.layer.network': 'ネットワーク',
  'pages.provision.enum.layer.data': 'データ',
  'pages.provision.enum.layer.compute': 'コンピュート',
  'pages.provision.enum.layer.other': 'その他',
  'pages.provision.enum.runKind.plan': '計画',
  'pages.provision.enum.runKind.apply': '適用',
  'pages.provision.enum.runKind.check': '読み取り専用の照合',
  'pages.provision.enum.runKind.sync': 'ステート同期',
  'pages.provision.enum.runStatus.queued': '待機中',
  'pages.provision.enum.runStatus.running': '実行中',
  'pages.provision.enum.runStatus.succeeded': '成功',
  'pages.provision.enum.runStatus.failed': '失敗',
  'pages.provision.enum.runStatus.unknown': '結果不明',
  'pages.provision.enum.runStatus.canceled': '取り消し済み',
  'pages.provision.enum.planStatus.blocked': 'ブロック済み',
  'pages.provision.enum.planStatus.pending': '承認待ち',
  'pages.provision.enum.planStatus.approved': '承認済み',
  'pages.provision.enum.planStatus.rejected': '却下',
  'pages.provision.enum.planStatus.applying': '適用中',
  'pages.provision.enum.planStatus.applied': '適用済み',
  'pages.provision.enum.planStatus.failed': '適用失敗',
  'pages.provision.enum.planStatus.void': '無効',
  'pages.provision.enum.planStatus.expired': '期限切れ',
  'pages.provision.enum.planStatus.no_changes': '変更なし',
  'pages.provision.enum.permitStatus.pending': '承認待ち',
  'pages.provision.enum.permitStatus.approved': '承認済み',
  'pages.provision.enum.permitStatus.rejected': '却下',
  'pages.provision.enum.permitStatus.used': '使用済み',
  'pages.provision.enum.permitStatus.revoked': '無効化済み',
  'pages.provision.enum.permitStatus.expired': '期限切れ',
  'pages.provision.enum.pendingStatus.pending': '未処理',
  'pages.provision.enum.pendingStatus.approved': '承認済み、採用待ち',
  'pages.provision.enum.pendingStatus.adopted': '採用済み',
  'pages.provision.enum.pendingStatus.discarded': '破棄済み',
  'pages.provision.enum.pendingStatus.failed': '採用失敗',
  'pages.provision.enum.action.create': '作成',
  'pages.provision.enum.action.update': '更新',
  'pages.provision.enum.action.replace': '置換',
  'pages.provision.enum.action.delete': '破棄',
  'pages.provision.enum.guardLevel.block': 'ブロック',
  'pages.provision.enum.guardLevel.elevated': '上位承認',
  'pages.provision.enum.guardLevel.warn': '注意',
  'pages.provision.enum.guardRule.protected_destroy':
    '保護されたリソースを破棄または置換します。破棄許可が必要です',
  'pages.provision.enum.guardRule.destroy_protect':
    'スタックで「破棄禁止」が有効です',
  'pages.provision.enum.guardRule.stack_size':
    'スタックのリソース数が上限を超えています',
  'pages.provision.enum.guardRule.blast_radius':
    '1 回の変更で影響するリソースが多すぎます',
  'pages.provision.enum.guardRule.missing_tag':
    'リソースにプラットフォームのスタックタグがありません',
  'pages.provision.enum.guardRule.deletion_guard':
    'クラウド側の削除保護を無効にします',
  'pages.provision.enum.guardRule.upgrade_changes':
    'テンプレートのみのアップグレードでリソース変更が発生します',
  'pages.provision.enum.guardRule.stale_reference':
    '参照している下位スタックの出力が変更されています',
  'pages.provision.enum.guardRule.cascade_delete':
    '破棄すると関連するリソースやデータも削除される',
  'pages.provision.enum.cascadeKind.attached_disks':
    'インスタンスと一緒に解放されるディスク',
  'pages.provision.enum.cascadeKind.public_ip':
    'リソースと一緒に解放されるパブリック IP',
  'pages.provision.enum.cascadeKind.backups': '自動バックアップ',
  'pages.provision.enum.cascadeKind.data': 'リソース内のデータ',
  'pages.provision.enum.cascadeKind.objects':
    'オブジェクトストレージ内のファイル',
  'pages.provision.enum.cascadeKind.encrypted_data':
    '暗号化されたデータ（鍵を破棄すると復号できません）',
  'pages.provision.enum.cascadeKind.listeners': 'ロードバランサーのリスナー',
  'pages.provision.enum.templateWarning.count_indexed_stateful':
    'ステートフルなリソースを番号で展開（count）しています。途中の項目を削除すると、後ろの項目がすべて作り直されます。名前をキーにした for_each を推奨します。',
  'pages.provision.enum.templateWarning.deletion_guard_off':
    'ステートフルなリソースの削除保護がオフになっています。オンにしてください。組み込みテンプレートではすべてオンにします。',
  'pages.provision.enum.errorCategory.permission_denied': '認証情報の権限不足',
  'pages.provision.enum.errorCategory.permission_denied.hint':
    '実行に使う認証情報にこの変更に必要な権限がないか、一時認証情報が引き受けるロールに権限が付与されていません。管理者にクラウドアカウントの書き込み用認証情報またはロールの権限を確認してもらい、再試行してください。',
  'pages.provision.enum.errorCategory.quota': 'クォータ不足',
  'pages.provision.enum.errorCategory.quota.hint':
    'クラウドアカウントのこのリージョンのこのリソース種別のクォータを使い切りました。クラウドコンソールでクォータの増加を申請するか、リージョンやサイズを変更し、承認された後に新しい変更計画を生成してください。',
  'pages.provision.enum.errorCategory.out_of_stock': '在庫不足',
  'pages.provision.enum.errorCategory.out_of_stock.hint':
    '選択したサイズはこのゾーンで一時的に在庫がありません。ゾーンまたはサイズを変更するか、しばらくしてから新しい変更計画を生成してください。',
  'pages.provision.enum.errorCategory.invalid_parameter': 'パラメーター不正',
  'pages.provision.enum.errorCategory.invalid_parameter.hint':
    'クラウド API が指定された値（名前、サイズ、CIDR、ポート範囲など）を受け付けませんでした。エラーの内容に従って変数またはテンプレートを修正し、新しい変更計画を生成してください。',
  'pages.provision.enum.errorCategory.not_found': '見つかりません',
  'pages.provision.enum.errorCategory.not_found.hint':
    '対象のリソースはクラウド上に存在しません。プラットフォームの外で削除された可能性があります。まず読み取り専用の照合を行い、記録を実際の状態に合わせてから、新しい変更計画を生成してください。',
  'pages.provision.enum.errorCategory.conflict': '操作の競合',
  'pages.provision.enum.errorCategory.conflict.hint':
    '同じリソースで未完了の操作があるか、指定した値が既存のリソースと競合しています（同名、同一 CIDR など）。前の操作が完了してから再試行するか、値を変更してください。',
  'pages.provision.enum.errorCategory.throttling': 'スロットリング',
  'pages.provision.enum.errorCategory.throttling.hint':
    'クラウド API の呼び出し頻度が制限を超えました。プロバイダーは自動的に待機して再試行するため、たまに発生するだけならそのまま再試行できます。頻繁に発生する場合は、管理者にこのクラウドアカウントの同時実行上限、またはエンジンの設定 engine.parallelism を下げてもらってください。',
  'pages.provision.enum.errorCategory.timeout': 'タイムアウト',
  'pages.provision.enum.errorCategory.timeout.hint':
    'クラウド API の呼び出しがタイムアウトしました。多くはクラウド側やネットワークの一時的な障害です。しばらくしてから再試行してください。再試行の前に読み取り専用の照合を行い、変更途中のリソースがないことを確認してください。',
  'pages.provision.enum.outcome.ok': '正常終了',
  'pages.provision.enum.outcome.no_changes': '変更なし',
  'pages.provision.enum.outcome.drifted': 'ドリフトを検出',
  'pages.provision.enum.outcome.stale': '計画が古くなっています',
  'pages.provision.enum.outcome.rejected': '静的チェックに失敗',
  'pages.provision.enum.outcome.errored': '実行エラー',
  'pages.provision.enum.outcome.interrupted': '中断',
  'pages.provision.enum.outcome.error': 'ノード内部エラー',
  'pages.provision.enum.varType.string': 'テキスト',
  'pages.provision.enum.varType.number': '数値',
  'pages.provision.enum.varType.bool': '真偽値',
  'pages.provision.enum.varType.list': 'リスト',
  'pages.provision.enum.varType.map': 'マップ',
  'pages.provision.common.name': '名前',
  'pages.provision.common.description': '説明',
  'pages.provision.common.creator': '申請者',
  'pages.provision.common.stack': 'スタック',
  'pages.provision.common.yes': 'はい',
  'pages.provision.common.no': 'いいえ',
  'pages.provision.common.sensitive': '機密',
  'pages.provision.common.confirmName':
    '確認のためスタック名 {name} を入力してください',
  'pages.provision.common.confirmName.tip':
    '破棄を承認する前の最終確認です。うっかり承認しないよう、スタック名をそのまま入力します。',
  'pages.provision.common.confirmName.mismatch': 'スタック名と一致しません',
  'pages.provision.common.listSeparator': '、',
  'pages.provision.action.enable': '有効化',
  'pages.provision.action.disable': '無効化',
  'pages.provision.duration.hour': '{n} 時間',
  'pages.provision.duration.minute': '{n} 分',
  'pages.provision.duration.second': '{n} 秒',
  'pages.provision.account.active': '正常',
  'pages.provision.account.paused': '一時停止中',
  'pages.provision.account.keyword': '名前',
  'pages.provision.account.column.provider': 'プロバイダー',
  'pages.provision.account.create.title': 'クラウドアカウントを作成',
  'pages.provision.account.edit.title': 'クラウドアカウントを編集',
  'pages.provision.account.delete.title':
    'クラウドアカウント「{name}」を削除しますか？',
  'pages.provision.account.delete.description':
    'スタックで使用中のアカウントは削除できません。削除すると保存済みの資格情報も消去され、元に戻せません。',
  'pages.provision.account.form.provider.tooltip':
    'OpenTofu provider の短い名前（例：alicloud、aws、tencentcloud）。表示と絞り込みにのみ使用します。',
  'pages.provision.account.form.provider.rule':
    '小文字の英字・数字・アンダースコア・ハイフンのみ使用でき、英字で始めてください',
  'pages.provision.account.form.section.env': '資格情報',
  'pages.provision.account.form.section.safety': '安全設定',
  'pages.provision.account.form.readEnv': '読み取り専用の資格情報',
  'pages.provision.account.form.readEnv.tooltip':
    '計画と照合の際に実行ノードへ注入する環境変数です。読み取り権限のみのアクセスキーを使用すると、計画段階でクラウドリソースを変更できなくなります。',
  'pages.provision.account.form.writeEnv': '読み書き用の資格情報',
  'pages.provision.account.form.writeEnv.tooltip':
    '承認済みの計画を適用する際に実行ノードへ注入する環境変数です。適用段階でのみ配布されます。',
  'pages.provision.account.form.env.key': 'ALICLOUD_ACCESS_KEY',
  'pages.provision.account.form.env.value': '値',
  'pages.provision.account.form.env.add': '変数を追加',
  'pages.provision.account.form.env.keep':
    '保存済みの資格情報は表示されません。空欄なら変更せず、入力するとセット全体を置き換えます。',
  'pages.provision.account.form.env.rule':
    '変数名に使えるのは大文字・数字・アンダースコアのみです。先頭は大文字またはアンダースコア、重複不可、最大 64 文字です',
  'pages.provision.account.form.maxConcurrency': '同時実行数の上限',
  'pages.provision.account.form.maxConcurrency.tooltip':
    'このアカウントで同時に実行できる実行数の上限です。プロバイダー API のスロットリングを避けます。',
  'pages.provision.account.form.allowProduction': '本番環境を許可',
  'pages.provision.account.form.allowProduction.tooltip':
    '読み書き用の資格情報が長期キー（一時的な資格情報を有効にしていない場合）のとき、これをオンにしたときだけ本番環境のスタックで使用できます。一時的な資格情報で実行するアカウントには制限がありません。',
  'pages.provision.account.form.sts': '一時的な資格情報で実行',
  'pages.provision.account.form.sts.tooltip':
    'オンにすると、読み書き用の資格情報の長期キーは実行エンジンだけが保持し、クラウドプロバイダーから一時的な資格情報を取得するために使います。実行のたびにその実行の間だけ有効な一時的な資格情報が渡され、長期キーは実行ノードに渡されなくなります。実行ノードと連絡が取れなくなっても、ノードが保持している一時的な資格情報は期限が来れば失効します。本番環境のスタックには推奨です。',
  'pages.provision.account.form.sts.kind': '発行方法',
  'pages.provision.account.form.sts.kind.aliyun': 'Alibaba Cloud',
  'pages.provision.account.form.sts.kind.tencent': 'Tencent Cloud',
  'pages.provision.account.form.sts.roleArn': 'ロールの ARN',
  'pages.provision.account.form.sts.roleArn.tooltip':
    '実行時に引き受けるロールです。リソースの読み書き権限はこのロールに付与します。読み書き用の資格情報の長期キーには、このロールを引き受ける権限が必要です。',
  'pages.provision.account.form.sts.roleArn.rule':
    '形式が正しくありません。{example} の形式で入力してください',
  'pages.provision.account.form.sts.maxDuration':
    'ロールの最大セッション時間（秒）',
  'pages.provision.account.form.sts.maxDuration.tooltip':
    'クラウド上のロール設定と一致させてください（900〜43200、空欄なら 3600）。実行に必要な有効期間（実行の制限時間と停止の猶予を加えたもの）がこれを超えると、実行はディスパッチされません。',
  'pages.provision.account.form.sts.region': '接続リージョン',
  'pages.provision.account.form.sts.region.rule':
    'リージョン ID の形式が正しくありません（例: ap-guangzhou）',
  'pages.provision.account.form.sts.writeEnvHint':
    'オンにした場合、読み書き用の資格情報には発行に使うアクセスキーのペアだけで足ります: {keys}。',
  'pages.provision.account.form.sts.needWriteEnv':
    '一時的な資格情報を初めて有効にするとき、または発行方法を変更するときは、読み書き用の資格情報に {keys} を合わせて入力してください。',
  'pages.provision.account.column.credential': '書き込み用資格情報',
  'pages.provision.account.column.credential.tooltip':
    '実行系の実行に渡される書き込み用の資格情報: 一時的 = エンジンが長期キーから発行し、1 回の実行の間だけ有効。長期キー = 実行ノードにそのまま渡されます。',
  'pages.provision.account.credential.temporary': '一時的',
  'pages.provision.account.credential.longTerm': '長期キー',
  'pages.provision.account.form.paused': '一時停止',
  'pages.provision.account.form.paused.tooltip':
    '一時停止中は、このアカウントの待機中の実行はディスパッチされません。実行中のものには影響しません。',
  'pages.provision.account.form.pauseReason': '一時停止の理由',
  'pages.provision.apply.section.template': 'テンプレートの選択',
  'pages.provision.apply.section.basic': '基本情報',
  'pages.provision.apply.section.variables': '変数',
  'pages.provision.apply.section.references': '他のスタックの出力を参照',
  'pages.provision.apply.name.tooltip':
    '作成後は変更できません。プラットフォームはこのスタックが作成するリソースにタグとして付与します。',
  'pages.provision.apply.account.tooltip':
    'リソースはこのクラウドアカウントに作成され、作成後は変更できません。本番環境のスタックでは、本番環境を許可したアカウント、または失効可能な資格情報のアカウントのみ選択できます。',
  'pages.provision.apply.region.tooltip':
    'プロバイダーのリージョン ID（例：cn-hangzhou）。作成後は変更できません。',
  'pages.provision.apply.region.rule':
    '小文字の英字・数字・ハイフンのみ使用できます',
  'pages.provision.apply.production.tooltip':
    '本番環境のスタックは作成時に「破棄禁止」が自動的にオンになります。リソースの破棄または置換には、2 人が承認した破棄許可が必要です。',
  'pages.provision.apply.noVersion':
    'このテンプレートには公開済みのバージョンがありません',
  'pages.provision.apply.project.placeholder':
    '選択しなければどのプロジェクトにも所属しません',
  'pages.provision.apply.project.none': '選択できるプロジェクトがありません',
  'pages.provision.apply.planNow': '作成後すぐに変更計画を生成',
  'pages.provision.apply.submit': '申請を提出',
  'pages.provision.apply.created': 'スタックを作成しました',
  'pages.provision.approval.action.approve': '承認',
  'pages.provision.approval.action.approveElevated': '上位承認',
  'pages.provision.approval.action.reject': '却下',
  'pages.provision.approval.approved': '承認',
  'pages.provision.approval.rejected': '却下',
  'pages.provision.approval.elevated': '上位承認',
  'pages.provision.approval.comment': 'コメント',
  'pages.provision.approval.done': '送信しました',
  'pages.provision.approval.none': 'まだ承認はありません',
  'pages.provision.changeset.action': '操作',
  'pages.provision.changeset.all': 'すべて',
  'pages.provision.changeset.attr': '属性',
  'pages.provision.changeset.before': '変更前',
  'pages.provision.changeset.after': '変更後',
  'pages.provision.changeset.empty': 'リソースの変更はありません',
  'pages.provision.changeset.forcesReplace': '置換が必要',
  'pages.provision.changeset.noAttrs': '表示できる属性の変更はありません',
  'pages.provision.changeset.outputs': '出力値の変更',
  'pages.provision.changeset.unknown': '適用後に判明',
  'pages.provision.control.title': 'グローバル制御',
  'pages.provision.control.hint':
    'ディスパッチを一時停止すると、待機中の実行は実行ノードへ配布されません。実行中のものには影響しません。データベースをバックアップから復元した後は、ここでデータ復旧を宣言してください。各スタックは変更を続ける前に照合が必要になります。',
  'pages.provision.control.dispatch': 'ディスパッチ',
  'pages.provision.control.running': 'ディスパッチ中',
  'pages.provision.control.paused': '一時停止中',
  'pages.provision.control.pausedNotice':
    'ディスパッチは一時停止中です：{reason}',
  'pages.provision.control.pauseBy': '一時停止した人',
  'pages.provision.control.pauseReason': '理由',
  'pages.provision.control.epoch': 'データ復旧',
  'pages.provision.control.epoch.none': '宣言なし',
  'pages.provision.control.epoch.value': '{n} 回目、{user} が {time} に宣言',
  'pages.provision.control.runners': '実行ノード',
  'pages.provision.control.runners.value':
    '{registered} 台（オンライン {online} 台）',
  'pages.provision.control.runners.none':
    '有効な実行ノードがありません。提出した変更は待機のままになります',
  'pages.provision.control.action.pause': 'ディスパッチを一時停止',
  'pages.provision.control.action.resume': 'ディスパッチを再開',
  'pages.provision.control.action.recover': 'データ復旧を宣言',
  'pages.provision.control.action.recoveryChecks': '整合性チェックを実行',
  'pages.provision.control.pause.title': 'ディスパッチを一時停止',
  'pages.provision.control.pause.description':
    '再開するまで、待機中の実行は実行ノードへ配布されません。',
  'pages.provision.control.resume.title': 'ディスパッチを再開しますか？',
  'pages.provision.control.resume.description':
    '待機中の実行が再び実行ノードへ配布されます。',
  'pages.provision.control.recover.title': 'データ復旧を宣言',
  'pages.provision.control.recover.description':
    'データベースをバックアップから復元した後にのみ使用してください。宣言後、すべてのスタックは変更を続ける前に読み取り専用の照合が必要になり、未適用の計画はすべて無効になります。この操作は元に戻せません。',
  'pages.provision.control.recover.confirmLabel': '確認テキスト',
  'pages.provision.control.recover.confirm':
    '確認のため {text} と入力してください',
  'pages.provision.control.recover.mismatch': '確認テキストが一致しません',
  'pages.provision.control.recoveryChecks.title':
    '照合が必要なすべてのスタックに読み取り専用の照合を提出しますか？',
  'pages.provision.control.recoveryChecks.description':
    'データベースの復旧後に使います。復旧の宣言以降まだ照合していないスタックと「照合が必要」状態のスタックそれぞれに、読み取り専用の照合を1回ずつ提出し、クラウドの実際の状態に合わせて記録を修正します。クラウドリソースの読み取りのみで、変更はしません。実行中または未完了の計画があるスタック、破棄済みのスタックはスキップされ、1回に最大200件まで提出します。',
  'pages.provision.control.recoveryChecks.done':
    '読み取り専用の照合を {submitted} 件提出しました。{skipped} 件のスタックをスキップしました',
  'pages.provision.control.recover.done': 'データ復旧を宣言しました',
  'pages.provision.guard.none': '該当するルールはありません',
  'pages.provision.guard.cascadeOf':
    'この {count} 個のリソースを破棄すると、次も一緒に削除されます：',
  'pages.provision.log.loading': 'ログを読み込み中',
  'pages.provision.log.following': 'リアルタイム追従中',
  'pages.provision.log.done': '終了',
  'pages.provision.log.empty': 'ログはありません',
  'pages.provision.log.waiting': '実行ノードの出力を待機中',
  'pages.provision.log.truncated': 'ログが長すぎるため、前半は省略されています',
  'pages.provision.output.name': '出力名',
  'pages.provision.output.none': '出力値はありません',
  'pages.provision.output.sensitive': '機密値のため非表示',
  'pages.provision.pending.column.run': '元の実行',
  'pages.provision.pending.column.reason': '理由',
  'pages.provision.pending.column.review': '処理結果',
  'pages.provision.pending.action.approve': '採用を承認',
  'pages.provision.pending.action.discard': '破棄',
  'pages.provision.pending.approve.title': 'このステートを採用しますか？',
  'pages.provision.pending.approve.description':
    '採用すると、このステートがスタックの現在のステートになります。クラウド上の実際の状況と一致することを確認してください。',
  'pages.provision.pending.discard.title': 'このステートを破棄しますか？',
  'pages.provision.pending.discard.description':
    '破棄すると元に戻せません。スタックは現在のステートのままです。必要に応じて読み取り専用の照合を実行してください。',
  'pages.provision.pending.note': '処理メモ',
  'pages.provision.pending.viewStack': 'スタックを表示',
  'pages.provision.permit.create.title': '破棄許可を申請',
  'pages.provision.permit.created': '破棄許可を提出しました',
  'pages.provision.permit.detail.title': '破棄許可',
  'pages.provision.permit.column.scope': '範囲',
  'pages.provision.permit.scope.whole': 'スタック全体',
  'pages.provision.permit.scope.resources': '{n} 個のリソース',
  'pages.provision.permit.usedPlan': '使用した計画',
  'pages.provision.permit.action.revoke': '無効化',
  'pages.provision.permit.revoke.title': 'この破棄許可を無効にしますか？',
  'pages.provision.permit.revoke.description':
    '以後どの計画にも使用できません。必要な場合は再申請してください。',
  'pages.provision.permit.revoked': '無効化しました',
  'pages.provision.permit.approve.description':
    '承認すると、範囲内のリソースを 1 つの計画で 1 回だけ破棄または置換できます。本番環境の許可は 2 人の承認が必要で、うち 1 人以上が上位承認である必要があります。',
  'pages.provision.permit.form.wholeStack': 'スタック全体',
  'pages.provision.permit.form.wholeStack.tooltip':
    'スタック全体を破棄する場合はオンにします。個別のリソースのみ破棄・置換する場合はオフにして、下で選択してください。',
  'pages.provision.permit.form.addresses': 'リソース',
  'pages.provision.permit.form.addresses.tooltip':
    '破棄または置換を許可する保護されたリソースを選択します。',
  'pages.provision.permit.form.reason': '破棄の理由',
  'pages.provision.permit.form.backupNote': 'バックアップ状況',
  'pages.provision.permit.form.backupNote.tooltip':
    'データをバックアップ済みか、どこにあるかを記入します。承認者の判断材料になります。',
  'pages.provision.permit.form.ttlHours': '有効期間（時間）',
  'pages.provision.permit.form.ttlHours.tooltip':
    '承認後この期間だけ使用でき、過ぎると自動的に失効します。空欄の場合はシステムの既定値を使用します。',
  'pages.provision.plan.column.kind': '種類',
  'pages.provision.plan.column.counts': 'リソースの変更',
  'pages.provision.plan.column.expireTime': '有効期限',
  'pages.provision.plan.kind.change': '変更',
  'pages.provision.plan.kind.destroy': '破棄',
  'pages.provision.plan.elevated': '上位承認が必要',
  'pages.provision.plan.backToList': '変更計画に戻る',
  'pages.provision.plan.baseSerial': '基準ステートのシリアル',
  'pages.provision.plan.digest': '計画ダイジェスト',
  'pages.provision.plan.planRun': '計画の実行',
  'pages.provision.plan.applyRun': '適用の実行',
  'pages.provision.plan.permit': '破棄許可',
  'pages.provision.plan.section.changeset': 'リソースの変更',
  'pages.provision.plan.section.guard': 'ルールチェック',
  'pages.provision.plan.section.dependents': '影響を受ける上位スタック',
  'pages.provision.plan.dependents.hint':
    'この計画は以下の出力を変更または削除します。これらを参照している上位スタックは自動では実行されません。実行後に構成を保存し直し、新しい変更計画を生成してください。',
  'pages.provision.plan.section.approvals': '承認履歴',
  'pages.provision.plan.notice.blocked':
    'この計画はルールによりブロックされ、適用できません。下のルールチェック結果に従って調整し、変更を再提出してください。',
  'pages.provision.plan.notice.elevated':
    'この計画は上位承認が必要です。2 人の承認が必要で、うち 1 人以上が上位承認である必要があります。',
  'pages.provision.plan.notice.mine':
    'これはあなたが提出した変更です。他のユーザーの承認が必要です。',
  'pages.provision.plan.notice.cooling':
    '承認済みです。クーリングオフ期間の終了後（{time}）に適用を開始します。それまでは取り下げできます。',
  'pages.provision.plan.action.withdraw': '取り下げ',
  'pages.provision.plan.withdraw.title': 'この変更計画を取り下げますか？',
  'pages.provision.plan.withdraw.description':
    '計画は無効になり、適用されません。必要な場合は変更を再提出してください。',
  'pages.provision.plan.withdrawn': '取り下げました',
  'pages.provision.plan.approve.description':
    '承認すると、計画は確認した内容のとおりに適用されます。その間にクラウドの状態が変わった場合、計画は無効になります。',
  'pages.provision.reference.add': '参照を追加',
  'pages.provision.reference.variable': '変数',
  'pages.provision.reference.stack': '参照元スタック',
  'pages.provision.reference.output': '出力名',
  'pages.provision.reference.from': '取得元',
  'pages.provision.reference.rule':
    '上位の階層から下位の階層のみ参照できます：ネットワーク < データ < コンピュート。同じ階層や逆方向は参照できません。「その他」の階層は制限ありません。',
  'pages.provision.reference.upper': '参照するスタック',
  'pages.provision.reference.lower': '参照されるスタック',
  'pages.provision.reference.upperTitle':
    '上位スタック：このスタックの出力を参照しているスタック',
  'pages.provision.reference.upperEmpty':
    'このスタックの出力を参照しているスタックはありません',
  'pages.provision.reference.upperCount':
    'このスタックの出力は {n} か所から参照されています',
  'pages.provision.reference.lowerTitle':
    '下位スタック：このスタックが参照しているスタック',
  'pages.provision.reference.lowerEmpty':
    'このスタックは他のスタックの出力を参照していません',
  'pages.provision.reference.lowerCount':
    '他のスタックの出力を {n} か所参照しています',
  'pages.provision.reference.stale': '変更あり',
  'pages.provision.reference.stackNotAllowed':
    '{name}（この階層からは参照できません）',
  'pages.provision.reference.sensitiveOutput':
    '{name}（機密のため参照できません）',
  'pages.provision.reference.stackMisplaced':
    '{name}（参照の方向ルールに反しています。ルール強制前に登録されたものは保持できます）',
  'pages.provision.reference.misplaced': '方向が不正',
  'pages.provision.reference.misplaced.tip':
    'この参照は「上位の階層から下位の階層のみ参照できる」というルールに反しています。ルールの強制前に登録されたため、そのまま保持できます。変更後はルールに従う必要があります。',
  'pages.provision.reference.output.tip':
    'このスタックの現在の出力からのみ選べます。機密の出力は参照できません。',
  'pages.provision.resource.address': 'リソースアドレス',
  'pages.provision.resource.type': 'リソースタイプ',
  'pages.provision.resource.externalId': 'クラウド ID',
  'pages.provision.resource.keyword': 'アドレス / タイプ / クラウド ID',
  'pages.provision.revision.seq': '構成リビジョン',
  'pages.provision.revision.current': '現在有効',
  'pages.provision.revision.upgrade': 'テンプレート更新',
  'pages.provision.revision.note': '変更メモ',
  'pages.provision.revision.edit.title': '構成を変更：{name}',
  'pages.provision.revision.version.tooltip':
    'テンプレートバージョンのみを変更すると「テンプレート更新」の構成として保存されます。それによりリソース変更が発生した場合は、計画に注意が表示されます。',
  'pages.provision.revision.planNow': '保存後すぐに変更計画を生成',
  'pages.provision.revision.saved': '構成リビジョン {seq} として保存しました',
  'pages.provision.revision.notApplied':
    'この構成はまだクラウドに適用されていません。以下は最新の保存内容です。',
  'pages.provision.revision.secretsIncomplete':
    '機密変数を 1 つでも入力した場合、保存済みの機密変数はすべて再入力が必要です（保存済みの値はプラットフォームでは復号できません）。未入力：{names}',
  'pages.provision.run.column.kind': '種類',
  'pages.provision.run.column.duration': '所要時間',
  'pages.provision.run.bySystem': 'システム',
  'pages.provision.run.backToList': '実行履歴に戻る',
  'pages.provision.run.outcome': '結果',
  'pages.provision.run.plan': '変更計画',
  'pages.provision.run.executorImage': '実行イメージ',
  'pages.provision.run.applied': 'クラウドリソースを変更したか',
  'pages.provision.run.tab.log': 'ログ',
  'pages.provision.run.tab.events': 'リソースの進捗',
  'pages.provision.run.tab.changeset': 'リソースの変更',
  'pages.provision.run.tab.drift': 'ドリフト',
  'pages.provision.run.drift.empty': 'ドリフトは検出されませんでした',
  'pages.provision.run.events.elapsed': '経過時間',
  'pages.provision.run.events.phase': 'フェーズ',
  'pages.provision.run.events.phase.start': '開始',
  'pages.provision.run.events.phase.complete': '完了',
  'pages.provision.run.events.phase.errored': 'エラー',
  'pages.provision.run.events.message': 'メッセージ',
  'pages.provision.run.events.empty': 'リソースの進捗はまだありません',
  'pages.provision.run.notice.unknown':
    '実行ノードとの接続が失われ、この実行の結果は不明です。クラウド上で変更が行われた可能性があります。スタックに対して読み取り専用の照合を実行してください。',
  'pages.provision.run.notice.stopping':
    '{user} が中止を要求しました。実行ノードの停止を待っています。',
  'pages.provision.run.notice.violations': '静的チェックに失敗しました',
  'pages.provision.run.notice.failures': '次のリソースで失敗しました',
  'pages.provision.run.failure.category': '分類：{name}',
  'pages.provision.run.action.cancel': '取り消し',
  'pages.provision.run.action.stop': '中止',
  'pages.provision.run.cancel.title': 'この実行を取り消しますか？',
  'pages.provision.run.cancel.description':
    '実行はまだ待機中です。取り消すと実行されません。',
  'pages.provision.run.canceled': '取り消しました',
  'pages.provision.run.stop.title': 'この実行を中止しますか？',
  'pages.provision.run.stop.description':
    '実行ノードは現在のリソース操作の完了後に停止します。完了した変更はロールバックされず、スタックが一部完了の状態で止まる場合があります。',
  'pages.provision.run.stopRequested': '中止を要求しました',
  'pages.provision.runner.keyword': '名前',
  'pages.provision.runner.online': 'オンライン',
  'pages.provision.runner.offline': 'オフライン',
  'pages.provision.runner.draining': 'ドレイン中',
  'pages.provision.runner.notDeployedHint':
    '有効な実行ノードがないため、提出した変更はキューで待機したままになります。実行エンジンとノードをデプロイするか、ノードを有効にしてください。',
  'pages.provision.runner.column.online': '接続',
  'pages.provision.runner.column.hostname': 'ホスト名',
  'pages.provision.runner.column.version': 'バージョン',
  'pages.provision.runner.column.load': '負荷',
  'pages.provision.runner.column.load.tooltip':
    '実行中の数 / ノードの同時実行容量',
  'pages.provision.runner.column.lastSeen': '最終ハートビート',
  'pages.provision.runner.create.title': '実行ノードを登録',
  'pages.provision.runner.edit.title': '実行ノードを編集',
  'pages.provision.runner.form.enabled.tooltip':
    '無効にすると、このノードは新しい実行を受け取りません。実行中のものは最後まで実行されます。',
  'pages.provision.runner.disable.title':
    '実行ノード「{name}」を無効にしますか？',
  'pages.provision.runner.disable.description':
    '新しい実行を受け取らなくなります。実行中のものは最後まで実行されます。',
  'pages.provision.runner.delete.title': '実行ノード「{name}」を削除しますか？',
  'pages.provision.runner.delete.description':
    'トークンは直ちに無効になり、ノードのプロセスは接続できなくなります。',
  'pages.provision.runner.action.reset': 'トークンをリセット',
  'pages.provision.runner.reset.title':
    '実行ノード「{name}」のトークンをリセットしますか？',
  'pages.provision.runner.reset.description':
    '古いトークンは直ちに無効になります。ノードは新しいトークンで再起動する必要があります。',
  'pages.provision.runner.token.title.create': '実行ノードを登録しました',
  'pages.provision.runner.token.title.reset': 'トークンをリセットしました',
  'pages.provision.runner.token.label': 'トークン',
  'pages.provision.runner.token.warning':
    'トークンは今回のみ表示されます。今すぐコピーして安全に保管してください。',
  'pages.provision.runner.token.warning.reset':
    '古いトークンは無効になりました。新しいトークンは今回のみ表示されます。今すぐコピーしてノードに反映してください。',
  'pages.provision.runner.token.snippet':
    'ノードで環境変数 {env} に設定してから起動してください。',
  'pages.provision.runner.token.ok': '保存しました',
  'pages.provision.stack.keyword': '名前',
  'pages.provision.stack.busy': '変更中',
  'pages.provision.stack.id': 'スタック ID',
  'pages.provision.stack.lastCheck': '最終照合',
  'pages.provision.stack.production': '本番環境',
  'pages.provision.stack.tier': '管理ティア',
  'pages.provision.stack.tier.tooltip':
    '厳格：管理対象リソースを専用のクラウドアカウントまたはリソースグループに置き、人は読み取り専用とします。標準：人の書き込み権限は回収しません。ティアは現在スタックのラベルにすぎず、承認やルールチェックには影響しません。',
  'pages.provision.stack.templateVersion': 'テンプレートバージョン',
  'pages.provision.stack.protected': '破棄禁止',
  'pages.provision.stack.unprotected': '破棄可能',
  'pages.provision.stack.protectOffBy': '{user} が無効化',
  'pages.provision.stack.destroyProtect.tooltip':
    'オンの間は、リソースを破棄または置換する計画がすべてブロックされます。本番環境のスタックでは作成時に自動的にオンになります。オフにしたユーザーは記録され、このスタックの破棄許可を承認できません。',
  'pages.provision.stack.column.template': 'テンプレート',
  'pages.provision.stack.column.account': 'クラウドアカウント',
  'pages.provision.stack.column.region': 'リージョン',
  'pages.provision.stack.column.project': '所属プロジェクト',
  'pages.provision.stack.filter.noProject': 'プロジェクト未所属',
  'pages.provision.stack.project.tooltip':
    'スタックが所属するプロジェクトです。閲覧・変更できる人は、そのプロジェクトでのあなたのレベルに従います（ビューアは閲覧、開発は変更。本番環境のスタックはリリース以上が必要）。選択しない場合はどのプロジェクトにも所属せず、操作権限を持つ全員が閲覧・変更できます。',
  'pages.provision.stack.column.env': '環境',
  'pages.provision.stack.column.owner': '担当者',
  'pages.provision.stack.column.resources': 'リソース数',
  'pages.provision.stack.column.destroyProtect': '破棄保護',
  'pages.provision.stack.backToList': 'スタックに戻る',
  'pages.provision.stack.tab.resources': 'リソース',
  'pages.provision.stack.tab.config': '構成',
  'pages.provision.stack.tab.references': '参照関係',
  'pages.provision.stack.tab.outputs': '出力値',
  'pages.provision.stack.tab.revisions': '構成履歴',
  'pages.provision.stack.tab.states': 'ステートバージョン',
  'pages.provision.stack.action.plan': '変更計画を生成',
  'pages.provision.stack.action.revise': '構成を変更',
  'pages.provision.stack.action.check': '読み取り専用の照合',
  'pages.provision.stack.action.edit': '編集',
  'pages.provision.stack.action.destroy': '破棄',
  'pages.provision.stack.action.delete': '削除',
  'pages.provision.stack.edit.title': 'スタックを編集：{name}',
  'pages.provision.stack.plan.title': '変更計画を生成しますか？',
  'pages.provision.stack.plan.description':
    'まずクラウドの実際の状況を照合し、ドリフトがなければ現在の構成から必要な変更を計算して承認用の計画を生成します。この手順はクラウドリソースを読み取るだけで、何も変更しません。',
  'pages.provision.stack.check.title': '読み取り専用の照合を実行しますか？',
  'pages.provision.stack.check.description':
    'クラウド上の実際の状況と記録されたステートを比較します。一致すればスタックは同期済みに戻り、異なればドリフトとして記録されます。何も変更しません。',
  'pages.provision.stack.destroy.title': 'スタック「{name}」を破棄',
  'pages.provision.stack.destroy.description':
    '破棄計画を生成します。承認・適用されると、スタック内の {n} 個のクラウドリソースが削除され、データは復元できません。',
  'pages.provision.stack.destroy.confirm':
    '確認のためスタック名 {name} を入力してください',
  'pages.provision.stack.destroy.mismatch': '名前が一致しません',
  'pages.provision.stack.destroy.permitHint':
    'スタック全体を破棄するには、「破棄禁止」をオフにし、承認済みのスタック全体の破棄許可が必要です。',
  'pages.provision.stack.delete.title': 'スタック「{name}」を削除しますか？',
  'pages.provision.stack.delete.description':
    '空または破棄済みのスタックのみ削除できます。プラットフォーム上の記録を削除するもので、クラウドリソースは変更しません。',
  'pages.provision.stack.protectOff.title': '「破棄禁止」をオフにしますか？',
  'pages.provision.stack.protectOff.description':
    'リソースを破棄または置換する計画がこのスイッチでブロックされなくなります。オフにしたユーザーは記録され、このスタックの破棄許可を承認できません。',
  'pages.provision.stack.notice.activeRun': '実行が進行中です。',
  'pages.provision.stack.notice.viewRun': '実行を表示',
  'pages.provision.stack.notice.activePlan': '未完了の変更計画があります。',
  'pages.provision.stack.notice.viewPlan': '計画を表示',
  'pages.provision.stack.notice.needsCheck':
    '前回の実行結果が不確かです。変更を続ける前に読み取り専用の照合を実行してください。',
  'pages.provision.stack.notice.partial':
    '記録されたステートと構成がまだ一致していません（前回の適用が一部のみ完了したか、ステートを同期した直後です）。変更計画を再生成してください。',
  'pages.provision.stack.notice.fenced':
    '失われた実行がまだクラウドリソースを変更している可能性があります。{time} までは新しい変更を適用できません。',
  'pages.provision.stack.notice.recovery':
    'データ復旧が宣言されました。このスタックは変更を続ける前に読み取り専用の照合が必要です。',
  'pages.provision.stack.notice.staleReferences':
    '入力が期限切れです。参照している下位スタックの出力が、構成の保存後に変わりました。新しい変更計画を生成する前に、構成を変更して最新の値を取得してください。',
  'pages.provision.state.serial': 'シリアル',
  'pages.provision.state.resourceCount': 'リソース数',
  'pages.provision.state.size': 'サイズ',
  'pages.provision.state.sha256': 'ダイジェスト',
  'pages.provision.state.source': 'ソース',
  'pages.provision.state.adopted': '手動で採用',
  'permission.provision.stack.restore_state': '状態バージョンの復元を申請',
  'permission.provision.stack.review_state_restore': '状態バージョン復元の承認',
  'pages.provision.error.PROVISION_STATE_RESTORE_STATE':
    'この復元申請はすでに処理済みか、このスタックには未完了の復元申請があります',
  'pages.provision.enum.action.move': '名前変更',
  'pages.provision.enum.restoreStatus.pending': '承認待ち',
  'pages.provision.enum.restoreStatus.approved': '承認済み、復元待ち',
  'pages.provision.enum.restoreStatus.restored': '復元済み',
  'pages.provision.enum.restoreStatus.rejected': '却下',
  'pages.provision.enum.restoreStatus.failed': '復元失敗',
  'pages.provision.changeset.moveOnly':
    'プラットフォーム上のリソースアドレスだけが変わります。クラウド上のリソースは変更されません。',
  'pages.provision.restore.open.pending':
    '{user} が状態をバージョン {serial} に復元する申請を出しました。別の担当者の承認待ちです',
  'pages.provision.restore.open.approved':
    'バージョン {serial} への復元は承認済みで、実行エンジンの復元待ちです。完了するまで新しい実行は送信できません',
  'pages.provision.restore.request': 'このバージョンに復元',
  'pages.provision.restore.approve': '承認',
  'pages.provision.restore.reject': '却下',
  'pages.provision.restore.cancel': '復元を取り消す',
  'pages.provision.restore.history': '復元申請',
  'pages.provision.restore.target': '復元先',
  'pages.provision.restore.result': '新しいバージョン',
  'pages.provision.restore.reason': '申請理由',
  'pages.provision.restore.requestUser': '申請者',
  'pages.provision.restore.review': '承認',
  'pages.provision.restore.note': '承認メモ',
  'pages.provision.restore.request.title':
    '状態バージョン {serial} への復元を申請',
  'pages.provision.restore.request.description':
    '復元すると、プラットフォームが記録しているリソース一覧がこのバージョンに戻り、クラウド上の実態と一致しなくなる可能性があります。申請は別の担当者の承認が必要です。承認されると現在の変更計画は無効になり、復元後は読み取り専用の照合を一度行うまで変更を続けられません。',
  'pages.provision.restore.approve.title':
    '状態バージョン {serial} への復元を承認',
  'pages.provision.restore.approve.description':
    '承認するとこのスタックの現在の変更計画は無効になり、スタックは「照合が必要」になります。実行エンジンの復元が完了するまで新しい実行は送信できません。申請者に理由を確認済みであることを確かめてください。',
  'pages.provision.restore.reject.title': '復元申請を却下',
  'pages.provision.restore.cancel.title': '承認済みの復元を取り消す',
  'pages.provision.restore.reject.description':
    '却下または取り消しの後は再度申請できます。承認済みの申請を取り消しても、スタックは読み取り専用の照合が一度必要です。',
  'pages.provision.template.keyword': '名前',
  'pages.provision.template.column.layer': 'レイヤー',
  'pages.provision.template.create.title': 'テンプレートを作成',
  'pages.provision.template.edit.title': 'テンプレートを編集',
  'pages.provision.template.created':
    'テンプレートを作成しました。最初のバージョンを公開してください',
  'pages.provision.template.form.layer.tooltip':
    'スタック間参照は上位から下位へのみ可能です。コンピュートはデータとネットワークを、データはネットワークを参照できます。',
  'pages.provision.template.form.enabled.tooltip':
    '無効にすると新しいスタックの申請に使用できません。既存のスタックには影響しません。',
  'pages.provision.template.disable.title':
    'テンプレート「{name}」を無効にしますか？',
  'pages.provision.template.disable.description':
    '新しいスタックの申請に使用できなくなります。既存のスタックには影響しません。',
  'pages.provision.template.delete.title':
    'テンプレート「{name}」を削除しますか？',
  'pages.provision.template.delete.description':
    'スタックで使用中のテンプレートは削除できません。削除するとすべてのバージョンも削除されます。',
  'pages.provision.template.action.versions': 'バージョン',
  'pages.provision.template.version.title': 'テンプレートバージョン：{name}',
  'pages.provision.template.version.create': '新しいバージョンを公開',
  'pages.provision.template.version.create.title':
    '新しいバージョンを公開：{name}',
  'pages.provision.template.version.publish': '公開',
  'pages.provision.template.version.published': 'バージョンを公開しました',
  'pages.provision.template.warning.published':
    'バージョンを公開しました。{n} 件の注意事項があります',
  'pages.provision.template.warning.title': '注意事項（{n}）',
  'pages.provision.template.version.none':
    '公開済みのバージョンはまだありません',
  'pages.provision.template.version.label': 'バージョン番号',
  'pages.provision.template.version.label.tooltip':
    '公開後は変更できません（例：1.0.0）。',
  'pages.provision.template.version.label.rule':
    '英字・数字・ドット・アンダースコア・ハイフンのみ使用できます',
  'pages.provision.template.version.note': 'バージョンの説明',
  'pages.provision.template.version.variableCount': '変数の数',
  'pages.provision.template.version.providers': '許可する provider',
  'pages.provision.template.version.providers.tooltip':
    'テンプレートで使用する provider のソースアドレス（例：registry.opentofu.org/hashicorp/aws）。ここにない provider は静的チェックで拒否されます。',
  'pages.provision.template.version.providers.rule':
    'provider の完全なソースアドレスを「ホスト/名前空間/名前」の形式で入力してください',
  'pages.provision.template.version.protectedTypes': '保護するリソースタイプ',
  'pages.provision.template.version.protectedTypes.tooltip':
    'これらのタイプのリソースを破棄または置換するには破棄許可が必要です（例：データベースインスタンス、ストレージバケット）。',
  'pages.provision.template.version.protectedTypes.rule':
    'リソースタイプには小文字の英字・数字・アンダースコアのみ使用できます',
  'pages.provision.template.version.files': 'テンプレートファイル',
  'pages.provision.template.version.files.hint':
    'OpenTofu の構成ファイル（.tf）。依存関係のロックファイル .terraform.lock.hcl を含めて、プロバイダーのバージョンとチェックサムを固定できます。ファイルにアクセスキーを書かないでください。認証情報はクラウドアカウントから提供されます。',
  'pages.provision.template.version.files.path': 'ファイルパス',
  'pages.provision.template.version.files.add': 'ファイルを追加',
  'pages.provision.template.version.files.upload': 'ローカルファイルを選択',
  'pages.provision.template.version.files.untitled': '無題',
  'pages.provision.template.version.starter':
    'サンプルから始める（新規バージョンのみ）',
  'pages.provision.template.version.starter.minimal':
    '最小構成・プラットフォーム変数のみ',
  'pages.provision.template.version.starter.ecs':
    'Alibaba Cloud・ECS + VPC + セキュリティグループ',
  'pages.provision.template.version.starter.apply': '入力する',
  'pages.provision.template.version.starter.applied':
    'サンプルを入力しました。必要に応じて編集して公開してください',
  'pages.provision.template.version.starter.overwrite':
    'サンプルは現在のすべてのファイルを置き換えます。続行しますか？',
  'pages.provision.template.version.files.required':
    'テンプレートファイルが少なくとも 1 つ必要です',
  'pages.provision.template.version.files.duplicate':
    'ファイルパスは重複できません',
  'pages.provision.template.version.variables': '変数定義',
  'pages.provision.template.version.variables.hint':
    '申請者が入力する変数です。テンプレートファイルの variable と 1 対 1 で対応させてください。{names} はプラットフォームが自動的に渡すため、ここで定義する必要はありません。',
  'pages.provision.template.version.variables.add': '変数を追加',
  'pages.provision.variable.name': '変数名',
  'pages.provision.variable.name.rule':
    '英字・数字・アンダースコアのみ使用でき、英字またはアンダースコアで始めてください',
  'pages.provision.variable.name.reserved':
    'この名前はプラットフォームで予約されています',
  'pages.provision.variable.label': '表示名',
  'pages.provision.variable.type': '型',
  'pages.provision.variable.help': '入力ガイド',
  'pages.provision.variable.default': '既定値',
  'pages.provision.variable.default.tooltip':
    'リストとマップは JSON で入力します。機密変数には既定値を設定できません。',
  'pages.provision.variable.options': '選択肢',
  'pages.provision.variable.options.tooltip':
    '設定すると、申請者はこの中からのみ選択できます。',
  'pages.provision.variable.flags': '属性',
  'pages.provision.variable.flag.required': '必須',
  'pages.provision.variable.flag.sensitive': '機密',
  'pages.provision.variable.flag.immutable': '作成後変更不可',
  'pages.provision.variable.immutable': '作成後は変更できません',
  'pages.provision.variable.keepSecret': '保存済み。空欄なら変更しません',
  'pages.provision.variable.secretSaved': '保存済み（非表示）',
  'pages.provision.variable.unset': '未入力',
  'pages.provision.variable.none':
    'このテンプレートバージョンには入力が必要な変数はありません',
  'pages.provision.variable.value': '値',
  'pages.provision.variable.rule.list':
    'JSON 配列を入力してください（例：["a", "b"]）',
  'pages.provision.variable.rule.map':
    'JSON オブジェクト（キーと値のペア）を入力してください',
  'pages.provision.variable.secretHint':
    '機密変数は空欄のままなら保存済みの値を引き継ぎます。1 つでも変更する場合は、保存済みの機密変数をすべて再入力してください。',
  'pages.provision.template.version.files.tooMany':
    'テンプレートファイルは最大 {max} 個です。追加すると上限を超えるため、追加しませんでした',
  'pages.provision.template.version.files.tooLarge':
    'テンプレートファイルの合計は 1 MiB 以下にしてください',
  'pages.provision.template.version.runTimeout': '実行の制限時間',
  'pages.provision.template.version.runTimeout.tooltip':
    'このテンプレートバージョンを使う実行の最長時間です。到達すると実行ノードはエグゼキューターに割り込みを送り、後始末を待ちます（強制終了はしません）。一時認証情報の有効期間もこの時間で申請します。空欄ならプラットフォームの設定（既定 2 時間）を使います。',
  'pages.provision.template.version.runTimeout.default':
    'プラットフォームの既定',
  'pages.provision.template.version.runTimeout.unit': '分',
  'pages.provision.template.version.runTimeout.value': '{n} 分',
  'pages.provision.stack.empty.new': 'スタックがまだありません',
  'permission.provision.stack.resolve_drift': '帯域外変更の対応を申請',
  'permission.provision.stack.review_drift': '帯域外変更の対応を承認',
  'permission.provision.stack.remove_waiver': 'ドリフト免除を取り消す',
  'pages.provision.error.PROVISION_DRIFT_STATE':
    'この帯域外変更または申請の状態が変わったか、このスタックには未完了の申請があります',
  'pages.provision.enum.driftKind.attribute': '属性の差異',
  'pages.provision.enum.driftKind.external_write': '外部からの書き込み',
  'pages.provision.enum.driftKind.orphan': '孤立リソース',
  'pages.provision.enum.driftStatus.open': '未対応',
  'pages.provision.enum.driftStatus.resolved': '対応済み',
  'pages.provision.enum.driftStatus.waived': '免除済み',
  'pages.provision.enum.driftStatus.closed': 'クローズ済み',
  'pages.provision.enum.driftStatus.cleared': '解消',
  'pages.provision.enum.resolutionKind.adopt': '実際の状態を採用',
  'pages.provision.enum.resolutionKind.revert': 'ロールバック',
  'pages.provision.enum.resolutionKind.waive': '免除',
  'pages.provision.enum.resolutionKind.close': 'クローズ',
  'pages.provision.enum.resolutionStatus.pending': '承認待ち',
  'pages.provision.enum.resolutionStatus.running': '進行中',
  'pages.provision.enum.resolutionStatus.done': '完了',
  'pages.provision.enum.resolutionStatus.failed': '失敗',
  'pages.provision.enum.resolutionStatus.rejected': '却下',
  'pages.provision.enum.trigger.manual': '手動',
  'pages.provision.enum.trigger.schedule': '定期チェック',
  'pages.provision.enum.trigger.event': 'イベント起動',
  'pages.provision.enum.trigger.resolution': '帯域外変更の対応',
  'pages.provision.stack.action.drift': '帯域外変更に対応',
  'pages.provision.stack.tab.drift': '帯域外変更',
  'pages.provision.stack.notice.drifted':
    'クラウド上の実際の状態が記録された状態と一致しません。対応するまで変更計画は生成できません。実際の状態の採用、ロールバック、免除、クローズが選べ、採用・免除・クローズには別の人の承認が必要です。',
  'pages.provision.stack.notice.viewDrift': '帯域外変更を見る',
  'pages.provision.stack.notice.openDrifts':
    '未対応の帯域外変更が {count} 件あります。',
  'pages.provision.stack.notice.checkRequested':
    '{time} にこのスタックのリソースの変化を検知しました。まもなく読み取り専用チェックが自動で実行されます。',
  'pages.provision.drift.attributes': '変更された属性',
  'pages.provision.drift.attribute': '属性',
  'pages.provision.drift.externalId': 'クラウド上の ID',
  'pages.provision.drift.lastRun': '最後に検出した実行',
  'pages.provision.drift.column.kind': '種類',
  'pages.provision.drift.column.target': 'リソース',
  'pages.provision.drift.column.source': '検出元',
  'pages.provision.drift.column.seen': '回数',
  'pages.provision.drift.column.lastTime': '最終検出',
  'pages.provision.drift.column.resolution': '対応方法',
  'pages.provision.drift.column.scope': '範囲',
  'pages.provision.drift.column.link': '関連',
  'pages.provision.drift.suspected': '疑い',
  'pages.provision.drift.action.delete': 'リソースが帯域外で削除された',
  'pages.provision.drift.source.check': '読み取り専用チェック',
  'pages.provision.drift.source.audit': 'クラウド監査ログ',
  'pages.provision.drift.source.cmdb': 'リソース管理',
  'pages.provision.drift.open.pending':
    '{user} が「{kind}」を申請しました。別の人の承認待ちです。',
  'pages.provision.drift.open.running':
    '{user} が開始した「{kind}」が進行中です。',
  'pages.provision.drift.approve': '承認',
  'pages.provision.drift.reject': '却下',
  'pages.provision.drift.cancel': '申請を取り消す',
  'pages.provision.drift.cancel.title': 'この申請を取り消しますか？',
  'pages.provision.drift.request.adopt': '採用を申請',
  'pages.provision.drift.request.revert': '帯域外変更をロールバック',
  'pages.provision.drift.request.waive': '免除を申請',
  'pages.provision.drift.request.close': '選択項目をクローズ',
  'pages.provision.drift.request.adopt.title':
    'クラウド上の実際の状態の採用を申請しますか？',
  'pages.provision.drift.request.adopt.description':
    '別の担当者が承認すると、プラットフォームは記録された状態をクラウドの実際に合わせて更新します。クラウド上のリソースは変更しません。変更された属性が変数から取られている場合は、実際の値も変数に書き戻して新しいリビジョンを作成します。書き戻せない場合（各項目の説明を参照）、次の変更計画でリソースは設定どおりに戻されます。クラウド側の変更を残すには設定を手動で変更してください。',
  'pages.provision.drift.request.revert.title':
    '帯域外変更をロールバックしますか？',
  'pages.provision.drift.request.revert.description':
    'クラウド上のリソースを設定どおりに戻すロールバック計画がすぐに生成されます。計画は通常どおり承認が必要で、承認されて実行が成功すると対応完了になります。',
  'pages.provision.drift.request.waive.title':
    '選択した {count} 件の免除を申請しますか？',
  'pages.provision.drift.request.waive.description':
    '別の人が承認すると、これらのリソースの変更された属性は、設定と異なっていてもドリフトとして扱われなくなり、変更計画でも元に戻されません。オートスケーリングが調整する台数など、他のシステムが管理する属性に向いています。',
  'pages.provision.drift.request.close.title':
    '選択した {count} 件をクローズしますか？',
  'pages.provision.drift.request.close.description':
    'これらの外部書き込みや孤立リソースを人が確認済みで、これ以上の対応が不要であることを示します。確定項目を含む場合は別の人の承認が必要で、疑いの項目だけならすぐにクローズされます。クローズ後に読み取り専用チェックが実行されます。',
  'pages.provision.drift.waivers': '有効な免除',
  'pages.provision.drift.removeWaiver.title': 'この免除を取り消しますか？',
  'pages.provision.drift.removeWaiver.description':
    '取り消すと、この属性が設定と異なる場合は再びドリフトとして扱われ、読み取り専用チェックが実行されます。',
  'pages.provision.drift.resolutions': '対応申請',
  'pages.provision.drift.scope.all': 'すべての差異',
  'pages.provision.drift.scope.items': '{count} 件',
  'pages.provision.drift.reason': '理由',
  'pages.provision.drift.review': '承認',
  'pages.provision.drift.note': 'コメント',
  'pages.provision.drift.approve.title': '「{kind}」を承認しますか？',
  'pages.provision.drift.approve.adopt.description':
    '承認すると、プラットフォームは「状態を実際に追従」を 1 回送信し、記録された状態をクラウドの実際に合わせて更新します。クラウド上のリソースは変更しません。成功後、書き戻せる実際の値を変数に書き戻して新しいリビジョンを作成します。',
  'pages.provision.drift.approve.waive.description':
    '承認すると、これらの属性の差異はドリフトとして扱われなくなり、読み取り専用チェックが実行されます。',
  'pages.provision.drift.approve.close.description':
    '承認すると選択された項目がクローズされ、読み取り専用チェックが実行されます。',
  'pages.provision.drift.approve.revert.description':
    'ロールバックはロールバック計画の承認で進みます。',
  'pages.provision.drift.reject.title': 'この申請を却下しますか？',
  'pages.provision.drift.reject.description':
    '却下すると帯域外変更は未対応のまま残り、再度申請できます。',
  'pages.provision.plan.kind.revert': 'ロールバック',
  'pages.provision.plan.section.drift': '上書きされる帯域外変更',
  'pages.provision.run.notice.waiversDropped':
    'この実行では免除が適用されませんでした。免除を加えると設定を読み込めなかったため、実行ノードはすべての免除を外して再実行しました。',
  'pages.provision.account.form.section.drift': '帯域外変更',
  'pages.provision.account.form.audit': '監査ログを取り込む',
  'pages.provision.account.form.audit.tooltip':
    '有効にすると、実行エンジンが読み取り専用の認証情報でこのアカウントの操作監査ログを定期的に取得し、管理対象リソースへの帯域外の書き込みや孤立リソースを検出します。読み取り専用の認証情報には監査イベントの照会権限が必要です。厳格ティアのスタックには必須で、厳格ティアのスタックが使用中は無効にできません。',
  'pages.provision.account.form.cmdbSource': '連携する収集ソース',
  'pages.provision.account.form.cmdbSource.tooltip':
    'このクラウドアカウントに対応するリソース管理のクラウド収集ソースです。実行が成功すると一度同期が起動され、リソース管理でリソースがどのスタックに属するかの表示にも使われます。空欄の場合は起動しません。',
  'pages.provision.account.form.identities': '自動化 ID',
  'pages.provision.account.form.identities.tooltip':
    'バックアップ、オートスケーリング、運用プラットフォームなどの自動化が使う ID です。管理対象リソースへの書き込みは読み取り専用チェックを一度起動するだけで、直接は帯域外変更として扱われません。最大 50 件。',
  'pages.provision.account.form.identities.add': 'ID を追加',
  'pages.provision.account.form.identities.match': '照合方法',
  'pages.provision.account.form.identities.match.principal': 'プリンシパル ID',
  'pages.provision.account.form.identities.match.access_key': 'アクセスキー ID',
  'pages.provision.account.form.identities.match.name':
    'ユーザー名またはロール名',
  'pages.provision.account.form.identities.value': '値',
  'pages.provision.account.form.identities.note': '用途（任意）',
  'pages.provision.account.column.audit': '監査ログ',
  'pages.provision.account.column.audit.tooltip':
    'このアカウントの操作監査ログを取り込んでいるか。「有効」をクリックするとリージョンごとの取得状況を確認できます',
  'pages.provision.account.audit.on': '有効',
  'pages.provision.account.audit.off': '無効',
  'pages.provision.account.audit.progress': '監査ログの取得状況',
  'pages.provision.account.audit.none':
    '取得記録はまだありません。実行エンジンが未デプロイ、またはこのアカウントにスタックがない場合は取得されません。',
  'pages.provision.account.audit.cursor': '取得済みの時刻',
  'pages.provision.account.audit.lastPull': '最終取得',
  'pages.provision.account.audit.events': '保存イベント数',
  'pages.provision.account.audit.ok': '正常',
  'pages.provision.account.audit.failed': '{count} 回連続で失敗',
  'pages.provision.resource.view.list': '一覧',
  'pages.provision.resource.view.graph': '依存関係',
  'pages.provision.resource.cmdb': 'リソース登録',
  'pages.provision.resource.cmdb.view': '登録を表示',
  'pages.provision.resource.cmdb.missing': '未登録',
  'pages.provision.resource.cmdb.missing.tooltip':
    'リソース管理にはまだこのリソースの登録がありません。クラウドアカウントにクラウド収集ソースが関連付けられている場合は次回の収集で追加され、関連付けがない場合は実行後にプラットフォームが自動的に登録します（識別子・種類・リージョンのみ）。',
  'pages.provision.resource.graph.hint':
    '矢印は依存される側のリソースから、それに依存するリソースへ向かいます。同じアドレスの複数インスタンスは 1 つのノードにまとめられます。',
  'pages.provision.resource.graph.truncated':
    'リソースが多いため、先頭の {shown} 件のみ描画しています（全 {total} 件）。',
  'pages.provision.resource.graph.instances': '{count} インスタンス',
  'pages.provision.drift.adopt.values': '採用時に変数へ書き戻す値',
  'pages.provision.drift.adopt.blocker': '採用時に変数へ書き戻せません',
  'pages.provision.drift.adopt.blocker.hint':
    '採用後、記録された状態は実際に追従しますが、設定は変わらないため、次の変更計画ではこのリソースが設定どおりに扱われます。クラウド側の変更を残すには、設定を手動で変更するか、免除を使用してください。',
  'pages.provision.drift.variables': '書き戻す変数',
  'pages.provision.drift.revision':
    '変数を書き戻し、新しいリビジョンを作成しました',
  'pages.provision.apply.tier.productionHint':
    '本番環境のスタックには厳格ティアを推奨します。クラウドアカウントの操作監査ログの接続が必須になり、帯域外変更をより漏れなく検出できます。',
  'pages.provision.apply.account.noAudit':
    'このクラウドアカウントは操作監査ログを接続していません。管理対象リソースへの外部書き込みと孤立リソースは検出できません。',
  'pages.provision.stack.notice.noAudit':
    '使用中のクラウドアカウントは操作監査ログを接続していません。管理対象リソースへの外部書き込みと孤立リソースは検出できず、読み取り専用チェックによる属性差分のみ検出されます。',
};
