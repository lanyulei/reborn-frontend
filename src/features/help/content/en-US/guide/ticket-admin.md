# Managing ticket templates

This page is for administrators: maintaining categories and templates, configuring the form and the approval workflow, setting SLA, and viewing all tickets and the statistics. For the concepts see [Ticket overview](ticket-overview.md).

## Prepare the approval workflow {#workflow}

A template must be bound to an approval workflow, so have one first:

1. Create a workflow in [Workflow Design](/workflow/definition) under Workflow and finish its design.
2. Publish the workflow and keep it enabled.

The template's "Workflow" dropdown lists only published, enabled workflows. The working calendar behind "Work time" in the SLA is maintained under "Working Calendar" in [Workflow Settings](/workflow/config).

Constraints between templates and workflows:

- A workflow cannot be disabled or deleted while an enabled template still binds it. Rebind or disable the template first.
- After a new version is published, newly submitted tickets follow the new version; tickets already moving still finish on the version from their submission.
- One workflow can be bound by several templates. A step's form permissions can be configured per template, see [Form permissions](workflow-design.md#form-permission).

## Categories {#category}

The "Manage categories" permission under "Ticket Templates" is required.

1. Open [Ticket Templates](/ticket/catalog) and click "Categories". The drawer lists every category with its "Description", "Templates" and "Sort".
2. Click "New Category", fill in the items below and save.

| Field           | Description                                 | Limits                                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------------------- |
| "Category name" | The group heading on the Submit Ticket page | Required, at most 64 characters, must be unique among categories |
| "Sort"          | Smaller values come first                   | An integer from 0 to 9999, default 0                             |
| "Description"   | Shown only in category management           | At most 255 characters                                           |

- Edit: click "Edit" on the row; all three items can be changed.
- Delete: click "Delete" and confirm. A category that still has templates, disabled ones included, cannot be deleted; move the templates elsewhere or delete them first.
- A category tagged "Built-in" can be edited but not deleted.
- A category with no enabled template does not appear on the Submit Ticket page.
- At most 100 categories.

## Templates {#catalog}

[Ticket Templates](/ticket/catalog) lists every template, disabled ones included. The list shows "Template name", "Category", "Workflow" (the workflow key), "Number prefix", "Status", "Sort" and the last update time, and can be filtered by template name, "Category" and "Status".

Creating, editing, copying and deleting requires the "Manage templates" permission under "Ticket Templates"; without it the list is view-only and the action column is hidden.

### Create a template {#create}

1. Click "New Template".
2. Fill in the basic information; each item is described below.
3. Configure what the requester fills in under "Form fields", see [Form fields](#fields).
4. Configure [SLA](#sla), [Linked resources](#ci-link) and [Handling and automation](#handler) as needed.
5. Save.

| Field           | Description                                                                              | Default and limits                                                                   |
| --------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| "Template name" | Shown on the card on the Submit Ticket page                                              | Required, at most 64 characters, must be unique among templates                      |
| "Category"      | The category the template belongs to                                                     | Required                                                                             |
| "Workflow"      | Tickets follow this workflow                                                             | Required; only published, enabled workflows are listed                               |
| "Number prefix" | Ticket numbers look like `REQ-20260101-0001`                                             | Required, 2-8 uppercase letters. Templates sharing a prefix share the daily sequence |
| "Icon"          | Shown on the template card on the Submit Ticket page                                     | A default icon when none is chosen                                                   |
| "Form layout"   | "Single column" puts one field per row, "Two columns" two                                | "Single column" by default                                                           |
| "Status"        | Only an "Enabled" template can be used to submit tickets                                 | "Enabled" by default                                                                 |
| "Sort"          | Within a category, smaller values come first                                             | An integer from 0 to 9999, default 0                                                 |
| "Description"   | Shown in the service list and on the form page to help requesters pick the right service | At most 255 characters                                                               |

To make a template similar to an existing one, click "Copy" on its row: everything (form fields, SLA, status and number prefix included) is prefilled, " (copy)" is appended to the name, and you save after adjusting.

Saves that can be blocked:

| Situation                                                                                                 | What to do                                                                                      |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| The template name duplicates an existing one                                                              | Choose another name                                                                             |
| "Status" is "Enabled" but the bound workflow is unpublished or disabled                                   | Publish and enable the workflow first, or store the template as "Disabled"                      |
| "Status" is "Enabled", the workflow uses a Handler Department rule, but no "Handler Department" is chosen | Choose one in [Handling and automation](#handler)                                               |
| "Status" is "Enabled" and the handler department has no leader or no members                              | Add a leader or members in [Departments](/system/dept), see [Handling and automation](#handler) |
| "Bind Roles" is configured but the role field limits nothing                                              | See [Handling and automation](#handler)                                                         |
| "Change Resource Status" is configured but no resource field or target status is chosen                   | See [Handling and automation](#handler)                                                         |
| A checked SLA priority has no target filled                                                               | Fill in at least one of "Response time" or "Resolution time", or uncheck it                     |
| The template count has reached the limit                                                                  | The limit is 500, disabled ones included. Delete unused templates.                              |

### Edit a template {#edit}

Click "Edit" on the row; every item can be changed, including "Workflow" and "Number prefix".

> [!NOTE]
> Editing a template only affects tickets submitted afterwards. Tickets already submitted keep the form, layout, SLA due times and automation configuration from their submission and do not follow the change.

### Disable and delete {#disable}

- Disable: edit the template and set "Status" to "Disabled". A disabled template can no longer be used for new tickets and disappears from the Submit Ticket page; existing tickets are unaffected. Disabled templates still appear in the "Service" filter of [All Tickets](/ticket/all).
- Delete: click "Delete" on the row and confirm. Tickets already submitted are unaffected.
- A template tagged "Built-in" can be edited, copied and disabled, but not deleted.

> [!WARNING]
> When a template is chosen as the approval template by Kubernetes, CI/CD or another module, disabling or deleting it makes those operations fail because no ticket can be submitted. Switch the module to another template before disabling it, see [Templates used by other modules](#system-use).

## Form fields {#fields}

Every ticket always has "Title" and "Priority"; they need no configuration. When a template has no fields at all, the requester fills in just these two. A template holds at most 50 fields.

The field list shows each field's "Field name", "Field code" and "Field type". After the name its settings are marked in turn: a red star means required, then the group it belongs to, "Conditional" means it has a display condition and "Initial value" means one is set — hover over the last two tags to see the details; "(multiple)" after the type means multiple selections or files are allowed.

### Add a field {#field-add}

1. Click "Add Field" under the template's "Form fields".
2. Fill in "Field name" and "Field code", choose the "Field type", and tick "Required" as needed.
3. Add the other settings for the type and click "OK".

| Item         | Description                                                                                     | Limits                                                                                                                                |
| ------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| "Field name" | The name shown on the form                                                                      | Required, at most 64 characters                                                                                                       |
| "Field code" | The field's English identifier. Workflow branch conditions reference the value as `form.<code>` | Starts with a letter; 1-32 letters, digits or underscores; unique within a template; cannot be `priority` (it is the ticket priority) |
| "Field type" | See below                                                                                       | Required                                                                                                                              |
| "Required"   | Must be filled in at submission. Handlers may change it later but not empty it                  | Not required when the display condition is not met                                                                                    |

Once a field code is settled, avoid changing it, see [Edit a field referenced by a workflow](#field-usage).

The available field types are "Single-line text", "Multi-line text", "Integer", "Decimal", "Yes / No", "Dropdown", "Date & time", "Date", "User", "Department", "Attachment" and "Platform Data". Of these:

- "Dropdown": "Options" must be configured, see [Dropdown options](#field-options).
- "Attachment": a form can have at most 5 attachment fields; files are at most 5 MB each, and with "Allow multiple files" a field takes at most 10 files, otherwise only 1.
- "Platform Data": lets the requester pick from data that already exists on the platform, see [Platform data fields](#field-ref).

Some types have further settings:

| Setting                              | Applies to                                | Description                                                                                                          |
| ------------------------------------ | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| "Allow multiple"                     | Dropdown, User, Department, Platform Data | Users and departments take at most 50 entries at a time, platform data at most 20                                    |
| "Allow multiple files"               | Attachment                                | At most 10 files per field                                                                                           |
| "Content format"                     | Single-line text                          | "Any", "Email", "Phone" or "Link"; validated while filling in                                                        |
| "Max length", "Format check (regex)" | Single-line and multi-line text           | An empty regex skips validation; at most 255 characters; lookarounds and backreferences are not supported            |
| "Minimum", "Maximum", "Unit"         | Integer, Decimal                          | The maximum cannot be smaller than the minimum. The unit is the measure of the value, e.g. GB; at most 16 characters |
| "Decimal places"                     | Decimal                                   | At most 6                                                                                                            |
| "Placeholder"                        | Text, number, Dropdown, date types        | Grey example text shown inside the input, at most 64 characters                                                      |
| "Help text"                          | All                                       | A note for the requester shown in the question-mark icon beside the field name, at most 255 characters               |

Fields of every type can also set:

- "Initial value": a value prefilled when filling in, which the requester may change. Only text, numbers, "Yes / No" and a single-select "Dropdown" can have one, and it must satisfy the field's own length, range and regex limits.
- "Group": adjacent fields with the same group fall under one small heading. Group names are at most 32 characters.
- "Display condition": the field shows only when an earlier field is set to one of the given values; when hidden it is not required and values the requester typed are not kept. Only a single-select "Dropdown" or a "Yes / No" field placed before it can be the condition; the default is "Always shown", and "Is one of" takes at most 20 values.
- "Field width": takes effect only in the two-column layout and makes a field take a "Full row" or a "Half row". Multi-line text takes a full row by default; every other field takes half a row.

Other actions on the field list:

| Action                       | Description                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| "Preview form"               | See what the requester actually sees. Unavailable when there are no fields yet             |
| Drag, "Move up", "Move down" | Reorder the fields. Not while searching fields                                             |
| "Insert a field below"       | Add a new field after a given field                                                        |
| "Edit"                       | Change the field. Changing its code also rewrites the display conditions that depend on it |
| "Copy"                       | Duplicate a field: " (copy)" is appended to the name and a suffix to the code              |
| "Delete"                     | Delete after confirming. Display conditions depending on it are removed as well            |
| Search box                   | Appears with more than 8 fields; find fields by name or code                               |

After reordering or editing options, a field's display condition that no longer holds (its controlling field moved behind it, or a value in the condition no longer exists) is removed automatically, with the notice "Removed the display condition of N field(s) because it no longer holds".

Two helpers for groups:

- Click "Rename group" beside the group name to rename the group for every field in it; leave it empty to remove the grouping.
- When fields of one group are separated by other fields, the form shows the same group heading more than once; the page points it out, and "Bring group fields together" moves them next to each other.

### Dropdown options {#field-options}

A "Dropdown" field adds its options one by one under "Options"; each option has two values:

- "Actual value": the value used for storing, filtering and workflow conditions; unique within a field.
- "Display value": the text shown in the interface; the actual value is shown when left empty.

Each value is 1-64 characters and a field holds at most 50 options. With many options click "Add in bulk" and write one per line, as `actual|display` when a display value is needed; actual values that already exist are skipped and nothing beyond 50 is added.

> [!NOTE]
> Workflow branch conditions compare the actual value. Once settled, avoid changing it — conditions in the workflow that reference the old value stop holding.

### Platform data fields {#field-ref}

After choosing the "Platform Data" type, pick a "Data Source": "Resource", "Role", "Kubernetes Cluster", "On-call Schedule" or "Job Template". If a chosen item is renamed or deleted later, the ticket keeps the name it had.

| Setting                    | Data sources                               | Description                                                                                                                                                                                  |
| -------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Selectable Items"         | Resource, Kubernetes Cluster, Job Template | "Only what the submitter can view" or "All". Resource and Job Template default to the former, Kubernetes Cluster to "All". Role and On-call Schedule have no such setting and are always all |
| "Limit to Resource Models" | Resource                                   | Only resources of these models can be picked, at most 20; unlimited lets the submitter pick any model. Required when all items are selectable                                                |
| "Limit to Roles"           | Role                                       | Only these roles can be picked, at most 50; unlimited allows any enabled role. Required for a template that binds roles after approval                                                       |

For tickets that request access the submitter does not have yet, choose "All": the candidates then show names only.

Resources chosen in a field whose data source is "Resource" are also registered as the ticket's linked resources and shown under "Linked resources" in the detail.

### Edit a field referenced by a workflow {#field-usage}

A workflow step can reference form fields for form permissions, branch conditions, assignee rules or timer steps. When such a field is edited or deleted, the page lists the steps that reference it.

> [!WARNING]
> After a field code is changed or a referenced field is deleted, these settings in the workflow stop working. Check the impact in Workflow Design before the change, and adjust the workflow afterwards.

When deleting a field that other fields' "Display condition" depends on, the confirmation dialog lists them, and their conditions are removed with the deletion.

## SLA {#sla}

Set targets per priority in the template's "SLA" section:

1. Tick the priorities to give targets to; unticked ones have none. Ticking prefills "Resolution time" with 1 day on working time.
2. Fill in "Response time" and "Resolution time"; the unit is minutes, hours or days, hours by default. At least one of the two is required, and the unfilled one shows "None".
3. Tick "Work time" to count working time only; both targets on the row share the setting. Working time follows the working calendar in [Workflow Settings](/workflow/config).
4. Optionally pick people under "Escalation recipients": when a ticket misses its response or resolution time, they are notified along with the current handlers, at most 10 people.

What the two targets mean:

- Response: the first action by a handler other than the requester, including approve, reject, return, transfer, delegate, add signers and replying to a delegation.
- Resolution: the ticket finishing.

When a resolution time is shorter than its response time the page asks you to double-check, but does not block the save. A single target is at least 1 and works out to at most one year.

Targets count from the moment of submission: the due times are computed from the template as it is then, and the escalation list is fixed then too. Later changes to the template's SLA do not affect tickets already submitted.

### Overdue notifications {#sla-notify}

The system checks in-progress tickets periodically and notifies about the ones past their target. Response and resolution each notify once.

| Situation                                                                                                | Recipients                                                      |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Someone is pending on the workflow                                                                       | The current handlers plus the people in "Escalation recipients" |
| The workflow is held at a timer, automatic task or signal-wait step and no escalation recipients are set | The workflow's "Workflow Admins"                                |
| Neither                                                                                                  | No notification                                                 |

The notification goes out through Notifications with the event type `ticket.sla.breached`; which channel and template it uses is configured there, see [Built-in event types](notify-overview.md#event-types).

For withdrawn or terminated tickets the resolution time no longer counts towards SLA — neither met nor overdue; the response time is judged as usual only if someone handled it before the withdrawal or termination.

## Linked resources {#ci-link}

"Link CMDB resources on submit" has three options:

| Option     | Effect at submission                                                                      |
| ---------- | ----------------------------------------------------------------------------------------- |
| "None"     | The default. The form has no "Linked resources" item                                      |
| "Optional" | The form has "Linked resources" and it may be left empty                                  |
| "Required" | At least 1 resource. People without resource access cannot submit this template's tickets |

Requesters can only link resources they may view, at most 20 per ticket. When set to "Optional", people without resource access do not see the "Linked resources" item and can still submit.

## Handling and automation {#handler}

- "Handler Department": the department that always handles this kind of ticket; unset by default. When the workflow uses the "Leader of Handler Department" or "Members of Handler Department" rule, its leader or members handle the work. The requester cannot see or change it.
- "After Approval": the action the system runs automatically once the workflow finishes as approved; "Nothing" by default.

When "Bind Roles" is chosen:

1. First add a "Platform Data" field whose data source is "Role" to the form, and limit its range with "Limit to Roles" — the template cannot be enabled without the limit.
2. Choose that field under "Roles to Bind".
3. Under "Bind To" choose a "User" field from the form; left empty, the roles bind to the requester.

When "Change Resource Status" is chosen (for example a retirement approval or a request to bring a resource into use):

1. First add a "Platform Data" field whose data source is "Resource" to the form, and narrow the selectable models with "Limit to Resource Models" as needed.
2. Choose that field under "Resources to Change".
3. Under "Target Status" choose "Active", "Maintenance" or "Retired"; "Planning" can only be a starting point, never a target.

When the workflow uses a Handler Department rule, enabling the template has two preconditions; the save fails without them:

- A "Handler Department" must be chosen.
- With "Leader of Handler Department", that department or one above it must have a leader; with "Members of Handler Department", the department must have members.

The system runs the automatic action in the background once the ticket becomes "Completed": Bind Roles binds every role chosen in the form to the person in "Bind To", skipping roles they already have; Change Resource Status moves every chosen resource to the target status and leaves ones already there untouched. There is one condition for it to run:

> [!WARNING]
> The automatic action runs only when someone other than the requester has actually clicked "Approve". When an approval step is skipped automatically because it has no assignee, the workflow has no approval step, or the sole approver is the requester, the ticket still becomes "Completed" but the action does not run, and a comment starting with "【系统】" is left on the ticket explaining why. When designing a workflow for such a template, do not choose "Skip" under "When No One Is Found" on approval steps.

Outcomes:

| Outcome | What shows on the ticket                                                                                                                                            | Follow-up                                                                                                                                                                                                                                   |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Success | The detail page shows "The follow-up was completed automatically", and a comment says which roles were bound to whom, or which resources were moved to which status | Nothing                                                                                                                                                                                                                                     |
| Running | The detail page shows "Approved; the system is carrying out the follow-up"                                                                                          | Refresh later; a transient failure is retried automatically at most 5 times                                                                                                                                                                 |
| Failed  | The detail page shows "Approved, but the follow-up was not completed automatically. Please handle it manually" with the reason underneath                           | The system notifies the requester and the handler department's leader; an administrator binds the roles manually in [Users](/system/user), or changes the status manually in the resource detail via [Change status](cmdb-ci.md#transition) |
| Not run | No message, only a "【系统】" comment                                                                                                                               | As above — handle it manually                                                                                                                                                                                                               |

Before running, the system checks once more:

- Bind Roles: it fails outright, without a retry, when a role was disabled or deleted while the ticket was moving, or the template's role field limited nothing at submission.
- Change Resource Status: it fails outright, without a retry, when a resource was deleted, its current status does not allow moving to the target (for example "Retired" cannot go back to "Active"), or its model is not among the field's limits; when one of several resources fails, the ones already changed are not rolled back and the ticket detail says why. Retiring also handles related resources by the same rules as a manual retirement, see [Change status](cmdb-ci.md#transition). The resource's change history shows the source as `ticket:<ticket number>`.

The failure notification uses the event type `ticket.action.failed`, see [Built-in event types](notify-overview.md#event-types).

"【系统】" comments appear under the requester's name.

## Templates used by other modules {#system-use}

Monitoring, Incidents, Kubernetes and CI/CD can submit tickets on a user's behalf. They fill in only the title, the priority and a few text fields, so they place requirements on the template; when these are not met their operations fail:

| Module                                               | Requirement on the template                                                                                                                                                                                              |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Monitoring "Create ticket"                           | Fills no form fields, so the template must have no required fields. See [Handling actions](monitor-alert.md#operations)                                                                                                  |
| Incidents "Create ticket"                            | Fills one description field only, so it must be the template's only required field. When the template requires linking resources, the incident must have affected resources. See [More actions](incident-handle.md#more) |
| Kubernetes change approval and self-service requests | The template is enabled, linked resources are not "Required", and required fields are text only with field codes inside the agreed range. See [Enable approval for a cluster](k8s-governance.md#approval-enable)         |
| CI/CD release approval                               | The same, with a different agreed set of field codes. See [Environments](cicd-app.md#env)                                                                                                                                |

The description-field convention: Incidents fills its description into the first text field whose code is `description`, `desc`, `content`, `detail`, `details`, `remark`, `summary` or `reason` (case-insensitive); with no such field it fills nothing.

Overlong text filled in on a user's behalf is truncated with an ellipsis appended: single-line text at 255 characters, multi-line at 4000, or the field's smaller "Max length" when one is set.

## All tickets {#all}

[All Tickets](/ticket/all) lists the tickets submitted by everyone; the "All Tickets" permission is required.

- The list shows "Number", "Title", "Service", "Priority", "Status", "SLA", "Requester", "Submitted at" and "Closed at", newest first by submission.
- Search by title or number, filter by "Service", "Priority" or "Status". The "Service" options are grouped by category and include disabled templates but not deleted ones.
- Turn on "Overdue only" to see only tickets past an SLA target: either response or resolution counts; in-progress tickets are judged against the current time; withdrawn and terminated tickets never count as overdue.
- The "SLA" column shows "On track" or "Overdue"; tickets without targets show "—".
- Click a title or "View" to open the detail. Anyone with this permission sees every form field of any ticket and can comment.

### Administrative actions {#all-manage}

On the detail page administrators can additionally do the following to in-progress tickets, each needing one more button permission from Workflow:

| Action                         | Where                             | Permission required    | Description                                                                                                                                 |
| ------------------------------ | --------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| "Terminate"                    | Bottom of the page                | "Terminate Workflow"   | Force-finishes the ticket; a "Reason" is required. The ticket becomes "Terminated" and cannot be resumed                                    |
| "Reassign"                     | Beside a step in "Currently With" | "Reassign Task"        | Replaces the people who have not yet handled the step; choose the "New Assignees" (at most 20) and fill in the "Reason". The clock restarts |
| "Retry", "Skip", "Send signal" | Beside a node in "Waiting"        | "Handle waiting nodes" | Lets a flow held at an automatic task, timer or signal-wait step continue                                                                   |

The details are in [Terminate a workflow](workflow-ops.md#terminate), [Reassign](workflow-ops.md#reassign) and [Handle waiting nodes](workflow-ops.md#wait).

Someone with only "All Tickets" and no "Ticket List" can only view and comment — no approving, rejecting, withdrawing, form editing or rating, even when they happen to be the handler or the requester.

## Ticket statistics {#stats}

[Ticket Stats](/ticket/stats) requires the "Ticket Stats" permission. Choose the range at the top of the page: the last 7, 30 (default) or 90 days. The range follows the calendar days of your browser's time zone and includes today; except for "In progress", everything counts tickets submitted in the period. The numbers lag at most 30 seconds.

| Metric                                   | Description                                                                                                                                                                                                          |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Tickets"                                | Tickets submitted in the range                                                                                                                                                                                       |
| "In progress"                            | Tickets still in progress right now, regardless of when they were submitted                                                                                                                                          |
| "Avg. resolution"                        | Average time from submission to finish of "Completed" tickets, excluding rejected, withdrawn and terminated ones                                                                                                     |
| "Response SLA met", "Resolution SLA met" | The share of tickets with a result (met or overdue) that met it. In-progress tickets not yet overdue are excluded, and withdrawn or terminated tickets are excluded from resolution SLA; "—" when there is no result |
| "Avg. rating"                            | The average of requester scores with one decimal; the heading's brackets show the number of ratings                                                                                                                  |

The charts below:

| Chart             | Description                                                                             |
| ----------------- | --------------------------------------------------------------------------------------- |
| "Daily trend"     | Tickets "Submitted" and "Closed" each day; closed counts on the day the ticket finished |
| "By status"       | What status the tickets submitted in the range are in now                               |
| "By priority"     | Counts per priority of tickets submitted in the range                                   |
| "Top 10 services" | The 10 services with the most tickets, counted by template name at submission           |

## Limits at a glance {#limits}

| Item                                      | Limit                                                          |
| ----------------------------------------- | -------------------------------------------------------------- |
| Categories                                | 100                                                            |
| Templates                                 | 500, disabled ones included                                    |
| Fields per template                       | 50, of which at most 5 attachment fields                       |
| Options per dropdown field                | 50, each value 1-64 characters                                 |
| Values per display condition              | 20                                                             |
| Multi-selected users or departments       | 50 at a time                                                   |
| Multi-selected platform data              | 20 at a time                                                   |
| Limit to Resource Models / Limit to Roles | 20 models / 50 roles                                           |
| Attachments                               | 5 MB per file, 10 files per multi-file field                   |
| Resources linked to a ticket              | 20                                                             |
| SLA targets                               | At most one year in total                                      |
| Escalation recipients                     | 10 people                                                      |
| Form content of a ticket                  | About 32 KB for all field values together                      |
| Comments                                  | 2000 characters each, 500 per ticket, 30 per minute per person |

## FAQ {#faq}

### No workflow in the dropdown {#faq-no-flow}

Only published, enabled workflows are listed. Check in [Workflow Design](/workflow/definition) that the workflow is published and enabled.

### Requesters cannot see a new template {#faq-not-listed}

Check that the template's "Status" is "Enabled" and that requesters have the "Submit ticket" permission.

### Saving a template says the workflow needs a handler department {#faq-handler-dept}

A step of the bound workflow uses the "Leader of Handler Department" or "Members of Handler Department" rule, but the template has no "Handler Department", or that department has no leader or members. Complete the setup from [Handling and automation](#handler) and then enable it; store the template as "Disabled" until you can.

### The ticket was approved but the roles were not bound {#faq-bind-role}

Open the ticket and look at the notice at the top of the detail page and at "Comments":

- A comment starting with "【系统】": nobody other than the requester actually approved, so the action did not run, see [Handling and automation](#handler).
- The notice "the follow-up was not completed automatically": it failed, with the reason underneath.

Both need an administrator: bind the roles in [Users](/system/user), or change the status via [Change status](cmdb-ci.md#transition) in the resource detail.

### A category cannot be deleted {#faq-category}

The category still has templates, disabled ones included. Move them to another category or delete them first.

### A workflow cannot be disabled or deleted {#faq-flow-in-use}

An enabled template still binds the workflow. In [Ticket Templates](/ticket/catalog) find the templates whose "Workflow" column is this workflow, rebind or disable them and try again.

### A ticket is overdue but nobody was notified {#faq-sla-silent}

Check in order:

- Did the template already have a target for this priority when the ticket was submitted? Targets are fixed at submission; ones configured later are not backfilled.
- Is anyone pending on the workflow right now, does the template have "Escalation recipients", does the workflow have "Workflow Admins"? With none of the three, no notification is sent.
- Are the route and channel for the `ticket.sla.breached` event in Notifications working? See [Notification overview](notify-overview.md).
