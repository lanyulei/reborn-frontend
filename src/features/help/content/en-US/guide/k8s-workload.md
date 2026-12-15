# Browsing and operating resources

Workloads, Network, Configuration, Storage, Access control, Custom resources and Resource Browser share one set of pages: list, detail, create, edit and the various actions. This page explains them through Workloads; the other resource types work the same way.

Opening a page needs its page permission, every action needs its button permission, and you need enough data scope on the selected cluster and namespace, see [Two layers of permissions](k8s-overview.md#permissions). Before acting, pick the cluster and namespace above the table, see [Switch cluster and namespace](k8s-overview.md#scope).

## Resource lists {#list}

Taking [Workloads](/k8s/workloads/list) as the example, the tabs at the top switch between "Deployment", "StatefulSet" and "DaemonSet"; [Roles](/k8s/access-control/roles) and [Role bindings](/k8s/access-control/bindings) also use tabs to separate namespace-level from cluster-level objects.

- Filtering: "Search" searches by name, "Status" filters by run state, and "Label selector" filters by label, written like `app=web`.
- Columns: name, status and age, plus columns that vary by resource type; when the namespace is "All namespaces" there is an extra "Namespace" column. Minor columns are hidden by default and can be ticked in the column settings at the top right of the table, next to which you can also change the row density.
- Sorting: click the header of the name, namespace or age column to sort.
- Pagination: 20, 50, 100 or 200 rows per page.
- Refresh: the list refreshes automatically as things change in the cluster; it pauses while the page is in the background and catches up once when you return. "Auto-refresh stopped" means the change subscription broke (no permission, or too many open connections) — click it to restart it; you can also click the refresh icon at the top right of the table at any time.
- Detail: click a name to open that object's detail page.

Hints that may appear above the list:

| Hint                                                  | Meaning                                                                                                                |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| "You only have access to some namespaces. Showing: …" | The namespace is "All namespaces" but your data scope covers only some of them; the list has only those                |
| A red error with "Retry"                              | This load failed. When auto-refresh fails the table keeps the previous data; click "Retry" to load again               |
| "No resources of this kind yet"                       | There are no objects in the current scope and no filters are set. With create permission a create button appears below |

The values of the "Status" filter are shared by all resource types:

| Value         | Meaning                                                                          |
| ------------- | -------------------------------------------------------------------------------- |
| "Healthy"     | Running as expected, for example all replicas ready, pods running                |
| "In progress" | Being created, updated or waiting, for example a rollout not finished            |
| "Abnormal"    | Something failed, for example a crash-looping container or an image pull failure |
| "Unknown"     | The state cannot be read                                                         |
| "Finished"    | Already completed, for example a job that succeeded                              |

Some resource types (mostly custom resources in the Resource Browser) only support label filtering, with no name search, sorting or totals; page through them with "Load more" at the bottom of the table and refresh manually after changes.

### Batch actions {#batch}

After ticking several rows, batch actions appear above the table; click "Clear selection" to clear the ticks.

| Action         | Applies to                            | Button permission             |
| -------------- | ------------------------------------- | ----------------------------- |
| "Bulk restart" | Deployments, StatefulSets, DaemonSets | Restart                       |
| "Bulk delete"  | Every type except nodes               | Delete permission of the type |

1. Tick the rows to act on and click a batch action.
2. The confirmation dialog lists the selected objects; check them and confirm. Production clusters require typing the number of selected objects.
3. The platform executes them one by one in order; an object that fails does not affect the rest. When all succeed you are told the update succeeded; otherwise you see "N succeeded, N failed" together with the reason of the first failure.

On clusters that require approval, batch actions do not run immediately; each object raises its own change order, and at the end you are told "N change orders submitted", see [Change approval](k8s-governance.md#approval).

## Creating resources {#create}

The commonly used resource types provide a form wizard; the other types are created from YAML.

### Create with a form {#create-form}

Prerequisites: the create permission for the resource type, and at least the "Developer" level in the target namespace; persistent volumes, storage classes, IngressClasses, cluster roles and cluster role bindings are cluster-scoped, and roles and role bindings grant access, so they need the "Cluster admin" level.

1. Click "Create" above the table to open the wizard drawer.
2. Fill in the steps, switching with "Next" and "Previous"; you cannot move on while a required field of a step is unfilled or invalid. The steps and fields of each resource type are in [Form fields by resource type](#form-fields).
3. To edit YAML directly, turn on the "Edit YAML" switch at the top of the drawer. What the form already holds is converted to YAML; the YAML kind must match the type being created.
4. On the last step click "Create". Nothing is submitted to the cluster yet; instead a preview drawer opens with the YAML generated from the form, which you can still edit.
5. Click "Preview". The platform asks the cluster to dry-run it; each object shows whether it will be "Create" or "Update", and failures show the reason.
6. After everything passes, click "Apply" — only then is the object really created. "Back to edit" returns to the YAML in the preview drawer; "Cancel" returns to the wizard form with everything still filled in.
7. After a successful submit click "Close"; the wizard closes and the new object appears in the list.

> [!NOTE]
> When an object with the same name already exists, the preview shows "Update" rather than "Create", and applying overwrites it. Watch this column before submitting.

On clusters that require approval, "Apply" produces a change order and the wizard closes, see [Change approval](k8s-governance.md#approval).

The types with a form wizard are: Deployment, StatefulSet, DaemonSet, Job, CronJob, Service, Ingress, autoscaler, Secret, ConfigMap, service account, network policy, IngressClass, EndpointSlice, persistent volume claim, persistent volume, storage class, role, cluster role, role binding and cluster role binding.

### Create from YAML {#create-yaml}

For types without a form wizard (for example custom resources and other types in the Resource Browser), the button above the table is "Create from YAML".

1. Click "Create from YAML" and paste YAML. You can paste several objects separated by `---`, at most 50; objects without a namespace use the current one.
2. Click "Preview". Each object shows whether it will be "Create" or "Update"; failures show the reason. Everything must pass before you can submit.
3. Click "Apply". Submitting stops at the object that errors; the objects after it are marked "Skipped".

## Form fields by resource type {#form-fields}

The wizard steps and key fields are listed below by resource type. A few general conventions:

- "Name" may only contain lowercase letters, digits and hyphens, must start and end with a letter or digit, and is at most 63 characters; names of roles and role bindings may also contain dots and are at most 253 characters. A name cannot be changed after creation.
- "Namespace" defaults to the one selected above the table; cluster-scoped resources do not have it.
- The last step of most wizards is "Advanced settings"; its "Metadata" adds "Labels" and "Annotations", both optional.
- Fields not marked "Required" in the tables can be left empty; the cluster then uses its default.

### Deployments, StatefulSets and DaemonSets {#form-workload}

Steps: "Basics" → "Pod settings" → "Storage settings" → "Advanced settings".

"Basics" has only "Name" and "Namespace", both required.

"Pod settings":

| Field                      | Description                                                                                                                                                 | Default                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| "Pod replicas"             | Integer, minimum 0. DaemonSets do not have it; they run one pod on every matching node                                                                      | 1                            |
| "Container"                | Configure one by one with "Add container"; at least one "worker container" is required and container names must be unique. Fields in the next table         | —                            |
| Update strategy            | Deployments offer "Rolling update (recommended)" and "Recreate"; StatefulSets and DaemonSets offer "Rolling update (recommended)" and "Update on delete"    | Rolling update (recommended) |
| "Max unavailable pods"     | Rolling update settings of Deployments and DaemonSets. Integer or percentage, e.g. `1` or `25%`                                                             | 25%                          |
| "Max surge pods"           | Deployments only. Integer or percentage                                                                                                                     | 25%                          |
| "Min ready seconds (s)"    | DaemonSets only. A pod counts as ready after running stably this long                                                                                       | 0                            |
| "Partition ordinal"        | StatefulSets only. Only pods with an ordinal greater than or equal to it are updated; used for batched rollouts                                             | 0                            |
| "Pod security context"     | Switch. When on, set the run user, group, "Filesystem group", "Supplemental groups", SELinux context, etc.                                                  | Off                          |
| "Pod scheduling rule"      | "Default rule", "Spread", "Pack" or "Custom rule". A custom rule picks "Schedule with target" or "Schedule away from target", and "Preferred" or "Required" | Default rule                 |
| "Graceful pod termination" | Switch. When on, fill the "Grace period (s)"; after it expires the container is force-killed                                                                | Off; 30 s grace              |
| "Metadata"                 | Annotations added to the pod replicas                                                                                                                       | —                            |

Fields of each container (in the dialog opened by "Add container"):

| Field                             | Description                                                                                                                                                             | Default                                   |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Image                             | Required. Image name or path, e.g. `nginx:latest`. For a private image, create an "Image registry credentials" Secret first                                             | —                                         |
| "Container name"                  | Required. Lowercase letters, digits and hyphens, at most 63 characters                                                                                                  | —                                         |
| "Container type"                  | "Worker container" or init container. Init containers run to completion one by one before the worker containers                                                         | Worker container                          |
| "CPU request" / "CPU limit"       | In cores, up to 3 decimals, e.g. `0.5`. The request cannot exceed the limit                                                                                             | Not set                                   |
| "Memory request" / "Memory limit" | In Mi, integer. The request cannot exceed the limit                                                                                                                     | Not set                                   |
| Image pull policy                 | "Prefer local image", "Always pull image" or "Local image only"                                                                                                         | Prefer local image                        |
| "Port settings"                   | Each row has "Protocol", a name and "Container port" (1 to 65535). Port names are at most 15 characters. HTTP / HTTPS are submitted as TCP                              | One HTTP row; the port number is required |
| "Health checks"                   | Switch. Add "Liveness check", "Readiness check" or "Startup check", by "HTTP request", "TCP port" or "Command". Parameters in the next table                            | Off                                       |
| "Lifecycle management"            | Switch. "Post-start action" and "Pre-stop action", same methods as health checks                                                                                        | Off                                       |
| Startup command and "Arguments"   | Switch. One argument per item, e.g. `/bin/sh`, `-c`. Empty runs the image's own command                                                                                 | Off                                       |
| Environment variables             | Switch. Source is "Custom", "From ConfigMap" or "From Secret"; the last two need a "Resource" and a "Key in resource"                                                   | Off                                       |
| "Container security context"      | Switch. Privileged mode, "Allow privilege escalation", "Read-only root filesystem", "Run as non-root only", run user and group, "Capabilities", "Seccomp profile", etc. | Off                                       |
| "Resize policy"                   | Switch. Declares whether an in-place CPU or memory resize is "No restart required" or "Restart container"; Kubernetes 1.35 and above                                    | Off                                       |
| "Sync host time zone"             | Switch. Makes the container use the time zone of its node                                                                                                               | Off                                       |

Parameters of a health check:

| Parameter           | Value                                                |
| ------------------- | ---------------------------------------------------- |
| "Initial delay (s)" | Integer, minimum 0                                   |
| "Timeout (s)"       | Integer, minimum 0                                   |
| "Period (s)"        | Integer, minimum 1                                   |
| "Success threshold" | Minimum 1; must be 1 for liveness and startup checks |
| "Failure threshold" | Minimum 1                                            |

"Storage settings" can be left unset. Three kinds can be added:

| Entry                       | Content                                                                                                                                                                                                                       |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Mount volume"              | "Volume type" picks a persistent volume claim (from the existing ones), an "Ephemeral volume" ("Size limit" required, default 200Mi, the UI warns not to exceed 2Gi) or a "HostPath volume" ("Host path" is an absolute path) |
| "Mount ConfigMap or Secret" | Pick one ConfigMap or Secret; turn on "Select specific keys" to mount only some of its keys                                                                                                                                   |
| "Add volume claim template" | StatefulSets only. Creates one claim per pod: "PVC name prefix", "Storage class", "Access mode" (default ReadWriteOnce), "Volume capacity" (default 10 Gi)                                                                    |

Every volume needs a "Mount path" in each container that uses it (an absolute path starting with `/`) plus a mount mode: read-only, "Read-write" or "Do not mount"; when needed, use "Set sub path" to mount only one subdirectory of the volume.

"Advanced settings":

| Field          | Description                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| "Select nodes" | Pins pods to specific nodes: pick by label with "Add node selector", or pick nodes directly with "Assign nodes". DaemonSets do not have it |
| "Metadata"     | "Labels" and "Annotations" of the workload itself                                                                                          |

> [!TIP]
> For fields the form does not cover (for example combinations of several scheduling constraints, or topology spread), turn on the "Edit YAML" switch and write them directly.

### Jobs and CronJobs {#form-job}

Steps of a Job: "Basics" → "Strategy settings" → "Pod settings" → "Storage settings" → "Advanced settings". A CronJob has the same steps, except "Basics" gains the schedule fields and the namespace item is labelled "Project".

"Strategy settings":

| Field                 | Description                                                        | Default  |
| --------------------- | ------------------------------------------------------------------ | -------- |
| "Max retries"         | Retries before the Job is marked failed, minimum 0                 | 6        |
| "Completions"         | The Job counts as complete after this many pods succeed, minimum 1 | 1        |
| "Parallelism"         | Pods running at the same time, minimum 1                           | 1        |
| "Active deadline (s)" | The Job is ended after it is exceeded, minimum 1                   | No limit |

"Pod settings" holds the "Restart policy" and the containers. The "Restart policy" is "Recreate pod" or "Restart container", defaulting to the former. The container fields are the same as for [workloads](#form-workload), except this step has no replicas, update strategy, scheduling rule, security context or graceful termination.

The schedule fields in the CronJob "Basics":

| Field                     | Description                                                                                                         | Default                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| "Schedule"                | Required. A five-field cron expression, or pick a shortcut: every minute, every 5 minutes, hourly, daily, weekly    | —                                          |
| "Starting deadline (s)"   | How long a missed schedule may still start the Job                                                                  | No limit                                   |
| "Successful jobs to keep" | How many succeeded Jobs to keep                                                                                     | 3                                          |
| "Failed jobs to keep"     | How many failed Jobs to keep                                                                                        | 1                                          |
| "Concurrency policy"      | When the previous run is still going at the next slot: "Allow concurrent runs", "Skip new job" or "Replace old job" | Allow concurrent runs                      |
| "Time zone"               | For example `Asia/Shanghai`                                                                                         | The cluster controller's default time zone |

```text
# Run daily at 02:30
30 2 * * *
```

### Services {#form-service}

Steps: "Basics" → "Service settings" → "Advanced settings".

| Step                | Field                     | Description                                                                                                                                                                                | Default            |
| ------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| "Service settings"  | "Internal access mode"    | "Virtual IP address": assigns a virtual IP inside the cluster; "Internal DNS name": no IP, reachable only through cluster DNS                                                              | Virtual IP address |
| "Service settings"  | "Workload selection"      | Required, at least one selector. Fill the label key and value by hand, or click "Choose workload" to fill them from its labels                                                             | —                  |
| "Service settings"  | Ports                     | At least one. Each row has "Protocol", a name, "Container port" and "Service port" (1 to 65535; "Service port" required). With several ports every one needs a name, at most 15 characters | One row            |
| "Advanced settings" | "External access"         | Switch. Choose NodePort or LoadBalancer. "Internal DNS name" mode cannot be combined with external access                                                                                  | Off                |
| "Advanced settings" | "Node port"               | 30000 to 32767; leave empty and the cluster assigns one                                                                                                                                    | Auto-assigned      |
| "Advanced settings" | "External traffic policy" | Local preserves the client source IP; Cluster forwards within the whole cluster                                                                                                            | Cluster default    |
| "Advanced settings" | "Session affinity"        | Switch. When on, fill the "Maximum session duration (s)", 1 to 86400                                                                                                                       | Off; 10800         |
| "Advanced settings" | "Networking"              | IP families, "Internal traffic policy", "Traffic distribution"                                                                                                                             | Cluster default    |

When the protocol is an application protocol such as HTTP or HTTPS, the submit writes it to the port's appProtocol; the port protocol itself is generated as TCP.

### Ingresses {#form-ingress}

Steps: "Basics" → "Routing rules" → "Advanced settings".

There must be at least one routing rule. Click "Add routing rule"; the fields of each rule:

| Field            | Description                                                                                                | Default |
| ---------------- | ---------------------------------------------------------------------------------------------------------- | ------- |
| "Host"           | Empty matches all hosts; a wildcard host starting with `*.` works too. Required when the protocol is HTTPS | —       |
| "Protocol"       | HTTP or HTTPS                                                                                              | HTTP    |
| "Paths"          | At least one, each starting with `/`                                                                       | —       |
| "Path type"      | Prefix, Exact or ImplementationSpecific                                                                    | Prefix  |
| Service and port | Required. Pick a service in the same namespace; the port is a number or a port name                        | —       |
| "Path rewrite"   | Switch. When on, fill the "Rewrite target", e.g. `/$1`                                                     | Off     |

The same step also has two more items: the Ingress class decides which controller handles it, e.g. `nginx`; the TLS Secret is the certificate Secret for HTTPS and must contain `tls.crt` and `tls.key`.

> [!NOTE]
> "Path rewrite" writes the `nginx.ingress.kubernetes.io/rewrite-target` annotation and only works with the ingress-nginx controller.

### Autoscalers {#form-hpa}

Steps: "Basics" → "Scale target" → "Scaling metrics" → "Behavior".

| Step              | Field                                   | Description                                                                                                                                                           | Default                                  |
| ----------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| "Scale target"    | Target                                  | Click "Select workload" to pick from the current namespace, or fill "Target type", "Target name" and "Target API version" by hand                                     | Deployment, `apps/v1`                    |
| "Scale target"    | "Minimum replicas" / "Maximum replicas" | Neither may be below 1, and the minimum cannot exceed the maximum. "Maximum replicas" is required                                                                     | 1 and 5                                  |
| "Scaling metrics" | "Metric type"                           | At least one metric. "Resource", "Container resource", "Pods", "Object" or "External"                                                                                 | —                                        |
| "Scaling metrics" | Target value                            | "Average utilization" (1 to 100), "Average value" (e.g. `500m`, `512Mi`) or "Value"; the options vary by metric type                                                  | —                                        |
| "Behavior"        | "Scale-up policy" / "Scale-down policy" | Each has a switch; off uses the cluster's default behavior. When on, fill "Select policy", "Stabilization window" (0 to 3600 seconds) and at least one scaling policy | Off; stabilization window 0 up, 300 down |
| "Behavior"        | "Scaling policies"                      | "Policy type" (pods or "Percent"), "Policy value" (minimum 1), "Period (seconds)" (1 to 1800)                                                                         | —                                        |

The "Resource name" of resource and container resource metrics is CPU or memory. Scaling by utilization requires the target workload's containers to have matching requests, and the cluster to run metrics-server.

### Secrets and ConfigMaps {#form-config}

Both steps are: "Basics" → "Data settings" → "Advanced settings".

A Secret's "Data settings" starts with the "Type", which cannot be changed after creation:

| "Type"                       | What to fill                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------- |
| "Default"                    | Any key-value pairs, at least one                                               |
| "TLS"                        | "Certificate" and "Private key", both required                                  |
| "Image registry credentials" | "Registry address" (e.g. `docker.io`), "Username", "Password"; "Email" optional |
| "Username and password"      | "Username" and "Password"                                                       |

A ConfigMap's "Data settings" are key-value pairs; click "Add data" for each entry, keys must be unique, values are text.

### Service accounts {#form-serviceaccount}

No steps, one form: "Name" and "Namespace" (both required), "Image pull secrets" (pick or type Secret names, several allowed), "Labels", "Annotations". Pods using this service account pull images with these secrets by default.

### Network policies {#form-networkpolicy}

Steps: "Basics" → "Pod selector" → "Ingress rules" → "Egress rules" → "Advanced settings".

| Step            | Field                                | Description                                                                                                                                  | Default         |
| --------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| "Pod selector"  | "Policy types"                       | Pick at least one: "Ingress traffic", "Egress traffic". No rules are generated for the unchecked direction                                   | Ingress traffic |
| "Pod selector"  | "Match labels" / "Match expressions" | Which pods the policy applies to. Expressions support In, NotIn, Exists, DoesNotExist. All empty means every pod in the namespace            | All             |
| "Ingress rules" | Sources and ports                    | Click "Add ingress rule". A source can be a "Pod selector", "Namespace selector", "Pod + namespace" or an "IP block" (CIDR, with exclusions) | —               |
| "Egress rules"  | Destinations and ports               | Click "Add egress rule"; written the same way                                                                                                | —               |

Ports are port numbers or port names and the protocol is TCP, UDP or SCTP; filling an "End port" expresses a port range, and then the start port must be a number.

> [!WARNING]
> Selecting a direction but adding no rule at all denies all traffic in that direction. For example, leaving the default "Ingress traffic" only and adding no ingress rule denies all inbound traffic to the selected pods after submitting.

Whether a network policy takes effect depends on the cluster's network plugin.

### IngressClasses and EndpointSlices {#form-network-others}

Steps of an IngressClass: "Basics" → "Parameters" → "Advanced settings".

| Field                   | Description                                                                                                                                     | Default  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| "Controller"            | Required, at most 250 characters, usually a domain-style path, e.g. `k8s.io/ingress-nginx`                                                      | —        |
| "Default ingress class" | When "Yes", ingresses without a class are all handled by it                                                                                     | No       |
| "Parameters"            | Pick "Disabled", or pick the "Scope" ("Cluster" or "Namespace") and fill the API group, kind and name; namespace scope also needs the namespace | Disabled |

Steps of an EndpointSlice: "Basics" → "Endpoint settings" → "Port settings" → "Advanced settings".

| Field                | Description                                                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| "Associated service" | Required. Pick or type a service name                                                                                      |
| "Address type"       | Required. IPv4, IPv6 or FQDN; the endpoint addresses must match it                                                         |
| "Endpoints"          | At least one, each with at least one address. "Hostname", "Node name", "Zone" and "Advanced endpoint fields" can be filled |
| Ports                | Optional. Port numbers 1 to 65535; port names must be unique within one EndpointSlice                                      |

You normally do not create EndpointSlices by hand: the cluster maintains them for services with selectors. Use one to point a service at addresses outside the cluster.

### Volume claims, volumes and storage classes {#form-storage}

Steps of a persistent volume claim: "Basics" → "Storage settings" → "Advanced settings".

| Field             | Description                                                                                                                                                     | Default            |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| "Creation method" | "From storage class": the volume is provisioned by the storage class; "Bind existing persistent volume": pick a volume not yet bound                            | From storage class |
| "Storage class"   | Required when creating from a storage class; the default one is marked "(default)"                                                                              | —                  |
| "Access mode"     | Required, several allowed: ReadWriteOnce, ReadOnlyMany, ReadWriteMany, ReadWriteOncePod. When binding an existing volume it must be among the modes it supports | ReadWriteOnce      |
| "Volume mode"     | Filesystem mounts as a directory; Block is provided as a raw block device                                                                                       | Filesystem         |
| "Volume capacity" | Required, greater than 0, in Mi, Gi or Ti. When binding an existing volume it cannot exceed the volume's capacity                                               | 10 Gi              |

Steps of a persistent volume: "Basics" → "Storage settings" → "Volume source" → "Advanced settings". It is a cluster-scoped resource and has no namespace.

| Step                | Field                               | Description                                                                                                        | Default             |
| ------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------- |
| "Storage settings"  | "Capacity"                          | Required, greater than 0                                                                                           | 10 Gi               |
| "Storage settings"  | "Access mode"                       | Required, several allowed; must match what the backing volume supports                                             | ReadWriteOnce       |
| "Storage settings"  | "Reclaim policy"                    | Retain: keep the volume and data after the claim is deleted; Delete: remove them too                               | Retain              |
| "Storage settings"  | "Volume mode" / "Storage class"     | An empty storage class means none is specified                                                                     | Filesystem          |
| "Volume source"     | HostPath                            | "Host path" and "Path type". Only suitable for development or single-node use                                      | Selected by default |
| "Volume source"     | Local                               | "Local path", plus a required "Node affinity" pinning the volume to the node with the disk                         |                     |
| "Volume source"     | NFS                                 | "Server" and "Export path", e.g. `/exports/data`                                                                   |                     |
| "Volume source"     | CSI                                 | "Driver" and "Volume handle" required; "File system" and "Volume attributes" as the driver requires                |                     |
| "Advanced settings" | "Mount options" / "Pre-bound claim" | A pre-bound claim needs both the namespace and the "Claim name"; fill it only when static binding is really needed | —                   |

Steps of a storage class: "Basics" → "Storage class settings"; also a cluster-scoped resource. "Set as default storage class" sits next to the name in the first step.

| Field                          | Description                                                                                         | Default                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------- | ----------------------- |
| "Set as default storage class" | Claims without a storage class use the default one. The page warns when the cluster already has one | No                      |
| "Provisioner"                  | Required. The name of the CSI driver or volume plugin                                               | —                       |
| "Reclaim policy"               | Delete or Retain                                                                                    | Delete                  |
| "Volume binding mode"          | "Wait for first consumer": the volume is provisioned and bound only when a pod uses it; "Immediate" | Wait for first consumer |
| "Volume expansion"             | Whether volumes may be expanded after creation                                                      | No                      |
| "Parameters" / "Mount options" | Fill as the provisioner requires; parameters are passed to it unchanged                             | —                       |

### Roles and role bindings {#form-rbac}

Steps of a role or cluster role: "Basics" → "Policy rules" → "Advanced settings". Cluster roles have no namespace.

At least one "Policy rule"; click "Add rule":

| Field               | Description                                                                     |
| ------------------- | ------------------------------------------------------------------------------- |
| "Rule type"         | "Resource permissions" or "Non-resource URLs (ClusterRole only)"                |
| "API groups"        | Required for resource permissions. For example core, apps; `*` means all        |
| "Resources"         | Required for resource permissions. For example pods, deployments; `*` means all |
| "Verbs"             | Required. get, list, watch, create, update, patch, delete, etc.                 |
| "Resource names"    | Empty means every object of the type                                            |
| "Non-resource URLs" | Required when the rule type is non-resource URLs, e.g. `/healthz`               |

In this step a cluster role can also turn on "Aggregate ClusterRoles" to merge in the rules of other cluster roles by label selector; at least one label selector is required.

Steps of a role binding or cluster role binding: "Basics" → "Role reference" → "Subjects" → "Advanced settings".

| Step             | Field                  | Description                                                                                                                                         |
| ---------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Role reference" | "Referenced role type" | A role binding can reference a Role in the same namespace or a cluster-wide ClusterRole; a cluster role binding can only reference a ClusterRole    |
| "Role reference" | Role                   | Required. A role that does not exist yet can be referenced. After creation the referenced role cannot be changed; to change it, delete and recreate |
| "Subjects"       | Subject                | At least one. The type is User, Group or ServiceAccount, names at most 253 characters; a ServiceAccount also needs a namespace                      |

When granting access to platform users or roles, write the subject name in the identity the platform uses in the cluster:

```text
User   reborn:<user ID>
Group  reborn:role:<role ID>
```

> [!WARNING]
> Roles and bindings created here are the cluster's native authorization and are not governed by the platform's data scope: when someone's data scope is taken away, these bindings still work. Prefer the [data scope](k8s-overview.md#data-scope) when granting platform users access.

## Resource detail {#detail}

The detail is a page of its own whose address can be sent to others. The top of the page is "Basic information"; what follows depends on the resource type.

The detail page is for viewing: it has no page permission of its own — whether you can see it is decided by your data scope — and actions such as edit and delete are not on the detail page but on the rows of the list (except replica adjustments and rollback in the workload detail, and the actions on pod lists).

### Workload detail {#detail-workload}

From top to bottom, the detail of a Deployment, StatefulSet or DaemonSet is:

- "Basic information": name, namespace, status, kind, creation and update time, plus "Replicas". With the "Scale" permission you can adjust directly with "Add replica" and "Remove replica", one at a time, with a confirmation first — scaling to 0 is confirmed as a dangerous action; DaemonSets cannot be scaled by hand.
- "Containers": each container's image, requests and limits, image pull policy, plus "Environment variables", "Container ports" and "Volume mounts".
- "Pods": the pods of this workload, searchable, with "Container logs" and "Terminal" on the rows (needing the "View logs" and "Web terminal" permissions). With more than 1000 pods only the first ones by name are fetched and a hint appears above the table. "Log history" above the table jumps to log search with the cluster, namespace and the workload name as the service name (for most application logs that is the service / app label; if the service name in the logs differs from the workload name, drop that condition there and filter by pod name instead); when it is shown is in [Entries on other pages](telemetry-overview.md#entries).
- "Revisions": the history, see [Rollback](#rollback).
- "Events" and "Metadata".

### Pod detail {#detail-pod}

The tabs of a pod detail are "Resource status", "Scheduling", "Health checks", "Metadata", "Environment variables", "Events", "Logs" and "Metrics".

- "Resource status" lists each container's status, restarts, ports and the desired and actual CPU / memory; the icon next to a container name opens "Container logs", "Terminal" and "Resize container resources".
- The "Logs" tab needs the "View logs" permission. "Log history" at the top of the tab jumps to log search with the cluster, namespace and pod name, for historical logs already collected to the log backend (still found after a container restarts or the pod is deleted); when it is shown is in [Entries on other pages](telemetry-overview.md#entries).
- The "Metrics" tab needs a monitoring datasource configured on the cluster; otherwise it says "No monitoring datasource", see [Monitoring, events and advanced settings](k8s-cluster.md#connect-advanced). Time ranges are 1h, 6h, 24h or 7d.

### Detail of other resources {#detail-others}

Every other type has a "Metadata" tab and most also an "Events" tab (storage classes, IngressClasses and custom resources do not); in addition each type gains some tabs:

| Resource type           | Extra tabs                                         | Content                                                                                                                                                |
| ----------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Job                     | "Runs", "Resource status", "Environment variables" | How it is running and its pods                                                                                                                         |
| CronJob                 | "Runs", "Environment variables"                    | The Jobs it created                                                                                                                                    |
| Service, Ingress        | "Resource status", "Relations"                     | "Relations" shows the chain from ingress to service to pods and marks where it breaks and why, e.g. "The selector matches no pods: traffic stops here" |
| ConfigMap, Secret       | "Data", "Relations"                                | "Relations" lists "Workloads referencing it" and how they reference it                                                                                 |
| Persistent volume claim | "Resource status"                                  | The pods using it                                                                                                                                      |
| Persistent volume       | "Claim binding"                                    | Which claim it is bound to                                                                                                                             |
| Storage class           | "Volume claims"                                    | The claims using this storage class                                                                                                                    |
| Autoscaler              | "Scale target & metrics"                           | The scale target and each metric                                                                                                                       |
| Network policy          | "Rule summary"                                     | A summary of ingress and egress rules                                                                                                                  |
| IngressClass            | "Parameters"                                       | The controller's parameter object                                                                                                                      |
| EndpointSlice           | "Endpoints"                                        | Endpoint addresses                                                                                                                                     |
| Role, role binding      | "Rules & bindings"                                 | Policy rules and bindings                                                                                                                              |
| Custom resource         | "Custom resources"                                 | The objects of this type                                                                                                                               |

In the "Relations" of a ConfigMap or Secret, with the "Restart" permission you can click "Restart referencing workloads" to apply changes.

The "Resource status" of a persistent volume claim checks only the first 100 pods of the namespace; the "Volume claims" tab of a storage class fetches at most 1000; a hint appears in the tab beyond that.

Secret values are masked by default. With the "Reveal Secret values" permission you can click "Reveal values"; every reveal is recorded in the audit log.

### Risk badges on roles and bindings {#detail-rbac-risk}

The "Rules & bindings" tab of roles, cluster roles, role bindings and cluster role bindings shows a "Risk" badge whose reason appears on hover. A role lists every policy rule, each badged; a binding lists the "Role reference", "Subjects" and the "Rules of the referenced role".

Levels of a single policy rule:

| Level      | Decision                                                                                                                   |
| ---------- | -------------------------------------------------------------------------------------------------------------------------- |
| "Critical" | API groups, resources and verbs are all `*`; or it can modify roles, role bindings, cluster roles or cluster role bindings |
| "High"     | Can write Secrets; or contains the impersonate verb                                                                        |
| "Medium"   | Can read Secrets; can write `pods/exec`, `pods/attach`, `pods/portforward`; resources or verbs contain `*`                 |
| "None"     | None of the above                                                                                                          |

A whole role takes the highest level of its rules. A binding's level adds two more checks on top of the referenced role:

- The referenced role name is `cluster-admin`, or the subjects contain the `system:masters` group: "Critical".
- The subjects contain a broad group such as `system:authenticated`, `system:unauthenticated` or `system:serviceaccounts`, and the referenced role is itself risky: "Critical".

When you cannot read the referenced role, or it does not exist yet, the binding is judged by the role name and subjects alone.

> [!NOTE]
> The risk badge is only a hint on the page; it does not block creating or changing anything.

## Editing {#edit}

The edit entry sits in the actions of each row: with up to three actions all are shown, with more the first two are shown and the rest go into "More". Every edit follows "Preview → diff → apply".

Editing needs the edit permission of the resource type (see [Resource types behind each button permission](#permission-map)) and at least the "Developer" level in the object's namespace.

### Edit YAML {#yaml}

1. Click "Edit YAML" on the row and change the content.
2. Click "Preview". The platform validates the change with the cluster and shows a side-by-side diff: left is the current content, right what it will be after applying.
3. After checking, click "Apply"; click "Back to edit" to keep changing.

Common cases:

- "The object was modified by someone else. Reload before editing again": someone changed the object after you opened it. Click "Reload" for the latest content and redo your edits; unsaved changes have to be re-entered.
- "No changes compared with the current object": the preview found no changes; nothing to submit.
- "The cluster rejected the object": a YAML field is invalid, or an immutable field was changed (a workload's selector, for example); the cluster's reason is below.
- On clusters that require approval, "Apply" produces a change order, see [Change approval](k8s-governance.md#approval).

### Form editing {#edit-form}

Some types also offer forms besides "Edit YAML":

| Resource type                               | Action                                           |
| ------------------------------------------- | ------------------------------------------------ |
| Deployment, StatefulSet, DaemonSet, CronJob | "Edit settings"                                  |
| Service                                     | "Edit service settings", "Edit external access"  |
| Ingress                                     | "Edit routing rules", "Edit annotations"         |
| ConfigMap, Secret                           | "Edit settings"                                  |
| Persistent volume claim                     | "Expand", "Clone"                                |
| Storage class                               | "Set or unset default", "Allow volume expansion" |

These forms use the same edit permission as "Edit YAML" and follow the same flow: after changing, click "Preview", review the diff, then click "Apply"; click "Back to edit" to keep changing. What each form can change:

| Action                    | What it can change                                                                                                                                                                            | Notes                                                                                                                                                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workload "Edit settings"  | The left of the drawer has five sections: "Update strategy", "Container", "Storage", "Pod scheduling rules", "Pod graceful termination". Same fields as the [creation wizard](#form-workload) | A CronJob only has "Container", "Storage" and "Pod graceful termination". Changing containers or storage on a Deployment, StatefulSet or DaemonSet triggers one rolling update; the name and namespace cannot change |
| "Edit service settings"   | Internal access mode, workload selector, ports, session affinity, networking policies                                                                                                         | Keep at least one port                                                                                                                                                                                               |
| "Edit external access"    | Access method ("None", NodePort, LoadBalancer), node port, "External traffic policy", load balancer annotations                                                                               | "None" turns external access off                                                                                                                                                                                     |
| "Edit routing rules"      | Add, change and remove routing rules; same fields as the [creation wizard](#form-ingress)                                                                                                     | Keep at least one rule                                                                                                                                                                                               |
| "Edit annotations"        | The ingress's annotations                                                                                                                                                                     | Keys must be non-empty and unique                                                                                                                                                                                    |
| ConfigMap "Edit settings" | Data keys and values, labels and annotations                                                                                                                                                  | Binary data is not edited here and is kept as is when saving; an immutable ConfigMap can only change labels and annotations                                                                                          |
| Secret "Edit settings"    | Data, labels and annotations. Existing values are hidden: typing a new value replaces it, leaving it empty keeps the original                                                                 | The type cannot change; with the "Reveal Secret values" permission you can click "Reveal values" first — the reveal is audited; an immutable Secret can only change labels and annotations                           |
| "Expand"                  | The capacity of a persistent volume claim, increase only                                                                                                                                      | Requires "Allow volume expansion" on the storage class and a supporting storage plugin; claims without a storage class cannot expand                                                                                 |
| "Clone"                   | Fill a new name and capacity; creates a new claim from the current one with the same access mode, volume mode and storage class                                                               | The name must differ from the current one; whether cloning works depends on the storage plugin                                                                                                                       |
| "Set or unset default"    | Make a storage class the default or undo it. Claims without a storage class use the default one                                                                                               | With several defaults the most recently created one wins; consider unsetting the old one first. Existing claims are not affected                                                                                     |
| "Allow volume expansion"  | Turn volume expansion of the storage class on or off                                                                                                                                          | Turning it off only affects later expansion requests                                                                                                                                                                 |

Types not in the table (Jobs, autoscalers, network policies, roles, etc.) can only use "Edit YAML".

## Common workload actions {#workload-actions}

The actions in the table sit on the rows of the Workloads and CronJobs lists. A missing entry means you lack that button permission. They also require at least the "Developer" level in the object's namespace.

| Action                             | Applies to                          | Button permission             | Description                                                                                                                                                                                                                                  |
| ---------------------------------- | ----------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Scale"                            | Deployment, StatefulSet, ReplicaSet | Scale                         | Fill "Replicas", 0 to 10000. Scaling to 0 asks for a second confirmation; all pods under it are terminated                                                                                                                                   |
| "Restart"                          | Deployment, StatefulSet, DaemonSet  | Restart                       | Rolling-restarts all pods under it                                                                                                                                                                                                           |
| "Set image"                        | As above                            | Edit workload                 | Pick a container and fill the new image; see below                                                                                                                                                                                           |
| "Roll back"                        | As above                            | Roll back                     | See [Rollback](#rollback)                                                                                                                                                                                                                    |
| "Edit settings"                    | As above, and CronJob               | Edit workload                 | See [Form editing](#edit-form)                                                                                                                                                                                                               |
| "Pause rollout" / "Resume rollout" | Deployment                          | Edit workload                 | Pause or resume the rolling update; see below                                                                                                                                                                                                |
| "Trigger now"                      | CronJob                             | Create workload               | Immediately creates one Job from the CronJob's template; on success you are told "Job created". The new Job is named `<cronjob name>-manual-<timestamp>` and appears in the [Jobs](/k8s/workloads/jobs) list and the CronJob detail's "Runs" |
| "Suspend" / "Resume"               | CronJob                             | Edit workload                 | While suspended no new Jobs are created at the scheduled time; running Jobs are unaffected                                                                                                                                                   |
| "Delete"                           | Every type except nodes             | Delete permission of the type | Deletion cannot be undone; dependent objects it manages (such as pods) are deleted with it                                                                                                                                                   |

ReplicaSets have no menu of their own; find them in the [Resource Browser](#browser).

> [!NOTE]
> "Trigger now" falls under the "Create workload / trigger CronJob" button permission: triggering is creating a Job from the template. A role with "Edit workload (YAML, image, pause rollout)" ticked also carries the API permission to trigger. A custom role that had only the former ticked does not gain the API permission automatically: untick and re-tick the item on the role permission page, then save.

Steps of "Set image":

1. Click "Set image" on the row.
2. In "Container" pick the container to change; "Image" is filled with its current image.
3. Change it to the new image (at most 1024 characters) and confirm.

After submitting, the workload rolls out according to its update strategy. Only one container can be changed at a time; to change several at once or other fields, use "Edit settings" or "Edit YAML". When the new image cannot be pulled the new pods do not start while the old ones keep running; change the image again or [roll back](#rollback).

After "Pause rollout", changes to the Deployment (image, configuration, rollbacks included) are only recorded and trigger no rolling update — useful for making several changes and releasing them together; "Resume rollout" applies them all at once. Pods already running during the pause are unaffected and scaling still works. The row shows only the one that applies: "Pause rollout" while not paused, "Resume rollout" while paused. The CronJob "Suspend" and "Resume" work the same way.

### Rollback {#rollback}

Needs the "Roll back" permission. There are two entries:

- "Roll back" on a list row: the dialog shows the "Current revision"; pick one in the "Target revision" and confirm.
- "Revisions" on the detail page: lists each revision's image, change cause and creation time. Tick one revision to view its Pod template, tick two to compare them; click that revision's "Roll back" and confirm.

A rollback replaces the current Pod template with the selected revision's and triggers one rolling update; settings outside the template, such as the replica count, stay. You cannot roll back to the current revision.

## Pod actions {#pod-actions}

Actions on the rows of the [Pods](/k8s/workloads/pods) list:

| Action      | Button permission           | Minimum level | Description                                                          |
| ----------- | --------------------------- | ------------- | -------------------------------------------------------------------- |
| "Logs"      | View logs                   | Read-only     | Opens the logs tab of the detail page                                |
| "Terminal"  | Web terminal                | Developer     | Opens a terminal at the bottom of the page                           |
| "Debug"     | Debug container             | Developer     | Troubleshoots containers without a shell with an ephemeral container |
| "Files"     | File transfer               | Developer     | Upload and download files between container and local machine        |
| "Resize"    | Scale                       | Developer     | Adjusts CPU / memory directly, without recreating the pod            |
| "Edit YAML" | Edit workload               | Developer     | Only a few fields can change after a pod is created                  |
| "Evict"     | Delete workload / evict Pod | Developer     | Terminates the pod; ones managed by a controller are recreated       |
| "Delete"    | Delete workload / evict Pod | Developer     | Deletes the pod                                                      |

The pod lists in the detail of a node, namespace, service or Job have the same actions, except only the first is shown directly and the rest go into "More". The pod list in a workload detail has only "Container logs" and "Terminal".

### View logs {#logs}

Logs follow live and resume automatically after a connection drops.

- At the top pick the container (init containers are marked), "Last N lines" (100, 500, 1000, 5000) and optionally "Filter by keyword".
- Icons on the right: "Scroll to bottom", "Clear", "Download".
- Switches along the top of the log area: "Previous" shows the logs from before the container's last exit, useful for crash loops; "Wrap"; "Timestamps" shows the time of each line; "Follow". Scrolling up pauses following; it resumes at the bottom.

The page keeps only the last 10,000 lines; earlier ones are omitted with a hint.

### Web terminal {#terminal}

Prerequisites: the "Web terminal" permission, at least the "Developer" level in the pod's namespace, terminals not disabled on the cluster, and `sh` in the container (`bash` is preferred when present).

After clicking "Terminal", a terminal panel opens at the bottom of the page; its first line names the cluster, namespace, pod and container of the session.

- Several sessions can be open at once, switched with the tabs at the top of the panel.
- At the panel's top right you can "Clear", "Maximize" and "Minimize". The session survives minimizing.
- Switching between the Container Platform menus, clusters or namespaces does not disconnect the session; only closing the session tab or leaving Container Platform ends it.
- A brief network outage reconnects to the same session.

Session limits:

| Item                   | Limit                                                       |
| ---------------------- | ----------------------------------------------------------- |
| Idle timeout           | The session ends after 15 minutes without input or output   |
| Maximum duration       | At most 8 hours per session                                 |
| Grace after disconnect | Reconnect within 60 seconds to continue; after that it ends |
| Sessions per user      | At most 5 open at once                                      |

When a session ends the panel shows the reason: "Closed by client", "Idle timeout", "Maximum duration reached", "Not resumed in time after disconnect", "Container or shell exited", "Service restarting" or "Error". After it ends, processes started in the terminal do not survive.

> [!NOTE]
> Every terminal session leaves a record; the terminal output is recorded and anyone with permission can replay it in the Audit center, see [Terminal sessions and replay](k8s-governance.md#session).

Common errors:

- "The terminal is disabled for this cluster": an administrator turned on "Disable terminal" for it.
- "Permission denied (the cluster rejected the operation)": you only have the "Read-only" level in this namespace.
- "Too many concurrent log streams or terminal sessions. Close some first": see [FAQ](#faq-streams).
- "Container or shell exited" the moment it opens: the image has no shell; use a [debug container](#debug) instead.

### Debug container {#debug}

When the image has no shell and the terminal cannot be used, "Debug" helps: the platform adds an ephemeral container to the pod and enters it. The ephemeral container shares the process namespace with the target container and can see its processes.

Prerequisites:

- The "Debug container" permission.
- At least the "Developer" level in the pod's namespace. "Read-only" cannot add ephemeral containers.
- Terminals are not disabled on the cluster.
- The pod's node can pull the debug image. The debug image is configured by the platform's deployers and cannot be chosen on the page; without a configuration busybox is used.

Steps:

1. Click "Debug" under "More" on the pod's row.
2. Read the confirmation dialog and confirm. Production clusters require typing "namespace/pod name".
3. A terminal panel opens at the bottom of the page with a "debug" mark on the session tab. The first use waits for the image to be pulled.

Limits:

- An ephemeral container cannot be deleted on its own and stays until the pod is recreated. After the session closes its processes end, but the entry stays in the pod.
- At most 8 debug containers per pod; beyond that the pod must be recreated to use another.
- The terminal's idle timeout, maximum duration, concurrency cap and recording all apply.
- Starting a debug container is recorded in the audit log.

### File transfer {#file}

Prerequisites: the "File transfer" permission, at least the "Developer" level in the pod's namespace, and the `tar` command in the container.

1. Click "Files" under "More" on the pod's row. With several containers, pick one first.
2. Download: fill an absolute path in "File or directory in the container" and click "Download". A directory is downloaded as a tar archive.
3. Upload: fill a directory in the container under "Target directory" (default `/tmp`), click "Choose file" and then "Upload". A file with the same name is overwritten; you are asked to confirm before the upload.

Limits:

| Item              | Limit                                                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Path              | Must be a clean absolute path: starting with `/`, without `.`, `..` or repeated slashes, e.g. `/var/log/app.log`                                                                                    |
| Size per transfer | Default cap 100 MB (the server-side cap can be adjusted by the platform's deployers). The page always checks 100 MB on upload; a larger selection says "The file exceeds the 100 MB transfer limit" |
| Upload            | One file per upload; the target directory must be writable                                                                                                                                          |
| Audit             | Every upload and download is recorded in the audit log, with the path but not the content                                                                                                           |

Transfer fails when the image has no `tar` (common in minimal images such as distroless); file transfer cannot be used with such containers.

### Resize resources {#resize}

"Resize" changes the CPU and memory of a running pod directly, without recreating it. It needs the "Scale" permission and the "Developer" level, and the cluster must be Kubernetes 1.33 or newer. Init containers and ephemeral containers are not supported.

- Fill only what changes; existing values cannot be removed.
- The resize must not change the pod's QoS class or the cluster rejects it; the dialog shows the current class.
- After submitting you are told "Resize accepted; the node will apply it shortly" — it takes effect asynchronously.

This resize affects only this pod. To have future pods use the new values, change the workload it belongs to.

## Resource Browser and custom resources {#browser}

The [Resource Browser](/k8s/resource) shows every resource type in the cluster, including custom types that appear after a new Operator is installed.

1. The "Resource types" on the left are grouped by API group (the core group shows as core); next to the title is the total number of types, and custom types carry a CRD mark. Only types that can be listed are shown.
2. In "Search resource types" search by type name, resource name, API group or short name, e.g. `deploy`, `networking`. While searching, each entry is followed by its API group and resource name, to tell same-named types in different groups apart.
3. Click a type and the right side becomes its list, used the same way as above: create, edit YAML, delete and bulk delete. Types with a form wizard (Deployment, for example) use the wizard here too; the others use "Create from YAML"; types the cluster does not allow to create have no create button.
4. Used types appear in "Recent" at the top left, the last 5 per cluster, stored only in the current browser.

The selected type is written into the address, so the link can be sent to others. When a newly installed type is missing on the left, click "Reload the resource catalogue" to the right of the title. Opening a link that says "Resource type not found; it may have been uninstalled" means the type is no longer in the cluster; click "Reload catalogue" to confirm.

The [Custom resources](/k8s/custom-resource-definitions) page lists the CRDs themselves. The "Custom resources" tab of a CRD's detail lists the objects of that type; click a name to open the object's detail.

## Resource types behind each button permission {#permission-map}

Create, edit and delete fall into three button permission groups by resource type. Whichever menu a type is reached from (the Resource Browser included), the same group applies.

| Resource type                                                                                                                                                                                | Create                            | Edit                                       | Delete                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------ | --------------------------------- |
| Pod, Deployment, StatefulSet, DaemonSet, ReplicaSet, Job, CronJob                                                                                                                            | Create workload / trigger CronJob | Edit workload (YAML, image, pause rollout) | Delete workload / evict Pod       |
| Service, Ingress, ConfigMap, Secret, persistent volume claim, persistent volume, storage class                                                                                               | Create network & config resources | Edit network & config resources            | Delete network & config resources |
| All remaining types: autoscaler, network policy, IngressClass, EndpointSlice, service account, role, cluster role, role binding, cluster role binding, CRDs and objects of every custom type | Create other resources            | Edit other resources                       | Delete other resources            |

The other button permissions each govern one action: "Scale" (including "Resize" on pods and the replica adjustments on the detail page), "Restart" (including "Restart referencing workloads"), "Roll back", "View logs", "Web terminal", "Debug container", "File transfer" and "Reveal Secret values".

Button permissions only decide whether a button appears. Whether the action ultimately succeeds also depends on your data scope on the cluster and namespace, see [Two layers of permissions](k8s-overview.md#permissions).

## FAQ {#faq}

### An action shows "Submitted for approval" {#faq-approval}

Changes on this cluster require approval. Your action did not run immediately; it raised a change order, see [Change approval](k8s-governance.md#approval).

### "You only have access to some namespaces" above the list {#faq-partial}

The namespace is "All namespaces" while your data scope covers only part of them, so the list shows only the namespaces named in the hint. To see others, ask an administrator to adjust the [data scope](k8s-overview.md#data-scope).

### "The resource cache is still being built. Try again shortly" {#faq-cache}

The cluster was just connected or has just come back; the platform is still syncing resources. Wait a moment and refresh.

### "Too many concurrent log streams or terminal sessions. Close some first" {#faq-streams}

At most 5 terminal sessions and 10 log streams per user at the same time. Close unused terminal sessions and log pages, then retry.
