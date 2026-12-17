# Clusters, nodes and namespaces

This page covers how to connect Kubernetes clusters to the platform and the day-to-day management of nodes and namespaces. All three pages need the "Clusters" page permission; each action button has its own button permission. For the menu structure and the two permission layers see [Container platform overview](k8s-overview.md).

## Clusters {#list}

[Clusters](/k8s/cluster) lists every cluster registered on the platform. This page manages the registration in the platform and is not limited by data scope: with the "Clusters" page permission you see all clusters.

Above the table you can filter by keyword (name / display name), "Environment" and "Status". The page refreshes the status automatically every 15 seconds.

| Column        | Description                                                                                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Name"        | Cluster name, with display name and description below; disabled clusters carry a "Disabled" tag                                                             |
| "Environment" | The environment label entered when the cluster was added; production environments are shown in red                                                          |
| "Status"      | "Online", "Unreachable" or "Unknown"; hover to see the failure reason when there is one                                                                     |
| "Access mode" | "Direct", or the Agent location ("In cluster" or "Relay host") and version; hovering shows when the Agent was last seen, or "The Agent has never connected" |
| "Version"     | The Kubernetes version of the cluster                                                                                                                       |
| "Nodes"       | Ready / total                                                                                                                                               |
| "Scope sync"  | Progress of syncing the data scope into the cluster: "Synced", "Syncing" or "Error"; hover to see the reason on error                                       |
| "Last probe"  | How long ago the platform last checked connectivity                                                                                                         |

Actions above the table and on each row:

| Action                  | Button permission           | Description                                                                                                     |
| ----------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------- |
| "Add cluster"           | Add cluster                 | See [Connect a cluster](#connect)                                                                               |
| "Self-service settings" | Edit cluster                | Opens the entries for namespace and permission requests, see [Self-service requests](k8s-governance.md#request) |
| "Test connection"       | Add cluster or Edit cluster | Checks the connectivity of this row's cluster immediately, see below                                            |
| "Edit"                  | Edit cluster                | See [Edit and remove clusters](#edit)                                                                           |
| "Terminal"              | Cluster terminal            | Opens a terminal with `kubectl` for this cluster, see [Cluster terminal](#terminal)                             |
| "Install command"       | Install / revoke Agent      | Under "More"; appears only on Agent-mode clusters, see [Agent tunnel](#connect-agent)                           |
| "Revoke"                | Install / revoke Agent      | Under "More"; appears only on clusters an Agent token has been issued for                                       |
| "Remove"                | Remove cluster              | Under "More", see [Edit and remove clusters](#edit)                                                             |

Each row shows "Test connection", "Terminal" and "Edit" directly in the action column; the rest sit under "More", which expands on hover.

"Test connection" checks the saved configuration over the cluster's real access path (direct or Agent tunnel) once, immediately: the dialog shows the cluster version, the time taken and the self-check items, judged the same way as "Test connection" in [Connect a cluster](#connect) — but it opens no new connection and uses the path the platform itself uses, so it works for both access modes.

### How the cluster status changes {#status}

The platform checks the connectivity of every enabled cluster on a schedule (every 30 seconds by default; deployers can change it). A newly added or just-edited cluster gets one check within a few seconds.

| Previous state | What happened                                                     | New state     |
| -------------- | ----------------------------------------------------------------- | ------------- |
| "Unknown"      | The first check connects and the onboarding self-check passes     | "Online"      |
| "Unknown"      | The first check fails to connect, or one self-check item fails    | "Unreachable" |
| "Online"       | 3 checks fail in a row (an occasional failure does not change it) | "Unreachable" |
| "Unreachable"  | One check succeeds                                                | "Online"      |

The onboarding self-check verifies two things: the cluster version is at least 1.32, and the connecting credential has cluster-administrator capabilities (can act as other users, can create and delete roles and role bindings, and the cluster has the built-in `view`, `edit` and `admin` roles). When it fails, the failure reason starts with `self-check failed` and lists the failed items.

When a cluster goes from online to unreachable, and when it comes back online, one notification is sent each time, see [Event notifications](#event-notify). No notification is sent when the very first check succeeds.

## Connect a cluster {#connect}

Connecting needs the "Add cluster" permission. The platform supports two access modes, which cannot be changed after creation:

- "Direct": the platform accesses the cluster's API server itself. Fits when the platform can reach the API server.
- "Agent tunnel": an Agent is installed on the cluster side and connects back to the platform, so the cluster needs no inbound port. Fits when the platform cannot reach the cluster.

Both modes place the same requirements on the cluster:

- Kubernetes version at least 1.32.
- The connecting credential (the token or certificate entered for Direct, or the service account or kubeconfig the Agent uses) must have cluster-administrator permission. The platform uses it to access the cluster as each user and to sync data scopes into cluster authorizations.

### Basic info {#connect-basic}

Click "Add cluster" in the cluster list and fill in the "Basic info" first:

| Field          | Required | Description                                                                                                                                                                                                                                                                             |
| -------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Name"         | Yes      | Lowercase letters, digits and hyphens only; must start and end with a letter or digit; up to 63 characters. Unique across the platform; a duplicate shows "The cluster name is already taken". Cannot be changed after creation; it is also the value of the `cluster` label in metrics |
| "Display name" | No       | Up to 64 characters. When set, cluster pickers everywhere show "Display name (Name)"                                                                                                                                                                                                    |
| "Environment"  | No       | Lowercase letters, digits, underscores and hyphens only; up to 32 characters. The dropdown offers `prod`, `staging`, `test`, `dev` and values already used by other clusters, and you can type a new one. Cluster pickers group by it                                                   |
| "Description"  | No       | Up to 255 characters                                                                                                                                                                                                                                                                    |

An "Environment" of `prod`, `production`, `prd` or `live` counts as production, see [Protection for production environments](k8s-overview.md#prod).

Then choose the "Access mode" under "Connection" — "Direct" by default — and fill in the matching section below.

### Direct {#connect-direct}

| Field                               | Required | Description                                                                                                                                                 |
| ----------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "API server URL"                    | Yes      | Must start with `https://`, up to 512 characters. No username or password in the URL, nothing after `?`, and no local address (`localhost`, `127.0.0.1`, …) |
| "Proxy URL"                         | No       | Fill in when the platform must reach the API server through an HTTP(S) proxy; starts with `http://` or `https://`, up to 512 characters                     |
| "CA certificate"                    | No       | PEM format, may contain several certificates. Leave empty to use the system root certificates                                                               |
| "Authentication"                    | Yes      | "Token" or "Client certificate", one of the two; "Token" by default                                                                                         |
| "Token"                             | Yes      | Filled in when authentication is "Token"; no spaces or line breaks                                                                                          |
| "Client certificate" / "Client key" | Yes      | Filled in when authentication is "Client certificate"; PEM format, both must be filled in together and must match                                           |

Steps:

1. Fill in the fields above. With a kubeconfig at hand, click "Paste kubeconfig", paste the content and click "Parse and fill in"; the form fills itself in. When the kubeconfig has several contexts, pick the "Context". The pasted content is only parsed and is never stored.
2. Click "Test connection". On success it shows "Connected", the cluster version and the time taken; on failure it shows "Connection or self-check failed", the reason, and whether each self-check item passed ("Pass" / "Fail").
3. Save. Saving does not require testing first, but a cluster that failed the self-check shows as "Unreachable" after being added.

Only kubeconfigs that carry the credentials directly in the file work with "Paste kubeconfig". The following are rejected:

- Those that fetch credentials by running an external command or an auth plugin (common in kubeconfigs issued by cloud vendors). Use Agent mode instead.
- Those where the certificate or token is a file path rather than the content. Export an embedded copy with `kubectl config view --raw --flatten` first and paste that.
- Those that disable certificate verification (`insecure-skip-tls-verify`) or use username and password.

> [!NOTE]
> The credential needs cluster-administrator permission and cannot be viewed after saving. When editing a cluster, an empty credential keeps the saved one and a filled-in value replaces it; but after changing the "API server URL", "Proxy URL" or "CA certificate" you must enter the credential again — the same applies to testing the connection.

### Agent tunnel {#connect-agent}

Before you start, confirm:

- The platform has the entry address the Agent connects back to; otherwise generating the install command shows "The Agent tunnel address is not configured; the install command cannot be generated", see [FAQ](#faq-agent-endpoint).
- You have the "Install / revoke Agent" permission. Without it you can save the cluster but get no install command.
- "In cluster" mode: you can run `kubectl apply` against the target cluster and may create cluster-scoped authorizations; the cluster can reach the platform on its own. The manifest creates the namespace `reborn-system`, deploys `reborn-agent` in it, and binds `cluster-admin` to its service account.
- "Relay host" mode: prepare a machine with Docker installed that reaches both the cluster API server and the platform, plus a cluster-administrator kubeconfig for this cluster.

Steps:

1. Choose the "Agent location", "In cluster" by default:
   - "In cluster": the Agent runs as a workload inside the target cluster.
   - "Relay host": the Agent runs on a machine that reaches both the cluster API server and the platform. Pick this when the cluster has no outbound access.
2. Save. With the "Install / revoke Agent" permission, the install command pops up automatically after saving.
3. Follow the instructions at the top of the dialog:
   - In cluster: save the manifest to a file and run `kubectl apply -f <file>` against the target cluster.
   - Relay host: place the kubeconfig at the path named in the comment at the top of the command (permissions 0600), then run the command from the dialog on the relay host.
4. Return to the cluster list and wait for the "Status" to become "Online". The "Access mode" column then shows the Agent version; hover to see when it was last seen. A steady "The Agent has never connected" means the Agent has not reached the platform.

The install command contains a one-time registration token valid for 24 hours; the dialog states the expiry. After it expires or is used, generate a new one. The dialog can only be closed with the "Close" button, and the same command cannot be viewed again afterwards. The command itself is the equivalent of the connecting credential — do not post it in a chat group or commit it to a repository.

Later, under "More" on the row, you can:

- "Install command": generate a new install command, to reinstall or add another Agent (for example a standby relay). Connected Agents are unaffected; a previously generated but unused command is voided immediately. When an Agent is already connected, this action asks for confirmation first.
- "Revoke": revoke all Agent tokens of this cluster. Connected Agents disconnect at once and the cluster becomes unreachable; installing an Agent again restores it.

A cluster keeps at most 2 Agents at the same time (for example the primary and standby relay hosts). Installing a third replaces and disconnects the earliest one.

### Monitoring, events and advanced settings {#connect-advanced}

The add and edit forms also have these optional fields — the first two under "Monitoring & events", the rest under "Advanced" (the three items under "Cluster terminal" are in [Image and platform address](#terminal-settings)):

| Field                        | Default | Description                                                                                                                                                                                                                                                          |
| ---------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Monitoring datasource"      | None    | Only after selecting an enabled monitoring datasource does the "Metrics" tab of the resource detail show metrics. The datasource must carry kube-state-metrics, cAdvisor and node-exporter metrics, with the `cluster` label equal to this cluster's name            |
| "Event notification reasons" | Empty   | Warning events with these reasons raise notifications, at most 50 of them. Leave empty to use the default list, see [Event notifications](#event-notify)                                                                                                             |
| "Approval ticket template"   | None    | Once a template is selected, writes on this cluster first raise a ticket for approval, see [Change approval](k8s-governance.md#approval)                                                                                                                             |
| "Disable terminal"           | Off     | When on, nobody can use the web terminal or the cluster terminal on this cluster; opening one shows "The terminal is disabled for this cluster"                                                                                                                      |
| "Enabled"                    | On      | When off, the platform disconnects from this cluster: it disappears from the cluster pickers, is no longer probed, its events and inspections are no longer collected, and kubeconfigs already issued can no longer reach it. Turning it back on restores everything |

### Event notifications {#event-notify}

The platform turns Warning events with the configured reasons in the cluster into notifications.

- "Event notification reasons" can be picked from the dropdown or typed in. A reason starts with a letter, consists of letters and digits only, and is at most 64 characters, written the same way as the Reason of a Kubernetes event, for example `FailedScheduling`.
- Leave empty to use the default list: `NodeNotReady`, `OOMKilling`, `OOMKilled`, `FailedScheduling`, `Failed`, `ErrImagePull`, `ImagePullBackOff`, `FailedMount`, `FailedAttachVolume`, `BackOff`.
- Only fresh events are notified (within 10 minutes); at most one notification per object and reason within 30 minutes.
- This only decides which events raise notifications, not who receives them. Recipients and channels are decided by the routes and subscriptions in Notifications, see [Notifications overview](notify-overview.md).

A cluster becoming unreachable, coming back online, and every completed inspection also each raise one notification, delivered by the same routes and subscriptions. The event types needed when configuring routes are in [Built-in event types](notify-overview.md#event-types).

Warning events not listed as notification reasons raise no notification but are still collected and can be found on the [Events](/k8s/event) page.

## Edit and remove clusters {#edit}

- "Edit" needs the "Edit cluster" permission. The "Name" and "Access mode" cannot be changed; every other field can. When someone else has changed the cluster after you opened the form, saving shows "Modified by someone else. Refresh and try again" — refresh the list and edit again.
- "Remove" needs the "Remove cluster" permission and a confirmation dialog. Removing deletes only the registration, authorizations and Agent tokens on the platform side; nothing inside the cluster is touched and audit records are kept. After an Agent-mode cluster is removed, the Agent keeps running in the cluster — clean it up yourself.

To stop using a cluster for a while, edit it and turn off "Enabled" instead of removing it.

## Cluster terminal {#terminal}

The cluster terminal is a command line with `kubectl` and `helm` for operating on the whole cluster, with no kubeconfig needed on your own machine. It differs from the [Web terminal](k8s-workload.md#terminal) on a Pod: the web terminal enters one of your business containers, while the cluster terminal enters a tool container the platform creates on the fly.

Prerequisites:

- The "Cluster terminal" button permission, plus a data scope on this cluster. This permission is not granted along with the others; it must be ticked separately in the role.
- The cluster is online, enabled, and does not have "Disable terminal" on. Otherwise "Terminal" is grey; hover to see the reason.
- The platform has a platform address the cluster can reach, see [Image and platform address](#terminal-settings).

### Opening and using {#terminal-use}

1. Click "Terminal" on the cluster in [Clusters](/k8s/cluster); the terminal panel opens at the bottom of the page.
2. The panel shows the startup progress in turn: "Creating the tool pod…", "Pulling the image and starting the container…", "Writing credentials and connecting…". When the image is already on a node this usually takes seconds; the first time the image has to be pulled and it is slower.
3. Once the prompt appears you can run commands, for example `kubectl get nodes`. `k` is an alias for `kubectl`, and commands support Tab completion.

A few things to know while using it:

- Permissions match what you have on the pages. Commands in the terminal access the cluster as you: what you can see and change is exactly your data scope, and operations you lack permission for are refused by the cluster (Forbidden).
- When the cluster has [change approval](k8s-governance.md#approval) on, the terminal is read-only — writes are refused; submit the change on a page instead.
- Commands are recorded in the audit log. Writes made through the terminal appear in [Changes](k8s-governance.md#audit-change); the session itself and its output recording appear in [Terminal sessions](k8s-governance.md#session), with type "Cluster terminal".
- Session rules match the web terminal: it ends after 15 minutes idle or 8 hours in total; after a network drop it resumes automatically within 60 seconds; at most 5 terminal sessions per person at the same time; switching pages or collapsing the panel does not disconnect it.
- The terminal is disposable. After you close the tab, run `exit`, or the session ends, the tool pod is deleted at once, nothing inside it is kept (command history included), and the access credential becomes invalid at the same time. Copy out anything you need to keep.

The tool pod is created in the cluster's `reborn-system` namespace with a name starting with `reborn-shell-`. It runs as a non-root user, with a read-only root filesystem and no service account mounted; only the home directory and `/tmp` are writable (memory-backed volumes of 64 MiB and 16 MiB), with a resource cap of 1 CPU core and 512 MiB of memory.

### Image and platform address {#terminal-settings}

The cluster terminal needs two things: a tool image, and a platform address reachable from inside the cluster (the `kubectl` in the terminal reaches the cluster through the platform, which checks identity, applies the data scope and records the audit there). Both can be set per cluster under the "Cluster terminal" section of the "Edit cluster" form; left empty, the platform-wide configuration applies:

| Field               | When empty                                                                   | Description                                                                                                                                                                                 |
| ------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Tool image"        | The platform-configured `k8s.shell.image`, or the officially published image | When the cluster cannot reach the public registry, mirror the tool image to an internal registry and enter that address here                                                                |
| "Image pull secret" | Not used                                                                     | Fill in when the registry requires login: the name of a registry-type (`kubernetes.io/dockerconfigjson`) Secret in the `reborn-system` namespace, created beforehand                        |
| "Platform address"  | The platform-configured `k8s.kubeconfig.server_url`                          | Fill in when this cluster reaches the platform through a dedicated internal address, for example `https://ops.internal.example.com`. An http or https address, without credentials or query |

> [!WARNING]
> When the platform address is http, the terminal's access credential travels in clear text between the tool pod and the platform. The credential is valid only for that one session, but https is still recommended in production.

For a cluster that can reach only the internal network, prepare as follows:

1. Pull the tool image on a machine with public access and push it to the internal registry (you can also build it yourself with `deploy/scripts/build-images.sh --only k8s-shell -p <internal-registry-prefix> --push`).
2. When the registry requires login, create a registry Secret in the target cluster's `reborn-system` namespace. Create the namespace first if it does not exist yet.
3. Edit the cluster and fill in "Tool image" and "Image pull secret" under "Cluster terminal". When all clusters share one internal registry, the deployer can instead configure `k8s.shell.image` once.
4. Confirm that pods in the cluster can reach the "Platform address". When the platform uses a certificate signed by an internal CA, the deployer also needs to configure `k8s.kubeconfig.ca_cert`.

The configuration keys are described in [Configuration reference](../ops/configuration.md).

> [!NOTE]
> You can also use a self-made image with tools added or removed. The platform only requires the image to contain `sh` and `kubectl` and to run as a non-root user (UID 65532) with a read-only root filesystem. When the platform address is http, the image must also contain `reborn-kube-relay`, which ships with the official image (source in `docker/k8s-shell/relay` of the deployment directory); with an https address it is not needed.

### When it does not open {#terminal-errors}

| Message in the panel                                    | Cause and fix                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The cluster terminal has no platform address yet"      | Neither the cluster nor the platform has a platform address configured. Fill in "Platform address" under "Edit cluster → Cluster terminal", or ask the deployer to configure `k8s.kubeconfig.server_url`                                                                                                                                                                                                                                  |
| "The tool image could not be pulled"                    | The node cannot pull the tool image: wrong image address, the cluster cannot reach that registry, or the registry requires login. Put the image in a registry the cluster can reach as in the previous section, and fill in "Tool image" and "Image pull secret"                                                                                                                                                                          |
| "The tool pod failed to start"                          | The pod was not scheduled or did not start, commonly from insufficient node resources, or a resource quota or admission policy on the `reborn-system` namespace blocking it. The message carries the reason returned by the cluster. When the message mentions `reborn-kube-relay`, the self-made image lacks that program while the platform address is http: use the official image, add it to the image, or switch to an https address |
| "The platform is not reachable from inside the cluster" | The `kubectl` in the tool container cannot reach the platform address: the address does not resolve or is unreachable inside the cluster, a network policy blocks it, or the platform certificate is not trusted. Switch to an address the cluster can reach; a private CA certificate needs separate configuration                                                                                                                       |
| "The terminal is disabled for this cluster"             | The cluster has "Disable terminal" on                                                                                                                                                                                                                                                                                                                                                                                                     |
| "Too many concurrent log streams or terminal sessions"  | You already have 5 terminal sessions open; close some first                                                                                                                                                                                                                                                                                                                                                                               |

## Nodes {#node}

[Nodes](/k8s/node) lists the nodes of the selected cluster. Click a node name to open the detail, with the tabs "Status", "Resource usage", "Pods", "Metadata", "Events" and "Metrics". When the CMDB has a host with the same internal IP, "Status" also shows a "Matching host (CMDB)". Clusters and nodes themselves can also be registered into the CMDB: create a sync source with the provider "Container platform", see [Container platform sync source](cmdb-sync.md#container). The "Log history" at the top of the "Status" tab jumps to log search with the cluster and the node name (as the host); when it is shown is in [Entries on other pages](telemetry-overview.md#entries).

Nodes cannot be created or deleted on the platform; the row actions are:

| Action            | Button permission             | Description                                                                 |
| ----------------- | ----------------------------- | --------------------------------------------------------------------------- |
| "Cordon"          | Cordon / uncordon node        | New pods are no longer scheduled to this node; existing ones are unaffected |
| "Uncordon"        | Cordon / uncordon node        | Accept scheduling again                                                     |
| "Labels & taints" | Edit node (labels and taints) | Edit the node's labels and taints; submit after a preview and diff          |
| "Edit YAML"       | Edit node (labels and taints) | Edit the node's YAML directly, see [Edit YAML](k8s-workload.md#yaml)        |
| "Drain"           | Drain node                    | Cordons first, then evicts the pods on the node one by one                  |

The three taint effects: NoSchedule schedules no new pods; PreferNoSchedule avoids scheduling when possible; NoExecute also evicts existing pods that do not tolerate it.

Write operations on nodes are decided by the cluster against the data scope and need the "Cluster admin" level, see [What each level allows](k8s-overview.md#levels).

### Edit labels and taints {#node-meta}

1. Click "Labels & taints" on the node row. The drawer lists the node's current "Labels" and "Taints".
2. Add, change or remove labels: one key and one value per row; click "Add" for another row.
3. Add, change or remove taints: fill in key and value per row and pick the effect; a new row defaults to NoSchedule.
4. Click "Preview". The platform asks the cluster to validate and shows the before / after diff; with no changes it says "No changes compared with the current object".
5. Check and click "Apply"; click "Back to edit" to keep editing.

Entry rules:

| Item               | Rule                                                                                                                              |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Key                | `[prefix/]name`; the name is up to 63 characters of letters, digits, `-`, `_` and `.`, starting and ending with a letter or digit |
| Value              | May be empty; up to 63 characters, same character rules as above                                                                  |
| Label keys         | Must be unique                                                                                                                    |
| Taint key + effect | The same key with the same effect may appear only once; a duplicate shows "Duplicate names: …"                                    |

> [!WARNING]
> Adding a NoExecute taint immediately evicts pods on the node that do not tolerate it. Labels starting with `kubernetes.io/` are mostly maintained by the cluster itself; do not edit or remove them carelessly.

When it says "The object was modified by someone else. Reload before editing again", click "Reload" and fill it in again.

### Drain a node {#drain}

1. Click "Drain" under "More" on the node row.
2. Tick the two options as needed:
   - "Evict Pods using emptyDir (their data will be lost)"
   - "Evict Pods not managed by a controller (they will not be recreated)"
3. Review the preview. Each pod's "Action" is "Evict", "Skip" or "Blocks drain", with the reason in the "Detail" column. As long as one pod blocks draining, it says "Cannot drain with the current options: some Pods block draining. Adjust the options" and the options must change.
4. Click "Start draining" and confirm; the dialog states how many pods will be evicted. Progress is shown per pod: "Evicted", "Retrying" or "Failed". When all finish it says "Drain completed".

The preview judges each pod by these rules:

| Pod                                                         | Action                                                                   |
| ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| Static pods, those managed by a DaemonSet, terminating ones | "Skip"                                                                   |
| Already finished                                            | "Evict"                                                                  |
| Not managed by a controller                                 | "Blocks drain" without the second option; "Evict" with it, not recreated |
| Using emptyDir                                              | "Blocks drain" without the first option; "Evict" with it, data lost      |
| The rest                                                    | "Evict", recreated by the controller on another node                     |

Eviction respects PodDisruptionBudgets: when evicting a pod would break its budget, the pod shows "Retrying" and is retried every few seconds until the budget allows it.

> [!WARNING]
> The dialog cannot be closed while draining. Refreshing or leaving the page then, or a connection drop, stops the drain: already evicted pods are unaffected, the rest are no longer evicted, and the node stays cordoned. On a connection drop the progress is unknown; after confirming the node's state you can drain again.

After draining, the node stays cordoned; remember to "Uncordon" when maintenance is done.

On a cluster that requires approval, confirming "Start draining" does not drain immediately — a change order is created and the system executes it once approved, see [Change approval](k8s-governance.md#approval).

## Namespaces {#namespace}

[Namespaces](/k8s/namespaces) lists the namespaces you can see in the selected cluster. The "Quota usage" column shows the two tightest quotas; hover to see all of them. Click a name to open the detail, with the tabs "Overview", "Pods", "Quota", "Metadata" and "Events". The "Log history" at the top of the "Pods" tab jumps to log search with the cluster and namespace; when it is shown is in [Entries on other pages](telemetry-overview.md#entries).

### Create a namespace {#namespace-create}

Needs the "Create namespace" permission and the "Cluster admin" level on this cluster.

1. Click "New" and fill in the "Name" in the "Create namespace" drawer: lowercase letters, digits and hyphens only, must start and end with a letter or digit, up to 63 characters.
2. Optionally fill in the "Resource quota (optional)": total CPU requests, total memory requests, total CPU limits, total memory limits, Pod count. It caps the total resources of all pods in the namespace; empty fields are not limited.
3. Optionally fill in the "Container defaults (optional)": default CPU request, default memory request, default CPU limit, default memory limit. Containers that declare no resources use these values.
4. Click "Preview". The page generates the YAML from what you entered and opens it for direct editing.
5. In the YAML drawer click "Preview" again; once everything passes, click "Apply".

Quantities are written the Kubernetes way, for example `500m`, `2`, `512Mi`, `4Gi`.

When a quota or defaults are filled in, the generated YAML contains the matching ResourceQuota and LimitRange objects alongside the namespace, and all are submitted together.

> [!NOTE]
> After a CPU or memory quota is set, pods in this namespace that declare no matching request or limit are refused by the cluster. Filling in the "Container defaults (optional)" at the same time is recommended, so containers without declarations pick up the defaults automatically.

Users without the create permission can click "Request namespace" when the administrator has opened the request entry, see [Request a namespace](k8s-governance.md#request-namespace).

### Quotas and deletion {#namespace-quota}

Actions on a namespace row:

| Action      | Button permission | Description                                                                                                   |
| ----------- | ----------------- | ------------------------------------------------------------------------------------------------------------- |
| "Quota"     | Edit namespace    | Edit the resource quota and container defaults in a form                                                      |
| "Edit YAML" | Edit namespace    | Edit the namespace's YAML directly, for example labels and annotations, see [Edit YAML](k8s-workload.md#yaml) |
| "Delete"    | Delete namespace  | Deletes the namespace and everything in it                                                                    |

After selecting several rows you can also "Bulk delete", which likewise needs the "Delete namespace" permission. All of these require the "Cluster admin" level.

Steps to change a quota:

1. Click "Quota" on the namespace row. The drawer holds the two field groups "Resource quota" and "Container defaults", pre-filled with the current values.
2. Change the values; clearing a field stops limiting it.
3. Click "Preview" to see the diff that will be submitted.
4. Click "Apply".

A few notes:

- Clearing every field of a quota object makes the drawer say it will be deleted on submit, and submitting asks once more: "Remove quota / limit range?". After deletion, pods are no longer constrained by it.
- What is edited here is the quota object and limit range named `default`; without a `default`, the first existing one is used, and with none at all a `default` is created. When the namespace has other quota objects, the drawer notes "This namespace has other quota objects not edited here: …"; edit those in the [Resource Browser](/k8s/resource).
- On a cluster that requires approval, only one change can be submitted at a time: save the addition or edit first, and submit the removal after that change has been executed.
- Changing a quota does not affect already running pods; it constrains only those created later.

> [!WARNING]
> Deleting a namespace deletes all resources inside it as well. This cannot be undone.

## FAQ {#faq}

### The cluster shows as unreachable {#faq-unreachable}

Hover over the status, or open any resource page and read the failure reason in the "Cluster unreachable" notice.

- Direct: check the network and proxy from the platform to the API server, and whether the credential or certificate has expired. You can edit the cluster, re-enter the credential and click "Test connection".
- Agent tunnel: hover over the "Access mode" column to see when the Agent was last seen. When the Agent is offline, check whether it is still running and can reach the platform; after its token has been revoked it must be installed again.
- The failure reason starts with `self-check failed`: the cluster is reachable but failed the onboarding self-check. Fix the listed items — usually the cluster version is below 1.32, or the credential is not cluster-administrator.

Once fixed, no manual action is needed: the next successful check flips the status back to "Online".

### Saving says "The cluster name is already taken" {#faq-name-exists}

Cluster names are unique across the platform. Use a different name, or first remove the cluster occupying this one.

### Saving says "The encryption master key is not configured; cluster credentials cannot be saved" {#faq-secret-key}

The platform has no master key for encrypting credentials configured yet. Contact the platform deployers.

### Clicking "Install command" says "The Agent tunnel address is not configured" {#faq-agent-endpoint}

The platform has neither the address the Agent connects back to nor the Agent image configured (`k8s.agent.server_url` and `k8s.agent.image` in the deployment configuration). Contact the platform deployers.

### "Scope sync" stuck on Error {#faq-scope-sync}

The data scope could not be synced into this cluster; a user's permissions on it may not be up to date. Hover over the status to see the reason — usually the cluster is unreachable or the credential lacks permission.
