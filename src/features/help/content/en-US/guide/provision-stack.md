# Stacks and Requesting Resources

A stack is a batch of cloud resources created from the same template and changed together. This chapter covers how to request resources, how to change them, how to run checks, and what each stack status means. For destroys see [Changes, approvals and destroys](provision-change.md#destroy).

## Requesting resources {#apply}

From the [Stacks](/provision/stack) list, click "Create" to open the request page and fill in:

| Field                  | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template, version      | Only enabled templates can be selected. The version determines which variables need filling. A template restricted to certain requester roles can only be seen and used to create stacks by people in those roles and people with the template edit permission                                                                                                                                                                                                                                                                                        |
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

On save the platform validates the variable values; the same applies when [editing the configuration](#revise):

- When the template version defines value rules for a variable (length, regular expression, numeric range, number of entries in a list or map), a value that breaks them is rejected on save, naming the variable. The regular expression must match the whole value, not just part of it.
- A variable with a visibility condition (shown only when another variable takes certain values) does not have to be filled in while it is hidden, even if it is required.
- When operations turns on `provision.validate_required` in the core configuration (off by default), a template version that has not passed executor validation cannot be used for a new stack, and editing the configuration cannot switch to such a version either; stacks that keep their version and only change variables are unaffected.

Things to know while filling in the form:

- The template dropdown is grouped by category and lists only enabled templates you are allowed to request. Versions that have not passed executor validation are marked with their status in the version dropdown.
- Variables are shown in the groups defined by the template. A variable with a show condition appears or disappears as the other variables change; a hidden variable is neither validated nor submitted.
- Value rules are applied while you type, and the rule is also shown in the question mark next to the variable name.
- When the template configures live options for a variable, the input is a searchable dropdown whose options are queried live from the cloud (select the cloud account and enter the region first). When a variable it depends on changes (for example a subnet depends on the VPC), the chosen value is cleared and the options are queried again. While loading, when nothing is found, or when live options are unavailable, you can always type the value.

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

| Tab              | Content                                                                                                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Resources        | Current cloud resources in the stack: address, type, cloud ID and their record in resource management; switch to the "Dependencies" view at the top right, see [Resource records and dependencies](#inventory) |
| Configuration    | Current variable values and cross-stack references. A hint appears when the latest saved configuration has not been executed                                                                                   |
| References       | Stacks that use outputs of this stack, and the stacks this stack uses, listing which variable takes which output; changed values are marked "Changed"                                                          |
| Outputs          | Outputs declared by the template. Sensitive outputs are not shown. Requires the "View outputs" button permission                                                                                               |
| Plans            | The plans of this stack, see [Changes, approval and destroy](provision-change.md#plan)                                                                                                                         |
| Runs             | The runs of this stack                                                                                                                                                                                         |
| Config history   | Saved configuration versions, with the currently effective one highlighted                                                                                                                                     |
| State versions   | State files kept by the platform: version, resource count, size, digest, originating run. You can request a restore to an older version, see below                                                             |
| State operations | Recorded imports and removals: kind, resource address, cloud ID, status, plan; see [Importing and removing resources](#state-op)                                                                               |
| Transfers        | Splits and merges this stack takes part in: direction, the other stack, current step; see [Splitting and merging stacks](#transfer)                                                                            |

"More" also holds three actions: [Export stack](#export), [Import state file](#import-state) (shown only for an empty stack that has no state yet) and [Move off the platform](#detach).

### Restoring an older state version {#restore-state}

A state version records which resources the platform believes this stack has. When a run corrupted the state, or a wrong state was adopted by mistake, you can restore it to an earlier version. A restore changes only the platform's record and does not touch cloud resources; afterwards the platform's record may no longer match the actual cloud, so it is a high-risk operation that takes two people:

1. In the "State versions" tab, click "Restore to this version" on the version to restore to and enter a reason (requires the "Request state version restore" button permission). Only versions older than the current one can be chosen; a stack can have only one open request at a time. While the stack has [unadopted state](provision-change.md#pending-state) awaiting review, a restore can be neither requested nor approved; adopt or discard it first.
2. Another person approves (requires the "Review state version restores" button permission). The requester cannot approve their own request, and approving asks for the stack name to be typed; it cannot be approved while the stack has a run in flight.
3. On approval, the stack's change plan that is pending approval or approved is voided and the stack enters "needs check".
4. When the stack is idle, the provisioning engine writes the content of the old version as a new state version (the one with the highest version number); all earlier versions are kept. New runs cannot be submitted until the restore finishes.
5. After the restore finishes, run a read-only check first: if it matches, the stack returns to "in sync" and changes can continue; if not, handle it as [drift](#check).

A request can be rejected; one that is approved but not yet restored can also be cancelled (use this to unblock runs when the provisioning engine is not deployed or the restore does not happen for a long time), and after cancelling the stack still needs a read-only check first. When the version to restore to no longer exists or its content differs from what it was at request time, the request is marked "Restore failed" with the reason, and the state is unchanged.

## Editing the configuration {#revise}

Click "Edit configuration" to open the drawer; change variable values, or switch to another version of the same template. Saving produces a new configuration version; nothing in the cloud changes at this point — generate and execute a change plan for it to take effect.

- Variables marked "immutable after creation" cannot be changed once the stack has resources.
- Leaving a sensitive variable empty keeps the saved value. If you enter any one of them, every previously saved sensitive variable must be entered again (the platform cannot decrypt saved values, so it cannot replace just one). After switching template versions, sensitive variables newly introduced in the new version must be filled in. Variables taken over by a cross-stack reference are not shown here.
- When switching template versions, you cannot switch to a version of a template that is restricted to certain requester roles if you are not in one of them (and do not have the template edit permission).
- The variable form works as it does when requesting: grouped, shown or hidden by the show conditions, with value rules applied while you type. Live options are queried with the cloud account and region of this stack, and you can type the value when nothing is found. Hidden variables are not submitted; those marked "Immutable after creation" keep their saved value.
- Switching only the template version without changing variables is saved as a "template upgrade". If such a change produces resource changes, the plan will flag it — confirm that it is intended.

"Edit" changes the stack's description, owner, environment, tier and the "no destroy" switch; it does not touch cloud resources.

## Generating a change plan {#plan}

Click "Generate plan" and the platform submits a plan run. The runner first verifies the actual state of the cloud with read-only credentials:

- No drift: changes are computed from the current configuration. If there are any, a [change plan](provision-change.md#plan) is produced and awaits approval; if not, a "no changes" record is left.
- Drift found: no plan is generated and the stack becomes "drifted".

A stack can have only one run in progress and one unfinished plan at a time. To regenerate a plan, first withdraw the existing one or wait for it to finish.

A run cannot be submitted in these two cases:

- The stack has [unadopted state](provision-change.md#pending-state) awaiting review. The state recorded by the platform may then not be the one the executor wrote last, so no run other than a read-only check is accepted (generating a plan, applying, "State follows reality" and so on), and the message asks you to handle the unadopted state first. Submit again after adopting or discarding it.
- Operations has configured the platform's list of allowed provider sources, and a provider of the stack's template version is not on it. In that case not even a destroy plan can be submitted; ask operations to add the source back to the list, see [Publishing a version](provision-admin.md#template-version).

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
- Event: once a cloud account has its [audit log](provision-admin.md#account-audit) connected, the platform schedules a check after an automation identity changed a managed resource, after an out-of-band change was handled, and after a waiver was removed, and when the cloud collection of resource management finds that a managed resource's attributes changed (the platform must be connected to the event bus). The page says "a read-only check will run automatically shortly". When a period of the cloud audit log has too many events to read through and is skipped, the platform schedules one extra check for each of the account's stacks in that region, so that the check makes up for changes that may have been missed.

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
- The actual value is empty, masked, too long (over 64 KB), or does not fit the variable's type, options or value rules.
- The resource is in a child module.
- Two drift items want different values for the same variable (the variable is not written back for either).
- The values to write back do not satisfy the template version's variable definitions (the request is then marked as failed with the reason; the state already follows reality and the configuration has to be saved by hand).
- A configuration was saved between the approval and the completion of the "State follows reality" run: the new revision is based on that latest revision, so nothing from it is lost, but a variable that was changed to another value is not written back — the saved value wins.

A request needs a reason; the requester cannot approve their own request and can cancel it before approval. A stack can have only one unfinished request at a time. Two more rules apply at approval:

- When approving an "adopt" request, if the stack's last check is more than an hour old (or older than the scheduled check interval, when that is longer than an hour), a fresh check is required before approving, so that the values written back to variables are not out of date.
- In a "close" request, when some items went away on their own while it awaited approval, it can still be approved and closes only the items still open; when all of them are gone, the request simply completes.

While a request awaits approval the platform notifies people with approval permission, see [Notifications](provision-change.md#notify).

Active waivers are listed at the bottom of the same tab and can be removed at any time without approval; the platform runs another check afterwards and differences on that attribute count as drift again. Waivers only apply to resources in the root module. If the configuration fails to load with the waivers in a run (the resource or attribute is no longer in the template), the runner drops all waivers and runs again; the run details say so.

## Status reference {#status}

| Status            | Meaning                                                                                                                                                   | What you can do next                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Empty             | No resources created yet                                                                                                                                  | Generate a plan; can be deleted                                         |
| Synced            | Cloud resources match the configuration                                                                                                                   | Edit configuration, generate plan, check                                |
| Partially applied | The last run only partially completed, or the actual cloud state was just adopted                                                                         | Check the failure reason, regenerate the plan                           |
| Needs check       | The last run's outcome is uncertain (runner lost), an apply failed and the platform cannot confirm the state is complete, or a data recovery was declared | Handle the unadopted state first (if any), then run a read-only check   |
| Drift pending     | The actual cloud state does not match the recorded state, or a managed resource was changed outside the platform                                          | Check; adopt, revert, waive or close, see [Out-of-band changes](#drift) |
| Destroyed         | A whole-stack destroy has finished                                                                                                                        | Delete the stack                                                        |

When a runner goes missing during a run, the platform does not redispatch it; the result is recorded as "unknown" and the stack as "needs check". The missing node may still be changing cloud resources, so the stack enters a waiting period shown on the page with its end time; during the wait no new changes can execute and the actual cloud state cannot be adopted.

When a run that changes the state (an apply or a "State follows reality" run) fails, the stack usually rests at "partially applied". But if the runner cannot confirm that the state held by the platform is the one the executor wrote last, the stack enters "needs check", and the reason in the notification is "the executor's last state may not have been written to the platform completely, and the cloud may hold resources that are not in the state". This covers:

- The final state was not accepted by the platform and was only uploaded as [unadopted state](provision-change.md#pending-state), or was left in the quarantine directory on the runner.
- The executor was killed, or was terminated for exceeding its memory limit.
- The executor container exited abnormally.

What to do: first adopt or discard it under "Unadopted state" (skip this step if there is none), then run a read-only check.

While a stack has an unadopted state awaiting review, generating a plan, syncing state, restoring a state version, moving off the platform, splitting or merging, and importing a state file are all rejected. The message carries a link to the "Pending states" page; adopt or discard the state there first.

When a stack enters "needs check" or "drifted", the platform notifies the stack owner and the person who started the run that caused it; see [Notifications](provision-change.md#notify).

## Cross-stack references {#reference}

A variable of one stack can take its value from an output of another, for example a compute stack referencing the subnet IDs output by a network stack. Add one under "Outputs from other stacks" when requesting resources or editing the configuration: pick a variable of this stack and a source stack, then choose the output from the current outputs of the source stack (sensitive outputs cannot be referenced). The References tab of the stack details shows the whole picture: which stacks use this one, and which stacks this one uses.

- References only go from upper layers to lower layers: the compute layer can reference the data and network layers; the data layer can reference the network layer; the other layer is unrestricted. The layer is a template attribute. Stacks in the same layer or in the reverse direction are greyed out in the drop-down and rejected on save. References registered before the rule was enforced may stay as they are, are marked "Wrong direction" in the tab, and have to follow the rule once changed.
- Referenced values are frozen when the configuration is saved. When an output of the referenced stack changes, the details of the upper stack show "Inputs are out of date": edit the configuration and save again to pick up the new value, then generate a new plan.
- If a referenced stack's output changes after the plan was generated, the plan is voided before execution.
- When the plan of a lower stack changes or removes a referenced output, the plan details list the affected upper stacks. They are not applied automatically; after the plan runs, save their configuration again and generate new plans.
- A stack still referenced by other stacks can be neither destroyed nor deleted.

## Importing and removing resources {#state-op}

Templates cannot contain import or removed blocks. To bring a resource that already exists in the cloud into a stack, or to let the platform let go of a resource without destroying it, record the operation on the "State operations" tab of the stack details. Both operations only change the state recorded by the platform, never the cloud resources, and both go through a plan: once recorded, the operation goes with the next plan, the plan lists the import or removal, and it takes effect only after the plan is approved and applied as usual. If the plan is rejected, voided or expires, the operation returns to "Pending" and goes with the next plan.

Importing an existing resource (requires the "Import existing resources" button permission):

1. First [edit the configuration](#revise) and switch to a template version that declares the resource. It must be declared in the root module of the template.
2. On the "State operations" tab click "Import existing resource" and enter the resource address (an index is allowed) and its ID in the cloud.
3. After recording, the page asks whether to generate a plan now. Once the plan is approved and applied, the resource is in the state.

A resource that is already in the state of this stack, or that belongs to another stack, cannot be recorded.

Removing a resource (requires the "Remove resources from state (no destroy)" button permission):

1. First edit the configuration and switch to a template version that no longer declares the resource; if the declaration is still there, the next plan after the removal would recreate it.
2. On the "Resources" tab click "Remove" in the row of the resource, or on the "State operations" tab click "Remove resource" and enter the address. Type the stack name exactly to confirm.
3. Generate a plan, have it approved and applied. After that the platform no longer manages the resource; the cloud resource is kept.

Importing from an orphan resource: on the "Out-of-band changes" tab, an open orphan resource that has both a resource address and a cloud ID shows "Import into state" at the end of its row; clicking it records an import with those two values. This entry has an hourly limit per user, 10 by default.

Limits and notes:

- The stack must be "empty", "synced" or "partially applied"; resolve "drifted" or "needs check" first.
- While the stack has a run in progress, an unfinished plan or a split / merge in progress, operations cannot be recorded or deleted; the buttons are disabled and say why.
- Pending, failed and cancelled operations can be deleted; operations already in a plan or done are kept as a record.
- A stack can have at most 200 pending operations.
- These features are controlled by a platform switch. When it is off, submitting shows that the feature is not enabled; contact the platform administrator. Splitting and merging, importing a state file and moving off the platform are controlled by the same switch.

## Splitting and merging stacks {#transfer}

Moves a set of resources from one stack to another: split part of a large stack out, or merge two stacks into one. Only the state of the two stacks changes, never the cloud resources. Requires the "Split / merge stacks" button permission; stacks in production also require the elevated approval permission.

Before you start:

- Save a new configuration on the source stack without these resources, and a new configuration on the target stack that declares them. Otherwise the plans contain changes other than imports and removals and the transfer fails.
- Neither stack has a run in progress, an unfinished plan, pending state operations or an unadopted state awaiting review, and neither is part of another transfer.

Steps:

1. On the "Transfers" tab of the source stack click "Start transfer".
2. Choose the target stack and select the resources to move, up to 200. The target address defaults to the source address and can be changed.
3. After you submit, the platform runs six steps in order: generate an import plan on the target stack, apply it, confirm there is no difference; then generate a removal plan on the source stack, apply it, confirm there is no difference. Expand a record on the tab to see the step bar and the resource list, or open the current plan or run. The platform only auto-approves plans that touch the state alone.

While a transfer is in progress, the details of both stacks show a notice at the top and no write operation other than the transfer is accepted. If any step fails, the transfer is marked failed with the reason and both stacks become "needs check"; run a read-only check on each before going on.

A transfer in progress can be stopped with "Abort" on the tab, with a reason. Plans that have not been applied are voided, steps already applied are not rolled back, and both stacks become "needs check". A transfer cannot be aborted while one of its runs is still in progress; wait for the run to finish or stop that run first.

## Exporting a stack {#export}

Downloads a stack as an archive, to keep a copy or to hand the stack over to another tool after moving it off the platform. The archive contains the state file, the module files and the values of non-sensitive variables; values of sensitive variables are not exported. The entry is "Export stack" under "More" in the stack details. It requires the "Export stack" button permission, and the stack must have a state.

> [!WARNING]
> The state file is plain text and may contain passwords, keys and other sensitive values. Keep the downloaded file safe.

- Each user has an hourly limit, 10 by default, and failed attempts count too; beyond it the page says the export limit has been reached.
- Every export is recorded in the change log.

## Importing a state file {#import-state}

A set of resources already managed with OpenTofu or Terraform can be brought under the platform by importing its state file. Requires the "Import state file" button permission.

1. First [request resources](#apply) to create a stack: the template must declare every resource in the state file, and the variable values must match reality. Do not generate a plan afterwards; keep the stack empty.
2. Under "More" in the stack details click "Import state file" and choose the file. The file can be up to 32 MB.
3. The platform inspects the file first, without writing anything: it lists the resources in the file. Resources that already belong to another stack are marked, and such a file cannot be imported.
4. Confirm the import. The state file is written as state version 1 of the stack, and the platform immediately submits a confirmation plan to check that the declarations match the state; the dialog links to that run.
5. If the confirmation plan has no changes, the stack becomes "synced". Changes mean that the template or variables do not match reality: do not approve that plan; adjust the configuration according to the differences and generate a new one.

If the confirmation plan could not be submitted automatically (the reason is in the change log), generate a plan manually. A stack with an unadopted state awaiting review cannot take an import.

## Moving a stack off the platform {#detach}

Use this when the platform should stop managing a stack while the cloud resources are kept: every resource in the stack is removed from the platform state and stays in the cloud, to be taken over by a tool or a person outside the platform. This cannot be undone. Requires the "Move off the platform" button permission.

1. [Export the stack](#export) first to keep a copy.
2. Under "More" in the stack details click "Move off the platform" and type the stack name exactly to confirm.
3. The platform creates a run of kind "Move off the platform" and opens its details; the run only changes the state and calls no cloud API.
4. When the run finishes, the stack becomes "destroyed", with a "Moved off the platform" tag and the time next to its name; the list shows the same tag. You can then [delete the stack](#delete).

A stack cannot be moved off the platform while it has a run in progress, an unfinished plan or a split / merge in progress.

## Deleting a stack {#delete}

Deleting removes the platform's record only; it does not touch cloud resources. Only "empty" or "destroyed" stacks can be deleted; a stack that still has resources must be [destroyed](provision-change.md#destroy) first.
