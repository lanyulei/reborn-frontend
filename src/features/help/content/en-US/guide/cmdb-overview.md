# CMDB overview

The CMDB registers the resources you manage — hosts, network devices, cloud resources, components and so on — and the relations between them. This page introduces the basic concepts, where each feature is, what permissions it needs, and how to use global search, statistics and the change audit.

## Basic concepts {#concepts}

- Model: the data structure of one kind of resource, for example 「云主机」. A model defines which fields these resources have and which models they can relate to. Models belong to groups and come in two kinds, "Built-in" and "Custom".
- Resource instance: one concrete resource registered under a model, "resource" for short. Every resource carries the basic information of name, status, environment, owner and tags, plus the attributes the model defines. Names must be unique within a model.
- Relation type: the relation that can exist between two kinds of models, for example hosts and components. It has a forward and a backward name, shown in the details of the resource at each end.
- Relation: one connection between two concrete resources established under a relation type.
- Sync source: the connection settings for one cloud account or virtualisation platform. The platform syncs resources from a sync source on a schedule, so nothing has to be entered by hand.
- Source: how the resource was registered. Manually created and imported ones are "Manual"; synced ones show the sync source's name.
- Data scope: limits, per role, which models and environments of resources can be seen.

Resources have four statuses: "Planning", "Active", "Maintenance" and "Retired". Statuses can only move along fixed routes, see [Change status](cmdb-ci.md#transition).

## Where the pages are {#entries}

The CMDB sits in the "Infrastructure" group of the top navigation; the left sidebar, in order:

- [Global search](/cmdb/search): find resources by keyword across all models.
- [Instances](/cmdb/ci): view, enter, import, export and batch-manage resources per model, see [Resource instances](cmdb-ci.md).
- [Model Relations](/cmdb/topology): see the relations between models as one graph, see [Model relation graph](cmdb-model.md#model-graph).
- [Models](/cmdb/model): maintain models, fields, relation types and data scope, see [Models and relations](cmdb-model.md).
- [Sync](/cmdb/sync): maintain sync sources, trigger syncs and resolve sync conflicts, see [Resource sync](cmdb-sync.md).
- [Statistics](/cmdb/stats): resource distribution, change trend and data quality.

Change records of resources live separately in [Resource Changes](/audit/cmdb) in the Audit center.

## Permissions {#permissions}

Menus are shown by permission; menus you have no permission for do not appear. Permissions are assigned by an administrator in [Roles](/system/role), split into menu permissions and the button permissions under each menu. Without a button permission the corresponding button is hidden.

| Menu permission    | Pages it opens                                       | Button permissions                                                                                                                                                                                |
| ------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Instances"        | "Global search", "Instances" and the resource detail | "Create resource", "Edit resource", "Change resource status", "Delete resource", "Permanently delete resource", "Manage relations", "Import resources", "Export resources"                        |
| "Models"           | "Models", "Model Relations" and the model detail     | "Create model", "Edit model", "Delete model", "Manage fields", "Manage relation types", "Configure detail layout", "Configure data scope", "Export model definitions", "Import model definitions" |
| "Sync"             | "Sync"                                               | "Create sync source", "Edit sync source", "Delete sync source", "Trigger sync", "Manage webhook token"                                                                                            |
| "Resource Changes" | "Resource Changes" in the Audit center               | None                                                                                                                                                                                              |

Several button permissions govern more than one button:

- "Edit resource": editing, batch editing, and "Detach from sync" on synced resources.
- "Delete resource": deleting, batch deleting, and "Restore" in the recycle bin.
- "Permanently delete resource": "Delete permanently" in the recycle bin. It is not granted with "Delete resource", no preset role carries it, and an administrator has to tick it separately.
- "Manage fields": creating, editing and deprecating fields, and creating, editing and deleting unique rules.
- "Create model", "Edit model" and "Delete model": also govern creating, renaming and deleting model groups, and adding, editing and deleting entries of the [environment dictionary](cmdb-model.md#envs).
- "Edit sync source": editing sync sources, and "Claim" on sync conflicts (claiming also requires "Edit resource").

"Statistics" has no permission of its own; it is visible with either the "Instances" or the "Resource Changes" menu permission.

> [!NOTE]
> A menu permission does not by itself make resources visible. A resource must also fall within the data scope of one of your roles; a role that has never been given a data scope sees no resources at all. See [Data scope](cmdb-model.md#scopes).

## First use {#getting-started}

1. In [Models](/cmdb/model), check whether the built-in models are enough. When they are not, create a model and define its fields, see [Create a model](cmdb-model.md#create-model).
2. To express relations between resources, create relation types on the "Relation types" tab, see [Relation types](cmdb-model.md#relation-types).
3. Have an administrator configure the visible models and environments for the relevant roles on the "Data scope" tab.
4. Enter resources, by any of the three ways: add a sync source in [Sync](/cmdb/sync) for automatic syncing; import a file in [Instances](/cmdb/ci); or create them one by one by hand.

## How the parts work together {#data-flow}

- Models shape resources: a resource's form, the list columns, the filters and the layout of the detail page all come from the model's fields and detail layout. Change a field and these places change with it.
- Relation types shape relations: whether two resources can be linked, how many links are allowed, and what happens downstream when an upstream resource retires are all defined by the relation type.
- Sync sources write resources: syncing creates and updates resources per the sync source's settings and retires them automatically once they disappear from the source. Data that cannot be written lands in the [sync conflict](cmdb-sync.md#conflicts) list.
- Data scope decides visibility: lists, search, relations, topology, statistics and the change records of a resource contain only the resources within your data scope.
- Every change leaves a trace: changes to resources are recorded in the "History" tab of the resource detail and in [Resource Changes](#audit); changes to models are recorded in the audit's "Schema Changes".

The resource detail also shows data from other modules: with the matching permissions, "Alerts" and "Incidents" tabs appear; when an attribute holds an IP that matches a node of a Kubernetes cluster, the cluster and workloads it belongs to are shown. See [Resource detail](cmdb-ci.md#detail).

## Global search {#search}

[Global search](/cmdb/search) is for when you are not sure which model a resource belongs to.

1. Type a keyword into the search box and click "Search" or press Enter. Keywords are at most 128 characters.
2. Above the results you can filter by model; each model is followed by its number of hits.
3. Each row shows, in order, the resource name and its model, the matched field and the matched value, the status and the environment. Click the resource name to open the detail.

What the keyword matches:

| Matched                                  | Condition                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| Name, external ID, tags                  | Keywords of any length                                                    |
| Attribute values, e.g. IP, serial number | Keywords of at least 3 characters; sensitive field values are not matched |

One search returns at most 50 results. When there are too many, use a more specific keyword, or use the filters in [Instances](/cmdb/ci). The keyword is written into the URL bar; send the URL to a colleague and the same search opens for them.

## Statistics {#stats}

[Statistics](/cmdb/stats) shows the overall state of the resources, from top to bottom:

- Four figures: "Models", "Instances", "Relations" and the number of changes within the selected period.
- Resource breakdown: "By Model", "By Status", "By Environment", "By Source". Resources without an environment fall under "No environment".
- "Data quality": see the next section.
- "Change Trend": changes per day within the selected period.

The period switches at the top of the page: last 7, 30 or 90 days, defaulting to the last 30. It only affects the change count and "Change Trend".

Statistics are computed within your data scope and include only the resources you can see.

When "Statistics API is unavailable" appears at the top of the page, only the model, instance and relation counts and the "By Model" breakdown are shown; the rest is hidden.

### Data quality {#quality}

"Data quality" lists, per model, the number of "In service" resources and how many of them have issues. In service means not deleted and not retired. Issues come in five kinds:

| Column                | Meaning                                                                                                                                                                                                                                                                                                               |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Missing required"    | A field marked required in the model has no value                                                                                                                                                                                                                                                                     |
| "No owner"            | No owner is set                                                                                                                                                                                                                                                                                                       |
| "No relations"        | Not linked to any resource                                                                                                                                                                                                                                                                                            |
| "Stale sync"          | Synced from a sync source but not seen for several consecutive sync intervals (3 by default)                                                                                                                                                                                                                          |
| Not updated in N days | No changes for a long time. The number of days is shown in the column name and is currently fixed at 180. Marking a resource stale also refreshes its updated time, so for 180 days after it goes stale it is not counted here as well; a resource that stays stale for more than 180 days is counted in both columns |

Click a number to open [Instances](/cmdb/ci) showing only the resources of this model with that issue, handy for handling them one by one. An export then contains only these resources as well. Close the notice above the list, or switch to another model, to show all resources again.

### Unregistered monitored targets {#unregistered}

"Unregistered monitored targets" below "Data quality" checks registration completeness: targets that alerted within the last 7 days but match no resource by their alert labels — they exist in monitoring yet were never registered in the CMDB. The matching rule is the same one alerts use to link resources (see [Link resources (CMDB)](monitor-rule.md#advanced-ci)): with the "global default" the `instance` label is used (`ident` when absent), and a custom rule uses the labels it specifies; the value is stripped of the port and lowercased. Rules with linking disabled do not take part, and already registered targets (including those registered after the alert) never appear. This block is not restricted by data scope; it is hidden when the monitoring module is not deployed or there are no alerts.

| Column         | Meaning                                                                |
| -------------- | ---------------------------------------------------------------------- |
| Address / Name | The value from the alert label; copy it directly                       |
| Label          | Which label the value came from: `instance`, `ident` or a custom label |
| Alerts         | Alerts involved in the last 7 days; more alerts rank higher            |
| Rules          | The rules that fired these alerts; at most 5 are listed                |
| Last Alert     | Time of the most recent alert                                          |

At most 200 are listed. Click "New Resource", pick a resource type, and the creation form of [Instances](/cmdb/ci) opens with the value pre-filled as the name; when the match is on an attribute (usually the IP) it is pre-filled there too, and only the name when the type has no such attribute. After saving the target is registered; this block updates itself on the next refresh with no further action.

## Resource change audit {#audit}

[Resource Changes](/audit/cmdb) records who changed what and when, in two tabs; the active tab is kept in the URL (`?tab=`), so refreshing or sharing the link restores it.

Click "Export CSV" at the top left of the list to download all records matching the current filters as a CSV file; above 5000 records, narrow the filters first.

"Instance Changes" records actions on resources:

| Action             | When it is produced                                                           |
| ------------------ | ----------------------------------------------------------------------------- |
| "Create"           | Created manually, created by import, created by sync                          |
| "Update"           | Basic info or attributes changed; claiming and detaching from sync also count |
| "Status change"    | Status changes, including cascading with an upstream retire and sync retires  |
| "Delete"           | Deleted to the recycle bin                                                    |
| "Restore"          | Restored from the recycle bin                                                 |
| "Permanent delete" | Permanently deleted from the recycle bin                                      |
| "Link", "Unlink"   | Relations created and removed; each of the two resources gets one record      |

Filter by "Time", "Name", "Type" (the model), "Action", "Operator" and "Request ID". "Name" searches by resource name.

"Schema Changes" records the creation, update and deletion of groups, models, fields, relation types and unique rules. Deprecating a field is recorded as the field's "Delete". Filter by "Time", "Object Type", "Target", "Type", "Action", "Operator" and "Request ID".

Both tabs work the same way:

- The "Changes" column only lists which fields changed. Click the expand icon at the start of a row to see each field's value before and after. Created and removed relations show the target resource and the relation code directly and cannot be expanded.
- Sensitive field values always show as `******`.
- "Instance Changes" has an extra "Source" column distinguishing a manual change from one written by a sync source.
- With operation log permission the table gains an "Operation Log" column that jumps to the matching entry. Only changes initiated from the UI or the API match an operation log; changes written by sync do not.

A few more points:

- When filtering "Instance Changes" by "Request ID" you must also choose a "Time"; otherwise you are asked to narrow the time range first.
- After a resource is permanently deleted, its earlier change records are no longer shown; only one "Permanent delete" record without attribute values remains. It is visible only to users whose data scope is unrestricted, and it does not appear when filtering by name or type — find it by action, operator or time.
- Change records are kept for 365 days by default and older ones are cleaned up automatically; the same applies to the "History" tab of the resource detail. A platform administrator adjusts the retention in the sync service deployment configuration.

To see the changes of one resource only, open its detail and use the "History" tab, see [History](cmdb-ci.md#history).

## FAQ {#faq}

### The CMDB is missing from the menu, or only some of its pages {#faq-menu}

Menus are shown by permission. Ask an administrator to add the matching menu permissions to your role in [Roles](/system/role), using the table in [Permissions](#permissions).

### Instances opens but the list is empty {#faq-empty}

First check whether the left side lists any models. When there is not a single model, your role usually has no data scope configured, or the scope contains no enabled models; have an administrator configure it in [Data scope](cmdb-model.md#scopes) of Models. When the left side has models but the right side has no data, check the filters and whether a data quality notice sits above the list.

### Global search cannot find a resource that clearly exists {#faq-search}

Check in order:

1. Is the resource within your data scope? Resources outside it never appear in the results.
2. Are you searching for an attribute value? Attribute values match only with at least 3 characters, and sensitive field values are never matched.
3. Has the resource been deleted? Look in the recycle bin of [Instances](/cmdb/ci), see [Delete and the recycle bin](cmdb-ci.md#recycle).
