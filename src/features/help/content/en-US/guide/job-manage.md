# Job configuration and security policy

This page is for whoever maintains jobs and for administrators: how to maintain job templates and the script library, how to run jobs on a schedule or from external triggers, how to configure projects, credentials and runners, and how to use the security policy to keep risky operations in check. For how to run things see [Running jobs and viewing results](job-run.md).

## Job templates {#template}

[Job Templates](/job/template) sits under the "Jobs" menu. The list shows each template's project, playbook, target hosts, credential, enabled state and version; search by name, playbook or description, filter by project and "Enabled". The markers after a template's name — "Exclusive", "Approval", "Sliced", "Check" — mean the corresponding option is on.

### Create a job template {#create-template}

Needs the "Create job template" permission. Have a [project](#project) and a [credential](#credential) first.

1. Click "New job template".
2. "Basics": enter the "Name" and decide whether it is "Enabled" and "Requires approval". With "Requires approval" on, every run — check mode included — waits for approval first.
3. "What to run": choose the "Project" and enter the "Playbook", the path relative to the repository root ending with .yml or .yaml. Then choose the "Credential".
4. "Target hosts": chosen the same way as in Quick Run, see [Choose target hosts](job-run.md#target). "Preview hosts" shows how many hosts currently match and how many of them are runnable.
5. "Parameters": define here what has to be filled in at run time, see [Parameters](#params).
6. "Options": see [Template options](#template-options).
7. Save.

> [!NOTE]
> The playbook's hosts must be all. Which hosts run is decided by the template's "Target hosts", not by the playbook.

With "Filter by conditions" as the target selection, the filter is re-evaluated on every run and newly recorded resources that match are included automatically.

Field requirements:

| Field               | Description                                                                                                                        | Limits and defaults                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| "Name"              | The template's name; it is also what execution records show                                                                        | Required, up to 64 characters, unique among templates            |
| "Enabled"           | A disabled template cannot be run                                                                                                  | On by default                                                    |
| "Requires approval" | Every run (check mode included) waits for approval first. Targets with a protected environment always need it, whatever the switch | Off by default                                                   |
| "Description"       | Shown under the name in the list                                                                                                   | Optional, up to 255 characters                                   |
| "Project"           | The Git repository holding the playbook                                                                                            | Required                                                         |
| "Playbook"          | Path relative to the repository root, e.g. `deploy/site.yml`                                                                       | Required, ends with .yml or .yaml, no `..`, up to 255 characters |
| "Credential"        | The SSH account for the target hosts; also provides the become method and password                                                 | Required                                                         |
| Target hosts        | "Resource type", "Address from", "Selection" and the resources or filter conditions                                                | See [Choose target hosts](job-run.md#target)                     |

On saving, target hosts are validated against your data scope: you cannot point a template at a resource type you cannot see.

### Effects of editing a template {#template-edit}

Every save increments the template's "Version". After a change:

- Executions already submitted are not affected; they use the content as of submission.
- Anyone with the "Run job" dialog open is asked to reopen and confirm before submitting.
- Every schedule and trigger using this template stops firing until someone reopens it, reviews and saves. The reason and the fix are in [Reconfirm after a template changes](#template-pinning).

So after editing a template used by schedules or triggers, remember to reopen and save each one in [Schedules](/job/schedule) and [Triggers](/job/trigger).

### Parameters {#params}

Parameters are filled in at run time and passed to the playbook as extra vars of the same name. A template takes up to 30 parameters. Click "Add parameter" and fill in each:

| Item         | Description                                                                  | Limits                                                                                                                                                                                                                                |
| ------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Variable     | The variable the playbook references, e.g. `app_version`                     | Starts with a lowercase letter; lowercase letters, digits and underscores only; up to 64 characters; unique in the template. Must not start with `ansible_` or `cmdb_` or use an Ansible reserved name (e.g. `name`, `hosts`, `tags`) |
| Display name | The name the runner sees                                                     | Required, up to 64 characters                                                                                                                                                                                                         |
| Type         | "Text", "Multiline text", "Integer", "Decimal", "Switch", "Single choice"    | Defaults to "Text". Changing the type clears the default and the choices                                                                                                                                                              |
| "Required"   | When checked it must be filled in at run time                                | Unchecked by default                                                                                                                                                                                                                  |
| Choices      | Only for "Single choice"; type and press Enter; separate several with commas | 1-50, up to 128 characters each                                                                                                                                                                                                       |
| Default      | The value pre-filled at run time                                             | Optional, up to 1024 characters, must match the type: "Switch" only true or false, "Single choice" only one of the choices                                                                                                            |
| Help text    | Shown under this parameter in the run dialog                                 | Optional, up to 255 characters                                                                                                                                                                                                        |

When a variable collides with a reserved name, add a business prefix — rename `name` to `app_name`, for example.

At run time, optional parameters left empty take their default; those without a default are not passed to the playbook. A "Switch" is always passed, false when off. Values are length-limited too: "Text" up to 4096 characters, "Multiline text" up to 65536. Variables the template does not define cannot be passed at run time.

### Template options {#template-options}

"Forks", "Timeout", "SSH port", "Run with become", "Runner zone", "Rolling batch size" and "Failure threshold" mean the same, with the same ranges and defaults, as in Quick Run, see [Options](job-run.md#options). A template has these additional options, all off or 0 by default; "Verbosity" defaults to "Normal":

| Option       | Effect                                                                                                                                                                                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Verbosity"  | Log detail: "Normal", "Verbose (-v)", "More verbose (-vv)", "Debug (-vvv)"                                                                                                                                                                                                                             |
| "Check mode" | Runs in check mode by default, reporting changes without applying them; can be changed per run                                                                                                                                                                                                         |
| "Show diff"  | Print file change diffs in the log                                                                                                                                                                                                                                                                     |
| "Slice size" | One submission is split into several executions (up to 10 slices) that runners can run in parallel; 0 means no slicing. When on, the slice size must not exceed the per-execution host limit, and one submission covers at most "slice size × 10" hosts — the total may exceed the per-execution limit |
| "Exclusive"  | When on, no new run can be submitted while one is unfinished                                                                                                                                                                                                                                           |

"Slicing" and "Exclusive" cannot be combined: setting one makes the other unavailable in the form. "Slice size" is 500 at most.

### Enable, disable and delete {#template-ops}

The buttons in the action column follow permissions:

| Action           | Permission needed                      | Description                                                                                                                                        |
| ---------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Run"            | "Run job"                              | See [Run a job template](job-run.md#run-template). Disabled while the template is disabled                                                         |
| Edit             | "Edit / enable / disable job template" | Opens the same form as creating. What saving changes is in [Effects of editing a template](#template-edit)                                         |
| Enable / disable | "Edit / enable / disable job template" | Toggles the switch in the list directly. Disabling asks for confirmation; a disabled template cannot be run, submitted executions are not affected |
| "Executions"     | "Executions" menu permission           | Opens every execution of this template                                                                                                             |
| Delete           | "Delete job template"                  | Deletes after confirmation; cannot be undone. Existing execution records are kept but can no longer be rerun                                       |

Toggling counts as a save too: the "Version" increments and the schedules and triggers using the template need reconfirmation.

## Script library {#script}

[Scripts](/job/script) keeps the scripts you use often, so Quick Run can pick them instead of pasting every time.

1. Click "New script" (needs the "Create script" permission).
2. Enter the "Name", choose the "Interpreter" (bash, sh, python3; bash by default) and enter the "Content", 256KB at most. "Description" is optional.
3. Save.

A minimal example:

```bash
#!/bin/bash
# Show disk usage
df -h
```

Scripts using the python3 interpreter require python3 on the target hosts.

A fresh installation presets 8 scripts whose names start with `builtin_`: 系统概况、磁盘使用情况、资源占用最高的进程、监听端口、服务状态、日志检索、连通性检查, and 「上报主机事实」 (`builtin_cmdb_report_host`). The first 7 only inspect the host and change nothing; 「上报主机事实」 reads this host's hostname, IP, serial number, vendor and model, CPU, memory, disks and OS information and POSTs once to a push sync source of the CMDB, with the push URL, push token and model code as its arguments (default `physical_server`; `virtual_machine` for virtual machines), see [Push sync sources](cmdb-sync.md#push). The token stays in the execution record as an argument, so give the reporting-only source its own token and do not reuse another. Preset scripts can be edited or deleted, and later upgrades will not overwrite your changes.

The list shows each script's interpreter, size and version; search by name and description, filter by "Interpreter". Action column:

- "Run": opens Quick Run with this script; needs the "Quick Run" menu permission plus submit permission.
- Edit: needs the "Edit script" permission. Every save increments the "Version".
- Delete: needs the "Delete script" permission; deletes after confirmation and cannot be undone.

A quick run uses the script's version at the moment of submission and its content is saved with the execution record, so editing or deleting the script later does not affect existing records.

## Schedules {#schedule}

[Schedules](/job/schedule) sits under the "Schedules & Triggers" menu and runs a job template automatically on a cron expression.

1. Click "New schedule" (needs the "Create schedule" permission).
2. Enter the "Name" and choose the "Job template".
3. Enter the "Cron": the standard 5 fields — minute hour day month weekday — with a minimum interval of 1 minute; seconds fields and notations like `@every` are not supported. The default is `0 3 * * *`; pick a "Preset" instead: "Every 5 minutes", "Hourly", "Daily at 3:00", "Mondays at 3:00", "1st of month at 3:00". Choose the "Timezone"; the default is the browser's. The next 5 runs (in your local time) are listed below to check the expression.
4. "On missed run": what to do when a trigger time is missed, e.g. during downtime — "Skip" (default) or "Run once". A trigger less than two periods late still runs and does not count as missed; two periods or more does. With "Run once", no matter how many were missed, only one runs.
5. When the template has parameters, fill the "Fixed parameter values"; every trigger uses this set. Parameters left empty take the template's default at each trigger.
6. Decide whether to "Enable" (on by default) and save.

For example, every weekday at 2:30 is written `30 2 * * 1-5`.

Things to note:

- A schedule runs as its owner and target hosts resolve within the owner's data scope. Whoever saves it is the owner; editing or toggling makes the operator the owner.
- The owner needs run permission, otherwise saving shows "You are not allowed to run jobs". The permission is rechecked at every trigger: if the owner later loses it, the trigger fails and someone with permission must save it again. Disabling is exempt — anyone with edit permission can disable a schedule at any time.
- When approval is needed, every trigger produces one execution waiting for approval.
- Saving records the template version of that moment. If the template is edited later, the schedule stops firing, see [Reconfirm after a template changes](#template-pinning).
- The "Owner" column is whose identity it currently runs as. "Last run" opens that execution; a red icon next to it means the latest trigger did not succeed — hover to see why, for example the trigger time was missed and skipped, the owner lacks run permission, or the template was edited. Look here first when a schedule did not run as expected.
- The list searches by name and description and filters by "Template" and "Enabled". Under the "Cron" column is the next run, or "Disabled; will not run" when off. For a schedule whose template was deleted, "Template" shows "Template deleted" and it can no longer fire successfully.
- "Executions" in the action column opens every execution it submitted. Enabling and disabling both ask for confirmation, and whoever enables it becomes the owner.
- Editing and toggling need the "Edit / enable / disable schedule" permission; deleting needs "Delete schedule". After deletion it no longer runs and cannot be undone; submitted executions are not affected.
- One planned time submits at most one execution. A refused submission (template disabled, owner without permission, …) counts as a failed trigger; the next one fires as usual.

### Reconfirm after a template changes {#template-pinning}

Schedules and triggers run automatically as their owner. To keep the owner from unknowingly running content someone else changed, they record the template version when saved. Once the template is saved again:

- The schedule no longer submits at its times; the red icon beside "Last run" carries the English reason `the job template changed … since this was last saved`.
- The trigger's calls and alerts likewise stop submitting; the reason is recorded in its [Fires](#trigger-fires).
- Re-enabling straight from the list switch is refused too.

The fix: open the schedule or trigger's edit dialog, review the template's current content and parameter values, and save. Whoever saves becomes the new owner.

## Triggers {#trigger}

[Triggers](/job/trigger) let a job template be fired by external events; there are two types and the type is fixed once created. Like schedules, a trigger submits as its owner, validated and approved like a manual run: whoever saves it is the owner and needs the "Run job" permission, rechecked at every trigger; after the template is edited it must be saved again to keep firing, see [Reconfirm after a template changes](#template-pinning). The "Owner" column is whose identity it currently runs as.

The list searches by name and description and filters by "Type" and "Job template". Action column buttons follow permissions:

| Action           | Permission needed                 | Description                                                                                                               |
| ---------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Edit             | "Edit / enable / disable trigger" | The type cannot change; everything else can. Whoever saves becomes the owner                                              |
| Enable / disable | "Edit / enable / disable trigger" | Toggles the switch in the list; both ask for confirmation. Disabled, external calls are refused and alerts no longer fire |
| "Fires"          | Opening the page is enough        | See [Fires](#trigger-fires)                                                                                               |
| "Reset token"    | "Reset trigger token"             | Only on "Open API" triggers                                                                                               |
| Delete           | "Delete trigger"                  | The token stops working immediately and cannot be restored. Submitted executions are not affected                         |

Fields shared by both types:

| Field                    | Description                                                                                                                                                       | Limits and defaults                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| "Name"                   | The trigger's name                                                                                                                                                | Required, up to 64 characters, unique       |
| "Job template"           | The template to run when fired                                                                                                                                    | Required                                    |
| "Fixed parameter values" | Filled when the template has parameters; every trigger uses this set. An Open API trigger with "Allow caller parameters" on may leave required ones to the caller | Validated against the template's parameters |
| "Cooldown"               | Calls or alerts within this window after a fire are skipped and recorded as "Skipped"                                                                             | 0 to 24 hours; 0 (default) means unlimited  |
| "Enabled"                | Disabled, it no longer fires                                                                                                                                      | On by default                               |
| "Description"            | Shown under the name in the list                                                                                                                                  | Optional, up to 255 characters              |

### Open API {#trigger-api}

Called by a workflow "Automatic task" node or an external system.

1. Click "New trigger", choose the "Open API" type, enter the "Name" and choose the "Job template".
2. To let callers pass parameters, turn on "Allow caller parameters": callers may override fixed values and supply required ones.
3. For a workflow that should wait for the job to finish, fill the "Workflow signal": starts with a letter; letters, digits and `_ . -` only; up to 64 characters.
4. "Cooldown": calls within this window after a fire are skipped; 0 means unlimited, 24 hours at most.
5. After saving, the "Token" appears together with the endpoint, an example call and how to use it in a workflow.

> [!WARNING]
> The token is shown only this once and cannot be viewed after closing; copy and store it immediately. Once lost, the only way forward is "Reset token" — the old one stops working immediately and callers still using it will fail.

"Reset token" needs the "Reset trigger token" permission, and whoever resets must have the "Run job" permission themselves. After a reset, that person becomes the trigger's owner and later runs use their identity and data scope.

#### How to call it {#trigger-api-call}

After the dialog closes, the endpoint and example are not shown again; here is the full contract. The trigger ID is the last segment of the endpoint — note it down together with the token when creating.

| Item           | Value                                               |
| -------------- | --------------------------------------------------- |
| Method         | POST                                                |
| URL            | `<platform>/api/v1/open/job/trigger/<trigger ID>`   |
| Authentication | Header `Authorization: Bearer <token>`              |
| Body           | JSON; may be empty or an empty object, 1MiB at most |

The body may carry these fields, all optional:

| Field        | Purpose                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `requestId`  | Idempotency key. Repeating the same value submits only one execution; use it on timeout retries to avoid doubles |
| `params`     | Parameter values keyed by the template parameter variables. Only effective with "Allow caller parameters" on     |
| `instanceId` | Workflow instance ID. With a "Workflow signal" set, the signal goes to this instance when the job ends           |
| `title`      | Short note for this call, shown in the "Source" column of the fire records, up to 255 characters                 |

```bash
curl -X POST '<platform>/api/v1/open/job/trigger/<trigger ID>' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{"requestId": "deploy-20250101-1", "params": {"app_version": "1.2.3"}}'
```

An accepted call returns 200. `result` is the outcome: 1 submitted, 2 skipped, 3 failed; for 2 and 3 `executionId` is empty, `variables` is an empty object and a `reason` field explains why. The response when an execution was submitted:

```json
{
  "executionId": "<execution ID>",
  "result": 1,
  "variables": { "jobExecutionId": "<execution ID>" }
}
```

Calling again with the same `requestId` returns the first call's result.

Cases where no execution is submitted:

| Case                | What you see                                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Wrong token         | 401. After 20 failed authentications from the same source address within one minute, calls in that minute return 429                    |
| Trigger disabled    | 409 with `trigger is disabled`                                                                                                          |
| Inside the cooldown | 200 with `result` 2; recorded as "Skipped" in the [fires](#trigger-fires)                                                               |
| Submission refused  | 200 with `result` 3 — for example the template is disabled or was edited, or a blocking rule matched; the reason is in the fire records |

#### Using it in a workflow {#trigger-workflow}

1. In [Workflow Settings](/workflow/config), create an endpoint under "Webhook Endpoints" with the call URL as its address and the token as its signing secret. A workflow's "Automatic task" node calling this endpoint carries the workflow instance ID automatically, and workflow variables sharing a name with template parameters are passed as parameter values when "Allow caller parameters" is on.
2. For a workflow that should wait for the job, fill the trigger's "Workflow signal" and add a "Timer / wait" node after the "Automatic task" node, with its type set to "Wait for a signal" and the same signal name.
3. When the job ends the workflow receives the signal with three variables: `jobExecutionId` (execution ID), `jobStatus` (execution status code, 3 to 10) and `jobSuccess` (whether it succeeded). Later nodes can branch on `jobSuccess`.

`jobStatus` values: 3 succeeded, 4 failed, 5 partially failed, 6 cancelled, 7 timed out, 8 unknown, 10 approval rejected.

Without a "Workflow signal" the workflow does not wait for the job. Whether the signal went out is in the "Workflow signal" column of the fire records.

For sliced templates the signal waits until every slice has finished. If the workflow has not reached the waiting node yet, the platform retries later; it gives up after more than 3 days since the trigger, or once the workflow instance has ended.

> [!NOTE]
> Without an encryption master key configured, triggers support only `Authorization: Bearer` authentication, and the signature authentication used by workflow webhooks is unavailable. If workflow calls keep returning 401 although the token is correct, ask a platform administrator to check the master key configuration.

### Alert {#trigger-alert}

Runs the job automatically when an alert fires (self-healing), once per unmuted event.

1. Choose the "Alert" type, enter the "Name" and choose the "Job template".
2. "Alert match": choose the "Alert rules" (up to 50; empty means any rule), the "Severities" (none checked means any severity) and the "Label conditions" (all alert labels must match exactly; up to 10). When no alert rule limits it, at least one label condition is required.
3. "Host label": the alert label holding the host address, e.g. `instance`. When set, the job runs only on the target host whose address equals the label value (without :port), and is skipped when none matches; empty runs on all of the template's target hosts.
4. Set a "Cooldown" to keep one problem from firing repeatedly.

Label names start with a letter or underscore, use letters, digits and underscores only, and must be unique; values are limited to 256 characters. "Host label" follows the same naming rules.

A trigger only handles alerts that first fire after it is enabled: creating or re-enabling a trigger does not replay jobs for events already firing. Alerts produced while the platform was down are reviewed for the last 10 minutes only after recovery; earlier ones are not made up.

### Fires {#trigger-fires}

"Fires" in the action column lists every fire of this trigger, filterable by "Result". Look here first when a job did not fire as expected. Fire records are kept for 180 days.

| Column                  | Content                                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| "Time"                  | When the call arrived or the alert was handled                                                                           |
| "Result"                | "Submitted", "Skipped", "Failed"                                                                                         |
| "Source"                | For Open API the caller's `title`; for alerts the alert rule's name                                                      |
| "Skip / failure reason" | For example inside the cooldown, template disabled, template edited, owner without run permission, blocking rule matched |
| "Execution"             | Submitted ones have "Detail" into that execution                                                                         |
| "Workflow signal"       | Only on "Open API" triggers: "Not needed", "Pending", "Sent", "Given up"; click to open the workflow instance            |

## Resources {#resource}

The "Resources" menu has three tabs, usually maintained by administrators.

### Projects {#project}

[Projects](/job/project) are the Git repositories holding playbooks.

1. Click "New project" (needs the "Create project" permission), enter the "Name", "Repository URL" and "Branch / tag".
2. Choose the "Authentication" and fill in the matching secret.
3. Save.

| Field             | Description                                                                                | Limits                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| "Name"            | The project's name                                                                         | Required, up to 64 characters, unique                                                            |
| "Repository URL"  | http(s):// or ssh (`ssh://…` or `user@host:path`)                                          | Required, up to 512 characters, do not embed credentials                                         |
| "Branch / tag"    | The latest commit of this branch or tag is fetched on every run                            | Required, up to 128 characters                                                                   |
| "Authentication"  | "None": public repository; "Username + token": http(s) URLs only; "SSH key": ssh URLs only | Required, must match the repository URL's protocol                                               |
| "Username"        | For "Username + token". For GitLab access tokens any value works, e.g. oauth2              | Required, up to 128 characters                                                                   |
| "Access token"    | For "Username + token"                                                                     | Cannot be viewed after saving                                                                    |
| "SSH private key" | For "SSH key"                                                                              | OpenSSH / PEM format; passphrase-protected keys are not supported; cannot be viewed after saving |
| "Description"     | Shown under the name in the list                                                           | Optional, up to 255 characters                                                                   |

When editing a project (needs the "Edit project" permission):

- An empty token or key keeps the saved one.
- After changing "Authentication" the token or key must be entered again; switching to "None" clears the saved token or key.
- After changing "Repository URL" the token or key must be entered again as well; the saved one is not carried over to the new URL.

Deleting needs the "Delete project" permission. A project still used by job templates cannot be deleted; the "Templates" column counts the templates using it. Deleting destroys the repository secret; existing execution records are not affected.

A few limits: the repository is fetched anew on every run, taking only the latest commit of the configured branch or tag, without submodule support; collections and roles the playbook uses are not installed automatically and a platform administrator must install them on the runners beforehand; an ansible.cfg in the repository has no effect.

> [!WARNING]
> Playbooks from the repository run on the runners and can use the credential chosen in the template. Anyone who can modify the repository can effectively use those credentials — manage write access and branch protection accordingly.

### Credentials {#credential}

[Credentials](/job/credential) are the SSH accounts for signing in to target hosts.

1. Click "New credential" (needs the "Create credential" permission) and enter the "Name" and "Login user". The name is up to 64 characters and unique; the username allows letters, digits, underscores, dots and hyphens only, not starting with a hyphen, up to 64 characters.
2. Choose the "Type" — "SSH key" or "SSH password" — and enter the key or password.
3. "Privilege escalation": choose the "Become method" ("None", "sudo", "su"). With sudo or su enter the "Become user", and the "Become password" when one is needed; leave it empty for passwordless escalation. This only configures how to escalate; whether a run escalates is decided by the "Run with become" switch of the template or quick run.
4. Save.

Keys, passwords and become passwords are write-only: never viewable after saving, used only at run time. The "Fingerprint" in the list is the SHA256 fingerprint of the key's public half, telling keys apart; passwords have none. Search by name, username and description; filter by "Type".

Deleting needs the "Delete credential" permission. A credential still used by job templates cannot be deleted; the "Templates" column counts the templates using it. Deleting cannot be undone and destroys the key or password.

When editing a credential (needs the "Edit credential" permission):

- An empty key or password keeps the saved one; after changing the "Type" it must be entered again.
- An empty "Become password" keeps the saved one. To remove it, check "Clear the saved become password". Setting the "Become method" to "None" clears the become user and password together.
- Keys must be OpenSSH / PEM format; passphrase-protected keys are not supported.

Credentials of the "SSH password" type require sshpass on the runners.

### Runners {#runner}

[Runners](/job/runner) lists every node's "Zone", "Connectivity", "Last seen", "Hostname", "Agent version" and "Load" (running jobs / concurrent job capacity). Search by name, zone and hostname. The page refreshes every 10 seconds.

Connecting a runner takes three steps: register on the page, deploy and start on the machine, come back and confirm it is online.

1. Click "Register runner" (needs the "Register runner" permission), enter the "Name" (up to 64 characters, unique) and pick or type a "Zone" as needed. Zones allow letters, digits, dots, underscores and hyphens only, starting with a letter or digit, up to 64 characters; jobs with a zone go only to runners in that zone, jobs without one go to any runner.
2. After saving, the "Token" appears — shown only once; copy it immediately.
3. Configure and start it on the machine following [Deploy a runner](#runner-deploy).
4. Back in the list, the runner is connected once "Connectivity" shows "Online".

What "Connectivity" means:

| Status            | Meaning                                                                         |
| ----------------- | ------------------------------------------------------------------------------- |
| "Online"          | The node reports heartbeats normally and can take jobs                          |
| "Offline"         | It connected before but has no recent heartbeat. "Last seen" is its last report |
| "Never connected" | Registered, but no program has connected with this token yet                    |

Other actions:

| Action           | Permission needed                | Description                                                                                                                                                                          |
| ---------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Edit             | "Edit / enable / disable runner" | Change the name, zone, description and enabled state                                                                                                                                 |
| Enable / disable | "Edit / enable / disable runner" | Disabling asks for confirmation. A disabled runner takes no new jobs; running jobs are not affected. With no other runner available in its zone, jobs requiring the zone stay queued |
| "Reset token"    | "Reset runner token"             | The old token stops working immediately; the new one is shown only once. Until the runner gets the new token and restarts, it can take no jobs and report no results                 |
| Delete           | "Delete runner"                  | The token stops working immediately. Jobs running on it will be marked "Unknown" later; the platform does not rerun them                                                             |

### Deploy a runner {#runner-deploy}

This section is for platform administrators. The runner and the job engine are the same program (the platform's job service), started in the runner role. The platform's bundled Docker Compose and Helm deployments start only the job engine, without a runner; the platform's job service image also has no Ansible. You deploy the runner yourself with the same job program, on a machine that can reach the target hosts, installing the dependencies below.

The machine needs:

| Dependency                             | Purpose                                                   |
| -------------------------------------- | --------------------------------------------------------- |
| ansible-core                           | The runner runs jobs through ansible-playbook             |
| git                                    | Fetches project repositories                              |
| openssh-client                         | Provides ssh, ssh-agent and ssh-add; OpenSSH 7.6 or newer |
| sshpass                                | Only needed with "SSH password" credentials               |
| Collections and roles for the playbook | Must be installed beforehand; the runner installs nothing |

Network-wise, a runner only needs outbound access to three places: the job engine's runner port (8051 by default), the Git server, and the target hosts' SSH port. It needs no database access and no listening port. The engine's runner port is not published in the platform's bundled deployments; a platform administrator has to publish it first. Tokens and credentials travel over this port — configure TLS in production.

Set these environment variables before starting:

| Variable                   | Required | Description                                                                                                                                               |
| -------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SERVER_ROLES`             | Yes      | Must be `runner`. Unset, the program also connects to the database as the job engine                                                                      |
| `REBORN_RUNNER_TOKEN`      | Yes      | The token received at registration                                                                                                                        |
| `REBORN_RUNNER_ENGINE_URL` | Yes      | The job engine's runner endpoint, starting with http or https                                                                                             |
| `REBORN_RUNNER_WORK_DIR`   | Yes      | Working directory. Each run creates a temporary directory in it, deleted when it ends. Path up to 52 bytes, no spaces or quotes, one directory per runner |

```bash
export SERVER_ROLES=runner
export REBORN_RUNNER_TOKEN='<access token>'
export REBORN_RUNNER_ENGINE_URL='https://<job engine address>:8051'
export REBORN_RUNNER_WORK_DIR='<working directory>'
```

Once set, start it with the configuration directory bundled with the job program. The exact command depends on how your job program is packaged; follow the deployment package.

The remaining settings live in the job program's configuration file and usually need no change:

| Setting                  | Default                        | Description                                                                                                                                                                                                     |
| ------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `runner.capacity`        | 2                              | Concurrent jobs, the denominator of the "Load" in the list                                                                                                                                                      |
| `runner.known_hosts`     | known_hosts under the work dir | The file recording host public keys                                                                                                                                                                             |
| `runner.strict_host_key` | false                          | false records a host's public key on first connection and refuses once it changes; true connects only to hosts already in known_hosts — target hosts and SSH-protocol Git servers must be registered beforehand |
| `runner.ca_file`         | empty                          | CA for verifying the job engine's certificate; empty uses the system roots                                                                                                                                      |
| `runner.cancel_grace`    | 30 seconds                     | On cancellation, the grace period between the termination signal and the forceful kill                                                                                                                          |
| `runner.drain_timeout`   | 10 minutes                     | How long a stopping node waits for running jobs to finish                                                                                                                                                       |

Deployment advice:

- Run it under a dedicated non-root account and keep other secrets off the machine.
- Put the working directory on an in-memory filesystem: SSH and become passwords are briefly written there during runs. An in-memory filesystem is wiped on reboot; to keep host keys across reboots, point `runner.known_hosts` at a persistent path.
- Divide nodes and "zones" by trust boundary: do not hand one node the credentials of different teams or environments.
- When stopping a node, send a termination signal and allow enough time for running jobs to finish. If it is killed forcefully, its running jobs turn "Unknown".

If a node never comes online, troubleshoot below:

| Symptom                    | Likely cause                                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| The program exits on start | One of the endpoint, token or work dir is missing or malformed; the startup log says which                                   |
| Stuck on "Never connected" | The node cannot reach the engine's port, or the token is wrong (engine returns 401). After a token reset, update and restart |
| Online but takes no jobs   | The node is disabled, the job's "Runner zone" does not match the node's zone, or the "Load" is at capacity                   |
| Was online, now "Offline"  | The node process stopped, or its network to the engine broke                                                                 |

## Security policy {#policy}

[Security Policy](/job/policy) has two tabs: "Risky-command rules" and "Global policy". The active tab is kept in the URL (`?tab=`), so refreshing or sharing the link restores it.

### Risky-command rules {#risk-rules}

Rules match by regex against quick-run commands, script content and script arguments, the destination path and content of distributed files, and the parameter values entered when running a job template. The template's playbook itself is not matched. Maintaining rules needs the "Manage risky-command rules" permission; without it you can only view and test. Up to 200 rules.

1. Click "New rule", enter the "Name" and the "Pattern" (RE2 syntax, no backreferences or lookarounds, up to 512 characters). The regex is searched within the checked text; matching any substring counts as a hit. A regex that matches empty content (e.g. `a*`) hits everything and is rejected on saving.
2. Choose the "Action":
   - "Block: submission is not allowed".
   - "Approval: runs only after the submission is approved".
   - "Warn only: shown to the submitter, does not affect submission".
3. The "Description" is shown to the submitter and approvers on a match — write clearly why it is dangerous.
4. In "Test this rule", enter a command and check that what should hit does and what should not does not, then save.

For example, a regex matching reboot and shutdown commands: `\b(reboot|shutdown|poweroff)\b`.

When one piece of content hits several rules, the strictest wins: any "Block" blocks the submission, otherwise any "Approval" sends it to pending approval. Matched rules are listed in the pre-submission check result and in the execution detail.

Only enabled rules take part in matching. "Test all rules" at the bottom of the page takes a command or script and shows which enabled rules it hits. After disabling or deleting a rule, commands it used to block or send for approval will run directly; confirmation is asked beforehand.

### Global policy {#global-policy}

Changes need the "Edit global policy" permission.

| Setting                        | Effect                                                                                                                                                                             |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Approval workflow"            | Executions needing approval start this workflow. It must be enabled and published; unset, such submissions are rejected — see [Prepare an approval workflow](#approval-flow) below |
| "Protected environments"       | CMDB environment values (e.g. prod), Enter to add, 20 at most, 64 characters each. Targets with these environments need approval, check mode included                              |
| "All quick runs need approval" | When on, every quick run waits for approval first                                                                                                                                  |
| "Max hosts per execution"      | 0 to 500. Targets above the limit cannot be submitted; 0 means the system limit of 500. Sliced templates count by "slice size × 10"                                                |

Click "Save" when done. Saving is refused when the chosen workflow no longer exists, is disabled or is unpublished. Under "Approval workflow" the page shows whether the chosen workflow can currently be started; when it says it cannot, check in [Workflow Design](/workflow/definition) whether the workflow is enabled and published.

### Prepare an approval workflow {#approval-flow}

1. Create a workflow in [Workflow Design](/workflow/definition) with at least one approval node whose handler can be resolved.
2. Enable and publish the workflow.
3. Back in "Global policy", select it under "Approval workflow", save, and confirm the hint below says it is ready.

When starting an approval, the platform passes this execution's information as workflow variables, usable in conditional branches — for example to send only production executions through one more approval level:

| Variable     | Meaning                                                     |
| ------------ | ----------------------------------------------------------- |
| `kind`       | Kind: 1 template, 2 command, 3 script, 4 file               |
| `name`       | The execution's name                                        |
| `host_count` | Number of target hosts                                      |
| `envs`       | Environments involved in the targets                        |
| `reason`     | Why approval is needed                                      |
| `check`      | Whether it is check mode                                    |
| `trigger`    | Trigger: 1 manual, 2 schedule, 3 open API, 4 alert, 5 CI/CD |

> [!WARNING]
> When an approval node finds no handler, the workflow skips it automatically and ends normally. The Job Center treats such an "approval" that nobody actually granted as "Approval rejected" and the job does not run. Walk the workflow through once with a check-mode execution before going live.

## FAQ {#faq}

### Saving a credential says the master key is not configured {#faq-secret}

The platform has no encryption master key for credentials yet, so none can be saved. Contact a platform administrator.

### "The item was modified by someone else" {#faq-conflict}

Someone else saved the same record after you opened the edit dialog. Refresh the page and edit again.

### Approval is required but no usable approval workflow is configured {#faq-approval}

The execution needs approval, but the "Approval workflow" in the [Global policy](#global-policy) is unset, or the chosen workflow is disabled or unpublished. Configure it and submit again.

### A schedule did not run on time {#faq-schedule}

Check in order:

1. Is the schedule enabled, and is the "Next" time in the list what you expect (mind the "Timezone")?
2. Is there a red icon beside "Last run"? Hover over it for the reason.
3. Was the job template disabled or deleted?
4. Was the template edited after the schedule was saved? If so, reopen the schedule, review and save again, see [Reconfirm after a template changes](#template-pinning).
5. Does the owner still have the "Run job" permission?
6. Does [Executions](/job/history) show a matching execution stuck at "Pending approval" or "Queued"?

### An alert fired but the trigger did not run {#faq-trigger}

Open the trigger's [Fires](#trigger-fires) and check whether this alert has a record and its "Skip / failure reason". Common causes: inside the cooldown, a "Host label" set but no target host with that address, the template edited without the trigger being saved again (see [Reconfirm after a template changes](#template-pinning)), or the owner lost the "Run job" permission. With no record at all, check that the alert match agrees with the alert's rule, severity and labels; an alert that was already firing before the trigger was enabled does not fire it either.
