# Incident overview

Incident management gathers a group of related alerts, the people involved, the response actions and the later postmortem into one incident: alerts find the problem, the incident carries it through to completion and leaves a record. It sits under the "Operations" group in the top navigation.

## What you can do {#what}

- Correlate alerts into incidents automatically by rule, or create incidents manually.
- Set the severity, assign an incident commander and responders, and move the status step by step to resolved and closed.
- See the timeline, linked alerts, impact and recent changes on one page.
- Propose response steps from playbooks, run jobs or workflows after approval, and watch how alerts change afterwards.
- Publish public updates and generate anonymously accessible share links.
- Write postmortems, track action items, and measure response efficiency.

## Where the pages are {#pages}

| Menu                                  | Purpose                                                                       | Permission required        |
| ------------------------------------- | ----------------------------------------------------------------------------- | -------------------------- |
| [Incident List](/incident/list)       | View, create and handle incidents; work on candidates                         | Incident List              |
| [Postmortem Board](/incident/review)  | Incidents awaiting a postmortem and all action items                          | Postmortem Board           |
| [Incident Stats](/incident/stats)     | Current overview, trend, response efficiency, distribution                    | Incident Stats             |
| [Incident Settings](/incident/config) | Five tabs: Trigger Rules, Playbooks, Businesses, Sources & Webhooks, Settings | The permission of each tab |

Menu and button permissions are assigned in [Roles](/system/role). Without a menu's permission the menu is hidden; "Incident Settings" shows only the tabs you have permission for.

Open an incident's detail page from the list by clicking its number or title. There are three more entry points, all requiring the "Incident List" menu permission; without it these blocks are hidden:

- "My incidents" on the [Home](/home) page lists the ongoing incidents you take part in.
- The alert detail in [Alerts](/monitor/alert) has an "Incident" block with "Promote to incident" and "Link to incident".
- The resource detail in [Instances](/cmdb/ci) has an "Incidents" tab listing the incidents related to the resource.

### Button permissions {#permissions}

The "Incident List" menu carries six button permissions that decide which kinds of actions you can take. Except for "Create / promote incidents", every action also requires you to be the incident's commander or responder, see [Roles in an incident](#roles).

| Button permission          | Actions it controls                                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Create / promote incidents | "New incident"; "Promote to incident" and "Dismiss" on candidates; "Promote to incident" and "Link to incident" in the alert detail                          |
| Handle incidents           | Move the status, everything in the "More" menu, timeline comments and pinning, linking and unlinking alerts, marking changes, "Regenerate" on the AI summary |
| Remediation proposals      | Submit, approve, reject and cancel proposals; "Restore auto-approve"                                                                                         |
| Publish updates            | "Publish update"                                                                                                                                             |
| Share links                | View the share link list; creating, showing the URL, resetting and revoking additionally require commander or admin                                          |
| Write postmortems          | Save, complete and revise postmortems; create, edit and delete action items and their "Create ticket"                                                        |

The button permissions of each "Incident Settings" tab are in [Incident configuration](incident-config.md).

## Incident severity {#severity}

There are four levels; S1 is the most severe:

| Severity    | Meaning                       |
| ----------- | ----------------------------- |
| S1 Critical | Highest level                 |
| S2 Major    |                               |
| S3 Minor    | Default when created manually |
| S4 Low      | Lowest level                  |

The severity is more than a label. The response deadline, stale reminder, first-update deadline and postmortem deadline of each level, and whether auto-resolve and auto-approving proposals are allowed, are configured per level under "Severity policy" in [Settings](/incident/setting); the defaults are in [Incident configuration](incident-config.md#setting-severity).

Incidents opened by a trigger rule can have a fixed severity or one "derived from alerts": fatal alerts map to S2, critical to S3, the rest to S4. Incidents opened through the open API by a source can only be S2 to S4. The commander can "Change severity" of active and resolved incidents.

## Incident sources {#source}

The "Source" in the overview tells how the incident was opened:

| Source       | How it opens                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Manual       | "New incident"; "Promote to incident" in the alert detail; "Promote to incident" on a candidate                    |
| Trigger rule | Opened automatically after alerts match a trigger rule and reach the threshold; the rule name follows the "Source" |
| Open API     | An external system calls the open API with an access token, see [Open API](incident-config.md#open-api)            |

## Incident status {#status}

| Status     | Meaning                                                 | How it is entered                                                                        |
| ---------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Open       | The incident is open and nobody has taken it yet        | Created manually or opened by a rule                                                     |
| Responding | Someone has responded; handling in progress             | "Respond"                                                                                |
| Mitigated  | The impact has stopped; the root cause is not fixed yet | "Mitigated"                                                                              |
| Resolved   | The problem is fully handled                            | "Resolve", or auto-resolved after all linked alerts recover                              |
| Closed     | The process has ended; no further actions               | "Close", or auto-closed when due after resolution (no postmortem required, or completed) |
| Merged     | Absorbed into another incident; no further actions      | "Merge into another"                                                                     |

Open, Responding and Mitigated together are the active incidents; the "Active" tab of "Incident List" shows only them.

Statuses move like this:

| From                        | Action                                                                             | To         | Who can act                                                             |
| --------------------------- | ---------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------- |
| Open                        | "Respond"                                                                          | Responding | Anyone with the "Handle incidents" permission                           |
| Open, Responding            | "Mitigated", or auto-mitigate configured by the rule                               | Mitigated  | Commander and responders                                                |
| Open, Responding, Mitigated | "Resolve", auto-resolve configured by the rule, or the open API                    | Resolved   | Commander and responders; a source can only resolve incidents it opened |
| Resolved                    | "Reopen", or automatically when an alert with the same correlation key fires again | Responding | Commander                                                               |
| Resolved                    | "Close", or auto-close when due                                                    | Closed     | Commander                                                               |
| Active, Resolved            | "Merge into another"                                                               | Merged     | Commander                                                               |

Statuses do not have to move one by one: an Open or Responding incident can be resolved directly with "Resolve". Closed and Merged are terminal states and cannot return to another status. When each button appears and what limits apply is in [Handling incidents](incident-handle.md#transition).

## Roles in an incident {#roles}

- Commander: one per incident, ultimately responsible for it. Can close, reopen and merge the incident, change the severity, change the commander, approve proposals and manage share links.
- Responders: the people handling it. Can move the status, manage members, link alerts, submit proposals, publish updates and write the postmortem. When the incident has no commander, a responder can also use "Change commander" to assign one.
- Watchers: not part of the response; notified only when the incident publishes an update. Other notifications (opened, status changed, escalation, etc.) are not sent to watchers.

Administrators can do everything a commander can.

An action requires both: the matching button permission in your role (for example "Handle incidents", "Publish update") and being the commander or a responder of this incident. When only one holds, the button is hidden, or the submission fails with "Commander, responder or admin required". There are two exceptions: "Respond" and timeline comments check only the "Handle incidents" permission and do not require membership.

The commander can be chosen at creation; left empty, one is assigned from a schedule, in the order: the rule's "Commander schedule", the business's "Schedule", then the "Default schedule" in incident settings. When none of the schedules has anyone on duty at that moment, the incident has no commander, and the reason is written in the "Incident opened" record on the timeline.

## Candidate incidents {#candidate}

A trigger rule can set thresholds, for example how many alerts at least and how many resources involved before an incident opens. A group of alerts that matched the rule but has not reached the threshold first becomes a candidate, shown in the "Candidates" tab of "Incident List". The tab lists only "Pending" candidates by default; change the "Status" filter to see the others.

Candidates have four states:

- Pending: waiting for more alerts, or for someone to handle them.
- Promoted: has become an incident; the "Promoted to" column shows it.
- Dismissed: someone clicked "Dismiss".
- Expired: no new alerts arrived within "Candidate TTL (min)" in incident settings and the threshold was still not reached.

"Promote to incident" and "Dismiss" need the "Create / promote incidents" button permission; without it the action column is hidden. The steps are in [Handle candidates](incident-handle.md#candidate).

## Postmortem status {#review-status}

Each incident also has a postmortem status: Not required, Pending, Drafting, Completed.

Whether a postmortem is required is decided by severity at the moment the incident is set to "Resolved":

| Case                                                                   | Postmortem status after resolution  |
| ---------------------------------------------------------------------- | ----------------------------------- |
| The level's "Postmortem (working days)" is greater than 0, not a drill | Pending, with the due date computed |
| The level's "Postmortem (working days)" is 0                           | Not required                        |
| Drill incident                                                         | Not required                        |

A postmortem can be written before resolution. If it was already touched when the incident resolves:

| Postmortem status before | The level requires a postmortem         | The level does not, or it is a drill         |
| ------------------------ | --------------------------------------- | -------------------------------------------- |
| Drafting                 | Stays Drafting, with the due date added | Returns to Not required; the content is kept |
| Completed                | Stays Completed                         | Stays Completed                              |

Postmortem statuses move like this:

| From                  | Action                             | To           |
| --------------------- | ---------------------------------- | ------------ |
| Not required, Pending | Save the postmortem content        | Drafting     |
| Pending, Drafting     | "Complete"                         | Completed    |
| Completed             | "Revise"                           | Drafting     |
| Any                   | The incident is reopened or merged | Not required |

Factory defaults: the S1 postmortem deadline is 3 working days, S2 is 7, S3 and S4 are 0 — by default only S1 and S2 incidents require a postmortem. To require one for S3 and S4 as well, set their postmortem deadline to a value above 0 under "Severity policy" in [Settings](/incident/setting), see [Severity policy](incident-config.md#setting-severity).

A few more rules:

- The postmortem due date counts working days from resolution. Postmortems not completed past the deadline are marked "Overdue" on the Postmortem Board and in the incident detail.
- An incident marked "Not required" can still get a postmortem: once a resolved incident has saved content, the status becomes "Drafting"; from then on, like incidents that require one, it can only be closed with a force close until the postmortem is completed.
- Resolved incidents whose status is "Not required" or "Completed" auto-close after "Auto-close (days)" in incident settings; Pending and Drafting ones do not auto-close.
- When a resolved incident whose postmortem has not been started changes severity, the requirement is recomputed for the new level.
- After a reopen the postmortem status returns to "Not required" and the written content is kept; on the next resolution it is recomputed by severity, and even a previously completed postmortem must be completed again.

## Drill incidents {#drill}

The "Drill" switch can be turned on when creating an incident, and a trigger rule can be set so everything it opens is a drill; it can be changed later in "Edit". A drill goes through the same response flow as a real incident, with these differences:

- Excluded from statistics.
- Notification titles start with "[Drill]", and the "Drill" tag appears in the list, the detail and the shared status page.
- No escalation on overdue response, no stale reminders, no postmortem-due reminders.
- Always "Not required" after resolution.

In the list, the "Drill" filter selects or excludes them.

## Notifications {#notify}

Incident notifications are not sent by incident management itself but delivered through Notifications: each action produces a notification event, and the routes in [Routes](/notify/rule/route) whose event pattern is `incident.*` decide which channels receive them. One such route is built in, named 「故障管理通知」. When it has no usable channel bound, none of the notifications below go out; how to troubleshoot is in [No incident notifications arrived](incident-handle.md#faq-notify).

Who is notified for each action:

| Action                           | Notify groups                        | Individuals                                                                                                 |
| -------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Incident opened                  | Yes                                  | Commander and responders (when "Opened" is checked under "Personal reminders")                              |
| Status changed                   | Yes                                  | Commander and responders (when "Status changed" is checked)                                                 |
| Severity changed                 | Yes                                  | Commander and responders (when "Severity changed" is checked)                                               |
| Update published                 | Yes                                  | Watchers always; commander and responders when "Update" is checked                                          |
| Merged                           | Yes                                  | Commander and responders (when "Merged" is checked)                                                         |
| Commander or responders assigned | No                                   | The people assigned (when "Assigned" is checked; not sent otherwise)                                        |
| Escalation on overdue response   | Sent when that level resolved nobody | The notification targets of that level, see [Escalation on overdue response](incident-handle.md#escalation) |
| Stale reminder                   | Sent when there is no commander      | Commander                                                                                                   |
| Proposal pending approval        | No                                   | Commander (when "Proposal pending" is checked); auto-approved proposals are not sent                        |
| Postmortem due soon or overdue   | No                                   | Commander and responders (when "Postmortem due" is checked)                                                 |
| Auto-approve tripped             | No                                   | Commander                                                                                                   |

"Notify groups" means the groups on the incident: those configured on the trigger rule or the source, falling back to the business's groups when not configured. "Personal reminders" are checked in [incident settings](incident-config.md#setting-general); the factory default checks Opened, Assigned, Escalated, Stale, Proposal pending, Postmortem due. Escalation on overdue response and stale reminders ignore this setting and always go to individuals as in the table above.

When a notification has neither a group nor an individual recipient, the event is still produced and is received by the route's fixed recipients and subscribers.

> [!NOTE]
> Notify groups are group identifiers starting with `$` and only matter to plugin channels; the built-in DingTalk, WeCom and Feishu bot channels ignore the identifier and always send to the group bound to the channel. Personal notifications use the email and other delivery details in the user's profile. See [Notifications overview](notify-overview.md#division).

## What to read next {#next}

- Day-to-day handling: [Handling incidents](incident-handle.md)
- Letting alerts open incidents automatically, maintaining playbooks and businesses: [Incident configuration](incident-config.md)
- No on-call schedule yet: start with [Initial setup](setup.md#oncall)
