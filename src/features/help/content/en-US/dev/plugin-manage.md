# Installing and managing plugins

This page is for administrators: how to enable the plugin runtime, how to register, upgrade, enable and disable bundles on the [Plugins](/system/plugin) page, and what the states on the page mean. How plugin files are built and signed is in [Signing and publishing](plugin-publish.md).

## Enabling the plugin runtime {#enable}

The plugin runtime is disabled by default. To use a group's plugins, turn on the `plugin` section in the configuration file of the corresponding service:

```yaml
plugin:
  enabled: true
  work_dir: /var/lib/reborn/notify-plugin # exclusive to this instance, emptied at startup; keep the path short
  source_dir: /opt/reborn/plugins/notify # directory holding the plugin files
  trusted_keys: ["<base64 public key>"]
  cgroup_parent: /sys/fs/cgroup/reborn-notify-plugins
  # instance_id: ""        # defaults to <service name>@<hostname>; must differ per instance
  # sync_interval: 10s     # interval for syncing with the registry
  # max_processes: 32      # cap on simultaneously live plugin processes
```

| Group                | Service         | Effective role |
| -------------------- | --------------- | -------------- |
| Notification channel | Notify service  | sender         |
| Resource collector   | CMDB data plane | worker         |

The configuration keys:

| Key               | Default                     | Description                                                                                                                                                                                                       |
| ----------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `enabled`         | false                       | Whether the plugin runtime is enabled. When off, no directory or process is created                                                                                                                               |
| `work_dir`        | None, required when enabled | The instance's exclusive working directory, holding the verified copies of executables and each process's run directory. Emptied at startup; instances on the same machine must not share it; keep the path short |
| `source_dir`      | None, required when enabled | The directory holding the plugin files; it must already exist. The service needs read access only                                                                                                                 |
| `trusted_keys`    | Empty                       | Trusted ed25519 public keys (base64); several are allowed. When empty, `allow_unsigned` must be set                                                                                                               |
| `cgroup_parent`   | Empty                       | A cgroup v2 directory delegated to the service with the memory, cpu and pids controllers enabled, Linux only. When empty, `allow_no_cgroup` must be set                                                           |
| `instance_id`     | `<service name>@<hostname>` | The identifier this instance reports its state under, at most 128 characters, unique per instance                                                                                                                 |
| `sync_interval`   | 10s                         | Interval for syncing with the registry; also the interval for scanning the plugin directory                                                                                                                       |
| `max_processes`   | 32                          | Cap on simultaneously live plugin processes on this instance. When full, the longest-idle one is stopped first                                                                                                    |
| `allow_unsigned`  | false                       | Allow loading unsigned bundles and check only the registered digest. Development environments only                                                                                                                |
| `allow_no_cgroup` | false                       | Allow running without a cgroup; resource limits degrade to periodic sampling. Development environments or systems without cgroup support only                                                                     |

The security baseline is required by default; a service that does not meet it fails to start:

- `trusted_keys`: only bundles with a valid signature are loaded. The keys are generated with `pluginctl keygen`, see [Signing and publishing](plugin-publish.md#keys).
- `cgroup_parent`: one sub-group per plugin process, with resource limits enforced by the kernel.

A development environment may pass with `allow_unsigned: true` and `allow_no_cgroup: true`; do not set them in production. An instance using either escape hatch logs a warning on every start, and the page shows one too.

At the deployment level you should also: run the service under a dedicated low-privilege user, make the plugin directory writable only by the publishing account, and restrict egress with network policy. A plugin runs as the same system user as its service with the same file and network access; platform code cannot manage this layer.

## Page overview {#page}

The [Plugins](/system/plugin) page has three parts:

| Location         | Contents                                                                                                                                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Top notice       | A warning appears when host instances miss the security baseline, see [Warnings at the top of the page](#warnings)                                                                                                     |
| "Pending" button | Opens the list of files discovered by host instances. The number on the button counts files whose status is "New" or "Upgrade", refreshed every 30 seconds. Hover the yellow question mark next to it for instructions |
| Bundle list      | Registered bundles, filterable by "Search item" (bundle name or remark) and "Group"                                                                                                                                    |

There is no upload or manual entry on the page: the bundle name, version and plugin list all come from the bundle's own manifest.

## Registering a bundle {#register}

After the plugin's three files are in the plugin directory (see [Signing and publishing](plugin-publish.md#layout)), click "Pending". The list refreshes every 10 seconds and shows the files that live host instances discovered in their plugin directories; a file appears only after copying finishes and it has been stable for two scan rounds.

The list's columns:

| Column             | Contents                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| "File"             | The file name, with the first 12 characters of the digest (the full digest can be copied) and the size                        |
| "Bundle / version" | Bundle name, group and version from the manifest. For upgrades and rollbacks it shows "current version → this file's version" |
| "Plugins"          | The plugin names from the manifest. Hover to see the display names and the resource types declared by collectors              |
| "Instances"        | Instances holding the file / total live instances. Hover to list the instances that have it                                   |
| "Signature"        | See below                                                                                                                     |
| "Status"           | The file's relation to the registry; decides which actions are available                                                      |

The "Status" column:

| Status     | Meaning                                                                                                                   | Actions available |
| ---------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| New        | A new file; no bundle of the same name exists                                                                             | Register          |
| Upgrade    | A bundle of the same name is registered in the same group and this file is another version                                | Upgrade           |
| Registered | This is exactly the registered file                                                                                       | None              |
| Previous   | A file the bundle used before an upgrade                                                                                  | Roll back         |
| Invalid    | Cannot be registered. Expand the row to see the reason, see [Plugin troubleshooting](plugin-troubleshooting.md#discovery) | None              |

The "Signature" column:

- Verified: every live instance holding the file verified the signature with its own trusted public keys.
- Unverified: every instance has the same signature file, but at least one did not verify it (no public key configured, a wrong key, or the file changed after signing).
- Unsigned: there is no signature file, or not every instance has the same signature file.

The steps:

1. Confirm the two numbers in "Instances" are equal. When they are not, copy the file to the remaining instances first.
2. Confirm "Signature" is "Verified". Instances that require signatures load only files whose signature verifies.
3. Click "Register" (or "Upgrade" / "Roll back"). The confirmation dialog warns again about an unverified signature and about only some instances having the file.
4. After confirming, instances load it on their next sync. Check each instance under the bundle's "Details".

The result of registering:

- A newly registered bundle is enabled, takes default limits and has an empty remark, which can be changed later under "Edit".
- Upgrades and rollbacks replace only the version, the files, the signature and the plugin list; the remark, the limits and the enabled state are unchanged. Their rules are in [Signing and publishing](plugin-publish.md#upgrade).

Cases where registration or an upgrade is refused:

| Case                                                                                                         | What to do                                                                           |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| The plugin name is a reserved name of its group (collides with a built-in channel type or built-in provider) | Pick another plugin name, see [Plugin protocol reference](plugin-protocol.md#naming) |
| The plugin name already belongs to another bundle                                                            | Pick another plugin name                                                             |
| The same executable is already registered under another bundle                                               | A file can be registered only once                                                   |
| The bundle name is already registered in another group                                                       | Pick another bundle name                                                             |
| An upgrade drops a plugin still referenced by channels or sync sources                                       | Remove the references first, or keep the plugin in the new version                   |
| The registered bundle carries a signature, this file has none                                                | Provide the signature file                                                           |
| At confirmation time the file is on no live instance anymore                                                 | The file was deleted or overwritten; refresh the list and retry                      |

## Bundle list {#bundles}

Each row of the list is a bundle:

| Column      | Contents                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| "Bundle"    | The bundle name from the manifest, copyable                                                                      |
| "Group"     | Notification channel or resource collector                                                                       |
| "Version"   | The currently registered version                                                                                 |
| "Plugins"   | The plugin names in the bundle; the first two are shown, the rest fold into "+N". Hover to see the display names |
| "Instances" | "No instances", "{total} healthy" or "unhealthy / total unhealthy"                                               |
| "Status"    | Enabled or disabled                                                                                              |

The "Instances" column counts host instances that reported within the last 2 minutes. An instance is unhealthy when loading failed, it is quarantined, or it has not caught up with the current revision; when the bundle is disabled, not having caught up does not count as unhealthy.

| Action  | Where  | Effect                                                                                                                                                                                                                                                    |
| ------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Details | In row | View the registration details, instance statuses and the history                                                                                                                                                                                          |
| Edit    | In row | Change the remark and the resource and call limits, see [Resource and call limits](#limits)                                                                                                                                                               |
| Disable | "More" | Every instance stops its processes after in-flight calls finish and does not start them again. Requires confirmation                                                                                                                                      |
| Enable  | "More" | Restores it and clears the backoff and quarantine states. Executed immediately, no confirmation                                                                                                                                                           |
| Restart | "More" | Every instance starts a fresh process and switches over only once it is ready; in-flight calls are not affected; with no process running it simply starts one. Clears the backoff and quarantine states on success. A disabled bundle cannot be restarted |
| Delete  | "More" | Every instance unloads it and stops its processes. A bundle still referenced by channels or sync sources cannot be deleted; the error lists the referenced plugin names                                                                                   |

None of these actions take effect immediately; instances apply them on their next sync, at most one sync interval later.

What disabling means for the business:

- Notification channels: channels referencing these plugins have their send tasks put back to waiting; no attempts are counted and sending continues once enabled again.
- Resource collectors: sync sources referencing these plugins find no instance that can execute, and the task eventually fails.
- When creating a channel or sync source, plugins of a disabled bundle carry " (disabled)" and cannot be chosen.
- Upgrades and limit changes made while disabled are only recorded in the registry; instances load them from the then-current registration when enabled again.

Deleting does not remove the files in the plugin directories; the bundle reappears under "Pending". Delete the files on each instance when it is no longer needed.

## Resource and call limits {#limits}

"Edit" changes only two things: the seven limits and the "Remark" (at most 255 characters). The version, files and plugin list come from the manifest and can only change through an upgrade.

An empty limit means the default: memory, CPU, processes, concurrent calls, call timeout, idle stop, response limit. What each means, the ranges and the per-group defaults are in [Plugin protocol reference](plugin-protocol.md#limits). The placeholder text in the form is the common default; a few defaults differ for the notification channel and resource collector groups — the protocol reference table is authoritative.

What saving does:

- When a limit changed, the revision increments and instances reload with the new limits on their next sync (a hot swap; in-flight calls are not affected).
- Changing only the remark does not reload anything.

Common adjustments:

- A collector page takes long: raise the call timeout.
- A collector page carries a lot of data: raise the response limit, or have the plugin reduce the page size.
- A plugin is rarely used: set idle stop, so the process stops when idle and starts again on the next call.
- A process whose calls time out in a row is treated as hung and killed, so do not set the call timeout below the plugin's normal duration.

## Details {#detail}

The upper half of the "Details" drawer is the registration information:

| Item                       | Description                                                                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| "Group", "Status"          | The group, and enabled or disabled                                                                                                          |
| "Version"                  | The currently registered version, with the revision in parentheses: it increments on every change of file, signature, plugin list or limits |
| "File name"                | The registered executable's file name                                                                                                       |
| SHA-256                    | The digest of the registered executable, copyable. Instances load only files with the same digest                                           |
| "Signature"                | Signed or unsigned                                                                                                                          |
| "Plugins"                  | Each plugin's name and display name, plus the resource types declared by collectors                                                         |
| "Resource and call limits" | Lists only the items that were set; when none were, it shows "All defaults"                                                                 |
| "Remark"                   | The remark filled in under "Edit"                                                                                                           |

## Instance status {#instances}

The "Instances" section of the details is reported by each host instance and refreshes automatically every 10 seconds. Each row is one host instance:

| Column        | Contents                                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------------- |
| "Instance"    | The instance identifier (`plugin.instance_id`)                                                                       |
| "Status"      | See the table below                                                                                                  |
| "Version"     | The version this instance has loaded. Shows "Not loaded" when it never loaded successfully                           |
| "Isolation"   | `cgroup` (kernel-enforced) or `watchdog` (periodic sampling)                                                         |
| PID           | The process id, empty when there is no process                                                                       |
| "Memory"      | The memory currently used by the process                                                                             |
| "Starts"      | How many times this instance started the process. A steadily growing number means repeated crashes or idle recycling |
| "Reported at" | When this instance last reported                                                                                     |

Rows with an error can be expanded.

| Status      | Meaning                                                                                                        | How it leaves this state                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Running     | The process is running                                                                                         | Becomes Stopped or Disabled after idle recycling or disabling                                                                 |
| Stopped     | Loaded, the process has not started (never called, or recycled after idle). This is normal                     | Starts automatically on the next call                                                                                         |
| Backing off | It just failed and is waiting for the next start. The wait doubles from 200 milliseconds, capped at 30 seconds | The next call after the wait starts it again                                                                                  |
| Quarantined | 5 failures within one minute; starts are paused for 5 minutes                                                  | Recovers automatically after 5 minutes; a restart, a successful upgrade, or a disable followed by enable recovers immediately |
| Disabled    | The bundle is disabled                                                                                         | Enable                                                                                                                        |
| Load failed | This instance never loaded this bundle successfully: admission or verification did not pass                    | Retries automatically once the cause is fixed, see [Plugin troubleshooting](plugin-troubleshooting.md#load-failed)            |

Two more markers:

- Outdated: this instance is not on the current revision yet. Right after an action this is normal and it disappears after the next sync; when it never disappears, the new version fails to load on this instance, the instance keeps running the old version, and expanding the row shows the error.
- Stale: this instance has not reported for over 2 minutes; its last reported state is no longer trustworthy. Hover to see it.

After a load failure instances retry automatically, from 5 seconds doubling each time, capped at 5 minutes; when the registration changes (upgrade, edited limits) they retry immediately.

When no instance has reported at all, confirm that the corresponding service has the plugin runtime enabled and can reach the registry in the database.

## Warnings at the top of the page {#warnings}

When live host instances miss the security baseline, the top of the page lists their identifiers, refreshed every 30 seconds:

- Instance id conflict: several processes share one identifier and overwrite each other's reports. The plugins themselves keep working, but each instance needs a distinct `plugin.instance_id`.
- Signatures not required: development mode. Anyone who can register plugins and write to the plugin directory can run arbitrary code.
- No cgroup isolation: resource limits degrade to periodic sampling.

## History {#audit}

The "History" in the details lists the bundle's last 10 actions, with the time, the action, the operator and the change:

| Action     | When it is produced                     | The "Change" column                      |
| ---------- | --------------------------------------- | ---------------------------------------- |
| Registered | Registered under "Pending"              | The registered version                   |
| Upgraded   | Upgraded or rolled back under "Pending" | Old version → new version                |
| Updated    | Limits or remark edited                 | Which items changed (`limits`, `remark`) |
| Enabled    | Enabled                                 | None                                     |
| Disabled   | Disabled                                | None                                     |
| Restarted  | Restart requested                       | None                                     |

Saving without any change produces no entry.

## Permissions {#permissions}

Permissions are granted in [Roles](/system/role). Seeing the menu and the page requires the "Plugins" menu permission; with it you can view the bundle list, details, instance statuses, the history and the warnings at the top of the page. The actions are controlled by page element permissions:

| Page element permission        | Actions it controls                                    |
| ------------------------------ | ------------------------------------------------------ |
| Create Plugin Bundle           | "Register" under "Pending"                             |
| Edit Plugin Bundle             | "Edit", plus "Upgrade" and "Roll back" under "Pending" |
| Enable / Disable Plugin Bundle | "Enable" and "Disable"                                 |
| Restart Plugin Bundle          | "Restart"                                              |
| Delete Plugin Bundle           | "Delete"                                               |

When neither "Create Plugin Bundle" nor "Edit Plugin Bundle" is granted, the "Pending" button is not shown.
