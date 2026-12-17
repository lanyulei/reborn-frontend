/** 通知管理モジュールのページ文言（チャネル / ルーティング / サイレンス / テンプレート / 購読 / ソース / 配送トレース） */
export default {
  // ページ共通
  'pages.notify.common.channelOption': '{name}（{type}）',
  'pages.notify.common.biz': 'ビジネス',
  'pages.notify.common.biz.tooltip':
    'ビジネス（テナント）識別子。ルーティング / クォータ / テンプレート解決は biz 単位で分離されます。空欄 = default',
  'pages.notify.common.biz.tooltip.restricted':
    'ロールに付与された通知ビジネスの範囲内でのみ作成できます',
  'pages.notify.common.biz.tooltip.readonly':
    'ビジネス（テナント）識別子。作成後は変更できません',
  'pages.notify.common.biz.placeholder': '空欄 = default',
  'pages.notify.common.biz.filterPlaceholder': 'ビジネス識別子（完全一致）',
  'pages.notify.common.bizIdRule':
    '1-64 文字の小文字英字 / 数字 / アンダースコア / ハイフン',
  'pages.notify.common.name': '名称',
  'pages.notify.common.name.placeholder':
    '任意。64 文字以内。一覧に表示されます',
  'pages.notify.common.description': '説明',
  'pages.notify.common.keyword.placeholder': '名称 / イベントパターン',
  'pages.notify.common.eventPattern': 'イベントパターン',
  'pages.notify.common.eventPattern.rule':
    '完全一致 / プレフィックスワイルドカード（monitor.alert.*）/ 全一致（*）',
  'pages.notify.common.channel': 'チャネル',
  'pages.notify.common.deliveryChannel': '配送チャネル',
  'pages.notify.common.eventId': 'イベント ID',
  'pages.notify.common.eventId.placeholder':
    'イベントからドリルダウン（完全一致）',
  'pages.notify.common.dispatchId': 'タスク ID',
  'pages.notify.common.dispatchId.placeholder':
    'タスクからドリルダウン（完全一致）',
  'pages.notify.common.recipient': '宛先',
  'pages.notify.common.attempts': '試行回数',
  'pages.notify.common.failReason': '失敗理由',
  'pages.notify.common.viewDispatch': 'タスクを表示',
  'pages.notify.common.viewDeliveryLog': '明細を表示',
  'pages.notify.common.unlimited': '無制限',
  'pages.notify.common.zeroUnlimited': '0 = 無制限',
  'pages.notify.common.noDuplicate': '項目は重複できません',
  'pages.notify.common.recipientLength': '各宛先 1-255 文字',

  // 通知チャネル
  'pages.notify.channel.create.title': 'チャネルを作成',
  'pages.notify.channel.edit.title': 'チャネルの編集：{name}',
  'pages.notify.channel.column.name': 'チャネル名',
  'pages.notify.channel.column.type': 'タイプ',
  'pages.notify.channel.column.config': '設定の概要',
  'pages.notify.channel.config.atMobiles': '@ {count} 件の電話番号',
  'pages.notify.channel.action.test': 'テスト',
  'pages.notify.channel.delete.title': 'チャネルを削除',
  'pages.notify.channel.delete.description':
    'ルートから参照されているチャネルは先にルートから外す必要があります。削除しても名称は再利用でき、配送履歴には影響しません。削除してよろしいですか？',
  'pages.notify.channel.form.name.placeholder':
    '1-128 文字。同一ビジネス内で一意',
  'pages.notify.channel.form.type': 'チャネルタイプ',
  'pages.notify.channel.form.type.tooltip':
    '設定構造と送信アダプターが決まります。作成後は変更できません',
  'pages.notify.channel.form.type.readonlyTooltip':
    '作成後は変更できません。タイプを変えるには新しいチャネルを作成してください',
  'pages.notify.channel.form.host': 'SMTP サーバー',
  'pages.notify.channel.form.host.placeholder': '例：smtp.example.com',
  'pages.notify.channel.form.port': 'ポート',
  'pages.notify.channel.form.username': '認証ユーザー名',
  'pages.notify.channel.form.fromAddr': '送信元アドレス',
  'pages.notify.channel.form.url': '対象 URL',
  'pages.notify.channel.form.url.https': 'https:// で始める必要があります',
  'pages.notify.channel.form.headers': '追加リクエストヘッダー',
  'pages.notify.channel.form.headers.tooltip':
    'アウトバウンドリクエストに付与するカスタムヘッダー。最大 16 組。Authorization、Cookie、X-API-Key などの認証情報系ヘッダーはここに入力できません。送信元の検証には下の HMAC 署名シークレットを使ってください',
  'pages.notify.channel.form.headers.add': 'ヘッダーを追加',
  'pages.notify.channel.form.headers.key': '名称',
  'pages.notify.channel.form.headers.key.sensitive':
    '認証情報系ヘッダーはここに入力できません。HMAC 署名シークレットを使ってください',
  'pages.notify.channel.form.headers.value': '値',
  'pages.notify.channel.form.headers.value.editPlaceholder':
    '空欄で現在の値を維持。対象ホストを変更した場合は再入力が必要です',
  'pages.notify.channel.form.timeout': 'アウトバウンドタイムアウト（秒）',
  'pages.notify.channel.form.timeout.tooltip':
    '1-10 秒。バックエンドの既定は 5',
  'pages.notify.channel.form.timeout.required':
    'アウトバウンドタイムアウトを入力してください（1-10 秒）',
  'pages.notify.channel.form.atMobiles': '@ メンション用電話番号',
  'pages.notify.channel.form.atMobiles.tooltip':
    '任意。最大 20 件、各 5-32 文字',
  'pages.notify.channel.form.atMobiles.placeholder':
    '電話番号を入力して Enter。複数入力できます',
  'pages.notify.channel.form.atMobiles.max': '最大 20 件',
  'pages.notify.channel.form.atMobiles.length': '各電話番号は 5-32 文字',
  'pages.notify.channel.form.secret.editPlaceholder':
    '空欄で現在の認証情報を維持。入力するとローテーションされます',
  'pages.notify.channel.form.secret.emailEditTooltip':
    'SMTP サーバーやポートを変更した場合、または STARTTLS をオフにした場合は、パスワードを再入力してください',
  'pages.notify.channel.form.signSecret': '署名シークレット',
  'pages.notify.channel.form.signSecret.tooltip':
    'ボットのセキュリティ設定における DingTalk「加签」/ Feishu「署名検証」のシークレット。ボットで有効にしている場合のみ入力します。書き込み専用',
  'pages.notify.channel.form.signSecret.editPlaceholder':
    '空欄で現在のシークレットを維持。入力するとローテーションされます',
  'pages.notify.channel.form.signSecret.placeholder': '任意。1-512 文字',
  'pages.notify.channel.form.clearSignSecret': '署名シークレットをクリア',
  'pages.notify.channel.form.clearSignSecret.tooltip':
    'オンのまま保存すると署名が無効になります（上の入力は無視されます）',
  'pages.notify.channel.form.qps': 'レート制限 QPS',
  'pages.notify.channel.form.burst': 'バースト上限',
  'pages.notify.channel.form.cardUrl': 'カードのリンク',
  'pages.notify.channel.form.cardUrl.tooltip':
    'テンプレート形式がカードの場合に有効。https が必要です。空欄の場合、DingTalk / WeCom は Markdown にフォールバックし、Feishu のカードにはボタンが付きません',
  'pages.notify.channel.form.cardUrl.rule': 'https:// で始める必要があります',
  'pages.notify.channel.form.cardButton': 'カードボタンの文言',
  'pages.notify.channel.form.cardButton.placeholder': '既定は「詳細を表示」',
  'pages.notify.channel.form.cardButton.needUrl':
    '先にカードのリンクを入力してください',
  'pages.notify.channel.form.perMinute': '毎分クォータ',
  'pages.notify.channel.form.perMinute.tooltip':
    'QPS が 0 の場合に有効。両方 0 の場合はチャネルタイプの既定値になります（DingTalk / WeCom は 20 件/分、Feishu は 100 件/分）',
  'pages.notify.channel.form.perMinute.placeholder': '0 = タイプ既定',
  'pages.notify.channel.test.title': 'テストイベントを送信：{name}',
  'pages.notify.channel.test.defaultTitle': '通知チャネルの接続テスト',
  'pages.notify.channel.test.submit': '送信',
  'pages.notify.channel.test.created': 'テストイベントを作成しました',
  'pages.notify.channel.test.eventType': 'イベントタイプ',
  'pages.notify.channel.test.eventType.tooltip':
    'このタイプをカバーする event_pattern のルートがあり、かつそのチャネルセットにこのインスタンスが含まれる場合にのみ実際に配送されます',
  'pages.notify.channel.test.eventType.rule':
    '小文字英字または数字で始まるドット区切り文字列。最大 128 文字',
  'pages.notify.channel.test.eventTitle': 'イベントタイトル',
  'pages.notify.channel.test.recipients': '宛先の指定',
  'pages.notify.channel.test.recipients.tooltip':
    '空欄 = ルートが宛先ポリシーに従って解決します（本番イベントと同じ経路）。入力できるのは、自分自身（ユーザー ID、プロフィールのメールアドレスへ送信）と、このチャネルに紐づいたルートの固定宛先のみです。ボットとプラグインのチャネルでは $bot（チャネル自身の既定宛先）も入力できます。その他のメールアドレスやグループ識別子は拒否されます',
  'pages.notify.channel.test.recipients.placeholder':
    '空欄でルートが解決。自分自身、またはルートの固定宛先を入力して Enter',
  'pages.notify.channel.test.recipients.self': '自分自身（{name}）',
  'pages.notify.channel.test.recipients.bot': 'チャネル自身の既定宛先（$bot）',
  'pages.notify.channel.test.recipients.rejected':
    'テストイベントは送信されませんでした。「宛先の指定」を確認してください。入力できるのは自分自身のユーザー ID と、このチャネルに紐づいたルートの固定宛先のみです。ボットとプラグインのチャネルでは $bot も入力できます',
  'pages.notify.channel.test.hint':
    'テストイベントは実際に宛先へ送信されます。同一チャネルでは {seconds} 秒に 1 回しかテストできません。',
  'pages.notify.channel.test.recipients.max': '最大 20 件',
  'pages.notify.channel.test.payload': '追加ペイロード（JSON）',
  'pages.notify.channel.test.payload.tooltip':
    '任意。イベント payload の test コンテキストへマージされます',
  'pages.notify.channel.test.payload.object':
    'JSON オブジェクトである必要があります',
  'pages.notify.channel.test.payload.invalid': 'JSON の形式が正しくありません',
  'pages.notify.channel.test.result.desc':
    'イベントは非同期の配送経路に入りました（ルーティング → テンプレート → 送信）。「配送トレース」でイベント ID により配信タスクと配送明細を確認できます：',

  // 通知ルーティング
  'pages.notify.route.create.title': 'ルートを作成',
  'pages.notify.route.edit.title': 'ルートの編集：{name}',
  'pages.notify.route.column.severityMin': '重要度の下限',
  'pages.notify.route.column.priority': '優先度',
  'pages.notify.route.column.recipient': '宛先ポリシー',
  'pages.notify.route.recipient.fixed': '固定 {count}',
  'pages.notify.route.recipient.subscription': '購読者',
  'pages.notify.route.delete.title': 'ルートを削除',
  'pages.notify.route.delete.description':
    '削除しても処理中の配信タスクは通常どおり完了します。削除してよろしいですか？',
  'pages.notify.route.form.severityMin.tooltip':
    '重要度が下限以上のイベントのみヒットします。既定は 1（情報）',
  'pages.notify.route.form.severityMin.placeholder': '既定 1（情報）',
  'pages.notify.route.form.priority.tooltip':
    '1-9。1 が最高。複数のルートがヒットした場合は最も高い優先度が採用されます。既定は 5',
  'pages.notify.route.form.priority.placeholder': '既定 5',
  'pages.notify.route.form.tags': 'タグ一致',
  'pages.notify.route.form.tags.tooltip':
    'payload のタグがすべて一致した場合のみヒット（AND）。最大 16 組。未入力 = 条件なし',
  'pages.notify.route.form.tags.add': 'タグ条件を追加',
  'pages.notify.route.form.tags.key': 'キー',
  'pages.notify.route.form.tags.value': '値',
  'pages.notify.route.form.channels': '対象チャネル',
  'pages.notify.route.form.channels.tooltip':
    'ヒットした場合に展開されるチャネルインスタンスのセット（ルートと同一ビジネスである必要があります）。有効なチャネルごとに配信タスクが並行生成されます',
  'pages.notify.route.form.channels.placeholder': 'チャネルを選択。1-50 件',
  'pages.notify.route.form.channels.max': '最大 50 件',
  'pages.notify.route.form.recipientFixed': '固定宛先',
  'pages.notify.route.form.recipientFixed.tooltip':
    'メールチャネルの宛先アドレスです。選択したチャネルにメールが含まれる場合、固定宛先を入力するか「購読者を追加」を有効にする必要があります。SMS / 音声チャネルには電話番号を入力します（+ と国番号を付けられます。付けていない番号にはチャネルの既定国番号が補われます）。電話番号でない項目はこの 2 種のチャネルからは送信されません。Webhook はチャネル自身のアドレスへ、DingTalk / WeCom / Feishu のボットはチャネルに紐づいたグループへ送るため、ここは参照されません。プラグインチャネルはここ的各项に対して 1 回ずつ送信します（空欄の場合はチャネルの既定宛先へ送信されます）',
  'pages.notify.route.form.recipientFixed.placeholder.email':
    'メールチャネルには宛先アドレスが必要です。入力して Enter。最大 100 件',
  'pages.notify.route.form.recipientFixed.placeholder':
    '任意。入力して Enter。最大 100 件',
  'pages.notify.route.form.recipientFixed.required':
    'メールチャネルが含まれています。固定宛先を設定するか「購読者を追加」を有効にしてください',
  'pages.notify.route.form.recipientFixed.max': '最大 100 件',
  'pages.notify.route.form.recipientSubscription': '購読者を追加',
  'pages.notify.route.form.recipientSubscription.tooltip':
    'この種類のイベントを「メール」で購読しているユーザーをメールチャネルの宛先に追加し、固定宛先と重複排除します。メールチャネルにのみ作用します',
  'pages.notify.route.form.aggregateWindow': '集約ウィンドウ（秒）',
  'pages.notify.route.form.aggregateWindow.tooltip':
    '0 = 集約なし（既定）。>0 は 30-300 である必要があります。グループキーを持つイベントはマイクロバッチされます',
  'pages.notify.route.form.aggregateWindow.placeholder': '既定 0',
  'pages.notify.route.form.aggregateWindow.rule': '0 または 30-300',
  'pages.notify.route.form.suppressThreshold': '集約抑止しきい値',
  'pages.notify.route.form.suppressThreshold.tooltip':
    'グループ数がこれを超えるとダイジェストモードに切り替わります。既定は 500',
  'pages.notify.route.form.suppressThreshold.placeholder': '既定 500',
  'pages.notify.route.form.suppressDuration': '抑止時間（分）',
  'pages.notify.route.form.suppressDuration.tooltip':
    'しきい値超過後の同一グループキーのサイレンスウィンドウ。既定は 30',
  'pages.notify.route.form.suppressDuration.placeholder': '既定 30',

  // 通知サイレンス
  'pages.notify.silence.create.title': 'サイレンスルールを作成',
  'pages.notify.silence.edit.title': 'サイレンスルールの編集：{name}',
  'pages.notify.silence.column.severityMax': '重要度の上限',
  'pages.notify.silence.column.timeWindow': '時間帯',
  'pages.notify.silence.window.summary': '{start}-{end}（{tz}）',
  'pages.notify.silence.window.always': '常時',
  'pages.notify.silence.delete.title': 'サイレンスルールを削除',
  'pages.notify.silence.delete.description':
    '削除するとこのルールは一致対象から外れます。削除してよろしいですか？',
  'pages.notify.silence.form.severityMax.tooltip':
    'このレベル以下のイベントのみサイレンスできます。既定は 2（警告）',
  'pages.notify.silence.form.severityMax.placeholder': '既定 2（警告）',
  'pages.notify.silence.form.windowEnabled': '時間帯を限定',
  'pages.notify.silence.form.windowEnabled.tooltip':
    'オフ = 常時サイレンス。保存時にオフにすると時間帯がクリアされます',
  'pages.notify.silence.form.windowStart': 'ウィンドウ開始',
  'pages.notify.silence.form.windowStart.tooltip':
    '24 時間制の HH:MM。日をまたげます（例：22:00→08:00 で夜間をカバー）',
  'pages.notify.silence.form.windowEnd': 'ウィンドウ終了',
  'pages.notify.silence.form.windowEnd.sameAsStart':
    '終了は開始と同じにできません',
  'pages.notify.silence.form.tz': 'タイムゾーン',
  'pages.notify.silence.form.tz.tooltip': 'IANA タイムゾーン名。既定は UTC',
  'pages.notify.silence.form.tz.rule':
    'IANA タイムゾーン名（例：Asia/Shanghai）',

  // 通知テンプレート
  'pages.notify.template.create.title': 'テンプレートを作成',
  'pages.notify.template.edit.title': 'テンプレートの編集：{name}',
  'pages.notify.template.search.placeholder':
    'イベントタイプ / チャネル / 件名',
  'pages.notify.template.column.eventType': 'イベントタイプ',
  'pages.notify.template.column.channelType': 'チャネルタイプ',
  'pages.notify.template.column.subject': '件名テンプレート',
  'pages.notify.template.column.format': '出力フォーマット',
  'pages.notify.template.form.format.tooltip':
    'メールは HTML のみ有効（それ以外はプレーンテキストとして送信）。グループボット：カード → カードメッセージ、Markdown / HTML → Markdown、テキスト → テキスト。Webhook はそのまま透過されます',
  'pages.notify.template.column.version': 'バージョン',
  'pages.notify.template.delete.title': 'テンプレートを削除',
  'pages.notify.template.delete.description':
    '削除後も 3 軸の組み合わせは再利用でき、配送履歴には影響しません。削除してよろしいですか？',
  'pages.notify.template.form.eventType.tooltip':
    "完全一致または '*' ワイルドカード。'*' 以外の値は小文字英字または数字で始まるドット区切り文字列です",
  'pages.notify.template.form.eventType.placeholder':
    'monitor.alert.firing または *',
  'pages.notify.template.form.eventType.rule':
    "'*' または小文字英字もしくは数字で始まるドット区切り文字列。最大 128 文字",
  'pages.notify.template.form.channelType.tooltip':
    "3 軸による上書きのチャネル軸。'*' ワイルドカードを指定できます",
  'pages.notify.template.form.subject.tooltip':
    'メールの件名 / ボットのタイトル。Go template 記法',
  'pages.notify.template.form.subject.placeholder': 'アラート：{title}',
  'pages.notify.template.form.body': '本文テンプレート',
  'pages.notify.template.form.body.tooltip.title': 'Go template 記法',
  'pages.notify.template.form.body.tooltip.content':
    '使用可能な変数：Title / Payload / Severity / Count / Samples / BizID / EventTime',
  'pages.notify.template.form.body.placeholder':
    'イベント：{title}\nビジネス：{biz}',

  // 購読管理
  'pages.notify.subscription.create.title': '購読を作成',
  'pages.notify.subscription.edit.title': '購読の編集：{name}',
  'pages.notify.subscription.column.userId': '購読者',
  'pages.notify.subscription.column.userId.tooltip':
    'ユーザー ID（本人または管理者による代行）',
  'pages.notify.subscription.column.userId.placeholder':
    'ユーザー ID（既定は本人）',
  'pages.notify.subscription.column.channelPrefs': 'チャネル設定',
  'pages.notify.subscription.prefWithTarget': '{channel}：{target}',
  'pages.notify.subscription.delete.title': '購読を削除',
  'pages.notify.subscription.delete.description':
    '削除しても同じキーで再作成できます。削除してよろしいですか？',
  'pages.notify.subscription.form.userId.tooltip':
    '空欄 = 本人。他人を指定するには管理者権限が必要です（代行）',
  'pages.notify.subscription.form.userId.placeholder': '空欄 = 本人',
  'pages.notify.subscription.form.userId.rule': 'ユーザー ID は UUID 形式です',
  'pages.notify.subscription.form.biz.tooltip':
    '購読はビジネス単位で照合されます。空欄 = default',
  'pages.notify.subscription.form.eventPattern.tooltip':
    '完全一致 / プレフィックスワイルドカード（monitor.alert.*）/ 全一致（*）。ルートと同じ形式',
  'pages.notify.subscription.form.prefs.title': 'チャネル設定（最低 1 つ）',
  'pages.notify.subscription.form.email.tooltip':
    '購読するとプロフィールのメールアドレスが宛先になります',
  'pages.notify.subscription.form.pref.none': '購読しない',
  'pages.notify.subscription.form.pref.subscribed': '購読',
  'pages.notify.subscription.form.pref.subscribedDefault':
    '購読（既定の結び付け）',
  'pages.notify.subscription.form.pref.target': '対象グループを指定',
  'pages.notify.subscription.form.target.label': '{channel}の対象グループ',
  'pages.notify.subscription.form.target.tooltip':
    '$ で始まるグループ識別子（例：$group:ops）。DingTalk / WeCom / Feishu のボットチャネルは常にチャネルに紐づいたグループへ送信され、ここの購読や対象グループはメッセージの送り先を変えません',
  'pages.notify.subscription.form.target.placeholder':
    '「対象グループを指定」を選択してから入力してください',
  'pages.notify.subscription.msg.atLeastOne':
    '少なくとも 1 つのチャネルに購読設定を行ってください',

  // イベントソース
  'pages.notify.producer.create.title': 'ソースを作成',
  'pages.notify.producer.edit.title': 'ソースの編集：{name}',
  'pages.notify.producer.column.name': '名称',
  'pages.notify.producer.column.id': 'ソース ID',
  'pages.notify.producer.column.id.tooltip':
    '外部からのプッシュ時に Authorization ヘッダーに入ります：HMAC <ソース ID>:<署名>:<タイムスタンプ>。これはシークレットではないため、ここからいつでもコピーできます',
  'pages.notify.producer.column.whitelist': 'イベントホワイトリスト',
  'pages.notify.producer.column.limit': 'イングレス制限',
  'pages.notify.producer.column.limit.tooltip':
    '毎秒 / 毎日（UTC）のイングレスイベント上限。超過すると 429',
  'pages.notify.producer.column.expireTime': '有効期限',
  'pages.notify.producer.neverExpire': '無期限',
  'pages.notify.producer.limit.perSecond': '{n}/秒',
  'pages.notify.producer.limit.perDay': '{n}/日',
  'pages.notify.producer.limit.summary': '{qps} · {daily}',
  'pages.notify.producer.rotate.title': 'トークンをローテーション',
  'pages.notify.producer.rotate.description':
    '旧トークンは即時に無効化され（10 秒以内に反映）、新トークンは 1 回しか表示されません。ローテーションしてよろしいですか？',
  'pages.notify.producer.rotate.success': 'ローテーションしました',
  'pages.notify.producer.delete.title': 'ソースを削除',
  'pages.notify.producer.delete.description':
    '削除するとトークンも失効します（名称は再利用可）。削除してよろしいですか？',
  'pages.notify.producer.form.name.tooltip': '同一ビジネス内の未削除行で一意',
  'pages.notify.producer.form.name.placeholder': '1-64 文字',
  'pages.notify.producer.form.whitelist': 'イベントタイプホワイトリスト',
  'pages.notify.producer.form.whitelist.tooltip':
    '空欄 = イベントタイプを限定しません（トークンの範囲は引き続きビジネスに限定）。項目はイベントパターンです',
  'pages.notify.producer.form.whitelist.placeholder':
    'monitor.alert.*（Enter で確定。最大 32 項目）',
  'pages.notify.producer.form.whitelist.max': '最大 32 項目',
  'pages.notify.producer.form.qpsLimit': '毎秒イングレス上限',
  'pages.notify.producer.form.qpsLimit.tooltip':
    'パイプラインのイングレスでソースごとにカウントされ、超過すると 429。0 = 無制限',
  'pages.notify.producer.form.dailyLimit': '毎日イングレス上限',
  'pages.notify.producer.form.dailyLimit.tooltip':
    'UTC の日付でカウント。0 = 無制限',
  'pages.notify.producer.form.expireTime.tooltip':
    '空欄 = 無期限。保存時に空欄にすると有効期限がクリアされます',
  'pages.notify.producer.form.expireTime.past':
    '有効期限は現在より後にしてください',
  'pages.notify.producer.token.title': 'アクセストークン：{name}',
  'pages.notify.producer.token.ok': '保存しました',
  'pages.notify.producer.token.warning':
    'トークンの表示はこの 1 回だけです。保存されるのはハッシュのみで、API で再取得することはできません。紛失した場合はローテーションで再発行するしかありません。今すぐ適切に保管してください。',
  'pages.notify.producer.token.id': 'ソース ID：{id}',
  'pages.notify.producer.token.hint':
    'データプレーンからのアクセス：Authorization: HMAC {id}:{sig}:{ts}（±5 分のリプレイ防止）',

  // 通知イベント
  'pages.notify.event.column.eventType': 'イベントタイプ',
  'pages.notify.event.column.eventType.placeholder':
    'イベントタイプ（完全一致）',
  'pages.notify.event.column.title': 'タイトル',
  'pages.notify.event.column.severity': '重要度',
  'pages.notify.event.column.status': 'ルーティング状態',
  'pages.notify.event.column.publishState': '発行状態',
  'pages.notify.event.column.source': 'ソース',
  'pages.notify.event.column.publishAttempts': '発行試行',
  'pages.notify.event.column.createTime': '登録日時',
  'pages.notify.event.detail.nextPublishTime': '次回発行時刻',
  'pages.notify.event.detail.dedupKey': '重複排除キー',
  'pages.notify.event.detail.groupKey': '集約グループキー',
  'pages.notify.event.detail.recipients': '明示的な宛先',
  'pages.notify.event.detail.recipients.empty':
    '—（ルートの宛先ポリシーで解決）',
  'pages.notify.event.detail.payload': 'ペイロード',
  'pages.notify.event.detail.payload.empty': '—（ペイロードなし）',
  'pages.notify.event.replay.action': '再送',
  'pages.notify.event.replay.title': 'イベントを再送',
  'pages.notify.event.replay.description':
    'このイベントの内容で新しいイベントを作成し、ルーティング・テンプレート・送信をもう一度行います。一致したチャネルに再度通知が届きます。同一イベントは {seconds} 秒に 1 回しか再送できません。再送してよろしいですか？',
  'pages.notify.event.replay.success':
    '再送しました。新しいイベントは一覧の先頭にあります',

  // バックエンドエラーコード
  'pages.notify.error.NOTIFY_TEST_TOO_FREQUENT':
    '操作が頻繁すぎます。同一チャネルのテストと同一イベントの再送は 10 秒に 1 回しかできません。しばらく待ってから再試行してください',

  // 配信タスク
  'pages.notify.dispatch.column.channel.placeholder': '対象チャネル',
  'pages.notify.dispatch.column.nextRetry': '次回リトライ',
  'pages.notify.dispatch.column.lastError': '直近の失敗理由',
  'pages.notify.dispatch.column.createTime': '生成日時',
  'pages.notify.dispatch.detail.pending': '—（送信時にレンダリング）',
  'pages.notify.dispatch.detail.sendKey': '冪等キー',
  'pages.notify.dispatch.detail.template': 'レンダリングテンプレート',
  'pages.notify.dispatch.detail.template.default': '組み込み既定テンプレート',
  'pages.notify.dispatch.detail.agg': '集約サマリー',
  'pages.notify.dispatch.detail.agg.count': '{count} 件のイベント',
  'pages.notify.dispatch.detail.agg.digest':
    'ダイジェストモード（しきい値超過。明細なし）',
  'pages.notify.dispatch.detail.agg.samples': 'サンプル {count} 件',
  'pages.notify.dispatch.detail.agg.single': '—（単一イベント）',
  'pages.notify.dispatch.detail.subject': 'レンダリング済みの件名',
  'pages.notify.dispatch.detail.body': 'レンダリング済みの本文',
  'pages.notify.dispatch.detail.raw': '元のスナップショット',
  'pages.notify.dispatch.detail.raw.empty': '—（スナップショットなし）',

  // デッドレターキュー
  'pages.notify.dlq.column.replayState': 'リプレイ状態',
  'pages.notify.dlq.column.createTime': '移管日時',
  'pages.notify.dlq.replay.action': 'リプレイ指定',
  'pages.notify.dlq.replay.description':
    'デッドレターワーカーが配信タスクを再生成します。指定してよろしいですか？',
  'pages.notify.dlq.replay.success': 'リプレイ待ちとして指定しました',

  // 配送明細
  'pages.notify.deliveryLog.column.ok': '結果',
  'pages.notify.deliveryLog.column.attempt': '試行回数',
  'pages.notify.deliveryLog.column.latency': '所要時間',
  'pages.notify.deliveryLog.latency.ms': '{ms} ms',
  'pages.notify.deliveryLog.column.providerMsgId': 'プロバイダーメッセージ ID',
  'pages.notify.deliveryLog.column.createTime': '登録日時',
  'pages.notify.channel.form.plugin': 'プラグイン',
  'pages.notify.channel.form.plugin.tooltip':
    '「プラグイン管理」の通知チャネルグループに登録されたプラグインから送信されます。作成後は変更できません。',
  'pages.notify.channel.form.plugin.disabled': '（無効化済み）',
  'pages.notify.channel.form.pluginConfig': 'プラグイン設定',
  'pages.notify.channel.form.pluginConfig.tooltip':
    'JSON オブジェクト。構造はこのチャネルのプラグインが定義します（プラグインの説明を参照）。認証情報をここに入力しないでください。認証情報は下のフィールドに入力します。',
  'pages.notify.channel.form.pluginConfig.rule':
    'JSON オブジェクト（波括弧で囲まれたキーと値のペア）である必要があります。配列やその他の型は不可です',
  'pages.notify.channel.form.pluginConfig.tooLarge':
    '設定は 64KB を超えられません',
  'pages.notify.channel.telecom.provider': 'プロバイダー',
  'pages.notify.channel.telecom.provider.tooltip':
    'SMS / 音声通話はクラウドプロバイダーから送信されます。作成後は変更できません。プロバイダーを変えるには新しいチャネルを作成してください',
  'pages.notify.channel.telecom.accessKeyId.editTooltip':
    '変更した場合はプロバイダーシークレットも同時に再入力してください',
  'pages.notify.channel.telecom.secret.rekey':
    'アクセスキー ID を変更しました。対応するプロバイダーシークレットも入力してください',
  'pages.notify.channel.telecom.id.rule':
    '1-64 文字の英字 / 数字 / アンダースコア / ドット / ハイフン',
  'pages.notify.channel.telecom.region': 'リージョン',
  'pages.notify.channel.telecom.region.tooltip':
    'テンセントクラウドでは必須（例：ap-guangzhou）。アリババクラウドでは省略可',
  'pages.notify.channel.telecom.region.aliyunPlaceholder':
    '任意。例：cn-hangzhou',
  'pages.notify.channel.telecom.region.rule':
    '1-32 文字の小文字英字 / 数字 / ハイフン',
  'pages.notify.channel.telecom.appId': 'アプリケーション ID',
  'pages.notify.channel.telecom.appId.tooltip':
    'テンセントクラウドコンソールの SMS / 音声アプリケーションの SdkAppId',
  'pages.notify.channel.telecom.signName': 'SMS 署名',
  'pages.notify.channel.telecom.signName.tooltip':
    'プロバイダーで承認済みの署名をそのまま入力します',
  'pages.notify.channel.telecom.templateCode': 'テンプレートコード',
  'pages.notify.channel.telecom.templateCode.tooltip':
    'プロバイダーで承認済みのテンプレート。文面はプロバイダー側にあり、プラットフォームは変数を埋め込むだけです',
  'pages.notify.channel.telecom.templateCode.tencentPlaceholder':
    'テンプレート ID',
  'pages.notify.channel.telecom.countryCode': '既定の国番号',
  'pages.notify.channel.telecom.countryCode.tooltip':
    '国番号のない番号に補完されます。+ は付きません。空欄で 86',
  'pages.notify.channel.telecom.countryCode.aliyunVoiceTooltip':
    '国番号のない番号に補完されます。+ は付きません。空欄で 86。アリババクラウドの音声は中国大陸の番号のみ対応です',
  'pages.notify.channel.telecom.countryCode.rule':
    '1-4 桁の数字。0 で始められません',
  'pages.notify.channel.telecom.params': 'テンプレート変数',
  'pages.notify.channel.telecom.params.aliyunTooltip':
    'プロバイダーのテンプレート内の変数と 1 対 1 で対応します。最大 16 項目。アリババクラウドは変数名で値を渡すため、名前はテンプレートと一致させる必要があります。値はすべて 1 行に圧縮され、最大長を超えると切り詰められます',
  'pages.notify.channel.telecom.params.tencentTooltip':
    'プロバイダーのテンプレート内の変数と 1 対 1 で対応します。最大 16 項目。テンセントクラウドはここの並び順で値を渡し、名前は表示のみです。矢印で並び替えできます。値はすべて 1 行に圧縮され、最大長を超えると切り詰められます',
  'pages.notify.channel.telecom.params.add': '変数を追加',
  'pages.notify.channel.telecom.params.name': '変数名',
  'pages.notify.channel.telecom.params.name.rule':
    '英字またはアンダースコアで始まり、英字・数字・アンダースコアのみ。最大 32 文字',
  'pages.notify.channel.telecom.params.name.duplicate':
    '変数名は重複できません',
  'pages.notify.channel.telecom.params.source': '値のソース',
  'pages.notify.channel.telecom.params.payload.placeholder':
    'フィールドパス（例：labels.instance）',
  'pages.notify.channel.telecom.params.payload.rule':
    'ドット区切りのパス。各セグメントは英字・数字・アンダースコア・ハイフンのみ。最大 8 セグメント',
  'pages.notify.channel.telecom.params.const.placeholder': '固定テキスト',
  'pages.notify.channel.telecom.params.maxLen': '最大長',
  'pages.notify.channel.telecom.source.title': 'イベントタイトル',
  'pages.notify.channel.telecom.source.subject': 'レンダリング済みの件名',
  'pages.notify.channel.telecom.source.body': 'レンダリング済みの本文',
  'pages.notify.channel.telecom.source.severity': '重要度',
  'pages.notify.channel.telecom.source.time': 'イベント時刻',
  'pages.notify.channel.telecom.source.count': '集約件数',
  'pages.notify.channel.telecom.source.payload': 'ペイロードフィールド',
  'pages.notify.channel.telecom.source.const': '固定テキスト',
  'pages.notify.channel.telecom.dailyLimit': '毎日の上限',
  'pages.notify.channel.telecom.dailyLimit.tooltip':
    'このチャネルが 1 日（UTC）に送信できる最大件数 / 通話数。0 は無制限。上限に達すると当日のタスクはデッドレターに入り、翌日にリプレイできます',
  'pages.notify.channel.telecom.dailyLimit.placeholder':
    '空欄で 1000。0 は無制限',
  'pages.notify.channel.telecom.recipientInterval':
    '同一番号への最短間隔（秒）',
  'pages.notify.channel.telecom.recipientInterval.tooltip':
    '同一番号への 2 回の通知の間に最低限空ける時間。イベントおよび同タイプのチャネル横断でカウントされます。0 は無制限。間隔内の通知は「スキップ済み」と表示されます。同一イベントのリトライと再ダイヤルは制限されません',
  'pages.notify.channel.telecom.recipientInterval.voicePlaceholder':
    '空欄で 120。0 は無制限',
  'pages.notify.channel.telecom.recipientInterval.smsPlaceholder':
    '空欄で 0（無制限）',
  'pages.notify.channel.telecom.recipientHourly': '同一番号の毎時上限',
  'pages.notify.channel.telecom.recipientHourly.tooltip':
    '同一番号が 1 時間に受け取れる最大件数 / 通話数。同タイプのチャネル横断でカウントされます。0 は無制限。超過分は「スキップ済み」と表示されます',
  'pages.notify.channel.telecom.recipientHourly.voicePlaceholder':
    '空欄で 10。0 は無制限',
  'pages.notify.channel.telecom.recipientHourly.smsPlaceholder':
    '空欄で 30。0 は無制限',
  'pages.notify.channel.telecom.showNumber': '発信者番号',
  'pages.notify.channel.telecom.showNumber.tooltip':
    'アリババクラウドで購入した発信番号。空欄の場合は共有番号プールを使用します',
  'pages.notify.channel.telecom.showNumber.placeholder': '任意',
  'pages.notify.channel.telecom.showNumber.rule': '数字のみ。+ を付けられます',
  'pages.notify.channel.telecom.playTimes': '読み上げ回数',
  'pages.notify.channel.telecom.playTimes.placeholder': '1-3。空欄で 2',
  'pages.notify.channel.telecom.ackKey': '承認キー',
  'pages.notify.channel.telecom.ackKey.tooltip':
    '応答後にこの数字キーを押すとアラートを承認できます。空欄で無効です。どのキーを押すかはテンプレートの読み上げ内容で自分で案内してください。コールバックトークンの設定が必要で、さらに着信番号がプラットフォームのユーザーに対応しており、そのユーザーがこのアラートの通知受信者である必要があります',
  'pages.notify.channel.telecom.ackKey.placeholder': '1 桁の数字。空欄で無効',
  'pages.notify.channel.telecom.ackKey.rule': '1 桁の数字（0-9）のみ',
  'pages.notify.channel.telecom.redial': '無応答時の再ダイヤル回数',
  'pages.notify.channel.telecom.redial.tooltip':
    '無応答・話中・電源オフのときに再ダイヤルする回数。0 は再ダイヤルなし。コールバックトークンの設定が必要です',
  'pages.notify.channel.telecom.redial.placeholder': '0-3。空欄で 0',
  'pages.notify.channel.telecom.redialInterval': '再ダイヤル間隔（秒）',
  'pages.notify.channel.telecom.redialInterval.placeholder':
    '30-600。空欄で 60',
  'pages.notify.channel.telecom.token': 'コールバックトークン',
  'pages.notify.channel.telecom.token.tooltip':
    'プロバイダーが通話結果やキー押下をプラットフォームへ返す際の唯一の認証情報で、コールバックアドレスの末尾に付けられます。必ずランダムな文字列にしてください。保存後は表示できません',
  'pages.notify.channel.telecom.token.placeholder':
    '24-128 文字の英字 / 数字 / ハイフン / アンダースコア',
  'pages.notify.channel.telecom.token.editPlaceholder':
    '設定済み。空欄で維持。入力すると変更されます',
  'pages.notify.channel.telecom.token.generate': 'ランダム生成',
  'pages.notify.channel.telecom.token.rule':
    '24-128 文字。英字・数字・ハイフン・アンダースコアのみ',
  'pages.notify.channel.telecom.token.required':
    '承認キーまたは無応答再ダイヤルを有効にする場合はコールバックトークンの設定が必要です',
  'pages.notify.channel.telecom.token.clear': 'コールバックトークンをクリア',
  'pages.notify.channel.telecom.token.clear.tooltip':
    'クリアするとプロバイダーのコールバックは受け付けられなくなります。承認キーまたは無応答再ダイヤルが有効な間はクリアできません',
  'pages.notify.channel.telecom.callback.title':
    'プロバイダーのコールバックアドレス',
  'pages.notify.channel.telecom.callback.afterCreate':
    '保存後に表示されます。アドレスにはチャネル識別子が含まれるため、作成の完了後に確定します',
  'pages.notify.channel.telecom.callback.tokenMark': '<コールバックトークン>',
  'pages.notify.channel.telecom.callback.tokenHidden':
    'コールバックトークンは設定済みで、再表示できません。紛失した場合は新しいものを入力し、プロバイダー設定のアドレスも合わせて更新してください',
  'pages.notify.channel.telecom.callback.noToken':
    'コールバックトークンがまだありません。入力またはランダム生成すると、ここに完全なアドレスが表示されます',
  'pages.notify.channel.telecom.callback.desc':
    '先頭に通知パイプラインサービスの外部公開ドメイン（https）を付けて、プロバイダー設定の通話応答 / キー押下コールバックアドレスに入力してください。通知パイプラインサービスの /callback/v1/voice/ がインターネットからアクセス可能である必要があります。アドレス自体が認証情報のため、外部に共有しないでください',
  'pages.notify.channel.telecom.callback.savedTitle':
    'コールバックアドレスを保存してください',
  'pages.notify.channel.telecom.callback.savedDesc':
    'トークン付きの完全なアドレスを表示できるのはこの 1 回だけです。閉じるとパスのみ表示されます。',
  'pages.notify.channel.test.telecom.sms':
    '実際にプロフィールの電話番号へ SMS を 1 通送信し、費用が発生します。テストは自分自身にのみ送られます',
  'pages.notify.channel.test.telecom.voice':
    '実際にプロフィールの電話番号へ電話を 1 回発信し、費用が発生します。テストは自分自身にのみ発信されます',
  'pages.notify.channel.test.telecom.noPhone':
    'プロフィールに電話番号がまだありません。先に「プロフィール」で入力してください。ない場合テストを送信できません',
  'pages.notify.dispatch.detail.userId': '該当ユーザー',
  'pages.notify.dispatch.detail.receipts': 'プロバイダー応答',
  'pages.notify.dispatch.receipt.digit': 'キー {digit}',
  'pages.notify.dispatch.receipt.duration': '通話 {seconds} 秒',
  'pages.notify.dispatch.receipt.ack.pending': '承認待ち',
  'pages.notify.dispatch.receipt.ack.handled': '承認処理済み（{time}）：{note}',
  'pages.notify.subscription.form.phone.tooltip':
    'プロフィールの電話番号へ送信され、入力できる宛先はありません。プロフィールに番号がない場合は届きません',
  'pages.notify.template.form.channelType.telecom':
    'SMS / 音声の本文はプロバイダーで承認されたテンプレートにあります。ここでレンダリングされた件名と本文はプレーンテキストで、チャネルのテンプレート変数で「レンダリング済みの件名 / 本文」を選択した場合にのみそこへ挿入され、1 行に圧縮されます',
  'pages.notify.route.empty.noChannel':
    '通知チャネルがありません。ルーティング設定には先にチャネルを作成してください',
  'pages.notify.channel.empty.new': '通知チャネルがまだありません',
};
