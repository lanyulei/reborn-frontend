# Provisioning Overview

Provisioning creates, changes and destroys cloud resources from OpenTofu templates. Administrators write common resource combinations as templates; users pick a template, fill in a few variables and request resources. Every change first produces a change plan listing which resources will be created, updated, replaced or destroyed; it executes only after approval.

## What it does {#features}

- Request resources: pick a template and version, fill in variables, and get a stack.
- Previewable changes: a change is first computed into a plan that lists, per resource, the action and the before/after comparison of attributes — approvers execute exactly what they saw.
- Rule checks: after a plan is generated it automatically runs through rules; dangerous ones are blocked outright, high-impact ones require escalated approval.
- Destroy gates: stateful resources such as databases and cloud disks — and any resource in a production environment — require a separately approved destroy permit before being destroyed or replaced.
- Drift detection: when someone changes resources directly in the cloud, bypassing the platform, a check marks the stack as "drifted"; no further changes until it is handled.
- State kept by the platform: the OpenTofu state file is stored encrypted in the platform database, with a version kept for every write.

## Core concepts {#concepts}

| Term                  | Meaning                                                                                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template              | A set of OpenTofu configuration files plus variable definitions. Templates ship in versions; a published version is immutable                                                                |
| Stack                 | A batch of cloud resources created from a template version and a set of variable values; the unit of requesting, changing and destroying                                                     |
| Configuration version | One saved snapshot of a stack's variable values and template version. Saving changes nothing in the cloud until a plan is generated and executed                                             |
| Run                   | One OpenTofu invocation on a runner: plan, apply, read-only check, or state-follows-reality                                                                                                  |
| Change plan           | The change list computed by a plan-type run, with rule check results, awaiting approval                                                                                                      |
| Destroy permit        | An approval that allows specified resources in a stack (or the whole stack) to be destroyed or replaced once                                                                                 |
| State version         | One version of the OpenTofu state file kept by the platform                                                                                                                                  |
| Unadopted state       | A state file handed back by a runner that the platform cannot directly record as a new state version; a human decides to adopt or discard it                                                 |
| Cloud account         | A set of vendor credentials, in a read-only and a read-write pair. Plans and checks only get the read-only credentials                                                                       |
| Runner                | A separately deployed process that picks up runs and invokes OpenTofu in an isolated environment. It never connects to the database; credentials are issued only for the duration of the run |

## Where to find it {#menus}

Provisioning sits under the "Resources & Delivery" group in the top navigation. The left menu:

| Menu                                  | Purpose                                                   | Doc                                                                  |
| ------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------- |
| [Stacks](/provision/stack)            | View all stacks; open details to change, check, destroy   | [Stacks and requesting resources](/help/guide/provision-stack)       |
| [Request resources](/provision/apply) | Pick a template, fill variables, create a stack           | [Request resources](/help/guide/provision-stack#apply)               |
| [Changes](/provision/change)          | Three tabs: plans, runs, unadopted state                  | [Changes, approvals and destroys](/help/guide/provision-change)      |
| [Destroy permits](/provision/permit)  | Apply for and approve destroy permits                     | [Destroy permits](/help/guide/provision-change#permit)               |
| [Templates](/provision/template)      | Maintain templates and versions                           | [Templates, cloud accounts and runners](/help/guide/provision-admin) |
| [Cloud accounts](/provision/account)  | Vendor credentials, pause dispatch, declare data recovery | [Cloud accounts](/help/guide/provision-admin#account)                |
| [Runners](/provision/runner)          | Register nodes, view online status, reset tokens          | [Runners](/help/guide/provision-admin#runner)                        |

## The life of a change {#flow}

1. Request resources or edit the configuration; this saves a configuration version.
2. Generate a change plan: a runner first verifies the actual state of the cloud with read-only credentials and only computes the change if there is no drift. This step touches no resources.
3. The platform runs rule checks on the plan. Plans hitting a blocking rule cannot execute; adjust and regenerate.
4. Approval. The initiator cannot approve their own plan; plans requiring escalated approval need two agreements, at least one of them via senior approval.
5. Once approved, the platform dispatches the run: the runner receives the read-write credentials, re-verifies once before executing, then executes strictly against the approved plan file. If anything changed in the cloud during the approval window, the plan is voided and not executed.
6. After the run the stack returns to "in sync". Partially completed runs stop at "partially applied"; generate a new plan to continue.

A plan expires if not executed within 24 hours; a whole-stack destroy in a production environment has a further 30-minute cooling-off period after approval, during which it can be withdrawn. Both durations are admin-adjustable; see the configuration reference in the ops docs.

## Permissions {#permission}

Each menu has one menu permission, and in-page actions have their own button permissions — all granted in [role management](/system/role). The built-in roles currently do not include provisioning permissions; administrators need to assign them to roles.

| Menu            | Button permissions                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stacks          | "Request resources", "Edit stack", "Delete stack", "Submit change", "Initiate destroy", "Check and sync", "View outputs"                                      |
| Changes         | "Approve change", "Senior-approve change", "Withdraw own changes", "Withdraw any change", "Cancel queued run", "Abort running task", "Handle unadopted state" |
| Destroy permits | "Apply for destroy permit", "Approve destroy permit", "Senior-approve destroy permit", "Revoke destroy permit"                                                |
| Templates       | "Create template", "Edit / enable-disable template", "Delete template", "Publish template version"                                                            |
| Cloud accounts  | "Create cloud account", "Edit / enable-disable cloud account", "Delete cloud account", "Pause / resume dispatch", "Declare data recovery"                     |
| Runners         | "Register runner", "Edit / enable-disable runner", "Delete runner", "Reset runner token"                                                                      |

The "Request resources" menu appears together with the "Request resources" button permission. Keep "Senior-approve change", "Senior-approve destroy permit" and "Declare data recovery" limited to a small group.

## Before you start {#prerequisites}

Provisioning needs the administrator to do three things, in order:

1. Deploy the provisioning engine and register and start at least one runner; see [Runners](/help/guide/provision-admin#runner). Without an online node, runs stay in "queued".
2. Create a cloud account with both the read-only and read-write credentials; see [Cloud accounts](/help/guide/provision-admin#account).
3. Create a template and publish at least one version; see [Templates](/help/guide/provision-admin#template).

After that, users can create stacks in [Request resources](/provision/apply).
