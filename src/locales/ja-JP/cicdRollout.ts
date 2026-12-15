/** CI/CD P3 リリース側：プログレッシブデリバリー（カナリア / ブルーグリーン）、GitOps デプロイ、リリース後自動ロールバック */
export default {
  'permission.cicd.app.gitops_external': '外部設定リポジトリのバインド',
  'pages.cicd.error.gitopsForbidden':
    '設定リポジトリがアプリケーション自身のコードリポジトリではないため、保存には管理者または「外部設定リポジトリのバインド」権限が必要です',
  'pages.cicd.gitops.external.hint':
    '設定リポジトリがアプリケーションのコードリポジトリと異なる場合、保存には「外部設定リポジトリのバインド」権限が必要です：コミットにはあなたの身分ではなくコードソースのトークンが使われます。',
  'permission.cicd.release.promote': 'カナリア / ブルーグリーンのプロモート',
  'permission.cicd.release.abort_rollout': 'カナリア / ブルーグリーンの中止',
  'enum.cicd.deployMethod.6': 'GitOps（設定リポジトリへコミット）',
  'pages.cicd.error.rolloutState':
    'このリリースは現在プロモートも中止もできません',
  'pages.cicd.error.rolloutsNotInstalled':
    '対象クラスタに Argo Rollouts がインストールされていません',

  'pages.cicd.rollout.title': 'ロールアウト進捗',
  'pages.cicd.rollout.strategy.rolling': 'ローリングアップデート',
  'pages.cicd.rollout.strategy.canary': 'カナリア',
  'pages.cicd.rollout.strategy.bluegreen': 'ブルーグリーン',
  'pages.cicd.rollout.phase.progressing': '進行中',
  'pages.cicd.rollout.phase.paused': '一時停止中',
  'pages.cicd.rollout.phase.healthy': 'ヘルシー',
  'pages.cicd.rollout.phase.degraded': '異常',
  'pages.cicd.rollout.step.setWeight': 'トラフィック {n}%',
  'pages.cicd.rollout.step.pause': '一時停止 {text}',
  'pages.cicd.rollout.step.pauseManual': '手動プロモート待ち',
  'pages.cicd.rollout.step.analysis': '分析',
  'pages.cicd.rollout.step.other': 'その他ステップ',
  'pages.cicd.rollout.weight': '新バージョンのトラフィック',
  'pages.cicd.rollout.waiting': '手動プロモートを待機しています',
  'pages.cicd.rollout.column.phase': 'フェーズ',
  'pages.cicd.rollout.column.step': 'ステップ',
  'pages.cicd.rollout.column.ready': '準備完了 / 期待値',
  'pages.cicd.rollout.column.message': '説明',
  'pages.cicd.rollout.action.promote': 'プロモート',
  'pages.cicd.rollout.action.promoteFull': 'フルプロモート',
  'pages.cicd.rollout.action.abort': '中止',
  'pages.cicd.rollout.promote.done': 'プロモートしました',
  'pages.cicd.rollout.promoteFull.title':
    '残りのステップをスキップして 100% にしますか？',
  'pages.cicd.rollout.promoteFull.description':
    '新バージョンが直ちにすべてのトラフィックを受け持ち、残りのウェイト増加と一時停止のステップは実行されません。',
  'pages.cicd.rollout.promoteFull.done': 'フルプロモートしました',
  'pages.cicd.rollout.abort.title': 'このロールアウトを中止しますか？',
  'pages.cicd.rollout.abort.description':
    '各ターゲットは安定バージョンへ戻り、安定バージョンが引き続きサービスを提供します。このリリースは失敗として終了します。',
  'pages.cicd.rollout.abort.done': '中止しました',
  'pages.cicd.rollout.changeSubmitted':
    '対象クラスタは変更承認が必要です：変更チケットを提出済みで、実行後に有効になります',
  'pages.cicd.rollout.lastAction': '直近の操作：{user} が {action} · {time}',
  'pages.cicd.rollout.lastAction.promote': 'プロモート',
  'pages.cicd.rollout.lastAction.promote-full': 'フルプロモート',
  'pages.cicd.rollout.lastAction.abort': '中止',
  'pages.cicd.rollout.lastAction.changes': '変更チケット（実行後に有効）',
  'pages.cicd.rollout.form.strategy': 'リリース戦略',
  'pages.cicd.rollout.form.steps': 'カナリアステップ',
  'pages.cicd.rollout.form.steps.hint':
    '最大 20 ステップ。一時停止 0 秒 = 手動プロモート待ち。空欄でデフォルト：20% → 手動プロモート待ち → 50% → 60 秒一時停止 → 100%',
  'pages.cicd.rollout.form.steps.invalid':
    '各ステップに値が必要です：トラフィック 1-100、一時停止 0-86400 秒',
  'pages.cicd.rollout.form.step.weight': 'トラフィック設定',
  'pages.cicd.rollout.form.step.pause': '一時停止',
  'pages.cicd.rollout.form.step.seconds': '秒',
  'pages.cicd.rollout.form.step.add': 'ステップを追加',
  'pages.cicd.rollout.form.autoPromotion': '自動切り替え',
  'pages.cicd.rollout.form.autoPromotion.tooltip':
    '新バージョンの準備ができたら自動でトラフィックを切り替えます。オフの場合は人のプロモートを待って停止します',
  'pages.cicd.rollout.form.previewService': 'プレビュー Service',
  'pages.cicd.rollout.form.previewService.tooltip':
    '新バージョンを向いた Service をもう 1 つ作成します（アプリケーション名-preview）。切り替え前にこれで検証できます',
  'pages.cicd.rollout.form.hint.canary':
    'カナリアはレプリカ数の比率でウェイトを付けます（トラフィックルーティングは構成しません）：トラフィック 20% は約 20% のレプリカが新バージョンになることを意味し、レプリカが少ない場合は近似値です。',
  'pages.cicd.rollout.form.hint.bluegreen':
    'ブルーグリーン：新バージョン全体の準備ができてからトラフィックを切り替えます。それまで旧バージョンがサービスを提供し続けます。',
  'pages.cicd.rollout.form.hint.workload':
    'ロールアウトの戦略とステップはクラスタ内の Rollout オブジェクトに記述されます。リリース詳細からプロモートや中止ができます。',
  'pages.cicd.rollout.form.hint.common':
    '対象クラスタに Argo Rollouts がインストールされている必要があります。既存アプリケーションを Deployment と Rollout の間で切り替えても旧オブジェクトは自動削除されないため、手動で削除してください。',

  'pages.cicd.gitops.unavailable': '環境に K8s ターゲットがありません',
  'pages.cicd.gitops.hint':
    'リリース時にこのイメージを設定リポジトリへコミットし、クラスタ内の GitOps コントローラ（Argo CD / Flux）が同期します。この方式ではプラットフォームはクラスタに直接書き込みません。',
  'pages.cicd.gitops.hint.detail':
    '環境には少なくとも 1 つの K8s ターゲットが必要です。この方式では設定ドリフトは検出されません。',
  'pages.cicd.gitops.scmSource': '設定リポジトリのコードソース',
  'pages.cicd.gitops.scmSource.tooltip':
    'アプリケーション自身のコードソースと異なっていてもかまいません。コミットにはこのコードソースのトークンが使われ、設定リポジトリへの書き込み権限が必要です',
  'pages.cicd.gitops.repo': '設定リポジトリ',
  'pages.cicd.gitops.branch': '対象ブランチ',
  'pages.cicd.gitops.branch.tooltip':
    'ブランチが既に存在し、コードソースのトークンで直接プッシュできる必要があります',
  'pages.cicd.gitops.kind': '更新方式',
  'pages.cicd.gitops.kind.kustomize': 'Kustomize（images）',
  'pages.cicd.gitops.kind.yaml_path': 'YAML パス',
  'pages.cicd.gitops.kind.helm_value': 'Helm values',
  'pages.cicd.gitops.path': 'ファイルパス',
  'pages.cicd.gitops.path.hint':
    '使用可能な変数：{vars}。同じ環境の複数ターゲットが同じファイルへ展開される場合は 1 回だけコミットされます',
  'pages.cicd.gitops.key': 'フィールドパス',
  'pages.cicd.gitops.key.tooltip':
    'スカラーを指すドット区切りパス。リストはインデックスで指定します（例：spec.template.spec.containers.0.image）。パスは既に存在している必要があります',
  'pages.cicd.gitops.valueFormat': '書き込む内容',
  'pages.cicd.gitops.valueFormat.image': '完全なイメージ参照',
  'pages.cicd.gitops.valueFormat.tag': 'タグのみ',
  'pages.cicd.gitops.valueFormat.digest': 'ダイジェストのみ',
  'pages.cicd.gitops.doc': 'ドキュメントインデックス',
  'pages.cicd.gitops.doc.tooltip':
    '上級者向け：複数ドキュメントの YAML ファイル内で変更するドキュメント。0 から始まります',
  'pages.cicd.gitops.helmMode': '書き込み先',
  'pages.cicd.gitops.helmMode.image': 'イメージマップキー',
  'pages.cicd.gitops.helmMode.tag': 'タグキー',
  'pages.cicd.gitops.imageKey': 'イメージマップキー',
  'pages.cicd.gitops.imageKey.tooltip':
    '例：image の場合、その下の repository と tag を書き込みます。ファイルに digest / registry キーが既にある場合はそれも書き込みます',
  'pages.cicd.gitops.tagKey': 'タグキー',
  'pages.cicd.gitops.tagKey.tooltip':
    'タグのみを保持する単一キー（例：app.image.tag）',
  'pages.cicd.gitops.imageName': 'イメージ名',
  'pages.cicd.gitops.imageName.tooltip':
    '照合する images[].name。一致するものがない場合は 1 項目追加されます',
  'pages.cicd.gitops.imageName.placeholder':
    'デフォルトはイメージレジストリのアドレス',
  'pages.cicd.gitops.pin': '固定方式',
  'pages.cicd.gitops.pin.auto': '自動（ダイジェストがあればダイジェスト）',
  'pages.cicd.gitops.pin.digest': 'ダイジェスト（digest）',
  'pages.cicd.gitops.pin.tag': 'タグ（newTag）',
  'pages.cicd.gitops.commitMessage': 'コミットメッセージ',
  'pages.cicd.gitops.commitMessage.tooltip':
    'リリース変数を含められます。リリース者の表示名はコミットメッセージの Released-by トレーラーに記録されます',
  'pages.cicd.gitops.commitMessage.placeholder':
    '空欄でデフォルトのメッセージ（アプリケーション、バージョン、環境、リリース ID）',
  'pages.cicd.gitops.waitSync': '同期完了を待つ',
  'pages.cicd.gitops.waitSync.tooltip':
    'コミット後、環境の各 K8s ターゲットのワークロードが新イメージで実行され準備完了になって初めてリリース成功になります。オフの場合はコミットのみで成功です',
  'pages.cicd.gitops.commits': '設定リポジトリのコミット',
  'pages.cicd.gitops.file.error': 'プレビューできません',
  'pages.cicd.gitops.file.unchanged': '変更なし',
  'pages.cicd.gitops.file.unchanged.hint':
    'ファイルは既に目標の内容のため、リリース時にコミットは発生しません。',

  'pages.cicd.autoRollback.title': 'リリース後の自動ロールバック',
  'pages.cicd.autoRollback.mode': '自動ロールバック',
  'pages.cicd.autoRollback.mode.0': 'オフ',
  'pages.cicd.autoRollback.mode.1': 'リリース失敗時',
  'pages.cicd.autoRollback.mode.2': 'リリース失敗またはアラート時',
  'pages.cicd.autoRollback.window': 'アラート観察ウィンドウ（秒）',
  'pages.cicd.autoRollback.window.tooltip':
    'リリース成功後に観察する長さ。60-7200 秒',
  'pages.cicd.autoRollback.hint':
    'ロールバックは元のリリース者の身分で通常のロールバックフローで作成されるため、ポリシー・承認・環境ロックの制約を受けます。リリーストレイン内のリリースと、人が中止したカナリアは自動ロールバックされません。',
  'pages.cicd.autoRollback.hint.alert':
    'アラートモード：リリース成功後の観察ウィンドウ内に、このアプリケーションに帰属する重大アラート（ラベル namespace + ワークロード、または app=アプリケーション名）がリリース以降に発火したときにロールバックします。',
  'pages.cicd.autoRollback.tag.1': '失敗時自動ロールバック',
  'pages.cicd.autoRollback.tag.2': '失敗 / アラート時自動ロールバック',
  'pages.cicd.autoRollback.of':
    'このリリースは別のリリースに対する自動ロールバックです。',
  'pages.cicd.autoRollback.viewOrigin': '元のリリースを表示',
  'pages.cicd.autoRollback.by': 'このリリースは自動ロールバックされました。',
  'pages.cicd.autoRollback.viewRollback': 'ロールバックのリリースを表示',
  'pages.cicd.autoRollback.watching': 'アラート観察中。{time} まで',
  'pages.cicd.autoRollback.note': '自動ロールバック：{note}',
};
