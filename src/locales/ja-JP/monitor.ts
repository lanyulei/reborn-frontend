import monitorAlert from './monitorAlert';
import monitorNoise from './monitorNoise';
import monitorOps from './monitorOps';
import monitorRuleExt from './monitorRuleExt';
import monitorRuleTools from './monitorRuleTools';

/** モニタリング：メニュー / 操作権限 / 列挙 / アラートイベント / アラートルール / ミュートルール / アラート購読 / データソース / 即時クエリ */
export default {
  // メニュー / 操作権限
  'menu.monitor': 'モニタリング',
  'menu.monitor.notice': '通知ポリシー',
  'menu.monitor.metric': 'メトリクス',
  'menu.monitor.insight': '稼働分析',
  'menu.monitor.alert': 'アラートイベント',
  'menu.monitor.alert-detail': 'アラート詳細',
  'menu.monitor.rule': 'アラートルール',
  'menu.monitor.mute': 'ノイズ削減ルール',
  'menu.monitor.subscription': 'アラート購読',
  'menu.monitor.datasource': 'データソース管理',
  'menu.monitor.explore': '即時クエリ',
  'permission.monitor.rule.create': 'アラートルールを新規作成',
  'permission.monitor.rule.edit':
    'アラートルールの編集 / クローン / 移動 / ロールバック',
  'permission.monitor.rule.delete': 'アラートルールを削除',
  'permission.monitor.rule.toggle': 'アラートルールの有効化 / 無効化',
  'permission.monitor.rule.import': 'アラートルールのインポート',
  'permission.monitor.rule.export': 'アラートルールのエクスポート',
  'permission.monitor.rule.group': 'ルールグループの管理',
  'permission.monitor.rule.scope': 'グループへの権限付与',
  'permission.monitor.mute.create': 'ミュートルールを新規作成',
  'permission.monitor.mute.edit': 'ミュートルールを編集',
  'permission.monitor.mute.delete': 'ミュートルールを削除',
  'permission.monitor.subscription.create': 'アラート購読を新規作成',
  'permission.monitor.subscription.edit': 'アラート購読の編集 / 有効化・無効化',
  'permission.monitor.subscription.delete': 'アラート購読を削除',
  'permission.monitor.datasource.create': 'データソースを新規作成',
  'permission.monitor.datasource.edit': 'データソースを編集',
  'permission.monitor.datasource.delete': 'データソースを削除',
  'permission.monitor.datasource.test': 'データソースの接続テスト',

  // 列挙
  'enum.monitor.evalStatus.0': '未評価',
  'enum.monitor.evalStatus.1': '正常',
  'enum.monitor.evalStatus.2': 'アラート中',
  'enum.monitor.evalStatus.3': 'データなし',
  'enum.monitor.evalStatus.4': 'クエリエラー',
  'enum.monitor.evalStatus.5': '有効時間外',
  'enum.monitor.alertStatus.1': 'アラート中',
  'enum.monitor.alertStatus.2': '回復済み',
  'enum.monitor.alertStatus.3': 'クローズ済み',
  'enum.monitor.health.0': '不明',
  'enum.monitor.health.1': '正常',
  'enum.monitor.health.2': '異常',
  'enum.monitor.authType.1': 'なし',
  'enum.monitor.authType.2': 'Basic',
  'enum.monitor.authType.3': 'Bearer',
  'enum.monitor.datasourceScope.1': '指定データソース',
  'enum.monitor.datasourceScope.2': '全データソース',
  'enum.monitor.scopeLevel.0': '権限なし',
  'enum.monitor.scopeLevel.1': '読み取り専用',
  'enum.monitor.scopeLevel.2': '管理可',
  'enum.monitor.muteMode.1': '通知のみミュート',
  'enum.monitor.muteMode.2': 'イベントをミュート',
  'enum.monitor.muteTimeType.1': '一回限り',
  'enum.monitor.muteTimeType.2': '繰り返し',
  'enum.monitor.muteState.pending': '未開始',
  'enum.monitor.muteState.active': '有効中',
  'enum.monitor.muteState.expired': '終了済み',
  'enum.monitor.muteState.disabled': '無効',
  'enum.monitor.notifyKind.1': '発生',
  'enum.monitor.notifyKind.2': '繰り返し',
  'enum.monitor.notifyKind.3': '回復',
  'enum.monitor.evalStep.pending': '継続時間の待機中',
  'enum.monitor.evalStep.fired': '今回の発生',
  'enum.monitor.evalStep.firing': 'アラート継続中',
  'enum.monitor.evalStep.muted_event': 'ミュート済み（イベントなし）',
  'enum.monitor.evalStep.muted_notify': 'ミュート済み（通知なし）',
  'enum.monitor.evalStep.inhibited': 'より高い重要度で抑制',
  'enum.monitor.evalStep.recovering': '回復確認中',
  'enum.monitor.evalStep.resolved': '今回の回復',
  'enum.monitor.versionAction.create': '新規作成',
  'enum.monitor.versionAction.update': '編集',
  'enum.monitor.versionAction.enable': '有効化',
  'enum.monitor.versionAction.disable': '無効化',
  'enum.monitor.versionAction.move': 'グループ移動',
  'enum.monitor.versionAction.rollback': 'ロールバック',
  'enum.monitor.versionAction.import': 'インポート',
  'enum.monitor.versionAction.delete': '削除',
  'enum.monitor.versionAction.batch': '一括操作',
  'enum.monitor.batchAction.enable': '一括有効化',
  'enum.monitor.batchAction.disable': '一括無効化',
  'enum.monitor.batchAction.move': 'グループへ移動',
  'enum.monitor.batchAction.set_severity': '重要度の変更',
  'enum.monitor.batchAction.set_timing': '時間パラメータの変更',
  'enum.monitor.batchAction.add_labels': '追加ラベルの追加',
  'enum.monitor.batchAction.remove_labels': '追加ラベルの削除',
  'enum.monitor.batchAction.set_notify': '通知設定',
  'enum.monitor.batchAction.delete': '一括削除',
  'enum.monitor.importStatus.new': '新規作成可',
  'enum.monitor.importStatus.conflict': '名前重複',
  'enum.monitor.importStatus.invalid': '変換不可',
  'enum.monitor.importStatus.skipped': 'スキップ',
  'enum.monitor.importConflict.skip': 'スキップ',
  'enum.monitor.importConflict.overwrite': '既存ルールを上書き',
  'enum.monitor.importConflict.rename': '名前を変えて新規作成',
  'enum.monitor.importResult.created': '作成済み',
  'enum.monitor.importResult.updated': '上書き済み',
  'enum.monitor.importResult.skipped': 'スキップ済み',
  'enum.monitor.importResult.failed': '失敗',

  // 共通
  'pages.monitor.needManage': '所属グループに対する「管理可」権限が必要です',
  'pages.monitor.ref.missing':
    '削除済みまたは利用できないため、有効ではありません',
  'pages.monitor.ref.missingOption': '{name}（削除済み）',
  'pages.monitor.retry': '再試行',
  'pages.monitor.action.enable': '有効化',
  'pages.monitor.action.disable': '無効化',
  'pages.monitor.upstream.raw': 'データソースの応答：{detail}',
  'pages.monitor.upstream.query': 'クエリ {n}',
  'pages.monitor.upstream.http': '{text}（HTTP {status}）',
  'pages.monitor.upstream.incomplete':
    '結果が不完全です。返されなかった系列は元の状態を維持します',
  'pages.monitor.upstream.busy':
    'データソースのクエリ同時実行数が上限に達したため、今回はタイムアウトまでに開始できませんでした',
  'pages.monitor.upstream.disabled': 'データソースは無効になっています',
  'pages.monitor.upstream.credential':
    'データソースの認証情報を利用できません：マスターキーが未設定または不一致です',
  'pages.monitor.upstream.configInvalid': 'データソースの設定が不正です',
  'pages.monitor.upstream.noQueries': 'ルールに利用可能なクエリがありません',
  'pages.monitor.upstream.invalidSeverity': 'クエリ {n} の重要度が不正です',
  'pages.monitor.upstream.notVector':
    'クエリはインスタントベクトルを返す必要がありますが、{type} を返しました',
  'pages.monitor.upstream.type.bad_data': 'クエリ式またはパラメータが不正です',
  'pages.monitor.upstream.type.timeout': 'リクエストがタイムアウトしました',
  'pages.monitor.upstream.type.canceled': 'リクエストがキャンセルされました',
  'pages.monitor.upstream.type.network':
    'ネットワークエラーのためデータソースに接続できません',
  'pages.monitor.upstream.type.blocked':
    '許可されていないデータソースアドレスです',
  'pages.monitor.upstream.type.redirect':
    'データソースがリダイレクトを返しました（リダイレクトは追跡しません）',
  'pages.monitor.upstream.type.body_too_large':
    'データソースの応答が大きすぎます',
  'pages.monitor.upstream.type.bad_response':
    'データソースの応答が有効な Prometheus API 形式ではありません',
  'pages.monitor.upstream.type.http':
    'データソースがエラーステータスを返しました',
  'pages.monitor.labelFilter.invalid':
    '各項目は name=value の形式で、ラベル名は英字またはアンダースコアで始まり、英数字とアンダースコアのみ使用できます',
  'pages.monitor.targets.failed':
    'オンコールスケジュールと部門の候補の読み込みに失敗しました（権限がない可能性があります）。選択済みの項目は保持されます。後でもう一度お試しいただくか、管理者に連絡してください',
  'pages.monitor.listSeparator': '、',
  'pages.monitor.editor.remove': '削除',
  'pages.monitor.common.name': '名前',
  'pages.monitor.common.description': '説明',
  'pages.monitor.common.group': 'ルールグループ',
  'pages.monitor.common.group.placeholder': 'ルールグループを選択してください',
  'pages.monitor.common.datasource': 'データソース',
  'pages.monitor.common.datasources': 'データソース',
  'pages.monitor.common.rules': '対象ルール',
  'pages.monitor.common.severities': '重要度',
  'pages.monitor.common.matchers': 'ラベルマッチング',
  'pages.monitor.common.users': '対象ユーザー',
  'pages.monitor.common.users.placeholder': 'ユーザーを検索して選択',
  'pages.monitor.common.schedules': 'オンコールスケジュール',
  'pages.monitor.common.schedules.placeholder': 'オンコールスケジュールを選択',
  'pages.monitor.common.schedules.tooltip':
    '通知送信時に各スケジュールの現在の当番者に送ります',
  'pages.monitor.common.unlimited': '制限なし',
  'pages.monitor.common.unlimitedIfEmpty': '空欄なら制限なし',
  'pages.monitor.common.creator': '作成者',
  'pages.monitor.common.yes': 'はい',
  'pages.monitor.common.no': 'いいえ',
  'pages.monitor.unit.second': '秒',
  'pages.monitor.unit.minute': '分',
  'pages.monitor.unit.seconds': '{n} 秒',
  'pages.monitor.unit.minutes': '{n} 分',
  'pages.monitor.duration.day': '{n} 日',
  'pages.monitor.duration.hour': '{n} 時間',
  'pages.monitor.duration.minute': '{n} 分',
  'pages.monitor.duration.second': '{n} 秒',
  'pages.monitor.weekday.1': '月曜日',
  'pages.monitor.weekday.2': '火曜日',
  'pages.monitor.weekday.3': '水曜日',
  'pages.monitor.weekday.4': '木曜日',
  'pages.monitor.weekday.5': '金曜日',
  'pages.monitor.weekday.6': '土曜日',
  'pages.monitor.weekday.7': '日曜日',
  'pages.monitor.window.timezone': 'タイムゾーン',
  'pages.monitor.window.timezone.hint': 'IANA タイムゾーン名。空欄なら UTC',
  'pages.monitor.window.add': '時間帯を追加',
  'pages.monitor.window.hint':
    '終了が開始より前なら翌日にまたがります。終了と開始が同じなら終日です',
  'pages.monitor.window.invalid':
    '各時間帯で少なくとも 1 日と開始・終了時刻を指定してください',
  'pages.monitor.matcher.label': 'ラベル名',
  'pages.monitor.matcher.value': '値',
  'pages.monitor.matcher.regex': '正規表現（ラベル値全体にマッチ）',
  'pages.monitor.matcher.values': '入力後 Enter で確定。複数入力できます',
  'pages.monitor.matcher.add': 'マッチ条件を追加',
  'pages.monitor.matcher.tooltip':
    '各行は AND 条件です。系列ラベルとルールの追加ラベルを照合でき、イベントにないラベルは空値として比較します',
  'pages.monitor.matcher.invalid':
    'マッチ条件が不完全です：ラベル名（英字またはアンダースコアで始まり、英数字とアンダースコアのみ）と値を確認してください',
  'pages.monitor.matcher.op.eq': '== 等しい',
  'pages.monitor.matcher.op.ne': '!= 等しくない',
  'pages.monitor.matcher.op.re': '=~ 正規表現にマッチ',
  'pages.monitor.matcher.op.nre': '!~ 正規表現に非マッチ',
  'pages.monitor.matcher.op.in': 'in に含まれる',
  'pages.monitor.matcher.op.nin': 'not in に含まれない',
  'pages.monitor.preview.action': 'マッチ対象をプレビュー',
  'pages.monitor.preview.title': 'マッチ対象',
  'pages.monitor.chart.title': 'クエリ結果の推移',
  'pages.monitor.chart.empty': '描画できるデータポイントがありません',
  'pages.monitor.query.run': 'クエリを実行',
  'pages.monitor.query.failed': 'クエリ失敗',
  'pages.monitor.query.truncated':
    '結果が系列数またはポイント数の上限を超えたため打ち切られました。クエリ範囲を狭めてください',
  'pages.monitor.query.summary': '系列 {count} 件、所要 {ms} ms',
  'pages.monitor.query.chartLimit': 'グラフには先頭 {max} 件のみ描画',
  'pages.monitor.query.column.series': '系列',
  'pages.monitor.query.column.value': '値',
  'pages.monitor.query.column.latest': '最新値',
  'pages.monitor.query.column.time': 'サンプル時刻',
  'pages.monitor.query.time.now': '現在時刻',
  'pages.monitor.query.step': 'ステップ',
  'pages.monitor.query.step.auto': '自動',
  'pages.monitor.query.range.300': '過去 5 分',
  'pages.monitor.query.range.900': '過去 15 分',
  'pages.monitor.query.range.3600': '過去 1 時間',
  'pages.monitor.query.range.10800': '過去 3 時間',
  'pages.monitor.query.range.21600': '過去 6 時間',
  'pages.monitor.query.range.43200': '過去 12 時間',
  'pages.monitor.query.range.86400': '過去 1 日',
  'pages.monitor.query.range.172800': '過去 2 日',
  'pages.monitor.query.range.604800': '過去 7 日',
  'pages.monitor.query.range.custom': 'カスタム範囲',

  // エラーコード（バックエンド MONITOR_* reason → メッセージ。具体原因は withDetail で連結）
  'pages.monitor.error.withDetail': '{text}：{detail}',
  'pages.monitor.error.MONITOR_FORBIDDEN':
    'データ範囲外、または所属グループに対する「管理可」権限が必要です',
  'pages.monitor.error.MONITOR_VERSION_CONFLICT':
    'データが他のユーザーによって変更されました。更新してから再試行してください',
  'pages.monitor.error.MONITOR_TIME_RANGE_INVALID':
    '時間範囲が不正か上限を超えています',
  'pages.monitor.error.MONITOR_SECRET_UNAVAILABLE':
    'サーバーに暗号化マスターキーが設定されていないため、データソースの認証情報を保存または利用できません。管理者に連絡してください',
  'pages.monitor.error.MONITOR_DATASOURCE_NOT_FOUND':
    'データソースが存在しないか、削除されました',
  'pages.monitor.error.MONITOR_DATASOURCE_NAME_EXISTS':
    'データソース名は既に使用されています',
  'pages.monitor.error.MONITOR_DATASOURCE_INVALID':
    'データソースの設定が不正です',
  'pages.monitor.error.MONITOR_DATASOURCE_IN_USE':
    'データソースはアラートルールまたは記録ルールで使用されているため削除できません',
  'pages.monitor.error.MONITOR_DATASOURCE_DISABLED':
    'データソースは無効のためクエリできません',
  'pages.monitor.error.MONITOR_DATASOURCE_UNREACHABLE':
    'データソースに到達できないか、予期しない応答を返しました',
  'pages.monitor.error.MONITOR_QUERY_INVALID': 'クエリが不正です',
  'pages.monitor.error.MONITOR_QUERY_BUSY':
    'クエリの同時実行数が上限に達しました。しばらくしてから再試行してください',
  'pages.monitor.error.MONITOR_DATASOURCE_SECRET_REQUIRED':
    '保存済みの認証情報やリクエストヘッダーの値は再利用できません。再入力してから再試行してください（アドレスのスキーム・ホスト・ポートを変更した後や、テスト権限のみの場合も再入力が必要です）',
  'pages.monitor.error.MONITOR_DATASOURCE_ADDRESS_BLOCKED':
    'データソースのアドレスが許可されていないアドレス（リンクローカル、クラウドメタデータなど）を指しています',
  'pages.monitor.error.MONITOR_GROUP_NOT_FOUND':
    'ルールグループが存在しないか、削除されました',
  'pages.monitor.error.MONITOR_GROUP_NAME_EXISTS':
    '同じ親の下に同名のグループが既にあります',
  'pages.monitor.error.MONITOR_GROUP_IN_USE':
    'グループ配下にサブグループまたはルールが残っているため削除できません',
  'pages.monitor.error.MONITOR_GROUP_IN_USE.refs':
    'グループは {mutes} 件のミュートルールと {subscriptions} 件の購読から参照されているため削除できません。先に調整または削除してください',
  'pages.monitor.error.MONITOR_GROUP_INVALID': 'グループのパラメータが不正です',
  'pages.monitor.error.MONITOR_ROLE_SCOPE_INVALID': 'ロール権限が不正です',
  'pages.monitor.error.MONITOR_RULE_NOT_FOUND':
    'アラートルールが存在しないか、削除されました',
  'pages.monitor.error.MONITOR_RULE_NAME_EXISTS':
    'このグループ内に同名のルールが既にあります',
  'pages.monitor.error.MONITOR_RULE_INVALID': 'ルール設定が不正です',
  'pages.monitor.error.MONITOR_RULE_VERSION_NOT_FOUND':
    '該当する履歴バージョンが存在しません',
  'pages.monitor.error.MONITOR_RULE_BATCH_INVALID':
    '一括操作のパラメータが不正です',
  'pages.monitor.error.MONITOR_RULE_IMPORT_INVALID':
    'インポート内容を解析できません',
  'pages.monitor.error.MONITOR_ALERT_NOT_FOUND':
    'アラートイベントが存在しないか、閲覧権限がありません',
  'pages.monitor.error.MONITOR_MUTE_NOT_FOUND':
    'ミュートルールが存在しないか、削除されました',
  'pages.monitor.error.MONITOR_MUTE_INVALID': 'ミュートルールが不正です',
  'pages.monitor.error.MONITOR_SUBSCRIPTION_NOT_FOUND':
    '購読が存在しないか、削除されました',
  'pages.monitor.error.MONITOR_SUBSCRIPTION_INVALID': '購読が不正です',

  // アラートイベント
  'pages.monitor.alert.tab.active': 'アクティブアラート',
  'pages.monitor.alert.tab.history': '履歴アラート',
  'pages.monitor.alert.search.placeholder': 'ルール名',
  'pages.monitor.alert.search.labels.tooltip':
    'イベントラベルで完全一致フィルタ。各項目は name=value の形式、最大 5 項目、項目間は AND です',
  'pages.monitor.alert.search.muted': 'ミュート状態',
  'pages.monitor.alert.search.mine': '自分担当',
  'pages.monitor.alert.search.mine.only':
    '自分に通知されたもの、または自分が確認したもののみ表示',
  'pages.monitor.alert.search.mine.tooltip':
    '自分がルールの通知先・購読受信者・エスカレーション先・確認者のいずれかであるものです',
  'pages.monitor.alert.search.fireTime': '初回発生時刻',
  'pages.monitor.alert.column.severity': '重要度',
  'pages.monitor.alert.column.rule': 'ルール',
  'pages.monitor.alert.column.labels': 'ラベル',
  'pages.monitor.alert.column.value': '発生値',
  'pages.monitor.alert.column.firstFireTime': '初回発生',
  'pages.monitor.alert.column.resolveTime': '回復 / クローズ時刻',
  'pages.monitor.alert.column.duration': '継続時間',
  'pages.monitor.alert.column.notifyCount': '通知回数',
  'pages.monitor.alert.action.detail': '詳細',
  'pages.monitor.alert.action.mute': 'ミュート',
  'pages.monitor.alert.action.subscribe': '同種のアラートを購読',
  'pages.monitor.alert.muted': 'ミュート済み',
  'pages.monitor.alert.notMuted': 'ミュートなし',
  'pages.monitor.alert.labels.compact': 'コンパクト',
  'pages.monitor.alert.labels.full': '全ラベル',
  'pages.monitor.alert.refresh.0': '自動更新しない',
  'pages.monitor.alert.refresh.10': '10 秒ごとに更新',
  'pages.monitor.alert.refresh.30': '30 秒ごとに更新',
  'pages.monitor.alert.refresh.60': '1 分ごとに更新',
  'pages.monitor.alert.agg.title': '集計',
  'pages.monitor.alert.agg.by.none': '集計しない',
  'pages.monitor.alert.agg.by.rule': 'ルール別',
  'pages.monitor.alert.agg.by.severity': '重要度別',
  'pages.monitor.alert.agg.by.group': 'グループ別',
  'pages.monitor.alert.agg.by.label': 'ラベル別',
  'pages.monitor.alert.agg.summary':
    'アクティブアラート {total} 件を {count} 分類に集計（カードをクリックして絞り込み）',
  'pages.monitor.alert.agg.emptyFiltered':
    '現在のフィルタに一致するアクティブアラートはありません',
  'pages.monitor.alert.agg.error': '集計ビューの読み込みに失敗しました',
  'pages.monitor.alert.agg.noLabel': '（{label} ラベルなし）',
  'pages.monitor.alert.agg.filtered': '「{name}」で絞り込み中',
  'pages.monitor.alert.agg.partial':
    '集計カードはキーワード、「自分担当」、処理状態、ルール、リソースでは絞り込まないため、件数が下のリストより多くなることがあります',
  'pages.monitor.alert.agg.labelLimit':
    'ラベルフィルタは最大 {max} 項目で、すべて使用中のためこのカードでは絞り込めません。先にラベルフィルタを 1 つ外してください',
  'pages.monitor.alert.rule.filtered': 'ルール「{name}」のアラートを表示中',
  'pages.monitor.alert.fingerprint': 'イベントフィンガープリント',
  'pages.monitor.alert.fingerprint.filtered':
    '同一オブジェクトの過去アラートを表示中（フィンガープリント {fingerprint}）',
  'pages.monitor.alert.sameObject': '同一オブジェクトの過去アラートを表示',
  'pages.monitor.alert.detail.title': 'アラート詳細',
  'pages.monitor.alert.backToList': 'アラートイベントに戻る',
  'pages.monitor.alert.notFound':
    'アラートイベントが存在しないか、閲覧権限がありません',
  'pages.monitor.alert.loadFailed': 'アラート詳細の読み込みに失敗しました',
  'pages.monitor.alert.ruleDeleted': 'ルールは削除されました',
  'pages.monitor.alert.section.basic': '基本情報',
  'pages.monitor.alert.section.expr': 'トリガー式',
  'pages.monitor.alert.section.timeline': '通知タイムライン',
  'pages.monitor.alert.recoveryValue': '回復値',
  'pages.monitor.alert.lastFireTime': '直近の発生',
  'pages.monitor.alert.openExplore': '即時クエリで開く',
  'pages.monitor.alert.notify.seq': '{n} 回目の通知',
  'pages.monitor.alert.notify.source.rule': '由来：ルールの通知先',
  'pages.monitor.alert.notify.source.subscription': '由来：購読「{name}」',
  'pages.monitor.alert.notify.noRecipient': '受信者がいません',
  'pages.monitor.alert.notify.delivery': '配信状況 {n}',
  'pages.monitor.alert.notify.empty': 'まだ通知は送信されていません',
  'pages.monitor.alert.notify.undelivered':
    '通知が配信されませんでした。自動的に再試行されます',
  'pages.monitor.alert.mute.prefillName': '{name} をミュート',
  'pages.monitor.alert.subscribe.prefillName': '{name} を購読',

  // アラートルール：グループと権限
  'pages.monitor.group.title': 'ルールグループ',
  'pages.monitor.group.contextTip':
    'グループを右クリックすると、そのグループを管理できます',
  'pages.monitor.group.all': 'すべてのルール',
  'pages.monitor.group.empty':
    'アクセス可能なルールグループがありません。管理者に権限の付与を依頼してください',
  'pages.monitor.group.createRoot': 'トップレベルグループを新規作成',
  'pages.monitor.group.createChild': 'サブグループを新規作成',
  'pages.monitor.group.createChild.title': '「{name}」の下にグループを新規作成',
  'pages.monitor.group.edit.title': 'グループ編集 - {name}',
  'pages.monitor.group.scope': 'グループへの権限付与',
  'pages.monitor.group.delete.title': 'グループ「{name}」を削除しますか？',
  'pages.monitor.group.delete.description':
    'サブグループまたはルールが残るグループは削除できません。削除すると、このグループに付与されたロール権限も失効します。',
  'pages.monitor.group.form.name': 'グループ名',
  'pages.monitor.group.form.name.blank': '名前は空白にできません',
  'pages.monitor.group.form.sort': '並び順',
  'pages.monitor.group.form.sort.tooltip':
    '同階層のグループはこの値の昇順（0-9999）で並びます。グループの親は変更できません',
  'pages.monitor.scope.title': 'グループへの権限付与 - {name}',
  'pages.monitor.scope.notice':
    'グループを付与すると配下のサブグループもすべて含まれます。読み取り専用ではルールとアラートの閲覧、およびアラートの確認・引継ぎ・コメントが可能です。管理可ではさらにルール、ミュートルール、抑制ルール、エスカレーションポリシー、記録ルールの管理と、アラートの手動クローズ・チケット化が可能です。個々の操作には対応するボタン権限も必要です。',
  'pages.monitor.scope.role.placeholder': 'ロールを選択',
  'pages.monitor.scope.roleDisabled': '{name}（無効）',
  'pages.monitor.scope.add': 'ロールを追加',
  'pages.monitor.scope.loadFailed':
    '権限の読み込みに失敗したため編集できません。再試行してください',
  'pages.monitor.scope.inherited':
    '上位グループから継承された権限（元のグループで編集してください）',
  'pages.monitor.scope.column.role': 'ロール',
  'pages.monitor.scope.column.level': 'レベル',
  'pages.monitor.scope.column.from': '元グループ',

  // アラートルール：一覧
  'pages.monitor.rule.search.placeholder': '名前 / 説明 / PromQL',
  'pages.monitor.rule.search.labels.tooltip':
    '追加ラベルでフィルタ。各項目は name=value の形式、最大 5 項目、項目間は AND です',
  'pages.monitor.rule.search.firing.yes': 'アラート発生中',
  'pages.monitor.rule.search.firing.no': '発生なし',
  'pages.monitor.rule.column.name': 'ルール名',
  'pages.monitor.rule.column.expr': 'PromQL',
  'pages.monitor.rule.column.timing': '頻度 / 継続',
  'pages.monitor.rule.column.timing.tooltip': '実行頻度 / 継続時間',
  'pages.monitor.rule.column.firing': 'アクティブアラート',
  'pages.monitor.rule.column.lastStatus': '直近の評価',
  'pages.monitor.rule.column.updatedBy': '最終更新者',
  'pages.monitor.rule.create.title': 'ルールを新規作成',
  'pages.monitor.rule.edit.title': 'ルール編集 - {name}',
  'pages.monitor.rule.view.title': 'ルール表示 - {name}',
  'pages.monitor.rule.action.clone': 'クローン',
  'pages.monitor.rule.action.move': '移動',
  'pages.monitor.rule.action.versions': '変更履歴',
  'pages.monitor.rule.action.evalRecords': '評価記録',
  'pages.monitor.rule.disable.title': 'ルール「{name}」を無効にしますか？',
  'pages.monitor.rule.disable.description':
    '無効にするとルールは評価されなくなり、アクティブアラートは回復通知なしでクローズされます。一時的に通知を止めたいだけなら、ミュートルールを使ってください。',
  'pages.monitor.rule.disable.firing':
    'このルールには現在 {count} 件のアクティブアラートがあります。無効にするとそれらはクローズされ、回復通知も送られません。一時的に通知を止めたいだけなら、ミュートルールを使ってください。',
  'pages.monitor.rule.delete.title': 'ルール「{name}」を削除しますか？',
  'pages.monitor.rule.delete.description':
    '削除するとアクティブアラートは回復通知なしでクローズされます。履歴アラートは保持されます。',
  'pages.monitor.rule.clone.title': 'ルールをクローン - {name}',
  'pages.monitor.rule.clone.name': '新しいルール名',
  'pages.monitor.rule.clone.name.placeholder':
    '未入力の場合は「{name} - コピー」',
  'pages.monitor.rule.clone.done':
    'クローンしました。新しいルールは既定で無効です',
  'pages.monitor.rule.noRepeat': '繰り返しなし',

  // アラートルール：フォーム
  'pages.monitor.rule.section.basic': '基本情報',
  'pages.monitor.rule.section.query': 'データソースとクエリ',
  'pages.monitor.rule.section.effective': '有効範囲',
  'pages.monitor.rule.section.content': 'イベント内容',
  'pages.monitor.rule.section.notify': '通知設定',
  'pages.monitor.rule.form.labels': '追加ラベル',
  'pages.monitor.rule.form.labels.tooltip':
    '系列ラベルと統合されてイベントラベルになります（同名の場合はこちらが優先）。ミュート・購読・通知ルーティングに利用できます。例：team=infra',
  'pages.monitor.rule.form.labels.add': 'ラベルを追加',
  'pages.monitor.rule.form.labels.rule':
    '最大 20 件。ラベル名は英字またはアンダースコアで始まり、英数字とアンダースコアのみ、__ で始まらず重複なし。値は 1-256 文字です',
  'pages.monitor.rule.form.labels.refire':
    '追加ラベルを変更するとイベントラベルが変わります。このルールのアクティブアラートはいったん回復し、新しいラベルで再発生します',
  'pages.monitor.rule.form.datasourceScope': 'データソース範囲',
  'pages.monitor.rule.form.datasourceScope.allHint':
    '現在 {count} 個の有効なデータソースで実行中。追加されたデータソースは自動的に組み込まれ、無効化・削除されたものは自動的に外れます。',
  'pages.monitor.rule.form.datasourceScope.eachHint':
    '各データソースで独立に評価され、独立にイベントが生成されます',
  'pages.monitor.rule.form.queries': 'クエリと重要度',
  'pages.monitor.rule.form.queries.tooltip':
    'しきい値は PromQL に記述します。結果があれば異常で、系列ごとに 1 つのアラート対象になります。多段しきい値では重要度ごとに 1 つのクエリを用意します',
  'pages.monitor.rule.form.queries.add': 'クエリを追加',
  'pages.monitor.rule.form.queries.rule':
    'クエリは 1-4 件。各式は空にできず、各クエリの重要度は互いに異なります',
  'pages.monitor.rule.form.expr.placeholder':
    '比較条件を含む PromQL（例：cpu_usage > 90）',
  'pages.monitor.rule.form.expr.valid': '構文は正しいです',
  'pages.monitor.rule.form.validate': '検証',
  'pages.monitor.rule.form.preview': 'データプレビュー',
  'pages.monitor.rule.form.levelInhibit': '重要度抑制',
  'pages.monitor.rule.form.levelInhibit.tooltip':
    '同一系列が複数段に同時ヒットした場合、最も高い重要度のアラートのみ残します。オフの場合は各重要度がそれぞれイベントを生成します',
  'pages.monitor.rule.form.levelInhibit.refire':
    '重要度抑制を切り替えると、このルールのアクティブアラートはいったん回復してから再発生します',
  'pages.monitor.rule.form.evalInterval': '実行頻度',
  'pages.monitor.rule.form.evalInterval.tooltip':
    'どの間隔でクエリするか。15-3600 秒、推奨 60',
  'pages.monitor.rule.form.for': '継続時間',
  'pages.monitor.rule.form.for.tooltip':
    '異常がこの時間継続してはじめてアラートになります。0 は即時発生です',
  'pages.monitor.rule.form.recover': '回復確認待ち時間',
  'pages.monitor.rule.form.recover.tooltip':
    '異常でなくなってこの時間が継続してはじめて回復と判定します（チャタリング防止）。0 は即時回復です',
  'pages.monitor.rule.form.nodataKeep': '系列消失後の保持',
  'pages.monitor.rule.form.nodataKeep.tooltip':
    'クエリがこの系列を返さなくなってからアラートを保持する秒数。収集の一時的な途絶による誤回復を防ぎます。0 は回復確認待ち時間で判定します',
  'pages.monitor.rule.form.effective': '有効時間',
  'pages.monitor.rule.form.effective.tooltip':
    '有効時間外は評価せず、既存のアラートはそのまま維持されます',
  'pages.monitor.rule.form.effective.always': '常時有効',
  'pages.monitor.rule.form.annotations': 'アノテーション',
  'pages.monitor.rule.form.annotations.tooltip':
    '通知に添付される説明テキスト。summary、runbook_url などがよく使われます。値には printf、humanize などのテンプレート関数が使えます',
  'pages.monitor.rule.form.annotations.hint':
    "値はテンプレートに対応。例：'{{ $labels.instance }}'、'{{ $value }}'",
  'pages.monitor.rule.form.annotations.add': 'アノテーションを追加',
  'pages.monitor.rule.form.annotations.rule':
    '最大 10 件。名前は英字またはアンダースコアで始まり、英数字とアンダースコアのみ、重複なし。値は 1-2048 文字です',
  'pages.monitor.rule.form.recoveryExpr': '回復時クエリ',
  'pages.monitor.rule.form.recoveryExpr.tooltip':
    "アラート回復時に実行する PromQL（しきい値なし）。結果は回復値として回復通知に書き込まれます。'{{ $labels.<ラベル名> }}' が使えます",
  'pages.monitor.rule.form.notify.hint':
    'ルールは通知先と通知回数のみを決め、チャネルと内容は「通知管理」が決めます。すべて空欄なら通知ルーティングと購読に委ねられます。',
  'pages.monitor.rule.form.depts': '部門責任者',
  'pages.monitor.rule.form.depts.tooltip': '選択した部門の責任者に通知します',
  'pages.monitor.rule.form.depts.placeholder': '部門を選択',
  'pages.monitor.rule.form.notifyRecovery': '回復時に通知',
  'pages.monitor.rule.form.repeatInterval': '繰り返し通知間隔',
  'pages.monitor.rule.form.repeatInterval.tooltip':
    'アラート継続中はこの間隔で再通知します。0 は繰り返しなし、それ以外は 5-10080 分です',
  'pages.monitor.rule.form.repeatInterval.rule':
    '0（繰り返しなし）または 5-10080 を入力',
  'pages.monitor.rule.form.maxNotify': '最大通知回数',
  'pages.monitor.rule.form.maxNotify.tooltip':
    '1 イベントあたりの通知回数上限（初回を含み、回復通知を含まない）。0 は無制限です',
  'pages.monitor.rule.form.groupKeyLabels': '集約キーラベル',
  'pages.monitor.rule.form.groupKeyLabels.tooltip':
    '通知の集約に使うラベル名（例：データセンター、サービス）。空欄なら同一ルールのイベントをまとめます',
  'pages.monitor.rule.form.groupKeyLabels.placeholder':
    'ラベル名を入力して Enter。空欄ならルール単位で集約',
  'pages.monitor.rule.form.groupKeyLabels.rule':
    'ラベル名は英字またはアンダースコアで始まり、英数字とアンダースコアのみです',
  'pages.monitor.rule.form.summary': '変更説明',
  'pages.monitor.rule.form.summary.tooltip': '任意。変更履歴に記録されます',

  // アラートルール：一括操作、インポート / エクスポート
  'pages.monitor.rule.batch.action': '一括操作',
  'pages.monitor.rule.batch.clear': '選択を解除',
  'pages.monitor.rule.batch.limit':
    '一度に選択できるのは {max} 件で、超過分は選択されません',
  'pages.monitor.rule.batch.affected':
    '選択した {count} 件のルールにこの操作を実行します。各ルールは独立に実行され、一部の失敗は他に影響しません',
  'pages.monitor.rule.batch.targetGroup': '移動先グループ',
  'pages.monitor.rule.batch.severity.hint':
    'クエリが 1 つのルールにのみ適用されます。多段しきい値のルールは失敗します',
  'pages.monitor.rule.batch.timing.hint':
    '入力した項目のみ変更され、空欄の項目は変更されません',
  'pages.monitor.rule.batch.addLabels.hint':
    '同名ラベルは上書きされます。統合後も各ルール最大 20 件です',
  'pages.monitor.rule.batch.labelNames': '削除するラベル名',
  'pages.monitor.rule.batch.labelNames.rule':
    '有効なラベル名を少なくとも 1 つ入力してください',
  'pages.monitor.rule.batch.notify.hint':
    'チェックした項目のみ変更します。通知先は全体置き換えです',
  'pages.monitor.rule.batch.notify.targets':
    '通知先（全体置き換え。すべて空欄でクリア。ルールの「リソース責任者への通知」もオフになります）',
  'pages.monitor.rule.batch.nothing':
    '少なくとも 1 項目を入力またはチェックしてください',
  'pages.monitor.rule.batch.result': '成功 {succeeded} 件、失敗 {failed} 件',
  'pages.monitor.rule.batch.column.result': '結果',
  'pages.monitor.rule.batch.column.reason': '理由',
  'pages.monitor.rule.batch.ok': '成功',
  'pages.monitor.rule.batch.failed': '失敗',
  'pages.monitor.rule.import.action': 'インポート',
  'pages.monitor.rule.import.title.input': 'アラートルールをインポート',
  'pages.monitor.rule.import.title.preview': 'インポートプレビュー',
  'pages.monitor.rule.import.title.result': 'インポート結果',
  'pages.monitor.rule.import.hint':
    'Prometheus / vmalert のアラートルール YAML と本システムがエクスポートした JSON に対応。記録ルールはスキップされます。',
  'pages.monitor.rule.import.content': 'ルール内容',
  'pages.monitor.rule.import.upload': 'YAML / JSON ファイルを選択',
  'pages.monitor.rule.import.tooLarge':
    '内容は 1 MiB を超えられません。ファイルを分割してください',
  'pages.monitor.rule.import.group': 'インポート先グループ',
  'pages.monitor.rule.import.defaultSeverity': '既定の重要度',
  'pages.monitor.rule.import.defaultSeverity.hint':
    'ルールに識別可能な severity ラベルがない場合に使用します',
  'pages.monitor.rule.import.severityMap': '重要度マッピング',
  'pages.monitor.rule.import.severityMap.tooltip':
    'severity ラベルの値を本システムの重要度に対応付けます（大文字小文字を区別しない）。記載のない値は内蔵マッピング、次に既定の重要度が使われます',
  'pages.monitor.rule.import.severityMap.label':
    'severity ラベルの値（例：P1）',
  'pages.monitor.rule.import.severityMap.add': 'マッピングを追加',
  'pages.monitor.rule.import.severityMap.rule':
    'ラベル値は空にできず、重複もできません（大文字小文字を区別しない）',
  'pages.monitor.rule.import.jsonHint':
    '本システムがエクスポートした JSON と識別されました：ファイル内容のままインポートされ、既定の重要度と重要度マッピングは適用されません。',
  'pages.monitor.rule.import.notifyUsers': '通知ユーザー',
  'pages.monitor.rule.import.notify.hint':
    '通知先は空欄のままで、インポート後に一括設定できます',
  'pages.monitor.rule.import.notify.jsonHint':
    '空欄ならファイル内の通知先をそのまま使います。入力すると上書きされます',
  'pages.monitor.rule.import.preview': 'プレビュー',
  'pages.monitor.rule.import.back': '修正に戻る',
  'pages.monitor.rule.import.submit': '{count} 件をインポート',
  'pages.monitor.rule.import.close': '完了',
  'pages.monitor.rule.import.preview.summary':
    '{total} 件を解析：新規作成可 {newCount}、名前重複 {conflict}、変換不可 {invalid}、スキップ {skipped}',
  'pages.monitor.rule.import.preview.limit':
    '下の表には先頭 {shown} 件のみ表示します。大きなファイルは分割してバッチインポートしてください',
  'pages.monitor.rule.import.column.sourceGroup': '元グループ',
  'pages.monitor.rule.import.column.status': 'プレビュー結果',
  'pages.monitor.rule.import.column.problems': '問題とヒント',
  'pages.monitor.rule.import.problem.error': 'インポートできません：{detail}',
  'pages.monitor.rule.import.onConflict': '名前重複時の処理',
  'pages.monitor.rule.import.enabled': 'インポート後すぐに有効化',
  'pages.monitor.rule.import.enabled.hint':
    'まず無効でインポートし、確認後に一括で有効化することをおすすめします',
  'pages.monitor.rule.import.result.summary':
    '新規作成 {created} 件、上書き {updated} 件、スキップ {skipped} 件、失敗 {failed} 件',
  'pages.monitor.rule.export.action': 'エクスポート',
  'pages.monitor.rule.export.yaml': 'Prometheus YAML（外部交換用）',
  'pages.monitor.rule.export.json': 'JSON（完全な内容、再インポート可）',
  'pages.monitor.rule.export.needScope':
    '先にルールを選択するか、左側でグループを選択してください',
  'pages.monitor.rule.export.done': '{count} 件のルールをエクスポートしました',

  // アラートルール：変更履歴、評価記録
  'pages.monitor.rule.version.drawer': '変更履歴 - {name}',
  'pages.monitor.rule.version.column.version': 'バージョン',
  'pages.monitor.rule.version.column.action': '操作',
  'pages.monitor.rule.version.column.operator': '操作者',
  'pages.monitor.rule.version.column.time': '操作時刻',
  'pages.monitor.rule.version.current': '現在',
  'pages.monitor.rule.version.compare': '選択した 2 つのバージョンを比較',
  'pages.monitor.rule.version.compare.title': 'バージョン比較：v{from} → v{to}',
  'pages.monitor.rule.version.title': 'バージョン v{version}',
  'pages.monitor.rule.version.field': 'フィールド',
  'pages.monitor.rule.version.onlyChanged': '差分のあるフィールドのみ表示',
  'pages.monitor.rule.version.same': '2 つのバージョンに差分はありません',
  'pages.monitor.rule.version.rollback': 'ロールバック',
  'pages.monitor.rule.version.rollback.title':
    'バージョン v{version} にロールバックしますか？',
  'pages.monitor.rule.version.rollback.description':
    'ルールの内容はこのバージョンに戻り、直ちに有効になります。ロールバック自体は新しいバージョンとして記録され、履歴は書き換わりません。',
  'pages.monitor.rule.version.rollback.done': 'ロールバックしました',
  'pages.monitor.rule.eval.drawer': '評価記録 - {name}',
  'pages.monitor.rule.eval.tasks': '各データソースでの現在の状態',
  'pages.monitor.rule.eval.records': '各評価ラウンドの記録（7 日間保持）',
  'pages.monitor.rule.eval.nextTime': '次回評価',
  'pages.monitor.rule.eval.column.time': '評価時刻',
  'pages.monitor.rule.eval.column.status': '評価結果',
  'pages.monitor.rule.eval.column.series': '系列数',
  'pages.monitor.rule.eval.column.anomalies': '異常',
  'pages.monitor.rule.eval.column.recovered': '回復',
  'pages.monitor.rule.eval.column.duration': '所要時間',
  'pages.monitor.rule.eval.column.error': 'エラー情報',
  'pages.monitor.rule.eval.query': 'クエリ',
  'pages.monitor.rule.eval.query.index': '第 {n} 件',
  'pages.monitor.rule.eval.query.note':
    '評価記録には当時の式は保存されません。ルールを変更済みの場合は「変更履歴」で該当バージョンを確認してください',
  'pages.monitor.rule.eval.truncated': '打ち切り',
  'pages.monitor.rule.eval.partial': '部分結果',
  'pages.monitor.rule.eval.incomplete': '結果が不完全です',
  'pages.monitor.rule.eval.incomplete.tooltip':
    '系列が打ち切られたか、データソースが部分結果のみ返しました。返されなかった系列は元の状態が維持され、回復とは判定されません',
  'pages.monitor.rule.eval.step': '判定結果',
  'pages.monitor.rule.eval.viewAlert': 'イベントを表示',
  'pages.monitor.rule.eval.pointsTruncated':
    '異常ポイントが 50 件を超え、残りは表示されません',

  // ミュートルール
  'pages.monitor.mute.search.placeholder': '名前 / 理由',
  'pages.monitor.mute.create.title': 'ミュートルールを新規作成',
  'pages.monitor.mute.edit.title': 'ミュートルール編集 - {name}',
  'pages.monitor.mute.created': '作成しました。最大 5 秒で有効になります',
  'pages.monitor.mute.allGroups': 'すべてのグループ',
  'pages.monitor.mute.column.conditions': 'マッチ条件',
  'pages.monitor.mute.column.time': 'ミュート時間',
  'pages.monitor.mute.column.state': '現在の状態',
  'pages.monitor.mute.column.mutedCount': 'ミュート中',
  'pages.monitor.mute.column.mutedCount.tooltip':
    '現在このルールによって通知がミュートされているアクティブアラートの数',
  'pages.monitor.mute.time.open': '無期限',
  'pages.monitor.mute.delete.title': 'ミュートルール「{name}」を削除しますか？',
  'pages.monitor.mute.delete.description':
    '削除すると、ミュートされていたアラートの通知が再開されます。まだアラート中の場合は、新しい通知 1 回として扱われます。',
  'pages.monitor.mute.section.match':
    'マッチ条件（各項目は AND。空欄は制限なし）',
  'pages.monitor.mute.section.behaviour': 'ミュート方法と時間',
  'pages.monitor.mute.form.group': '対象グループ',
  'pages.monitor.mute.form.group.tooltip':
    'このグループ（サブグループ含む）内のルールのアラートのみミュートします。全グループへの適用は特権管理者のみ設定できます',
  'pages.monitor.mute.form.group.placeholder':
    '対象のルールグループを選択してください',
  'pages.monitor.mute.form.group.all': '空欄 = 全グループに適用',
  'pages.monitor.mute.form.reason': 'ミュート理由',
  'pages.monitor.mute.form.mode': 'ミュート方法',
  'pages.monitor.mute.form.mode.1.hint':
    'イベントは通常どおり生成・記録され、通知のみ送られません。変更やメンテナンスに適しています',
  'pages.monitor.mute.form.mode.2.hint':
    'ヒットした場合はイベントを生成せず、後から確認できる記録も残りません。対応不要なノイズと確認済みの場合のみ使用してください',
  'pages.monitor.mute.form.timeType': '時間タイプ',
  'pages.monitor.mute.form.range': 'ミュート期間',
  'pages.monitor.mute.form.periodic': '繰り返し時間帯',
  'pages.monitor.mute.form.periodic.required':
    '時間帯を少なくとも 1 つ追加し、各時間帯で曜日と開始・終了時刻を指定してください',
  'pages.monitor.mute.form.validity': '有効期間',
  'pages.monitor.mute.form.validity.tooltip':
    '任意：繰り返しミュートは開始時刻から有効になり、終了時刻で失効します。どちらか一方だけの指定も可能です',
  'pages.monitor.mute.quick.30': '30 分',
  'pages.monitor.mute.quick.60': '1 時間',
  'pages.monitor.mute.quick.120': '2 時間',
  'pages.monitor.mute.quick.360': '6 時間',
  'pages.monitor.mute.quick.1440': '1 日',
  'pages.monitor.mute.quick.10080': '7 日',
  'pages.monitor.mute.preview.summary':
    '現在のアクティブアラートのうち {total} 件がヒットします（時間範囲は考慮しません）。直近 {shown} 件を下の表に表示します',

  // アラート購読
  'pages.monitor.subscription.tab.mine': '自分の購読',
  'pages.monitor.subscription.tab.all': 'すべての購読',
  'pages.monitor.subscription.notice':
    '自分の担当ではないが注目したいアラートを購読します。ルールの通知先とは互いに影響しません。受信チャネルは「通知管理 → 購読管理」で設定します。',
  'pages.monitor.subscription.search.placeholder': '購読名',
  'pages.monitor.subscription.create.title': '購読を新規作成',
  'pages.monitor.subscription.edit.title': '購読編集 - {name}',
  'pages.monitor.subscription.column.owner': '所有者',
  'pages.monitor.subscription.column.filter': 'フィルタ条件',
  'pages.monitor.subscription.column.receivers': '受信者',
  'pages.monitor.subscription.column.lastHitTime': '直近のヒット',
  'pages.monitor.subscription.column.hitCount7d': '直近 7 日間のヒット',
  'pages.monitor.subscription.neverHit': 'ヒットなし',
  'pages.monitor.subscription.outOfScope':
    '所有者がこのグループにアクセスできなくなったため、この部分のアラートは本購読に送られなくなりました',
  'pages.monitor.subscription.receiver.me': '自分自身',
  'pages.monitor.subscription.receiver.owner': '所有者本人',
  'pages.monitor.subscription.event.firing': '発生',
  'pages.monitor.subscription.event.resolved': '回復',
  'pages.monitor.subscription.disable.title':
    '購読「{name}」を無効にしますか？',
  'pages.monitor.subscription.disable.description':
    '無効にすると受信者への購読通知は送られなくなります。いつでも再度有効化できます。',
  'pages.monitor.subscription.delete.title': '購読「{name}」を削除しますか？',
  'pages.monitor.subscription.delete.description':
    '削除すると受信者への購読通知は送られなくなります。',
  'pages.monitor.subscription.section.filter': 'フィルタ条件（各項目は AND）',
  'pages.monitor.subscription.section.receiver': '受信者と通知動作',
  'pages.monitor.subscription.form.groups': 'ルールグループ',
  'pages.monitor.subscription.form.groups.tooltip':
    '自分がアクセスできるグループのみ選択できます。上位を選択すると配下のサブグループもすべて含まれます',
  'pages.monitor.subscription.form.events': 'イベントタイプ',
  'pages.monitor.subscription.form.broad':
    'ルール・データソース・ラベルで絞っていない場合、選択したグループ内のこれらの重要度のアラートをすべて受け取ります。',
  'pages.monitor.subscription.form.self': '自分に通知',
  'pages.monitor.subscription.form.receiver.required':
    '受信者を少なくとも 1 つ選択してください：自分、対象ユーザー、オンコールスケジュールまたは通知グループ',
  'pages.monitor.subscription.form.followRepeat': '繰り返し通知に追従',
  'pages.monitor.subscription.form.followRepeat.tooltip':
    '既定では追従しません：初回発生と回復時に各 1 回のみ通知します。オンにするとルールの繰り返し通知のたびに通知します',
  'pages.monitor.subscription.form.others.tooltip':
    '他人・オンコールスケジュール・グループのために購読を作成するには、選択したグループへの「管理可」権限が必要です',
  'pages.monitor.subscription.form.robotGroups': '通知グループ',
  'pages.monitor.subscription.form.robotGroups.tooltip':
    'グループ識別子は $ で始まります（例：$group:ops）。最大 10 件。「通知管理」のプラグインチャネルでのみ意味を持ちます。DingTalk / WeCom / Feishu のボットチャネルはグループ識別子を参照せず、常にチャネルに紐付いたグループに投稿します',
  'pages.monitor.subscription.form.robotGroups.rule':
    'グループ識別子は $ で始まり、続けて 1-63 文字の英数字または : _ . - です',
  'pages.monitor.subscription.preview.summary':
    '現在のアクティブアラートと直近 24 時間の履歴アラートのうち {total} 件がヒットします。直近 {shown} 件を下の表に表示します',

  // データソース
  'pages.monitor.datasource.search.placeholder': '名前 / アドレス',
  'pages.monitor.datasource.create.title': 'データソースを新規作成',
  'pages.monitor.datasource.edit.title': 'データソース編集 - {name}',
  'pages.monitor.datasource.default': 'デフォルト',
  'pages.monitor.datasource.defaultSuffix': '（デフォルト）',
  'pages.monitor.datasource.disabledSuffix': '（無効）',
  'pages.monitor.datasource.column.name': '名前',
  'pages.monitor.datasource.column.url': 'クエリURL',
  'pages.monitor.datasource.column.authType': '認証方式',
  'pages.monitor.datasource.column.health': 'ヘルス状態',
  'pages.monitor.datasource.column.healthTime': '直近の死活確認',
  'pages.monitor.datasource.column.ruleCount': '参照ルール',
  'pages.monitor.datasource.column.ruleCount.tooltip':
    'このデータソースを明示的に指定しているアラートルールの数（範囲が「全データソース」のルールを除く）。0 より大きい場合、または記録ルールが使用中の場合は削除できません',
  'pages.monitor.datasource.url.hint':
    'ベースアドレスを入力します。/api/v1/query は含めず、パスプレフィックスは付けてもかまいません',
  'pages.monitor.datasource.url.example.vmSingle':
    'VictoriaMetrics 単一ノード版',
  'pages.monitor.datasource.url.example.vmCluster':
    'VictoriaMetrics クラスタ版（0 はテナント ID）',
  'pages.monitor.datasource.url.example.prometheus': 'Prometheus',
  'pages.monitor.datasource.url.rule':
    'http:// または https:// で始まり、空白文字を含まない必要があります',
  'pages.monitor.datasource.form.timeout': 'クエリタイムアウト（ミリ秒）',
  'pages.monitor.datasource.form.username': 'ユーザー名',
  'pages.monitor.datasource.form.password': 'パスワード',
  'pages.monitor.datasource.form.token': 'トークン',
  'pages.monitor.datasource.form.secret.kept': '設定済み。空欄ならそのまま使用',
  'pages.monitor.datasource.form.secret.required': '認証情報を入力してください',
  'pages.monitor.datasource.form.secret.addressChanged':
    'アドレスのスキーム・ホスト・ポートが変更されたため、認証情報を再入力してください',
  'pages.monitor.datasource.form.headers': 'カスタムリクエストヘッダー',
  'pages.monitor.datasource.form.headers.tooltip':
    '最大 20 件。Authorization、Cookie、Host、Content-Type などのヘッダーは設定できません',
  'pages.monitor.datasource.form.headers.key': 'ヘッダー名',
  'pages.monitor.datasource.form.headers.value': '値',
  'pages.monitor.datasource.form.headers.kept':
    '設定済み。空欄ならそのまま使用',
  'pages.monitor.datasource.form.headers.addressChanged':
    'アドレスのスキーム・ホスト・ポートが変更されたため、「設定済み」のヘッダー値を再入力してください',
  'pages.monitor.datasource.form.headers.add': 'ヘッダーを追加',
  'pages.monitor.datasource.form.headers.rule':
    'ヘッダー名は有効（最大 64 文字）で重複がなく（大文字小文字を区別しない）、値は最大 1024 文字です',
  'pages.monitor.datasource.form.headers.valueRequired':
    '各ヘッダーの値を入力してください。ヘッダー名を変更したものは値の再入力が必要で、名前を変更しておらず「設定済み」のもののみ空欄で維持できます',
  'pages.monitor.datasource.form.headers.maskLiteral':
    'ヘッダー値に ****** は使えません（保存済みの値を維持するという意味です）',
  'pages.monitor.datasource.form.remoteWriteUrl': 'Remote Write アドレス',
  'pages.monitor.datasource.form.remoteWriteUrl.tooltip':
    '任意。記録ルールはこのアドレスからメトリクスを書き戻します。クラスタ版では vminsert の書き込みアドレスを指定し、クエリURLとは異なります',
  'pages.monitor.datasource.form.tlsSkipVerify': 'TLS 検証をスキップ',
  'pages.monitor.datasource.form.tlsSkipVerify.tooltip':
    '自己署名証明書を使う社内データソース向けです',
  'pages.monitor.datasource.form.isDefault': 'デフォルトに設定',
  'pages.monitor.datasource.form.isDefault.tooltip':
    '新規ルールと即時クエリでデフォルト選択されます。最大 1 つで、デフォルトに設定すると以前のデフォルトデータソースは解除されます',
  'pages.monitor.datasource.form.enabled.tooltip':
    '無効にすると、参照しているルールはこのデータソースで評価されなくなります。有効にすると、範囲が「全データソース」のルールが自動的に適用されるようになります',
  'pages.monitor.datasource.test': '接続テスト',
  'pages.monitor.datasource.testing': 'テスト中…',
  'pages.monitor.datasource.test.ok': '接続成功、所要 {ms} ms',
  'pages.monitor.datasource.test.failed': '接続失敗（{ms} ms）',
  'pages.monitor.datasource.delete.title':
    'データソース「{name}」を削除しますか？',
  'pages.monitor.datasource.delete.description':
    'アラートルールが明示的に指定している場合、または記録ルールが使用中の場合は削除できません。範囲が「全データソース」のルールは自動的に外れ、その上のアクティブアラートはクローズされます。',
  'pages.monitor.datasource.delete.inUse.title':
    'データソースは使用中のため削除できません',
  'pages.monitor.datasource.delete.inUse.hint':
    '先に「アラートルール」でこのデータソースをフィルタするか、「記録ルール」で使用しているルールを探し、別のデータソースに切り替えてから削除してください。',

  // 即時クエリ
  'pages.monitor.explore.datasource.placeholder': 'データソースを選択',
  'pages.monitor.explore.expr.placeholder': 'PromQL を入力（例：up == 0）',
  'pages.monitor.explore.mode.range': 'レンジクエリ',
  'pages.monitor.explore.mode.instant': 'インスタントクエリ',
  // ---------- 第 2・3 期：メニュー / 操作権限 / 列挙 / エラーコード（各ページの文案は monitor*.ts 分割ファイル） ----------
  'menu.monitor.mute.silence': 'ミュートルール',
  'menu.monitor.mute.inhibit': '抑制ルール',
  'menu.monitor.escalation': 'エスカレーションポリシー',
  'menu.monitor.record': '記録ルール',
  'menu.monitor.stats': 'アラート統計',
  'menu.monitor.engine': 'エンジン状態',
  'permission.monitor.alert.ack': 'アラートの確認 / 引継ぎ',
  'permission.monitor.alert.comment': 'アラートへのコメント',
  'permission.monitor.alert.close': 'アラートの手動クローズ',
  'permission.monitor.alert.ticket': 'アラートのチケット化',
  'permission.monitor.alert.view': '集計ビューの保存',
  'permission.monitor.rule.simulate': 'アラートルールのシミュレーション',
  'permission.monitor.mute.inhibit_create': '抑制ルールを新規作成',
  'permission.monitor.mute.inhibit_edit': '抑制ルールを編集',
  'permission.monitor.mute.inhibit_delete': '抑制ルールを削除',
  'permission.monitor.escalation.create': 'エスカレーションポリシーを新規作成',
  'permission.monitor.escalation.edit': 'エスカレーションポリシーを編集',
  'permission.monitor.escalation.delete': 'エスカレーションポリシーを削除',
  'permission.monitor.record.create': '記録ルールを新規作成',
  'permission.monitor.record.edit': '記録ルールの編集 / 有効化・無効化',
  'permission.monitor.record.delete': '記録ルールを削除',
  'enum.monitor.notifyKind.4': 'エスカレーション',
  'enum.monitor.handleState.1': '未確認',
  'enum.monitor.handleState.2': '確認済み',
  'enum.monitor.handleState.3': 'ミュート済み',
  'enum.monitor.handleState.4': '抑制済み',
  'enum.monitor.escalationMode.1': '重ね合わせ',
  'enum.monitor.escalationMode.2': '引き継ぎ',
  'enum.monitor.escalationTrigger.1': '未確認のまま継続',
  'enum.monitor.escalationTrigger.2': '未回復のまま継続',
  'enum.monitor.evalStep.dropped': '条件により破棄（イベントなし）',
  'enum.monitor.evalStep.out_of_scope': 'リソース範囲外（イベントなし）',
  'enum.monitor.evalStep.inhibited_rule': '抑制ルールにより抑制（通知なし）',
  'enum.monitor.evalStep.inhibited_topology':
    '上流リソースがアラート中（通知なし）',
  'enum.monitor.evalStep.muted_maintenance':
    'リソースメンテナンス中（通知なし）',
  'enum.monitor.batchAction.set_escalation': 'エスカレーションポリシーを設定',
  'pages.monitor.error.MONITOR_NOT_IMPLEMENTED':
    'この機能はサーバーでまだ提供されていません',
  'pages.monitor.error.MONITOR_RULE_TEMPLATE_NOT_FOUND':
    'ルールテンプレートパックが存在しません',
  'pages.monitor.error.MONITOR_SIMULATE_INVALID':
    'シミュレーションのパラメータが不正です',
  'pages.monitor.error.MONITOR_ALERT_NOT_FIRING':
    'イベントは回復済みまたはクローズ済みのため、確認・引継ぎ・クローズはできません',
  'pages.monitor.error.MONITOR_ALERT_ALREADY_ACKED':
    'イベントは他のユーザーが確認済みです。引き継ぐ場合は引継ぎを使ってください',
  'pages.monitor.error.MONITOR_ALERT_ALREADY_ACKED.by':
    'イベントは {name} が確認済みです。引き継ぐ場合は引継ぎを使ってください',
  'pages.monitor.error.MONITOR_ALERT_ACTION_INVALID':
    '操作パラメータが不正です',
  'pages.monitor.error.MONITOR_ALERT_TICKET_EXISTS':
    'イベントは既にチケットに関連付けられており、重複してチケット化はできません',
  'pages.monitor.error.MONITOR_ALERT_VIEW_NOT_FOUND':
    '集計ビューが存在しないか、操作権限がありません',
  'pages.monitor.error.MONITOR_ALERT_VIEW_NAME_EXISTS':
    '同名の集計ビューが既にあります',
  'pages.monitor.error.MONITOR_ALERT_VIEW_INVALID': '集計ビューが不正です',
  'pages.monitor.error.MONITOR_ESCALATION_NOT_FOUND':
    'エスカレーションポリシーが存在しません',
  'pages.monitor.error.MONITOR_ESCALATION_NAME_EXISTS':
    '同じ帰属グループ内に同名のエスカレーションポリシーが既にあります',
  'pages.monitor.error.MONITOR_ESCALATION_INVALID':
    'エスカレーションポリシーが不正です',
  'pages.monitor.error.MONITOR_ESCALATION_IN_USE':
    'エスカレーションポリシーはルールから参照されているため削除できません',
  'pages.monitor.error.MONITOR_ESCALATION_IN_USE.refs':
    'エスカレーションポリシーは {count} 件のルールから参照されているため削除できません',
  'pages.monitor.error.MONITOR_INHIBIT_NOT_FOUND': '抑制ルールが存在しません',
  'pages.monitor.error.MONITOR_INHIBIT_INVALID': '抑制ルールが不正です',
  'pages.monitor.error.MONITOR_RECORD_RULE_NOT_FOUND':
    '記録ルールが存在しません',
  'pages.monitor.error.MONITOR_RECORD_RULE_NAME_EXISTS':
    '同じグループ・同じデータソースに同名（同じメトリクス名）の記録ルールが既にあります',
  'pages.monitor.error.MONITOR_RECORD_RULE_INVALID': '記録ルールが不正です',
  'pages.monitor.error.MONITOR_RECORD_RULE_NO_WRITE_URL':
    '選択したデータソースには Remote Write アドレスが設定されておらず、記録ルールには使用できません',
  'pages.monitor.ciAlerts.tab': 'アラート',
  'pages.monitor.ciAlerts.active': 'アクティブアラート',
  'pages.monitor.ciAlerts.history': '履歴アラート',
  'pages.monitor.ciAlerts.viewAll': 'アラートイベントで表示',
  'pages.monitor.ciAlerts.failed': 'アラートの読み込みに失敗しました',
  'pages.monitor.ciAlerts.empty.active':
    'このリソースにアクティブアラートはありません',
  'pages.monitor.ciAlerts.empty.history':
    'このリソースに履歴アラートはありません',
  'pages.monitor.shiftAlerts.title': '当番中のアラート {total} 件：',
  'pages.monitor.shiftAlerts.primary': '{day} メイン当番 {name}',
  'pages.monitor.shiftAlerts.backup': '{day} バックアップ当番 {name}',
  'pages.monitor.shiftAlerts.tooltip':
    '{start} ~ {end}、当番者に通知されたアラート {count} 件',
  'pages.monitor.shiftAlerts.more': 'ほか {count} シフト',
  ...monitorAlert,
  ...monitorNoise,
  ...monitorRuleExt,
  ...monitorRuleTools,
  ...monitorOps,
  'pages.monitor.rule.empty.noDatasource':
    'データソースがありません。ルール作成には先にデータソースを追加してください',
  'pages.monitor.datasource.empty.new': 'データソースがまだありません',
};
