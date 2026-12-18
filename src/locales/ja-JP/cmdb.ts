/** CMDB：メニュー / 要素権限 / リソースモデル / リソース / 関連 / 履歴 */
export default {
  'menu.cmdb': 'リソース管理',
  'menu.cmdb.search': '全体検索',
  'menu.cmdb.ci': 'リソースインスタンス',
  'menu.cmdb.ci-detail': 'リソース詳細',
  'menu.cmdb.model': 'モデル管理',
  'permission.cmdb.model.create': 'モデルの新規作成',
  'permission.cmdb.model.edit': 'モデルの編集',
  'permission.cmdb.model.delete': 'モデルの削除',
  'permission.cmdb.model.field': 'フィールドの管理',
  'permission.cmdb.model.relation_type': '関連タイプの管理',
  'permission.cmdb.ci.create': 'リソースの新規作成',
  'permission.cmdb.ci.edit': 'リソースの編集',
  'permission.cmdb.ci.transition': 'リソースステータスの変更',
  'permission.cmdb.ci.delete': 'リソースの削除',
  'permission.cmdb.ci.purge': 'リソースの完全削除',
  'permission.cmdb.ci.link': 'リソース関連の管理',

  'enum.cmdb.category.compute': 'コンピュート',
  'enum.cmdb.category.network': 'ネットワーク',
  'enum.cmdb.category.storage': 'ストレージ',
  'enum.cmdb.category.cloud': 'クラウドリソース',
  'enum.cmdb.category.component': 'コンポーネント',
  'enum.cmdb.category.other': 'その他',
  'enum.cmdb.modelStatus.1': '有効',
  'enum.cmdb.modelStatus.2': '無効',
  'enum.cmdb.fieldOwner.manual': '手動管理',
  'enum.cmdb.fieldOwner.sync': '同期（読み取り専用）',
  'enum.cmdb.fieldOwner.both': '同期（上書き可）',
  'enum.cmdb.fieldType.multi_enum': '複数選択',
  'enum.cmdb.cardinality.one_to_one': '1対1',
  'enum.cmdb.cardinality.one_to_many': '1対多',
  'enum.cmdb.cardinality.many_to_many': '多対多',
  'enum.cmdb.onDelete.restrict': '退役禁止',
  'enum.cmdb.onDelete.cascade_retire': 'カスケード退役',
  'enum.cmdb.ciStatus.planning': '計画中',
  'enum.cmdb.ciStatus.active': '使用中',
  'enum.cmdb.ciStatus.maintenance': 'メンテナンス中',
  'enum.cmdb.ciStatus.retired': '退役済み',
  'enum.cmdb.action.create': '作成',
  'enum.cmdb.action.update': '更新',
  'enum.cmdb.action.transition': 'ステータス変更',
  'enum.cmdb.action.delete': '削除',
  'enum.cmdb.action.restore': '復元',
  'enum.cmdb.action.purge': '完全削除',
  'enum.cmdb.action.link': '関連付け',
  'enum.cmdb.action.unlink': '関連解除',
  'enum.cmdb.schemaTarget.group': 'グループ',
  'enum.cmdb.schemaTarget.model': 'モデル',
  'enum.cmdb.schemaTarget.field': 'フィールド',
  'enum.cmdb.schemaTarget.relation_type': '関連タイプ',
  'enum.cmdb.schemaTarget.unique_rule': '一意ルール',

  'pages.cmdb.model.tab.models': 'モデル',
  'pages.cmdb.model.tab.relationTypes': '関連タイプ',
  'pages.cmdb.model.create.title': 'モデルの新規作成',
  'pages.cmdb.model.edit.title': 'モデルの編集：{name}',
  'pages.cmdb.model.search.placeholder': 'モデルコード / 名称',
  'pages.cmdb.model.column.code': 'モデルコード',
  'pages.cmdb.model.column.name': 'モデル名',
  'pages.cmdb.model.column.category': '分類',
  'pages.cmdb.model.column.ciCount': 'リソース数',
  'pages.cmdb.model.column.description': '説明',
  'pages.cmdb.model.column.icon': 'アイコン',
  'pages.cmdb.model.form.code.placeholder':
    '先頭は小文字の英字、英数字とアンダースコア、2-64 文字',
  'pages.cmdb.model.form.code.pattern':
    '先頭は小文字の英字。以降は小文字英字・数字・アンダースコアのみ、2-64 文字',
  'pages.cmdb.model.form.icon.placeholder':
    'antd のアイコン名（例: hdd、cloud）',
  'pages.cmdb.model.tag.builtin': '組み込み',
  'pages.cmdb.model.tag.custom': 'カスタム',
  'pages.cmdb.model.action.fields': 'フィールド',
  'pages.cmdb.model.action.disable': '無効化',
  'pages.cmdb.model.action.enable': '有効化',
  'pages.cmdb.model.delete.title': 'モデルの削除',
  'pages.cmdb.model.disableConfirm.title': 'モデルの無効化',
  'pages.cmdb.model.disableConfirm.description':
    '無効にするとこのタイプのリソースインスタンスを新規作成できなくなります。無効にしますか？',
  'pages.cmdb.model.delete.description':
    'リソースが残っている、または関連タイプから参照されているタイプは削除できません。削除しますか？',

  'pages.cmdb.field.drawer.title': 'フィールド設計：{name}',
  'pages.cmdb.field.create.title': 'フィールドの新規作成',
  'pages.cmdb.field.edit.title': 'フィールドの編集：{name}',
  'pages.cmdb.field.column.unique': '一意',
  'pages.cmdb.field.column.owner': '帰属',
  'pages.cmdb.field.column.listVisible': 'リスト表示',
  'pages.cmdb.field.column.sort': '並び順',
  'pages.cmdb.field.column.rule': 'ルール',
  'pages.cmdb.field.form.code.pattern':
    '先頭は小文字の英字。以降は小文字英字・数字・アンダースコアのみ、1-64 文字',
  'pages.cmdb.field.form.group': 'フィールドグループ',
  'pages.cmdb.field.form.multiple': '複数選択を許可',
  'pages.cmdb.field.form.multiple.tooltip':
    'オンにすると複数の選択肢を同時に選べ、複数選択タイプとして保存されます。作成後は変更できません',
  'pages.cmdb.field.form.defaultValue': 'デフォルト値',
  'pages.cmdb.field.form.defaultValue.tooltip':
    '新規リソース作成時にこのフィールドが未入力ならこの値を使用します。新規作成時のみ有効で、既存のリソースは変更されません',
  'pages.cmdb.field.form.defaultValue.notInOptions':
    'デフォルト値は選択肢にある実際の値である必要があります',
  'pages.cmdb.field.tag.deprecated': '非推奨',
  'pages.cmdb.field.deprecate.title': 'フィールドの非推奨化',
  'pages.cmdb.field.deprecate.description':
    '非推奨化すると表示も検証も行われず、既存データは保持されます。非推奨にしますか？',
  'pages.cmdb.field.deprecate.action': '非推奨化',

  'pages.cmdb.relationType.create.title': '関連タイプの新規作成',
  'pages.cmdb.relationType.edit.title': '関連タイプの編集：{name}',
  'pages.cmdb.relationType.column.code': '関連コード',
  'pages.cmdb.relationType.column.name': '関連名',
  'pages.cmdb.relationType.column.forwardName': '正方向名称',
  'pages.cmdb.relationType.column.backwardName': '逆方向名称',
  'pages.cmdb.relationType.column.srcModel': 'ソース側タイプ',
  'pages.cmdb.relationType.column.dstModel': 'ターゲット側タイプ',
  'pages.cmdb.relationType.column.cardinality': '多重度',
  'pages.cmdb.relationType.column.onDelete': '退役ポリシー',
  'pages.cmdb.relationType.column.relationCount': '関連数',
  'pages.cmdb.relationType.form.forwardName.tooltip':
    'ソース側リソースの詳細ページに表示されるパネル名。例：「取り付けられたコンポーネント」',
  'pages.cmdb.relationType.form.backwardName.tooltip':
    'ターゲット側リソースの詳細ページに表示されるパネル名。例：「取り付け先」',
  'pages.cmdb.relationType.form.anyModel': '任意タイプ',
  'pages.cmdb.relationType.form.cardinality.tooltip':
    '1 対多：1 つのソースが複数のターゲットと関連でき、各ターゲットは 1 つのソースにのみ属します',
  'pages.cmdb.relationType.delete.title': '関連タイプの削除',
  'pages.cmdb.relationType.delete.description':
    '関連インスタンスが残っているタイプは削除できません。削除しますか？',

  'pages.cmdb.ci.models.title': 'モデル',
  'pages.cmdb.ci.models.empty': '先にモデル管理でモデルを作成してください',
  'pages.cmdb.ci.create.title': '{model}を新規作成',
  'pages.cmdb.ci.preview.title': 'フォームプレビュー · {model}',
  'pages.cmdb.ci.preview.validate': 'フォームを検証',
  'pages.cmdb.ci.preview.close': '閉じる',
  'pages.cmdb.ci.preview.passed':
    '検証に合格しました。プレビューではデータを保存しません',
  'pages.cmdb.ci.preview.hint':
    '{model}を新規作成するフォームです。試しに入力して検証できます。データは保存されず、担当者と参照フィールドには候補がありません。',
  'pages.cmdb.ci.edit.title': 'リソースの編集：{name}',
  'pages.cmdb.ci.search.placeholder': '名称 / 外部識別子',
  'pages.cmdb.ci.column.name': '名称',
  'pages.cmdb.ci.column.model': 'タイプ',
  'pages.cmdb.ci.column.env': '環境',
  'pages.cmdb.ci.column.owner': '担当者',
  'pages.cmdb.ci.column.tags': 'タグ',
  'pages.cmdb.ci.column.source': 'ソース',
  'pages.cmdb.ci.column.externalId': '外部識別子',
  'pages.cmdb.ci.column.version': 'バージョン',
  'pages.cmdb.ci.form.tags.placeholder': '入力して Enter でタグを追加',
  'pages.cmdb.ci.form.attrs': '属性',
  'pages.cmdb.ci.form.ref.placeholder': '名称を入力して検索',
  'pages.cmdb.ci.delete.title': 'リソースの削除',
  'pages.cmdb.ci.delete.description':
    '関連が残っているリソースは削除できません。先に関連を解除してください。削除されたリソースはごみ箱に入ります。削除しますか？',
  'pages.cmdb.ci.stale': '古い',
  'pages.cmdb.ci.conflict':
    'このリソースは他のユーザーによって変更されました。更新して再試行してください',

  'pages.cmdb.detail.tab.relations': '関連',
  'pages.cmdb.detail.tab.history': '変更履歴',
  'pages.cmdb.detail.section.basic': '基本情報',
  'pages.cmdb.detail.section.attrs': '属性',
  'pages.cmdb.detail.transition': 'ステータス変更',
  'pages.cmdb.detail.transition.confirm':
    'ステータスを「{status}」に変更しますか？退役時は関連ポリシーに従ってカスケード処理されます。',
  'pages.cmdb.detail.relation.link': '既存を関連付け',
  'pages.cmdb.detail.relation.createAndLink': '新規作成して関連付け',
  'pages.cmdb.detail.relation.unlink': '解除',
  'pages.cmdb.detail.relation.unlink.title': '「{name}」との関連を解除',
  'pages.cmdb.detail.relation.unlink.confirm':
    '関連だけを解除し、リソースは削除しません。解除しますか？',
  'pages.cmdb.detail.relation.move': '移動',
  'pages.cmdb.detail.relation.move.title': '関連の移動：{name}',
  'pages.cmdb.detail.relation.move.target': '移動先',
  'pages.cmdb.detail.relation.link.title': '既存リソースを関連付け：{panel}',
  'pages.cmdb.detail.relation.link.model': 'モデル',
  'pages.cmdb.detail.relation.link.targets': 'ターゲットリソース',
  'pages.cmdb.detail.relation.link.targets.placeholder':
    '名称を入力して検索、複数選択可',
  'pages.cmdb.detail.relation.linked': '{count} 件を関連済み',
  'pages.cmdb.detail.relation.empty': '関連リソースはありません',
  'pages.cmdb.detail.relation.targetModel': '対向タイプ',
  'pages.cmdb.detail.history.column.action': 'アクション',
  'pages.cmdb.detail.history.column.operator': '実行者',
  'pages.cmdb.detail.history.column.source': 'ソース',
  'pages.cmdb.detail.history.column.diff': '変更内容',
  'pages.cmdb.detail.history.column.time': '時刻',
  'pages.cmdb.detail.notFound': 'リソースが存在しないか削除されました',
  'pages.cmdb.detail.loadFailed': '読み込みに失敗しました。再試行してください',
  'pages.cmdb.detail.retry': '再試行',

  'permission.cmdb.ci.import': 'リソースのインポート',
  'permission.cmdb.ci.export': 'リソースのエクスポート',
  'pages.cmdb.import.title': '{model}をインポート',
  'pages.cmdb.import.action': 'インポート',
  'pages.cmdb.export.action': 'エクスポート',
  'pages.cmdb.import.upload': 'CSV / JSON ファイルを選択',
  'pages.cmdb.import.hint':
    'CSV の先頭行はヘッダーです（name は必須。関係列は rel:<関連タイプ>:<方向>[:<対向タイプ>] で、セルには対向名をセミコロン区切りで複数指定可。名前自体にセミコロンを含む場合は rel1: 列を使用し、1 セルに 1 つの名前）。またはエクスポート形式の JSON ファイル。先にドライランでプレビューしてからインポートを確定してください。',
  'pages.cmdb.import.parseError': '{row} 行目の解析に失敗しました：{message}',
  'pages.cmdb.import.empty': 'ファイルにデータ行がありません',
  'pages.cmdb.import.preview':
    'ドライラン結果：新規作成 {created}、更新 {updated}、変更なし {skipped}、エラー {failed}',
  'pages.cmdb.import.result':
    'インポート完了：新規作成 {created}、更新 {updated}、変更なし {skipped}、失敗 {failed}',
  'pages.cmdb.import.relationFailed':
    '；このうち {n} 行はリソースが書き込まれましたが関連は作成されませんでした',
  'pages.cmdb.import.confirm': 'インポートを確定',
  'pages.cmdb.import.column.row': '行',
  'pages.cmdb.import.column.name': '名称',
  'pages.cmdb.import.column.action': 'アクション',
  'pages.cmdb.import.column.message': '説明',
  'enum.cmdb.importAction.create': '新規作成',
  'enum.cmdb.importAction.update': '更新',
  'enum.cmdb.importAction.skip': '変更なし',
  'enum.cmdb.importAction.error': 'エラー',

  'permission.cmdb.model.view': '詳細レイアウトの設定',
  'permission.cmdb.model.scope': 'データ範囲の設定',
  'permission.cmdb.model.export': 'モデル定義のエクスポート',
  'permission.cmdb.model.import': 'モデル定義のインポート',
  'pages.cmdb.model.action.view': 'レイアウト',
  'pages.cmdb.model.tab.scopes': 'データ範囲',
  'pages.cmdb.model.tab.envs': '環境',
  'pages.cmdb.env.create.title': '環境の新規作成',
  'pages.cmdb.env.edit.title': '環境の編集：{code}',
  'pages.cmdb.env.column.code': '環境コード',
  'pages.cmdb.env.column.name': '名称',
  'pages.cmdb.env.column.sort': '順序',
  'pages.cmdb.env.column.usage': '使用状況',
  'pages.cmdb.env.usage':
    'リソース {cis} · 採集ソース {sources} · コンテナクラスタ {clusters}',
  'pages.cmdb.env.form.code.hint':
    'リソース・採集ソース・コンテナクラスタの「環境」フィールドの値です。そのまま照合され、大文字小文字を区別します。作成後は変更できません',
  'pages.cmdb.env.form.code.pattern': '空白文字を含めることはできません',
  'pages.cmdb.env.form.sort.hint':
    '選択肢は順序の昇順で表示されます。デフォルトは 500',
  'pages.cmdb.env.delete.confirm': '環境 {code} を削除しますか？',
  'pages.cmdb.env.delete.inUse':
    'リソース・採集ソース・コンテナクラスタでまだ使用されているため削除できません',
  'pages.cmdb.env.notice.loose':
    'ここで管理する環境は、リソース・採集ソース・コンテナクラスタの「環境」フィールドの選択肢になります。現在は自由入力が許可されています。辞書の値のみに制限するには、core 設定で cmdb.env_strict を有効にしてください。',
  'pages.cmdb.env.notice.strict':
    '厳格モードが有効です（cmdb.env_strict）：リソースと採集ソースの環境は、ここにある有効な項目からのみ選択できます。コンテナクラスタは制限されません。',
  'pages.cmdb.env.input.hint':
    '選択肢はモデル管理の「環境」タブから取得されます。直接入力もできます',
  'pages.cmdb.env.input.strict':
    '厳格モード：環境辞書の有効な項目からのみ選択できます',
  'pages.cmdb.env.input.placeholder': '環境コードを選択または入力',
  'pages.cmdb.view.drawer.title': '詳細レイアウト：{name}',
  'pages.cmdb.view.default':
    '現在はデフォルトのレイアウトです（すべてのフィールドが 1 つのグループ、適用される各関連が 1 つのパネル）。',
  'pages.cmdb.view.section.attrs': '属性グループ',
  'pages.cmdb.view.section.relation': '関連パネル',
  'pages.cmdb.view.section.title': 'タイトル',
  'pages.cmdb.view.section.fields': 'フィールド',
  'pages.cmdb.view.section.relation.type': '関連（方向）',
  'pages.cmdb.view.section.columns': '表示列',
  'pages.cmdb.view.section.columns.placeholder':
    '空にすると対向タイプのリスト表示フィールドを使用します',
  'pages.cmdb.view.section.collapsed': 'デフォルトで折りたたむ',
  'pages.cmdb.view.add.attrs': '属性グループを追加',
  'pages.cmdb.view.add.relation': '関連パネルを追加',
  'pages.cmdb.view.attrs.hint':
    'リソース詳細の「属性」タブと新規作成 / 編集フォームに対応します',
  'pages.cmdb.view.relation.hint': 'リソース詳細の「関連」タブに対応します',
  'pages.cmdb.view.attrs.empty':
    '属性グループを追加しない場合、すべてのフィールドが 1 つのグループで表示されます',
  'pages.cmdb.view.relation.empty':
    '関連パネルを追加しない場合、リソース詳細に関連は表示されません',
  'pages.cmdb.view.reset': 'デフォルトに戻す',
  'pages.cmdb.view.empty': '少なくとも 1 つのブロックを残してください',
  'pages.cmdb.scope.column.role': 'ロール',
  'pages.cmdb.scope.column.models': '表示可能なモデル',
  'pages.cmdb.scope.column.envs': '表示可能な環境',
  'pages.cmdb.scope.unlimited': '無制限',
  'pages.cmdb.scope.unset': '未設定（非表示）',
  'pages.cmdb.scope.revoke': '範囲の取り消し',
  'pages.cmdb.scope.revoke.confirm':
    '取り消すと、このロールのみを持つユーザーはリソースを一切表示できなくなります。よろしいですか？',
  'pages.cmdb.scope.revoked': '取り消し済み',
  'pages.cmdb.scope.edit.title': 'データ範囲：{name}',
  'pages.cmdb.scope.form.models': '表示可能なモデル',
  'pages.cmdb.scope.form.models.hint':
    '空 = 無制限（ロールにリソースを一切表示させない場合は「範囲の取り消し」を使用してください）。このロールのユーザーは選択されたタイプのリソースのみ表示・操作できます',
  'pages.cmdb.scope.form.envs': '表示可能な環境',
  'pages.cmdb.scope.form.envs.hint':
    '空 = 無制限。入力して Enter で追加します（例: prod、test）',
  'pages.cmdb.scope.notice':
    'データ範囲は API 権限とは別の第二のゲートです。リソースは、ユーザーの有効なロールのいずれかの「モデル × 環境」の範囲内にある場合にのみ表示されます。範囲が設定されていないロールは表示範囲に寄与しません。スーパー管理者は常に無制限です。',

  'menu.cmdb.sync': 'リソース同期',
  'permission.cmdb.sync.create': '採集ソースの新規作成',
  'permission.cmdb.sync.edit': '採集ソースの編集',
  'permission.cmdb.sync.delete': '採集ソースの削除',
  'permission.cmdb.sync.trigger': '同期のトリガー',
  'enum.cmdb.provider.aliyun': 'アリババクラウド',
  'enum.cmdb.provider.vmware': 'VMware vCenter',
  'enum.cmdb.runStatus.never': '未実行',
  'enum.cmdb.runStatus.running': '実行中',
  'enum.cmdb.runStatus.succeeded': '成功',
  'enum.cmdb.runStatus.failed': '失敗',
  'pages.cmdb.sync.search.placeholder': '名称で検索',
  'pages.cmdb.sync.column.name': '採集ソース',
  'pages.cmdb.sync.column.provider': 'プロバイダー',
  'pages.cmdb.sync.column.target': '接続先',
  'pages.cmdb.sync.column.schedule': '間隔 / 猶予',
  'pages.cmdb.sync.column.lastStatus': '最新ステータス',
  'pages.cmdb.sync.column.lastRunTime': '最新実行',
  'pages.cmdb.sync.column.nextRunTime': '次回予定',
  'pages.cmdb.sync.schedule': '{interval} 分ごと / 猶予 {grace} 時間',
  'pages.cmdb.sync.disabled': '無効',
  'pages.cmdb.sync.activeTask': 'タスクがキューに入っているか実行中です',
  'pages.cmdb.sync.action.runs': '実行履歴',
  'pages.cmdb.sync.action.trigger': '今すぐ同期',
  'pages.cmdb.sync.triggered': '同期キューに追加されました',
  'pages.cmdb.sync.create.title': '採集ソースの新規作成',
  'pages.cmdb.sync.edit.title': '採集ソースの編集：{name}',
  'pages.cmdb.sync.delete.title': '採集ソースの削除',
  'pages.cmdb.sync.delete.description':
    '削除すると同期されなくなります。同期済みのリソースは保持され、連続する複数の同期周期（デフォルト 3 回）で同期されないと古いとマークされます。削除しますか？',
  'pages.cmdb.sync.form.regionId': 'リージョン',
  'pages.cmdb.sync.form.regions.tooltip':
    '選択または直接入力で、複数のリージョンを指定できます。複数のリージョンは順番に採集され、いずれかのリージョンで失敗すると今回の実行は失敗となり、何も変更されません。あるリージョンで 1 台も採集できなかったのにプラットフォームにそのリソースが残っている場合、今回の実行ではリソースの消失と判定されません。採集しないリージョンを確定するには、ここから削除してください',
  'pages.cmdb.sync.form.regions.rule':
    'リージョン識別子は小文字英字・数字・ハイフンのみ（例: cn-hangzhou）、64 文字までです',
  'pages.cmdb.sync.form.resources': '採集リソース',
  'pages.cmdb.sync.form.resources.tooltip':
    'プラットフォームのリソースタイプで選択します。括弧内はそのベンダーの対応製品です。各タイプには該当製品の読み取り専用権限が必要です。いずれかのタイプの採集に失敗すると、今回の実行は失敗となり、何も変更されません。あるタイプのチェックを外した後は、採集済みのそのタイプのリソースはそのまま保持され、更新も消失判定もされません',
  'pages.cmdb.sync.resource.cloud_host': '云主机',
  'pages.cmdb.sync.resource.cloud_database': '云数据库',
  'pages.cmdb.sync.resource.cloud_disk': '云硬盘',
  'pages.cmdb.sync.resource.cloud_vpc': '专有网络',
  'pages.cmdb.sync.resource.cloud_subnet': '子网',
  'pages.cmdb.sync.resource.cloud_eip': '弹性公网 IP',
  'pages.cmdb.sync.resource.cloud_security_group': '安全组',
  'pages.cmdb.sync.resource.separator': '、',
  'pages.cmdb.sync.form.endpoint': 'エンドポイント',
  'pages.cmdb.sync.form.endpoint.tooltip':
    '空にするとベンダーのパブリックエンドポイントを使用します（製品ごと・リージョンごとにそれぞれ専用のエンドポイント）。プライベート環境やプロキシ環境では完全な URL を入力すると、すべてのリージョン・すべてのリソースタイプのリクエストがそのアドレスに送信されます',
  'pages.cmdb.sync.form.accessKeySecret': 'AccessKey Secret',
  'pages.cmdb.sync.form.vcenterUrl': 'vCenter アドレス',
  'pages.cmdb.sync.form.username': 'ユーザー名',
  'pages.cmdb.sync.form.password': 'パスワード',
  'pages.cmdb.sync.form.insecure': '証明書の検証をスキップ',
  'pages.cmdb.sync.form.insecure.tooltip':
    '自己署名証明書の環境で有効にします。本番環境では信頼された証明書の使用を推奨します',
  'pages.cmdb.sync.form.credential.editPlaceholder':
    '空にすると現在の認証情報を保持します',
  'pages.cmdb.sync.form.env': '環境',
  'pages.cmdb.sync.form.env.tooltip':
    '新しく同期されたリソースに書き込まれる環境コードです（例: prod / test）',
  'pages.cmdb.sync.form.interval': '同期間隔（分）',
  'pages.cmdb.sync.form.grace': '消失猶予期間（時間）',
  'pages.cmdb.sync.form.grace.tooltip':
    'ソース側で消失したリソースは、猶予期間を過ぎると自動的に退役します。0 = 即時退役',
  'pages.cmdb.sync.run.title': '実行履歴：{name}',
  'pages.cmdb.sync.run.statusFilter': 'ステータスで絞り込み',
  'pages.cmdb.sync.run.column.startTime': '開始時刻',
  'pages.cmdb.sync.run.column.counts': '照合結果',
  'pages.cmdb.sync.run.column.error': 'エラー',
  'pages.cmdb.sync.run.discovered': '発見 {n}',
  'pages.cmdb.sync.run.created': '新規作成 {n}',
  'pages.cmdb.sync.run.updated': '更新 {n}',
  'pages.cmdb.sync.run.disappeared': '消失 {n}',
  'pages.cmdb.sync.run.retired': '退役 {n}',
  'pages.cmdb.sync.run.failed': '失敗 {n}',

  'pages.cmdb.detail.tab.topology': 'トポロジ',
  'pages.cmdb.topology.title': 'リソーストポロジ',
  'pages.cmdb.topology.depth': '展開階層数',
  'pages.cmdb.topology.flow.all': 'すべて',
  'pages.cmdb.topology.flow.upstream': '上流',
  'pages.cmdb.topology.flow.downstream': '下流',
  'pages.cmdb.export.withRelations': '{format}（関連を含む）',
  'pages.cmdb.topology.summary': '{nodes} ノード · {edges} 関連',
  'pages.cmdb.topology.truncated':
    'ノード数が上限に達したため、関連の一部のみ表示しています。階層数を減らすか、関連パネルから確認してください。',
  'pages.cmdb.topology.empty': '関連リソースはありません',
  'pages.cmdb.topology.zoomIn': '拡大',
  'pages.cmdb.topology.zoomOut': '縮小',
  'pages.cmdb.topology.fit': 'キャンバスに合わせる',
  'pages.cmdb.topology.hint':
    'ホイールでズーム · ドラッグで移動 · ホバーで確認 · クリックでノードへ移動',
  'pages.cmdb.topology.tooltip.model': 'モデル',
  'pages.cmdb.topology.tooltip.status': 'ステータス',
  'pages.cmdb.topology.tooltip.env': '環境',
  'pages.cmdb.topology.tooltip.layer': '階層',
  'pages.cmdb.topology.tooltip.view': 'クリックして詳細を表示',
  'pages.cmdb.modelGraph.summary': '{models} モデル · {relations} 種類の関連',
  'pages.cmdb.modelGraph.search.placeholder': 'モデルを検索',
  'pages.cmdb.modelGraph.tooltip.code': 'コード',
  'pages.cmdb.modelGraph.tooltip.group': 'グループ',
  'pages.cmdb.modelGraph.tooltip.instances': 'インスタンス数',
  'pages.cmdb.modelGraph.tooltip.type': 'タイプ',
  'pages.cmdb.modelGraph.tooltip.disabled': '無効',
  'pages.cmdb.modelGraph.tooltip.cardinality': '多重度',
  'pages.cmdb.modelGraph.tooltip.view': 'クリックしてモデルを表示',
  'pages.cmdb.modelGraph.unlinked': '関連が設定されていないモデル',
  'pages.cmdb.search.action': '全体検索',
  'pages.cmdb.search.title': '全体検索',
  'pages.cmdb.search.button': '検索',
  'pages.cmdb.search.placeholder':
    '名称 / IP / シリアル番号 / タグ / 外部識別子…',
  'pages.cmdb.search.hint':
    'キーワードを入力すると、すべてのモデルにわたって名称・外部識別子・タグを照合します。キーワードが 3 文字以上の場合は属性値も照合されます（機密フィールドを除く）',
  'pages.cmdb.search.result': '「{q}」で {n} 件ヒット（最大 50 件）',
  'pages.cmdb.search.empty': '一致するリソースはありません',
  'pages.cmdb.search.column.matched': 'ヒットフィールド',

  'permission.cmdb.sync.webhook': 'コールバックトークンの管理',
  'enum.cmdb.provider.tencent': 'テンセントクラウド',
  'enum.cmdb.provider.aws': 'AWS',
  'enum.cmdb.provider.huawei': 'ファーウェイクラウド',
  'enum.cmdb.provider.baidu': 'バイドゥAIクラウド',
  'enum.cmdb.provider.volcengine': 'Volcengine',
  'enum.cmdb.provider.ksyun': 'キングソフトクラウド',
  'enum.cmdb.provider.ctyun': 'チャイナテレコムクラウド',
  'enum.cmdb.provider.ecloud': 'チャイナモバイルクラウド',
  'pages.cmdb.sync.form.regions.poolTooltip':
    'リージョンにはリソースプール ID を入力します。クラウドベンダーのコンソールにあるリソースプール（リージョン）一覧で確認できます。複数指定できます。',
  'pages.cmdb.sync.form.endpoint.singleRegion':
    'バイドゥAIクラウドでカスタムエンドポイントを使用する場合、設定できるリージョンは 1 つだけです',
  'pages.cmdb.sync.form.regions.cloudRule':
    'リージョンは英字・数字・ハイフンのみで構成され、64 文字を超えることはできません',
  'pages.cmdb.field.column.indexed': '索引',
  'pages.cmdb.field.column.sensitive': '機密',
  'pages.cmdb.field.form.indexed.tooltip':
    'この属性に式インデックスを作成し、このフィールドによる等価絞り込みを高速化します（頻繁に絞り込むフィールドで有効化）',
  'pages.cmdb.field.form.sensitive.tooltip':
    '機密属性はリスト・詳細・履歴・エクスポートで常に ****** と表示されます。編集時に空または ****** のままにすると元の値は上書きされません',
  'pages.cmdb.ci.filter.relation': '関連',
  'pages.cmdb.ci.filter.relation.placeholder': '関連の方向を選択',
  'pages.cmdb.ci.filter.relMode': '関連条件',
  'pages.cmdb.ci.filter.relMode.any': '関連あり',
  'pages.cmdb.ci.filter.relMode.none': '関連なし',
  'pages.cmdb.ci.filter.relMode.target': '指定リソースへの関連',
  'pages.cmdb.ci.filter.relTarget': '対向リソース',
  'pages.cmdb.ci.filter.relTarget.placeholder': '名称で検索',
  'pages.cmdb.ci.batchLink.action': '関連付け…',
  'pages.cmdb.ci.batchLink.title': '一括関連付け（{n} 件選択中）',
  'pages.cmdb.detail.transition.cascade':
    '以下の関連リソースも一緒に退役します：',
  'pages.cmdb.detail.transition.cascade.more': ' など（他 {n} 件）',
  'pages.cmdb.detail.source.manual': '手動入力',
  'pages.cmdb.detail.source.assistant': 'AIアシスタント',
  'pages.cmdb.detail.source.sync': '同期 · {name}',
  'pages.cmdb.detail.source.deleted': '採集ソースは削除されました',
  'pages.cmdb.detail.lastSyncedAt': '最終同期',
  'pages.cmdb.sync.action.webhook': 'コールバック',
  'pages.cmdb.sync.webhook.title': 'コールバックトリガー：{name}',
  'pages.cmdb.sync.webhook.hint':
    'クラウドベンダーのイベント（EventBridge / クラウドモニタリング / vCenter アラーム）からこのデータプレーンのパスにコールバックすると、即時に 1 回の同期がトリガーされます。リクエストヘッダーにトークンを含め、同一ソースでは 60 秒以内に最大 1 回までトリガーできます。',
  'pages.cmdb.sync.webhook.path': 'コールバックパス',
  'enum.cmdb.provider.push': 'プッシュ',
  'pages.cmdb.sync.form.pushModels': '受け入れるリソースタイプ',
  'enum.cmdb.provider.container': 'コンテナプラットフォーム',
  'pages.cmdb.sync.form.containerClusters': 'クラスタ',
  'pages.cmdb.sync.form.containerClusters.tooltip':
    'これらのクラスタのクラスタ情報とノードのみを同期します。空にすると、コンテナ管理に登録された有効なすべてのクラスタを同期します',
  'pages.cmdb.sync.form.containerClusters.placeholder':
    '有効なすべてのクラスタ',
  'pages.cmdb.sync.form.container.hint':
    'データは本プラットフォームの「コンテナ管理」から取得されるため、認証情報は不要です。同期周期ごとに、クラスタ登録情報と各クラスタのノード一覧をリソース管理（容器集群 / 容器节点）に書き込みます。コンテナ管理でクラスタが無効化または削除されると、そのクラスタとノードは消失として扱われます。',
  'pages.cmdb.sync.target.container.all':
    'コンテナ管理：有効なすべてのクラスタ',
  'pages.cmdb.sync.target.container.some': 'コンテナ管理：{count} クラスタ',
  'pages.cmdb.sync.form.pushModels.tooltip':
    'プッシュされるスナップショットに含められるのはこれらのタイプのリソースだけです。登録されているのにプッシュされなかったタイプは「今回 1 件もない」として扱われ、既存のリソースが消失と判定されることはありません',
  'pages.cmdb.sync.form.push.hint':
    'プッシュ型の採集ソースには認証情報がありません。保存後、「その他 › コールバック」でトークンを有効化すると、外部システムが完全なスナップショットをプッシュパスに POST するたびに 1 回の同期がトリガーされます。「同期間隔」はリソースが古いと判定される基準（連続する複数の周期プッシュがなければ古いとみなします。デフォルトは 3 回）にのみ使用されます。',
  'pages.cmdb.sync.target.push': 'プッシュ：{models}',
  'pages.cmdb.sync.nextRun.push': 'プッシュ時に同期',
  'pages.cmdb.sync.webhook.hint.push':
    '外部システムがスナップショット（JSON、{"resources": [...]}、増分マージを表す "mode": "merge" を指定可能）をこのパスに POST すると 1 回の同期がトリガーされます。リクエストヘッダーにトークンを含め、同一ソースでは全量スナップショットが 10 秒以内に最大 1 回、1 スナップショットあたり最大 20000 件のリソースです。形式はヘルプドキュメントを参照してください。',
  'pages.cmdb.sync.webhook.pushPath': 'プッシュパス',
  'pages.cmdb.sync.webhook.header': 'トークンリクエストヘッダー',
  'pages.cmdb.sync.webhook.token': 'トークン',
  'pages.cmdb.sync.webhook.token.hidden':
    '設定済み（閲覧不可、ローテーション可）',
  'pages.cmdb.sync.webhook.token.none': '未有効',
  'pages.cmdb.sync.webhook.token.once':
    'トークンはこの一度だけ表示されます。すぐにコピーして保存してください。閉じると再度表示できません。',
  'pages.cmdb.sync.webhook.enable': 'コールバックの有効化',
  'pages.cmdb.sync.webhook.rotate': 'トークンのローテーション',
  'pages.cmdb.sync.webhook.rotate.confirm':
    'ローテーション後、旧トークンは直ちに無効になります。ベンダー側の設定を更新してください。ローテーションしますか？',
  'pages.cmdb.sync.webhook.rotated': 'トークンを生成しました',
  'pages.cmdb.sync.webhook.disable': 'コールバックの無効化',
  'pages.cmdb.sync.webhook.disable.confirm':
    '無効化するとこのパスは 404 を返します。定期的な同期と手動同期には影響しません。無効にしますか？',
  'pages.cmdb.sync.form.secretKey': 'SecretKey',
  'pages.cmdb.sync.form.fieldMap': 'フィールドマッピング',
  'pages.cmdb.sync.form.fieldMap.tooltip':
    '1 行 1 件：採集器の出力キー=モデルのフィールドコード。この採集ソースが採集するすべてのリソースタイプに適用されます。特定のタイプのみに適用するには、先頭にリソースタイプのコードを付けます（例: cloud_database.instance_type=spec）。両方の書式がある場合はタイプ付きが優先されます。モデルに存在しないフィールドは破棄されます',
  'pages.cmdb.audit.column.timeRange': '発生時刻',
  'pages.cmdb.audit.keyword.placeholder': 'リソース名',
  // 菜单（模型关系 / 模型详情）
  'menu.cmdb.topology': 'モデル関連',
  'menu.cmdb.model-detail': 'モデル詳細',
  'menu.cmdb.stats': '運用統計',
  // 模型分组
  'pages.cmdb.model.group.create.title': 'グループの新規作成',
  'pages.cmdb.model.group.rename': 'グループ名の変更',
  'pages.cmdb.model.group.name': 'グループ名',
  'pages.cmdb.model.group.code': 'グループコード',
  'pages.cmdb.model.group.manage': 'グループ管理',
  'pages.cmdb.model.group.delete.title': 'グループの削除',
  'pages.cmdb.model.group.delete.description':
    'グループ「{name}」を削除しますか？組み込みグループ、またはモデルが残っているグループは削除できません。',
  // 模型列表
  'pages.cmdb.model.filter.all': 'すべて',
  'pages.cmdb.model.empty': '一致するモデルはありません',
  'pages.cmdb.model.tip':
    'モデルは一種類のリソースのデータ構造を定義します。新しく管理対象とするデバイスやサービスがあるときは、先にモデルを作成してフィールドを定義し、次に他のモデルとの関連を設定します。',
  'pages.cmdb.model.form.icon.tooltip':
    'リソースインスタンスとモデル関連図に表示されるアイコンです',
  // 模型定义导出 / 导入
  'pages.cmdb.model.schema.export': '定義をエクスポート',
  'pages.cmdb.model.schema.export.done':
    '{count} 個のモデルの定義をエクスポートしました',
  'pages.cmdb.model.schema.import': '定義をインポート',
  'pages.cmdb.model.schema.import.title': 'モデル定義のインポート',
  'pages.cmdb.model.schema.import.hint':
    '「定義をエクスポート」で得られた JSON ファイルを選択してください。コードで現在の環境と突き合わせます。存在しないものは新規作成、既存のものは変更可能な属性のみ更新されます。フィールドタイプ・参照モデル・関連の両端が異なる場合は競合として記録されスキップされます。削除や非推奨化は一切行われません。先に変更計画が表示され、確認後に書き込まれます。',
  'pages.cmdb.model.schema.import.upload': 'JSON ファイルを選択',
  'pages.cmdb.model.schema.import.confirm': 'インポートを確定',
  'pages.cmdb.model.schema.import.preview':
    '変更計画：新規作成 {created}、更新 {updated}、不変 {unchanged}、競合 {conflicts}、スキップ {skipped}。競合とスキップの項目は書き込まれませんが、他の項目には影響しません。',
  'pages.cmdb.model.schema.import.nothing':
    '書き込む変更はありません：不変 {unchanged}、競合 {conflicts}、スキップ {skipped}。',
  'pages.cmdb.model.schema.import.done':
    'インポート完了：新規作成 {created}、更新 {updated}、不変 {unchanged}、競合 {conflicts}、スキップ {skipped}。',
  'pages.cmdb.model.schema.import.failed':
    'インポートが中断されました：エラーより前の項目は反映済み（「書き込み済み」表示）、後の項目は実行されていません。原因を修正して再度インポートすると続行できます。',
  'pages.cmdb.model.schema.readError': 'ファイルの読み込みに失敗しました',
  'pages.cmdb.model.schema.parseError':
    'ファイルは有効なモデル定義パッケージではありません：{reason}',
  'pages.cmdb.model.schema.column.target': 'オブジェクト',
  'pages.cmdb.model.schema.column.model': 'モデル',
  'pages.cmdb.model.schema.column.code': 'コード',
  'pages.cmdb.model.schema.column.kind': '変更',
  'pages.cmdb.model.schema.column.applied': '実行',
  'pages.cmdb.model.schema.column.changed': '変化した属性',
  'pages.cmdb.model.schema.column.reason': '説明',
  'pages.cmdb.model.schema.applied': '書き込み済み',
  'pages.cmdb.model.schema.notApplied': '未実行',
  'enum.cmdb.schemaTarget.view': '詳細レイアウト',
  'enum.cmdb.schemaChange.create': '新規作成',
  'enum.cmdb.schemaChange.update': '更新',
  'enum.cmdb.schemaChange.unchanged': '不変',
  'enum.cmdb.schemaChange.conflict': '競合',
  'enum.cmdb.schemaChange.skipped': 'スキップ',
  // 模型详情
  'pages.cmdb.modelDetail.notFound': 'モデルが存在しないか削除されました',
  'pages.cmdb.modelDetail.backToList': 'モデル管理に戻る',
  'pages.cmdb.modelDetail.tab.fields': 'モデルフィールド',
  'pages.cmdb.modelDetail.tab.relations': 'モデル関連',
  'pages.cmdb.modelDetail.tab.unique': '一意検証',
  'pages.cmdb.modelDetail.tab.layout': '詳細レイアウト',
  'pages.cmdb.modelDetail.fields.add': 'フィールドの新規作成',
  'pages.cmdb.modelDetail.fields.addGroup': 'グループの新規作成',
  'pages.cmdb.modelDetail.fields.preview': 'フォームプレビュー',
  'pages.cmdb.modelDetail.fields.defaultGroup': 'デフォルトグループ',
  'pages.cmdb.modelDetail.fields.otherGroup': 'その他',
  'pages.cmdb.modelDetail.fields.empty': 'フィールドはありません',
  'pages.cmdb.modelDetail.fields.groupEmpty':
    'このグループにはフィールドがありません。「詳細レイアウト」で調整できます',
  'pages.cmdb.modelDetail.fields.group.delete.title': 'グループの削除',
  'pages.cmdb.modelDetail.fields.group.delete.content':
    'グループ「{name}」を削除しますか？',
  'pages.cmdb.modelDetail.fields.group.delete.contentFields':
    '「{name}」の {n} 個のフィールドは「その他」に移されます。削除しますか？',
  'pages.cmdb.modelDetail.fields.syncReadonly': '同期読み取り専用',
  'pages.cmdb.uniqueRule.explain':
    'ルール内のフィールドの値は重複できません。1 つのフィールドなら単一フィールド一意、複数なら複合一意です。フィールドが空のリソースは制約されません。',
  'pages.cmdb.uniqueRule.empty': '一意ルールはありません',
  'pages.cmdb.uniqueRule.create.title': '一意ルールの新規作成',
  'pages.cmdb.uniqueRule.edit.title': '一意ルールの編集：{name}',
  'pages.cmdb.uniqueRule.form.name': 'ルール名',
  'pages.cmdb.uniqueRule.form.name.placeholder':
    '例：管理 IP、データセンタ + ラック位置',
  'pages.cmdb.uniqueRule.form.fields': 'フィールド',
  'pages.cmdb.uniqueRule.form.fields.extra':
    '1 つ選ぶと単一フィールド一意、複数選ぶと複合一意です。最大 {max} 個。非推奨フィールド・機密フィールド、および浮動小数点 / 真偽値 / JSON タイプは選択できません。',
  'pages.cmdb.uniqueRule.kind.single': '単一フィールド一意',
  'pages.cmdb.uniqueRule.kind.composite': '複合一意',
  'pages.cmdb.uniqueRule.check.ok':
    '既存のリソースにこのフィールド群で重複する値はありません。保存できます。',
  'pages.cmdb.uniqueRule.check.conflict':
    '既存のリソースのうち {count} グループがこのフィールド群で値が重複しています。先に処理してから保存してください：',
  'pages.cmdb.uniqueRule.check.failed':
    '重複の事前検査を完了できませんでした。保存は可能で、重複があれば拒否されます。',
  'pages.cmdb.uniqueRule.delete.confirm':
    '一意ルール「{name}」を削除しますか？',
  'pages.cmdb.uniqueRule.delete.description':
    '削除後、このフィールド群の重複は検証されません。',
  'pages.cmdb.uniqueRule.limit':
    '各モデルに設定できる一意ルールは最大 {max} 件です',
  // 模型关系图
  'pages.cmdb.topology.allModels': 'すべてのモデル',
  'pages.cmdb.topology.groups': 'モデルグループ',
  // 收藏分组（资源实例左栏）
  'pages.cmdb.overview.favorites': 'お気に入り',
  // 资源实例列表
  'pages.cmdb.ci.models.search': 'モデルを検索',
  'pages.cmdb.ci.batch.delete': '一括削除',
  'pages.cmdb.ci.batch.delete.title': '{n} 個のリソースを一括削除',
  'pages.cmdb.ci.batch.delete.description':
    '関連が残っているリソースは削除されません。先に関連を解除してください。削除されたリソースはごみ箱に入ります',
  'pages.cmdb.ci.batch.transition': '一括ステータス変更',
  'pages.cmdb.ci.batch.done': '成功 {ok} 件、失敗 {failed} 件',
  'pages.cmdb.ci.form.owner.placeholder': 'ユーザーを検索して選択',
  'pages.cmdb.ci.batch.edit': '一括編集',
  'pages.cmdb.ci.batch.edit.title': '{n} 個のリソースを一括編集',
  'pages.cmdb.ci.batch.edit.tip':
    '入力した項目のみ変更され、空の項目はそのまま保持されます。',
  'pages.cmdb.ci.batch.edit.empty': '少なくとも 1 つの項目を入力してください',
  'pages.cmdb.ci.batch.edit.clearOwner': '担当者をクリア',
  'pages.cmdb.ci.batch.notProcessed':
    '未処理：リクエストに失敗しました。再試行してください',
  'pages.cmdb.ci.batch.edit.addTags': 'タグを追加',
  'pages.cmdb.ci.batch.edit.removeTags': 'タグを削除',
  'pages.cmdb.ci.recycle.action': 'ごみ箱',
  'pages.cmdb.ci.recycle.back': 'リストに戻る',
  'pages.cmdb.ci.recycle.tip': '削除されたリソース。復元できます',
  'pages.cmdb.ci.recycle.deleteTime': '削除日時',
  'pages.cmdb.ci.recycle.restore': '復元',
  'pages.cmdb.ci.recycle.restore.confirm': 'リソース「{name}」を復元しますか？',
  'pages.cmdb.ci.recycle.restored': '復元しました',
  'pages.cmdb.ci.recycle.purge': '完全削除',
  'pages.cmdb.ci.recycle.purge.title':
    'リソース「{name}」を完全に削除しますか？',
  'pages.cmdb.ci.recycle.purge.batchTitle': '{n} 個のリソースを完全に削除',
  'pages.cmdb.ci.recycle.purge.description':
    '完全削除すると復元できず、このリソースのこれまでの変更履歴も表示されなくなります。',
  // 实例详情
  'pages.cmdb.detail.tab.attrs': '属性',
  'pages.cmdb.detail.backToList': 'リストに戻る',
  'pages.cmdb.detail.history.link': '「{target}」を関連付け',
  'pages.cmdb.detail.history.unlink': '「{target}」の関連を解除',
  // diff 字段级对比
  'pages.cmdb.diff.field': 'フィールド',
  'pages.cmdb.diff.before': '変更前',
  'pages.cmdb.diff.after': '変更後',
  'pages.cmdb.diff.summary.sep': '、',
  'pages.cmdb.diff.summary.more': 'など {n} 項目',
  // 运营统计
  'pages.cmdb.stats.trend.total': '合計',
  // 变更审计（双标签）
  'pages.cmdb.audit.tab.instances': 'インスタンス変更',
  'pages.cmdb.audit.tab.schema': 'モデル変更',
  'pages.cmdb.audit.column.targetType': 'オブジェクトタイプ',
  'pages.cmdb.audit.column.target': '変更対象',
  // 运营统计
  'pages.cmdb.stats.partial':
    '統計 API を利用できません（旧バージョンのバックエンド、または権限なし）。現在はモデルカタログから集計した基本統計のみ表示しています。',
  'pages.cmdb.stats.modelCount': 'モデル数',
  'pages.cmdb.stats.ciCount': 'リソース数',
  'pages.cmdb.stats.relationCount': '関連数',
  'pages.cmdb.stats.changeCount': '直近 {days} 日の変更',
  'pages.cmdb.stats.byModel': 'モデル別',
  'pages.cmdb.stats.byStatus': 'ステータス別',
  'pages.cmdb.stats.byEnv': '環境別',
  'pages.cmdb.stats.bySource': 'ソース別',
  'pages.cmdb.stats.trend': '変更トレンド',
  'pages.cmdb.sync.conflict.capped':
    '競合が多すぎるため一覧は不完全です（各モデル最大 2000 件）。通常、一意ルールまたは採集設定に問題があることを示します。1 件ずつ処理するのではなく、先に原因を調査してください。',
  'pages.cmdb.detail.unclaim': '同期管理を解除',
  'pages.cmdb.detail.unclaim.title': '同期管理の解除',
  'pages.cmdb.detail.unclaim.content':
    'リソースは手動管理に戻ります。同期では更新されず、採集ソースに現れなくなっても自動退役されません。同期によって作成された関連は保持され、手動関連に変わります。採集ソースにこのデバイスがまだ存在する場合、次回の同期で新しいリソースとして扱われます（名前が重複する場合は同期競合一覧に入ります）。注意：関連タイプに設定された「カスケード退役」は、同期管理かどうかに関係なくすべてのリソースに適用されます。',
  'pages.cmdb.ci.views.action': 'ビュー',
  'pages.cmdb.ci.views.save': '現在の絞り込み条件をビューとして保存',
  'pages.cmdb.ci.views.name': 'ビュー名',
  'pages.cmdb.ci.views.delete.title': 'ビュー「{name}」を削除しますか？',
  'pages.cmdb.ci.views.unavailable':
    'ビューサービスは現在利用できません。しばらくしてからもう一度お試しください',
  'pages.cmdb.ci.views.tip':
    'アカウントに保存されます。同名のビューは上書きされます',
  'pages.cmdb.ci.views.empty': '現在絞り込み条件はありません',
  'pages.cmdb.ci.views.limit': '各モデルに保存できるビューは最大 {max} 件です',
  'pages.cmdb.detail.history.stateAt': '当時のステータス',
  'pages.cmdb.detail.history.stateAt.title': '{time} のリソースステータス',
  'pages.cmdb.detail.history.stateAt.tip':
    '変更履歴から逆算した基本情報と属性です。関連は含まれません。',
  'pages.cmdb.detail.history.stateAt.deleted':
    'この時点でリソースは削除済みでした（後に復元されています）。',
  'pages.cmdb.sync.conflict.claim': '引き取り',
  'pages.cmdb.sync.conflict.claim.title': '「{name}」の引き取り',
  'pages.cmdb.sync.conflict.claim.tip':
    'この採集データの受け入れ先として、既存の手動管理のリソースを 1 つ選択します。そのリソースは以後この採集ソースによる同期管理に切り替わり、以降の同期は直接更新します。同一デバイスが手動入力と同期発見の両方で存在する場合に使用します。',
  'pages.cmdb.sync.conflict.claim.target': '既存リソース',
  'pages.cmdb.sync.conflict.claim.warning':
    '引き取りは取り消せません。同期によってこのリソースの名前と同期フィールドが上書きされ、採集ソースに現れなくなると猶予期間を経て自動退役します。',
  'pages.cmdb.sync.conflict.claimed':
    '引き取りました。次回の同期で有効になります',
  'pages.cmdb.quality.title': 'データ品質',
  'pages.cmdb.quality.tip':
    '削除済み・退役済みを除く在籍リソースのみ集計します。「同期が古い」は古くなってから 180 日間は「未更新」に重複計上されません。数字をクリックすると該当リソースを表示します',
  'pages.cmdb.quality.total': '在籍リソース',
  'pages.cmdb.quality.issue.missing_required': '必須項目の欠落',
  'pages.cmdb.quality.issue.no_owner': '担当者なし',
  'pages.cmdb.quality.issue.orphan': '関連なし',
  'pages.cmdb.quality.issue.stale': '同期が古い',
  'pages.cmdb.quality.issue.outdated': '{days} 日以上未更新',
  'pages.cmdb.quality.issue.outdated.unknown': '長期未更新',
  'pages.cmdb.unregistered.title': '未登録の監視対象',
  'pages.cmdb.unregistered.tip':
    '直近 {days} 日にアラートを発生させたが、アラートラベルではリソースが見つからない対象です（最大 200 件）。登録すると次回の更新で自動的に表示されなくなります',
  'pages.cmdb.unregistered.value': 'アドレス / 名称',
  'pages.cmdb.unregistered.label': 'ソースラベル',
  'pages.cmdb.unregistered.alerts': 'アラート数',
  'pages.cmdb.unregistered.rules': '関連ルール',
  'pages.cmdb.unregistered.lastTime': '最新アラート',
  'pages.cmdb.unregistered.register': 'リソースを新規作成',
  'pages.cmdb.unregistered.register.title': '{value} を登録',
  'pages.cmdb.unregistered.register.tooltip.attr':
    'リソースタイプを選択すると新規作成フォームが開き、この値が名称と「{attr}」属性に事前入力されます。タイプにこの属性がない場合は名称のみ事前入力されます',
  'pages.cmdb.unregistered.register.tooltip.name':
    'リソースタイプを選択すると新規作成フォームが開き、この値が名称に事前入力されます',
  'pages.cmdb.ci.issue.tip': '「{issue}」の在籍リソースのみ表示しています',
  'pages.cmdb.ci.sourceFilter.staleOf':
    '採集ソース「{source}」から同期された古いリソースのみ表示しています。左側のモデルを切り替えると他のタイプを表示できます。このヒントを閉じるとすべてが表示されます',
  'pages.cmdb.ci.sourceFilter.stale':
    '古いリソースのみ表示しています。左側のモデルを切り替えると他のタイプを表示できます。このヒントを閉じるとすべてが表示されます',
  'pages.cmdb.ci.sourceFilter.of':
    'ソースが「{source}」のリソースのみ表示しています。左側のモデルを切り替えると他のタイプを表示できます。このヒントを閉じるとすべてが表示されます',
  'pages.cmdb.ci.stale.reason.deleted':
    '採集ソースが削除されたため、同期されません',
  'pages.cmdb.ci.stale.reason.disabled': '採集ソースが無効です',
  'pages.cmdb.ci.stale.reason.failed': '採集ソースの直近の同期が失敗しました',
  'pages.cmdb.ci.stale.reason.missed':
    '連続する複数の同期周期で同期されませんでした',
  'pages.cmdb.sync.column.staleCount': '古いリソース',
  'pages.cmdb.sync.staleCount.tip':
    '連続する複数の同期周期で同期されなかったリソースの数です。クリックして表示',
  'pages.cmdb.sync.action.conflicts': '同期競合',
  'pages.cmdb.sync.conflict.title': '同期競合：{name}',
  'pages.cmdb.sync.conflict.tip':
    '直近の同期で、名前または一意ルールの競合により書き込めなかった採集データです。競合するリソースを処理すると、次回の同期で自動的に書き込まれ、ここから消えます。',
  'pages.cmdb.sync.conflict.column.externalId': '外部識別子',
  'pages.cmdb.sync.conflict.column.reason': '理由',
  'pages.cmdb.sync.conflict.column.firstSeen': '初出',
  'pages.cmdb.stats.envEmpty': '環境未設定',
  // 资源同步
  'pages.cmdb.sync.intro':
    '採集と照合は独立したデータプレーンプロセスが実行します。このページでは採集ソースの設定を管理し、同期を手動でトリガーして実行結果を確認できます。認証情報は書き込み専用です。',
  'pages.cmdb.labelValue': '{label}：{value}',
  'pages.cmdb.ci.option.label': '{name}（{model}）',
  'pages.cmdb.detail.transition.cascade.failed':
    '関連リソースへの影響範囲の読み込みに失敗しました。慎重に操作してください',
  'pages.cmdb.modelDetail.loadFailed': 'モデル詳細の読み込みに失敗しました',
  'pages.cmdb.sync.form.pluginConfig': 'プラグイン設定',
  'pages.cmdb.sync.form.pluginConfig.tooltip':
    'JSON オブジェクトです。構造は採集器プラグインが定義します（プラグインの説明を参照）。認証情報をここに書かないでください。認証情報は下の欄に入力します。',
  'pages.cmdb.sync.form.pluginConfig.rule':
    'JSON オブジェクト（波括弧で囲んだキーと値のペア）である必要があります。配列やその他の型は不可です',
  'pages.cmdb.sync.form.pluginConfig.tooLarge': '設定は 64KB を超えられません',
  'pages.cmdb.sync.form.pluginCredential': '認証情報',
  'pages.cmdb.sync.form.pluginCredential.tooltip':
    'そのままプラグインに渡されます（形式はプラグインの説明を参照）。暗号化して保存され、どの API でも返されません。',
  'pages.cmdb.sync.provider.pluginDisabled': '（無効）',
  'pages.cmdb.detail.managed': '管理元スタック',
  'pages.cmdb.detail.managed.tooltip':
    'このリソースはリソース編成のスタックで管理されています。名前と同期で書き込まれるフィールドはスタックの宣言に従います。退避・削除・同期管理の解除はスタック側で行ってください。',
  'pages.cmdb.detail.managed.hidden':
    '管理対象（このスタックを表示する権限がありません）',
  'pages.cmdb.form.managed.name':
    'このリソースはリソーススタックで管理されており、名前はスタックの宣言に従うため、ここでは変更できません。',
};
