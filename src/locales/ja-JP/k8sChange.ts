/** コンテナプラットフォーム：変更承認（変更申請、緊急変更、セルフサービス申請） */
export default {
  'menu.k8s.change': '変更申請',
  'permission.k8s.change.cancel': '変更申請の取り下げ',
  'permission.k8s.change.bypass': '緊急変更（承認を省略）',
  'pages.k8s.approval.notice':
    'このクラスタの変更には承認が必要です：送信するとチケットが作成され、承認後にシステムがあなたとして実行します。',
  'pages.k8s.approval.emergencyOn':
    '緊急変更モードが有効です：操作は（承認なしで）直ちに実行され、監査に緊急変更として記録されます。',
  'pages.k8s.approval.emergency': '緊急変更（承認を省略）',
  'pages.k8s.approval.emergency.title':
    '緊急変更（承認を省略）を有効にしますか？',
  'pages.k8s.approval.emergency.content':
    '有効にすると、このクラスタでの変更は承認を省略して直ちに実行され、すべての操作が監査に緊急変更として記録されます。ページを離れるかクラスタを切り替えると自動的に無効になります。',
  'pages.k8s.approval.emergency.type':
    '確認のためクラスタ名 {name} を入力してください',
  'pages.k8s.approval.emergency.ok': '有効にする',
  'pages.k8s.approval.submitted': '承認に提出しました',
  'pages.k8s.approval.submitted.desc':
    'クラスタはまだ変更されていません。承認後にシステムが実行し、結果を通知します。',
  'pages.k8s.approval.viewTicket': 'チケット {number} を表示',
  'pages.k8s.approval.viewChange': '変更申請を表示',
  'pages.k8s.approval.template': '承認チケットテンプレート',
  'pages.k8s.approval.template.tooltip':
    '設定すると、このクラスタへの書き込み操作は先にチケットを提出し、承認後にシステムが申請者として実行します。テンプレートの必須フィールドはテキストタイプの summary / cluster / namespace / target / detail / link / reason のみです。',
  'pages.k8s.approval.template.placeholder': '未選択 = 変更に承認は不要',
  'pages.k8s.approval.setting': 'セルフサービス申請設定',
  'pages.k8s.approval.setting.desc':
    'チケットテンプレートを指定すると、対応する申請入口が開放されます。申請は承認後にシステムが実行します。',
  'pages.k8s.approval.setting.namespaceRequestTemplateId':
    '名前空間の申請に使用するチケットテンプレート',
  'pages.k8s.approval.setting.permissionRequestTemplateId':
    'クラスタ権限の申請に使用するチケットテンプレート',
  'pages.k8s.approval.setting.placeholder': '未選択 = 開放しない',
  'pages.k8s.approval.setting.extra':
    'テンプレートの必須フィールドはテキストタイプの summary / cluster / namespace / target / detail / link / reason のみです',
  'pages.k8s.approval.saved': '保存しました',
  'pages.k8s.approval.reason': '申請理由',
  'pages.k8s.approval.request.submit': '申請を提出',
  'pages.k8s.approval.request.submitted':
    'チケット {number} を作成しました。承認後にシステムが実行します。',
  'pages.k8s.approval.ns.request': '名前空間を申請',
  'pages.k8s.approval.ns.desc':
    '承認後にシステムが名前空間を作成し、入力内容に従ってクォータとコンテナのデフォルトリソースを設定します。空欄の項目は設定されません。',
  'pages.k8s.approval.ns.requestsCpu': 'クォータ：CPU requests',
  'pages.k8s.approval.ns.requestsMemory': 'クォータ：メモリ requests',
  'pages.k8s.approval.ns.limitsCpu': 'クォータ：CPU limits',
  'pages.k8s.approval.ns.limitsMemory': 'クォータ：メモリ limits',
  'pages.k8s.approval.ns.pods': 'クォータ：Pod数',
  'pages.k8s.approval.ns.defaultRequestCpu': 'コンテナのデフォルトCPU requests',
  'pages.k8s.approval.ns.defaultRequestMemory':
    'コンテナのデフォルトメモリ requests',
  'pages.k8s.approval.ns.defaultCpu': 'コンテナのデフォルトCPU limits',
  'pages.k8s.approval.ns.defaultMemory': 'コンテナのデフォルトメモリ limits',
  'pages.k8s.approval.perm.request': '権限を申請',
  'pages.k8s.approval.perm.desc':
    '承認後、権限はあなた自身に付与され、およそ10秒で反映されます。クラスタ管理者は申請できません。',
  'pages.k8s.approval.perm.namespace.extra':
    '名前空間名を入力してください。* はすべての名前空間を意味します',
  'pages.k8s.changeOrder.detail': '変更申請の詳細',
  'pages.k8s.changeOrder.search':
    'オブジェクト名 / 説明 / 申請者 / チケット番号',
  'pages.k8s.changeOrder.scope.mine': '自分が提出したもの',
  'pages.k8s.changeOrder.scope.all': 'すべて',
  'pages.k8s.changeOrder.summary': '変更内容',
  'pages.k8s.changeOrder.status': 'ステータス',
  'pages.k8s.changeOrder.status.1': '承認待ち',
  'pages.k8s.changeOrder.status.2': '承認済み、実行待ち',
  'pages.k8s.changeOrder.status.3': '実行中',
  'pages.k8s.changeOrder.status.4': '実行成功',
  'pages.k8s.changeOrder.status.5': '実行失敗',
  'pages.k8s.changeOrder.status.6': '承認却下',
  'pages.k8s.changeOrder.status.7': '取り下げ済み',
  'pages.k8s.changeOrder.status.8': '期限切れ',
  'pages.k8s.changeOrder.ticket': '承認チケット',
  'pages.k8s.changeOrder.requester': '申請者',
  'pages.k8s.changeOrder.createTime': '提出日時',
  'pages.k8s.changeOrder.approveTime': '承認日時',
  'pages.k8s.changeOrder.finishTime': '終了日時',
  'pages.k8s.changeOrder.message': '説明',
  'pages.k8s.changeOrder.approvedHint':
    '承認済みで、システムの実行を待っています。{time} 以降も未実行の場合は無効化されます。',
  'pages.k8s.changeOrder.applied':
    '実行の途中で失敗しました。以下のオブジェクトは既に変更されています',
  'pages.k8s.changeOrder.params': '申請内容',
  'pages.k8s.changeOrder.items': '対象オブジェクト',
  'pages.k8s.changeOrder.items.hint':
    '実行前に以下のフィールドを項目ごとに照合します：提出時と一致する場合のみ実行されます。承認中に変更された場合は実行されず、どのフィールドかが示されます。',
  'pages.k8s.changeOrder.field': '対象フィールド',
  'pages.k8s.changeOrder.field.before': '提出時',
  'pages.k8s.changeOrder.field.after': '変更後',
  'pages.k8s.changeOrder.cancel': '取り下げ',
  'pages.k8s.changeOrder.cancel.title': 'この変更申請を取り下げますか？',
  'pages.k8s.changeOrder.cancel.desc':
    '申請者本人またはスーパー管理者のみ取り下げできます。承認チケットも一緒に取り下げられ、変更は実行されません。',
  'pages.k8s.changeOrder.cancel.done': '取り下げました',
};
