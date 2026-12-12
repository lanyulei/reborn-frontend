# 快速开始

本页带你写一个最小的通知渠道插件，构建、签名，装进平台并用它发一条通知。资源采集器插件的步骤完全相同，只是契约不同，见 [资源采集器插件](plugin-cmdb.md)。

## 准备 {#prerequisites}

- 平台的后端源码（`backend/` 目录）和与之匹配的 Go 工具链。插件依赖其中的 `kit` 模块，下面的命令都在源码树里执行。
- 目标环境的通知服务已经启用插件运行时，并且你能往它的插件目录里放文件，见 [安装与管理](plugin-manage.md#enable)。
- 你的角色有 [插件管理](/system/plugin) 的菜单权限，以及页面元素权限「新建插件包」（登记用）和「编辑插件包」（升级用）。
- 有 [通知渠道](/notify/channel) 的新建和测试权限，用来验证插件。

## 第一步：写插件 {#write}

在 `backend/notify/examples/` 下新建目录 `hello-plugin`，写入 `main.go`：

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

// version 发布时由构建参数注入：go build -ldflags "-X main.version=1.0.1"
var version = "1.0.0"

// manifest 插件包的清单：包名、分组、版本、包里有哪些插件。
var manifest = contract.Manifest{
	Bundle:  "hello_pack",
	Group:   contract.GroupNotify,
	Version: version,
	Plugins: []contract.ManifestPlugin{{Name: "hello_channel", Title: "示例渠道"}},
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
	// 真实的插件在这里把 req.Message 发到对端；这里直接报告成功。
	return json.Marshal(notifycontract.PluginSendResponse{OK: true, ProviderMsgID: req.Message.SendKey})
}
```

三个要点：

- `plugin.Serve` 注册「插件名 → 处理函数」并阻塞，直到宿主要求停止。处理函数可能被并发调用。
- `plugin.WithMeta(manifest)` 把清单交给运行库：握手时报给宿主，也用来生成清单文件。清单里的插件名必须与 `Serve` 注册的名字完全一致，不能多也不能少。
- 包名 `hello_pack` 和插件名 `hello_channel` 都是全局唯一的，环境里已经有同名的就换一个。命名规则与保留名见 [协议参考](plugin-protocol.md#naming)。
- 处理函数按方法名分发。通知渠道只有 `send` 一个方法。

源码里有一个完整的例子可以对照：`backend/notify/examples/channel-plugin/main.go`，它把消息发到一个 webhook 地址，演示了超时、重试判断和错误脱敏。

## 第二步：构建并生成清单 {#build}

```bash
cd backend/notify
go build -ldflags "-X main.version=1.0.0" -o hello_pack ./examples/hello-plugin
./hello_pack -plugin-meta > hello_pack.manifest.json
```

以 `-plugin-meta` 为唯一参数执行时，程序只打印清单然后退出。清单文件的名字固定是「可执行文件名 + `.manifest.json`」。可执行文件的名字不必与包名相同，但要符合 [文件名规则](plugin-protocol.md#naming)。

> [!NOTE]
> 直接执行 `./hello_pack` 会报错退出，这是正常的：插件只能由宿主拉起。

> [!TIP]
> 目标环境是 Linux 而你在别的系统上构建时，记得交叉编译（`GOOS=linux`，以及与目标机器一致的 `GOARCH`）。

## 第三步：签名 {#sign}

先构建发布工具，生成一对密钥（只需做一次）：

```bash
cd backend/kit
go build -o pluginctl ./cmd/pluginctl
./pluginctl keygen
```

`keygen` 打印一行公钥（`public:` 开头）和一行私钥（`private:` 开头）。把私钥那一行存成文件，只放在构建环境里；公钥（冒号后面的 base64 串）交给运维配置到宿主的 `plugin.trusted_keys`。

然后签名并自检：

```bash
./pluginctl sign -key <私钥文件> hello_pack
./pluginctl verify -pub <公钥> hello_pack
```

`sign` 读取可执行文件和旁边的清单，写出 `hello_pack.sig`；没有清单文件时会报错。`verify` 按宿主的规则检查三个文件，打印摘要、包名（带分组和版本）、插件名，最后一行是 `signature: ok` 才算通过。

> [!NOTE]
> 开发环境的宿主如果没有配置公钥并设置了 `plugin.allow_unsigned: true`，可以跳过这一步，只放可执行文件和清单两个文件。

签名同时覆盖可执行文件和清单：之后任何一个有改动，都要重新签名。详细说明见 [签名与发布](plugin-publish.md)。

## 第四步：放进插件目录 {#deploy}

把三个文件放进通知服务每个实例的插件目录（配置项 `plugin.source_dir`）：

```
hello_pack
hello_pack.manifest.json
hello_pack.sig
```

拷贝时先写成带 `.tmp` 后缀的临时名，写完再改名，宿主就不会读到半截的文件。

## 第五步：登记 {#register}

1. 打开 [插件管理](/system/plugin)，点列表上方的「待登记」按钮。文件拷贝完成并稳定两轮扫描后（缺省每 10 秒一轮）会出现在抽屉的列表里，状态是「待登记」。
2. 核对这一行：「插件包 / 版本」是 `hello_pack` 和 `1.0.0`，「插件」是 `hello_channel`，「实例」的两个数字相等，「签名」是「已验证」。
3. 点「登记」并确认。
4. 回到插件包列表，点 `hello_pack` 的「详情」。「实例状态」里每个实例的版本是 `1.0.0`、状态是「未运行」，就表示加载成功了：进程要到第一次调用时才拉起。

对不上时：

- 列表里没有这个文件，见 [待登记列表里看不到文件](plugin-troubleshooting.md#not-discovered)。
- 状态是「不可用」，展开这一行看原因，对照 [文件显示「不可用」](plugin-troubleshooting.md#discovery) 处理。
- 实例状态是「加载失败」，见 [实例显示「加载失败」](plugin-troubleshooting.md#load-failed)。

## 第六步：使用 {#use}

1. 在 [通知渠道](/notify/channel) 里新建渠道，类型选「插件」。
2. 「插件」选「示例渠道（hello_channel）」，「插件配置」填 `{}`，「凭据」可以不填，保存。
3. 用这一行的「测试」发一条通知。

这个示例不看配置也不真的发送，所以测试会直接成功。再看插件包详情，实例状态变成了「运行中」。接下来把处理函数换成真实的发送逻辑，见 [通知渠道插件](plugin-notify.md)。

## 升级 {#upgrade}

1. 改完代码后换一个版本号重新构建（`-ldflags "-X main.version=1.0.1"`），重新生成清单、签名。
2. 把三个文件放进各实例的插件目录，覆盖旧文件或者用新的文件名都可以。
3. 「待登记」里这个文件显示「可升级」，「插件包 / 版本」一列是 `1.0.0 → 1.0.1`。点「升级」并确认，各实例在下一轮比对时热替换。

> [!WARNING]
> 版本号不变而内容变了的文件会被判为「不可用」。

用新文件名发布时旧文件还留在目录里，之后可以回退，见 [签名与发布](plugin-publish.md#rollback)。

## 清理 {#cleanup}

不再需要这个示例时，先删除引用它的渠道，再在插件包列表的「更多」里「删除」`hello_pack`，最后把三个文件从各实例的插件目录里删掉。文件不删的话，它会重新出现在「待登记」里。
