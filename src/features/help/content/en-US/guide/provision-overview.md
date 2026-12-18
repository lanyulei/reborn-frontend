# Provisioning Overview

Provisioning creates, changes and destroys cloud resources from OpenTofu templates. Administrators write common resource combinations as templates; users pick a template, fill in a few variables and request resources. Every change first produces a change plan listing which resources will be created, updated, replaced or destroyed; it executes only after approval.

## What it does {#features}

- Request resources: pick a template and version, fill in variables, and get a stack.
- Previewable changes: a change is first computed into a plan that lists, per resource, the action and the before/after comparison of attributes — approvers execute exactly what they saw.
- Rule checks: after a plan is generated it automatically runs through rules; dangerous ones are blocked outright, high-impact ones require escalated approval.
- Destroy gates: stateful resources such as databases and cloud disks — and any resource in a production environment — require a separately approved destroy permit before being destroyed or replaced.
- Drift detection: when someone changes resources directly in the cloud, bypassing the platform, a check (manual, scheduled or triggered by the audit log) marks the stack as "drifted"; no further changes until it is handled (adopt, revert, waive or close).
- State kept by the platform: the OpenTofu state file is stored encrypted in the platform database, with a version kept for every write.

## Core concepts {#concepts}

| Term                  | Meaning                                                                                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Template              | A set of OpenTofu configuration files plus variable definitions. Templates ship in versions; a published version is immutable                                                                |
| Stack                 | A batch of cloud resources created from a template version and a set of variable values; the unit of requesting, changing and destroying. A stack may belong to a delivery project           |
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

| Menu                                 | Purpose                                                                                      | Doc                                                         |
| ------------------------------------ | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [Stacks](/provision/stack)           | View all stacks, create new ones (request resources), open details to change, check, destroy | [Stacks and requesting resources](provision-stack.md)       |
| [Changes](/provision/change)         | Three tabs: plans, runs, unadopted state                                                     | [Changes, approvals and destroys](provision-change.md)      |
| [Destroy permits](/provision/permit) | Apply for and approve destroy permits                                                        | [Destroy permits](provision-change.md#permit)               |
| [Templates](/provision/template)     | Maintain templates and versions                                                              | [Templates, cloud accounts and runners](provision-admin.md) |
| [Cloud accounts](/provision/account) | Vendor credentials, global switches, runner overview                                         | [Cloud accounts](provision-admin.md#account)                |
| [Runners](/provision/runner)         | Register nodes, view online status, reset tokens                                             | [Runners](provision-admin.md#runner)                        |

## The life of a change {#flow}

1. Request resources or edit the configuration; this saves a configuration version.
2. Generate a change plan: a runner first verifies the actual state of the cloud with read-only credentials and only computes the change if there is no drift. This step touches no resources.
3. The platform runs rule checks on the plan. Plans hitting a blocking rule cannot execute; adjust and regenerate.
4. Approval. The initiator cannot approve their own plan; plans requiring escalated approval need two agreements, at least one of them via senior approval. A plan that destroys or replaces resources asks for the stack name to be typed before it can be approved.
5. Once approved, the platform dispatches the run: the runner receives the read-write credentials, re-verifies once before executing, then executes strictly against the approved plan file. If anything changed in the cloud during the approval window, the plan is voided and not executed.
6. After the run the stack returns to "in sync". Partially completed runs stop at "partially applied"; generate a new plan to continue. When an apply fails and the platform cannot confirm the state is complete, the stack enters "needs check", see [Status reference](provision-stack.md#status).

A plan expires if not executed within 24 hours; a whole-stack destroy in a production environment has a further 30-minute cooling-off period after approval, during which it can be withdrawn. Both durations are admin-adjustable; see the configuration reference in the ops docs.

## Permissions {#permission}

Each menu has one menu permission, and in-page actions have their own button permissions — all granted in [role management](/system/role). The four built-in job roles already include provisioning permissions: the read-only viewer can see stacks, changes and destroy permits; the developer can also request resources, submit changes, run checks and request destroy permits; the on-call responder can run checks and cancel or stop runs; the operations engineer has every page and button except "elevated plan approval", "elevated permit approval" and "declare data recovery", which an administrator must grant separately.

| Menu            | Button permissions                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Stacks          | "Request resources", "Edit stack", "Delete stack", "Submit change", "Initiate destroy", "Check and sync", "View outputs", "Request state version restore", "Review state version restores" |
| Changes         | "Approve change", "Senior-approve change", "Withdraw own changes", "Withdraw any change", "Cancel queued run", "Abort running task", "Handle unadopted state"                              |
| Destroy permits | "Apply for destroy permit", "Approve destroy permit", "Senior-approve destroy permit", "Revoke destroy permit"                                                                             |
| Templates       | "Create template", "Edit / enable-disable template", "Delete template", "Publish template version"                                                                                         |
| Cloud accounts  | "Create cloud account", "Edit / enable-disable cloud account", "Delete cloud account", "Pause / resume dispatch", "Declare data recovery"                                                  |
| Runners         | "Register runner", "Edit / enable-disable runner", "Delete runner", "Reset runner token"                                                                                                   |

"Request resources" has no menu entry: it is the "Create" button on the Stacks list, shown with the "Request resources" button permission. Keep "Senior-approve change", "Senior-approve destroy permit" and "Declare data recovery" limited to a small group.

Beyond button permissions, stacks have a data scope. When requesting resources or editing a stack, you can attach it to a project in CI/CD (a delivery project below). From then on, who can see or change the stack follows your level in that project:

| Level in the project | Stacks that belong to the project                                                      |
| -------------------- | -------------------------------------------------------------------------------------- |
| View or above        | Can see the stack, along with its plans, runs and outputs                              |
| Develop or above     | Can create stacks in the project and change non-production stacks                      |
| Release or above     | Can change production stacks, the same level as releasing to a production environment  |
| No level             | Cannot see the stack: it is absent from lists, and opening its address gives not found |

Stacks that belong to no project are not restricted this way; anyone with the button permission can view and change them, and super administrators are not limited by the data scope. A delivery project cannot be deleted while stacks belong to it.

## Scope and limitations {#limits}

A few things are not implemented in the current version. Please be aware of them before use:

- Cloud audit logs are only supported for Alibaba Cloud and Tencent Cloud, and have not been verified against real cloud accounts; accounts on other providers rely on scheduled checks to find out-of-band changes.
- If a runner is killed, resources that were already created in the cloud but not yet written to the state are only found (as orphan resources) for accounts with the audit log connected; for other accounts verify them in the cloud console.
- A stack's management tier (standard / strict) affects only two things: strict requires the account's audit log to be connected, and the stack drops to standard automatically when a managed resource is changed outside the platform. It does not change approvals or rule checks.

The current version is therefore recommended for non-production environments only. If you do manage production stacks, use at least a cloud account configured with [temporary credentials](provision-admin.md#temporary-credentials).

## Before you start {#prerequisites}

Provisioning needs the administrator to do three things, in order:

1. Deploy the provisioning engine and register and start at least one runner; see [Runners](provision-admin.md#runner). Without an online node, runs stay in "queued"; when no runner is enabled at all, a hint appears at the top of the Stacks list.
2. Create a cloud account with both the read-only and read-write credentials; see [Cloud accounts](provision-admin.md#account).
3. Create a template and publish at least one version; see [Templates](provision-admin.md#template).

After that, users click "Create" in the [Stacks](/provision/stack) list and create stacks on the [Request resources](/provision/apply) page.
