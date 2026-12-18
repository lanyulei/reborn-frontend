/** システムドメインのページ文言（ユーザー / ロール / 権限 / 設定 / ログインログ / 個人設定 / ヘッダーウィジェット） */
export default {
  // ユーザー管理
  'pages.system.user.create.title': 'ユーザーの新規作成',
  'pages.system.user.edit.title': 'ユーザーの編集：{name}',
  'pages.system.user.search.placeholder':
    'ユーザー名 / ニックネーム / メールアドレス / 電話番号',
  'pages.system.user.column.username': 'ユーザー名',
  'pages.system.user.column.nickname': 'ニックネーム',
  'pages.system.user.column.email': 'メールアドレス',
  'pages.system.user.column.phone': '電話番号',
  'pages.system.user.column.gender': '性別',
  'pages.system.user.column.isAdmin': '管理者',
  'pages.system.user.tag.superAdmin': 'スーパー管理者',
  'pages.system.user.tag.normal': '一般ユーザー',
  'pages.system.user.tag.machine': 'マシンアカウント',
  'pages.system.user.action.resetPassword': 'パスワードのリセット',
  'pages.system.user.action.bindRoles': 'ロールの割り当て',
  'pages.system.user.action.changeStatus': 'ステータス変更',
  'pages.system.user.action.more': 'その他',
  'pages.system.user.statusChange.title': 'ユーザーステータスの変更',
  'pages.system.user.statusChange.content':
    '「{name}」のステータスを「{status}」に変更しますか？',
  'pages.system.user.statusChange.success': 'ステータスを変更しました',
  'pages.system.user.statusChange.hint':
    '無効・一時停止・退職の効果は同じです：アカウントはログインできなくなり、ログイン中のセッションも直ちに失効します。違いは記録される理由だけです。',
  'pages.system.user.action.selfBlocked':
    '自分自身のアカウントにはこの操作を実行できません',
  'pages.system.user.action.adminOnly':
    'スーパー管理者のアカウントはスーパー管理者のみが管理できます',
  'pages.system.user.form.isAdmin.adminOnly':
    'スーパー管理者の付与と取り消しはスーパー管理者のみが行えます',
  'pages.system.user.form.isAdmin.self':
    '自分自身のスーパー管理者権限は変更できません',
  'pages.system.user.form.isAdmin.revokeHint':
    'オフにするとこのユーザーのログインが失効し、再ログインが必要になります',
  'pages.system.user.reset.hint':
    'リセットするとこのユーザーのログインが失効し、新しいパスワードで再ログインする必要があります',
  'pages.system.user.reset.denied':
    'このユーザーのパスワードをリセットできません：あなたが持っていないロールを持っているか、スーパー管理者です',
  'pages.system.user.roles.ceilingHint':
    '付与できるのはあなた自身が持っているロールのみで、それ以外のロールは選択できません。相手がすでに持っているロールは維持または解除できます',
  'pages.system.user.delete.title': 'ユーザーの削除',
  'pages.system.user.delete.content':
    '削除するとこのユーザーのロール割り当てがすべて解除されます。削除しますか？',
  'pages.system.user.form.username.rule':
    '3-64 文字の英数字 / アンダースコア / ハイフン',
  'pages.system.user.form.phone.rule': '5-20 桁の数字、+ を含められます',
  'pages.system.user.form.password': 'パスワード',
  'pages.system.user.form.password.placeholder': '8-64 文字',
  'pages.system.user.form.newPassword': '新しいパスワード',
  'pages.system.user.form.confirmPassword': 'パスワードの確認',
  'pages.system.user.form.confirmPassword.placeholder':
    'パスワードをもう一度入力',
  'pages.system.user.form.confirmPassword.required':
    'パスワードをもう一度入力してください',
  'pages.system.user.form.confirmPassword.mismatch':
    '入力されたパスワードが一致しません',
  'pages.system.user.reset.title': 'パスワードのリセット：{name}',
  'pages.system.user.reset.submit': 'リセット',
  'pages.system.user.reset.success': 'パスワードをリセットしました',
  'pages.system.user.roles.title': 'ロールの割り当て：{name}',
  'pages.system.user.roles.label': '割り当て済みのロール',
  'pages.system.user.roles.placeholder': 'ロールを選択（最大 100 件）',
  'pages.system.user.roles.option': '{name}（{code}）',
  'pages.system.user.roles.optionBuiltin': '{name}（{code}）・組み込み',
  'pages.system.user.roles.success': 'ロールの割り当てを保存しました',
  'pages.system.user.roles.builtinHint':
    '組み込みロールはデフォルトで割り当てられ、解除できません',
  'pages.system.user.column.depts': '所属部門',
  'pages.system.user.search.dept': '部門を選択（下位部門を含む）',
  'pages.system.user.form.depts.tooltip':
    '複数の部門を選択できます。複数選択した場合はうち 1 つを主部門に指定します',
  'pages.system.user.form.depts.placeholder': '部門を選択（最大 20 件）',
  'pages.system.user.form.primaryDept': '主部門',
  'pages.system.user.form.primaryDept.tooltip':
    'ワークフローを開始する際、デフォルトでは主部門が発起部門になります',
  'pages.system.user.form.primaryDept.placeholder':
    '未選択の場合は最初の部門を使用します',

  // 部門管理
  'pages.system.dept.create.title': '部門の新規作成',
  'pages.system.dept.edit.title': '部門の編集：{name}',
  'pages.system.dept.search.placeholder': '部門名 / コード',
  'pages.system.dept.column.name': '部門名',
  'pages.system.dept.column.code': '部門コード',
  'pages.system.dept.column.leaders': '責任者',
  'pages.system.dept.column.memberCount': 'メンバー数',
  'pages.system.dept.column.sort': '並び順',
  'pages.system.dept.leader.inactive':
    'このユーザーは利用できない状態のため、ワークフローではスキップされます',
  'pages.system.dept.action.addChild': '下位部門を追加',
  'pages.system.dept.action.members': 'メンバー',
  'pages.system.dept.delete.title': '部門の削除',
  'pages.system.dept.delete.description':
    '部門「{name}」を削除しますか？下位部門またはメンバーが存在する場合は削除できません。',
  'pages.system.dept.form.parent': '上位部門',
  'pages.system.dept.form.parent.tooltip':
    '上位部門を変更すると、その下位部門もすべて一緒に移動します',
  'pages.system.dept.form.parent.placeholder':
    '未選択の場合はルート部門になります',
  'pages.system.dept.form.code.placeholder':
    '2-64 文字の英数字 / アンダースコア / ハイフン、任意',
  'pages.system.dept.form.code.pattern':
    '2-64 文字の英数字 / アンダースコア / ハイフン',
  'pages.system.dept.form.leaders.tooltip':
    '複数人を設定でき、選択した順に並びます。責任者はこの部門のメンバーである必要はありません',
  'pages.system.dept.form.leaders.placeholder':
    '責任者を検索して選択（最大 20 人）',
  'pages.system.dept.form.sort.tooltip':
    '同じ階層の部門はこの数値の昇順に並びます',
  'pages.system.dept.form.description': '説明',
  'pages.system.dept.member.title': '部門メンバー：{name}',
  'pages.system.dept.member.includeSub': '下位部門を含む',
  'pages.system.dept.member.add': 'メンバーを追加',
  'pages.system.dept.member.add.title': 'メンバーの追加：{name}',
  'pages.system.dept.member.add.users': 'ユーザー',
  'pages.system.dept.member.add.tooltip':
    'すでに部門にいるユーザーはスキップされます。ユーザーに主部門がない場合、この部門が主部門になります',
  'pages.system.dept.member.add.placeholder':
    'ユーザーを検索して選択（一度に最大 100 人）',
  'pages.system.dept.member.added': 'メンバーを追加しました',
  'pages.system.dept.member.remove': '除去',
  'pages.system.dept.member.remove.title': '部門からの除去',
  'pages.system.dept.member.remove.description':
    '「{user}」を部門「{dept}」から除去しますか？',
  'pages.system.dept.member.removed': '部門から除去しました',

  // ロール管理
  'pages.system.role.create.title': 'ロールの新規作成',
  'pages.system.role.edit.title': 'ロールの編集：{name}',
  'pages.system.role.search.placeholder': 'ロール名 / コード',
  'pages.system.role.column.name': 'ロール名',
  'pages.system.role.column.code': 'ロールコード',
  'pages.system.role.action.permission': '権限',
  'pages.system.role.delete.title': 'ロールの削除',
  'pages.system.role.delete.description':
    'このロールに割り当てられた全ユーザーの割り当ても解除されます。削除しますか？',
  'pages.system.role.form.code.placeholder':
    '2-64 文字の小文字英数字 / アンダースコア、作成後は変更できません',
  'pages.system.role.form.code.pattern':
    '2-64 文字の小文字英数字 / アンダースコア',
  'pages.system.role.form.code.tooltip': 'コードは作成後に変更できません',
  'pages.system.role.bizScope.label': '通知業務スコープ',
  'pages.system.role.bizScope.tooltip':
    'このロールが管理できる通知業務（biz）を制限します。空欄 = 無制限。複数ロールは和集合となり、無制限のロールが 1 つでもあれば無制限です',
  'pages.system.role.bizScope.placeholder':
    'biz 識別子を入力して Enter、空欄 = 無制限',
  'pages.system.role.bizScope.max': '最大 64 件',
  'pages.system.role.bizScope.duplicate': '項目は重複できません',
  'pages.system.role.bizScope.pattern':
    '1-64 文字の小文字英数字 / アンダースコア / ハイフン',
  'pages.system.role.bizScope.unlimited': '無制限',
  'pages.system.role.tag.builtin': '組み込み',

  // 個人設定
  'pages.account.avatar.upload': 'アバターをアップロード',
  'pages.account.avatar.hint': 'PNG / JPEG / WebP、1MB まで',
  'pages.account.avatar.type': 'PNG / JPEG / WebP 画像のみ利用できます',
  'pages.account.avatar.size': '画像は 1MB を超えられません',
  'pages.account.avatar.success': 'アバターを更新しました',
  'pages.account.base.success': '基本情報を更新しました',
  'pages.account.base.submit': '基本情報を更新',
  'pages.account.base.nickname.required': 'ニックネームを入力してください！',
  'pages.account.base.email.invalid':
    'メールアドレスの形式が正しくありません！',
  'pages.account.security.modify': '変更',
  'pages.account.security.password.title': 'アカウントパスワード',
  'pages.account.security.password.desc':
    'パスワードを定期的に変更するとアカウントを安全に保てます',
  'pages.account.security.phone.title': 'セキュリティ用電話番号',
  'pages.account.security.phone.bound': 'バインド済みの電話番号：{phone}',
  'pages.account.security.phone.unbound':
    '電話番号は未バインドです。基本設定で入力できます',
  'pages.account.security.email.title': '予備メールアドレス',
  'pages.account.security.email.bound': 'バインド済みのメールアドレス：{email}',
  'pages.account.security.email.unbound':
    'メールアドレスは未バインドです。基本設定で入力できます',
  'pages.account.security.changePassword.title': 'パスワードの変更',
  'pages.account.security.changePassword.submit': '変更を確認',
  'pages.account.security.changePassword.success': 'パスワードを変更しました',
  'pages.account.security.changePassword.oldPassword': '現在のパスワード',
  'pages.account.security.changePassword.oldPassword.placeholder':
    '現在のパスワードを入力してください',
  'pages.account.security.changePassword.oldInvalid':
    '現在のパスワードが正しくありません',
  'pages.account.menu.base': '基本設定',
  'pages.account.menu.security': 'セキュリティ設定',
  'pages.account.menu.binding': 'アカウントバインド',
  'pages.account.binding.empty': '有効化されたログイン方法はまだありません',
  'pages.account.binding.column.name': 'ログイン方法',
  'pages.account.binding.column.displayName': '外部アカウント',
  'pages.account.binding.column.bindTime': 'バインド日時',
  'pages.account.binding.column.lastLoginTime': '最終ログイン',
  'pages.account.binding.bound': 'バインド済み',
  'pages.account.binding.unbound': '未バインド',
  'pages.account.binding.action.bind': 'バインド',
  'pages.account.binding.action.unbind': 'バインド解除',
  'pages.account.binding.unbind.title': '「{name}」のバインドを解除しますか？',
  'pages.account.binding.unbind.description':
    '解除すると、この外部アカウントでは本システムにログインできなくなります。',
  'pages.account.binding.unbind.success': 'バインドを解除しました',
  'pages.account.binding.ldap.title': '{name} アカウントのバインド',
  'pages.account.binding.ldap.username': 'LDAP ユーザー名',
  'pages.account.binding.ldap.password': 'LDAP パスワード',
  'pages.account.binding.ldap.invalid':
    'LDAP ユーザー名またはパスワードが正しくありません',
  'pages.account.binding.code.title': 'コードプラットフォームアカウント',
  'pages.account.binding.code.hint':
    '各コードソース（GitLab、Gitee など）でのログイン名をバインドすると、マージリクエストでコメントコマンド（/retest、/cancel、/deploy）を使えるようになります。コマンドの権限はあなたのプラットフォームアカウントで判定されます。コードソースに認可バインドが設定されている場合は「認可してバインド」をクリックし、コードプラットフォームでログイン認可を行えば、アカウントが本人のものであることを証明できます。',
  'pages.account.binding.code.column.source': 'コードソース',
  'pages.account.binding.code.column.login': 'ログイン名',
  'pages.account.binding.code.auto': '自動マッチング、通知専用',
  'pages.account.binding.code.verified': '検証済み',
  'pages.account.binding.code.unverified': '未検証',
  'pages.account.binding.code.unverified.tooltip':
    '手入力されたログイン名はコードプラットフォームで検証されていません。このコードソースに認可バインドが設定されている場合、コメントコマンドは検証済みのバインドのみを受け付けるため、あらためて「認可してバインド」を行ってください。',
  'pages.account.binding.code.action.change': '変更',
  'pages.account.binding.code.action.authorize': '認可してバインド',
  'pages.account.binding.code.action.reauthorize': '再認可',
  'pages.account.binding.code.verifyRequired':
    'このコードソースはコードプラットフォームでのログイン認可後にバインドする必要があります。「認可してバインド」をクリックしてください',
  'pages.account.binding.code.authFailed':
    '認可バインドが完了しませんでした：認可の有効期限が切れた、すでに使用された、またはコードプラットフォームがあなたの身元を返しませんでした。あらためて実行してください',
  'pages.account.binding.code.authDenied':
    'コードプラットフォームで認可をキャンセルしたため、バインドされませんでした',
  'pages.account.binding.code.authMismatch':
    'この認可はこのページから開始されたものではないため、バインドされませんでした。あらためて「認可してバインド」をクリックしてください',
  'pages.account.binding.code.modal.title': '「{name}」のログイン名をバインド',
  'pages.account.binding.code.modal.extra':
    'このコードプラットフォームでのログイン名（ユーザー名）を入力してください。メールアドレスや表示名ではなく、大文字小文字はコードプラットフォームと同一にします。バインドできるのはあなた自身のアカウントのみです。',
  'pages.account.binding.code.login.invalid':
    'ログイン名に空白文字を含めることはできません',
  'pages.account.binding.code.taken':
    'このログイン名はすでに他のプラットフォームアカウントにバインドされています。あなた自身のログイン名かどうか確認してください。本人のものである場合は管理者に連絡してください',
  'pages.account.binding.code.unbind.title':
    '「{name}」のログイン名のバインドを解除しますか？',
  'pages.account.binding.code.unbind.description':
    '解除すると、このコードソースのマージリクエストでコメントコマンドを使用できなくなります。',

  // ログイン方法（外部ログインのアイデンティティソース）
  'pages.system.identity.action.create': 'ログイン方法の新規作成',
  'pages.system.identity.create.title': 'ログイン方法の新規作成',
  'pages.system.identity.create.success': '作成しました',
  'pages.system.identity.form.enabled.tooltip':
    'オフにすると無効状態で保存され、ログインページに表示されません。後で一覧から有効にできます',
  'pages.system.identity.edit.title': 'ログイン方法の編集：{name}',
  'pages.system.identity.type.oidc': 'OIDC',
  'pages.system.identity.type.ldap': 'LDAP',
  'pages.system.identity.type.feishu': 'Feishu',
  'pages.system.identity.type.dingtalk': 'DingTalk',
  'pages.system.identity.type.wecom': 'WeCom',
  'pages.system.identity.yes': 'はい',
  'pages.system.identity.no': 'いいえ',
  'pages.system.identity.column.name': '名称',
  'pages.system.identity.column.code': 'コード',
  'pages.system.identity.column.type': 'タイプ',
  'pages.system.identity.column.autoCreate': '自動作成',
  'pages.system.identity.column.matchEmail': 'メールでの関連付け',
  'pages.system.identity.column.identityCount': 'バインド済みアカウント',
  'pages.system.identity.disable.title':
    'ログイン方法「{name}」を無効化しますか？',
  'pages.system.identity.disable.description':
    '無効化するとログインページに表示されなくなり、ユーザーはこの方法でログインできなくなります。既存のバインドは保持されます。',
  'pages.system.identity.delete.title':
    'ログイン方法「{name}」を削除しますか？',
  'pages.system.identity.delete.description':
    '{count} 個のアカウントがバインドされており、削除するとこれらのバインドも解除されます。この方法だけでログインしているユーザーは、管理者によるパスワードのリセットが必要です。',
  'pages.system.identity.section.config': '接続設定',
  'pages.system.identity.form.code.tooltip': 'コードは作成後に変更できません',
  'pages.system.identity.form.code.pattern':
    '2-32 文字、先頭は小文字英字、小文字英字 / 数字 / アンダースコア / ハイフンのみ',
  'pages.system.identity.form.name.tooltip':
    'ログインページのボタンやログイン方法名として表示されます',
  'pages.system.identity.form.sort': '並び順',
  'pages.system.identity.form.sort.tooltip':
    'ログインページでの順序、小さいものが前にきます',
  'pages.system.identity.form.autoCreate.hint':
    '外部アカウントがユーザーにバインドされていない場合はユーザーを自動作成します：デフォルトのロールを付与し、利用可能なパスワードはありません',
  'pages.system.identity.form.matchEmail.hint':
    '未バインドの場合、検証済みのメールアドレスで既存ユーザーに関連付けます。スーパー管理者には適用されません',
  'pages.system.identity.form.secret.keep':
    '設定済み。空欄の場合は変更されません',
  'pages.system.identity.form.issuer.pattern':
    'https:// で始まるアドレスである必要があります',
  'pages.system.identity.form.usernameClaim': 'ユーザー名クレーム',
  'pages.system.identity.form.dingtalkCorpId.hint':
    'この組織のメンバーのみログインを許可します',
  'pages.system.identity.form.ldapUrl': 'サーバーアドレス',
  'pages.system.identity.form.ldapUrl.pattern':
    'ldap:// または ldaps:// で始まるアドレスである必要があります',
  'pages.system.identity.form.ldapStartTls.hint':
    'ldap:// で接続した後に TLS へアップグレードします',
  'pages.system.identity.form.ldapSkipVerify': '証明書検証をスキップ',
  'pages.system.identity.form.ldapSkipVerify.hint':
    '自己署名証明書を使う社内ネットワークでのみ使用してください：検証しない場合、サーバーが偽装されるおそれがあり、パスワードが漏洟するリスクがあります',
  'pages.system.identity.form.ldapBindDn': 'バインド DN',
  'pages.system.identity.form.ldapBindPassword': 'バインドパスワード',
  'pages.system.identity.form.ldapBaseDn': 'Base DN',
  'pages.system.identity.form.ldapUserFilter': 'ユーザーフィルター',
  'pages.system.identity.form.ldapUserFilter.pattern':
    'プレースホルダー {username} を含む必要があります',
  'pages.system.identity.form.ldapUsernameAttr': 'ユーザー名属性',
  'pages.system.identity.form.ldapNameAttr': '氏名属性',
  'pages.system.identity.form.ldapEmailAttr': 'メール属性',
  'pages.system.identity.form.callback': 'コールバックアドレス',
  'pages.system.identity.form.callback.hint.oidc':
    'アイデンティティプロバイダーでリダイレクト URI（Redirect URI）として登録してください',
  'pages.system.identity.form.callback.hint.feishu':
    'Feishu オープンプラットフォームの該当アプリの「セキュリティ設定 → リダイレクト URL（安全设置 → 重定向 URL）」に追加してください',
  'pages.system.identity.form.callback.hint.dingtalk':
    'DingTalk オープンプラットフォームの該当アプリの「ログインと共有 → コールバックドメイン（登录与分享 → 回调域名）」に追加してください',
  'pages.system.identity.form.callback.hint.wecom':
    'WeCom の該当アプリの「WeCom 認可ログイン（企业微信授权登录）」でこのドメインを信頼ドメイン（可信域名）に設定し、本システムサーバーの送信元 IP を「企業信頼 IP（企业可信IP）」に追加してください',

  // ログインログ
  'pages.system.loginLog.column.result': 'ログイン結果',
  'pages.system.loginLog.column.ip': 'IP アドレス',
  'pages.system.loginLog.column.loginTime': 'ログイン日時',

  // ロール権限
  'pages.system.permission.tab.elements': 'ページ要素',
  'pages.system.permission.tab.apis': 'API 権限',
  'pages.system.permission.desc.elements':
    'このページ内で許可する操作にチェックを入れます。すべてチェックしない場合は読み取り専用アクセスになります。',
  'pages.system.permission.desc.apis':
    'チェックするとそのまま権限が付与されます。メニュー / 要素に自動連動する API はロックされ、対応するチェックを外すとロックが解除されます。',
  'pages.system.permission.tip.noApis':
    'この要素にバインドされた API はありません',
  'pages.system.permission.tip.apis': 'この要素に関連する API：',
  'pages.system.permission.tip.apiPath': 'API パス：{path}',
  'pages.system.permission.tip.apiMethod': 'API メソッド：{method}',
  'pages.system.permission.origin.menuDefault': 'ページデフォルト',
  'pages.system.permission.origin.menuDefaultOf': 'ページデフォルト・{name}',
  'pages.system.permission.save.title': '権限の保存',
  'pages.system.permission.save.content':
    '現在のチェック内容でこのロールの権限をすべて上書きします。保存しますか？',
  'pages.system.permission.saved': '権限を保存しました',
  'pages.system.permission.readonly':
    '現在のロールは組み込みロールのため、権限を変更できるのはスーパー管理者だけで、以下の内容は閲覧のみ可能です。',
  'pages.system.permission.loadFailed': '権限の読み込みに失敗しました',
  'pages.system.permission.retry': '再試行',
  'pages.system.permission.extra':
    'その他の権限（現在のフロントエンドには未収録。保存時にそのまま保持されます）：',

  // システム設定
  'pages.system.config.readonly':
    '現在のロールには「システム設定の編集」権限がないため、以下の内容は閲覧のみ可能です。',
  'pages.system.config.submit': '設定を保存',
  'pages.system.config.saved': 'システム設定を保存しました',
  'pages.system.config.title.label': 'システムタイトル',
  'pages.system.config.title.placeholder':
    'ヘッダー、ブラウザのタブ、ログインページに表示されます。空欄の場合はデフォルトのタイトルを使用します',
  'pages.system.config.subTitle.label': 'システムサブタイトル',
  'pages.system.config.subTitle.placeholder':
    'タイトルの横に表示される補足の小さい文字。空欄の場合は表示されません',
  'pages.system.config.logo.label': 'システムロゴ',
  'pages.system.config.logo.mode.url': '画像 URL',
  'pages.system.config.logo.mode.upload': 'ローカルアップロード',
  'pages.system.config.logo.preview': 'ロゴプレビュー',
  'pages.system.config.logo.urlPlaceholder':
    'https://example.com/logo.svg。空欄の場合はデフォルトのロゴを使用します',
  'pages.system.config.logo.uploadButton': 'ローカル画像をアップロード',
  'pages.system.config.logo.hint':
    'PNG / JPEG / SVG / WebP / ICO、2MB 以下。アップロード後、設定の保存で反映されます',
  'pages.system.config.logo.unsupported':
    'サポートされていない画像形式 {type} です。PNG / JPEG / SVG / WebP / ICO のみ利用できます',
  'pages.system.config.logo.unknownType': '(不明)',
  'pages.system.config.logo.tooLarge': '画像サイズは 2MB を超えられません',
  'pages.system.config.logo.uploaded':
    'ロゴをアップロードしました。設定を保存すると反映されます',
  'pages.system.config.logo.uploadFailed':
    'アップロードに失敗しました。再試行してください',
  'pages.system.config.footer.label': 'フッター文言',
  'pages.system.config.footer.placeholder':
    'ページ下部に表示される著作権 / 説明の文字。空欄の場合はデフォルトを使用します',

  // ヘッダー / AI アシスタント
  'component.avatar.settings': 'アカウント設定',
  'component.avatar.logout': 'ログアウト',
  'component.avatar.logout.confirm': '現在のログインを終了しますか？',
  'component.chat.title': 'AI アシスタント',
  'component.chat.newConversationPlain': '新しい会話',
  'component.chat.create': '新しい会話を作成',
  'component.chat.group.today': '今日',
  'component.chat.group.yesterday': '昨日',
  'component.chat.group.earlier': 'それより前',
  'component.chat.placeholder':
    '何か質問するか、アシスタントに操作を実行させましょう…',
  'component.chat.thinking': '思考プロセス',
  'component.chat.steps': '操作ステップ',
  'component.chat.steps.summary': '{count} 個のツールを呼び出しました',
  'component.chat.steps.failed': '{count} 件失敗',
  'component.chat.steps.running': '実行中：{name}（ステップ {index}）',
  'component.chat.pendingNotice':
    '確認待ちの操作があります。新しいメッセージを送信すると自動的にキャンセルされます。',
  'component.chat.confirm.title':
    'この操作はデータを変更します。確認してから実行してください',
  'component.chat.confirm.approve': '実行を確認',
  'component.chat.confirm.reject': '拒否',
  'component.chat.step.input': 'パラメータ',
  'component.chat.confirm.intent': '実行内容の説明',
  'component.chat.plan': 'プランリスト',
  'component.chat.feedback.up': '役に立った',
  'component.chat.feedback.down': '役に立たなかった',
  'component.chat.exportEval': '評価ケースとしてエクスポート',
  'component.chat.exportEval.source': 'アシスタント会話',
  'component.chat.step.output': '結果',
  'component.chat.step.pending': '確認待ち',
  'component.chat.step.approved': '実行中',
  'component.chat.step.rejected': '拒否済み',
  'component.chat.step.denied': '権限なし',
  'component.chat.step.succeeded': '完了',
  'component.chat.step.failed': '失敗',
  'component.chat.step.cancelled': 'キャンセル済み',
  'component.chat.error.disabled':
    'AI アシスタントにモデルサービスが未設定です。管理者に連絡してください。',
  'component.chat.error.unavailable':
    'AI サービスが未デプロイか一時的に利用できません。管理者に連絡してください。',
  'component.chat.error.busy':
    'この会話は応答中です。しばらくしてからもう一度お試しください。',
  'component.chat.error.notPending':
    'この操作はすでに処理されており、再度確認する必要はありません。',
  'component.chat.error.generic':
    'アシスタントのリクエストに失敗しました。再試行してください。',
  'component.chat.error.loadFailed': '会話の読み込みに失敗しました',
  'component.chat.deleteConfirm': 'この会話を削除しますか？',
  'component.chat.stopped': '停止しました',
  'component.chat.prompt.recent': '最近の質問',
  'component.chat.prompt.alert':
    '現在発報しているアラートは？深刻度別にまとめて',
  'component.chat.prompt.ticket': '私が対応すべきチケットは？',
  'component.chat.prompt.k8s':
    '各 K8s クラスタのノードとワークロードは健全ですか？',
  'component.chat.prompt.incident':
    '最近の未クローズのインシデントは？経過はどうですか？',
  'component.chat.prompt.knowledge':
    'ナレッジベースでよくある故障の処理マニュアルを探してください',
  'component.chat.prompt.cmdb': 'CMDB の各モデルのリソース数を集計してください',
  'component.chat.greeting.night': '夜ふかしですね、{name}',
  'component.chat.greeting.morning': 'おはようございます、{name}',
  'component.chat.greeting.noon': 'こんにちは、{name}',
  'component.chat.greeting.afternoon': 'こんにちは、{name}',
  'component.chat.greeting.evening': 'こんばんは、{name}',
  'component.chat.intro':
    'アラートの確認、チケット、クラスタの巡回、ナレッジベースの検索など、何でも直接聞いてください。データを変更する操作は、事前にあなたの確認を求めます。',
  'component.chat.inputHint':
    'Enter で送信 · Shift + Enter で改行 · ↑ で履歴の質問',
  'component.chat.disclaimer':
    '内容は AI が生成しています。重要な操作の前には確認してください',
  'component.chat.prompt.alert.label': 'アラート状況',
  'component.chat.prompt.ticket.label': '自分のチケット',
  'component.chat.prompt.k8s.label': 'クラスタ巡回',
  'component.chat.prompt.incident.label': 'インシデントフォロー',
  'component.chat.prompt.knowledge.label': 'ナレッジ検索',
  'component.chat.prompt.cmdb.label': 'リソース棚卸',
  'component.chat.reedit': '再編集',
  'component.chat.copyFailed':
    'コピーに失敗しました。テキストを選択して手動でコピーしてください',
  'component.chat.scrollBottom': '一番下へ',

  // リクエストエラー（requestErrorConfig / request.ts）
  'app.request.httpFailed': 'リクエスト失敗（HTTP {status}）',
  'app.request.retry': 'リクエストに失敗しました。再試行してください',
  'app.request.tooFrequent':
    'リクエストが多すぎます。しばらくしてからもう一度お試しください',
  'app.profile.loadFailed':
    'ログイン情報の読み込みに失敗しました。しばらくしてからもう一度お試しください',
  'app.profile.retry': '再読み込み',
  'app.request.noResponse': 'サーバーから応答がありません。再試行してください',
  'app.request.error': 'リクエストエラーです。再試行してください',
  // ドメインエラーコード文言 + バックエンドの具体的理由の連結（domainRequest / k8s request）
  'app.request.withDetail': '{text}：{detail}',
  'app.mfaEnrollmentRequired':
    'このアカウントでは多要素認証の有効化が求められています。先にセキュリティ設定で有効化してから、他の機能を利用してください',
  'pages.system.user.column.mfa': '多要素認証',
  'pages.system.user.mfa.on': '有効',
  'pages.system.user.mfa.off': '無効',
  'pages.system.user.action.resetMfa': '多要素認証のリセット',
  'pages.system.user.resetMfa.title': '{name} の多要素認証をリセットしますか？',
  'pages.system.user.resetMfa.content':
    'このユーザーのワンタイムパスワード、すべてのパスキーとリカバリーコードを削除し、全セッションからログアウトします。その後このユーザーは、多要素認証を再度有効化するまでパスワードのみでログインできます。先に相手の身元を確認してください。',
  'pages.system.user.resetMfa.success': '多要素認証をリセットしました',
  'pages.login.mfa.title': '多要素認証',
  'pages.login.mfa.totp.hint':
    '認証アプリに表示された 6 桁の認証コードを入力してください',
  'pages.login.mfa.recovery.hint':
    '未使用のリカバリーコードを 1 つ入力してください。各リカバリーコードは 1 回しか使えません',
  'pages.login.mfa.passkey.hint':
    '登録済みのパスキーまたはセキュリティキーで認証を完了してください',
  'pages.login.mfa.recovery.placeholder':
    'リカバリーコード（例：abcd-efgh-ijkl-mnop）',
  'pages.login.mfa.verify': '認証',
  'pages.login.mfa.usePasskey': 'パスキーを使用',
  'pages.login.mfa.useRecovery': 'リカバリーコードを使用',
  'pages.login.mfa.useTotp': '認証コードを使用',
  'pages.login.mfa.backToPasskey': 'パスキー認証に戻る',
  'pages.login.mfa.restart': 'ログインに戻る',
  'pages.login.mfa.expired':
    '認証がタイムアウトしたか、試行回数が多すぎます。再ログインしてください',
  'pages.login.mfa.invalid':
    '認証に通りませんでした：コードが正しくない、期限切れ、または使用直後です。再試行してください',
  'pages.login.mfa.recoveryLow':
    'リカバリーコードは残り {count} 個です。早めに「アカウント設定 → セキュリティ設定」で再生成してください',
  'pages.mfa.title': '多要素認証',
  'pages.mfa.status.on': '有効',
  'pages.mfa.status.off': '無効',
  'pages.mfa.desc':
    '有効にすると、ログイン時にパスワード（またはサードパーティログイン）に加えて、もう 1 つの認証方法を通過する必要があり、アカウントがより安全になります。',
  'pages.mfa.totp.title': 'ワンタイムパスワード',
  'pages.mfa.totp.on': '有効化、有効化日時 {time}',
  'pages.mfa.totp.off':
    '認証アプリ（Google Authenticator、Microsoft Authenticator など）で 6 桁の認証コードを生成します',
  'pages.mfa.totp.unavailable':
    'サーバーにクレデンシャル暗号化のマスターキーが設定されていないため、現在一時的にワンタイムパスワードをバインドできません。管理者に連絡してください',
  'pages.mfa.totp.enabled': 'ワンタイムパスワードを有効にしました',
  'pages.mfa.totp.remove.title': 'ワンタイムパスワードを削除しますか？',
  'pages.mfa.totp.enroll.title': 'ワンタイムパスワードのバインド',
  'pages.mfa.totp.enroll.scan':
    '認証アプリで下の QR コードをスキャンしてください',
  'pages.mfa.totp.enroll.manual':
    'スキャンできない場合は、このキーを手動で入力してください',
  'pages.mfa.totp.enroll.code':
    'その後、アプリに表示された 6 桁の認証コードを入力してバインドを完了します',
  'pages.mfa.passkey.title': 'パスキー',
  'pages.mfa.passkey.count': '{count} 件登録済み',
  'pages.mfa.passkey.off':
    '端末の指紋、顔認証、システムのパスワード、またはハードウェアセキュリティキーで認証します。認証コードの入力は不要です',
  'pages.mfa.passkey.unavailable':
    'サーバーにパスキーが設定されていません。管理者に連絡してください',
  'pages.mfa.passkey.unsupported':
    '現在のブラウザまたはアクセス方法はパスキーに対応していません（比較的新しいブラウザと https でのアクセスが必要です）',
  'pages.mfa.passkey.limit': 'パスキーは最大 {max} 件まで登録できます',
  'pages.mfa.passkey.cancelled':
    'パスキー認証がキャンセルされたか、タイムアウトしました',
  'pages.mfa.passkey.failed':
    'パスキーを使用できません。別の認証方法をお試しください',
  'pages.mfa.passkey.duplicate': 'このパスキーはすでに登録されています',
  'pages.mfa.passkey.added': 'パスキーを登録しました',
  'pages.mfa.passkey.remove.title': 'パスキー「{name}」を削除しますか？',
  'pages.mfa.passkey.item.used': '{created} に登録、最終使用 {used}',
  'pages.mfa.passkey.item.unused': '{created} に登録、未使用',
  'pages.mfa.passkey.add.title': 'パスキーの登録',
  'pages.mfa.passkey.add.desc':
    '見分けやすい名前を付けてください。確定後はブラウザの案内に従って登録を完了します。',
  'pages.mfa.passkey.add.placeholder': '例：オフィスの PC、YubiKey',
  'pages.mfa.passkey.add.submit': '次へ',
  'pages.mfa.recovery.title': 'リカバリーコード',
  'pages.mfa.recovery.left':
    '認証アプリやキーが手元にないときのログインに使います。各 1 回のみ使用可能。残り {count} 個',
  'pages.mfa.recovery.regenerate.title': 'リカバリーコードを再生成しますか？',
  'pages.mfa.recovery.regenerate.content':
    '既存のリカバリーコードはすべて無効になります。',
  'pages.mfa.recovery.show.title': 'リカバリーコードの保存',
  'pages.mfa.recovery.show.desc':
    'これらのリカバリーコードは今回しか表示されません。安全な場所（パスワードマネージャーなど）に保存してください。認証アプリやキーを失くしたとき、これらがご自身でアカウントを取り戻す唯一の手段になります。',
  'pages.mfa.recovery.show.done': '完了',
  'pages.mfa.recovery.show.copy': 'コピー',
  'pages.mfa.recovery.show.copied': 'コピーしました',
  'pages.mfa.recovery.show.copyFailed':
    'コピーに失敗しました。書き写すかダウンロードしてください',
  'pages.mfa.recovery.show.download': 'ダウンロード',
  'pages.mfa.recovery.show.saved': 'これらのリカバリーコードを保存しました',
  'pages.mfa.remove.content':
    '削除すると、ログイン時にこの方法で認証できなくなります。',
  'pages.mfa.remove.last':
    'これは最後の認証方法です：削除すると多要素認証もオフになり、リカバリーコードも無効になり、ログインにはパスワードだけが必要になります。',
  'pages.mfa.removed': '削除しました',
  'pages.mfa.action.enable': '有効化',
  'pages.mfa.action.remove': '削除',
  'pages.mfa.action.add': '追加',
  'pages.mfa.action.regenerate': '再生成',
  'pages.mfa.verify.title': '本人確認',
  'pages.mfa.verify.desc':
    '多要素認証の設定を変更する前に、既存の認証方法で一度認証してください。10 分間は再認証は不要です。リカバリーコードで認証すると、そのコードは消費されます。',
  'pages.mfa.verify.placeholder': '6 桁の認証コードまたはリカバリーコード',
};
