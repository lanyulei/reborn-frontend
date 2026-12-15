/** モニタリング · エスカレーションポリシーと抑制ルール（monitor.ts から統合） */
export default {
  // エスカレーションポリシー
  'pages.monitor.escalation.create.title': 'エスカレーションポリシーを新規作成',
  'pages.monitor.escalation.edit.title':
    'エスカレーションポリシー編集 - {name}',
  'pages.monitor.escalation.search.placeholder': '名前 / 説明',
  'pages.monitor.escalation.global': 'グローバル',
  'pages.monitor.escalation.column.scope': 'ポリシーの範囲',
  'pages.monitor.escalation.scope.global': 'グローバルポリシー',
  'pages.monitor.escalation.scope.group': 'グループポリシー',
  'pages.monitor.escalation.column.levels': '各レベル',
  'pages.monitor.escalation.column.estimate': '24 時間の通知量',
  'pages.monitor.escalation.column.estimate.tooltip':
    '誰も対応しないアラートが 24 時間に受け取る通知の最大回数（ルール自体の繰り返し通知を除く）',
  'pages.monitor.escalation.times': '{n} 回',
  'pages.monitor.escalation.column.ruleCount': '参照ルール',
  'pages.monitor.escalation.delete.title':
    'エスカレーションポリシー「{name}」を削除しますか？',
  'pages.monitor.escalation.delete.description':
    'ルールから参照されているポリシーは削除できません。削除すると元に戻せません。',
  'pages.monitor.escalation.rules.title': '「{name}」を参照しているルール',
  'pages.monitor.escalation.form.group': '帰属グループ',
  'pages.monitor.escalation.form.group.tooltip':
    'このグループとそのサブグループのルールが参照できます。空欄でグローバルポリシー（特権管理者のみ作成可）。作成後に変更できません',
  'pages.monitor.escalation.form.group.global': '空欄 = グローバルポリシー',
  'pages.monitor.escalation.form.group.placeholder':
    '帰属するルールグループを選択してください',
  'pages.monitor.escalation.form.mode': 'エスカレーション方式',
  'pages.monitor.escalation.form.mode.1.hint':
    'エスカレーション後も、前の各レベルとルール通知先への繰り返し通知はそのまま続きます',
  'pages.monitor.escalation.form.mode.2.hint':
    'エスカレーション後は現在のレベルのみに通知します。回復通知は通知済みの全員に引き続き送られます',
  'pages.monitor.escalation.form.minSeverity': '最低重要度',
  'pages.monitor.escalation.form.minSeverity.tooltip':
    'これ未満の重要度のイベントはエスカレーションしません（例：「重大」を選ぶと重大以上のみ）',
  'pages.monitor.escalation.form.enabled.tooltip':
    '無効にすると、参照しているルールはエスカレーションしなくなります',
  'pages.monitor.escalation.section.levels': '各レベル',
  'pages.monitor.escalation.oncallGroups.failed':
    'オンコールグループの候補の読み込みに失敗しました（権限がない可能性があります）。選択済みの項目は保持されます。後でもう一度お試しいただくか、管理者に連絡してください',
  'pages.monitor.escalation.level.title': '第 {n} レベル',
  'pages.monitor.escalation.level.remove': 'このレベルを削除',
  'pages.monitor.escalation.level.add': 'レベルを追加',
  'pages.monitor.escalation.level.trigger': '発生条件',
  'pages.monitor.escalation.level.afterM': '継続分数',
  'pages.monitor.escalation.level.afterM.hint':
    '初回発生から起算し、各レベルで段階的に増やす必要があります',
  'pages.monitor.escalation.level.backupOnly': 'バックアップのみ',
  'pages.monitor.escalation.level.schedule.add': 'オンコールスケジュールを追加',
  'pages.monitor.escalation.level.oncallGroups': 'オンコールグループ',
  'pages.monitor.escalation.level.oncallGroups.placeholder':
    'オンコールグループを選択（グループの管理者に通知）',
  'pages.monitor.escalation.level.depts': '部門責任者',
  'pages.monitor.escalation.level.depts.placeholder': '部門を選択',
  'pages.monitor.escalation.level.dept.self': '自部門の責任者',
  'pages.monitor.escalation.level.dept.up': '{n} 階層上の部門の責任者',
  'pages.monitor.escalation.level.dept.upLabel': '上への階層数',
  'pages.monitor.escalation.level.dept.add': '部門を追加',
  'pages.monitor.escalation.level.repeat': '繰り返し通知間隔',
  'pages.monitor.escalation.level.repeat.hint':
    '0 = 繰り返しなし、それ以外は 5–10080 分',
  'pages.monitor.escalation.level.maxNotify': '通知回数上限',
  'pages.monitor.escalation.level.maxNotify.unit': '回',
  'pages.monitor.escalation.level.maxNotify.hint':
    'エスカレーション時の 1 回を含みます。0 = 無制限',
  'pages.monitor.escalation.level.required':
    '少なくとも 1 レベル設定してください',
  'pages.monitor.escalation.level.invalid': '第 {n} レベル：{reason}',
  'pages.monitor.escalation.level.error.trigger': '発生条件を選択してください',
  'pages.monitor.escalation.level.error.afterM':
    '継続分数は 1–10080 の整数である必要があります',
  'pages.monitor.escalation.level.error.increasing':
    '継続分数は前のレベルより大きい必要があります（各レベルで厳密に増加）',
  'pages.monitor.escalation.level.error.schedule':
    '未選択のオンコールスケジュールがあります。選択するか行を削除してください',
  'pages.monitor.escalation.level.error.scheduleDup':
    '同じオンコールスケジュールは 1 回しか使えません',
  'pages.monitor.escalation.level.error.dept':
    '未選択の部門があります。選択するか行を削除してください',
  'pages.monitor.escalation.level.error.targets':
    '通知先の種類を少なくとも 1 つ選択してください',
  'pages.monitor.escalation.level.error.repeat':
    '繰り返し通知間隔は 0 または 5–10080 分である必要があります',
  'pages.monitor.escalation.level.error.maxNotify':
    '通知回数上限は 0–100 の整数である必要があります',
  'pages.monitor.escalation.estimate.pending':
    '名前を入力し各レベルを設定すると、ここに 24 時間の通知量見積りが表示されます',
  'pages.monitor.escalation.estimate.total':
    '現在の設定では、誰も対応しないアラートが 24 時間に最大 {total} 回通知されます',
  'pages.monitor.escalation.estimate.rule': 'ルール自体 {n} 回',
  'pages.monitor.escalation.estimate.level': '第 {level} レベル {n} 回',
  'pages.monitor.escalation.estimate.warn':
    '通知が多すぎます。繰り返し通知間隔を延ばすか、通知回数上限を設定することをおすすめします。',
  'pages.monitor.escalation.summary.trigger.1': '{n} 分未確認',
  'pages.monitor.escalation.summary.trigger.2': '{n} 分未回復',
  'pages.monitor.escalation.summary.backupOnly': '{name}（バックアップのみ）',
  'pages.monitor.escalation.summary.oncallGroup': '{name} の管理者',
  'pages.monitor.escalation.summary.dept': '{name} の責任者',
  'pages.monitor.escalation.summary.deptUp': '{name} の {n} 階層上の責任者',
  'pages.monitor.escalation.summary.once': '1 回のみ通知',
  'pages.monitor.escalation.summary.repeat': '{interval} 分ごとに繰り返し',
  'pages.monitor.escalation.summary.repeatMax':
    '{interval} 分ごとに繰り返し、最大 {max} 回',
  // 抑制ルール
  'pages.monitor.inhibit.create.title': '抑制ルールを新規作成',
  'pages.monitor.inhibit.edit.title': '抑制ルール編集 - {name}',
  'pages.monitor.inhibit.search.placeholder': '名前 / 説明',
  'pages.monitor.inhibit.column.inhibitedCount': '現在の抑制数',
  'pages.monitor.inhibit.column.inhibitedCount.tooltip':
    '現在このルールによって通知が抑制されているアクティブアラートの数',
  'pages.monitor.inhibit.delete.title': '抑制ルール「{name}」を削除しますか？',
  'pages.monitor.inhibit.delete.description':
    '抑制されているアラートは次回の評価で解除されます。まだアラート中の場合は、新しい通知 1 回として扱われます。',
  'pages.monitor.inhibit.form.hint':
    '元アラートがアクティブな間、一致ラベルの値が同じ対象アラートは通知もエスカレーションもされず、記録は通常どおり残ります。',
  'pages.monitor.inhibit.form.hint.example':
    '例：元条件にルール「ホスト断」、一致ラベルに ident を指定すると、同じホストの他のアラートが抑制されます。',
  'pages.monitor.inhibit.form.group.tooltip':
    '元アラートと対象アラートがどちらもこのグループ（サブグループ含む）内にある必要があります。空欄で全グループ（特権管理者のみ設定可）',
  'pages.monitor.inhibit.section.source': '元条件',
  'pages.monitor.inhibit.section.target': '対象条件',
  'pages.monitor.inhibit.form.source.required':
    '元条件は空にできません：ルール、重要度、ラベルマッチングのいずれかを指定してください',
  'pages.monitor.inhibit.form.target.required':
    '対象条件と一致ラベルを同時に空にすることはできません',
  'pages.monitor.inhibit.form.equalLabels': '一致ラベル',
  'pages.monitor.inhibit.form.equalLabels.tooltip':
    '元アラートと対象アラートがこれらのラベルすべてで同じ値のときのみ抑制します（ないラベルは空値として比較）。最大 10 個',
  'pages.monitor.inhibit.form.equalLabels.placeholder':
    'ラベル名を入力して Enter（例：ident）',
  'pages.monitor.inhibit.form.equalLabels.rule':
    'ラベル名は英字またはアンダースコアで始まり、英数字とアンダースコアのみ。最大 128 文字',
  'pages.monitor.inhibit.preview.action': 'プレビュー',
  'pages.monitor.inhibit.preview.title': '抑制効果のプレビュー',
  'pages.monitor.inhibit.preview.sources':
    '現在元条件を満たすアラート：合計 {total} 件、{shown} 件を表示',
  'pages.monitor.inhibit.preview.targets':
    '抑制されるアラート：合計 {total} 件、{shown} 件を表示',
};
