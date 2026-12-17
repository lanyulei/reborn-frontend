export default {
  'component.langDropdown.label': '言語切替',
  'component.deptSelect.disabled': '{name}（無効）',
  'component.userDeptTags.primary': '主部門',
  // 字段类型（全站统一的名称）
  'component.schemaForm.type.string': '単一行テキスト',
  'component.schemaForm.type.text': '複数行テキスト',
  'component.schemaForm.type.int': '整数',
  'component.schemaForm.type.float': '小数',
  'component.schemaForm.type.bool': 'はい / いいえ',
  'component.schemaForm.type.enum': 'ドロップダウン',
  'component.schemaForm.type.datetime': '日時',
  'component.schemaForm.type.user': 'ユーザー',
  'component.schemaForm.type.dept': '部門',
  'component.schemaForm.type.file': '添付ファイル',
  'component.schemaForm.type.json': 'JSON',
  'component.schemaForm.type.ip': 'IP アドレス',
  'component.schemaForm.type.ref': 'リソース参照',
  // 字段配置
  'component.schemaForm.field.name': 'フィールド名',
  'component.schemaForm.field.code': 'フィールドコード',
  'component.schemaForm.field.type': 'フィールドタイプ',
  'component.schemaForm.field.required': '必須',
  'component.schemaForm.field.options': '選択肢',
  'component.schemaForm.field.options.placeholder': '入力して Enter で追加',
  'component.schemaForm.field.options.invalid':
    '各選択肢は 1-{max} 文字にしてください',
  'component.schemaForm.field.options.tooltip':
    '保存とフィルターには常に実際の値が使われます。表示値は画面表示にのみ使われます',
  'component.schemaForm.field.options.add': '選択肢を追加',
  'component.schemaForm.field.options.value': '実際の値',
  'component.schemaForm.field.options.label': '表示値',
  'component.schemaForm.field.options.label.tip':
    '設定すると画面では表示値が優先されます。未設定の場合は実際の値が表示されます',
  'component.schemaForm.field.refModel': '参照先のモデル',
  'component.schemaForm.field.min': '最小値',
  'component.schemaForm.field.max': '最大値',
  'component.schemaForm.field.max.invalid':
    '最大値を最小値より小さくすることはできません',
  'component.schemaForm.field.minLen': '最小長',
  'component.schemaForm.field.maxLen': '最大長',
  'component.schemaForm.field.pattern': '形式チェック（正規表現）',
  'component.schemaForm.field.pattern.tooltip':
    '入力内容はこの正規表現に一致する必要があります。空欄の場合はチェックしません',
  'component.schemaForm.field.pattern.invalid': '正規表現が不正です',
  'component.schemaForm.field.description': '記入ガイド',
  'component.schemaForm.type.date': '日付',
  'component.schemaForm.format.email.invalid':
    '有効なメールアドレスを入力してください',
  'component.schemaForm.format.phone.invalid':
    '有効な電話番号を入力してください',
  'component.schemaForm.format.url.invalid':
    'http:// または https:// で始まる URL を入力してください',
  'component.schemaForm.field.multiple': '複数選択を許可',
  'component.schemaForm.field.multiple.file': '複数ファイルを許可',
  'component.schemaForm.field.format': '内容形式',
  'component.schemaForm.field.format.none': '制限なし',
  'component.schemaForm.field.format.email': 'メール',
  'component.schemaForm.field.format.phone': '電話',
  'component.schemaForm.field.format.url': 'リンク',
  'component.schemaForm.field.unit': '単位',
  'component.schemaForm.field.unit.placeholder': '例: GB、元',
  'component.schemaForm.field.precision': '小数の桁数',
  'component.schemaForm.field.placeholder': '入力ヒント',
  'component.schemaForm.field.placeholder.tooltip':
    '入力欄に表示される灰色のサンプルテキスト',
  'component.schemaForm.field.defaultValue': '初期値',
  'component.schemaForm.field.defaultValue.tooltip':
    'フォームを開いたときにあらかじめ入力される値です。変更できます',
  'component.schemaForm.field.bool.true': 'はい',
  'component.schemaForm.field.bool.false': 'いいえ',
  'component.schemaForm.field.width': 'フィールド幅',
  'component.schemaForm.field.width.tooltip':
    '2 カラムレイアウトでのみ有効です。デフォルト: 複数行テキストは 1 行全体、ほかのフィールドは半分',
  'component.schemaForm.field.width.auto': 'デフォルト',
  'component.schemaForm.field.width.full': '1 行全体',
  'component.schemaForm.field.width.half': '半分',
  'component.schemaForm.field.group': '所属グループ',
  'component.schemaForm.field.group.tooltip':
    '隣接する同じグループのフィールドは同じ小見出しにまとめられます',
  'component.schemaForm.field.group.placeholder': 'グループ名を入力または選択',
  'component.schemaForm.field.showWhen': '表示条件',
  'component.schemaForm.field.showWhen.tooltip':
    '前のフィールドが指定した値のいずれかを選んだ場合にのみ表示されます。非表示の間は入力不要です',
  'component.schemaForm.field.showWhen.field': '常に表示',
  'component.schemaForm.field.showWhen.values': '値が次のいずれか',
  'component.schemaForm.field.showWhen.values.required': '値を選択してください',
  'component.schemaForm.field.options.duplicate':
    '実際の値「{value}」が重複しています',
  'component.schemaForm.field.options.bulk': '一括追加',
  'component.schemaForm.field.options.bulk.tip':
    '1 行に 1 つの選択肢。表示値が必要な場合は「実際の値|表示値」と書きます。既に存在する実際の値はスキップされます。',
  'component.schemaForm.field.options.bulk.overflow':
    '選択肢は最大 {max} 個です。超過した {n} 個は追加されませんでした',
  'component.schemaForm.field.pattern.unsupported':
    'ルックアラウンド（(?=…)、(?!…) など）と後方参照（\\1 など）は使用できません',
  'component.schemaForm.field.defaultValue.range':
    '初期値が最小値と最大値の範囲外です',
  'component.schemaForm.field.defaultValue.length':
    '初期値の長さが長さ制限を満たしていません',
  'component.schemaForm.field.defaultValue.pattern':
    '初期値が形式チェックの正規表現に一致しません',
  'component.schemaForm.json.invalid': '有効な JSON である必要があります',
  'component.schemaForm.ip.invalid': '有効な IP アドレスである必要があります',

  // 流程设计器
  'component.flow.start': '申請者',
  'component.flow.start.hint': '提出後にフローが始まります',
  'component.flow.finish': 'フロー終了',
  'component.flow.add': 'ノードを追加',
  'component.flow.add.task': '承認者',
  'component.flow.add.cc': 'CC',
  'component.flow.add.exclusive': '条件分岐',
  'component.flow.add.parallel': '並列分岐',
  'component.flow.node.task': '承認',
  'component.flow.node.cc': 'CC',
  'component.flow.node.task.empty': '承認者を設定してください',
  'component.flow.node.cc.empty': 'CC 先を設定してください',
  'component.flow.group.exclusive': '条件分岐',
  'component.flow.group.parallel': '並列分岐',
  'component.flow.group.exclusive.add': '条件を追加',
  'component.flow.group.parallel.add': '分岐を追加',
  'component.flow.branch.name': 'ブランチ {n}',
  'component.flow.branch.default': 'その他の場合',
  'component.flow.branch.default.hint':
    'ほかの条件がすべて不成立のときに進みます',
  'component.flow.branch.default.desc':
    'ほかの条件がすべて不成立のときにこのブランチが使われます。削除はできません。',
  'component.flow.branch.parallel.hint': 'ほかのブランチと同時に進みます',
  'component.flow.branch.parallel.desc':
    '並列ブランチは同時に進み、すべて完了すると先へ進みます。',
  'component.flow.branch.condition.empty': '条件を設定してください',
  'component.flow.end.join': '合流後に続行',
  'component.flow.end.finish': 'フローを終了',
  'component.flow.end.jump': 'ジャンプ先: {name}',
  'component.flow.panel.task': '承認者設定',
  'component.flow.panel.cc': 'CC 設定',
  'component.flow.panel.branch': 'ブランチ設定',
  'component.flow.field.name': 'ノード名',
  'component.flow.field.branchName': 'ブランチ名',
  'component.flow.field.assignee.task': '承認者',
  'component.flow.field.assignee.cc': 'CC 先',
  'component.flow.field.assignee.tooltip':
    '複数のルールを追加できます。結果は統合され重複が取り除かれます',
  'component.flow.field.mode': '複数人の承認方法',
  'component.flow.field.mode.tooltip':
    '誰か一人: 一人の承認で十分。全員: 全員の承認が必要。順番に承認: 順序どおり一人ずつ処理',
  'component.flow.field.onEmpty': '担当者がいない場合',
  'component.flow.field.onEmpty.tooltip':
    'ルールで有効なユーザーを解決できなかったときの扱いです。フローを止める: フローはこのノードに入らず、自動的には通過しません。申請時や前ステップの処理は担当者が見つからないため失敗し、タイマー満了・タイムアウト自動処理などでここへ進んだ場合は、フロー詳細の「待機中」に「要対応」が 1 件表示されます。自動スキップ: このノードをスキップして先へ進み、この承認は承認済みと同じ扱いになります',
  'component.flow.field.rejectTo': '却下後',
  'component.flow.field.rejectTo.placeholder': 'フローを終了（却下）',
  'component.flow.field.rejectTo.tooltip':
    '未設定の場合はフローが「却下」で終了します。ノードを選ぶとそのノードへ差し戻して再処理します',
  'component.flow.field.condition': '進入条件',
  'component.flow.field.condition.tooltip':
    'ブランチを左から右の順に判定し、最初に成立したブランチが使われます',
  'component.flow.field.end': 'ブランチ終了後',
  'component.flow.field.end.tooltip':
    'ジャンプで前のノードへ戻って再処理できます。ジャンプ先は同じ並列ブランチ内のノードに限ります',
  'component.flow.mode.any': '誰か一人',
  'component.flow.mode.all': '全員',
  'component.flow.mode.sequential': '順番に承認',
  'component.flow.onEmpty.skip': '自動スキップ',
  'component.flow.onEmpty.admin': 'フロー管理者へ引き継ぎ',
  'component.flow.onEmpty.block': 'フローを止める',
  'component.flow.rule.add': 'ルールを追加',
  'component.flow.rule.user': '指定メンバー',
  'component.flow.rule.role': '指定ロール',
  'component.flow.rule.initiator': '申請者本人',
  'component.flow.rule.deptLeader': '部門責任者',
  'component.flow.rule.deptLeaderOf': '指定部門の責任者',
  'component.flow.rule.formUser': 'フォーム内のユーザー',
  'component.flow.rule.formDeptLeader': 'フォーム部門の責任者',
  'component.flow.rule.formOncall': 'フォームのオンコールスケジュールの担当者',
  'component.flow.rule.oncall': 'オンコール担当者',
  'component.flow.rule.oncall.group': 'オンコールグループを選択',
  'component.flow.rule.oncall.schedule': 'スケジュールを選択',
  'component.flow.rule.oncall.disabled': '{name}（無効）',
  'component.flow.rule.oncall.text': 'オンコール担当者: {group} / {schedule}',
  'component.flow.rule.oncall.skipHint':
    'スケジュールに空きがある、無効化されている、または担当者が申請者本人の場合は担当者がいません。「自動スキップ」を選ぶとこの承認がスキップされます',
  'component.flow.rule.user.placeholder': 'メンバーを検索して選択',
  'component.flow.rule.role.placeholder': 'ロールを選択',
  'component.flow.rule.role.text': 'ロール: {names}',
  'component.flow.rule.initiator.hint': '申請者自身が処理します',
  'component.flow.rule.superAdmin': 'システム管理者',
  'component.flow.rule.superAdmin.hint':
    '現在のすべてのスーパー管理者が処理します。事前のアカウント・ロール・部門設定は不要です',
  'component.flow.rule.handlerDeptLeader': '処理部門の責任者',
  'component.flow.rule.handlerDeptLeader.hint':
    'チケットテンプレートに設定された処理部門の責任者が処理します。その部門に責任者がいない場合は上位をたどります',
  'component.flow.rule.deptMember': '指定部門のメンバー',
  'component.flow.rule.deptMember.text': '{name}のメンバー',
  'component.flow.rule.formDeptMember': 'フォーム部門のメンバー',
  'component.flow.rule.formDeptMember.text': 'フォーム部門のメンバー: {field}',
  'component.flow.rule.handlerDeptMember': '処理部門のメンバー',
  'component.flow.rule.handlerDeptMember.hint':
    'チケットテンプレートに設定された処理部門の全メンバーが処理します。誰か一人が処理すれば十分です',
  'component.flow.rule.member.includeSub': '下位部門を含む',
  'component.flow.rule.member.includeSub.tooltip':
    'すべての下位部門のメンバーも含めます。1 タスクの担当者は最大 100 人で、超えた分には通知されません',
  'component.flow.rule.member.excludeInitiator': '申請者を含めない',
  'component.flow.rule.member.excludeInitiator.tooltip':
    '承認ステップ向けです: 申請者自身は処理できません',
  'component.flow.rule.deptLeader.prefix': '上から第',
  'component.flow.rule.deptLeader.suffix': '階層',
  'component.flow.rule.deptLeader.direct': '申請者の所属部門の責任者',
  'component.flow.rule.deptLeader.text': '{level} 階層上の部門の責任者',
  'component.flow.rule.deptLeader.hint':
    '階層 1 は申請者の所属部門です。その階層に責任者がいない（または責任者が申請者本人の）場合は、さらに上をたどります',
  'component.flow.rule.deptLeaderOf.placeholder': '部門を選択',
  'component.flow.rule.deptLeaderOf.text': '{name}の責任者',
  'component.flow.rule.field.placeholder': 'フォームフィールド',
  'component.flow.rule.formUser.text': 'フォームのユーザー: {field}',
  'component.flow.rule.formDeptLeader.text': 'フォーム部門の責任者: {field}',
  'component.flow.rule.formOncall.text': 'フォームのオンコール担当者: {field}',
  'component.flow.condition.builder': '条件設定',
  'component.flow.condition.expr': '式',
  'component.flow.condition.expr.hint':
    '結果がブール値になる CEL 式です。form.フィールド名 でフォームデータを参照します。',
  'component.flow.condition.and': 'すべて満たす',
  'component.flow.condition.or': 'いずれかを満たす',
  'component.flow.condition.and.sep': ' かつ ',
  'component.flow.condition.or.sep': ' または ',
  'component.flow.condition.field': 'フィールド',
  'component.flow.condition.value': '値',
  'component.flow.condition.add': '条件を追加',
  'component.flow.condition.op.==': '等しい',
  'component.flow.condition.op.!=': '等しくない',
  'component.flow.condition.op.>': 'より大きい',
  'component.flow.condition.op.>=': '以上',
  'component.flow.condition.op.<': 'より小さい',
  'component.flow.condition.op.<=': '以下',
  'component.flow.condition.op.contains': '含む',
  'component.flow.remove.node.title': 'ノードを削除',
  'component.flow.remove.node.content':
    '「{name}」を削除しますか？設定済みの担当者も一緒に削除されます。',
  'component.flow.remove.branch.title': 'ブランチを削除',
  'component.flow.remove.branch.content':
    '「{name}」を削除しますか？ブランチ内のすべてのノードも一緒に削除されます。',
  'component.flow.condition.type': '値の型',
  'component.flow.condition.type.auto': '自動',
  'component.flow.condition.type.string': 'テキスト',
  'component.flow.condition.type.number': '数値',
  'component.flow.condition.type.bool': 'ブール',
  'component.flow.condition.contains.text': '{field} は {value} を含む',

  // 流程校验问题（按后端问题码）
  'component.flow.issue.ASSIGNEE_MISSING': '担当者が設定されていません',
  'component.flow.issue.ASSIGNEE_RULE_INVALID': '担当者ルールが未入力です',
  'component.flow.issue.ASSIGNEE_TOO_MANY': '担当者ルールが多すぎます',
  'component.flow.issue.CONDITION_MISSING': '進入条件が設定されていません',
  'component.flow.issue.CONDITION_INVALID': '条件式が正しくありません',
  'component.flow.issue.CONDITION_TOO_LONG': '条件式が長すぎます',
  'component.flow.issue.GRAPH_INVALID':
    '保存された下書きは有効なフロー図ではありません',
  'component.flow.issue.GRAPH_SIZE':
    'フローのノードまたは接続数が上限を超えています',
  'component.flow.issue.NODE_ID_INVALID': 'ノード ID の形式が正しくありません',
  'component.flow.issue.NODE_ID_DUPLICATE': 'ノード ID が重複しています',
  'component.flow.issue.NODE_TYPE_UNKNOWN':
    'サポートされていないノードタイプです',
  'component.flow.issue.START_COUNT':
    'フローには開始ノードがちょうど 1 つ必要です',
  'component.flow.issue.END_MISSING': 'フローに終了ノードがありません',
  'component.flow.issue.ADMINS_INVALID':
    'フロー管理者の設定が正しくないか、人数が上限を超えています',
  'component.flow.issue.ADMINS_REQUIRED':
    'ノードが「フロー管理者へ引き継ぎ」に設定されていますが、フロー管理者がまだ設定されていません',
  'component.flow.issue.EDGE_ID_INVALID': '接続 ID の形式が正しくありません',
  'component.flow.issue.EDGE_ID_DUPLICATE': '接続 ID が重複しています',
  'component.flow.issue.EDGE_ENDPOINT_MISSING': '接続先のノードが存在しません',
  'component.flow.issue.EDGE_SELF_LOOP':
    'このブランチは自分自身の最後のノードへジャンプしています。別の宛先を選んでください',
  'component.flow.issue.CONDITION_NOT_ALLOWED':
    '条件を設定できるのは条件分岐とインクルーシブ分岐だけです',
  'component.flow.issue.START_DEGREE':
    '開始ノードの後にはちょうど 1 つのノードだけを接続できます',
  'component.flow.issue.END_DEGREE':
    'フローの終了に到達する経路がありません: すべてのブランチがジャンプで外れています',
  'component.flow.issue.TASK_DEGREE': 'このノードの前後の接続が不完全です',
  'component.flow.issue.ON_REJECT_NOT_ALLOWED':
    '却下後の宛先を設定できるのは人力タスクだけです',
  'component.flow.issue.GATEWAY_DEGREE': 'ブランチグループの接続が不完全です',
  'component.flow.issue.DEFAULT_WITH_CONDITION':
    'デフォルトブランチに条件は設定できません',
  'component.flow.issue.DEFAULT_BRANCH':
    '条件分岐グループにはデフォルトブランチがちょうど 1 つ必要です',
  'component.flow.issue.ASSIGNEE_MODE':
    'サポートされていない複数人処理方式です',
  'component.flow.issue.ASSIGNEE_ON_EMPTY':
    'サポートされていない「担当者がいない」戦略です',
  'component.flow.issue.ASSIGNEE_RULE_UNKNOWN':
    'サポートされていない担当者ルールです',
  'component.flow.issue.JOIN_NOT_ALLOWED':
    '合流を指定できるのは並列 / インクルーシブ分岐の分岐だけです',
  'component.flow.issue.JOIN_MISSING':
    '並列 / インクルーシブ分岐に対応する合流がありません',
  'component.flow.issue.JOIN_SHARED': '1 つの合流と対になる分岐は 1 つだけです',
  'component.flow.issue.JOIN_MISMATCH':
    '分岐のブランチ数と合流の入口数が一致しません',
  'component.flow.issue.JOIN_UNPAIRED':
    '複数の入口を持つ並列合流は分岐と対になっている必要があります',
  'component.flow.issue.PARALLEL_CROSS':
    '接続が異なる 2 つの並列ブランチを結ぶことはできません',
  'component.flow.issue.JOIN_OUTSIDE':
    'ネストされたブランチグループの合流は外側の並列ブランチの中になければなりません',
  'component.flow.condition.incomplete':
    '条件行が半分だけ入力されています（フィールドまたは値が不足）: 補完するか行を削除するまで条件は有効になりません。空テキストと比較するには、値の型を「テキスト」にしてください',
  'component.flow.issue.EDGE_DUPLICATE':
    '同じブランチグループに空のブランチが複数あります。統合または削除してください',
  'component.flow.issue.UNREACHABLE':
    'このノードには到達できません: 前のブランチがすべてジャンプまたは終了しています',
  'component.flow.issue.DEAD_END':
    'このノードからはフローの終了に到達できません',
  'component.flow.issue.AUTO_LOOP':
    '承認ノードを一切通らないループが存在します',
  'component.flow.issue.ON_REJECT_TARGET': '却下後の宛先が無効です',
  'component.flow.issue.ON_REJECT_REGION':
    '却下後の宛先は同じ並列ブランチ内になければなりません',
  'component.flow.issue.PARALLEL_ENTRY':
    '並列ブランチの中へ外からジャンプすることはできません',
  'component.flow.issue.PARALLEL_ESCAPE':
    '並列ブランチはすべて合流点まで到達しなければなりません。途中で終了したり外へ出ることはできません',
  'component.flow.issue.PARALLEL_OVERLAP':
    '並列ブランチ同士は互いにジャンプできません',
  'component.flow.issue.NODE_NAME_TOO_LONG': 'ノード名が長すぎます',
  'component.flow.copy': 'コピー',
  'component.flow.group.copy': 'ブランチグループ全体をコピー',
  'component.flow.group.collapse': '折りたたむ',
  'component.flow.group.expand': 'ブランチを展開',
  'component.flow.group.collapsed': 'ブランチ {branches} 件・ノード {nodes} 個',
  'component.flow.group.collapsed.issues':
    'ブランチ内に {n} 件の問題があります。展開して確認',
  'component.flow.add.inclusive': 'インクルーシブ分岐',
  'component.flow.add.timer': 'タイマー / 待機',
  'component.flow.add.service': '自動タスク',
  'component.flow.add.sub': 'サブプロセス',
  'component.flow.node.timer': '待機',
  'component.flow.node.service': '自動タスク',
  'component.flow.node.sub': 'サブプロセス',
  'component.flow.node.timer.empty': '待機方法を設定してください',
  'component.flow.node.service.empty':
    'Webhook エンドポイントを選択してください',
  'component.flow.node.sub.empty': '開始するフローを選択してください',
  'component.flow.panel.timer': 'タイマー / 待機設定',
  'component.flow.panel.service': '自動タスク設定',
  'component.flow.panel.sub': 'サブプロセス設定',
  'component.flow.group.inclusive': 'インクルーシブ分岐',
  'component.flow.group.inclusive.add': '条件を追加',
  'component.flow.branch.inclusive.desc':
    '条件が成立するブランチはすべて通ります。通ったブランチがすべて完了してから合流して先へ進むため、ブランチの末尾でジャンプやフロー終了はできません。',
  'component.flow.branch.default.hint.inclusive':
    'ほかの条件がすべて不成立のときに進みます',
  'component.flow.branch.default.desc.inclusive':
    'ほかのブランチの条件がすべて不成立のときにこのブランチが使われます（いずれかの条件が成立すれば通りません）。',
  'component.flow.unit.minute': '分',
  'component.flow.unit.hour': '時間',
  'component.flow.unit.day': '日',
  'component.flow.duration.minute': '{n} 分',
  'component.flow.duration.hour': '{n} 時間',
  'component.flow.duration.day': '{n} 日',
  'component.flow.duration.minute.work': '{n} 営業分',
  'component.flow.duration.hour.work': '{n} 営業時間',
  'component.flow.duration.day.work': '{n} 営業日',
  'component.flow.duration.workTime': '勤務時間で計上',
  'component.flow.timer.delay': '遅延',
  'component.flow.timer.until': '指定時刻まで',
  'component.flow.timer.signal': '外部シグナルを待機',
  'component.flow.timer.delay.text': '{duration} 待機',
  'component.flow.timer.until.text':
    'フォームフィールド {field} の時刻まで待機',
  'component.flow.timer.signal.text': 'シグナル {signal} を待機',
  'component.flow.service.text': '{name} を呼び出し',
  'component.flow.sub.text': '{name} を開始',
  'component.flow.timeout.text': '制限時間 {duration}',
  'component.flow.timeout.remind': '担当者にのみ通知',
  'component.flow.timeout.approve': '自動承認',
  'component.flow.timeout.reject': '自動却下',
  'component.flow.timeout.admin': 'フロー管理者へ引き継ぎ',
  'component.flow.field.timerMode': '待機方法',
  'component.flow.field.duration': '待機時間',
  'component.flow.field.untilField': '時刻を持つフォームフィールド',
  'component.flow.field.untilField.extra':
    'フィールド値は日時である必要があります。取得できない、または過去の時刻の場合は待機せずそのまま続行します。',
  'component.flow.field.signal': 'シグナル名',
  'component.flow.field.signal.extra':
    '外部システムまたは管理者が同名のシグナルを送るまで、フローはここで停止します。',
  'component.flow.field.signal.pattern':
    '先頭は英字。1-64 文字の英字・数字・ドット・アンダースコア・ハイフン',
  'component.flow.field.webhook': 'Webhook エンドポイント',
  'component.flow.field.webhook.placeholder': '呼び出すエンドポイントを選択',
  'component.flow.field.webhook.extra':
    'このノードに到達すると自動で呼び出され、成功後に続行します。失敗時は再試行し、複数回失敗すると停止して管理者の対応を待ちます。エンドポイントは「フロー設定」で管理します。',
  'component.flow.field.webhook.disabled': '{name}（無効）',
  'component.flow.field.webhook.warn.disabled':
    '選択したエンドポイントは無効のため、フローはここで失敗します',
  'component.flow.field.webhook.warn.missing':
    '選択したエンドポイントは存在しないか削除されています',
  'component.flow.field.subProcess': 'サブプロセス',
  'component.flow.field.subProcess.placeholder': '開始するフローを選択',
  'component.flow.field.subProcess.extra':
    'このノードに到達すると、選んだフローの現在公開中のバージョンを開始し、その終了を待ちます: 承認されれば続行し、却下 / 中止されればこのフローも終了します。',
  'component.flow.field.timeout': '処理期限',
  'component.flow.field.timeout.tooltip':
    '期限までに処理が終わらない場合に選んだアクションを実行します。期限前にリマインドを 1 回送ることもできます',
  'component.flow.field.timeout.action': '期限後',
  'component.flow.field.timeout.remind': '期限前にリマインド',
  'component.flow.issue.TIMER_INVALID': '待機方法が完全に設定されていません',
  'component.flow.issue.SERVICE_INVALID':
    'Webhook エンドポイントが選択されていません',
  'component.flow.issue.SERVICE_WEBHOOK_MISSING':
    '選択した Webhook エンドポイントは存在しないか無効です',
  'component.flow.issue.SUBPROCESS_INVALID':
    '開始するフローが選択されていません',
  'component.flow.issue.SUBPROCESS_MISSING':
    '選択されたサブプロセスが存在しません',
  'component.flow.field.permissions': 'フォーム権限',
  'component.flow.field.permissions.tooltip':
    'フローがこのノードに来たとき、担当者が各フォームフィールドに何をできるかを設定します。各行でこのフローを使うテンプレートとそのフィールドを 1 つずつ選びます。「すべてのテンプレート」は全テンプレートに適用され、同じフィールドを特定のテンプレートで個別設定した場合はそちらが優先されます。記載のないフィールドは読み取り専用で表示されます',
  'component.flow.field.permissions.allForms': 'すべてのテンプレート',
  'component.flow.field.permissions.template': 'フォームテンプレート',
  'component.flow.field.permissions.select': 'フィールドを選択',
  'component.flow.field.permissions.code': 'フィールドコード',
  'component.flow.field.permissions.add': 'フィールド権限を追加',
  'component.flow.field.permissions.invalid':
    'フィールドコードは英字で始まり、英数字とアンダースコアのみで構成され、同じテンプレート内で重複してはいけません',
  'component.flow.permission.readonly': '読み取り専用',
  'component.flow.permission.editable': '編集可',
  'component.flow.permission.required': '必須',
  'component.flow.permission.hidden': '非表示',
  'component.flow.issue.FORM_PERMISSION_INVALID':
    'フォーム権限の設定が不正です',
  'component.flow.issue.SUBPROCESS_CYCLE':
    'サブプロセスがこのフローを逆に呼び出し、ループになっています',
  'component.flow.issue.SUBPROCESS_SELF':
    'フローを自分自身のサブプロセスにはできません',
  'component.flow.issue.TIMEOUT_INVALID': '処理期限の設定が正しくありません',
  'component.flow.issue.TIMEOUT_NOT_ALLOWED':
    '処理期限を設定できるのは人力タスクだけです',
  // 图标库（全站共用的图标选择器）
  'component.icon.select': 'アイコンを選択',
  'component.icon.default': 'デフォルト',
  'component.icon.search': 'アイコンを検索',
  'component.icon.empty': '一致するアイコンがありません',
  'component.icon.group.infra': 'インフラ',
  'component.icon.group.office': 'オフィス・コラボレーション',
  'component.icon.group.general': '汎用',
  'component.icon.server': 'サーバー',
  'component.icon.vm': '仮想マシン',
  'component.icon.network': 'ネットワーク',
  'component.icon.switch': 'スイッチ',
  'component.icon.router': 'ルーター',
  'component.icon.firewall': 'ファイアウォール',
  'component.icon.balancer': 'ロードバランサー',
  'component.icon.cloud': 'クラウドリソース',
  'component.icon.cloud-server': 'クラウドサーバー',
  'component.icon.database': 'データベース',
  'component.icon.storage': 'ストレージ',
  'component.icon.chip': 'チップ / ミドルウェア',
  'component.icon.app': 'アプリ',
  'component.icon.container': 'コンテナ',
  'component.icon.cluster': 'クラスター',
  'component.icon.service': 'サービス',
  'component.icon.domain': 'ドメイン',
  'component.icon.certificate': '証明書',
  'component.icon.key': '鍵',
  'component.icon.rack': 'ラック',
  'component.icon.datacenter': 'データセンター',
  'component.icon.monitor': 'モニタリング',
  'component.icon.queue': 'メッセージキュー',
  'component.icon.ticket': 'チケット',
  'component.icon.calendar': 'カレンダー',
  'component.icon.clock': '時刻',
  'component.icon.file': 'ドキュメント',
  'component.icon.chat': 'チャット',
  'component.icon.mail': 'メール',
  'component.icon.phone': 'スマートフォン',
  'component.icon.bell': '通知',
  'component.icon.team': 'チーム',
  'component.icon.idcard': 'アカウント',
  'component.icon.wallet': '費用',
  'component.icon.cart': '購入',
  'component.icon.truck': '物流',
  'component.icon.printer': '印刷',
  'component.icon.laptop': 'パソコン',
  'component.icon.book': 'ナレッジベース',
  'component.icon.project': 'プロジェクト',
  'component.icon.business': '業務',
  'component.icon.user': 'ユーザー',
  'component.icon.cube': '汎用',
  'component.icon.sliders': '設定変更',
  'component.icon.alert': 'アラート',
  'component.icon.lock': '権限',
  'component.icon.bug': 'バグ',
  'component.icon.rocket': 'リリース',
  'component.icon.tag': 'タグ',
  'component.icon.home': 'ホーム',
  'component.icon.question': '問い合わせ',
  'component.chat.citation': 'ナレッジベース #{n}',

  // 流程设计器：起止节点名称（随图保存）与列表分隔符
  'component.flow.node.start': '開始',
  'component.flow.node.end': '終了',
  'component.flow.separator': '、',

  // 通用终端组件（@/components/Terminal）
  'component.terminal.state.connecting': '接続中',
  'component.terminal.state.open': '接続済み',
  'component.terminal.state.resuming': '再接続中',
  'component.terminal.state.closed': '終了済み',
  'component.terminal.resuming':
    '接続が切断されました。セッションに復帰しています…',
  'component.terminal.resumed': 'セッションに復帰しました',
  'component.terminal.lost': 'セッションが切断され、復帰できません',
  'component.terminal.disconnected': '接続が切断されました',
  'component.terminal.closed': 'セッションが終了しました',
  'component.terminal.end.clientClose': 'クライアントによる終了',
  'component.terminal.end.idleTimeout': 'アイドルタイムアウト',
  'component.terminal.end.maxDuration': '最長時間に到達',
  'component.terminal.end.detachTimeout':
    '切断後、制限時間内に復帰できませんでした',
  'component.terminal.end.containerExit': 'コンテナまたはシェルの終了',
  'component.terminal.end.shutdown': 'サービスの再起動',
  'component.terminal.end.error': 'エラー',
  'component.terminal.end.workspaceGone': 'ワークスペースが削除されました',
  'component.stats.loadFailed': '読み込みに失敗しました',
  'component.stats.loadFailedPartial': '一部のデータの読み込みに失敗しました',
  'component.stats.days': '過去 {n} 日',
  'component.emptyGuide.go': '{dep}へ移動',
};
