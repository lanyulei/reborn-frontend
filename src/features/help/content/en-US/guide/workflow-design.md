# Designing and publishing flows

This page is for workflow admins: create a workflow, configure its steps in the designer, verify it and publish it. For the concepts see [Workflow overview](workflow-overview.md).

## Create a workflow {#create}

The "Create Workflow" permission under "Workflow Design" is required.

1. Open [Workflow Design](/workflow/definition) and click "Create Workflow".
2. Fill in the form below.
3. Click OK. With the "Edit Workflow" permission you enter the designer directly.

| Field         | Required | Notes                                                                                                                                                                                                                              |
| ------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Name"        | Yes      | At most 64 characters                                                                                                                                                                                                              |
| "Key"         | Yes      | 2-64 lowercase letters, digits, underscores or hyphens, starting with a letter; must not start with `builtin_` or duplicate an existing workflow. Business systems start workflows by key, and it cannot be changed after creation |
| "Category"    | No       | Free text, at most 64 characters, only used to recognise it in the list                                                                                                                                                            |
| "Description" | No       | At most 255 characters                                                                                                                                                                                                             |

A new workflow is enabled but not yet published; the canvas holds only the "Initiator" and "End". It becomes usable by a business only after you build the steps in the designer and [publish](#publish).

## The workflow list {#list}

The list is ordered by update time, newest first. Search by name or key, and filter by "Published Version" (published / unpublished) and status. The "Published Version" column shows the current version number, or "Unpublished" when nothing has been published; the icon next to the key copies it.

Actions on each row:

- "Design": enter the designer. Requires the "Edit Workflow" permission.
- "Edit": change the name, category, description and status; the key cannot be changed. Requires the "Edit Workflow" permission.
- "Delete": requires the "Delete Workflow" permission. Workflows tagged "Built-in" do not have this action.

What you change here is the workflow's basic information; it takes effect immediately without republishing. How the steps run is changed in the designer and published.

### Disable and delete {#disable-delete}

| Action  | Effect                                                                                                              | When it is refused                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Disable | Set status to "Disabled" in "Edit". The workflow cannot be started again; running instances are not affected        | Still referenced                                                      |
| Enable  | Set status back to "Enabled"; a published workflow can be started again immediately                                 | None                                                                  |
| Delete  | The workflow disappears from the list and cannot be restored. Finished instances remain visible in Workflow Monitor | Still has running instances; still referenced; is a built-in workflow |

"Referenced" means one of three cases; the error lists who references it (at most 5):

- An enabled ticket template selects it as its approval workflow. Disabled templates do not count.
- A published version of another workflow has a sub-process step pointing to it. One that exists only in a draft does not count.
- It is among the "Allowed workflows" of an access credential.

Remove the references first (disable or rebind the template, edit and republish that workflow, or remove it from the credential), then disable or delete. While instances are still running, wait for them to finish or terminate them in Workflow Monitor before deleting.

## The designer {#designer}

The canvas starts at the "Initiator" and ends at "End". The top left shows the workflow name and the current published version ("Unpublished" if never published); the toolbar on the right has, in order:

| Button             | Purpose                                                                                       | Available                                         |
| ------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| "Compare Versions" | Compare two versions, or one version with the current draft, see [Save and publish](#publish) | After the first publish                           |
| "Simulate"         | Run the flow on the canvas with sample data, see [Simulate](#simulate)                        | Anytime                                           |
| "Flow Settings"    | Set the workflow admins, see [Flow settings](#settings)                                       | Anytime                                           |
| "Save Draft"       | Save the changes on the canvas                                                                | When there are unsaved changes                    |
| "Publish"          | Publish the draft as a new version                                                            | Shown only with the "Publish Workflow" permission |

With unsaved changes the page shows "Unsaved changes" and asks before you leave. After saving, remaining problems are listed above the canvas; click one to jump to the step or branch.

### Canvas operations {#canvas}

| Operation                  | How                                                                                                                                                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Insert a step              | Click "Add step" between two steps and choose the step type                                                                                                                                                                    |
| Configure a step or branch | Click a step or a branch and fill in the panel on the right                                                                                                                                                                    |
| Add a branch               | For conditional and inclusive groups click "Add Condition" above the group, for parallel groups "Add Branch". New conditional and inclusive branches are inserted before "Otherwise"                                           |
| Duplicate                  | "Duplicate" on a step; "Duplicate the whole branch group" on a group                                                                                                                                                           |
| Delete a step              | Click delete on the step. When the step has content configured, you are asked to confirm first                                                                                                                                 |
| Delete a branch            | Click delete on the branch; every step inside is removed with it, confirmed first when there are any. "Otherwise" cannot be deleted; when only one branch remains the group dissolves and its steps merge into the level above |
| Collapse a branch group    | Click "Collapse" to fold a group; the folded group shows the branch and step counts, and prompts to expand when something inside has a problem                                                                                 |

When a step or branch is incomplete, its card shows prompts such as "Set the approvers" or "Set the condition".

Steps are laid out automatically by the canvas and cannot be dragged. A newly inserted group has two branches: conditional and inclusive groups get "Branch 1" and "Otherwise", parallel groups get "Branch 1" and "Branch 2".

### Size limits {#limits}

| Item                                                      | Limit                     |
| --------------------------------------------------------- | ------------------------- |
| Steps per workflow                                        | 200                       |
| Connections per workflow                                  | 400                       |
| Draft size                                                | 256 KB                    |
| Approver / CC rules per step                              | 10                        |
| Members or roles named in one rule                        | 50                        |
| Levels up for "Department Leader"                         | 10                        |
| People or departments taken from a field by one form rule | First 20                  |
| Assignees per task                                        | 100                       |
| Form permission rows per step                             | 300                       |
| Rows of condition settings                                | 10                        |
| Expression length                                         | 1024 characters           |
| Durations (time limits, delays)                           | At most one year in total |
| Length of one value in condition settings                 | 128 characters            |
| Step names, branch names                                  | 32 characters             |
| Sub-process nesting                                       | 5 levels                  |
| Workflow admins                                           | 20                        |
| Tasks produced by one instance in total                   | 500                       |

The step and connection counts are those of the saved flow chart; each fork and join of a branch also counts as a step, so the canvas shows fewer than this number. When the draft size is exceeded the page says "The flow is too large to save", see [The flow is too large to save](#faq-too-large).

The last item is a run-time limit that keeps loops formed by returns and jumps from spinning forever: once an instance has produced 500 tasks, the next step that tries to advance fails.

### Approvers {#task}

| Setting                  | Notes                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Step Name"              | Shown in the progress and history, at most 32 characters                                                                                                |
| "Approvers"              | One or more rules, merged and deduplicated, at most 10. See [Assignee rules](#assignee)                                                                 |
| "When Several Approvers" | "Any" by default, see below                                                                                                                             |
| "When No One Is Found"   | What to do when the rules find nobody; "Hold the Flow" by default, see below                                                                            |
| "On Rejection"           | Leave empty to end the flow as rejected; pick a step to send it back to for rework. Only other approver steps in the same parallel branch can be chosen |
| "Time limit"             | What happens when the task is still pending at the deadline, see [Time limits](#timeout)                                                                |
| "Form permissions"       | What the assignees can do with the form fields when the flow reaches this step, see [Form permissions](#form-permission)                                |

"When Several Approvers" decides what counts as approval when a step has several assignees:

| Mode       | Who receives the to-do              | What counts as approval | When someone rejects                              |
| ---------- | ----------------------------------- | ----------------------- | ------------------------------------------------- |
| "Any"      | All assignees at once               | Any one approval        | The step is rejected                              |
| "All"      | All assignees at once               | Everyone approves       | The step is rejected                              |
| "In Order" | One at a time in order, rest queued | Each one in turn        | The step is rejected and the rest receive nothing |

After the step passes or is rejected, the to-dos not yet handled by the others are cancelled automatically.

"When No One Is Found" has three options:

- "Hold the Flow": the flow does not enter the step and does not pass by itself. The action that would move it there fails: at start the start fails, after the previous step's approval that approval does not take effect.
- "Hand to Workflow Admin": handed to the workflow admins from [Flow settings](#settings).
- "Skip": the step is bypassed and this approval counts as passed.

### Assignee rules {#assignee}

| Rule                                                            | Who handles it                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Specific Users", "Roles"                                       | The chosen users, or every user holding the chosen roles. At most 50 per rule; the role dropdown lists only enabled roles                                                                                                                                                                   |
| "Initiator"                                                     | The initiator                                                                                                                                                                                                                                                                               |
| "System Administrators"                                         | All current super admins; no account, role or department has to be set up first. Included even when the initiator is a super admin                                                                                                                                                          |
| "Department Leader"                                             | The leader of the department a given number of levels up from the initiator's, 1 to 10; level 1 is the initiator's own department. When that level has no leader (or the leader is the initiator), the search continues upward. No one is found when the initiator belongs to no department |
| "Leader of Department", "Members of Department"                 | The leader or members of the chosen departments                                                                                                                                                                                                                                             |
| "Leader of Handler Department", "Members of Handler Department" | The leader or all members of the "Handler Department" configured on the ticket template                                                                                                                                                                                                     |
| "User in Form"                                                  | The people chosen in a user field of the form, excluding the initiator                                                                                                                                                                                                                      |
| "Leader of Form Department", "Members of Form Department"       | The leader or members of the department chosen in a department field of the form                                                                                                                                                                                                            |
| "On-call", "On-call of Form Schedule"                           | The primary and backup on-call at the moment the flow reaches the step, from a chosen schedule (pick the on-call group first, then its schedule) or from the schedule chosen in the form, excluding the initiator                                                                           |

A few general rules:

- Assignees are resolved at the moment the flow reaches the step; later changes to departments, roles or shifts do not affect to-dos already produced.
- Only users with an available status become assignees.
- When assigning by department members you can check "Include sub-departments" and "Exclude initiator". A task takes at most 100 assignees; the rest receive nothing.
- When an assignee has an active delegation, the to-do goes to their delegate, see [Delegation](ticket-submit.md#delegation).

"User in Form", "Leader of Form Department", "Members of Form Department" and "On-call of Form Schedule" need a field code in the "Form field" box after the rule; the matching field types are user, department, department and platform data with source "schedule", see [Field codes and values](#field-code). Multi-select fields contribute only the first 20.

"Leader of Handler Department" and "Members of Handler Department" need no field: the handler department comes from the ticket template's "Handler Department", see [Handling and automation](ticket-admin.md#handler). When the department has no leader the search goes to the parent. When the flow was not started by a ticket, or the template sets no handler department, the two rules find nobody.

With the "On-call" rule, nobody is found when the schedule has a gap, is disabled, or the on-call person happens to be the initiator, so combining it with "Skip" is not recommended. When you pick the "On-call" rule the page switches "When Several Approvers" to "Any" and "When No One Is Found" to "Hand to Workflow Admin"; you can change them afterwards.

Defaults of "When No One Is Found":

| Step     | Default         | Choices                                           |
| -------- | --------------- | ------------------------------------------------- |
| Approver | "Hold the Flow" | "Hold the Flow", "Hand to Workflow Admin", "Skip" |
| CC       | "Skip"          | "Skip", "Hand to Workflow Admin"                  |

### Time limits {#timeout}

Only approver steps can set one. Turn on "Time limit", fill in a duration (minutes, hours or days) and check "Working time only" to count working time alone (how it is counted is in [Working calendar](workflow-ops.md#calendar)). The limit starts when the flow reaches the step. "Remind before due" sends one reminder ahead of the deadline.

"When overdue" decides what happens if the task is still pending at the deadline:

| "When overdue"                     | At the deadline                                                                                                                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Remind the assignees only"        | Reminds whoever has not handled it; the to-do stays where it is                                                                                                        |
| "Approve automatically"            | The step passes as approved and the flow continues. When required form content is still empty the system does not approve on their behalf, it only reminds             |
| "Reject automatically"             | The step is treated as rejected: returned to the step set under "On Rejection" when there is one, otherwise the flow ends as rejected                                  |
| "Hand over to the workflow admins" | Everyone who has not handled it is taken off and the workflow admins take over. When no admin is available at the deadline, the current assignees are reminded instead |

- The defaults when the switch is turned on are 1 day, working time only, "Remind the assignees only".
- The lead time of "Remind before due" uses the same unit as the limit and must be smaller; it cannot be checked when the limit is a single unit.
- The timeout fires only once. "Remind the assignees only" does not remind repeatedly afterwards.
- After an admin reassigns, the limit restarts from that moment.
- For steps with a limit, "Currently With" in the workflow details shows the deadline and "Overdue" once past it; what the system did on timeout is written to the history.

### Form permissions {#form-permission}

Form permissions decide what the assignees can do with each field of the business form when the flow reaches the step. Both approver and CC steps can configure them. Click "Add field permission" to add a row; each row is one field and one permission:

| Permission  | When the flow reaches this step                                                                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Read-only" | Visible to the assignee, not editable. Unlisted fields are treated as read-only                                                                                                                      |
| "Editable"  | The assignee can change this field with "Edit form" in the ticket detail                                                                                                                             |
| "Required"  | Same as "Editable", and the assignee cannot approve while the field is empty — it must be filled first. A field hidden by its display condition is not required                                      |
| "Hidden"    | Anyone with a task at this step or CC'd cannot see the field or its value, and attachments inside it cannot be downloaded. The requester and anyone with the "All Tickets" permission are unaffected |

How assignees edit the form is in [Edit the form](ticket-submit.md#edit-form).

How each row picks a field depends on whether a ticket template is bound to the workflow:

- A ticket template already selects this workflow as its approval workflow, and you can open those templates in [Ticket Templates](/ticket/catalog): each row first picks a "Form template", then one of its fields from the dropdown. "All templates" applies to every template; a template-specific row for the same field takes precedence.
- No template is bound yet, or you lack permission to view ticket templates: each row is a single text box for the field code, applying to every template that uses this workflow.

Designing the flow before the templates exist puts you in the second case. Fill in the planned field codes by hand, or publish a first version without form permissions, create and bind the templates, then return to the designer, pick fields from the dropdown and publish again.

A new row defaults to "Editable". A step takes at most 300 rows. Field codes must start with a letter, contain only letters, digits and underscores, be at most 32 characters long and be unique within a template; otherwise the page says "Field codes must start with a letter, contain only letters, digits and underscores, and be unique within a template". A field code that does not exist in the form is not an error; the row simply has no effect.

### CC {#cc}

Set the "Step Name" and the "Recipients"; the rules are the same as for approvers. Recipients only get notified and have nothing to handle. A CC step's "When No One Is Found" can only be "Skip" or "Hand to Workflow Admin", defaulting to "Skip". CC steps can also configure [form permissions](#form-permission), often to hide fields from the recipients.

### Conditional, parallel and inclusive branches {#branch}

- "Conditional": branches are evaluated left to right and the first match takes effect. The last branch, "Otherwise", is the default, entered when no other condition matches; it cannot be deleted.
- "Parallel": all branches run at once; the flow continues only after all finish.
- "Inclusive": every branch whose condition holds is taken; the flow merges and continues once all taken branches finish; when no condition holds the default branch is taken.

Click a branch to edit its "Branch Name" and "Condition". Conditional groups can also set "After This Branch":

| "After This Branch"      | Effect                                                                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Continue after merging" | Default. Returns behind the group and carries on                                                                                                                           |
| "End the flow"           | The flow ends here as approved. Not available when the group sits inside a parallel branch                                                                                 |
| "Jump to: …"             | Jumps to the chosen approver step for rework, typically "send back for changes when the condition fails". Only approver steps in the same parallel branch can be jumped to |

Parallel and inclusive branches must all reach the merge point; they cannot end midway or jump away. A loop formed by jumps must contain at least one approver step, otherwise the problem list says "There is a loop that passes no approval step" and publishing is blocked.

A "Condition" can be written two ways:

- "Builder": fill in "Field", operator and "Value" row by row. "Field" is a text box for the field code (for example `amount`, without `form.`); the page does not offer a field list. With several rows choose "All of" or "Any of"; at most 10 rows.
- "Expression": a hand-written CEL expression that must evaluate to a boolean, referencing form data as `form.field`, at most 1024 characters. Switching from "Builder" carries the built conditions over as a starting point.

```text
form.amount >= 10000 && form.type == 'purchase'
```

Details of the "Builder":

| Item             | Notes                                                                                                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Operator         | equals, not equal, greater than, at least, less than, at most, contains                                                                                                                                                                                  |
| Value type       | The dropdown before the value, "Auto" by default: number-like values as numbers, `true` / `false` as booleans, the rest as text. Set "Text", "Number" or "Boolean" when needed — for example choose "Text" when the field is text and the value is `001` |
| "contains"       | Tests whether the field's text contains the given text; it has no type dropdown. Only suitable for text fields                                                                                                                                           |
| Half-filled rows | A row missing the field or the value is flagged to complete or delete; the whole condition does not apply and the flow cannot be published. To compare with empty text, set the type to "Text"                                                           |

Where to see field codes, what each field type's value looks like, how to test multi-select fields and priority, and a complete example are in [Field codes and values](#field-code).

> [!NOTE]
> When a branch condition fails to evaluate at run time (a referenced field was never filled, a wrong field code, comparing text with a number), it is treated as not met and the history records "Some branch conditions failed to evaluate and were treated as not met". A conditional group may therefore fall into "Otherwise".

### Timer / wait {#timer}

"Wait mode" has three choices:

- "Delay": fill in the "Duration"; "Working time only" can be checked. 1 hour by default.
- "Until a time": fill the field code into "Form field holding the time"; the field must be of type "Date-time". When the value is missing, already past, or the field is a "Date", the flow does not wait and continues directly; the history records "had nothing to wait for".
- "Wait for a signal": fill in the "Signal name" (starting with a letter; 1-64 letters, digits, dots, underscores or hyphens). The flow waits here until an external system or an admin sends a signal with the same name.

Who can send signals:

- An external system can only send to workflows it started itself through the open API, see [Send a signal](workflow-ops.md#open-api-signal).
- Signal-wait steps of workflows started by tickets, job approvals and other businesses can only be released by an admin with the "Handle waiting nodes" permission clicking "Send signal" in the workflow details, see [Handle waiting nodes](workflow-ops.md#wait).

Timer and signal-wait steps are visible under "Waiting" in the workflow details. An admin can "Skip" a timer that has not fired yet; signal-wait steps cannot be skipped and are released with "Send signal". An external system can attach data to a signal, merged into the flow for later conditions.

### Automatic tasks {#service}

Before starting, create the endpoint under "Webhook Endpoints" in [Workflow Settings](/workflow/config) and keep it enabled, see [Webhook endpoints](workflow-ops.md#webhook).

1. Add an "Automatic task" step and fill in the "Step Name".
2. Choose the endpoint to call under "Webhook endpoint".

When the flow arrives, the system sends one POST request to the endpoint with the workflow and form data; the flow continues after a successful response, and the returned data can be merged into the flow for later conditions. The request and response formats, signature, timeout and retries are in [Webhook calling convention](workflow-ops.md#webhook-contract). To run a job when the flow reaches this step, register the job trigger's URL as an endpoint, see [Using it in a workflow](job-manage.md#trigger-workflow).

- Network errors and timeouts are retried automatically, at most 5 attempts. When it still fails, or the endpoint returned an error not worth retrying, the flow stops at this step, is marked "Needs attention" under "Waiting" in the workflow details, and an admin "Retries" or "Skips" it, see [Handle waiting nodes](workflow-ops.md#wait).
- When the chosen endpoint is disabled the panel says "This endpoint is disabled; the flow will fail here"; when deleted, "This endpoint does not exist or was deleted". In both cases the flow cannot be published, and the problem list shows "The webhook endpoint does not exist or is disabled".
- An endpoint disabled only after the flow was published fails outright when reached and waits for an admin; it is not retried.

### Sub-processes {#sub}

Another workflow becomes one step of this one. Add a "Sub-process" step, fill in the "Step Name" and choose the workflow to start under "Sub-process".

On arrival the chosen workflow's current published version is started and waited for: the flow continues when it passes, ends as rejected when it is rejected, and ends as terminated when it is terminated.

- The dropdown lists every workflow except this one, including unpublished and disabled ones. Publishing only checks that the chosen workflow exists; when the flow reaches the step it must be published and enabled, otherwise the action that would move the flow there fails (for example the previous step's approval does not take effect). Publish the sub-process first, then the parent.
- The sub-process inherits the parent's title, initiator, initiator department and form data at that moment. Rules that resolve people from the initiator or the form, and conditions referencing form fields, resolve the same as if written in the parent.
- When the parent is attached to a ticket, the sub-process's to-dos appear in the assignees' ticket to-dos too — they face the same ticket; form permissions on the sub-process step follow that ticket's template.
- A sub-process cannot be withdrawn on its own; withdraw the parent. In the workflow details, "Sub-processes" lets you click into it.
- When the parent ends withdrawn, terminated or rejected, its still-running sub-processes end as terminated with it.
- A sub-process step cannot be skipped. To stop the parent waiting, an admin terminates the sub-process and the parent ends as terminated.
- A workflow cannot use itself as a sub-process, nor can workflows call each other in a cycle; nesting goes at most 5 levels deep.
- While a published version of the parent references a workflow, that workflow cannot be disabled or deleted.

## Field codes and values {#field-code}

Branch conditions, "Until a time", form-based assignee rules and form permissions all reference fields of the business form. In a workflow, fields are referenced by field code, not field name.

### What a field code is and where to find it {#field-code-where}

A field code is the English identifier of a form field: it starts with a letter and consists of letters, digits or underscores. Ticket field codes are in [Ticket Templates](/ticket/catalog): edit a template and read the "Field code" column of the form fields list, see [Form fields](ticket-admin.md#fields).

In the designer these field inputs are text boxes where you type the code by hand; no field list is offered:

- The "Field" of each "Builder" row.
- The "Form field holding the time" of "Until a time".
- The "Form field" of the assignee rules "User in Form", "Leader of Form Department", "Members of Form Department" and "On-call of Form Schedule".

Enter the bare code, for example `amount`, without the `form.` prefix; only a hand-written "Expression" uses `form.amount`. Field codes are case-sensitive; a wrong code produces no page error and is treated as missing at run time: the condition does not hold, the rule finds nobody, the timer does not wait.

"Form permissions" is the exception: when a ticket template is bound to the workflow, fields can be picked from a dropdown, see [Form permissions](#form-permission).

> [!WARNING]
> Changing or deleting a field code in a template does not update the places that reference it in workflows. Before changing one, read [Edit a field referenced by a workflow](ticket-admin.md#field-usage).

### Values of each field type {#field-values}

When a ticket is submitted, the form content and the priority are handed to the workflow together. Each field type's value in the flow:

| Field type                            | Value in the flow                                                                 | How to write the condition                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| "Single-line text", "Multi-line text" | Text                                                                              | Enter text; when the content looks like a number, switch the type before the value from "Auto" to "Text" |
| "Integer", "Decimal"                  | Number                                                                            | Enter a number; greater than and less than work                                                          |
| "Yes / No"                            | Boolean `true` / `false`                                                          | Enter `true` or `false`                                                                                  |
| "Dropdown"                            | The option's stored value (not its label); a list when multi-select               | Enter the stored value; multi-select see below                                                           |
| "Date"                                | Text such as `2026-01-31`                                                         | Compared as text; with one format, greater and less equal before and after                               |
| "Date-time"                           | Text in UTC such as `2026-01-31T08:00:00Z`                                        | Same; "Until a time" accepts only this kind of field                                                     |
| "User", "Department"                  | The user or department ID; a list of IDs when multi-select                        | Usually not used in conditions, but in form-based assignee rules                                         |
| "Platform data"                       | The chosen object's ID; a list of IDs when multi-select                           | Same; fields with source "schedule" serve "On-call of Form Schedule"                                     |
| "Attachment"                          | A list of file IDs                                                                | Not suitable for conditions                                                                              |
| Ticket priority                       | Field code fixed as `priority`, value a number: Low 1, Normal 2, High 3, Urgent 4 | `priority` at least `3` means High and Urgent                                                            |

A few more points:

- Fields the requester left empty do not exist in the flow. Conditions referencing them are treated as not met, and the history records "Some branch conditions failed to evaluate and were treated as not met".
- "contains" tests for a substring in text and only suits text fields. To test whether a multi-select field holds a value, use an expression, see the examples below.
- Besides `form.field`, expressions can use `initiator` (the initiator's user ID) and `initiatorDept` (the ID of the initiator's department).
- Workflows started through the open API have no form; `form` is exactly the `variables` passed at start, see [Open API](workflow-ops.md#open-api).

### Example: branching by amount and type {#field-example}

Suppose the ticket template has two fields: "Amount", field code `amount`, type "Integer"; and "Request type", field code `type`, type "Dropdown", one option's stored value being `purchase`. Purchase requests of 10000 and above should pass one extra approval:

1. Add a "Conditional" group on the canvas and click the first branch.
2. Set "Branch Name" to "Large purchase".
3. Keep "Builder" as the "Condition"; in the first row enter `amount` as the "Field", choose "at least" as the operator and `10000` as the "Value".
4. Click "Add Condition"; in the second row enter `type`, choose "equals" and `purchase`.
5. Choose "All of" above the rows.
6. Add an approver step inside this branch; leave the "Otherwise" branch empty, meaning other requests skip this level.

The same condition as an expression:

```text
form.amount >= 10000 && form.type == 'purchase'
```

Other common forms:

```text
form.priority >= 3
'db' in form.tags
has(form.expire) && form.expire < '2026-07-01'
initiatorDept == '<department ID>'
```

The second line tests whether the multi-select field `tags` holds the stored value `db`; the third uses `has` to confirm the field is filled before comparing. Once configured, run [Simulate](#simulate) with the same sample data to verify which branch is taken.

## Flow settings {#settings}

Click "Flow Settings" and choose up to 20 people under "Workflow Admins". What workflow admins do is in [Workflow admins](workflow-overview.md#admins).

- As soon as any approver step sets "When No One Is Found" to "Hand to Workflow Admin", workflow admins must be set first, otherwise the problem list says "This step is set to “Hand to Workflow Admin”, but the flow has no workflow admins yet" and publishing is blocked.
- At run time, when no admin is available (all disabled, say) the flow is held, the same effect as "Hold the Flow".
- Workflow admins are part of the draft: save and publish for newly started workflows to use them; running workflows keep the admins of the version they started with.

## Simulate {#simulate}

"Simulate" runs the flow currently on the canvas, with no need to save first. It creates no real workflow, sends no notifications and calls no external systems; every user task is treated as approved.

Before starting:

- The canvas must have no unresolved problems (half-configured steps, half-filled conditions, and so on). With problems the result says "Cannot simulate" and shows the first one; clear them as in [Save and publish](#publish).
- Prepare sample data: every field code referenced by conditions and rules needs a value.

Steps:

1. Click "Simulate".
2. Fill a JSON object into "Form data"; keys are field codes and values follow [Values of each field type](#field-values). Leaving it empty means an empty object; an invalid JSON object prompts "Must be a valid JSON object".
3. Optionally pick the "Initiator". Unpicked, you are the initiator, which changes the results of rules such as "Department Leader" and "Initiator".
4. Click "Run" and read "Path taken" and "Assignees by node". Editing the canvas clears the previous result; run again.

```json
{ "amount": 20000, "type": "purchase", "priority": 3 }
```

Notes on sample data:

- Values of "User", "Department" and "Platform data" fields are IDs, not names; multi-select fields take an array of IDs. Rules such as "User in Form" resolve people from these IDs — names find nobody.
- The ticket priority is supplied as `priority`, a number from 1 to 4.
- "Leader of Handler Department" and "Members of Handler Department" read the "Handler Department" from the ticket template; with no ticket in a simulation they find nobody by default. To verify these two rules, add `"_handler_dept": "<department ID>"` to the sample data.
- Fields not supplied count as unfilled; conditions referencing them do not hold.

Reading the result:

| Result                                                     | Meaning                                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| "The flow reaches the end"                                 | With this data, every step on the path has assignees or is allowed to skip                  |
| "The flow will be held: step “…” has no assignee"          | The step resolves to no assignee and is not set to "Skip"; a real run cannot get past it    |
| "The flow did not reach the end (too many steps; stopped)" | The simulation exceeded its step budget, usually a loop formed by "After This Branch" jumps |
| "Cannot simulate"                                          | The flow still has problems, or the request failed; the reason is shown below               |

In "Assignees by node", steps skipped for having no assignee are marked "No assignee; skipped"; timer / wait, automatic task and sub-process steps do not really run and are marked "Handled automatically (assumed to pass in the simulation)", so data an automatic task would have returned does not exist.

> [!NOTE]
> A simulation reflects the organisation and shifts as they are right now: when department leaders, role members or on-call change later, a real run changes with them. For flows using handler-department rules, a held simulation does not mean a real ticket will be held — see the note on `_handler_dept` above.

## Save and publish {#publish}

- "Save Draft": saves whenever there are changes, even with problems remaining. Afterwards the canvas lists the problems to resolve ("{n} issue(s) must be resolved before publishing"), and problem steps are marked.
- "Publish": requires the "Publish Workflow" permission. Unsaved changes are saved first; with problems remaining the page says "The workflow still has issues and cannot be published". After confirming, a new version is created, "Published as vN" appears, newly started workflows follow this version and running instances are not affected.

From creation to use, a workflow passes through these stages:

| Stage           | "Published Version" in the list | Usable by a business                |
| --------------- | ------------------------------- | ----------------------------------- |
| Just created    | "Unpublished"                   | No                                  |
| First published | v1                              | Yes (when status is "Enabled")      |
| Draft edited    | Unchanged                       | Still on the last published version |
| Published again | Version number +1               | Newly started workflows use it      |

Published versions cannot be edited or undone. To return to an earlier arrangement, change the draft back and publish a new version.

Common entries in the problem list:

| Message                                                                                                  | How to resolve                                                                                             |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| "No assignee is configured", "An assignee rule is incomplete"                                            | Add approver or CC rules to the step and fill in the members, roles, departments and fields                |
| "The branch condition is missing", "The branch condition is invalid", "The branch condition is too long" | Complete the branch's condition; the expression must evaluate to a boolean and stay within 1024 characters |
| "The timer is not fully configured"                                                                      | Give the timer / wait step its duration, field code or signal name                                         |
| "No webhook endpoint chosen", "The webhook endpoint does not exist or is disabled"                       | Pick an enabled endpoint on the automatic task step                                                        |
| "No workflow chosen for the sub-process", "The sub-process workflow does not exist"                      | Pick an existing workflow on the sub-process step                                                          |
| "The sub-process calls back into this workflow, forming a loop"                                          | Choose another sub-process, or remove the call into this workflow from that one                            |
| "This step is unreachable: every branch before it jumps away or ends"                                    | Leave at least one "Continue after merging" branch in the preceding group, or delete the step              |
| "No path reaches the end of the flow: every branch jumps away"                                           | Let at least one branch reach "End"                                                                        |
| "Several empty branches in one group; merge or remove them"                                              | Keep at most one branch without steps in a group                                                           |
| "There is a loop that passes no approval step"                                                           | Add an approver step into the loop formed by jumps, or remove the jump                                     |

### Compare versions {#compare}

"Compare Versions" shows the flow charts of two versions side by side; it is available after the first publish.

- Pick a version on each side: a published version (the most recent 100, with publish times) or "Current draft", which includes unsaved changes.
- It opens with the latest version compared against "Current draft".
- The bar above counts steps "added", "removed" and "modified" against the old version, and matching steps are marked on the chart; when everything matches it says "Nodes and branches are identical in both versions".
- When the two versions differ only in workflow admins, it says "The workflow admins differ between the two versions".

## FAQ {#faq}

### The draft was changed by someone else {#faq-conflict}

Someone saved this draft while you were editing. Choose "Load latest (discard mine)" to take their content, or "Overwrite" to replace their changes with yours.

### This workflow cannot be edited visually {#faq-raw}

The workflow was not created with the designer but written through the API. The page shows it read-only; maintain it through the API.

### Failed to load the workflow {#faq-load-failed}

Entering the designer says "Failed to load the workflow: you may lack edit permission, or it was deleted". Click "Retry" to try again, or "Back to list" to confirm the workflow still exists and you have the "Edit Workflow" permission.

### The flow is too large to save {#faq-too-large}

The draft exceeds 256 KB. Reduce the users or form-permission rows configured on single steps, or move part of the flow into sub-processes. Other limits are in [Size limits](#limits).

### The condition clearly holds but the flow took "Otherwise" {#faq-condition}

Check in this order:

1. Open the instance's "History" and look for "Some branch conditions failed to evaluate and were treated as not met". If present, a field the condition references is missing or has the wrong type.
2. Verify the field code in the condition matches the "Field code" column of the template's form fields exactly, including case; in the "Builder" do not include `form.`.
3. Verify the value format: dropdowns compare stored values, Yes / No fields are `true` / `false`, and number fields must not have the type set to "Text". See [Values of each field type](#field-values).
4. When the requester left the field empty the condition does not hold. If the field is not required, test first with `has(form.field)` in an expression.
5. A conditional group takes only the first matching branch left to right; make sure no earlier branch matches first.

After fixing, verify with [Simulate](#simulate) on the same data, then publish a new version. Running workflows do not switch to the new version.

### Wrong people on a step, or "no assignee found" {#faq-no-assignee}

- Form-based rules: confirm the "Form field" holds a field code, the field type matches the rule (user, department, schedule) and the requester actually filled it.
- "User in Form" and "On-call" exclude the initiator; when the only person chosen is the initiator, the result is nobody.
- "Department Leader", "Leader of Department": confirm the department has a leader set in [Departments](/system/dept).
- "Leader of Handler Department", "Members of Handler Department": confirm the ticket template sets a "Handler Department" and that it has a leader or members.
- Users whose status is not available (disabled, for example) do not become assignees.

What happens after nobody is found is decided by "When No One Is Found", see [Approvers](#task).

### A new version changes nothing for running workflows {#faq-version}

This is expected: running workflows finish on the version they started with; only newly started ones use the new version.

### A freshly designed workflow is not selectable {#faq-not-listed}

Confirm the workflow is published and its status is "Enabled".
