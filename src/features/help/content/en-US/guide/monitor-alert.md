# Handling alerts

This page covers how to view, acknowledge and close alerts in the alert list, and how to cut unnecessary notifications with mute rules and inhibit rules. For concepts see [Monitoring overview](monitor-overview.md).

## The alert list {#list}

[Alerts](/monitor/alert) requires the "Alerts" menu permission. The list shows alerts raised by rules in groups you have access to; with "Mine" checked it also lists alerts outside your scope that notified you — those are view-only. The page has two tabs:

- "Active": events in the "Firing" state, plus their "Handling" state.
- "History": "Resolved" and "Closed" events, plus "Status", "Resolved / closed", "Acknowledged by" and "Time to acknowledge". Without a "First fired" range it lists only what fired in the last 7 days; pick a time range for older ones, at most 90 days wide.

The active tab is kept in the URL (`?tab=`), so refreshing the page or sharing the link returns to the same tab.

Columns present on both tabs: severity, rule, labels, value, rule group, datasource, first fired, duration, notifications. Muted alerts carry a "Muted" tag after the rule name. How the event state moves is in [Alert event states](monitor-overview.md#lifecycle).

Filters:

| Filter                                 | Description                                                                                                                                                                                                 |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyword                                | Finds by rule name                                                                                                                                                                                          |
| "Severity", "Rule group", "Datasource" | Severity is multi-select; selecting a parent group includes its subgroups                                                                                                                                   |
| "Labels"                               | Exact match on event labels. Each item is `name=value`, up to 5 items, ANDed together                                                                                                                       |
| "Handling"                             | "Unacknowledged", "Acknowledged", "Muted", "Inhibited"; only on the "Active" tab. An alert has one handling state; the first that applies wins, in the order inhibited, muted, acknowledged, unacknowledged |
| "Muted", "Acknowledged", "Inhibited"   | Filter by muted, acknowledged or inhibited separately, in any combination. Use these for cases like "muted but acknowledged", not "Handling"                                                                |
| "Mine"                                 | Only alerts you were notified of or acknowledged yourself. Counts you as the rule's recipient, a subscription receiver, an escalation target or the acknowledger                                            |
| "First fired"                          | Only on the "History" tab                                                                                                                                                                                   |

The "Active" tab has a few more controls above the table:

- Group by: "None", "Rule", "Severity", "Group" or "Label" (with a label name for "Label", defaulting to `instance`). Selecting one shows aggregation cards above the table, each with the count, highest severity and latest firing time of one bucket; click a card to filter by it, click again to clear. When grouping by label, alerts without that label fall into one view-only card that cannot be clicked.
- "View": saves the current grouping and filters, see [Aggregate views](#views).
- Label display: "Compact" or "All labels".
- Auto refresh: "Auto refresh off", every 10 seconds, 30 seconds or 1 minute; off by default. Refresh pauses while the detail drawer or an action dialog is open, and when the browser tab is in the background.

> [!NOTE]
> Aggregation cards ignore the keyword, "Mine" and handling-state filters, and the rule or resource conditions brought by jumps from elsewhere, so the counts on the cards may exceed the list below.

When you jump here from another page, a notice above the list explains the active restriction; closing the notice clears it:

| Where from                                            | Notice                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------ |
| The "Active alerts" number in the rule list           | "Showing alerts of rule '…'"                                             |
| "Alerts of this resource" in a detail                 | "Showing alerts of resource '…'"                                         |
| The icon next to the fingerprint in the detail drawer | "Showing past alerts of the same object", switching to the "History" tab |
| An aggregation card was clicked                       | "Filtered by '…'"                                                        |

Resolved and closed alerts are not kept forever. They are kept for 180 days by default, then cleaned up together with their timeline and notification records; the deployment configuration decides.

## Alert detail {#detail}

Click "Detail" on a row to open the detail drawer. The "View detail" link in a notification opens a standalone detail page with the same content but without the "Past alerts of this object" icon; as a recipient you can view the alert you were notified of even without the Monitoring menu, but you cannot act on it, and the timeline shows only the notifications addressed to you.

The top of the detail shows the severity, rule name and event state; muted alerts carry "Muted" and the mute rule's name, and ones being closed carry "Closing". Below, in order:

| Block                          | Content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | When shown                                |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| "Basics"                       | Rule (clickable; "Rule deleted" when it is gone), rule group, datasource, pending duration, value, recovery value, first fired, last fired, resolved / closed time, notification count and last notification time, "Fingerprint". In the drawer, the icon next to the fingerprint opens "Past alerts of this object"                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Always                                    |
| "Handling"                     | The handling state, with "Escalated to level N" when escalated; acknowledger and time (including how long after firing); manual closes have "Closed by" and "Close reason"; muted ones have "Muted by"; inhibited ones have "Inhibited by" and can "View source alert"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Always                                    |
| "Labels"                       | All labels of the event. When the labels carry cluster information and you have Kubernetes permissions, "View the resource in Container Platform" appears below. When any of `cluster`, `namespace`, `pod`, `service`, `host` is present (without `host`, `instance` without the port counts as the host; without `service`, `deployment`, `statefulset` and `daemonset` count as the service; `container` is included too), "View logs" also appears and jumps to log search with those labels; with `service` there is also "View traces", jumping to trace search by service name. Both cover 15 minutes before and after the first firing (up to now for unresolved ones, at most the last day); display conditions are in [Entries on other pages](telemetry-overview.md#entries) | Always                                    |
| "Annotations"                  | The rule's annotations; values that are links can be opened directly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | The rule has annotations                  |
| "AI summary"                   | The event summary and troubleshooting suggestions generated by the assistant                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | The rule has AI summary on and generated  |
| "Linked resource" and "Impact" | The resource's model, environment, owner, status, tags and "Firing alerts"; click "Alerts of this resource" for all of its alerts. Impact lists downstream resources, their distance in levels and their firing counts, at most 50                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | The event is linked to a resource         |
| "Linked ticket and workflow"   | The linked ticket's number, status and title; "Auto-created" when the rule created it; a started workflow offers "View workflow instance"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | The event produced a ticket or a workflow |
| "Incident"                     | The incident this alert belongs to. With the create permission and the alert still firing, "Promote to incident" or "Link to incident" is available, see [From alert to postmortem](tutorial-alert-to-incident.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | View permission for Incidents             |
| "Related knowledge"            | Documents retrieved from the knowledge base by rule name, at most 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Knowledge permission                      |
| "Expression"                   | The PromQL that fired this alert. With the Explore permission, the icon at the end of the row does "Open in Explore"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Always                                    |
| "Timeline"                     | Everything this alert went through, in time order; see below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Always                                    |

Records on the timeline:

- State changes: fired, resolved, closed. A close record says whether it was manual or because the rule was deleted or disabled or the datasource no longer applied.
- Notifications: one record per notification, stating whether it is a firing, repeat, recovery or escalation notification (with the level), the sequence number, the source (the rule's recipients, a subscription or an escalation policy) and the receivers; "No recipients" when nobody was resolved. With the view permission for dispatches, the icon after the time opens this delivery in Notifications. An escalation adds its own "Escalated" record.
- Noise reduction: muted, unmuted, inhibited, inhibition lifted, naming the mute or inhibit rule.
- Handling: acknowledged, unacknowledged, transferred, comment, ticket, incident link.
- Event actions: workflow started, AI summary generated, recovery note appended to the ticket, and "Action failed".
- Change markers: "Release" and "Rollback" records between 24 hours before the alert first fired and its recovery (or now, if still firing) are merged into the timeline; "View" jumps to the release, to help judge whether the alert was caused by a change.

When investigating "why no notification arrived", look at the timeline first: no notification records but a "Muted" or "Inhibited" record means a noise reduction rule stopped it. A notice at the top of the detail, "The notification was not delivered; it will be retried automatically", means the alert is firing and not muted but no notification has been recorded yet — usually the first dispatch failed or is still queued, and the system retries automatically. Notification records exist but nothing arrived: the problem is on the Notifications side, see [No notification received](monitor-notify.md#faq-no-notice).

## Handling actions {#operations}

Actions sit on each row of the list ("Acknowledge" and "More") and at the bottom of the detail drawer. Each has its own button permission, plus a group access requirement: acknowledging, unacknowledging, transferring and commenting need at least "Read only" on the alert's group, manual close and ticket need "Manage". When a requirement is not met the button is greyed out with the reason.

| Action           | Button permission             | Group access | Applicable events          | Notes                                                                                                                                                                                                     |
| ---------------- | ----------------------------- | ------------ | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Acknowledge"    | Acknowledge / transfer alerts | Read only    | Firing, unacknowledged     | Marks you responsible for the alert; effective immediately                                                                                                                                                |
| "Unacknowledge"  | Acknowledge / transfer alerts | Read only    | Firing, acknowledged       | The acknowledger, or anyone with Manage access to the group, can undo it                                                                                                                                  |
| "Transfer"       | Acknowledge / transfer alerts | Read only    | Firing                     | Pick the user under "Transfer to" and optionally a "Note" (at most 500 characters). With nobody acknowledged, transferring assigns it. The target must be an active user and not the current acknowledger |
| "Comment"        | Comment on alerts             | Read only    | Any state                  | Fill the "Comment" (required, at most 2000 characters); recorded on the timeline                                                                                                                          |
| "Close manually" | Close alerts manually         | Manage       | Firing                     | Fill the "Close reason" (required, at most 255 characters) and click "Close alert"                                                                                                                        |
| "Create ticket"  | Create ticket from alert      | Manage       | Not yet linked to a ticket | Pick the "Ticket template", fill the "Ticket title" (at most 255 characters) and "Priority", then click "Create ticket". One event links to one ticket                                                    |

Acknowledge, unacknowledge, transfer and close each leave a timeline record naming the operator.

A few notes:

- Acknowledging affects notifications: after it, the rule's repeats and the escalation levels triggered by "Still unacknowledged" stop notifying; levels triggered by "Still unresolved" escalate as before, see [Escalation policies](monitor-notify.md#escalation).
- An event acknowledged by someone else cannot be acknowledged again; use "Transfer" to take it over. Transferring someone else's acknowledged event requires Manage access to the group.
- Manual close is for events whose metric is no longer reported and will never resolve. It takes effect shortly after submission and shows "Closing" meanwhile.
- When creating a ticket the "Ticket title" is prefilled as "[Severity] Rule name" and the "Priority" preselected by severity; both can be changed. Template form fields cannot be filled here; submit from the ticket system when the template has required fields. With no template available the message is "No ticket template available" — prepare one in the ticket system first.
- When the event has a linked resource, it becomes the ticket's linked resource, provided you can view it in the CMDB; otherwise the ticket is created as usual without the resource.
- Creating a ticket for an event that already has one says "The alert is already linked to a ticket". With auto ticket on, the rule may have created it already.
- Acknowledging, transferring or closing a resolved or closed event says "The alert is already resolved or closed and can no longer be acknowledged, transferred or closed".
- Alerts visible only because you were a recipient (outside your group access) cannot be acted on at all.

> [!WARNING]
> A manual close sends no recovery notification and does not stop the rule from evaluating: if the condition still holds, the next round fires the alert again. To be left alone for a while, use a [mute rule](#silence).

### Batch acknowledge and close {#batch}

Select several alerts on the "Active" tab and "Acknowledge selected" and "Close selected" appear above the table, requiring the "Acknowledge / transfer alerts" and "Close alerts manually" button permissions. At most 200 alerts can be selected at once; the selection applies to the current page only, and alerts that left the list after paging or refreshing are deselected automatically. Alerts you cannot act on are skipped, and the confirmation dialog says how many; when none can be acted on the message is "None of the selected alerts allow you to perform this action".

Batch closing takes one "Close reason" applied to all selected alerts. After submitting, the dialog lists each result; failures state the reason, for example already acknowledged by someone else or already resolved.

### Mute and subscribe to similar alerts {#quick-actions}

The bottom of the detail drawer has two shortcuts:

- "Mute": opens the new mute rule form prefilled from this alert — name, scope group, rule, datasource, label matchers — with the mode "Mute notifications" and a default of two hours. Offered only for firing events; requires the "Noise Reduction" menu permission, the "Create mute rule" permission and Manage access to the group.
- "Subscribe to similar": opens the new subscription form prefilled from this alert — name, rule group, rule, label matchers — with all four severities. Requires the "Subscriptions" menu permission and the "Create alert subscription" permission.

The prefilled label matchers require every label of this alert to be equal, so they only match the same alert object. To cover a whole class of alerts, remove object-specific labels such as `instance` before saving.

## Aggregate views {#views}

A view saves the grouping and part of the filters, so you can return to the same angle in one click, for example "critical alerts grouped by rule". The saved filters are: rule group, datasource, severity, labels, "Muted", "Acknowledged", "Inhibited". Keyword, "Mine" and "Handling" are not saved; select them again after applying a view.

1. On the "Active" tab choose a grouping (not "None") and the filters.
2. Click "Save as view" under "View actions" and fill the "View name" (at most 64 characters). Without a grouping the message is "Choose an aggregation first (by rule / severity / group / label)".
3. Afterwards pick it in the view dropdown to apply; public views carry a "Public" tag. After changing the conditions use "Update view", and "Delete view" when no longer needed. Update and delete appear only for views you can change.

Saving a view requires the "Save aggregate views" permission. Regular users save personal views visible only to themselves, at most 50 each, with names unique among their own views. The "Public view" option is visible only to super administrators: checked, the view is visible to everyone, and only super administrators can change or delete public views.

## Mute rules {#silence}

[Mute Rules](/monitor/mute/silence) sits under the "Noise Reduction" menu and needs the "Noise Reduction" permission. For a chosen period it stops notifications for matching alerts — suited to change windows, planned maintenance and known noise.

Who can maintain them:

| Action | Button permission  | Additional requirement                                                                          |
| ------ | ------------------ | ----------------------------------------------------------------------------------------------- |
| Create | "Create mute rule" | Be a super administrator, or have "Manage" on at least one rule group                           |
| Edit   | "Edit mute rule"   | "Manage" on the rule's scope group; ones covering all groups only super administrators can edit |
| Delete | "Delete mute rule" | As edit                                                                                         |

### Create a mute rule {#silence-create}

1. Click "New mute rule" and fill in the table below.
2. Confirm the "Enabled" switch (on by default), click "Preview matches" to see how many currently active alerts would match (time range not considered), and save.

| Field               | Description                                                                                                                                                                                                                   | Default and limits                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| "Name"              | Name of the mute rule                                                                                                                                                                                                         | Required, at most 128 characters                                          |
| "Scope group"       | Mutes only alerts of rules in this group and its subgroups                                                                                                                                                                    | Only manageable groups; empty means all groups, super administrators only |
| "Reason"            | Why it is muted, for others to understand and for later cleanup                                                                                                                                                               | Required, at most 255 characters                                          |
| "Rules"             | Mutes only these rules' alerts                                                                                                                                                                                                | Empty means any; at most 200, within the scope group and subgroups        |
| "Datasource"        | Mutes only alerts on these datasources                                                                                                                                                                                        | Empty means any; at most 50                                               |
| "Severities"        | Mutes only these severities                                                                                                                                                                                                   | Empty means any                                                           |
| "Label matchers"    | Matches event labels, both series labels and the rule's extra labels; rows are ANDed, labels missing on the event compare as empty                                                                                            | Empty means any; at most 20 rows                                          |
| "Mode"              | "Mute notifications": events are still created and recorded, just not notified. "Drop events": no event is created and nothing is left to query; use only for noise you can safely ignore                                     | Default "Mute notifications"                                              |
| "Time type"         | "One-off" or "Recurring"                                                                                                                                                                                                      | Default "One-off"                                                         |
| "Mute period"       | Start and end of a one-off mute; quick durations of 30 minutes, 1 hour, 2 hours, 6 hours, 1 day and 7 days are offered                                                                                                        | Required for one-off                                                      |
| "Recurring windows" | Each window picks days and start and end times; an end before the start runs into the next day, an end equal to the start means all day. "Time zone" takes an IANA name, prefilled with the browser's zone, empty meaning UTC | At least one and at most 10 for recurring                                 |
| "Validity"          | Bounds when the recurring mute starts and stops applying; either side may be left empty                                                                                                                                       | Optional                                                                  |

"Rules", "Datasource", "Severities" and "Label matchers" are ANDed together. Each matcher row picks an operator:

| Operator                      | Meaning                                                        |
| ----------------------------- | -------------------------------------------------------------- |
| equals, not equal             | The label value equals or differs from the entered value       |
| matches regex, does not match | The regex must match the whole label value                     |
| in, not in                    | The label value is or is not among the listed values, up to 50 |

> [!WARNING]
> "Drop events" only stops new alerts. Events already firing when the rule takes effect do not disappear; they are just no longer notified. When collaborating across time zones, always double-check the "Time zone" of recurring windows.

It takes effect within 5 seconds of saving. Matching alerts carry a "Muted" tag in the list; the detail's "Muted by" names the mute rule, and the timeline has a "Muted" record. While muted, no firing, repeat or recovery notifications are sent, no escalation, subscribers receive nothing, and the rule's event actions wait.

Example: database maintenance from 2 to 4 on Saturday morning, and you do not want notifications from the database group. Create a mute rule with the database group as "Scope group", "Mute notifications" as the mode, "One-off" as the time type and that period. Alerts still appear in Alerts during the maintenance; they are just not notified. When the time is up the rule lapses automatically, and still-firing alerts get one catch-up notification.

### Manage mute rules {#silence-manage}

The list filters by name or reason, scope group, mode, current state and enabled state. "Conditions" and "Mute time" summarise the rule; "Muting" is the number of active alerts it is currently muting. "State" values:

| State      | Meaning                                                                                                           |
| ---------- | ----------------------------------------------------------------------------------------------------------------- |
| "Pending"  | Enabled, before the mute period or validity starts; a recurring mute currently outside its windows shows this too |
| "Active"   | Enabled and currently within the mute time                                                                        |
| "Expired"  | The mute period or validity has passed; the row is greyed out                                                     |
| "Disabled" | The "Enabled" switch is off                                                                                       |

Common tasks:

- End a mute early: edit the rule and turn off "Enabled", or delete it. There is no separate toggle in the list.
- Extend a mute: edit the rule's "Mute period".
- Cleanup: expired one-off rules are not deleted automatically; filter "State" for "Expired" and delete what you no longer need.

When a mute is lifted (expiry, disable or delete), still-firing events are notified once as new, without waiting for the repeat interval; acknowledged ones, or ones that reached the rule's "Max notifications", get no catch-up. A "The mute rule is invalid" message on save usually means incomplete matchers or time windows; the specific cause follows.

> [!TIP]
> When a linked resource is under maintenance, alerts linked to it are automatically muted for notifications only — no mute rule needed. The detail's "Muted by" shows "The linked resource is under maintenance".

## Inhibit rules {#inhibit}

[Inhibit Rules](/monitor/mute/inhibit) is the other tab under "Noise Reduction" and needs the same menu permission. It expresses causality between alerts: while a source alert is active, related target alerts are not notified or escalated, but are still recorded. For example, when a host is down, the host's other alerts need no separate notification.

Creating, editing and deleting need the "Create inhibit rule", "Edit inhibit rule" and "Delete inhibit rule" button permissions. Creating requires being a super administrator or having Manage on at least one rule group; editing and deleting require Manage on the rule's scope group, and rules covering all groups only super administrators can change.

1. Click "New inhibit rule", fill the "Name" (at most 128 characters) and optional "Description" (at most 255 characters), and pick the "Scope group". Both source and target alerts must be in this group and its subgroups; empty means all groups, super administrators only.
2. "Source conditions": at least one of rules, severities or label matchers.
3. "Target conditions": the same three kinds.
4. "Equal labels": the source and target alerts must match on all of these labels, at most 10. A label missing on either side compares as empty, so both missing counts as equal. Target conditions and equal labels cannot both be empty.
5. Confirm the "Enabled" switch (on by default), click "Preview" to see the alerts currently matching the source conditions and the ones that would be inhibited, and save.

Inhibited alerts carry an "Inhibited" tag in the list; the detail's "Inhibited by" names the inhibit rule and offers "View source alert", and the timeline has an "Inhibited" record. While inhibited, as with muting: no notifications, no escalation, nothing to subscribers.

When the source alert resolves or closes the inhibition lifts, with an "Inhibition lifted" timeline record, and still-firing alerts are notified once as new. To keep a flapping source alert from flooding the channel, alerts whose last notification was less than 5 minutes ago are not re-notified immediately on lifting; acknowledged ones are not re-notified either.

Example: source conditions select the rule "Host down" and equal labels `ident`; the same host's other alerts are inhibited while it is down.

The list filters by name or description, scope group and enabled state; its columns are source conditions, target conditions, equal labels, status, creator and last modified, and "Inhibiting" is the number of active alerts it is currently inhibiting. Enable and disable are the "Enabled" switch in the edit form. After an inhibit rule is deleted or disabled, the alerts it inhibited are released at the next evaluation; if still firing, they are notified once as new. When saving says "The inhibit rule is invalid", check whether the source conditions are empty and whether the target conditions and equal labels are both empty.

Besides inhibit rules there are two automatic inhibitions, configured on the alert rule:

- "Severity inhibition": one series matching several thresholds of the same rule keeps only the highest severity, see [Create a rule](monitor-rule.md#create-rule).
- "Topology inhibition": no notification while an upstream of the linked resource is alerting, see [Advanced configuration](monitor-rule.md#advanced).

## FAQ {#faq}

### Choosing between muting, inhibition and manual close {#faq-choose}

- Do not want a class of notifications for a while: a mute rule with "Mute notifications".
- When one alert appears, others always follow: an inhibit rule.
- The metric is no longer reported and the alert will never resolve: close it manually.
- The rule is no longer needed: disable or delete it in Alert Rules.

### Can I still find a resolved alert {#faq-history}

Within the retention period, yes. Resolved and closed events are in the "History" tab, kept for 180 days by default and cleaned up after. Without a "First fired" range the tab lists only the last 7 days; pick an earlier range when something is missing (at most 90 days wide). The icon next to the fingerprint in the detail drawer shows every past alert of the same object, under the same time-range limit. Alerts muted with "Drop events" are the exception — they produce no event.

### How these mute rules differ from silence rules in Notifications {#faq-notify-silence}

These mute rules apply to Monitoring only, match by rule, severity and event labels, and leave a "Muted" mark on the alert. The "silence rules" in Notifications are a Notifications feature: they match by event type and maximum severity, apply to all notification events of the business, and leave no mark on the alert, see [Silence rules](notify-rule.md#silence).
