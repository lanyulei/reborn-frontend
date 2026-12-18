# Resource sync

Resource sync registers resources from cloud accounts or virtualisation platforms automatically and keeps them up to date on a schedule, sparing manual entry. In [Sync](/cmdb/sync) you maintain sync sources, trigger syncs by hand, review run results and resolve conflicts.

The page requires the "Sync" menu permission. Creating, editing and deleting sync sources, triggering syncs and managing webhook tokens each have their own button permission; the mapping is in [Permissions](cmdb-overview.md#permissions).

## How sync works {#how-it-works}

One sync source corresponds to one cloud account or one vCenter. Syncing is triggered three ways: automatically by the "Interval", by a [manual sync](#trigger), or by a [webhook trigger](#webhook). A sync source runs only one sync task at a time.

On every sync the platform fetches the resource list from the source and reconciles it against registered resources by external ID (the resource's ID on the vendor side):

| Case                                              | What happens                                                                                                                                                                                         |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| In the source, not in the platform                | A resource is created with status "Active" and the environment of the sync source                                                                                                                    |
| In both                                           | The resource name is updated from the collected one, and fields owned "Sync (read-only)" and "Sync (overridable)" are updated; manually owned fields are untouched. Environment, owner and tags stay |
| In the platform, gone from the source             | Marked as disappeared; auto-retired after the "Grace period"                                                                                                                                         |
| A resource retired as disappeared returns         | The status goes back to "Active"; resources retired manually are never switched back                                                                                                                 |
| Name or unique rule clashes with another resource | Not written; goes to the [sync conflict](#conflicts) list and counts as a failure of this run                                                                                                        |

What field ownership means is in [Field owner](cmdb-model.md#field-owner).

Automatic retires follow the same rules as manual ones: when the relation type's retire policy is "Cascade retire", the related downstream resources retire with it, see [Change status](cmdb-ci.md#transition).

To keep one bad collection from retiring a whole batch of resources, disappearance is not judged in the following cases:

- Not a single resource was collected this time.
- One resource type collected nothing this time; that type is not judged.
- One region collected nothing this time while the platform still holds resources of that region; that region is not judged.
- The model to write into is disabled. While disabled it neither takes writes nor is judged for disappearance.

Synced resources show the sync source's name as their source and otherwise work like manually entered ones. Their specifics in Instances are in [Synced resources](cmdb-ci.md#synced).

The built-in providers are Alibaba Cloud, Tencent Cloud, Huawei Cloud, Baidu AI Cloud, Volcengine, Kingsoft Cloud, CTyun (China Telecom Cloud), ecloud (China Mobile Cloud), AWS and VMware vCenter. When resource collector plugins are registered in [Plugins](/system/plugin) they also appear in the provider list; disabled plugins carry " (disabled)" and cannot be chosen.

### Which models resources are written to {#target-models}

Synced resources are written to built-in models; the model code is the resource type code used in field maps:

| Provider           | Resources collected | Model written (code)            |
| ------------------ | ------------------- | ------------------------------- |
| Cloud vendor       | Cloud hosts         | 云主机 (`cloud_host`)           |
| Cloud vendor       | Cloud databases     | 云数据库 (`cloud_database`)     |
| Cloud vendor       | Cloud disks         | 云硬盘 (`cloud_disk`)           |
| Cloud vendor       | VPCs                | 专有网络 (`cloud_vpc`)          |
| Cloud vendor       | Subnets             | 子网 (`cloud_subnet`)           |
| Cloud vendor       | Elastic IPs         | 弹性公网 IP (`cloud_eip`)       |
| Cloud vendor       | Security groups     | 安全组 (`cloud_security_group`) |
| VMware vCenter     | Host machines       | 物理机 (`physical_server`)      |
| VMware vCenter     | Virtual machines    | 虚拟机 (`virtual_machine`)      |
| Container platform | Clusters            | 容器集群 (`container_cluster`)  |
| Container platform | Nodes               | 容器节点 (`container_node`)     |

Which models a collector plugin writes to is decided by the plugin; see its documentation.

Relations between resource types within one sync source are synced too and visible in the relation panels of the resource detail: the subnet a cloud host sits in (`subnet_has_host`), the cloud disks a host attaches (`host_attaches_disk`), the elastic IPs bound to a host (`host_binds_eip`), the security groups applied to a host (`security_group_applies`), the VPC a subnet belongs to (`vpc_has_subnet`), the VPC a cloud database belongs to (`vpc_has_database`), and for vCenter the virtual machines a physical server runs (`host_runs_vm`) plus the nodes a cluster contains (`cluster_has_node`, with nodes cascading when the cluster retires). A relation is created only when both ends are synced by the same sync source: ticking cloud hosts but not cloud disks yields no attach relations. Huawei Cloud's API does not return the subnet of a cloud host, and ecloud does not return the VPC of a cloud database, so those two relations never appear for those vendors. These relations are maintained by sync, removed by it once the source end is gone, and manually created relations of the same kind switch to sync-source maintenance on the next sync.

## Create a sync source {#create-source}

1. Click "New sync source".
2. Fill in the "Source" name and pick the "Provider". The name is at most 64 characters and must not duplicate another sync source. The provider defaults to Alibaba Cloud and cannot be changed after saving.
3. Fill in the connection details per provider, see the sections below.
4. Fill in the sync settings, see [Sync settings](#schedule).
5. Save. An enabled source starts its first sync soon after saving, then syncs on the schedule; a [manual sync](#trigger) works at any time.

> [!WARNING]
> Give the account used by a sync source read-only permissions only. The platform reads resource information and needs no write access at all. Credentials are stored encrypted, never shown again, and cannot be viewed by anyone on the page.

### Cloud vendors {#cloud}

| Item               | Description                                                                                                                                                                                                                                           | Limit                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| "Region"           | Required. Pick from the dropdown or type directly; several are supported. For CTyun and ecloud enter resource pool IDs, found in the resource pool list of the vendor console                                                                         | At most 32, each at most 64 characters; letters, digits and hyphens only |
| "Endpoint"         | Usually left empty to use the vendor's public endpoints. A full URL is needed only for private or proxied access, and then requests for every region and resource type go there. With a custom endpoint, Baidu AI Cloud supports a single region only | At most 512 characters                                                   |
| "Resources"        | The resource types to sync; pick at least one, only Cloud hosts is selected by default. The brackets hold the vendor's product name, and supported types differ per vendor                                                                            |                                                                          |
| Account identifier | AccessKey ID for Alibaba Cloud, SecretId for Tencent Cloud, Access Key ID for the rest                                                                                                                                                                | Required, at most 128 characters                                         |
| Secret key         | "SecretKey" for Tencent Cloud, "AccessKey Secret" for the rest                                                                                                                                                                                        | Required when creating, at most 512 characters                           |
| "Field map"        | Optional, see [Field map](#field-map)                                                                                                                                                                                                                 |                                                                          |

Every resource type needs read-only access to the matching product: in the vendor's access control, grant this account read (query, list) permission for the products named in the "Resources" brackets. One type missing fails the whole sync.

Two rules to keep in mind:

- Multiple regions and resource types are collected one after another; any single failure fails the whole sync with nothing changed.
- Before unticking a resource type or removing a region, think through the consequences. The unticked type's resources stay as they are, are no longer updated and are not marked as gone.

Switching providers while creating clears the regions, endpoint and resources already filled in, since they are not interchangeable between vendors.

### VMware vCenter {#vmware}

| Item                    | Description                                                                                                             | Limit                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| "vCenter URL"           | Required, for example `https://vcenter.example.com`                                                                     | At most 512 characters |
| "Username"              | Required                                                                                                                | At most 128 characters |
| "Password"              | Required when creating                                                                                                  | At most 512 characters |
| "Skip TLS verification" | Turn on when vCenter uses a self-signed certificate; off by default. A trusted certificate is recommended in production |                        |
| "Field map"             | Optional, see [Field map](#field-map)                                                                                   |                        |

### Collector plugins {#plugin}

With a plugin as the provider the form shrinks to two items:

- "Plugin config": a JSON object whose structure the plugin defines itself; see its documentation. At most 64KB. Do not put credentials here.
- "Credential": handed to the plugin as is; see its documentation for the format. Required when creating, at most 512 characters.

```json
{
  "endpoint": "https://api.example.com",
  "project": "demo"
}
```

The above only illustrates the shape; which keys exist is defined by the plugin's documentation. Plugin sync sources have no "Field map".

### Container platform {#container}

With "Container platform" as the provider, the data comes from this platform's [container management](k8s-cluster.md); no credential is needed and nothing has to be configured externally:

- "Clusters": only these clusters are synced; leave empty to sync every enabled cluster registered in container management.
- Every sync interval the platform turns the cluster registry (container clusters) and each cluster's node list (container nodes) into one full snapshot handed to the sync service; the reconciliation and disappearance logic afterwards is the same as any other source. The 所属集群 relation is created automatically between nodes and clusters, and nodes cascade when the cluster retires.
- A node's "internal IP" is the first internal address registered in the cluster. Hosts in the CMDB with the same internal IP show their cluster and workloads on the detail page, see [Resource detail](cmdb-ci.md#detail).
- When a cluster is disabled or deleted in container management, or a node is removed from a cluster, the next snapshot no longer contains it; it is treated as disappeared and auto-retired after the grace period. When the cluster is unreachable at that moment no snapshot is produced (no nodes fetched does not mean no nodes); the next round retries when due. No failed task appears in the sync source list, but "Last run" does not advance.
- At most one minute after the source is created, the first snapshot is produced and syncing starts. A manual sync replays the latest snapshot instead of fetching from container management again.
- Do not put one cluster into two container platform sources: they would keep claiming the same resources from each other.

### Push sync sources {#push}

Systems the platform cannot collect from (an in-house asset system, a data-center ledger, a script on the host, and so on) can push data to the platform instead. With "Push" as the provider:

- No credential and no scheduled collection. The platform never fetches anything on its own; a sync runs only when an external system pushes a snapshot.
- "Accepted models" is required, up to 32 models. A pushed snapshot may contain only resources of these types; any other type rejects the whole push.
- The "Interval" only decides when resources go stale: with no push for several intervals in a row (3 by default), the source's resources are marked stale, see [Stale and disappearance](#how-it-works).
- The "Grace period" applies as usual: one snapshot is the source's full list, and resources pushed last time but not this time are treated as disappeared. When a registered type has not a single entry in the snapshot, that type's resources stay as they are and are not judged as disappeared.
- Once resources have been gone for longer than the grace period, the platform runs one more sync on its own to retire them even if the external system has pushed no new snapshot; the [run records](#trigger) show one extra record triggered by the scheduler. When the latest push received was an incremental, no extra sync runs, and they are handled as usual when the next snapshot arrives.
- Push sources have no "Field map"; attributes are written by model field code directly.

After saving, enable the token under "Webhook" in "More"; the dialog then shows the "Push path" rather than the webhook path. The external system POSTs the snapshot to this path with the token in the `X-Cmdb-Webhook-Token` header and a JSON body:

```json
{
  "resources": [
    {
      "model_code": "physical_server",
      "external_id": "srv-001",
      "name": "web-01",
      "attrs": { "ip": "10.0.0.1", "cpu_cores": 8, "memory_gb": 32 },
      "relations": [
        {
          "type": "installed_disk",
          "direction": "outgoing",
          "peer_model": "disk",
          "peer_external_id": "srv-001-sda"
        }
      ]
    }
  ]
}
```

| Field         | Description                                                                                                                                                                 |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `model_code`  | Required; the model code the resource is written to; must be among "Accepted models"                                                                                        |
| `external_id` | Required; the unique identifier in the external system, unique within one model, at most 256 characters. The platform recognises a resource by it                           |
| `name`        | Required; the resource name, at most 128 characters                                                                                                                         |
| `attrs`       | Optional; keys are model field codes, values are written by field type; fields the model does not define are ignored                                                        |
| `relations`   | Optional, at most 64. `direction` is `outgoing` or `incoming`; the target resource is given by model code and external_id and must be in this snapshot or already synced in |
| `mode`        | Optional; snapshot mode: `full` (default) or `merge` for an incremental merge, see below                                                                                    |

Snapshots come in two modes:

- Full (`full`, the default): this snapshot is all the source's resources at this moment, and what the previous one had but this one lacks is treated as disappeared. One source accepts at most one full snapshot per 10 seconds; when a new full arrives before the previous one is synced, the old is discarded and only the newest is synced.
- Incremental merge (`merge`): only updates or creates the listed resources, with no disappearance judgement; at least one resource must be listed. Incrementals are not subject to the 10-second limit; several accumulate and are merged, together with the next full to arrive, in the following sync in arrival order, later entries winning for the same resource. Up to 1000 unsynced incrementals may pile up per source. It suits hosts each reporting themselves: one host pushes one incremental and no other host is judged as disappeared.

One snapshot holds at most 20000 resources. A successful push returns a task ID, and a queued or running task appears in the sync source list. A manual sync replays the latest pushed full snapshot; with no full ever pushed the task fails. Only the last 7 days of snapshot records are kept.

Besides the status codes listed under [Webhook trigger](#webhook), a push may also return:

| Status | Reason                                                                                                                                                                                                                                        |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 400    | The body is not a valid snapshot: over 20000 resources, a type outside the registered models, a duplicated external_id within one model, an over-long field, an incremental with no resources, or an unknown `mode` — the response says which |
| 400    | The source is not a push source. Scheduled sources can only be triggered through the webhook path and cannot receive snapshots                                                                                                                |
| 429    | Full pushes too frequent (at most one per 10 seconds per source), or 1000 unsynced incrementals already queued                                                                                                                                |

Resources synced in from a push source behave like any other: the source is "Sync", fields written by sync cannot be edited on the page, and disappearance retires after the grace period. The built-in job script library has a 「上报主机事实」 script (`builtin_cmdb_report_host`): run on a host, it reads the hostname, IP, serial number, vendor and model, CPU, memory, disks and OS information and pushes one incremental merge to the push source you name, each host updating only itself, see [Script library](job-manage.md#script). Before using it, create a push source with physical or virtual machines as "Accepted models" and enable the token under "Webhook".

### Sync settings {#schedule}

| Setting                | Default | Range                           | Description                                                                                                                                                                                                                                                                                                                                  |
| ---------------------- | ------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Environment"          | Empty   | Optional, at most 32 characters | The environment code written to newly synced resources, for example `prod`. Options come from the [environment dictionary](cmdb-model.md#envs); strict mode allows only enabled dictionary entries. It decides who can see these resources, see [Data scope](cmdb-model.md#scopes). Changing it later never touches resources already synced |
| "Interval (minutes)"   | 60      | 5 to 10080 (7 days)             | How often an automatic sync runs. After shortening it, the new interval applies only from the previous "Next run" time. Push sources do not sync on a schedule; the value only decides when resources go stale                                                                                                                               |
| "Grace period (hours)" | 24      | 0 to 720 (30 days)              | A resource gone from the source auto-retires only after this long. 0 means immediately                                                                                                                                                                                                                                                       |
| "Enabled"              | On      |                                 | Off, the source no longer syncs on the schedule, shows "Disabled" in the list, and its resources are not marked stale                                                                                                                                                                                                                        |

### Field map {#field-map}

Collected data is written to model fields by convention. To write one item into a field of your own, configure it in the "Field map", one per line, as "collector output key=model field code":

```ini
instance_type=spec
cloud_database.instance_type=db_spec
```

The first line applies to every resource type this source collects. The second is prefixed with a resource type code and applies to that type only. When both forms exist, the prefixed one wins. Fields the model does not define are dropped, so create the fields in [Models](/cmdb/model) first.

Whether sync may write a field also depends on its owner: fields owned "Manual" are never written by sync; set the owner to "Sync (read-only)" or "Sync (overridable)" to let sync write.

## The sync source list {#source-list}

Each row is one sync source:

| Column                  | Content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Source"                | The name; disabled sources carry the "Disabled" mark                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| "Provider"              | A cloud vendor, VMware vCenter or a plugin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| "Target"                | Cloud vendors show regions, the account identifier and the collected resource types; vCenter shows the URL; plugin sources are empty                                                                                                                                                                                                                                                                                                                                                                                                                  |
| "Environment"           | The environment code set on the source                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| "Interval / grace"      | The sync interval and disappearance grace period                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| "Last status"           | "Never run", "Running", "Succeeded" or "Failed". With a task queued or running, a blue dot appears beside the status                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| "Last run" / "Next run" | The time of the previous sync and the planned time of the next automatic one                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| "Stale"                 | The number of resources synced by this source currently marked "Stale", including resources that went stale first, were retired afterwards and still carry the mark; "Stale sync" under "Data quality" on the Statistics page counts in-service resources only and leaves these out. Click the figure to open [Instances](/cmdb/ci) showing only this source's stale resources; switch models on the left per type, select them and batch retire or delete; retired ones can only be deleted. The meaning is in [Synced resources](cmdb-ci.md#synced) |

Above the list, search by name and filter by "Provider". While a sync is in progress the list refreshes every 5 seconds.

The actions at the end of a row:

| Action      | Permission required    | Description                                                                                        |
| ----------- | ---------------------- | -------------------------------------------------------------------------------------------------- |
| "Sync now"  | "Trigger sync"         | See [Manual sync and run records](#trigger)                                                        |
| "Runs"      | None                   | Under "More"                                                                                       |
| "Conflicts" | None                   | Under "More", see [Sync conflicts](#conflicts)                                                     |
| "Webhook"   | "Manage webhook token" | Under "More", see [Webhook trigger](#webhook). Sources with the webhook enabled carry a check mark |
| "Edit"      | "Edit sync source"     | Under "More", see [Edit and delete](#edit-delete)                                                  |
| "Delete"    | "Delete sync source"   | Under "More"                                                                                       |

## Manual sync and run records {#trigger}

Click "Sync now" and the source joins the sync queue with the message "Queued for sync". With a task already queued or running the trigger is refused with a message; wait for it to finish and try again.

Click "Runs" under "More" to see the result of every sync, filterable by status ("Running", "Succeeded", "Failed"). The "Reconciliation" column gives this sync's counts:

| Count       | Meaning                                                                                   |
| ----------- | ----------------------------------------------------------------------------------------- |
| Discovered  | Resources fetched from the source                                                         |
| Created     | Resources newly written to the platform                                                   |
| Updated     | Resources whose content changed and were updated                                          |
| Disappeared | Resources no longer present in the source                                                 |
| Retired     | Resources auto-retired after the grace period                                             |
| Failed      | What could not be written, usually because of [sync conflicts](#conflicts). Hidden when 0 |

When resources failed to be written, the row expands to list them with reasons, up to 50. When the sync fails as a whole, the "Error" column holds the reason; common ones are expired credentials, insufficient permissions and an unreachable network.

Run records are kept for 180 days by default; older ones are cleaned up automatically, and each source's latest run is always kept.

## Sync conflicts {#conflicts}

Collected data whose name matches an existing resource, or which violates the model's [uniqueness rules](cmdb-model.md#unique-rules), is not written and stays in the conflict list.

Click "Conflicts" under "More" to view it; the list shows the type, name, external ID, reason and the first-seen time. It reflects the latest sync and contains only the models within your data scope. Two ways to resolve it:

- Deal with the conflicting resource, for example rename or delete it. The next sync writes the row and it disappears from the list.
- "Claim": for a device that was both entered manually and discovered by sync.

Steps to claim:

1. Click "Claim" on the conflicting row.
2. Under "Existing resource" pick the manually entered resource.
3. Confirm. It takes effect on the next sync.

After claiming, the resource is maintained by this sync source: sync overwrites its name and synced fields, and once it stops appearing in the source it auto-retires after the grace period.

Limits of claiming:

- Both "Edit sync source" and "Edit resource" permissions are required.
- Only resources of the same model whose source is "Manual" can be claimed.
- When the collected name is held by another resource, that resource is the one to claim; picking another is refused.
- Claiming cannot be undone. A wrong claim can only be undone by detaching from sync in the resource detail, see [Synced resources](cmdb-ci.md#synced).

When the list says "Too many conflicts: the list is incomplete", one model's conflicts have reached the 2000 retention cap, which usually points to a problem with the unique rules or the source configuration itself. Investigate the cause rather than handling them one by one.

## Webhook trigger {#webhook}

Besides the schedule and manual triggering, a cloud vendor's event notifications or vCenter alarms can call back the platform when resources change, triggering one immediate sync. This needs the "Manage webhook token" permission. Push sources use the same token but call the "Push path" and carry a snapshot, see [Push sync sources](#push).

Confirm two things first: the source is enabled, and the vendor side can reach the platform's webhook address. Webhooks are received by the sync service. With the platform's own deployment it shares the address with the UI, so the webhook address is the platform address plus the "Webhook path". With a split deployment, ask a platform administrator to confirm the sync service's webhook entry is enabled and exposed.

1. Click "Webhook" under "More".
2. Click "Enable webhook"; the page generates a token.
3. Copy the token at once. It is shown only this one time and cannot be viewed after the dialog closes.
4. Configure the callback on the vendor side: method POST, address being the platform address plus the "Webhook path" from the dialog, and the token as the value of the `X-Cmdb-Webhook-Token` header. The body does not affect the result; one callback simply triggers one full sync of this source.

Verify from the command line first, replacing the placeholders with real values:

```bash
curl -X POST '<platform address><webhook path>' \
  -H 'X-Cmdb-Webhook-Token: <token>' \
  -H 'Content-Type: application/json' \
  -d '{}'
```

After a successful call, a queued or running task appears in the sync source list. On failure, troubleshoot by status code:

| Status | Reason                                                        | What to do                                                          |
| ------ | ------------------------------------------------------------- | ------------------------------------------------------------------- |
| 401    | No token, or the wrong one                                    | Check the header name and value; use the new token after a rotation |
| 404    | The source does not exist, is disabled, or the webhook is off | Enable the source, and enable the webhook under "Webhook"           |
| 429    | Triggered too often                                           | A source accepts at most one webhook trigger per 60 seconds         |

Two more actions in the dialog:

- "Rotate token": generates a new token; the old one stops working immediately, so update the vendor configuration in step.
- "Disable webhook": the webhook path stops working; scheduled and manual syncs are unaffected.

## Edit and delete {#edit-delete}

When editing a sync source:

- The provider cannot be changed.
- An empty credential keeps the current one; fill it in only when replacing it.
- After changing the host of the "Endpoint" or "vCenter URL", or switching "Skip TLS verification" from off to on, the credential must be entered again or saving is refused. This keeps an old credential from being sent to a new address.
- A message that the source was modified by someone else means someone saved first; refresh and edit again.

After a sync source is deleted it no longer syncs. Resources already synced in are kept and, after several consecutive missed sync intervals (3 by default), marked "Stale"; they are never deleted or retired automatically. When they are no longer wanted, click the figure in the "Stale" column of the sync source list and batch retire or delete them in [Instances](/cmdb/ci); when the source is already deleted and no longer listed, find them in Instances with the "Stale sync" data quality filter (see [Data quality](cmdb-overview.md#quality)).

A platform administrator can turn on the stale reminder in the sync service deployment configuration (`sync.scheduler.stale_notify_cycles`, off by default): when a resource has not been seen for that many consecutive intervals, its owner receives a `cmdb.ci.stale` notification with the reason (source deleted, disabled, last sync failed, or simply not seen); it repeats every full cycle after that until the resource is synced again or retires. Resources without an owner are not reminded. When a resource auto-retires because it stayed gone past the grace period, its owner also receives a `cmdb.ci.retired` notification. Both notifications go out only when a matching route exists in [Notifications](/notify/rule/route), see [Built-in event types](notify-overview.md#event-types).

Disabling versus deleting: disabling only pauses scheduled syncs, resources are not marked stale, and it can be re-enabled any time; deleting cannot be undone.

## FAQ {#faq}

### Syncs keep failing {#faq-failed}

Look at the "Error" column in "Runs" and check in order:

1. Has the credential expired or been disabled?
2. Does the account have read-only access to every ticked resource type? One failure among multiple regions or types fails the whole sync.
3. Can the sync service reach the vendor endpoint or vCenter? vCenter and private endpoints are usually on an internal network, and the sync service allows public addresses only by default; a platform administrator has to allow them in the sync service deployment configuration, see [Configuration reference](../ops/configuration.md).

### A resource was deleted in the cloud but is still in the platform {#faq-not-retired}

A resource must stay gone longer than the "Grace period" before it auto-retires; until then its status stays. Also, several cases skip disappearance to avoid wrong retires, see [How sync works](#how-it-works): for example, a region collected nothing this time while the platform still holds resources of that region. When you are sure a region is no longer collected, remove it from the source's "Region".

### I cannot see the synced resources {#faq-invisible}

Check whether the source's "Environment" and the model the resources belong to are within your role's [data scope](cmdb-model.md#scopes). When the source has no "Environment", the synced resources have none, and only roles whose "Visible environments" is unlimited can see them.

### A value I edited by hand was changed back by sync {#faq-overwritten}

That field is owned "Sync (overridable)". To keep manually entered values, switch the owner to "Manual"; to take the resource entirely out of sync, use "Detach from sync" in the resource detail. The resource name is maintained by sync as well and reverts on the next sync if changed.

### A field sync should write stays empty {#faq-field-empty}

Check in order: does the model have the field, and is the field code in the field map written correctly; is the field's owner "Manual", which sync never writes; has the model been disabled?
