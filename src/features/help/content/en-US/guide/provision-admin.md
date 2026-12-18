# Templates, Cloud Accounts and Runners

This chapter is for administrators: how to write templates and publish versions, how to connect cloud accounts, how to register runners, and the two global switches — pausing dispatch and declaring data recovery.

## Templates {#template}

Create a template under [Templates](/provision/template): fill in the name, description and layer, then publish a version. Users requesting resources pick a "template + version". A category and the roles that can request it are optional.

The layer determines the direction of [cross-stack references](provision-stack.md#reference): the compute layer can reference the data and network layers; the data layer can reference the network layer. References within the same layer or in the reverse direction are rejected; references registered before the rule was enforced are kept as they are and marked "wrong direction" in the stack detail, and must follow the direction once they are changed.

A disabled template cannot be used to request new stacks; existing stacks are unaffected. A template still used by a stack cannot be deleted.

The category (compute, database, network, storage, cache, other) decides which group the template appears under in the template dropdown of the request page; without one it is uncategorized. The template list can be filtered by category and can show enabled templates only.

Roles that can request: leave it empty and everyone can request with this template. Once roles are chosen (up to 50), only people with those roles and people who can edit templates can see and use it. For everyone else the template does not appear in the list or on the request page, opening it or its versions behaves as if it did not exist, and they can neither create a stack from it nor switch a stack to one of its versions.

Built-in templates carry a "Built-in" tag next to the name. They cannot be renamed or deleted; they can be disabled, have their description and requesting roles edited, and get new versions.

### Publishing a version {#template-version}

In the template's "Versions", click "Publish new version". A published version is immutable; to change it, publish another version.

| Field                    | Notes                                                                                                                                                                                                                                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Version label            | E.g. `1.0.0`; unique within the template                                                                                                                                                                                                                                                                          |
| Allowed providers        | Full source addresses of the providers the template uses, e.g. `registry.opentofu.org/hashicorp/aws`. 1 to 20. When operations has configured the platform's list of allowed sources, only sources on the list can be entered, see the note below                                                                 |
| Protected resource types | Resources of these types need a destroy permit before being destroyed or replaced, in addition to the platform's built-in list. E.g. database instances or bucket types in the template                                                                                                                           |
| Run time limit           | How long a run using this template version may take, 1 to 1440 minutes. When the limit is reached the runner interrupts the executor and waits for it to finish up instead of killing it; temporary credentials are requested for this duration too. Leave empty to use the platform setting (2 hours by default) |
| Template files           | OpenTofu configuration files, edited in tabs with syntax highlighting; add them one by one, pick several local files, or start a new version from a sample                                                                                                                                                        |
| Variable definitions     | The variables users fill in when requesting                                                                                                                                                                                                                                                                       |

Requirements for template files:

- At least one `.tf` file in the root. Allowed extensions: `.tf`, `.tftpl`, `.tpl`, `.json`, `.hcl`; at most 200 files and 1 MiB in total.
- A dependency lock file, `.terraform.lock.hcl`, may be included (root only) to pin provider versions and checksums. Every provider in it must be among the allowed providers.
- The two variables `platform_tags` and `platform_region` must be declared. The platform injects them at run time: `platform_tags` is a set of tags (where `reborn_stack` is the stack's ID) that should be applied to every taggable resource; `platform_region` is the stack's region.
- Not accepted: `provisioner` blocks, `backend` and `cloud` blocks (state is kept by the platform), `import` / `removed` blocks (the platform cannot account for resources imported into or dropped from the state, so the state after the apply would be refused), `data "external"` (besides the check at publish time, the runner blocks it once more when checking the plan, including inside child modules), `module` sources that are not relative paths inside the template, `*.tf.json`, `*.tfvars`, state files, override files (`override.tf` and the like), and CLI configuration files.
- When a template upgrade renames a resource or moves it into a module, declare "old address → new address" with a `moved` block; the platform then changes only the address and leaves the cloud resource untouched, and the plan shows it as "Rename". Without `moved`, the platform treats it as destroying the old resource and creating a new one.
- Do not put access keys in the files; credentials come from the cloud account.

So that the checks above cannot be bypassed, the platform also has requirements on how the files are written. The following are rejected, and the reason names the file:

- Non-ASCII characters in an identifier or attribute name (Chinese and the like may appear only in strings, comments and heredoc bodies).
- A file with a BOM, invalid UTF-8 or control characters (other than tabs and line breaks).
- Escapes or template interpolation in a block label, for example writing the label of `data "external"` in an escaped form.
- An unrecognised escape in a string.
- A heredoc end marker that is indented when it must not be (indented although the heredoc does not start with `<<-`), is followed by whitespace, or sits at the end of the file without a line break.
- An interpolation `${ }` that spans lines, or contains a comment or a heredoc.
- A multi-line block comment on the same line as code.

Recommendation: use ASCII only for identifiers in templates, and put comments on lines of their own.

At publish time the platform checks against the requirements above and reports concrete reasons for failures. The runner re-checks before every run. The reason (which file, which requirement) stays in a notification at the top right until you close it.

Provider sources allowed by the platform: operations can restrict the provider sources allowed across the whole platform with `provision.provider_sources` in the core configuration (unrestricted by default). Once configured:

- When "Allowed providers" contains a source outside the list, publishing the version is rejected, and the reason names the provider.
- When a published version uses a provider outside the list, the stacks using it cannot submit any run; an approved plan found in this situation at dispatch is voided.
- After initialisation and before running any plan, the runner also verifies that every provider actually installed is among this version's "Allowed providers"; if one is not, it refuses and the run fails.

Before tightening the list, confirm that no existing stack uses a provider about to be removed: otherwise those stacks cannot even submit a destroy plan, and the source has to be added back first.

Once the checks pass the platform may still raise notices (they do not block publishing and stay visible in the version details): a stateful resource expanded by index (`count`), where removing one item in the middle rebuilds all the ones after it, so `for_each` is recommended; or the deletion protection of a stateful resource set to false.

Each variable definition:

| Field                    | Notes                                                                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Name                     | Must match the `variable` block in the template files. `platform_tags` and `platform_region` need no definition                           |
| Label, description       | The text users see on the request page                                                                                                    |
| Type                     | Text, number, switch, list, map. Lists and maps are filled in as JSON                                                                     |
| Default                  | Sensitive variables cannot have a default                                                                                                 |
| Allowed values           | When set, users can only pick from them                                                                                                   |
| Required                 | Users must fill it in when there is no default                                                                                            |
| Sensitive                | The value is stored encrypted, not shown again after saving, masked in logs                                                               |
| Immutable after creation | Cannot be changed once the stack has resources; for variables whose change would recreate the resource                                    |
| Group                    | Variables in the same group are shown together in the request form under the group name; empty means no group                             |
| Show when                | Pick another variable and a set of values; this variable is shown only while that one has one of them, see below                          |
| Value rules              | Length and format for text, range for numbers, number of items for lists and maps; only the ones that apply to the type appear, see below |
| Live options             | Options are queried live from the cloud when requesting, instead of a fixed option list, see below                                        |

Value rules:

- Text length is counted in characters (not bytes), 0 to 4096. The format is a regular expression (Go syntax) matched against the whole value, so `^` and `$` are not needed; up to 512 characters.
- Numbers take a minimum and a maximum; lists and maps take a minimum and maximum number of items, 0 to 1000. An empty upper limit means no limit.
- Sensitive variables and switches cannot have value rules.
- The request page applies the same rules while you type; the platform validates again when the stack configuration is saved and rejects values that break a rule. Regular expression syntax the browser does not support (for example `(?i)`) is validated only on save.

Show when:

- Only other text, number or switch variables can be referenced; a variable cannot reference itself and references cannot form a cycle. One value per line, up to 50; write `true` or `false` for a switch.
- When the referenced variable is itself hidden or has no value yet, the condition counts as not met, so conditions can be chained.
- A hidden variable is not required even when marked required, and the request page does not submit its value.

Live options:

- Availability zones, instance types, images, VPCs, subnets (vSwitches) and security groups are available. Only text and list variables can use them, and a variable uses either live options or the fixed "Options", not both.
- Instance types and images can be filtered by a variable holding an availability zone; subnets and security groups by a variable holding a VPC ID. After choosing the source, pick that variable under "Filter by zone" or "Filter by VPC" next to it. Nothing is queried until that variable is filled in, and the options are queried again when it changes.
- Options are queried by the engine with the read-only credentials of the cloud account, at most 2000 at a time. When the internal endpoint of the engine is not configured or the query fails, the request page says so and users can still type the value.

### Executor validation {#template-validate}

After a version is published, the platform has a runner run `init` and `validate` on its files with the executor. The "Executor validation" column of the version list shows the result: not validated, validating, passed or failed. While a validation is in progress the list refreshes every 5 seconds.

Expand a version to see when it was validated, the number of errors and warnings, and the diagnostics (severity, summary, detail, file and line), errors first, at most 100.

People with the "Re-validate template versions" permission can click "Re-validate" in the version list; a new validation cannot be started while one is in progress.

Once operations turns on `provision.validate_required`, creating a stack and switching the template version when changing the configuration accept only versions that passed; keeping the current version and changing only variables is unaffected. The setting is off by default, in which case the result is informational. In the version dropdowns of the request page and of "Edit configuration", versions that have not passed are marked with their status.

### Pricing rules {#template-pricing}

Pricing rules let a plan estimate the change in monthly cost. Prices are maintained by the template owner; the platform does not query cloud price lists.

Expand a version and click "Edit pricing rules" next to "Pricing rules" (requires the "Edit pricing rules" permission). Editing pricing rules does not require a new version; a new version starts with the pricing rules of the previous one.

| Item                | Description                                                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Currency            | A three-letter upper-case ISO 4217 code such as `CNY`                                                                                        |
| Resource            | A resource address prefix without an index. `alicloud_instance.` matches every resource of that type, `alicloud_instance.web` only that one  |
| Label               | Shown in the cost estimate of a plan; optional                                                                                               |
| Priced by attribute | Prices are looked up by the value of this resource attribute, for example `instance_type`; empty means one monthly cost regardless of values |
| Monthly cost        | One amount when no attribute is set; otherwise one "value=monthly cost" per line, up to 500 lines                                            |

Amounts are non-negative with at most two decimal places. A version has at most 200 rules, and only one rule per resource prefix and attribute. Saving with no rules turns the estimate off.

When the version has pricing rules, the detail of a [plan](provision-change.md) shows a "Cost estimate": the estimated monthly cost after the change, the monthly cost before it and the difference, plus the count and monthly cost per kind of resource. Resources without a matching rule are listed separately and not included. It is an estimate for reference only; the cloud provider bill is authoritative.

## Cloud accounts {#account}

Create an account under [Cloud accounts](/provision/account):

| Field                          | Notes                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vendor                         | Pick the cloud this account belongs to from the list (the matching provider short name is shown in brackets, e.g. `alicloud`, `aws`); used for display and filtering                                                                                                                                                                        |
| Read-only credentials          | Environment variables injected into the runner for plans and checks. Use access keys with read-only permission only                                                                                                                                                                                                                         |
| Read-write credentials         | Environment variables injected when executing an approved plan; issued only for the execution phase                                                                                                                                                                                                                                         |
| Concurrency limit              | Runs executing simultaneously under this account; default 3, at most 20                                                                                                                                                                                                                                                                     |
| Allow production               | For long-lived read-write keys (temporary credentials not enabled), the account can be used for production stacks only when on                                                                                                                                                                                                              |
| Run with temporary credentials | On: read-write credentials are replaced by temporary credentials; see below                                                                                                                                                                                                                                                                 |
| Paused                         | While paused, queued runs under this account are no longer dispatched; approved plans keep waiting                                                                                                                                                                                                                                          |
| Use cloud audit log            | Lets the platform find out-of-band changes to managed resources and orphan resources, see below                                                                                                                                                                                                                                             |
| Automation identities          | Identities used by automation such as backup, auto scaling or operations platforms, up to 50, see below                                                                                                                                                                                                                                     |
| Linked collection source       | The resource-management cloud collection source for this account: synced once after a successful apply, and resource management uses it to show which stack a resource belongs to; the cloud tags brought back by collection are also used to find suspected orphans. Without one the platform records resources itself, see the note below |

Credentials are entered as environment variables; the names depend on the provider — for Alibaba Cloud `ALICLOUD_ACCESS_KEY` and `ALICLOUD_SECRET_KEY`, for AWS `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`; the provider's documentation is authoritative. Variable names accept uppercase letters, digits and underscores only. Credentials are stored encrypted and not shown again; when editing, leave blank to keep them, or fill in to replace the whole set.

The reason for splitting read-only and read-write credentials: the plan phase runs the user-submitted variables and template with read-only permission only, so even a faulty template cannot change cloud resources. Creating two sub-accounts in the cloud is recommended — one with a read-only policy only, one with the read-write permissions the template needs.

An account still used by a stack cannot be deleted.

### Test connection {#account-verify}

Saving only validates the format, so whether the credentials are right is confirmed by a connectivity check. The platform runs it automatically after you create an account or change credentials while editing; "Test connection" in the list runs it again at any time. The check uses the read-only credential and the read-write credential to ask the cloud vendor once each for the "current identity". This query needs no resource permissions and changes nothing in the cloud.

| Result        | Meaning                                                                                                                                |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Connected     | The vendor accepts the access key. The cloud account and identity it belongs to are shown, so you can spot a key from another account  |
| Failed        | The vendor rejected the access key: mistyped, disabled or deleted                                                                      |
| Not confirmed | The vendor could not be reached this time (no network from the engine to the cloud, or a timeout). There is no conclusion; retry later |
| Not supported | Only access keys of Alibaba Cloud (`alicloud`) and Tencent Cloud (`tencentcloud`) accounts can be checked for now                      |

A failed check does not block saving; the result is only shown on the spot and is not recorded. It only confirms that the access key is valid. It does not check whether the permissions are sufficient, nor the role assumed for temporary credentials — those show up at plan or apply time. One person can run only one check at a time. "Test connection" needs its own permission (the "Test connection" permission under Cloud accounts).

### Temporary credentials {#temporary-credentials}

Read-write credentials are long-lived keys by default: they are handed to the runner as is during execution and cannot be taken back from a runner that has lost contact. With "Run with temporary credentials" on, the long-lived key is kept by the execution engine only, to obtain temporary credentials from the cloud provider; each run receives a temporary credential valid only for that run, and it simply expires if the runner loses contact. Recommended for production stacks.

- Issuing method: Alibaba Cloud or Tencent Cloud.
- Role ARN: the role assumed at run time; read and write permissions on the resources are granted to it. The long-lived key in the read-write credentials must be allowed to assume it.
- Maximum session duration: must match the role setting in the cloud, 900 to 43200 seconds, blank means 3600. A run is not dispatched if the validity it needs (run timeout plus stop grace) exceeds it.
- STS region: Tencent Cloud only.

With this on, the read-write credentials only need the access key pair used for issuing (Alibaba Cloud: `ALICLOUD_ACCESS_KEY` and `ALICLOUD_SECRET_KEY`; Tencent Cloud: `TENCENTCLOUD_SECRET_ID` and `TENCENTCLOUD_SECRET_KEY`). When enabling it for the first time or changing the issuing method, enter the read-write credentials again.

### Audit log {#account-audit}

With "Use cloud audit log" on, the engine uses the account's read-only credential to pull the cloud provider's operation audit log (Alibaba Cloud ActionTrail, Tencent Cloud CloudAudit) periodically for the regions the stacks are in. Only two kinds of events matter: writes to managed resources from outside the platform, and resources the platform created but never recorded in the state. Request parameters are kept only as a masked summary; credentials are never stored.

- The read-only credential needs permission to query audit events (`actiontrail:LookupEvents` on Alibaba Cloud, `cloudaudit:DescribeEvents` on Tencent Cloud); without it the account list shows the number of consecutive failures and the reason.
- Credentials the platform itself uses (read-only, read-write or temporary-credential sessions) are recognised and do not count as out of band.
- The provider's service identities (auto renewal, system maintenance) only trigger one read-only check.
- Identities listed under "Automation identities" (matched by principal ID, access key ID or user name) likewise only trigger a check and do not count as out-of-band changes. When a human identity that is not listed changes a managed resource, the stack becomes "drifted" and a strict-tier stack drops to standard automatically.
- A resource the platform created in an apply that then failed, and which is still not in the state after the grace period (30 minutes by default), is recorded as an orphan resource.

Click "On" in the "Audit log" column of the account list to see how far each region has been read and whether the last pull failed. When a period has too many events to read through, the platform skips it and leaves a note here (kept for 24 hours), and schedules one read-only check for each of the account's stacks in that region, so that the check makes up for changes that may have been missed. Events are kept for a limited time (engine setting `audit_retention`, 90 days by default).

Strict-tier stacks require the account to have the audit log connected; it cannot be turned off while a strict-tier stack still uses the account.

Operations can turn on `provision.require_audit` in the core configuration (off by default): once on, a cloud account without the audit log connected cannot be used for a new stack, and its stacks cannot submit a change plan (destroy and revert are not restricted; read-only checks run as usual).

### Resource records and suspected orphans {#account-inventory}

Resources managed by stacks need a record in [resource management](cmdb-ci.md) before other features (alerts, incidents, cost) can link to them.

- With a linked collection source: cloud collection keeps the records, and the platform triggers one sync after a successful apply. The Alibaba Cloud and Tencent Cloud collectors also bring back the cloud-side tags (the "云上标签" (cloud tags) field in the resource details). Every 30 minutes the platform scans each account: a resource that carries a stack's tag (`reborn_stack`) but is not in that stack's state is recorded as a suspected orphan of that stack — a hint only, the stack is not locked. The hint goes away once the resource is deleted, brought into the state, or loses the tag.
- Without a linked collection source: the platform creates a [push sync source](cmdb-sync.md#push) for the account, named "资源编排 · <account name>", and after every apply that changed resources writes the resource list of all stacks under the account into it; it is not created when the account has no resources to record. Resources recorded this way only have a name ("<stack name>/<resource address>"), cloud ID, vendor and region — no attributes such as size or IP; for complete attributes create a cloud collection source and link it to the account. Do not edit or delete that sync source by hand (it is recreated at the next apply). Its sync interval is 7 days and is only used to decide whether resources are stale: the platform pushes only after an apply, with no fixed rhythm, so a short interval would keep marking these resources stale. Operations can turn this recording off with `provision.inventory_fallback_off`.
- After resources are destroyed: when resources in a stack are destroyed (some of them, or the whole stack so that the account has no resources left), the resources previously recorded in this sync source are marked as disappeared and auto-retire after the sync source's disappearance grace period (24 hours by default).
- When a collection source is linked later: the platform stops writing to that push sync source; the duplicate records already in it go through disappearance and retirement automatically and no longer show as managed, and they can also be retired or deleted by hand in resource management.
- Only the record that belongs to the account counts as managed: when the cloud account has a linked collection source, that means the resources synced by this collection source; when it has none, only the records in "资源编排 · <account name>". A resource with the same cloud ID collected by another cloud collection source does not count as managed.

Known limitation: when a single cloud account has more than 20000 resources, recording switches to incremental writes in batches. Incrementals carry no disappearance judgement, so destroyed resources are not retired automatically; they are only marked stale and have to be retired by hand in resource management.

In resource management, the name and the sync-written fields of a resource managed by a stack cannot be edited by hand, and it can be neither retired, deleted nor detached from sync by hand: change the stack's configuration and apply instead. Environment, owner, tags and manually maintained fields can still be changed.

## Global switches {#control}

The "Global switches" card at the top of the cloud accounts page shows the runner overview (how many runners are enabled and how many of them are online; with no runner enabled, submitted changes stay queued) and has three operations.

### Pause dispatch {#pause}

While paused, no queued runs are handed to runners; approved plans keep waiting; runs already executing are unaffected. Use it to halt changes when a vendor has an outage or a template turns out to be seriously faulty. After resuming, queued runs continue. Requires the "Pause / resume dispatch" button permission.

### Declare data recovery {#recover}

Use only after the database has been restored from backup. The restored state file reflects the moment of the backup; changes executed afterwards are not in it, and continuing to change directly might create duplicates or delete resources by mistake. After declaring:

- All unexecuted plans and destroy permits are voided.
- Every stack with resources must pass a read-only check before generating a change plan again. Mismatches found by the check are handled as [drift](provision-stack.md#check).

The operation requires typing `RECOVER` to confirm and cannot be undone. Requires the "Declare data recovery" button permission. For the full recovery procedure see backup and restore in the ops docs.

### Run consistency checks {#recovery-checks}

After declaring a data recovery there is no need to open every stack: "Run consistency checks" submits one read-only check for each stack not checked since the recovery, or in the "Needs check" state. It only reads cloud resources and changes nothing. Stacks with a run or an unfinished plan in flight, and destroyed stacks, are skipped. At most 200 are submitted at a time; with more stacks, run it again once that batch has finished. It uses the same permission as "Declare data recovery".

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

If the execution engine temporarily cannot accept the state the node hands back during a shutdown, the final report of that run may not be sent in time: the run is treated as "unknown", the stack enters "needs check", and the final state file is left in the quarantine directory under the node's working directory, for an operator to retrieve and handle by hand. When the executor container is terminated for hitting its memory limit, the stack likewise enters "needs check", see [Status reference](provision-stack.md#status).

### Security requirements {#runner-security}

- During runs the node holds cloud credentials in plain text and state files; keep the node in a controlled network and do not share the machine with other purposes.
- By default the node runs OpenTofu in a container; the host needs a container runtime, and the execution image (containing OpenTofu and the required providers) must be pinned by digest.
- The connection between node and engine should use TLS in production.
- In production, do not turn off container isolation, and have the node install providers only from the provider mirror directory in the execution image (node setting `provider_mirror`); also ask operations to configure the platform's list of allowed provider sources (`provision.provider_sources`).

## Audit {#audit}

Creates, updates and deletes of templates, versions, cloud accounts, runners and stacks; approvals, withdrawals and revocations of plans and destroy permits; requests and reviews of out-of-band change handling and removal of waivers; pausing dispatch and declaring data recovery — all are recorded in the [audit center](/audit/event) under the module "Provisioning". Credentials and sensitive variable values never appear in the records.
