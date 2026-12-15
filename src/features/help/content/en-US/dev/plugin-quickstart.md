# Plugin quickstart

This page walks you through writing a minimal notification channel plugin: build it, sign it, install it into the platform and send a notification through it. The steps for a resource collector plugin are exactly the same; only the contract differs, see [Resource collector plugins](plugin-cmdb.md).

## Prerequisites {#prerequisites}

- The platform backend source (the `backend/` directory) and a matching Go toolchain. The plugin depends on the `kit` module inside it; the commands below are all run from the source tree.
- The notify service of the target environment has the plugin runtime enabled, and you can put files into its plugin directory, see [Installing and managing plugins](plugin-manage.md#enable).
- Your role has the [Plugins](/system/plugin) menu permission plus the page element permissions "Create Plugin Bundle" (to register) and "Edit Plugin Bundle" (to upgrade).
- Permission to create and test channels in [Channels](/notify/channel), to verify the plugin.

## Step 1: write the plugin {#write}

Create the directory `hello-plugin` under `backend/notify/examples/` and write `main.go`:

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

// version is injected at build time when publishing: go build -ldflags "-X main.version=1.0.1"
var version = "1.0.0"

// manifest is the bundle's manifest: bundle name, group, version and the plugins in the bundle.
var manifest = contract.Manifest{
	Bundle:  "hello_pack",
	Group:   contract.GroupNotify,
	Version: version,
	Plugins: []contract.ManifestPlugin{{Name: "hello_channel", Title: "Demo channel"}},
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
	// A real plugin sends req.Message to the peer here; this one just reports success.
	return json.Marshal(notifycontract.PluginSendResponse{OK: true, ProviderMsgID: req.Message.SendKey})
}
```

Three points:

- `plugin.Serve` registers "plugin name → handler" and blocks until the host asks it to stop. Handlers may be called concurrently.
- `plugin.WithMeta(manifest)` hands the manifest to the runtime library: it is reported to the host at handshake and is also used to generate the manifest file. The plugin names in the manifest must match the names registered with `Serve` exactly — no more, no fewer.
- The bundle name `hello_pack` and the plugin name `hello_channel` are globally unique; pick different ones if these already exist in the environment. Naming rules and reserved names are in [Protocol reference](plugin-protocol.md#naming).
- The handler dispatches by method name. A notification channel has the single method `send`.

There is a complete example in the source tree to compare against: `backend/notify/examples/channel-plugin/main.go` posts the message to a webhook URL and demonstrates timeouts, retry decisions and error redaction.

## Step 2: build and generate the manifest {#build}

```bash
cd backend/notify
go build -ldflags "-X main.version=1.0.0" -o hello_pack ./examples/hello-plugin
./hello_pack -plugin-meta > hello_pack.manifest.json
```

Run with `-plugin-meta` as its only argument, the program just prints the manifest and exits. The manifest file is always named "executable name + `.manifest.json`". The executable's name does not have to match the bundle name, but it must follow the [file name rules](plugin-protocol.md#naming).

> [!NOTE]
> Running `./hello_pack` directly exits with an error; that is normal: a plugin can only be started by its host.

> [!TIP]
> When the target environment is Linux and you build on another system, remember to cross-compile (`GOOS=linux`, plus the `GOARCH` matching the target machine).

## Step 3: sign {#sign}

First build the release tool and generate a key pair (needed only once):

```bash
cd backend/kit
go build -o pluginctl ./cmd/pluginctl
./pluginctl keygen
```

`keygen` prints a public key line (starting with `public:`) and a private key line (starting with `private:`). Save the private key line to a file and keep it only in the build environment; hand the public key (the base64 string after the colon) to ops to configure into the hosts' `plugin.trusted_keys`.

Then sign and self-check:

```bash
./pluginctl sign -key <private key file> hello_pack
./pluginctl verify -pub <public key> hello_pack
```

`sign` reads the executable and the manifest next to it and writes `hello_pack.sig`; it errors when the manifest file is missing. `verify` checks the three files with the host's rules and prints the digest, the bundle name (with group and version) and the plugin names; the last line must be `signature: ok` to pass.

> [!NOTE]
> You can skip this step for a development host that has no public key configured and sets `plugin.allow_unsigned: true`; put only the executable and the manifest in place.

The signature covers both the executable and the manifest: after either one changes, sign again. Details are in [Signing and publishing](plugin-publish.md).

## Step 4: put the files into the plugin directory {#deploy}

Put the three files into the plugin directory of every notify service instance (configuration key `plugin.source_dir`):

```
hello_pack
hello_pack.manifest.json
hello_pack.sig
```

When copying, first write to a temporary name with a `.tmp` suffix and rename afterwards, so the host never reads a half-written file.

## Step 5: register {#register}

1. Open [Plugins](/system/plugin) and click the "Pending" button above the list. Once copying has finished and the file has been stable for two scan rounds (one round every 10 seconds by default), it appears in the drawer with status "New".
2. Check the row: "Bundle / version" is `hello_pack` and `1.0.0`, "Plugins" is `hello_channel`, the two numbers under "Instances" are equal, and "Signature" is "Verified".
3. Click "Register" and confirm.
4. Back in the bundle list, open "Details" on `hello_pack`. When every instance under "Instances" shows version `1.0.0` and status "Stopped", loading has succeeded: the process starts only on the first call.

When things do not match:

- The file is not in the list, see [No file appears under Pending](plugin-troubleshooting.md#not-discovered).
- The status is "Invalid": expand the row to see the reason and follow [A file shows "Invalid"](plugin-troubleshooting.md#discovery).
- The instance status is "Load failed", see [An instance shows "Load failed"](plugin-troubleshooting.md#load-failed).

## Step 6: use it {#use}

1. Create a channel in [Channels](/notify/channel) and choose "Plugin" as the type.
2. Choose "Demo channel (hello_channel)" under "Plugin", fill "Plugin config" with `{}`, leave "Credential" empty if you like, and save.
3. Use "Test" on the channel's row to send a notification.

This sample ignores the configuration and does not really send, so the test succeeds right away. Look at the bundle details again: the instance status has become "Running". Next, replace the handler with real sending logic, see [Notification channel plugins](plugin-notify.md).

## Upgrade {#upgrade}

1. After changing the code, rebuild with a different version number (`-ldflags "-X main.version=1.0.1"`) and regenerate the manifest and signature.
2. Put the three files into each instance's plugin directory; overwriting the old files or using new file names both work.
3. Under "Pending" the file shows "Upgrade" and the "Bundle / version" column reads `1.0.0 → 1.0.1`. Click "Upgrade" and confirm; instances hot-swap on their next sync.

> [!WARNING]
> A file whose content changed but whose version number did not is judged "Invalid".

When you publish under new file names, the old files stay in the directory and you can roll back later, see [Signing and publishing](plugin-publish.md#rollback).

## Clean up {#cleanup}

When you no longer need the sample, first delete the channel referencing it, then "Delete" `hello_pack` under "More" in the bundle list, and finally delete the three files from every instance's plugin directory. If the files stay, the bundle reappears under "Pending".
