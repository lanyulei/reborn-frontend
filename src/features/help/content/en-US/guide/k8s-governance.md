# Change approval, credentials and audit

This page covers the governance features of the container platform: routing cluster changes through approval, self-service requests for namespaces and permissions, issuing time-limited kubeconfigs, searching warning events, cluster inspections, and after the fact the operation audit and terminal replay. For the menu structure and the two permission layers see [Container platform overview](k8s-overview.md).

Where each feature lives and what it needs:

| Feature                        | Page                                                     | Page permission      | Button permissions                                            |
| ------------------------------ | -------------------------------------------------------- | -------------------- | ------------------------------------------------------------- |
| Enable approval, open requests | [Clusters](/k8s/cluster)                                 | Clusters             | "Edit cluster"                                                |
| Change orders                  | Changes & Credentials › [Change Orders](/k8s/change)     | Change Orders        | "Withdraw change order", "Emergency change (bypass approval)" |
| Access tokens                  | Changes & Credentials › [Access Tokens](/k8s/kubeconfig) | Access Tokens        | "Issue kubeconfig"                                            |
| Events                         | Events & Inspection › [Events](/k8s/event)               | Events               | None                                                          |
| Inspection                     | Events & Inspection › [Inspection](/k8s/inspection)      | Inspection           | "Run inspection"                                              |
| Operation audit, replay        | Audit › [Container Operations](/audit/k8s)               | Container Operations | "Replay terminal recordings"                                  |

Change orders, events, inspections and audit content are all filtered by your [data scope](k8s-overview.md#data-scope); Access Tokens lists only the ones you issued yourself.

## Change approval {#approval}

After approval is enabled for a cluster, write operations on it no longer run immediately: each raises a change order and a ticket. Once the ticket is approved, the system executes it as the requester.

### Enable approval for a cluster {#approval-enable}

Needs the "Edit cluster" permission.

1. First prepare an approval ticket template in the ticket system's templates, see [Create a template](ticket-admin.md#create). The approval workflow (who approves, how many levels) is defined in the template.
2. Edit the cluster in [Clusters](/k8s/cluster), pick this template under "Approval ticket template" in "Advanced", and save. The dropdown lists enabled templates by category.

No template means changes on the cluster need no approval. To turn approval off, clear the "Approval ticket template" and save.

The platform fills in the following fields when submitting the ticket. Required fields in the template must be text, and their field keys must come from this table, or the ticket cannot be submitted and the user's action fails:

| Field key   | What the platform fills                   |
| ----------- | ----------------------------------------- |
| `summary`   | One-line summary                          |
| `cluster`   | Cluster name                              |
| `namespace` | Namespace                                 |
| `target`    | The object being changed                  |
| `detail`    | The fields involved, or what is requested |
| `link`      | Link to the change order                  |
| `reason`    | The requester's reason                    |

The template may define only some of these fields; fields not in the table do not block submission as long as they are not required. The ticket title is always "[K8s 变更] cluster name: one-line summary", assembled by the platform in Chinese.

The approval workflow must meet two conditions, or the change will not run:

- The approver cannot be the requester. Approving one's own change is refused, and an auto-agree on workflow timeout does not count either.
- The approval step cannot be skipped. If the workflow ends as passed but its approval step was skipped automatically because no handler was found, or the workflow ends the moment it starts, the change order becomes "Not approved" with the reason in the detail's "Note". Check the handler settings of the approval workflow.

What enabling does:

- Every write initiated through the platform on this cluster becomes a change order: create, edit, delete, scale, restart, set image, roll back, pause rollout, CronJob trigger and suspend, evict, resize, node cordon and drain; Helm app install, upgrade, rollback and uninstall; and canary rollout promote, abort and retry.
- Viewing, logs, terminals, file transfer and debug containers do not go through approval. Commands typed in a terminal and uploaded files do not either; to control them, tighten button permissions such as "Web terminal" and "File transfer", or disable terminals on the cluster.
- The [cluster terminal](k8s-cluster.md#terminal) is the exception: on clusters that require approval, `kubectl` in it is read-only and write operations are refused.
- Anyone with the "Emergency change (bypass approval)" permission can skip approval temporarily, see [Emergency changes](#emergency).

### Working on clusters that require approval {#approval-submit}

Entering the pages of such a cluster shows a banner at the top: "Changes on this cluster require approval: submitting creates a ticket, and once approved the system executes the change as you." Every change dialog carries the same note at its top.

You operate as usual: click restart, scale, edit YAML, delete, install app and so on. On submit the platform first asks the cluster to dry-run it as you; if the preview fails (no permission, invalid content) it errors out directly and no change order is created. After a passing preview nothing takes effect yet — a "Submitted for approval" notification appears with two buttons:

- "View ticket" plus the ticket number: opens that ticket and its approval progress.
- "View change order": opens this change order's detail.

The "Change Orders" link on the right of the banner jumps straight to the [Change Orders](/k8s/change) list.

Keep in mind:

- Nothing has changed in the cluster yet; the system runs it after approval and notifies you of the result.
- Batch actions raise one change order per object; with more than one, no per-order notification pops up, only "N change orders submitted".
- Only one change can be submitted at a time. When editing a namespace quota, save the additions or edits first and submit the removals after that change has been executed.
- Time-limited kubeconfigs cannot make changes on such clusters. Super administrators are the exception; their changes are flagged "Emergency" in the audit.

### Emergency changes {#emergency}

Anyone with the "Emergency change (bypass approval)" permission can turn on the "Emergency change (bypass approval)" switch on the top banner.

1. Turn on the switch.
2. Type the cluster name in the confirmation dialog and click "Turn on".

The banner turns red and reads "Emergency mode is on: operations run immediately without approval and are flagged as emergency changes in the audit log." Your changes on this cluster skip approval and run immediately.

Turn the switch off when done to return to requiring approval immediately; no confirmation is needed to turn it off. Leaving the page or switching clusters also turns it off automatically. It applies only to you and only to this cluster, and affects nobody else.

> [!WARNING]
> Every operation during an emergency change is flagged "Emergency" in the audit. Use it only when there is no time for approval, such as during incident handling.

Emergency changes apply only to your own actions on the pages. Changes raised by the assistant on your behalf do not qualify: on clusters that require approval the assistant's write operations always produce change orders, see [Using the assistant on the container platform](ai-assistant.md#k8s).

### Change orders {#change}

[Change Orders](/k8s/change) needs the "Change Orders" page permission. It tracks where every change order goes: write operations on approval-required clusters, plus the namespaces and permissions from [self-service requests](#request).

At the top you can switch between "Mine" and "All" — "Mine" by default — and filter by "Search" (object, summary, requester, ticket number), "Cluster" and "Status". The columns are "Submitted", "Cluster", "Change", "Namespace", "Requester", "Status" and "Ticket"; click a number under "Ticket" to open it.

"All" is not every change order on the platform, but your own plus those in the clusters and namespaces your data scope covers. Super administrators see everything. An approver does not necessarily have data scope on the cluster: anyone who can view the approval ticket can open the linked change order detail from it.

#### Statuses and transitions {#change-status}

| Status                     | Meaning                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| "Pending approval"         | The ticket is still being approved                                                                                     |
| "Approved, waiting to run" | Approved, waiting for the system. Voided if not run within 24 hours of approval; the detail states the latest run time |
| "Running"                  | The system is executing it                                                                                             |
| "Succeeded"                | The change has taken effect                                                                                            |
| "Failed"                   | Execution errored; the reason is in the detail                                                                         |
| "Not approved"             | The ticket was rejected or the workflow terminated; the change will not run                                            |
| "Withdrawn"                | Withdrawn after being raised                                                                                           |
| "Expired"                  | Not run within the deadline after approval                                                                             |

| From                       | What happens                                                                                                         | To                         |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Submitted                  | The change order and approval ticket are created                                                                     | "Pending approval"         |
| "Pending approval"         | The ticket is approved                                                                                               | "Approved, waiting to run" |
| "Pending approval"         | The ticket is rejected, the workflow terminated, or the approval step was skipped                                    | "Not approved"             |
| "Pending approval"         | The requester withdraws the change order, or withdraws it from the ticket                                            | "Withdrawn"                |
| "Approved, waiting to run" | The cluster is online and the system starts executing                                                                | "Running"                  |
| "Approved, waiting to run" | The latest run time passed without starting (for example the cluster stayed unreachable)                             | "Expired"                  |
| "Approved, waiting to run" | The requester's account was disabled or deleted                                                                      | "Failed"                   |
| "Running"                  | Comparison and submission all completed                                                                              | "Succeeded"                |
| "Running"                  | The object changed during approval, the requester lost permission, the cluster refused, or an error occurred mid-run | "Failed"                   |

The last five are terminal and will not change again. To try again, raise a new one.

#### Detail {#change-detail}

Click the link in the "Change" column to open the change order detail: status, "Ticket", cluster, object, requester, "Submitted", "Approved", "Finished", plus:

- "Objects": one row per object listing the values of the "Field" "When submitted" and "After", with the YAML diff before and after below.
- "Request": only on change orders from self-service requests; the content filled in when requesting.
- "Note": the reason for outcomes such as not approved or withdrawn. Failure and expiry reasons appear in the red banner at the top of the detail.

#### Execution {#change-execute}

Before executing, the system compares each listed "Field" against the live cluster: it runs only if everything matches what was submitted; if someone changed it during approval it does not run, and the changed field is named. Raise the change again against the current state. Fields not listed (for example status, or replicas moved by an autoscaler) changing during approval is not a conflict.

Execution runs as the requester, with permissions evaluated at run time: if the requester's data scope was taken away after approval, execution fails for lack of permission; if the requester's account was disabled or deleted, the order goes straight to "Failed".

When the cluster is unreachable, approved orders stay "Approved, waiting to run" and run automatically once it recovers; past the latest run time they become "Expired". No other failure retries automatically.

On a mid-run failure the detail lists "Execution failed part-way; these objects were already changed" — use it to check and finish the rest.

Success, failure and expiry each notify the requester and add a comment starting with "【系统】" (the platform's fixed marker) under the approval ticket. Not-approved and withdrawn send no extra notification; the ticket workflow's own notifications apply.

#### Withdrawal {#change-cancel}

An order "Pending approval" can be "Withdrawn" with the "Withdraw change order" permission, and only by its requester (super administrators excepted). Withdrawal is confirmed in a dialog; the approval ticket is withdrawn with it and the change will not run. Approved orders cannot be withdrawn.

## Self-service requests {#request}

Users without the needed access can request a namespace or cluster permission. Requests go through ticket approval as well and are executed by the system once approved; they also appear in [Change Orders](/k8s/change). Unlike ordinary changes, a request runs only after someone other than the requester has approved it.

The request entries are closed by default. For a user to see and use an entry, all of these must hold:

| Condition                        | Requesting a namespace                                                     | Requesting permission                                                       |
| -------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| An admin has opened it           | "Ticket template for namespace requests" is set in "Self-service settings" | "Ticket template for permission requests" is set in "Self-service settings" |
| The requester's page permissions | "Change Orders", plus "Clusters" (the entry is on the Namespaces page)     | "Change Orders", plus any container platform page with a cluster selector   |
| The requester's data scope       | At least one data scope on the target cluster, or it cannot be picked      | Not needed                                                                  |
| Requestable clusters             | The currently selected cluster                                             | Every enabled cluster                                                       |

To open the entries: someone with the "Edit cluster" permission clicks "Self-service settings" in [Clusters](/k8s/cluster) and picks a template each for "Ticket template for namespace requests" and "Ticket template for permission requests", then saves. The two are independent; leaving one unset keeps that entry closed. The restrictions on required template fields are the same as in [Enable approval for a cluster](#approval-enable).

> [!NOTE]
> The "Change Orders" page permission is a prerequisite for self-service: without it neither entry appears. Make sure roles that need self-service have "Change Orders" ticked.

### Request a namespace {#request-namespace}

1. On the [Namespaces](/k8s/namespaces) page pick the cluster and click "Request namespace".
2. Fill the "Name": lowercase letters, digits and hyphens, starting and ending with a letter or digit, at most 63 characters. `default`, `reborn-system` and names starting with `kube-` are not allowed.
3. Fill the quota as needed (CPU requests, memory requests, CPU limits, memory limits, pod count) and the container defaults (default container CPU requests, memory requests, CPU limits, memory limits). Quantities are written like `500m`, `2`, `512Mi`, `4Gi`; empty items are not set.
4. Fill the "Reason" as needed (at most 500 characters) and click "Submit request". You are told "Ticket … has been created; the system executes the request once it is approved." and the button in the message opens the ticket.

After approval the system creates the namespace and sets the quota and container defaults from what you filled in (creating one quota object and one limit range object, both named `default`). The system does the creating; you do not need the "Cluster admin" level on the cluster.

Keep in mind:

- The request only creates the namespace; it does not grant you data scope on it. Afterwards you still need to [request permission](#request-permission), or ask an administrator to configure data scope, before you can work in it.
- Labels for the namespace cannot be specified in the request; ask an administrator to add them afterwards if needed.

### Request permission {#request-permission}

"Request permission" appears in two places: in the hint that no cluster is available, and next to the cluster selector above the "You have no visible namespace in this cluster" hint. When you already have visible namespaces and only want a higher level or more namespaces, there is no entry — ask an administrator to adjust your data scope.

1. Click "Request permission" and pick the cluster.
2. Fill a namespace name; `*` means all namespaces.
3. Pick the "Level": "Read-only", "Developer" or "Namespace admin", defaulting to "Read-only". What each level allows is in [What each level allows](k8s-overview.md#levels).
4. Fill the "Reason" as needed (at most 500 characters) and click "Submit request".

What can be requested is limited; going beyond is refused on submit:

| What you want                                                                 | Can you request                         |
| ----------------------------------------------------------------------------- | --------------------------------------- |
| "Read-only", "Developer" or "Namespace admin" on one namespace                | Yes                                     |
| "Read-only" on all namespaces (`*`)                                           | Yes                                     |
| "Developer" or "Namespace admin" on all namespaces (`*`)                      | No; request specific namespaces         |
| Any level on `kube-system`, `kube-public`, `kube-node-lease`, `reborn-system` | No                                      |
| "Cluster admin"                                                               | No; configured by an administrator only |

After approval the permission is granted to you personally and takes effect in about 10 seconds; refresh the page and the cluster and namespace appear in the selectors.

The grant is recorded on a role of your own, named "k8s 自助授权: " followed by your username (the prefix is the platform's fixed Chinese text), created and bound to you automatically on your first approved request. This role carries data scope only, with no page or button permissions. Later requests merge into it; when the same cluster and namespace already has a grant, the higher level is kept. An administrator can view and revoke it in the role's [Kubernetes data scope](system-role.md#k8s-scope); if the role is disabled, new requests fail to execute.

## Access Tokens {#kubeconfig}

[Access Tokens](/k8s/kubeconfig) issues time-limited kubeconfigs so you can reach the cluster with `kubectl` locally. Opening the page needs the "Access Tokens" page permission; issuing needs "Issue kubeconfig".

### Issue a kubeconfig {#kubeconfig-issue}

1. Click "Issue kubeconfig".
2. Pick the cluster. Only enabled clusters within your data scope can be picked.
3. Pick the "Validity": 1 hour, 4 hours, 8 hours, 24 hours, 3 days or 7 days, 8 hours by default.
4. Fill the "Note" as needed, at most 128 characters, e.g. "local troubleshooting of a production issue".
5. Click "Issue kubeconfig", then "Copy" or "Download" the content (the downloaded file is named `kubeconfig-<cluster name>.yaml`), and once it is safe click "I have saved it".

> [!WARNING]
> The kubeconfig content is shown only once; the dialog closes only through "I have saved it" and cannot be reopened. It is equivalent to your permissions on the cluster — do not share it and do not commit it to a repository.

Usage:

```bash
kubectl --kubeconfig <file> get pods
```

A few notes:

- The credential itself carries no permission; every request is judged by your roles and data scope on the platform at that moment. When your data scope changes or a role is unbound, the credential in your hand changes with it, within seconds.
- The credential is void when: it expires, it is revoked, your account is disabled, the cluster is disabled or removed, or you no longer have any data scope on the cluster.
- Write operations made with it are audited as well.
- `port-forward` and `proxy` are not supported.
- On clusters that require approval it is read-only. Super administrators are the exception; their changes are flagged "Emergency" in the audit.
- At most 20 unexpired kubeconfigs per user. At the limit you are told "Too many active kubeconfigs; revoke unused ones first".
- The address inside the kubeconfig is the platform's address, not the cluster API server's, so your computer must reach the platform.
- Each credential has request-rate and concurrent-connection limits (see [Retention and limits](#limits)); beyond them `kubectl` gets a 429 — retry shortly.

### View and revoke {#kubeconfig-revoke}

The list shows each credential's cluster, "Note", "Status" ("Active", "Revoked", "Expired"), "Issued", "Expires" and "Last used" (time and source IP; "Never" when unused). "Active only" at the top left is on by default; turn it off to see all.

An "Active" credential can be "Revoked", confirmed in a dialog. Revocation is immediate: `kubectl` sessions using it are refused, and it cannot be undone. Revoke credentials you no longer use.

Regular users see and revoke only their own. Super administrators can turn on "All users" to view and revoke anyone's; the list then gains a "User" column showing whose each credential is.

Issuing and revoking are both recorded in the [operation audit](#audit).

The credential used by the [cluster terminal](k8s-cluster.md#terminal) is issued automatically by the platform at the start of each session and expires when it ends; it does not appear in this list and does not count against the limit.

## Events {#event}

[Events](/k8s/event) needs the "Events" page permission. It searches Warning events across clusters to answer "what has been going wrong lately". Only events within your data scope are shown; the page is read-only with no actions.

The platform collects Warning events from every online cluster every 30 seconds. Events for the same object and reason in one cluster merge into one row, the "Count" accumulates, "First seen" and "Last seen" are recorded, and the "Message" is that of the latest occurrence.

Filters:

| Filter                                  | Description                                                                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| "Time range"                            | Filters by last seen. Unselected shows the last 7 days; the span may not exceed 90 days                                               |
| "Cluster"                               | Clusters within your data scope                                                                                                       |
| "Namespace", "Kind", "Object", "Reason" | Must match the record exactly (case-sensitive), e.g. kind `Pod`, reason `BackOff`. Use "Search" when you only remember part of a name |
| "Search"                                | Matches object names and event messages                                                                                               |

When the object is a pod, Deployment, StatefulSet, DaemonSet, Job, CronJob or node, clicking it jumps to the matching list page with the cluster and namespace.

If you can use log search, the table gains a "Logs" column: "View logs" jumps to log search with the cluster and namespace (plus the pod name when the object is a pod); the time range runs from 15 minutes before "First seen" to 15 minutes after "Last seen", and beyond a day only the last day is shown. When it is shown is in [Entries on other pages](telemetry-overview.md#entries).

Events in the cluster itself are kept only briefly; what is kept here is the platform's collected record — events from the last 7 days are all searchable and older ones are cleaned up. An object's current events are in the "Events" of its detail page.

Which event reasons raise a notification is set per cluster in "Event notification reasons"; who receives them is decided by the notification routes and subscriptions, see [Event notifications](k8s-cluster.md#event-notify).

## Inspection {#inspection}

[Inspection](/k8s/inspection) needs the "Inspection" page permission and shows only clusters within your data scope. The system inspects every online cluster once a day automatically; it can also be triggered by hand. Inspection only reads the cluster and changes nothing.

### View inspection results {#inspection-view}

1. Pick the cluster, then an inspection record next to it — the latest completed one by default. Each record states its time, trigger ("Scheduled" or "Manual"), and score or status ("Pending", "Running", "Failed").
2. Look at the "Score" and its trend, the counts of "Critical", "Warning" and "Info", and the "Coverage" (counts of nodes, workloads, pods and certificates). The `+N` / `-N` next to a number is the change versus the last completed inspection.
3. Expand a check under "Findings" to see its description and the offending objects (namespace, kind, object, detail). When the object is a pod, Deployment, StatefulSet, DaemonSet, Job, node, Secret or persistent volume claim, clicking it jumps to the matching list page.

While the selected inspection is unfinished it says "This inspection has not finished yet; results appear automatically."; on failure it shows "Inspection failed" and the reason. With nothing found it shows "No findings".

When you have permission on only some namespaces, the totals above still cover the whole cluster; below, only findings in your namespaces plus cluster-level ones are listed.

### How the score is calculated {#inspection-score}

The maximum is 100. Each check is assigned the severity of its most severe finding, and all its findings count toward that severity:

| Severity   | Points per finding | Cap |
| ---------- | ------------------ | --- |
| "Critical" | 5                  | 50  |
| "Warning"  | 1                  | 30  |
| "Info"     | 0.2                | 10  |

So the lowest possible score is 10. It is a rough scale for comparison and trends, not a compliance verdict.

### Run an inspection now {#inspection-run}

With the "Run inspection" permission you can click "Run inspection" and confirm. The button is unavailable when the cluster is offline or an inspection is already pending or running. Once started the page shows "Inspection in progress" and the results appear on completion; large clusters take a few minutes, at most 15 per run. Manual inspections are recorded in the [operation audit](#audit).

After each inspection the platform sends an inspection-report notification with the score and the counts per severity; with "Critical" findings the notification has the highest priority. Who receives it is decided by the notification routes and subscriptions, see [Notifications overview](notify-overview.md).

Each cluster keeps the last 30 inspection records; each check keeps at most 500 findings — beyond that the table notes how many are shown of how many. Multiple replicas of one workload are reported once. When some kind of object exceeds 150,000, traversal stops and the page says "The cluster has more objects than the inspection limit; results are incomplete."

### Checks {#inspection-checks}

| Check                               | Severity                                                   | Meaning                                                                                              |
| ----------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| No resource requests                | Warning                                                    | The container sets no CPU or memory request                                                          |
| No memory limit                     | Info                                                       | The container sets no memory limit                                                                   |
| Image uses latest or has no tag     | Warning                                                    | A floating image tag makes precise rollback impossible. Digest references (`@sha256:…`) do not count |
| Single replica                      | Info                                                       | A Deployment or StatefulSet with one replica                                                         |
| No probes                           | Info                                                       | The container has neither readiness nor liveness probes. Pods of Jobs are not checked for this       |
| TLS certificate expiring or expired | Expired is Critical; within 30 days is Warning             | Only Secrets of type `kubernetes.io/tls` are checked                                                 |
| Pod restarting frequently           | Warning                                                    | A container has restarted 10 times or more                                                           |
| PVC pending for long                | Warning                                                    | A persistent volume claim pending for over 1 hour                                                    |
| Unhealthy node                      | NotReady is Critical; pressure conditions only are Warning | The node is NotReady or under memory, disk or PID pressure                                           |
| Node version skew                   | Warning                                                    | The node's kubelet is two or more minor versions behind the control plane, or newer than it          |

Pods that have finished running are not checked.

## Operation audit {#audit}

The container platform's audit lives under "Audit" in [Container Operations](/audit/k8s) and needs the "Container Operations" page permission. The page has two read-only tabs: "Changes" and "Terminal sessions".

Click "Export CSV" at the top left of the list to download all records matching the current filters as a CSV file; above 5000 records, narrow the filters first.

Both tabs are filtered by data scope: you see only records in clusters and namespaces within your data scope; records of cluster-scoped objects and of cluster registration or data scope configuration require data scope on every namespace of the cluster; records belonging to no cluster are visible only to super administrators.

Both tabs filter by "Time range". Unselected shows the last 7 days; the span may not exceed 90 days — query in segments for older records.

### Change records {#audit-change}

Records every write operation on the container platform (including those made with `kubectl` through a time-limited kubeconfig or the [cluster terminal](k8s-cluster.md#terminal)), plus actions such as revealing Secret values, issuing and revoking kubeconfigs, file uploads and downloads, debug containers, manual inspections, replaying recordings, generating Agent install commands and revoking Agent tokens, adding / editing / removing clusters, and configuring data scope.

- The columns are "Time", "User", "Cluster", "Namespace", "Resource", "Name", "Action", "Result" and "Client IP".
- Filter by request ID, cluster, namespace, resource (the plural name, e.g. `deployments`), name, action and result ("Succeeded", "Failed"); "Search" matches resource names and users. The request ID ties an audit record to an error message and the operation log.
- Operations that skipped approval carry an "Emergency" mark next to the "Action".
- Click a name to open the "Audit detail" with the user and client IP, the result (with the reason on failure), the "Change / parameters" and the "Before / after". Very large objects have no before/after content recorded, with the hint "The object was too large; its content before and after was not recorded". Secret contents are masked in the audit.

### Terminal sessions and replay {#session}

The "Terminal sessions" tab lists every terminal session: start time, user, cluster, "Type", namespace, pod, container, end time, "End reason", bytes in / out and client IP. Sessions not yet ended show "Active". Filter by time range and cluster; "Search" matches pod names and users.

"Type" has three values: "Container terminal" is a web terminal on a pod, "Debug container" is a terminal entered through a debug container, and "Cluster terminal" is the [cluster terminal](k8s-cluster.md#terminal) opened from the cluster list. For cluster terminal sessions the namespace column is `reborn-system` and the pod column is a utility pod the platform creates temporarily.

Values of the "End reason":

| End reason                             | Meaning                                                 |
| -------------------------------------- | ------------------------------------------------------- |
| "Closed by client"                     | The user closed the session                             |
| "Idle timeout"                         | The session was idle for 15 minutes                     |
| "Maximum duration reached"             | The session lasted 8 hours                              |
| "Not resumed in time after disconnect" | Not reconnected within 60 seconds of a disconnect       |
| "Container or shell exited"            | The container stopped or `exit` was run in the terminal |
| "Service restarting"                   | The platform service restarted                          |
| "Error"                                | Any other error                                         |

With the "Replay terminal recordings" permission, and when the session's namespace is within your data scope, you can click "Replay" on a session that has a recording:

- The replay contains terminal output only, never keyboard input.
- You can pause, change the speed and drag the progress. Long silent gaps are shortened.
- At most 8 MB of output is recorded per session (adjustable by the platform's deployers, who can also turn recording off entirely). Recording stops beyond it, the replay is incomplete, and the page says "Output exceeded the recording limit, so the replay is incomplete. Keyboard input is never recorded."
- The replay action itself is audited as well.

Cluster terminal recordings can be replayed only by super administrators and the person who started the session. What the terminal can see is everything within the starter's data scope, belonging to no single namespace, so it is not opened to others by namespace data scope.

Sessions without a recording (recording disabled, or no output at all) and cluster terminal sessions you may not replay show "—" in the actions column.

## Retention and limits {#limits}

The table lists the defaults. Items marked "Adjustable" are changed by the platform's deployers in the deployment configuration, not on the page.

| Item                                               | Default                                                                                      | Adjustable                              |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------- |
| Cluster connectivity check interval                | 30 s; an online cluster needs 3 consecutive failures to count as unreachable                 | Adjustable                              |
| Registration token validity in Agent commands      | 24 hours, single use                                                                         | No                                      |
| Agents kept per cluster simultaneously             | 2                                                                                            | No                                      |
| Change order validity after approval               | 24 hours, then "Expired"                                                                     | No                                      |
| Time limit per change order execution              | 9 minutes                                                                                    | No                                      |
| kubeconfig validity                                | 1 hour to 7 days, 8 hours by default                                                         | Upper bound can be lowered              |
| Unexpired kubeconfigs per user                     | 20                                                                                           | No                                      |
| Request rate per kubeconfig                        | 50 requests per second, short bursts up to 300                                               | No                                      |
| Requests in flight per kubeconfig                  | 100 per credential, 300 per user (long connections such as `watch` and `exec` each take one) | No                                      |
| Event collection interval                          | 30 s                                                                                         | No                                      |
| Event record retention                             | 7 days                                                                                       | No                                      |
| Event notification interval                        | Once per 30 minutes per object and reason                                                    | No                                      |
| Event notification reasons per cluster             | 50                                                                                           | No                                      |
| Query span for events, audit and terminal sessions | Last 7 days when no time is selected, at most 90 days per query                              | No                                      |
| Scheduled inspection interval                      | 24 hours                                                                                     | Adjustable; can also be turned off      |
| Time limit per inspection                          | 15 minutes                                                                                   | No                                      |
| Inspection records kept per cluster                | Last 30                                                                                      | No                                      |
| Findings kept per check                            | 500                                                                                          | No                                      |
| Operation audit and terminal session retention     | 180 days                                                                                     | Adjustable; can also be kept forever    |
| Recording cap per terminal session                 | 8 MB of output                                                                               | Adjustable; recording can be turned off |
| Terminal idle timeout / maximum duration           | 15 minutes / 8 hours                                                                         | No                                      |
| Terminal sessions / log streams per user           | 5 / 10                                                                                       | No                                      |
| File transfer size per transfer                    | 100 MB                                                                                       | Adjustable                              |
| YAML objects per submission                        | 50                                                                                           | No                                      |
| Time limit per Helm operation                      | 5 minutes                                                                                    | No                                      |
| Revisions kept per Release                         | Last 10                                                                                      | No                                      |

## FAQ {#faq}

### A change order shows Failed {#faq-change-failed}

Open the change order detail; the reason is in the red banner at the top. The common ones:

- The object was changed by someone else during approval, and the system did not run it to avoid overwriting their change. Raise it again against the current state.
- No permission: execution runs as the requester, and the requester's data scope was taken away after approval.
- The requester's account was disabled or deleted.
- The run broke off or errored midway: the detail lists the objects already changed; check them and finish the rest.

Failed change orders do not retry automatically.

### The ticket passed but the change order says "Not approved" {#faq-change-unreviewed}

The workflow ended as passed but produced no valid approval: the approval step was skipped automatically because no handler was found, or the workflow ended the moment it started. The reason is in the change order detail's "Note". Ask an administrator to check the handler settings of the approval workflow behind the ticket template, then raise the change again, see [Enable approval for a cluster](#approval-enable).

### The ticket passed but the change never ran {#faq-change-pending}

An order "Approved, waiting to run" is executed by the system automatically; you need do nothing. The detail states the latest run time; past it the order becomes "Expired" and must be raised again. When it does not run for a long time, check in [Clusters](/k8s/cluster) whether the target cluster is online and "Scope sync" is "Synced": while the cluster is unreachable or the grants are still syncing, the system waits for it to recover.

### "Request namespace" or "Request permission" is missing {#faq-no-request}

Check in order; the conditions are in the table in [Self-service requests](#request):

1. Has an administrator set a ticket template for it in "Self-service settings"?
2. Does your role have the "Change Orders" page permission? Without it neither entry appears.
3. "Request namespace" is on the [Namespaces](/k8s/namespaces) page, which needs the "Clusters" page permission to open.
4. "Request permission" appears only in the hint that no cluster is available or that the current cluster has no visible namespace. It does not appear when you already have visible namespaces.

### An issued kubeconfig was not saved {#faq-kubeconfig-lost}

The content cannot be recovered. Revoke that credential and issue a new one.

### kubectl says Unauthorized {#faq-kubeconfig-unauthorized}

The credential is void; the reason is not distinguished. Check one by one: expired or revoked (turn off "Active only" in [Access Tokens](/k8s/kubeconfig) to see the status), your account disabled, the cluster disabled, or your data scope on the cluster gone. After too many authentication failures in a short window the same source address is refused temporarily; wait a minute and retry.

### A record is missing from the audit {#faq-audit-missing}

- With no time range selected only the last 7 days show; move the "Time range" back, at most 90 days per query.
- The cluster or namespace of the record is outside your data scope. Records of cluster-scoped objects require data scope on every namespace of the cluster.
- The record passed its retention period (180 days by default) and was cleaned up.
