# Plugin model

Plugins extend the platform beyond its built-in integrations: they send notifications to channels the platform does not include, or collect resources from systems the platform does not include. This page explains what a plugin is, how it runs, and what limits apply. Read it to the end before writing one.

## What can be extended {#groups}

There are currently two groups. The group decides which service loads the plugin and which calling contract it follows:

| Group    | Purpose                                                 | Loading service | Contract                                         |
| -------- | ------------------------------------------------------- | --------------- | ------------------------------------------------ |
| `notify` | Notification channel: sends an already rendered message | Notify service  | [Notification channel plugins](plugin-notify.md) |
| `cmdb`   | Resource collector: collects resources into the CMDB    | CMDB data plane | [Resource collector plugins](plugin-cmdb.md)     |

No other module supports plugins yet.

## Bundles and plugins {#bundle}

- A bundle is one executable file and is the unit of a process.
- A bundle can register one or more named plugins. Plugins in the same bundle share one process, live and die together, and are not isolated from each other.
- Bundles are isolated from each other, and from the platform services, by process boundaries. Packing plugins into several bundles by origin or purpose keeps the process count independent of the plugin count.
- Bundle names, plugin names and method names follow the same rule: they start with a lowercase letter, contain only lowercase letters, digits and underscores, and are at most 64 characters. Bundle names and plugin names are both globally unique: the business side (channels, sync sources) references plugins by plugin name.
- A plugin name must not collide with a built-in capability of its group, see [Protocol reference](plugin-protocol.md#naming).
- A bundle consists of three files: the executable, the manifest (`<file name>.manifest.json`) and the signature (`<file name>.sig`). The manifest is the only source of registration information; there is no page for typing it in by hand.

## From file to usable {#lifecycle}

| Stage    | Who                   | What happens                                                                                                                                              |
| -------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Publish  | Plugin developer, ops | Build, generate the manifest, sign, and put the three files into the plugin directory of every host instance                                              |
| Discover | Host (automatic)      | Each sync scans the plugin directory and reports the file's digest, manifest and signature verification, shown under "Pending"                            |
| Register | Administrator         | Confirm it under "Pending" in [Plugins](/system/plugin); the platform records the bundle name, version and plugins from the manifest                      |
| Load     | Host (automatic)      | On the next sync it verifies the digest and signature, starts a process to check the manifest, and once it passes the plugins in the bundle can be called |
| Use      | Business configurator | Reference the plugin by name in a notification channel or sync source                                                                                     |
| Change   | Administrator         | Upgrade, roll back, adjust limits, disable, enable, restart, delete — all change the desired state in the registry; instances apply it on their next sync |

The platform stores only the desired state in the registry. Host instances converge on their sync interval (10 seconds by default) and write their actual state back, so an action on the page takes effect at most one interval later. When the registry is temporarily unreadable, already loaded plugins keep serving.

## How it runs {#runtime}

The service that loads plugins is called the host. The host runs each bundle in a separate child process and calls it only over a local unix socket; there is no remote calling.

- Started on demand: the process starts on the first call. With idle recycling configured, it stops after a while without calls and starts again on the next call. On load and upgrade the host starts the process once to check the manifest; a bundle whose process was not running stops again right after the check.
- A process has 10 seconds from start to completed handshake; beyond that it counts as a start failure.
- A host instance has a cap on simultaneously live plugin processes (32 by default). When it is full, the longest-idle process is stopped first; if all are busy the call fails and can be retried.
- The process does not inherit the host's environment variables; its working directory is the host's private directory.
- Every call has a timeout, requests and responses have size caps, and every bundle has a concurrency cap (calls beyond it queue until the caller gives up). These caps can be adjusted per bundle in [Plugins](/system/plugin), see [Installing and managing plugins](plugin-manage.md#limits).
- Upgrades are hot swaps: the host switches only after the new process completes its handshake and passes verification; the old process finishes in-flight calls and then exits. If the new version fails to start, the old one keeps running.

## What happens on failure {#failure}

- A panic in a handler fails only that one call; the process keeps serving.
- A crashed process fails only the in-flight calls; the next call starts it again with exponential backoff (from 200 milliseconds, doubling each time, capped at 30 seconds). After a process runs stably for a full minute, the consecutive failure count resets.
- A bundle that fails 5 times within one minute is quarantined for 5 minutes and is not started during that time.
- A process whose calls time out 3 times in a row is treated as hung and is killed and restarted.
- A process exceeding its memory limit is killed and counts as one crash.
- A successful restart, a successful upgrade, or a disable followed by enable clears the backoff and quarantine states.

> [!WARNING]
> Calls that were in flight when a process crashed may already have been partially executed, and the caller will retry. Plugin actions must be idempotent, or safe to redo. This is the single most important rule when writing a plugin.

## Security boundary {#security}

The platform constrains plugins on three levels:

- Admission: once a host is configured with trusted public keys, it loads only bundles with a valid signature. The signature covers both the executable and the manifest, see [Signing and publishing](plugin-publish.md).
- Verification: the manifest must match in three places — the manifest file in the plugin directory, the registry, and what the process reports at handshake. A mismatch refuses the load. The host copies the executable into its own private directory and runs only that copy after verifying its digest and signature.
- Resources: on Linux with a cgroup configured, memory, CPU and process count are enforced by the kernel and cover all descendant processes of the plugin. Without a cgroup they degrade to periodic sampling: memory watches only the main process and may briefly exceed within a sampling interval; CPU is only a soft constraint on the Go runtime; the process count is unlimited. This level protects against defects, not against malicious code.

What the platform cannot manage, and you need to know:

- A plugin runs as the same system user as its host and has the same file system and network access as the host. Run only plugins you trust; for stronger restrictions, place the host in a restricted container or under a dedicated user at the deployment level.
- Credentials are handed to the plugin in plaintext with every call. The plugin must not write them to disk and should not print request content: the plugin's stdout and stderr go into the host's log. The host replaces credentials that appear verbatim with asterisks, but ones printed after encoding, truncation or splitting are not recognised, see [Protocol reference](plugin-protocol.md#redaction).

## Supported environments {#platform}

- The plugin runtime library provided by the platform is in Go (`backend/kit/plugin`, standard library only). There is no official runtime library for other languages.
- Only Unix-like systems are supported; production supports Linux only.
- The plugin runtime is disabled by default and has to be turned on in the configuration of the corresponding service, see [Installing and managing plugins](plugin-manage.md#enable).

## Next steps {#next}

- [Plugin quickstart](plugin-quickstart.md): write, build, sign and install your first plugin.
- [Notification channel plugins](plugin-notify.md) and [Resource collector plugins](plugin-cmdb.md): the requests, responses and rules of each kind.
- [Plugin protocol reference](plugin-protocol.md): the full specification of manifests, errors, naming and limits.
- [Signing and publishing](plugin-publish.md), [Installing and managing plugins](plugin-manage.md), [Plugin troubleshooting](plugin-troubleshooting.md): publishing, operations and troubleshooting.
