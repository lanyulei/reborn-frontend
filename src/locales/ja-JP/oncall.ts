/** オンコール管理：メニュー / 操作権限 / オンコールカレンダー / グループ / オンコールスケジュール / 公開アドレス */
export default {
  // メニュー / 操作権限
  'menu.oncall': 'オンコール管理',
  'menu.oncall.calendar': 'オンコールカレンダー',
  'menu.oncall.group': 'オンコールグループ',
  'menu.oncall.group-detail': 'グループ詳細',
  'permission.oncall.calendar.override': '代行 / 代行の取り消し',
  'permission.oncall.calendar.share': '自分の公開アドレスの管理',
  'permission.oncall.group.create': 'グループを新規作成',
  'permission.oncall.group.edit': 'グループの編集',
  'permission.oncall.group.delete': 'グループの削除',
  'permission.oncall.group.member': 'グループメンバーの管理',
  'permission.oncall.group.schedule': 'オンコールスケジュールの管理',
  'permission.oncall.group.share': '公開アドレスの管理',

  // 列挙
  'enum.oncall.memberRole.1': '管理者',
  'enum.oncall.memberRole.2': 'メンバー',
  'enum.oncall.rotationUnit.1': '日',
  'enum.oncall.rotationUnit.2': '週',
  'enum.oncall.shiftRole.1': 'メイン当番',
  'enum.oncall.shiftRole.2': 'バックアップ当番',
  'enum.oncall.shiftRoleShort.1': '主',
  'enum.oncall.shiftRoleShort.2': '副',
  'enum.oncall.shiftSource.1': '自動スケジュール',
  'enum.oncall.shiftSource.2': '代行',
  'enum.oncall.issueType.1': '当直者なし',
  'enum.oncall.issueType.2': '当直者が利用不可',
  'enum.oncall.issueType.3': 'メインとバックアップが同一人物',
  'enum.oncall.issueType.4': 'スケジュール間で当番の重複',
  'enum.oncall.issueType.5': '連続当番が長すぎる',
  'enum.oncall.scopeType.1': 'グループ',
  'enum.oncall.scopeType.2': 'オンコールスケジュール',
  'enum.oncall.scopeType.3': '個人',
  'enum.oncall.changeAction.group.create': 'グループを新規作成',
  'enum.oncall.changeAction.group.update': 'グループを編集',
  'enum.oncall.changeAction.member.add': 'メンバーを追加',
  'enum.oncall.changeAction.member.update': 'メンバーの役割を変更',
  'enum.oncall.changeAction.member.remove': 'メンバーを除外',
  'enum.oncall.changeAction.schedule.create':
    'オンコールスケジュールを新規作成',
  'enum.oncall.changeAction.schedule.update': 'オンコールスケジュールを編集',
  'enum.oncall.changeAction.schedule.status':
    'オンコールスケジュールの有効化・無効化',
  'enum.oncall.changeAction.schedule.delete': 'オンコールスケジュールを削除',
  'enum.oncall.changeAction.schedule.notify': '手動での通知送信',
  'enum.oncall.changeAction.shift.override': '代行',
  'enum.oncall.changeAction.shift.revoke': '代行の取り消し',
  'enum.oncall.changeAction.share.create': '公開アドレスを新規作成',
  'enum.oncall.changeAction.share.reset': '公開アドレスのリセット',
  'enum.oncall.changeAction.share.delete': '公開アドレスの無効化',

  // 共通
  'pages.oncall.needManager': 'グループ管理者権限が必要です',
  'pages.oncall.issue.summary':
    'この範囲にスケジュール異常が {count} 件あります',
  'pages.oncall.issue.more':
    'ほか {count} 件の異常があります。カレンダーの赤く表示された日を確認してください',
  'pages.oncall.issue.other': '「{name}」と競合',
  'pages.oncall.issue.otherMany':
    '「{name}」など {count} 件のスケジュールと競合',

  // オンコールカレンダー
  'pages.oncall.calendar.assign.noSchedule':
    '現在のフィルタに一致するオンコールスケジュールがありません。先にオンコールグループで作成してください',
  'pages.oncall.calendar.assign.noPermission':
    'このスケジュールの所属グループの管理者でないため、当直を割り当てられません',
  'pages.oncall.calendar.assign.disabled':
    'スケジュールは無効です。有効にしてから割り当ててください',
  'pages.oncall.calendar.assign.outOfRange':
    'この日付は生成済み範囲を超えています。現在は {time} まで生成されています',
  'pages.oncall.override.assign.primary': 'メイン当番者',
  'pages.oncall.override.assign.backup': 'バックアップ当番者',
  'pages.oncall.override.assign.same':
    'メインとバックアップは別人にしてください',
  'pages.oncall.override.assign.done': '当直を割り当てました',
  'pages.oncall.override.assign.range': '当直日',
  'pages.oncall.override.assign.remark': '備考',
  'pages.oncall.override.assign.title': '当直の臨時割り当て',
  'pages.oncall.calendar.today': '今月',
  'pages.oncall.calendar.prevMonth': '前月',
  'pages.oncall.calendar.nextMonth': '翌月',
  'pages.oncall.calendar.overrideOf': '代行、元の当直者：{name}',
  'pages.oncall.calendar.legend.issue': 'スケジュール異常',
  'pages.oncall.calendar.issueTitle':
    'この日にスケジュール異常が {count} 件あります',
  'pages.oncall.duty.title': '現在の当直',
  'pages.oncall.duty.nobody': '当直者なし',
  'pages.oncall.duty.nextHandover': '次回の引継ぎ',
  'pages.oncall.duty.noHandover': '今後のシフトはありません',
  'pages.oncall.filter.group': 'オンコールグループを選択',
  'pages.oncall.filter.schedule': 'オンコールスケジュールを選択',
  'pages.oncall.filter.user': '全員',
  'pages.oncall.filter.mine': '自分の当直',
  'pages.oncall.filter.rangeLimit': '時間範囲は {days} 日を超えられません',
  'pages.oncall.view.month': '月表示',
  'pages.oncall.view.list': 'リスト',

  // シフトと代行
  'pages.oncall.shift.title': 'シフト詳細',
  'pages.oncall.shift.close': '閉じる',
  'pages.oncall.shift.column.time': '当直時間',
  'pages.oncall.shift.column.schedule': 'オンコールスケジュール',
  'pages.oncall.shift.column.role': 'ロール',
  'pages.oncall.shift.column.user': '当直者',
  'pages.oncall.shift.column.source': '由来',
  'pages.oncall.shift.column.origin': '元の当直者',
  'pages.oncall.shift.column.remark': '代行の理由',
  'pages.oncall.notifyStatus.title': 'オンコール通知を現在送信できません',
  'pages.oncall.notifyStatus.kind.1':
    'シフト開始リマインド、代行の変更、スケジュール異常：',
  'pages.oncall.notifyStatus.kind.2': 'デイリーダイジェスト：',
  'pages.oncall.notifyStatus.noChannel':
    '通知ルート「{name}」に利用可能なチャネルが紐付いていません',
  'pages.oncall.notifyStatus.noRoute': '一致する通知ルートがありません',
  'pages.oncall.notifyStatus.configure': '設定へ',
  'pages.oncall.notify.title': 'オンコール通知を送信',
  'pages.oncall.notify.titleOf': 'オンコール通知の送信 - {name}',
  'pages.oncall.notify.kind': '通知タイプ',
  'pages.oncall.notify.kind.remind': 'シフト開始リマインド',
  'pages.oncall.notify.kind.digest': 'デイリーダイジェスト',
  'pages.oncall.notify.target': 'シフト',
  'pages.oncall.notify.target.current': '現在のシフト',
  'pages.oncall.notify.target.next': '次のシフト',
  'pages.oncall.notify.recipients': '送信先',
  'pages.oncall.notify.recipients.none':
    'このシフトに通知できる当直者がいません',
  'pages.oncall.notify.recipients.digest':
    '通知ルートが決定します（通常はグループボット）。内容は本日のメイン・バックアップ当番者です',
  'pages.oncall.notify.hint':
    'これは正式な通知で、自動通知と同じ通知ルートとチャネルを使用します。同じタイプの通知は手動では毎分 1 回のみ送信でき、以降の自動通知には影響しません。',
  'pages.oncall.notify.disabled':
    'スケジュールが無効のため通知を送信できません',
  'pages.oncall.notify.send': '送信',
  'pages.oncall.notify.confirm.title': 'このオンコール通知を送信しますか？',
  'pages.oncall.notify.confirm.remind':
    '{names} にシフト開始リマインドを送信します。',
  'pages.oncall.notify.confirm.digest':
    '本日の当直ダイジェストを通知ルートで送信します（通常はグループに投稿されます）。',
  'pages.oncall.notify.sent': '通知を送信しました。配信結果は以下のとおりです',
  'pages.oncall.notify.result.waiting': '通知サービスの処理を待っています…',
  'pages.oncall.notify.result.stuck':
    '通知サービスがまだ処理していません。通知サービスが正常に動作しているか確認してください。後で「通知管理 → 配信追跡」で確認できます',
  'pages.oncall.notify.result.silenced':
    'サイレンスルールにより抑制され、送信されませんでした',
  'pages.oncall.notify.result.noRoute':
    '一致する通知ルートがないか、ルートに利用可能なチャネルが紐付いていません。「通知管理 → 通知ルール → 通知ルート」で設定してください',
  'pages.oncall.notify.result.noDelivery':
    '通知ルートには一致しましたが送信タスクが生成されませんでした。受信者に利用可能な宛先がない可能性があります（例：メール未設定）',
  'pages.oncall.notify.delivery.1': '送信待ち',
  'pages.oncall.notify.delivery.2': '送信中',
  'pages.oncall.notify.delivery.3': '送信済み',
  'pages.oncall.notify.delivery.4': '失敗して再試行中',
  'pages.oncall.notify.delivery.5': '送信失敗',
  'pages.oncall.override.title': '代行',
  'pages.oncall.override.titleOf': '代行 - {name}',
  'pages.oncall.override.pickSchedule':
    '先にフィルタでオンコールスケジュールを 1 つ選択してください',
  'pages.oncall.override.form.user': '代行者',
  'pages.oncall.override.form.user.tooltip':
    'グループ内の利用可能なメンバーのみ選択できます',
  'pages.oncall.override.form.range': '代行日',
  'pages.oncall.override.form.range.hint':
    '日単位の代行です。毎日 {time} に引継ぎ（{timezone}）。選択した日付は両端を含みます',
  'pages.oncall.override.samePerson':
    'メインとバックアップは別人にしてください：この人は {date} の {role} です',
  'pages.oncall.override.msg.created': '代行を保存しました',
  'pages.oncall.override.revoke': '代行の取り消し',
  'pages.oncall.override.revoke.title': 'この代行を取り消しますか？',
  'pages.oncall.override.revoke.description':
    '取り消すとこの期間は自動スケジュールの結果に戻ります',
  'pages.oncall.override.msg.revoked': '代行を取り消しました',

  // オンコールグループ
  'pages.oncall.group.search.placeholder': 'グループ名',
  'pages.oncall.group.search.mine': '範囲',
  'pages.oncall.group.search.mine.only': '自分が所属するグループのみ',
  'pages.oncall.group.column.name': 'グループ名',
  'pages.oncall.group.column.description': '説明',
  'pages.oncall.group.column.memberCount': 'メンバー数',
  'pages.oncall.group.column.scheduleCount': 'スケジュール数',
  'pages.oncall.group.column.myRole': '自分の役割',
  'pages.oncall.group.create.title': 'グループを新規作成',
  'pages.oncall.group.edit.title': 'グループ編集 - {name}',
  'pages.oncall.group.delete.title': 'このグループを削除しますか？',
  'pages.oncall.group.delete.description':
    'スケジュールが残るグループは削除できません。削除するとメンバー関係も一緒に消えます',
  'pages.oncall.group.notFound': 'グループが存在しないか、削除されました',
  'pages.oncall.group.backToList': 'グループ一覧に戻る',
  'pages.oncall.group.meta.members': 'メンバー {count} 人',
  'pages.oncall.group.meta.schedules': 'スケジュール {count} 件',
  'pages.oncall.group.calendar.confirm.title':
    'オンコールカレンダーへ移動しますか？',
  'pages.oncall.group.calendar.confirm.description':
    '現在のグループ詳細ページを離れ、オンコールカレンダーへ移動します。',
  'pages.oncall.group.action.calendar': 'カレンダーを表示',
  'pages.oncall.group.tab.members': 'メンバー',
  'pages.oncall.group.tab.schedules': 'オンコールスケジュール',
  'pages.oncall.group.tab.share': '公開アドレス',
  'pages.oncall.group.tab.logs': '変更記録',

  // グループメンバー
  'pages.oncall.member.column.name': '名前',
  'pages.oncall.member.column.username': 'ログイン名',
  'pages.oncall.member.column.role': '役割',
  'pages.oncall.member.column.inRotation': 'ローテーション',
  'pages.oncall.member.column.joinTime': '参加日時',
  'pages.oncall.member.inRotation': 'ローテーション中',
  'pages.oncall.member.unavailable': '利用不可',
  'pages.oncall.member.unavailable.tooltip':
    'このユーザーは無効化または退職しているため、当直を続けられません。所属スケジュールのローテーション名簿を調整してください',
  'pages.oncall.member.add.title': 'メンバーを追加',
  'pages.oncall.member.add.users': 'ユーザー',
  'pages.oncall.member.add.users.tooltip':
    '利用可能なシステムユーザーから選択します。ログイン名またはニックネームで検索できます',
  'pages.oncall.member.add.placeholder': 'ログイン名またはニックネームで検索',
  'pages.oncall.member.add.joined': '既にメンバーです',
  'pages.oncall.member.msg.added': 'メンバー {count} 人を追加しました',
  'pages.oncall.member.action.promote': '管理者にする',
  'pages.oncall.member.action.demote': 'メンバーにする',
  'pages.oncall.member.action.remove': '除外',
  'pages.oncall.member.role.title': '{name} を {role} に変更しますか？',
  'pages.oncall.member.remove.title': '{name} をグループから除外しますか？',
  'pages.oncall.member.remove.description':
    'スケジュールのローテーション名簿に残るメンバーは先にスケジュールから外してください。グループには管理者を 1 人以上残す必要があります',
  'pages.oncall.member.msg.removed': 'グループから除外しました',

  // オンコールスケジュール
  'pages.oncall.schedule.column.name': 'スケジュール名',
  'pages.oncall.schedule.column.rotation': 'ローテーション周期',
  'pages.oncall.schedule.column.timezone': 'タイムゾーン',
  'pages.oncall.schedule.column.members': 'ローテーション人数',
  'pages.oncall.schedule.column.backup': 'バックアップ',
  'pages.oncall.schedule.column.generatedUntil': '生成済み期間',
  'pages.oncall.schedule.rotation.every': '{interval} {unit} ごと',
  'pages.oncall.schedule.unavailableCount': '利用不可 {count} 人',
  'pages.oncall.schedule.backup.on': 'オン',
  'pages.oncall.schedule.backup.off': 'オフ',
  'pages.oncall.schedule.action.calendar': 'カレンダー',
  'pages.oncall.schedule.action.preview': 'プレビュー',
  'pages.oncall.schedule.edit.title': 'オンコールスケジュールを編集',
  'pages.oncall.schedule.preview.hint':
    '現在の設定で計算し、既存の代行は含みません。時刻はブラウザのタイムゾーン（{timezone}）で表示されます',
  'pages.oncall.schedule.action.enable': '有効化',
  'pages.oncall.schedule.action.disable': '無効化',
  'pages.oncall.schedule.create.title': 'オンコールスケジュールを新規作成',
  'pages.oncall.schedule.disable.title':
    'このオンコールスケジュールを無効にしますか？',
  'pages.oncall.schedule.disable.description':
    '無効にすると進行中のシフトは直ちに終了し、未開始のシフトはすべて削除されます。再度有効化すると設定に従って再生成されます',
  'pages.oncall.schedule.delete.title':
    'このオンコールスケジュールを削除しますか？',
  'pages.oncall.schedule.delete.description':
    'シフトも一緒に削除され、このスケジュールの公開アドレスも失効します',
  'pages.oncall.schedule.msg.saved':
    '保存しました。未開始のシフトを再生成しました',
  'pages.oncall.schedule.form.saveHint':
    '保存すると、未開始の自動シフトをすべて直ちに再生成します。進行中のシフト、過去のシフト、代行には影響しません。',
  'pages.oncall.schedule.form.reanchored':
    'ローテーション名簿または周期が変わったため、ローテーションを最初から数え直します。初回の引継ぎ時刻には現在のシフトの終了時刻が、開始者には現在のメイン当番の新しい名簿での次の人が入力済みです。必要に応じて調整してください。',
  'pages.oncall.schedule.form.name.placeholder': '例：本番環境の当直',
  'pages.oncall.schedule.form.description': '説明',
  'pages.oncall.schedule.form.timezone.tooltip':
    '引継ぎ時刻とデイリーダイジェストの時刻はこのタイムゾーンの現地時間で計算され、夏時間の切り替えでも引継ぎ時刻はずれません',
  'pages.oncall.schedule.form.rotation.every': '間隔',
  'pages.oncall.schedule.form.rotation.tooltip':
    '人の交代の間隔です。日単位は 1-30、週単位は 1-4',
  'pages.oncall.schedule.form.anchorTime': '初回の引継ぎ時刻',
  'pages.oncall.schedule.form.anchorTime.tooltip':
    'スケジュールのタイムゾーンで入力します。以後、各周期の同じ時刻に引継ぎがあり、開始者はこの瞬間から当直に入ります。当直は日を最小単位とし、この時刻が毎日の引継ぎ時刻です',
  'pages.oncall.schedule.form.members': 'ローテーション名簿',
  'pages.oncall.schedule.form.members.tooltip':
    'グループメンバーから選択します。名簿の順序がそのままローテーションの順序です。バックアップ当番を有効にすると、バックアップはメイン当番の次の人になります',
  'pages.oncall.schedule.form.members.add': '名簿の末尾にメンバーを追加',
  'pages.oncall.schedule.form.members.full': '名簿は最大 {max} 人です',
  'pages.oncall.schedule.form.members.none':
    '追加できるグループメンバーがいません',
  'pages.oncall.schedule.form.members.empty': 'まだメンバーがいません',
  'pages.oncall.schedule.form.members.required':
    '少なくとも 1 人のメンバーを追加してください',
  'pages.oncall.schedule.form.members.up': '上へ',
  'pages.oncall.schedule.form.members.down': '下へ',
  'pages.oncall.schedule.form.members.remove': '名簿から除外',
  'pages.oncall.schedule.form.startUser': '開始者',
  'pages.oncall.schedule.form.startUser.tooltip':
    '初回の引継ぎ時刻から当直に入るメンバーです。以後は名簿の順でローテーションします',
  'pages.oncall.schedule.form.startUser.placeholder': '既定では名簿の 1 人目',
  'pages.oncall.schedule.form.backup.needTwo':
    'メインとバックアップは別人にしてください。バックアップ当番を有効にするにはローテーション名簿が 2 人以上必要です',
  'pages.oncall.schedule.form.backup.tooltip':
    '有効にすると各シフトにバックアップ当番が 1 人付きます（メイン当番の名簿上の次の人）',
  'pages.oncall.schedule.form.horizonDays': '先行生成日数',
  'pages.oncall.schedule.form.horizonDays.tooltip':
    '今後何日分のシフトを先に生成するか（7-180）。システムが毎日自動で補います',
  'pages.oncall.schedule.form.days': '日',
  'pages.oncall.schedule.form.remind': 'シフト開始リマインド',
  'pages.oncall.schedule.form.remind.tooltip':
    'シフト開始前に当直者に通知します。先行時間は最大 {max} 個です',
  'pages.oncall.schedule.form.remind.placeholder': 'リマインドなし',
  'pages.oncall.schedule.form.digestTime': 'デイリーダイジェストの時刻',
  'pages.oncall.schedule.form.digestTime.tooltip':
    '毎日この時刻（スケジュールのタイムゾーン）に「本日の当直者」イベント oncall.daily.digest を発行します。通知管理でグループボットチャネルへのルートを設定する必要があります。空欄なら発行しません',
  'pages.oncall.schedule.form.digestTime.placeholder': 'ダイジェストなし',
  'pages.oncall.schedule.remind.atStart': '引継ぎ時刻',
  'pages.oncall.schedule.remind.minutes': '{count} 分前',
  'pages.oncall.schedule.remind.hours': '{count} 時間前',
  'pages.oncall.schedule.remind.days': '{count} 日前',
  'pages.oncall.schedule.preview.title': 'スケジュールプレビュー',
  'pages.oncall.schedule.preview.days': '{days} 日',
  'pages.oncall.schedule.preview.empty': 'シフトはありません',
  'pages.oncall.schedule.preview.failed': 'プレビューに失敗しました',
  'pages.oncall.schedule.preview.noIssue':
    'プレビュー範囲にスケジュール異常はありません',

  // 公開アドレス
  'pages.oncall.share.mine': '自分の公開アドレス',
  'pages.oncall.share.mine.hint':
    '個人範囲のアドレスには自分のシフトのみが含まれます。',
  'pages.oncall.share.scope.group': 'グループ全体',
  'pages.oncall.share.scope.schedule': 'スケジュール：{name}',
  'pages.oncall.share.column.name': '名称',
  'pages.oncall.share.column.showPhone': '電話番号を表示',
  'pages.oncall.share.column.expireTime': '有効期限',
  'pages.oncall.share.column.lastAccessTime': '最終アクセス',
  'pages.oncall.share.column.creator': '作成者',
  'pages.oncall.share.showPhone.on': '表示',
  'pages.oncall.share.showPhone.off': '非表示',
  'pages.oncall.share.neverExpire': '無期限',
  'pages.oncall.share.expired': '期限切れ',
  'pages.oncall.share.create.title': '公開アドレスを新規作成',
  'pages.oncall.share.form.name.placeholder':
    '例：ビジネス側への当直カレンダー',
  'pages.oncall.share.form.showPhone.tooltip':
    '有効にすると、アドレスを手にした人は誰でも当直者の電話番号を見られます。慎重に有効化してください',
  'pages.oncall.share.form.expireTime.tooltip':
    '空欄なら無期限です。期限を過ぎるとアドレスは自動的に失効します',
  'pages.oncall.share.form.expireTime.past':
    '有効期限は現在より後である必要があります',
  'pages.oncall.share.action.view': 'アドレスを表示',
  'pages.oncall.share.action.reset': 'リセット',
  'pages.oncall.share.action.revoke': '無効化',
  'pages.oncall.share.reset.title': 'このアドレスをリセットしますか？',
  'pages.oncall.share.reset.description':
    '古いアドレスは直ちに失効します。新しいアドレスを利用者に配布し直してください。',
  'pages.oncall.share.delete.title': 'このアドレスを無効化しますか？',
  'pages.oncall.share.delete.description':
    '無効化するとアドレスは直ちに使えなくなり、復元もできません',
  'pages.oncall.share.msg.revoked': '無効化しました',
  'pages.oncall.share.token.title': '公開アドレス - {name}',
  'pages.oncall.share.token.web':
    'ウェブリンク（ログイン不要の読み取り専用カレンダー）',
  'pages.oncall.share.token.hint':
    'アドレスを手にした人はログインなしで当直カレンダーを見られます。必要な人にだけ配布してください。漏洩した場合はリセットしてください。',

  // 変更記録
  'pages.oncall.log.column.time': '時刻',
  'pages.oncall.log.column.operator': '操作者',
  'pages.oncall.log.column.action': '操作',
  'pages.oncall.log.column.summary': '内容',

  // 公開カレンダーページ（ログイン不要）
  'pages.oncall.public.title': 'オンコールカレンダー',
  'pages.oncall.public.noDescription': '説明はありません',
  'pages.oncall.public.readonly': '読み取り専用',
  'pages.oncall.public.timezone':
    'このページの時刻はブラウザのタイムゾーン（{timezone}）で表示されます',
  'pages.oncall.public.invalid.title': 'アドレスを利用できません',
  'pages.oncall.public.invalid.description':
    'この公開アドレスは存在しないか、期限切れまたは無効化されています。共有者に新しいアドレスを依頼してください。',
  'pages.oncall.public.error.title':
    '読み込みに失敗しました。後でもう一度お試しください',
  'pages.oncall.public.error.retry': '再読み込み',
  'pages.oncall.calendar.empty.noGroup':
    'オンコールグループがありません。先にグループとシフト表を作成してください',
  'pages.oncall.group.empty.new': 'グループがまだありません',
};
