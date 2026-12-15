# Container platform overview

The container platform manages multiple Kubernetes clusters in one place: add clusters, view and operate the resources inside them, install applications with Helm, and keep change approval, operation audit and access credentials under control. It sits under the "Infrastructure" group of the top navigation.

This page covers the menu structure, the two permission layers, and how cluster / namespace switching works. The hands-on details are in:

- [Clusters, nodes and namespaces](k8s-cluster.md)
- [Browsing and operating resources](k8s-workload.md)
- [Helm applications](k8s-app.md)
- [Change approval, credentials and audit](k8s-governance.md)

## Menus at a glance {#menus}

| Menu                                                 | Pages included                                                                                                                                                                                                                                                         | Purpose                                              |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [Clusters](/k8s/cluster)                             | Clusters                                                                                                                                                                                                                                                               | Add, edit and remove clusters, check connectivity    |
| [Nodes](/k8s/node)                                   | Nodes                                                                                                                                                                                                                                                                  | Scheduling switch, drain, labels and taints of nodes |
| [Namespaces](/k8s/namespaces)                        | Namespaces                                                                                                                                                                                                                                                             | Create namespaces, set quotas                        |
| Workloads                                            | [Workloads](/k8s/workloads/list), [Jobs](/k8s/workloads/jobs), [CronJobs](/k8s/workloads/cron-jobs), [Pods](/k8s/workloads/pods), [Services](/k8s/workloads/services), [Ingresses](/k8s/workloads/ingresses), [Autoscalers](/k8s/workloads/horizontal-pod-autoscalers) | Day-to-day releases and troubleshooting              |
| Network                                              | [Network policies](/k8s/network/network-policies), [Ingress classes](/k8s/network/ingress-classes), [Endpoint slices](/k8s/network/endpoint-slices)                                                                                                                    | Network resources                                    |
| Configuration                                        | [Secrets](/k8s/config/secrets), [ConfigMaps](/k8s/config/config-maps), [Service accounts](/k8s/config/service-accounts)                                                                                                                                                | Configuration and credentials                        |
| Storage                                              | [Volume claims](/k8s/storage/persistent-volume-claims), [Volumes](/k8s/storage/persistent-volumes), [Storage classes](/k8s/storage/storage-classes)                                                                                                                    | Storage resources                                    |
| Access control                                       | [Roles](/k8s/access-control/roles), [Role bindings](/k8s/access-control/bindings)                                                                                                                                                                                      | In-cluster RBAC objects                              |
| [Custom resources](/k8s/custom-resource-definitions) | Custom resources                                                                                                                                                                                                                                                       | CRDs in the cluster                                  |
| [Resource Browser](/k8s/resource)                    | Resource Browser                                                                                                                                                                                                                                                       | Browse any resource in the cluster by type           |
| [Apps](/k8s/app)                                     | Releases, Helm repositories                                                                                                                                                                                                                                            | Install, upgrade and roll back apps with Helm        |
| Events & Inspection                                  | [Events](/k8s/event), [Inspection](/k8s/inspection)                                                                                                                                                                                                                    | Searching abnormal events, cluster health checks     |
| Changes & Credentials                                | [Change Orders](/k8s/change), [Access Tokens](/k8s/kubeconfig)                                                                                                                                                                                                         | Where change approvals go, time-limited kubeconfigs  |

The operation audit and terminal session recordings of the container platform are not here; they are in [Container Operations](/audit/k8s) under Audit.

"Events & Inspection" and "Changes & Credentials" are each one menu entry. After opening one, tabs at the top of the page switch between the two pages; only the tabs you have permission for are shown.

Opening `/k8s` directly lands on the first page you have permission for, in this order: Workloads, Secrets, Apps, Resource Browser, Clusters, Events & Inspection, Changes & Credentials.

Resources on the pages use these terms, which correspond to Kubernetes kinds as follows:

| Page term   | Kubernetes kind | Page term    | Kubernetes kind         |
| ----------- | --------------- | ------------ | ----------------------- |
| Deployment  | Deployment      | Service      | Service                 |
| StatefulSet | StatefulSet     | Ingress      | Ingress                 |
| DaemonSet   | DaemonSet       | Autoscaler   | HorizontalPodAutoscaler |
| Job         | Job             | ConfigMap    | ConfigMap               |
| CronJob     | CronJob         | Secret       | Secret                  |
| Pod         | Pod             | Volume claim | PersistentVolumeClaim   |

## Two layers of permissions {#permissions}

What you can do in the container platform is decided by two layers of permissions together. The two layers do not affect each other; without either one, nothing works.

### Page and button permissions {#menu-permission}

This layer decides which pages you can open and which action buttons you see. An administrator ticks them in a role, see [Grant permissions to a role](system-role.md#grant).

The page permissions are "Clusters", "Workloads", "Configuration", "Resource Browser", "Apps", "Events", "Inspection", "Change Orders" and "Access Tokens", plus "Container Operations" in Audit. Menu pages and permission items do not correspond one to one:

| Page permission               | Pages it opens                                                                                                   |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Clusters                      | Clusters, Nodes, Namespaces                                                                                      |
| Workloads                     | Workloads, Jobs, CronJobs, Pods                                                                                  |
| Configuration                 | Services, Ingresses, Secrets, ConfigMaps and the three pages under Storage                                       |
| Resource Browser              | Autoscalers, the three pages under Network, Service accounts, Access control, Custom resources, Resource Browser |
| Apps                          | Apps                                                                                                             |
| Events / Inspection           | The matching tabs of Events & Inspection                                                                         |
| Change Orders / Access Tokens | The matching tabs of Changes & Credentials                                                                       |

Resource detail pages have no page permission of their own: open one by clicking a name in a list, or open an address someone sent you; whether you can see the content is decided by the data scope.

Each action button also has a button permission, for example "Scale", "Restart", "Roll back", "View logs", "Web terminal" and "Reveal Secret values". Without the permission the button is not shown. Create, edit and delete are grouped by resource type into three button permissions:

- Deployments, StatefulSets, DaemonSets, Jobs, CronJobs, Pods: "Create workload / trigger CronJob", "Edit workload (YAML, image, pause rollout)" and "Delete workload / evict Pod".
- Services, Ingresses, ConfigMaps, Secrets, volume claims, volumes and storage classes: "Create / edit / delete network & config resources".
- All other types (including custom resources; nodes and namespaces excepted — they use their own button permissions under "Clusters"): "Create / edit / delete other resources".

### Data scope {#data-scope}

This layer decides how much you can do in which clusters and which namespaces. It is configured on the "Kubernetes scope" tab of the role permission page as "cluster + namespace + level", see [Kubernetes data scope](system-role.md#k8s-scope). There are four levels: "Read-only", "Developer", "Namespace admin" and "Cluster admin"; "Cluster admin" can only be granted for all namespaces.

A data scope takes effect about 10 seconds after saving. Whether an operation on an object finally succeeds is decided by the cluster against your data scope: with the button but an insufficient scope, the operation fails with "Permission denied (the cluster rejected the operation)".

When a user has several roles, the data scopes of the roles take effect merged together; disabled roles do not count. Within one cluster, the effective data scope decides both which namespaces you can see and which of the events, inspection findings, change orders and audit records you can see.

> [!NOTE]
> With a page permission but no data scope, the page opens but shows "No cluster available: add a cluster, or ask an administrator for a Kubernetes data scope".

When the administrator has opened permission requests and you have the "Change Orders" page permission, a "Request permission" action appears next to the no-cluster or no-visible-namespace notice, see [Request permission](k8s-governance.md#request-permission).

### What each level allows {#levels}

The platform syncs each level into the cluster as an authorization; every level corresponds to one Kubernetes role. The table below follows the default rules of the built-in Kubernetes roles; when a cluster has modified them, the cluster's actual rules apply.

| Level             | Role in the cluster                             | Can do                                                                                                                                                                                                                                                                                                             | Cannot do                                                                                                             |
| ----------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| "Read-only"       | `view`                                          | View most resources in the namespace, view logs                                                                                                                                                                                                                                                                    | Any write; terminal, file transfer, debug containers; viewing Secrets, roles and role bindings; viewing Helm releases |
| "Developer"       | `edit`, plus permission to add debug containers | Everything of "Read-only"; create, edit and delete workloads, jobs, services, ingresses, ConfigMaps, Secrets, volume claims, autoscalers and other namespaced resources; scale, restart, roll back, evict; terminal, file transfer, debug containers; install and upgrade Helm apps                                | View or change roles and role bindings; change the namespace quota                                                    |
| "Namespace admin" | The platform-maintained `reborn:ns-admin`       | Everything of "Developer"; view roles and role bindings                                                                                                                                                                                                                                                            | Create, change or delete roles and role bindings; change the namespace quota                                          |
| "Cluster admin"   | `cluster-admin`                                 | Every operation in the cluster, including the scheduling switch, drain, labels and taints of nodes; creating and deleting namespaces and setting quotas; writes to cluster-scoped resources such as volumes, storage classes, custom resource definitions and cluster roles; and writes to roles and role bindings | None                                                                                                                  |

A few notes:

- "Namespace admin" lacks the write permission on roles and role bindings that the built-in Kubernetes `admin` has. This is a deliberate restriction: otherwise the holder could create another authorization for themselves that would stay valid after the platform withdraws the data scope.
- "Read-only", "Developer" and "Namespace admin" also receive read-only access to cluster-scoped resources: nodes, namespaces, volumes, storage classes and custom resource definitions. The namespace picker still lists only the namespaces you have a data scope for.
- A data scope can cover a single namespace or all namespaces; "Cluster admin" can only cover all namespaces.
- A super administrator of the platform is effectively "Cluster admin" on every cluster and needs no data scope.

### How data scopes reach the cluster {#scope-sync}

The platform does not make permission decisions in place of the cluster. It syncs the data scope into the cluster's own authorizations and then accesses the cluster as you:

1. The administrator saves the data scope.
2. The platform creates the matching role bindings for the role in every cluster involved. The sync progress shows in the "Scope sync" column of [Clusters](/k8s/cluster): "Syncing", "Synced" or "Error".
3. For every operation you make on a page, the platform forwards it to the cluster as you, and the cluster allows or refuses it based on these bindings.

The objects the platform creates in the cluster all start with `reborn:` and carry the label `app.kubernetes.io/managed-by=reborn`, for example the roles `reborn:cluster-view`, `reborn:ns-admin` and `reborn:debug`, and the role bindings. Do not edit or delete them by hand; the platform maintains only the objects it created and never touches the cluster's existing authorizations.

In the cluster's own audit log, platform users appear as `reborn:` followed by the user ID.

When "Scope sync" shows "Error", a user's permissions on this cluster may not be up to date, see ["Scope sync" stuck on Error](k8s-cluster.md#faq-scope-sync).

### How levels and button permissions work together {#level-and-button}

An operation must satisfy three conditions at once: the page it lives on opens, you have the button permission for the operation, and your level on the target cluster and namespace is high enough. The minimum level for common operations:

| What you want to do                                                            | Button permission needed                                                                                      | Minimum level   |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- | --------------- |
| View lists and details                                                         | None, only the page permission                                                                                | Read-only       |
| View logs                                                                      | "View logs"                                                                                                   | Read-only       |
| View Secrets                                                                   | None, only the "Configuration" page permission; revealing values additionally needs "Reveal Secret values"    | Developer       |
| Create, edit, delete namespaced resources                                      | Create / edit / delete of the resource type                                                                   | Developer       |
| Scale, restart, roll back, evict                                               | "Scale", "Restart", "Roll back", "Delete workload / evict Pod"                                                | Developer       |
| Web terminal, file transfer, debug container                                   | "Web terminal", "File transfer", "Debug container"                                                            | Developer       |
| Open the cluster terminal (`kubectl` command line)                             | "Cluster terminal"; what you can do inside it depends on your level in each namespace                         | Read-only       |
| Install, upgrade, roll back, uninstall Helm apps                               | The matching button permissions under "Apps"; viewing a release needs no button permission but the same level | Developer       |
| View roles and role bindings in a namespace                                    | None, only the "Resource Browser" page permission                                                             | Namespace admin |
| View cluster roles and cluster role bindings                                   | None, only the "Resource Browser" page permission                                                             | Cluster admin   |
| Change the quota of a namespace                                                | "Edit namespace"                                                                                              | Cluster admin   |
| Create, delete namespaces                                                      | "Create namespace", "Delete namespace"                                                                        | Cluster admin   |
| Cordon, drain, labels and taints of nodes                                      | The matching button permissions under "Clusters"                                                              | Cluster admin   |
| Writes to volumes, storage classes, custom resource definitions, cluster roles | Create / edit / delete of the resource type                                                                   | Cluster admin   |
| Create, change, delete roles and role bindings                                 | "Create / edit / delete other resources"                                                                      | Cluster admin   |

The three kinds of missing permission show up differently:

| What is missing   | What you see                                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Page permission   | The page is not in the menu                                                                                                |
| Button permission | The page opens, but the button is not there                                                                                |
| Level             | The button is there; clicking it shows "Permission denied (the cluster rejected the operation)", or the list does not load |

> [!NOTE]
> Operations such as adding a cluster, editing a cluster and managing Helm repositories act on the registration in the platform, not on objects in the cluster; they need only the button permission, not a level. Issuing a kubeconfig requires the cluster to be inside your data scope, and the credential issued carries the permissions of your level.

## Switch cluster and namespace {#scope}

Most pages have two pickers above the table: cluster on the left, namespace on the right.

- The cluster picker lists only the enabled clusters you have a data scope for, grouped by environment; clusters without an environment fall under "No environment". You can search by name or display name. The dot before the name shows connectivity: green is online, red is unreachable, grey is unknown.
- The namespace picker lists only the namespaces you have permission for, and can be searched. With permission on the whole cluster you can pick "All namespaces".
- Cluster-scoped resources such as nodes, volumes and storage classes have only the cluster picker.
- Clusters, Helm repositories, Events, Change Orders and Access Tokens do not follow the pickers; they have their own filters.

Your choice is written into the address bar: send the address to a colleague and they open the same cluster and namespace (they need the matching data scope too). The browser also remembers your last choice and selects it automatically the next time you enter:

- Cluster: the one named in the address bar wins, then the last one used; with neither, the first in the list.
- Namespace: the one named in the address bar wins, then the last one you used in this cluster; with neither, someone with permission on the whole cluster lands on "All namespaces" and everyone else on the first namespace they have permission for.

After switching cluster or namespace, the page reloads; drawers and dialogs that are already open close.

Several notices can appear at the top of the page:

- "Cluster unreachable": the platform cannot connect to this cluster; the failure reason is shown below. Contact the cluster's administrator; how to troubleshoot is in [The cluster shows as unreachable](k8s-cluster.md#faq-unreachable).
- "You have no visible namespace in this cluster": you have no namespace data scope in this cluster. A refresh icon ("Reload clusters and namespaces") sits next to the cluster picker; click it once the administrator has configured the data scope, no full page refresh needed.
- "You only have access to some namespaces. Showing: …": you picked all namespaces but have permission for only some of them.
- "Changes on this cluster need approval…": writes on this cluster must pass approval first, see [Change approval](k8s-governance.md#approval).

## Protection for production environments {#prod}

When a cluster's "Environment" is `prod`, `production`, `prd` or `live` (case-insensitive), it is treated as production:

- Destructive operations — delete, restart, scale to 0, evict, drain, uninstall an app — ask you to type the resource name (for namespaced resources, `namespace/name`) in the confirmation dialog before you can confirm; bulk operations ask for the number of selected items.
- The session tab of the terminal panel carries a "PROD" marker.

Whether or not the environment is production, the confirmation dialog always names the cluster the target lives in; check it before acting.

The "Environment" is changed when editing the cluster in [Clusters](/k8s/cluster); after saving, the new value decides.

## Integration with other modules {#integration}

| Module        | How they work together                                                                                                                                                                                                             | Where to configure                                                          |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| System        | Page and button permissions and data scopes are all configured on roles                                                                                                                                                            | [Roles and permissions](system-role.md)                                     |
| Monitoring    | Once a cluster is linked to a monitoring datasource, the "Metrics" tab of the resource detail shows metrics                                                                                                                        | [Monitoring, events and advanced settings](k8s-cluster.md#connect-advanced) |
| Notifications | A cluster becoming unreachable and recovering, Warning events with the configured reasons, inspection reports and the results of change orders all raise notifications, delivered by the routes and subscriptions of Notifications | [Event notifications](k8s-cluster.md#event-notify)                          |
| Tickets       | Change approval and self-service requests each raise a ticket that follows the ticket template's workflow; the result is written back to the change order                                                                          | [Change approval](k8s-governance.md#approval)                               |
| CMDB          | The node detail shows host resources with the same internal IP                                                                                                                                                                     | [Nodes](k8s-cluster.md#node)                                                |
| Audit         | Writes, revealing Secret values, terminal sessions and the like are recorded in Container Operations                                                                                                                               | [Operation audit](k8s-governance.md#audit)                                  |

## FAQ {#faq}

### The container platform is missing from the menu {#faq-no-menu}

Your role has no page permission of the container platform at all. Ask an administrator to tick the needed pages as in [Grant permissions to a role](system-role.md#grant).

### The page opens, but the cluster picker is empty {#faq-no-cluster}

Either no cluster has been added yet, or your role has no data scope configured. For the former see [Connect a cluster](k8s-cluster.md#connect); for the latter see [Data scope](#data-scope).

### The button is there, but clicking it says no permission {#faq-forbidden}

Button permissions and data scopes are two layers. You have this button's permission, but your level on the current cluster or namespace is not high enough. Check the required level against [How levels and button permissions work together](#level-and-button), then ask an administrator to adjust the data scope. When permission requests are open, you can also [request permission](k8s-governance.md#request-permission) yourself.

### "Auto-refresh stopped" appears above the list {#faq-watch}

The list's auto-refresh was interrupted, either by missing permission or by more concurrently open connections than the limit allows. Click the notice to turn auto-refresh back on, or click the refresh icon to refresh manually.
