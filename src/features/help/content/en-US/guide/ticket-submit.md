# Submitting and handling tickets

This page is for requesters and handlers: how to submit a ticket, how to find the tickets you need to handle in the ticket list, and what you can do on the ticket detail page. For the concepts see [Ticket overview](ticket-overview.md).

## Submit a ticket {#submit}

The "Submit ticket" permission under "Ticket List" is required.

1. Open [Submit Ticket](/ticket/create), or click "Submit Ticket" in the [Ticket List](/ticket/mine).
2. The page lists the available templates grouped by category. Each card is one service with its description (cards without one show "No description"). When there are many templates, use the search box at the top to find one by name.
3. Click a template to open the form page; the top of the page shows the template's description.
4. Fill in the form; each item is described below. Fields marked with a star are required.
5. Click "Submit". On success the ticket number is shown and you go straight to the ticket's detail page.

| Item                              | Description                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Title"                           | Required, at most 255 characters                                                                                                                                |
| "Priority"                        | Required: "Low", "Normal", "High" or "Urgent"; the default is "Normal". Cannot be changed after submission                                                      |
| Fields configured on the template | Decided by the template; they may be grouped. When a field name has a question-mark icon, hover over it to see its help text                                    |
| "Linked resources"                | Only present when the template requires linking resources. Type a name to search and pick resources, at most 20; at least 1 when the template makes it required |

While filling in the form, note:

- Some fields appear only after an earlier field is set to a particular value; leave them out when they do not appear.
- Multi-select user and department fields take at most 50 entries at a time; platform data fields (resources, roles, Kubernetes clusters, on-call schedules, job templates) at most 20.
- Attachments are at most 5 MB per file; a field allowing multiple files takes at most 10 files, otherwise only 1. "Submit" is unavailable while an attachment is still uploading — wait for the upload to finish.
- "Linked resources" and resource fields only offer resources you may view, unless the template sets the field's selectable range to all.
- After you have typed something, clicking "Cancel" opens "Discard this ticket?" for confirmation; discarding loses everything filled in and every attachment uploaded.
- Clicking "Submit" several times in a row still creates only one ticket.

Submission is not possible in the situations below; the page explains why and what you have filled in is kept:

| Situation                                                                                      | What to do                                         |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| The template requires linking a resource and you have no resource access                       | "Submit" is greyed out, see [FAQ](#faq-ci-blocked) |
| The template is disabled or deleted while you are filling in                                   | Contact an administrator                           |
| An administrator changed the template while you were filling in, so the form no longer matches | Reload the page and fill it in again               |
| A chosen resource was deleted, or you lost access to it                                        | Remove it and choose again                         |

> [!NOTE]
> When the page says "No services available yet. Ask an administrator to set up ticket templates.", no template is enabled yet.

## Ticket list {#mine}

The [Ticket List](/ticket/mine) is where you handle tickets day to day; the "Ticket List" permission is required. The top of the page has four tabs:

| Tab          | Content                                                    | Columns besides "Title" and "Service"                                                                                                                             |
| ------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "To Do"      | Tickets waiting for you. Click "Handle" to open the detail | "Current step", "Requester", "Arrived at"                                                                                                                         |
| "Done"       | Tickets you have handled                                   | "Current step", "Requester", "My action" (your outcome at the time, e.g. "Approved", "Rejected", "Transferred", "Returned"), "Status", "Arrived at", "Handled at" |
| "CC'd to Me" | Tickets you were CC'd on; for your information only        | "Current step", "Requester", "Status", "Arrived at"                                                                                                               |
| "Submitted"  | Tickets you submitted                                      | "Number", "Priority", "Status", "Satisfaction", "Submitted at"                                                                                                    |

- "Submitted" can be searched by title or number and filtered by "Status"; the other three tabs search by title only.
- Click the title or a link in the action column to open the ticket detail. The active tab is kept in the URL (`?tab=`), so going back, refreshing or sharing the link returns to the same tab.
- In "Submitted" the "Service" column is the template name; in the other three tabs it shows the name of the workflow the ticket follows.
- To-dos you handle as someone's delegate also appear in your "To Do".

### Delegation {#delegation}

While on leave or a business trip, you can hand new to-dos to someone else:

1. Click "Delegation" in the [Ticket List](/ticket/mine).
2. Click "New Delegation", choose the "Delegate" and the "Period", and optionally fill in the "Note".
3. Save.

A period lasts at most one year, its end must be in the future, it must not overlap an existing delegation, and the delegate cannot be yourself. During the period, to-dos newly assigned to you go to the delegate, and you can still view them; to-dos already with you before the delegation are unaffected — transfer them one by one if needed.

"Delegation" lists all your delegations; the "Status" column is "Active", "Upcoming" or "Ended". To end a delegation early, click "Delete" on its row and confirm: afterwards newly arriving to-dos no longer go to the delegate, and to-dos already handed over are unaffected. Each person keeps at most 20 delegations, ended ones included; delete old ones when the limit is reached.

## Ticket detail {#detail}

The top of the detail page shows the title, priority and status, with the summary below:

| Item                               | Description                                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| "Number"                           | Click the icon beside it to copy                                                                                    |
| "Service"                          | "Category / template", as named at submission                                                                       |
| "Requester", "Submitted at"        | Who submitted it and when                                                                                           |
| "Response time", "Resolution time" | The due time and state; "Not set" when there is no target. What the states mean is in [SLA](ticket-overview.md#sla) |
| "Closed at"                        | Present once the ticket has finished                                                                                |
| "Satisfaction"                     | Present after the requester rates it; shows the stars and the comment                                               |

Below the summary the page splits into left and right parts.

The left side holds the ticket's content:

- "Form": what was filled in at submission, uploaded attachments included; click a file name to download it. This block is absent when the template has no fields.
- "Linked resources": the CMDB resources linked to the ticket and their types. With resource access, clicking a name opens the resource detail. Resources chosen in the form's resource fields are listed here too.
- "Comments": see [Comments](#comment).

The right side holds the workflow side:

- "Currently With": which step the ticket sits at and who it waits for. After each handler you see "Queued" or "Waiting for others", and whether they come from added signers, a delegation or handling on someone's behalf; when the step has a time limit, the deadline is shown.
- "Waiting": present only when the workflow is held at a timer, automatic task or signal-wait step.
- "Sub-processes": present only when the workflow has started sub-processes; click in to see their progress and "← Back" to return.
- "Progress": the workflow and version followed, with "History" below it (who did what and when, from submission to the latest). Click "View flowchart" for the full chart; the current step and the path already taken are highlighted.

A workflow can hide some form fields from the handlers or CC'd users of a step. They may therefore see fewer fields than the requester in the form, and attachments inside hidden fields are not shown and cannot be downloaded. The requester and anyone with the "All Tickets" permission always sees every field.

The bottom of the page has "Back" and the actions available to you. Which action buttons you see depends on your role in the ticket; the handling actions below all require the "Ticket List" permission.

### Handle a to-do {#handle}

When a ticket is waiting for you, these buttons appear at the bottom of the page:

| Button        | What it does                                                                                                        | What happens to the ticket                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| "Approve"     | Passes the current step                                                                                             | Moves to the next step; "Completed" if it was the last one      |
| "Reject"      | Rejects the ticket                                                                                                  | The workflow ends as rejected and the ticket becomes "Rejected" |
| "Return"      | Sends the ticket back to an earlier step for rework                                                                 | Still "In progress", back at the chosen step                    |
| "Transfer"    | Hands this to-do to another person, who handles it from then on                                                     | Stays at the current step with the other person as handler      |
| "Delegate"    | Asks another person for an opinion. After they reply agree or disagree, the task comes back to you for the decision | Stays at the current step                                       |
| "Add signers" | Brings more people into the approval, see below                                                                     | Stays at the current step                                       |

There are two ways to add signers:

- Before me: once the added signers have all approved, the task comes back to you to handle.
- After me: you approve now, and your approval takes effect once the added signers have all approved.

When the task was delegated to you by someone else, you see "Reply: agree", "Reply: disagree" and "Transfer" instead, and cannot delegate, add signers or return it. After your reply the task goes back to the delegator.

Every button opens a confirmation dialog; fill it in and click "OK" for the action to take effect. What each action asks for:

| Action      | Required                                                        | Optional  |
| ----------- | --------------------------------------------------------------- | --------- |
| Approve     | —                                                               | "Comment" |
| Reject      | "Reason"                                                        | —         |
| Return      | "Return To", "Reason"                                           | —         |
| Transfer    | "Transfer To": one person                                       | "Comment" |
| Delegate    | "Delegate to": one person                                       | "Comment" |
| Add signers | "Add signers", at most 10 people; "How", "Before me" by default | "Comment" |

"Comment" and "Reason" take at most 1000 characters and are recorded in "History".

When an action fails, the page reloads to the latest state. Usually someone else handled the to-do first, or the workflow has already finished, and the buttons are gone.

When a step has a time limit, "Currently With" shows the deadline; what happens when it is overdue (a reminder, auto-approve, and so on) is decided by the workflow, see [Time limits](workflow-design.md#timeout).

### Edit the form {#edit-form}

A workflow can let the handlers of a step supplement or edit some form fields. When it is your turn and the step has editable fields, "Edit form" appears at the top right of the "Form":

1. Click "Edit form"; only the fields you may edit are listed.
2. Click "Save" when done, or "Cancel" to discard the changes. "Save" is unavailable while an attachment is still uploading.

After saving:

- The changes are recorded in "History".
- The new values are synced to the workflow; later branch conditions and approver rules are judged against them.
- Resources newly chosen in resource fields are added to "Linked resources"; replaced ones are not removed from it.

Restrictions while editing:

- A field that is required on the template can be changed but not emptied.
- A field whose display condition is not met cannot be changed. When a change makes a field disappear, its previous value is cleared with it.
- A newly uploaded attachment must be one you uploaded yourself just now; an attachment you remove is invalidated immediately.

When the page says "Fill in before approving: …", those fields are required at this step; fill them in through "Edit form" before approving.

### Withdraw {#withdraw}

While a ticket you submitted is still "In progress", the page has a "Withdraw" button; it can be withdrawn at any step:

1. Click "Withdraw".
2. Optionally fill in the "Comment" and click "OK".

The ticket becomes "Withdrawn", the workflow ends, and the to-do disappears from the handlers' lists.

The button is missing because the ticket has finished, you are not the requester, or you lack the "Ticket List" permission.

> [!WARNING]
> A withdrawn ticket cannot be resumed; submit a new one if needed.

### Comments {#comment}

"Comments" is for adding details and sharing progress; it does not interfere with the approval actions, and comments can continue after the ticket finishes:

- Write in the input box and click "Post". The newest comment is on top.
- Click "Reply" under a comment to reply to it; replies nest one level only.
- A posted comment cannot be edited or deleted.
- At most 30 comments per minute per person (across all tickets).
- A comment is at most 2000 characters; a ticket carries at most 500 comments.
- Anyone who can view the ticket can comment, including those with only the "All Tickets" permission.

Comments starting with "【系统】" are written by the system to report the outcome of the automatic action after approval. They appear under the requester's name and do not count towards the limits above.

### Rate the service {#rate}

After a ticket you submitted becomes "Completed" or "Rejected", "This ticket is closed — please rate the service" appears below the summary on the detail page:

1. Choose the stars, 1-5; required.
2. Optionally write a short review, at most 500 characters.
3. Click "Submit rating".

Each ticket can be rated once and the rating cannot be changed after submission. Withdrawn and terminated tickets cannot be rated.

In the "Submitted" tab, unrated tickets show "Rate" in the "Satisfaction" column; click it to go straight to the detail.

### Automatic actions after approval {#auto-action}

Some templates configure an action the system runs automatically after approval (for example binding roles, or retiring the resources chosen in the form or moving them to active). When such a ticket becomes "Completed", the result is reported below the summary on the detail page:

| Message                                                                                  | Meaning                                                                                                                |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| "Approved; the system is carrying out the follow-up"                                     | Still running; refresh in a moment                                                                                     |
| "The follow-up was completed automatically"                                              | Done; a "【系统】" comment in "Comments" says what was done                                                            |
| "Approved, but the follow-up was not completed automatically. Please handle it manually" | It failed and the reason is under the message. The system notifies you; contact an administrator to handle it manually |

One case shows no message above: the ticket becomes "Completed" but nobody other than the requester actually approved (an approval step was skipped automatically because it had no assignee, or the sole approver was the requester). The automatic action does not run; a note starting with "【系统】" appears in "Comments", and an administrator has to handle it manually as well.

## FAQ {#faq}

### Opening a ticket says it failed to load {#faq-load-failed}

"Failed to load the ticket. It may not exist or you may not have access." means the ticket no longer exists, or you have nothing to do with it and no permission to view all tickets. Who can see a ticket is in [Who can see a ticket](ticket-overview.md#access).

### A template will not open {#faq-template-failed}

"Failed to load the template. It may be disabled or no longer exist." means an administrator disabled or deleted it. Click "Back" to return to [Submit Ticket](/ticket/create) and choose again.

### It says I have no resource access and cannot submit {#faq-ci-blocked}

The template requires linking a resource and you have no access to resources, so it cannot be submitted. Ask an administrator for resource access.

### Who has the ticket I submitted {#faq-where}

Open the ticket under "Submitted" in the [Ticket List](/ticket/mine); "Currently With" shows which step it sits at and who it waits for. When there is no "Currently With" but there is "Waiting", the workflow is held at a timer, automatic task or signal-wait step and needs no person.

### I am the handler but see no action buttons {#faq-no-button}

Check in order:

- Is the ticket still "In progress", and does your name in "Currently With" carry "Queued" or "Waiting for others"? Before your turn in a sequential approval, or while waiting for others after adding signers or delegating, there are no buttons.
- Do you have the "Ticket List" permission? With only "All Tickets" you can view and comment.
- Did someone else handle it first (with countersigning, one person handling is enough)? Reload the page and check the latest "History".

### A ticket in "To Do" shows fewer form fields than the requester sees {#faq-hidden-fields}

The workflow hides some fields from you at this step, see [Ticket detail](#detail). If you need to see them, ask the workflow's designer to adjust the step's form permissions, see [Form permissions](workflow-design.md#form-permission).
