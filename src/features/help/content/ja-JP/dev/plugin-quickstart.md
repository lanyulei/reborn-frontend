# クイックスタート

このページでは、最小の通知チャネルプラグインを書いて、ビルド、署名、プラットフォームへのインストールを行い、それで通知を 1 通送るところまでを進めます。リソースコレクタープラグインの手順はまったく同じで、コントラクトだけが異なります。[リソースコレクタープラグイン](plugin-cmdb.md) を参照してください。

## 前提条件 {#prerequisites}

- プラットフォームのバックエンドのソース（`backend/` ディレクトリ）と、それに合う Go ツールチェーン。プラグインはその中の `kit` モジュールに依存しており、以下のコマンドはすべてソースツリーの中で実行します。
- 対象環境の通知サービスでプラグインランタイムが有効になっており、そのプラグインディレクトリにファイルを置けること。[インストールと管理](plugin-manage.md#enable) を参照してください。
- あなたのロールに [プラグイン管理](/system/plugin) のメニュー権限と、ページ要素権限「プラグインパッケージの作成」（登録用）と「プラグインパッケージの編集」（アップグレード用）があること。
- プラグインを検証するための [通知チャネル](/notify/channel) の作成とテストの権限。

## ステップ 1：プラグインを書く {#write}

`backend/notify/examples/` の下にディレクトリ `hello-plugin` を作り、`main.go` を書きます：

```go
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"os"

	"github.com/lanyulei/reborn/backend/kit/notifycontract"
	"github.com/lanyulei/reborn/backend/kit/plugin"
	"github.com/lanyulei/reborn/backend/kit/pluginhost/contract"
)

// version は公開時にビルド引数で注入される：go build -ldflags "-X main.version=1.0.1"
var version = "1.0.0"

// manifest はプラグインバンドルのマニフェスト：バンドル名、グループ、バージョン、バンドル内のプラグイン。
var manifest = contract.Manifest{
	Bundle:  "hello_pack",
	Group:   contract.GroupNotify,
	Version: version,
	Plugins: []contract.ManifestPlugin{{Name: "hello_channel", Title: "サンプルチャネル"}},
}

func main() {
	handlers := map[string]plugin.Handler{"hello_channel": handle}
	if err := plugin.Serve(handlers, plugin.WithMeta(manifest)); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func handle(_ context.Context, method string, body []byte) ([]byte, error) {
	if method != notifycontract.PluginMethodSend {
		return nil, &plugin.Error{Code: "unknown_method", Message: method}
	}
	var req notifycontract.PluginSendRequest
	if err := json.Unmarshal(body, &req); err != nil {
		return nil, &plugin.Error{Code: "bad_request", Message: err.Error()}
	}
	// 実際のプラグインはここで req.Message を相手先へ送る。ここではそのまま成功を報告する。
	return json.Marshal(notifycontract.PluginSendResponse{OK: true, ProviderMsgID: req.Message.SendKey})
}
```

3 つのポイント：

- `plugin.Serve` は「プラグイン名 → ハンドラー」を登録し、ホストが停止を要求するまでブロックします。ハンドラーは並行して呼ばれることがあります。
- `plugin.WithMeta(manifest)` はマニフェストをランタイムライブラリに渡します：ハンドシェイク時にホストへ報告され、マニフェストファイルの生成にも使われます。マニフェスト内のプラグイン名は `Serve` が登録した名前と過不足なく完全に一致しなければなりません。
- バンドル名 `hello_pack` とプラグイン名 `hello_channel` はどちらもグローバルに一意です。環境に同じ名前がすでにあれば、別の名前にしてください。命名規則と予約名は [プロトコルリファレンス](plugin-protocol.md#naming) を参照してください。
- ハンドラーはメソッド名で振り分けます。通知チャネルには `send` というメソッドしかありません。

ソースツリーには対照できる完全な例があります：`backend/notify/examples/channel-plugin/main.go` はメッセージを webhook アドレスへ送るもので、タイムアウト、再試行可否の判断、エラーのマスキングを示しています。

## ステップ 2：ビルドしてマニフェストを生成 {#build}

```bash
cd backend/notify
go build -ldflags "-X main.version=1.0.0" -o hello_pack ./examples/hello-plugin
./hello_pack -plugin-meta > hello_pack.manifest.json
```

`-plugin-meta` を唯一の引数として実行すると、プログラムはマニフェストを表示して終了するだけです。マニフェストファイルの名前は「実行ファイル名 + `.manifest.json`」で固定です。実行ファイルの名前はバンドル名と同じである必要はありませんが、[ファイル名の規則](plugin-protocol.md#naming) に従う必要があります。

> [!NOTE]
> `./hello_pack` を直接実行するとエラーで終了します。これは正常です：プラグインはホストにしか起動されません。

> [!TIP]
> 対象環境が Linux で別のシステムでビルドするときは、クロスコンパイルを忘れずに（`GOOS=linux` と、対象機械に合う `GOARCH`）。

## ステップ 3：署名 {#sign}

まず公開ツールをビルドし、鍵ペアを生成します（一度だけ必要です）：

```bash
cd backend/kit
go build -o pluginctl ./cmd/pluginctl
./pluginctl keygen
```

`keygen` は公開鍵（`public:` で始まる）と秘密鍵（`private:` で始まる）を 1 行ずつ表示します。秘密鍵の行をファイルに保存し、ビルド環境にだけ置いてください。公開鍵（コロンの後の base64 文字列）は運用に渡して、ホストの `plugin.trusted_keys` に設定します。

次に署名してセルフチェックします：

```bash
./pluginctl sign -key <秘密鍵ファイル> hello_pack
./pluginctl verify -pub <公開鍵> hello_pack
```

`sign` は実行ファイルとその横のマニフェストを読み、`hello_pack.sig` を書き出します。マニフェストファイルがないときはエラーになります。`verify` はホストと同じ規則で 3 つのファイルを検査し、ダイジェスト、バンドル名（グループとバージョン付き）、プラグイン名を表示します。最終行が `signature: ok` になって初めて通過です。

> [!NOTE]
> 開発環境のホストが公開鍵を設定しておらず `plugin.allow_unsigned: true` が設定されているときは、この手順を省略して、実行ファイルとマニフェストの 2 ファイルだけを置けます。

署名は実行ファイルとマニフェストの両方をカバーします。あとでどちらかを変更したら、そのたびに再署名が必要です。詳しくは [署名と公開](plugin-publish.md) を参照してください。

## ステップ 4：プラグインディレクトリへ配置 {#deploy}

3 つのファイルを、通知サービスの各インスタンスのプラグインディレクトリ（設定項目 `plugin.source_dir`）に置きます：

```
hello_pack
hello_pack.manifest.json
hello_pack.sig
```

コピーするときは、まず `.tmp` サフィックスの一時名で書き、書き終わってから改名してください。そうすればホストが書きかけのファイルを読むことはありません。

## ステップ 5：登録 {#register}

1. [プラグイン管理](/system/plugin) を開き、一覧の上の「登録待ち」ボタンをクリックします。ファイルのコピーが完了し、2 ラウンドのスキャンで安定した後（既定で 10 秒に 1 ラウンド）、ドロワーのリストに現れ、状態は「登録待ち」です。
2. この行を確認します：「プラグインバンドル / バージョン」が `hello_pack` と `1.0.0`、「プラグイン」が `hello_channel`、「インスタンス」の 2 つの数字が等しい、「署名」が「検証済み」。
3. 「登録」をクリックして確認します。
4. プラグインバンドル一覧に戻り、`hello_pack` の「詳細」を開きます。「インスタンス状態」で各インスタンスのバージョンが `1.0.0`、状態が「停止中」になっていれば、ロード成功です：プロセスは最初の呼び出し時まで起動されません。

一致しないときは：

- リストにこのファイルがないときは [登録待ち一覧にファイルが現れない](plugin-troubleshooting.md#not-discovered) を参照してください。
- 状態が「利用不可」のときは、この行を展開して原因を確認し、[ファイルが「利用不可」と表示される](plugin-troubleshooting.md#discovery) に従って処理してください。
- インスタンス状態が「ロード失敗」のときは [インスタンスが「ロード失敗」と表示される](plugin-troubleshooting.md#load-failed) を参照してください。

## ステップ 6：使用 {#use}

1. [通知チャネル](/notify/channel) でチャネルを新規作成し、タイプに「プラグイン」を選びます。
2. 「プラグイン」で「サンプルチャネル（hello_channel）」を選び、「プラグイン設定」に `{}` を入れ、「クレデンシャル」は空のままにして保存します。
3. この行の「テスト」で通知を 1 通送ります。

このサンプルは設定を見ず、実際にも送信しないため、テストはすぐ成功します。プラグインバンドルの詳細をもう一度見ると、インスタンス状態が「実行中」になっています。次はハンドラーを実際の送信ロジックに置き換えます。[通知チャネルプラグイン](plugin-notify.md) を参照してください。

## アップグレード {#upgrade}

1. コードを変更したらバージョン番号を変えて再ビルドし（`-ldflags "-X main.version=1.0.1"`）、マニフェストと署名を作り直します。
2. 3 つのファイルを各インスタンスのプラグインディレクトリに置きます。古いファイルを上書きしても、新しいファイル名にしてもかまいません。
3. 「登録待ち」でこのファイルが「アップグレード可能」と表示され、「プラグインバンドル / バージョン」列は `1.0.0 → 1.0.1` になります。「アップグレード」をクリックして確認すると、各インスタンスが次の比較ラウンドでホットスワップします。

> [!WARNING]
> バージョン番号が同じまま内容が変わったファイルは「利用不可」と判定されます。

新しいファイル名で公開すると古いファイルはディレクトリに残るので、あとでロールバックできます。[署名と公開](plugin-publish.md#rollback) を参照してください。

## クリーンアップ {#cleanup}

このサンプルが不要になったら、まず参照しているチャネルを削除し、次にプラグインバンドル一覧の「その他」で `hello_pack` を「削除」し、最後に 3 つのファイルを各インスタンスのプラグインディレクトリから削除します。ファイルを残すと、それは再び「登録待ち」に現れます。
