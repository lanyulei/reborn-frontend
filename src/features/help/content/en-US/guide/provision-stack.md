# Stacks and Requesting Resources

A stack is a batch of cloud resources created from the same template and changed together. This chapter covers how to request resources, how to change them, how to run checks, and what each stack status means. For destroys see [Changes, approvals and destroys](provision-change.md#destroy).

## Requesting resources {#apply}

From the [Stacks](/provision/stack) list, click "Create" to open the request page and fill in:

| Field                  | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template, version      | Only enabled templates can be selected. The version determines which variables need filling                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Name                   | Cannot be changed after creation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Owner                  | Who manages this stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Project                | Optional. The delivery project the stack belongs to; who can view or change it then follows the level in that project, see [Permissions](provision-overview.md#permission)                                                                                                                                                                                                                                                                                                                                                                            |
| Environment            | Free-form environment label used for filtering                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Production             | When on, the stack is treated as production — see below. Cannot be changed after creation                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Destroy protection     | The "no destroy" switch. Automatically on for production stacks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Management tier        | Standard or strict. Strict requires the cloud account to have its [audit log](provision-admin.md#account-audit) connected; when a managed resource is changed outside the platform the stack drops to standard automatically and can be set back to strict after handling. The strict tier is recommended for production stacks                                                                                                                                                                                                                       |
| Cloud account          | Which account the resources are created under; cannot be changed afterwards. Production stacks can only use accounts with "allow production" on, or accounts that run with temporary credentials; this is checked both when the stack is created and when a change plan is generated. When operations turns on `provision.require_audit` in the core configuration (off by default), an account without its [audit log](provision-admin.md#account-audit) connected can no longer be used for a new stack, and its stacks cannot submit a change plan |
| Region                 | The vendor's region identifier, e.g. `cn-hangzhou`; cannot be changed after creation                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Variables              | Variables defined by the template version. Sensitive variables are not shown again after saving                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Cross-stack references | Use another stack's output as the value of a variable in this stack; see [Cross-stack references](#reference)                                                                                                                                                                                                                                                                                                                                                                                                                                         |

After submitting you get a stack in the "empty" status. With "generate a change plan immediately after creation" checked, the platform submits a plan run and jumps to the run details; otherwise you can click "Generate plan" in the stack details later.

Production stacks differ from other stacks:

- "No destroy" is turned on automatically at creation.
- Destroying or replacing any resource requires a destroy permit (other stacks only need one for stateful resources).
- The destroy permit needs two approvals, at least one via senior approval.
- Creating a stateful resource without cloud-side delete protection gets the plan blocked (other stacks only get a warning).
- A whole-stack destroy has a cooling-off period after approval.

The platform passes a set of tags to the template through the variable `platform_tags`; the value of `reborn_stack` is the stack ID. The template should merge `var.platform_tags` into the `tags` of every taggable resource. A plan gets blocked in either of these cases:

- A resource carries tags but not the stack tag.
- A resource is of a taggable type in the platform list (common types such as hosts, disks, database instances and load balancers; administrators maintain the list in the configuration) but has no tags at all.

## Stack details {#detail}

Open details by clicking a name in the [Stacks](/provision/stack) list. The top shows basic information and action buttons. When there is a run or plan in flight, a check is needed, or a referenced output has changed, a notice with the matching entry point appears above the basic information. Below are the tabs:

| Tab            | Content                                                                                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Resources      | Current cloud resources in the stack: address, type, cloud ID and their record in resource management; switch to the "Dependencies" view at the top right, see [Resource records and dependencies](#inventory) |
| Configuration  | Current variable values and cross-stack references. A hint appears when the latest saved configuration has not been executed                                                                                   |
| References     | Stacks that use outputs of this stack, and the stacks this stack uses, listing which variable takes which output; changed values are marked "Changed"                                                          |
| Outputs        | Outputs declared by the template. Sensitive outputs are not shown. Requires the "View outputs" button permission                                                                                               |
| Plans          | The plans of this stack, see [Changes, approval and destroy](provision-change.md#plan)                                                                                                                         |
| Runs           | The runs of this stack                                                                                                                                                                                         |
| Config history | Saved configuration versions, with the currently effective one highlighted                                                                                                                                     |
| State versions | State files kept by the platform: version, resource count, size, digest, originating run. You can request a restore to an older version, see below                                                             |

### Restoring an older state version {#restore-state}

A state version records which resources the platform believes this stack has. When a run corrupted the state, or a wrong state was adopted by mistake, you can restore it to an earlier version. A restore changes only the platform's record and does not touch cloud resources; afterwards the platform's record may no longer match the actual cloud, so it is a high-risk operation that takes two people:

1. In the "State versions" tab, click "Restore to this version" on the version to restore to and enter a reason (requires the "Request state version restore" button permission). Only versions older than the current one can be chosen; a stack can have only one open request at a time.
2. Another person approves (requires the "Review state version restores" button permission). The requester cannot approve their own request, and approving asks for the stack name to be typed; it cannot be approved while the stack has a run in flight.
3. On approval, the stack's change plan that is pending approval or approved is voided and the stack enters "needs check".
4. When the stack is idle, the provisioning engine writes the content of the old version as a new state version (the one with the highest version number); all earlier versions are kept. New runs cannot be submitted until the restore finishes.
5. After the restore finishes, run a read-only check first: if it matches, the stack returns to "in sync" and changes can continue; if not, handle it as [drift](#check).

A request can be rejected; one that is approved but not yet restored can also be cancelled (use this to unblock runs when the provisioning engine is not deployed or the restore does not happen for a long time), and after cancelling the stack still needs a read-only check first. When the version to restore to no longer exists or its content differs from what it was at request time, the request is marked "Restore failed" with the reason, and the state is unchanged.

## Editing the configuration {#revise}

Click "Edit configuration" to open the drawer; change variable values, or switch to another version of the same template. Saving produces a new configuration version; nothing in the cloud changes at this point — generate and execute a change plan for it to take effect.

- Variables marked "immutable after creation" cannot be changed once the stack has resources.
- Leaving a sensitive variable empty keeps the saved value. If you enter any one of them, every previously saved sensitive variable must be entered again (the platform cannot decrypt saved values, so it cannot replace just one). After switching template versions, sensitive variables newly introduced in the new version must be filled in. Variables taken over by a cross-stack reference are not shown here.
- Switching only the template version without changing variables is saved as a "template upgrade". If such a change produces resource changes, the plan will flag it — confirm that it is intended.

"Edit" changes the stack's description, owner, environment, tier and the "no destroy" switch; it does not touch cloud resources.

## Generating a change plan {#plan}

Click "Generate plan" and the platform submits a plan run. The runner first verifies the actual state of the cloud with read-only credentials:

- No drift: changes are computed from the current configuration. If there are any, a [change plan](provision-change.md#plan) is produced and awaits approval; if not, a "no changes" record is left.
- Drift found: no plan is generated and the stack becomes "drifted".

A stack can have only one run in progress and one unfinished plan at a time. To regenerate a plan, first withdraw the existing one or wait for it to finish.

When the cloud account in use has no [audit log](provision-admin.md#account-audit) connected, a notice appears above the basic information: external writes on managed resources and orphan resources cannot be detected, and only attribute differences found by read-only checks are reported.

### Resource records and dependencies {#inventory}

The "Inventory record" column of the "Resources" tab shows whether a resource has a record in [resource management](cmdb-ci.md):

- "View record": the resource was matched by its cloud ID; click to open its details page in resource management.
- "Not recorded": resource management has no record of it yet. When the cloud account has a [linked collection source](provision-admin.md#account) the next collection adds it; without one, the platform records it itself after an apply, see [Records when no collection source is linked](provision-admin.md#account-inventory).
- Resources without a cloud ID (random values, local files and the like) are not recorded; the column is empty for them.

Switch to "Dependencies" at the top right to see how the resources in the stack depend on each other: arrows point from a resource to the resources that depend on it, instances at the same address are merged into one node, and hovering over a node highlights its upstream and downstream resources. Dependencies come from the last state written; with many resources only the first 500 instances are drawn. States written before this upgrade carry no dependencies, so the graph shows nodes without arrows; they appear the next time the stack writes a state (an apply, a "State follows reality" run, or restoring a state version).

## Read-only checks and drift {#check}

A "read-only check" compares the actual cloud state with the state recorded by the platform, changing nothing. If they match, the stack returns to "in sync"; otherwise it is marked "drifted". The differences are in the "Drift" tab of that run's details and are also listed item by item in the "Out-of-band changes" tab of the stack.

Checks come from three sources:

- Manual: click "Read-only check" in the stack details.
- Scheduled: by default the platform checks every stack that has resources once an hour (the interval is set by operations and can be turned off). Stacks with a run or plan in progress, or in a waiting period, are skipped; when too many system checks are queued, new ones wait.
- Event: once a cloud account has its [audit log](provision-admin.md#account-audit) connected, the platform schedules a check after an automation identity changed a managed resource, after an out-of-band change was handled, and after a waiver was removed, and when the cloud collection of resource management finds that a managed resource's attributes changed (the platform must be connected to the event bus). The page says "a read-only check will run automatically shortly".

### Out-of-band changes {#drift}

The "Out-of-band changes" tab of the stack lists three kinds of open items:

| Kind                 | Found by                                                             | Meaning                                                                                                                                                                                                                                                                  |
| -------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Attribute difference | Read-only check                                                      | A resource attribute differs from the recorded state, or the resource was deleted out of band                                                                                                                                                                            |
| External write       | The account's audit log                                              | A managed resource was changed directly by someone outside the platform; the stack becomes "drifted"                                                                                                                                                                     |
| Orphan resource      | The account's audit log; the cloud collection of resource management | A resource the platform created but never recorded in the state because the apply failed; it is left unmanaged in the cloud. A resource brought back by cloud collection that carries this stack's tag but is not in the stack's state is recorded as a suspected orphan |

Items marked "suspected" are only hints and do not lock the stack: for example, if the stack applied successfully after the failed apply that created the resource, it may already have been cleaned up.

While a stack is "drifted" no change plan can be generated. Four ways to handle it:

| Handling | When                                                                                                   | What it does                                                                                                                                                                                                                                                           | Approval                                                |
| -------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Adopt    | The cloud-side change should be kept                                                                   | Updates the recorded state to match the cloud without touching resources; when a changed attribute is taken from a variable, the actual value is also written back to that variable in a new revision, see the note below. Afterwards the stack is "partially applied" | Another person approves                                 |
| Revert   | The cloud-side change is unwanted                                                                      | Immediately generates a revert plan that changes resources back to the configuration; the plan is [approved](provision-change.md#approve) and applied as usual                                                                                                         | Through the revert plan's approval                      |
| Waive    | Some attributes are managed by another system from now on (e.g. an instance count set by auto scaling) | Select attribute-difference items; after approval these attributes no longer count as drift and change plans do not touch them                                                                                                                                         | Another person approves                                 |
| Close    | External writes or orphan resources have been reviewed by a person and need no further handling        | Select the items; the platform runs another check afterwards                                                                                                                                                                                                           | Another person approves if confirmed items are included |

Writing variables back on adoption: when a read-only check finds attribute differences, the platform looks at whether each changed attribute is taken entirely from one variable in the template (as in `instance_type = var.instance_type`). If so, expanding the drift item lists the values under "Written back to variables on adoption"; once the adoption is approved and the "State follows reality" run succeeds, the platform writes those values into a new revision and makes it the current revision, so the next change plan no longer changes them back. In the cases below the value cannot be written back; the drift item states the reason. Adoption still goes ahead, but the configuration stays the same, so the next plan still treats the resource as configured. To keep the cloud-side change, [edit the configuration](#revise) by hand or use a waiver:

- The resource was deleted out of band (adoption only removes it from the state; the template still declares it, so the next plan recreates it).
- The attribute is hard-coded in the template or computed by an expression, not taken entirely from one variable.
- The variable is sensitive, immutable, or supplied by a [cross-stack reference](#reference).
- The actual value is empty, masked, too long (over 64 KB), or does not fit the variable's type or options.
- The resource is in a child module.
- Two drift items want different values for the same variable (the variable is not written back for either).
- The values to write back do not satisfy the template version's variable definitions (the request is then marked as failed with the reason; the state already follows reality and the configuration has to be saved by hand).
- A configuration was saved between the approval and the completion of the "State follows reality" run: the new revision is based on that latest revision, so nothing from it is lost, but a variable that was changed to another value is not written back — the saved value wins.

A request needs a reason; the requester cannot approve their own request and can cancel it before approval. A stack can have only one unfinished request at a time. While a request awaits approval the platform notifies people with approval permission, see [Notifications](provision-change.md#notify).

Active waivers are listed at the bottom of the same tab and can be removed at any time without approval; the platform runs another check afterwards and differences on that attribute count as drift again. Waivers only apply to resources in the root module. If the configuration fails to load with the waivers in a run (the resource or attribute is no longer in the template), the runner drops all waivers and runs again; the run details say so.

## Status reference {#status}

| Status            | Meaning                                                                                                          | What you can do next                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Empty             | No resources created yet                                                                                         | Generate a plan; can be deleted                                         |
| Synced            | Cloud resources match the configuration                                                                          | Edit configuration, generate plan, check                                |
| Partially applied | The last run only partially completed, or the actual cloud state was just adopted                                | Check the failure reason, regenerate the plan                           |
| Needs check       | The last run's outcome is uncertain (runner lost), or a data recovery was declared                               | Read-only check only                                                    |
| Drift pending     | The actual cloud state does not match the recorded state, or a managed resource was changed outside the platform | Check; adopt, revert, waive or close, see [Out-of-band changes](#drift) |
| Destroyed         | A whole-stack destroy has finished                                                                               | Delete the stack                                                        |

When a runner goes missing during a run, the platform does not redispatch it; the result is recorded as "unknown" and the stack as "needs check". The missing node may still be changing cloud resources, so the stack enters a waiting period shown on the page with its end time; during the wait no new changes can execute and the actual cloud state cannot be adopted.

When a stack enters "needs check" or "drifted", the platform notifies the stack owner and the person who started the run that caused it; see [Notifications](provision-change.md#notify).

## Cross-stack references {#reference}

A variable of one stack can take its value from an output of another, for example a compute stack referencing the subnet IDs output by a network stack. Add one under "Outputs from other stacks" when requesting resources or editing the configuration: pick a variable of this stack and a source stack, then choose the output from the current outputs of the source stack (sensitive outputs cannot be referenced). The References tab of the stack details shows the whole picture: which stacks use this one, and which stacks this one uses.

- References only go from upper layers to lower layers: the compute layer can reference the data and network layers; the data layer can reference the network layer; the other layer is unrestricted. The layer is a template attribute. Stacks in the same layer or in the reverse direction are greyed out in the drop-down and rejected on save. References registered before the rule was enforced may stay as they are, are marked "Wrong direction" in the tab, and have to follow the rule once changed.
- Referenced values are frozen when the configuration is saved. When an output of the referenced stack changes, the details of the upper stack show "Inputs are out of date": edit the configuration and save again to pick up the new value, then generate a new plan.
- If a referenced stack's output changes after the plan was generated, the plan is voided before execution.
- When the plan of a lower stack changes or removes a referenced output, the plan details list the affected upper stacks. They are not applied automatically; after the plan runs, save their configuration again and generate new plans.
- A stack still referenced by other stacks can be neither destroyed nor deleted.

## Deleting a stack {#delete}

Deleting removes the platform's record only; it does not touch cloud resources. Only "empty" or "destroyed" stacks can be deleted; a stack that still has resources must be [destroyed](provision-change.md#destroy) first.
