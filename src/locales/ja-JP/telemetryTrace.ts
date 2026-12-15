/** トレース検索ページ（/telemetry/trace）の文言：キーは pages.telemetry.trace. で始まります。共通・設定系ページの文言は ./telemetry を参照 */
export default {
  'pages.telemetry.trace.unknownService': '（不明なサービス）',

  // クエリバー
  'pages.telemetry.trace.query.datasource': 'データソース',
  'pages.telemetry.trace.query.datasource.placeholder':
    'トレースデータソースを選択',
  'pages.telemetry.trace.query.range': '時間範囲',
  'pages.telemetry.trace.query.service': 'サービス',
  'pages.telemetry.trace.query.service.required': 'サービス（必須）',
  'pages.telemetry.trace.query.service.pick': 'サービスを選択してください',
  'pages.telemetry.trace.query.service.input': 'サービス名を入力',
  'pages.telemetry.trace.query.operation': '操作',
  'pages.telemetry.trace.query.operation.needService': '先にサービスを選択',
  'pages.telemetry.trace.query.any': 'すべて',
  'pages.telemetry.trace.query.duration': '所要時間の範囲',
  'pages.telemetry.trace.query.duration.min': '最小',
  'pages.telemetry.trace.query.duration.max': '最大',
  'pages.telemetry.trace.query.durationOrder':
    '最大所要時間を最小所要時間より小さくすることはできません',
  'pages.telemetry.trace.query.status': 'ステータス',
  'pages.telemetry.trace.query.status.all': 'すべて',
  'pages.telemetry.trace.query.status.error': 'エラーのみ',
  'pages.telemetry.trace.query.tags': 'タグ',
  'pages.telemetry.trace.query.tags.placeholder':
    'キー=値 を入力して Enter、例：http.status_code=500、最大 10 個',
  'pages.telemetry.trace.query.tags.invalid':
    'タグは キー=値 の形式で入力してください。キーには英数字と _ . @ / - のみ使えます',
  'pages.telemetry.trace.query.limit': '件数上限',
  'pages.telemetry.trace.query.search': '検索',
  'pages.telemetry.trace.query.reset': 'リセット',
  'pages.telemetry.trace.query.openById': 'TraceID で開く',
  'pages.telemetry.trace.query.openById.placeholder':
    'TraceID を貼り付けて Enter',
  'pages.telemetry.trace.query.openById.open': '開く',
  'pages.telemetry.trace.query.openById.invalid':
    'TraceID は 1 ～ 64 桁の 16 進文字です',
  'pages.telemetry.trace.range.minutes': '最新 {n} 分',
  'pages.telemetry.trace.range.hours': '最新 {n} 時間',
  'pages.telemetry.trace.range.days': '最新 {n} 日',
  'pages.telemetry.trace.range.custom': 'カスタム',

  // 結果リスト
  'pages.telemetry.trace.column.start': '開始時刻',
  'pages.telemetry.trace.column.root': 'ルートサービス · 操作',
  'pages.telemetry.trace.column.duration': '合計所要時間',
  'pages.telemetry.trace.column.spans': 'スパン数',
  'pages.telemetry.trace.column.errors': 'エラー数',
  'pages.telemetry.trace.column.services': '関連サービス',
  'pages.telemetry.trace.result.count':
    '{n} 件のトレース、クエリ所要時間 {ms} ms',
  'pages.telemetry.trace.result.limited':
    '件数上限 {limit} に達しました。他にもある可能性があります。時間範囲を狭めるか条件を追加してください',
  'pages.telemetry.trace.result.dropped':
    '他 {n} 件のトレースがデータ範囲外のため表示されていません',
  'pages.telemetry.trace.result.empty': '条件に一致するトレースがありません',

  // 各種ステータス
  'pages.telemetry.trace.state.noDatasource.title':
    '利用できるトレースデータソースがありません',
  'pages.telemetry.trace.state.noDatasource.desc':
    'トレースデータソースがまだ接続されていないか、既存のデータソースであなたにデータ範囲がありません。管理者に連絡してください',
  'pages.telemetry.trace.state.noDatasource.manage': 'データソースへ移動',
  'pages.telemetry.trace.state.invalidDatasource.title':
    'アドレス内のデータソースが利用できません',
  'pages.telemetry.trace.state.choose.title': 'データソースを選択してください',
  'pages.telemetry.trace.state.choose.desc':
    'このトレースがどのデータソースにあるか判断できません。データソースを選択して開いてください',
  'pages.telemetry.trace.state.choose.searchDesc':
    'データソースは無効化・削除されているか、あなたにデータ範囲がありません。上で選び直してください',
  'pages.telemetry.trace.state.external.title':
    'このトレースは外部システムにあります',
  'pages.telemetry.trace.state.external.desc':
    '関連ルールにより、このトレースは外部のトレースシステムで確認します',
  'pages.telemetry.trace.state.external.searchDesc':
    '関連ルールにより、これらのトレースは外部のトレースシステムで確認します。上でデータソースを選択してここで検索することもできます',
  'pages.telemetry.trace.state.external.unsafe':
    '関連ルールが生成した外部アドレスが http(s) アドレスでないため開けません。管理者に外部リンク型データソースのアドレステンプレートの確認を依頼してください',
  'pages.telemetry.trace.state.external.open': '外部アドレスを開く',
  'pages.telemetry.trace.state.unhealthy':
    'このデータソースの直近のヘルスチェックが異常です。クエリが失敗する可能性があります',
  'pages.telemetry.trace.error.retry': '再試行',
  'pages.telemetry.trace.error.needService.title':
    '先にサービスを選択してください',
  'pages.telemetry.trace.error.needService.desc':
    'Jaeger 系データソースではサービス単位でしかトレースを検索できません。クエリバーでサービスを選択してから検索してください',
  'pages.telemetry.trace.error.forbidden.title':
    '検索できるデータ範囲がありません',
  'pages.telemetry.trace.error.forbidden.desc':
    'あなたはこのデータソースに検索できるデータ範囲がありません。管理者にアクセス範囲の設定を依頼してください',
  'pages.telemetry.trace.error.notFound.title': '検索対象が存在しません',
  'pages.telemetry.trace.error.notFound.desc':
    'データソースが存在しないか、削除されました',
  'pages.telemetry.trace.error.traceNotFound.title':
    'このトレースは見つかりませんでした',
  'pages.telemetry.trace.error.traceNotFound.desc':
    'トレースが存在しない、保持期間を過ぎている、またはあなたのデータ範囲内のスパンが含まれていません。別のデータソースにある可能性もあります',
  'pages.telemetry.trace.error.invalid.title': 'クエリ条件に問題があります',
  'pages.telemetry.trace.error.invalid.desc':
    'クエリ条件を確認して再試行してください',
  'pages.telemetry.trace.error.timeout.title': 'クエリがタイムアウトしました',
  'pages.telemetry.trace.error.timeout.desc':
    '時間範囲を狭めるかフィルターを追加して、再試行してください',
  'pages.telemetry.trace.error.busy.title': 'クエリが混雑しています',
  'pages.telemetry.trace.error.busy.desc':
    '同時実行のクエリが多すぎます。しばらくしてから再試行してください',
  'pages.telemetry.trace.error.unreachable.title':
    'データソースにアクセスできません',
  'pages.telemetry.trace.error.unreachable.desc':
    'トレースバックエンドが応答しませんでした。後でもう一度お試しいただくか、管理者にデータソースの確認を依頼してください',
  'pages.telemetry.trace.error.unavailable.title':
    'ログ・トレースサービスが利用できません',
  'pages.telemetry.trace.error.unavailable.desc':
    'ログ・トレースサービスが未デプロイか一時的に利用できません。管理者に連絡してください',
  'pages.telemetry.trace.error.audit.title':
    'クエリ監査を一時的に記録できません',
  'pages.telemetry.trace.error.audit.desc':
    '原文表示のクエリは、先に監査へ記録されないと実行されません。今回は記録できませんでした。後でもう一度お試しください。続かない場合は、管理者にデータベースの確認を依頼してください',
  'pages.telemetry.trace.error.other.title': 'クエリに失敗しました',
  'pages.telemetry.trace.error.other.desc': '後でもう一度お試しください',

  // 詳細
  'pages.telemetry.trace.detail.back': '検索に戻る',
  'pages.telemetry.trace.detail.traceId': 'TraceID：{id}',
  'pages.telemetry.trace.summary.start': '開始時刻',
  'pages.telemetry.trace.summary.duration': '合計所要時間',
  'pages.telemetry.trace.summary.spans': 'スパン数',
  'pages.telemetry.trace.summary.services': 'サービス数',
  'pages.telemetry.trace.summary.errors': 'エラー数',
  'pages.telemetry.trace.unmask.switch': '原文表示',
  'pages.telemetry.trace.unmask.active':
    'マスキングされていない原文を表示しています。この間にトレースを開くたびにクエリ監査へ記録されます。使い終わったら速やかにオフにしてください。',
  'pages.telemetry.trace.unmask.confirm.title':
    'マスキングされていない原文を表示しますか？',
  'pages.telemetry.trace.unmask.confirm.description':
    'オンにすると、スパンの属性とイベントはマスキングルールで敏感な内容を隠さなくなり、このトレースがすぐに再読み込みされます。このクエリはクエリ監査に記録されます。',
  'pages.telemetry.trace.notice.hidden':
    '{n} 個のスパンがデータ範囲外のため非表示にしました。その子スパンは切り離されたルートノードとして表示されます',
  'pages.telemetry.trace.notice.truncated':
    'トレースが大きすぎるため、先頭の {n} 個のスパンのみ表示し、残りは切り詰めました',
  'pages.telemetry.trace.waterfall.axis': 'サービス · 操作',
  'pages.telemetry.trace.waterfall.expandAll': 'すべて展開',
  'pages.telemetry.trace.waterfall.collapseAll': 'すべて折りたたむ',
  'pages.telemetry.trace.waterfall.expand': '子スパンを展開',
  'pages.telemetry.trace.waterfall.collapse': '子スパンを折りたたむ',
  'pages.telemetry.trace.waterfall.errorsOnly': 'エラーのみ表示',
  'pages.telemetry.trace.waterfall.search':
    'サービス名または操作名で検索、Enter で移動',
  'pages.telemetry.trace.waterfall.noMatch': '一致なし',
  'pages.telemetry.trace.waterfall.prev': '前の一致',
  'pages.telemetry.trace.waterfall.next': '次の一致',
  'pages.telemetry.trace.waterfall.empty': '表示できるスパンがありません',
  'pages.telemetry.trace.side.services': 'サービス別所要時間の割合',
  'pages.telemetry.trace.side.span': 'スパン詳細',
  'pages.telemetry.trace.side.pickSpan':
    'ウォーターフォールでスパンをクリックすると詳細が表示されます',
  'pages.telemetry.trace.breakdown.hint':
    'サービスごとの自己時間の合計：スパンの所要時間から子スパンがカバーする時間を差し引いた値',
  'pages.telemetry.trace.breakdown.value':
    '{duration} · {percent}% · {spans} 個のスパン',
  'pages.telemetry.trace.span.id': 'Span ID',
  'pages.telemetry.trace.span.service': 'サービス',
  'pages.telemetry.trace.span.operation': '操作',
  'pages.telemetry.trace.span.kind': '種類',
  'pages.telemetry.trace.span.offset': '開始オフセット',
  'pages.telemetry.trace.span.startTime': '開始時刻',
  'pages.telemetry.trace.span.duration': '所要時間',
  'pages.telemetry.trace.span.status': 'ステータス',
  'pages.telemetry.trace.span.error': 'エラー',
  'pages.telemetry.trace.span.ok': '正常',
  'pages.telemetry.trace.span.orphan':
    '親スパンが結果にありません（非表示または切り詰め済み）。ルートノードとして表示しています',
  'pages.telemetry.trace.span.viewLogs': 'ログを表示',
  'pages.telemetry.trace.span.attributes': '属性',
  'pages.telemetry.trace.span.resource': 'リソース',
  'pages.telemetry.trace.span.events': 'イベント（{n}）',
  'pages.telemetry.trace.span.none': 'なし',
};
