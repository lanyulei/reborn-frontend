/** コスト管理：メニュー / 要素権限 / エラーコード / 各ページの文言（キーは pages.cost. で始まります） */
export default {
  'menu.cost': 'コスト管理',
  'menu.cost.overview': 'コスト概要',
  'menu.cost.resource': 'リソースコスト',
  'menu.cost.anomaly': 'コスト異常',
  'menu.cost.advisor': '満了とアイドル',
  'menu.cost.budget': 'コスト予算',
  'menu.cost.digest': 'コストレポート',
  'menu.cost.allocation': '配賦ルール',
  'menu.cost.account': '請求書アカウント',
  'permission.cost.overview.view_all': 'すべてのコストを表示',
  'permission.cost.anomaly.manage': '処理と再オープン',
  'permission.cost.anomaly.setting': '設定の変更',
  'permission.cost.advisor.manage': '無視と無視の解除',
  'permission.cost.advisor.setting': '設定の変更',
  'permission.cost.digest.manage': 'レポート計画の管理',
  'permission.cost.budget.manage': '予算の管理',
  'permission.cost.allocation.manage': '配賦ルールの管理',
  'permission.cost.account.create': 'アカウントを新規作成',
  'permission.cost.account.update': 'アカウントを編集',
  'permission.cost.account.delete': 'アカウントを削除',
  'permission.cost.account.test': 'クレデンシャルのテスト',
  'permission.cost.account.sync': '請求書の再取得',
  'permission.cost.account.import': '請求書ファイルの取り込み',
  'permission.cost.resource.export': 'リソースコストのエクスポート',
  'permission.cost.allocation.lock': '請求期間のロック',
  'permission.cost.allocation.unlock': '請求期間のロック解除',
  'pages.cost.error.COST_PERIOD_LOCKED':
    'この月は請求期間がロックされており、その請求書を変更できません',
  'pages.cost.error.COST_PERIOD_BUSY':
    'ルールの再適用中か、この月のタスクがまだキューに残っています。しばらく待ってからロックしてください',
  'pages.cost.error.COST_NOT_FOUND':
    'オブジェクトが存在しません。削除された可能性があります。更新して再試行してください',
  'pages.cost.error.COST_INVALID_ARGUMENT': 'パラメータが不正です',
  'pages.cost.error.COST_NAME_EXISTS': '名称はすでに使われています',
  'pages.cost.error.COST_VERSION_CONFLICT':
    'データは他のユーザーによって更新されました。更新して再試行してください',
  'pages.cost.error.COST_FORBIDDEN':
    'この部分のコストデータを表示する権限がありません：所属または担当する部門名義のコストのみ表示できます',
  'pages.cost.error.COST_SECRET_UNAVAILABLE':
    '暗号化マスターキーが設定されていないため、アカウントシークレットの保存や使用ができません。管理者に連絡してください',
  'pages.cost.error.COST_SECRET_REQUIRED':
    'シークレットの入力が必要です：API で取得するアカウントを新規作成したか、AccessKey ID を変更しました',
  'pages.cost.error.COST_PROVIDER_REJECTED':
    'クラウドプロバイダーがリクエストを拒否しました',
  'pages.cost.error.COST_PROVIDER_UNAVAILABLE':
    'クラウドプロバイダーの API が一時的に利用できません。しばらくしてから再試行してください',
  'pages.cost.error.COST_ACCOUNT_IN_USE':
    'この請求書アカウントは予算から参照されているため削除できません。参照している予算を先に削除または変更してください',
  'pages.cost.error.COST_ACCOUNT_NOT_SYNCABLE':
    'このアカウントは API で取得できません（ファイル取り込みアカウント、無効、またはシークレットなし）',
  'pages.cost.error.COST_IMPORT_REJECTED': '請求書ファイルが拒否されました',
  'pages.cost.action.enable': '有効化',
  'pages.cost.action.disable': '無効化',
  'pages.cost.currency': '通貨',
  'pages.cost.currencyUnit': '金額単位 {currency}',
  'pages.cost.amount': '金額',
  'pages.cost.amountWithCurrency': '金額（{currency}）',
  'pages.cost.description': 'メモ',
  'pages.cost.metric': '金額の基準',
  'pages.cost.metric.billed': '支払金額',
  'pages.cost.metric.list': '定価',
  'pages.cost.rangeTooLong': '日付範囲は最大 {days} 日です',
  'pages.cost.form.currency.rule':
    '3 桁の大文字英字の通貨コードを入力してください（例：CNY）',
  'pages.cost.filter.unallocated': '未配賦のみ表示',
  'pages.cost.key.total': '合計',
  'pages.cost.key.other': 'その他',
  'pages.cost.key.unallocated': '未配賦',
  'pages.cost.key.unspecified': '未指定',
  'pages.cost.dim.account': '請求書アカウント',
  'pages.cost.dim.service': '製品',
  'pages.cost.dim.region': 'リージョン',
  'pages.cost.dim.project': 'プロジェクト',
  'pages.cost.dim.dept': '部門',
  'pages.cost.dim.chargeCategory': '費用カテゴリ',
  'pages.cost.dim.pricing': '課金方式',
  'pages.cost.chargeCategory.usage': '使用量',
  'pages.cost.chargeCategory.purchase': '購入',
  'pages.cost.chargeCategory.credit': '返金',
  'pages.cost.chargeCategory.adjustment': '調整',
  'pages.cost.chargeCategory.tax': '税',
  'pages.cost.chargeCategory.other': 'その他',
  'pages.cost.pricing.onDemand': '従量課金',
  'pages.cost.pricing.committed': 'サブスクリプション',
  'pages.cost.pricing.other': 'その他',
  'pages.cost.provider.aliyun': 'Alibaba Cloud',
  'pages.cost.provider.tencent': 'Tencent Cloud',
  'pages.cost.provider.aws': 'AWS',
  'pages.cost.provider.huawei': 'Huawei Cloud',
  'pages.cost.provider.file': 'ファイル取り込み',
  'pages.cost.syncStatus.never': '未取得',
  'pages.cost.syncStatus.ok': '成功',
  'pages.cost.syncStatus.failed': '失敗',
  'pages.cost.taskReason.routine': '定例',
  'pages.cost.taskReason.monthly': '月次確定の再取得',
  'pages.cost.taskReason.backfill': '初回バックフィル',
  'pages.cost.taskReason.manual': '手動再取得',
  'pages.cost.taskReason.gap': '自動の欠け埋め',
  'pages.cost.taskStatus.pending': '未処理',
  'pages.cost.taskStatus.done': '完了',
  'pages.cost.taskStatus.failed': '失敗',
  'pages.cost.checkStatus.match': '一致',
  'pages.cost.checkStatus.mismatch': '不一致',
  'pages.cost.checkStatus.unknown': '照合不可',
  'pages.cost.overview.restricted':
    '所属または担当する部門名義のコストのみ表示しています',
  'pages.cost.overview.failedAccounts':
    '{count} 個の請求書アカウントの直近の取得が失敗しています。データが不完全な可能性があります',
  'pages.cost.overview.missingDays':
    '直近 2 か月で {count} アカウント日分の請求書が取得できていません。金額が少なく表示される可能性があります',
  'pages.cost.overview.missingDays.description':
    'システムは空き時間に自動で補取得します。請求書アカウントページで欠けの範囲を手動で再取得することもできます。',
  'pages.cost.overview.locked': '請求期間ロック済み',
  'pages.cost.overview.locked.tooltip':
    'この月の金額と帰属は確定しており、再取得、ルール、リソース属性の変化では変わらなくなります',
  'pages.cost.overview.failedAccounts.link': '請求書アカウントを表示',
  'pages.cost.overview.dataDay': 'データは {day} 時点',
  'pages.cost.overview.noData': 'この月にはまだ請求書データがありません',
  'pages.cost.overview.monthToDate': '今月累計',
  'pages.cost.overview.prevSamePeriod': '先月同時期',
  'pages.cost.overview.prevSamePeriod.tooltip':
    '先月の同じ日数における支払金額',
  'pages.cost.overview.prevMonthTotal': '先月全体',
  'pages.cost.overview.forecast': '月末予測',
  'pages.cost.overview.forecast.tooltip':
    '月初からの金額に、直近 7 日間の使用量系費用の日平均に残り日数を掛けた分を加算。終了済みの月はその月の金額と等しくなります',
  'pages.cost.overview.unallocated': '未配賦金額',
  'pages.cost.overview.unallocated.tooltip':
    '今月累計でどの配賦ルールにもマッチしなかったコスト',
  'pages.cost.overview.unallocated.link': '配賦ルールを設定する',
  'pages.cost.overview.change': '前月比',
  'pages.cost.overview.vsPrevMonth': '先月全体比',
  'pages.cost.overview.trend': 'コスト推移',
  'pages.cost.overview.trend.noSplit': '分割なし',
  'pages.cost.overview.trend.daily': '日別',
  'pages.cost.overview.trend.monthly': '月別',
  'pages.cost.overview.breakdown': 'コスト内訳',
  'pages.cost.overview.breakdown.summary':
    '{start} ～ {end} の合計 {total}、直前の同長期間 {prevTotal}',
  'pages.cost.overview.breakdown.amount': '当期間の金額',
  'pages.cost.overview.breakdown.share': '構成比',
  'pages.cost.overview.breakdown.prevAmount': '前期間',
  'pages.cost.resource.column.range': '日付範囲',
  'pages.cost.resource.column.resource': 'リソース',
  'pages.cost.resource.export': 'CSV エクスポート',
  'pages.cost.resource.export.empty':
    '現在の条件でエクスポートできるリソースコストがありません',
  'pages.cost.resource.export.truncated':
    '金額の上位 {rows} 個のリソースのみエクスポートしました。範囲を絞ってから残りをエクスポートしてください',
  'pages.cost.resource.column.dept': '帰属部門',
  'pages.cost.resource.column.rule': 'マッチしたルール',
  'pages.cost.resource.keyword': 'リソース名またはリソース識別子',
  'pages.cost.resource.noResource': '個別のリソースに帰属しない費用',
  'pages.cost.resource.toCi': 'リソース詳細を表示',
  'pages.cost.budget.create.title': '予算を新規作成',
  'pages.cost.budget.edit.title': '予算を編集',
  'pages.cost.budget.column.name': '名称',
  'pages.cost.budget.column.scope': '範囲',
  'pages.cost.budget.column.amount': '上限額',
  'pages.cost.budget.column.period': '周期',
  'pages.cost.budget.period.month': '月次',
  'pages.cost.budget.period.quarter': '四半期',
  'pages.cost.budget.period.year': '年次',
  'pages.cost.budget.column.spent': '当期使用済み',
  'pages.cost.budget.column.spent.tooltip':
    '当期（周期：今月 / 今四半期 / 今年）に発生した支払金額と予算に対する割合',
  'pages.cost.budget.column.forecast': '期末予測',
  'pages.cost.budget.column.forecast.tooltip':
    '先月の曲線形状から今月を外挿します（先月が参照に足りない場合は直近最大 7 日の使用量系費用の日平均で外挿）。四半期 / 年次の予算にはその後の各丸月の推定を加算します',
  'pages.cost.budget.column.thresholds': 'アラートしきい値',
  'pages.cost.budget.forecastAlert': '予測アラート',
  'pages.cost.budget.scope.all': 'すべてのコスト',
  'pages.cost.budget.scope.account': '請求書アカウント',
  'pages.cost.budget.scope.dept': '部門',
  'pages.cost.budget.scopeDeleted': 'オブジェクトは削除済み',
  'pages.cost.budget.disable.title': 'この予算を無効にしますか？',
  'pages.cost.budget.disable.description':
    '無効にしている間は照合も通知も行われません。再度有効化すると再開します。',
  'pages.cost.budget.delete.title': 'この予算を削除しますか？',
  'pages.cost.budget.delete.description':
    '削除すると元に戻せません。請求書データには影響しません。',
  'pages.cost.budget.form.scope.tooltip':
    '部門の範囲には下位部門が含まれます。範囲と通貨は作成後に変更できません',
  'pages.cost.budget.form.currency.tooltip':
    'この通貨の請求書のみ集計し、異なる通貨は換算しません。範囲が請求書アカウントの場合はアカウントの通貨に従います',
  'pages.cost.budget.form.amount': '上限額',
  'pages.cost.budget.form.period.tooltip':
    '月次は暦月、四半期は暦四半期、年次は暦年です。上限額は 1 周期あたりの値です。作成後に変更できません',
  'pages.cost.budget.form.amount.rule':
    '0 より大きい金額を入力してください。整数部は最大 12 桁、小数部は最大 6 桁です',
  'pages.cost.budget.form.thresholds.tooltip':
    '予算に対する割合です。実際の金額がいずれかの段を超えたときに 1 回通知します。一度に複数の段を超えた場合は最も高い段のみを送り、同一期間の同じ段は 1 回だけ通知します',
  'pages.cost.budget.form.thresholds.placeholder':
    'パーセントを入力して Enter（例：80）',
  'pages.cost.budget.form.thresholds.rule':
    '最大 {count} 段、各段は 1 ～ {max} の整数です',
  'pages.cost.budget.form.forecast.tooltip':
    '期末の予測が予算を超えていて実際にはまだ予算に達していないときに、前もって 1 回通知します',
  'pages.cost.budget.form.notifyUsers': '通知先',
  'pages.cost.budget.form.notifyUsers.tooltip':
    '最大 20 人。未入力の場合は通知センターのルート「成本预算告警」が送信先を決めます',
  'pages.cost.budget.form.notifyUsers.placeholder': 'ユーザーを検索して選択',
  'pages.cost.alloc.unallocated.title': '未配賦分析',
  'pages.cost.alloc.unallocated.summary':
    '{start} ～ {end} の未配賦 {total}、全コストの {share}、{resources} 個のリソースが該当。',
  'pages.cost.alloc.unallocated.empty':
    '{start} ～ {end} に未配賦のコストはありません。',
  'pages.cost.alloc.unallocated.by.account': '請求書アカウント別',
  'pages.cost.alloc.unallocated.by.service': '製品別',
  'pages.cost.alloc.unallocated.by.region': 'リージョン別',
  'pages.cost.alloc.unallocated.amount': '未配賦金額',
  'pages.cost.alloc.unallocated.share': '構成比',
  'pages.cost.alloc.unallocated.resources': '金額が最も大きい未配賦リソース',
  'pages.cost.alloc.unallocated.column.resource': 'リソース',
  'pages.cost.alloc.unallocated.column.service': '製品',
  'pages.cost.alloc.unallocated.column.region': 'リージョン',
  'pages.cost.alloc.unallocated.column.account': '請求書アカウント',
  'pages.cost.alloc.unallocated.noResource': '個別のリソースに帰属しない費用',
  'pages.cost.alloc.unallocated.tags': 'これらのリソースのクラウドタグキー',
  'pages.cost.alloc.unallocated.tags.hint':
    '括弧内はこのタグキーを持つ未配賦リソースの数です。クリックすると「値あり」でルールを作成し、その後 値ごとに別の部門へ配賦するよう変更できます',
  'pages.cost.alloc.unallocated.createRule': 'これからルールを作成',
  'pages.cost.alloc.create.title': '配賦ルールを新規作成',
  'pages.cost.alloc.edit.title': '配賦ルールを編集',
  'pages.cost.alloc.column.priority': '優先度',
  'pages.cost.alloc.column.name': '名称',
  'pages.cost.alloc.column.conditions': '条件',
  'pages.cost.alloc.column.dept': '配賦先部門',
  'pages.cost.alloc.column.resourceCount': '帰属リソース数',
  'pages.cost.alloc.column.resourceCount.tooltip':
    '現在このルールに帰属しているリソースの数',
  'pages.cost.alloc.deptDeleted': '部門は削除済み',
  'pages.cost.alloc.applying':
    'ルールに変更があり、既存リソースへの適用中です。完了するまでレポートの部門帰属は以前のままです',
  'pages.cost.alloc.intro.title': 'リソースはルールで部門に帰属します',
  'pages.cost.alloc.intro.match':
    'ルールは優先度の小さい順に 1 つずつ照合し、最初にマッチしたものが有効になります。どれにもマッチしないリソースは「未配賦」です。',
  'pages.cost.alloc.intro.apply':
    'ルールの作成・変更・削除の後、バックグラウンドが既存リソースを再計算し、過去の請求書も新しい帰属で再集計します。',
  'pages.cost.alloc.intro.state':
    '現在未配賦のリソースは {unallocated} 個です。直近の適用は {time} に完了しました。',
  'pages.cost.alloc.changeNote':
    '変更後、バックグラウンドが既存リソースを再計算し、過去の請求書も新しい帰属で再集計します。',
  'pages.cost.alloc.disable.title': 'このルールを無効にしますか？',
  'pages.cost.alloc.delete.title': 'このルールを削除しますか？',
  'pages.cost.alloc.field.account': '請求書アカウント',
  'pages.cost.alloc.field.sub_account': 'サブアカウント',
  'pages.cost.alloc.field.service': '製品コード',
  'pages.cost.alloc.field.region': 'リージョン',
  'pages.cost.alloc.field.project': 'プロジェクト / リソースグループ',
  'pages.cost.alloc.field.resource_id': 'リソース識別子',
  'pages.cost.alloc.field.resource_name': 'リソース名',
  'pages.cost.alloc.field.tag': 'クラウドタグ',
  'pages.cost.alloc.field.ci_env': 'CMDB 環境',
  'pages.cost.alloc.field.ci_owner': 'CMDB 担当者',
  'pages.cost.alloc.field.ci_tag': 'CMDB タグ',
  'pages.cost.alloc.field.ci_model': 'CMDB モデル',
  'pages.cost.alloc.op.in': 'いずれかに等しい',
  'pages.cost.alloc.op.prefix': 'いずれかで始まる',
  'pages.cost.alloc.op.exists': '値あり',
  'pages.cost.alloc.form.priority.tooltip':
    '1 ～ 10000。数字が小さいほど先にマッチします。同じ場合は作成時刻順です',
  'pages.cost.alloc.form.dept.tooltip':
    'マッチしたリソースはこの部門に帰属します。部門のコストビューには下位部門が含まれます',
  'pages.cost.alloc.column.shareMode': '配賦方式',
  'pages.cost.alloc.column.shares': '共有する部門',
  'pages.cost.alloc.share.single': '単一部門',
  'pages.cost.alloc.share.fixed': '固定比率',
  'pages.cost.alloc.share.proportional': '直接コスト比',
  'pages.cost.alloc.form.shareMode.tooltip':
    '単一部門：マッチしたリソース全体を 1 つの部門に帰属させます。固定比率：重みで複数の部門に分割します。直接コスト比：同じアカウント・同じ請求月でこれらの部門が単独帰属しているリソースの費用比で分割し、いずれもない場合は均等分割します',
  'pages.cost.alloc.form.shares.fixed.tooltip':
    '2 ～ 20 部門、重み 1 ～ 10000。各部門の配分比 = 重み ÷ 重みの合計',
  'pages.cost.alloc.form.shares.proportional.tooltip':
    '2 ～ 20 部門。各請求月で同じ請求書アカウント内の単独帰属リソースの費用比で分割し、その月に直接コストがない場合は均等分割します',
  'pages.cost.alloc.form.shares.dept.placeholder': '部門を選択',
  'pages.cost.alloc.form.shares.weight': '重み',
  'pages.cost.alloc.form.shares.percent': '{percent}%',
  'pages.cost.alloc.form.shares.add': '部門を追加',
  'pages.cost.alloc.form.shares.count':
    '共有ルールには 2 ～ {max} 部門が必要です',
  'pages.cost.alloc.form.shares.dept': 'すべての行で部門を選択してください',
  'pages.cost.alloc.form.shares.duplicate': '部門は重複できません',
  'pages.cost.alloc.form.shares.weightRange':
    '重みは 1 ～ {weightMax} の範囲にしてください',
  'pages.cost.alloc.form.conditions.tooltip':
    '1 ～ 10 個の条件で、すべて満たすとマッチします。1 つの条件の複数の値はいずれか 1 つでも当てはまればよく、値は大文字小文字を区別します。CMDB 属性は、請求書リソースをクラウド上のリソース識別子で関連付けた CMDB リソースから取得します',
  'pages.cost.alloc.form.field': '属性を選択',
  'pages.cost.alloc.form.tagKey': 'タグキー',
  'pages.cost.alloc.form.values': '値を入力して Enter。複数入力できます',
  'pages.cost.alloc.form.addCondition': '条件を追加',
  'pages.cost.alloc.form.rule.none': '少なくとも 1 つの条件を追加してください',
  'pages.cost.alloc.form.rule.field': 'すべての条件で属性を選択してください',
  'pages.cost.alloc.form.rule.key': 'クラウドタグの条件にはタグキーが必要です',
  'pages.cost.alloc.form.rule.empty':
    '「いずれかに等しい」「いずれかで始まる」には少なくとも 1 つの値が必要です',
  'pages.cost.alloc.form.rule.tooMany': '各条件の値は最大 {max} 個です',
  'pages.cost.alloc.form.rule.tooLong': '各値は最大 {len} 文字です',
  'pages.cost.alloc.preview': 'マッチをプレビュー',
  'pages.cost.alloc.preview.result':
    '{resources} 個のリソースがマッチ（{scanned} 個を検査）',
  'pages.cost.alloc.preview.truncated':
    'リソースが多すぎるため一部のみ検査しました。実際のマッチ数はさらに多い可能性があります。',
  'pages.cost.alloc.preview.samples': 'サンプル（製品 / リソース識別子）：',
  'pages.cost.alloc.preview.note':
    'プレビューはこの条件自体のみを評価し、前にあるルールは考慮しません。',
  'pages.cost.account.create.title': '請求書アカウントを新規作成',
  'pages.cost.account.edit.title': '請求書アカウントを編集',
  'pages.cost.account.created':
    '作成しました。請求書は開始日からバックフィルされます',
  'pages.cost.account.keyword': '名称または AccessKey ID',
  'pages.cost.account.secretSaved': 'シークレット保存済み',
  'pages.cost.account.column.name': '名称',
  'pages.cost.account.column.provider': 'クラウドプロバイダー',
  'pages.cost.account.column.lastStatus': '直近の取得',
  'pages.cost.account.column.lastSyncTime': '取得時刻',
  'pages.cost.account.column.lastBillDay': '最新の課金日',
  'pages.cost.account.column.lastBillDay.tooltip':
    '保存済みの最新の課金日。日は北京時間で区切ります',
  'pages.cost.account.column.missingDays': '欠落日数',
  'pages.cost.account.column.missingDays.tooltip':
    '直近 62 日（最新 2 日を除く）で請求書の取得に成功していない日数です。システムが自動で補取得しますが、手動での再取得もできます',
  'pages.cost.account.missing.range': '欠けの範囲 {first} ～ {last}',
  'pages.cost.account.action.fillGaps': '欠けを補取得',
  'pages.cost.account.column.pendingTasks': '未処理タスク',
  'pages.cost.account.action.test': 'クレデンシャルのテスト',
  'pages.cost.account.action.sync': '請求書の再取得',
  'pages.cost.account.action.import': '請求書の取り込み',
  'pages.cost.account.action.tasks': '取得履歴',
  'pages.cost.account.action.checks': '月次照合',
  'pages.cost.account.test.running': 'クレデンシャルをテストしています…',
  'pages.cost.account.test.ok':
    'クレデンシャルは利用可能で、請求書を読み取れます',
  'pages.cost.account.test.failed': 'クレデンシャルのテストに失敗しました',
  'pages.cost.account.disable.title':
    '請求書アカウント「{name}」を無効にしますか？',
  'pages.cost.account.disable.description':
    '無効にすると定例の請求書取得を行わなくなります。既存データは保持されます。',
  'pages.cost.account.delete.title':
    '請求書アカウント「{name}」を削除しますか？',
  'pages.cost.account.delete.description':
    'その請求書データもすべて一緒に削除され、元に戻せません。予算から参照されているアカウントは削除できません。',
  'pages.cost.account.form.provider.tooltip':
    'Alibaba Cloud と Tencent Cloud は API で取得します。その他のクラウドやオフラインの請求書は「ファイル取り込み」を選択してください。作成後に変更できません',
  'pages.cost.account.form.hint.aliyun':
    '請求書読み取り専用権限 AliyunBSSReadOnlyAccess が必要です。読み取り専用のサブアカウントを別途作成することをお勧めします。',
  'pages.cost.account.form.hint.tencent':
    '請求書読み取り専用権限 QCloudFinanceBillReadOnlyAccess が必要です。読み取り専用のサブアカウントを別途作成することをお勧めします。',
  'pages.cost.account.form.hint.aws':
    '国際サイトのアカウントです。サブアカウントには IAM 権限 ce:GetCostAndUsage が必要です。Cost Explorer API は呼び出し回数で課金されます（1 回 0.01 米ドル）。明細はサービスとリンクアカウント単位で集計され、リソース識別子・リージョン・タグはありません',
  'pages.cost.account.form.hint.huawei':
    '中国サイトのアカウントです。サブアカウントには権限 BSS Finance ReadOnlyAccess（費用センター読み取り専用）が必要です',
  'pages.cost.account.form.hint.file':
    'ファイル取り込みアカウントにはクレデンシャルがなく、自動取得も行いません。作成後、一覧の「請求書の取り込み」で FOCUS 列名の CSV をアップロードしてください。',
  'pages.cost.account.form.secret.kept':
    '保存済みです。空欄の場合は変更しません',
  'pages.cost.account.form.secret.required': 'シークレットを入力してください',
  'pages.cost.account.form.secret.keyChanged':
    'AccessKey ID を変更したため、シークレットを再入力する必要があります',
  'pages.cost.account.form.currency.tooltip':
    '請求書の通貨。3 桁の大文字英字です。作成後に変更できません。異なる通貨のコストは別々に集計され、換算しません',
  'pages.cost.account.form.syncFrom': '開始日',
  'pages.cost.account.form.syncFrom.tooltip':
    'この日から請求書をバックフィルします。最大 {months} か月前まで遡れます。未入力の場合は先月 1 日から始めます。作成後に変更できません',
  'pages.cost.account.form.syncFrom.placeholder': 'デフォルトは先月 1 日',
  'pages.cost.account.form.enabled.tooltip':
    '無効にすると定例の請求書取得を行わなくなります。既存データは保持されます',
  'pages.cost.account.sync.title': '請求書の再取得：{name}',
  'pages.cost.account.sync.range': '課金日の範囲',
  'pages.cost.account.sync.range.required': '課金日の範囲を選択してください',
  'pages.cost.account.sync.hint':
    '開始日 {from} より前、昨日より後にはできず、最大 {days} 日です。再取得は日単位で置き換えられるため二重計上されません。すでにキューに入っている日は重複登録されません。',
  'pages.cost.account.sync.done': '{count} 件の取得タスクを登録しました',
  'pages.cost.account.import.title': '請求書の取り込み：{name}',
  'pages.cost.account.import.intro':
    'FOCUS 列名の CSV（UTF-8、最大 32 MiB）をアップロードします。通貨は {currency} である必要があります。先に検証し、確認後のみ書き込まれます。1 行でも不正な行があるとファイル全体が拒否されます。',
  'pages.cost.account.import.format': 'ファイル形式の説明を見る',
  'pages.cost.account.import.pick': 'CSV ファイルを選択',
  'pages.cost.account.import.tooLarge': 'ファイルが空か、{size} を超えています',
  'pages.cost.account.import.failed':
    'リクエストに失敗しました。再試行してください',
  'pages.cost.account.import.rejected':
    'ファイルは検証を通過せず、何も書き込まれていません',
  'pages.cost.account.import.rows': 'データ行数',
  'pages.cost.account.import.days': '課金日数',
  'pages.cost.account.import.period': '課金日の期間',
  'pages.cost.account.import.lines': '統合後の明細行数',
  'pages.cost.account.import.replaceNote':
    '確認すると、ファイルに含まれる各課金日が日単位で置き換えられます。これらの日の既存の請求書はファイルの内容が優先されます。',
  'pages.cost.account.import.confirm': '取り込みを確認',
  'pages.cost.account.import.done':
    '取り込み完了：{days} 課金日、{lines} 行の明細',
  'pages.cost.task.title': '取得履歴：{name}',
  'pages.cost.task.column.billingDay': '課金日',
  'pages.cost.task.column.reason': '由来',
  'pages.cost.task.column.attempts': '試行回数',
  'pages.cost.task.column.lineCount': '明細行数',
  'pages.cost.task.column.lastError': '失敗理由',
  'pages.cost.task.column.doneTime': '終了時刻',
  'pages.cost.check.title': '月次照合：{name}',
  'pages.cost.check.intro':
    '月が終わり、その月に未処理の取得タスクがなくなった後、クラウドプロバイダーが提示するその月全体の支払金額とプラットフォームの明細合計を比較します。差額が 1 通貨単位または 1 万分の 1 以内なら一致とみなします。',
  'pages.cost.check.column.month': '月',
  'pages.cost.check.column.providerTotal': 'クラウドプロバイダーの月次金額',
  'pages.cost.check.column.lineTotal': 'プラットフォーム明細合計',
  'pages.cost.check.column.message': '説明',
  'pages.cost.check.column.checkTime': '照合時刻',
  'pages.cost.advisor.restricted':
    '所属または担当する部門名義に帰属するリソースのみ表示しています',
  'pages.cost.advisor.lastScan': '直近のスキャン {time}。毎時スキャンします',
  'pages.cost.advisor.neverScanned':
    'まだスキャンしていません。プラットフォームは毎時 CMDB 内のクラウドリソースをスキャンします',
  'pages.cost.advisor.summary.expiring': '満了間近',
  'pages.cost.advisor.summary.expiring.tooltip':
    'サブスクリプションのリソースが最大の先行日数以内に満了、またはすでに期限切れの場合。未処理のもののみ集計します',
  'pages.cost.advisor.summary.expiring.extra':
    '7 日以内 {soon} · 期限切れ {expired}',
  'pages.cost.advisor.summary.idle': 'アイドルリソース',
  'pages.cost.advisor.summary.idleCost': 'アイドルリソースの直近 30 日の費用',
  'pages.cost.advisor.summary.idleCost.tooltip':
    '請求書におけるこれらのアイドルリソースの直近 30 日の支払金額合計です。複数通貨がある場合は費用が最も大きい通貨のみ集計します。請求書に見つからないリソースは計上されません',
  'pages.cost.advisor.summary.observing': '観察中',
  'pages.cost.advisor.summary.observing.tooltip':
    'アイドルと判定されたものの、まだ観察日数に達していないリソースです。現時点では一覧表示しません',
  'pages.cost.advisor.tab.expiring': '満了間近',
  'pages.cost.advisor.tab.idle': 'アイドルリソース',
  'pages.cost.advisor.status.open': '未処理',
  'pages.cost.advisor.status.ignored': '無視済み',
  'pages.cost.advisor.kind.expiring': '満了間近',
  'pages.cost.advisor.kind.disk': '未接続のクラウドディスク',
  'pages.cost.advisor.kind.eip': '未バインドの Elastic IP',
  'pages.cost.advisor.kind.host': '停止済みのクラウドホスト',
  'pages.cost.advisor.kind.lowUtil': '低使用率のクラウドホスト',
  'pages.cost.advisor.model.cloud_host': 'クラウドホスト',
  'pages.cost.advisor.model.cloud_database': 'クラウドデータベース',
  'pages.cost.advisor.model.cloud_disk': 'クラウドディスク',
  'pages.cost.advisor.model.cloud_eip': 'Elastic IP',
  'pages.cost.advisor.chargeType.prepaid': 'サブスクリプション',
  'pages.cost.advisor.chargeType.postpaid': '従量課金',
  'pages.cost.advisor.chargeType.spot': 'スポット',
  'pages.cost.advisor.chargeType.other': 'その他',
  'pages.cost.advisor.keyword': 'リソース名またはクラウド上のリソース ID',
  'pages.cost.advisor.column.name': 'リソース名',
  'pages.cost.advisor.column.type': 'タイプ',
  'pages.cost.advisor.column.externalId': 'クラウド上のリソース ID',
  'pages.cost.advisor.column.state': '状態',
  'pages.cost.advisor.column.state.tooltip':
    'クラウドプロバイダーが返した状態の原文',
  'pages.cost.advisor.column.chargeType': '支払い方式',
  'pages.cost.advisor.column.expireTime': '満了時刻',
  'pages.cost.advisor.column.idleDays': 'アイドル期間',
  'pages.cost.advisor.column.idleDays.tooltip':
    'プラットフォームが最初にアイドルと判定した時点から起算します',
  'pages.cost.advisor.column.util': 'CPU 使用率',
  'pages.cost.advisor.column.util.tooltip':
    '低使用率のクラウドホスト：直近のスキャン時点で監視における直近数日の平均 CPU 使用率',
  'pages.cost.advisor.column.monthlyCost': '直近 30 日の費用',
  'pages.cost.advisor.column.monthlyCost.tooltip':
    '請求書におけるこのリソースの直近 30 日の支払金額。請求書にこのリソースがない場合は表示されません',
  'pages.cost.advisor.column.owner': '担当者',
  'pages.cost.advisor.column.ignoreReason': '無視の理由',
  'pages.cost.advisor.column.ignoreTime': '無視した時刻',
  'pages.cost.advisor.days': '{days} 日',
  'pages.cost.advisor.daysLeft': '残り {days} 日',
  'pages.cost.advisor.expireToday': '1 日未満',
  'pages.cost.advisor.expired': '期限切れから {days} 日',
  'pages.cost.advisor.action.ignore': '無視',
  'pages.cost.advisor.action.restore': '無視を解除',
  'pages.cost.advisor.ignore.title': '無視：{name}',
  'pages.cost.advisor.ignore.description':
    '無視するとこの項目は集計にもリマインドにも含まれなくなり、「無視済み」で解除できます。リソースが回復して再度現れた場合は改めて一覧表示されます。',
  'pages.cost.advisor.ignore.placeholder': '未入力でも可（例：保有を確認済み）',
  'pages.cost.advisor.ignore.done': '無視しました',
  'pages.cost.advisor.restore.done': '無視を解除しました',
  'pages.cost.advisor.setting.title': '設定',
  'pages.cost.advisor.setting.kinds': '有効にするタイプ',
  'pages.cost.advisor.setting.kinds.tooltip':
    'チェックしていないタイプは表示もリマインドもされません',
  'pages.cost.advisor.setting.expireDays': '満了の先行日数',
  'pages.cost.advisor.setting.expireDays.tooltip':
    '最大の段以内に満了するリソースを一覧表示し、段を越えるたびに 1 回リマインドします。入力後 Enter で追加します',
  'pages.cost.advisor.setting.expireDays.placeholder': '例：30、7、1',
  'pages.cost.advisor.setting.expireDays.rule':
    '1 ～ {max} の整数を 1 ～ {count} 個入力してください。重複はできません',
  'pages.cost.advisor.setting.idleDays': 'アイドル観察日数',
  'pages.cost.advisor.setting.idleDays.tooltip':
    '連続してこれだけの日数アイドルになった時点で一覧表示してリマインドします。0 は発見即一覧表示です',
  'pages.cost.advisor.setting.idleDays.rule':
    '0 ～ {max} の整数を入力してください',
  'pages.cost.advisor.setting.notify': '毎日のリマインド',
  'pages.cost.advisor.setting.notify.tooltip':
    '1 日最大 1 通、午前 9 時以降に送信します。新たに段を越えた満了リソースと、新しく一覧表示されたアイドルリソースのみ対象です',
  'pages.cost.advisor.setting.notifyUsers': 'リマインド先',
  'pages.cost.advisor.setting.notifyUsers.tooltip':
    '最大 20 人。未入力の場合は通知ルート「到期与闲置提醒」が決めます',
  'pages.cost.advisor.setting.util.title': '低使用率のクラウドホスト',
  'pages.cost.advisor.setting.util.datasource': '監視データソース',
  'pages.cost.advisor.setting.util.datasource.tooltip':
    '監視センターで有効になっている Prometheus 互換データソースです。未選択の場合は低使用率を判定しません。「低使用率のクラウドホスト」を有効にする場合は選択が必要です',
  'pages.cost.advisor.setting.util.datasource.placeholder': '判定しない',
  'pages.cost.advisor.setting.util.datasource.rule':
    '「低使用率のクラウドホスト」を有効にするには先に監視データソースを選択してください',
  'pages.cost.advisor.setting.util.percent': 'CPU しきい値',
  'pages.cost.advisor.setting.util.percent.tooltip':
    '直近数日の平均 CPU 使用率がこの割合を下回ると低使用率と判定します。1 ～ 100',
  'pages.cost.advisor.setting.util.days': '見る直近日数',
  'pages.cost.advisor.setting.util.days.tooltip':
    '直近これだけの日数の平均を取ります。1 ～ 30。式の中の {days} はこの数に置き換えられます',
  'pages.cost.advisor.setting.util.expr': 'PromQL 式',
  'pages.cost.advisor.setting.util.expr.tooltip':
    'ホストごとに 1 本の系列を返し、値は CPU 使用率の割合です。空欄の場合は内蔵式（node_exporter の node_cpu_seconds_total）を使います',
  'pages.cost.advisor.setting.util.label': 'ホストアドレスラベル',
  'pages.cost.advisor.setting.util.label.tooltip':
    '系列でホストアドレスを示すラベルです。値は 10.0.0.5 や 10.0.0.5:9100 の形で、CMDB クラウドホストの内網 / 外網 IP と照合します。デフォルトは instance',
  'pages.cost.advisor.setting.util.label.rule':
    'ラベル名は英数字とアンダースコアのみで、数字で始められません',
  'pages.cost.period.title': '請求期間',
  'pages.cost.period.intro':
    'ある月をロックすると、その金額と部門帰属が確定します：再取得と取り込みを受け付けず、その後のルールやリソース属性の変化の影響も受けません。ロックを解除すると現在のルールで再計算します。',
  'pages.cost.period.lockedCount': '{count} か月をロック済み',
  'pages.cost.period.empty': '終了済みの月はまだありません',
  'pages.cost.period.column.month': '月',
  'pages.cost.period.column.totals': '金額',
  'pages.cost.period.column.checks': 'ロック前のチェック',
  'pages.cost.period.status.locked': 'ロック済み',
  'pages.cost.period.status.open': '未ロック',
  'pages.cost.period.noBills': '請求書なし',
  'pages.cost.period.ready': 'ロック可能',
  'pages.cost.period.warn.missing': '{count} アカウント日が欠落',
  'pages.cost.period.warn.mismatch': '{count} アカウントが照合不一致',
  'pages.cost.period.warn.pending': '{count} 件のタスクがキュー中',
  'pages.cost.period.action.lock': 'ロック',
  'pages.cost.period.action.unlock': 'ロック解除',
  'pages.cost.period.blocked.applying':
    '配賦ルールを再適用中です。完了後にロックできます',
  'pages.cost.period.blocked.pending':
    'この月には取得タスクがまだキューに残っています。完了後にロックできます',
  'pages.cost.period.lock.title': '{month} をロック',
  'pages.cost.period.lock.description':
    'ロックするとこの月は再取得も請求書の取り込みもできなくなり、帰属も変化しなくなります。変更が必要な場合は先にロックを解除してください。',
  'pages.cost.period.lock.note': 'メモ',
  'pages.cost.period.lock.note.placeholder': '例：財務が照合済み',
  'pages.cost.period.locked':
    '{month} をロックしました。{resources} 個のリソースの帰属を確定しました',
  'pages.cost.period.unlock.title': '{month} のロックを解除しますか？',
  'pages.cost.period.unlock.description':
    'ロックを解除するとこの月は現在の配賦ルールで再帰属され、金額もその後の再取得によって変化します。',
  'pages.cost.period.unlocked':
    '{month} のロックを解除しました。現在のルールで再計算しています',
  'pages.cost.ci.title': 'コスト',
  'pages.cost.overview.anomalies':
    'この月には {count} 件の未処理の費用異常があります',
  'pages.cost.overview.anomalies.link': '費用異常を表示',
  'pages.cost.overview.drill': 'この項目の明細をリソースコストで表示',
  'pages.cost.overview.compare': '期間比較',
  'pages.cost.overview.compare.previous': '前期間',
  'pages.cost.overview.compare.lastMonth': '先月同時期',
  'pages.cost.overview.compare.lastYear': '前年同時期',
  'pages.cost.overview.compare.summary':
    '当期間 {start} ～ {end} の合計 {total}、比較期間 {baseStart} ～ {baseEnd} の合計 {baseTotal}、変化',
  'pages.cost.overview.compare.baseAmount': '比較期間の金額',
  'pages.cost.overview.compare.delta': '増減額',
  'pages.cost.anomaly.restricted':
    '所属または担当する部門名義の費用異常のみ表示しています（部門ディメンション）',
  'pages.cost.anomaly.lastDetect': '{day} 時点で検出済み。毎時検出します',
  'pages.cost.anomaly.neverDetected':
    'まだ検出していません：請求書の取り込み後、毎時検出します',
  'pages.cost.anomaly.openCount': '範囲内の未処理 {count} 件',
  'pages.cost.anomaly.status.open': '未処理',
  'pages.cost.anomaly.status.handled': '処理済み',
  'pages.cost.anomaly.direction.up': '上昇',
  'pages.cost.anomaly.direction.down': '下降',
  'pages.cost.anomaly.column.day': '課金日',
  'pages.cost.anomaly.column.dim': 'ディメンション',
  'pages.cost.anomaly.column.name': '対象',
  'pages.cost.anomaly.column.actual': '当日の金額',
  'pages.cost.anomaly.column.expected': 'ベースライン',
  'pages.cost.anomaly.column.expected.tooltip':
    '設定のベースライン日数分の、それ以前の日々の金額の中央値',
  'pages.cost.anomaly.column.deviation': '乖離',
  'pages.cost.anomaly.deviation.noBaseline': 'ベースラインが 0',
  'pages.cost.anomaly.column.detectTime': '検出時刻',
  'pages.cost.anomaly.column.handleNote': '処理メモ',
  'pages.cost.anomaly.column.handleTime': '処理時刻',
  'pages.cost.anomaly.drill': 'この日の明細をリソースコストで表示',
  'pages.cost.anomaly.action.handle': '処理済みにする',
  'pages.cost.anomaly.action.reopen': '再オープン',
  'pages.cost.anomaly.handle.title': '処理済みにする：{name}',
  'pages.cost.anomaly.handle.description':
    '{day} の当日 {actual}、ベースライン {expected}。処理済みにするとこの項目は未処理に含まれず、概要のヒントにも表示されなくなります。',
  'pages.cost.anomaly.handle.placeholder':
    '未入力でも可（例：サブスクリプションのホストを 3 台追加）',
  'pages.cost.anomaly.handle.done': '処理済みとしてマークしました',
  'pages.cost.anomaly.reopen.done': '再オープンしました',
  'pages.cost.anomaly.setting.title': '設定',
  'pages.cost.anomaly.setting.enabled': '検出を有効化',
  'pages.cost.anomaly.setting.enabled.tooltip':
    '無効にすると新しい課金日を検出しなくなります。検出済みの異常は保持されます',
  'pages.cost.anomaly.setting.dims': '検出するディメンション',
  'pages.cost.anomaly.setting.dims.tooltip':
    '各ディメンションを値ごとに検出します：製品は製品コード、部門は帰属部門（未配賦を含む）、請求書アカウントはアカウントごと',
  'pages.cost.anomaly.setting.baselineDays': 'ベースライン日数',
  'pages.cost.anomaly.setting.baselineDays.tooltip':
    '当日の金額を、これだけの日前までの日々の金額の中央値と比較します。日数が多いほど安定しますが、緩やかな上昇には鈍感になります',
  'pages.cost.anomaly.setting.thresholdPercent': '乖離しきい値',
  'pages.cost.anomaly.setting.thresholdPercent.tooltip':
    '当日の金額がベースラインよりこの割合だけ上回るまたは下回る場合に異常とします',
  'pages.cost.anomaly.setting.range.rule':
    '{min} ～ {max} の整数を入力してください',
  'pages.cost.anomaly.setting.minAmount': '最小差額',
  'pages.cost.anomaly.setting.minAmount.tooltip':
    '当日の金額とベースラインの差額がこれ以上ある場合に異常とし、小さな金額の変動を無視します。通貨の元の値で比較し、換算しません',
  'pages.cost.anomaly.setting.minAmount.rule':
    '0 以上の金額を入力してください。小数は最大 6 桁です',
  'pages.cost.anomaly.setting.notify': '異常リマインド',
  'pages.cost.anomaly.setting.notify.tooltip':
    '新しい異常を検出したときに 1 通のサマリーを送ります。1 日最大 1 通です',
  'pages.cost.anomaly.setting.notifyUsers.tooltip':
    '最大 20 人。未入力の場合は通知ルート「成本异常提醒」が決めます',
  'pages.cost.digest.create.title': 'レポート計画を新規作成',
  'pages.cost.digest.edit.title': 'レポート計画を編集',
  'pages.cost.digest.column.period': '周期',
  'pages.cost.digest.period.weekly': '毎週',
  'pages.cost.digest.period.monthly': '毎月',
  'pages.cost.digest.column.recipients': '受信者',
  'pages.cost.digest.column.recipients.tooltip':
    '受信者を指定しない場合は通知ルート「定期成本报告」が決めます',
  'pages.cost.digest.recipients.count': '{count} 人',
  'pages.cost.digest.recipients.route': '通知ルートに従う',
  'pages.cost.digest.column.lastPeriod': '直近の送信',
  'pages.cost.digest.neverSent': 'まだ送信していません',
  'pages.cost.digest.column.next': '次回',
  'pages.cost.digest.column.next.tooltip':
    '週次レポートは期間終了後 2 日目に、月次レポートは翌月 7 日に送信します。いずれも午前 9 時以降（北京時間）です',
  'pages.cost.digest.next.period': '期間の開始 {period}',
  'pages.cost.digest.action.send': '今すぐ送信',
  'pages.cost.digest.send.title': '今すぐ送信：{name}',
  'pages.cost.digest.send.description':
    '直近の終了済み期間を今すぐ 1 回送信します。定例送信には影響しません。',
  'pages.cost.digest.send.done': '{period} のレポートを送信しました',
  'pages.cost.digest.disable.title': 'このレポート計画を無効にしますか？',
  'pages.cost.digest.disable.description':
    '無効にしている間は送信しません。再度有効化すると次の期間から再開します。',
  'pages.cost.digest.delete.title': 'このレポート計画を削除しますか？',
  'pages.cost.digest.delete.description':
    '削除すると元に戻せません。送信済みのレポートには影響しません。',
  'pages.cost.digest.form.period.tooltip':
    '毎週：月曜から日曜、火曜に送信。毎月：暦月、翌月 7 日に送信。周期を変更すると次の期間から再開します',
  'pages.cost.digest.form.currency.tooltip': 'この通貨の請求書のみ集計します',
  'pages.cost.digest.form.scope.tooltip':
    '「すべてのコスト」はプラットフォーム内のすべての請求書を集計します。「部門」はその部門（下位を含む）名義に帰属するコストのみ集計します',
  'pages.cost.digest.form.recipients.tooltip':
    '最大 20 人。未入力の場合は通知ルート「定期成本报告」が決めます',
  'pages.cost.ci.total': '合計',
  'pages.cost.ci.hint':
    '直近数か月の支払金額。単位は {currency}。データはコスト管理の請求書からのものです。',
};
