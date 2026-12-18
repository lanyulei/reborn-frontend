# Resource instances

[Instances](/cmdb/ci) is where resources are maintained day to day: view them per model, enter them by hand, import and export in bulk, maintain relations, change statuses. For the basic concepts see [CMDB overview](cmdb-overview.md#concepts).

The page requires the "Instances" menu permission. Every action button mentioned below also has its own button permission; without it the button is hidden. The mapping is in [Permissions](cmdb-overview.md#permissions).

## Page layout {#layout}

The left side of the page lists the models grouped, each followed by its resource count, with a search by name or code above. Only enabled models within your data scope are listed.

Click a model and the right side shows its resource list. The selected model is written into the URL bar, so you can send the URL to someone directly.

The list columns, in order: "Name", "Status", "Environment", the fields with "In list" enabled in the model, "Owner", "Tags", "Updated" and the actions. Resources whose name carries a "Stale" tag are covered in [Synced resources](#synced).

The toolbar above the table, left to right: "New", "Import", "Export", "Views", "Recycle bin". The top right of the table can refresh, adjust the density and, through the column settings, adjust which columns show and in what order. Column settings are stored per account and per model in the current browser.

## Finding resources {#filter}

The filters above the list:

| Filter                                   | How it matches                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Search"                                 | Finds by name or external ID                                                                                                                                                                                                                                                         |
| Attribute conditions                     | One per field whose type in the model is single-line text, integer, decimal, yes/no, dropdown, multi-select or IP address. Scalar types match the value exactly; for multi-select you pick one option and resources that selected it match. Fields of other types cannot be filtered |
| "Status", "Environment", "Owner", "Tags" | Filter by status, environment code, owner or a single tag                                                                                                                                                                                                                            |
| "Relation"                               | Pick a relation direction; used together with the two items below                                                                                                                                                                                                                    |
| "Condition"                              | "Has relation", "No relation" or "Linked to resource"; defaults to "Has relation" when left open                                                                                                                                                                                     |
| "Target resource"                        | With "Linked to resource", pick the concrete resource here                                                                                                                                                                                                                           |

Sensitive fields cannot be used as filters. The filter area still lists them for now; filling one in shows a message that the field cannot be filtered — leave it empty.

When you are not sure which model a resource belongs to, use [Global search](cmdb-overview.md#search) instead.

Arriving from the "Stale" figure in [Sync](/cmdb/sync) shows a notice above the list saying only this sync source's stale resources are displayed. The filter survives switching models on the left, handy for handling each type; close the notice to show all resources again. An export then contains only these resources as well.

### Save filters as a view {#views}

Frequently used filter combinations can be saved as views:

1. Set the filters.
2. Click "Views", choose "Save current filters as a view" and fill in the "View name".
3. From then on, click the name in the "Views" dropdown to apply it. Applying first clears the current filters.

Views are saved with your account and work on another computer; each model keeps its own.

| Limit                 | Value                                 |
| --------------------- | ------------------------------------- |
| Views per model       | 20; a message appears at the limit    |
| View name             | At most 32 characters                 |
| Same-name views       | The later save overwrites the earlier |
| No filters set at all | Cannot be saved                       |

To delete a view you no longer need, click the delete icon to the right of its name in the "Views" dropdown and confirm.

## Create and edit {#create}

1. Select the model on the left and click "New".
2. Fill in "Basic info".
3. Fill in the attributes. This part comes from the model's fields: required fields carry a star, and below each field is the help text configured in the model. Fields with a [default value](cmdb-model.md#field-options) configured are already filled in and can be changed; fields left empty on submission are saved with their default too. Multi-select fields accept several options.
4. Submit.

The basic info items:

| Field         | Description                                                                                                                                                                                                                                                                                     | Limit                                |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| "Name"        | Required; must be unique within the model                                                                                                                                                                                                                                                       | At most 128 characters               |
| "Status"      | Appears only when creating; defaults to "Active" and "Retired" cannot be chosen. To change it later, see [Change status](#transition)                                                                                                                                                           |                                      |
| "Environment" | An environment code such as `prod`, `test`. Options come from the [environment dictionary](cmdb-model.md#envs); by default you can also type freely, while strict mode allows only enabled dictionary entries. Data scope is drawn along it, so keep the spelling of one environment consistent | At most 32 characters                |
| "Owner"       | Search and select a user                                                                                                                                                                                                                                                                        |                                      |
| "Tags"        | Type and press Enter to add; commas and spaces also separate. The dropdown lists tags already used on this model's resources (by usage count, up to 50)                                                                                                                                         | Up to 32, each at most 64 characters |
| "External ID" | The resource's identifier in an external system; optional                                                                                                                                                                                                                                       | At most 128 characters               |

To edit, click "Edit" on the row in the list, or "Edit" in the top right of the resource detail. Clearing an attribute and saving removes its value; the default is not filled back in. Required attributes cannot be cleared.

The attribute layout differs slightly: the form opened with "New" or "Edit" from the list lays all attributes flat in one "Attributes" group, while the form opened with "Edit" from the resource detail groups them per the model's [detail layout](cmdb-model.md#view-layout), matching the detail page.

Saving is refused in the following cases:

- The name duplicates another resource of the same model, or a value violates the model's [uniqueness rules](cmdb-model.md#unique-rules).
- A required attribute has no value, or a value violates the field's validation rules.
- An attribute of the "Resource reference" type points to a resource that does not exist or is outside your data scope.
- The model is disabled; disabled models cannot take new resources.
- The message "The resource was modified by someone else. Refresh and retry.": someone or a sync task changed the resource after you opened the form; refresh and edit again.

Resources synced from a sync source carry two extra limits: fields owned "Sync (read-only)" are greyed out in the form and maintained by sync, and the "External ID" is what sync reconciles by and cannot be changed — detach from sync first, see [Synced resources](#synced). Field ownership is in [Field owner](cmdb-model.md#field-owner).

## Import {#import}

Use import for bulk entry or bulk update. Import targets the currently selected model, requires the "Import resources" permission, and the model must be enabled.

1. Click "Import", then "Choose a CSV / JSON file".
2. The platform first performs a dry run, listing the action for each row: "Create", "Update", "Unchanged" or "Error"; error rows explain why. Nothing is written in this step.
3. After checking, click "Confirm import". The button is unavailable when every row is an "Error".

### Import rules {#import-rules}

- Matched by name: a row whose name already exists in the model updates; otherwise it creates.
- Updates change only the columns the file provides values for; empty cells and columns absent from the file keep their values. Import therefore cannot clear a value.
- For created rows, fields the file does not provide take the field's default value when one is configured; updated rows get no default backfilled.
- Rows are written independently; one failing row does not affect the others. Rows with the same name in one file are applied to the same resource in order; the later row wins.
- All resources are written first, then relations are created. Resources in the same file can therefore reference each other, regardless of row order.
- Existing resources, the environment you fill in, and the target resources in relation columns must all be within your data scope; otherwise the row fails.

| Limit              | Value |
| ------------------ | ----- |
| Data rows per file | 1000  |
| Relations per row  | 16    |
| Tags per row       | 32    |

Above 1000 rows the whole file is refused with the English message `at most 1000 rows per import request`; split it into several files and import them one by one.

### File format {#import-format}

The first row of a CSV file is the header; the usable columns:

| Column                       | Content                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `name`                       | Resource name, required                                                                                                   |
| `status`                     | Status code: `planning`, `active`, `maintenance`; `retired` is not accepted. Applies to creation only; empty means Active |
| `env`                        | Environment code                                                                                                          |
| `owner`                      | The owner's user ID, not the name. The export file has user IDs in this column; copy from there                           |
| `tags`                       | Tags, semicolon-separated                                                                                                 |
| `externalId`                 | External ID                                                                                                               |
| Field code of a model field  | The corresponding attribute; value formats below                                                                          |
| Columns starting with `rel:` | Relations, see below                                                                                                      |

Value formats for attributes:

- Yes / No: `true`, `false`, `1`, `0`, `yes`, `no`, `y`, `n`, case-insensitive.
- Integer, decimal: numbers.
- JSON: a piece of valid JSON text.
- Multi-select: the actual values of the options, semicolon-separated, for example `web;db`; a JSON array text `["web","db"]` is also accepted. The export file uses the semicolon form.
- Resource reference: the ID of the target resource.
- Other types are written as text as is.

Rows with malformed values report the failing row number as soon as the file is chosen; the file does not enter the dry run.

Relation column headers are written `rel:<type>:<direction>`, plus a `:<target model>` section when the target model must be pinned. The relation type is the relation code; the direction is `outgoing` (the current resource is the source) or `incoming` (the current resource is the target). When the relation type's target is "Any model", the target model must be written. Cells hold target resource names, semicolon-separated. When a target name itself contains a semicolon, use a `rel1:` column with one name per cell.

A minimal example, where `ip` is a field code in the model and `runs_on` a relation code:

```text
name,env,tags,ip,rel:runs_on:outgoing
web-01,prod,web;nginx,192.0.2.10,rack-a-01
web-02,prod,web,192.0.2.11,rack-a-01
```

A JSON file must be an array in the export format; each element has at least `name`, attributes go in `attrs`, relations in `relations`:

```json
[
  {
    "name": "web-01",
    "env": "prod",
    "tags": ["web", "nginx"],
    "attrs": { "ip": "192.0.2.10" },
    "relations": [
      {
        "relationType": "runs_on",
        "direction": "outgoing",
        "targetName": "rack-a-01"
      }
    ]
  }
]
```

> [!TIP]
> The easiest way is to export first, edit the exported file and import it back. The `id`, `version`, `createTime` and `updateTime` columns of an export are ignored on import; no need to delete them.

### Import results {#import-result}

After the import finishes, the top of the dialog gives the counts of created, updated, unchanged and failed rows, and the table lists the result per row.

When the result reports rows that were saved but whose relations were not, the resources themselves are stored and only the relations from the relation columns failed; each row's message gives the reason. Fix it and import those rows again.

Common error causes: a required field without a value, a name or value violating the model's [uniqueness rules](cmdb-model.md#unique-rules), a referenced or related target resource not found, or a resource or environment outside your data scope.

## Export {#export}

Click "Export" and pick a format from the dropdown: CSV, JSON, or the two "(with relations)" variants. The with-relations formats add relation columns and can be imported back as is. The "Export resources" permission is required.

The export matches the current list: only the current model, with the current filters applied. Sensitive fields export as `******`; the owner column holds user IDs.

At most 10000 resources are exported at a time. Beyond that the file contains only the first 10000, with no message on the page. With many resources, narrow with filters first and export in several passes.

## Batch operations {#batch}

Select resources in the list and batch actions appear above the table. The selection persists across pages and is cleared when the filters change.

| Action             | Permission required      | Description                                                                                                                                                                                                                                                |
| ------------------ | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Batch edit"       | "Edit resource"          | Change the owner and environment for all, add or remove tags. Only filled-in items change; empty ones stay as they are, and submitting with nothing filled is refused. Tick "Clear the owner" to remove it. At most 20 tags added and 20 removed at a time |
| "Batch Delete"     | "Delete resource"        | Deletes the selected resources to the recycle bin, same rules as [Delete and the recycle bin](#recycle)                                                                                                                                                    |
| "Batch Transition" | "Change resource status" | Moves the selected resources to one same status                                                                                                                                                                                                            |
| "Link to…"         | "Manage relations"       | Links the selected resources to one same target in one go. Pick the "Relation" first, then the "Target resource". Hidden when the current model has no applicable relation type                                                                            |

Batch edit, batch delete and batch transition run per resource. A message gives the counts of successes and failures; with failures, the dialog lists each failed resource and the reason, and the successful part has already taken effect.

A few things to note:

- The "Batch Transition" dropdown always lists all four statuses without filtering by each resource's current status; resources that violate the [fixed routes](#transition) end up in the failure list.
- Batch retiring does not list the related resources that will retire with it; cascade retire happens all the same. When unsure, retire them one by one in the resource detail.
- "Link to…" is all-or-nothing: if even one selected resource does not fit the relation type's endpoints or cardinality, none are linked. Already linked resources are skipped automatically. At most 100 resources are linked at a time.

## Resource detail {#detail}

Click a resource name to open the detail. The top shows the name, status, model, environment, owner, tags and update time; the buttons on the right:

| Button             | Permission required      | Description                                                          |
| ------------------ | ------------------------ | -------------------------------------------------------------------- |
| "Detach from sync" | "Edit resource"          | Only synced resources have it, see [Synced resources](#synced)       |
| "Edit"             | "Edit resource"          | See [Create and edit](#create)                                       |
| "Change status"    | "Change resource status" | See [Change status](#transition). Retired resources lack this button |

When the model has a `hostname` or `ip` field (hosts, network devices and the like) and you can use log search, the info line at the top also has "View log": it jumps to log search with the `hostname` attribute (or the resource name when absent) as the host name. When the name recorded in the logs differs, nothing is found; remove that condition and use another one. Where the button appears is in [Entries on other pages](telemetry-overview.md#entries).

The rest is organised in tabs.

### Attributes {#attrs}

"Basic info" holds the source, external ID, version and creation time. The version starts at 1 and increments with every change. A source of "Manual" means created by hand or imported; resources synced from a sync source show the source's name plus a "Last synced" time, with a "Source deleted" mark when the sync source has been deleted.

Below, the model's attributes are listed by group:

- When a field name carries a question-mark icon, hover over it to see whether the field is owned "Sync (read-only)" or "Sync (overridable)".
- Sensitive fields carry a "Sensitive" mark and show `******`.
- Attributes of the resource-reference type show as links; click to open the referenced resource.
- Deprecated fields are not shown.

Groups and order come from the model's detail layout, see [Detail layout](cmdb-model.md#view-layout). Fields placed in no group fall under "Others".

When you have Kubernetes permission and one of the resource's attribute values is an IP that happens to be a node address of a visible cluster, the bottom of the tab gains "Cluster and workloads", listing the cluster, the node and the workloads on that node — useful to judge what taking the host offline would affect.

When a bill line is linked to this resource (matched by the cloud resource identifier) and you have the Cost Overview or Resource Cost menu permission, the bottom of the tab gains "Cost", showing the payable amounts and the total of the recent months. It is hidden when nothing is linked to a bill or the resource's cost is outside your [data scope](cost-overview.md#scope).

### Relations {#relations}

Each panel matches one relation direction; the count of linked resources follows the title, the panel names the target model, and the table lists the linked resources. With the "Manage relations" permission you can:

- "Link existing": search and pick one or more existing resources to link. Pick the model first when the target is "Any model". At most 100 at a time; if any one of them does not satisfy the relation type, none are linked this time; already linked ones are skipped automatically.
- "Create and link": create a target resource on the spot and link it. The button exists only when the target model is fixed and you have the "Create resource" permission.
- "Move": moves this row's relation to another resource, for example moving a component from one host to another.
- "Unlink": removes the relation only, not the resource.

How many can be linked is decided by the relation type's cardinality:

| Cardinality  | Limit                                                               |
| ------------ | ------------------------------------------------------------------- |
| One to one   | Each source links one target; each target belongs to one source     |
| One to many  | One source may link many targets; each target belongs to one source |
| Many to many | Unlimited                                                           |

Exceeding the cardinality, endpoints that do not match the relation type, or linking a resource to itself are all refused. Creating and removing a relation each leave one record in the change history of both resources.

When the tab has no panels and shows "No related resources", the model's detail layout has no relation panel configured, or no relation type applies to this model. A panel lists only the target resources within your data scope, and the count covers only those.

### Topology {#topology}

"Topology" draws the related resources around the current one: those pointing at it on the left, those it points to on the right.

- "Depth" offers 1 to 3 levels, defaulting to 2.
- The direction is "All", "Upstream" or "Downstream".
- Scroll to zoom, drag to pan; the bottom right corner can zoom in, zoom out and fit the view.
- Hover a node to see its model, status and environment; click a node to open that resource.

When "Node limit reached" appears, only part of the relations was drawn. Reduce the depth, or go back to the "Relations" tab for the full list.

### History {#history}

"History" lists every change of this resource: time, action, operator, source and what changed. The meaning of each action is in [Resource change audit](cmdb-overview.md#audit).

- "Changes" only lists which fields changed. Click the expand icon at the start of a row to see each field's value before and after. Created and removed relations show the target resource directly and cannot be expanded.
- "Source" is "Manual", "Assistant" or "Sync · source name".
- Click "State then" on a row to see the resource's name, status, environment, tags and attributes at the moment right after that change. This look-back does not include relations. A notice appears when the resource was in the recycle bin at that moment.

"State then" reaches back at most 365 days. When the changes since that moment exceed 2000, it cannot go back either; pick a more recent record.

The history is kept for 365 days by default, see [Resource change audit](cmdb-overview.md#audit).

### Alerts and incidents {#alerts-incidents}

With the matching permissions, the detail also gains "Alerts" and "Incidents" tabs listing the alerts and incidents related to this resource.

## Change status {#transition}

Click "Change status" in the top right of the resource detail, pick the target status and confirm. The dropdown lists only the statuses reachable from the current one:

| Current       | Can change to            |
| ------------- | ------------------------ |
| "Planning"    | "Active", "Retired"      |
| "Active"      | "Maintenance", "Retired" |
| "Maintenance" | "Active", "Retired"      |
| "Retired"     | No further change        |

Retiring handles its related resources as decided by the relation type's retire policy; what the policies mean is in [Create a relation type](cmdb-model.md#create-relation-type):

- This resource is the source and the relation's policy is "Cascade retire": related targets not yet retired are retired too, continuing down their own relations.
- This resource is the source, the relation's policy is "Block retire" and such a relation still exists: retiring is refused. When a downstream resource retiring along with it carries such a relation, the whole change is refused too.
- Relations where this resource is only the target are unaffected.

The change is refused, and nothing at all changes, in the following cases:

- A "Block retire" relation as described above exists. First unlink these relations on the "Relations" tab, or switch the relation type's policy to "Cascade retire".
- Among the downstream resources that would retire with it are some outside your data scope. Have someone with permission do the retiring.
- The resource was changed by someone else or by sync after you opened the page. Refresh and retry.

> [!WARNING]
> Once retired, a resource cannot be changed back from the page. The confirmation dialog lists the direct downstream resources that will retire with it, at most 20 per relation; deeper ones are not listed. Read carefully before confirming.

Status can also be driven by ticket approval: with "Automatically change resource status" configured on a ticket template, an approved ticket moves the resources chosen in its form to the specified status. The rules (including the cascading on retire) are the same as here, and the source in the history reads `ticket:<ticket number>`. How to configure it is in [Handling and automatic actions](ticket-admin.md#handler).

After a retire takes effect, every retired resource (including the downstream ones retired with it) sends a `cmdb.ci.retired` notification to its owner; resources without an owner go to the notification routes. How notifications are delivered is in [Notifications overview](notify-overview.md).

Every change to a resource (create, edit, status change, delete, restore, relation change) tells the monitoring module to refresh its resource index immediately, so after changing a matching attribute such as the IP, new alerts attach to the resource within seconds; changes written by sync take effect within 30 seconds at the latest.

Sync changes statuses too: a resource that disappeared from the sync source is retired automatically after the grace period, and when a resource retired that way reappears in the source, sync switches it back to "Active". Resources retired manually are never switched back. See [How sync works](cmdb-sync.md#how-it-works).

## Delete and the recycle bin {#recycle}

Click "Delete" on a row in the list, or select rows and use "Batch Delete". Two kinds of resources cannot be deleted:

- Resources that still have relations; unlink them first.
- Resources pointed to by another resource's "Resource reference" field; change those references first.

In a batch delete such resources are listed in the failure list; the rest are deleted as usual.

Deleted resources go to the recycle bin:

1. Click "Recycle bin" in the toolbar; the list switches to deleted resources, gains a "Deleted at" column and can be filtered the same way.
2. Click "Restore" on the row of the resource to recover.
3. Click "Back to list" to return to the normal list.

Restoring fails with a reason in the following cases; deal with it and retry:

- The name, or a field used by a unique rule, is already taken by another resource.
- The model is disabled. Enable it first.

The recycle bin entry requires the "Delete resource" or "Permanently delete resource" permission; "Restore" requires "Delete resource".

Resources in the recycle bin are never cleaned up automatically; when you are sure they are not needed, delete them permanently:

1. Click "Delete permanently" on a row in the recycle bin, or select several and click "Delete permanently" above the table.
2. Confirm again in the dialog.

Permanent deletion requires the separate "Permanently delete resource" permission; "Delete resource" alone is not enough. No preset role carries it; an administrator has to grant it. It applies only to resources in the recycle bin and within your data scope; resources still pointed to by another resource's "Resource reference" field cannot be deleted permanently. The batch action runs per resource; failures list their reasons and the rest are deleted as usual.

> [!WARNING]
> Permanent deletion cannot be undone. The resource's earlier change records are no longer shown; [Resource Changes](cmdb-overview.md#audit) keeps only one "Permanent delete" record with the basic information — name, model, environment, owner — and the operator, without attribute values.

As long as the recycle bin still holds resources of a model, the model cannot be deleted, see [The model cannot be deleted](cmdb-model.md#faq-delete-model).

## Synced resources {#synced}

Resources synced from a sync source work the same as manually entered ones, with these differences:

- Fields owned "Sync (read-only)" and the "External ID" cannot be edited by hand, see [Create and edit](#create).
- The name carries a "Stale" tag, meaning it has not been seen for several consecutive sync intervals (3 by default). Hover the tag to see the reason and the last sync time: the sync source was deleted, the sync source is disabled, its last sync failed, or it was simply not seen for several intervals (for example the resource changed type in the source, or a region / resource type was skipped by the empty-result protection). Check the source's state in [Sync](/cmdb/sync); the "Stale" column of the sync source list jumps straight to this source's stale resources. Retiring does not clear an existing stale mark, and it never makes a resource stale: a resource that went stale first and was retired afterwards (with the default settings, every resource auto-retired after disappearing from the source is one of these) keeps the mark until a sync sees it again.
- Stale is only a mark; the status does not change because of it: the platform cannot tell whether the resource is really offline or collection failed, so it never auto-retires it. Once you confirm the resource is offline, select it and retire it with "Batch Transition"; when the collection problem is fixed, the mark clears on the next sync that sees it. A platform administrator can enable the stale reminder so owners get a notification, see [Edit and delete](cmdb-sync.md#edit-delete).
- The status may be changed by sync, see [Change status](#transition).
- The detail has an extra "Detach from sync" button in the top right.

- A resource managed by a [provisioning stack](provision-stack.md) shows "Managed by stack" in its details. Its name and sync-written fields follow the declaration in the stack and cannot be changed here, and it can be neither retired, deleted nor detached from sync by hand: change the stack's configuration and apply; once it is deleted in the cloud, cloud collection retires the record. Retiring another resource is refused as a whole when the cascade would reach it. Environment, owner, tags and manually maintained fields can still be changed.
- Cloud resources collected from Alibaba Cloud and Tencent Cloud carry a "云上标签" (cloud tags) field: the resource tags on the cloud vendor side (at most 64; overlong values are truncated), read-only.

After detaching from sync:

- The resource goes back to manual maintenance, its source becomes "Manual" and its external ID is cleared.
- Sync no longer updates it, nor does it auto-retire when it stops appearing in the source.
- Its sync-created relations are kept and become manually maintained relations.
- If the source still reports this device, the next sync treats it as a new resource; with a name clash it lands in the [sync conflict](cmdb-sync.md#conflicts) list. You can then use "Claim" to hand it back to sync.

## FAQ {#faq}

### The model I need is missing on the left {#faq-model-missing}

The left side shows only enabled models within your data scope. When the model is disabled, enable it in [Models](/cmdb/model); when it is out of scope, ask an administrator to adjust the [data scope](cmdb-model.md#scopes).

### Creation reports a duplicate value {#faq-unique}

Two possibilities: the name duplicates another resource of the same model, or the model has a unique rule and the rule's field values must differ from existing resources. Search with the value from the message first to check whether the same device is already registered. The rules are in [Uniqueness rules](cmdb-model.md#unique-rules).

### A newly added field does not show in the list {#faq-column}

A field becomes a list column only with "In list" enabled. If it still does not show, check whether the column settings at the top right of the table hide it.

### Some fields of a synced resource cannot be edited {#faq-sync-readonly}

Those fields are owned "Sync (read-only)" and their values are written by sync. To maintain them by hand, have a model administrator switch the owner to "Sync (overridable)" or "Manual", or detach this resource from sync, see [Synced resources](#synced).
