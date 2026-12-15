import telemetryLog from './telemetryLog';
import telemetryTrace from './telemetryTrace';

/** ログとトレース：メニュー / 要素権限 / 列挙 / エラーコード / 設定系ページ（データソース、アクセス範囲、クエリ監査、設定、収集セットアップ） */
export default {
  // メニュー / 要素権限
  'menu.telemetry': 'ログとトレース',
  'menu.telemetry.log': 'ログ検索',
  'menu.telemetry.trace': 'トレース検索',
  'menu.telemetry.datasource': 'データソース',
  'menu.telemetry.collect': '収集のセットアップ',
  'menu.telemetry.scope': 'アクセス範囲',
  'menu.telemetry.audit': 'クエリ監査',
  'menu.telemetry.setting': '検索設定',
  'permission.telemetry.log.save': 'クエリの保存',
  'permission.telemetry.log.native': 'ネイティブクエリ',
  'permission.telemetry.log.export': 'ログのエクスポート',
  'permission.telemetry.log.unmask': '非マスキング内容の表示',
  'permission.telemetry.trace.save': 'クエリの保存',
  'permission.telemetry.trace.unmask': '非マスキング内容の表示',
  'permission.telemetry.datasource.create': 'データソースを新規作成',
  'permission.telemetry.datasource.update':
    'データソースの編集 / 有効化・無効化',
  'permission.telemetry.datasource.delete': 'データソースを削除',
  'permission.telemetry.datasource.test': '接続テスト',
  'permission.telemetry.collect.render': '収集マニフェストの生成',
  'permission.telemetry.scope.manage': 'アクセス範囲の管理',
  'permission.telemetry.setting.link': '関連ルールの管理',
  'permission.telemetry.setting.mask': 'マスキングルールの管理',
  'permission.telemetry.setting.limits': '上限の変更',

  // 列挙
  'enum.telemetry.signal.1': 'ログ',
  'enum.telemetry.signal.2': 'トレース',
  'enum.telemetry.signal.3': '外部リンク',
  'enum.telemetry.kind.elasticsearch': 'Elasticsearch / OpenSearch',
  'enum.telemetry.kind.loki': 'Loki',
  'enum.telemetry.kind.clickhouse': 'ClickHouse',
  'enum.telemetry.kind.jaeger': 'Jaeger',
  'enum.telemetry.kind.tempo': 'Tempo',
  'enum.telemetry.kind.link': '外部リンク',
  'enum.telemetry.health.0': '不明',
  'enum.telemetry.health.1': '正常',
  'enum.telemetry.health.2': '異常',
  'enum.telemetry.authType.1': '認証なし',
  'enum.telemetry.authType.2': 'Basic（ユーザー名 + パスワード）',
  'enum.telemetry.authType.3': 'Bearer（トークン）',
  'enum.telemetry.stdField.time': '時刻',
  'enum.telemetry.stdField.level': 'レベル',
  'enum.telemetry.stdField.message': '本文',
  'enum.telemetry.stdField.service': 'サービス',
  'enum.telemetry.stdField.cluster': 'クラスタ',
  'enum.telemetry.stdField.namespace': '名前空間',
  'enum.telemetry.stdField.pod': 'Pod',
  'enum.telemetry.stdField.host': 'ホスト',
  'enum.telemetry.stdField.trace_id': 'トレース ID',
  'enum.telemetry.filterOp.eq': '等しい',
  'enum.telemetry.filterOp.ne': '等しくない',
  'enum.telemetry.filterOp.in': '次のいずれか',
  'enum.telemetry.filterOp.not_in': '次のいずれでもない',
  'enum.telemetry.filterOp.contains': '含む',
  'enum.telemetry.filterOp.not_contains': '含まない',
  'enum.telemetry.filterOp.regex': '正規表現に一致',
  'enum.telemetry.filterOp.not_regex': '正規表現に不一致',
  'enum.telemetry.filterOp.exists': '値あり',
  'enum.telemetry.filterOp.not_exists': '値なし',
  'enum.telemetry.maskMode.1': '全体を *** に置換',
  'enum.telemetry.maskMode.2': '前後を保持',
  'enum.telemetry.auditStatus.1': '成功',
  'enum.telemetry.auditStatus.2': '失敗',
  'enum.telemetry.auditStatus.3': '拒否',
  'enum.telemetry.auditOp.log.search': 'ログの検索',
  'enum.telemetry.auditOp.log.histogram': 'ログ件数分布',
  'enum.telemetry.auditOp.log.fields': 'ログフィールド一覧',
  'enum.telemetry.auditOp.log.field_values': 'ログフィールド値',
  'enum.telemetry.auditOp.log.context': 'ログコンテキスト',
  'enum.telemetry.auditOp.trace.search': 'トレースの検索',
  'enum.telemetry.auditOp.trace.get': 'トレース詳細',
  'enum.telemetry.auditOp.trace.services': 'トレースサービス一覧',
  'enum.telemetry.auditOp.trace.operations': 'トレース操作一覧',
  'enum.telemetry.collectMode.otel_operator': 'OpenTelemetry Operator 自動注入',
  'enum.telemetry.collectMode.ebpf': 'eBPF（Grafana Beyla）',

  // 共通：リスト区切り、「名前（補足説明）」
  'pages.telemetry.unavailable.title': 'ログ・トレースサービスが利用できません',
  'pages.telemetry.unavailable.desc':
    'サービスが未デプロイか一時的に利用できません。管理者に連絡してください。',
  'pages.telemetry.separator': '、',
  'pages.telemetry.nameWithDetail': '{name}（{detail}）',
  // エラーコード（バックエンド telemetry.v1.ErrorReason）
  'pages.telemetry.error.TELEMETRY_PLANE_UNAVAILABLE':
    'ログ・トレースサービスが未デプロイか一時的に利用できません。管理者に連絡してください',
  'pages.telemetry.error.TELEMETRY_FORBIDDEN':
    'この操作を実行する権限がありません',
  'pages.telemetry.error.TELEMETRY_VERSION_CONFLICT':
    '内容が他の人によって変更されています。更新してから再試行してください',
  'pages.telemetry.error.TELEMETRY_NOT_IMPLEMENTED': 'この機能は未実装です',
  'pages.telemetry.error.TELEMETRY_NOT_FOUND':
    'オブジェクトが存在しないか、データ範囲外です',
  'pages.telemetry.error.TELEMETRY_INVALID_ARGUMENT': 'パラメータが不正です',
  'pages.telemetry.error.TELEMETRY_NAME_EXISTS': 'その名前は既に存在します',
  'pages.telemetry.error.TELEMETRY_SECRET_UNAVAILABLE':
    '資格情報の暗号化サービスが利用できません。管理者に鍵設定の確認を依頼してください',
  'pages.telemetry.error.TELEMETRY_SECRET_REQUIRED':
    'アドレスのスキーム・ホスト・ポートが変更されたため、資格情報とリクエストヘッダーの値を再入力する必要があります',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NOT_FOUND':
    'データソースが存在しません',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NAME_EXISTS':
    'そのデータソース名は既に存在します',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_IN_USE':
    'データソースはまだ参照されています',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_DISABLED':
    'データソースは無効化されています',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_UNREACHABLE':
    'データソースにアクセスできません',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_ADDRESS_BLOCKED':
    'このアドレスはアウトバウンドポリシーで拒否されました。管理者に許可されたアドレス範囲の確認を依頼してください',
  'pages.telemetry.error.TELEMETRY_QUERY_INVALID': 'クエリ条件が不正です',
  'pages.telemetry.error.TELEMETRY_QUERY_TIMEOUT':
    'クエリがタイムアウトしました。時間範囲を狭めるかフィルターを追加して再試行してください',
  'pages.telemetry.error.TELEMETRY_RANGE_TOO_LARGE':
    '時間範囲がデータソースで許容される範囲を超えています',
  'pages.telemetry.error.TELEMETRY_SCOPE_DENIED':
    'このデータソースに検索できるデータ範囲がありません。管理者にアクセス範囲の設定を依頼してください',
  'pages.telemetry.error.TELEMETRY_SCOPE_TOO_COMPLEX':
    'あなたのデータ範囲が複雑すぎて、このデータソースでは実行できません。管理者にアクセス範囲ルールの統合を依頼してください',
  'pages.telemetry.error.TELEMETRY_BUSY':
    '同時実行のクエリが多すぎます。しばらくしてから再試行してください',
  'pages.telemetry.error.TELEMETRY_UNSUPPORTED':
    'この種類のデータソースはこの操作に対応していません',
  'pages.telemetry.error.TELEMETRY_AUDIT_UNAVAILABLE':
    'クエリ監査を一時的に記録できません。しばらくしてから再試行してください',

  // 共通
  'pages.telemetry.common.description': '説明',
  'pages.telemetry.common.yes': 'はい',
  'pages.telemetry.action.enable': '有効化',
  'pages.telemetry.action.disable': '無効化',
  'pages.telemetry.link.viewLogs': 'ログを表示',
  'pages.telemetry.link.viewTraces': 'トレースを表示',
  'pages.telemetry.link.historyLogs': '過去のログ',
  'pages.telemetry.link.relatedLogs': '関連ログを表示',
  'pages.telemetry.link.logsColumn': 'ログ',

  // データソース
  'pages.telemetry.datasource.column.name': '名前',
  'pages.telemetry.datasource.column.kind': '種類',
  'pages.telemetry.datasource.column.signal': 'シグナル',
  'pages.telemetry.datasource.column.env': '環境',
  'pages.telemetry.datasource.column.url': 'アドレス',
  'pages.telemetry.datasource.column.health': 'ヘルス状態',
  'pages.telemetry.datasource.column.healthTime': '最終ヘルスチェック',
  'pages.telemetry.datasource.search.placeholder': '名前 / アドレス',
  'pages.telemetry.datasource.disabledSuffix': '（無効）',
  'pages.telemetry.datasource.create.title': 'データソースを新規作成',
  'pages.telemetry.datasource.edit.title': 'データソース「{name}」の編集',
  'pages.telemetry.datasource.test': '接続テスト',
  'pages.telemetry.datasource.testing': 'テスト中…',
  'pages.telemetry.datasource.test.ok': '接続成功、所要時間 {ms} ms',
  'pages.telemetry.datasource.test.failed': '接続失敗（所要時間 {ms} ms）',
  'pages.telemetry.datasource.disable.title':
    'データソース「{name}」を無効化しますか？',
  'pages.telemetry.datasource.disable.description':
    '無効化するとこのデータソースはクエリできず、ヘルスチェックも行われず、関連する遷移も宛先として解決されなくなります。設定は保持され、いつでも再度有効化できます。',
  'pages.telemetry.datasource.delete.title':
    'データソース「{name}」を削除しますか？',
  'pages.telemetry.datasource.delete.description':
    '削除すると元に戻せません。アクセス範囲ルール・関連ルール・保存済みクエリから参照されているデータソースは削除できません。',
  'pages.telemetry.datasource.delete.inUse.title':
    'データソースが使用中のため削除できません',
  'pages.telemetry.datasource.delete.inUse.hint':
    '参照しているアクセス範囲ルール・関連ルール・公共の保存済みクエリを先に削除または変更してください（個人の保存済みクエリは自動的に紐解除されます）。当面使わないだけなら、無効化に切り替えてください。',
  'pages.telemetry.datasource.readonlyAccount':
    '読み取り専用アカウントを使用してください。このモジュールはクエリのみで書き込みを行わないため、アカウントには対応するインデックス・テーブル・テナントの読み取り権限のみが必要です。',
  'pages.telemetry.datasource.section.connection': '接続',
  'pages.telemetry.datasource.section.kind': '{kind} の設定',
  'pages.telemetry.datasource.section.mapping': 'フィールドマッピング',
  'pages.telemetry.datasource.section.scope': 'データ範囲の方式',
  'pages.telemetry.datasource.section.scope.hint':
    '誰がこのデータソースでどのデータを検索できるかはアクセス範囲ルールで決まります。ここでは、ユーザーがコンテナプラットフォームで持つ範囲を含めるかどうかを設定します。',
  'pages.telemetry.datasource.section.limits': '上限',
  'pages.telemetry.datasource.section.limits.hint':
    '空欄の場合はデフォルト値を使用します。',
  'pages.telemetry.datasource.section.link': 'リンクアドレス',
  'pages.telemetry.datasource.form.url': 'アドレス',
  'pages.telemetry.datasource.form.url.hint':
    'バックエンドのルートアドレス。クエリ API のパスは含まず、パスプレフィックスは付けられます。',
  'pages.telemetry.datasource.form.url.rule':
    'http:// または https:// で始まり、空白文字を含まない必要があります',
  'pages.telemetry.datasource.form.url.noExtras':
    'アドレスにユーザー名・パスワード、クエリパラメータ、# フラグメントは付けられません',
  'pages.telemetry.datasource.form.url.privateHost':
    'これはループバック・プライベート・リンクローカルアドレスです。アクセス可否はプラットフォームのアウトバウンドポリシーで決まり、拒否された場合は保存時に「このアドレスはアウトバウンドポリシーで拒否されました」と表示されます。',
  'pages.telemetry.datasource.form.authType': '認証方式',
  'pages.telemetry.datasource.form.authType.clickhouse':
    'ClickHouse のユーザー名とパスワードは Basic で入力してください。',
  'pages.telemetry.datasource.form.timeout': 'リクエストタイムアウト（ミリ秒）',
  'pages.telemetry.datasource.form.username': 'ユーザー名',
  'pages.telemetry.datasource.form.password': 'パスワード',
  'pages.telemetry.datasource.form.token': 'トークン',
  'pages.telemetry.datasource.form.secret.kept':
    '設定済み。空欄の場合は現行値を継続使用',
  'pages.telemetry.datasource.form.secret.required':
    '資格情報を入力してください',
  'pages.telemetry.datasource.form.secret.addressChanged':
    'アドレスのスキーム・ホスト・ポートが変更されました。資格情報を再入力してください',
  'pages.telemetry.datasource.form.headers': 'カスタムリクエストヘッダー',
  'pages.telemetry.datasource.form.headers.tooltip':
    '毎回のリクエストに付加するヘッダー。最大 20 個（例：ゲートウェイが要求する X-API-Key）。値は暗号化して保存され、保存後は再表示されません。Authorization、Cookie、Host、Content-Type などは設定できません。',
  'pages.telemetry.datasource.form.headers.key': 'ヘッダー名',
  'pages.telemetry.datasource.form.headers.value': '値',
  'pages.telemetry.datasource.form.headers.kept':
    '設定済み。空欄の場合は現行値を継続使用',
  'pages.telemetry.datasource.form.headers.add': 'ヘッダーを追加',
  'pages.telemetry.datasource.form.headers.rule':
    'ヘッダー名は空欄・重複・不正文字が使えず（最大 64 文字）、Authorization、Cookie、Host、Content-Type などにはできません。値は最大 1024 文字です',
  'pages.telemetry.datasource.form.headers.valueRequired':
    'ヘッダーの値を入力してください',
  'pages.telemetry.datasource.form.headers.maskLiteral':
    'ヘッダーの値に ****** は使用できません',
  'pages.telemetry.datasource.form.headers.addressChanged':
    'アドレスのスキーム・ホスト・ポートが変更されたため、ヘッダーの値を再入力してください',
  'pages.telemetry.datasource.form.tlsSkipVerify': 'TLS 証明書の検証をスキップ',
  'pages.telemetry.datasource.form.tlsSkipVerify.tooltip':
    'バックエンドが自己署名証明書を使用する場合にオンにします。オンにすると証明書を検証しなくなるため、内部ネットワークでの使用を推奨します。',
  'pages.telemetry.datasource.form.env.tooltip':
    '環境ラベル（例：prod、test）。表示と絞り込みにのみ使用されます。',
  'pages.telemetry.datasource.form.enabled.tooltip':
    '無効化するとクエリできず、ヘルスチェックも行われません。',
  'pages.telemetry.datasource.form.es.index': 'インデックスパターン',
  'pages.telemetry.datasource.form.es.index.tooltip':
    '検索対象のインデックス。ワイルドカードが使用でき、複数はカンマ区切りです（例：logs-*）。',
  'pages.telemetry.datasource.form.es.index.rule':
    '使用できるのは英数字と _ . * , : - + などのインデックス名文字のみで、空白は使えません',
  'pages.telemetry.datasource.form.es.flavor': 'ディストリビューション',
  'pages.telemetry.datasource.form.loki.parser': '行パーサー',
  'pages.telemetry.datasource.form.loki.parser.tooltip':
    'ログ行が JSON または logfmt 形式の場合は対応するパーサーを選択してください。パースされたフィールドはフィルターに使えます。プレーンテキストは「パースしない」を選択してください。',
  'pages.telemetry.datasource.form.loki.parser.none': 'パースしない',
  'pages.telemetry.datasource.form.tenant': 'テナント',
  'pages.telemetry.datasource.form.tenant.tooltip':
    'マルチテナンシーを有効にしている場合はテナント ID を入力すると、X-Scope-OrgID リクエストヘッダーで送信されます。無効の場合は空欄にしてください。',
  'pages.telemetry.datasource.form.tenant.rule':
    '使用できるのは英数字と _ . | - のみです',
  'pages.telemetry.datasource.form.ch.database': 'データベース名',
  'pages.telemetry.datasource.form.ch.table': 'テーブル名',
  'pages.telemetry.datasource.form.ch.schema': 'テーブル構造',
  'pages.telemetry.datasource.form.ch.schema.tooltip':
    'OpenTelemetry Collector の ClickHouse エクスポーターが作成した otel_logs テーブルは「OpenTelemetry」を選択してください。自分で作成したテーブルは「カスタム」を選択すると、列名はすべてフィールドマッピングから取られます。',
  'pages.telemetry.datasource.form.ch.schema.otel': 'OpenTelemetry',
  'pages.telemetry.datasource.form.ch.schema.custom': 'カスタム',
  'pages.telemetry.datasource.form.ch.attrsColumn': 'ログ属性列',
  'pages.telemetry.datasource.form.ch.resourceColumn': 'リソース属性列',
  'pages.telemetry.datasource.form.ch.mapColumn.tooltip':
    '属性を格納する Map 型列の列名。なければ空欄にしてください。',
  'pages.telemetry.datasource.form.ident.rule':
    '英字またはアンダースコアで始まり、英数字とアンダースコアのみを使用してください',
  'pages.telemetry.datasource.form.k8sScope':
    'コンテナプラットフォームの範囲を取り込む',
  'pages.telemetry.datasource.form.k8sScope.tooltip':
    'オンにすると、ユーザーがコンテナプラットフォームで見られるクラスタと名前空間のデータをこのデータソースで検索できるようになり、ロールごとにアクセス範囲ルールを設定する必要がなくなります。',
  'pages.telemetry.datasource.form.k8sScope.needNamespace':
    '先にフィールドマッピングで「名前空間」に対応するフィールドを設定してください',
  'pages.telemetry.datasource.form.k8sScope.needCluster':
    'フィールドマッピングで「クラスタ」に対応するフィールドを設定するか、下の「所属クラスタ」を入力してください',
  'pages.telemetry.datasource.form.k8sCluster': '所属クラスタ',
  'pages.telemetry.datasource.form.k8sCluster.tooltip':
    'このデータソースが単一クラスタのデータのみを格納する場合は、そのクラスタのコンテナプラットフォームでの登録名を入力してください。範囲にクラスタフィールドは不要になります。複数クラスタのデータを格納する場合は空欄にしてください。',
  'pages.telemetry.datasource.form.limits.default': 'デフォルト {value}',
  'pages.telemetry.datasource.form.limits.maxRangeHours':
    '最大時間範囲（時間）',
  'pages.telemetry.datasource.form.limits.maxRangeHours.tooltip':
    '1 回のクエリの時間範囲はこれを超えられません。最大 8760。',
  'pages.telemetry.datasource.form.limits.concurrency': '同時クエリ数',
  'pages.telemetry.datasource.form.limits.concurrency.tooltip':
    'このデータソースで同時に実行できるクエリ数。最大 100。バックエンドを保護するためのものです。',
  'pages.telemetry.datasource.form.limits.pageSize': '1 ページの行数',
  'pages.telemetry.datasource.form.limits.pageSize.tooltip':
    'ログ検索で 1 回に読み込む行数。最大 500。',
  'pages.telemetry.datasource.form.limits.maxRows': '取得可能な最大行数',
  'pages.telemetry.datasource.form.limits.maxRows.tooltip':
    '1 回の検索でページング込みで取得できる最大行数。最大 100000。',
  'pages.telemetry.datasource.form.link.hint':
    '外部リンク型データソースはこのプラットフォームではクエリされず、遷移先として既存システムのアドレスをレンダリングするだけです。使用できるプレースホルダー：',
  'pages.telemetry.datasource.form.link.hint.tail':
    '時刻は Unix ミリ秒で、値は URL エンコードされます。',
  'pages.telemetry.datasource.form.link.logUrlTemplate':
    'ログアドレステンプレート',
  'pages.telemetry.datasource.form.link.traceUrlTemplate':
    'トレースアドレステンプレート',
  'pages.telemetry.datasource.form.link.required':
    '2 つのアドレステンプレートのうち少なくとも 1 つを入力してください',

  // フィールドマッピング
  'pages.telemetry.mapping.hint.log':
    '標準フィールドをバックエンドの実際のフィールド名に対応付けます。マッピングされていない標準フィールドはフィルター・アクセス範囲・関連遷移に使えません。「時刻」「本文」はログの並び順と表示を決定します。',
  'pages.telemetry.mapping.hint.trace':
    'スパンのリソース属性または属性のキーを入力します。マッピングされていない標準フィールドはアクセス範囲と関連遷移に使えません。',
  'pages.telemetry.mapping.unmapped': '未マッピング',
  'pages.telemetry.mapping.rule':
    '英字、アンダースコア、@ で始まり、英数字と _ . @ / - のみ。最大 128 文字',
  'pages.telemetry.mapping.preset.placeholder':
    'コレクターのプリセットから入力',
  'pages.telemetry.mapping.preset.hint':
    'プリセットは各コレクターのデフォルト設定でのフィールド名です。入力後、実際のフィールドと照合してください。',
  'pages.telemetry.mapping.preset.applied':
    '「{name}」のデフォルトのフィールド名で入力しました',
  'pages.telemetry.mapping.preset.fluentbit': 'Fluent Bit',
  'pages.telemetry.mapping.preset.vector': 'Vector',
  'pages.telemetry.mapping.preset.promtail': 'Promtail',
  'pages.telemetry.mapping.preset.otel': 'OpenTelemetry',

  // アクセス範囲
  'pages.telemetry.scope.intro.title': 'アクセス範囲ルールの適用方法',
  'pages.telemetry.scope.intro.none':
    'ルールが 1 つもないロールはデータを検索できません（システム管理者は制限されません）。',
  'pages.telemetry.scope.intro.union':
    '1 つのルール内の条件はすべて同時に満たす必要があります。複数ルール・複数ロールの範囲は和集合になります。',
  'pages.telemetry.scope.intro.k8s':
    'データソースで「コンテナプラットフォームの範囲を取り込む」がオンの場合、ユーザーがコンテナプラットフォームで見られるクラスタと名前空間も範囲に含まれます。',
  'pages.telemetry.scope.column.role': 'ロール',
  'pages.telemetry.scope.column.datasource': 'データソース',
  'pages.telemetry.scope.column.conditions': '条件',
  'pages.telemetry.scope.allDatasources': '全データソース',
  'pages.telemetry.scope.unrestricted': '無制限',
  'pages.telemetry.scope.roleDeleted': 'ロール削除済み',
  'pages.telemetry.scope.datasourceDeleted': 'データソース削除済み',
  'pages.telemetry.scope.create.title': '範囲ルールを新規作成',
  'pages.telemetry.scope.edit.title': '範囲ルールを編集',
  'pages.telemetry.scope.disable.title': 'この範囲ルールを無効化しますか？',
  'pages.telemetry.scope.disable.description':
    '無効化するとこのルールは範囲を付与しなくなります。このルールのみで範囲を得ているユーザーは対応するデータを検索できなくなります。',
  'pages.telemetry.scope.delete.title': 'この範囲ルールを削除しますか？',
  'pages.telemetry.scope.delete.description':
    '削除すると元に戻せません。このルールのみで範囲を得ているユーザーは対応するデータを検索できなくなります。',
  'pages.telemetry.scope.form.datasource.tooltip':
    '空欄の場合、このルールは全データソースに適用されます。',
  'pages.telemetry.scope.form.conditions.tooltip':
    '各条件は「フィールドの値が列挙した値のいずれか」を意味し、すべての条件を同時に満たす必要があります。データソースに条件で使うフィールドのマッピングがない場合、このルールはそのデータソースには適用されません。',
  'pages.telemetry.scope.form.conditions.field': 'フィールド',
  'pages.telemetry.scope.form.conditions.values':
    '値を入力して Enter、複数入力できます',
  'pages.telemetry.scope.form.conditions.add': '条件を追加',
  'pages.telemetry.scope.form.conditions.unrestricted':
    '条件が追加されていません：このロールは選択したデータソースで無制限となり、全データを検索できます。',
  'pages.telemetry.scope.form.conditions.rule.key':
    '条件のフィールドを選択してください',
  'pages.telemetry.scope.form.conditions.rule.duplicate':
    '同じフィールドは 1 回しか使えません',
  'pages.telemetry.scope.form.conditions.rule.empty':
    '各条件には少なくとも 1 つの値が必要です',
  'pages.telemetry.scope.form.conditions.rule.tooMany':
    '各条件の値は最大 500 個です',
  'pages.telemetry.scope.form.conditions.rule.tooLong':
    '各値は最大 253 文字です',

  // クエリ監査
  'pages.telemetry.audit.timeRange.required': '時間範囲を選択してください',
  'pages.telemetry.audit.timeRange.max': '時間範囲は最大 {days} 日です',
  'pages.telemetry.audit.column.time': 'クエリ時刻',
  'pages.telemetry.audit.column.user': 'ユーザー',
  'pages.telemetry.audit.search.user': 'ユーザー名',
  'pages.telemetry.audit.column.datasource': 'データソース',
  'pages.telemetry.audit.column.signal': 'シグナル',
  'pages.telemetry.audit.column.op': '操作',
  'pages.telemetry.audit.column.status': '結果',
  'pages.telemetry.audit.column.reason': '理由',
  'pages.telemetry.audit.column.reasonCode': 'エラーコード',
  'pages.telemetry.audit.column.rows': '返却行数',
  'pages.telemetry.audit.column.dropped': '範囲外で破棄',
  'pages.telemetry.audit.column.dropped.tooltip':
    'バックエンドが返したがユーザーのデータ範囲外のため破棄された行数です。通常は 0。0 より大きい場合はデータソースのフィールドマッピングと範囲条件が一致していません。',
  'pages.telemetry.audit.column.duration': '所要時間（ms）',
  'pages.telemetry.audit.column.clientIp': '送信元 IP',
  'pages.telemetry.audit.column.queryRange': 'クエリの時間範囲',
  'pages.telemetry.audit.column.id': 'レコード ID',
  'pages.telemetry.audit.filter.export': 'エクスポートのみ表示',
  'pages.telemetry.audit.filter.native': 'ネイティブクエリのみ表示',
  'pages.telemetry.audit.filter.unmask': '原文表示のみ表示',
  'pages.telemetry.audit.tag.unmask': '原文表示',
  'pages.telemetry.audit.tag.export': 'エクスポート',
  'pages.telemetry.audit.tag.native': 'ネイティブクエリ',
  'pages.telemetry.audit.query.empty': 'クエリ条件は記録されていません',

  // 設定
  'pages.telemetry.setting.tab.link': '関連ルール',
  'pages.telemetry.setting.tab.mask': 'マスキングルール',
  'pages.telemetry.setting.tab.limits': '上限',
  'pages.telemetry.setting.limits.loadFailed': '設定の読み込みに失敗しました',
  'pages.telemetry.setting.limits.defaultRangeMinutes':
    'デフォルト時間範囲（分）',
  'pages.telemetry.setting.limits.defaultRangeMinutes.hint':
    '検索ページを開いたときにデフォルトで直近どれだけをクエリするかです。範囲 {min} ～ {max}、デフォルト {fallback}。',
  'pages.telemetry.setting.limits.queryTimeoutSeconds':
    'クエリタイムアウト（秒）',
  'pages.telemetry.setting.limits.queryTimeoutSeconds.hint':
    '1 回のクエリがこれを超えると中止されます。範囲 {min} ～ {max}、デフォルト {fallback}。',
  'pages.telemetry.setting.limits.userConcurrency':
    'ユーザーごとの同時クエリ数',
  'pages.telemetry.setting.limits.userConcurrency.hint':
    '各ユーザーが同時に実行できるクエリ数で、超えたリクエストは拒否されます。範囲 {min} ～ {max}、デフォルト {fallback}。',
  'pages.telemetry.setting.limits.exportMaxRows': '1 回のエクスポート行数上限',
  'pages.telemetry.setting.limits.exportMaxRows.hint':
    '1 回のエクスポートで最大何行をエクスポートするかです。範囲 {min} ～ {max}、デフォルト {fallback}。',
  'pages.telemetry.setting.limits.tailMaxMinutes':
    'ライブテイルの最長時間（分）',
  'pages.telemetry.setting.limits.tailMaxMinutes.hint':
    'ライブテイルはこの時間に達すると自動停止します。範囲 {min} ～ {max}、デフォルト {fallback}。',
  'pages.telemetry.setting.limits.auditRetentionDays': 'クエリ監査の保持日数',
  'pages.telemetry.setting.limits.auditRetentionDays.hint':
    '保持期間を過ぎた監査レコードは削除されます。範囲 {min} ～ {max}、デフォルト {fallback}。',

  // 関連ルール
  'pages.telemetry.link.column.name': '名前',
  'pages.telemetry.link.column.signal': '遷移先',
  'pages.telemetry.link.column.priority': '優先度',
  'pages.telemetry.link.column.match': 'マッチ条件',
  'pages.telemetry.link.column.datasource': 'データソース',
  'pages.telemetry.link.column.fieldMap': 'フィールド対応',
  'pages.telemetry.link.fallback': 'フォールバック（常にマッチ）',
  'pages.telemetry.link.fieldMap.same': '同名フィールドは直接対応',
  'pages.telemetry.link.datasourceDeleted': 'データソース削除済み',
  'pages.telemetry.link.create.title': '関連ルールを新規作成',
  'pages.telemetry.link.edit.title': '関連ルール「{name}」の編集',
  'pages.telemetry.link.disable.title':
    '関連ルール「{name}」を無効化しますか？',
  'pages.telemetry.link.disable.description':
    '無効化すると遷移はこのルールにマッチしなくなります。他のルールがマッチしない場合、他のページのログ / トレース入口は対応するデータを開けなくなります。',
  'pages.telemetry.link.delete.title': '関連ルール「{name}」を削除しますか？',
  'pages.telemetry.link.delete.description':
    '削除すると元に戻せません。他のルールがマッチしない場合、他のページのログ / トレース入口は対応するデータを開けなくなります。',
  'pages.telemetry.link.form.priority.tooltip':
    '0 ～ 1000。数値が大きいほど先にマッチします。同じ場合は先に作成された方が優先されます。',
  'pages.telemetry.link.form.datasource.tooltip':
    'マッチ時に使用するデータソース：「遷移先」と同じ種類のデータソース、または外部リンク型データソースです。',
  'pages.telemetry.link.form.match.tooltip':
    'これらのキーの値がすべて列挙した値のいずれかに入っていればマッチします（例：cluster が prod-1 に含まれる）。条件を付けなければフォールバックルールになり、どのコンテキストにもマッチします。',
  'pages.telemetry.link.form.match.key': 'コンテキストキー（例：cluster）',
  'pages.telemetry.link.form.match.values':
    '値を入力して Enter、複数入力できます',
  'pages.telemetry.link.form.match.add': 'マッチ条件を追加',
  'pages.telemetry.link.form.match.rule.key':
    'コンテキストキーは小文字英字で始まり、小文字英字・数字・アンダースコアのみで最大 32 文字である必要があります',
  'pages.telemetry.link.form.match.rule.duplicate':
    '同じコンテキストキーは 1 回しか使えません',
  'pages.telemetry.link.form.match.rule.empty':
    '各条件には少なくとも 1 つの値が必要です',
  'pages.telemetry.link.form.match.rule.tooMany': '各条件の値は最大 50 個です',
  'pages.telemetry.link.form.match.rule.tooLong': '各値は最大 253 文字です',
  'pages.telemetry.link.form.fieldMap.tooltip':
    'コンテキストキーがデータソースのどのフィールドに対応するか（標準フィールドのキーまたはバックエンドの生のフィールド名）。ここに列挙していないコンテキストキーは、標準フィールドと同名のものはその標準フィールドに直接対応し、それ以外は無視されます。',
  'pages.telemetry.link.form.fieldMap.key': 'コンテキストキー（例：pod）',
  'pages.telemetry.link.form.fieldMap.value':
    'フィールド（例：pod または kubernetes.pod_name）',
  'pages.telemetry.link.form.fieldMap.add': 'フィールド対応を追加',
  'pages.telemetry.link.form.fieldMap.rule':
    'コンテキストキーは小文字英字で始まり、小文字英字・数字・アンダースコアのみで重複不可。フィールドは有効なフィールド名である必要があります',
  'pages.telemetry.link.resolve.title': 'シミュレーション',
  'pages.telemetry.link.resolve.hint':
    'コンテキストのキーと値の組を入力すると、現在のルールでどのデータソースに解決され、どのフィルター条件に変換されるかを確認できます。結果はあなた自身のデータ範囲で計算されます。',
  'pages.telemetry.link.resolve.traceId': 'トレース ID（任意）',
  'pages.telemetry.link.resolve.key': 'コンテキストキー',
  'pages.telemetry.link.resolve.value': '値',
  'pages.telemetry.link.resolve.add': 'コンテキストを追加',
  'pages.telemetry.link.resolve.run': 'シミュレーション',
  'pages.telemetry.link.resolve.contextRule':
    'コンテキストキーは小文字英字で始まり、小文字英字・数字・アンダースコアのみで重複不可。値は最大 253 文字です',
  'pages.telemetry.link.resolve.traceIdRule':
    'トレース ID は 1 ～ 64 桁の 16 進数である必要があります',
  'pages.telemetry.link.resolve.unmatched': 'マッチなし',
  'pages.telemetry.link.resolve.unmatched.hint':
    '考えられる原因：このコンテキストにマッチするルールがない、マッチしたデータソースが無効化されている、またはマッチしたデータソースであなたにデータ範囲がありません。',
  'pages.telemetry.link.resolve.filters': 'フィルター条件',
  'pages.telemetry.link.resolve.noFilters':
    '変換されたフィルター条件はありません',
  'pages.telemetry.link.resolve.externalUrl': 'リンクアドレス',

  // マスキングルール
  'pages.telemetry.mask.intro':
    'マスキングは結果を返す前にログ本文・フィールド値・トレース属性に適用され、変更後最大 30 秒で反映されます。内蔵ルールは有効化 / 無効化のみ可能で、ルールは最大 50 件です。マスキングは正規表現のマッチに依存するため、形が固定された内容しか防げず、アプリケーションで機密情報を出力しないことの代わりにはなりません。',
  'pages.telemetry.mask.column.name': '名前',
  'pages.telemetry.mask.column.pattern': '正規表現',
  'pages.telemetry.mask.column.mode': '置換方式',
  'pages.telemetry.mask.column.datasources': '対象データソース',
  'pages.telemetry.mask.column.fields': '対象フィールド',
  'pages.telemetry.mask.builtin': '内蔵',
  'pages.telemetry.mask.allDatasources': '全データソース',
  'pages.telemetry.mask.allFields': '本文と全フィールド',
  'pages.telemetry.mask.mode.keep': '先頭 {head} 文字と末尾 {tail} 文字を保持',
  'pages.telemetry.mask.create.title': 'マスキングルールを新規作成',
  'pages.telemetry.mask.edit.title': 'マスキングルール「{name}」の編集',
  'pages.telemetry.mask.disable.title':
    'マスキングルール「{name}」を無効化しますか？',
  'pages.telemetry.mask.disable.description':
    '無効化すると、このルールがマスキングしていた内容が検索結果にそのまま表示されます。',
  'pages.telemetry.mask.delete.title':
    'マスキングルール「{name}」を削除しますか？',
  'pages.telemetry.mask.delete.description':
    '削除すると元に戻せません。このルールがマスキングしていた内容が検索結果にそのまま表示されます。',
  'pages.telemetry.mask.form.pattern.tooltip':
    'Go RE2 構文。先読み・後読みと後方参照は使えず、最大 512 文字で、空文字列にはマッチしません。マッチした断片は置換方式に従って処理されます。',
  'pages.telemetry.mask.form.keepHead': '先頭の保持文字数',
  'pages.telemetry.mask.form.keepTail': '末尾の保持文字数',
  'pages.telemetry.mask.form.datasources.rule':
    'データソースは最大 {max} 個選択できます',
  'pages.telemetry.mask.form.fields.tooltip':
    'これらのフィールドにのみ適用されます。message はログ本文を指し、それ以外はフィールドまたは属性のキーを入力します。空欄の場合は本文と全フィールドの値が対象です。',
  'pages.telemetry.mask.form.fields.rule':
    '最大 {max} 個。それぞれ有効なフィールド名である必要があります',
  'pages.telemetry.mask.preview.title': 'サンプルプレビュー',
  'pages.telemetry.mask.preview.placeholder':
    'サンプルテキストを貼り付けると、上の正規表現と置換方式でマスキングした結果を確認できます（保存はされません）',
  'pages.telemetry.mask.preview.run': 'プレビュー',
  'pages.telemetry.mask.preview.matches': '{count} 箇所マッチ',

  // 収集セットアップ
  'pages.telemetry.collect.title': '収集マニフェストの生成',
  'pages.telemetry.collect.notes.title': '開始前の注意',
  'pages.telemetry.collect.note.restart_required':
    '自動注入は新しく作成された Pod にのみ有効です。アノテーション追加後、ワークロードをローリング再起動してください。',
  'pages.telemetry.collect.note.overhead':
    '収集には CPU、メモリ、起動時間への追加コストが伴います。サンプリング率が高いほどオーバーヘッドも大きくなります。',
  'pages.telemetry.collect.note.verify_non_prod':
    'まず非本番環境で検証し、関係する開発者に事前に告知してから本番へ展開することをお勧めします。',
  'pages.telemetry.collect.note.notify_developers':
    'セットアップはアプリケーションの起動方法を変えます。関係する開発者に事前に告知してください。',
  'pages.telemetry.collect.note.operator_required':
    'まずクラスターに OpenTelemetry Operator をインストールする必要があります。',
  'pages.telemetry.collect.note.cert_manager_required':
    'OpenTelemetry Operator は cert-manager に依存するため、先にインストールしてください。',
  'pages.telemetry.collect.note.privileged':
    'eBPF 収集には特権コンテナとホスト PID 名前空間が必要です。クラスターのセキュリティポリシーで許可されていることを確認してください。',
  'pages.telemetry.collect.note.kernel_version':
    'eBPF 収集にはノードカーネルのバージョン要件があります。ノードカーネルが Beyla の要件を満たしているか先に確認してください。',
  'pages.telemetry.collect.note.sampling':
    'サンプリング率は保持するトレースの量を決めます。率が低いと散発的な問題が採取されないことがあります。',
  'pages.telemetry.collect.note.logs_disabled':
    'ログ受信アドレスが入力されていないため、マニフェストにログ収集は含まれません。',
  'pages.telemetry.collect.form.mode': 'セットアップ方式',
  'pages.telemetry.collect.mode.otel_operator.desc':
    'OpenTelemetry Operator が各言語のエージェントを Pod に自動注入します。コード変更不要で、Java、Python、Node.js、.NET に対応します。最も完全なデータが得られますが、ワークロードの再起動が必要です。',
  'pages.telemetry.collect.mode.ebpf.desc':
    'Grafana Beyla を DaemonSet としてデプロイし、カーネルレイヤーで HTTP / gRPC 呼び出しを観測します。アプリの変更も再起動も不要で、任意の言語に対応します。入口と出口の呼び出しのみで、アプリ内部のスパンはありません。',
  'pages.telemetry.collect.form.namespace': 'インストール先の名前空間',
  'pages.telemetry.collect.form.namespace.tooltip':
    '収集コンポーネントをクラスターのどの名前空間にインストールするかです。',
  'pages.telemetry.collect.form.namespace.rule':
    '有効な名前空間名である必要があります：小文字英字・数字・ - で、英字または数字で始まり終わり、最大 63 文字',
  'pages.telemetry.collect.form.clusterName': 'クラスター名',
  'pages.telemetry.collect.form.clusterName.tooltip':
    '収集データの k8s.cluster.name 属性に書き込まれます。アクセス範囲と関連ルールで使うクラスター名と一致させてください。',
  'pages.telemetry.collect.form.clusterName.rule':
    '使用できるのは英数字と - _ . のみで、英字または数字で始まり終わり、最大 63 文字です',
  'pages.telemetry.collect.form.tracesEndpoint': 'トレース受信アドレス',
  'pages.telemetry.collect.form.endpoint.tooltip':
    'バックエンドの OTLP 受信アドレスです。HTTP は完全なアドレス、gRPC は ホスト:ポート で入力してください。',
  'pages.telemetry.collect.form.endpoint.rule':
    'アドレスに空白文字を含めることはできません',
  'pages.telemetry.collect.form.logsEndpoint': 'ログ受信アドレス',
  'pages.telemetry.collect.form.logsEndpoint.tooltip':
    'ログの OTLP 受信アドレスです。空欄の場合はログを収集しません。',
  'pages.telemetry.collect.form.metricsRemoteWrite':
    'メトリクス Remote Write アドレス',
  'pages.telemetry.collect.form.metricsRemoteWrite.tooltip':
    '入力すると、リクエスト量・エラー率・所要時間のメトリクスがトレースから生成され、この Prometheus Remote Write アドレスに書き込まれます。空欄の場合は生成されません。',
  'pages.telemetry.collect.form.metricsRemoteWrite.rule':
    'http:// または https:// で始まり、空白文字を含まない必要があります',
  'pages.telemetry.collect.form.samplingRatio': 'サンプリング率',
  'pages.telemetry.collect.form.samplingRatio.tooltip':
    '0 ～ 1。デフォルトは 0.1（トレースの 10 分の 1 を保持）。',
  'pages.telemetry.collect.form.languages': '自動注入する言語',
  'pages.telemetry.collect.form.languages.tooltip':
    '選択した言語ごとに注入アノテーションを生成し、対応するワークロードの Pod テンプレートに追加します。',
  'pages.telemetry.collect.language.java': 'Java',
  'pages.telemetry.collect.language.python': 'Python',
  'pages.telemetry.collect.language.nodejs': 'Node.js',
  'pages.telemetry.collect.language.dotnet': '.NET',
  'pages.telemetry.collect.form.resources':
    '収集コンポーネントのリソース割り当て',
  'pages.telemetry.collect.form.resources.default': 'デフォルト',
  'pages.telemetry.collect.form.cpuRequest': 'CPU リクエスト',
  'pages.telemetry.collect.form.cpuLimit': 'CPU 上限',
  'pages.telemetry.collect.form.memoryRequest': 'メモリリクエスト',
  'pages.telemetry.collect.form.memoryLimit': 'メモリ上限',
  'pages.telemetry.collect.form.cpu.rule': '例：100m または 0.5',
  'pages.telemetry.collect.form.memory.rule': '例：128Mi または 1Gi',
  'pages.telemetry.collect.render': 'マニフェストを生成',
  'pages.telemetry.collect.result': '生成されたマニフェスト',
  'pages.telemetry.collect.result.empty': 'ファイルは生成されませんでした',
  'pages.telemetry.collect.download': 'ダウンロード',
  'pages.telemetry.collect.fileKind.helm_values': 'Helm values',
  'pages.telemetry.collect.fileKind.helm_values.hint':
    'Helm Chart のインストール時に -f で指定します。',
  'pages.telemetry.collect.fileKind.manifest': 'Kubernetes マニフェスト',
  'pages.telemetry.collect.fileKind.manifest.hint':
    'kubectl apply -f でクラスターに適用します。',
  'pages.telemetry.collect.fileKind.annotation': '注入アノテーション',
  'pages.telemetry.collect.fileKind.annotation.hint':
    'ワークロードの Pod テンプレートの annotations に追加し、ローリング再起動してください。',
  'pages.telemetry.collect.fileKind.command': 'コマンド',
  'pages.telemetry.collect.fileKind.command.hint':
    'クラスターにアクセスできるターミナルで順に実行してください。',
  'pages.telemetry.collect.coverage.title': '収集状況',
  'pages.telemetry.collect.coverage.logDatasource': 'ログデータソースを選択',
  'pages.telemetry.collect.coverage.traceDatasource':
    'トレースデータソースを選択',
  'pages.telemetry.collect.coverage.range': '最新 {hours} 時間',
  'pages.telemetry.collect.coverage.refresh': '更新',
  'pages.telemetry.collect.coverage.pick':
    'ログデータソースと（または）トレースデータソースを選択すると、各サービスにログがあるか、トレースがあるかを確認できます',
  'pages.telemetry.collect.coverage.summary':
    '合計 {total} サービスのうち、{noLogs} 件にログがなく、{noTraces} 件にトレースがありません。自分のデータ範囲内のサービスのみ集計しています。',
  'pages.telemetry.collect.coverage.truncated':
    'サービス数が 500 を超えるため、先頭の 500 件のみ表示します',
  'pages.telemetry.collect.coverage.service': 'サービス',
  'pages.telemetry.collect.coverage.logs': 'ログ',
  'pages.telemetry.collect.coverage.traces': 'トレース',
  'pages.telemetry.collect.coverage.has': 'あり',
  'pages.telemetry.collect.coverage.none': 'なし',

  ...telemetryLog,
  ...telemetryTrace,
};
