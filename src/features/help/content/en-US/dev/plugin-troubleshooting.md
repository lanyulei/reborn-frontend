# Plugin troubleshooting

This page lists common symptoms and where to look. First work out which step is failing:

| Symptom                                            | Section to read                                                                                  |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| No file under "Pending"                            | [No file appears under Pending](#not-discovered)                                                 |
| The file status is "Invalid"                       | [A file shows "Invalid"](#discovery)                                                             |
| Clicking "Register" or "Upgrade" errors            | [Registration or upgrade refused](#register-rejected)                                            |
| Instance status "Load failed", or stuck "Outdated" | [An instance shows "Load failed"](#load-failed)                                                  |
| Instance status "Backing off" or "Quarantined"     | [An instance shows "Backing off" or "Quarantined"](#crash)                                       |
| Calls time out                                     | [Call timeout](#timeout)                                                                         |
| Notifications not going out, collection failing    | [Notifications not going out](#notify), [Collection failing or resources wrongly deleted](#cmdb) |

## Debugging locally {#local}

- A handler is an ordinary Go function; the most direct approach is a unit test for it: build the request JSON, call the handler, check the response. `backend/notify/examples/channel-plugin/main_test.go` in the source tree is an example.
- Check the manifest: `./my_pack -plugin-meta`.
- Check that the three files pass the host's validation: `pluginctl verify -pub <public key> my_pack`.
- A plugin cannot be started by hand: running it directly reports `this binary is a plugin and must be launched by its host`. For end-to-end testing, put it into a development environment with the plugin runtime enabled.
- A development environment can use `plugin.allow_unsigned: true` and `plugin.allow_no_cgroup: true` to skip signing and cgroups; development only.
- Verify a notification channel plugin with "Test" in the channel list; for a resource collector plugin, click "Sync now" in [Sync](/cmdb/sync) and check the result under "Runs".

## Where the logs are {#logs}

A plugin's stdout and stderr both go into the host service's log (the notify service or the CMDB data plane). The stack trace when a handler panics is there too.

- Lines over 64KB are truncated; at most 100 lines per second each on stdout and stderr, the rest dropped. Do not debug by printing heavily.
- The host's own log is useful as well: a load failure is logged as plugin bundle load failed, a success as plugin bundle applied, an idle-recycled process as plugin process idle, stopping.
- Be careful not to print request content: the credentials are in the request.

## No file appears under Pending {#not-discovered}

- The corresponding service does not have the plugin runtime enabled (`plugin.enabled`), or the file is in the wrong directory. Notification channel plugins and collector plugins do not share a directory.
- The file was just put there: it is reported only after two consecutive scans (10 seconds each by default) see its size and modification time unchanged.
- The file name ends in `.tmp`, `.part` or `.partial` and was taken for a temporary file.
- The file name is invalid: it must start with a letter or digit, contain only letters, digits, dots, underscores and hyphens, and be at most 128 characters.
- It is not a plain file (symlinks and files in subdirectories are not scanned), it is empty, or it is over 1GiB.
- More than 256 files in the plugin directory: one round reports only the first 256 sorted by file name.
- The notify service is not in the sender role, or the CMDB data plane is not in the worker role.
- The host instance has not reported for over 2 minutes (service stopped, or cannot reach the database): only files discovered by live instances are shown.
- The current account has neither "Create Plugin Bundle" nor "Edit Plugin Bundle"; the "Pending" button is not shown.

## A file shows "Invalid" {#discovery}

Expand the row to see the reason; the common ones:

| Reason                                                                                                    | What to do                                                                                          |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| No manifest file (manifest file … not found, or manifest is missing)                                      | Generate `<file>.manifest.json` and put it next to the executable                                   |
| Invalid manifest (invalid manifest: … names the offending field)                                          | Check the fields against [Plugin protocol reference](plugin-protocol.md#manifest) and regenerate    |
| Manifest over 32KB (file is larger than …)                                                                | Trim the manifest                                                                                   |
| Manifests differ between instances (manifest differs between instances)                                   | The instances do not hold the same manifest, or some have none. Redistribute it                     |
| Same version, different content (content differs from the registered file of the same version …)          | The file changed, or it was rebuilt without changing the version. Publish with a new version number |
| A bundle of the same name is registered in another group (bundle name … is already registered in group …) | Bundle names are globally unique; pick another bundle name                                          |
| The manifest's group does not match the discovering service (manifest is for group …)                     | The file is in the wrong directory                                                                  |

## Registration or upgrade refused {#register-rejected}

The file status is fine, but clicking "Register", "Upgrade" or "Roll back" errors:

| The error message contains                                     | Meaning and what to do                                                                                                                                                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| plugin name … is reserved by a built-in of group …             | The plugin name is reserved: a channel plugin cannot collide with a built-in channel type, a collector plugin cannot collide with a built-in provider, see [Plugin protocol reference](plugin-protocol.md#naming) |
| plugin name already owned by another bundle                    | The plugin name already belongs to another bundle; pick another name                                                                                                                                              |
| this binary is already registered as another bundle            | The same executable is already registered under another bundle                                                                                                                                                    |
| plugins still in use: …                                        | The upgrade drops a plugin still referenced by channels or sync sources. Remove the references first, or keep it in the new version                                                                               |
| the registered bundle is signed but this file has no signature | The registered bundle carries a signature, the new file has none. Provide the signature file; every instance must have it                                                                                         |
| plugin file not found on any live host                         | At confirmation time the file was on no live instance (deleted or overwritten). Refresh the list and retry                                                                                                        |

## The signature shows "Unverified" {#signature}

- The host has no matching public key configured, or not the key the signature was made with. A single instance holding the file that did not verify makes it "Unverified", so also check that the public key configuration is the same on every instance.
- The executable or the manifest changed after signing, the display name in the manifest included. Run `pluginctl sign` again.
- When the manifest is invalid there is nothing to verify; fix the manifest first.
- Self-check before publishing with `pluginctl verify -pub <public key> <file>`; it catches the first two cases early.

When it shows "Unsigned" although you did put a signature file in place: some instance has no signature file, the signature files differ between instances, or the file is not in the format `pluginctl sign` writes.

## An instance shows "Load failed" {#load-failed}

"Load failed" means this instance has never loaded this bundle successfully. An instance that cannot load the new version after an upgrade does not show "Load failed": it keeps running the old version with the same status, carrying the "Outdated" marker. In both cases, expand the row to see the error:

| The error message contains                          | Meaning                                                                                                                                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| open binary: … no such file or directory            | The file is not in this instance's plugin directory. Copy the file to this instance                                                                                                      |
| sha256 mismatch                                     | The file on this instance is not the registered one. Copy the correct file to this instance                                                                                              |
| signature is required                               | This instance requires a signature and the registered bundle has none. Sign and republish through an upgrade                                                                             |
| signature not verified by any trusted key           | Verification fails; see the previous section                                                                                                                                             |
| registry does not match the binary                  | The process's self-reported manifest differs from the registry: the manifest file was not generated with this executable. Regenerate the manifest, sign, and publish under a new version |
| binary serves plugins … but its manifest declares … | The plugin names in the manifest differ from those registered with `Serve`                                                                                                               |
| plugin does not describe itself                     | `Serve` was called without `WithMeta`                                                                                                                                                    |
| self-reported manifest: …                           | The manifest in the program is invalid                                                                                                                                                   |
| … is already provided by bundle …                   | Another bundle on this instance already provides a plugin of the same name                                                                                                               |
| no handshake within 10s                             | The process did not complete its handshake within 10 seconds: startup too slow, or stuck before `Serve`                                                                                  |
| start: …                                            | The process cannot be started. Common cause: the executable's system or architecture does not match the machine                                                                          |
| process exited before handshake                     | The process exits right after starting: `Serve` was not called, or it returned an error. Look for the plugin's output in the host log                                                    |
| plugin speaks protocol …, host speaks …             | The plugin's runtime library does not match the platform's protocol version; rebuild from source matching the platform                                                                   |
| restart failed: …                                   | During a restart the new process failed to come up; the old process keeps serving. The reason follows the colon                                                                          |

After a load failure instances retry automatically, from 5 seconds doubling each time, capped at 5 minutes, so completing the files may take a few minutes to take effect. To retry immediately, change one limit under "Edit": the moment the registered revision changes, instances retry.

## An instance shows "Backing off" or "Quarantined" {#crash}

The process is crashing or failing to start repeatedly.

- Look for the plugin's output and panic stack in the host log.
- A process over its memory limit is killed and counted as a crash: check the memory in "Instances" and raise the memory limit if needed.
- When the process limit is exceeded (enforced only under cgroup isolation) the plugin cannot spawn further processes or threads: raise the process limit.
- 5 failures within one minute quarantines the bundle for 5 minutes, recovering automatically when the time is up. After fixing the cause, click "Restart" on the page, or "Disable" then "Enable", to clear the backoff and quarantine states immediately; a successful upgrade clears them too.
- "Starts" keeps growing while the status looks normal: the process keeps crashing and being restarted; look in the log here as well.

## Call timeout {#timeout}

- The channel group defaults to 2.5 seconds, the collector group to 60 seconds per page. Set a shorter timeout on the plugin's outbound requests.
- A process whose calls time out 3 times in a row is treated as hung and killed and restarted.
- When more time is genuinely needed, raise this bundle's call timeout in [Plugins](/system/plugin).
- A service that cannot reach the peer also shows up as timeouts: check the egress policy of the service's network.
- When the concurrent call limit is reached, new calls queue, and the waiting time counts against the caller's deadline: raise the concurrent call limit, or shorten the duration of a single call.

## Calls report unavailable {#unavailable}

The error message contains `plugin: unavailable` with the reason after it:

| The error message contains               | Meaning                                                                                                                                       |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| is backing off after a failure           | The process just failed and is backing off. The previous failure's reason is in parentheses                                                   |
| is quarantined after repeated failures   | The bundle is quarantined, see [An instance shows "Backing off" or "Quarantined"](#crash)                                                     |
| process limit … reached and none is idle | This host instance's plugin process limit is reached and all are busy. Raise `plugin.max_processes`, or set idle stop for rarely used bundles |
| exited right after start                 | The process exited right after the handshake; look in the log for the reason                                                                  |

When the error is `plugin: disabled`, the bundle is disabled; when it is `plugin: not found`, this instance has not loaded the plugin.

## Notifications not going out {#notify}

- Look at the message's failure reason in the [Delivery Logs](/notify/trace/delivery-log); it is the `error` the plugin reported in its response, or a call error classified by the platform.
- It landed in [Dead Letters](/notify/trace/dlq): the plugin reported the failure as non-retryable, or the response was not the agreed format, or the request or response exceeded the size cap. Confirm whether it is truly non-retryable, see [Notification channel plugins](plugin-notify.md#failure).
- The task is never processed: no notify service instance has the plugin runtime enabled and this plugin loaded, or the bundle is disabled. The task is put back repeatedly with no attempt counted; the notify service's log contains channel not ready on this instance.
- The plugin cannot be chosen when creating a channel: it is not registered under the notification channel group, or its bundle is disabled (the option carries " (disabled)").

## Collection failing or resources wrongly deleted {#cmdb}

- When a run fails, nothing enters reconciliation and existing resources are unaffected. Look at the failure reason in the sync source's runs.
- The result contains a resource type not declared in the manifest: the whole run fails. Add the type to the manifest's `models` and publish a new version.
- One malformed resource (empty or over-long external id, a relation missing fields, etc.) fails the whole run; the error message names the offending entry.
- Resources judged to have disappeared: the plugin returned only part of them. When you cannot collect everything, report an error instead of returning a partial result, see [Resource collector plugins](plugin-cmdb.md#rules).
- Attributes were not written: attribute keys must be field codes of the model; keys the model does not define are dropped.
- Errors returned the same cursor twice or did not finish within 10000 pages: the paging cursor is not advancing; check the plugin's paging logic.
- Error is not loaded on this instance: the instance executing the run has not loaded this plugin. Common causes: the files were not published to this instance, or the bundle is disabled.
- The error message for each validation check is in [Resource collector plugins](plugin-cmdb.md#validation).

## Cannot disable or delete {#blocked}

- A bundle still referenced by the business cannot be deleted: the error plugins still in use lists the referenced plugin names; change or delete the channels or sync sources using them first.
- An upgrade is refused: the new version drops a plugin still in use, see [Registration or upgrade refused](#register-rejected).
- "Restart" is greyed out: the bundle is disabled; enable it first.
- Disabling itself does not check references and can be done at any time.

## Nothing changes after an action {#delay}

Actions on the page take effect on each instance's next sync, one round every 10 seconds by default; the instance status can lag by at most one interval. An instance marked "Outdated" has not caught up.

- "Outdated" never disappears: the new registration fails to load on this instance; expand the row to see the error, see [An instance shows "Load failed"](#load-failed).
- The bundle is disabled: upgrades and limit changes load only after it is enabled again.
- The instance shows "Stale": its service has stopped or cannot reach the database; it executes no new actions, but its loaded plugins keep serving.
