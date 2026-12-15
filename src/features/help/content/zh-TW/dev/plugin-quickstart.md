# 快速開始

本頁帶你寫一個最小的通知頻道插件，建置、簽名，裝進平台並用它發一則通知。資源採集器插件的步驟完全相同，只是契約不同，見 [資源採集器插件](plugin-cmdb.md)。

## 準備 {#prerequisites}

- 平台的後端原始碼（`backend/` 目錄）和與之匹配的 Go 工具鏈。插件依賴其中的 `kit` 模組，下面的命令都在原始碼樹裡執行。
- 目標環境的通知服務已經啟用插件執行時，並且你能往它的插件目錄裡放檔案，見 [安裝與管理](plugin-manage.md#enable)。
- 你的角色有 [插件管理](/system/plugin) 的選單權限，以及頁面元素權限「新建插件包」（登記用）和「編輯插件包」（升級用）。
- 有 [通知頻道](/notify/channel) 的新建和測試權限，用來驗證插件。

## 第一步：寫插件 {#write}

在 `backend/notify/examples/` 下新建目錄 `hello-plugin`，寫入 `main.go`：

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

// version 發布時由建置參數注入：go build -ldflags "-X main.version=1.0.1"
var version = "1.0.0"

// manifest 插件包的清單：包名、分組、版本、包裡有哪些插件。
var manifest = contract.Manifest{
	Bundle:  "hello_pack",
	Group:   contract.GroupNotify,
	Version: version,
	Plugins: []contract.ManifestPlugin{{Name: "hello_channel", Title: "示例頻道"}},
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
	// 真實的插件在這裡把 req.Message 發到對端；這裡直接報告成功。
	return json.Marshal(notifycontract.PluginSendResponse{OK: true, ProviderMsgID: req.Message.SendKey})
}
```

三個要點：

- `plugin.Serve` 註冊「插件名 → 處理函式」並阻塞，直到宿主要求停止。處理函式可能被並行呼叫。
- `plugin.WithMeta(manifest)` 把清單交給執行庫：握手時報給宿主，也用來產生清單檔案。清單裡的插件名必須與 `Serve` 註冊的名字完全一致，不能多也不能少。
- 包名 `hello_pack` 和插件名 `hello_channel` 都是全域唯一的，環境裡已經有同名的就換一個。命名規則與保留名見 [協定參考](plugin-protocol.md#naming)。
- 處理函式按方法名分發。通知頻道只有 `send` 一個方法。

原始碼裡有一個完整的例子可以對照：`backend/notify/examples/channel-plugin/main.go`，它把訊息發到一個 webhook 位址，演示了逾時、重試判斷和錯誤脫敏。

## 第二步：建置並產生清單 {#build}

```bash
cd backend/notify
go build -ldflags "-X main.version=1.0.0" -o hello_pack ./examples/hello-plugin
./hello_pack -plugin-meta > hello_pack.manifest.json
```

以 `-plugin-meta` 為唯一參數執行時，程式只列印清單然後退出。清單檔案的名字固定是「可執行檔名 + `.manifest.json`」。可執行檔的名字不必與包名相同，但要符合 [檔名規則](plugin-protocol.md#naming)。

> [!NOTE]
> 直接執行 `./hello_pack` 會報錯退出，這是正常的：插件只能由宿主拉起。

> [!TIP]
> 目標環境是 Linux 而你在別的系統上建置時，記得交叉編譯（`GOOS=linux`，以及與目標機器一致的 `GOARCH`）。

## 第三步：簽名 {#sign}

先建置發布工具，產生一對金鑰（只需做一次）：

```bash
cd backend/kit
go build -o pluginctl ./cmd/pluginctl
./pluginctl keygen
```

`keygen` 列印一行公鑰（`public:` 開頭）和一行私鑰（`private:` 開頭）。把私鑰那一行存成檔案，只放在建置環境裡；公鑰（冒號後面的 base64 串）交給維運配置到宿主的 `plugin.trusted_keys`。

然後簽名並自檢：

```bash
./pluginctl sign -key <私鑰檔案> hello_pack
./pluginctl verify -pub <公鑰> hello_pack
```

`sign` 讀取可執行檔和旁邊的清單，寫出 `hello_pack.sig`；沒有清單檔案時會報錯。`verify` 按宿主的規則檢查三個檔案，列印摘要、包名（帶分組和版本）、插件名，最後一行是 `signature: ok` 才算通過。

> [!NOTE]
> 開發環境的宿主如果沒有配置公鑰並設定了 `plugin.allow_unsigned: true`，可以跳過這一步，只放可執行檔和清單兩個檔案。

簽名同時覆蓋可執行檔和清單：之後任何一個有改動，都要重新簽名。詳細說明見 [簽章與發布](plugin-publish.md)。

## 第四步：放進插件目錄 {#deploy}

把三個檔案放進通知服務每個實例的插件目錄（配置項 `plugin.source_dir`）：

```
hello_pack
hello_pack.manifest.json
hello_pack.sig
```

拷貝時先寫成帶 `.tmp` 後綴的臨時名，寫完再改名，宿主就不會讀到半截的檔案。

## 第五步：登記 {#register}

1. 開啟 [插件管理](/system/plugin)，點列表上方的「待登記」按鈕。檔案拷貝完成並穩定兩輪掃描後（預設每 10 秒一輪）會出現在抽屜的列表裡，狀態是「待登記」。
2. 核對這一列：「插件包 / 版本」是 `hello_pack` 和 `1.0.0`，「插件」是 `hello_channel`，「實例」的兩個數字相等，「簽名」是「已驗證」。
3. 點「登記」並確認。
4. 回到插件包列表，點 `hello_pack` 的「詳情」。「實例狀態」裡每個實例的版本是 `1.0.0`、狀態是「未運行」，就表示載入成功了：程序要到第一次呼叫時才拉起。

對不上時：

- 列表裡沒有這個檔案，見 [待登記列表裡看不到檔案](plugin-troubleshooting.md#not-discovered)。
- 狀態是「不可用」，展開這一列看原因，對照 [檔案顯示「不可用」](plugin-troubleshooting.md#discovery) 處理。
- 實例狀態是「載入失敗」，見 [實例顯示「載入失敗」](plugin-troubleshooting.md#load-failed)。

## 第六步：使用 {#use}

1. 在 [通知頻道](/notify/channel) 裡新建頻道，類型選「插件」。
2. 「插件」選「示例頻道（hello_channel）」，「插件設定」填 `{}`，「憑證」可以不填，儲存。
3. 用這一列的「測試」發一則通知。

這個示例不看配置也不真的發送，所以測試會直接成功。再看插件包詳情，實例狀態變成了「運行中」。接下來把處理函式換成真實的發送邏輯，見 [通知頻道插件](plugin-notify.md)。

## 升級 {#upgrade}

1. 改完程式碼後換一個版本號重新建置（`-ldflags "-X main.version=1.0.1"`），重新產生清單、簽名。
2. 把三個檔案放進各實例的插件目錄，覆蓋舊檔案或者用新的檔名都可以。
3. 「待登記」裡這個檔案顯示「可升級」，「插件包 / 版本」一列是 `1.0.0 → 1.0.1`。點「升級」並確認，各實例在下一輪比對時熱替換。

> [!WARNING]
> 版本號不變而內容變了的檔案會被判為「不可用」。

用新檔名發布時舊檔案還留在目錄裡，之後可以回退，見 [簽章與發布](plugin-publish.md#rollback)。

## 清理 {#cleanup}

不再需要這個示例時，先刪除引用它的頻道，再在插件包列表的「更多」裡「刪除」`hello_pack`，最後把三個檔案從各實例的插件目錄裡刪掉。檔案不刪的話，它會重新出現在「待登記」裡。
