# Handling incidents

The day-to-day operations from discovering an incident to finishing its postmortem. For concepts and status meanings see [Incident overview](incident-overview.md).

## Incident list {#list}

[Incident List](/incident/list) requires the "Incident List" permission and has four tabs:

- Active: Open, Responding and Mitigated incidents.
- Mine: incidents where you are the commander, a responder or a watcher.
- All: includes Resolved, Closed and Merged incidents. Except on "Active", the list has an extra "Postmortem" column.
- Candidates: groups of alerts that matched a trigger rule but have not reached the threshold.

The first three tabs filter by keyword (number / title / summary), severity, business, drill and open time; "Mine" and "All" also filter by status. "Candidates" filters by status only. The active tab is kept in the URL, so you can send the link straight to a colleague.

The tags after the title flag what is special about the incident: "Drill", escalation levels such as "Escalated L1", "1 proposal pending". The "Alerts" column shows the total number of alerts; the badge counts those still firing.

The toolbar selects the auto refresh interval: "No auto refresh", every 15, 30 or 60 seconds, default every 30 seconds. Only the "Active" and "Candidates" tabs refresh at that interval.

## Create an incident {#create}

Requires the "Create / promote incidents" button permission.

1. Click "New incident" in [Incident List](/incident/list).
2. Fill in the form; only "Title" and "Severity" are required:

   | Field              | Description                                                                                                                  | Default and limits         |
   | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
   | Title              | One sentence saying what went wrong                                                                                          | Required, up to 255 chars  |
   | Severity           | S1 to S4, see [Incident severity](incident-overview.md#severity)                                                             | Required, default S3 Minor |
   | Business           | Picked from Businesses; decides the default schedule and notify groups                                                       | Optional                   |
   | Summary            | Symptoms and known impact                                                                                                    | Up to 4000 chars           |
   | Affected resources | Search a resource name and pick; only resources you may view can be selected                                                 | Up to 50                   |
   | Commander          | Left empty to assign from a schedule: the business's "Schedule" first, then the "Default schedule" in settings               | Optional                   |
   | Responders         | Multiple can be selected                                                                                                     | Up to 20 people            |
   | Occurred at        | When the problem actually started; MTTD, MTTM and MTTR in statistics count from it                                           | Empty = current time       |
   | Drill              | When on, excluded from statistics and notifications carry the "Drill" tag, see [Drill incidents](incident-overview.md#drill) | Off by default             |

3. After submitting you land on the incident's detail page with status "Open".

### Promote from an alert {#create-from-alert}

Find the "Incident" block in the alert detail of [Alerts](/monitor/alert):

- "Promote to incident": opens the creation form with the title and severity prefilled from the alert; after submitting, the alert is linked to the new incident and the alert's resource is counted under "Affected resources". When "Occurred at" is left empty, the alert's firing time is used.
- "Link to incident": search an incident number or title and link the alert to an existing incident.

These two buttons appear only while the alert is still firing and not yet linked to an active incident. The whole "Incident" block requires the "Incident List" menu permission, and the two buttons additionally require "Create / promote incidents".

Every incident the alert has been linked to is listed in the block; when there is none it shows "Not linked to an incident". Resolved, Closed and Merged incidents carry a "Released" tag, meaning the alert can be linked by another incident.

The "Link to incident" dialog also has a "Move alerts already linked to other active incidents" switch, with the same rules as linking in the incident detail, see [Linked alerts](#alerts).

### Handle candidates {#candidate}

The "Candidates" tab lists only "Pending" candidates by default. The list shows the trigger rule, correlation key, alert count, resource count and the first alert time. With the "Create / promote incidents" button permission, a "Pending" candidate has two actions:

- "Promote": after confirming, an incident is opened per the rule's settings (severity, business, commander, responders, notify groups) and this group of alerts is linked to it, then you land on the new incident's detail page. Such an incident shows "Manual" as its source. Alerts in the group that already resolved are brought into the incident too; alerts already linked to another active incident are not.
- "Dismiss": these alerts stop reminding; new alerts arriving later still aggregate into a new candidate.

When you see "Candidate not found or already handled", the candidate was handled by someone else, auto-promoted or expired, or its alerts have all been absorbed into other active incidents; refresh the list.

## Incident detail {#detail}

The page header shows the number, title, severity and status, plus business, commander, linked alert count and last activity time. The header auto refreshes every 30 seconds; there is also a refresh button. Below are seven tabs:

| Tab               | Content                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Overview          | The timestamps, duration, source, summary, AI summary, members, affected resources, recommended playbooks, similar incidents |
| Timeline          | Everything that happened from opening to now                                                                                 |
| Alerts            | Alerts correlated into this incident                                                                                         |
| Impact & Changes  | Affected resources and their downstream, recent changes                                                                      |
| Proposals         | Actions proposed from playbooks, with approval, execution and verification                                                   |
| Updates & Sharing | Public updates and share links                                                                                               |
| Postmortem        | The postmortem document and action items                                                                                     |

The tab is kept in the URL; the "Proposals" tab title carries the count of pending proposals.

With assistant permission the header has an "Ask AI" button that opens the assistant with this incident's context. When you can use Log Search, the header also has "View logs": it jumps to Log Search with no filter conditions, carrying only the incident's time range (from the occurrence time, or the open time when there is none, to the resolution or close time; up to now when unresolved) so you can read the logs from the incident window. Logs related to a specific alert use "View related logs" in the "Alerts" tab. The display conditions are in [Entries on other pages](telemetry-overview.md#entries). When you have Knowledge permission and related documents are found, the bottom of the "Overview" tab also lists "Related knowledge"; click a title to open the document.

### Overview {#detail-overview}

| Content               | Description                                                                                                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Time                  | "Occurred at", "Opened at", "Responded at", "Mitigated at", "Resolved at"; "Duration" runs from the occurrence to resolution, or to now when unresolved                                                     |
| Source                | Manual, trigger rule or open API; rule-opened incidents carry the rule name, see [Incident sources](incident-overview.md#source)                                                                            |
| Postmortem            | The postmortem status, marked Overdue past the due date                                                                                                                                                     |
| Notify groups         | Which groups this incident's notifications go to                                                                                                                                                            |
| Root cause            | The "Root cause" section of the postmortem; before that section is written, the code of the root cause category chosen at resolution is shown                                                               |
| Merged into           | Merged incidents point to the target incident                                                                                                                                                               |
| Summary               | The summary entered at creation or in "Edit"                                                                                                                                                                |
| Resolution note       | The note entered when resolving                                                                                                                                                                             |
| AI summary            | Generated automatically when the trigger rule enables "Generate AI summary". The commander and responders can click "Regenerate" on active or resolved incidents; generation is queued, refresh later       |
| Members               | Commander, responders, watchers                                                                                                                                                                             |
| Affected resources    | Click a resource name to open its detail                                                                                                                                                                    |
| Recommended playbooks | Playbooks whose recommendation matches this incident; the tag shows the step count or "Runbook only". Click a playbook name to view the runbook and steps; viewing requires the "Playbooks" menu permission |
| Similar incidents     | Historical incidents found by title and linked alert rules; same business and same trigger rule first, at most 5, with the root cause                                                                       |

When there is no recommended playbook or similar incident, the section is hidden.

## Move the status forward {#transition}

The header buttons change with the status:

| Current status | Available buttons           |
| -------------- | --------------------------- |
| Open           | Respond, Mitigated, Resolve |
| Responding     | Mitigated, Resolve          |
| Mitigated      | Resolve                     |
| Resolved       | Close, Reopen               |

"Respond" requires the "Handle incidents" permission but not membership: whoever responds becomes a responder automatically if they were not the commander or one already. "Mitigated" and "Resolve" require "Handle incidents" and that you are the commander or a responder; "Close" and "Reopen" are for the commander and administrators only. Every button opens a dialog asking for a "Note" of at most 2000 characters; it can be left empty except where a required case is noted below. Every transition is recorded on the timeline and notifies the incident's notify groups.

- Respond: records the response time and stops the escalation. When you skip "Respond" and click "Mitigated" or "Resolve" directly, that moment becomes the response time.
- Mitigated: records the mitigation time.

- Resolve: the "Note" is required, and a "Root cause" category can be chosen. What you write appears as the "Resolution note" in the overview. At resolution the severity decides whether a postmortem is required, see [Postmortem status](incident-overview.md#review-status); proposals that have not started running are cancelled automatically.
- Close: when the postmortem status is "Pending" or "Drafting" you get a warning and must turn on "Force close" and fill in the "Note" to submit; incidents that are "Not required" or "Completed" close directly. After closing, the incident's alerts are released and can be linked by other incidents.
- Reopen: returns the incident to "Responding" and is available within "Reopen window (h)" in settings; past it you get "Not allowed in the current state". Reopening is also blocked when another active incident already exists under the same trigger rule and correlation key; use that incident instead, or link the relevant alerts to it. A reopened incident carries a "Reopened N×" tag in the header.
- Auto reopen: an incident auto-resolved from recovering alerts reopens automatically when an alert with the same correlation key fires again within 30 minutes of resolution (and within the rule's "Window (min)"); manually resolved ones do not.

### Escalation on overdue response {#escalation}

When an Open incident passes the level's "Respond within (min)" with nobody responding, an escalation notification goes out, the header and the list show tags such as "Escalated L1", and the timeline records "Response overdue, escalated to L1". Each further response deadline escalates one more level, up to level 3; as soon as someone clicks "Respond" the escalation stops.

| Level | Who is notified                                                                                                                                                      |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| L1    | The current backup of the schedule. Schedules are taken in the order: the rule's "Commander schedule", the business's "Schedule", the "Default schedule" in settings |
| L2    | The administrators of the on-call group selected in the rule's "Add on-call group admins"                                                                            |
| L3    | The leader of the department above the commander's own department (continuing upwards when it has no leader)                                                         |

A few limits:

- When a level resolves nobody (for example the schedule has no backup, the rule selected no on-call group, or the incident has no commander), that level notifies the incident's notify groups instead, and the timeline notes "this level resolved no recipient".
- The commander personally is not among the escalation recipients.
- Levels whose response deadline is 0 do not escalate; drills do not escalate.
- Incidents opened manually or through the open API have no trigger rule, so L2 has nobody to notify.

## More actions {#more}

The "More" menu in the header:

| Action                       | Who can act                                                      | Description                                                                                                                                                                                                                                                                             |
| ---------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Change severity              | Commander, administrators                                        | Pick the new severity; the "Note" is optional. The new level's deadlines, auto-resolve and auto-approve settings apply immediately                                                                                                                                                      |
| Change commander             | Commander, administrators; responders when there is no commander | The new commander must be an active user; someone who was a responder or watcher is removed from the members; the previous commander is no longer a member — add them back as a responder if needed                                                                                     |
| Manage responders / watchers | Commander, responders                                            | Add or remove users under "Members", at most 50 per batch. Commander, responders and watchers together are capped at 200. When "Assigned" is checked under "Personal reminders", newly added responders are notified                                                                    |
| Edit                         | Commander, responders                                            | Change the title, business, summary, affected resources (at most 50), occurrence time and the "Drill" switch; what changed is recorded on the timeline                                                                                                                                  |
| Create ticket                | Commander, responders                                            | Pick the "Ticket template" (required); "Title" and "Description" are prefilled from the incident's number, title and summary and can be edited; "Priority" defaults to urgent for S1 and S2, otherwise normal. Submitting creates a ticket and records "Ticket created" on the timeline |
| Merge into another           | Commander, administrators                                        | Pick the "Target incident" (must be an active incident); the "Note" is optional. Available for active incidents only                                                                                                                                                                    |

The "Note" of Change severity, Change commander and Merge is at most 1000 characters. Except for merging, these actions work on active and resolved incidents; Closed and Merged incidents have no "More" menu.

When "Edit" fails to save with "Modified by someone else; refresh and retry", the incident changed after you opened the dialog; close it, reopen and edit again.

What changes for the two incidents after a merge:

| Item                           | Result                                                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| This incident's status         | Becomes "Merged", accepts no further actions; the header shows which incident it merged into                   |
| Linked alerts                  | All move to the target incident; "Linked by" shows merge                                                       |
| Members                        | This incident's commander and responders become the target's responders; watchers become the target's watchers |
| Affected resources             | Absorbed into the target incident                                                                              |
| Occurrence time                | When this incident occurred earlier, the target's occurrence time becomes it                                   |
| Proposals pending approval     | Cancelled automatically                                                                                        |
| Postmortem                     | This incident's postmortem status becomes "Not required"; the target's is unaffected                           |
| Updates, proposals, postmortem | Stay on this incident and are not carried to the target                                                        |

> [!WARNING]
> Merging cannot be undone. Confirm the target incident is the right one before merging.

## Timeline {#timeline}

The timeline records, in time order, status and severity changes, member changes, comments, alert links and recoveries, change marks, updates, proposals, tickets, notifications, escalation reminders and more.

- "Filter by type" shows only selected kinds of records, multiple choice: status, severity, comments, alerts linked, alerts resolved, changes, updates, proposals, results, tickets, notifications. "Pinned only" shows key moments only. 50 records per page.
- Anyone with the "Handle incidents" permission can write a comment below to record findings, conclusions or next steps, then click "Comment"; membership is not required. Merged incidents accept no more comments. A comment is at most 8000 bytes (a CJK character takes about 3); a hint appears under the input when it is too long.
- The commander and responders can "Pin" important records and "Unpin" them again.
- Notes appended by a source through the open API also appear as comments, prefixed with the source's name.

Switching to another tab mid-comment does not lose the content.

## Linked alerts {#alerts}

Lists the alert rule, alert severity, status, resource, value, firing and resolution times. "Linked by" tells how the alert came in: rule correlation, manual link, or merge.

When you can use Log Search, the table gains a "Logs" column: when the alert's labels include any of `cluster`, `namespace`, `pod`, `service`, `host` (without `host`, `instance` with the port stripped counts as the host; without `service`, `deployment`, `statefulset` and `daemonset` count as the service; `container` is carried along too), click "View related logs" to jump to Log Search with those labels, over a time range of 15 minutes before and after the alert fired (up to now when not yet resolved, at most the last day). When none of the labels are present the cell is empty. The display conditions are in [Entries on other pages](telemetry-overview.md#entries).

The commander and responders can link and unlink alerts on active or resolved incidents.

To link alerts:

1. Click "Link alerts" and paste one alert ID per line under "Alert IDs", at most 200 at a time. The alert ID is in the URL of the alert detail page.
2. If some of these alerts are already linked to other active incidents, turn on "Move alerts already linked to other active incidents"; if none are, leave it off.
3. After submitting you see "Linked N, skipped M". Skipped alerts were already in this incident.

Submission takes effect as a whole batch; any of the cases below means nothing at all is linked:

| Message                                    | Cause                                                                               | What to do                                                                            |
| ------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Alert is linked to another active incident | Some alerts belong to another active incident and the move switch was off           | Turn the switch on and resubmit, or remove those alerts                               |
| Commander, responder or admin required     | The move switch was on but you are not the source incident's commander or responder | Ask the source incident's commander to add you as a responder, or have an admin do it |
| Alert not found or not visible             | An ID is wrong, or the alert is outside your alert data scope                       | Check the IDs                                                                         |

After a successful move, both the source incident's and this incident's timelines record one entry. An incident links at most 5000 alerts.

You can also do it the other way around: click "Link to incident" in the alert detail's "Incident" block, see [Promote from an alert](#create-from-alert).

Click "Unlink" on one alert; after confirming, the alert can be linked by other incidents, and the timeline keeps the record.

## Impact and changes {#impact}

The upper half shows the "Affected resources" and the "Downstream resources" expanded by level; the display is truncated when there are too many levels.

The lower half is "Recent changes", summarizing the changes related to these resources within the time window, from Jobs, Workflow, Kubernetes, CI/CD, CMDB and manual marks. The top right switches the lookback, up to 72 hours.

While investigating you can mark each change's "Relation" to the incident: suspected cause, confirmed cause, unrelated. For a change missing from the list (for example an offline operation), click "Mark a change" to add one manually: fill in the "Change" (required) and "Time", and pick the "Relation" (default suspected cause). Marks and manual entries are recorded on the timeline.

The lookback offers "Default (setting)", last 6, 24 and 72 hours. Whether a change can be opened depends on your menu permission for its source module; CI/CD changes show a summary only.

## Proposals {#proposal}

Proposals turn "run one step of a playbook" into an action that needs approval and leaves a record. Requires the "Remediation proposals" button permission.

Before starting: create a playbook with at least one step under [Playbooks](incident-config.md#playbook). Proposing works on active incidents only (Open, Responding, Mitigated); resolved incidents have no "Propose" button.

1. The commander or a responder clicks "Propose", picks the "Playbook" and "Step" (both required) and fills in the "Reason". Playbooks with only a runbook and no steps are not offered.
2. The commander clicks "Approve" or "Reject" in the list. On approval the "Decision note" is optional; on rejection it is required. When proposing their own, the commander can turn on "Approve immediately (commander)".
3. After approval the system runs the corresponding job or workflow; the status becomes Running and ends with Succeeded or Failed. Click "Open" to jump to the execution record.
4. After execution the verify window starts. When it ends, expand the row: "Verification" shows how the firing alerts changed before and after; when alerts increased it is marked "Worse".

Expanding a row also shows the proposal's reason, evidence, parameters, decision note and result. Those with an "Auto" tag after the title ran directly without approval.

A proposal's status moves like this:

| Status    | Meaning                                                          | Afterwards                                                                             |
| --------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Pending   | Waiting for the commander                                        | Approved; Rejected; can also expire or be cancelled                                    |
| Approved  | Approved (or auto-approved), waiting to start                    | Running; becomes Cancelled if the incident resolves, closes or merges before it starts |
| Running   | The job or workflow is executing                                 | Succeeded or Failed                                                                    |
| Succeeded | Execution finished; verification appears after the window ends   | Terminal                                                                               |
| Failed    | Execution failed; the "Result" has the reason                    | Terminal                                                                               |
| Rejected  | Rejected by the commander; the "Decision note" has why           | Terminal                                                                               |
| Expired   | Nobody approved within "Proposal TTL (min)"                      | Terminal                                                                               |
| Cancelled | Cancelled by someone, or the incident resolved, closed or merged | Terminal                                                                               |

A pending proposal can be "Cancelled" by its proposer, the commander or an administrator. The system handles these cases automatically:

- It expires automatically when nobody approves within "Proposal TTL (min)" in settings.
- When the incident is resolved, closed or merged, pending proposals and approved ones that have not started are cancelled.
- When an equivalent proposal is already pending or running, submitting again shows "An equivalent proposal is already pending or running".

Low-risk steps, and medium-risk steps proposed by a person, can be auto-approved when the severity allows it; proposals on S1 and S2 incidents always need manual approval. Once an auto-executed proposal fails or verification shows things got worse, the top of the page shows "Auto-approve tripped" and all later proposals on this incident go through manual approval; after confirming things are fine, the commander clicks "Restore auto-approve".

## Updates and sharing {#updates}

### Publish an update {#update-publish}

Requires the "Publish updates" button permission and that you are the commander or a responder. Active and resolved incidents can publish; Closed and Merged cannot.

1. Click "Publish update".
2. Pick the "Type": Opened, Progress, Resolved. When the incident is resolved the default is "Resolved", otherwise "Progress".
3. Fill in the "Content" (required), at most 16384 bytes (a CJK character takes about 3). Click "Draft with AI" to generate a draft first and edit it.

A published update cannot be changed or deleted. It appears on the timeline and on the share link's status page, and notifies the incident's notify groups and watchers, see [Notifications](incident-overview.md#notify). Publishing an update counts as progress and restarts the stale reminder clock.

### Share links {#share}

Requires the "Share links" button permission; creating, showing the URL, resetting and revoking additionally require you to be the commander or an administrator. A share link points to a status page that needs no sign-in and shows updates and status only, with no alerts, resources or other internal information.

1. Click "New link" and fill in the "Name" (say who it is for, so it can be revoked later) and "Expires in (hours)". The default is 72; left empty it is treated as 168 hours (7 days); the maximum is 720 hours (30 days).
2. Click "Show URL" and copy the link to the recipient.
3. When the URL leaks, click "Reset" and the old URL stops working immediately; when no longer needed, click "Revoke" — a revoked link cannot be restored.

The list shows each link's expiry, visit count, last visit and creator. Creating a link records one timeline entry.

The status page the recipient sees contains: severity, number, title, the "Drill" tag, current status, business name, occurrence and resolution times, followed by the updates in time order, each with its type and publish time; "No updates yet" when there is none. An expired, revoked or wrong URL shows "This link is invalid, expired or revoked".

## Postmortem {#postmortem}

Requires the "Write postmortems" button permission, and only the commander, responders and administrators can edit.

Which incidents require a postmortem is in [Postmortem status](incident-overview.md#review-status): by default only S1 and S2; drills are exempt. A postmortem need not wait for resolution — save or even complete it during handling. Incidents marked "Not required" can also get one; after saving, the status becomes "Drafting".

1. Open the "Postmortem" tab of the incident detail. The top shows the postmortem status, due date and current version.
2. Pick the "Root cause category", then fill in the sections: Summary, Impact, Timeline, Root cause, Trigger, Detection, Handling, What went well, What went wrong. "Detection" is a choice: Monitoring alert, User report, Inspection, During a change, Other. The other sections are text measured in bytes (a CJK character takes about 3): Timeline at most 32768 bytes; Summary, Impact, Root cause and Handling at most 16384 each; Trigger, What went well and What went wrong at most 8192 each. The current byte count shows at the bottom right of the input; saving points out the offending section when one is too long.
3. Click "Draft with AI" to generate a first draft; it fills only the empty sections and does not overwrite what you wrote. Click "Generate timeline" to prefill the "Timeline" section from the incident timeline.
4. Click "Save". Leaving the page with unsaved changes asks for confirmation.
5. When done, click "Complete". At least one of "Summary" and "Root cause" must be filled, otherwise you get "Invalid postmortem". Completing creates an immutable version and locks editing; the status becomes "Completed" and the incident can close normally.

To change it afterwards, click "Revise": the current version stays in "Versions", the document becomes editable again and the status returns to "Drafting"; after revising, click "Complete" once more. Completing and starting a revision are both recorded on the timeline.

When saving or completing, the postmortem's "Root cause category" and "Root cause" sync to the incident, feeding the "Root cause" in the overview and the by-root-cause distribution in statistics. Merged incidents accept no further postmortem.

When saving shows "Modified by someone else", someone is editing the same postmortem. The dialog offers two choices: "Load latest (discard my changes)" replaces your content with theirs, or "Overwrite" replaces theirs with yours. When unsure, cancel first, copy out what you wrote, then load the latest.

### Action items {#action-item}

Below the postmortem tab are the action items, with the same permission requirements as writing the postmortem.

1. Click "New action item" and fill in the title (required), "Type" (Fix, Prevention, Monitoring, Process; default Prevention), "Owner" and "Due date".
2. To track it in the ticket system, click "Create ticket" on the row and pick the "Ticket template". An item that has created a ticket shows its number in the "Ticket" column and cannot create a second one.
3. When done, mark it: click "Edit" and set "Status" to "Done". Items with a ticket need no manual change; when the ticket ends, the system marks them done automatically and records a timeline entry.

Items still "Open" past the due date are marked "Overdue". Action items can be edited and deleted at any time, including after the postmortem is completed. The owner must be an active user. Creating an item and its status changes are recorded on the incident timeline.

## Postmortem board {#review}

The [Postmortem Board](/incident/review) requires the "Postmortem Board" permission and gathers the postmortems scattered across incidents:

- "Incidents to review": filter by postmortem status (Pending, Drafting, Completed; default Pending), with an "Overdue only" switch. Shows severity, business, commander, resolution time and postmortem due date. Click a number or title to open that incident's "Postmortem" tab directly.
- "Action items": action items of all incidents, filter by status (Open, Done) and owner, with an "Overdue only" switch. Shows the owning incident's number, type, owner, due date and ticket; click the incident number to open its "Postmortem" tab.

The board is for viewing and jumping only; editing action items and creating tickets is done in the incident's "Postmortem" tab.

## Incident stats {#stats}

[Incident Stats](/incident/stats) requires the "Incident Stats" permission.

- The overview at the top is the current state and ignores the time range: Active, Unresponded, Opened today, Resolved today, Candidates, Proposals pending, Postmortems pending, Postmortems overdue.
- The time range is last 7, 30 or 90 days or custom, default last 30 days including today; statistics count by incident open time, at most 90 days. A business filter is also available. The range and filters are kept in the URL, so the link can be shared.
- "Trend" shows daily, weekly or monthly counts.
- "Efficiency" gives incident counts and four average durations by severity, plus the reopen rate, postmortem overdue rate and action item completion rate.
- "Distribution" can be viewed by root cause, business, source and trigger rule.
- "Candidates & correlation" shows the candidate total, how many were promoted and the promotion rate, plus the average number of alerts correlated per incident.

The four durations: MTTD is occurrence to open, MTTA is open to response, MTTM is occurrence to mitigation, MTTR is occurrence to resolution. Drills and merged incidents are excluded.

## FAQ {#faq}

### Cannot see buttons such as Resolve or More {#faq-buttons}

These actions require both the "Handle incidents" button permission and being this incident's commander or responder. Ask the commander to add you with "Manage responders" under "More", or contact an administrator to assign the permission in [Roles](/system/role). Closed and Merged incidents no longer offer these actions (a closed incident can still be commented on).

### Closing says the postmortem must be completed first {#faq-close}

This incident's postmortem is still Pending or Drafting. Complete it before closing; when it really must close now, turn on "Force close" in the close dialog and state the reason.

### Some alerts were skipped when linking {#faq-skipped}

Skipped alerts were already in this incident; nothing needs doing.

When the alerts belong to another active incident it is not a skip — the whole batch fails with "Alert is linked to another active incident". To move them over, resubmit with "Move alerts already linked to other active incidents" turned on, which also requires being the source incident's commander or responder. See [Linked alerts](#alerts).

### The AI summary is empty {#faq-ai}

The AI summary is generated automatically when the trigger rule enables "Generate AI summary"; a responder can also click "Regenerate" in the overview. Generation is queued, refresh in a moment. When you see "Assistant model is not configured", an administrator must configure the assistant model first.

### No incident notifications arrived {#faq-notify}

Incident notifications are delivered through Notifications; who receives what is in [Notifications](incident-overview.md#notify). Check in order:

1. Open [Routes](/notify/rule/route), find the route whose event pattern is `incident.*` (the built-in one is named 「故障管理通知」), confirm it is enabled and has usable target channels. This route was created when the system was initialized and automatically selected the email, DingTalk, WeCom and Feishu channels that existed then; channels created later must be added manually. If the route was deleted, create one, see [Create a route](notify-rule.md#route-create).
2. Whether this action notifies you at all: watchers receive updates only; assignment, pending proposals and postmortem due go to individuals only and require the matching checks under "Personal reminders" in [incident settings](incident-config.md#setting-general); drills send no escalation, stale or postmortem-due reminders.
3. Nothing in the group: whether the incident has notify groups (the "Notify groups" row in the overview). Groups come from the trigger rule, the source or the business; a manually created incident takes only the business's groups, and with no business there are none. Group identifiers only matter to plugin channels; the built-in group bot channels always send to the group bound to the channel.
4. Nothing for the individual: whether the user's profile has an email and other delivery details.
5. When all of the above is fine, look up the delivery in Notifications by event to see where it is stuck, see [Trace delivery problems](notify-rule.md#trace). Whether a silence rule suppressed it is visible there too.

The incident detail timeline does not record the delivery result of each notification; delivery is authoritative in Notifications.

### The postmortem tab says Not required {#faq-no-review}

This incident's level has "Postmortem (working days)" set to 0 under "Severity policy" (the factory value of S3 and S4), or it is a drill. To write one anyway, just fill it in and save — the status becomes "Drafting". To make this level always require a postmortem, set its deadline above 0 in [Settings](incident-config.md#setting-severity); the change applies to incidents resolved afterwards.

### Reopen says the action is not allowed in the current state {#faq-reopen}

Two causes: the resolution is past "Reopen window (h)" in settings; or another active incident already exists under the same trigger rule and correlation key. In the first case create a new incident; in the second, keep handling that active incident.
