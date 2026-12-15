/** エージェントモジュールの文言（Agent 定義 / 実行履歴 / スキル / MCP サーバー / メモリレビュー） */
export default {
  'menu.agent': 'エージェント',
  'menu.agent.definition': 'Agent 定義',
  'menu.agent.run': '実行履歴',
  'menu.agent.skill': 'スキル',
  'menu.agent.mcp': 'MCP サーバー',
  'menu.agent.memory': 'メモリレビュー',
  'permission.agent.agent.create': 'Agent を新規作成',
  'permission.agent.agent.edit': 'Agent の編集',
  'permission.agent.agent.delete': 'Agent の削除',
  'permission.agent.run.start': '実行の開始',
  'permission.agent.run.decide': '書き込み操作の承認',
  'permission.agent.run.cancel': '実行のキャンセル',
  'permission.agent.skill.create': 'スキルを新規作成',
  'permission.agent.skill.edit': 'スキルの編集',
  'permission.agent.skill.delete': 'スキルの削除',
  'permission.agent.mcp.create': 'MCP サーバーの登録',
  'permission.agent.mcp.edit': 'MCP サーバーの編集',
  'permission.agent.mcp.delete': 'MCP サーバーの削除',
  'permission.agent.memory.review': 'メモリのレビュー',
  'permission.agent.memory.delete': 'メモリの削除',

  'enum.agent.mcpAuth.none': 'なし',
  'enum.agent.mcpAuth.bearer': 'Bearer トークン',
  'enum.agent.mcpAuth.header': 'カスタムヘッダー',
  'enum.agent.mcpSync.never': '未同期',
  'enum.agent.mcpSync.ok': '同期済み',
  'enum.agent.mcpSync.changed': '変更あり',
  'enum.agent.mcpSync.failed': '同期失敗',
  'enum.agent.trigger.manual': '手動',
  'enum.agent.trigger.schedule': 'スケジュール',
  'enum.agent.trigger.incident': 'インシデント',
  'enum.agent.writePolicy.propose': '書き込み操作は承認待ちで保留',
  'enum.agent.writePolicy.deny': '読み取り専用',
  'enum.agent.run.pending': 'キュー待ち',
  'enum.agent.run.waiting': '承認待ち',
  'enum.agent.run.succeeded': '完了',
  'enum.agent.run.failed': '失敗',
  'enum.agent.run.cancelled': 'キャンセル済み',
  'enum.agent.memoryScope.user': 'ユーザー',
  'enum.agent.memoryScope.object': 'オブジェクト',
  'enum.agent.memoryScope.agent': 'Agent',
  'enum.agent.memoryStatus.pending': 'レビュー待ち',
  'enum.agent.memoryStatus.active': '有効',
  'enum.agent.memoryStatus.rejected': '却下済み',

  // スキル
  'pages.agent.skill.intro':
    'スキルはアシスタント向けの処置マニュアルです：システムプロンプトには名前と 1 行の説明だけを置き、本文は必要になったときにロードします。「推奨ツール」はどのツールを優先して使うかのヒントであり、権限を拡大することはありません。',
  'pages.agent.skill.search.placeholder': '名前 / タイトル / 説明',
  'pages.agent.skill.column.name': '名前',
  'pages.agent.skill.column.title': 'タイトル',
  'pages.agent.skill.column.description': '説明',
  'pages.agent.skill.column.tools': '推奨ツール',
  'pages.agent.skill.column.version': 'バージョン',
  'pages.agent.skill.create.title': 'スキルを新規作成',
  'pages.agent.skill.edit.title': 'スキルを編集：{name}',
  'pages.agent.skill.form.name.tooltip':
    '小文字の英字で始まり、小文字・数字・アンダースコア・ハイフンのみ、2-64 文字です。作成後は変更できません。',
  'pages.agent.skill.form.name.pattern':
    '小文字の英字で始まり、小文字・数字・アンダースコア・ハイフンのみ、2-64 文字',
  'pages.agent.skill.form.description.tooltip':
    'アシスタントはこの文章からスキルをロードするタイミングを判断します。適用される場面を 1 文で明記してください。',
  'pages.agent.skill.form.body': '本文',
  'pages.agent.skill.form.body.tooltip':
    'Markdown の処置手順です。最大 64KB。アシスタントはロード後に手順どおり実行します。指示だけを書き、クレデンシャルを貼り付けないでください。',
  'pages.agent.skill.form.tools.tooltip':
    'プラットフォームのツール名（例：CmdbCIService_ListCIs）をカンマ区切りで、最大 32 件。ツールカタログに存在するツールである必要があり、MCP ツール名は指定できません。これはどのツールを優先するかのヒントであり、利用できるツールを制限せず、権限も拡大しません。空欄 = ヒントなし。',
  'pages.agent.skill.form.tools.placeholder':
    'CmdbCIService_ListCIs, MonitorAlertService_ListAlerts',
  'pages.agent.skill.disable.title': 'スキル「{name}」を無効化しますか？',
  'pages.agent.skill.disable.description':
    '無効化するとアシスタントはこのスキルを見られなくなります。進行中の会話には影響しません。',
  'pages.agent.skill.delete.title': 'スキル「{name}」を削除しますか？',
  'pages.agent.skill.delete.description':
    'このスキルを参照している Agent 定義はエラーにならず、単にロードできなくなります。',

  // MCP サーバー
  'pages.agent.mcp.intro':
    'リモートの MCP サーバー（Streamable HTTP）を登録します。クレデンシャルは書き込みのみで読み出せません。ツールはデータプレーンが発見し、ここにスナップショットとして登録されます。1 つずつ承認して初めてアシスタントから見え、ツールの説明や入力パラメータが変わると承認は自動的に取り消されます。',
  'pages.agent.mcp.search.placeholder': '名前 / タイトル / アドレス',
  'pages.agent.mcp.column.name': '名前',
  'pages.agent.mcp.column.title': 'タイトル',
  'pages.agent.mcp.column.description': '説明',
  'pages.agent.mcp.column.url': 'アドレス',
  'pages.agent.mcp.column.auth': '認証',
  'pages.agent.mcp.column.tools': 'ツール',
  'pages.agent.mcp.column.sync': '同期',
  'pages.agent.mcp.tools.count': '{approved} / {total} 件承認済み',
  'pages.agent.mcp.action.create': 'サーバーを登録',
  'pages.agent.mcp.action.tools': 'ツール',
  'pages.agent.mcp.action.sync': 'ツールを同期',
  'pages.agent.mcp.action.review': 'レビューを保存',
  'pages.agent.mcp.create.title': 'MCP サーバーを登録',
  'pages.agent.mcp.create.success':
    '登録しました。先にツールを同期して承認してから有効化してください',
  'pages.agent.mcp.edit.title': 'MCP サーバーを編集：{name}',
  'pages.agent.mcp.edit.retarget.title':
    'アドレスまたは認証方式を変更しますか？',
  'pages.agent.mcp.edit.retarget.description':
    'アドレスまたは認証方式が変わると、登録済みのツールスナップショットが新しいサーバーと一致しなくなる可能性があります。保存するとこのサーバーは無効化され、すべてのツール承認が取り消されます。「ツールを同期」をやり直し、1 つずつ承認してから再度有効化してください。それまでの間、どの会話でもこのツールは使えません。',
  'pages.agent.mcp.edit.retarget.success':
    '保存しました。サーバーは無効化され、ツール承認は取り消されています。ツールを再同期して承認してから有効化してください',
  'pages.agent.mcp.form.name.tooltip':
    '小文字の英字で始まり、小文字・数字・アンダースコア・ハイフンのみ、2-32 文字です。モデルに見えるツール名のプレフィックスになり、作成後は変更できません。',
  'pages.agent.mcp.form.name.pattern':
    '小文字の英字で始まり、小文字・数字・アンダースコア・ハイフンのみ、2-32 文字',
  'pages.agent.mcp.form.url.tooltip':
    'http / https のアドレスです（内部アドレスはアウトバウンドポリシーに従って許可されます）。ローカルの stdio プロセスはサポートされません。',
  'pages.agent.mcp.form.authHeader': 'ヘッダー名',
  'pages.agent.mcp.form.credential': 'クレデンシャル',
  'pages.agent.mcp.form.credential.keep': '空欄で既存のクレデンシャルを維持',
  'pages.agent.mcp.form.roles': '利用可能なロール',
  'pages.agent.mcp.form.roles.tooltip':
    'これらのロールを持つユーザー（とその Agent のマシンアカウント）だけがこのサーバーのツールを利用できます。空欄は全員を意味します。',
  'pages.agent.mcp.form.roles.placeholder': '空欄で無制限',
  'pages.agent.mcp.disable.title': 'MCP サーバー「{name}」を無効化しますか？',
  'pages.agent.mcp.disable.description':
    '無効化すると、すべての会話から直ちにツールが見えなくなります。',
  'pages.agent.mcp.delete.title': 'MCP サーバー「{name}」を削除しますか？',
  'pages.agent.mcp.delete.description':
    'ツールスナップショットと承認記録も一緒に削除されます。',
  'pages.agent.mcp.sync.success':
    'ツールスナップショットを同期しました。1 つずつレビューしてください',
  'pages.agent.mcp.tools.title': 'ツールレビュー：{name}',
  'pages.agent.mcp.tools.intro':
    'まず「ツールを同期」でサーバーが宣言するツールを取得し、次に「承認」を 1 つずつチェックします。「読み取り専用」と表示されていないツールはすべて書き込み操作として扱われます：チャットではユーザーの確認が必要で、自律実行では人が承認するまで保留されます。',
  'pages.agent.mcp.tools.empty':
    'ツールスナップショットがまだありません。先に同期してください',
  'pages.agent.mcp.tool.name': 'ツール',
  'pages.agent.mcp.tool.description': '説明',
  'pages.agent.mcp.tool.hint': 'サーバー宣言',
  'pages.agent.mcp.tool.hint.readOnly': '読み取り専用',
  'pages.agent.mcp.tool.hint.write': '書き込みあり',
  'pages.agent.mcp.tool.readOnly': '読み取り専用として扱う',
  'pages.agent.mcp.tool.approved': '承認',
  'pages.agent.mcp.tool.changed': '変更',
  'pages.agent.mcp.tool.changed.yes': '変更あり',

  // Agent 定義
  'pages.agent.definition.intro':
    'Agent はマシンアカウントとして自律実行され、権限はそのアカウントのロールに由来します。ここでのツール / スキル / MCP の許可リストは権限を狭めることしかできません。書き込み操作はデフォルトで承認待ちとなり、ジョブ実行は必ず承認を経ます。',
  'pages.agent.definition.search.placeholder': '名前 / タイトル',
  'pages.agent.definition.column.name': '名前',
  'pages.agent.definition.column.title': 'タイトル',
  'pages.agent.definition.column.user': 'マシンアカウント',
  'pages.agent.definition.column.writePolicy': '書き込みポリシー',
  'pages.agent.definition.column.scope': 'スコープ',
  'pages.agent.definition.scope.tools': 'ツール {n}',
  'pages.agent.definition.scope.skills': 'スキル {n}',
  'pages.agent.definition.scope.allSkills': 'すべてのスキル',
  'pages.agent.definition.scope.mcp': 'MCP {n}',
  'pages.agent.definition.action.triggers': 'トリガー',
  'pages.agent.definition.action.start': '実行を開始',
  'pages.agent.definition.create.title': 'Agent を新規作成',
  'pages.agent.definition.create.success':
    '作成しました。現在は無効状態です。設定を確認して「有効化」を押し、その後トリガーを設定するか手動で実行を開始してください',
  'pages.agent.definition.edit.title': 'Agent を編集：{name}',
  'pages.agent.definition.form.name.tooltip':
    '小文字の英字で始まり、小文字・数字・アンダースコア・ハイフンのみ、2-64 文字です。作成後は変更できません。',
  'pages.agent.definition.form.name.pattern':
    '小文字の英字で始まり、小文字・数字・アンダースコア・ハイフンのみ、2-64 文字',
  'pages.agent.definition.form.description': '説明',
  'pages.agent.definition.form.user.tooltip':
    '実行時の身分です。有効な非管理者ユーザーである必要があります。専用のマシンアカウントを作成し、最小限のロールだけを付与することを推奨します。他の人のアカウントを紐付けられるのはスーパー管理者だけで、それ以外の操作者は自分のアカウントのみ紐付けられます。',
  'pages.agent.definition.form.user.selfOnly':
    'あなたはスーパー管理者ではないため、自分のアカウントのみ選択できます（Agent はあなたの権限で実行されます）。専用のマシンアカウントを紐付けるには、スーパー管理者に連絡してください。',
  'pages.agent.definition.form.user.placeholder': 'ユーザー名 / 氏名を検索',
  'pages.agent.definition.form.instructions': '指示',
  'pages.agent.definition.form.instructions.tooltip':
    'システムプロンプトに追加する役割と境界の説明です。最大 16KB。',
  'pages.agent.definition.form.tools': 'ツール許可リスト',
  'pages.agent.definition.form.tools.tooltip':
    'プラットフォームまたは MCP のツール名をカンマ区切りで指定します。空欄はマシンアカウントの権限内のすべてのツールを意味します。',
  'pages.agent.definition.form.restrictSkills': 'スキルを限定',
  'pages.agent.definition.form.restrictSkills.tooltip':
    'オフの場合は有効なすべてのスキルをロードできます。オンにすると、以下に列挙したスキルのみロードできます。',
  'pages.agent.definition.form.skills': 'スキル名',
  'pages.agent.definition.form.mcp': 'MCP サーバー',
  'pages.agent.definition.form.mcp.tooltip':
    '利用を許可する MCP サーバー名をカンマ区切りで指定します。空欄は MCP を利用しないことを意味します。',
  'pages.agent.definition.form.writePolicy.tooltip':
    '「書き込み操作は承認待ちで保留」：書き込みツールに遭遇すると実行が一時停止し、誰かが承認すると再開します。「読み取り専用」：書き込みツールをすべて非表示にします。',
  'pages.agent.definition.form.maxSteps': '最大ステップ数',
  'pages.agent.definition.form.timeout': 'タイムアウト（秒）',
  'pages.agent.definition.form.budget': '1 日あたりのトークン予算',
  'pages.agent.definition.form.budget.tooltip':
    '0 は無制限を意味します。超過した後はその日の実行が即座に失敗します。',
  'pages.agent.definition.disable.title': 'Agent「{name}」を無効化しますか？',
  'pages.agent.definition.disable.description':
    '無効化すると即座に排出されます：キュー待ちと保留中の実行はすべてキャンセルされ、トリガーは実行を発生させなくなります。',
  'pages.agent.definition.delete.title': 'Agent「{name}」を削除しますか？',
  'pages.agent.definition.delete.description':
    'トリガーも一緒に削除されます。実行履歴は保持されます。',
  'pages.agent.definition.start.title': '実行を開始：{name}',
  'pages.agent.definition.start.success':
    'キューに投入しました。「実行履歴」で確認できます',
  'pages.agent.definition.start.prompt': 'タスク',
  'pages.agent.definition.start.prompt.tooltip':
    '空欄の場合は手動トリガーのプロンプトを使用します。手動トリガーがない場合は必須です。',

  // トリガー
  'pages.agent.trigger.title': 'トリガー：{name}',
  'pages.agent.trigger.intro':
    "スケジュールトリガーの最短間隔は 5 分です。インシデントトリガーはインシデント発生時に実行を作成し、プロンプトでは '{{.Title}}' / '{{.Severity}}' / '{{.Number}}' などのフィールドが使えます。アラート / チケットトリガーは新しいアラートやチケットがあったときに実行を作成します（1 クールダウンにつき最大 1 回、有効化後の新しいイベントのみが対象）。",
  'pages.agent.trigger.action.create': 'トリガーを新規作成',
  'pages.agent.trigger.edit.title': 'トリガーを編集：{name}',
  'pages.agent.trigger.delete.title': 'トリガー「{name}」を削除しますか？',
  'pages.agent.trigger.form.name': '名前',
  'pages.agent.trigger.form.kind': '種類',
  'pages.agent.trigger.form.prompt': 'プロンプト',
  'pages.agent.trigger.form.prompt.tooltip': '毎回の実行のタスク説明です。',
  'pages.agent.trigger.form.prompt.incident':
    "Go テンプレート。'{{.ID}}' '{{.Number}}' '{{.Title}}' '{{.Severity}}' '{{.BusinessID}}' '{{.URL}}' を参照できます。",
  'pages.agent.trigger.form.cron': 'Cron',
  'pages.agent.trigger.form.cron.tooltip':
    '標準の 5 フィールド cron です。最短間隔は 5 分です。',
  'pages.agent.trigger.form.timezone': 'タイムゾーン',
  'pages.agent.trigger.form.timezone.tooltip':
    'IANA のタイムゾーン名（例：Asia/Shanghai）。cron はこのタイムゾーンで解釈され、複数インスタンスで一致します。',
  'pages.agent.trigger.form.severities': 'インシデント重要度',
  'pages.agent.trigger.form.severities.placeholder': '空欄ですべての等級',
  'pages.agent.trigger.form.cooldown': 'クールダウン（秒）',
  'pages.agent.trigger.form.cooldown.tooltip':
    '同じトリガーの 2 回の実行の間の最短間隔です。インシデントの嵐を防ぎます。',
  'pages.agent.trigger.form.businessIds': 'ビジネス範囲',
  'pages.agent.trigger.form.businessIds.tooltip':
    'インシデントが属するビジネス ID をカンマ区切りで指定します。空欄はすべてを意味します。',
  'pages.agent.trigger.column.detail': '詳細',
  'pages.agent.trigger.allSeverities': 'すべての等級',

  // 実行
  'pages.agent.run.intro':
    '自律実行はデータプレーンで実行されます。ここではキューと結果を確認できます。「承認待ち」の実行は詳細を開くと、保留中の書き込み操作を承認または拒否できます。',
  'pages.agent.run.column.agent': 'Agent',
  'pages.agent.run.column.kind': 'トリガー',
  'pages.agent.run.column.prompt': 'タスク',
  'pages.agent.run.column.result': '結果',
  'pages.agent.run.column.finishTime': '終了時刻',
  'pages.agent.run.column.usage': '使用量',
  'pages.agent.run.column.attempts': '試行回数',
  'pages.agent.run.column.error': 'エラー',
  'pages.agent.run.usage':
    '{steps} ステップ · 入力 {prompt} / 出力 {completion} token',
  'pages.agent.run.running': '実行中',
  'pages.agent.run.action.cancel': 'キャンセル',
  'pages.agent.run.cancel.title': 'この実行をキャンセルしますか？',
  'pages.agent.run.cancel.description':
    'キュー待ちのものは即座に無効化されます。実行中のものは次のステップで停止します。',
  'pages.agent.run.cancel.success': 'キャンセルしました',
  'pages.agent.run.detail.title': '実行詳細：{name}',
  'pages.agent.run.pending.title': '保留中の書き込み操作：{tool}',
  'pages.agent.run.decide.approve': '承認して実行',
  'pages.agent.run.decide.reject': '拒否',
  'pages.agent.run.decide.approved': '承認しました。実行を続行します',
  'pages.agent.run.decide.rejected': '拒否しました。実行を続行します',
  'pages.agent.run.messages.empty': 'まだ会話メッセージはありません',
  'pages.agent.run.messages.user': 'タスク',
  'pages.agent.run.messages.assistant': 'アシスタント',
  'pages.agent.run.tool.write': '書き込み',

  // メモリ
  'pages.agent.memory.intro':
    'アシスタントが会話をまたいで覚えている事実です。チャットではユーザーが確認すると直ちに有効になります。自律実行が書き込んだものはまず「レビュー待ち」となり、承認後に以降の会話から読み取れます。',
  'pages.agent.memory.column.scope': 'スコープ',
  'pages.agent.memory.column.scopeKey': 'スコープキー',
  'pages.agent.memory.search.scopeKey':
    'ユーザー ID / オブジェクトキー / Agent ID',
  'pages.agent.memory.column.content': '内容',
  'pages.agent.memory.column.source': 'ソース',
  'pages.agent.memory.column.reviewer': 'レビュー者',
  'pages.agent.memory.action.approve': '承認',
  'pages.agent.memory.action.reject': '却下',
  'pages.agent.memory.approve.success': '有効になりました',
  'pages.agent.memory.reject.title': 'このメモリを却下しますか？',
  'pages.agent.memory.reject.success': '却下しました',
  'menu.agent.insight': 'エージェントインサイト',
  'permission.agent.skill.distill': '実行からスキルを蒸留',
  'pages.agent.skill.column.source': 'ソース',
  'pages.agent.skill.source.manual': '手作業',
  'pages.agent.skill.source.distilled': '蒸留',
  'pages.agent.skill.form.modules': 'プリロードモジュール',
  'pages.agent.skill.form.modules.tooltip':
    'スキルのロード時にこれらのツールモジュール（cmdb、monitor など）も一緒にロードし、load_tools を 1 回節約します。',
  'pages.agent.skill.form.outputSchema': '結論スキーマ',
  'pages.agent.skill.form.outputSchema.tooltip':
    'JSON Schema です。自律実行がこのスキルをロードした場合、最終結論はこのスキーマに適合する JSON である必要があります。検証を通過した結論は構造化されて実行記録に保存されます。空欄は自由文を意味します。',
  'pages.agent.skill.form.outputSchema.tooLarge':
    '結論スキーマは 16 KiB を超えられません（UTF-8 のバイト数で数え、漢字 1 文字は 3 バイト）',
  'pages.agent.run.column.resultJson': '構造化結論',
  'pages.agent.run.action.distill': 'スキルへ蒸留',
  'pages.agent.run.action.exportEval': '評価ケースとしてエクスポート',
  'pages.agent.run.action.exportEval.source': 'エージェント実行',
  'pages.agent.run.distill.success':
    'スキルのドラフト {name} を生成しました（無効状態）。「スキル」ページでレビューしてから有効化してください',
  'pages.agent.run.decide.note.placeholder':
    'メモまたは追加の指示（任意）：ユーザーメッセージとして会話に入り、モデルはこれに基づいて続行します',
  'pages.agent.insight.tools.hint':
    '失敗が多い、または失敗直後のリトライが多いツールは、説明が不明瞭なことが多いため、優先的に書き直してください。',
  'pages.agent.insight.days': '集計期間',
  'pages.agent.insight.tools.title': 'ツール呼び出し',
  'pages.agent.insight.turns.title': 'ターン',
  'pages.agent.insight.models.title': 'モデル使用量',
  'pages.agent.insight.col.tool': 'ツール',
  'pages.agent.insight.col.calls': '呼び出し',
  'pages.agent.insight.col.succeeded': '成功',
  'pages.agent.insight.col.failed': '失敗',
  'pages.agent.insight.col.denied': '権限なし',
  'pages.agent.insight.col.rejected': '拒否済み',
  'pages.agent.insight.col.retry': '失敗後リトライ',
  'pages.agent.insight.col.avgMs': '平均所要時間（ミリ秒）',
  'pages.agent.insight.col.kind': '種類',
  'pages.agent.insight.col.turns': 'ターン',
  'pages.agent.insight.col.completed': '完了',
  'pages.agent.insight.col.awaiting': '確認待ち',
  'pages.agent.insight.col.awaiting.tip':
    '「ユーザーの書き込み操作確認待ち」で止まったターン数です：アシスタントが書き込み操作を提案し、このターンはそこで終わり、ユーザーの確認または拒否を待ちます。',
  'pages.agent.insight.col.cancelled': 'キャンセル',
  'pages.agent.insight.col.steps': 'ステップ数',
  'pages.agent.insight.col.tokens': 'token（入力 / 出力）',
  'pages.agent.insight.col.feedback': 'フィードバック（高評価 / 低評価）',
  'pages.agent.insight.col.compacted': '圧縮',
  'pages.agent.insight.col.compacted.tip':
    '会話が長くなり、古い履歴を要約に圧縮したターン数です。数が多い場合は会話が全般的に長いことを示します。',
  'pages.agent.insight.col.model': 'モデル',
  'enum.agent.turnKind.chat': '対話',
  'enum.agent.turnKind.confirm': '確認',
  'enum.agent.turnKind.agent': '自律実行',
  'enum.agent.turnKind.subagent': 'サブエージェント',
  'pages.agent.memory.delete.title': 'このメモリを削除しますか？',
  // 自律ループ：自動承認、結論検証、実行通知、アラート / チケットトリガー
  'enum.agent.trigger.alert': 'アラート',
  'enum.agent.trigger.ticket': 'チケット',
  'enum.agent.verify.verified': '検証済み',
  'enum.agent.verify.unverified': '裏付けの取れない記述あり',
  'enum.agent.verify.skipped': '検証できず',
  'enum.agent.toolStatus.pending': '承認待ち',
  'enum.agent.toolStatus.approved': '承認済み、実行中',
  'enum.agent.toolStatus.rejected': '拒否済み',
  'enum.agent.toolStatus.denied': '権限なし',
  'enum.agent.toolStatus.succeeded': '成功',
  'enum.agent.toolStatus.failed': '失敗',
  'enum.agent.toolStatus.cancelled': 'キャンセル済み',
  'pages.agent.definition.scope.auto': '自動承認 {n}',
  'pages.agent.definition.form.autoTools': '自動承認する書き込み操作',
  'pages.agent.definition.form.autoTools.tooltip':
    '自律実行では、これらの書き込み操作は人の承認を待たずに直接実行され、記録が残ります。選択できるのはプラットフォームが指定した低リスクの追加的操作のみです（アラートの確認 / コメント、インシデントのコメントと処置提案、チケット作成とコメントなど）。クローズ、承認、削除、一括系の操作は対象外です。外部データ（MCP）を読んだ実行には適用されず、引き続き必ず人の承認を待ちます。',
  'pages.agent.definition.form.autoTools.extra':
    '選択したツールは上のツール許可リストにも記載されている必要があります。1 回の実行で自動承認できるのは最大 10 回です。',
  'pages.agent.definition.form.autoTools.placeholder':
    '未選択 = すべての書き込み操作が人の承認待ち',
  'pages.agent.definition.form.notifyUsers': '通知先',
  'pages.agent.definition.form.notifyUsers.tooltip':
    '実行が下でチェックした状態に達したとき、これらの人に通知します。手動で開始した実行では、開始者にも別途通知します。未選択の場合は通知ルールのサブスクリプション解決に委ねられます。',
  'pages.agent.definition.form.notifyUsers.placeholder':
    'ユーザーを検索、最大 20 人',
  'pages.agent.definition.form.notifyEvents': '通知のタイミング',
  'pages.agent.definition.notifyEvent.waiting': '書き込み操作が承認待ち',
  'pages.agent.definition.notifyEvent.failed': '実行失敗',
  'pages.agent.definition.notifyEvent.succeeded': '実行成功',
  'pages.agent.trigger.form.prompt.feed':
    "Go テンプレート。'{{.ID}}' '{{.Title}}' '{{.Severity}}' '{{.Time}}'、および '{{index .Fields \"名前\"}}' を参照できます：アラートには rule_name / severity_label / datasource_name と各イベントラベル（instance など）、チケットには number / template_name / category_name があります。",
  'pages.agent.trigger.form.alertSeverities': 'アラート重要度',
  'pages.agent.trigger.form.ticketPriorities': 'チケット優先度',
  'pages.agent.trigger.alertSeverity.1': '情報',
  'pages.agent.trigger.alertSeverity.2': '警告',
  'pages.agent.trigger.alertSeverity.3': '重大',
  'pages.agent.trigger.alertSeverity.4': '致命的',
  'pages.agent.trigger.ticketPriority': '優先度 {n}',
  'pages.agent.trigger.form.cooldown.feed':
    '2 回のトリガーの最小間隔です。最低 60 秒。クールダウン期間中に来たイベントは実行を起こしません（アラートの嵐でキューが埋まるのを防ぎます）。',
  'pages.agent.trigger.cooldownText': 'クールダウン {n} 秒',
  'pages.agent.run.tool.auto': '自動承認',
  'pages.agent.run.column.verify': '結論検証',
  // 継続性：フォローアップ、Agent リレー、結論の書き戻し、モデル効果、評価候補
  'enum.agent.trigger.agent': '上流 Agent',
  'enum.agent.trigger.followup': 'フォローアップ',
  'enum.agent.followup.pending': 'トリガー待ち',
  'enum.agent.followup.fired': 'トリガー済み',
  'enum.agent.followup.cancelled': 'キャンセル済み',
  'enum.agent.followup.expired': '期限切れ',
  'pages.agent.definition.form.maxFollowups': '最大フォローアップ回数',
  'pages.agent.definition.form.maxFollowups.tooltip':
    'Agent は実行終了前に「しばらく経ってから再確認」を登録でき、期日が来ると前回の結論を添えて自動でもう一度実行します。これは 1 件の事柄を最大何回フォローアップできるかです（0 = 許可しない、最大 10 回）。最後の回では必ず最終結論を出す必要があります。各フォローアップの間隔は 10 分から 7 日で、フォローアップチェーン全体で最長 14 日です。',
  'pages.agent.definition.form.strongSteps': '強モデルのステップ数',
  'pages.agent.definition.form.strongSteps.tooltip':
    '1 回の実行で強モデルに切り替えられる最大ステップ数です（実行が苦しいときは自動的にエスカレーションします）。0 = プラットフォーム設定に従う、-1 = エスカレーションしない。',
  'pages.agent.definition.form.postResult': '結論の書き戻し先',
  'pages.agent.definition.form.postResult.tooltip':
    '実行が成功した後、結論を対象のオブジェクトに書き込みます：現在サポートしているのはインシデントです（検証結果と実行へのリンクを含む、タイムライン上のプラットフォームによる説明 1 件）。',
  'pages.agent.trigger.form.sourceAgent': '上流 Agent',
  'pages.agent.trigger.form.sourceAgent.tooltip':
    '上流 Agent の実行が成功し、結論が下の条件を満たすときにこの Agent を起動します。上流の結論は背景資料として引き継がれます。リレーは最大 2 層で、ループを作ることはできません。',
  'pages.agent.trigger.form.match': '結論の条件',
  'pages.agent.trigger.form.match.tooltip':
    '1 行に 1 件の「フィールド=値」で、上流の構造化結論の最上位フィールドと等値比較を行い、すべて満たすときのみ起動します。空欄 = 上流が成功するたびに起動。',
  'pages.agent.trigger.form.requireVerified': '検証済みの結論のみ受け入れる',
  'pages.agent.trigger.form.requireVerified.tooltip':
    '上流の結論が検証を通過していない（ツールデータに出所の見つからない記述がある、または検証されていない）場合は起動しません。',
  'pages.agent.trigger.sourceText': '上流：{name}',
  'pages.agent.run.column.lineage': '来歴',
  'pages.agent.run.lineage.followup': 'フォローアップ第 {n} 回',
  'pages.agent.run.lineage.chain': 'リレー第 {n} 層',
  'pages.agent.run.lineage.posted': '結論をオブジェクトに書き戻し済み',
  'pages.agent.run.lineage.source': '前回の実行を表示',
  'pages.agent.followup.title': 'フォローアップ',
  'pages.agent.followup.intro':
    'Agent が実行終了前に登録した再確認で、期日が来ると自動的にもう一度実行されます。Agent が無効化されている、元の実行が成功していない、回数上限を超えている、または 1 日を超えて遅れている場合は起動しません。',
  'pages.agent.followup.column.note': '期日に確認すること',
  'pages.agent.followup.column.seq': '回数',
  'pages.agent.followup.column.due': '期日時刻',
  'pages.agent.followup.action.run': '実行を表示',
  'pages.agent.followup.cancel.title':
    'このフォローアップをキャンセルしますか？',
  'pages.agent.insight.col.successRate': '完了率',
  'pages.agent.insight.col.avgSteps': '平均ステップ数',
  'pages.agent.insight.col.toolFailRate': 'ツール失敗率',
  'pages.agent.insight.col.escalated': 'エスカレーション',
  'pages.agent.insight.col.escalated.tip':
    '少なくとも 1 ステップで強モデルに切り替わったターン数です（実行が苦しいときは自動的にエスカレーション）。エスカレーションしたターンは強モデルの行に計上されます。',
  'pages.agent.insight.col.fallback': 'フォールバック',
  'pages.agent.insight.col.fallback.tip':
    '選択したモデルのエンドポイントが利用できない（サーキットブレーク、ネットワークエラー、5xx またはレート制限）ため、少なくとも 1 ステップでフォールバックエンドポイントに切り替わったターン数です。',
  'pages.agent.insight.col.guardBlocks': 'ガードブロック',
  'pages.agent.insight.col.guardBlocks.tip':
    '実行前にブロックされたツール呼び出しの回数です：入力パラメータがツールのパラメータ定義に合わない、または同じ呼び出しを重複して発行した場合です。',
  'pages.agent.insight.col.verify': '検証（合格 / 不合格）',
  'pages.agent.insight.col.reasons': '選定理由',
  'pages.agent.insight.col.who': 'Agent / ユーザー',
  'pages.agent.insight.col.note': 'フィードバックメモ',
  'pages.agent.insight.action.openRun': '実行を開く',
  'pages.agent.insight.candidates.title': '評価候補',
  'pages.agent.insight.candidates.hint':
    '評価ケースに加える価値のあるターンです。自律実行は実行詳細から、対話は本人が対話内からエクスポートします',
  'pages.agent.insight.reason.feedback_down': 'ユーザーが役に立たないと評価',
  'pages.agent.insight.reason.write_rejected': '書き込み操作が拒否された',
  'pages.agent.insight.reason.unverified': '結論の検証未合格',
  'pages.agent.insight.reason.failed': '実行失敗',
};
