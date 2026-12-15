export default {
  'enum.monitor.recordStatus.0': '未実行',
  'enum.monitor.recordStatus.1': '書き戻し済み',
  'enum.monitor.recordStatus.2': 'クエリ結果なし',
  'enum.monitor.recordStatus.3': 'クエリ失敗',
  'enum.monitor.recordStatus.4': '書き戻し失敗',
  'pages.monitor.stats.empty': '選択した範囲にデータがありません',
  'pages.monitor.stats.total': '合計',
  'pages.monitor.stats.other': 'その他',
  'pages.monitor.stats.loadFailed': '「{name}」の読み込みに失敗しました',
  'pages.monitor.stats.range.days': '過去 {n} 日',
  'pages.monitor.stats.range.custom': 'カスタム',
  'pages.monitor.stats.range.hint':
    'アラートの初回発生時刻で集計します。範囲は最大 {max} 日です',
  'pages.monitor.stats.group.placeholder': 'すべてのルールグループ',
  'pages.monitor.stats.overview': '概要',
  'pages.monitor.stats.overview.hint':
    '現在の状態であり、時間範囲では変わりません',
  'pages.monitor.stats.overview.firing': 'アクティブアラート',
  'pages.monitor.stats.overview.unacked': '未確認',
  'pages.monitor.stats.overview.unacked.tooltip':
    'まだ誰も確認していないアクティブアラートの数です。ミュート済みと抑制済みは含みません',
  'pages.monitor.stats.overview.muted': 'ミュート済み',
  'pages.monitor.stats.overview.inhibited': '抑制済み',
  'pages.monitor.stats.overview.todayFired': '本日発生',
  'pages.monitor.stats.overview.todayResolved': '本日回復',
  'pages.monitor.stats.overview.todayClosed': '本日クローズ',
  'pages.monitor.stats.overview.todayClosed.tooltip':
    '手動でクローズされたもの、またはルールの削除・無効化によりクローズされたものです',
  'pages.monitor.stats.trend': 'アラート推移',
  'pages.monitor.stats.by.severity': '重要度別',
  'pages.monitor.stats.by.group': 'グループ別',
  'pages.monitor.stats.top.rule': 'ノイズの多いルール',
  'pages.monitor.stats.top.ci': 'アラートの多いリソース',
  'pages.monitor.stats.top.total': 'アラートイベント合計 {n} 件',
  'pages.monitor.stats.top.gone': '削除済み',
  'pages.monitor.stats.top.firing': 'アラート中 {n} 件',
  'pages.monitor.stats.efficiency': '処理効率（MTTA / MTTR）',
  'pages.monitor.stats.efficiency.alerts': 'アラートイベント',
  'pages.monitor.stats.efficiency.acked': '確認済み',
  'pages.monitor.stats.efficiency.resolved': '回復済み',
  'pages.monitor.stats.efficiency.mtta': '平均確認時間（MTTA）',
  'pages.monitor.stats.efficiency.mttr': '平均回復時間（MTTR）',
  'pages.monitor.stats.noise': 'ノイズ削減の効果',
  'pages.monitor.stats.noise.alerts': '発生したアラート',
  'pages.monitor.stats.noise.notified': '通知あり',
  'pages.monitor.stats.noise.silent': '通知なし',
  'pages.monitor.stats.noise.muted': 'ミュート済み',
  'pages.monitor.stats.noise.inhibited': '抑制済み',
  'pages.monitor.stats.noise.hint':
    '「通知なし」にはミュート済み、抑制済み、通知先のないアラートが含まれます。1 件が両方に当てはまることもあります',
  'pages.monitor.stats.noise.rate': 'ノイズ削減率',
  'pages.monitor.stats.noise.rate.tooltip':
    '発生したアラートのうち、通知されなかった割合です',
  'pages.monitor.stats.noise.notifications': '送信された通知',
  'pages.monitor.stats.noise.notifications.tooltip':
    '実際に送信された通知の回数です。1 回の通知を複数人に送っても 1 回と数えます',
  'pages.monitor.stats.noise.source.rule': 'ルール通知',
  'pages.monitor.stats.noise.source.subscription': '購読通知',
  'pages.monitor.stats.noise.source.escalation': 'エスカレーション通知',
  'pages.monitor.engine.ms': '{n} ミリ秒',
  'pages.monitor.engine.lasting': '継続 {duration}',
  'pages.monitor.engine.refresh': '更新',
  'pages.monitor.engine.loadedAt': '{time} に更新',
  'pages.monitor.engine.loadFailed': 'エンジン状態の読み込みに失敗しました',
  'pages.monitor.engine.healthy': '評価エンジンは正常に動作しています',
  'pages.monitor.engine.healthy.description':
    '存続中の評価インスタンスとリーダーがおり、タスクの滞留もありません',
  'pages.monitor.engine.unhealthy': '評価エンジンに異常があります',
  'pages.monitor.engine.unhealthy.description':
    '存続中の評価インスタンスやリーダーがない、またはタスクが大きく滞留しています。アラートが時間どおりに発生しないことがあります',
  'pages.monitor.engine.reason.noInstance':
    '存続中のエンジンインスタンスがありません',
  'pages.monitor.engine.reason.noLeader':
    'リーダーがいません（タスク計画とデータソースプローブは停止しています）',
  'pages.monitor.engine.reason.overdue': '{n} 件の評価タスクが期限超過',
  'pages.monitor.engine.reason.separator': '；',
  'pages.monitor.engine.tile.taskTotal': '評価タスク総数',
  'pages.monitor.engine.tile.taskTotal.tooltip': 'ルール × データソース',
  'pages.monitor.engine.tile.taskOverdue': '期限超過タスク',
  'pages.monitor.engine.tile.taskOverdue.tooltip':
    '評価予定時刻から 2 評価周期を過ぎても開始していないタスクです',
  'pages.monitor.engine.tile.taskError': 'クエリエラー',
  'pages.monitor.engine.tile.taskError.tooltip':
    '直近の評価がクエリエラーになったタスクの数です',
  'pages.monitor.engine.tile.maxLag': '最大評価遅延',
  'pages.monitor.engine.tile.maxLag.tooltip':
    '最も長く評価されていない期限到来タスクの遅延時間です',
  'pages.monitor.engine.tile.recordTask': '記録ルールタスク',
  'pages.monitor.engine.tile.recordTask.failed': '直近の実行で {n} 件失敗',
  'pages.monitor.engine.tile.notifyPending': '送信待ち通知',
  'pages.monitor.engine.tile.notifyPending.tooltip':
    '送信を待っているアラート通知の数です（通知アウトボックスの滞留）',
  'pages.monitor.engine.tile.ci': 'CMDB リソースインデックス',
  'pages.monitor.engine.tile.ci.syncTime': '最終同期 {time}',
  'pages.monitor.engine.tile.ci.never': '未同期',
  'pages.monitor.engine.instances': 'エンジンインスタンス',
  'pages.monitor.engine.noInstance': '存続中のエンジンインスタンスがありません',
  'pages.monitor.engine.noInstance.description':
    'ルールは評価されず、アラートの発生も回復もありません。評価エンジンサービスが動作しているか確認してください',
  'pages.monitor.engine.instance': 'インスタンス',
  'pages.monitor.engine.leader': 'リーダー',
  'pages.monitor.engine.stale': 'ハートビート途絶',
  'pages.monitor.engine.roles': 'ロール',
  'pages.monitor.engine.role.planner': 'タスク計画とプローブ',
  'pages.monitor.engine.role.evaluator': 'ルール評価',
  'pages.monitor.engine.version': 'バージョン',
  'pages.monitor.engine.startTime': '起動時刻',
  'pages.monitor.engine.lastSeen': '直近のハートビート',
  'pages.monitor.engine.taskCount': '評価タスク数',
  'pages.monitor.engine.evalLag': '評価遅延',
  'pages.monitor.engine.evalCount': '評価回数',
  'pages.monitor.engine.failCount': 'クエリエラー回数',
  'pages.monitor.engine.datasources': '異常なデータソース',
  'pages.monitor.engine.datasources.ok':
    'すべて正常：異常なデータソースはありません',
  'pages.monitor.engine.error': 'エラー情報',
  'pages.monitor.engine.since': '開始時刻',
  'pages.monitor.engine.ruleCount': '影響を受けるルール数',
  'pages.monitor.engine.rules': '評価が継続的に失敗しているルール',
  'pages.monitor.engine.rules.ok':
    'すべて正常：継続的に失敗しているルールはありません',
  'pages.monitor.engine.rule': 'ルール',
  'pages.monitor.engine.failures': '連続失敗回数',
  'pages.monitor.record.create.title': '記録ルールを新規作成',
  'pages.monitor.record.edit.title': '記録ルール編集 - {name}',
  'pages.monitor.record.search.placeholder': 'メトリクス名 / 説明 / PromQL',
  'pages.monitor.record.form.name': 'メトリクス名',
  'pages.monitor.record.form.name.tooltip':
    'ルール名がそのまま書き戻すメトリクス名になります。同じグループ・同じデータソース内で一意です',
  'pages.monitor.record.form.name.hint':
    'level:metric:operations の形式を推奨します',
  'pages.monitor.record.form.name.rule':
    '英字、アンダースコアまたはコロンで始まり、英数字・アンダースコア・コロンのみ使用できます',
  'pages.monitor.record.form.datasource.tooltip':
    'このデータソースでクエリして書き戻します。Remote Write アドレスの設定が必要です',
  'pages.monitor.record.noWritable.title':
    '記録ルールに使用できるデータソースがありません',
  'pages.monitor.record.noWritable.description':
    '記録ルールは Remote Write アドレスからメトリクスを書き戻します。先にデータソースへ設定してください。',
  'pages.monitor.record.noWritable.link': 'データソース管理へ',
  'pages.monitor.record.section.query': 'クエリと書き戻し',
  'pages.monitor.record.form.expr.placeholder':
    '例：sum by (job) (rate(http_requests_total[5m]))',
  'pages.monitor.record.form.expr.rule': '式は最大 {max} バイトです',
  'pages.monitor.record.validate': '検証',
  'pages.monitor.record.validate.ok': '検証に合格しました。保存できます',
  'pages.monitor.record.validate.issues': '検証で問題が見つかりました',
  'pages.monitor.record.preview': 'データプレビュー',
  'pages.monitor.record.preview.tooltip':
    '現在の式を選択したデータソースで実行し、書き戻される系列を確認します',
  'pages.monitor.record.form.interval': '実行間隔',
  'pages.monitor.record.form.interval.tooltip':
    '計算して書き戻す間隔です。15-3600 秒、推奨 60 秒',
  'pages.monitor.record.form.labels': '追加ラベル',
  'pages.monitor.record.form.labels.tooltip':
    '書き戻し時に結果系列のラベルと統合されます（同名の場合は追加ラベルが優先）',
  'pages.monitor.record.form.labels.rule':
    '最大 20 件。ラベル名は英字またはアンダースコアで始まり、英数字とアンダースコアのみ、__ で始まらず重複なし。値は 1-256 文字です',
  'pages.monitor.record.form.labels.add': 'ラベルを追加',
  'pages.monitor.record.notWritable': 'データソースに書き戻せません',
  'pages.monitor.record.notWritable.tooltip':
    'データソースが存在しない、無効、または Remote Write アドレス未設定のため、ルールは実行されません',
  'pages.monitor.record.column.lastStatus': '直近の実行',
  'pages.monitor.record.column.lastEval': '直近の実行時刻',
  'pages.monitor.record.column.lastEval.detail':
    '所要 {ms} ms · {series} 系列を書き戻し',
  'pages.monitor.record.disable.title':
    '記録ルール「{name}」を無効にしますか？',
  'pages.monitor.record.disable.description':
    '無効にするとこのメトリクスの計算と書き戻しは行われず、参照しているアラートルールは新しいデータを取得できません。書き戻し済みのデータは保持されます。',
  'pages.monitor.record.delete.title': '記録ルール「{name}」を削除しますか？',
  'pages.monitor.record.delete.description':
    '削除するとこのメトリクスは生成されません。書き戻し済みのメトリクスデータは影響を受けずに保持されます。',
};
