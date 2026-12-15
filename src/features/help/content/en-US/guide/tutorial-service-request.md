# Tutorial: launch a ticket service

This tutorial turns one kind of service request into a submittable ticket: design and publish an approval workflow in Workflow first, then create a ticket template bound to it, walk through it once as the requester and once as the handler, and finally look at the statistics. The example is a "Permission request" ticket with a single approval step; replace it with your own scenario.

> [!TIP]
> A set of published approval workflows and ticket templates is built in (tagged "Built-in"). To get going quickly, enable a built-in template directly in [Ticket Templates](/ticket/catalog), see [Enable tickets and workflows](setup.md#ticket); this tutorial builds a set from zero so you understand how workflows and templates work together.

## Who it is for and what you end up with {#goal}

It suits the administrator responsible for ticket services. When you are done you will have:

- A published, enabled approval workflow.
- An enabled ticket template with two form fields and SLA times.
- One ticket that walked through the approval, ended as "Completed" and was rated.

## Before you start {#prerequisites}

- The requester and the handler are both system users with roles bound, see [Bind roles](system-user.md#bind-role). For practice you can play both parts yourself.
- Whoever designs the workflow needs the "Workflow Design" page of Workflow plus the "Create Workflow", "Edit Workflow" and "Publish Workflow" permissions.
- Whoever maintains templates needs the "Ticket Templates" page plus the "Maintain ticket templates" permission; creating categories also needs "Maintain ticket categories".
- The requester needs "Submit Ticket" under "Ticket List"; the handler needs "Ticket List". Viewing the statistics needs the "Ticket Stats" permission.

Permissions are granted in [Roles](/system/role), see [Grant permissions to a role](system-role.md#grant). The permissions each ticket page needs are in [The pages](ticket-overview.md#pages).

## Step 1: create a workflow {#create-flow}

1. Open [Workflow Design](/workflow/definition) in Workflow and click "Create Workflow".
2. Fill the "Name", for example "Permission request approval".
3. Fill the "Key": 2-64 characters of lowercase letters, digits, underscores or hyphens, starting with a letter, for example `permission_request`. The key cannot be changed after creation and must not start with `builtin_`.
4. Fill "Category" and "Description" as needed and submit.

The designer of this workflow opens right after submitting. At this point its "Published Version" column in the [Workflow Design](/workflow/definition) list shows "Unpublished".

## Step 2: design and publish the workflow {#design-flow}

1. After creation you are already in the designer; to come back later, click "Design" on the workflow's row. The canvas already holds the "Initiator" and the "End".
2. Click the plus between them ("Add step") and choose "Approver". The other node choices are "CC", "Conditional Branches", "Parallel Branches", "Inclusive Branches", "Timer / wait", "Automatic task" and "Sub-process".
3. Click the new approval node, and in the "Approver Settings" that opens:
   - Fill the "Step Name", for example "Manager approval".
   - Under "Approvers" click "Add Rule" and pick a rule. The most direct is "Specific Users": search and select the handler; "Roles", "Department Leader" and others also work. Several rules can be added; their results are merged and deduplicated.
   - With more than one approver, pick the "When Several Approvers" mode: "Any" passes on one approval, "All" needs everyone, "In Order" handles them one after another.
   - "When No One Is Found" decides what happens when the rules resolve to nobody: "Skip", "Hand to Workflow Admin" or "Hold the Flow". With "Hand to Workflow Admin", set the "Workflow Admins" under "Flow Settings" in the header, or the workflow cannot be published.
4. Click "Simulate" in the header, then "Run", to walk the current canvas once. Simulation is impossible while the canvas has unresolved issues; fix them as prompted first. It produces no real workflow and sends no notifications. When the result says the flow reaches the end and "Assignees by node" lists the expected people, continue.
5. Click "Save draft". When the page reports remaining issues, resolve them one by one; publishing waits until they are gone.
6. Click "Publish" and confirm. Workflows started afterwards follow this version; running ones are unaffected.

Back in [Workflow Design](/workflow/definition), the workflow's "Published Version" shows the published version number and its status is enabled. A disabled workflow cannot be started and does not appear in the ticket template dropdown.

> [!NOTE]
> The "Condition" of a conditional branch can reference fields of the ticket form. In the "Builder", the "Field" column takes the field code from the template typed by hand (for example `reason`, without the `form.` prefix — the designer has no field dropdown); in the "Expression" it is written `form.<field code>`. To route approval paths by form content, fix the field codes in step 3 first, then return to the designer to configure the branch; the syntax is in [Conditional branches](workflow-design.md#branch).

## Step 3: create a ticket template {#create-template}

1. Open [Ticket Templates](/ticket/catalog). With no suitable category yet, click "New Category" in "Categories", fill the "Category name", "Sort" and "Description" and save, see [Categories](ticket-admin.md#category).
2. Click "New Template" and fill the basics:
   - "Template name": for example "Permission request"; it shows on the card of the submit page.
   - "Category": the category above.
   - "Workflow": the workflow published in step 2. The dropdown lists only published and enabled workflows.
   - "Number prefix": 2-8 uppercase letters, for example `PERM`; ticket numbers look like `PERM-20260101-0001`.
   - "Status": choose "Enabled".
   - "Description": state clearly what this service accepts, to help requesters pick the right one.
3. Under "Form fields" click "Add Field" and add two fields:

| Field name | Code     | Type            | Required |
| ---------- | -------- | --------------- | -------- |
| Reason     | `reason` | Multi-line text | Yes      |
| Expiry     | `expire` | Date            | No       |

4. Click "Preview form" to see what the requester actually gets.
5. In the "SLA" section check the "Normal" priority and fill the "Response time" and "Resolution time", for example 4 hours and 2 days. This step can be skipped; tickets without times show "Not set".
6. Save.

Every ticket always has a "Title" and a "Priority"; they need no configuration. The remaining options (linked resources, handler department, automatic actions after approval) are in [Manage ticket templates](ticket-admin.md#create).

## Step 4: the requester submits the ticket {#submit}

Sign in as the requester:

1. Open [Submit Ticket](/ticket/create). The page lists the available templates by category; find the "Permission request" card and open it.
2. Fill the "Title", keep "Priority" at "Normal", then fill "Reason" and "Expiry".
3. Click "Submit". On success the ticket number is shown and the ticket detail opens directly.
4. In "Currently With" on the detail, confirm the ticket sits at the "Manager approval" step and the handler it waits for is exactly the one set in the workflow.

You can find it again at any time in the "Submitted" tab of [Ticket List](/ticket/mine). Details in [Submit a ticket](ticket-submit.md#submit).

## Step 5: the handler approves {#approve}

Sign in as the handler:

1. Open [Ticket List](/ticket/mine), find the ticket in the "To Do" tab and click "Handle" to open the detail.
2. Read the "Form". To talk to the requester, leave a note in "Comment"; comments and approval actions do not affect each other.
3. Click "Approve"; the comment is optional. Click "OK" in the confirmation dialog.

The workflow has only this approval step; once approved it finishes and the ticket becomes "Completed". Besides "Approve", the handler can also "Reject", "Return", "Transfer", "Delegate" or "Add signers"; the meanings are in [Handle a to-do](ticket-submit.md#handle).

Back as the requester, open the ticket: the detail shows "This ticket is closed — please rate the service". Pick the stars and click "Submit rating".

## Step 6: check the statistics {#stats}

1. Open [Ticket Stats](/ticket/stats) and choose "Last 7 days" as the range.
2. "Tickets" includes the ticket just created; "Avg. resolution", "Response SLA met", "Resolution SLA met" and "Avg. rating" reflect how it was handled.
3. "Top 10 services" below contains "Permission request".

An administrator can also filter these tickets by "Service" in [All Tickets](/ticket/all) and turn on "Overdue only" to find the ones past their SLA times. How each metric is counted is in [Ticket statistics](ticket-admin.md#stats).

## Verify {#verify}

- The workflow in [Workflow Design](/workflow/definition) shows the published version with status enabled.
- The new template's card is visible in [Submit Ticket](/ticket/create).
- The "History" of the ticket records the start, the approval and the end in order, and its status is "Completed".
- The "Satisfaction" column of the ticket in the "Submitted" tab shows the rating.

## When something goes wrong {#troubleshoot}

| Symptom                                                | Look at                                                                                                  |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| The workflow is missing from the "Workflow" dropdown   | [No workflow in the dropdown](ticket-admin.md#faq-no-flow)                                               |
| The requester cannot see the new template              | [Requesters cannot see a new template](ticket-admin.md#faq-not-listed)                                   |
| The submit page says there are no submittable services | No template is enabled; go back to step 3 and check the template's "Status"                              |
| The ticket is not in the handler's "To Do"             | See which step it sits at and who it waits for in "Currently With", then check the step's approver rules |
| It says I have no resource access and cannot submit    | [Cannot submit](ticket-submit.md#faq-ci-blocked)                                                         |

## Next steps {#next}

- More field types, display conditions and "Platform Data" fields: [Form fields](ticket-admin.md#fields)
- Times per priority, working time only, escalation notifications on overdue: [SLA](ticket-admin.md#sla)
- Binding roles automatically after approval: [Handling and automation](ticket-admin.md#handler)
- What to watch before editing a field referenced by a workflow: [Edit a field referenced by a workflow](ticket-admin.md#field-usage)
- Handing to-dos to someone else while on leave: [Delegation](ticket-submit.md#delegation)
- Terminating workflows and reassigning handlers as an administrator: [All tickets](ticket-admin.md#all)
