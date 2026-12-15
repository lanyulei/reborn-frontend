/** チケットページの文言（チケット提出 / チケット一覧 / 全チケット / チケットテンプレート）とメニュー・権限・列挙型の語句 */
export default {
  'menu.ticket': 'チケットシステム',
  'menu.ticket.create': 'チケット提出',
  'menu.ticket.create-form': 'チケット入力',
  'menu.ticket.detail': 'チケット詳細',
  'pages.ticket.create.loadFailed':
    'テンプレートの読み込みに失敗しました。無効化されているか、存在しない可能性があります',
  'pages.ticket.detail.loadFailed':
    'チケットの読み込みに失敗しました。存在しないか、閲覧権限がない可能性があります',
  'menu.ticket.mine': 'チケット一覧',
  'menu.ticket.all': 'すべてのチケット',
  'menu.ticket.catalog': 'チケットテンプレート',
  'permission.ticket.mine.create': 'チケットの提出',
  'permission.ticket.catalog.category': 'チケットカテゴリの管理',
  'permission.ticket.catalog.template': 'チケットテンプレートの管理',
  'enum.ticket.status.1': '処理中',
  'enum.ticket.status.2': '完了',
  'enum.ticket.status.3': '却下',
  'enum.ticket.status.4': '取り下げ',
  'enum.ticket.status.5': '中止',
  'enum.ticket.priority.1': '低',
  'enum.ticket.priority.2': '通常',
  'enum.ticket.priority.3': '高',
  'enum.ticket.priority.4': '緊急',

  // チケット一覧と詳細
  'pages.ticket.view.todo': '自分の対応待ち',
  'pages.ticket.view.done': '対応済み',
  'pages.ticket.view.cc': '自分への CC',
  'pages.ticket.view.mine': '自分の申請',
  'pages.ticket.search.placeholder': 'タイトル / チケット番号',
  'pages.ticket.search.title': 'タイトル',
  'pages.ticket.column.number': 'チケット番号',
  'pages.ticket.column.title': 'タイトル',
  'pages.ticket.column.template': 'サービス',
  'pages.ticket.column.priority': '優先度',
  'pages.ticket.column.status': 'チケットステータス',
  'pages.ticket.column.node': '現在のノード',
  'pages.ticket.column.creator': '申請者',
  'pages.ticket.column.myStatus': '自分の対応',
  'pages.ticket.column.createTime': '提出日時',
  'pages.ticket.column.arriveTime': '到着日時',
  'pages.ticket.column.actionTime': '対応日時',
  'pages.ticket.column.endTime': '完了日時',
  'pages.ticket.column.description': '説明',
  'pages.ticket.column.sort': '並び順',
  'pages.ticket.form.sort.tooltip': '数値の小さいものが前に表示されます',
  'pages.ticket.action.handle': '対応',
  'pages.ticket.bool.true': 'はい',
  'pages.ticket.bool.false': 'いいえ',
  'pages.ticket.detail.form': 'フォーム内容',

  // チケット提出
  'pages.ticket.create.title': 'チケット提出',
  'pages.ticket.create.titleOf': 'チケット提出：{name}',
  'pages.ticket.create.empty':
    '提出できるサービスがありません。管理者にチケットテンプレートの設定を依頼してください',
  'pages.ticket.create.noDesc': '説明はありません',
  'pages.ticket.create.submit': '提出',
  'pages.ticket.create.success': 'チケット {number} を提出しました',
  'pages.ticket.create.discard.title': '入力を破棄しますか？',
  'pages.ticket.create.discard.description':
    '入力した内容とアップロードした添付ファイルは保存されません。',
  'pages.ticket.create.discard.ok': '破棄',
  'pages.ticket.attachment.label': '添付ファイル',
  'pages.ticket.attachment.upload': 'アップロード',
  'pages.ticket.attachment.hint': '1 ファイル 5 MB 以内、最大 {max} 個',
  'pages.ticket.attachment.hint.one': 'ファイルは 1 つのみ、5 MB 以内です',
  'pages.ticket.attachment.tooLarge':
    '「{name}」は 5 MB を超えるためアップロードできません',
  'pages.ticket.attachment.tooMany':
    '添付ファイルは最大 {max} 個です。超過分のファイルはアップロードされませんでした',

  // コメント
  'pages.ticket.comment.placeholder': '補足説明や進捗の共有…',
  'pages.ticket.comment.heading': 'コメント',
  'pages.ticket.comment.empty': 'コメントはありません',
  'pages.ticket.comment.reply': '返信',
  'pages.ticket.comment.reply.placeholder': '{name} に返信…',
  'pages.ticket.comment.post': '投稿',
  'pages.ticket.comment.posted': 'コメントを投稿しました',
  'pages.ticket.comment.rateLimited':
    'コメントの投稿が集中しています。1 分ほど待ってから再度お試しください（1 人あたり毎分最大 30 件）',

  // サービスカタログ：カテゴリ
  'pages.ticket.category.title': 'カテゴリ管理',
  'pages.ticket.category.create': 'カテゴリを新規作成',
  'pages.ticket.category.edit': 'カテゴリを編集',
  'pages.ticket.category.name': 'カテゴリ名',
  'pages.ticket.category.tag.builtin': '組み込み',
  'pages.ticket.category.templates': 'テンプレート数',
  'pages.ticket.category.delete.title': 'カテゴリの削除',
  'pages.ticket.category.delete.description':
    'カテゴリ「{name}」を削除しますか？カテゴリにテンプレート（無効なものを含む）が残っている場合は削除できません。',

  // サービスカタログ：テンプレート
  'pages.ticket.template.create': 'テンプレートを新規作成',
  'pages.ticket.template.edit': 'テンプレートを編集',
  'pages.ticket.template.search.placeholder': 'テンプレート名',
  'pages.ticket.template.name': 'テンプレート名',
  'pages.ticket.template.tag.builtin': '組み込み',
  'pages.ticket.template.category': '所属カテゴリ',
  'pages.ticket.template.workflow': '承認フロー',
  'pages.ticket.template.workflow.tooltip':
    'チケット提出時はこのフローで進みます。公開済みかつ有効なフローのみ表示されます',
  'pages.ticket.template.prefix': '番号プレフィックス',
  'pages.ticket.template.prefix.tooltip':
    'チケット番号は プレフィックス-日付-連番 の形式です（例: REQ-20260101-0001）',
  'pages.ticket.template.prefix.pattern': '2-8 文字の大文字英字',
  'pages.ticket.template.status.tooltip':
    '無効にするとこのテンプレートで新しいチケットを提出できなくなります。既存のチケットには影響しません',
  'pages.ticket.template.description.tooltip':
    'チケット提出ページのサービス一覧に表示され、申請者が適切なサービスを選ぶ助けになります',
  'pages.ticket.template.formColumns': 'フォームレイアウト',
  'pages.ticket.template.formColumns.1': '1 カラム',
  'pages.ticket.template.formColumns.2': '2 カラム',
  'pages.ticket.template.formColumns.tooltip':
    'チケット提出時のフィールドの並び方です。1 カラムは 1 行に 1 フィールド、2 カラムは 1 行に 2 フィールド（複数行テキストはデフォルトで 1 行全体を使い、フィールドごとに幅を個別設定できます）。変更はこの後に提出されるチケットにのみ影響します',
  'pages.ticket.template.form': 'フォームフィールド',
  'pages.ticket.template.form.tooltip':
    '申請者が入力する内容です。変更はこの後に提出されるチケットにのみ影響します',
  'pages.ticket.template.copy': 'テンプレートをコピー',
  'pages.ticket.template.copy.name': '{name} のコピー',
  'pages.ticket.template.icon': 'アイコン',
  'pages.ticket.template.icon.tooltip':
    'チケット提出ページのテンプレートカードに表示されます',
  'pages.ticket.submit.search.placeholder': 'テンプレート名で検索',
  'pages.ticket.submit.noMatch': '一致するテンプレートがありません',
  'pages.ticket.template.delete.title': 'テンプレートの削除',
  'pages.ticket.template.delete.description':
    'テンプレート「{name}」を削除しますか？提出済みのチケットには影響しません。',

  // テンプレートのフォームフィールド
  'pages.ticket.field.add': 'フィールドを追加',
  'pages.ticket.field.edit': 'フィールドを編集',
  'pages.ticket.field.empty':
    'フィールドがまだありません。申請者はタイトルと優先度のみ入力します',
  'pages.ticket.field.code.tooltip':
    'フローの分岐条件では form.フィールドコード でこのフィールドの値を参照します',
  'pages.ticket.field.code.pattern':
    '先頭は英字。1-32 文字の英字・数字・アンダースコア',
  'pages.ticket.field.code.reserved':
    'priority は予約済みのフィールドコードです（チケットの優先度を表します）',
  'pages.ticket.field.code.duplicate':
    'このフィールドコードは既に使われています',
  'pages.ticket.field.type.ref': 'プラットフォームデータ',
  'pages.ticket.field.source': 'データソース',
  'pages.ticket.field.source.tooltip':
    '申請者はプラットフォーム上の既存データから選択します。選んだ値はフォームとともにフローに入ります。対象が後から改名・削除されても、チケットには当時の名称が表示されます',
  'pages.ticket.field.source.ci': 'リソース',
  'pages.ticket.field.source.role': 'ロール',
  'pages.ticket.field.source.k8s_cluster': 'Kubernetes クラスター',
  'pages.ticket.field.source.oncall_schedule': 'オンコールスケジュール',
  'pages.ticket.field.source.job_template': 'ジョブテンプレート',
  'pages.ticket.handler.title': '対応と自動操作',
  'pages.ticket.handler.dept': '処理部門',
  'pages.ticket.handler.dept.tooltip':
    'この種類のチケットを常に担当する部門です。フローで「処理部門の責任者」や「処理部門のメンバー」のルールを使う場合、この部門の責任者またはメンバーが処理します。申請者には表示されず、変更もできません',
  'pages.ticket.handler.dept.placeholder': '未設定',
  'pages.ticket.action.kind': '承認後',
  'pages.ticket.action.kind.tooltip':
    'フローが承認されて完了した後にシステムが自動実行します。結果はコメントとしてチケットに書き込まれます。失敗した場合はチケット詳細に表示され、手動での対応が必要です',
  'pages.ticket.action.kind.none': '自動操作なし',
  'pages.ticket.action.kind.bind_role': 'ロールを自動バインド',
  'pages.ticket.action.roleField': 'バインドするロール',
  'pages.ticket.action.roleField.tooltip':
    'フォームのこのフィールドで選ばれたロールを使用します。フィールドは「プラットフォームデータ」タイプで、データソースが「ロール」である必要があります',
  'pages.ticket.action.roleField.empty':
    'データソースが「ロール」のフィールドがフォームにまだありません',
  'pages.ticket.action.userField': 'バインド先',
  'pages.ticket.action.userField.tooltip':
    'フォームのこのユーザーフィールドで選ばれたユーザーにバインドします。未選択の場合は申請者にバインドします',
  'pages.ticket.action.userField.placeholder': '申請者',
  'pages.ticket.action.kind.cmdb_transition': 'リソースのステータスを自動変更',
  'pages.ticket.action.ciField': '変更するリソース',
  'pages.ticket.action.ciField.tooltip':
    'フォームのこのフィールドで選ばれたリソースを使用します。フィールドは「プラットフォームデータ」タイプで、データソースが「リソース」である必要があります',
  'pages.ticket.action.ciField.empty':
    'データソースが「リソース」のフィールドがフォームにまだありません',
  'pages.ticket.action.targetStatus': '変更後のステータス',
  'pages.ticket.action.targetStatus.tooltip':
    '承認後、選択されたリソースをこのステータスへ切り替えます。リソースの現在のステータスから切り替えられない場合はアクションが失敗し、手動での対応が必要です。すでにこのステータスのリソースは変更されません',
  'pages.ticket.action.status.pending':
    '承認されました。システムが後続の操作を実行しています',
  'pages.ticket.action.status.done': '後続の操作は自動的に完了しました',
  'pages.ticket.action.status.failed':
    '承認されましたが、後続の操作が自動完了していません。手動で対応してください',
  'pages.ticket.field.refScope': '選択範囲',
  'pages.ticket.field.refScope.tooltip':
    '「自分がまだ持っていない権限の申請」のようなチケットでは「すべて」を選びます。候補には名前のみ表示され、その他の内容は表示されません',
  'pages.ticket.field.refScope.own': '閲覧権限のあるもののみ選択可能',
  'pages.ticket.field.refScope.all': 'すべて',
  'pages.ticket.field.refModels': 'リソースモデルを限定',
  'pages.ticket.field.refModels.tooltip':
    'これらのモデルのリソースのみ選択できます。限定しない場合は申請者が任意のモデルを選択できます。選択範囲が「すべて」の場合は限定が必須です',
  'pages.ticket.field.refItems': '選択できるロールを限定',
  'pages.ticket.field.refItems.tooltip':
    'これらのロールのみ選択できます。限定しない場合は有効なロールならどれでも選択できます。テンプレートで「承認後にロールを自動バインド」を設定している場合は限定が必須です。限定しないと有効化できません',
  'pages.ticket.field.preview': 'フォームをプレビュー',
  'pages.ticket.field.copy.name': '{name} のコピー',
  'pages.ticket.field.multiple.suffix': '（複数選択）',
  'pages.ticket.field.multiple.suffix.file': '（複数）',
  'pages.ticket.field.file.tooMany':
    '1 つのフォームに設定できる添付ファイルフィールドは最大 {max} 個です',
  'pages.ticket.field.usage':
    'フローノード「{nodes}」がこのフィールドを参照しています（フォーム権限、分岐条件または担当者ルール）。フィールドコードを変更または削除すると、これらの設定は無効になります。',
  'pages.ticket.field.condition.dropped':
    '{n} 個のフィールドの表示条件が成立しなくなったため、自動的に削除しました',
  'pages.ticket.field.delete.dependents':
    'フィールド「{names}」の表示条件がこのフィールドに依存しているため、削除するとこれらの条件も一緒に削除されます。',
  'pages.ticket.field.insertBelow': '下にフィールドを挿入',
  'pages.ticket.field.drag': 'ドラッグで並べ替え',
  'pages.ticket.field.search': 'フィールド名またはフィールドコードで検索',
  'pages.ticket.field.search.empty': '一致するフィールドがありません',
  'pages.ticket.field.tag.condition': '条件付き',
  'pages.ticket.field.tag.condition.tip': '「{field}」が {values} のときに表示',
  'pages.ticket.field.tag.default': '初期値',
  'pages.ticket.field.tag.default.tip': '初期値：{value}',
  'pages.ticket.field.group.split':
    'グループ「{names}」のフィールドがほかのフィールドに隔てられているため、フォームに同じ名前のグループ見出しが複数表示されます。',
  'pages.ticket.field.group.merge': '同じグループのフィールドをまとめる',
  'pages.ticket.field.group.rename': 'グループ名を変更',
  'pages.ticket.field.group.rename.tip':
    'このグループ内の全フィールドを一緒に変更します。空欄にするとグループを解除します。',
  'pages.ticket.field.moveUp': '上へ移動',
  'pages.ticket.field.moveDown': '下へ移動',
  'pages.ticket.field.delete.title': 'フィールドの削除',
  'pages.ticket.field.delete.description':
    'フィールド「{name}」を削除しますか？',

  // SLA、関連リソース、フォーム修正、評価と統計
  'menu.ticket.stats': 'チケット統計',
  'pages.ticket.column.sla': 'SLA',
  'pages.ticket.filter.overdue': '期限超過のみ',
  'pages.ticket.span.dh': '{d} 日 {h} 時間',
  'pages.ticket.span.hm': '{h} 時間 {m} 分',
  'pages.ticket.span.m': '{m} 分',
  'pages.ticket.sla.title': 'SLA',
  'pages.ticket.sla.response': '応答期限',
  'pages.ticket.sla.resolve': '解決期限',
  'pages.ticket.sla.unit': '単位',
  'pages.ticket.sla.unit.minute': '分',
  'pages.ticket.sla.unit.hour': '時間',
  'pages.ticket.sla.unit.day': '日',
  'pages.ticket.sla.unset': 'なし',
  'pages.ticket.sla.workTime': '勤務時間で計上',
  'pages.ticket.sla.hint':
    'チェックした優先度のみ期限が設定されます。応答は担当者の最初の操作、解決はチケットの完了を指します。勤務時間はフローに設定された営業カレンダーで計算されます',
  'pages.ticket.sla.incomplete':
    'チェックした優先度には応答期限または解決期限を設定してください',
  'pages.ticket.sla.inverted':
    '解決期限が応答期限より短い優先度があります。入力が逆になっていないか確認してください',
  'pages.ticket.sla.escalate': '期限超過時のエスカレーション通知',
  'pages.ticket.sla.escalate.tooltip':
    'チケットが応答期限または解決期限を超過したとき、現在の担当者に加えてこれらの人物にも通知されます',
  'pages.ticket.sla.escalate.placeholder': '追加で通知する人物を選択（任意）',
  'pages.ticket.sla.none': '未設定',
  'pages.ticket.sla.state.met': '達成',
  'pages.ticket.sla.state.ok': '正常',
  'pages.ticket.sla.state.breached': '期限超過',
  'pages.ticket.sla.state.running': '残り {left}',
  'pages.ticket.ciLink.title': '関連リソース',
  'pages.ticket.ciLink.label': '提出時に CMDB リソースを関連付け',
  'pages.ticket.ciLink.tooltip':
    '申請者は閲覧権限のあるリソースのみ関連付けられます。必須に設定した場合、リソースの閲覧権限がないユーザーはこのサービスを提出できません',
  'pages.ticket.ciLink.0': '関連付けない',
  'pages.ticket.ciLink.1': '任意',
  'pages.ticket.ciLink.2': '必須',
  'pages.ticket.resource.label': '関連リソース',
  'pages.ticket.resource.placeholder': '名前を入力してリソースを検索',
  'pages.ticket.create.ci.blocked':
    'このサービスは CMDB リソースの関連付けが必要ですが、あなたにはリソースの閲覧権限がないため提出できません。管理者に権限の付与を依頼してください',
  'pages.ticket.form.edit': 'フォームを修正',
  'pages.ticket.form.missing': '承認前に次の項目を入力してください：{fields}',
  'pages.ticket.rating.label': '満足度',
  'pages.ticket.rating.prompt':
    'チケットは終了しました。このサービスを評価してください',
  'pages.ticket.rating.placeholder':
    '良かった点や改善できる点を書いてください（任意）',
  'pages.ticket.rating.submit': '評価を送信',
  'pages.ticket.rating.done': 'ご評価ありがとうございます',
  'pages.ticket.rating.todo': '未評価',
  'pages.ticket.stats.total': 'チケット総数',
  'pages.ticket.stats.processing': '処理中',
  'pages.ticket.stats.avgResolve': '平均処理時間',
  'pages.ticket.stats.responseSla': '応答 SLA 達成率',
  'pages.ticket.stats.resolveSla': '解決 SLA 達成率',
  'pages.ticket.stats.rating': '平均満足度（評価 {n} 件）',
  'pages.ticket.stats.processing.tip':
    '現在も処理中のチケットです。提出日時は問いません',
  'pages.ticket.stats.trend': '日別トレンド',
  'pages.ticket.stats.created': '提出',
  'pages.ticket.stats.closed': '完了',
  'pages.ticket.stats.byStatus': 'ステータス分布',
  'pages.ticket.stats.byPriority': '優先度分布',
  'pages.ticket.stats.byTemplate': 'サービス Top 10',
  'pages.ticket.separator': '、',
};
