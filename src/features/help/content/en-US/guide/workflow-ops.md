# Flow monitoring and settings

This page is for workflow admins and for developers integrating with workflows: viewing and intervening in running workflows, maintaining the working calendar, webhook endpoints and access credentials, plus the [Open API](#open-api) and [Webhook calling convention](#webhook-contract) used to integrate external systems. For the concepts see [Workflow overview](workflow-overview.md).

## Workflow Monitor {#monitor}

[Workflow Monitor](/workflow/instance) lists every workflow instance and requires the "Workflow Monitor" permission.

- Search by title; filter by "Business" ("Ticket", "Standalone") and status. "Standalone" shows only workflows attached to no business and excludes "Other Business".
- Click the title or "View" to open the details. For a workflow started by a ticket, the ticket detail opens when you have the "Ticket List" or "All Tickets" page permission; with only "Ticket Statistics" or "Ticket Templates" the workflow detail opens instead.

| Column                   | Notes                                                                                               |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| "Title"                  | The workflow title; for ticket-started workflows, the ticket title                                  |
| "Workflow"               | The workflow name and the version this instance runs, e.g. "Permission request approval · v3"       |
| "Business"               | "Ticket", "Other Business" or "Standalone", see [Workflow instances](workflow-overview.md#instance) |
| "Current Step"           | The steps the workflow is waiting at; several when in parallel                                      |
| "Initiator"              | The user who started it; for external systems, the credential's "Acting user"                       |
| "Status"                 | "In Progress", "Approved", "Rejected", "Withdrawn", "Terminated"                                    |
| "Started At", "Ended At" | Ongoing workflows have no end time                                                                  |

Administrative actions on this page:

| Action                             | Where                            | Action permission      | Precondition                                   |
| ---------------------------------- | -------------------------------- | ---------------------- | ---------------------------------------------- |
| [Terminate a workflow](#terminate) | Bottom of the workflow details   | "Terminate Workflow"   | Workflow "In Progress"                         |
| [Reassign](#reassign)              | After a step in "Currently With" | "Reassign Task"        | Workflow "In Progress", step awaiting approval |
| [Retry, skip, send signal](#wait)  | After a node in "Waiting"        | "Handle waiting nodes" | Workflow "In Progress"                         |
| [Hand over tasks](#handover)       | Above the list                   | "Hand over tasks"      | None                                           |

Without the matching permission the buttons are hidden. Every action is written to the workflow's history.

### Workflow details {#detail}

The detail page contains:

- Top: title, status, plus "Workflow" (name and version), "Initiator", "Started At", "Ended At".
- "Currently With": each step awaiting approval and its assignees. Each assignee is followed by status and origin markers, see the table below. Steps with a time limit show the deadline, and "Overdue" once past it.
- "Waiting": the timers, automatic tasks and signal waits currently pending, see [Handle waiting nodes](#wait).
- "Sub-processes": the sub-processes started by this workflow and their status; click in to view and "← Back" to return. When you are viewing a sub-process, the top has "View the parent workflow".
- "Progress": click "View flowchart" for the full chart, with the steps already taken and the current position marked.
- "History": who did what and when, including automatic actions (timeout handling, timers firing, automatic tasks, sub-processes, skips) and the comments or reasons entered.

Markers after each assignee in "Currently With":

| Marker               | Meaning                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------- |
| No marker            | The to-do is with them, waiting to be handled                                             |
| "Queued"             | The step is "In Order" and their turn has not come yet                                    |
| "Waiting for others" | They added signers before them or delegated the task; it returns once the others are done |
| "added", "delegate"  | They were brought in by add-signers or a delegation                                       |
| "for {name}"         | The to-do belonged to someone else and reached them through a delegation                  |

When the workflow has no step awaiting approval, no waiting node and no sub-process, the matching card is not shown.

If one of the workflow's to-dos is yours and you have the "Ticket List" permission, handling buttons such as "Approve", "Reject" and "Transfer" also appear at the bottom; how to use them is in [Handle a to-do](ticket-submit.md#handle).

When you started the workflow, it is still running and it is not a sub-process, "Withdraw" appears under the same permissions. A withdrawn workflow becomes "Withdrawn" and cannot be restored; a sub-process cannot be withdrawn on its own — withdraw its parent.

### Terminate a workflow {#terminate}

Requires the "Terminate Workflow" permission and applies only to "In Progress" workflows.

1. Click "Terminate Workflow" at the bottom of the workflow details.
2. Fill in the "Reason" and confirm.

The workflow becomes "Terminated" and cannot be recovered: every unhandled to-do is cancelled, running sub-processes terminate with it, and the initiator is notified that the workflow ended. For workflows attached to a ticket, the result is synced to the ticket.

When the terminated flow is a sub-process, its parent ends as "Terminated" with it.

### Reassign {#reassign}

Requires the "Reassign Task" permission. When an assignee is away or the wrong person was chosen, replace a step's assignees:

1. Find the step in "Currently With" and click "Reassign".
2. Choose the "New Assignees"; several are allowed, at most 20.
3. Fill in the "Reason" (required, at most 1000 characters) and confirm; the page says "Reassigned".

After reassignment:

- Everyone on this step who has not yet handled it is taken off and loses the to-do; the results of those who already approved are kept. The new assignees follow the step's "When Several Approvers": with "Any" and "All" they all receive the to-do, with "In Order" one at a time.
- When a new assignee has an active delegation, the to-do goes to their delegate.
- When the step has a time limit, it restarts from the moment of reassignment.
- The history records who reassigned to whom and why.

Only approval steps waiting to be handled can be reassigned; CC cannot. When everyone chosen is unavailable (disabled, say) the reassignment fails. To move everything assigned to one person, use [Hand over tasks](#handover).

### Handle waiting nodes {#wait}

Requires the "Handle waiting nodes" permission and applies only to "In Progress" workflows. Each row under "Waiting" is a pending node; the tag and the text after it tell what it waits for:

| Tag                  | Text                                       | Meaning                                                                                         | Actions                            |
| -------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- | ---------------------------------- |
| "Timer"              | "Until {time}"                             | A delay or wait-until; continues automatically at the time                                      | "Skip"                             |
| "Automatic task"     | "Queued"                                   | Queued, the webhook has not been called yet                                                     | "Skip"                             |
| "Automatic task"     | "{n} attempts so far; next at {time}"      | The call failed, waiting for the automatic retry                                                | "Skip"                             |
| "Waiting for signal" | "Waiting for signal “{name}”"              | Held until an external system or an admin sends the signal                                      | "Send signal"                      |
| "Needs attention"    | "Failed after {n} attempts; retry or skip" | The automatic task's retries are exhausted, or the error is not worth retrying                  | "Retry", "Skip"                    |
| "Needs attention"    | "A system job failed; retry it"            | A system-side action failed, for example the next step resolves no assignee after a timer fires | "Retry"; timers can also be "Skip" |

Rows that have failed also show "Last failure: …" underneath.

- "Retry": available only on "Needs attention" rows. Fix the problem first, then click "Retry"; the page says "Queued for another attempt" and the attempt count restarts.
- "Skip": skips a timer or automatic task and the flow continues past it; a reason is required. Whatever the step was meant to do does not happen — a skipped automatic task does not call the webhook again, and the data it would have returned is never merged into the flow.
- "Send signal": lets a signal-wait step continue. Choose the "Signal" and confirm; the page says "Signal sent". Every step of this workflow waiting for that signal continues; a signal sent this way carries no data.

Sub-process steps are not under "Waiting" and cannot be skipped: open them under "Sub-processes" and handle them, or terminate the sub-process.

In workflows started by tickets, job approvals and other businesses, signal-wait steps can only be released by an admin this way: the external system's open API can only send signals to workflows it started itself, see [Send a signal](#open-api-signal).

The retry rules of automatic tasks are in [Timeout and retries](#webhook-retry).

### Hand over tasks {#handover}

Requires the "Hand over tasks" permission. Moves every unfinished to-do of one person to another in one go — typically on departure or transfer.

1. Click "Hand Over Tasks" in [Workflow Monitor](/workflow/instance).
2. Choose the "From" and "To" people and fill in the "Reason" (at most 1000 characters).
3. Click "Hand over" and confirm.

> [!WARNING]
> The handover takes effect immediately and cannot be undone in one step. Before submitting, make sure "From" and "To" are not swapped.

"From", "To" and the reason are all required, and "To" must differ from "From". Both dropdowns list only users with an available status, so hand over before disabling the account of the person leaving.

Scope and effect:

- Every unfinished to-do of the person leaving, in all "In Progress" workflows, moves to the new person — including ones still queued and ones waiting to return to them after add-signers or a delegation.
- Each to-do moves as it is: the approval order and the add-signer and delegation relations are kept. When the new person is already on the same step, they must handle it once under each identity.
- What the person has already finished is untouched; CC is out of scope.
- Even when the new person has a delegation, handed-over to-dos land directly with them.
- Every affected workflow's history records who handed whose to-dos to whom, and why.

The page reports the result:

| Message                                                                                       | What to do next                                                               |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Only how many to-dos were handed over                                                         | All done                                                                      |
| Says some remain; run it again                                                                | One run handles a limited number of workflows; run again with the same people |
| Says some workflows could not be handed over and their to-dos stay with the original assignee | Open those workflows in Workflow Monitor and use "Reassign"                   |
| Says some workflows could not be handed over and more may not have been reached               | Resolve the failed ones with "Reassign" first, then run the handover again    |

The handover only moves to-dos that already exist. To have newly arriving to-dos go to someone else automatically, the person sets up a delegation in the [Ticket List](/ticket/mine), see [Delegation](ticket-submit.md#delegation).

## Working calendar {#calendar}

Open the "Working Calendar" tab of [Workflow Settings](/workflow/config) (the active tab is kept in the URL; `?tab=` links straight to it). Editing requires the "Edit working calendar" permission.

There is exactly one working calendar for the whole platform. Without the permission it is read-only.

| Setting              | Required | Notes                                                                                                                       |
| -------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------- |
| "Time zone"          | Yes      | Working hours and holidays are interpreted in this time zone                                                                |
| "Working days"       | Yes      | Which days of the week are working days; at least one                                                                       |
| "Working hours"      | Yes      | 1 to 6 segments, in order and non-overlapping, each ending after it starts. An end time of 23:59 means until 24:00 that day |
| "Holidays"           | No       | Days off even when they fall on a working day; at most 400 dates                                                            |
| "Extra working days" | No       | Working days even when they fall on a weekend; at most 400 dates                                                            |

Click "Save" after changing.

Whether a day is a working day is decided in this order: listed under "Extra working days" — yes; otherwise listed under "Holidays" — no; otherwise the weekly working days. A date listed on both sides counts as a working day.

A time limit checked as "Working time only" is computed like this:

| Unit of the limit | How it counts                                                  | Example (Mon-Fri 09:00-18:00)         |
| ----------------- | -------------------------------------------------------------- | ------------------------------------- |
| Minutes, hours    | Consumes working hours only; time outside them does not count  | 2 hours from Fri 17:00 ends Mon 10:00 |
| Days              | Counts working days, landing at the same clock time on the Nth | 1 day from Fri 17:00 ends Mon 17:00   |

Without the check it counts natural time: one day is 24 hours.

The calendar is used by: approver-step time limits and timer-step durations in workflows, ticket SLAs, and the "Working hours only" mode of alert rules.

> [!NOTE]
> A calendar change takes effect within about 30 seconds and only affects limits computed afterwards; to-dos and timers already counting still expire at the times computed before.

## Webhook endpoints {#webhook}

The "Webhook Endpoints" tab maintains the addresses that "Automatic task" steps can call. Creating, editing and deleting requires the "Manage webhook endpoints" permission.

1. Click "New Endpoint".
2. Fill in the form below and save.
3. Use it on an "Automatic task" step in the designer, see [Automatic tasks](workflow-design.md#service).

| Field            | Required | Notes                                                                                                                                                                                 |
| ---------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Name"           | Yes      | At most 64 characters, unique among endpoints. Endpoints are picked by name in the designer                                                                                           |
| "URL"            | Yes      | Must start with `https://`, at most 1024 characters, no credentials embedded, and must not point to a private or local address                                                        |
| "Signing secret" | No       | At most 255 characters. When set, every call carries a signature (header `X-Workflow-Signature`) so the receiver can confirm the request comes from this system; empty means unsigned |
| "Status"         | Yes      | "Enabled" by default. Once disabled, automatic tasks using it fail and wait for an admin                                                                                              |
| "Description"    | No       | At most 255 characters                                                                                                                                                                |

At most 200 endpoints. What the receiver gets and what it must return is in [Webhook calling convention](#webhook-contract).

The list is sorted by name and shows the name, URL, whether a signing secret is set, status and update time. The secret only shows "Set" or "Not set", never its content, and cannot be viewed again after saving.

| Action  | Notes                                                                                                                                                                                                                   |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Edit    | Every field can change; changes apply to subsequent calls immediately, no republish needed. Leave "Signing secret" empty to keep it; check "Remove the signing secret (calls will no longer be signed)" to stop signing |
| Disable | Set "Status" to "Disabled" in Edit. Calls fail outright when a using task is reached — no retry, waiting for an admin — and workflows using it cannot publish new versions                                              |
| Delete  | An endpoint still referenced by a published workflow cannot be deleted. Change the automatic tasks in those workflows and republish first                                                                               |

## Webhook calling convention {#webhook-contract}

This section is for developers of systems that receive webhooks. When the flow reaches an "Automatic task" step, the system sends one request to the endpoint chosen on the step.

### The request {#webhook-request}

The method is POST and the body is JSON. Headers:

| Header                 | Content                                                                                                               |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `Content-Type`         | `application/json`                                                                                                    |
| `X-Workflow-Job-Id`    | The ID of this automatic task. Retries of the same task share it; use it to deduplicate                               |
| `Idempotency-Key`      | Same as `X-Workflow-Job-Id`                                                                                           |
| `X-Workflow-Timestamp` | When the request was sent, Unix seconds                                                                               |
| `X-Workflow-Signature` | The signature, present only when the endpoint has a signing secret, see [Verifying the signature](#webhook-signature) |

Body:

```json
{
  "jobId": "<task ID>",
  "attempt": 1,
  "instanceId": "<workflow instance ID>",
  "definitionKey": "permission_request",
  "definitionName": "权限申请审批",
  "nodeId": "<node ID>",
  "title": "<workflow title>",
  "initiator": "<initiator's user ID>",
  "businessType": "ticket",
  "businessId": "<ticket ID>",
  "variables": {
    "reason": "<value of the form field reason>",
    "priority": 2
  }
}
```

| Field                            | Notes                                                                                                                                                                                                                                  |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `jobId`                          | Same as the `X-Workflow-Job-Id` header                                                                                                                                                                                                 |
| `attempt`                        | Which attempt this is, counting from 1                                                                                                                                                                                                 |
| `instanceId`                     | The workflow instance ID; when the step is inside a sub-process, that sub-process instance's ID                                                                                                                                        |
| `definitionKey` `definitionName` | The workflow key and name                                                                                                                                                                                                              |
| `nodeId`                         | The automatic task step's ID in the flow chart                                                                                                                                                                                         |
| `title`                          | The workflow title; for ticket-started workflows, the ticket title                                                                                                                                                                     |
| `initiator`                      | The initiator's user ID                                                                                                                                                                                                                |
| `businessType` `businessId`      | The business object the workflow belongs to; for tickets, `ticket` and the ticket ID. Workflows without a business omit both fields                                                                                                    |
| `variables`                      | The workflow's current data: form fields keyed by field code, in the format of [Values of each field type](workflow-design.md#field-values); tickets add `priority`. Keys starting with an underscore are system-reserved; ignore them |

### Verifying the signature {#webhook-signature}

When the endpoint has a signing secret, the signature is:

```text
X-Workflow-Signature = "sha256=" + hex( HMAC-SHA256( secret, X-Workflow-Timestamp + "." + raw request body ) )
```

The receiver recomputes it with the same secret, the received timestamp and the raw request body (do not re-serialise), compares it with the header, and processes only on a match. Here is the algorithm on the command line:

```bash
timestamp='<X-Workflow-Timestamp value>'
body='<raw request body>'
secret='<signing secret>'
expected="sha256=$(printf '%s.%s' "$timestamp" "$body" | openssl dgst -sha256 -hmac "$secret" -hex | sed 's/^.* //')"
echo "$expected"
```

Also check that the timestamp is close to the current time and reject stale requests. The system never includes the secret itself in a request.

### The response {#webhook-response}

- A 2xx response means success; the flow continues.
- The body may be empty. When not empty it must be a JSON object of at most 64 KB.
- The `variables` object in the response is merged into the workflow data, same-named keys overwriting; later branch conditions can reference it as `form.key`.

```json
{
  "variables": {
    "quota_ok": true,
    "approved_amount": 5000
  }
}
```

These cases count as failures and are not retried: the body is not a JSON object, exceeds 64 KB, or the merged workflow data would exceed 64 KB.

In ticket-started workflows the response cannot rewrite the ticket's own data: keys sharing a form field code, `priority` and the reserved key `_handler_dept` are dropped; the rest merge as usual. To let an automatic task's result feed later conditions, use a key that does not exist in the form.

### Timeout and retries {#webhook-retry}

| Item                 | Rule                                                                                                                                                                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Timeout              | One call lasts at most 15 seconds, connection setup and reading the response included                                                                                                                                                  |
| Redirects            | Not followed; 3xx counts as failure                                                                                                                                                                                                    |
| Retried failures     | Network errors, timeouts, 5xx, 408, 429                                                                                                                                                                                                |
| Non-retried failures | Other status codes (including 3xx and other 4xx), the URL resolving to a private or local address, the endpoint disabled or deleted                                                                                                    |
| Attempts             | At most 5                                                                                                                                                                                                                              |
| Retry interval       | 30 seconds after the first failure, then doubling: 1 minute, 2 minutes, 4 minutes                                                                                                                                                      |
| Final failure        | The flow stops at the step, is marked "Needs attention" under "Waiting" in the workflow details with the last failure's reason, and the workflow admins are notified; an admin "Retries" or "Skips", see [Handle waiting nodes](#wait) |

Delivery is at-least-once: when the receiver succeeded but the response did not arrive, the same `jobId` comes again. The receiver deduplicates by `X-Workflow-Job-Id` and answers a repeated request with the previous result. A workflow that ended (withdrawn, terminated) before the call is not called.

The failure reason shown in the workflow details is a summary only — status code, timeout or network error — without the address or response content; check them against the receiver's own logs.

## Access credentials {#client}

The "Access Credentials" tab issues tokens to other systems so they can start workflows through the [Open API](#open-api). Creating, editing, resetting and deleting requires the "Manage access credentials" permission.

Before starting: the workflows the external system will start must already exist in [Workflow Design](/workflow/definition). A credential can be created while the workflow is unpublished or disabled, but starts will fail.

1. Click "New Credential".
2. Fill in the form below and save.
3. The dialog shows the token; copy it immediately.

| Field               | Required | Notes                                                                                                                                                                                                             |
| ------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Name"              | Yes      | Usually the name of the connecting system; at most 64 characters, unique among credentials                                                                                                                        |
| "Acting user"       | Yes      | Workflows started by this system use this user as the initiator, which affects rules resolved from the initiator such as manager approvals. The user must be available while the credential is enabled            |
| "Allowed workflows" | Yes      | At least 1, at most 50. The system can start only the selected workflows and can query or change only the instances it started itself. The dropdown lists every workflow, including unpublished and disabled ones |
| "Status"            | Yes      | "Enabled" by default. Disabling revokes the token immediately; started workflows are unaffected                                                                                                                   |
| "Description"       | No       | At most 255 characters                                                                                                                                                                                            |

> [!WARNING]
> The token is shown only once. Copy and store it now; it cannot be viewed again, only reset.

Send the token in a header when calling the open API:

```text
Authorization: Bearer <token>
```

Tokens start with `wfk_`. The "Token" column in the list shows only the first 10 characters to tell them apart; "Last used" tells whether a credential is still in use and refreshes about once a minute. At most 100 credentials.

- Edit: change the name, acting user, allowed workflows, status and description; the token stays.
- "Reset token": after confirming, a dialog shows the new token, also only once. The old token stops working immediately; the connecting system must switch.
- Disable or delete: the token stops working immediately; started workflows are unaffected. A re-enabled disabled credential keeps working with its original token; deletion cannot be undone.
- When the acting user is later disabled or leaves: every call on this credential is refused until you set an available acting user.
- While a credential's "Allowed workflows" includes a workflow, that workflow cannot be disabled or deleted.

## Open API {#open-api}

This section is for integrating developers. With the token of an [access credential](#client), an external system can start workflows, query their status, send signals and withdraw them. None of the four endpoints needs a user sign-in.

### Conventions {#open-api-basics}

- URL prefix: `<platform address>/api/v1/open/workflow/instance`.
- Authentication: the header `Authorization: Bearer <token>`.
- Request and response bodies are JSON; send `Content-Type: application/json`.
- Started workflows use the credential's "Acting user" as the initiator, attach to no business, and show "Business" as "Standalone" in [Workflow Monitor](/workflow/instance).
- A credential can only query and operate the instances it started itself. Any other instance (including ticket-started workflows) is treated as nonexistent.

All four endpoints return the same structure on success:

```json
{
  "instance": {
    "id": "<instance ID>",
    "definitionKey": "permission_request",
    "title": "<title>",
    "status": 1,
    "variables": { "amount": 20000 },
    "startTime": "2026-01-01T02:00:00Z",
    "endTime": null
  }
}
```

| Field       | Notes                                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| `id`        | The instance ID; later queries, signals and withdrawals use it                                              |
| `status`    | 1 In Progress, 2 Approved, 3 Rejected, 4 Withdrawn, 5 Terminated                                            |
| `variables` | The workflow data: what was passed at start plus what was merged mid-flow (signals, automatic-task returns) |
| `startTime` | Start time                                                                                                  |
| `endTime`   | End time; `null` while the workflow is still running                                                        |

### Start a workflow {#open-api-start}

`POST <platform address>/api/v1/open/workflow/instance`

| Field           | Required | Notes                                                                                                                                                        |
| --------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `definitionKey` | Yes      | The workflow key; must be among the credential's "Allowed workflows"                                                                                         |
| `title`         | Yes      | Title, 1-255 characters                                                                                                                                      |
| `variables`     | No       | A JSON object serving as the form data; branch conditions reference it as `form.key`. At most 64 KB serialised; keys starting with an underscore are dropped |
| `requestId`     | No       | Idempotency key, a UUID. Recommended on every start: a network retry reuses the same value, returns the first instance and does not start twice              |

```bash
curl -X POST '<platform address>/api/v1/open/workflow/instance' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{
    "definitionKey": "permission_request",
    "title": "<title>",
    "variables": { "amount": 20000, "type": "purchase" },
    "requestId": "<UUID>"
  }'
```

Form-based assignee rules (such as "User in Form") read the matching key from `variables`; fill in user or department IDs. "Leader of Handler Department" and "Members of Handler Department" find nobody in workflows started this way.

### Query a workflow {#open-api-get}

`GET <platform address>/api/v1/open/workflow/instance/<instance ID>`

```bash
curl '<platform address>/api/v1/open/workflow/instance/<instance ID>' \
  -H 'Authorization: Bearer <token>'
```

The API does not notify you when the workflow ends. Poll this endpoint for `status`, or put an "Automatic task" step at the end of the flow to call your system back.

### Send a signal {#open-api-signal}

`POST <platform address>/api/v1/open/workflow/instance/<instance ID>/signal`

Lets a workflow stopped at a "Wait for a signal" step continue.

| Field       | Required | Notes                                                                                                                                  |
| ----------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `name`      | Yes      | The signal name, matching the "Signal name" configured on the step                                                                     |
| `variables` | No       | A JSON object merged into the workflow data with the signal, same-named keys overwriting; keys starting with an underscore are dropped |

```bash
curl -X POST '<platform address>/api/v1/open/workflow/instance/<instance ID>/signal' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{ "name": "payment.done", "variables": { "paid": true } }'
```

Every step of the instance waiting for this signal continues. When nothing waits for it the API returns `WORKFLOW_SIGNAL_NOT_AWAITED`; the signal is not kept for later, so send it after the flow has actually reached the wait step, retrying a little later if needed.

> [!NOTE]
> Signals can only be sent to instances the credential started itself. Workflows started by tickets, job approvals and other businesses are not included; their signal-wait steps are released by an admin clicking "Send signal" in the workflow details, see [Handle waiting nodes](#wait).

### Withdraw a workflow {#open-api-cancel}

`POST <platform address>/api/v1/open/workflow/instance/<instance ID>/cancel`

| Field     | Required | Notes                           |
| --------- | -------- | ------------------------------- |
| `comment` | No       | A note, at most 1000 characters |

```bash
curl -X POST '<platform address>/api/v1/open/workflow/instance/<instance ID>/cancel' \
  -H 'Authorization: Bearer <token>' \
  -H 'Content-Type: application/json' \
  -d '{ "comment": "<note>" }'
```

Only a still-running workflow can be withdrawn; `status` becomes 4 and cannot be restored. With no note, send `{}` as the body.

### Errors {#open-api-errors}

On error the API returns the matching HTTP status code and a JSON object whose `reason` identifies the error:

```json
{
  "code": 409,
  "reason": "WORKFLOW_SIGNAL_NOT_AWAITED",
  "message": "no node of this instance is waiting for the signal"
}
```

| Status | `reason`                          | Cause and remedy                                                                                                             |
| ------ | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 401    | `WORKFLOW_CLIENT_UNAUTHORIZED`    | No token, a wrong or reset token, or a disabled or deleted credential. These cases are not distinguished                     |
| 403    | `WORKFLOW_CLIENT_FORBIDDEN`       | The workflow is not among the credential's "Allowed workflows", or the acting user is unavailable                            |
| 404    | `WORKFLOW_INSTANCE_NOT_FOUND`     | The instance does not exist or was not started by this credential                                                            |
| 409    | `WORKFLOW_DEFINITION_UNAVAILABLE` | The workflow is unpublished or disabled                                                                                      |
| 409    | `WORKFLOW_NO_ASSIGNEE`            | The first approval step resolves no assignee and is set to "Hold the Flow"; the start did not succeed                        |
| 409    | `WORKFLOW_INSTANCE_NOT_RUNNING`   | The workflow has ended; no more signals or withdrawals                                                                       |
| 409    | `WORKFLOW_SIGNAL_NOT_AWAITED`     | No step is waiting for this signal                                                                                           |
| 409    | `WORKFLOW_BUSINESS_DUPLICATE`     | `requestId` matches a workflow the same acting user started through another path; use another UUID                           |
| 400    | `WORKFLOW_VARIABLES_INVALID`      | The workflow data exceeds 64 KB or contains disallowed characters                                                            |
| 400    | `VALIDATOR`                       | Malformed parameter, for example an invalid `definitionKey`, `requestId`, instance ID or signal name                         |
| 400    | `CODEC`                           | The request body is not valid JSON                                                                                           |
| 429    | `RATELIMIT`                       | Temporarily refused after 20 failed authentications from one source address within a minute; retry later and check the token |

## FAQ {#faq}

### A flow is stuck at a step {#faq-stuck}

Open the workflow details and look at "Currently With" and "Waiting":

- The next step resolves no assignee: an assignee rule finds nobody and "When No One Is Found" is "Hold the Flow", or it hands to the workflow admins but none is available. The flow then waits at the previous step and the assignee's "Approve" fails; when it got here from a timer firing, a timeout auto-approve or a finished sub-process, "Waiting" shows a "Needs attention" row. Make the rules resolve someone first (add the department leader, an on-call shift or workflow admins), then approve again or click "Retry".
- An automatic task shows "Needs attention": the webhook call failed repeatedly. Check whether the endpoint was disabled and whether the URL is reachable, then "Retry".
- Waiting for a signal: the external system has not sent it yet. Once confirmed, release it manually with "Send signal".

### "Terminate" or "Reassign" not visible {#faq-no-button}

Each action needs its own permission — "Terminate Workflow", "Reassign Task" — and both appear only while the workflow is "In Progress". On a ticket detail page the "All Tickets" page permission is also required.

### The open API returns 401 or 403 {#faq-open-auth}

- 401: confirm the header is `Authorization: Bearer <token>`, the token was not reset, and the credential's status is enabled. Repeated failures trigger rate limiting (429); stop, verify the token, then retry.
- 403: the workflow to start is not among the credential's "Allowed workflows", or the credential's acting user is unavailable. Change it under "Access Credentials" in [Workflow Settings](/workflow/config).

For other errors see [Errors](#open-api-errors).

### The webhook receiver got duplicate requests {#faq-webhook-duplicate}

This is expected: the system retries on timeouts and retryable errors, and an admin may "Retry" manually. Requests of the same task share the `X-Workflow-Job-Id` header; the receiver deduplicates by it, see [Timeout and retries](#webhook-retry).

### A working-time limit is computed wrong {#faq-worktime}

Check the "Time zone" and "Working hours" of the "Working Calendar", and whether the day is listed under "Holidays" or "Extra working days".
