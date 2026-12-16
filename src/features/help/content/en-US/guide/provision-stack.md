# Stacks and Requesting Resources

A stack is a batch of cloud resources created from the same template and changed together. This chapter covers how to request resources, how to change them, how to run checks, and what each stack status means. For destroys see [Changes, approvals and destroys](/help/guide/provision-change#destroy).

## Requesting resources {#apply}

Fill in the [Request resources](/provision/apply) page:

| Field                  | Notes                                                                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template, version      | Only enabled templates can be selected. The version determines which variables need filling                                                                                      |
| Name                   | Cannot be changed after creation                                                                                                                                                 |
| Owner                  | Who manages this stack                                                                                                                                                           |
| Environment            | Free-form environment label used for filtering                                                                                                                                   |
| Production             | When on, the stack is treated as production — see below. Cannot be changed after creation                                                                                        |
| Destroy protection     | The "no destroy" switch. Automatically on for production stacks                                                                                                                  |
| Management tier        | Standard or strict. Currently just a label on the stack; does not affect approvals or rule checks                                                                                |
| Cloud account          | Which account the resources are created under; cannot be changed afterwards. Production stacks can only use accounts with "allow production" or revocable read-write credentials |
| Region                 | The vendor's region identifier, e.g. `cn-hangzhou`; cannot be changed after creation                                                                                             |
| Variables              | Variables defined by the template version. Sensitive variables are not shown again after saving                                                                                  |
| Cross-stack references | Use another stack's output as the value of a variable in this stack; see [Cross-stack references](#reference)                                                                    |

After submitting you get a stack in the "empty" status. With "generate a change plan immediately after creation" checked, the platform submits a plan run and jumps to the run details; otherwise you can click "Generate plan" in the stack details later.

Production stacks differ from other stacks:

- "No destroy" is turned on automatically at creation.
- Destroying or replacing any resource requires a destroy permit (other stacks only need one for stateful resources).
- The destroy permit needs two approvals, at least one via senior approval.
- Creating a stateful resource without cloud-side delete protection gets the plan blocked (other stacks only get a warning).
- A whole-stack destroy has a cooling-off period after approval.

The platform passes the stack ID to the template as the tag `reborn_stack`; the template should apply it to every taggable resource. A resource that carries tags but not this one gets the plan blocked.

## Stack details {#detail}

Open details by clicking a name in the [Stacks](/provision/stack) list. The top shows basic information and action buttons; below are five tabs:

| Tab            | Content                                                                                                                      |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Resources      | Current cloud resources in the stack: address, type, cloud ID                                                                |
| Configuration  | Current variable values and cross-stack references. A hint appears when the latest saved configuration has not been executed |
| Outputs        | Outputs declared by the template. Sensitive outputs are not shown. Requires the "View outputs" button permission             |
| Config history | Saved configuration versions, with the currently effective one highlighted                                                   |
| State versions | State files kept by the platform: version, resource count, size, digest, originating run                                     |

## Editing the configuration {#revise}

Click "Edit configuration" to open the drawer; change variable values, or switch to another version of the same template. Saving produces a new configuration version; nothing in the cloud changes at this point — generate and execute a change plan for it to take effect.

- Variables marked "immutable after creation" cannot be changed once the stack has resources.
- Leaving a sensitive variable empty keeps the saved value. After switching template versions, sensitive variables newly introduced in the new version must be filled in.
- Switching only the template version without changing variables is saved as a "template upgrade". If such a change produces resource changes, the plan will flag it — confirm that it is intended.

"Edit" changes the stack's description, owner, environment, tier and the "no destroy" switch; it does not touch cloud resources.

## Generating a change plan {#plan}

Click "Generate plan" and the platform submits a plan run. The runner first verifies the actual state of the cloud with read-only credentials:

- No drift: changes are computed from the current configuration. If there are any, a [change plan](/help/guide/provision-change#plan) is produced and awaits approval; if not, a "no changes" record is left.
- Drift found: no plan is generated and the stack becomes "drifted".

A stack can have only one run in progress and one unfinished plan at a time. To regenerate a plan, first withdraw the existing one or wait for it to finish.

## Read-only checks and drift {#check}

"Read-only check" compares the actual cloud state with the state recorded by the platform, changing nothing. If they match, the stack returns to "in sync"; otherwise it is marked "drifted", and the drift content is in the "Drift" tab of that run's details.

While a stack is "drifted" no change plan can be generated. How to handle it:

1. Read the drift content and find out who changed the cloud and whether to keep it.
2. To keep it, first "edit the configuration" so the variables match the cloud.
3. Click "Sync state" under "More". It updates the state recorded by the platform to what the cloud looks like, without touching cloud resources. Afterwards the stack becomes "partially done".
4. Generate a change plan again. Where configuration and reality still differ, the plan changes the resources back to the configuration; if they already match, the plan is "no changes" and the stack returns to "in sync".

## Status reference {#status}

| Status            | Meaning                                                                            | What you can do next                          |
| ----------------- | ---------------------------------------------------------------------------------- | --------------------------------------------- |
| Empty             | No resources created yet                                                           | Generate a plan; can be deleted               |
| Synced            | Cloud resources match the configuration                                            | Edit configuration, generate plan, check      |
| Partially applied | The last run only partially completed, or "sync state" was just used               | Check the failure reason, regenerate the plan |
| Needs check       | The last run's outcome is uncertain (runner lost), or a data recovery was declared | Read-only check only                          |
| Drift pending     | The actual cloud state does not match the recorded state                           | Check, sync state                             |
| Destroyed         | A whole-stack destroy has finished                                                 | Delete the stack                              |

When a runner goes missing during a run, the platform does not redispatch it; the result is recorded as "unknown" and the stack as "needs check". The missing node may still be changing cloud resources, so the stack enters a waiting period shown on the page with its end time; during the wait no new changes can execute and "sync state" is unavailable.

## Cross-stack references {#reference}

A stack's variable can take its value from another stack's output — for example, a compute stack referencing a subnet ID output by a network stack.

- References only go from upper layers to lower layers: the compute layer can reference the data and network layers; the data layer can reference the network layer. The layer is a template attribute.
- Referenced values are frozen when the configuration is saved. If a referenced stack's output changes after the plan was generated, the plan is voided before execution with a prompt to re-save the configuration to pick up the new value, then regenerate the plan.
- A stack still referenced by other stacks can be neither destroyed nor deleted.

## Deleting a stack {#delete}

Deleting removes the platform's record only; it does not touch cloud resources. Only "empty" or "destroyed" stacks can be deleted; a stack that still has resources must be [destroyed](/help/guide/provision-change#destroy) first.
