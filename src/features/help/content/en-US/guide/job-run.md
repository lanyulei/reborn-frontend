# Running jobs and viewing results

This page is for whoever runs jobs: how to quick-run commands, scripts and file distribution, how to run a job template, and how to read logs, cancel and retry in the execution detail. For concepts see [Job Center overview](job-overview.md).

## Quick Run {#adhoc}

[Quick Run](/job/adhoc) skips job templates and does one thing directly on the selected hosts. Opening the page needs the "Quick Run" menu permission; submitting also needs "Quick run (command / script / file)". Without the latter the page says "You do not have permission to run; check only".

The top of the page switches between three kinds: "Run command", "Run script" and "Distribute file". "Target hosts", "Options" and the submission steps are the same for all three; only "What to run" differs.

### Choose target hosts {#target}

1. Choose the "Resource type" — which CMDB resource type the hosts come from.
2. "Address from" chooses the attribute holding the IP or hostname; "Resource name" also works. Sensitive attributes cannot be chosen.
3. Pick one of the two "Selection" modes:
   - "Selected resources": type a keyword, search and select resources, up to 500.
   - "Filter by conditions": fill in one or more of "Env", "Tag" and "Name keyword", each up to 64 characters. All empty means every resource of the type. When more hosts match than the limit allows, submission is refused; narrow the scope.
4. Choose the "Credential" — the SSH account for signing in to the target hosts; it also provides the privilege escalation method and password.

"Selection" defaults to "Selected resources"; "Address from" defaults to "Resource name".

You can only pick resources inside your data scope. After changing the resource type, the selected resources are cleared, "Address from" resets to "Resource name", and you choose again.

The address must be unique: when two hosts share an address only the first one runs, and the later one shows "Duplicate address" in the host list.

Retired resources never become targets: "Filter by conditions" skips them automatically, and a resource selected under "Selected resources" that is retired later is equally excluded at run time.

Host order decides the rolling batches and the slice boundaries: "Filter by conditions" sorts by resource name, "Selected resources" keeps the order you picked.

### What to run {#content}

| Kind              | What to fill in                                                                                                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Run command"     | "Command": run through the shell on the target hosts, 4096 bytes at most; use a script for longer content                                                                                                                                            |
| "Run script"      | With "Script source" set to "Inline", fill in the "Interpreter" (bash, sh, python3) and the "Script"; with "Script library", search and pick a script and its current version runs. Both sources allow "Arguments"                                   |
| "Distribute file" | Click "Choose file" to upload a single file (4MB at most) and enter the "Destination directory" (an absolute path on the target hosts, created if missing); "File name on hosts" defaults to the uploaded file name and "File mode" defaults to 0644 |

Limits of each field:

| Field                   | Limit                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| "Command"               | Required, 4096 bytes at most                                                                          |
| "Script"                | Required for inline, 256KB at most. "Interpreter" defaults to bash                                    |
| "Arguments"             | Optional, single line, 1024 bytes at most                                                             |
| "File"                  | Required, one file, 4MB at most. May stay unuploaded for a check-only pass                            |
| "Destination directory" | Required, absolute path with letters, digits and `. _ / + -` only, without `..`, up to 255 characters |
| "File name on hosts"    | Optional, letters, digits and `. _ + -` only, not starting with a dot or hyphen, up to 128 characters |
| "File mode"             | Three octal digits with a leading 0, e.g. 0644                                                        |

Commands, script content, arguments, the destination path and the file content are all checked against the [risky-command rules](job-manage.md#risk-rules) before submission. Script and file content is saved with the execution record.

"Arguments" is one line, split by shell rules; quote arguments that contain spaces, for example:

```bash
--env test 'hello world'
```

### Options {#options}

Expand "Options" to adjust them; otherwise the defaults apply:

- "Forks": how many hosts run in parallel, 1-100, default 10.
- "Timeout": 1 minute to 24 hours, default 1 hour. When exceeded the job is terminated and marked "Timed out".
- "SSH port": default 22.
- "Rolling batch size": hosts run in consecutive batches, one run per batch; 0 means no batching, 500 at most. It is unrelated to the playbook's own serial; a number not smaller than the host count is the same as no batching.
- "Failure threshold": only applies to batched runs. After each batch, counted over all hosts run so far (not just the batch that finished), the run stops if failed and unreachable hosts exceed this share and the remaining hosts are not run; 0 stops on any failure. After a stop, hosts not yet reached stay "Not run" on the "Hosts" tab and batches already run are not rolled back. A batch that fails as a whole (for example the playbook itself is broken) also stops the run instead of repeating the same error on the remaining batches. There is no pause between batches.
- "Run with become": the method and password come from the credential; sudo is used when the credential sets none.
- "Runner zone": dispatch only to runners in this zone; leave empty to allow any zone.

### Check and submit {#submit}

1. Click "Check". A "Check result" appears below: how many hosts will run, the host list, whether risky-command rules matched and whether approval is needed.
2. Expand "Show host list" and review the hosts. Only hosts shown as "Runnable" in the "Check" column will run; hosts shown as "Address is empty", "Invalid address" or "Duplicate address" must be fixed in the CMDB first.
3. When the check passes, click "Run". It is checked once more before submission and a confirmation dialog lists the kind, host count, credential and the first 5 lines of the command or script (for file distribution: file name, destination directory and mode). For a script picked from the script library, the dialog shows exactly the version that will run.
4. After confirming, the page moves to this execution's detail.

Submission is refused in these cases:

- A "Block" risky-command rule matched.
- A host has an address problem, or there is no runnable host.
- More hosts matched than the limit allows; narrow the scope.
- Approval is needed but no usable approval workflow is configured; ask an administrator to configure it in [Security Policy](/job/policy).

Matching a "Warn only" rule alone does not affect submission; just confirm the command is correct.

Any change to the form invalidates the previous check; run it again. You can also click "Run" without "Check" first — if the check right before submission fails, the page says "The check did not pass; fix the issues shown and submit again".

Clicking "Run" in the [Scripts](/job/script) list opens this page with that script, the kind already set to "Run script" and the source to "Script library".

> [!WARNING]
> Quick Run has no check mode. It runs on the target hosts right after you confirm, and changes already made cannot be undone. Review the host list and the content before submitting.

## Run a job template {#run-template}

Needs the "Run job" permission under "Job Templates".

1. Open [Job Templates](/job/template) and click "Run" on the template's row. A disabled template cannot be run.
2. In the "Run job" dialog, review the template, credential, project and playbook, plus "Will run on {n} host(s)". Expand "Show host list" to review host by host.
3. If the template defines parameters, fill them in as prompted; starred ones are required.
4. Decide whether to turn on "Check mode (no real changes)". The switch starts from the template's setting; when off, the dialog warns "Real changes will be made on {n} host(s)".
5. Click "Check" or "Run" (the label follows the check switch). After submission the page moves to the execution detail.

Messages you may see in the dialog:

- "{n} of the hosts the template specifies are outside your data scope, no longer exist or are retired, and will not be run": the template targets hosts you cannot see, or hosts that were deleted or retired; the rest run as usual.
- "This template is sliced": this submission will be split into several executions, viewable together in the executions list.
- "The template was changed while you were confirming": close and reopen the dialog and confirm against the latest content.
- "This template does not allow concurrent runs and one is still in progress": wait for the previous execution to finish.

In these cases the "Run" button is disabled:

- The job template is disabled.
- A host has an address problem, or there is no runnable host.
- More hosts matched than the limit allows.
- Approval is needed but no usable approval workflow is configured.

Parameter values are likewise checked against the [risky-command rules](job-manage.md#risk-rules): a "Block" rule rejects the submission, an "Approval" rule sends it to pending approval.

What is submitted is the batch of hosts you confirmed in the dialog (up to 500). If the template's target or the CMDB data changes after that, the run does not grow to hosts you never saw.

## Executions that need approval {#approval}

In the following cases the submission does not run immediately but enters "Pending approval":

- The job template has "Requires approval" on.
- A target host is in a protected environment — check mode included.
- The quick-run content or the template parameter values matched an "Approval" risky-command rule.
- The administrator turned on "All quick runs need approval".

Before submission the page shows "This execution needs approval" with the reasons, and the quick-run confirm button becomes "Submit for approval". After submission:

- The top of the execution detail shows "Waiting for approval" and the reasons; click "View approval" to see the progress.
- Once approved it is queued and run; if rejected, withdrawn or terminated it will not run, and the status becomes "Approval rejected" or "Cancelled".
- A workflow that finished without anyone actually approving counts as "Approval rejected" too, and the job does not run. The usual cause is an approval node that found no handler and was skipped automatically; ask an administrator to check the approver settings of the chosen workflow in the [Global policy](job-manage.md#global-policy).
- While it is still "Pending approval" you can click "Withdraw" in the execution detail, which withdraws the approval workflow too. "Withdraw" needs the "Cancel execution" permission. Sliced submissions share one approval; withdrawing one slice withdraws all slices of the same submission.

Executions submitted by schedules and triggers follow the same rules; when approval is needed, every trigger produces one "Pending approval" execution.

## Execution detail {#detail}

Submitting takes you straight to the execution detail; you can also open it from [Executions](/job/history) by clicking the name or "Detail". While the execution is unfinished the page refreshes every 2 seconds, pausing when the browser tab is hidden.

At the top are the status, the name and the action buttons. After the name, a job template execution shows the template version at submission and a quick run shows its kind; check-mode executions carry a "Check" marker and slices carry "Slice n/m". Below is the summary: run by, runner, commit, submitted, started, finished, duration, the host counts ok / failed / unreachable, and the trigger. In particular:

- "Commit" is the Git commit this execution fetched; only job template executions have it.
- After "Trigger" is the name of the schedule or trigger that submitted the execution; click it to jump to its list.
- Executions that needed approval have an extra "Approval" item; "View approval" opens the progress.
- Cancelled executions have an extra "Cancelled by" item.
- When a risky-command rule matched at submission, the top shows "Risk rules matched at submission" listing the rules.

Further down are three tabs:

- "Log": the output of the run, streaming while it runs. "Follow output" auto-scrolls to the newest line; "To bottom", "Copy" and "Download" are in the top right corner. The page shows the last 5000 lines at most; for earlier ones click "download the full log". Private keys, passwords, become passwords and repository tokens in the log are replaced with `********`. Quick-run logs do not echo script or file content.
- "Hosts": each host's result, filterable by "All", "OK", "Failed", "Unreachable" and "Not run / skipped", or searchable by name and address. The "ok", "changed", "failed", "unreachable" and "skipped" columns count the tasks with each result on that host. With view permission on the resource instance, clicking the resource name opens this host's detail in the CMDB. If you can use log search, the table gains a "Log" column: "View log" jumps to log search with the host name (or the address when there is no name) as the host and this execution's start-to-finish (until now when unfinished) as the time range; what it takes to show up is in [Entries on other pages](telemetry-overview.md#entries). Host statuses are in the table below.
- "What was run": the content and options this execution actually used. Job template executions also list the "Parameter values"; quick runs list the command, script or file information of the time.

Host statuses:

| Status        | Meaning                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------- |
| "Not run"     | Not its turn yet, or the job ended or stopped before it                                     |
| "OK"          | All tasks succeeded and nothing changed on the host                                         |
| "Changed"     | All tasks succeeded and the host changed                                                    |
| "Failed"      | A task failed                                                                               |
| "Unreachable" | The runner cannot connect to this host, see [A host shows as unreachable](#faq-unreachable) |
| "Skipped"     | Every task on this host was skipped                                                         |

These messages may also appear at the top of the page:

| Message                                                             | Meaning                                                                                                   |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| "Waiting for approval"                                              | The execution is "Pending approval", with the reasons listed                                              |
| "Approval was not granted; the job did not run"                     | The execution is "Approval rejected"                                                                      |
| "Waiting for a runner to pick it up…"                               | The execution is "Queued". After 30 seconds it becomes the warning "Queued for … and still not picked up" |
| "… requested cancellation; waiting for the runner to stop the job…" | The cancellation request is registered and the runner has not reported the stop                           |
| "Unknown result: the runner was lost"                               | See [The status is Unknown](#faq-unknown)                                                                 |
| "Failure reason"                                                    | Why the job itself failed                                                                                 |

### Cancel an execution {#cancel}

Needs the "Cancel execution" permission under "Executions". Click "Cancel" in the execution detail, or "Cancel" in the action column of the executions list.

- A "Queued" execution will not run after cancellation.
- A "Running" execution: the runner first sends a termination signal and force-kills after a grace period, 30 seconds by default. The cancellation request reaches the runner only on its next report, so the page first shows "Cancelling…". Changes already made are not rolled back and some hosts may be left half-way.
- A "Pending approval" execution: the button is "Withdraw".
- An "Unknown" execution: the button is "Stop when runner reconnects", see [The status is Unknown](#faq-unknown).

After cancellation the summary gains a "Cancelled by" item. Finished executions cannot be cancelled; trying shows "The execution has already finished and cannot be cancelled".

### Rerun and retry {#rerun}

The two buttons at the top right of the execution detail need the corresponding run permission ("Run job" for job template executions, "Quick run (command / script / file)" for quick runs):

- "Rerun": a job template execution opens the "Run job" dialog with the previous parameter values; a quick run returns to the Quick Run page with the previous content — review and submit again. The file of a file distribution cannot be carried over; upload it again. A script previously picked from the script library comes back as "Inline" with the content of that run, not the library's current version; switch "Script source" back to "Script library" to pick the latest.
- "Retry failed hosts ({n})": appears only for finished job template executions with failed or unreachable hosts. The dialog includes only the previously failed and unreachable hosts with the previous parameter values. Hosts no longer in the template target or outside your data scope will not run; the dialog shows how many.

When a job template is deleted, its execution records are kept but can no longer be rerun.

## Executions {#history}

[Executions](/job/history) lists every execution and needs the "Executions" menu permission.

- The list is ordered by submission time, newest first. When the current page has unfinished executions it refreshes every 5 seconds.
- Search by template name, filter by "status", "Template", "Kind", "Trigger" and "Time range", or turn on "Mine only". "Status", "Kind" and "Trigger" accept multiple values.
- After the name, a job template execution shows the template version at submission and a check-mode execution shows a "Check" marker.
- In the "Trigger" column the schedule or trigger name is clickable and shows only the executions it submitted; "Show all" returns to the full list.
- "Kind" is one of "Template", "Command", "Script", "File"; "Trigger" is one of "Manual", "Schedule", "Open API", "Alert", "CI/CD" — "CI/CD" being executions submitted by a CI/CD host deployment or pipeline job.
- The "Hosts" column shows the ok, failed and unreachable counts and the total.
- With the "Cancel execution" permission, unfinished executions have "Cancel" in the action column ("Withdraw" when pending approval).
- Executions tagged "Sliced" come from one submission; click the tag to show only its slices, and "Show all" to return.

Clicking "Executions" in the job template or schedule list opens the pre-filtered list.

## How long records are kept {#retention}

Execution records themselves are kept forever; the following content is cleaned up when it expires:

| Content                  | Retention                           | After expiry                                                                    |
| ------------------------ | ----------------------------------- | ------------------------------------------------------------------------------- |
| Execution log            | 90 days after it finished (default) | The log is deleted; the execution record and host results stay                  |
| Distributed file content | 30 days after it finished           | Only the file name, size and digest remain; the content cannot be fetched again |
| Trigger fires            | 180 days                            | The records are deleted                                                         |

The log retention is adjusted by a platform administrator in the job engine's deployment configuration. For logs you need to keep long term, use "download the full log" before expiry.

## FAQ {#faq}

### An execution stays queued {#faq-queued}

After half a minute of queueing, the execution detail says "still not picked up". Check that [Runners](/job/runner) has an enabled, online node, that their "Load" is not at capacity, and — when the execution specifies a zone — that the zone's nodes are the ones you check.

### The status is Unknown {#faq-unknown}

When the runner is lost the platform cannot tell whether the job still runs on the target hosts, and the status shows "Unknown". The platform does not rerun automatically; check the hosts first, then decide whether to run again. If you worry the job is still running, click "Stop when runner reconnects" (needs the "Cancel execution" permission): the runner terminates this job as soon as it reconnects; if the job already finished, nothing happens.

When the runner was only briefly lost, it keeps reporting after reconnecting and the status returns from "Unknown" to "Running", settling on the real result when it ends. Executions whose runner is gone for good (machine crash, process killed) stay "Unknown" forever.

Be careful with templates that are "Exclusive": once an execution turns "Unknown" it no longer takes a concurrency slot and new executions can be submitted while the original job may still run on the hosts. When concurrent runs must be strictly avoided, confirm the original job has stopped before running again.

### "The target resource type or filtered environment is outside your CMDB data scope" {#faq-scope}

The resource type you picked, or the "Env" filled in when filtering by conditions, is outside your data scope. Ask an administrator to adjust your role's data scope, see [Data scope](cmdb-model.md#scopes). Individual hosts outside the scope do not raise this message: they simply do not run, and the run dialog shows how many were excluded.

### A host shows as unreachable {#faq-unreachable}

The runner cannot connect to this host. Check the resource's address, the "SSH port" and the credential, and that the network from the runner to the host works; when the host sits in a specific network zone, make sure "Runner zone" in the options matches it.

Two less obvious causes, both for a platform administrator to fix on the runner:

- The host was reinstalled or replaced and its SSH host key changed. The runner records a host's public key on first connection and refuses to connect once it changes. Remove the host's old entry from the runner's known_hosts file.
- The credential type is "SSH password" and sshpass is not installed on the runner. See [Deploy a runner](job-manage.md#runner-deploy).

Scripts using the python3 interpreter also require python3 on the target hosts.

### The log says it hit the limit {#faq-log-truncated}

The log limit per execution is 32MB; the excess is not kept. For chatty jobs lower the "Verbosity" or split the targets into several executions.
