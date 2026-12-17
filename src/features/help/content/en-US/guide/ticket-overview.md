# Ticket overview

The ticket system handles service requests of all kinds: the requester fills in a form on a template, and the ticket moves between handlers along the approval workflow bound to the template until it finishes. It sits under "Tickets" in the "Services" group of the top navigation.

This page covers the concepts, how the status changes, which pages and permissions exist, and how tickets relate to other modules. For the actual steps see [Submitting and handling tickets](ticket-submit.md) and [Managing ticket templates](ticket-admin.md).

## Basic concepts {#concepts}

### Categories and templates {#template}

- Template: the definition of one kind of service request. It decides what the requester fills in, which approval workflow the ticket follows, how its number is generated, and whether it has handling deadlines. The "Service" shown in the interface is the template the ticket uses.
- Category: a grouping of templates. When a ticket is submitted, templates are shown grouped by category.

Templates and categories are maintained by administrators in [Ticket Templates](/ticket/catalog), see [Managing ticket templates](ticket-admin.md).

A ticket stores the form, layout, SLA targets and automation configuration of the template at the moment it was submitted. Later edits, disabling or deletion of the template do not affect tickets already submitted.

### Approval workflow {#flow}

Each template is bound to one approval workflow. Workflows are designed and published in [Workflow Design](/workflow/definition) under Workflow, and a submitted ticket follows it: which step it reaches, who handles it and whether it can be returned are all decided by the workflow. "Currently With", "Progress" and "History" in the ticket detail show how this workflow is running.

When a ticket is submitted, the values of the form fields and the priority are handed to the workflow together; its branch conditions and approver rules can reference them, see [Field codes and values](workflow-design.md#field-code).

### Ticket numbers {#number}

Every ticket has a number shaped like `PREFIX-date-sequence`, for example `REQ-20260101-0001`:

- The prefix is configured on the template: 2-8 uppercase letters.
- The date is the day the ticket was submitted.
- The sequence starts from 0001 each day per prefix. When several templates share a prefix, they share the sequence.

Tickets can be searched by number in "Submitted" on the [Ticket List](/ticket/mine) and in [All Tickets](/ticket/all).

### Priority {#priority}

Chosen when submitting, with four levels: "Low", "Normal", "High" and "Urgent"; the default is "Normal". It cannot be changed after submission.

The priority serves two purposes: a template can set different SLA targets per priority, and workflow branch conditions can reference it as `form.priority` with the values 1, 2, 3 and 4.

### Ticket status {#status}

The ticket status follows the workflow; there is no separate way to change it.

| Status        | Meaning                                                     |
| ------------- | ----------------------------------------------------------- |
| "In progress" | The workflow is still running, waiting for a step's handler |
| "Completed"   | The workflow finished as approved                           |
| "Rejected"    | A handler rejected it and the workflow ended                |
| "Withdrawn"   | The requester withdrew the ticket and the workflow ended    |
| "Terminated"  | An administrator terminated the workflow                    |

The status changes like this:

| From          | Because                                                                                | To            |
| ------------- | -------------------------------------------------------------------------------------- | ------------- |
| Submission    | The ticket is submitted and the workflow starts                                        | "In progress" |
| "In progress" | The workflow reaches its end step                                                      | "Completed"   |
| "In progress" | A handler clicks "Reject" and the workflow ends as rejected                            | "Rejected"    |
| "In progress" | The requester clicks "Withdraw"                                                        | "Withdrawn"   |
| "In progress" | Someone with the "Terminate Workflow" permission clicks "Terminate" on the detail page | "Terminated"  |

The four statuses other than "In progress" are final: they never change again and the flow cannot be resumed. Approve, Return, Transfer, Delegate and Add signers only change which step the ticket sits at and who it waits for; the ticket stays "In progress".

> [!NOTE]
> When every approval step in the workflow is skipped automatically (for example the approver is empty and "Skip" is set), the ticket is "Completed" as soon as it is submitted.

### SLA {#sla}

A template can set two targets per priority, both counted from the moment the ticket is submitted:

- "Response time": the deadline for the first action by a handler other than the requester (approve, reject, return, transfer, delegate, add signers, or reply to a delegation).
- "Resolution time": the deadline for the ticket to finish.

The due time is computed from the template as it is when the ticket is submitted. For a ticket with targets, the top of the detail page shows the due time and its current state:

| Shown     | Meaning                                                                     |
| --------- | --------------------------------------------------------------------------- |
| "… left"  | Not yet due and not yet met                                                 |
| "Met"     | Responded or finished before the due time                                   |
| "Overdue" | Not responded or finished by the due time, or responded / finished after it |
| "Not set" | The ticket has no target of this kind                                       |

Withdrawn and terminated tickets do not count towards SLA: the resolution time is neither met nor overdue, and the response time is judged as usual only if someone responded before the withdrawal or termination.

When a ticket is overdue the system sends a notification, see [SLA](ticket-admin.md#sla).

### Satisfaction {#rating}

After a ticket becomes "Completed" or "Rejected", the requester can rate it 1-5 stars and leave a comment on the detail page. Each ticket can be rated once and the rating cannot be changed afterwards; withdrawn and terminated tickets cannot be rated. The score appears in the "Submitted" list and in the ticket detail, and counts towards the ticket statistics.

## The pages {#pages}

| Page                                | Purpose                                                                     | Permission required                 |
| ----------------------------------- | --------------------------------------------------------------------------- | ----------------------------------- |
| [Submit Ticket](/ticket/create)     | Pick a template, fill it in and submit a ticket                             | "Submit ticket" under "Ticket List" |
| [Ticket List](/ticket/mine)         | Work on your to-dos and see tickets you handled, were CC'd on, or submitted | "Ticket List"                       |
| [All Tickets](/ticket/all)          | See everyone's tickets                                                      | "All Tickets"                       |
| [Ticket Stats](/ticket/stats)       | Ticket volume, handling time, SLA attainment, satisfaction                  | "Ticket Stats"                      |
| [Ticket Templates](/ticket/catalog) | Maintain categories and templates                                           | "Ticket Templates"                  |

Pages you have no permission for do not appear in the menu. Clicking "Tickets" opens the first page above that you have permission for (in the order Submit a Ticket, Ticket List, All Tickets, Ticket Stats, Ticket Templates).

The ticket detail page has no menu entry. Open it by clicking a ticket's title in any of the lists, or directly with its link; the "Ticket List" or "All Tickets" permission is required to open it.

## Who can see a ticket {#access}

Meeting any one of the following lets you open the ticket; otherwise you get "Failed to load the ticket. It may not exist or you may not have access.":

- You are the requester.
- You have a handling or CC task in the ticket's workflow (including handling on someone's behalf, being an added signer, or being delegated to; once the task is reassigned away it no longer counts).
- You have the "All Tickets" permission.

Anyone who can open a ticket can view its progress and comments and post comments. One part of the form is the exception: the workflow can hide some fields from the handlers or CC'd users of a given step, see [Ticket detail](ticket-submit.md#detail). The requester and anyone with the "All Tickets" permission always see every field.

## Permissions {#permissions}

Permissions are assigned to roles by administrators in [Roles](/system/role), see [Grant permissions to a role](system-role.md#grant).

| Permission                                   | What it allows                                                                                                                                            |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Ticket List"                                | Open the ticket list and ticket details; handle to-dos (approve, reject, return, transfer, delegate, add signers), edit the form, withdraw, comment, rate |
| "Submit ticket" under "Ticket List"          | Open the Submit Ticket page and submit tickets                                                                                                            |
| "All Tickets"                                | View everyone's tickets with all their form fields, and post comments                                                                                     |
| "Ticket Stats"                               | View the ticket statistics                                                                                                                                |
| "Ticket Templates"                           | View the template list                                                                                                                                    |
| "Manage categories" under "Ticket Templates" | Create, edit and delete categories                                                                                                                        |
| "Manage templates" under "Ticket Templates"  | Create, edit, copy and delete templates                                                                                                                   |

Administrative actions in the ticket detail additionally need button permissions from Workflow beyond "All Tickets": "Terminate Workflow", "Reassign Task" and "Handle waiting nodes", see [All tickets](ticket-admin.md#all).

Someone with only "All Tickets" and no "Ticket List" can only view and comment: even when they happen to be the handler or the requester, they see no handling buttons, no "Edit form" and no rating entry.

## The life of a ticket {#lifecycle}

1. The requester picks a template in [Submit Ticket](/ticket/create), fills in the title, the priority and whatever the template asks for, and submits.
2. The ticket becomes "In progress", reaches the first step of the workflow and appears in "To Do" of that step's handlers.
3. A handler approves, rejects, returns it or passes it to someone else in the ticket detail. After an approval the ticket moves to the next step.
4. When the workflow finishes, the ticket becomes "Completed"; if it is rejected, withdrawn or terminated on the way, it takes the matching final status.
5. When the template configures an automatic action after approval, the system runs it once the ticket is "Completed", see [Handling and automation](ticket-admin.md#handler).
6. The requester rates the service.

The actual steps are in [Submitting and handling tickets](ticket-submit.md).

## How it relates to other modules {#integration}

Tickets depend on these modules:

| Module        | Relation                                                                                                                                                                                                                                                                                                          |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workflow      | How a ticket moves is decided entirely by the workflow; the flowchart, handlers, deadlines and form permissions are all configured on the workflow. See [Design and publish workflows](workflow-design.md)                                                                                                        |
| CMDB          | A template can require linking CMDB resources at submission, and the form can hold resource fields; "Change Resource Status" switches the resources chosen in the form to the given status after approval. See [Linked resources](ticket-admin.md#ci-link) and [Handling and automation](ticket-admin.md#handler) |
| System        | User and department fields and the "Handler Department" come from users and departments; "Bind Roles" binds roles to users after approval                                                                                                                                                                         |
| Notifications | When an SLA is missed or an automatic action fails, the system sends a notification through Notifications. See [Notification overview](notify-overview.md)                                                                                                                                                        |

These modules submit tickets on behalf of users or use tickets for approval:

| Module     | Usage                                                                                                                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monitoring | "Create ticket" on alert events. See [Handling actions](monitor-alert.md#operations)                                                                                                                            |
| Incidents  | "Create ticket" on incidents; an action item turned into a ticket completes automatically when the ticket finishes. See [More actions](incident-handle.md#more), [Action items](incident-handle.md#action-item) |
| Kubernetes | Cluster change approval and self-service permission requests go through tickets. See [Change approval](k8s-governance.md#approval)                                                                              |
| CI/CD      | An environment that needs approval creates an approval ticket at release. See [Environments](cicd-app.md#env)                                                                                                   |
| AI         | An agent can be triggered by a new ticket, and can create tickets and post comments. See [Configure triggers](ai-agent.md#trigger)                                                                              |

When these modules submit on a user's behalf they fill in only the title, the priority and a few text fields, so they place requirements on the template's required fields, see [Templates used by other modules](ticket-admin.md#system-use).

The home dashboard also lists the to-dos waiting for you and the tickets you submitted.

## What to read next {#next}

- Submitting tickets and handling to-dos: [Submitting and handling tickets](ticket-submit.md)
- Configuring templates, viewing all tickets and statistics: [Managing ticket templates](ticket-admin.md)
- A complete example of setting up a kind of service request from scratch: [Tutorial](tutorial-service-request.md)
