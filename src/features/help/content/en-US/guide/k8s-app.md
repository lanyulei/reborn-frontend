# Helm applications

[Apps](/k8s/app) installs, upgrades, rolls back and uninstalls applications with Helm in the cluster. The page has two tabs:

- "Release": the applications already installed in the selected cluster and namespace.
- "Helm repositories": the chart repositories registered on the platform, shared by all clusters and unaffected by the cluster and namespace selection.

Opening the page needs the "Apps" page permission. The button permission of each action is below. Releases are read and written against the cluster as yourself, so you also need a sufficient data scope in the target namespace, see [Two layers of permissions](k8s-overview.md#permissions).

A few terms:

| Term    | Meaning                                                                            |
| ------- | ---------------------------------------------------------------------------------- |
| Chart   | The package of an application, with templates and default configuration            |
| values  | YAML used at install time to override the chart's default configuration            |
| Release | One installation of a chart in a namespace, with its own name and revision history |

## Prepare a Helm repository {#repo}

Before installing an application you need a usable repository. Managing repositories (create, edit, delete) needs the "Manage Helm repositories" permission; without it you can only view the repository list.

The repository list can be searched by keyword. Its columns are name (disabled repositories carry a "Disabled" tag), "Type" (HTTP or OCI), "URL", "Auth" and "Description". The "Auth" column shows the username used to access the repository, or "Anonymous" when no password is configured.

### Create a repository {#repo-create}

1. Switch to the "Helm repositories" tab and click "New repository".
2. Fill in the form below.
3. Click "Test connection". On success it shows "Connected", the number of charts read and the time taken; on failure it shows "Connection failed" and the reason. Testing does not save the repository.
4. Click "Save".

| Field                            | Description                                                                                                                                                                                                                                                                                                                             | Default         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| "Name"                           | Required, up to 64 characters, must not duplicate an existing repository, otherwise it says "Repository name already exists"                                                                                                                                                                                                            | None            |
| "Type"                           | "HTTP repository" or "OCI registry". Cannot be changed after saving                                                                                                                                                                                                                                                                     | HTTP repository |
| "URL"                            | Required, up to 512 characters. For an HTTP repository enter the repository root, which must serve `index.yaml`, for example `https://charts.example.com`; an OCI registry looks like `oci://registry.example.com/charts` — the registry plus the project path, with the chart name appended. No username, password or query in the URL | None            |
| "Username"                       | Fill in when the repository requires authentication, up to 128 characters. A password requires a username                                                                                                                                                                                                                               | None            |
| "Password / token"               | Fill in when the repository requires authentication. With a password configured, an HTTP repository must be https                                                                                                                                                                                                                       | None            |
| "CA certificate (PEM, optional)" | Fill in when the repository uses a self-signed certificate                                                                                                                                                                                                                                                                              | None            |
| "Skip TLS verification"          | Switch. Recommended only in test environments                                                                                                                                                                                                                                                                                           | Off             |
| "Enabled"                        | Switch. What turning it off does is in [Disable and delete repositories](#repo-delete)                                                                                                                                                                                                                                                  | On              |
| "Chart to test with"             | Only for OCI registries, optional, used only by "Test connection" and never saved. An OCI registry has no catalogue; enter a chart name and the platform lists its versions to verify the credential                                                                                                                                    | None            |
| "Description"                    | Optional, up to 255 characters                                                                                                                                                                                                                                                                                                          | None            |

### Edit a repository {#repo-edit}

Click "Edit" on the repository row; everything except "Type" can be changed.

- The password cannot be viewed after saving. An empty "Password / token" keeps the saved one, a new value replaces it; to drop the password, turn on "Clear the saved password".
- While keeping the saved password you cannot change the host name in the URL, otherwise saving is refused: a changed host requires entering the password again, so the old password is never sent to a new host.
- When someone else has changed the repository after you opened the dialog, saving shows "Modified by someone else. Refresh and try again" — refresh the list and edit again.

### Browse charts {#repo-charts}

Click "Charts" on the repository row to see the charts in it, each with its "Latest" version, "Versions" count and description. Any one of "Manage Helm repositories", "Install apps" or "Upgrade and roll back apps" is enough to browse; the repository must be enabled.

- HTTP repository: opening lists all charts, searchable by name. The platform caches the repository index for 5 minutes; the drawer shows when the index was fetched. When a fresh version does not show up here, click "Refresh index".
- OCI registry: there is no catalogue and no "Refresh index"; type a chart name in the search box to list its versions.

Limits:

| Item                    | Limit                                                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Charts returned at once | At most 2000. Beyond that it says "Too many results; narrow down with a keyword"                                                        |
| Versions per chart      | Only the latest 100 are returned; the "Versions" count and the "Version" dropdown when installing or upgrading are limited the same way |
| Repository index size   | `index.yaml` at most 48 MB                                                                                                              |
| Chart package size      | At most 20 MB                                                                                                                           |

### Disable and delete repositories {#repo-delete}

- Disable: edit the repository and turn off "Enabled". The repository carries a "Disabled" tag in the list, its charts can no longer be browsed, and it no longer appears in the "Repository" dropdown when installing or upgrading. Installed releases are unaffected; turning "Enabled" back on restores it.
- Delete: click "Delete" on the repository row and confirm. Deleting does not affect installed releases, but nothing can be installed or upgraded from this repository afterwards, and the saved password is cleared.

Creating, changing and deleting repositories is recorded in the operation audit.

## Install an application {#install}

Needs the "Install apps" permission.

1. On the "Release" tab pick the cluster and namespace, then click "Install app".
2. Confirm the "Namespace"; you can switch to a different one.
3. Fill in the "Release name": lowercase letters, digits, `-` and `.`, starting and ending with a letter or digit, up to 53 characters.
4. Pick the "Repository", then the chart. The dropdown lists only enabled repositories, each tagged HTTP or OCI:
   - HTTP repository: pick the chart from the dropdown.
   - OCI registry: type the chart name and click "List versions".
5. Pick the "Version". Each entry shows the app version after it; deprecated versions carry the word deprecated.
6. Fill in values. Enter only what you override; leave the rest empty to use the chart defaults. After picking a version, "Fill in default values" loads the chart defaults for you to edit, and "Clear" empties them.
7. Click "Preview". The platform asks the cluster for a dry run and shows the rendered "Manifest" — every resource this installation will create.
8. Check and click "Apply"; click "Back to edit" to keep editing.

When an installation takes long, it says "The operation is still running; check the status in the list shortly". The list keeps refreshing until the operation finishes.

A few notes:

- Prerequisites: at least the "Developer" level in the target namespace, and permission for every kind of resource the chart will create. Charts containing cluster-scoped resources (custom resource definitions, cluster roles, …) need the "Cluster admin" level, otherwise preview or submit shows "Permission denied (the cluster rejected the operation)".
- The target namespace must already exist; installing does not create a namespace.
- Release names must be unique within a namespace.
- values must be a valid YAML key-value structure, at most 512 KB.
- Only charts of the application type can be installed; library charts cannot. A chart's dependencies must already be packaged inside it — the platform downloads nothing extra.
- At most 4 installs, upgrades, rollbacks or uninstalls run at the same time on one cluster; retry later beyond that.
- Install, upgrade, rollback and uninstall are all recorded in the operation audit; password-like values in values are masked there.
- After submitting, the platform waits about 20 seconds; if the operation is still running then, it shows the message above and continues in the background. One operation (chart hooks included) has a total limit of 5 minutes and counts as failed beyond it. Upgrade, rollback and uninstall behave the same.
- The preview is only a dry run; it creates nothing in the cluster and has a 1-minute limit. Secret content in the manifest is masked.

## View releases {#release}

The "Release" list has columns for name, namespace, status, chart (name and version), "App version", "Revision" and "Updated". It can be searched by name. "Revision" counts the changes of this release — one per install, upgrade or rollback — and is unrelated to the chart version.

When the namespace picker is on "All namespaces" but you have permission for only some of them, the list shows "You only have access to some namespaces. Showing: …" above it and lists only the releases in those namespaces.

"Status" shows the Helm status value directly:

| Status                                                   | Meaning                                                |
| -------------------------------------------------------- | ------------------------------------------------------ |
| `deployed`                                               | The current version is deployed successfully           |
| `failed`                                                 | The last install, upgrade or rollback failed           |
| `pending-install`, `pending-upgrade`, `pending-rollback` | The matching operation is in progress                  |
| `uninstalling`                                           | Being uninstalled                                      |
| `superseded`                                             | Replaced by a newer version; appears only in "History" |
| `uninstalled`                                            | Uninstalled, with the record kept                      |

How the status moves:

| Operation | In-progress state  | On success                                                      | On failure                |
| --------- | ------------------ | --------------------------------------------------------------- | ------------------------- |
| Install   | `pending-install`  | `deployed`, revision 1                                          | `failed`                  |
| Upgrade   | `pending-upgrade`  | The new version is `deployed`; the old one becomes `superseded` | `failed`                  |
| Rollback  | `pending-rollback` | A new revision is `deployed`; the old one becomes `superseded`  | `failed`                  |
| Uninstall | `uninstalling`     | The release and its history disappear                           | Fix the error, then retry |

While a release is in an in-progress state the list refreshes every 4 seconds; after 2 minutes without an end it drops to every 30 seconds. Refreshing pauses while the page is in the background and catches up once when it returns; you can also click the refresh icon at the top right of the table.

Click a name or "View" to open the detail drawer, with four tabs:

- "Overview": status, revision, chart, app version, updated time, description, "Resources" (kind, name, namespace), and the NOTES text shipped with the chart. Click a resource name to open that resource's detail drawer directly, with its events, logs and YAML inside.
- "values": the release's custom values. Without any it says "This release has no custom values".
- "Manifest": all resources rendered from the current version. Secret content in it is masked.
- "History": the install, upgrade and rollback records, each with revision, status, chart, updated time and description; the last 10 revisions are kept.

> [!NOTE]
> Release information is stored in a Secret in the cluster; with only the "Read-only" level in the namespace you cannot see releases.

## Upgrade {#upgrade}

Needs the "Upgrade and roll back apps" permission.

1. Open the release detail and click "Upgrade" at the top of the drawer.
2. The namespace and release name cannot be changed. Pick the "Repository" and the "Version" to upgrade to. A release does not remember which repository it came from, so the repository is chosen every time. Once chosen, if that repository has the current version of the current chart, "Version" selects it automatically — when only values change you need not pick again. The chart field comes pre-filled with the current chart but can still be changed; changing it replaces this application with another one, which you normally should not do. For an OCI registry, click "List versions" before the versions appear.
3. Edit values. The dialog opens with the currently effective values filled in; edit on top of them. If they get messy, click "Current values" to fill them in again.
4. Click "Preview" and read the two diffs:
   - "Values diff": how the values being submitted differ from the current values.
   - "Manifest diff": what the rendered resources would change compared with what is in the cluster.
5. Check and click "Apply".

> [!WARNING]
> On upgrade, values are replaced as a whole, not merged. Filling in only the few items you change without the original values loses the previous custom configuration. Edit on top of the current values already filled in; do not clear them and enter only the changes.

Password-like values in values display as `******`: values whose key name contains words such as password, passwd, secret, token, authorization, apikey, credential, privatekey or accesskey, plus the `value` of environment-variable entries whose name contains one of them. Leave as is to keep the current value; type a new one to change it. The "values" tab and the "Values diff" of the preview show the masked content as well.

> [!NOTE]
> `******` may only stay where it already is. Moving it to a field that has no value now (including when installing a new release) is refused; the error names the field — enter the real value.

When both diffs in the preview show "No changes compared with the current object", this upgrade changes nothing; it can still be submitted, and submitting merely adds a revision.

## Roll back {#rollback}

Needs the "Upgrade and roll back apps" permission.

1. Open the release detail and switch to "History".
2. On the row of the version to return to, click "Roll back to this revision" and confirm. The row of the current version has no such action. Production clusters ask you to type the `namespace/Release name`.

Rolling back restores the resources in the cluster to that version's manifest and creates a new revision, rather than deleting the versions after it. values return to that version's values as well. There is no preview step for rollback; it runs directly after confirmation.

## Uninstall {#uninstall}

Needs the "Uninstall apps" permission. Click "Uninstall" on the row in the "Release" list and confirm. Production clusters ask you to type the `namespace/Release name`.

> [!WARNING]
> Uninstalling deletes every resource the release created along with its history. This cannot be undone.

## FAQ {#faq}

### The release list is empty although apps are installed in the cluster {#faq-empty}

First confirm the right cluster and namespace are selected. Then confirm your level in this namespace is above "Read-only": releases are stored in Secrets, which the read-only level cannot read.

### The chart dropdown is empty after picking a repository {#faq-no-chart}

An OCI registry has no catalogue — type the chart name and click "List versions". For an empty HTTP repository, open "Charts" on the "Helm repositories" tab, click "Refresh index", and confirm the repository is reachable with "Test connection".

### The release status stays in progress for a long time {#faq-pending}

Install, upgrade, rollback and uninstall can all take a while; the list refreshes meanwhile. One operation has a limit of 5 minutes; normally it turns into `deployed` or `failed` by then.

Still stuck in `pending-install`, `pending-upgrade` or `pending-rollback` after more than 5 minutes usually means the operation was interrupted (for example the platform restarted during it) and Helm's status never updated. You can:

1. Open "History" in the detail, read the status and note of the latest record, and see which operation is stuck.
2. When an earlier, healthy version exists in the history, try "Roll back to this revision" on its row; a successful rollback restores the status.
3. When the very first install is stuck with nothing to roll back to, "Uninstall" and install again.
4. When none of that works, ask the cluster's administrator to handle it with the `helm` command line.

When the status is `failed`, read the note in "History" first as well, fix the values or the chart version, and upgrade once more.

### After an action it says "Submitted for approval" {#faq-approval}

Changes on this cluster require approval: install, upgrade, rollback and uninstall each create a change order first, see [Change approval](k8s-governance.md#approval).
