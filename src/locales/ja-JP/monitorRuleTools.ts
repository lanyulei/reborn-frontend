export default {
  'pages.monitor.rule.template.action': 'テンプレートから作成',
  'pages.monitor.rule.template.title': '内蔵テンプレートからルールを作成',
  'pages.monitor.rule.template.import': 'インポート',
  'pages.monitor.rule.template.listFailed':
    'テンプレートパック一覧の読み込みに失敗しました',
  'pages.monitor.rule.template.detailFailed':
    'テンプレートパックの内容の読み込みに失敗しました。別のパックを選ぶか、後でもう一度お試しください',
  'pages.monitor.rule.template.empty': '内蔵テンプレートはありません',
  'pages.monitor.rule.template.noRules':
    'このテンプレートパックにルールはありません',
  'pages.monitor.rule.template.ruleCount': '{count} 件',
  'pages.monitor.rule.template.column.for': '継続時間',
  'pages.monitor.rule.template.source':
    'テンプレートパック：{name}（{count} 件のルール）',
  'pages.monitor.rule.template.category.host': 'ホスト',
  'pages.monitor.rule.template.category.container': 'コンテナ',
  'pages.monitor.rule.template.category.middleware': 'ミドルウェア',
  'pages.monitor.rule.template.category.database': 'データベース',
  'pages.monitor.rule.template.category.platform':
    '本プラットフォームの自己監視',
  'pages.monitor.rule.template.category.other': 'その他',
  'pages.monitor.rule.simulate.title': 'シミュレーション',
  'pages.monitor.rule.simulate.close': '閉じる',
  'pages.monitor.rule.simulate.run': 'シミュレーション開始',
  'pages.monitor.rule.simulate.runAndSend':
    'シミュレーションしてテスト通知を送信',
  'pages.monitor.rule.simulate.failed': 'シミュレーション失敗',
  'pages.monitor.rule.simulate.noDatasource':
    'ルールのデータソース範囲に利用できるデータソースがないため、シミュレーションできません',
  'pages.monitor.rule.simulate.datasource.hint.all':
    'このルールはすべてのデータソースに適用されます。有効なデータソースを 1 つ選んでクエリを実行します',
  'pages.monitor.rule.simulate.datasource.hint.listed':
    'ルールが指定したデータソースのみ選択できます',
  'pages.monitor.rule.simulate.sampleLabels': 'サンプルラベル',
  'pages.monitor.rule.simulate.sampleLabels.rule':
    'ラベル名は英字またはアンダースコアで始まり、英数字とアンダースコアのみ、重複なし（最大 128 文字）。値は最大 256 文字です',
  'pages.monitor.rule.simulate.sampleValue': 'サンプル値',
  'pages.monitor.rule.simulate.sample.hint':
    'クエリ結果がないとき、これでイベントを合成します。ルールの追加ラベルは自動的に統合されます',
  'pages.monitor.rule.simulate.dryRun': 'ドライラン',
  'pages.monitor.rule.simulate.dryRun.on':
    '各ステージの結果のみ返し、通知は一切送信しません',
  'pages.monitor.rule.simulate.dryRun.off':
    'このシミュレーションでは [TEST] と記された実際の通知を 1 通送信します。送信後はドライランに戻ります',
  'pages.monitor.rule.simulate.send.confirm.title':
    'ドライランをオフにして実際のテスト通知を送信しますか？',
  'pages.monitor.rule.simulate.send.confirm.content':
    'シミュレーションは、解決された通知先に [TEST] と題した実際の通知を送信し、相手は実際に受け取ります。購読者には送られず、エスカレーションとイベントアクションも発生しません。',
  'pages.monitor.rule.simulate.send.confirm.ok': '実際に送信',
  'pages.monitor.rule.simulate.noRoute':
    '通知管理に、このルールのアラートイベントにマッチするルートがありません',
  'pages.monitor.rule.simulate.noRoute.description':
    'ルールが発生しても通知は配信されません。「通知管理 → ルート」でモニタリングアラートイベントのルートを設定してください。',
  'pages.monitor.rule.simulate.notInEffect':
    '現在このルールの有効時間外です。評価エンジンはこのルールを評価しませんが、以下の各ステージは通常どおりシミュレーションされます',
  'pages.monitor.rule.simulate.synthetic':
    'クエリ結果がないため、以下のイベントはサンプルラベルとサンプル値から合成されています',
  'pages.monitor.rule.simulate.sent':
    'テスト通知を通知パイプラインに投入しました',
  'pages.monitor.rule.simulate.notSent':
    'テスト通知は送信されていません。理由は「テスト通知の送信」ステージの説明をご覧ください',
  'pages.monitor.rule.simulate.stages': '処理ステージ',
  'pages.monitor.rule.simulate.stage.query': 'クエリ',
  'pages.monitor.rule.simulate.stage.effective': '有効時間',
  'pages.monitor.rule.simulate.stage.relabel': 'ラベル書き換え',
  'pages.monitor.rule.simulate.stage.ci': 'リソース関連付けとエンリッチ',
  'pages.monitor.rule.simulate.stage.drop': '条件破棄',
  'pages.monitor.rule.simulate.stage.scope': 'リソース範囲',
  'pages.monitor.rule.simulate.stage.level_inhibit': '重要度抑制',
  'pages.monitor.rule.simulate.stage.inhibit': 'ルール間抑制とトポロジー抑制',
  'pages.monitor.rule.simulate.stage.mute': 'ミュート',
  'pages.monitor.rule.simulate.stage.notify': '通知先と購読',
  'pages.monitor.rule.simulate.stage.send': 'テスト通知の送信',
  'pages.monitor.rule.simulate.status.pass': '合格',
  'pages.monitor.rule.simulate.status.warn': '注意',
  'pages.monitor.rule.simulate.status.block': 'ブロック',
  'pages.monitor.rule.simulate.status.error': 'エラー',
  'pages.monitor.rule.simulate.status.skip': 'スキップ',
  'pages.monitor.rule.simulate.queries': 'クエリ結果',
  'pages.monitor.rule.simulate.query.index': 'クエリ',
  'pages.monitor.rule.simulate.query.series': '系列数',
  'pages.monitor.rule.simulate.query.truncated': '打ち切り',
  'pages.monitor.rule.simulate.query.duration': '所要時間',
  'pages.monitor.rule.simulate.query.error': 'エラー',
  'pages.monitor.rule.simulate.events':
    'イベント（{total} 件中 {shown} 件を表示）',
  'pages.monitor.rule.simulate.event.outcome': '結果',
  'pages.monitor.rule.simulate.event.ci': 'リソース',
  'pages.monitor.rule.simulate.event.fingerprint': 'フィンガープリント',
  'pages.monitor.rule.simulate.event.labels': '最終ラベル',
  'pages.monitor.rule.simulate.event.sourceLabels':
    '書き換え前のラベル（系列ラベル + ルールの追加ラベル）',
  'pages.monitor.rule.simulate.event.legend':
    '緑 = 書き換え・エンリッチで追加、オレンジ = 値が書き換えられたもの、取り消し線 = 削除されたもの',
  'pages.monitor.rule.simulate.event.added': '書き換え・エンリッチで追加',
  'pages.monitor.rule.simulate.event.changed':
    '値が書き換えられました。元の値：{from}',
  'pages.monitor.rule.simulate.event.removed': '書き換えで削除',
  'pages.monitor.rule.simulate.outcome.notify': '通知される',
  'pages.monitor.rule.simulate.outcome.dropped': '条件で破棄',
  'pages.monitor.rule.simulate.outcome.out_of_scope': 'リソース範囲外',
  'pages.monitor.rule.simulate.outcome.level_inhibited': 'より高い重要度で抑制',
  'pages.monitor.rule.simulate.outcome.inhibited': '抑制済み',
  'pages.monitor.rule.simulate.outcome.muted_event':
    'ミュート済み（イベントなし）',
  'pages.monitor.rule.simulate.outcome.muted_notify':
    'ミュート済み（通知のみミュート）',
  'pages.monitor.rule.simulate.outcome.maintenance':
    'リソースメンテナンス中（通知のみミュート）',
  'pages.monitor.rule.simulate.ciStatus.matched': '関連付け済み',
  'pages.monitor.rule.simulate.ciStatus.disabled':
    'ルールで関連付けが無効になっています',
  'pages.monitor.rule.simulate.ciStatus.no_label':
    '関連付けに使えるラベルがありません',
  'pages.monitor.rule.simulate.ciStatus.not_found':
    '該当するリソースがありません',
  'pages.monitor.rule.simulate.ciStatus.ambiguous':
    '複数のリソースに該当しています',
  'pages.monitor.rule.simulate.ciStatus.unavailable':
    'リソースインデックスはまだ準備中です',
  'pages.monitor.rule.simulate.recipients': '通知先',
  'pages.monitor.rule.simulate.recipients.empty':
    'イベントに受信者がいません。通知管理のルートと購読で決まります',
  'pages.monitor.rule.simulate.subscriptions': 'マッチした購読',
  'pages.monitor.rule.simulate.subscriptions.empty':
    'マッチした購読はありません',
  'pages.monitor.rule.simulate.subscriptions.noRecipients':
    '追加の受信者はいません',
  'pages.monitor.rule.simulate.escalation':
    'エスカレーションポリシーの各レベル',
  'pages.monitor.rule.simulate.escalation.empty':
    'ルールはエスカレーションポリシーを参照していません',
  'pages.monitor.rule.simulate.escalation.level':
    '第 {level} レベル · {minutes} 分継続後',
  'pages.monitor.rule.simulate.escalation.noRecipients':
    '現時点で通知先は解決されていません',
};
