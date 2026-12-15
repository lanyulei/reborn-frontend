# Job Center overview

The Job Center does things on a batch of hosts: run a command, run a script, distribute a file, or run a Playbook from the repository following a job template. This page introduces the basic concepts, how execution statuses change, where each feature lives, what permissions it needs, what to prepare for first use, the count and size limits, and how to read the statistics.

## Basic concepts {#concepts}

- Quick Run: without a job template, "Run command", "Run script" or "Distribute file" directly on the selected hosts. Suited to ad-hoc, one-off operations.
- Job template: fixes something you do repeatedly — which Playbook from which project, on which hosts, which credential to sign in with, and which parameters to fill in at run time. Every later run only needs the hosts and parameters confirmed.
- Project: the connection settings of a Git repository. A job template takes its Playbook from the project and fetches the latest commit of the configured branch or tag on every run.
- Credential: the SSH account (key or password) for signing in to target hosts, plus the privilege escalation method. After saving it cannot be viewed again; it is used only at run time.
- Target hosts: hosts picked from a resource type of the CMDB. Either "Selected resources" or "Filter by conditions" (environment, tag, name keyword).
- Runner: the program that actually connects to the target hosts and runs the job. Runners can be grouped into "zones"; a job with a zone is dispatched only to runners in the same zone.
- Execution record: every submitted execution produces a record with the status, log, per-host results and the content that ran.
- Schedules and triggers: run a job template automatically. A schedule runs on a cron expression; a trigger is called by an external system or fired by an alert.
- Security policy: risky-command rules and the global policy, deciding which executions are blocked and which need approval first.

### Execution statuses {#status}

| Status              | Meaning                                                                                                                                |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| "Pending approval"  | This execution needs approval; it is queued only after the approval passes                                                             |
| "Queued"            | Waiting for a runner to pick it up                                                                                                     |
| "Running"           | A runner is executing it                                                                                                               |
| "Succeeded"         | The job ended normally, with no failed or unreachable hosts                                                                            |
| "Partially failed"  | Some hosts succeeded and some failed or were unreachable                                                                               |
| "Failed"            | No host succeeded, or the job itself failed (for example the repository fetch failed); the failure reason is in the detail page        |
| "Timed out"         | The "Timeout" was exceeded and the job was terminated                                                                                  |
| "Cancelled"         | Cancelled or withdrawn by someone                                                                                                      |
| "Approval rejected" | Approval was not granted and the job did not run                                                                                       |
| "Unknown"           | The runner was lost and the platform cannot tell whether the job is still running, see [The status is Unknown](job-run.md#faq-unknown) |

"Pending approval", "Queued" and "Running" are unfinished statuses and can be cancelled or withdrawn, see [Cancel an execution](job-run.md#cancel). Of the remaining statuses only "Unknown" can still change.

### Status transitions {#status-flow}

| Current status     | What happened                                                                                              | Becomes                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Just submitted     | No approval needed                                                                                         | "Queued"                                                |
| Just submitted     | Approval needed, see [Executions that need approval](job-run.md#approval)                                  | "Pending approval"                                      |
| "Pending approval" | Approved                                                                                                   | "Queued"                                                |
| "Pending approval" | Rejected, the approval withdrawn or terminated, or the workflow finished without anyone actually approving | "Approval rejected"                                     |
| "Pending approval" | "Withdraw" clicked in the execution detail                                                                 | "Cancelled"                                             |
| "Queued"           | Picked up by a runner                                                                                      | "Running"                                               |
| "Queued"           | "Cancel" clicked                                                                                           | "Cancelled"                                             |
| "Running"          | The job ends                                                                                               | "Succeeded", "Partially failed" or "Failed"             |
| "Running"          | "Timeout" exceeded                                                                                         | "Timed out"                                             |
| "Running"          | "Cancel" clicked and the runner terminates the job                                                         | "Cancelled"                                             |
| "Running"          | Runner lost for more than 60 seconds (default; the platform administrator can change it)                   | "Unknown"                                               |
| "Unknown"          | The runner reconnects                                                                                      | "Running", then settles on the real result when it ends |

The platform never reruns an execution automatically. Whether to run again after "Failed", "Timed out" or "Unknown" is a human decision, see [Rerun and retry](job-run.md#rerun).

### Check mode {#check-mode}

A job template can be run in check mode: it only reports the changes that would happen, without modifying the target hosts. When running a job you can turn "Check mode (no real changes)" on or off; executions submitted in check mode carry a "Check" marker in the record. Check mode is not guaranteed read-only: tasks that explicitly turn check_mode off in the Playbook still run for real, so an execution that needs approval must be approved even when submitted in check mode. Quick Run has no check mode; the "Check" button on that page checks target hosts, risky-command rules and whether approval is needed before submission — it is not check mode.

## Where to find it {#entries}

The Job Center is in the "Infrastructure" group of the top navigation. The left menu, in order:

- [Quick Run](/job/adhoc): run a command, run a script, distribute a file, see [Quick Run](job-run.md#adhoc).
- "Jobs": the two tabs [Job Templates](/job/template) and [Scripts](/job/script), see [Job templates](job-manage.md#template) and [Script library](job-manage.md#script).
- "Schedules & Triggers": the two tabs [Schedules](/job/schedule) and [Triggers](/job/trigger), see [Schedules](job-manage.md#schedule) and [Triggers](job-manage.md#trigger).
- "Resources": the three tabs [Projects](/job/project), [Credentials](/job/credential) and [Runners](/job/runner), see [Resources](job-manage.md#resource).
- [Security Policy](/job/policy): risky-command rules and the global policy, see [Security policy](job-manage.md#policy).
- [Executions](/job/history): the list of all executions; open one for its detail, see [Executions](job-run.md#history).
- [Statistics](/job/stats): execution counts, success rate and trends, see [Execution statistics](#stats).

## Permissions {#permissions}

Menus follow permissions; menus and tabs you have no permission for do not appear. An administrator assigns them in [Roles](/system/role); menu permissions and button permissions are granted separately:

| Page              | Button permissions                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| "Quick Run"       | "Quick run (command / script / file)". Menu permission alone allows the pre-submit check only, not submitting |
| "Job Templates"   | "Create job template", "Edit / enable / disable job template", "Delete job template", "Run job"               |
| "Scripts"         | "Create script", "Edit script", "Delete script"                                                               |
| "Schedules"       | "Create schedule", "Edit / enable / disable schedule", "Delete schedule"                                      |
| "Triggers"        | "Create trigger", "Edit / enable / disable trigger", "Delete trigger", "Reset trigger token"                  |
| "Projects"        | "Create project", "Edit project", "Delete project"                                                            |
| "Credentials"     | "Create credential", "Edit credential", "Delete credential"                                                   |
| "Runners"         | "Register runner", "Edit / enable / disable runner", "Delete runner", "Reset runner token"                    |
| "Security Policy" | "Manage risky-command rules", "Edit global policy"                                                            |
| "Executions"      | "Cancel execution"                                                                                            |
| "Statistics"      | Menu permission only                                                                                          |

"Jobs", "Schedules & Triggers" and "Resources" appear as soon as you have permission for any one of their tabs.

A few extras:

- The execution detail does not require the "Executions" menu permission. Someone with only run permission can open the executions they submitted; an approver can open the executions they are approving. Executions submitted by others are visible only to people with the "Executions" menu permission.
- "Cancel execution" also governs "Withdraw" and "Stop when runner reconnects" in the execution detail.
- "Rerun" and "Retry failed hosts" in the execution detail follow run permission: job template executions need "Run job", quick runs need "Quick run (command / script / file)".
- The "Executions" link in the job template and schedule lists requires the "Executions" menu permission; the "Run" link in the script list requires the "Quick Run" menu permission plus submit permission. Without them the links are not shown.
- Schedules and triggers run as their owner, so whoever saves or enables one must have the "Run job" permission themselves; the same applies to whoever resets a trigger token. See [Schedules](job-manage.md#schedule) and [Triggers](job-manage.md#trigger).

> [!NOTE]
> Run permission does not mean you can run on any host. Target hosts are filtered by the runner's own CMDB data scope; hosts outside the scope are not run. See [Data scope](cmdb-model.md#scopes).

## First use {#getting-started}

The order below is for a fresh environment; the first three steps are usually done by an administrator.

1. Register at least one runner in [Runners](/job/runner) and put its token into the runner configuration, until "Connectivity" in the list shows "Online". Without an online runner, submitted executions stay "Queued" forever. The runner program is not installed with the platform; a platform administrator has to deploy it separately on a machine that can reach the target hosts, see [Deploy a runner](job-manage.md#runner-deploy).
2. Create the SSH account for the target hosts in [Credentials](/job/credential), see [Credentials](job-manage.md#credential).
3. Confirm the target hosts are recorded in [Instances](/cmdb/ci) with a usable address (IP or hostname) and inside the runner's data scope.
4. Open [Quick Run](/job/adhoc), choose "Run command", pick the resource type and hosts, pick a credential, and enter a read-only command to try, for example:

```bash
uptime
```

5. Click "Check", confirm the host count and host list, then click "Run" and confirm once more in the dialog. The page moves to the execution detail, where the log and each host's result stream in.

Continue when a Playbook has to run repeatedly:

1. Connect the Git repository holding the Playbook in [Projects](/job/project).
2. Create a template in [Job Templates](/job/template): choose the project, enter the Playbook path, choose target hosts and a credential.
3. Click "Run" in the template list. For the first run, consider turning on "Check mode (no real changes)" to preview the changes.

When approval is needed, also choose the approval workflow under "Global policy" in [Security Policy](/job/policy); otherwise executions that need approval cannot be submitted. See [Global policy](job-manage.md#global-policy).

## Notifications when an execution finishes {#notify}

After every execution finishes, the platform notifies the person who ran it; executions submitted by schedules and triggers notify the owner. The severity follows the result:

| Result                                                         | Severity |
| -------------------------------------------------------------- | -------- |
| "Succeeded", "Cancelled"                                       | Info     |
| "Failed", "Partially failed", "Timed out", "Approval rejected" | Warning  |
| "Unknown"                                                      | Critical |

Two exceptions:

- No notification is sent when a manually submitted execution is cancelled.
- The "Unknown" notification is delayed by 5 minutes. If the runner recovers and finishes within that window, only the real result is notified; if it recovers later, the real result triggers one more notification when it arrives.

Notifications are delivered by [Notifications](notify-overview.md) following the routing rules. The default routes deliver warning and above only, so successful executions do not disturb you by default; to hear about successes, ask an administrator to lower the minimum severity of the matching route to info.

## Count and size limits {#limits}

| Item                                       | Limit                                                                                                                                  |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Hosts per execution                        | 500 at most; administrators can lower it in the [Global policy](job-manage.md#global-policy)                                           |
| Resources picked by "Selected resources"   | 500 at most                                                                                                                            |
| Slicing                                    | Up to 10 slices per submission, 500 hosts per slice                                                                                    |
| "Forks"                                    | 1-100, default 10                                                                                                                      |
| "Timeout"                                  | 1 minute to 24 hours, default 1 hour                                                                                                   |
| "Rolling batch size"                       | 0-500, 0 means no batching                                                                                                             |
| Quick Run command                          | 4096 bytes at most                                                                                                                     |
| Script content (inline and script library) | 256KB at most                                                                                                                          |
| "Arguments"                                | 1024 bytes at most                                                                                                                     |
| Distributed file                           | One file, 4MB at most                                                                                                                  |
| Template parameters                        | 30 at most                                                                                                                             |
| Log per execution                          | 32MB at most; the excess is not kept                                                                                                   |
| Risky-command rules                        | 200 at most                                                                                                                            |
| "Protected environments"                   | 20 at most                                                                                                                             |
| Trigger "Cooldown"                         | 24 hours at most                                                                                                                       |
| "Name" everywhere                          | 64 characters at most, unique within each object kind (templates, scripts, schedules, triggers, projects, credentials, runners, rules) |
| "Description" everywhere                   | 255 characters at most                                                                                                                 |

How long logs and files are kept is in [How long records are kept](job-run.md#retention).

## Execution statistics {#stats}

[Statistics](/job/stats) summarises executions over a period. At the top of the page you can switch between "Last 7 days", "Last 30 days" and "Last 90 days"; the default is "Last 30 days". The range includes today and counts by calendar day in the browser timezone.

- The numbers on top: "Executions", "Success rate", "Avg duration" and "Host runs", plus the current "In progress" count and "Runners online / enabled" (online runners / enabled runners). The last two are the current state and do not follow the selected range.
- "Daily trend": submitted, succeeded and failed per day.
- "By status", "By kind", "By trigger": the distribution of executions.
- "Most-run templates": ordered by "Runs" with "Failed" alongside, useful for spotting templates that fail often.

The range is kept in the address bar; send the address to a colleague and they see the same range.
