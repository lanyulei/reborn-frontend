export default {
  'pages.monitor.rule.section.ci': 'リソース関連付け（CMDB）',
  'pages.monitor.rule.section.ci.summary':
    '関連付け方法、エンリッチラベル、特定リソースのみ有効、トポロジー抑制、リソース責任者への通知',
  'pages.monitor.rule.section.process': 'イベント処理',
  'pages.monitor.rule.section.process.summary': 'ラベル書き換え、条件破棄',
  'pages.monitor.rule.section.actions': 'イベントアクション',
  'pages.monitor.rule.section.actions.summary':
    '自動チケット化、ワークフロー起動、AI サマリー',
  'pages.monitor.rule.fold.configured': '設定済み',
  'pages.monitor.rule.fold.default': 'デフォルト',
  'pages.monitor.rule.options.failed':
    'チケットテンプレート、ワークフロー、CMDB の候補の読み込みに失敗しました（権限がない可能性があります）。選択済みの項目は保持されます。後でもう一度お試しいただくか、管理者に連絡してください',
  'pages.monitor.rule.form.simulate': 'シミュレーション',
  'pages.monitor.rule.form.effectiveMode': '有効方式',
  'pages.monitor.rule.form.effectiveMode.windows': '時間帯で指定',
  'pages.monitor.rule.form.effectiveMode.work_time': '勤務時間のみ',
  'pages.monitor.rule.form.effectiveMode.off_time': '勤務時間外のみ',
  'pages.monitor.rule.form.effectiveMode.calendarHint':
    'ワークフロー中心の勤務カレンダーで判定します。カレンダー未設定の場合は常に有効です',
  'pages.monitor.rule.form.escalation': 'エスカレーションポリシー',
  'pages.monitor.rule.form.escalation.tooltip':
    'アラートが未確認・未回復のまま続くと、段階的により多くの人に通知します。空欄ならエスカレーションしません。グローバルポリシーと所属グループ（上位を含む）のポリシーから選べます',
  'pages.monitor.rule.form.escalation.placeholder': 'エスカレーションなし',
  'pages.monitor.rule.form.escalation.needGroup':
    '先にルールグループを選択してください',
  'pages.monitor.rule.form.escalation.global': 'グローバル',
  'pages.monitor.rule.form.escalation.option': '{levels} レベル · {mode}',
  'pages.monitor.rule.form.escalation.failed':
    'エスカレーションポリシーの候補の読み込みに失敗しました（権限がない可能性があります）。選択済みの項目は保持されます。後でもう一度お試しいただくか、管理者に連絡してください',
  'pages.monitor.rule.form.escalation.cleared':
    '選択したルールグループは以前のエスカレーションポリシーを参照できないため、クリアしました。選択し直してください',
  'pages.monitor.rule.ci.mode': '関連付け方法',
  'pages.monitor.rule.ci.mode.default': 'グローバル既定',
  'pages.monitor.rule.ci.mode.custom': 'カスタム',
  'pages.monitor.rule.ci.mode.off': '関連付けない',
  'pages.monitor.rule.ci.mode.default.hint':
    'ident ラベルでリソース名を、次に instance ラベルでリソース IP を照合します。複数が一致する場合は関連付けません',
  'pages.monitor.rule.ci.mode.custom.hint':
    '指定したイベントラベルでリソースを検索します。複数が一致する場合は関連付けません',
  'pages.monitor.rule.ci.mode.tooltip':
    'ラベル値が host:port 形式のときはポートを除いて照合します。大文字小文字は区別しません',
  'pages.monitor.rule.ci.mode.off.hint':
    'リソースを関連付けない場合、ラベルのエンリッチ、メンテナンス中の自動ミュート、トポロジー抑制、リソース責任者への通知はいずれも無効になります',
  'pages.monitor.rule.ci.mode.off.scope':
    '「特定リソースのみ有効」が有効なため、リソースを関連付けないとこのルールはイベントを生成しません',
  'pages.monitor.rule.ci.label': 'イベントラベル',
  'pages.monitor.rule.ci.label.tooltip':
    'どのイベントラベルの値でリソースを探すか',
  'pages.monitor.rule.ci.label.rule':
    '英字またはアンダースコアで始まり、英数字とアンダースコアのみ使用できます',
  'pages.monitor.rule.ci.by': '照合するリソースの',
  'pages.monitor.rule.ci.by.name': 'リソース名',
  'pages.monitor.rule.ci.by.attr': '属性',
  'pages.monitor.rule.ci.attr': '属性名',
  'pages.monitor.rule.ci.attr.tooltip':
    'デプロイ時に登録された関連付け可能な属性のみ選択できます。空欄は ip です',
  'pages.monitor.rule.ci.attr.placeholder': 'ip（既定）',
  'pages.monitor.rule.ci.models': 'モデルを限定',
  'pages.monitor.rule.ci.models.hint':
    'これらのモデルのリソースのみ検索します。最大 20 件。空欄は無制限です',
  'pages.monitor.rule.ci.enrichTags': 'エンリッチラベル',
  'pages.monitor.rule.ci.enrichTags.hint':
    'リソースがこのラベルを持つ場合、イベントに ci_tag_<タグ>="true" を追加します。最大 10 件',
  'pages.monitor.rule.ci.enrichTags.tooltip':
    'リソースの環境・責任者・モデルは常に ci_env / ci_owner / ci_model としてイベントラベルに書き込まれるため、ここに入力する必要はありません',
  'pages.monitor.rule.ci.tags.placeholder': 'リソースのタグを入力して Enter',
  'pages.monitor.rule.ci.items.rule':
    '最大 {max} 件。各項目は空にできず、{bytes} バイトを超えられません',
  'pages.monitor.rule.ci.scope': '特定リソースのみ有効',
  'pages.monitor.rule.ci.scope.hint':
    '有効にすると、条件に一致するリソースに関連付けられたイベントのみ残し、それ以外は破棄します',
  'pages.monitor.rule.ci.scope.models': 'リソースモデル',
  'pages.monitor.rule.ci.scope.envs': 'リソース環境',
  'pages.monitor.rule.ci.scope.tags': 'リソースタグ',
  'pages.monitor.rule.ci.scope.tags.tooltip':
    'リソースがこれらのタグのいずれかを持っていればよい',
  'pages.monitor.rule.ci.topology': 'トポロジー抑制',
  'pages.monitor.rule.ci.topology.hint':
    '関連付けたリソースの上流（ホスト、上流スイッチなど）がアラート中の間は通知しません',
  'pages.monitor.rule.ci.owner': 'リソース責任者への通知',
  'pages.monitor.rule.ci.owner.hint':
    '関連付けたリソースの責任者を通知先に追加します（有効なユーザーである必要があります）',
  'pages.monitor.rule.relabel': 'ラベル書き換え',
  'pages.monitor.rule.relabel.tooltip':
    'アクションの意味は Prometheus relabel_config と同じです。正規表現は RE2 構文で全体にマッチします',
  'pages.monitor.rule.relabel.hint':
    '最大 10 ステップ、順に実行されます。この時点ではまだ ci_ で始まるラベルは存在しません',
  'pages.monitor.rule.relabel.refire':
    '書き換えステップを変更すると、このルールのアクティブアラートはいったん回復し、新しいラベルで再発生します',
  'pages.monitor.rule.relabel.add': '書き換えステップを追加',
  'pages.monitor.rule.relabel.moveUp': '上へ',
  'pages.monitor.rule.relabel.moveDown': '下へ',
  'pages.monitor.rule.relabel.action': 'アクション',
  'pages.monitor.rule.relabel.action.replace':
    'ソースラベルの値を連結して正規表現にマッチさせ、置換内容をターゲットラベルに書き込みます（結果が空の場合はそのラベルを削除）',
  'pages.monitor.rule.relabel.action.labelmap':
    '名前が正規表現にマッチするラベルを、置換内容で作った新しい名前でコピーします',
  'pages.monitor.rule.relabel.action.labeldrop':
    '名前が正規表現にマッチするラベルを削除します',
  'pages.monitor.rule.relabel.action.labelkeep':
    '名前が正規表現にマッチするラベルのみ残します',
  'pages.monitor.rule.relabel.field.sourceLabels':
    'ソースラベル（最大 5 件。空欄なら定数を書き込みます）',
  'pages.monitor.rule.relabel.field.sourceLabels.placeholder':
    'ラベル名を入力して Enter',
  'pages.monitor.rule.relabel.field.separator': '区切り文字（空欄は ;）',
  'pages.monitor.rule.relabel.field.regex': '正規表現',
  'pages.monitor.rule.relabel.field.targetLabel': 'ターゲットラベル',
  'pages.monitor.rule.relabel.field.replacement': '置換内容（空欄は $1）',
  'pages.monitor.rule.relabel.error.action':
    'ステップ {n}：アクションを選択してください',
  'pages.monitor.rule.relabel.error.source':
    'ステップ {n}：ソースラベルは最大 5 件、それぞれ有効なラベル名である必要があります',
  'pages.monitor.rule.relabel.error.targetRequired':
    'ステップ {n}：ターゲットラベルを入力してください',
  'pages.monitor.rule.relabel.error.targetInvalid':
    'ステップ {n}：ターゲットラベルは有効なラベル名で、__ で始まってはいけません',
  'pages.monitor.rule.relabel.error.regexRequired':
    'ステップ {n}：正規表現を入力してください',
  'pages.monitor.rule.relabel.error.regexInvalid':
    'ステップ {n}：正規表現が不正です',
  'pages.monitor.rule.relabel.error.tooLong':
    'ステップ {n}：正規表現・区切り文字・置換内容はそれぞれ 256 バイトを超えられません',
  'pages.monitor.rule.dropExpr': '条件破棄',
  'pages.monitor.rule.dropExpr.hint':
    'テンプレートの描画結果が true のときイベントを破棄します。$labels、$value が使えます',
  'pages.monitor.rule.dropExpr.tooltip':
    '構文はアノテーションと同じです。リソース関連付けの後に実行されるため、ci_ で始まるラベルを読めます。描画エラー時は破棄しません',
  'pages.monitor.rule.dropExpr.rule': '{max} バイトを超えられません',
  'pages.monitor.rule.action.ticket': '自動チケット化',
  'pages.monitor.rule.action.ticket.hint':
    '発生時に自動でチケットを作成します。イベントごとに 1 枚です。アラート回復時にチケットへ記録を追記します',
  'pages.monitor.rule.action.ticket.template': 'チケットテンプレート',
  'pages.monitor.rule.action.ticket.agent': '代理起票ユーザー',
  'pages.monitor.rule.action.ticket.agent.tooltip':
    'チケットはこのユーザー名義で作成され、起票可否とリソースへの関連付け可否はこのユーザーの権限で判定されます。有効なユーザーである必要があります',
  'pages.monitor.rule.action.workflow': 'ワークフロー起動',
  'pages.monitor.rule.action.workflow.hint':
    '発生時にイベントごとに 1 つのワークフローを開始します。イベントの内容がワークフロー変数になります',
  'pages.monitor.rule.action.workflow.tooltip': 'ワークフロー変数：{variables}',
  'pages.monitor.rule.action.workflow.definition': 'ワークフロー',
  'pages.monitor.rule.action.workflow.definition.tooltip':
    '公開済みのバージョンが必要です',
  'pages.monitor.rule.action.workflow.agent': '起動者',
  'pages.monitor.rule.action.ai': 'AI サマリー',
  'pages.monitor.rule.action.ai.hint':
    '発生後にアシスタントがイベントのサマリーと調査のヒントを生成し、イベント詳細に表示します',
  'pages.monitor.rule.action.ai.unavailable':
    'アシスタントにモデルキーが設定されていないため、有効にしてもサマリーは生成されません',
  'pages.monitor.rule.batch.escalation.set': '指定のポリシーに変更',
  'pages.monitor.rule.batch.escalation.clear': 'エスカレーションポリシーを解除',
  'pages.monitor.rule.batch.escalation.clear.hint':
    '選択したルールはエスカレーション通知されなくなります',
  'pages.monitor.rule.batch.escalation.hint':
    '選択したすべてのルールが参照できる有効なポリシーのみ表示されます',
  'pages.monitor.rule.batch.escalation.globalOnly':
    '選択したルールが {max} グループ以上にまたがるため、グローバルポリシーのみ提供されます',
  'pages.monitor.rule.eval.viewInhibitor': '元アラートを表示',
  'pages.monitor.rule.version.ciMatch.custom': 'ラベル {label} → {target}',
  'pages.monitor.rule.version.ciMatch.attr': '属性 {attr}',
  'pages.monitor.rule.version.models': 'モデル：{items}',
  'pages.monitor.rule.version.envs': '環境：{items}',
  'pages.monitor.rule.version.tags': 'タグ：{items}',
  'pages.monitor.rule.version.ticket.template': 'チケットテンプレート：{name}',
  'pages.monitor.rule.version.ticket.agent': '代理起票ユーザー：{name}',
  'pages.monitor.rule.version.workflow.definition': 'ワークフロー：{name}',
  'pages.monitor.rule.version.workflow.agent': '起動者：{name}',
};
