/** ジョブセンター：メニュー / 要素権限 / 列挙 / クレデンシャル / プロジェクト / ランナー / ジョブテンプレート / 実行履歴 / ログ */
export default {
  // メニュー / 要素権限
  'menu.job': 'ジョブセンター',
  'menu.job.library': 'ジョブ管理',
  'menu.job.history': '実行履歴',
  'menu.job.automation': '定時トリガー',
  'menu.job.resource': 'リソース設定',
  'menu.job.template': 'ジョブテンプレート',
  'menu.job.execution': '実行履歴',
  'menu.job.execution-detail': '実行詳細',
  'menu.job.project': 'プロジェクト',
  'menu.job.credential': 'クレデンシャル',
  'menu.job.runner': 'ランナー',
  'permission.job.template.create': 'ジョブテンプレートを新規作成',
  'permission.job.template.edit': 'ジョブテンプレートの編集 / 有効化・無効化',
  'permission.job.template.delete': 'ジョブテンプレートを削除',
  'permission.job.template.run': 'ジョブを実行',
  'permission.job.execution.cancel': '実行をキャンセル',
  'permission.job.project.create': 'プロジェクトを新規作成',
  'permission.job.project.edit': 'プロジェクトを編集',
  'permission.job.project.delete': 'プロジェクトを削除',
  'permission.job.credential.create': 'クレデンシャルを新規作成',
  'permission.job.credential.edit': 'クレデンシャルを編集',
  'permission.job.credential.delete': 'クレデンシャルを削除',
  'permission.job.runner.create': 'ランナーを登録',
  'permission.job.runner.edit': 'ランナーの編集 / 有効化・無効化',
  'permission.job.runner.delete': 'ランナーを削除',
  'permission.job.runner.token': 'ランナーのトークンをリセット',

  // 列挙
  'enum.job.credentialType.1': 'SSH 秘密鍵',
  'enum.job.credentialType.2': 'SSH パスワード',
  'enum.job.becomeMethod.none': '昇格なし',
  'enum.job.becomeMethod.sudo': 'sudo',
  'enum.job.becomeMethod.su': 'su',
  'enum.job.projectAuth.1': 'なし',
  'enum.job.projectAuth.2': 'ユーザー名 + トークン',
  'enum.job.projectAuth.3': 'SSH 秘密鍵',
  'enum.job.targetMode.1': 'リソースを指定',
  'enum.job.targetMode.2': '条件で絞り込み',
  'enum.job.paramType.string': '単行テキスト',
  'enum.job.paramType.text': '複数行テキスト',
  'enum.job.paramType.int': '整数',
  'enum.job.paramType.float': '小数',
  'enum.job.paramType.bool': 'スイッチ',
  'enum.job.paramType.enum': '単一選択',
  'enum.job.executionStatus.1': 'キュー待ち',
  'enum.job.executionStatus.2': '実行中',
  'enum.job.executionStatus.3': '成功',
  'enum.job.executionStatus.4': '失敗',
  'enum.job.executionStatus.5': '一部失敗',
  'enum.job.executionStatus.6': 'キャンセル済み',
  'enum.job.executionStatus.7': 'タイムアウト',
  'enum.job.executionStatus.8': '結果不明',
  'enum.job.hostStatus.0': '未実行',
  'enum.job.hostStatus.1': '成功',
  'enum.job.hostStatus.2': '変更あり',
  'enum.job.hostStatus.3': '失敗',
  'enum.job.hostStatus.4': '到達不可',
  'enum.job.hostStatus.5': 'スキップ済み',
  'enum.job.hostProblem.address_empty': 'アドレスが空です',
  'enum.job.hostProblem.address_invalid': 'アドレスが不正です',
  'enum.job.hostProblem.address_duplicate': 'アドレスが重複しています',

  // 共通
  'pages.job.common.name': '名称',
  'pages.job.common.description': '説明',
  'pages.job.common.templateCount': '使用テンプレート数',
  'pages.job.common.updated': '更新者 / 更新日時',
  'pages.job.common.yes': 'はい',
  'pages.job.common.no': 'いいえ',
  'pages.job.checkMode': 'チェック',
  'pages.job.zone.rule':
    '英数字、ドット、アンダースコア、ハイフンのみ使用でき、英数字で始まり、最大 64 文字です',
  'pages.job.duration.day': '{n} 日',
  'pages.job.duration.hour': '{n} 時間',
  'pages.job.duration.minute': '{n} 分',
  'pages.job.duration.second': '{n} 秒',
  'pages.job.unit.second': '秒',
  'pages.job.unit.minute': '分',
  'pages.job.unit.hour': '時間',
  'pages.job.ago': '{text}前',
  'pages.job.ago.now': 'たった今',

  // エラーメッセージ
  'pages.job.error.conflict':
    'データは他のユーザーによって更新されました。更新してから再試行してください',
  'pages.job.error.secretUnavailable':
    'プラットフォームに暗号化マスターキーが設定されていないため、クレデンシャルを保存できません。管理者に連絡してください',
  'pages.job.error.credentialInUse':
    'このクレデンシャルはジョブテンプレートで使用中のため削除できません',
  'pages.job.error.projectInUse':
    'このプロジェクトはジョブテンプレートで使用中のため削除できません',
  'pages.job.error.templateDisabled':
    'このジョブテンプレートは無効のため実行できません',
  'pages.job.error.targetForbidden':
    '対象のリソースタイプまたは絞り込み条件の環境が、あなたの CMDB データ範囲外です',
  'pages.job.error.runForbidden':
    'ジョブを実行する権限がありません：保存したユーザーが担当者となり、ジョブはそのユーザーとして実行されます（無効化はこの限りではありません）',
  'pages.job.error.executionConflict':
    'このテンプレートは同時実行が禁止されており、未終了の実行が存在します。終了後に再試行してください',
  'pages.job.error.executionFinished':
    '実行はすでに終了しており、キャンセルできません',

  // 対象ホスト一覧
  'pages.job.host.column.name': 'リソース名',
  'pages.job.host.column.env': '環境',
  'pages.job.host.column.address': '接続アドレス',
  'pages.job.host.column.problem': 'チェック結果',
  'pages.job.host.runnable': '実行可',
  'pages.job.hosts.truncated':
    'マッチしたホストが {max} 台を超えているため、超過分は表示されません。このような対象では実行を送信できません。範囲を絞り込んでください',

  // クレデンシャル
  'pages.job.credential.create.title': 'クレデンシャルを新規作成',
  'pages.job.credential.edit.title': 'クレデンシャルを編集：{name}',
  'pages.job.credential.search.placeholder': '名称 / ユーザー名 / 説明',
  'pages.job.credential.writeOnly':
    '秘密鍵、パスワード、昇格パスワードは書き込み専用です。保存後は再表示できず、実行時にのみ使用されます。',
  'pages.job.credential.column.type': 'タイプ',
  'pages.job.credential.column.username': 'ログインユーザー名',
  'pages.job.credential.column.become': '昇格方式',
  'pages.job.credential.column.fingerprint': 'フィンガープリント',
  'pages.job.credential.column.fingerprint.tooltip':
    '秘密鍵に対応する公開鍵の SHA256 フィンガープリント。どの鍵かを確認するために使います。パスワードタイプにはフィンガープリントはありません',
  'pages.job.credential.username.rule':
    '英数字、アンダースコア、ドット、ハイフンのみ使用でき、ハイフンで始まらず、最大 64 文字です',
  'pages.job.credential.form.privateKey': '秘密鍵',
  'pages.job.credential.form.privateKey.extra':
    'OpenSSH / PEM 形式。パスフレーズ付きの秘密鍵には対応していません',
  'pages.job.credential.form.password': 'パスワード',
  'pages.job.credential.form.secret.kept':
    '空欄の場合は元のクレデンシャルを保持します',
  'pages.job.credential.form.secret.requiredOnTypeChange':
    'タイプを変更した後は{label}を再入力してください',
  'pages.job.credential.section.become': '権限昇格',
  'pages.job.credential.form.become.extra':
    'テンプレートで「昇格実行」が有効な場合、この方式でユーザーを切り替えます',
  'pages.job.credential.form.becomeUser': '昇格ユーザー',
  'pages.job.credential.form.becomeSecret': '昇格パスワード',
  'pages.job.credential.form.becomeSecret.placeholder':
    'パスワードなしで昇格する場合は未入力',
  'pages.job.credential.form.becomeSecret.kept':
    '空欄の場合は保存済みの昇格パスワードを保持します',
  'pages.job.credential.form.becomeSecret.saved':
    '昇格パスワードは保存済みです',
  'pages.job.credential.form.becomeSecret.none':
    '昇格パスワードは保存されていません',
  'pages.job.credential.form.becomeSecret.clear':
    '保存済みの昇格パスワードをクリア',
  'pages.job.credential.delete.title':
    'クレデンシャル「{name}」を削除しますか？',
  'pages.job.credential.delete.description':
    '削除すると元に戻せません。秘密鍵 / パスワードも一緒に破棄されます。',
  'pages.job.credential.delete.inUse':
    '{n} 個のジョブテンプレートで使用中のため削除できません',

  // プロジェクト
  'pages.job.project.create.title': 'プロジェクトを新規作成',
  'pages.job.project.edit.title': 'プロジェクトを編集：{name}',
  'pages.job.project.search.placeholder': '名称 / リポジトリアドレス / 説明',
  'pages.job.project.column.repoUrl': 'リポジトリアドレス',
  'pages.job.project.column.ref': 'ブランチ / タグ',
  'pages.job.project.column.authType': '認証方式',
  'pages.job.project.form.ref.extra':
    '実行のたびにこのブランチまたはタグの最新コミットを取得します',
  'pages.job.project.form.repoUrl.extra':
    'http(s):// と ssh のアドレス（ssh://… または user@host:path）に対応。アカウント情報を埋め込まないでください',
  'pages.job.project.form.repoUrl.rule':
    'http(s) または ssh のリポジトリアドレスを入力してください',
  'pages.job.project.form.auth.tokenNeedsHttp':
    '「ユーザー名 + トークン」は http(s) のリポジトリアドレスでのみ使用できます',
  'pages.job.project.form.auth.keyNeedsSsh':
    '「SSH 秘密鍵」は ssh のリポジトリアドレス（ssh://… または user@host:path）でのみ使用できます',
  'pages.job.project.form.username': 'ユーザー名',
  'pages.job.project.form.username.extra':
    'GitLab のアクセストークンには任意の値を指定できます（例：oauth2）',
  'pages.job.project.form.token': 'アクセストークン',
  'pages.job.project.form.privateKey': 'SSH 秘密鍵',
  'pages.job.project.form.privateKey.extra':
    'OpenSSH / PEM 形式。パスフレーズ付きの秘密鍵には対応していません',
  'pages.job.project.form.secret.kept':
    '空欄の場合は元のクレデンシャルを保持します',
  'pages.job.project.form.secret.requiredOnAuthChange':
    '認証方式を変更した後は{label}を再入力してください',
  'pages.job.project.delete.title': 'プロジェクト「{name}」を削除しますか？',
  'pages.job.project.delete.description':
    '削除すると元に戻せません。リポジトリのクレデンシャルも一緒に破棄されます。既存の実行履歴には影響しません。',
  'pages.job.project.delete.inUse':
    '{n} 個のジョブテンプレートで使用中のため削除できません',

  // ランナー
  'pages.job.runner.create.title': 'ランナーを登録',
  'pages.job.runner.create.hint':
    '登録すると接続トークンが生成され、一度だけ表示されます。すぐにノードの設定に書き込んでください。',
  'pages.job.runner.edit.title': 'ランナーを編集：{name}',
  'pages.job.runner.search.placeholder': '名称 / ゾーン / ホスト名',
  'pages.job.runner.column.zone': 'ゾーン',
  'pages.job.runner.column.online': '接続状態',
  'pages.job.runner.column.lastSeen': '最終ハートビート',
  'pages.job.runner.column.hostname': 'ホスト名',
  'pages.job.runner.column.agentVersion': 'プログラムバージョン',
  'pages.job.runner.column.load': '負荷',
  'pages.job.runner.column.load.tooltip':
    '実行中のジョブ数 / 同時実行可能なジョブ数',
  'pages.job.runner.online': 'オンライン',
  'pages.job.runner.offline': 'オフライン',
  'pages.job.runner.neverSeen': '未接続',
  'pages.job.runner.form.zone.tooltip':
    'ゾーンを指定したジョブは同じゾーンのノードにのみ配送されます。未指定のジョブは任意のノードに配送できます',
  'pages.job.runner.form.zone.placeholder': 'ゾーンを選択または入力。空欄も可',
  'pages.job.runner.form.enabled.tooltip':
    '無効にすると新しいタスクを取得しなくなります。実行中のジョブには影響しません',
  'pages.job.runner.disable.title': 'ランナー「{name}」を無効にしますか？',
  'pages.job.runner.disable.description':
    '無効にするとこのノードは新しいタスクを取得しなくなります。実行中のジョブには影響しません。所属ゾーンに他の利用可能なノードがない場合、そのゾーンを指定したジョブはずっとキューに入ったままになります。',
  'pages.job.runner.resetToken': 'トークンをリセット',
  'pages.job.runner.resetToken.title':
    'ランナー「{name}」の接続トークンをリセットしますか？',
  'pages.job.runner.resetToken.description':
    '旧トークンはすぐに無効になります：新しいトークンをこのノードの設定に書き込んで再起動するまで、タスクの取得と結果の報告ができなくなります。新しいトークンは一度だけ表示されます。',
  'pages.job.runner.delete.title': 'ランナー「{name}」を削除しますか？',
  'pages.job.runner.delete.description':
    '削除するとそのトークンはすぐに無効になります。このノードで実行中のジョブはリースの期限切れ後に「結果不明」とマークされ、プラットフォームが自動的に再実行することはありません。',
  'pages.job.runner.token.title.create': 'ランナー「{name}」を登録しました',
  'pages.job.runner.token.title.reset': 'ランナー「{name}」の新しいトークン',
  'pages.job.runner.token.warning':
    'トークンは今回のみ表示され、閉じた後は再表示できません。今すぐコピーして適切に保管してください。',
  'pages.job.runner.token.warning.reset':
    '旧トークンは無効になりました。できるだけ早くノードの設定を更新して再起動してください。',
  'pages.job.runner.token.label': '接続トークン',
  'pages.job.runner.token.snippet':
    'ノードの環境変数 {env} に書き込んでください：',
  'pages.job.runner.token.ok': '保存しました。閉じる',

  // ジョブテンプレート
  'pages.job.template.create.title': 'ジョブテンプレートを新規作成',
  'pages.job.template.edit.title': 'ジョブテンプレートを編集：{name}',
  'pages.job.template.search.placeholder': '名称 / Playbook / 説明',
  'pages.job.template.column.project': 'プロジェクト',
  'pages.job.template.column.playbook': 'Playbook',
  'pages.job.template.column.target': '対象ホスト',
  'pages.job.template.column.credential': 'クレデンシャル',
  'pages.job.template.column.version': 'バージョン',
  'pages.job.template.exclusive': '同時実行禁止',
  'pages.job.template.project.missing': 'プロジェクトは削除済み',
  'pages.job.template.credential.missing': 'クレデンシャルは削除済み',
  'pages.job.template.target.ids': '{model} · {n} 台を指定',
  'pages.job.template.target.filter': '{model} · 条件 {filters}',
  'pages.job.template.target.all': '{model} · すべて',
  'pages.job.template.target.keyword': '名称に「{keyword}」を含む',
  'pages.job.template.run': '実行',
  'pages.job.template.executions': '実行履歴',
  'pages.job.template.disable.title':
    'ジョブテンプレート「{name}」を無効にしますか？',
  'pages.job.template.disable.description':
    '無効にすると実行できなくなります。送信済みの実行には影響しません。',
  'pages.job.template.delete.title':
    'ジョブテンプレート「{name}」を削除しますか？',
  'pages.job.template.delete.description':
    '削除すると元に戻せません。既存の実行履歴は残りますが、「再実行」はできなくなります。',
  'pages.job.template.section.basic': '基本情報',
  'pages.job.template.section.content': '実行内容',
  'pages.job.template.section.target': '対象ホスト',
  'pages.job.template.section.params': '実行パラメータ',
  'pages.job.template.section.options': '実行オプション',
  'pages.job.template.form.enabled.tooltip': '無効にすると実行できません',
  'pages.job.template.form.project.missing':
    '（プロジェクトが削除済みです。選択し直してください）',
  'pages.job.template.form.credential.missing':
    '（クレデンシャルが削除済みです。選択し直してください）',
  'pages.job.template.form.playbook.extra':
    'リポジトリルートからの相対パス。Playbook の hosts は all にしてください',
  'pages.job.template.form.playbook.rule':
    'リポジトリ内の相対パスを .yml または .yaml で終える形で入力してください。.. は含められません',
  'pages.job.template.form.credential.extra':
    '対象ホストにログインする SSH アカウント。昇格方式とパスワードもここから取得されます',
  'pages.job.template.form.model': 'リソースタイプ',
  'pages.job.template.form.model.extra':
    'CMDB のこのタイプのリソースからホストを選択し、実行者のデータ範囲で絞り込みます',
  'pages.job.template.form.addressField': '接続アドレスの取得元',
  'pages.job.template.form.addressField.name': 'リソース名',
  'pages.job.template.form.addressField.extra':
    'IP またはホスト名を保持する属性。機密属性は選択できません',
  'pages.job.template.form.mode': '選択方式',
  'pages.job.template.form.ciIds': 'リソースを指定',
  'pages.job.template.form.ciIds.placeholder':
    'キーワードを入力してリソースを検索・選択',
  'pages.job.template.form.ciIds.needModel':
    '先にリソースタイプを選択してください',
  'pages.job.template.form.ciIds.empty': 'マッチするリソースがありません',
  'pages.job.template.form.ciIds.count': '{n} / {max} を選択済み',
  'pages.job.template.form.ciIds.clear': 'クリア',
  'pages.job.template.form.ciIds.invisible': '非表示 {id}',
  'pages.job.template.form.ciIds.required':
    '少なくとも 1 つのリソースを選択してください',
  'pages.job.template.form.env': '環境',
  'pages.job.template.form.tag': 'タグ',
  'pages.job.template.form.keyword': '名称キーワード',
  'pages.job.template.form.filter.hint':
    '実行のたびに再評価されます。すべて空欄の場合はこのタイプのすべてのリソース（最大 500 台）が対象になります',
  'pages.job.template.preview': 'ホストをプレビュー',
  'pages.job.template.preview.summary':
    '合計 {total} 台がマッチ、うち {runnable} 台が実行可',
  'pages.job.template.preview.problems':
    '{n} 台に問題があります。実行前に修正してください',
  'pages.job.template.form.params.hint':
    '実行時に入力し、同名の変数（extra vars）として Playbook に渡されます',
  'pages.job.template.form.params.rule':
    '実行パラメータに誤りがあります。各行の下のメッセージに従って修正してください',
  'pages.job.param.empty': '実行パラメータは未定義です',
  'pages.job.param.add': 'パラメータを追加',
  'pages.job.param.remove': 'パラメータを削除',
  'pages.job.param.count': '{n} / {max}',
  'pages.job.param.required': '必須',
  'pages.job.param.code.placeholder': '変数名（例：app_version）',
  'pages.job.param.name.placeholder': '表示名',
  'pages.job.param.default.placeholder': 'デフォルト値（任意）',
  'pages.job.param.options.placeholder':
    '選択肢：入力して Enter。カンマで複数指定できます',
  'pages.job.param.description.placeholder': '説明を入力（任意）',
  'pages.job.param.error.code':
    '変数名は小文字で始まり、小文字・数字・アンダースコアのみで構成され、最大 64 文字です',
  'pages.job.param.error.codePrefix':
    '変数名は ansible_ または cmdb_ で始められません',
  'pages.job.param.error.codeReserved':
    '{code} は Ansible の予約名です。別の変数名にしてください（例：ビジネスプレフィックスを付けた app_{code}）',
  'pages.job.param.error.codeDuplicate': '変数名 {code} が重複しています',
  'pages.job.param.error.name': '表示名を入力してください（最大 {max} 文字）',
  'pages.job.param.error.options':
    '単一選択タイプには 1-{max} 個の選択肢が必要で、各選択肢は最大 {len} 文字です',
  'pages.job.param.error.default': 'デフォルト値がタイプと一致しません',
  'pages.job.param.error.defaultTooLong': 'デフォルト値は最大 {max} 文字です',
  'pages.job.param.error.descriptionTooLong': '説明は最大 {max} 文字です',

  // 実行オプション
  'pages.job.options.forks': '並列ホスト数',
  'pages.job.options.forks.tooltip': '同時に実行するホスト数。1-100',
  'pages.job.options.timeout': '実行タイムアウト',
  'pages.job.options.timeout.tooltip':
    'タイムアウトするとジョブは終了され「タイムアウト」とマークされます',
  'pages.job.options.timeout.rule':
    '実行タイムアウトは 1 分から 24 時間の範囲で指定してください',
  'pages.job.options.port': 'SSH ポート',
  'pages.job.options.verbosity': '出力の詳細度',
  'pages.job.options.verbosity.0': '通常',
  'pages.job.options.verbosity.1': '詳細（-v）',
  'pages.job.options.verbosity.2': 'より詳細（-vv）',
  'pages.job.options.verbosity.3': 'デバッグ（-vvv）',
  'pages.job.options.runnerZone': 'ランナーゾーン',
  'pages.job.options.runnerZone.tooltip':
    'このゾーンのランナーにのみ配送されます。空欄の場合は任意のゾーンのノードが実行できます',
  'pages.job.options.runnerZone.placeholder': '空欄の場合は任意のゾーン',
  'pages.job.options.runnerZone.any': '任意のゾーン',
  'pages.job.options.become': '昇格実行',
  'pages.job.options.become.tooltip':
    '昇格方式とパスワードはクレデンシャルから取得されます。クレデンシャルで昇格方式が未設定の場合は sudo が使われます',
  'pages.job.options.check': 'チェックモード',
  'pages.job.options.check.tooltip':
    'デフォルトでチェックモードで実行します。変更内容のみを報告し対象ホストは変更しません。実行時に変更できます',
  'pages.job.options.diff': '変更差分の出力',
  'pages.job.options.diff.tooltip': 'ログにファイル変更の差分を出力します',
  'pages.job.options.exclusive': '同時実行禁止',
  'pages.job.options.exclusive.extra':
    '有効にすると、未終了の実行がある間は新たに送信できません',

  // ジョブ実行ダイアログ
  'pages.job.run.title': 'ジョブを実行',
  'pages.job.run.template': 'ジョブテンプレート',
  'pages.job.run.loadFailed': 'ジョブテンプレートを読み込めません',
  'pages.job.run.hostCount': '{n} 台のホストで実行されます',
  'pages.job.run.hostList': 'ホスト一覧を表示（{n} 台）',
  'pages.job.run.retryOnly': '前回失敗 / 到達不可だったホストのみで実行',
  'pages.job.run.problems':
    '{n} 台のホストの接続アドレスに問題があります。修正するまで実行できません',
  'pages.job.run.noHosts': '実行できるホストがありません',
  'pages.job.run.outOfScope':
    'テンプレートが指定したホストのうち {n} 台があなたのデータ範囲外、存在しない、または退役済みのため実行されません',
  'pages.job.run.dropped':
    '前回のホストのうち {n} 台がテンプレートの対象外またはあなたのデータ範囲外になったため実行されません',
  'pages.job.run.check': 'チェックモード（実際の変更なし）',
  'pages.job.run.check.hint':
    '変更内容のみを報告し、対象ホストは実際には変更しません。',
  'pages.job.run.realWarning':
    '{n} 台のホストに実際の変更を行います。ホスト一覧とパラメータに誤りがないか確認してください。',
  'pages.job.run.submitFailed': '送信に失敗しました',
  'pages.job.params.notReady':
    'パラメータ定義の読み込みが完了していません。しばらく待ってから保存してください（読み込みに失敗した場合は開き直してください）',
  'pages.job.run.templateChanged':
    '確認中にジョブテンプレートが変更されました。閉じて開き直し、確認してください',
  'pages.job.adhoc.script.loadFailed':
    '選択したスクリプトの最新内容を読み込めません。選択し直してください',
  'pages.job.run.ok': '実行',
  'pages.job.run.ok.check': 'チェック',

  // 実行履歴
  'pages.job.execution.search.placeholder': 'テンプレート名',
  'pages.job.execution.search.template': 'ジョブテンプレートを検索して選択',
  'pages.job.execution.mine': '自分のもののみ',
  'pages.job.execution.column.template': 'ジョブテンプレート',
  'pages.job.execution.column.hosts': 'ホスト',
  'pages.job.execution.column.creator': '実行者',
  'pages.job.execution.column.runner': 'ランナー',
  'pages.job.execution.column.createTime': '送信時刻',
  'pages.job.execution.column.startTime': '開始時刻',
  'pages.job.execution.column.finishTime': '終了時刻',
  'pages.job.execution.column.duration': '所要時間',
  'pages.job.execution.column.commit': 'コミット',
  'pages.job.execution.column.cancelUser': 'キャンセル実行者',
  'pages.job.execution.hosts.unreachable': '{n} 台到達不可',
  'pages.job.execution.hosts.total': '合計 {n}',
  'pages.job.execution.hosts.tooltip':
    '成功 {ok} / 失敗 {failed} / 到達不可 {unreachable}（合計 {total} 台）',
  'pages.job.execution.detail': '詳細',
  'pages.job.execution.cancel': 'キャンセル',
  'pages.job.execution.cancelling': 'キャンセル中…',
  'pages.job.execution.cancelling.hint':
    '{name} はキャンセルが要求され、ランナーによるジョブの終了を待っています…',
  'pages.job.execution.cancel.title':
    '「{name}」のこの実行をキャンセルしますか？',
  'pages.job.execution.cancel.description.queued':
    'ジョブはまだ開始されていません。キャンセルすると実行されません。',
  'pages.job.execution.cancel.description.running':
    'ジョブは実行中です：ランナーがまず終了シグナルを送り、猶予期間の後に強制終了します。完了済みの変更はロールバックされず、一部のホストは中途状態のままになることがあります。',
  'pages.job.execution.cancel.requested': 'キャンセル要求済み',
  'pages.job.execution.cancel.unknown': '再接続後に終了',
  'pages.job.execution.cancel.description.unknown':
    'ノードと通信できない間は、ジョブがまだ実行中か確認できません。終了要求を登録すると、ランナーは再接続した時点でこのジョブを終了します。すでに終了している場合は何の影響もありません。',
  'pages.job.execution.unknown.cancelRequested':
    '終了要求を登録済み：ランナーが再接続するとすぐにこのジョブを終了します。',
  'pages.job.execution.backToList': '実行履歴に戻る',
  'pages.job.execution.loadFailed': '実行詳細を読み込めません',
  'pages.job.execution.refreshFailed':
    '状態の更新に失敗しました。再試行しています',
  'pages.job.execution.rerun': '再実行',
  'pages.job.execution.retryFailed': '失敗ホストのみ再試行（{n}）',
  'pages.job.execution.retryFailed.none':
    '失敗または到達不可のホストはありません',
  'pages.job.execution.unknown.title': '結果不明：ランナーと通信断',
  'pages.job.execution.unknown.description':
    'ジョブは対象ホストで実行中の可能性もあれば、すでに中断された可能性もあります。プラットフォームが自動的に再実行することはありません。先にホストで実際の状況を確認し、再実行するか判断してください。',
  'pages.job.execution.queued': 'ランナーの引き取り待ち…',
  'pages.job.execution.queued.slow':
    'キュー投入から {text} 経過、まだランナーに引き取られていません',
  'pages.job.execution.queued.slow.zone':
    'ゾーン「{zone}」に有効かつオンラインのランナーがあるか、満杯になっていないかを確認してください。',
  'pages.job.execution.queued.slow.any':
    '有効かつオンラインのランナーがあるか、満杯になっていないかを確認してください。',
  'pages.job.execution.error': '失敗理由',
  'pages.job.execution.tab.log': 'ログ',
  'pages.job.execution.tab.hosts': 'ホスト（{n}）',
  'pages.job.execution.tab.content': '実行内容',
  'pages.job.execution.hostFilter.all': 'すべて',
  'pages.job.execution.hostFilter.ok': '成功',
  'pages.job.execution.hostFilter.failed': '失敗',
  'pages.job.execution.hostFilter.unreachable': '到達不可',
  'pages.job.execution.hostFilter.other': '未実行 / スキップ済み',
  'pages.job.execution.hostSearch.placeholder': '名称 / アドレス',
  'pages.job.execution.section.params': 'パラメータ値',
  'pages.job.execution.params.code': '変数名',
  'pages.job.execution.params.value': '値',
  'pages.job.execution.params.empty': 'この実行にはパラメータがありません',

  // ログ
  'pages.job.log.follow': '出力に追従',
  'pages.job.log.streaming': 'リアルタイム出力中',
  'pages.job.log.paused': 'ページが非表示のため一時停止中',
  'pages.job.log.done': 'ログをすべて読み込みました',
  'pages.job.log.toBottom': '最下部へ',
  'pages.job.log.download': 'ダウンロード',
  'pages.job.log.downloadFull': '完全なログをダウンロード',
  'pages.job.log.dropped': '先頭の {n} 行を省略、',
  'pages.job.log.empty': 'ログ出力はありません',
  'pages.job.log.waiting': 'ログ出力を待っています…',
  'pages.job.log.pendingApproval': '承認待ち',
  'pages.job.log.lost': 'ランナーと通信断です。回復後にログが再送されます',
  'pages.job.log.queued': 'キュー待ち',
  'pages.job.log.pendingApproval.hint':
    '承認後に実行が開始され、その際にログがここに表示されます。',
  'pages.job.log.queued.hint':
    'ランナーの引き取りを待っています。実行開始後にログがここに表示されます。',
  'pages.job.log.truncated':
    'ログが 32MB の上限を超えたため、超過分は保存されていません',
  'pages.job.log.error': 'ログを読み込めません',
  'pages.job.log.error.retrying':
    'ログの読み込みに失敗しました。再試行しています',
  'pages.job.log.copyFailed':
    'コピーに失敗しました。ダウンロードをご利用ください',

  // フェーズ2：メニュー / 要素権限
  'menu.job.adhoc': 'クイック実行',
  'menu.job.schedule': '定時ジョブ',
  'menu.job.trigger': 'トリガー',
  'menu.job.script': 'スクリプトライブラリ',
  'menu.job.policy': 'セキュリティポリシー',
  'menu.job.stats': '実行統計',
  'permission.job.adhoc.run':
    'クイック実行（コマンド / スクリプト / ファイル配布）',
  'permission.job.script.create': 'スクリプトを新規作成',
  'permission.job.script.edit': 'スクリプトを編集',
  'permission.job.script.delete': 'スクリプトを削除',
  'permission.job.schedule.create': '定時ジョブを新規作成',
  'permission.job.schedule.edit': '定時ジョブの編集 / 有効化・無効化',
  'permission.job.schedule.delete': '定時ジョブを削除',
  'permission.job.trigger.create': 'トリガーを新規作成',
  'permission.job.trigger.edit': 'トリガーの編集 / 有効化・無効化',
  'permission.job.trigger.delete': 'トリガーを削除',
  'permission.job.trigger.token': 'トリガーのトークンをリセット',
  'permission.job.policy.rule': '危険コマンドルールの管理',
  'permission.job.policy.edit': 'グローバルポリシーの変更',

  // フェーズ2：列挙
  'enum.job.executionStatus.9': '承認待ち',
  'enum.job.executionStatus.10': '承認却下',
  'enum.job.kind.1': 'ジョブテンプレート',
  'enum.job.kind.2': 'コマンド実行',
  'enum.job.kind.3': 'スクリプト実行',
  'enum.job.kind.4': 'ファイル配布',
  'enum.job.triggerSource.1': '手動',
  'enum.job.triggerSource.2': '定時ジョブ',
  'enum.job.triggerSource.3': 'オープンAPI',
  'enum.job.triggerSource.4': 'アラート',
  'enum.job.triggerSource.5': '継続的デリバリー',
  'enum.job.riskAction.1': 'ブロック',
  'enum.job.riskAction.2': '要承認',
  'enum.job.riskAction.3': '警告のみ',
  'enum.job.misfire.1': 'スキップ',
  'enum.job.misfire.2': '1 回補完実行',
  'enum.job.triggerType.1': 'オープンAPI',
  'enum.job.triggerType.2': 'アラート',
  'enum.job.fireResult.1': '実行を送信済み',
  'enum.job.fireResult.2': 'スキップ済み',
  'enum.job.fireResult.3': '失敗',
  'enum.job.signalState.0': '送信不要',
  'enum.job.signalState.1': '送信待ち',
  'enum.job.signalState.2': '送信済み',
  'enum.job.signalState.3': '断念済み',

  // フェーズ2：共通 / エラー / 承認
  'pages.job.common.owner': '担当者',
  'pages.job.common.owner.tooltip':
    '担当者として実行が送信され、対象ホストは担当者の CMDB データ範囲で解決されます。編集や有効化・無効化を行うと、担当者は操作したユーザーに変わります',
  'pages.job.error.riskBlocked':
    '送信内容（コマンド、スクリプト、配布ファイル、パラメータ値）が「ブロック」の危険ルールにマッチしたため、送信できません',
  'pages.job.error.approvalUnavailable':
    'この実行には承認が必要ですが、利用可能な承認フローが設定されていません。管理者にセキュリティポリシーでの設定を依頼してください',
  'pages.job.approval.notice':
    'この実行には承認が必要です：{reasons}。送信後は承認待ちになり、承認されると実行されます',
  'pages.job.approval.unavailable':
    '承認が必要ですが、利用可能な承認フローが設定されていません。管理者にセキュリティポリシーでの設定を依頼してください',
  'pages.job.params.needTemplate': '先にジョブテンプレートを選択してください',
  'pages.job.params.none': 'このテンプレートには実行パラメータがありません',
  'pages.job.params.loadFailed':
    'ジョブテンプレートのパラメータ定義を読み込めません（テンプレートが削除されたか閲覧権限がありません）',

  // フェーズ2：実行オプション / ジョブテンプレート / 実行ダイアログ
  'pages.job.options.batchSize': 'ローリング実行の 1 バッチあたりのホスト数',
  'pages.job.options.batchSize.tooltip':
    'ホストの順序でバッチに分けて順次実行し、各バッチで 1 回ずつ実行します。Playbook 自身の serial とは無関係です',
  'pages.job.options.batchSize.extra': '0 はバッチ分割なし',
  'pages.job.options.maxFailPercent': '失敗しきい値',
  'pages.job.options.maxFailPercent.tooltip':
    '各バッチ終了後、これまでに実行したすべてのホストの累計で判定します：失敗と到達不可の割合がこの値を超えると中止し、残りのホストは実行されません',
  'pages.job.options.maxFailPercent.extra': '0 はいずれかの失敗があれば即中止',
  'pages.job.options.maxFailPercent.disabled':
    'ローリング実行（バッチ分割）時のみ有効',
  'pages.job.options.sliceSize': 'ジョブスライスの 1 片あたりのホスト数',
  'pages.job.options.sliceSize.tooltip':
    '1 回の送信を複数の実行に分割します（最大 10 片）。複数のランナーで並列実行できます',
  'pages.job.options.sliceSize.extra': '0 はスライスなし',
  'pages.job.options.sliceSize.disabled':
    '「同時実行禁止」が有効のため、スライスできません',
  'pages.job.options.exclusive.disabled':
    'ジョブスライスが設定されているため、同時実行禁止を有効にできません',
  'pages.job.template.form.requireApproval': '要承認',
  'pages.job.template.form.requireApproval.extra':
    '毎回の実行（チェックを含む）で先に承認が必要です。対象に保護環境が含まれる場合は常に承認が必要です',
  'pages.job.template.requireApproval': '要承認',
  'pages.job.template.slice': 'スライス',
  'pages.job.template.slice.tooltip':
    'ジョブスライス：1 片あたり {size} 台のホスト',
  'pages.job.run.slices':
    'このテンプレートはジョブスライスが有効です（1 片あたり {size} 台）：今回の送信は {n} 件の実行に分割されます',
  'pages.job.run.submittedForApproval': '送信しました。承認待ちです',

  // フェーズ2：実行履歴 / 実行詳細
  'pages.job.execution.column.kind': 'タイプ',
  'pages.job.execution.column.trigger': 'トリガー元',
  'pages.job.execution.column.approval': '承認',
  'pages.job.execution.slice': 'スライス {no}/{total}',
  'pages.job.execution.slice.tooltip':
    'ジョブスライス：クリックすると同じ送信のすべてのスライスを表示します',
  'pages.job.execution.filter.group':
    '現在、同じ送信の各スライスのみを表示しています',
  'pages.job.execution.filter.triggerRef':
    '現在、指定した定時ジョブ / トリガーから送信された実行のみを表示しています',
  'pages.job.execution.filter.clear': 'すべて表示',
  'pages.job.execution.withdraw': '取り下げ',
  'pages.job.execution.cancel.description.approval':
    'ジョブは承認待ちです：取り下げると承認フローも取り下げられ、ジョブは実行されません。',
  'pages.job.execution.approval.pending': '承認待ち',
  'pages.job.execution.approval.pending.hint':
    '承認されるとキューに入って実行されます。却下、取り下げ、終了された場合は実行されません。',
  'pages.job.execution.approval.reason': '承認が必要な理由：{reason}',
  'pages.job.execution.approval.rejected':
    '承認されなかったため、ジョブは実行されていません',
  'pages.job.execution.approval.view': '承認フローを表示',
  'pages.job.execution.riskHits': '送信時にマッチした危険コマンドルール',
  'pages.job.execution.content.scriptFrom':
    'スクリプトライブラリ：{name}（v{version}）',
  'pages.job.execution.content.fileSize': 'ファイルサイズ',
  'pages.job.execution.content.batch':
    '1 バッチ {size} 台、失敗しきい値 {percent}%',
  'pages.job.execution.content.batch.off': 'バッチ分割なし',

  // フェーズ2：クイック実行
  'pages.job.adhoc.command': 'コマンド',
  'pages.job.adhoc.command.extra':
    '対象ホストで Shell を通じて実行されます。送信前に危険コマンドルールでチェックされます',
  'pages.job.adhoc.command.tooLarge':
    'コマンドは最大 4096 バイトです。長い内容はスクリプト実行をご利用ください',
  'pages.job.adhoc.scriptSource': 'スクリプトソース',
  'pages.job.adhoc.scriptSource.inline': 'その場で入力',
  'pages.job.adhoc.scriptSource.library': 'スクリプトライブラリ',
  'pages.job.adhoc.scriptId': 'スクリプト',
  'pages.job.adhoc.scriptId.placeholder': 'スクリプトを検索して選択',
  'pages.job.adhoc.scriptId.extra':
    'このスクリプトの現在のバージョンを実行します。内容は実行履歴に保存されます',
  'pages.job.adhoc.scriptId.version': 'v{version}',
  'pages.job.adhoc.scriptId.loadFailed':
    'スクリプトを読み込めません（削除されたか閲覧権限がありません）',
  'pages.job.adhoc.interpreter': 'インタープリター',
  'pages.job.adhoc.script': 'スクリプト内容',
  'pages.job.adhoc.scriptArgs': 'スクリプト引数',
  'pages.job.adhoc.scriptArgs.extra': '単一行で、Shell の規則で分割されます',
  'pages.job.adhoc.scriptArgs.tooLarge': 'スクリプト引数は最大 1024 バイトです',
  'pages.job.adhoc.file': 'ファイル',
  'pages.job.adhoc.file.upload': 'ファイルを選択',
  'pages.job.adhoc.file.extra':
    '1 つのファイル、最大 4MB。内容は実行履歴に保存されます',
  'pages.job.adhoc.file.required':
    '配布するファイルを先にアップロードしてください',
  'pages.job.adhoc.file.tooLarge': 'ファイルは {max} を超えられません',
  'pages.job.adhoc.fileName': '配置先のファイル名',
  'pages.job.adhoc.fileName.extra':
    '未入力の場合はアップロード時のファイル名になります',
  'pages.job.adhoc.fileName.rule':
    '英数字と . _ + - のみ使用でき、ドットまたはハイフンで始まらず、最大 128 文字です',
  'pages.job.adhoc.dest': '配置先ディレクトリ',
  'pages.job.adhoc.dest.extra':
    '対象ホスト上の絶対パス。存在しない場合は自動作成されます',
  'pages.job.adhoc.dest.rule':
    '絶対パスを入力してください。英数字と . _ / + - のみで、.. は含められません',
  'pages.job.adhoc.mode': 'ファイル権限',
  'pages.job.adhoc.mode.rule': '先頭が 0 の 3 桁の 8 進数（例：0644）',
  'pages.job.adhoc.check': 'チェック',
  'pages.job.adhoc.check.title': 'チェック結果',
  'pages.job.adhoc.check.ok': 'チェックに合格しました。送信できます',
  'pages.job.adhoc.check.blocked':
    '「ブロック」の危険コマンドルールにマッチしたため、送信できません',
  'pages.job.adhoc.check.riskHits':
    '危険コマンドルールにマッチしました。確認してください',
  'pages.job.adhoc.check.notSubmittable':
    'チェックに合格していません。チェック結果に従って修正してから送信してください',
  'pages.job.adhoc.submit.hint': '送信前にもう一度チェックと確認が行われます',
  'pages.job.adhoc.submit.noPermission':
    'クイック実行の権限がないため、チェックのみできます',
  'pages.job.adhoc.submit.approval': '承認へ送信',
  'pages.job.adhoc.confirm.title':
    '{kind}を実行しますか？{n} 台のホストで実行されます',
  'pages.job.adhoc.confirm.credential': 'クレデンシャル：{name}',
  'pages.job.adhoc.confirm.file': 'ファイル：{name} → {dest}（{mode}）',
  'pages.job.adhoc.confirm.more': '…… 他の {n} 行は表示されていません',
  'pages.job.adhoc.confirm.warning':
    '送信後すぐに対象ホストで実行されます。発生した変更は取り消せません。',
  'pages.job.adhoc.confirm.approval':
    '送信後は承認待ちになり、承認されると実行されます。',
  'pages.job.adhoc.rerun.loaded':
    '「{name}」の前回実行の内容を読み込みました。確認してから送信してください',
  'pages.job.adhoc.rerun.file':
    '「{name}」の前回実行の対象とオプションを読み込みました。ファイルは持ち越せないため、再度アップロードしてください',
  'pages.job.adhoc.rerun.notAdhoc':
    'この実行はクイック実行ではないため、内容を読み込めません',
  'pages.job.adhoc.rerun.failed': '前回実行の内容を読み込めません：{reason}',

  // フェーズ2：スクリプトライブラリ
  'pages.job.script.create.title': 'スクリプトを新規作成',
  'pages.job.script.edit.title': 'スクリプトを編集：{name}',
  'pages.job.script.search.placeholder': '名称 / 説明',
  'pages.job.script.column.size': 'サイズ',
  'pages.job.script.form.content': 'スクリプト内容',
  'pages.job.script.form.content.stat': '{lines} 行 · {size}（最大 256KB）',
  'pages.job.script.form.content.tooLarge':
    'スクリプト内容は 256KB を超えられません',
  'pages.job.script.delete.title': 'スクリプト「{name}」を削除しますか？',
  'pages.job.script.delete.description':
    '削除すると元に戻せません。既存の実行履歴には影響しません。',

  // フェーズ2：定時ジョブ
  'pages.job.schedule.create.title': '定時ジョブを新規作成',
  'pages.job.schedule.edit.title': '定時ジョブを編集：{name}',
  'pages.job.schedule.search.placeholder': '名称 / 説明',
  'pages.job.schedule.notice.owner':
    'あなた（担当者）として実行されます。承認が必要な場合、トリガーのたびに承認待ちの実行が 1 件生成されます。',
  'pages.job.schedule.column.cron': 'Cron 式',
  'pages.job.schedule.column.timezone': 'タイムゾーン',
  'pages.job.schedule.column.lastTime': '最終トリガー',
  'pages.job.schedule.next': '次回 {time}',
  'pages.job.schedule.next.none': '無効のためトリガーされません',
  'pages.job.schedule.template.missing': 'テンプレートは削除済み',
  'pages.job.schedule.form.cron.extra':
    '標準 5 フィールド：分 時 日 月 曜。最短間隔は 1 分です',
  'pages.job.schedule.preset': 'プリセット',
  'pages.job.schedule.preset.every5m': '5 分ごと',
  'pages.job.schedule.preset.hourly': '毎時',
  'pages.job.schedule.preset.daily': '毎日 3:00',
  'pages.job.schedule.preset.weekly': '毎週月曜 3:00',
  'pages.job.schedule.preset.monthly': '毎月 1 日 3:00',
  'pages.job.schedule.nextTimes': '次回 5 回のトリガー（ローカル時間で表示）',
  'pages.job.schedule.section.params': '固定のパラメータ値',
  'pages.job.schedule.form.misfire': 'トリガーを逃した場合',
  'pages.job.schedule.form.misfire.extra':
    'サービス停止などでトリガー時刻を逃した場合の処理方法',
  'pages.job.schedule.enable.title': '定時ジョブ「{name}」を有効にしますか？',
  'pages.job.schedule.enable.description':
    '有効にすると Cron 式に従って自動実行され、あなたとして送信されます（担当者があなたになります）。',
  'pages.job.schedule.disable.title': '定時ジョブ「{name}」を無効にしますか？',
  'pages.job.schedule.disable.description':
    '無効にするとトリガーされなくなります。送信済みの実行には影響しません。',
  'pages.job.schedule.delete.title': '定時ジョブ「{name}」を削除しますか？',
  'pages.job.schedule.delete.description':
    '削除するとトリガーされなくなり元に戻せません。送信済みの実行には影響しません。',

  // フェーズ2：トリガー
  'pages.job.trigger.create.title': 'トリガーを新規作成',
  'pages.job.trigger.edit.title': 'トリガーを編集：{name}',
  'pages.job.trigger.search.placeholder': '名称 / 説明',
  'pages.job.trigger.notice.owner':
    'あなた（担当者）として実行が送信されます。検証と承認の規則は手動実行と同じです。',
  'pages.job.trigger.column.type': 'タイプ',
  'pages.job.trigger.column.cooldown': 'クールダウン',
  'pages.job.trigger.column.lastFire': '最終トリガー',
  'pages.job.trigger.cooldown.none': '無制限',
  'pages.job.trigger.form.type.1.extra':
    'フローのサービースノードや外部システムから呼び出されます。作成後に呼び出しトークンが生成されます。タイプは作成後に変更できません',
  'pages.job.trigger.form.type.2.extra':
    'アラート発生時に実行されます（アラート自己修復）。ミュートされていないイベントごとに 1 回だけトリガーされます。タイプは作成後に変更できません',
  'pages.job.trigger.section.api': 'オープンAPI',
  'pages.job.trigger.section.alert': 'アラートマッチ条件',
  'pages.job.trigger.form.passParams': '呼び出し元のパラメータ指定を許可',
  'pages.job.trigger.form.passParams.extra':
    '呼び出し元が固定値を上書きし、必須項目を補完できます',
  'pages.job.trigger.form.signal': 'フローシグナル名',
  'pages.job.trigger.form.signal.extra':
    '任意。ジョブ終了後に呼び出し元のフローインスタンスへこのシグナルを送ります',
  'pages.job.trigger.form.signal.tooltip':
    'リクエストにはフローインスタンス ID が必要です。サービースノードの後に「シグナル待ち」ノードを置くと、ジョブの終了を待ってから再開できます',
  'pages.job.trigger.form.signal.rule':
    '英字で始まり、英数字と _ . - のみ、最大 64 文字',
  'pages.job.trigger.form.rules': 'アラートルール',
  'pages.job.trigger.form.rules.placeholder': 'アラートルールを検索して選択',
  'pages.job.trigger.form.rules.extra':
    '最大 50 件。空欄は任意のルールを意味し、その場合はタグ条件の入力が必要です',
  'pages.job.trigger.form.rules.rule':
    'アラートルールを限定しない場合は、少なくとも 1 つのタグ条件を入力してください',
  'pages.job.trigger.form.severities': 'アラート深刻度',
  'pages.job.trigger.form.severities.extra': '未選択は任意のレベルを意味します',
  'pages.job.trigger.form.labels': 'タグ条件',
  'pages.job.trigger.form.labels.extra':
    'アラートタグがすべて一致するとマッチします。最大 10 項目',
  'pages.job.trigger.form.labels.key': 'タグ名',
  'pages.job.trigger.form.labels.value': 'タグ値',
  'pages.job.trigger.form.labels.add': '条件を追加',
  'pages.job.trigger.form.labels.rule':
    'タグ名は英字またはアンダースコアで始まり、英数字とアンダースコアのみで重複不可。タグ値は最大 256 文字です',
  'pages.job.trigger.form.hostLabel': 'ホストタグ',
  'pages.job.trigger.form.hostLabel.extra':
    'ホストアドレスを保持するアラートタグ（例：instance）。空欄の場合はテンプレートのすべての対象ホストで実行されます',
  'pages.job.trigger.form.hostLabel.tooltip':
    '入力すると、接続アドレスがこのタグ値（:ポートを除く）と一致する対象ホストでのみ実行されます。見つからない場合はスキップされます',
  'pages.job.trigger.form.hostLabel.rule':
    '英字またはアンダースコアで始まり、英数字とアンダースコアのみ',
  'pages.job.trigger.form.cooldown.extra':
    'トリガー後、この時間内のイベントはスキップされます。0 は無制限です',
  'pages.job.trigger.form.cooldown.rule':
    'クールダウンは 24 時間を超えられません',
  'pages.job.trigger.enable.title': 'トリガー「{name}」を有効にしますか？',
  'pages.job.trigger.enable.description':
    '有効にすると、外部呼び出し / マッチしたアラートでジョブが自動実行され、あなたとして送信されます（担当者があなたになります）。',
  'pages.job.trigger.disable.title': 'トリガー「{name}」を無効にしますか？',
  'pages.job.trigger.disable.description':
    '無効にすると外部呼び出しは拒否され、マッチしたアラートもトリガーされなくなります。送信済みの実行には影響しません。',
  'pages.job.trigger.resetToken.title':
    'トリガー「{name}」の呼び出しトークンをリセットしますか？',
  'pages.job.trigger.resetToken.description':
    '旧トークンはすぐに無効になります：旧トークンを使っているフローの Webhook と外部システムは、新しいトークンに更新するまで呼び出しに失敗します。新しいトークンは一度だけ表示されます。',
  'pages.job.trigger.delete.title': 'トリガー「{name}」を削除しますか？',
  'pages.job.trigger.delete.description':
    '削除するとその呼び出しトークンはすぐに無効になり元に戻せません。送信済みの実行には影響しません。',
  'pages.job.trigger.token.title.create': 'トリガー「{name}」を作成しました',
  'pages.job.trigger.token.title.reset': 'トリガー「{name}」の新しいトークン',
  'pages.job.trigger.token.warning.reset':
    '旧トークンは無効になりました。できるだけ早く呼び出し元の設定を更新してください。',
  'pages.job.trigger.token.label': '呼び出しトークン',
  'pages.job.trigger.usage.url': '呼び出しアドレス（POST）',
  'pages.job.trigger.usage.curl': '呼び出し例（requestId は冪等キー、任意）',
  'pages.job.trigger.usage.workflow': 'フローで利用する',
  'pages.job.trigger.usage.workflow.webhook':
    'フローセンター → フロー設定 → Webhook：アドレスに上の呼び出しアドレスを、署名キーに呼び出しトークンを設定してください。',
  'pages.job.trigger.usage.workflow.signal':
    'フローでサービースノードの後に「シグナル待ち」ノードを追加し、シグナル名に {signal} を設定すると、ジョブ終了後にフローが再開します。',
  'pages.job.trigger.usage.workflow.noSignal':
    'このトリガーにはシグナル名が設定されていません：フローはジョブの終了を待ちません。待つ必要がある場合は、トリガーを編集して「フローシグナル名」を入力してください。',
  'pages.job.trigger.usage.workflow.vars':
    'シグナル変数：jobExecutionId（実行 ID）、jobStatus（実行ステータス 3-10）、jobSuccess（成否）。',
  'pages.job.trigger.fires': 'トリガー履歴',
  'pages.job.trigger.fires.title': 'トリガー履歴：{name}',
  'pages.job.trigger.fires.column.time': 'トリガー時刻',
  'pages.job.trigger.fires.column.result': '結果',
  'pages.job.trigger.fires.column.summary': 'ソース概要',
  'pages.job.trigger.fires.column.reason': 'スキップ / 失敗理由',
  'pages.job.trigger.fires.column.execution': '実行',
  'pages.job.trigger.fires.column.signal': 'フローシグナル',

  // フェーズ2：セキュリティポリシー
  'pages.job.policy.tab.rules': '危険コマンドルール',
  'pages.job.policy.tab.global': 'グローバルポリシー',
  'pages.job.policy.rule.intro':
    'ルールは正規表現（RE2 構文）で、クイック実行のコマンド、スクリプト内容とスクリプト引数、配布ファイルの配置パスとファイル内容、およびジョブテンプレート実行時に入力するパラメータ値にマッチします。ジョブテンプレートの Playbook 自身はマッチ対象外です。',
  'pages.job.policy.rule.create.title': 'ルールを新規作成',
  'pages.job.policy.rule.edit.title': 'ルールを編集：{name}',
  'pages.job.policy.rule.draftName': '無題のルール',
  'pages.job.policy.rule.column.pattern': '正規表現',
  'pages.job.policy.rule.column.action': 'マッチ時',
  'pages.job.policy.rule.form.pattern.extra':
    'RE2 構文。チェック対象のテキスト内を検索します。後方参照と先読み・後読みには対応していません',
  'pages.job.policy.rule.form.action.1': 'ブロック：送信不可',
  'pages.job.policy.rule.form.action.2':
    '要承認：送信後に承認待ちになり、承認されると実行',
  'pages.job.policy.rule.form.action.3':
    '警告のみ：実行者に表示。送信には影響しません',
  'pages.job.policy.rule.form.description.extra':
    'マッチ時に実行者と承認者に表示されます',
  'pages.job.policy.rule.form.test': 'このルールをテスト',
  'pages.job.policy.rule.disable.title': 'ルール「{name}」を無効にしますか？',
  'pages.job.policy.rule.disable.description':
    '無効にするとこのルールはマッチに参加しなくなり、以前ブロックまたは要承認だったコマンドが直接実行できるようになります。',
  'pages.job.policy.rule.delete.title': 'ルール「{name}」を削除しますか？',
  'pages.job.policy.rule.delete.description':
    '削除すると元に戻せません。以前ブロックまたは要承認だったコマンドが直接実行できるようになります。',
  'pages.job.policy.testAll': 'すべてのルールをテスト',
  'pages.job.policy.test': 'テスト',
  'pages.job.policy.test.placeholder': 'コマンドまたはスクリプト内容を入力',
  'pages.job.policy.test.hit': '{n} 件にマッチ',
  'pages.job.policy.test.miss': 'マッチなし',
  'pages.job.policy.global.workflow': '承認フロー',
  'pages.job.policy.global.workflow.placeholder':
    'フロー定義を選択。空欄は未設定を意味します',
  'pages.job.policy.global.workflow.extra':
    '承認が必要な実行はこのフローで開始されます。有効化され公開済みである必要があります。未設定の場合、この種の送信は拒否されます',
  'pages.job.policy.global.workflow.vars':
    'フローで使える変数：kind（タイプ 1-4）、name、host_count、envs、reason、check、trigger（トリガー元 1-5）',
  'pages.job.policy.global.workflow.notReady':
    '{name}（{key}）· 無効または未公開',
  'pages.job.policy.global.workflow.unset': '承認フローは未設定です',
  'pages.job.policy.global.workflow.unsaved':
    '変更済み。保存後に有効になります',
  'pages.job.policy.global.workflow.ready': '「{name}」は開始できます',
  'pages.job.policy.global.workflow.unready':
    'このフローは現在開始できません（無効、未公開、または存在しません）',
  'pages.job.policy.global.workflow.warning':
    '承認フローが利用できません：要承認のテンプレート、保護環境、および要承認ルールにマッチしたクイック実行はいずれも送信できません。',
  'pages.job.policy.global.protectedEnvs': '保護環境',
  'pages.job.policy.global.protectedEnvs.extra':
    'CMDB の環境値（例：prod）。Enter で追加します。対象にこれらの環境が含まれる場合は承認が必要です（チェックも同様）',
  'pages.job.policy.global.protectedEnvs.rule':
    '最大 {max} 個、各 {len} 文字まで',
  'pages.job.policy.global.adhocApproval': 'クイック実行は常に要承認',
  'pages.job.policy.global.adhocApproval.extra':
    '有効にすると、毎回のクイック実行で先に承認が必要になります',
  'pages.job.policy.global.maxHosts': '1 実行あたりのホスト数上限',
  'pages.job.policy.global.maxHosts.extra':
    '上限を超える対象は送信できません。0 はシステム上限 {max} を使います',
  'pages.job.policy.global.updated': '{name} が {time} に更新',

  // フェーズ2：実行統計
  'pages.job.stats.total': '総実行数',
  'pages.job.stats.successRate': '成功率',
  'pages.job.stats.avgDuration': '平均所要時間',
  'pages.job.stats.hostRuns': 'ホスト実行回数',
  'pages.job.stats.active': '進行中',
  'pages.job.stats.runners': 'オンライン / 有効ノード',
  'pages.job.stats.trend': '日次トレンド',
  'pages.job.stats.trend.total': '送信',
  'pages.job.stats.trend.success': '成功',
  'pages.job.stats.trend.failed': '失敗',
  'pages.job.stats.byStatus': 'ステータス別',
  'pages.job.stats.byKind': 'タイプ別',
  'pages.job.stats.byTrigger': 'トリガー元別',
  'pages.job.stats.topTemplates': '最も実行されたジョブテンプレート',
  'pages.job.stats.count': '実行回数',
  'pages.job.stats.failed': '失敗回数',

  // 共通の結合要素と実行ホスト列
  'pages.job.common.separator': '；',
  'pages.job.common.withCode': '{name}（{code}）',
  'pages.job.execution.hostCol.ok': '成功',
  'pages.job.execution.hostCol.changed': '変更あり',
  'pages.job.execution.hostCol.failed': '失敗',
  'pages.job.execution.hostCol.unreachable': '到達不可',
  'pages.job.execution.hostCol.skipped': 'スキップ済み',
  'pages.job.error.scheduleInvalid': '定時ジョブの設定が無効です',
  'pages.job.error.triggerInvalid': 'トリガーの設定が無効です',
  'pages.job.runner.empty.new': '登録済みの実行ノードがまだありません',
};
