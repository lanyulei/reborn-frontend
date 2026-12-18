# Changes, Approvals and Destroys

This chapter covers how to read and approve change plans, how to inspect runs, how to handle unadopted state, and the gates a destroy must pass.

The [Changes](/provision/change) menu has three tabs: plans, runs, and unadopted state.

## Change plans {#plan}

Each plan-type run that computes changes produces a plan. The [Plans](/provision/plan) tab lists all plans; open one for the details:

- Resource changes: per-resource actions (create, update, replace, destroy, rename). "Rename" means the template changed the resource's address with a `moved` block; the address column reads "old address → new address". A resource that is only renamed is left untouched in the cloud and is not counted in the number of changes. When attributes change along with the rename, the action is still update, replace or destroy. Expand a row for the before/after comparison of attributes; attributes marked "triggers replacement" are why the resource gets replaced, and "known after apply" means the value comes back from the vendor only after execution. Sensitive attributes are not shown.
- Output value changes.
- Rule checks: which rules were hit and for which resources. When a destroyed or replaced resource carries cascading deletes, they are listed here by type (disks released with the instance, automatic backups, etc.).
- Affected upper stacks: which upper stacks reference, through which variable, the outputs this plan changes or removes. They are not applied automatically; after the plan runs, save their configuration again and generate new plans.
- Destroy permit: the permit this plan uses, with a link to it.
- Approval records.

### Plan statuses {#plan-status}

| Status           | Meaning                                                                                                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blocked          | Hit a blocking rule; cannot execute. Adjust and regenerate the plan                                                                                                                                        |
| Pending approval | Awaiting approval                                                                                                                                                                                          |
| Approved         | Approved and waiting to be dispatched (a production whole-stack destroy also waits out the cooling-off period)                                                                                             |
| Rejected         | Someone rejected it; the plan is finished                                                                                                                                                                  |
| Running          | A runner is executing it                                                                                                                                                                                   |
| Executed         | Finished successfully                                                                                                                                                                                      |
| Failed           | Errored during execution or the outcome is unknown; the cloud may already have changes                                                                                                                     |
| Voided           | Withdrawn, or found stale before execution (state changed, drift found, referenced output changed, the template's provider no longer on the platform's list of allowed sources, and so on), never executed |
| Expired          | Not executed within the validity period (24 hours by default)                                                                                                                                              |
| No changes       | The plan run computed no changes; only a record is left                                                                                                                                                    |

### Rule checks {#guard}

| Rule                                                                                                                                                   | Result                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| The stack has "no destroy" on, but the plan contains destroys or replacements                                                                          | Block                                                                                                 |
| Destroying or replacing a protected resource without a matching destroy permit                                                                         | Block                                                                                                 |
| Whole-stack destroy without a whole-stack permit                                                                                                       | Block                                                                                                 |
| Would add resources and exceed the per-stack limit after execution (500 by default)                                                                    | Block — split into more stacks                                                                        |
| A resource carries tags but not the platform's stack tag                                                                                               | Block                                                                                                 |
| A resource is of a taggable type in the platform list but has no tags set                                                                              | Block                                                                                                 |
| Creating a stateful resource without cloud-side delete protection                                                                                      | Block in production, warn elsewhere                                                                   |
| Destroying or replacing too many resources at once (more than 5 by default, or over 30% when the stack has at least 10 resources)                      | Escalated approval                                                                                    |
| Whole-stack destroy, or the plan consumes a destroy permit                                                                                             | Escalated approval                                                                                    |
| Resource count would exceed the recommended value after execution (200 by default)                                                                     | Warning                                                                                               |
| A template-version-only upgrade that introduces resource changes                                                                                       | Warning                                                                                               |
| A destroyed or replaced resource carries cascading deletes (disks released with the instance, automatic backups, listeners on the load balancer, etc.) | Warning: the kinds of cascading deletes are listed by type; coverage is not guaranteed to be complete |

Protected resources are two kinds: stateful resources (databases, cloud disks, object storage, etc. — determined jointly by the platform's built-in list and the template version's "protected resource types"), and any resource in a production stack.

### Approval {#approve}

- The initiator cannot approve their own plan.
- An ordinary plan passes with one agreement.
- Plans requiring escalated approval need two distinct people to agree, at least one of them via "senior approve" (requires the "Senior-approve change" button permission).
- A rejection from anyone finishes the plan.
- Each person can state a position once.
- A plan that destroys or replaces resources asks for the stack name to be typed before it can be approved.

After approval the platform dispatches execution automatically — no further action is needed. Before dispatch it re-verifies: if the state changed after the plan, the stack got "no destroy" turned on, a referenced lower-stack output changed, a data recovery was declared, or a provider of the template version is no longer on the platform's list of allowed sources, the plan is voided. While global or cloud-account dispatch is paused, approved plans keep waiting.

### Withdrawal {#withdraw}

Plans pending approval and approved-but-not-started can be withdrawn. Anyone with "Withdraw own changes" can withdraw their own; anyone with "Withdraw any change" can withdraw anyone's. A withdrawn plan is voided and the stack can generate a new plan.

## Runs {#run}

The [Runs](/provision/run) tab lists all runs. There are four kinds:

| Kind                  | Credentials | What it does                                                                                                                 |
| --------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Plan                  | Read-only   | Checks first; computes changes only without drift                                                                            |
| Apply                 | Read-write  | Re-verifies before executing, then executes the approved plan                                                                |
| Read-only check       | Read-only   | Compares the actual cloud with the recorded state                                                                            |
| State follows reality | Read-only   | Updates the recorded state to the actual cloud without touching cloud resources. Started when an "adopt" request is approved |

Run details have four tabs: logs (followed live while running, sensitive values masked), resource progress (start, finish and error times per resource), resource changes, and drift.

The "Initiator" column distinguishes runs submitted by people from those the platform started on its own: scheduled check, event-triggered, out-of-band handling. Runs of a revert plan carry a "Revert" tag; the details of a revert plan have an extra section, "Out-of-band changes to be overwritten", listing the differences the plan changes back.

The "Initiator" column distinguishes runs submitted by people from those the platform started on its own: scheduled check, event-triggered, out-of-band handling. Runs of a revert plan carry a "Revert" tag; the details of a revert plan have an extra section, "Out-of-band changes to be overwritten", listing the differences the plan changes back.

Run details also record the executor image used. When a run fails, the platform sorts the cloud API error into a common category (quota exhausted, out of stock, throttled, insufficient credential permissions, etc.) and suggests what to do; the original error text is kept in the notice, the failed resources and the logs.

| Status    | Meaning                                                                                                                                                                                                                                                                       |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Queued    | Waiting for a runner to pick it up. If it stays queued, check for online runners and whether dispatch is paused                                                                                                                                                               |
| Running   | A runner is executing                                                                                                                                                                                                                                                         |
| Success   | Finished normally                                                                                                                                                                                                                                                             |
| Failed    | Ended with an error. The details list static-check failures or failed resources. After a failed apply the stack is usually "partially applied"; when the platform cannot confirm the state is complete it is "needs check", see [Status reference](provision-stack.md#status) |
| Unknown   | The runner went missing; how far it got is unknown. The platform does not redispatch; the stack enters "needs check"                                                                                                                                                          |
| Cancelled | Cancelled while queued                                                                                                                                                                                                                                                        |

A queued run can be "cancelled", a running one "aborted". After an abort the runner stops at the end of the current resource operation; completed changes are not rolled back, and the stack may rest at "partially applied"; when the executor was killed and its last state was not handed back to the platform completely, the stack enters "needs check".

## Unadopted state {#pending-state}

Normally, after each resource change the runner hands the state file back to the platform, which verifies and stores it as a new state version. In two cases the platform does not store it directly but keeps it as "unadopted state", and the stack enters "needs check":

- The node could not reach the platform during the run, and by the time it could hand back the state, the run's lease had expired.
- The handed-back state does not match the plan: resources appeared that were not in the plan, or resources from the plan disappeared.

Handle it in the [Unadopted state](/provision/pending-state) tab (requires the "Handle unadopted state" button permission):

- Adopt: the state becomes the stack's new state version. Before adopting, compare against that run's logs and the vendor console to confirm it reflects the actual cloud.
- Discard: not adopted; the stack keeps its previous state.

After either action, run a read-only check on the stack.

While the stack still has unadopted state awaiting review, no run other than a read-only check is accepted: generating a change plan, applying, "State follows reality", and requesting or approving a state version restore all ask you to handle the unadopted state first.

A run keeps at most 5 unadopted states with different content. Beyond that the platform refuses further uploads; the runner leaves the file in the quarantine directory under its working directory and logs an error, for an operator to retrieve and handle by hand.

## Destroy permits {#permit}

A destroy permit is an approval independent of change plans; it answers "may these resources be destroyed, and is the data backed up". It is needed when:

- The plan destroys or replaces stateful resources.
- The plan destroys or replaces any resource in a production stack.
- A whole-stack destroy (any environment needs a whole-stack permit).

Apply on the [Destroy permits](/provision/permit) page or from "More" in the stack details:

| Field            | Notes                                                                                |
| ---------------- | ------------------------------------------------------------------------------------ |
| Stack            | Which stack the permit targets                                                       |
| Entire stack     | On means a whole-stack destroy; off means picking resources one by one               |
| Destroy reason   | Required                                                                             |
| Backup status    | Required. State whether data is backed up and where; approvers judge on this         |
| Validity (hours) | How long it is usable after approval, at most 7 days; empty uses the 24-hour default |

Approval rules:

- The applicant cannot approve their own permit.
- Someone who has turned off this stack's "no destroy" switch cannot approve its destroy permit.
- Non-production stacks need one approval; production stacks need two distinct approvals, at least one via senior approval.
- Approving asks for the stack name to be typed.

Once approved, the next plan within its coverage consumes the permit. A permit is single-use; after use, expiry or revocation, apply again. Permits pending approval or approved can be "revoked".

## Destroying a whole stack {#destroy}

1. Confirm no other stack references its outputs.
2. In the stack details click "Edit" and turn off "no destroy". Whoever turns it off is recorded.
3. Apply for a whole-stack destroy permit and wait for approval. The approver cannot be the person from step 2.
4. In the stack details' "More", click "Destroy" and confirm by typing the stack's name. The platform generates a destroy plan.
5. A destroy plan always requires escalated approval: two agreements, at least one via senior approval.
6. A production stack has a 30-minute cooling-off period after approval, during which it can be withdrawn; execution starts afterwards.
7. When the run finishes the stack becomes "destroyed" and its record can be deleted.

Destroying only some resources does not go through this flow: edit the configuration so the template no longer creates them, and the generated change plan will contain destroy actions; when protected resources are involved, first apply for a destroy permit covering those resources.

## Notifications {#notify}

In the three cases below the platform notifies the people who can approve. Recipients are those whose role has the matching approval button permission and whose level in the stack's delivery project is high enough to change this stack, excluding the requester, at most 20 people at a time; when there is no such person, the notification goes to the super administrators:

| Event                                      | When                                                                                                                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provision.plan.pending_approval`          | A change plan was generated, passed the rule checks and awaits approval. States the number of changes of each kind, whether escalated approval is required, and how long until it expires |
| `provision.permit.pending_approval`        | Someone applied for a destroy permit, which awaits approval                                                                                                                               |
| `provision.state_restore.pending_approval` | Someone requested restoring the stack to an older state version, which awaits approval                                                                                                    |
| `provision.drift.pending_approval`         | Someone requested adopting, waiving or closing [out-of-band changes](provision-stack.md#drift), which awaits approval                                                                     |
| `provision.drift.pending_approval`         | Someone requested adopting, waiving or closing [out-of-band changes](provision-stack.md#drift), which awaits approval                                                                     |

Reviewers are not notified separately when an unadopted state is stored: the stack enters "needs check" at that point, and the requester and the stack owner receive the `provision.stack.needs_check` below.

The platform sends a notification in the four cases below. Recipients are the requester (or the person who started the run) and the stack owner:

| Event                         | When                                                                                                                                                                                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provision.plan.voided`       | A pending or approved change plan was voided by the platform or expired. Common causes: the pre-execution check found a mismatch, the state changed after the plan, a referenced output changed, destroy protection was turned on after the plan         |
| `provision.run.failed`        | A plan, apply, check or state-sync run failed. If the apply already changed some resources this is stated, and the stack is "partially applied" or "needs check"                                                                                         |
| `provision.stack.needs_check` | The stack entered "needs check": the runner went missing and the result is unknown; an apply failed and the executor's last state may not have been written to the platform completely; or data recovery was declared. The notification states which one |
| `provision.stack.drifted`     | The stack entered "drifted": the cloud differs from the recorded state, or the audit log shows a managed resource changed outside the platform or an orphan resource; the stack is locked (suspected orphans only notify, they do not lock)              |

Withdrawals, rejections and revocations done by a person are not notified; neither is the bulk voiding caused by declaring data recovery.

Notifications go through the built-in route "Provisioning notifications", which you can adjust in [notification rules](/notify/rule/route). At installation it is bound only to the email channels enabled at that time; without an email channel you must pick a channel on this route manually, otherwise nothing is delivered.
