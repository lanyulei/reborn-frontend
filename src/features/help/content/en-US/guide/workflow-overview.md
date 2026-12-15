# Workflow overview

Workflow is where approval workflows are designed and managed: who approves, which branch the flow takes under which condition, and what happens on timeout are all defined here. Tickets, job approvals and other businesses follow the workflows published here. It sits under "Workflow" in the "Services" group of the top navigation.

Workflow is the administration side. Personal to-dos are not handled here but in the [Ticket List](/ticket/mine), see [Submitting and handling tickets](ticket-submit.md#handle).

## Basic concepts {#concepts}

### Workflows and versions {#definition}

- Workflow: the definition of one approval route, identified by its "Name" and "Key". Business systems start workflows by key, so the key cannot be changed after creation and must not duplicate an existing workflow.
- Draft: what is being edited in the designer; each workflow has exactly one. Saving the draft does not affect the workflow in use.
- Published version: each publish turns the current draft into a new version (v1, v2, …); once created, a version never changes. Newly started workflows follow the latest published version, while workflows already running finish on the version they were started with.
- Status: "Enabled" or "Disabled". New workflows are enabled by default. A disabled workflow cannot be started again; running instances are not affected.

A workflow must be published and enabled before a business can pick it and start it.

### Built-in workflows {#builtin}

Workflows tagged "Built-in" are provided by the system. They are already published and enabled and can be bound to ticket templates directly. They can be edited and disabled but not deleted. Keys of your own workflows must not start with `builtin_`.

| Name               | Key                          | How it goes                                                                                                                                                                                                              |
| ------------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 「部门负责人审批」 | `builtin_leader_approval`    | The leader of the initiator's department approves; when that level has no leader, the search continues upward                                                                                                            |
| 「两级审批」       | `builtin_two_level_approval` | The initiator's department leader approves, then the leader of the parent department; the second level is skipped when no parent leader is found                                                                         |
| 「审批后办理」     | `builtin_request_handle`     | The initiator's department leader approves, then any member of the "Handler Department" on the ticket template handles it                                                                                                |
| 「处理部门审批」   | `builtin_handler_approval`   | The leader of the "Handler Department" on the ticket template approves                                                                                                                                                   |
| 「处理部门处理」   | `builtin_handler_handle`     | No approval; any member of the "Handler Department" on the ticket template handles it directly                                                                                                                           |
| 「生产变更」       | `builtin_change`             | The initiator's department leader approves, an extra parent leader approves high-risk changes, the handler department leader approves, the initiator implements, and finally a member of the handler department verifies |

Built-in workflows have no workflow admins. When an approver cannot be found the workflow is held instead of passing automatically; the only exceptions are the parent-leader approvals in 「两级审批」 and 「生产变更」, which are skipped when nobody is found. You can open them in the designer to see the exact configuration.

### Workflow instances {#instance}

Every start of a workflow produces an instance — one row in the [Workflow Monitor](/workflow/instance) list. Instance statuses:

| Status        | How it is reached                                                                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "In Progress" | The status after starting; steps are still unfinished                                                                                                                          |
| "Approved"    | The flow reached "End"                                                                                                                                                         |
| "Rejected"    | An approver rejected or a timeout rejected automatically, and the step has no return-on-rejection; or a sub-process was rejected                                               |
| "Withdrawn"   | The initiator withdrew it. A sub-process cannot be withdrawn on its own                                                                                                        |
| "Terminated"  | Terminated by an admin; or its sub-process was terminated and it terminated with it; or the parent had already finished and its still-running sub-processes terminated with it |

Only "In Progress" workflows can be handled, withdrawn, terminated or reassigned. The other four are end states: once reached they cannot be restored or turned into another state, and when a workflow ends its unhandled to-dos are cancelled together.

The "Business" column tells which business the instance belongs to: "Ticket" means it was started by a ticket; "Other Business" means it belongs to another business, such as a job approval or a release approval; "Standalone" means no business at all, for example a workflow started by an external system or a sub-process.

### Nodes {#nodes}

A flow starts at the "Initiator", ends at "End", and is built from these nodes in between:

| Node             | What it does                                                                                   |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| "Approver"       | Human approval; one or more people approve or reject                                           |
| "CC"             | Notification only; nothing to handle                                                           |
| "Conditional"    | Branches are evaluated left to right; the first match is taken                                 |
| "Parallel"       | All branches run at once; the flow continues once all finish                                   |
| "Inclusive"      | Every branch whose condition holds is taken; the flow continues once all taken branches finish |
| "Timer / wait"   | Delay, wait until a time, or wait for an external signal                                       |
| "Automatic task" | Calls a webhook endpoint and continues on success                                              |
| "Sub-process"    | Starts another workflow and waits for it to finish                                             |

How to configure each node is in [Designing and publishing flows](workflow-design.md).

The flow stops and waits at these nodes; all others continue immediately on arrival:

| Where it stops                              | What it waits for                        | If it never comes                                                             |
| ------------------------------------------- | ---------------------------------------- | ----------------------------------------------------------------------------- |
| "Approver"                                  | An assignee approves, rejects or returns | The step's "Time limit" acts when due, or an admin reassigns it               |
| The join of "Parallel" / "Inclusive" groups | All taken branches finish                | Handle the branch that is still pending                                       |
| "Timer / wait"                              | The time arrives, or a signal comes      | An admin "Skips" it or "Sends a signal" in the workflow details               |
| "Automatic task"                            | The webhook call succeeds                | Marked "Needs attention" after retries run out; an admin "Retries" or "Skips" |
| "Sub-process"                               | The sub-process finishes                 | Handle or terminate the sub-process                                           |

These admin actions are in [Workflow Monitor](workflow-ops.md#monitor).

### Workflow data {#variables}

Every instance carries one set of data. Branch conditions, form-based assignee rules and "Until a time" all read from it:

- Sources: the form content and priority at ticket submission; the `variables` passed in when an external system starts the workflow through the open API.
- Mid-flow changes: form edits by assignees at a step (see [Form permissions](workflow-design.md#form-permission)), data brought in by signals and data returned by automatic tasks are merged in, keys with the same name overwriting. A ticket's form fields and priority always follow the ticket; signals and automatic-task returns cannot change them.
- Size: the whole set stays within 64 KB.
- A sub-process starts with the parent's data at that moment, and afterwards each keeps its own; when attached to a ticket, the form fields on both sides always follow the latest content on the ticket.

What value each kind of form field has in the flow is in [Values of each field type](workflow-design.md#field-values).

### Workflow admins {#admins}

Each workflow can name up to 20 "workflow admins". They come into play when:

- A step finds no approver and "When No One Is Found" is set to "Hand to Workflow Admin": they approve.
- An approval is overdue and "When overdue" is set to hand over to the workflow admins: the original assignees are taken off and they approve instead.
- A step such as an automatic task fails and needs a human: they are notified.

Workflow admins are assignees inside the flow, not a permission: administrative actions such as terminating and reassigning still require the matching action permission under "Workflow Monitor". They are maintained in "Flow Settings" of the designer and take effect with the published version, see [Flow settings](workflow-design.md#settings).

### Working calendar {#calendar}

The working calendar defines which time counts as working time; there is exactly one for the whole platform. Time limits checked as "Working time only" in workflows consume only this time; ticket SLAs and the "Working hours only" mode of alert rules also follow it. It is maintained in [Workflow Settings](/workflow/config), see [Working calendar](workflow-ops.md#calendar).

## Menus {#menu}

| Menu                                    | Purpose                                                                        | Doc                                                      |
| --------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------- |
| [Workflow Design](/workflow/definition) | Create workflows, open the designer, publish, disable, delete                  | [Designing and publishing flows](workflow-design.md)     |
| [Workflow Monitor](/workflow/instance)  | See all instances; terminate, reassign, handle waiting nodes, hand over to-dos | [Flow monitoring and settings](workflow-ops.md#monitor)  |
| [Workflow Settings](/workflow/config)   | "Working Calendar", "Webhook Endpoints", "Access Credentials"                  | [Flow monitoring and settings](workflow-ops.md#calendar) |

Opening "Workflow" takes you to the first page you have permission for. "Design" in Workflow Design opens the designer, and clicking a title in Workflow Monitor opens the workflow details; these two pages are not in the menu.

## Permissions {#permissions}

Permissions are granted per page and per in-page action in [Roles](/system/role), see [Roles and permissions](system-role.md#grant).

| Page                | In-page action permissions                                                       |
| ------------------- | -------------------------------------------------------------------------------- |
| "Workflow Design"   | "Create Workflow", "Edit Workflow", "Publish Workflow", "Delete Workflow"        |
| "Workflow Monitor"  | "Terminate Workflow", "Reassign Task", "Handle waiting nodes", "Hand over tasks" |
| "Workflow Settings" | "Edit working calendar", "Manage webhook endpoints", "Manage access credentials" |

With only the page permission and none of the action permissions you can only view. A few more points:

- Entering the designer ("Design"), saving the draft, "Simulate" and "Compare Versions" all use the "Edit Workflow" permission.
- Workflow details: anyone with the "Workflow Monitor" permission can see any workflow; everyone else can only open workflows they take part in (initiator, assignee, CC, and anyone acting for them), and workflows started by tickets additionally follow the ticket's viewing rules.
- "Terminate Workflow", "Reassign", "Retry", "Skip" and "Send signal" inside the workflow details need the "Workflow Monitor" page permission plus the matching action permission.
- The to-do buttons Approve, Reject, Transfer and Withdraw follow the "Ticket List" page permission and have nothing to do with Workflow's own permissions.

## Where workflows are used {#usage}

- Tickets: every ticket template binds one approval workflow; the submitted ticket follows it, and the workflow's end state is synced onto the ticket. See [Prepare the workflow](ticket-admin.md#workflow).
- Job approvals: executions that need approval are started on the approval workflow chosen by the "Global policy" in [Security Policy](/job/policy). See [Global policy](job-manage.md#global-policy).
- Other systems: with the token of an access credential an external system can start the workflows it is allowed to through the open API, and query, withdraw or send signals to them. See [Access credentials](workflow-ops.md#client) and [Open API](workflow-ops.md#open-api).
- Calling external systems: the "Automatic task" node in a flow calls a webhook endpoint; the receiver must handle the request as agreed. See [Webhook calling convention](workflow-ops.md#webhook-contract). A Job Center trigger can serve as the endpoint directly, so a job runs when the flow reaches a step, see [Using it in a workflow](job-manage.md#trigger-workflow).

Conversely, a workflow cannot be disabled or deleted while it is in use by: an enabled ticket template, a sub-process node in another workflow's published version, or an access credential. See [Disable and delete](workflow-design.md#disable-delete).

## Where to start {#start}

1. In [Workflow Settings](/workflow/config), confirm the "Working Calendar" matches your working hours.
2. Create a workflow in [Workflow Design](/workflow/definition) and build its nodes in the designer.
3. Run "Simulate" once and confirm every node can find its assignees. Conditions and rules reference form fields by field code, see [Field codes and values](workflow-design.md#field-code).
4. Publish the workflow and keep it enabled.
5. Pick it where it is used, for example the "Approval workflow" of a ticket template.
