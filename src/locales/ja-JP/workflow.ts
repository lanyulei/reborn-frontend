/** ワークフローページの文言（マイワークフロー / ワークフロー設計 / ワークフローモニタリング）とメニュー・権限・列挙型の語句 */
export default {
  'menu.workflow': 'ワークフロー',
  'menu.workflow.definition': 'ワークフロー設計',
  'menu.workflow.definition-design': 'ワークフローデザイナー',
  'menu.workflow.instance-detail': 'ワークフロー詳細',
  'menu.workflow.instance': 'ワークフローモニタリング',
  'permission.workflow.definition.create': 'ワークフローの新規作成',
  'permission.workflow.definition.edit': 'ワークフローの編集',
  'permission.workflow.definition.publish': 'ワークフローの公開',
  'permission.workflow.definition.delete': 'ワークフローの削除',
  'permission.workflow.instance.terminate': 'ワークフローの中止',
  'permission.workflow.instance.reassign': 'タスクの再割り当て',
  'enum.workflow.instance.1': '進行中',
  'enum.workflow.instance.2': '承認済み',
  'enum.workflow.instance.3': '却下',
  'enum.workflow.instance.4': '取り下げ',
  'enum.workflow.instance.5': '中止',
  'enum.workflow.assignee.1': '対応待ち',
  'enum.workflow.assignee.2': 'キュー待ち',
  'enum.workflow.assignee.3': '承認済み',
  'enum.workflow.assignee.4': '却下',
  'enum.workflow.assignee.5': 'キャンセル済み',
  'enum.workflow.assignee.6': '転送済み',
  'enum.workflow.assignee.7': '差し戻し済み',
  'enum.workflow.assignee.8': 'CC 済み',

  // ワークフロー定義
  'pages.workflow.definition.create.title': 'ワークフローを新規作成',
  'pages.workflow.definition.edit.title': 'ワークフロー編集：{name}',
  'pages.workflow.definition.search.placeholder': 'ワークフロー名 / キー',
  'pages.workflow.definition.column.name': 'ワークフロー名',
  'pages.workflow.definition.column.key': 'キー',
  'pages.workflow.definition.column.category': 'カテゴリ',
  'pages.workflow.definition.column.version': '公開バージョン',
  'pages.workflow.definition.published': '公開済み',
  'pages.workflow.definition.unpublished': '未公開',
  'pages.workflow.definition.action.design': '設計',
  'pages.workflow.definition.delete.title': 'ワークフローの削除',
  'pages.workflow.definition.delete.description':
    'ワークフロー「{name}」を削除しますか？実行中のインスタンスが残っている場合、または有効なチケットテンプレート・他のワークフローのサブプロセスノード・アクセスクレデンシャルから参照されている場合は削除できません。',
  'pages.workflow.definition.inUse.running':
    'このワークフローには実行中のインスタンスがあるため削除できません。完了を待つか、ワークフローモニタリングで中止してから再度お試しください',
  'pages.workflow.definition.inUse.referenced':
    'このワークフローはまだ参照されているため、無効化も削除もできません。先にこれらの参照を解除してください：{refs}',
  'pages.workflow.definition.inUse.ref.template':
    'チケットテンプレート「{name}」',
  'pages.workflow.definition.inUse.ref.subProcess':
    'ワークフロー「{name}」のサブプロセスノード',
  'pages.workflow.definition.inUse.ref.client':
    'アクセスクレデンシャル「{name}」',
  'pages.workflow.definition.form.key.tooltip':
    '業務システムはこのキーでワークフローを開始します。作成後は変更できません',
  'pages.workflow.definition.form.key.placeholder':
    '2-64 文字の小文字英字・数字・アンダースコア・ハイフン。先頭は英字',
  'pages.workflow.definition.form.key.pattern':
    '2-64 文字の小文字英字・数字・アンダースコア・ハイフン。先頭は英字',
  'pages.workflow.definition.form.description': '説明',
  'pages.workflow.definition.form.key.reserved':
    '「builtin_」プレフィックスはシステム内蔵のワークフロー用に予約されています。別のキーを指定してください',
  'pages.workflow.definition.tag.builtin': '組み込み',
  'pages.workflow.definition.form.status.tooltip':
    '新規作成したワークフローはデフォルトで有効になります。無効にすると新しいワークフローを開始できませんが、実行中のワークフローには影響しません。有効なチケットテンプレート、他のワークフローのサブプロセスノード、アクセスクレデンシャルから参照されている間は無効化できません',

  // デザイナーページ
  'pages.workflow.design.save': '下書きを保存',
  'pages.workflow.design.publish': '公開',
  'pages.workflow.design.version': '現在のバージョン v{version}',
  'pages.workflow.design.settings': 'フロー設定',
  'pages.workflow.design.settings.admins': 'フロー管理者',
  'pages.workflow.design.settings.admins.extra':
    'ノードの承認者が空で「フロー管理者へ引き継ぎ」に設定されている場合、これらのメンバーが処理します。フロー管理者が設定されていないワークフローは公開できず、実行時に利用可能な管理者がいない場合、ワークフローは止まってそのノードには入りません。',
  'pages.workflow.design.unsaved': '未保存の変更があります',
  'pages.workflow.design.issues':
    '未解決の問題が {n} 件あります。解決してから公開してください',
  'pages.workflow.design.saved.issues':
    '下書きを保存しました。未解決の問題が {n} 件残っています',
  'pages.workflow.design.publish.blocked':
    '未解決の問題があるため公開できません',
  'pages.workflow.design.publish.title': 'ワークフローを公開',
  'pages.workflow.design.publish.content':
    '公開すると、新しく開始されるワークフローはこのバージョンで実行されます。実行中のワークフローには影響しません。公開しますか？',
  'pages.workflow.design.published': 'v{version} として公開しました',
  'pages.workflow.design.leave.title': '未保存の変更を破棄',
  'pages.workflow.design.leave.content':
    '未保存の変更があり、このまま離れると失われます。離れますか？',
  'pages.workflow.design.unsupported.title':
    'このワークフローはビジュアル編集に対応していません',
  'pages.workflow.design.unsupported.desc':
    'このワークフロー図はデザイナーで作成されたものではありません（API から直接書き込まれています）。以下は読み取り専用の表示のため、API からメンテナンスしてください。',

  // マイワークフロー / モニタリング
  'pages.workflow.search.placeholder': 'タイトル',
  'pages.workflow.column.title': 'タイトル',
  'pages.workflow.column.definition': 'ワークフロー',
  'pages.workflow.column.businessType': '業務タイプ',
  'pages.workflow.businessType.ticket': 'チケット',
  'pages.workflow.businessType.none': '単独ワークフロー',
  'pages.workflow.businessType.other': 'その他の業務',
  'pages.workflow.column.node': '現在のノード',
  'pages.workflow.column.initiator': '申請者',
  'pages.workflow.column.startTime': '開始日時',
  'pages.workflow.column.endTime': '終了日時',
  'pages.workflow.action.approve': '承認',
  'pages.workflow.action.reject': '却下',
  'pages.workflow.action.return': '差し戻し',
  'pages.workflow.action.transfer': '転送',
  'pages.workflow.action.cancel': '取り下げ',
  'pages.workflow.action.terminate': 'ワークフローを中止',
  'pages.workflow.action.reassign': '再割り当て',
  'pages.workflow.msg.approved': '承認しました',
  'pages.workflow.msg.rejected': '却下しました',
  'pages.workflow.msg.returned': '差し戻しました',
  'pages.workflow.msg.transferred': '転送しました',
  'pages.workflow.msg.cancelled': '取り下げました',
  'pages.workflow.msg.terminated': 'ワークフローを中止しました',
  'pages.workflow.msg.reassigned': '再割り当てしました',
  'pages.workflow.form.comment': '処理意見',
  'pages.workflow.form.reason': '理由',
  'pages.workflow.form.returnTo': '差し戻し先',
  'pages.workflow.form.transferTo': '転送先',
  'pages.workflow.form.reassignTo': '新しい担当者',
  'pages.workflow.form.user.placeholder': 'ユーザーを検索して選択',
  // シミュレーション実行のフォームデータ入力
  'pages.workflow.start.variables': 'フォームデータ',
  'pages.workflow.start.variables.invalid':
    '有効な JSON オブジェクトである必要があります',
  'pages.workflow.detail.title': 'ワークフロー詳細',
  'pages.workflow.detail.current': '現在の処理',
  'pages.workflow.detail.flow': 'ワークフローの進捗',
  'pages.workflow.detail.flowChart': 'フロー図を表示',
  'pages.workflow.detail.history': '処理履歴',
  'pages.workflow.history.system': 'システム',
  'pages.workflow.history.start': '{who} がワークフローを開始しました',
  'pages.workflow.history.approve': '{who} が「{node}」を承認しました',
  'pages.workflow.history.reject': '{who} が「{node}」を却下しました',
  'pages.workflow.history.return':
    '{who} が「{node}」を「{to}」へ差し戻しました',
  'pages.workflow.history.transfer': '{who} が「{node}」を転送しました',
  'pages.workflow.history.reassign':
    '{who} が「{node}」の担当者を再割り当てしました',
  'pages.workflow.history.skip':
    '「{node}」に利用可能な担当者がいないため、自動的にスキップしました',
  'pages.workflow.history.cc': '「{node}」へ CC しました',
  'pages.workflow.history.cancel': '{who} がワークフローを取り下げました',
  'pages.workflow.history.terminate': '{who} がワークフローを中止しました',
  'pages.workflow.history.complete': 'ワークフローが終了しました',
  'pages.workflow.compare.title': 'バージョン比較',
  'pages.workflow.compare.draft': '現在の下書き',
  'pages.workflow.compare.before': '旧',
  'pages.workflow.compare.after': '新',
  'pages.workflow.compare.legend': '旧バージョンとの差分：',
  'pages.workflow.compare.added': '{n} 件追加',
  'pages.workflow.compare.removed': '{n} 件削除',
  'pages.workflow.compare.modified': '{n} 件変更',
  'pages.workflow.compare.same':
    '両バージョンでノードと分岐の設定は完全に一致しています',
  'pages.workflow.compare.raw':
    '片側はデザイナーで作成されたワークフローではないため、並べて表示するのみで、項目ごとの差分は表示できません',
  'pages.workflow.compare.empty':
    '比較できるバージョンがまだありません。公開してからご確認ください',
  'menu.workflow.config': 'ワークフロー設定',
  'permission.workflow.instance.wait': '待機ノードの処理',
  'permission.workflow.instance.handover': 'タスクの引継ぎ',
  'permission.workflow.config.calendar': '営業カレンダーを編集',
  'permission.workflow.config.webhook': 'Webhook エンドポイントの管理',
  'permission.workflow.config.client': 'アクセスクレデンシャルの管理',
  'enum.workflow.assignee.9': '他者の対応待ち',
  'pages.workflow.action.addSign': '差し承認を追加',
  'pages.workflow.action.delegate': '委任',
  'pages.workflow.action.reply.agree': '返信：承認',
  'pages.workflow.action.reply.disagree': '返信：不承認',
  'pages.workflow.action.retry': '再試行',
  'pages.workflow.action.skip': 'スキップ',
  'pages.workflow.action.signal': 'シグナルを送信',
  'pages.workflow.msg.addSigned': '差し承認者を追加しました',
  'pages.workflow.msg.delegated': '委任しました',
  'pages.workflow.msg.replied': '返信しました',
  'pages.workflow.msg.retried': '再実行のキューに入れました',
  'pages.workflow.msg.skipped': 'スキップしました',
  'pages.workflow.msg.signaled': 'シグナルを送信しました',
  'pages.workflow.form.delegateTo': '委任先',
  'pages.workflow.form.delegate.extra':
    '相手が意見（承認 / 不承認）を返すと、タスクは自分に戻り、自分が判断します。',
  'pages.workflow.form.addSignTo': '差し承認者',
  'pages.workflow.form.addSign.position': '差し承認の方式',
  'pages.workflow.form.addSign.before':
    '前差し承認：追加した全員が承認すると、タスクが自分に戻り処理します',
  'pages.workflow.form.addSign.after':
    '後差し承認：自分は今承認し、追加した全員が承認した時点で自分の承認が確定します',
  'pages.workflow.form.skip.hint':
    '「{node}」をスキップすると、ワークフローはその後ろから続行します。このノードで行われるはずだった処理は実行されません。',
  'pages.workflow.form.signal': 'シグナル',
  'pages.workflow.form.signal.extra':
    'このシグナルを待って停止しているワークフローのみが続行します。待っているノードがない場合はメッセージが表示されます。',
  'pages.workflow.seat.origin.before': '差し承認',
  'pages.workflow.seat.origin.after': '差し承認',
  'pages.workflow.seat.origin.delegate': '委任',
  'pages.workflow.seat.onBehalf': '{name} の代わりに処理',
  'pages.workflow.detail.due': '期限 {time}',
  'pages.workflow.detail.overdue': '期限超過（期限 {time}）',
  'pages.workflow.detail.waits': '待機中',
  'pages.workflow.detail.children': 'サブプロセス',
  'pages.workflow.detail.back': '← 上位のワークフローに戻る',
  'pages.workflow.detail.child.hint': 'これはサブプロセスです。',
  'pages.workflow.detail.child.parent': '親ワークフローを表示',
  'pages.workflow.wait.timer': 'タイマー待ち',
  'pages.workflow.wait.service': '自動タスク',
  'pages.workflow.wait.dead': '要対応',
  'pages.workflow.wait.timer.until': '{time} まで待機',
  'pages.workflow.wait.service.pending': '実行待ち',
  'pages.workflow.wait.service.retrying':
    '{n} 回試行しました。{time} に再試行します',
  'pages.workflow.wait.service.dead':
    '{n} 回試行しても失敗したため、再試行するかスキップしてください',
  'pages.workflow.wait.lastError': '直近のエラー：{error}',
  'pages.workflow.wait.signal': 'シグナル待ち',
  'pages.workflow.wait.signal.name': 'シグナル「{name}」を待機中',
  'pages.workflow.wait.system.dead':
    'システムジョブが失敗しました。再試行してください',
  'pages.workflow.history.addSign.before':
    '{who} が「{node}」の前に {users} を差し承認者として追加しました',
  'pages.workflow.history.addSign.after':
    '{who} が「{node}」を承認し、{users} を後差し承認者として追加しました',
  'pages.workflow.history.delegate': '{who} が「{node}」を {to} に委任しました',
  'pages.workflow.history.reply.agree':
    '{who} が「{node}」に返信しました：承認',
  'pages.workflow.history.reply.disagree':
    '{who} が「{node}」に返信しました：不承認',
  'pages.workflow.history.handover':
    '{who} が {from} の「{node}」のタスクを {to} に引き継ぎました',
  'pages.workflow.history.amend':
    '{who} がフォームフィールドを変更しました：{fields}',
  'pages.workflow.history.conditionError':
    '分岐条件の評価でエラーが発生したため、不成立として扱いました',
  'pages.workflow.history.timeout.remind':
    '「{node}」が期限を超過しました。担当者に通知しました',
  'pages.workflow.history.timeout.blocked':
    '「{node}」が期限を超過しましたが、このステップの必須項目が未入力のため自動承認せず、担当者に通知しました',
  'pages.workflow.history.timeout.approve':
    '「{node}」が期限を超過したため、システムが自動承認しました',
  'pages.workflow.history.timeout.reject':
    '「{node}」が期限を超過したため、システムが自動却下しました',
  'pages.workflow.history.timeout.admin':
    '「{node}」が期限を超過したため、フロー管理者へ引き継ぎました',
  'pages.workflow.history.timer':
    '「{node}」の待機が終了し、ワークフローが続行しました',
  'pages.workflow.history.timer.signal':
    '「{node}」がシグナル {signal} を受信し、ワークフローが続行しました',
  'pages.workflow.history.timer.skipped':
    '「{node}」は待機不要のため、そのまま続行しました',
  'pages.workflow.history.service': '「{node}」の自動タスクが成功しました',
  'pages.workflow.history.serviceFailed':
    '「{node}」の自動タスクが複数回失敗しました。管理者の対応を待っています',
  'pages.workflow.history.subProcess.start':
    '「{node}」がサブプロセスを開始しました',
  'pages.workflow.history.subProcess.done':
    '「{node}」のサブプロセスが承認されました',
  'pages.workflow.history.subProcess.failed':
    '「{node}」のサブプロセスは承認されませんでした',
  'pages.workflow.history.skip.manual': '{who} が「{node}」をスキップしました',
  'pages.workflow.simulate.title': 'シミュレーション',
  'pages.workflow.simulate.desc':
    'キャンバス上の現在のワークフロー（保存不要）で試しに実行します。実際のワークフローは作成されず、通知も送信されず、外部システムも呼び出されません。人力タスクはすべて「承認」として進みます。',
  'pages.workflow.simulate.variables.tooltip':
    '条件分岐や「フォーム内のユーザー / 部門」ルールで使われるフォームデータです',
  'pages.workflow.simulate.initiator': '申請者',
  'pages.workflow.simulate.initiator.extra':
    '未選択の場合は自分自身が申請者になります（「申請者の所属部門の責任者」などのルールの結果に影響します）',
  'pages.workflow.simulate.run': '実行',
  'pages.workflow.simulate.failed': 'シミュレーションできません',
  'pages.workflow.simulate.completed': 'ワークフローは最後まで到達できます',
  'pages.workflow.simulate.incomplete':
    'ワークフローは最後まで到達しませんでした（ステップが多すぎるため推演を停止しました）',
  'pages.workflow.simulate.blocked':
    'ワークフローはここで止まります：ノード「{node}」に担当者が見つかりません',
  'pages.workflow.simulate.blockedStep':
    '担当者が見つからないため、ワークフローはここで止まります',
  'pages.workflow.simulate.path': '通過した経路',
  'pages.workflow.simulate.steps': '各ノードの担当者',
  'pages.workflow.simulate.skipped': '担当者がいないためスキップしました',
  'pages.workflow.simulate.auto':
    'システムが自動処理します（シミュレーションでは通過とみなします）',
  'pages.workflow.config.tab.calendar': '営業カレンダー',
  'pages.workflow.config.tab.webhook': 'Webhook エンドポイント',
  'pages.workflow.config.tab.client': 'アクセスクレデンシャル',
  'pages.workflow.client.create': 'クレデンシャルを新規作成',
  'pages.workflow.client.edit': 'クレデンシャルを編集',
  'pages.workflow.client.name': '名称',
  'pages.workflow.client.name.tooltip':
    '通常は接続するシステムの名前を入れます。識別しやすくなります',
  'pages.workflow.client.token': 'トークン',
  'pages.workflow.client.actingUser': '代行ユーザー',
  'pages.workflow.client.actingUser.tooltip':
    'このシステムが開始するワークフローでは、このユーザーが申請者になります（「申請者の所属部門の責任者」のような、申請者から決まるルールに影響します）',
  'pages.workflow.client.definitions': '開始を許可するワークフロー',
  'pages.workflow.client.definitions.tooltip':
    'ここで選んだワークフローのみ開始でき、照会・操作も自分が開始したインスタンスに限られます',
  'pages.workflow.client.status.tooltip':
    '無効にするとトークンは直ちに失効します。開始済みのワークフローには影響しません',
  'pages.workflow.client.description': '説明',
  'pages.workflow.client.lastUsed': '最終呼び出し',
  'pages.workflow.client.rotate': 'トークンをリセット',
  'pages.workflow.client.rotate.title': 'トークンをリセット',
  'pages.workflow.client.rotate.description':
    '「{name}」のトークンをリセットしますか？旧トークンは直ちに失効し、接続システムは新しいトークンへ切り替える必要があります。',
  'pages.workflow.client.delete.title': 'クレデンシャルの削除',
  'pages.workflow.client.delete.description':
    'クレデンシャル「{name}」を削除しますか？トークンは直ちに失効します。開始済みのワークフローには影響しません。',
  'pages.workflow.client.issued.title': '「{name}」のトークン',
  'pages.workflow.client.issued.warning':
    'トークンは一度しか表示されません。すぐにコピーして安全に保管してください。閉じると再表示できず、リセットのみ可能です。',
  'pages.workflow.client.issued.usage':
    '公開 API の呼び出し時にリクエストヘッダーへ設定します：Authorization: Bearer <トークン>',
  'pages.workflow.calendar.timezone': 'タイムゾーン',
  'pages.workflow.calendar.timezone.tooltip':
    '勤務時間帯と祝日はこのタイムゾーンで解釈されます',
  'pages.workflow.calendar.weekdays': '毎週の勤務日',
  'pages.workflow.calendar.weekday.0': '日',
  'pages.workflow.calendar.weekday.1': '月',
  'pages.workflow.calendar.weekday.2': '火',
  'pages.workflow.calendar.weekday.3': '水',
  'pages.workflow.calendar.weekday.4': '木',
  'pages.workflow.calendar.weekday.5': '金',
  'pages.workflow.calendar.weekday.6': '土',
  'pages.workflow.calendar.segments': '毎日の勤務時間帯',
  'pages.workflow.calendar.segments.tooltip':
    '順序どおりに入力し、重複しないようにしてください。最大 6 区間です。ワークフローの「勤務時間で計上」の期限はこれらの時間帯のみを消費します。終了時刻に 23:59 を選ぶと当日 24:00 までを意味します',
  'pages.workflow.calendar.segments.add': '時間帯を追加',
  'pages.workflow.calendar.segments.required':
    '開始と終了の時刻を選択してください',
  'pages.workflow.calendar.segments.order':
    '終了時刻は開始時刻より後にしてください',
  'pages.workflow.calendar.segments.overlap':
    '前の時間帯の終了時刻より前にすることはできません',
  'pages.workflow.calendar.holidays': '祝日・休日',
  'pages.workflow.calendar.holidays.tooltip':
    'これらの日付は平日でも休みになります',
  'pages.workflow.calendar.workdays': '振替出勤日',
  'pages.workflow.calendar.workdays.tooltip':
    'これらの日付は週末でも出勤します',
  'pages.workflow.calendar.days.max': '最大 {max} 日です',
  'pages.workflow.webhook.create': 'エンドポイントを新規作成',
  'pages.workflow.webhook.edit': 'エンドポイントを編集',
  'pages.workflow.webhook.name': '名称',
  'pages.workflow.webhook.url': 'URL',
  'pages.workflow.webhook.url.tooltip':
    'https の URL である必要があります。アカウント・パスワードを含められず、内部ネットワークを指すこともできません',
  'pages.workflow.webhook.url.pattern':
    'https:// で始まる URL を入力してください',
  'pages.workflow.webhook.secret': '署名シークレット',
  'pages.workflow.webhook.secret.tooltip':
    '設定すると毎回の呼び出しに署名（X-Workflow-Signature）が付きます。受信側はこれでリクエストが本システムからのものだと確認できます',
  'pages.workflow.webhook.secret.placeholder': '未入力の場合は署名しません',
  'pages.workflow.webhook.secret.keep':
    '未入力の場合は現在のシークレットを維持します',
  'pages.workflow.webhook.secret.clear':
    '署名シークレットを削除（以降の呼び出しは署名なし）',
  'pages.workflow.webhook.secret.set': '設定済み',
  'pages.workflow.webhook.secret.unset': '未設定',
  'pages.workflow.webhook.status.tooltip':
    '無効にすると、これを利用する自動タスクは失敗し、管理者の対応を待つ状態になります',
  'pages.workflow.webhook.description': '説明',
  'pages.workflow.webhook.delete.title': 'エンドポイントの削除',
  'pages.workflow.webhook.delete.description':
    'エンドポイント「{name}」を削除しますか？公開済みのワークフローから参照されている場合は削除できません。',
  'pages.workflow.delegation.title': '代理設定',
  'pages.workflow.delegation.desc':
    '選択した期間中、新しくあなたへ割り当てられたタスクは代理人が処理します（閲覧は可能です）。すでに手持ちのタスクには影響しません。',
  'pages.workflow.delegation.create': '代理を追加',
  'pages.workflow.delegation.delegate': '代理人',
  'pages.workflow.delegation.period': '有効期間',
  'pages.workflow.delegation.period.extra':
    '最長 1 年です。既存の代理設定と重複できません',
  'pages.workflow.delegation.period.past': '終了時刻は現在より後にしてください',
  'pages.workflow.delegation.reason': '説明',
  'pages.workflow.delegation.state.active': '有効中',
  'pages.workflow.delegation.state.upcoming': '開始前',
  'pages.workflow.delegation.state.ended': '終了',
  'pages.workflow.delegation.delete.title': '代理設定の削除',
  'pages.workflow.delegation.delete.description':
    '削除すると、新しく到着するタスクは代理人へ渡されなくなります。すでに渡されたタスクには影響しません。',
  'pages.workflow.handover.title': 'タスクの引継ぎ',
  'pages.workflow.handover.desc':
    'ある人の未処理のタスクをすべて別の人へ引き継ぎます。退職や異動でよく使われます。',
  'pages.workflow.handover.from': '引継ぎ元',
  'pages.workflow.handover.to': '引継ぎ先',
  'pages.workflow.handover.same': '引継ぎ先は引継ぎ元と別の人物にしてください',
  'pages.workflow.handover.submit': '引継ぎ',
  'pages.workflow.handover.confirm.title': '引き継ぎますか？',
  'pages.workflow.handover.confirm.content':
    '引継ぎ元の未完了タスクはすべて直ちに引継ぎ先へ移ります。この操作はワンステップでは元に戻せません。',
  'pages.workflow.handover.done': '{n} 件のタスクを引き継ぎました',
  'pages.workflow.handover.failed':
    '{n} 件のタスクを引き継ぎました。ただし {failed} 件のワークフローは引き継げず、そのタスクは元の担当者に残っています。ワークフローモニタリングで個別に確認してください',
  'pages.workflow.design.conflict.title':
    '下書きが他の人によって更新されています',
  'pages.workflow.design.conflict.content':
    '編集中に、他の人がこのワークフローの編集内容で上書き保存しています。最新の下書きを読み込む（未保存の変更を破棄）か、自分の編集内容で上書きするかを選べます。',
  'pages.workflow.design.conflict.reload': '最新を読み込む（自分の変更を破棄）',
  'pages.workflow.design.conflict.overwrite': '上書き保存',
  'pages.workflow.design.tooLarge':
    'ワークフローの内容が大きすぎて保存できません：1 つのノードに指定するユーザー / フィールド権限を減らすか、一部のステップをサブプロセスへ分割してください',
  'pages.workflow.design.loadFailed':
    'ワークフローを読み込めませんでした：編集権限がないか、削除されている可能性があります',
  'pages.workflow.design.back': '一覧に戻る',
  'pages.workflow.design.retry': '再試行',
  'pages.workflow.compare.failed': 'このバージョンを読み込めませんでした',
  'pages.workflow.compare.retry': '再試行',
  'pages.workflow.compare.settings': '両バージョンでフロー管理者が異なります',
  'pages.workflow.handover.failedMore':
    '{n} 件のタスクを引き継ぎました。{failed} 件のワークフローは引き継げず、まだ処理されていないワークフローが残っている可能性があります。先にワークフローモニタリングで引き継げなかったワークフローを処理してから、もう一度実行してください',
  'pages.workflow.handover.partial':
    '{n} 件のタスクを引き継ぎました。残りがあるため、もう一度実行してください',

  'pages.workflow.problem.edge': '{name}：{error}',
  'pages.workflow.separator': '、',
};
