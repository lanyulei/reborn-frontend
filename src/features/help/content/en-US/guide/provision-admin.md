# Templates, Cloud Accounts and Runners

This chapter is for administrators: how to write templates and publish versions, how to connect cloud accounts, how to register runners, and the two global switches — pausing dispatch and declaring data recovery.

## Templates {#template}

Create a template under [Templates](/provision/template): fill in the name, description and layer, then publish a version. Users requesting resources pick a "template + version".

The layer determines the direction of [cross-stack references](/help/guide/provision-stack#reference): the compute layer can reference the data and network layers; the data layer can reference the network layer.

A disabled template cannot be used to request new stacks; existing stacks are unaffected. A template still used by a stack cannot be deleted.

### Publishing a version {#template-version}

In the template's "Versions", click "Publish new version". A published version is immutable; to change it, publish another version.

| Field                    | Notes                                                                                                                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Version label            | E.g. `1.0.0`; unique within the template                                                                                                                                                |
| Allowed providers        | Full source addresses of the providers the template uses, e.g. `registry.opentofu.org/hashicorp/aws`. 1 to 20                                                                           |
| Protected resource types | Resources of these types need a destroy permit before being destroyed or replaced, in addition to the platform's built-in list. E.g. database instances or bucket types in the template |
| Template files           | OpenTofu configuration files; add them one by one or pick several local files                                                                                                           |
| Variable definitions     | The variables users fill in when requesting                                                                                                                                             |

Requirements for template files:

- At least one `.tf` file in the root. Allowed extensions: `.tf`, `.tftpl`, `.tpl`, `.json`, `.hcl`; at most 200 files and 1 MiB in total.
- The two variables `platform_tags` and `platform_region` must be declared. The platform injects them at run time: `platform_tags` is a set of tags (where `reborn_stack` is the stack's ID) that should be applied to every taggable resource; `platform_region` is the stack's region.
- Not accepted: `provisioner` blocks, `backend` and `cloud` blocks (state is kept by the platform), `data "external"`, `module` sources that are not relative paths inside the template, `*.tf.json`, `*.tfvars`, state files, override files (`override.tf` and the like), and CLI configuration files.
- Do not put access keys in the files; credentials come from the cloud account.

At publish time the platform checks against the requirements above and reports concrete reasons for failures. The runner re-checks before every run.

Each variable definition:

| Field                    | Notes                                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Name                     | Must match the `variable` block in the template files. `platform_tags` and `platform_region` need no definition |
| Label, description       | The text users see on the request page                                                                          |
| Type                     | Text, number, switch, list, map. Lists and maps are filled in as JSON                                           |
| Default                  | Sensitive variables cannot have a default                                                                       |
| Allowed values           | When set, users can only pick from them                                                                         |
| Required                 | Users must fill it in when there is no default                                                                  |
| Sensitive                | The value is stored encrypted, not shown again after saving, masked in logs                                     |
| Immutable after creation | Cannot be changed once the stack has resources; for variables whose change would recreate the resource          |

## Cloud accounts {#account}

Create an account under [Cloud accounts](/provision/account):

| Field                  | Notes                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Vendor                 | The provider's short name, e.g. `alicloud`, `aws`; display and filtering only                                       |
| Read-only credentials  | Environment variables injected into the runner for plans and checks. Use access keys with read-only permission only |
| Read-write credentials | Environment variables injected when executing an approved plan; issued only for the execution phase                 |
| Concurrency limit      | Runs executing simultaneously under this account; default 3, at most 20                                             |
| Allow production       | For long-lived read-write keys, the account can be used for production stacks only when on                          |
| Revocable credentials  | Turn on when the read-write credentials are short-lived and revocable at any time                                   |
| Paused                 | While paused, queued runs under this account are no longer dispatched; approved plans keep waiting                  |

Credentials are entered as environment variables; the names depend on the provider — for Alibaba Cloud `ALICLOUD_ACCESS_KEY` and `ALICLOUD_SECRET_KEY`, for AWS `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`; the provider's documentation is authoritative. Credentials are stored encrypted and not shown again; when editing, leave blank to keep them, or fill in to replace the whole set.

The reason for splitting read-only and read-write credentials: the plan phase runs the user-submitted variables and template with read-only permission only, so even a faulty template cannot change cloud resources. Creating two sub-accounts in the cloud is recommended — one with a read-only policy only, one with the read-write permissions the template needs.

An account still used by a stack cannot be deleted.

## Global switches {#control}

The "Global switches" card at the top of the cloud accounts page has two operations.

### Pause dispatch {#pause}

While paused, no queued runs are handed to runners; approved plans keep waiting; runs already executing are unaffected. Use it to halt changes when a vendor has an outage or a template turns out to be seriously faulty. After resuming, queued runs continue. Requires the "Pause / resume dispatch" button permission.

### Declare data recovery {#recover}

Use only after the database has been restored from backup. The restored state file reflects the moment of the backup; changes executed afterwards are not in it, and continuing to change directly might create duplicates or delete resources by mistake. After declaring:

- All unexecuted plans and destroy permits are voided.
- Every stack with resources must pass a read-only check before generating a change plan again. Mismatches found by the check are handled as [drift](/help/guide/provision-stack#check).

The operation requires typing `RECOVER` to confirm and cannot be undone. Requires the "Declare data recovery" button permission. For the full recovery procedure see backup and restore in the ops docs.

## Runners {#runner}

A runner is a separately deployed process that invokes OpenTofu. It only connects outbound to the engine; it never connects to the database and stores no credentials.

### Registering and starting {#runner-register}

1. Under [Runners](/provision/runner), click "Register runner" and fill in the name.
2. After saving, a token pops up — shown only once; copy it immediately.
3. On the node machine, set the token as the environment variable `REBORN_PROVISION_RUNNER_TOKEN`, configure the engine address and working directory, and start. See the configuration reference in the ops docs.
4. Back on the page, the node's connection status turns "online".

"Load" in the list is the ratio of running runs to the node's concurrency capacity; "last heartbeat" is when the node last contacted the engine.

### Day-to-day operations {#runner-ops}

- Disable: the node stops picking up new runs; running ones finish. Disable before upgrading or decommissioning a node.
- Reset token: the old token becomes invalid immediately; the node must switch to the new token and restart. Use when a token is suspected leaked.
- Delete: the token becomes invalid immediately; the node process can no longer connect.

On receiving a stop signal the node drains first: it stops picking up new runs and exits after the running ones finish. Do not force-kill a node mid-run — the outcome of that run becomes unknown and the stack must be checked before further changes.

### Security requirements {#runner-security}

- During runs the node holds cloud credentials in plain text and state files; keep the node in a controlled network and do not share the machine with other purposes.
- By default the node runs OpenTofu in a container; the host needs a container runtime, and the execution image (containing OpenTofu and the required providers) must be pinned by digest.
- The connection between node and engine should use TLS in production.

## Audit {#audit}

Creates, updates and deletes of templates, versions, cloud accounts, runners and stacks; approvals, withdrawals and revocations of plans and destroy permits; pausing dispatch and declaring data recovery — all are recorded in the [audit center](/audit/event) under the module "Provisioning". Credentials and sensitive variable values never appear in the records.
