/** ログ検索ページ（/telemetry/log）の文言：キーは pages.telemetry.log. で始まります。共通・設定系ページの文言は ./telemetry を参照 */
export default {
  // クエリバー
  'pages.telemetry.log.datasource.placeholder': 'データソースを選択',
  'pages.telemetry.log.run': '検索',
  'pages.telemetry.log.share': 'リンクをコピー',
  'pages.telemetry.log.share.copied': '現在のクエリのリンクをコピーしました',
  'pages.telemetry.log.copyFailed':
    'コピーに失敗しました。内容を選択して手動でコピーしてください',
  'pages.telemetry.log.mode.builder': 'フィルター',
  'pages.telemetry.log.mode.native': 'ネイティブクエリ',
  'pages.telemetry.log.range.custom': 'カスタム',
  'pages.telemetry.log.range.last.minute': '最新 {count} 分',
  'pages.telemetry.log.range.last.hour': '最新 {count} 時間',
  'pages.telemetry.log.range.last.day': '最新 {count} 日',
  'pages.telemetry.log.range.unit.hour': '{count} 時間',
  'pages.telemetry.log.range.unit.day': '{count} 日',
  'pages.telemetry.log.range.tooLarge.hour':
    '時間範囲がこのデータソースで許容される {count} 時間を超えています。範囲を狭めてください',
  'pages.telemetry.log.range.tooLarge.day':
    '時間範囲がこのデータソースで許容される {count} 日を超えています。範囲を狭めてください',
  'pages.telemetry.log.keyword.placeholder':
    'キーワード：本文にこの文字列を含むログを検索（Enter で検索）',
  'pages.telemetry.log.filter.add': '条件を追加',
  'pages.telemetry.log.filter.field': 'フィールド',
  'pages.telemetry.log.filter.value': '値',
  'pages.telemetry.log.filter.values': '値を入力して Enter、複数入力できます',
  'pages.telemetry.log.filter.noValue': '値は不要です',
  'pages.telemetry.log.filter.group.std': '標準フィールド',
  'pages.telemetry.log.filter.group.raw': '生フィールド',
  'pages.telemetry.log.filter.exists': '同じフィルター条件が既にあります',
  'pages.telemetry.log.filter.limit':
    'フィルター条件は最大 20 件、各条件の値は最大 100 個です',
  'pages.telemetry.log.filter.valueTooLong':
    '値が長すぎてフィルター条件に使えません（最大 1024 バイト）',
  'pages.telemetry.log.native.placeholder':
    'ネイティブクエリを入力（Enter で検索、Shift + Enter で改行）。空欄 = 条件なし',
  'pages.telemetry.log.native.hint.elasticsearch':
    'Lucene クエリ文字列構文、例：',
  'pages.telemetry.log.native.hint.loki':
    'LogQL ログクエリ（メトリクスクエリは不可）、例：',
  'pages.telemetry.log.native.hint.clickhouse':
    'フィルター断片（WHERE の後ろの部分。SQL 全体は不可）、例：',

  // 結果
  'pages.telemetry.log.view.list': 'リスト',
  'pages.telemetry.log.view.raw': '生テキスト',
  'pages.telemetry.log.result.count': '{count} 行を読み込み済み',
  'pages.telemetry.log.result.took': '先頭ページの所要時間 {ms} ms',
  'pages.telemetry.log.result.dropped':
    '{count} 行がデータ範囲外のため破棄されました',
  'pages.telemetry.log.result.dropped.hint':
    '通常は 0 です。0 より大きい場合、データソースのフィールドマッピングとアクセス範囲の条件が一致していないため、管理者に確認を依頼してください。',
  'pages.telemetry.log.result.truncated':
    '一部の内容が長すぎるため切り詰められました',
  'pages.telemetry.log.result.columns': 'フィールドを列として表示',
  'pages.telemetry.log.result.columns.limit': '追加の列は最大 {max} 個です',
  'pages.telemetry.log.result.loadMore': 'さらに読み込む',
  'pages.telemetry.log.result.loadingMore': '読み込み中…',
  'pages.telemetry.log.result.end': '全 {count} 行を読み込みました',
  'pages.telemetry.log.result.capped':
    '{count} 行を読み込み、このデータソースの 1 回の検索上限に達しました。時間範囲を狭めるかフィルターを追加してください',
  'pages.telemetry.log.result.empty':
    '一致するログがありません。フィルター条件を緩めるか時間範囲を広げてみてください',
  'pages.telemetry.log.result.idle':
    'クエリはキャンセルされました。「検索」を押して再検索してください',
  'pages.telemetry.log.row.context': 'コンテキストを表示',
  'pages.telemetry.log.row.copy': '行全体をコピー',
  'pages.telemetry.log.row.trace': 'トレースを表示',
  'pages.telemetry.log.row.unfold': 'すべて表示（全 {count} 文字）',
  'pages.telemetry.log.row.fold': '折りたたむ',
  'pages.telemetry.log.field.title': 'フィールド（{count}）',
  'pages.telemetry.log.field.search': 'フィールドを検索',
  'pages.telemetry.log.field.std': '標準',
  'pages.telemetry.log.field.include': 'フィルターに追加',
  'pages.telemetry.log.field.exclude': '除外',
  'pages.telemetry.log.field.columnOn': '列として表示',
  'pages.telemetry.log.field.columnOff': '列表示をやめる',
  'pages.telemetry.log.field.noValues': '現在の条件では値がありません',
  'pages.telemetry.log.field.emptyValue': '（空）',

  // ヒストグラム
  'pages.telemetry.log.histogram.title': '合計 {count} 行',
  'pages.telemetry.log.histogram.brushHint':
    'ドラッグで時間範囲を範囲選択できます',
  'pages.telemetry.log.histogram.keyboardHint':
    'ログ件数ヒストグラム：左右キーで棒を選択、Shift を押しながらで選択範囲を拡大、Enter で時間範囲を選択した区間に絞り込み、Esc でキャンセル',
  'pages.telemetry.log.export.cancelConfirm.title':
    'このエクスポートをキャンセルしますか？',
  'pages.telemetry.log.export.cancelConfirm.description':
    '{count} 行をエクスポートしました。キャンセルするとファイルは生成されず、必要な場合は最初からやり直す必要があります。',
  'pages.telemetry.log.export.cancelConfirm.keep': 'エクスポートを続ける',
  'pages.telemetry.log.histogram.total': '合計',
  'pages.telemetry.log.histogram.aria': '時間経過によるログ件数の分布',
  'pages.telemetry.log.tone.error': 'エラー',
  'pages.telemetry.log.tone.warn': '警告',
  'pages.telemetry.log.tone.info': '情報',
  'pages.telemetry.log.tone.debug': 'デバッグ',
  'pages.telemetry.log.tone.other': 'その他',

  // コンテキスト
  'pages.telemetry.log.context.title': 'ログコンテキスト',
  'pages.telemetry.log.context.empty':
    'この行のコンテキストは見つかりませんでした',
  'pages.telemetry.log.context.earlier': '前の {count} 行を読み込む',
  'pages.telemetry.log.context.later': '後の {count} 行を読み込む',
  'pages.telemetry.log.context.noEarlier': 'これより前の行はありません',
  'pages.telemetry.log.context.noLater': 'これより後の行はありません',

  // ライブテイル
  'pages.telemetry.log.tail.switch': 'ライブテイル',
  'pages.telemetry.log.tail.title': 'ライブテイル',
  'pages.telemetry.log.tail.count': '{count} 行を受信しました',
  'pages.telemetry.log.tail.trimmed':
    '最新の行のみ保持し、古い {count} 行を破棄しました',
  'pages.telemetry.log.tail.pause': '一時停止',
  'pages.telemetry.log.tail.resume': '再開',
  'pages.telemetry.log.tail.phase.running': '新しいログを待機中…',
  'pages.telemetry.log.tail.phase.paused':
    '一時停止中（ページ非表示時も停止します）',
  'pages.telemetry.log.tail.phase.expired':
    'ライブテイルが {minutes} 分継続したため自動停止しました。続けるにはオフにしてから再度オンにしてください',
  'pages.telemetry.log.tail.phase.failed': 'ライブテイルが停止しました',
  'pages.telemetry.log.tail.errorDetail': '（{detail}）',

  // 保存済みクエリ
  'pages.telemetry.log.saved.title': '保存済みクエリ',
  'pages.telemetry.log.saved.save': '現在のクエリを保存',
  'pages.telemetry.log.saved.rename': '名前を変更',
  'pages.telemetry.log.saved.empty': '保存済みのクエリはまだありません',
  'pages.telemetry.log.saved.shared': '共有',
  'pages.telemetry.log.saved.noDatasource': 'データソース未設定',
  'pages.telemetry.log.saved.name': '名前',
  'pages.telemetry.log.saved.name.placeholder':
    'このクエリに名前を付けてください',
  'pages.telemetry.log.saved.name.required': '名前を入力してください',
  'pages.telemetry.log.saved.shared.label': '共有クエリとして保存',
  'pages.telemetry.log.saved.shared.hint':
    '共有クエリは全員に見えます。編集と削除はシステム管理者のみ可能です。',
  'pages.telemetry.log.saved.delete.title':
    '保存済みクエリ「{name}」を削除しますか？',
  'pages.telemetry.log.saved.delete.description': '削除すると元に戻せません。',
  'pages.telemetry.log.saved.datasourceMissing':
    'このクエリの保存時に使われていたデータソースは利用できなくなり、現在のデータソースに切り替えました',

  // エクスポート
  'pages.telemetry.log.export.button': 'エクスポート',
  'pages.telemetry.log.export.title': 'ログのエクスポート',
  'pages.telemetry.log.export.ndjson': 'NDJSON（1 行 1 JSON オブジェクト）',
  'pages.telemetry.log.export.csv': 'CSV（表形式）',
  'pages.telemetry.log.export.hint':
    '現在のデータソース・時間範囲・クエリ条件でエクスポートします。最大 {max} 行。ファイルはブラウザー内で生成されるため、エクスポート中はページを閉じないでください。エクスポートは毎回クエリ監査に記録されます。',
  'pages.telemetry.log.export.unmask':
    '現在「原文表示」がオンのため、エクスポートされる内容はマスキングされていません。',
  'pages.telemetry.log.export.start': 'エクスポート開始',
  'pages.telemetry.log.export.restart': '再度エクスポート',
  'pages.telemetry.log.export.cancel': 'エクスポートをキャンセル',
  'pages.telemetry.log.export.done':
    '{count} 行をエクスポートし、ファイルのダウンロードが始まりました',
  'pages.telemetry.log.export.capped':
    '{count} 行をエクスポートし、行数上限に達しました。続きのデータがある可能性があります。時間範囲を狭めて分割してエクスポートしてください',
  'pages.telemetry.log.export.cancelled':
    'エクスポートをキャンセルしました。ファイルは生成されていません',
  'pages.telemetry.log.export.failed':
    'エクスポートに失敗しました。ファイルは生成されていません',

  // 原文表示
  'pages.telemetry.log.unmask.switch': '原文表示',
  'pages.telemetry.log.unmask.active':
    'マスキングされていない原文を表示しています。この間のクエリは毎回クエリ監査に記録されます。使い終わったら速やかにオフにしてください。',
  'pages.telemetry.log.unmask.confirm.title':
    'マスキングされていない原文を表示しますか？',
  'pages.telemetry.log.unmask.confirm.description':
    'オンにすると、クエリ結果はマスキングルールで敏感な内容を隠さなくなり、現在の条件ですぐに再検索します。今回以降のクエリは毎回クエリ監査に記録されます。',
  'pages.telemetry.log.unmask.confirm.ok': '原文表示',

  // 他のページからの遷移
  'pages.telemetry.log.link.external.title':
    'このソースのログは外部システムで確認します',
  'pages.telemetry.log.link.external.hint':
    '関連ルールにより、このソースは外部リンク型データソースに対応しています。右のボタンで外部アドレスを新しいウィンドウで開いてください。',
  'pages.telemetry.log.link.external.invalid':
    '関連ルールにより、このソースは外部リンク型データソースに対応していますが、そのアドレスは有効な http / https アドレスではありません。管理者にアドレステンプレートの確認を依頼してください。',
  'pages.telemetry.log.link.external.open': '外部アドレスを開く',
  'pages.telemetry.log.link.noRule.title':
    'このソースには関連ルールが設定されていません',
  'pages.telemetry.log.link.noRule.hint':
    '持ち込まれたクラスタ・名前空間・Pod などの条件はフィルター条件として保持しています。データソースを自分で選択してください。自動的に対応するデータソースへ遷移させるには、管理者が「検索設定」で関連ルールを追加する必要があります。',
  'pages.telemetry.log.link.failed.title':
    '関連ルールでこの遷移を解決できませんでした。持ち込まれた条件は保持しています',

  // 検索できない場合
  'pages.telemetry.log.block.noDatasource.title':
    '検索できるログデータソースがありません',
  'pages.telemetry.log.block.noDatasource.hint':
    '有効なログデータソースがまだないか、あなたのロールがどのデータソースにもアクセス範囲を持っていません。管理者にデータソースの接続またはロールへのアクセス範囲の設定を依頼してください。',
  'pages.telemetry.log.block.toDatasource': 'データソースを設定しに行く',
  'pages.telemetry.log.block.toScope': 'アクセス範囲を設定しに行く',
  'pages.telemetry.log.block.datasourceMissing.title':
    'リンク内のデータソースが利用できません',
  'pages.telemetry.log.block.datasourceMissing.hint':
    '削除または無効化されているか、あなたにアクセス範囲がありません。上でデータソースを選び直してください。',
  'pages.telemetry.log.block.rangeTooLarge.title':
    '時間範囲がデータソースの上限を超えています',
  'pages.telemetry.log.block.rangeTooLarge.hint':
    'このデータソースの 1 回のクエリで指定できる時間範囲は {limit} までです。時間範囲を狭めるか、管理者にデータソースの「最大時間範囲（時間）」の引き上げを依頼してください。',

  // クエリ失敗
  'pages.telemetry.log.error.unavailable.title':
    'ログ・トレースサービスが利用できません',
  'pages.telemetry.log.error.unavailable.hint':
    '後でもう一度お試しください。続かない場合は、管理者にログ・トレースサービスの稼働確認を依頼してください。',
  'pages.telemetry.log.error.scope.title': '検索できるデータ範囲がありません',
  'pages.telemetry.log.error.scope.hint':
    'あなたのロールはこのデータソースにアクセス範囲を持っていません。管理者に「アクセス範囲」でのロールへのルール設定を依頼してください。',
  'pages.telemetry.log.error.scopeComplex.title': 'データ範囲が複雑すぎます',
  'pages.telemetry.log.error.scopeComplex.hint':
    'あなたのアクセス範囲ルールが多すぎて、このデータソースでは一度に実行できません。管理者にアクセス範囲ルールの統合を依頼してください。',
  'pages.telemetry.log.error.forbidden.title': 'この操作の権限がありません',
  'pages.telemetry.log.error.forbidden.hint':
    'ネイティブクエリ・エクスポート・原文表示にはそれぞれ個別の権限が必要です。管理者への付与を依頼してください。',
  'pages.telemetry.log.error.invalid.title': 'クエリ条件が不正です',
  'pages.telemetry.log.error.invalid.hint':
    '下の説明に従って修正し、再検索してください。',
  'pages.telemetry.log.error.range.title':
    '時間範囲がデータソースの上限を超えています',
  'pages.telemetry.log.error.range.hint':
    '時間範囲を狭めるか、管理者にデータソースの「最大時間範囲（時間）」の引き上げを依頼してください。',
  'pages.telemetry.log.error.timeout.title': 'クエリがタイムアウトしました',
  'pages.telemetry.log.error.timeout.hint':
    '時間範囲を狭めるかフィルターを追加して、再試行してください。',
  'pages.telemetry.log.error.busy.title': '同時実行のクエリが多すぎます',
  'pages.telemetry.log.error.busy.hint':
    'ユーザーごと・データソースごとに同時実行数の上限があります。しばらくしてから再試行してください。',
  'pages.telemetry.log.error.unreachable.title':
    'データソースにアクセスできません',
  'pages.telemetry.log.error.unreachable.hint':
    'ログバックエンドが応答しなかったかエラーを返しました。後でもう一度お試しください。続かない場合は、管理者に「データソース」での接続テストを依頼してください。',
  'pages.telemetry.log.error.datasource.title': 'データソースが利用できません',
  'pages.telemetry.log.error.datasource.hint':
    'このデータソースは無効化または削除されました。データソースを選び直してください。',
  'pages.telemetry.log.error.network.title': 'ネットワーク異常',
  'pages.telemetry.log.error.network.hint':
    'サーバーから応答がありません。ネットワークを確認して再試行してください。',
  'pages.telemetry.log.error.unknown.title': 'クエリに失敗しました',
  'pages.telemetry.log.error.unknown.hint':
    '後でもう一度お試しください。続かない場合は管理者に連絡してください。',
  'pages.telemetry.log.error.audit.title': 'クエリ監査を一時的に記録できません',
  'pages.telemetry.log.error.audit.hint':
    'エクスポートと原文表示のクエリは、先に監査へ記録されないと実行されません。今回は記録できず、クエリは実行されませんでした。後でもう一度お試しください。続かない場合は、管理者にデータベースの確認を依頼してください。',
  'pages.telemetry.log.export.retrying':
    '第 {n} ページのリクエストに失敗しました。再試行中（{attempt}/{max}）',
};
