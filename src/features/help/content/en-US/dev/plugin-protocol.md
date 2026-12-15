# Plugin protocol reference

This page collects the agreements between a plugin and the platform: the runtime library interface, the manifest, naming, errors and limits. The requests and responses of the two contracts are in [Notification channel plugins](plugin-notify.md) and [Resource collector plugins](plugin-cmdb.md).

## Runtime library interface {#api}

Package path `github.com/lanyulei/reborn/backend/kit/plugin`, standard library only.

```go
// Handler: method is the method name, req is the raw bytes from the caller. ctx ends when
// the caller cancels or times out. May be called concurrently.
type Handler func(ctx context.Context, method string, req []byte) ([]byte, error)

// Call this in the plugin's main function; it blocks. It returns nil on a normal stop;
// the process should exit after it returns.
func Serve(plugins map[string]Handler, opts ...ServeOption) error

// Attaches a self-description (manifest) to the plugin: any value serializable to JSON,
// at most 32KB. The platform requires contract.Manifest to be passed.
func WithMeta(meta any) ServeOption
```

What `Serve` does:

- When the program's only argument is `-plugin-meta`, it prints the manifest as indented JSON to stdout and returns without serving. It returns an error when `WithMeta` was not used.
- It returns an error when not started by a host (the message you see when running the plugin file by hand).
- It returns an error when the host's protocol version does not match the plugin's. The current protocol version is 1.
- It returns an error when `plugins` is empty, a plugin name breaks the naming rules, a handler is nil, or the manifest exceeds 32KB.
- When the host exits (stdin closed) or on SIGTERM or SIGINT, it waits for in-flight requests to finish (at most 5 seconds) and then returns.

The handler's contract:

- `method` is the method name defined by the contract (`send` for channels, `discover` for collectors); unknown methods should return an error.
- `ctx` ends when the caller times out or cancels; outbound requests should carry it.
- Panics are caught by the runtime library and fail only that one call.

## Manifest {#manifest}

The manifest is the bundle's self-description and the only source of registration information. Its type is `Manifest` from the `kit/pluginhost/contract` package:

```json
{
  "bundle": "demo_pack",
  "group": "cmdb",
  "version": "1.0.0",
  "plugins": [
    { "name": "demo_hosts", "title": "Demo host", "models": ["cloud_host"] }
  ]
}
```

| Field              | Rule                                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `bundle`           | Bundle name, follows the naming rules, globally unique                                                                              |
| `group`            | Group: `notify` or `cmdb`                                                                                                           |
| `version`          | Version, 1 to 64 bytes, no leading or trailing spaces. Any format; the platform only compares equality                              |
| `plugins`          | All plugins in the bundle, 1 to 64, names must not repeat                                                                           |
| `plugins[].name`   | Plugin name, follows the naming rules, globally unique, must not be a reserved name of its group                                    |
| `plugins[].title`  | Display name, may be empty, at most 64 bytes (one CJK character is 3 bytes). Shown in the channel and sync source options           |
| `plugins[].models` | Required and allowed for the `cmdb` group only: the resource type codes written, 1 to 16, no duplicates, following the naming rules |

The manifest as a whole is at most 32KB, must be a single JSON object, and nothing may follow it. Fields the platform does not know are ignored, not rejected.

The manifest appears in three places that must agree: the manifest file in the plugin directory, the registry, and what the process reports at handshake. What is compared is the bundle name, group, version, the set of plugin names, and each plugin's set of resource types; the display name takes no part in that comparison but is covered by the signature, see [What the signature covers](#signature). The plugin names the process actually registers must also be exactly those in the manifest.

## Naming rules {#naming}

Bundle names, plugin names, method names and model codes: they start with a lowercase letter, contain only lowercase letters, digits and underscores, and are at most 64 characters.

Uniqueness and reserved names:

| Name        | Constraint                                                                                                                                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bundle name | Globally unique, also across groups                                                                                                                        |
| Plugin name | Globally unique, must not already belong to another bundle                                                                                                 |
| Plugin name | The `notify` group cannot use `email`, `webhook`, `dingtalk`, `wecom`, `feishu`, `plugin`                                                                  |
| Plugin name | The `cmdb` group cannot use the built-in provider names: `aliyun`, `tencent`, `huawei`, `baidu`, `volcengine`, `ksyun`, `ctyun`, `ecloud`, `aws`, `vmware` |

Executable file names: they start with a letter or digit, contain only letters, digits, dots, underscores and hyphens, and are at most 128 characters. Files ending in `.tmp`, `.part` or `.partial` are treated as unfinished temporary files and are not discovered; files ending in `.manifest.json` and `.sig` are the manifest and signature and are not treated as executables.

## Errors {#errors}

A handler returns `*plugin.Error` for a business error; it is delivered to the caller unchanged:

```go
type Error struct {
	Code      string `json:"code"`      // error code, defined by the plugin itself
	Message   string `json:"message"`   // error description
	Retryable bool   `json:"retryable"` // whether the caller may retry
}
```

When it returns an error of another type, the code is `internal`, the description is the error text, and `retryable` is false.

Error codes are defined by the plugin; the platform does not interpret them, it only records them with the description in logs, delivery details or runs. The two examples use `unknown_method`, `bad_request`, `bad_config`, `bad_cursor` and `auth`.

Error codes produced by the runtime library itself:

| Code        | Meaning                                                         |
| ----------- | --------------------------------------------------------------- |
| `not_found` | No such plugin in the bundle                                    |
| `too_large` | Request body over the cap                                       |
| `panic`     | The handler panicked. The stack goes to stderr and the host log |
| `internal`  | The handler returned an error that is not `*plugin.Error`       |

Call failures the caller (the host) can run into; knowing them helps when reading logs and page errors:

| Error             | Meaning                                                                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| not found         | No such plugin: not loaded, or not registered in the bundle                                                                                                                                                           |
| unavailable       | The process is currently unavailable: crashed, backing off, quarantined, process limit reached, or connection failed. Retryable. When an in-flight call meets it, the action may already have been partially executed |
| call timeout      | The call exceeded its deadline                                                                                                                                                                                        |
| message too large | The request or response exceeded the size cap                                                                                                                                                                         |
| disabled          | The bundle is disabled; enable it first                                                                                                                                                                               |
| manager closed    | The host service is shutting down                                                                                                                                                                                     |

In logs these errors all carry the `plugin:` prefix, for example `plugin: call timeout: hello_channel after 2.5s`. Unavailable errors state the reason: is quarantined after repeated failures, is backing off after a failure, process limit … reached and none is idle.

## Limits and defaults {#limits}

Adjustable limits per bundle (edited in [Plugins](/system/plugin); empty means the default):

| Item                 | Range      | Common default | Channel group  | Collector group |
| -------------------- | ---------- | -------------- | -------------- | --------------- |
| Memory (MiB)         | 16–65536   | 256            | Same           | Same            |
| CPU (cores)          | 0.05–64    | 1              | Same           | Same            |
| Processes            | 16–4096    | 128            | Same           | Same            |
| Concurrent calls     | 1–1024     | 16             | 32             | Same as common  |
| Call timeout (ms)    | 100–600000 | 10000          | 2500           | 60000           |
| Idle stop (s)        | 0–86400    | Never          | Same           | Same            |
| Response limit (MiB) | 1–64       | 4              | Same as common | 16              |

What each item means:

| Item             | Description                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| Memory           | Memory limit of the process; a process exceeding it is killed and counts as one crash                    |
| CPU              | CPU cores available; may be fractional                                                                   |
| Processes        | Cap on processes plus threads; only enforced under cgroup isolation                                      |
| Concurrent calls | Cap on calls in flight; calls beyond it queue until the caller gives up                                  |
| Call timeout     | Maximum duration of one call. When the caller's own deadline is shorter, the shorter one wins            |
| Idle stop        | Stop the process after this long without calls; it starts again on the next call. 0 or empty means never |
| Response limit   | Size cap of one call's response body                                                                     |

Fixed caps:

| Item                                             | Value                                                                 |
| ------------------------------------------------ | --------------------------------------------------------------------- |
| Request body                                     | 4MiB                                                                  |
| Manifest                                         | 32KB                                                                  |
| Signature file                                   | 256 bytes                                                             |
| Executable                                       | 1GiB; larger files are not discovered, and neither are empty files    |
| Files reported per plugin directory per round    | 256 (truncated after sorting by file name)                            |
| Channel configuration, sync source configuration | 64KB                                                                  |
| Resources per collector page                     | 5000                                                                  |
| Pages per collector run                          | 10000                                                                 |
| Single log line emitted by a plugin              | 64KB; the excess is dropped                                           |
| Log lines emitted by a plugin                    | 100 lines per second each on stdout and stderr; the excess is dropped |
| Process start to completed handshake             | 10 seconds                                                            |
| Waiting for in-flight requests at stop           | 5 seconds                                                             |
| Live plugin processes per host instance          | 32 by default (service configuration `plugin.max_processes`)          |

Fixed failure-handling parameters:

| Item                       | Value                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Backoff on restart         | From 200 milliseconds, doubling each time, capped at 30 seconds                                                   |
| Consecutive failures reset | After the process runs stably for 1 full minute                                                                   |
| Quarantine                 | 5 failures within 1 minute, quarantined for 5 minutes                                                             |
| Hung detection             | 3 call timeouts in a row                                                                                          |
| Load failure retry         | From 5 seconds, doubling each time, capped at 5 minutes; retried immediately when the registered revision changes |

## Redaction of sensitive values {#redaction}

When the host calls a plugin it declares the credentials of that call as sensitive values. Before the plugin's output reaches the host log, and in the error message the plugin returns, these values are replaced with asterisks.

The declared values: `secret` and `sign_secret` for channels, `credential` for collectors. The replacement text is `******`. The values are kept for another 3 seconds after the call ends, because plugin output is read asynchronously.

This only stops verbatim output: values printed after encoding, truncation or splitting are not replaced, and values shorter than 4 characters are not processed. So the plugin itself still should not print request content.

## What the signature covers {#signature}

The signature algorithm is ed25519. The signature file is "executable name + `.sig`" and its content is the base64 of the signature.

The signed message is determined by the SHA-256 digest of the executable and the canonical form of the manifest, so changing either one breaks verification. The canonical form of the manifest contains only the fields the platform uses (bundle name, group, version, and each plugin's name, display name and resource types), with plugins sorted by name and resource types by code; the field order, whitespace and unknown fields in the manifest file therefore do not affect the signature.

The exact algorithm (the release tool and the host share `SignedMessage` from `kit/plugin`):

```
signed message = SHA-256( "reborn-plugin-signature-v2\0" ‖ SHA-256(executable) ‖ SHA-256(canonical form of the manifest) )
```

At load time the host rebuilds the canonical form from the registry to verify the signature. So if the version, plugin names, display names or resource types in the registry differ in any one item from what was signed, verification fails.

## Wire protocol {#wire}

The following are internal implementation details of the runtime library; they may change with the protocol version and are here only for troubleshooting. You do not need to know them when writing a plugin with the Go runtime library.

- The host creates the listening unix socket and passes it to the plugin process as file descriptor 3.
- The host passes three environment variables to the plugin process: `REBORN_PLUGIN_MAGIC` (marks a host start), `REBORN_PLUGIN_PROTOCOL` (protocol version) and `REBORN_PLUGIN_MAX_REQUEST` (byte cap of the request body). Beyond these, the plugin process does not inherit the host's environment variables.
- Once ready, the plugin writes one JSON handshake line to stdout; everything after that on stdout and stderr is just logging. The handshake has three fields: `protocol` (protocol version), `plugins` (the plugin names the process actually registered, ascending) and `meta` (the full manifest). The handshake line is subject to the same 64KB single-line cap.
- Calls are HTTP: `POST /call/<plugin name>/<method name>`, with raw bytes as request and response bodies.
- Errors come back as JSON (`code`, `message`, `retryable`) with an `X-Plugin-Error` response header: 404 when there is no such plugin, 413 when the request body is too large, and 422 for errors returned by the handler.
