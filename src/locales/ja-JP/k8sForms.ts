/** コンテナプラットフォーム · リソース作成 / 編集フォーム（ワークロード、設定、ネットワーク、ストレージ、RBAC などのウィザード用テキスト） */
export default {
  'pages.k8s.forms.common.set': '設定済み',
  'pages.k8s.forms.common.unset': '未設定',
  'pages.k8s.forms.common.name': '名前',
  'pages.k8s.forms.common.name.required': '名前を入力してください',
  'pages.k8s.forms.common.name.maxLength': '名前は最大63文字です',
  'pages.k8s.forms.common.name.maxLength253': '名前は最大253文字です',
  'pages.k8s.forms.common.name.pattern':
    '名前には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.common.name.dnsLabel':
    '名前には小文字、数字、ハイフン（-）のみ使用でき、小文字または数字で開始および終了する必要があり、最大63文字です',
  'pages.k8s.forms.common.namespace': '名前空間',
  'pages.k8s.forms.common.namespace.required': '名前空間を選択してください',
  'pages.k8s.forms.common.namespace.placeholder':
    'リソースを作成する名前空間を選択',
  'pages.k8s.forms.common.labels': 'ラベル',
  'pages.k8s.forms.common.annotations': 'アノテーション',
  'pages.k8s.forms.common.metadata': 'メタデータ',
  'pages.k8s.forms.common.addMetadata': 'メタデータを追加',
  'pages.k8s.forms.common.advanced': '詳細設定',
  'pages.k8s.forms.common.current': '現在',
  'pages.k8s.forms.common.yes': 'はい',
  'pages.k8s.forms.common.no': 'いいえ',
  'pages.k8s.forms.common.type': 'タイプ',
  'pages.k8s.forms.common.type.required': 'タイプを選択してください',
  'pages.k8s.forms.common.select': '選択してください',
  'pages.k8s.forms.common.labelKey': 'ラベルキー',
  'pages.k8s.forms.common.labelValue': 'ラベル値',
  'pages.k8s.forms.common.key.required': 'キーを入力してください',
  'pages.k8s.forms.common.key.maxLength': 'キーは最大253文字です',
  'pages.k8s.forms.common.key.pattern':
    'キーには文字、数字、ドット（.）、アンダースコア（_）、ハイフン（-）のみ使用できます',
  'pages.k8s.forms.common.deleteLabel': 'ラベルを削除',
  'pages.k8s.forms.common.deleteAnnotation': 'アノテーションを削除',
  'pages.k8s.forms.common.labelKeyFirst':
    '既存のラベルのキーを先に入力してください。',
  'pages.k8s.forms.common.annotationKeyFirst':
    '既存のアノテーションのキーを先に入力してください。',
  'pages.k8s.forms.common.username': 'ユーザー名',
  'pages.k8s.forms.common.username.required': 'ユーザー名を入力してください',
  'pages.k8s.forms.common.password': 'パスワード',
  'pages.k8s.forms.common.password.required': 'パスワードを入力してください',
  'pages.k8s.forms.common.accessMode': 'アクセスモード',
  'pages.k8s.forms.common.accessMode.required':
    'アクセスモードを選択してください',
  'pages.k8s.forms.common.data': 'データ',
  'pages.k8s.forms.common.editData': 'データを編集',
  'pages.k8s.forms.common.addData': 'データを追加',
  'pages.k8s.forms.common.deleteData': 'データを削除',
  'pages.k8s.forms.common.dataKeyDuplicate': 'データキーは重複できません',
  'pages.k8s.forms.common.storage': 'ストレージ設定',
  'pages.k8s.forms.common.capacity': '容量',
  'pages.k8s.forms.common.capacity.required': '容量を入力してください',
  'pages.k8s.forms.common.volumeName.required':
    'ボリューム名を入力してください',
  'pages.k8s.forms.common.volumeMode.required':
    'ボリュームモードを選択してください',
  'pages.k8s.forms.common.storageClass': 'ストレージクラス',
  'pages.k8s.forms.common.empty': 'なし',
  'pages.k8s.forms.common.hidden': '非表示',
  'pages.k8s.forms.common.port.required': 'ポートを入力してください',
  'pages.k8s.forms.common.port.range': 'ポートの範囲は1-65535です',
  'pages.k8s.forms.common.deletePort': 'ポートを削除',
  'pages.k8s.forms.common.protocol.required': 'プロトコルを選択してください',
  'pages.k8s.forms.common.command': 'コマンド',
  'pages.k8s.forms.common.container': 'コンテナ',
  'pages.k8s.forms.common.user': 'ユーザー',
  'pages.k8s.forms.common.podSelector': 'Podセレクター',
  'pages.k8s.forms.common.noResources': '利用可能なリソースが見つかりません',
  'pages.k8s.forms.common.editSettings': '設定を編集',
  'pages.k8s.forms.common.yaml.nameNamespaceRequired':
    'YAMLにはmetadata.nameとmetadata.namespaceを含める必要があります',
  'pages.k8s.forms.common.yaml.nameRequired':
    'YAMLにはmetadata.nameを含める必要があります',
  'pages.k8s.forms.common.yaml.invalidObject':
    'YAMLの形式が正しくありません。内容は有効なリソースオブジェクトである必要があります',
  'pages.k8s.forms.common.yaml.invalid':
    'YAMLの形式が正しくないか、有効なリソースオブジェクトではありません。確認して再試行してください',
  'pages.k8s.forms.common.yaml.kindMismatch':
    'YAMLのkindは{kind}である必要があります',
  'pages.k8s.forms.common.yaml.apiVersionMismatch':
    'YAMLのapiVersionは{apiVersion}である必要があります',
  'pages.k8s.forms.workload.container.delete': 'コンテナを削除',
  'pages.k8s.forms.workload.container.delete.content':
    'コンテナ「{name}」を削除してもよろしいですか？このコンテナの設定とストレージのマウント設定も一緒に削除されます。',
  'pages.k8s.forms.workload.container.delete.aria': '{name}を削除',
  'pages.k8s.forms.workload.container.new': '新規コンテナ',
  'pages.k8s.forms.workload.container.add': 'コンテナを追加',
  'pages.k8s.forms.workload.container.add.description':
    'コンテナの設定をカスタマイズしてコンテナを作成します',
  'pages.k8s.forms.workload.container.edit': 'コンテナ設定を編集',
  'pages.k8s.forms.workload.container.edit.aria': '{name}の設定を編集',
  'pages.k8s.forms.workload.container.keepOne': 'コンテナは最低1つ必要です',
  'pages.k8s.forms.workload.container.image.line': 'イメージ：{image}',
  'pages.k8s.forms.workload.container.image.unset': '未入力',
  'pages.k8s.forms.workload.container.noLimit': '上限なし',
  'pages.k8s.forms.workload.container.noResourceLimit': 'リソース上限なし',
  'pages.k8s.forms.workload.container.replicas': 'Podレプリカ数',
  'pages.k8s.forms.workload.container.replicas.decrease':
    'Podレプリカ数を減らす',
  'pages.k8s.forms.workload.container.replicas.increase':
    'Podレプリカ数を増やす',
  'pages.k8s.forms.workload.container.replicas.required':
    'レプリカ数を入力してください',
  'pages.k8s.forms.workload.container.command.required':
    'コマンドを入力してください',
  'pages.k8s.forms.workload.container.command.placeholder': '例: /bin/sh',
  'pages.k8s.forms.workload.container.arg.delete': '引数を削除',
  'pages.k8s.forms.workload.container.args': '引数',
  'pages.k8s.forms.workload.container.args.add': '引数を追加',
  'pages.k8s.forms.workload.container.args.placeholder':
    '引数を入力してください',
  'pages.k8s.forms.workload.container.args.help':
    'コンテナ起動コマンドの引数です。1項目に1つの引数を入力します。引数の内容はそのまま渡されます（カンマやスペースを含められます）。',
  'pages.k8s.forms.workload.container.settings': 'コンテナ設定',
  'pages.k8s.forms.workload.container.settings.description':
    'コンテナのイメージ、名前、タイプ、コンピュートリソースを設定します',
  'pages.k8s.forms.workload.container.image.tooltip':
    'プライベートレジストリを使用するには、先にレジストリのSecretを作成する必要があります',
  'pages.k8s.forms.workload.container.image.required':
    'コンテナイメージを入力してください',
  'pages.k8s.forms.workload.container.image.placeholder':
    'イメージ名またはパス。例: nginx:latest',
  'pages.k8s.forms.workload.container.name': 'コンテナ名',
  'pages.k8s.forms.workload.container.name.required':
    'コンテナ名を入力してください',
  'pages.k8s.forms.workload.container.name.maxLength':
    'コンテナ名は最大63文字です',
  'pages.k8s.forms.workload.container.name.pattern':
    'コンテナ名には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.workload.container.name.duplicate':
    'コンテナ名は既に存在します',
  'pages.k8s.forms.workload.container.name.placeholder':
    '例: container-ab12cd34',
  'pages.k8s.forms.workload.container.type': 'コンテナタイプ',
  'pages.k8s.forms.workload.container.type.worker': 'ワークコンテナ',
  'pages.k8s.forms.workload.container.type.required':
    'コンテナタイプを選択してください',
  'pages.k8s.forms.workload.container.ports': 'ポート設定',
  'pages.k8s.forms.workload.container.ports.description':
    'コンテナへのアクセスに使用するポートを設定します。',
  'pages.k8s.forms.workload.container.ports.protocolHint':
    'HTTP/HTTPSは送信時にTCPコンテナポートのプロトコルとして生成されます。',
  'pages.k8s.forms.workload.container.ports.name.maxLength':
    'ポート名は最大15文字です',
  'pages.k8s.forms.workload.container.ports.name.pattern':
    'ポート名には小文字、数字、ハイフン（-）のみ使用できます',
  'pages.k8s.forms.workload.container.ports.name.placeholder': '例: http-0',
  'pages.k8s.forms.workload.container.ports.containerPort': 'コンテナポート',
  'pages.k8s.forms.workload.container.ports.containerPort.required':
    'コンテナポートを入力してください',
  'pages.k8s.forms.workload.container.ports.add': 'ポートを追加',
  'pages.k8s.forms.workload.container.required': '必須',
  'pages.k8s.forms.workload.container.protocol': 'プロトコル',
  'pages.k8s.forms.workload.container.path': 'パス',
  'pages.k8s.forms.workload.container.path.required': 'パスを入力してください',
  'pages.k8s.forms.workload.container.http.scheme.aria': 'リクエストスキーム',
  'pages.k8s.forms.workload.container.http.path.aria': 'リクエストパス',
  'pages.k8s.forms.workload.container.http.port.aria': 'リクエストポート',
  'pages.k8s.forms.workload.container.resources.cpuRequest': 'CPUリクエスト',
  'pages.k8s.forms.workload.container.resources.cpuRequest.exceedsLimit':
    'CPUリクエストはCPU上限を超えることはできません',
  'pages.k8s.forms.workload.container.resources.cpuLimit': 'CPU上限',
  'pages.k8s.forms.workload.container.resources.memoryRequest':
    'メモリリクエスト',
  'pages.k8s.forms.workload.container.resources.memoryRequest.exceedsLimit':
    'メモリリクエストはメモリ上限を超えることはできません',
  'pages.k8s.forms.workload.container.resources.memoryLimit': 'メモリ上限',
  'pages.k8s.forms.workload.container.resources.noRequest': 'リクエストなし',
  'pages.k8s.forms.workload.container.pullPolicy.ifNotPresent':
    'ローカルイメージを優先',
  'pages.k8s.forms.workload.container.pullPolicy.ifNotPresent.description':
    '必要なイメージがローカルに存在する場合、ローカルイメージを優先して使用します。',
  'pages.k8s.forms.workload.container.pullPolicy.always': '毎回イメージを取得',
  'pages.k8s.forms.workload.container.pullPolicy.always.description':
    'Podの作成および更新時に、毎回新しいイメージの取得を試みます。',
  'pages.k8s.forms.workload.container.pullPolicy.never':
    'ローカルイメージのみ使用',
  'pages.k8s.forms.workload.container.pullPolicy.never.description':
    'ローカルイメージのみ使用します。必要なイメージがローカルに存在しない場合、コンテナは異常になります。',
  'pages.k8s.forms.workload.container.healthCheck': 'ヘルスチェック',
  'pages.k8s.forms.workload.container.healthCheck.description':
    'プローブを追加してコンテナの健全性を定期的にチェックします。',
  'pages.k8s.forms.workload.container.lifecycle': 'ライフサイクル管理',
  'pages.k8s.forms.workload.container.lifecycle.description':
    'コンテナの起動後または終了前に実行するアクションを設定し、環境チェックやグレースフル終了を行います。',
  'pages.k8s.forms.workload.container.lifecycle.postStart': '起動後アクション',
  'pages.k8s.forms.workload.container.lifecycle.postStart.description':
    'コンテナ起動後に実行するアクションを設定します。',
  'pages.k8s.forms.workload.container.lifecycle.preStop': '終了前アクション',
  'pages.k8s.forms.workload.container.lifecycle.preStop.description':
    'コンテナ終了前に実行するアクションを設定します。',
  'pages.k8s.forms.workload.container.lifecycle.command.help':
    '1項目にコマンドの引数を1つ入力します。例: /bin/sh、-c、実行するスクリプト。',
  'pages.k8s.forms.workload.container.lifecycle.remove': 'アクションを削除',
  'pages.k8s.forms.workload.container.lifecycle.add': 'アクションを追加',
  'pages.k8s.forms.workload.container.handler.httpGet': 'HTTPリクエスト',
  'pages.k8s.forms.workload.container.handler.tcpSocket': 'TCPポート',
  'pages.k8s.forms.workload.container.startupCommand.description':
    'コンテナ起動時に実行するコマンドをカスタマイズします。デフォルトでは、コンテナ起動時にイメージのデフォルトコマンドが実行されます。',
  'pages.k8s.forms.workload.container.startupCommand.add': 'コマンドを追加',
  'pages.k8s.forms.workload.container.startupCommand.help':
    'コンテナの起動コマンドです。1項目に1つの引数を入力します。例: /bin/sh、-c。',
  'pages.k8s.forms.workload.container.env.description':
    'コンテナに環境変数を追加します。',
  'pages.k8s.forms.workload.container.env.source.custom': 'カスタム',
  'pages.k8s.forms.workload.container.env.source.configMap': 'ConfigMapから',
  'pages.k8s.forms.workload.container.env.source.secret': 'Secretから',
  'pages.k8s.forms.workload.container.env.source.required':
    'ソースを選択してください',
  'pages.k8s.forms.workload.container.env.resource': 'リソース',
  'pages.k8s.forms.workload.container.env.resource.required':
    'リソースを選択してください',
  'pages.k8s.forms.workload.container.env.resourceKey': 'リソース内のキー',
  'pages.k8s.forms.workload.container.env.resourceKey.required':
    'リソース内のキーを選択してください',
  'pages.k8s.forms.workload.container.env.key.pattern':
    'キーには文字、数字、アンダースコアのみ使用でき、数字で開始できません',
  'pages.k8s.forms.workload.container.env.delete': '環境変数を削除',
  'pages.k8s.forms.workload.container.env.add': '環境変数を追加',
  'pages.k8s.forms.workload.container.env.helper.prefix':
    '要件を満たすConfigMapやSecretがない場合は、',
  'pages.k8s.forms.workload.container.env.helper.createConfigMap':
    'ConfigMapを作成',
  'pages.k8s.forms.workload.container.env.helper.or': 'または',
  'pages.k8s.forms.workload.container.env.helper.createSecret': 'Secretを作成',
  'pages.k8s.forms.workload.container.env.helper.suffix': '。',
  'pages.k8s.forms.workload.container.securityContext':
    'コンテナセキュリティコンテキスト',
  'pages.k8s.forms.workload.container.securityContext.description':
    'コンテナの権限設定をカスタマイズします。',
  'pages.k8s.forms.workload.container.resizePolicy': 'Resizeポリシー',
  'pages.k8s.forms.workload.container.resizePolicy.description':
    'Kubernetes 1.35+でCPUやメモリをインプレースで変更する際に、コンテナの再起動が必要かどうかを宣言します。',
  'pages.k8s.forms.workload.container.resizePolicy.cpu': 'CPU変更ポリシー',
  'pages.k8s.forms.workload.container.resizePolicy.memory':
    'メモリ変更ポリシー',
  'pages.k8s.forms.workload.container.resizePolicy.notRequired': '再起動不要',
  'pages.k8s.forms.workload.container.resizePolicy.restartContainer':
    'コンテナを再起動',
  'pages.k8s.forms.workload.container.resizePolicy.placeholder':
    'デフォルトは再起動不要',
  'pages.k8s.forms.workload.container.resizePolicy.help':
    'PodのrestartPolicyがNeverの場合、コンテナのresizePolicyは再起動不要のままにする必要があります。',
  'pages.k8s.forms.workload.container.syncTimezone':
    'ホストのタイムゾーンを同期',
  'pages.k8s.forms.workload.container.syncTimezone.description':
    'コンテナとホストのタイムゾーンを同期します。',
  'pages.k8s.forms.workload.container.probe.liveness': 'Livenessチェック',
  'pages.k8s.forms.workload.container.probe.liveness.description':
    'コンテナが生存しているかをチェックします。',
  'pages.k8s.forms.workload.container.probe.readiness': 'Readinessチェック',
  'pages.k8s.forms.workload.container.probe.readiness.description':
    'コンテナがリクエストを処理できるかをチェックします。',
  'pages.k8s.forms.workload.container.probe.startup': 'Startupチェック',
  'pages.k8s.forms.workload.container.probe.startup.description':
    'コンテナが正常に起動したかをチェックします。',
  'pages.k8s.forms.workload.container.probe.initialDelay': '初期遅延（s）',
  'pages.k8s.forms.workload.container.probe.initialDelay.min':
    '初期遅延の最小値は0です',
  'pages.k8s.forms.workload.container.probe.initialDelay.description':
    'コンテナ起動後、プローブ開始までの遅延時間です。',
  'pages.k8s.forms.workload.container.probe.timeout': 'タイムアウト（s）',
  'pages.k8s.forms.workload.container.probe.timeout.min':
    'タイムアウトの最小値は0です',
  'pages.k8s.forms.workload.container.probe.timeout.description':
    'プローブのタイムアウト時間です。プローブがタイムアウトすると、チェックは失敗とみなされます。整数である必要があり、最小値は0です。',
  'pages.k8s.forms.workload.container.probe.period': 'チェック間隔（s）',
  'pages.k8s.forms.workload.container.probe.period.min':
    'チェック間隔の最小値は1です',
  'pages.k8s.forms.workload.container.probe.period.description':
    'チェックを実行する間隔です。整数である必要があり、最小値は1です。',
  'pages.k8s.forms.workload.container.probe.successThreshold': '成功しきい値',
  'pages.k8s.forms.workload.container.probe.successThreshold.min':
    '成功しきい値の最小値は1です',
  'pages.k8s.forms.workload.container.probe.successThreshold.description':
    'チェック失敗後に再び成功とみなされるのに必要な最小の連続成功回数です。最小値は1です。LivenessプローブとStartupプローブでは、この値は1である必要があります。',
  'pages.k8s.forms.workload.container.probe.failureThreshold': '失敗しきい値',
  'pages.k8s.forms.workload.container.probe.failureThreshold.min':
    '失敗しきい値の最小値は1です',
  'pages.k8s.forms.workload.container.probe.failureThreshold.description':
    'チェック成功後に再び失敗とみなされるのに必要な最小の連続失敗回数です。最小値は1です。',
  'pages.k8s.forms.workload.container.probe.timing.required':
    '{label}を入力してください',
  'pages.k8s.forms.workload.container.probe.command.placeholder': '例: cat',
  'pages.k8s.forms.workload.container.probe.command.help':
    '1項目にコマンドの引数を1つ入力します。例: cat、/tmp/healthy。',
  'pages.k8s.forms.workload.container.probe.remove': 'プローブを削除',
  'pages.k8s.forms.workload.container.probe.add': 'プローブを追加',
  'pages.k8s.forms.workload.container.security.capability.delete':
    '{label}ケイパビリティを削除',
  'pages.k8s.forms.workload.container.security.access': 'アクセス制御',
  'pages.k8s.forms.workload.container.security.privileged.description':
    'ホスト上のrootユーザーとしてコンテナプロセスを実行します。',
  'pages.k8s.forms.workload.container.security.allowPrivilegeEscalation':
    '特権昇格を許可',
  'pages.k8s.forms.workload.container.security.allowPrivilegeEscalation.description':
    'コンテナプロセスが親プロセスより多くの特権を取得することを許可します。特権モードが有効な場合、このオプションはデフォルトで有効になります。',
  'pages.k8s.forms.workload.container.security.readOnlyRootFilesystem':
    'ルートディレクトリを読み取り専用にする',
  'pages.k8s.forms.workload.container.security.readOnlyRootFilesystem.description':
    'コンテナファイルシステムのルートディレクトリを読み取り専用に設定します。',
  'pages.k8s.forms.workload.container.security.userGroup': 'ユーザーとグループ',
  'pages.k8s.forms.workload.container.security.runAsNonRoot':
    '非rootユーザーでの実行のみ許可',
  'pages.k8s.forms.workload.container.security.runAsNonRoot.description':
    'コンテナを起動する前に、rootユーザーとして実行されるかどうかをチェックします。rootユーザーとして実行される場合はコンテナを起動しません。',
  'pages.k8s.forms.workload.container.security.runAsUser.placeholder':
    'ユーザーIDを入力してください',
  'pages.k8s.forms.workload.container.security.runAsUser.help':
    'コンテナプロセスのエントリポイントを実行するUIDです。デフォルトはイメージのメタデータで指定されたUIDです。',
  'pages.k8s.forms.workload.container.security.group': 'グループ',
  'pages.k8s.forms.workload.container.security.runAsGroup.placeholder':
    'グループIDを入力してください',
  'pages.k8s.forms.workload.container.security.runAsGroup.help':
    'コンテナプロセスのエントリポイントを実行するGIDです。デフォルトはコンテナランタイムのデフォルトGIDです。',
  'pages.k8s.forms.workload.container.security.seLinux': 'SELinuxコンテキスト',
  'pages.k8s.forms.workload.container.security.seLinux.level': 'レベル',
  'pages.k8s.forms.workload.container.security.seLinux.level.placeholder':
    'SELinuxレベルを入力してください',
  'pages.k8s.forms.workload.container.security.seLinux.role.placeholder':
    'SELinuxロールを入力してください',
  'pages.k8s.forms.workload.container.security.seLinux.type.placeholder':
    'SELinuxタイプを入力してください',
  'pages.k8s.forms.workload.container.security.seLinux.user.placeholder':
    'SELinuxユーザーを入力してください',
  'pages.k8s.forms.workload.container.security.capabilities': 'ケイパビリティ',
  'pages.k8s.forms.workload.container.security.capabilities.add.placeholder':
    '例: NET_ADMIN',
  'pages.k8s.forms.workload.container.security.capabilities.drop.placeholder':
    '例: ALL',
  'pages.k8s.forms.workload.container.security.seccomp': 'Seccompプロファイル',
  'pages.k8s.forms.workload.container.security.seccomp.type':
    'プロファイルタイプ',
  'pages.k8s.forms.workload.container.security.seccomp.type.placeholder':
    'Seccompタイプを選択してください',
  'pages.k8s.forms.workload.container.security.seccomp.localhost':
    'ローカルプロファイルパス',
  'pages.k8s.forms.workload.container.security.seccomp.localhost.required':
    'ローカルプロファイルパスを入力してください',
  'pages.k8s.forms.workload.container.security.seccomp.localhost.placeholder':
    '例: profiles/audit.json',
  'pages.k8s.forms.workload.container.security.seccomp.help':
    'RuntimeDefaultはコンテナランタイムのデフォルト設定を使用します。Localhostはノード上の設定ファイルパスの入力が必要です。',
  'pages.k8s.forms.workload.step.pod': 'Pod設定',
  'pages.k8s.forms.workload.selectField': '{label}を選択してください',
  'pages.k8s.forms.workload.listSeparator': '、',
  'pages.k8s.forms.workload.metadata.description':
    'リソースにメタデータを追加します',
  'pages.k8s.forms.workload.check.containersRequired':
    '先にコンテナを追加し、コンテナ名とイメージを入力してください',
  'pages.k8s.forms.workload.check.workerContainerRequired':
    'ワークコンテナを最低1つ追加してください',
  'pages.k8s.forms.workload.check.containerNameDuplicate':
    'コンテナ名は重複できません',
  'pages.k8s.forms.workload.check.nameNamespaceRequired':
    '先に名前と名前空間を入力してください',
  'pages.k8s.forms.workload.yaml.invalid':
    'YAMLの形式が正しくありません。確認して再試行してください',
  'pages.k8s.forms.workload.yaml.invalidObject':
    'YAMLの内容は有効なリソースオブジェクトである必要があります',
  'pages.k8s.forms.workload.termination.title': 'Podのグレースフル終了',
  'pages.k8s.forms.workload.termination.enable':
    'Podのグレースフル終了を有効にする',
  'pages.k8s.forms.workload.termination.tip':
    'コンテナ終了前の待機時間を設定します。タイムアウト後、コンテナは強制終了されます。',
  'pages.k8s.forms.workload.termination.description':
    'コンテナ終了前の待機時間を設定します。',
  'pages.k8s.forms.workload.termination.config': '終了設定',
  'pages.k8s.forms.workload.termination.gracePeriod': '終了猶予時間 (s)',
  'pages.k8s.forms.workload.termination.gracePeriod.required':
    '終了猶予時間を入力してください',
  'pages.k8s.forms.workload.podMetadata.tip':
    'Podレプリカにメタデータを追加します。',
  'pages.k8s.forms.workload.node.role.controlPlane':
    'コントロールプレーンノード',
  'pages.k8s.forms.workload.node.role.worker': 'ワーカーノード',
  'pages.k8s.forms.workload.node.status.unschedulable': 'スケジュール不可',
  'pages.k8s.forms.workload.node.assign': 'ノードを指定',
  'pages.k8s.forms.workload.node.assign.description':
    'レプリカを特定のノードに割り当てます。',
  'pages.k8s.forms.workload.node.select': 'ノードを選択',
  'pages.k8s.forms.workload.node.select.description':
    'Podレプリカを特定のノードに割り当てます。ラベルでノードを選択するか、手動でノードを指定できます',
  'pages.k8s.forms.workload.node.selector.add': 'ノードセレクターを追加',
  'pages.k8s.forms.workload.node.selector.delete': 'ノードセレクターを削除',
  'pages.k8s.forms.workload.node.selector.keyFirst':
    '既存のノードセレクターのキーを先に入力してください。',
  'pages.k8s.forms.workload.scheduling.label': 'Podスケジューリングルール',
  'pages.k8s.forms.workload.scheduling.tip':
    'Podレプリカをノードにスケジューリングするルールを設定します',
  'pages.k8s.forms.workload.scheduling.default': 'デフォルトルール',
  'pages.k8s.forms.workload.scheduling.default.description':
    'デフォルトのルールに従ってPodレプリカをノードにスケジューリングします。',
  'pages.k8s.forms.workload.scheduling.spread': '分散スケジューリング',
  'pages.k8s.forms.workload.scheduling.spread.description':
    'できるだけPodレプリカを異なるノードにスケジューリングします。',
  'pages.k8s.forms.workload.scheduling.centralized': '集中スケジューリング',
  'pages.k8s.forms.workload.scheduling.centralized.description':
    'できるだけPodレプリカを同じノードにスケジューリングします。',
  'pages.k8s.forms.workload.scheduling.custom': 'カスタムルール',
  'pages.k8s.forms.workload.scheduling.custom.description':
    'カスタムルールに従ってPodレプリカをノードにスケジューリングします。',
  'pages.k8s.forms.workload.scheduling.type.affinity':
    'ターゲットと同じノードにスケジュール',
  'pages.k8s.forms.workload.scheduling.type.antiAffinity':
    'ターゲットから離れたノードにスケジュール',
  'pages.k8s.forms.workload.scheduling.strategy.preferred': 'なるべく一致',
  'pages.k8s.forms.workload.scheduling.strategy.required':
    'ストラテジーを選択してください',
  'pages.k8s.forms.workload.scheduling.strategy.must': '必ず一致',
  'pages.k8s.forms.workload.scheduling.target.required':
    'ターゲットを選択してください',
  'pages.k8s.forms.workload.scheduling.target.empty': 'ターゲットなし',
  'pages.k8s.forms.workload.scheduling.clearRule':
    'カスタムスケジューリングルールをクリア',
  'pages.k8s.forms.workload.podSecurity.title': 'Podセキュリティコンテキスト',
  'pages.k8s.forms.workload.podSecurity.enable':
    'Podセキュリティコンテキストを有効にする',
  'pages.k8s.forms.workload.podSecurity.tip':
    'Podセキュリティコンテキストとコンテナセキュリティコンテキストの両方にユーザー、グループ、SELinuxコンテキストが設定されている場合、コンテナセキュリティコンテキストの設定がPodセキュリティコンテキストの設定を上書きします。',
  'pages.k8s.forms.workload.podSecurity.description':
    'Podの権限設定をカスタマイズします。',
  'pages.k8s.forms.workload.podSecurity.userAndGroup': 'ユーザーとグループ',
  'pages.k8s.forms.workload.podSecurity.runAsNonRoot':
    '非rootユーザーでの実行のみ許可',
  'pages.k8s.forms.workload.podSecurity.runAsNonRoot.tip':
    'コンテナを起動する前に、rootユーザーとして実行されるかどうかをチェックします。rootユーザーとして実行される場合はコンテナを起動しません',
  'pages.k8s.forms.workload.podSecurity.runAsUser.tip':
    'コンテナプロセスのエントリポイントを実行するUIDです。デフォルトはイメージのメタデータで指定されたUIDです',
  'pages.k8s.forms.workload.podSecurity.runAsUser.placeholder':
    'ユーザーIDを入力してください',
  'pages.k8s.forms.workload.podSecurity.runAsGroup': 'グループ',
  'pages.k8s.forms.workload.podSecurity.runAsGroup.tip':
    'コンテナプロセスのエントリポイントを実行するGIDです。デフォルトはコンテナランタイムのデフォルトGIDです',
  'pages.k8s.forms.workload.podSecurity.runAsGroup.placeholder':
    'グループIDを入力してください',
  'pages.k8s.forms.workload.podSecurity.fsGroup': 'ファイルシステムグループ',
  'pages.k8s.forms.workload.podSecurity.fsGroup.tip':
    'ボリュームのマウント時に使用するFSGroupです。',
  'pages.k8s.forms.workload.podSecurity.fsGroup.placeholder':
    'ファイルシステムグループIDを入力してください',
  'pages.k8s.forms.workload.podSecurity.supplementalGroupsPolicy':
    '補助グループポリシー',
  'pages.k8s.forms.workload.podSecurity.supplementalGroupsPolicy.tip':
    'Kubernetes 1.35でGA。Strictは明示的に宣言されたグループのみを追加し、イメージの/etc/groupによる暗黙的なグループがボリューム権限に影響するのを防ぎます。',
  'pages.k8s.forms.workload.podSecurity.supplementalGroupsPolicy.placeholder':
    'デフォルトはMerge',
  'pages.k8s.forms.workload.podSecurity.supplementalGroups': '補助グループ',
  'pages.k8s.forms.workload.podSecurity.supplementalGroups.tip':
    '複数のGIDはカンマまたは改行で区切れます。',
  'pages.k8s.forms.workload.podSecurity.supplementalGroups.placeholder':
    '例: 3000,4000',
  'pages.k8s.forms.workload.podSecurity.seLinux': 'SELinuxコンテキスト',
  'pages.k8s.forms.workload.podSecurity.seLinux.level': 'レベル',
  'pages.k8s.forms.workload.podSecurity.seLinux.level.placeholder':
    'SELinuxレベルを入力してください',
  'pages.k8s.forms.workload.podSecurity.seLinux.role.placeholder':
    'SELinuxロールを入力してください',
  'pages.k8s.forms.workload.podSecurity.seLinux.type.placeholder':
    'SELinuxタイプを入力してください',
  'pages.k8s.forms.workload.podSecurity.seLinux.user.placeholder':
    'SELinuxユーザーを入力してください',
  'pages.k8s.forms.workload.updateStrategy.tip':
    'ワークロードがPodレプリカを更新する際のストラテジーを設定します',
  'pages.k8s.forms.workload.updateStrategy.rolling':
    'ローリングアップデート（推奨）',
  'pages.k8s.forms.workload.updateStrategy.rolling.description':
    '新しいPodレプリカで古いPodレプリカを順次置き換えます。アップグレード中もトラフィックは新旧のPodレプリカに負荷分散され、サービスは中断されません。',
  'pages.k8s.forms.workload.updateStrategy.recreate': '一斉更新',
  'pages.k8s.forms.workload.updateStrategy.recreate.description':
    '古いPodレプリカをすべて削除してから新しいPodレプリカを作成します。アップグレード中、サービスは中断されます。',
  'pages.k8s.forms.workload.updateStrategy.onDelete': 'Pod削除時に更新',
  'pages.k8s.forms.workload.updateStrategy.onDelete.description':
    '手動でPodレプリカを削除してはじめて更新されます。',
  'pages.k8s.forms.workload.updateStrategy.rollingSettings':
    'ローリングアップデート設定',
  'pages.k8s.forms.workload.updateStrategy.maxUnavailable': '最大利用不可Pod数',
  'pages.k8s.forms.workload.updateStrategy.maxUnavailable.extra':
    '更新中に許容される利用不可のPodレプリカの最大数または割合です。',
  'pages.k8s.forms.workload.updateStrategy.maxUnavailable.required':
    '最大利用不可Pod数を入力してください',
  'pages.k8s.forms.workload.updateStrategy.intOrPercent':
    '整数または割合を入力してください。例: 1または25%',
  'pages.k8s.forms.workload.updateStrategy.maxSurge': '最大超過Pod数',
  'pages.k8s.forms.workload.updateStrategy.maxSurge.tip':
    '更新中に許容される超過Podレプリカの最大数または割合です',
  'pages.k8s.forms.workload.updateStrategy.maxSurge.required':
    '最大超過Pod数を入力してください',
  'pages.k8s.forms.workload.updateStrategy.minReadySeconds':
    'Podレディの最短実行時間（s）',
  'pages.k8s.forms.workload.updateStrategy.minReadySeconds.extra':
    'Podレプリカがレディとみなされるために必要な最短の安定実行時間です。',
  'pages.k8s.forms.workload.updateStrategy.minReadySeconds.required':
    'Podレディの最短実行時間を入力してください',
  'pages.k8s.forms.workload.updateStrategy.partition':
    'Podレプリカのパーティション序数',
  'pages.k8s.forms.workload.updateStrategy.partition.extra':
    'パーティション序数を設定してPodレプリカを2つのグループに分けます。StatefulSetの更新時、序数がパーティション序数以上のPodレプリカのみが更新されます。',
  'pages.k8s.forms.workload.updateStrategy.partition.required':
    'Podレプリカのパーティション序数を入力してください',
  'pages.k8s.forms.workload.storage.type.emptyDir': '一時ボリューム',
  'pages.k8s.forms.workload.storage.type.hostPath': 'HostPathボリューム',
  'pages.k8s.forms.workload.storage.mountMode.readWrite': '読み書き',
  'pages.k8s.forms.workload.storage.mountMode.none': 'マウントしない',
  'pages.k8s.forms.workload.storage.mountMode.placeholder':
    'マウント方式を選択してください',
  'pages.k8s.forms.workload.storage.defaultStorageClass':
    'デフォルトストレージクラス',
  'pages.k8s.forms.workload.storage.subPath.invalid':
    '絶対パスまたは相対パスを入力してください。..は含められません',
  'pages.k8s.forms.workload.storage.mountPath.required':
    'マウントパスを入力してください',
  'pages.k8s.forms.workload.storage.absolutePath':
    '/で始まる絶対パスを入力してください',
  'pages.k8s.forms.workload.storage.mountPath.incomplete':
    'マウントパスの設定を完了してください',
  'pages.k8s.forms.workload.storage.volumeClaimTemplate.add.description':
    '永続ボリューム要求テンプレートを追加して、StatefulSetの各Podに永続ボリュームをマウントします',
  'pages.k8s.forms.workload.storage.volumeClaimTemplate.add':
    '永続ボリューム要求テンプレートを追加',
  'pages.k8s.forms.workload.storage.volumeClaimTemplate':
    '永続ボリューム要求テンプレート',
  'pages.k8s.forms.workload.storage.volume.mount.description':
    'コンテナに永続ボリューム、一時ボリューム、またはHostPathボリュームをマウントします',
  'pages.k8s.forms.workload.storage.volume.mount': 'ボリュームをマウント',
  'pages.k8s.forms.workload.storage.config.mount.description':
    'コンテナにConfigMapまたはSecretをマウントします',
  'pages.k8s.forms.workload.storage.config.mount':
    'ConfigMapまたはSecretをマウント',
  'pages.k8s.forms.workload.storage.pvc.required':
    '永続ボリューム要求を選択してください',
  'pages.k8s.forms.workload.storage.pvc.description':
    '永続ボリューム要求から作成された永続ボリュームをコンテナにマウントします',
  'pages.k8s.forms.workload.storage.pvc.select': '永続ボリューム要求を選択',
  'pages.k8s.forms.workload.storage.configResource.required':
    '{label}を選択してください。',
  'pages.k8s.forms.workload.storage.configResource.description':
    '{label}をコンテナにマウントします。',
  'pages.k8s.forms.workload.storage.configResource.select': '{label}を選択',
  'pages.k8s.forms.workload.storage.hostPath.info':
    'HostPathボリュームを使用して、ホストファイルシステムのファイルやディレクトリをコンテナにマウントします。',
  'pages.k8s.forms.workload.storage.volumeName': 'ボリューム名',
  'pages.k8s.forms.workload.storage.volumeName.maxLength':
    'ボリューム名は最大63文字です',
  'pages.k8s.forms.workload.storage.volumeName.pattern':
    'ボリューム名には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.workload.storage.hostPath': 'ホストパス',
  'pages.k8s.forms.workload.storage.hostPath.required':
    'ホストパスを入力してください',
  'pages.k8s.forms.workload.storage.sizeLimit': '容量上限',
  'pages.k8s.forms.workload.storage.sizeLimit.required':
    '容量上限を入力してください',
  'pages.k8s.forms.workload.storage.sizeLimit.tip':
    'このストレージボリュームの容量上限を設定します。デフォルトは200Miで、最大でも2Giを超えることはできません',
  'pages.k8s.forms.workload.storage.quantity.invalid':
    '有効な容量を入力してください。例: 200Miまたは2Gi',
  'pages.k8s.forms.workload.storage.quantity.placeholder': '例: 200Miまたは2Gi',
  'pages.k8s.forms.workload.storage.pvcPrefix': 'PVC名のプレフィックス',
  'pages.k8s.forms.workload.storage.pvcPrefix.tip':
    '永続ボリューム要求名のプレフィックスです。プレフィックスには小文字、数字、ハイフン（-）のみ使用でき、小文字または数字で開始および終了する必要があり、最大253文字です',
  'pages.k8s.forms.workload.storage.pvcPrefix.required':
    'PVC名のプレフィックスを入力してください',
  'pages.k8s.forms.workload.storage.pvcPrefix.maxLength':
    'PVC名のプレフィックスは最大253文字です',
  'pages.k8s.forms.workload.storage.pvcPrefix.pattern':
    'PVC名のプレフィックスには小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.workload.storage.storageClass.tip':
    'ストレージクラスを選択して特定の種類のボリュームを作成します',
  'pages.k8s.forms.workload.storage.storageClass.required':
    'ストレージクラスを選択してください',
  'pages.k8s.forms.workload.storage.storageClass.empty':
    '利用可能なストレージクラスが見つかりません',
  'pages.k8s.forms.workload.storage.accessMode.tip':
    'ストレージクラスがサポートする1つ以上のアクセスモードを選択してください',
  'pages.k8s.forms.workload.storage.volumeCapacity': 'ボリューム容量',
  'pages.k8s.forms.workload.storage.volumeCapacity.required':
    'ボリューム容量を入力してください',
  'pages.k8s.forms.workload.storage.subPath.title': 'サブパスを指定',
  'pages.k8s.forms.workload.storage.subPath.description':
    'コンテナにマウントするボリュームのサブパスを指定します。',
  'pages.k8s.forms.workload.storage.subPath': 'サブパス',
  'pages.k8s.forms.workload.storage.containersFirst':
    '先にコンテナを追加してください',
  'pages.k8s.forms.workload.storage.mountPath': 'マウントパス',
  'pages.k8s.forms.workload.storage.key.required': 'キーを選択してください',
  'pages.k8s.forms.workload.storage.path.required': 'パスを入力してください',
  'pages.k8s.forms.workload.storage.relativePath.required':
    '相対パスを使用してください。',
  'pages.k8s.forms.workload.storage.relativePath': '相対パス',
  'pages.k8s.forms.workload.storage.keyPath.delete': 'キーマッピングを削除',
  'pages.k8s.forms.workload.storage.specificKeys': '特定のキーを選択',
  'pages.k8s.forms.workload.storage.specificKeys.description':
    'コンテナにマウントする特定のキーを選択します',
  'pages.k8s.forms.workload.storage.volumeType': 'ボリュームタイプ',
  'pages.k8s.forms.workload.storage.volumeTypeOf': 'ボリュームタイプ：{type}',
  'pages.k8s.forms.workload.storage.mount.readWrite': '（読み書き）',
  'pages.k8s.forms.workload.storage.mount.subPath': '・サブパス：{subPath}',
  'pages.k8s.forms.workload.storage.delete': 'ストレージ設定を削除',
  'pages.k8s.forms.workload.storage.edit': 'ストレージ設定を編集',
  'pages.k8s.forms.job.title': 'ジョブの作成',
  'pages.k8s.forms.job.step.strategy': 'ストラテジー設定',
  'pages.k8s.forms.job.restartPolicy': '再起動ポリシー',
  'pages.k8s.forms.job.restartPolicy.required':
    '再起動ポリシーを選択してください',
  'pages.k8s.forms.job.restartPolicy.never': 'Podを再作成',
  'pages.k8s.forms.job.restartPolicy.onFailure': 'コンテナを再起動',
  'pages.k8s.forms.job.backoffLimit': '最大リトライ数',
  'pages.k8s.forms.job.backoffLimit.extra':
    'ジョブが失敗とマークされるまでの最大リトライ数です。デフォルトは6です。',
  'pages.k8s.forms.job.backoffLimit.placeholder':
    '最大リトライ数を入力してください',
  'pages.k8s.forms.job.completions': '完了Pod数',
  'pages.k8s.forms.job.completions.extra':
    'ジョブが完了とマークされるために正常実行が必要なPodの数です。',
  'pages.k8s.forms.job.completions.placeholder': '完了Pod数を入力してください',
  'pages.k8s.forms.job.parallelism': '並列Pod数',
  'pages.k8s.forms.job.parallelism.extra': '並列実行するPodの数です。',
  'pages.k8s.forms.job.parallelism.placeholder': '並列Pod数を入力してください',
  'pages.k8s.forms.job.activeDeadlineSeconds': '最大実行時間（s）',
  'pages.k8s.forms.job.activeDeadlineSeconds.extra':
    'ジョブの最大実行時間です。最大実行時間に達するとジョブは終了されます。',
  'pages.k8s.forms.job.activeDeadlineSeconds.placeholder':
    '最大実行時間を入力してください',
  'pages.k8s.forms.cronjob.title': 'CronJobの作成',
  'pages.k8s.forms.cronjob.project': 'プロジェクト',
  'pages.k8s.forms.cronjob.project.tip':
    'プロジェクトはリソースをグループ化して管理し、ユーザーごとのリソース管理権限を制御するために使用します',
  'pages.k8s.forms.cronjob.schedule': 'スケジュール',
  'pages.k8s.forms.cronjob.schedule.tip':
    'CronJobのスケジュールを設定します。KubernetesはCronJobのタイムゾーン設定に従ってこのスケジュールを解釈します',
  'pages.k8s.forms.cronjob.schedule.required':
    'スケジュールを選択または入力してください',
  'pages.k8s.forms.cronjob.schedule.invalid':
    '有効なcron式を入力してください。例: */5 * * * * または @hourly',
  'pages.k8s.forms.cronjob.schedule.placeholder':
    'cron式を選択または入力してください。例: */5 * * * *',
  'pages.k8s.forms.cronjob.schedule.quickPick': '{label}（{value}）',
  'pages.k8s.forms.cronjob.schedule.everyMinute': '毎分',
  'pages.k8s.forms.cronjob.schedule.every5Minutes': '5分ごと',
  'pages.k8s.forms.cronjob.schedule.hourly': '毎時',
  'pages.k8s.forms.cronjob.schedule.daily': '毎日',
  'pages.k8s.forms.cronjob.schedule.weekly': '毎週',
  'pages.k8s.forms.cronjob.startingDeadline': '最大起動遅延時間（s）',
  'pages.k8s.forms.cronjob.startingDeadline.tip':
    '何らかの理由でスケジュール通りにジョブを起動できなかった場合の、起動までの最大遅延時間です',
  'pages.k8s.forms.cronjob.startingDeadline.placeholder':
    '最大起動遅延時間を入力してください',
  'pages.k8s.forms.cronjob.successfulHistory': '保持する成功ジョブ数',
  'pages.k8s.forms.cronjob.successfulHistory.tip':
    '保持できる成功ジョブの数です。デフォルトは3です',
  'pages.k8s.forms.cronjob.successfulHistory.placeholder':
    '保持する成功ジョブ数を入力してください',
  'pages.k8s.forms.cronjob.failedHistory': '保持する失敗ジョブ数',
  'pages.k8s.forms.cronjob.failedHistory.tip':
    '保持できる失敗ジョブの数です。デフォルトは1です',
  'pages.k8s.forms.cronjob.failedHistory.placeholder':
    '保持する失敗ジョブ数を入力してください',
  'pages.k8s.forms.cronjob.concurrency.tip':
    'CronJobが作成した複数のジョブが重なった場合の、システムの対処方法です',
  'pages.k8s.forms.cronjob.concurrency.required':
    '同時実行ポリシーを選択してください',
  'pages.k8s.forms.cronjob.concurrency.allow': '同時実行を許可',
  'pages.k8s.forms.cronjob.concurrency.forbid': '新規ジョブをスキップ',
  'pages.k8s.forms.cronjob.concurrency.replace': '旧ジョブを置き換え',
  'pages.k8s.forms.cronjob.timeZone': 'タイムゾーン',
  'pages.k8s.forms.cronjob.timeZone.tip':
    'Kubernetes CronJobのspec.timeZoneに対応します。未入力の場合、クラスタコントローラーがデフォルトのタイムゾーンを使用します',
  'pages.k8s.forms.cronjob.timeZone.placeholder': '例: Asia/Shanghai',
  'pages.k8s.forms.shared.input.placeholder': '入力してください',
  'pages.k8s.forms.shared.prevStep': '前へ',
  'pages.k8s.forms.shared.nextStep': '次へ',
  'pages.k8s.forms.shared.toggleYamlMode': 'YAML編集モードに切り替え',
  'pages.k8s.forms.shared.metadata.description':
    'リソースにラベルとアノテーションを追加します（任意）',
  'pages.k8s.forms.editRegistry.serviceSettings': 'サービス設定を編集',
  'pages.k8s.forms.editRegistry.serviceExternalAccess': '外部アクセスを編集',
  'pages.k8s.forms.editRegistry.ingressRules': 'ルーティングルールを編集',
  'pages.k8s.forms.editRegistry.ingressAnnotations': 'アノテーションを編集',
  'pages.k8s.forms.editRegistry.pvcExpand': '容量拡張',
  'pages.k8s.forms.editRegistry.pvcClone': 'クローン',
  'pages.k8s.forms.editRegistry.storageClassDefault': 'デフォルトに設定 / 解除',
  'pages.k8s.forms.editRegistry.storageClassExpansion': 'ボリューム拡張を許可',
  'pages.k8s.forms.serviceaccount.title': 'サービスアカウントの作成',
  'pages.k8s.forms.serviceaccount.name.length':
    '名前の長さは1～63文字にする必要があります',
  'pages.k8s.forms.serviceaccount.name.pattern':
    '名前には小文字、数字、ハイフンのみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.serviceaccount.metadata.keyRequired':
    '{title}のキーを入力してください',
  'pages.k8s.forms.serviceaccount.metadata.keyDuplicate':
    '{title}のキーは重複できません',
  'pages.k8s.forms.serviceaccount.imagePullSecrets': 'イメージ取得Secret',
  'pages.k8s.forms.serviceaccount.imagePullSecrets.extra':
    'Podがこのサービスアカウントを使用する場合、デフォルトでこれらのSecretを使用してイメージを取得します。名前を直接入力できます。',
  'pages.k8s.forms.serviceaccount.imagePullSecrets.placeholder':
    'Secret名を選択または入力してください',
  'pages.k8s.forms.serviceaccount.imagePullSecrets.invalid':
    'イメージ取得Secretの名前が無効です：{name}',
  'pages.k8s.forms.hpa.title': 'HPAの作成',
  'pages.k8s.forms.hpa.step.target': 'スケールターゲット',
  'pages.k8s.forms.hpa.step.metrics': 'スケーリングメトリック',
  'pages.k8s.forms.hpa.step.behavior': 'ビヘイビア',
  'pages.k8s.forms.hpa.metadata.description':
    'HPAリソースにメタデータを追加します',
  'pages.k8s.forms.hpa.error.metricLabel': 'メトリック {index}',
  'pages.k8s.forms.hpa.error.resourceName':
    '{label}：リソース名を選択してください',
  'pages.k8s.forms.hpa.error.container':
    '{label}：コンテナ名を入力してください',
  'pages.k8s.forms.hpa.error.metricName':
    '{label}：メトリック名を入力してください',
  'pages.k8s.forms.hpa.error.describedObject':
    '{label}：オブジェクトのAPIバージョン、タイプ、名前をすべて入力してください',
  'pages.k8s.forms.hpa.error.averageUtilization':
    '{label}：平均使用率を入力してください',
  'pages.k8s.forms.hpa.error.averageValue':
    '{label}：平均ターゲット値を入力してください',
  'pages.k8s.forms.hpa.error.value': '{label}：ターゲット値を入力してください',
  'pages.k8s.forms.hpa.error.nameNamespace': '名前と名前空間を入力してください',
  'pages.k8s.forms.hpa.error.target':
    'スケールターゲットをすべて入力してください',
  'pages.k8s.forms.hpa.error.policiesRequired':
    '{label}：スケーリングポリシーを最低1つ追加してください',
  'pages.k8s.forms.hpa.errorSeparator': '、',
  'pages.k8s.forms.hpa.target.pick': 'ワークロードを選択',
  'pages.k8s.forms.hpa.target.pick.description':
    '現在の名前空間から、HPAがレプリカ数を管理するワークロードを選択します。',
  'pages.k8s.forms.hpa.target.repick': '選び直す',
  'pages.k8s.forms.hpa.target.namespaceFirst': '先に名前空間を選択してください',
  'pages.k8s.forms.hpa.target.description':
    '現在の名前空間からワークロードを選択して自動入力することも、scaleサブリソースを実装する他のオブジェクトを直接入力することもできます。',
  'pages.k8s.forms.hpa.target.workload': 'ターゲットワークロード',
  'pages.k8s.forms.hpa.target.hint':
    '同じ名前空間内でHPAが参照できるワークロードを選択します。名前はscaleTargetRefに書き込まれます。',
  'pages.k8s.forms.hpa.targetType': 'ターゲットタイプ',
  'pages.k8s.forms.hpa.targetType.required':
    'ターゲットタイプを選択してください',
  'pages.k8s.forms.hpa.targetName': 'ターゲット名',
  'pages.k8s.forms.hpa.targetName.required': 'ターゲット名を入力してください',
  'pages.k8s.forms.hpa.targetApiVersion': 'ターゲットAPIバージョン',
  'pages.k8s.forms.hpa.targetApiVersion.required':
    'ターゲットAPIバージョンを入力してください',
  'pages.k8s.forms.hpa.targetApiVersion.tooltip':
    'ワークロードを選択すると自動的に入力されます。scaleサブリソースを実装する他のオブジェクトを参照する場合は手動で調整できます。',
  'pages.k8s.forms.hpa.apiVersion.placeholder': '例: apps/v1',
  'pages.k8s.forms.hpa.metricType': 'メトリックタイプ',
  'pages.k8s.forms.hpa.metricType.required':
    'メトリックタイプを選択してください',
  'pages.k8s.forms.hpa.metricType.Resource': 'リソースメトリック',
  'pages.k8s.forms.hpa.metricType.ContainerResource':
    'コンテナリソースメトリック',
  'pages.k8s.forms.hpa.metricType.Pods': 'Podメトリック',
  'pages.k8s.forms.hpa.metricType.Object': 'オブジェクトメトリック',
  'pages.k8s.forms.hpa.metricType.External': '外部メトリック',
  'pages.k8s.forms.hpa.metricType.Resource.description':
    'PodのCPUやメモリの使用状況に基づいてスケーリングします。',
  'pages.k8s.forms.hpa.metricType.ContainerResource.description':
    '指定したコンテナのCPUやメモリの使用状況に基づいてスケーリングします。',
  'pages.k8s.forms.hpa.metricType.Pods.description':
    '各Podが報告するカスタムメトリックの平均値に基づいてスケーリングします。',
  'pages.k8s.forms.hpa.metricType.Object.description':
    '指定したKubernetesオブジェクトのメトリックに基づいてスケーリングします。',
  'pages.k8s.forms.hpa.metricType.External.description':
    'クラスタ外部のシステムが提供するメトリックに基づいてスケーリングします。',
  'pages.k8s.forms.hpa.metric': 'メトリック',
  'pages.k8s.forms.hpa.metric.title': 'メトリック {index} · {type}',
  'pages.k8s.forms.hpa.metric.description.empty':
    'メトリックのソースを選択してからターゲット値を設定します。',
  'pages.k8s.forms.hpa.metric.delete': 'メトリックを削除',
  'pages.k8s.forms.hpa.metric.add': 'メトリックを追加',
  'pages.k8s.forms.hpa.metrics.description':
    '最低1つのメトリックを設定します。ソースごとにresource、containerResource、pods、object、externalのいずれかのフィールドに出力されます。',
  'pages.k8s.forms.hpa.metrics.required': 'メトリックを最低1つ追加してください',
  'pages.k8s.forms.hpa.containerName': 'コンテナ名',
  'pages.k8s.forms.hpa.containerName.required': 'コンテナ名を入力してください',
  'pages.k8s.forms.hpa.containerName.placeholder': '例: nginx',
  'pages.k8s.forms.hpa.resourceName': 'リソース名',
  'pages.k8s.forms.hpa.resourceName.required': 'リソース名を選択してください',
  'pages.k8s.forms.hpa.metricName': 'メトリック名',
  'pages.k8s.forms.hpa.metricName.required': 'メトリック名を入力してください',
  'pages.k8s.forms.hpa.metricName.placeholder': '例: requests_per_second',
  'pages.k8s.forms.hpa.objectApiVersion': 'オブジェクトAPIバージョン',
  'pages.k8s.forms.hpa.objectApiVersion.required':
    'オブジェクトAPIバージョンを入力してください',
  'pages.k8s.forms.hpa.objectKind.required':
    'オブジェクトタイプを入力してください',
  'pages.k8s.forms.hpa.objectKind.placeholder': '例: Deployment',
  'pages.k8s.forms.hpa.objectName.required': 'オブジェクト名を入力してください',
  'pages.k8s.forms.hpa.targetType.Utilization': '平均使用率',
  'pages.k8s.forms.hpa.targetType.AverageValue': '平均値',
  'pages.k8s.forms.hpa.targetType.Value': '合計値',
  'pages.k8s.forms.hpa.targetValue.required': 'ターゲット値を入力してください',
  'pages.k8s.forms.hpa.averageUtilization.required':
    '平均使用率を入力してください',
  'pages.k8s.forms.hpa.averageUtilization.range': '平均使用率の範囲は1-100です',
  'pages.k8s.forms.hpa.averageValue': '平均ターゲット値',
  'pages.k8s.forms.hpa.averageValue.placeholder': '例: 500m / 512Mi / 100',
  'pages.k8s.forms.hpa.value': 'ターゲット値',
  'pages.k8s.forms.hpa.value.placeholder': '例: 100',
  'pages.k8s.forms.hpa.selector': 'メトリックセレクター',
  'pages.k8s.forms.hpa.selector.description':
    '任意設定です。空欄の場合はメトリックラベルを制限しません。metric.selectorに出力されます。',
  'pages.k8s.forms.hpa.selector.addLabel': 'ラベルを追加',
  'pages.k8s.forms.hpa.selector.deleteLabel': 'メトリックラベルを削除',
  'pages.k8s.forms.hpa.selector.expressionKey': '式キー',
  'pages.k8s.forms.hpa.selector.expressionKey.required':
    '式キーを入力してください',
  'pages.k8s.forms.hpa.selector.operator': '演算子',
  'pages.k8s.forms.hpa.selector.operator.required': '演算子を選択してください',
  'pages.k8s.forms.hpa.selector.values.required': 'マッチ値を入力してください',
  'pages.k8s.forms.hpa.selector.values.placeholder':
    '複数の値はカンマまたは改行で区切ります',
  'pages.k8s.forms.hpa.selector.deleteExpression': 'メトリック式を削除',
  'pages.k8s.forms.hpa.selector.addExpression': '式を追加',
  'pages.k8s.forms.hpa.replicas': 'レプリカ範囲',
  'pages.k8s.forms.hpa.replicas.description':
    'HPAが調整できるレプリカ数の下限と上限を設定します。',
  'pages.k8s.forms.hpa.replicas.tooltip':
    'maxReplicasは必須です。minReplicasが空欄の場合、Kubernetesはデフォルトで1として扱います。',
  'pages.k8s.forms.hpa.minReplicas': '最小レプリカ数',
  'pages.k8s.forms.hpa.minReplicas.min': '最小レプリカ数は1未満にできません',
  'pages.k8s.forms.hpa.minReplicas.aboveMax':
    '最小レプリカ数は最大レプリカ数を超えることはできません',
  'pages.k8s.forms.hpa.minReplicas.placeholder':
    '最小レプリカ数を入力してください',
  'pages.k8s.forms.hpa.maxReplicas': '最大レプリカ数',
  'pages.k8s.forms.hpa.maxReplicas.required':
    '最大レプリカ数を入力してください',
  'pages.k8s.forms.hpa.maxReplicas.min': '最大レプリカ数は1未満にできません',
  'pages.k8s.forms.hpa.maxReplicas.belowMin':
    '最大レプリカ数は最小レプリカ数未満にできません',
  'pages.k8s.forms.hpa.behavior': 'スケーリングビヘイビア',
  'pages.k8s.forms.hpa.behavior.params': 'スケーリングパラメータ',
  'pages.k8s.forms.hpa.behavior.selectPolicy': 'ポリシー選択',
  'pages.k8s.forms.hpa.behavior.stabilizationWindow': '安定化ウィンドウ',
  'pages.k8s.forms.hpa.behavior.stabilizationWindow.range':
    '安定化ウィンドウの範囲は0-3600秒です',
  'pages.k8s.forms.hpa.behavior.seconds': '秒',
  'pages.k8s.forms.hpa.behavior.tolerance': 'トレランス',
  'pages.k8s.forms.hpa.behavior.tolerance.tooltip':
    'behavior.scaleUp/scaleDown.toleranceに書き込まれます。例: 0.1。',
  'pages.k8s.forms.hpa.behavior.tolerance.placeholder': '任意。例: 0.1',
  'pages.k8s.forms.hpa.behavior.policies': 'スケーリングポリシー',
  'pages.k8s.forms.hpa.scaleUp': 'スケールアップポリシー',
  'pages.k8s.forms.hpa.scaleUp.description':
    'レプリカ数が増える際のポリシー選択、安定化ウィンドウ、変化レートを制御します。',
  'pages.k8s.forms.hpa.scaleDown': 'スケールダウンポリシー',
  'pages.k8s.forms.hpa.scaleDown.description':
    'レプリカ数が減る際のポリシー選択、安定化ウィンドウ、変化レートを制御します。',
  'pages.k8s.forms.hpa.policy.percent': 'パーセント',
  'pages.k8s.forms.hpa.policy.type': 'ポリシータイプ',
  'pages.k8s.forms.hpa.policy.type.required':
    'ポリシータイプを選択してください',
  'pages.k8s.forms.hpa.policy.value': 'ポリシー値',
  'pages.k8s.forms.hpa.policy.value.required': 'ポリシー値を入力してください',
  'pages.k8s.forms.hpa.policy.value.min': 'ポリシー値は1未満にできません',
  'pages.k8s.forms.hpa.policy.period': '期間（秒）',
  'pages.k8s.forms.hpa.policy.period.required': '期間（秒）を入力してください',
  'pages.k8s.forms.hpa.policy.period.range': '期間の範囲は1-1800秒です',
  'pages.k8s.forms.hpa.policy.required':
    'スケーリングポリシーを最低1つ追加してください',
  'pages.k8s.forms.hpa.policy.delete': 'スケーリングポリシーを削除',
  'pages.k8s.forms.hpa.policy.add': 'ポリシーを追加',
  'pages.k8s.forms.binding.title': '{kind}の作成',
  'pages.k8s.forms.binding.roleRef': '参照ロール',
  'pages.k8s.forms.binding.subjects': 'サブジェクト',
  'pages.k8s.forms.binding.name.tooltip':
    '名前には小文字、数字、ハイフン（-）、ドット（.）のみ使用できます',
  'pages.k8s.forms.binding.name.pattern':
    '名前には小文字、数字、ハイフン（-）、ドット（.）のみ使用でき、ハイフンやドットで開始または終了できません',
  'pages.k8s.forms.binding.namespace.notNeeded':
    'ClusterRoleBindingに名前空間は不要です',
  'pages.k8s.forms.binding.namespaceFirst': '先に名前空間を選択してください',
  'pages.k8s.forms.binding.roleKind': '参照ロールタイプ',
  'pages.k8s.forms.binding.roleKind.required':
    '参照ロールタイプを選択してください',
  'pages.k8s.forms.binding.roleKind.clusterOnly':
    'ClusterRoleBindingはClusterRoleのみバインドできます',
  'pages.k8s.forms.binding.roleKind.hint':
    'RoleBindingは同じ名前空間のRoleまたはクラスタ全体のClusterRoleをバインドできます',
  'pages.k8s.forms.binding.roleName.extra':
    '作成後に参照ロールは変更できません。未作成のロールを参照することもできます。',
  'pages.k8s.forms.binding.roleName.required': '参照ロールを選択してください',
  'pages.k8s.forms.binding.roleName.empty': '選択可能なロールがありません',
  'pages.k8s.forms.binding.roleName.placeholder.role':
    '同じ名前空間のRoleを選択してください',
  'pages.k8s.forms.binding.roleName.placeholder.clusterRole':
    'ClusterRoleを選択してください',
  'pages.k8s.forms.binding.subject.placeholder.serviceAccount':
    'ServiceAccountを選択または入力してください',
  'pages.k8s.forms.binding.subject.placeholder.user':
    'ユーザー名。例: reborn:<ユーザーID>',
  'pages.k8s.forms.binding.subject.placeholder.group':
    'グループ名。例: reborn:role:<ロールID>',
  'pages.k8s.forms.binding.subject.name.required':
    'サブジェクト名を入力してください',
  'pages.k8s.forms.binding.subject.name.maxLength':
    'サブジェクト名は最大253文字です',
  'pages.k8s.forms.binding.subject.empty': '選択可能なサブジェクトがありません',
  'pages.k8s.forms.binding.subject.namespace.notNeeded':
    'User/Groupに名前空間は不要です',
  'pages.k8s.forms.binding.subject.hint.intro':
    'UserとGroupの名前は直接入力します。本プラットフォームがクラスタにアクセスする際はユーザー',
  'pages.k8s.forms.binding.subject.hint.userPattern': 'reborn:<ユーザーID>',
  'pages.k8s.forms.binding.subject.hint.roleGroup': '、ロールグループ',
  'pages.k8s.forms.binding.subject.hint.rolePattern': 'reborn:role:<ロールID>',
  'pages.k8s.forms.binding.subject.hint.outro':
    'として偽装されるため、プラットフォームユーザーやロールに権限を付与する場合はこの形式で入力してください。',
  'pages.k8s.forms.binding.subject.kind.placeholder': 'サブジェクトタイプ',
  'pages.k8s.forms.binding.subject.delete': 'サブジェクトを削除',
  'pages.k8s.forms.binding.subject.add': 'サブジェクトを追加',
  'pages.k8s.forms.binding.metadata.description':
    'バインドリソースにラベルとアノテーションを追加して、フィルタリング、識別、自動管理に役立てます',
  'pages.k8s.forms.binding.annotationKey': 'アノテーションキー',
  'pages.k8s.forms.binding.annotationValue': 'アノテーション値',
  'pages.k8s.forms.binding.subjects.required':
    'サブジェクトを最低1つ追加してください',
  'pages.k8s.forms.binding.subjects.kindRequired':
    'サブジェクト {index} にはタイプの選択が必要です',
  'pages.k8s.forms.binding.subjects.nameRequired':
    'サブジェクト {index} には名前の入力が必要です',
  'pages.k8s.forms.binding.subjects.namespaceRequired':
    'サブジェクト {index} には名前空間の選択が必要です',
  'pages.k8s.forms.binding.yaml.kind':
    'YAMLのkindはRoleBindingまたはClusterRoleBindingである必要があります',
  'pages.k8s.forms.binding.yaml.namespaceRequired':
    'RoleBindingのYAMLにはmetadata.namespaceを含める必要があります',
  'pages.k8s.forms.binding.yaml.namespaceForbidden':
    'ClusterRoleBindingのYAMLにmetadata.namespaceを含めてはいけません',
  'pages.k8s.forms.binding.yaml.roleRefRequired':
    'YAMLにはroleRef.kind、roleRef.name、roleRef.apiGroupを含める必要があります',
  'pages.k8s.forms.binding.yaml.roleRefApiGroup':
    'YAMLのroleRef.apiGroupは{apiGroup}である必要があります',
  'pages.k8s.forms.binding.yaml.clusterRoleOnly':
    'ClusterRoleBindingはClusterRoleのみ参照できます',
  'pages.k8s.forms.binding.yaml.roleKind':
    'RoleBindingはRoleまたはClusterRoleのみ参照できます',
  'pages.k8s.forms.binding.yaml.subjectsRequired':
    'YAMLには最低1つのsubjects項目を含める必要があります',
  'pages.k8s.forms.binding.yaml.subjectInvalid':
    'YAMLのsubjects[{index}]にはkindとnameが必要です。ServiceAccountにはnamespaceも必要です',
  'pages.k8s.forms.role.title': '{kind}の作成',
  'pages.k8s.forms.role.rules': '権限ルール',
  'pages.k8s.forms.role.name.tooltip':
    '名前には小文字、数字、ハイフン（-）、ドット（.）のみ使用できます',
  'pages.k8s.forms.role.name.pattern':
    '名前には小文字、数字、ハイフン（-）、ドット（.）のみ使用でき、ハイフンやドットで開始または終了できません',
  'pages.k8s.forms.role.namespace.notNeeded': 'ClusterRoleに名前空間は不要です',
  'pages.k8s.forms.role.selector.operator': '演算子',
  'pages.k8s.forms.role.selector.deleteExpression': 'マッチ式を削除',
  'pages.k8s.forms.role.selector.addExpression': 'マッチ式を追加',
  'pages.k8s.forms.role.aggregation': '集約ルール',
  'pages.k8s.forms.role.aggregation.enable': 'ClusterRoleを集約',
  'pages.k8s.forms.role.aggregation.description':
    'ラベルセレクターで他のClusterRoleの権限ルールを集約します。細粒度のロールを組み合わせるのに適しています',
  'pages.k8s.forms.role.aggregation.labels': '集約ラベルセレクター',
  'pages.k8s.forms.role.aggregation.deleteLabel': 'マッチラベルを削除',
  'pages.k8s.forms.role.aggregation.labelKeyFirst':
    '既存のマッチラベルのキーを先に入力してください。',
  'pages.k8s.forms.role.aggregation.expressions': '集約マッチ式',
  'pages.k8s.forms.role.aggregation.selectorRequired':
    '集約ルールに最低1つのラベルセレクターを設定してください',
  'pages.k8s.forms.role.aggregation.expressionInvalid':
    '集約マッチ式 {index} には演算子の選択が必要です。In/NotInにはラベル値の入力が必要です',
  'pages.k8s.forms.role.metadata.description':
    'ロールリソースにラベルとアノテーションを追加して、フィルタリング、識別、自動管理に役立てます',
  'pages.k8s.forms.role.annotationKey': 'アノテーションキー',
  'pages.k8s.forms.role.annotationValue': 'アノテーション値',
  'pages.k8s.forms.role.rule.mode.resource': 'リソース権限',
  'pages.k8s.forms.role.rule.mode.nonResource':
    '非リソースURL（ClusterRoleのみ）',
  'pages.k8s.forms.role.rule.title': '権限ルール {index}',
  'pages.k8s.forms.role.rule.description':
    'APIグループ、リソース範囲、許可する操作を設定します',
  'pages.k8s.forms.role.rule.delete': '権限ルールを削除',
  'pages.k8s.forms.role.rule.mode': 'ルールタイプ',
  'pages.k8s.forms.role.rule.mode.required': 'ルールタイプを選択してください',
  'pages.k8s.forms.role.rule.nonResource.unsupported':
    '非リソースURLの権限はClusterRoleのみで使用できます。リソース権限に変更するか、このルールを削除してください。',
  'pages.k8s.forms.role.rule.nonResourceURLs': '非リソースURL',
  'pages.k8s.forms.role.rule.nonResourceURLs.required':
    '非リソースURLを入力してください',
  'pages.k8s.forms.role.rule.nonResourceURLs.placeholder':
    '/healthz または /api/*',
  'pages.k8s.forms.role.rule.verbs': '操作',
  'pages.k8s.forms.role.rule.verbs.required': '操作を選択してください',
  'pages.k8s.forms.role.rule.apiGroups': 'APIグループ',
  'pages.k8s.forms.role.rule.apiGroups.required':
    'APIグループを選択してください',
  'pages.k8s.forms.role.rule.apiGroups.placeholder': 'core、apps または *',
  'pages.k8s.forms.role.rule.resources': 'リソース',
  'pages.k8s.forms.role.rule.resources.required': 'リソースを選択してください',
  'pages.k8s.forms.role.rule.resources.placeholder':
    'pods、deployments または *',
  'pages.k8s.forms.role.rule.resourceNames': 'リソース名の制限',
  'pages.k8s.forms.role.rule.resourceNames.tooltip':
    '空欄の場合はそのリソースタイプのすべてのオブジェクトにマッチします',
  'pages.k8s.forms.role.rule.add': '権限ルールを追加',
  'pages.k8s.forms.role.rule.add.description':
    '新しいAPIアクセス範囲と許可する操作を設定します',
  'pages.k8s.forms.role.rules.required': '権限ルールを最低1つ追加してください',
  'pages.k8s.forms.role.rules.verbsRequired':
    '権限ルール {index} には操作の選択が必要です',
  'pages.k8s.forms.role.rules.nonResourceClusterOnly':
    '非リソースURLの権限はClusterRoleのみで使用できます',
  'pages.k8s.forms.role.rules.nonResourceURLsRequired':
    '権限ルール {index} には非リソースURLの入力が必要です',
  'pages.k8s.forms.role.rules.apiGroupsRequired':
    '権限ルール {index} にはAPIグループの選択が必要です',
  'pages.k8s.forms.role.rules.resourcesRequired':
    '権限ルール {index} にはリソースの選択が必要です',
  'pages.k8s.forms.role.yaml.kind':
    'YAMLのkindはRoleまたはClusterRoleである必要があります',
  'pages.k8s.forms.role.yaml.namespaceRequired':
    'RoleのYAMLにはmetadata.namespaceを含める必要があります',
  'pages.k8s.forms.role.yaml.namespaceForbidden':
    'ClusterRoleのYAMLにmetadata.namespaceを含めてはいけません',
  'pages.k8s.forms.role.yaml.rulesRequired':
    'YAMLには最低1つのrulesを含める必要があります',
  'pages.k8s.forms.role.yaml.ruleInvalid':
    'YAMLのrules[{index}]にはverbsが必要です。リソース権限にはapiGroupsとresourcesが必要です。resourcesとnonResourceURLsはどちらか一方のみ設定する必要があります（nonResourceURLsはClusterRoleのみで使用できます）',
  'pages.k8s.forms.role.risk.level.critical': '重大',
  'pages.k8s.forms.role.risk.level.high': '高リスク',
  'pages.k8s.forms.role.risk.level.medium': '中リスク',
  'pages.k8s.forms.role.risk.level.none': 'なし',
  'pages.k8s.forms.role.risk.reason.all':
    'すべてのAPIグループ、すべてのリソース、すべての操作の権限を持っています',
  'pages.k8s.forms.role.risk.reason.writeSecret': 'Secretに書き込み可能',
  'pages.k8s.forms.role.risk.reason.readSecret': 'Secretを読み取り可能',
  'pages.k8s.forms.role.risk.reason.writeRbac': 'RBACリソースを変更可能',
  'pages.k8s.forms.role.risk.reason.podAccess':
    'Podの実行環境へのアクセスやポート転送が可能',
  'pages.k8s.forms.role.risk.reason.impersonate':
    '他のサブジェクトになりすまし可能',
  'pages.k8s.forms.role.risk.reason.wildcard':
    'ワイルドカードの権限が含まれています',
  'pages.k8s.forms.role.risk.reason.clusterAdmin':
    'cluster-adminをバインドしています',
  'pages.k8s.forms.role.risk.reason.broadGroup':
    '広範なシステムグループ{name}に権限を付与しています',
  'pages.k8s.forms.endpointslice.title': 'EndpointSliceの作成',
  'pages.k8s.forms.endpointslice.step.endpoints': 'エンドポイント設定',
  'pages.k8s.forms.endpointslice.step.ports': 'ポート設定',
  'pages.k8s.forms.endpointslice.status.endpointCount':
    '{count}件のエンドポイント',
  'pages.k8s.forms.endpointslice.status.portCount': '{count}件のポート',
  'pages.k8s.forms.endpointslice.status.metadataCount': '{count}件のメタデータ',
  'pages.k8s.forms.endpointslice.namespace.tooltip':
    'EndpointSliceは名前空間スコープのリソースです。',
  'pages.k8s.forms.endpointslice.serviceName': '関連サービス',
  'pages.k8s.forms.endpointslice.serviceName.tooltip':
    'metadata.labels.kubernetes.io/service-nameが自動的に出力されます。選択した名前空間のサービスから選択するか、直接入力できます。',
  'pages.k8s.forms.endpointslice.serviceName.required':
    '関連サービスを選択または入力してください',
  'pages.k8s.forms.endpointslice.serviceName.maxLength':
    'サービス名は最大63文字です',
  'pages.k8s.forms.endpointslice.serviceName.pattern':
    'サービス名には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.endpointslice.serviceName.placeholder':
    'サービス名を選択または入力してください',
  'pages.k8s.forms.endpointslice.addressType': 'アドレスタイプ',
  'pages.k8s.forms.endpointslice.addressType.tooltip':
    'エンドポイントアドレスの形式と一致する必要があります。',
  'pages.k8s.forms.endpointslice.addressType.required':
    'アドレスタイプを選択してください',
  'pages.k8s.forms.endpointslice.validation.endpoints.required':
    'エンドポイントを最低1つ追加してください',
  'pages.k8s.forms.endpointslice.validation.endpoint.addressRequired':
    'エンドポイント {index} には最低1つのアドレスの入力が必要です',
  'pages.k8s.forms.endpointslice.validation.endpoint.addressMismatch':
    'エンドポイント {index} のアドレス{address}はアドレスタイプ{addressType}と一致しません',
  'pages.k8s.forms.endpointslice.validation.port.nameDuplicate':
    'ポート {index} の名前は重複できません',
  'pages.k8s.forms.endpointslice.validation.port.range':
    'ポート {index} のポート番号は1-65535の範囲である必要があります',
  'pages.k8s.forms.endpointslice.validation.name.invalid':
    '名前には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できず、最大63文字です',
  'pages.k8s.forms.endpointslice.validation.serviceName.invalid':
    'サービス名には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できず、最大63文字です',
  'pages.k8s.forms.endpointslice.yaml.endpoint.notObject':
    'YAMLのendpoints[{index}]はオブジェクトである必要があります',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressesNotArray':
    'YAMLのendpoints[{index}].addressesは文字列の配列である必要があります',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressesNotStrings':
    'YAMLのendpoints[{index}].addressesはすべて空でない文字列である必要があります',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressesEmpty':
    'YAMLのendpoints[{index}].addressesには最低1つの文字列アドレスを含める必要があります',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressMismatch':
    'YAMLのendpoints[{index}]のアドレス{address}はアドレスタイプ{addressType}と一致しません',
  'pages.k8s.forms.endpointslice.yaml.ports.notArray':
    'YAMLのportsは配列である必要があります',
  'pages.k8s.forms.endpointslice.yaml.port.notObject':
    'YAMLのports[{index}]はオブジェクトである必要があります',
  'pages.k8s.forms.endpointslice.yaml.port.protocolInvalid':
    'YAMLのports[{index}].protocolはSCTP、TCP、またはUDPである必要があります',
  'pages.k8s.forms.endpointslice.yaml.port.portInvalid':
    'YAMLのports[{index}].portは1-65535の整数である必要があります',
  'pages.k8s.forms.endpointslice.yaml.port.nameNotString':
    'YAMLのports[{index}].nameは文字列である必要があります',
  'pages.k8s.forms.endpointslice.yaml.port.nameInvalid':
    'YAMLのports[{index}].nameには小文字、数字、ハイフン（-）のみ使用でき、最大15文字です',
  'pages.k8s.forms.endpointslice.yaml.port.nameDuplicate':
    'YAMLのports[{index}].nameは重複できません',
  'pages.k8s.forms.endpointslice.yaml.port.appProtocolNotString':
    'YAMLのports[{index}].appProtocolは文字列である必要があります',
  'pages.k8s.forms.endpointslice.yaml.serviceLabelRequired':
    'YAMLにはmetadata.labels.{label}を含める必要があります',
  'pages.k8s.forms.endpointslice.yaml.addressTypeInvalid':
    'YAMLのaddressTypeはFQDN、IPv4、またはIPv6である必要があります',
  'pages.k8s.forms.endpointslice.yaml.endpointsRequired':
    'YAMLのendpointsには最低1つのエンドポイントを含める必要があります',
  'pages.k8s.forms.endpointslice.example': '例: {value}',
  'pages.k8s.forms.endpointslice.condition.unset': '出力しない',
  'pages.k8s.forms.endpointslice.endpoints': 'エンドポイント',
  'pages.k8s.forms.endpointslice.endpoints.description':
    '最低1つのエンドポイントアドレスを入力します。形式はアドレスタイプに一致する必要があります。',
  'pages.k8s.forms.endpointslice.endpoints.addressRequired':
    'エンドポイントアドレスを最低1つ追加してください',
  'pages.k8s.forms.endpointslice.endpoint.title': 'エンドポイント {index}',
  'pages.k8s.forms.endpointslice.endpoint.delete': 'エンドポイントを削除',
  'pages.k8s.forms.endpointslice.endpoint.addresses': 'アドレス設定',
  'pages.k8s.forms.endpointslice.endpoint.addresses.extra':
    '形式はIPv4、IPv6、またはFQDNに一致する必要があります。',
  'pages.k8s.forms.endpointslice.endpoint.addresses.add': 'アドレスを追加',
  'pages.k8s.forms.endpointslice.endpoint.addresses.delete': 'アドレスを削除',
  'pages.k8s.forms.endpointslice.endpoint.addresses.fillFirst':
    '既存のアドレスを先に入力してください',
  'pages.k8s.forms.endpointslice.endpoint.location': '位置情報',
  'pages.k8s.forms.endpointslice.endpoint.hostname': 'ホスト名',
  'pages.k8s.forms.endpointslice.endpoint.hostname.maxLength':
    'ホスト名は最大63文字です',
  'pages.k8s.forms.endpointslice.endpoint.nodeName': 'ノード名',
  'pages.k8s.forms.endpointslice.endpoint.nodeName.maxLength':
    'ノード名は最大253文字です',
  'pages.k8s.forms.endpointslice.endpoint.zone': 'ゾーン',
  'pages.k8s.forms.endpointslice.endpoint.zone.maxLength':
    'ゾーンは最大63文字です',
  'pages.k8s.forms.endpointslice.endpoint.advanced':
    '詳細エンドポイントフィールド',
  'pages.k8s.forms.endpointslice.endpoint.advanced.description':
    '条件、ターゲット参照、トラフィックヒント。',
  'pages.k8s.forms.endpointslice.endpoint.conditions': 'エンドポイントの条件',
  'pages.k8s.forms.endpointslice.endpoint.targetRef': 'ターゲット参照',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.apiVersion':
    'APIバージョン',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.apiVersion.maxLength':
    'APIバージョンは最大100文字です',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.kind.maxLength':
    'タイプは最大63文字です',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.namespace.maxLength':
    '名前空間は最大63文字です',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.fieldPath':
    'フィールドパス',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.fieldPath.maxLength':
    'フィールドパスは最大250文字です',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.resourceVersion':
    'リソースバージョン',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.resourceVersion.maxLength':
    'リソースバージョンは最大100文字です',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.uid.maxLength':
    'UIDは最大100文字です',
  'pages.k8s.forms.endpointslice.endpoint.hints': 'トラフィックヒント',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes': 'ノードヒント',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes.add': 'ノードを追加',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes.delete':
    'ノードを削除',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes.fillFirst':
    '既存のノード名を先に入力してください',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones': 'ゾーンヒント',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.add': 'ゾーンを追加',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.delete':
    'ゾーンを削除',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.placeholder':
    'ゾーン名',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.fillFirst':
    '既存のゾーン名を先に入力してください',
  'pages.k8s.forms.endpointslice.endpoint.add': 'エンドポイントを追加',
  'pages.k8s.forms.endpointslice.port.min': 'ポート番号は1未満にできません',
  'pages.k8s.forms.endpointslice.port.max':
    'ポート番号は65535を超えることはできません',
  'pages.k8s.forms.endpointslice.ports.description':
    'ポートは任意です。入力するとports配列に出力されます。ポート名はこのEndpointSlice内で一意にする必要があります。',
  'pages.k8s.forms.endpointslice.port.name.maxLength':
    'ポート名は最大15文字です',
  'pages.k8s.forms.endpointslice.port.name.pattern':
    'ポート名には小文字、数字、ハイフン（-）のみ使用できます',
  'pages.k8s.forms.endpointslice.port.protocol': 'プロトコル',
  'pages.k8s.forms.endpointslice.port.appProtocol':
    'アプリケーションプロトコル',
  'pages.k8s.forms.endpointslice.port.appProtocol.tooltip':
    '例: http、kubernetes.io/h2c、カスタムプレフィックスのプロトコル。',
  'pages.k8s.forms.endpointslice.port.appProtocol.maxLength':
    'アプリケーションプロトコルは最大250文字です',
  'pages.k8s.forms.endpointslice.port.add': 'ポートを追加',
  'pages.k8s.forms.endpointslice.metadata.description':
    'EndpointSliceリソースにカスタムのラベルとアノテーションを追加します。',
  'pages.k8s.forms.service.title': 'サービスの作成',
  'pages.k8s.forms.service.step.settings': 'サービス設定',
  'pages.k8s.forms.service.namespace.invalid': '名前空間名が無効です',
  'pages.k8s.forms.service.validation.ports.required':
    'ポートを最低1つ追加してください',
  'pages.k8s.forms.service.validation.port.label': 'ポート {index}',
  'pages.k8s.forms.service.validation.port.servicePortRequired':
    '{label}：サービスポートを入力してください',
  'pages.k8s.forms.service.validation.port.servicePortRange':
    '{label}：サービスポートの範囲は1-65535です',
  'pages.k8s.forms.service.validation.port.containerPortRange':
    '{label}：コンテナポートの範囲は1-65535です',
  'pages.k8s.forms.service.validation.port.nameRequiredMultiple':
    '{label}：ポートが複数ある場合はポート名の入力が必要です',
  'pages.k8s.forms.service.validation.port.nameMaxLength':
    '{label}：ポート名は最大{max}文字です',
  'pages.k8s.forms.service.validation.port.namePattern':
    '{label}：ポート名には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.service.validation.port.nameDuplicate':
    '{label}：ポート名{name}が重複しています',
  'pages.k8s.forms.service.validation.port.servicePortDuplicate':
    '{label}：サービスポート{key}が重複しています',
  'pages.k8s.forms.service.validation.port.nodePortRange':
    '{label}：ノードポートの範囲は{min}-{max}です',
  'pages.k8s.forms.service.validation.port.nodePortDuplicate':
    '{label}：ノードポート{key}が重複しています',
  'pages.k8s.forms.service.validation.nameNamespaceRequired':
    '名前と名前空間を入力してください',
  'pages.k8s.forms.service.validation.selectorRequired':
    'ワークロードセレクターを最低1つ追加してください',
  'pages.k8s.forms.service.validation.headlessExternalAccess':
    '内部ドメイン名モードでは外部アクセスを同時に有効にできません',
  'pages.k8s.forms.service.example': '例: {value}',
  'pages.k8s.forms.service.required': '必須',
  'pages.k8s.forms.service.accessMode.clusterIP': '仮想IPアドレス',
  'pages.k8s.forms.service.accessMode.clusterIP.description':
    'サービスに仮想IPアドレスを割り当て、クラスタ内から仮想IPアドレスでサービスにアクセスできます。',
  'pages.k8s.forms.service.accessMode.headless': '内部ドメイン名',
  'pages.k8s.forms.service.accessMode.headless.description':
    'サービスにIPアドレスを割り当てず、クラスタのDNS機能でクラスタ内からサービスにアクセスできます。',
  'pages.k8s.forms.service.port.protocol': 'プロトコル',
  'pages.k8s.forms.service.port.protocol.tooltip':
    'HTTP/HTTPSなどのプロトコルは送信時にappProtocolに書き込まれ、KubernetesのポートプロトコルはTCP/UDP/SCTPとして生成されます。',
  'pages.k8s.forms.service.port.name.maxLength': 'ポート名は最大{max}文字です',
  'pages.k8s.forms.service.port.name.pattern':
    'ポート名には小文字、数字、ハイフン（-）のみ使用でき、ハイフンで開始または終了できません',
  'pages.k8s.forms.service.port.containerPort': 'コンテナポート',
  'pages.k8s.forms.service.port.servicePort': 'サービスポート',
  'pages.k8s.forms.service.port.servicePort.required':
    'サービスポートを入力してください',
  'pages.k8s.forms.service.port.add': 'ポートを追加',
  'pages.k8s.forms.service.internalAccess': '内部アクセスモード',
  'pages.k8s.forms.service.internalAccess.tooltip':
    'クラスタ内からサービスにアクセスする際のアドレス形式を選択します',
  'pages.k8s.forms.service.workloadSelector': 'ワークロード選択',
  'pages.k8s.forms.service.workloadSelector.tooltip':
    'ラベルでワークロードのグループを選択します。サービスのトラフィックはマッチしたPodに転送されます',
  'pages.k8s.forms.service.workloadSelector.add': 'セレクターを追加',
  'pages.k8s.forms.service.workloadSelector.delete':
    'ワークロードセレクターを削除',
  'pages.k8s.forms.service.workloadSelector.pick': 'ワークロードを指定',
  'pages.k8s.forms.service.workloadSelector.keyFirst':
    '既存のワークロードセレクターのキーを先に入力してください。',
  'pages.k8s.forms.service.workloadSelector.noMatch':
    '現在のセレクターにマッチするワークロードがありません。',
  'pages.k8s.forms.service.workloadSelector.noLabels':
    'このワークロードのラベルを読み取れませんでした。セレクターを手動で入力してください。',
  'pages.k8s.forms.service.workloadSelector.hint':
    'ワークロードのラベルをセレクターとして使用します。',
  'pages.k8s.forms.service.ports.tooltip':
    'サービスポートとターゲットのコンテナポートを設定します。ポートプロトコルはサービスマニフェストに同期して書き込まれます',
  'pages.k8s.forms.service.nodePort': 'ノードポート',
  'pages.k8s.forms.service.nodePort.range':
    'ノードポートの範囲は{min}-{max}です',
  'pages.k8s.forms.service.nodePort.duplicate':
    'ノードポート{value}が重複しています',
  'pages.k8s.forms.service.nodePort.ariaLabel':
    'サービスポート{port}のノードポート',
  'pages.k8s.forms.service.nodePort.auto': '自動割り当て',
  'pages.k8s.forms.service.nodePort.extra':
    '任意です。範囲は{min}から{max}で、空欄の場合はクラスタが自動的に割り当てます。',
  'pages.k8s.forms.service.externalAccess': '外部アクセス',
  'pages.k8s.forms.service.externalAccess.description':
    'クラスタ外からサービスにアクセスする方法を設定します。',
  'pages.k8s.forms.service.externalTrafficPolicy': '外部トラフィックポリシー',
  'pages.k8s.forms.service.externalTrafficPolicy.extra':
    'Localはクライアントの送信元IPを保持でき、Clusterはクラスタ全体で転送します。',
  'pages.k8s.forms.service.placeholder.clusterDefault':
    'デフォルトはクラスタが決定',
  'pages.k8s.forms.service.loadBalancerClass.extra':
    'どの種類のロードバランサー実装がこのServiceを担当するかを指定します。',
  'pages.k8s.forms.service.allocateNodePorts': 'NodePortの割り当て',
  'pages.k8s.forms.service.allocateNodePorts.checkbox':
    'LoadBalancerサービスにNodePortを自動割り当て',
  'pages.k8s.forms.service.networking': 'ネットワーキング',
  'pages.k8s.forms.service.networking.notice':
    'Kubernetes 1.35+のServiceネットワーキング機能',
  'pages.k8s.forms.service.networking.notice.dualStack':
    'デュアルスタッククラスタではIP Family PolicyとIP Familiesを明示的に設定することを推奨します。',
  'pages.k8s.forms.service.networking.notice.trafficDistribution':
    'trafficDistributionはEndpointSliceを通じて近接ルーティングの優先度に影響します。',
  'pages.k8s.forms.service.ipFamilies.placeholder':
    'IPファミリーを選択してください',
  'pages.k8s.forms.service.internalTrafficPolicy': '内部トラフィックポリシー',
  'pages.k8s.forms.service.internalTrafficPolicy.extra':
    'Localはノードローカルのエンドポイントにのみ転送し、Clusterはクラスタ全体で転送します。',
  'pages.k8s.forms.service.placeholder.defaultCluster': 'デフォルトはCluster',
  'pages.k8s.forms.service.trafficDistribution': 'トラフィック分布',
  'pages.k8s.forms.service.trafficDistribution.extra':
    '対応するクラスタで、近接または同一ノードへの転送の優先度を表すために使用します。',
  'pages.k8s.forms.service.placeholder.unspecified': 'デフォルトで未指定',
  'pages.k8s.forms.service.sessionAffinity': 'セッションアフィニティ',
  'pages.k8s.forms.service.sessionAffinity.description':
    '指定した時間内に、同じセッションで同じクライアントからのリクエストをすべて同じPodに転送するように設定します。',
  'pages.k8s.forms.service.sessionAffinity.timeout':
    '最大セッション維持時間（s）',
  'pages.k8s.forms.service.sessionAffinity.timeout.required':
    '最大セッション維持時間を入力してください',
  'pages.k8s.forms.service.sessionAffinity.timeout.range':
    '範囲は1から86400です',
  'pages.k8s.forms.service.sessionAffinity.timeout.extra':
    '最大セッション維持時間を設定します。範囲は1から86400で、デフォルトは10800です。',
  'pages.k8s.forms.service.metadata.description':
    'サービスにメタデータを追加します。',
  'pages.k8s.forms.pv.title': '永続ボリュームの作成',
  'pages.k8s.forms.pv.volumeSource': 'ボリュームソース',
  'pages.k8s.forms.pv.volumeSource.required':
    'ボリュームソースを選択してください',
  'pages.k8s.forms.pv.source.hostPath.desc':
    'ノードのローカルパスを使用します。開発や単一ノードの環境に適しています。',
  'pages.k8s.forms.pv.source.local.desc':
    'ノードのローカルディスクを使用します。ノードアフィニティの設定が必要です。',
  'pages.k8s.forms.pv.source.nfs.desc':
    'NFSサーバーがエクスポートしたディレクトリを使用します。',
  'pages.k8s.forms.pv.source.csi.desc':
    'CSIドライバーが提供するボリュームを使用します。',
  'pages.k8s.forms.pv.hostPathType.unspecified': '指定しない',
  'pages.k8s.forms.pv.nfs.server': 'サーバー',
  'pages.k8s.forms.pv.nfs.server.required': 'NFSサーバーを入力してください',
  'pages.k8s.forms.pv.nfs.server.placeholder': '例: 10.0.0.10',
  'pages.k8s.forms.pv.nfs.path': 'エクスポートパス',
  'pages.k8s.forms.pv.nfs.path.required':
    'NFSエクスポートパスを入力してください',
  'pages.k8s.forms.pv.nfs.path.placeholder': '例: /exports/data',
  'pages.k8s.forms.pv.csi.driver': 'ドライバー',
  'pages.k8s.forms.pv.csi.driver.required': 'CSIドライバーを入力してください',
  'pages.k8s.forms.pv.csi.driver.placeholder': '例: ebs.csi.aws.com',
  'pages.k8s.forms.pv.csi.volumeHandle': 'ボリュームハンドル',
  'pages.k8s.forms.pv.csi.volumeHandle.required':
    'ボリュームハンドルを入力してください',
  'pages.k8s.forms.pv.csi.volumeHandle.placeholder':
    'volumeHandleを入力してください',
  'pages.k8s.forms.pv.fsType': 'ファイルシステム',
  'pages.k8s.forms.pv.fsType.placeholder': '例: ext4',
  'pages.k8s.forms.pv.csi.volumeAttributes': 'ボリューム属性',
  'pages.k8s.forms.pv.csi.volumeAttributes.extra':
    'CSIドライバーの要件に従ってvolumeAttributesを入力します。',
  'pages.k8s.forms.pv.csi.volumeAttributes.delete': 'ボリューム属性を削除',
  'pages.k8s.forms.pv.csi.volumeAttributes.keyFirst':
    '既存の属性のキーを先に入力してください。',
  'pages.k8s.forms.pv.local.path': 'ローカルパス',
  'pages.k8s.forms.pv.local.path.required': 'ローカルパスを入力してください',
  'pages.k8s.forms.pv.local.path.placeholder': '例: /mnt/disks/ssd1',
  'pages.k8s.forms.pv.nodeAffinity': 'ノードアフィニティ',
  'pages.k8s.forms.pv.nodeAffinity.desc':
    'Local永続ボリュームは、そのディスクが実際に存在するノードに制約する必要があります。',
  'pages.k8s.forms.pv.nodeAffinity.key.required':
    'ラベルキーを入力してください',
  'pages.k8s.forms.pv.nodeAffinity.key.placeholder':
    '例: kubernetes.io/hostname',
  'pages.k8s.forms.pv.nodeAffinity.operator': '演算子',
  'pages.k8s.forms.pv.nodeAffinity.operator.required':
    '演算子を選択してください',
  'pages.k8s.forms.pv.nodeAffinity.selectNode': 'クラスタのノードから選択',
  'pages.k8s.forms.pv.nodeAffinity.selectNode.extra':
    'ノードを選択すると、その名前が下のマッチ値に追加されます（ラベルキーがkubernetes.io/hostnameの場合に適用）。',
  'pages.k8s.forms.pv.nodeAffinity.selectNode.placeholder':
    'ノードを選択してください',
  'pages.k8s.forms.pv.nodeAffinity.values': 'マッチ値',
  'pages.k8s.forms.pv.nodeAffinity.values.extra':
    'In/NotInは複数の値を入力できます。Gt/Ltは数値1つのみ対応しています。',
  'pages.k8s.forms.pv.nodeAffinity.values.delete': 'マッチ値を削除',
  'pages.k8s.forms.pv.nodeAffinity.values.placeholder':
    'マッチ値を入力してください',
  'pages.k8s.forms.pv.nodeAffinity.values.first':
    '既存のマッチ値を先に入力してください。',
  'pages.k8s.forms.pv.nodeAffinity.values.required':
    'ノードアフィニティのマッチ値を入力してください',
  'pages.k8s.forms.pv.nodeAffinity.values.single':
    'Gt/Lt演算子ではノードアフィニティのマッチ値は1つのみ入力できます',
  'pages.k8s.forms.pv.nodeAffinity.values.numeric':
    'Gt/Lt演算子のマッチ値は数値である必要があります',
  'pages.k8s.forms.pv.hostPath': 'ホストパス',
  'pages.k8s.forms.pv.hostPath.extra':
    'HostPathは開発や単一ノードの環境に適しています。本番環境ではCSI/NFS/Localを優先することを推奨します。',
  'pages.k8s.forms.pv.hostPath.required': 'ホストパスを入力してください',
  'pages.k8s.forms.pv.hostPath.placeholder': '例: /tmp/example-pv',
  'pages.k8s.forms.pv.hostPathType': 'パスタイプ',
  'pages.k8s.forms.pv.capacity.extra':
    '永続ボリュームが外部に宣言するストレージ容量を定義します。',
  'pages.k8s.forms.pv.capacity.positive': '容量は0より大きくなければなりません',
  'pages.k8s.forms.pv.capacity.unit': '容量の単位',
  'pages.k8s.forms.pv.accessModes.extra':
    '1つ以上のアクセスモードを選択します。バックエンドボリュームの能力と一致している必要があります。',
  'pages.k8s.forms.pv.reclaimPolicy': 'リクレームポリシー',
  'pages.k8s.forms.pv.reclaimPolicy.extra':
    'PVC削除後に永続ボリュームをどう扱うかを指定します。',
  'pages.k8s.forms.pv.reclaimPolicy.required':
    'リクレームポリシーを選択してください',
  'pages.k8s.forms.pv.volumeMode': 'ボリュームモード',
  'pages.k8s.forms.pv.storageClass.extra':
    '空欄の場合はストレージクラスを指定しません。',
  'pages.k8s.forms.pv.storageClass.placeholder':
    'ストレージクラス名を入力してください',
  'pages.k8s.forms.pv.mountOptions': 'マウントオプション',
  'pages.k8s.forms.pv.mountOptions.desc':
    'PVにマウントオプションを追加します。例: nfsvers=4.1やnoatime。',
  'pages.k8s.forms.pv.mountOptions.delete': 'マウントオプションを削除',
  'pages.k8s.forms.pv.mountOptions.placeholder':
    'マウントオプションを入力してください',
  'pages.k8s.forms.pv.mountOptions.first':
    '既存のマウントオプションを先に入力してください。',
  'pages.k8s.forms.pv.claimRef': '事前バインドクレーム',
  'pages.k8s.forms.pv.claimRef.desc':
    '指定したPVCに事前バインドします。通常は静的バインドが必要な場合のみ入力します。',
  'pages.k8s.forms.pv.claimRef.namespace.placeholder':
    'PVCの名前空間を入力してください',
  'pages.k8s.forms.pv.claimRef.name': 'クレーム名',
  'pages.k8s.forms.pv.claimRef.name.placeholder': 'PVC名を入力してください',
  'pages.k8s.forms.pv.claimRef.namespace.required':
    '事前バインドクレームには名前空間の入力が必要です',
  'pages.k8s.forms.pv.claimRef.name.required':
    '事前バインドクレームにはクレーム名の入力が必要です',
  'pages.k8s.forms.pv.metadata.desc':
    '永続ボリュームにラベルとアノテーションを追加します。',
  'pages.k8s.forms.pvc.title': '永続ボリューム要求の作成',
  'pages.k8s.forms.pvc.mode': '作成方法',
  'pages.k8s.forms.pvc.mode.required': '作成方法を選択してください',
  'pages.k8s.forms.pvc.mode.storageClass': 'ストレージクラスから作成',
  'pages.k8s.forms.pvc.mode.storageClass.desc':
    '既存のストレージクラスを選択してボリュームを作成します。',
  'pages.k8s.forms.pvc.mode.persistentVolume':
    '既存の永続ボリュームにバインドして作成',
  'pages.k8s.forms.pvc.mode.persistentVolume.desc':
    '既存の永続ボリュームを選択してボリュームを作成します。',
  'pages.k8s.forms.pvc.storageClass.default': '{name}（デフォルト）',
  'pages.k8s.forms.pvc.storageClass.extra':
    'ストレージクラスを選択して特定の種類のボリュームを作成します。',
  'pages.k8s.forms.pvc.storageClass.required':
    'ストレージクラスを選択してください',
  'pages.k8s.forms.pvc.storageClass.notFound':
    '利用可能なストレージクラスが見つかりません',
  'pages.k8s.forms.pvc.storageClass.placeholder':
    'ストレージクラスを選択または入力してください',
  'pages.k8s.forms.pvc.volume.extra':
    'バインドする永続ボリューム名を選択または入力します（要求にバインドされていない永続ボリュームのみ表示されます）。',
  'pages.k8s.forms.pvc.volume.notFound':
    'バインド可能な永続ボリュームが見つかりません',
  'pages.k8s.forms.pvc.volumeStorageClass': '永続ボリュームのストレージクラス',
  'pages.k8s.forms.pvc.volumeStorageClass.extra':
    '永続ボリュームのストレージクラスと一致している必要があります。永続ボリュームにストレージクラスが設定されていない場合は空欄にします。',
  'pages.k8s.forms.pvc.volumeStorageClass.placeholder':
    '空欄の場合、永続ボリュームにストレージクラスなし',
  'pages.k8s.forms.pvc.accessModes.extra.bind':
    '永続ボリュームがサポートするアクセスモードの範囲内である必要があります。',
  'pages.k8s.forms.pvc.accessModes.extra.storageClass':
    'ストレージクラスがサポートする1つ以上のアクセスモードを選択します。',
  'pages.k8s.forms.pvc.volumeMode': 'ボリュームモード',
  'pages.k8s.forms.pvc.volumeMode.extra':
    'Filesystemはディレクトリとしてマウントされます。Blockは生のブロックデバイスとしてコンテナに提供されます。',
  'pages.k8s.forms.pvc.capacity': 'ボリューム容量',
  'pages.k8s.forms.pvc.capacity.extra.bind':
    '要求容量はバインドされた永続ボリュームの容量を超えることはできません。',
  'pages.k8s.forms.pvc.capacity.required': 'ボリューム容量を入力してください',
  'pages.k8s.forms.pvc.capacity.positive':
    'ボリューム容量は0より大きくなければなりません',
  'pages.k8s.forms.pvc.capacity.unit': '容量の単位',
  'pages.k8s.forms.pvc.metadata.desc': 'ボリュームにメタデータを追加します。',
  'pages.k8s.forms.storageclass.title': 'ストレージクラスの作成',
  'pages.k8s.forms.storageclass.step.settings': 'ストレージクラス設定',
  'pages.k8s.forms.storageclass.listSeparator': '、',
  'pages.k8s.forms.storageclass.isDefault': 'デフォルトストレージクラスに設定',
  'pages.k8s.forms.storageclass.isDefault.required':
    'デフォルトストレージクラスにするかどうかを選択してください',
  'pages.k8s.forms.storageclass.isDefault.extra':
    'ストレージクラスを指定しない永続ボリューム要求はデフォルトストレージクラスを使用します。',
  'pages.k8s.forms.storageclass.isDefault.existing':
    'クラスタには既にデフォルトストレージクラス{names}があります。複数のデフォルトストレージクラスが同時に存在する場合、ストレージクラスを指定しない要求は最も新しく作成されたものを使用します。',
  'pages.k8s.forms.storageclass.provisioner': 'プロビジョナー',
  'pages.k8s.forms.storageclass.provisioner.extra':
    'CSIドライバーまたはボリュームプラグインの名前を入力します。例: ebs.csi.aws.com。',
  'pages.k8s.forms.storageclass.provisioner.required':
    'プロビジョナーを入力してください',
  'pages.k8s.forms.storageclass.reclaimPolicy': 'リクレーム方式',
  'pages.k8s.forms.storageclass.reclaimPolicy.required':
    'リクレーム方式を選択してください',
  'pages.k8s.forms.storageclass.bindingMode': 'ボリュームバインディングモード',
  'pages.k8s.forms.storageclass.bindingMode.required':
    'ボリュームバインディングモードを選択してください',
  'pages.k8s.forms.storageclass.bindingMode.extra':
    '遅延バインドでは、Podがボリュームを使用する時点ではじめて永続ボリュームを作成してバインドします。',
  'pages.k8s.forms.storageclass.bindingMode.immediate': '即時バインド',
  'pages.k8s.forms.storageclass.bindingMode.waitForFirstConsumer':
    '遅延バインド',
  'pages.k8s.forms.storageclass.expansion': 'ボリューム拡張',
  'pages.k8s.forms.storageclass.expansion.extra':
    '作成後にボリューム容量の拡張を許可するかどうかを選択します。',
  'pages.k8s.forms.storageclass.expansion.required':
    'ボリューム拡張を許可するかどうかを選択してください',
  'pages.k8s.forms.storageclass.parameters': 'パラメータ',
  'pages.k8s.forms.storageclass.parameters.extra':
    'プロビジョナー（CSIドライバー）の要件に従って入力します。パラメータはそのままプロビジョナーに渡されます。',
  'pages.k8s.forms.storageclass.parameters.delete': 'パラメータを削除',
  'pages.k8s.forms.storageclass.parameters.keyFirst':
    '既存のパラメータのキーを先に入力してください。',
  'pages.k8s.forms.storageclass.parameters.duplicate':
    'パラメータキーは重複できません',
  'pages.k8s.forms.storageclass.mountOptions': 'マウントオプション',
  'pages.k8s.forms.storageclass.mountOptions.extra':
    'このストレージクラスから動的に作成される永続ボリュームには、これらのマウントオプションが付与されます。例: noatimeやnfsvers=4.1。',
  'pages.k8s.forms.storageclass.mountOptions.delete':
    'マウントオプションを削除',
  'pages.k8s.forms.storageclass.mountOptions.placeholder':
    'マウントオプションを入力してください',
  'pages.k8s.forms.storageclass.mountOptions.first':
    '既存のマウントオプションを先に入力してください。',
  'pages.k8s.forms.storageclass.yaml.provisionerRequired':
    'YAMLにはprovisionerを含める必要があります',
  'pages.k8s.forms.edit.pvc.clone.title': '永続ボリューム要求のクローン',
  'pages.k8s.forms.edit.pvc.clone.name.pattern':
    '名前には小文字、数字、ハイフンのみ使用できます',
  'pages.k8s.forms.edit.pvc.clone.name.sameAsSource':
    '名前は現在の永続ボリューム要求と同じにはできません',
  'pages.k8s.forms.edit.pvc.clone.help':
    'クローンは現在のPVC（容量 {capacity}）に基づいて新しい永続ボリューム要求を作成します。アクセスモード、ボリュームモード、ストレージクラスは同じままです。',
  'pages.k8s.forms.edit.pvc.expand.title': '永続ボリューム要求の容量拡張',
  'pages.k8s.forms.edit.pvc.expand.denied':
    'ストレージクラス{name}で「ボリューム拡張を許可」が有効になっていないため、拡張できません。先にストレージクラスで有効にしてから再試行してください。',
  'pages.k8s.forms.edit.pvc.expand.noStorageClass':
    'この永続ボリューム要求にはストレージクラスが指定されておらず、拡張できません。',
  'pages.k8s.forms.edit.pvc.expand.unknown':
    'ストレージクラス{name}を読み取れないため、ボリューム拡張が許可されているか確認できません。許可されていない場合、送信はクラスタに拒否されます。',
  'pages.k8s.forms.edit.pvc.expand.help':
    '現在の容量は {capacity} です。容量の増加のみ対応しており、使用するストレージクラスがボリューム拡張を許可している必要があります。',
  'pages.k8s.forms.edit.pvc.size.belowCurrent':
    '容量は現在の容量 {current} 未満にできません',
  'pages.k8s.forms.edit.storageclass.default.unset.title':
    'デフォルトストレージクラスを解除',
  'pages.k8s.forms.edit.storageclass.default.set.title':
    'デフォルトストレージクラスに設定',
  'pages.k8s.forms.edit.storageclass.default.others':
    '既存のデフォルトストレージクラス：{names}。複数のデフォルトストレージクラスが同時に存在する場合、ストレージクラスを指定しない永続ボリューム要求は最も新しく作成されたものを使用します。先に既存のデフォルトストレージクラスを解除することを推奨します。',
  'pages.k8s.forms.edit.storageclass.default.unset.confirm':
    'ストレージクラス{name}のデフォルト設定を解除してもよろしいですか？',
  'pages.k8s.forms.edit.storageclass.default.unset.hint':
    '解除すると、ストレージクラスを指定しない永続ボリューム要求は以後使用しません。作成済みの永続ボリューム要求には影響しません。',
  'pages.k8s.forms.edit.storageclass.default.set.confirm':
    'ストレージクラス{name}をデフォルトストレージクラスに設定してもよろしいですか？',
  'pages.k8s.forms.edit.storageclass.default.set.hint':
    '設定すると、ストレージクラスを指定しない永続ボリューム要求がこれを使用します。作成済みの永続ボリューム要求には影響しません。',
  'pages.k8s.forms.edit.storageclass.volumeOps.title': 'ボリューム操作の設定',
  'pages.k8s.forms.edit.storageclass.volumeOps.allowExpansion':
    'ボリューム拡張を許可',
  'pages.k8s.forms.edit.storageclass.volumeOps.help':
    '有効にすると、このストレージクラスを使用する永続ボリューム要求は拡張できます（ストレージプラグインの対応も必要です）。無効化は以後の拡張リクエストにのみ影響します。',
  'pages.k8s.forms.ingress.title': 'Ingressの作成',
  'pages.k8s.forms.ingress.nameNamespaceRequired':
    '名前と名前空間を入力してください',
  'pages.k8s.forms.ingress.rules': 'ルーティングルール',
  'pages.k8s.forms.ingress.rules.required':
    'ルーティングルールを最低1つ追加してください',
  'pages.k8s.forms.ingress.rewriteTarget': 'リライトパス',
  'pages.k8s.forms.ingress.rewriteTarget.required':
    'リライトパスを入力してください',
  'pages.k8s.forms.ingress.metadata.description':
    'Ingressにメタデータを追加します。',
  'pages.k8s.forms.ingress.host': 'ドメイン',
  'pages.k8s.forms.ingress.host.maxLength': 'ドメインは最大253文字です',
  'pages.k8s.forms.ingress.host.pattern':
    'ドメインには小文字、数字、ハイフン（-）、ドット（.）のみ使用でき、*.で開始できます',
  'pages.k8s.forms.ingress.host.requiredForHttps':
    'HTTPSルートにはドメインの入力が必要です',
  'pages.k8s.forms.ingress.host.tooltip':
    '空欄の場合はすべてのドメインにマッチします。',
  'pages.k8s.forms.ingress.protocol': 'プロトコル',
  'pages.k8s.forms.ingress.path': 'パス',
  'pages.k8s.forms.ingress.rewrite.example.all': 'すべてのパスにマッチ',
  'pages.k8s.forms.ingress.rewrite.example.apiPrefix':
    '/apiで始まるパスにマッチ',
  'pages.k8s.forms.ingress.rewrite.example.htmlSuffix':
    '/htmlで終わるパスにマッチ',
  'pages.k8s.forms.ingress.rewrite.example.userId': '/user/:idにマッチ',
  'pages.k8s.forms.ingress.rewrite.example.oldToNew': '/oldを/newにマッチ',
  'pages.k8s.forms.ingress.rewrite.tooltip.intro':
    'クライアントリクエストのパスを書き換えるために使用します。静的パス（例: /new-path）、動的パス（例: /$1、/$2など）、組み合わせパス（例: /v1/$1）、正規表現に対応しています',
  'pages.k8s.forms.ingress.rewrite.tooltip.usage': '使用例',
  'pages.k8s.forms.ingress.rewrite.tooltip.regex': '正規表現',
  'pages.k8s.forms.ingress.rewrite.tooltip.note':
    '注：正規表現はpathフィールドの正規表現と一致させる必要があります',
  'pages.k8s.forms.ingress.notice.title':
    'Kubernetes 1.35+のルーティングに関する推奨事項',
  'pages.k8s.forms.ingress.notice.gatewayApi':
    'Ingressリソースは引き続き使用できます。複雑なトラフィックガバナンス機能を新規に構築する場合は、Gateway APIの検討を推奨します。',
  'pages.k8s.forms.ingress.notice.tls':
    'HTTPSルートではTLS Secretを明示的に指定することを推奨します。バックエンドポートにはポート番号または名前付きポートを指定できます。',
  'pages.k8s.forms.ingress.ingressClass.tooltip':
    'このIngressを処理するコントローラークラスを指定します。',
  'pages.k8s.forms.ingress.ingressClass.placeholder': '例: nginx、alb、traefik',
  'pages.k8s.forms.ingress.tlsSecret.tooltip':
    'HTTPSルートで使用するTLS Secretです。tls.crtとtls.keyを含む必要があります。',
  'pages.k8s.forms.ingress.tlsSecret.placeholder': '例: example-com-tls',
  'pages.k8s.forms.ingress.summary.separator': '、',
  'pages.k8s.forms.ingress.customBackend': 'カスタムバックエンド',
  'pages.k8s.forms.ingress.resourceBackend':
    'リソースバックエンド：{kind}/{name}',
  'pages.k8s.forms.ingress.allHosts': 'すべてのドメイン',
  'pages.k8s.forms.ingress.summary.protocol': 'プロトコル：{protocol}',
  'pages.k8s.forms.ingress.summary.paths': 'パス：{paths}',
  'pages.k8s.forms.ingress.summary.services': 'サービス：{services}',
  'pages.k8s.forms.ingress.summary.count': '数量：{count}',
  'pages.k8s.forms.ingress.rule.add': 'ルーティングルールを追加',
  'pages.k8s.forms.ingress.rule.edit': 'ルーティングルールを編集',
  'pages.k8s.forms.ingress.rule.delete': 'ルーティングルールを削除',
  'pages.k8s.forms.ingress.rule.addDescription':
    'ルーティングルールを追加して、ドメインのパスをサービスにマッピングします。',
  'pages.k8s.forms.ingress.rule.incomplete':
    'ルーティングルールの設定を完了してください',
  'pages.k8s.forms.ingress.rewrite': 'パスリライト',
  'pages.k8s.forms.ingress.rewrite.description':
    '正規表現で現在のルーティングルールのリライトパスを設定します',
  'pages.k8s.forms.ingress.port.notFound':
    'ポート番号またはポート名を入力してください',
  'pages.k8s.forms.ingress.port.required': 'ポートを選択してください',
  'pages.k8s.forms.ingress.paths.required': 'パスを最低1つ追加してください',
  'pages.k8s.forms.ingress.path.required': 'パスを入力してください',
  'pages.k8s.forms.ingress.path.leadingSlash': 'パスは/で始まる必要があります',
  'pages.k8s.forms.ingress.path.delete': 'パスを削除',
  'pages.k8s.forms.ingress.pathType': 'マッチ方式',
  'pages.k8s.forms.ingress.pathType.required': 'マッチ方式を選択してください',
  'pages.k8s.forms.ingress.service.required': 'サービスを選択してください',
  'pages.k8s.forms.ingressclass.title': 'IngressClassの作成',
  'pages.k8s.forms.ingressclass.parameters': 'パラメータ参照',
  'pages.k8s.forms.ingressclass.parameters.extra':
    'パラメータ参照はコントローラーが必要とする設定リソースを関連付けるために使用します。無効の場合、spec.parametersは出力されません。',
  'pages.k8s.forms.ingressclass.parameters.required':
    'パラメータ参照を有効にするかどうかを選択してください',
  'pages.k8s.forms.ingressclass.parameters.notEnabled': '有効にしない',
  'pages.k8s.forms.ingressclass.parameters.kindRequired':
    'パラメータ参照にはタイプの入力が必要です',
  'pages.k8s.forms.ingressclass.parameters.nameRequired':
    'パラメータ参照には名前の入力が必要です',
  'pages.k8s.forms.ingressclass.parameters.namespaceRequired':
    '名前空間スコープのパラメータ参照には名前空間の入力が必要です',
  'pages.k8s.forms.ingressclass.labelKeyDuplicate':
    'ラベルキーは重複できません',
  'pages.k8s.forms.ingressclass.annotationKeyDuplicate':
    'アノテーションキーは重複できません',
  'pages.k8s.forms.ingressclass.controller': 'コントローラー',
  'pages.k8s.forms.ingressclass.controller.required':
    'コントローラーを入力してください',
  'pages.k8s.forms.ingressclass.controller.maxLength':
    'コントローラーは最大250文字です',
  'pages.k8s.forms.ingressclass.controller.extra':
    '通常はドメインパス形式です。例: k8s.io/ingress-nginx。',
  'pages.k8s.forms.ingressclass.isDefault': 'デフォルトのIngressClass',
  'pages.k8s.forms.ingressclass.isDefault.extra':
    '設定するとingressclass.kubernetes.io/is-default-classアノテーションが出力されます。',
  'pages.k8s.forms.ingressclass.isDefault.required':
    'デフォルトクラスにするかどうかを選択してください',
  'pages.k8s.forms.ingressclass.metadata.description':
    'IngressClassリソースにラベルとアノテーションを追加します。',
  'pages.k8s.forms.ingressclass.scope': 'スコープ',
  'pages.k8s.forms.ingressclass.scope.cluster': 'クラスタスコープ',
  'pages.k8s.forms.ingressclass.scope.namespace': '名前空間スコープ',
  'pages.k8s.forms.ingressclass.scope.required':
    'パラメータのスコープを選択してください',
  'pages.k8s.forms.ingressclass.scope.placeholder':
    'スコープを選択してください',
  'pages.k8s.forms.ingressclass.apiGroup': 'APIグループ',
  'pages.k8s.forms.ingressclass.apiGroup.extra':
    '例: k8s.example.com。コアAPIグループは空欄にできます。',
  'pages.k8s.forms.ingressclass.apiGroup.placeholder':
    'APIグループを入力してください',
  'pages.k8s.forms.ingressclass.parameterKind.required':
    'パラメータリソースタイプを入力してください',
  'pages.k8s.forms.ingressclass.parameterName.required':
    'パラメータリソース名を入力してください',
  'pages.k8s.forms.ingressclass.parameterNamespace.required':
    'パラメータの名前空間を入力してください',
  'pages.k8s.forms.ingressclass.yaml.noNamespace':
    'IngressClassはクラスタスコープのリソースのため、YAMLにmetadata.namespaceを含めてはいけません',
  'pages.k8s.forms.ingressclass.yaml.controllerRequired':
    'YAMLにはspec.controllerを含める必要があります',
  'pages.k8s.forms.ingressclass.yaml.parametersKindName':
    'YAMLのspec.parametersにはkindとnameを含める必要があります',
  'pages.k8s.forms.ingressclass.yaml.parametersScope':
    'YAMLのspec.parameters.scopeはClusterまたはNamespaceである必要があります',
  'pages.k8s.forms.ingressclass.yaml.parametersNamespaceRequired':
    '名前空間スコープのパラメータ参照にはnamespaceを含める必要があります',
  'pages.k8s.forms.ingressclass.yaml.parametersNamespaceOnlyNamespaced':
    'Namespaceスコープのパラメータ参照のみがnamespaceを含められます',
  'pages.k8s.forms.networkpolicy.title': 'NetworkPolicyの作成',
  'pages.k8s.forms.networkpolicy.denyAll': 'すべて拒否',
  'pages.k8s.forms.networkpolicy.ingress': 'イングレスルール',
  'pages.k8s.forms.networkpolicy.egress': 'エグレスルール',
  'pages.k8s.forms.networkpolicy.source': '送信元',
  'pages.k8s.forms.networkpolicy.destination': '宛先',
  'pages.k8s.forms.networkpolicy.metadata.description':
    'NetworkPolicyリソースにラベルとアノテーションを追加します。',
  'pages.k8s.forms.networkpolicy.policyTypes': 'ポリシータイプ',
  'pages.k8s.forms.networkpolicy.policyTypes.required':
    'ポリシータイプを最低1つ選択してください',
  'pages.k8s.forms.networkpolicy.policyTypes.ingress': 'イングレストラフィック',
  'pages.k8s.forms.networkpolicy.policyTypes.egress': 'エグレストラフィック',
  'pages.k8s.forms.networkpolicy.policyTypes.description':
    'NetworkPolicyが適用されるトラフィックの方向を選択します。選択しなかった方向のルールは出力されません。',
  'pages.k8s.forms.networkpolicy.policyTypes.tooltip':
    'spec.policyTypesに対応します。',
  'pages.k8s.forms.networkpolicy.podSelector.description':
    '空の場合、現在の名前空間内のすべてのPodにマッチします。',
  'pages.k8s.forms.networkpolicy.podSelector.tooltip':
    'spec.podSelectorに対応します。matchLabelsとmatchExpressionsを使用できます。',
  'pages.k8s.forms.networkpolicy.podSelector.emptyHint':
    'マッチ条件が未入力です。空のpodSelectorが出力され、ポリシーはこの名前空間内のすべてのPodに適用されます。',
  'pages.k8s.forms.networkpolicy.selector.expressionKeyFirst':
    '既存の式のキーを先に入力してください。',
  'pages.k8s.forms.networkpolicy.selector.expressionKeyRequired':
    '{label}の式にはキーの入力が必要です',
  'pages.k8s.forms.networkpolicy.selector.expressionValuesRequired':
    '{label}の{operator}式には最低1つの値の入力が必要です',
  'pages.k8s.forms.networkpolicy.matchLabels': 'マッチラベル',
  'pages.k8s.forms.networkpolicy.matchLabels.description':
    'key/valueでKubernetesラベルを正確にマッチさせます。',
  'pages.k8s.forms.networkpolicy.matchLabels.delete': 'マッチラベルを削除',
  'pages.k8s.forms.networkpolicy.matchExpressions': 'マッチ式',
  'pages.k8s.forms.networkpolicy.matchExpressions.description':
    'In、NotIn、Exists、DoesNotExistの条件式に対応しています。',
  'pages.k8s.forms.networkpolicy.matchExpressions.valuesPlaceholder':
    '値を入力してEnterを押します',
  'pages.k8s.forms.networkpolicy.matchExpressions.noValues':
    '値の入力は不要です',
  'pages.k8s.forms.networkpolicy.matchExpressions.delete': '式を削除',
  'pages.k8s.forms.networkpolicy.namespaceSelector': '名前空間セレクター',
  'pages.k8s.forms.networkpolicy.peerType.podAndNamespace': 'Pod + 名前空間',
  'pages.k8s.forms.networkpolicy.peerType.ipBlock': 'IPブロック',
  'pages.k8s.forms.networkpolicy.ipBlock.cidrPlaceholder':
    'CIDR。例: 10.0.0.0/24',
  'pages.k8s.forms.networkpolicy.ipBlock.exceptPlaceholder':
    '除外するCIDR。入力してEnterを押します',
  'pages.k8s.forms.networkpolicy.ipBlock.cidrInvalid':
    'CIDRの形式が正しくありません。例: 10.0.0.0/24またはfd00::/64',
  'pages.k8s.forms.networkpolicy.ipBlock.exceptInvalid':
    '除外ネットワーク{item}は有効なCIDRではありません',
  'pages.k8s.forms.networkpolicy.ipBlock.exceptNotSubset':
    '除外ネットワーク{item}は{cidr}の真部分集合である必要があります',
  'pages.k8s.forms.networkpolicy.port.range':
    'ポート番号は1-65535の範囲である必要があります',
  'pages.k8s.forms.networkpolicy.port.namePattern':
    'ポート名は最大15文字で、小文字、数字、ハイフン（-）のみ使用でき、最低1つの文字を含む必要があります',
  'pages.k8s.forms.networkpolicy.port.placeholder': 'ポート番号またはポート名',
  'pages.k8s.forms.networkpolicy.port.add': 'ポートを追加',
  'pages.k8s.forms.networkpolicy.endPort': '終了ポート',
  'pages.k8s.forms.networkpolicy.endPort.portMustBeNumber':
    '終了ポートを設定する場合、ポートには数値の入力が必要です',
  'pages.k8s.forms.networkpolicy.endPort.range':
    '終了ポートは1-65535の範囲である必要があります',
  'pages.k8s.forms.networkpolicy.endPort.lessThanPort':
    '終了ポートは開始ポート未満にできません',
  'pages.k8s.forms.networkpolicy.endPort.hint':
    '終了ポートはポート範囲に使用します。開始ポートが数値で、終了ポートが開始ポート以上である必要があります。',
  'pages.k8s.forms.networkpolicy.peer.cidrRequired':
    '{peer} {index} のIPブロックにはCIDRの入力が必要です',
  'pages.k8s.forms.networkpolicy.peer.cidrInvalid':
    '{peer} {index} のCIDR {cidr}の形式が正しくありません',
  'pages.k8s.forms.networkpolicy.peer.prefix': '{peer} {index} の{message}',
  'pages.k8s.forms.networkpolicy.peer.podSelectorOf':
    '{peer} {index} のPodセレクター',
  'pages.k8s.forms.networkpolicy.peer.namespaceSelectorOf':
    '{peer} {index} の名前空間セレクター',
  'pages.k8s.forms.networkpolicy.rule.prefix': '{rule} {index}：{message}',
  'pages.k8s.forms.networkpolicy.summary.peers': '{label}：{text}',
  'pages.k8s.forms.networkpolicy.summary.ports': 'ポート：{text}',
  'pages.k8s.forms.networkpolicy.summary.portCount': '{count}件のポート',
  'pages.k8s.forms.networkpolicy.summary.allPorts': 'すべてのポート',
  'pages.k8s.forms.networkpolicy.ingress.add': 'イングレスルールを追加',
  'pages.k8s.forms.networkpolicy.ingress.addDescription':
    'ターゲットPodへのアクセスを許可する送信元とポートを設定します。',
  'pages.k8s.forms.networkpolicy.ingress.description':
    'ルールに一致する送信元からのターゲットPodへのアクセスを許可します',
  'pages.k8s.forms.networkpolicy.ingress.delete': 'イングレスルールを削除',
  'pages.k8s.forms.networkpolicy.ingress.addPeer': '送信元を追加',
  'pages.k8s.forms.networkpolicy.ingress.deletePeer': '送信元を削除',
  'pages.k8s.forms.networkpolicy.ingress.peerCount': '{count}件の送信元',
  'pages.k8s.forms.networkpolicy.ingress.allPeers': 'すべての送信元',
  'pages.k8s.forms.networkpolicy.ingress.denyAll':
    'イングレスルールが未追加です。ingress: []が出力され、選択したPodのすべてのイングレストラフィックが拒否されます。',
  'pages.k8s.forms.networkpolicy.ingress.disabled':
    'ポリシータイプでイングレストラフィックが選択されていないため、作成時にingressルールは出力されません。',
  'pages.k8s.forms.networkpolicy.ingress.tooltip':
    'spec.ingressに対応します。ルールが未追加の場合は空の配列が出力され、すべてのイングレストラフィックが拒否されます。',
  'pages.k8s.forms.networkpolicy.egress.add': 'エグレスルールを追加',
  'pages.k8s.forms.networkpolicy.egress.addDescription':
    'ターゲットPodがアクセスできる宛先とポートを設定します。',
  'pages.k8s.forms.networkpolicy.egress.description':
    'ターゲットPodによる、ルールに一致する宛先へのアクセスを許可します',
  'pages.k8s.forms.networkpolicy.egress.delete': 'エグレスルールを削除',
  'pages.k8s.forms.networkpolicy.egress.addPeer': '宛先を追加',
  'pages.k8s.forms.networkpolicy.egress.deletePeer': '宛先を削除',
  'pages.k8s.forms.networkpolicy.egress.peerCount': '{count}件の宛先',
  'pages.k8s.forms.networkpolicy.egress.allPeers': 'すべての宛先',
  'pages.k8s.forms.networkpolicy.egress.denyAll':
    'エグレスルールが未追加です。egress: []が出力され、選択したPodのすべてのエグレストラフィックが拒否されます。',
  'pages.k8s.forms.networkpolicy.egress.disabled':
    'ポリシータイプでエグレストラフィックが選択されていないため、作成時にegressルールは出力されません。',
  'pages.k8s.forms.networkpolicy.egress.tooltip':
    'spec.egressに対応します。ルールが未追加の場合は空の配列が出力され、すべてのエグレストラフィックが拒否されます。',
  'pages.k8s.forms.secret.binaryValue': 'バイナリデータ',
  'pages.k8s.forms.secret.type.opaque': 'デフォルト',
  'pages.k8s.forms.secret.type.tls': 'TLS情報',
  'pages.k8s.forms.secret.type.dockerconfigjson': 'レジストリ情報',
  'pages.k8s.forms.secret.type.basicAuth': 'ユーザー名とパスワード',
  'pages.k8s.forms.secret.data.atLeastOne': 'データを最低1つ追加してください',
  'pages.k8s.forms.secret.metadata.keyRequired':
    '{title}のキーを入力してください',
  'pages.k8s.forms.secret.metadata.keyInvalid':
    '{title}のキー「{keyName}」が無効です',
  'pages.k8s.forms.secret.metadata.keyDuplicate':
    '{title}のキーは重複できません',
  'pages.k8s.forms.secret.certificate': '証明書',
  'pages.k8s.forms.secret.certificate.required': '証明書を入力してください',
  'pages.k8s.forms.secret.privateKey': '秘密鍵',
  'pages.k8s.forms.secret.privateKey.required': '秘密鍵を入力してください',
  'pages.k8s.forms.secret.registryAddress': 'レジストリアドレス',
  'pages.k8s.forms.secret.registryAddress.required':
    'レジストリアドレスを入力してください',
  'pages.k8s.forms.secret.registryAddress.extra':
    'レジストリアドレスを設定します。例: docker.io。',
  'pages.k8s.forms.secret.registryAddress.placeholder': '例: docker.io',
  'pages.k8s.forms.secret.email': 'メールアドレス',
  'pages.k8s.forms.secret.email.placeholder':
    'メールアドレスを入力してください',
  'pages.k8s.forms.secret.registry.incomplete':
    'レジストリアドレス、ユーザー名、パスワードを設定してください。',
  'pages.k8s.forms.secret.dataSettings': 'データ設定',
  'pages.k8s.forms.secret.createTitle': 'Secretの作成',
  'pages.k8s.forms.secret.metadata.description':
    'Secretリソースにラベルとアノテーションを追加します。',
  'pages.k8s.forms.secret.dataEditor.addDescription':
    'キーと値のペアのデータを追加します。',
  'pages.k8s.forms.secret.dataEditor.keyDuplicate': 'キーは重複できません',
  'pages.k8s.forms.secret.dataEditor.systemKey':
    '{keyName}はシステム生成のフィールドです',
  'pages.k8s.forms.configmap.createTitle': 'ConfigMapの作成',
  'pages.k8s.forms.configmap.metadata.description':
    'ConfigMapリソースにラベルとアノテーションを追加します。',
  'pages.k8s.forms.configmap.data.keyRequired': 'データキーを入力してください',
  'pages.k8s.forms.configmap.data.keyUsedByBinary':
    'キー {keyName} はバイナリデータで既に使用されています',
  'pages.k8s.forms.configmap.yaml.dataNotObject':
    'YAMLのdataはキーと値のオブジェクトである必要があります',
  'pages.k8s.forms.configmap.yaml.dataValueNotString':
    'YAMLのdataの値は文字列である必要があります',
  'pages.k8s.forms.edit.secret.hiddenPlaceholder':
    '非表示です。新しい内容を入力して置き換えます',
  'pages.k8s.forms.edit.secret.keepHint': '空欄の場合は元の値を保持します。',
  'pages.k8s.forms.edit.secret.docker.hiddenCanReveal':
    'レジストリ情報は非表示です。「平文を表示」をクリックするとレジストリアドレス、ユーザー名、パスワードを編集できます。下で.dockerconfigjsonの内容全体を置き換えることもできます。',
  'pages.k8s.forms.edit.secret.docker.hiddenNoPermission':
    'レジストリ情報は非表示で、現在のアカウントには平文を表示する権限がないため、レジストリアドレス、ユーザー名、パスワードを編集できません。下で.dockerconfigjsonの内容全体を置き換えるか、ラベルとアノテーションのみを変更してください。',
  'pages.k8s.forms.edit.secret.docker.unparsed':
    '.dockerconfigjsonからレジストリ情報を解析できないため、下で内容全体を置き換えることしかできません。',
  'pages.k8s.forms.edit.secret.docker.replaced':
    '.dockerconfigjson全体を置き換えました。レジストリ情報は置き換えた内容が優先されます。置き換えを取り消すとフォームからの編集に戻ります。',
  'pages.k8s.forms.edit.secret.mask.notAllowed': 'マスク{mask}は使用できません',
  'pages.k8s.forms.edit.secret.mask.valueNotAllowed':
    '値にマスク{mask}は使用できません',
  'pages.k8s.forms.edit.secret.mask.keyValueNotAllowed':
    'キー {keyName} の値にマスク{mask}は使用できません',
  'pages.k8s.forms.edit.secret.mask.fieldNotAllowed':
    '{title}にマスク{mask}は使用できません',
  'pages.k8s.forms.edit.secret.data.renameHidden':
    'キー {sourceKey} の値は非表示です。名前を変更する前に新しい値を入力してください',
  'pages.k8s.forms.edit.secret.typeImmutable':
    'タイプは作成後に変更できません。',
  'pages.k8s.forms.edit.secret.otherData': 'その他のデータ',
  'pages.k8s.forms.edit.secret.revealed':
    '平文を表示しました。変更していないデータは保存時に元の値が保持されます。',
  'pages.k8s.forms.edit.secret.hiddenNoPermission':
    '既存データの値は非表示で、現在のアカウントには平文を表示する権限がありません。新しい値を直接入力して置き換えることができます。',
  'pages.k8s.forms.edit.secret.reveal': '平文を表示',
  'pages.k8s.forms.edit.secret.hiddenHint':
    '既存データの値は非表示です。平文の表示は操作監査に記録されます。新しい値を直接入力して置き換えることもできます。',
  'pages.k8s.forms.edit.secret.immutable':
    'このSecretは不変（immutable）に設定されているため、データは変更できません。ラベルとアノテーションのみ編集できます。',
  'pages.k8s.forms.edit.secret.tag.new': '新規',
  'pages.k8s.forms.edit.secret.tag.modified': '変更済み',
  'pages.k8s.forms.edit.secret.undo': '変更を元に戻す',
  'pages.k8s.forms.edit.secret.replaceData': 'データを置き換え',
  'pages.k8s.forms.edit.secret.replaceNotice':
    '現在の値は非表示です。保存すると下に入力した内容で元の値を置き換えます。置き換えたくない場合はキャンセルをクリックしてください。',
  'pages.k8s.forms.edit.secret.dataEditor.fillAbove':
    '{keyName} は上のフォーム項目に入力してください',
  'pages.k8s.forms.edit.configmap.immutable':
    'このConfigMapは不変（immutable）に設定されているため、データは変更できません。ラベルとアノテーションのみ編集できます。',
  'pages.k8s.forms.edit.configmap.binaryKeysNotice':
    'バイナリデータ（{keys}）はここでは編集できず、保存時にそのまま保持されます。',
  'pages.k8s.forms.edit.service.accessMode.description':
    'クラスタ外からサービスにアクセスする方法を設定します。',
  'pages.k8s.forms.edit.service.accessMode.none': 'なし',
  'pages.k8s.forms.edit.service.lbClass.description':
    'どの種類のロードバランサー実装がこのServiceを担当するかを指定します。',
  'pages.k8s.forms.edit.service.lbClass.placeholder': '例: service.k8s.aws/nlb',
  'pages.k8s.forms.edit.service.nodePortAllocation': 'NodePortの割り当て',
  'pages.k8s.forms.edit.service.nodePortAllocation.description':
    'LoadBalancerがNodePortを自動割り当てするかどうかを制御します。',
  'pages.k8s.forms.edit.service.nodePortAllocation.checkbox':
    'LoadBalancerサービスにNodePortを自動割り当て',
  'pages.k8s.forms.edit.service.externalTrafficPolicy':
    '外部トラフィックポリシー',
  'pages.k8s.forms.edit.service.externalTrafficPolicy.description':
    'Localはクライアントの送信元IPを保持でき、Clusterはクラスタ全体で転送します。',
  'pages.k8s.forms.edit.service.externalTrafficPolicy.placeholder':
    'デフォルトはクラスタが決定',
  'pages.k8s.forms.edit.service.annotations.description':
    'アノテーションでロードバランサー関連の設定を補足します。',
  'pages.k8s.forms.edit.service.externalAccessTitle': '外部アクセスを編集',
  'pages.k8s.forms.edit.service.settingsTitle': 'サービス設定を編集',
  'pages.k8s.forms.edit.ingress.annotationsTitle': 'アノテーションを編集',
  'pages.k8s.forms.edit.ingress.annotations.description':
    'Ingressにアノテーション情報を設定します。',
  'pages.k8s.forms.edit.ingress.annotations.keyRequired':
    'アノテーションKeyは空にできません',
  'pages.k8s.forms.edit.ingress.annotations.keyDuplicate':
    'アノテーションKeyは重複できません',
  'pages.k8s.forms.edit.ingress.rulesTitle': 'ルーティングルールを編集',
  'pages.k8s.forms.edit.workload.updateStrategy.description':
    'ワークロードがPodレプリカを更新する際のストラテジーを設定します。',
  'pages.k8s.forms.edit.workload.strategyType': 'ストラテジータイプ',
  'pages.k8s.forms.edit.workload.containers.description':
    'コンテナイメージ、ポート、リソース、詳細設定を管理します。',
  'pages.k8s.forms.edit.workload.storage.description':
    'Podに永続ボリューム、一時ボリューム、ConfigMap、またはSecretをマウントします。',
  'pages.k8s.forms.edit.workload.scheduling': 'Podスケジューリングルール',
  'pages.k8s.forms.edit.workload.scheduling.description':
    'Podレプリカをノードにスケジューリングするルールを設定します。',
  'pages.k8s.forms.edit.workload.ruleType': 'ルールタイプ',
  'pages.k8s.forms.edit.workload.termination': 'Podのグレースフル終了',
  'pages.k8s.forms.edit.workload.termination.description':
    'コンテナ終了前の待機時間を設定します。タイムアウト後、コンテナは強制終了されます。',
};
