/** プラグイン管理ページの文言（システム管理 → プラグイン管理） */
export default {
  'enum.plugin.group.notify': '通知チャネル',
  'enum.plugin.group.cmdb': 'リソースコレクター',
  'enum.plugin.state.running': '実行中',
  'enum.plugin.state.stopped': '停止中',
  'enum.plugin.state.backoff': 'バックオフ中',
  'enum.plugin.state.quarantined': '隔離済み',
  'enum.plugin.state.disabled': '無効化済み',
  'enum.plugin.state.failed': 'ロード失敗',
  'pages.system.plugin.intro':
    'プラグインファイル（マニフェストと署名を含む）を各ホストインスタンスのプラグインディレクトリに置くと、システムが自動で発見します。「登録待ち」で確認するだけでよく、手入力は不要です。バージョンとプラグイン情報はマニフェストから取得され、ロード時にプログラムと項目ごとに照合され、一致しない場合は有効になりません。',
  'pages.system.plugin.search.placeholder': 'バンドル名 / 備考',
  'pages.system.plugin.edit.title': 'プラグインバンドルを編集：{name}',
  'pages.system.plugin.detail.title': 'プラグインバンドル：{name}',
  'pages.system.plugin.detail.revision': 'リビジョン {n}',
  'pages.system.plugin.detail.signed': '署名あり',
  'pages.system.plugin.detail.unsigned': '署名なし',
  'pages.system.plugin.column.name': 'バンドル名',
  'pages.system.plugin.column.group': 'グループ',
  'pages.system.plugin.column.version': 'バージョン',
  'pages.system.plugin.column.items': 'プラグイン',
  'pages.system.plugin.column.instances': 'インスタンス',
  'pages.system.plugin.column.instances.tooltip':
    '直近 2 分以内に報告のあったホストインスタンスです。ロード失敗、隔離済み、または現在のリビジョンにまだ追いついていないインスタンスは異常とみなされます。',
  'pages.system.plugin.instances.none': 'インスタンスなし',
  'pages.system.plugin.instances.ok': '{total} 件正常',
  'pages.system.plugin.instances.failed': '{failed} / {total} 件異常',
  'pages.system.plugin.action.detail': '詳細',
  'pages.system.plugin.action.enable': '有効化',
  'pages.system.plugin.action.disable': '無効化',
  'pages.system.plugin.action.restart': '再起動',
  'pages.system.plugin.enable.success':
    '有効化しました。各インスタンスの次回の比較ラウンドで適用されます',
  'pages.system.plugin.disable.title':
    'プラグインバンドル「{name}」を無効化しますか？',
  'pages.system.plugin.disable.description':
    '無効化すると各インスタンスはそのプロセスを停止し、これらのプラグインを使う業務（採集ソースなど）は再度有効化するまで失敗します。',
  'pages.system.plugin.disable.success':
    '無効化しました。各インスタンスの次回の比較ラウンドで適用されます',
  'pages.system.plugin.restart.title':
    'プラグインバンドル「{name}」を再起動しますか？',
  'pages.system.plugin.restart.description':
    '各インスタンスは新しいプロセスに切り替えます：新しいプロセスの準備ができてから切り替わるため、進行中の呼び出しには影響しません。',
  'pages.system.plugin.restart.success':
    '再起動を要求しました。各インスタンスの次回の比較ラウンドで実行されます',
  'pages.system.plugin.delete.title':
    'プラグインバンドル「{name}」を削除しますか？',
  'pages.system.plugin.delete.description':
    '削除すると各インスタンスはそれをアンロードしてプロセスを停止します。まだ業務から参照されている（採集ソースのプロバイダーなど）プラグインバンドルは削除できません。',
  'pages.system.plugin.section.limits': 'リソースと呼び出しの上限',
  'pages.system.plugin.form.fileName': 'ファイル名',
  'pages.system.plugin.form.signature': '署名',
  'pages.system.plugin.form.remark': '備考',
  'pages.system.plugin.limit.allDefault': 'すべてデフォルト値を使用',
  'pages.system.plugin.limit.memoryMb': 'メモリ（MiB）',
  'pages.system.plugin.limit.memoryMb.tooltip':
    'プロセスのメモリ上限です。上限を超えたプロセスは強制終了され、クラッシュとして扱われます。16-65536。',
  'pages.system.plugin.limit.memoryMb.default': 'デフォルト 256',
  'pages.system.plugin.limit.cpus': 'CPU（コア）',
  'pages.system.plugin.limit.cpus.tooltip':
    '利用可能な CPU コア数です。小数も指定できます。0.05-64。',
  'pages.system.plugin.limit.cpus.default': 'デフォルト 1',
  'pages.system.plugin.limit.pids': 'プロセス数',
  'pages.system.plugin.limit.pids.tooltip':
    'プロセスとスレッドの合計上限です。ホストで cgroup 分離が有効な場合にのみ機能します。16-4096。',
  'pages.system.plugin.limit.pids.default': 'デフォルト 128',
  'pages.system.plugin.limit.maxConcurrency': '同時呼び出し',
  'pages.system.plugin.limit.maxConcurrency.tooltip':
    '同時に進行中の呼び出し数の上限です。超えた呼び出しはキューに入ります。1-1024。',
  'pages.system.plugin.limit.maxConcurrency.default': 'デフォルト 16',
  'pages.system.plugin.limit.callTimeoutMs': '呼び出しタイムアウト（ミリ秒）',
  'pages.system.plugin.limit.callTimeoutMs.tooltip':
    '1 回の呼び出しの所要時間上限です。連続してタイムアウトするプロセスはハングとして扱われます。100-600000。',
  'pages.system.plugin.limit.callTimeoutMs.default': 'デフォルト 10000',
  'pages.system.plugin.limit.idleTimeoutS': 'アイドル回収（秒）',
  'pages.system.plugin.limit.idleTimeoutS.tooltip':
    '呼び出しがない状態がこの秒数続くとプロセスを停止し、次の呼び出し時に自動で起動します。空欄ならアイドルで停止しません。最大 86400。',
  'pages.system.plugin.limit.idleTimeoutS.default': 'デフォルトでは回収しない',
  'pages.system.plugin.limit.maxResponseMb': 'レスポンス上限（MiB）',
  'pages.system.plugin.limit.maxResponseMb.tooltip':
    '1 回の呼び出しのレスポンス本体のサイズ上限です。1-64。',
  'pages.system.plugin.limit.maxResponseMb.default': 'デフォルト 4',
  'pages.system.plugin.instance.title': 'インスタンス状態',
  'pages.system.plugin.instance.tip':
    '各ホストインスタンスから報告され、10 秒ごとに自動更新されます。状態は最大 1 比較周期遅れます。エラーメッセージのある行は展開して確認できます。',
  'pages.system.plugin.instance.empty':
    'まだ報告したインスタンスがありません。対象サービスでプラグインランタイム（plugin.enabled）が有効になっており、レジストリにアクセスできるか確認してください。',
  'pages.system.plugin.instance.id': 'インスタンス',
  'pages.system.plugin.instance.outOfSync': '更新待ち',
  'pages.system.plugin.instance.notLoaded': '未ロード',
  'pages.system.plugin.instance.isolation': '分離方式',
  'pages.system.plugin.instance.memory': 'メモリ',
  'pages.system.plugin.instance.starts': '起動回数',
  'pages.system.plugin.instance.reportTime': '報告時刻',
  'pages.system.plugin.instance.stale': '応答なし',
  'enum.plugin.discovery.new': '登録待ち',
  'enum.plugin.discovery.upgrade': 'アップグレード可能',
  'enum.plugin.discovery.registered': '登録済み',
  'enum.plugin.discovery.invalid': '利用不可',
  'enum.plugin.audit.create': '登録',
  'enum.plugin.audit.upgrade': 'アップグレード',
  'enum.plugin.audit.update': '更新',
  'enum.plugin.audit.enable': '有効化',
  'enum.plugin.audit.disable': '無効化',
  'enum.plugin.audit.restart': '再起動',
  'enum.plugin.audit.delete': '削除',
  'pages.system.plugin.discovery.title': '登録待ち',
  'pages.system.plugin.discovery.tip':
    '各ホストインスタンスのプラグインディレクトリで見つかったファイルです。10 秒ごとに更新されます。コピー完了後、2 ラウンド安定してから表示されます。「インスタンス」列は：このファイルを持つインスタンス数 / オンラインインスタンス総数です。',
  'pages.system.plugin.discovery.empty':
    'まだファイルが発見されていません。対象サービスでプラグインランタイム（plugin.enabled）が有効になっており、プラグインファイルがそのプラグインディレクトリに置かれているか確認してください。',
  'pages.system.plugin.discovery.file': 'ファイル',
  'pages.system.plugin.discovery.bundle': 'プラグインバンドル / バージョン',
  'pages.system.plugin.discovery.coverage': 'インスタンス',
  'pages.system.plugin.discovery.sig.verified': '検証済み',
  'pages.system.plugin.discovery.sig.unverified': '未検証',
  'pages.system.plugin.discovery.sig.none': '署名なし',
  'pages.system.plugin.discovery.register': '登録',
  'pages.system.plugin.discovery.upgrade': 'アップグレード',
  'pages.system.plugin.discovery.register.title':
    'プラグインバンドル「{name}」{version} を登録しますか？',
  'pages.system.plugin.discovery.register.description':
    '登録すると各インスタンスの次回の比較ラウンドでロードされます。署名必須のインスタンスは、署名検証を通過したファイルのみロードします。',
  'pages.system.plugin.discovery.register.success':
    '登録しました。各インスタンスの次回の比較ラウンドでロードされます',
  'pages.system.plugin.discovery.upgrade.title':
    'プラグインバンドル「{name}」を {version} にアップグレードしますか？',
  'pages.system.plugin.discovery.upgrade.description':
    '各インスタンスはこのファイルへホットスワップします：新しいプロセスが照合を通過してから切り替わり、起動しない場合は旧バージョンを使い続けます。新バージョンで削除されたプラグインがまだ業務から参照されている場合、アップグレードは拒否されます。',
  'pages.system.plugin.discovery.upgrade.success':
    'アップグレードしました。各インスタンスの次回の比較ラウンドでホットスワップされます',
  'pages.system.plugin.discovery.partial':
    '{have} / {total} インスタンスのみがこのファイルを持ち、それ以外のインスタンスはファイルが届くまでロードに失敗します（実行中の旧バージョンには影響しません）。',
  'pages.system.plugin.host.warning':
    'セキュリティ基準を満たさないホストインスタンスがあります',
  'pages.system.plugin.host.conflict':
    'インスタンス識別子の競合（複数のプロセスが同じ識別子を共有し、報告された状態が互いに上書きされます。インスタンスごとに異なる plugin.instance_id を設定してください）：',
  'pages.system.plugin.host.unsigned':
    '署名不要（開発モード。プラグインを登録できてプラグインディレクトリに書き込める人は誰でも任意のコードを実行できます）：',
  'pages.system.plugin.host.noCgroup':
    'cgroup 分離なし（リソース上限が周期サンプリングに低下します）：',
  'pages.system.plugin.audit.title': '操作履歴',
  'pages.system.plugin.audit.time': '時刻',
  'pages.system.plugin.audit.action': '操作',
  'pages.system.plugin.audit.operator': '操作者',
  'pages.system.plugin.audit.detail': '変更内容',
  'pages.system.plugin.discovery.unverified':
    'このファイルの署名は検証を通過していません（署名がない、またはインスタンスに対応する公開鍵が設定されていません）：署名必須のインスタンスはロードを拒否します。',
  'enum.plugin.discovery.previous': '旧バージョン',
  'pages.system.plugin.discovery.rollback': 'ロールバック',
  'pages.system.plugin.discovery.rollback.title':
    'プラグインバンドル「{name}」を {version} にロールバックしますか？',
  'pages.system.plugin.discovery.rollback.description':
    'これはアップグレード前に使われていたファイルです。各インスタンスはこのファイルへホットスワップで戻ります：新しいプロセスが照合を通過してから切り替わり、起動しない場合は現在のバージョンを使い続けます。',
  'pages.system.plugin.discovery.rollback.success':
    'ロールバックしました。各インスタンスの次回の比較ラウンドでホットスワップされます',
};
