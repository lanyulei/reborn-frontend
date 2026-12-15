# Tutorial: from alert to postmortem

This tutorial strings On-call, Monitoring and Incidents into one line: first make alerts reach the person on duty, then turn an alert into an incident, work it through the statuses to closed, and finally write the postmortem and track action items. Each step links to the document of the corresponding module.

## Who it is for and what you end up with {#goal}

It suits team leads, on-call owners and administrators responsible for the emergency response process. When you are done you will have:

- An on-call group and a schedule that is already rostering.
- An alert rule that notifies the schedule and escalates when nobody acknowledges.
- A trigger rule that merges alerts into an incident automatically, plus the fallback commander schedule.
- One incident that walked through "Open → Responding → Resolved → Closed", with a completed postmortem and at least one action item.

The incidents in this tutorial are real and S3 by default. S3 does not require a postmortem out of the box; step 3 changes its postmortem deadline to a value above 0 so that steps 6 and 7 can walk the complete postmortem flow.

## Before you start {#prerequisites}

- Alert notifications already arrive: a working notification channel, a data source and at least one alert rule. If not, do [Your first alert](tutorial-first-alert.md) first.
- Everyone taking part in on-call is already a system user, with the email and other delivery details filled in their profile, see [Create a user](system-user.md#create-user).
- Permissions: in On-call, "Groups" with "Create group", "Manage members" and "Manage schedules"; in Monitoring, "Alert Rules", "Escalation Policies" and "Alerts"; in Incidents, "Incident List" with "Create / promote incidents", "Handle incidents", "Publish updates" and "Write postmortems", plus the permissions of the "Trigger Rules" and "Settings" tabs of "Incident Settings". Permissions are described in [Permissions](oncall-overview.md#permissions) and [Where the pages are](incident-overview.md#pages).
- The alert evaluation engine and the notification pipeline are available, see [Dependencies and planes](system-config.md#components).

## Step 1: create an on-call group and a schedule {#oncall}

1. Open [Groups](/oncall/group), click "Create group" and fill the "Group name" and "Description". The group detail opens right after creation.
2. Switch to the "Members" tab, click "Add members", pick people under "Users" and choose "Member" or "Admin" as the "Role". Maintaining schedules requires you to be an "Admin" of the group.
3. Switch to the "Schedules" tab, click "New schedule" and fill in:
   - The schedule name, for example "Production on-call", and the "Time zone".
   - The rotation cycle and the "First handover".
   - "Rotation": click "Add a member to the end"; the order of the list is the rotation order.
   - "Backup": turn it on when a backup is needed; the list needs at least 2 people.
   - "Shift reminders": choose "At handover" or some time before.
4. Click "Create". Click "Preview" on the row and confirm the upcoming shifts look as expected.
5. Open [Calendar](/oncall/calendar), choose this group and schedule; "On call now" should show the current primary.

The starting person goes on duty at the "First handover"; for a new schedule it defaults to next Monday 10:00. When "On call now" shows "No one", later notifications and assignments that take the on-call person come up empty, so for practice set the first handover to a moment already in the past (for example today 00:00); someone is on duty right after creation. The fields are described in [Create a schedule](oncall-schedule.md#schedule).

> [!NOTE]
> When "On-call notifications cannot be delivered" appears above the "Schedules" tab of the group detail, Notifications has no route matching on-call events, or the route has no usable channel. In [Routes](/notify/rule/route), give the route whose event pattern is `oncall.*` (for example the built-in 「值班通知」) a target channel, or create such a route when it does not exist, see [On-call notifications](oncall-overview.md#notify).

## Step 2: make the alert notify the on-call person and escalate {#escalation}

Create the escalation policy first, then let the rule reference it.

1. Open [Escalation Policies](/monitor/escalation), click "New escalation policy" and fill the "Name".
2. Choose the "Owner group": pick the rule group of the alert rule; only rules of that group and its sub-groups can reference the policy.
3. Choose "Stack" for "Mode" and "Critical" for "Min severity".
4. Under "Levels" configure the first level: choose "Still unacknowledged" for "Trigger" and fill the minutes, for example 15; pick a schedule as the recipient and check "Backup only", or choose "On-call groups" to notify the admins of the group.
5. Click "Add level" for more levels; the minutes must increase level by level. Save.
6. Open [Alert Rules](/monitor/rule), edit the rule to put on call, and in the "Notification" section:
   - Choose "On-call schedules" under recipients and pick the schedule from step 1. Whoever is on duty at send time is notified.
   - Choose the policy just created under "Escalation policy".
7. Click "Simulate" and confirm in the result that the resolved recipients are the current on-call person and that the levels of the escalation policy are visible. Save the rule.

An escalation policy has no effect by itself; it works only once a rule references it. To change several rules at once, check them in the rule list and use "Set notification" and "Set escalation policy" under "Batch actions". Details in [Escalation policies](monitor-notify.md#escalation).

## Step 3: prepare the incident configuration {#incident-config}

1. Open [Settings](/incident/setting) and choose the schedule from step 1 as the "Default schedule" under "General". When neither the rule nor the business has a schedule, the commander is taken from it.
2. Under "Severity policy" on the same page, change "Postmortem (working days)" of the S3 row from 0 to a value above 0, for example 5. Out of the box only S1 and S2 require a postmortem; S3 and S4 are 0, meaning no postmortem. Without the change, an S3 incident opened from a critical alert is "Not required" right after resolution: no postmortem deadline appears, and closing does not ask for the postmortem first.
3. Look over "Respond within (min)" of each severity, adjust it to your team's agreement, then click "Save". It takes effect within about 30 seconds after saving.
4. To separate incidents by business, click "New business" in [Businesses](/incident/business), fill the "Code" and "Name", and choose the "Schedule" of the business. This step can be skipped for now.
5. Open [Routes](/notify/rule/route), find the route whose event pattern is `incident.*` (the built-in one is named 「故障管理通知」), and confirm it is enabled and has a usable target channel. Notifications about opening, escalation and updates of incidents all go out through this route, see [Notifications](incident-overview.md#notify).

The meaning and factory values of each item are in [Settings](incident-config.md#setting) and [Businesses](incident-config.md#business).

> [!NOTE]
> Changing the postmortem deadline affects only incidents resolved afterwards. Finish this step before putting the incident as resolved in step 6.

## Step 4: turn the alert into an incident {#create-incident}

There are two ways, and they can be used together.

### Promote manually from an alert {#from-alert}

1. Open [Alerts](/monitor/alert) and click "Detail" on an alert in the "Active" tab.
2. Find the "Incident" block in the detail and click "Promote to incident".
3. In the creation form "Title" and "Severity" are prefilled from the alert (a fatal alert prefills S2, critical S3, the rest S4); add "Summary" and "Responders" as needed; when "Commander" is left empty it is assigned from the schedule. This tutorial continues with S3.
4. After submitting, the alert is linked to the new incident automatically, the new incident appears in the "Incident" block, and its link opens the incident detail.

"Promote to incident" appears only while the alert is still firing and not yet linked to an active incident. To join an existing incident, click "Link to incident" next to it. With no suitable alert at hand, you can also click "New incident" in [Incident List](/incident/list) to open one manually, leaving "Severity" at the default S3, see [Create an incident](incident-handle.md#create).

> [!WARNING]
> Do not turn on the "Drill" switch while following this tutorial. A drill incident is always "Not required" for the postmortem after resolution, never escalates on overdue response, and is excluded from statistics — the escalation in step 5, the postmortem deadline in step 7 and the statistics in "Verify" would all be invisible. Use drill incidents only to get familiar with the pages.

### Open incidents automatically with a trigger rule {#by-rule}

1. Open [Trigger Rules](/incident/rule), click "New rule" and fill the "Rule name" and "Order".
2. "Match": choose "Critical" for "Minimum alert severity"; leave the rest empty, or restrict "Alert rule groups" and "Label matchers" as needed.
3. "Correlation & thresholds": choose the "Correlation keys", for example the alert rule; fill "Min alerts" as needed. Alerts below the threshold first become candidates.
4. "Incident": choose "Derived from alerts" for "Severity".
5. "Responders": choose the schedule from step 1 as the "Commander schedule", and turn on "Add backup on-call" as needed.
6. "Actions after opening": under "When all linked alerts recover" choose notify only, auto-mitigate or auto-resolve as needed.
7. Click "Replay test" to try the rule against the real alerts of the last 24 hours, confirm which groups "Would open" an incident and which only become candidates, then submit.

An alert matches rules by "Order" from small to large and hits only the first one. How to tune the threshold is in [Replay test](incident-config.md#rule-test); handling candidates is in [Handle candidates](incident-handle.md#candidate).

## Step 5: respond and coordinate {#respond}

Open [Incident List](/incident/list) and click the number or title in the "Active" tab to enter the incident detail.

1. Click "Respond" in the header and fill the "Note"; the status becomes "Responding". When an open incident passes the severity's response time with nobody responding, escalation notifications go out: level 1 notifies the backup of the schedule, and every response time after that adds one level, at most 3, see [Escalation on overdue response](incident-handle.md#escalation). Drill incidents do not escalate.
2. To involve more people, click "Manage responders" under "More"; for people who only need to know, use "Manage watchers".
3. Write comments on the "Timeline" tab to record the investigation and its conclusions, and click "Comment". Important records can be "Pin"ned.
4. Watch the merged alerts on the "Alerts" tab; on the "Impact & Changes" tab watch the affected resources and "Recent changes", and mark suspicious changes as "Suspected cause".
5. To sync progress externally, click "Publish update" on the "Updates & Sharing" tab, choose the "Type" and fill the "Content".

Except "Respond", these actions require both the corresponding button permission and that you are the commander or a responder of the incident, see [Roles in an incident](incident-overview.md#roles). How each tab works is in [Incident detail](incident-handle.md#detail).

## Step 6: resolve and close {#resolve}

1. When the impact has stopped but the root cause is not fixed, click "Mitigated" and fill a note. This step can be skipped.
2. When the problem is fully handled, click "Resolve"; the "Note" is required, and a "Root cause" category can be chosen. The status becomes "Resolved".
3. Look at the "Postmortem" row of the overview: after step 3 changed the S3 deadline it should be "Pending". When it is "Not required", the postmortem deadline of this incident's severity is 0, or the incident is a drill, see [Postmortem status](incident-overview.md#review-status).
4. After completing the postmortem of the next step, the commander or an administrator clicks "Close".

When the postmortem status is "Pending" or "Drafting", closing shows a prompt; "Force close" must be turned on and a reason filled before it submits. You can click "Close" now to see the prompt, then cancel. A resolved incident can be "Reopen"ed within the reopen window. How the buttons change with the status is in [Move the status forward](incident-handle.md#transition).

## Step 7: postmortem and action items {#postmortem}

1. Open the "Postmortem" tab of the incident detail; the top shows the postmortem status "Pending" and the deadline. The deadline counts in working days from the resolution.
2. Choose the "Root cause category" and fill the sections: summary, impact, timeline, root cause, trigger, detection, handling, what went well, what went wrong. "Generate timeline" fills the "Timeline" section from the incident timeline.
3. Click "Save"; the postmortem status becomes "Drafting".
4. Below the tab click "New action item" and fill the title, "Type", "Owner" and "Due date". To hand it to the ticket system for tracking, use "Create ticket".
5. When the content is confirmed, click "Complete". At least one of "Summary" and "Root cause" must be filled. Completing produces an immutable version and locks editing; the postmortem status becomes "Completed", and later changes go through "Revise".
6. Back in the header click "Close"; this time no forced close is required.

Details in [Postmortem](incident-handle.md#postmortem) and [Action items](incident-handle.md#action-item).

## Verify {#verify}

- "On call now" of [Calendar](/oncall/calendar) shows the primary.
- In the "Timeline" of the alert detail, the notification record comes from the rule's recipients and the receiver is whoever was on duty; after staying unacknowledged past the configured time, the event shows "Escalated to level 1".
- The incident's notification group or commander received the incident-opened notification.
- In the "All" tab of [Incident List](/incident/list), this incident's status is "Closed" and the "Postmortem" column is completed.
- The action item just created is visible under "Action items" of the [Postmortem Board](/incident/review).
- The MTTA and MTTR of this incident appear under "Efficiency" of [Incident Stats](/incident/stats). Drill incidents are excluded.

## When something goes wrong {#troubleshoot}

| Symptom                                             | Look at                                                                             |
| --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| The on-call person got no alert notification        | [No notification received](monitor-notify.md#faq-no-notice)                         |
| The on-call person got no shift reminder            | [The on-call person got no shift reminder](oncall-schedule.md#faq-no-remind)        |
| Alerts arrived but no incident opened               | [Alerts arrive but no incident opens](incident-config.md#faq-no-incident)           |
| The incident has no commander                       | [The incident has no commander](incident-config.md#faq-no-commander)                |
| No incident notifications arrived                   | [No incident notifications arrived](incident-handle.md#faq-notify)                  |
| The postmortem tab says "Not required"              | [The postmortem tab says Not required](incident-handle.md#faq-no-review)            |
| Cannot see buttons such as "Resolve" or "More"      | [Cannot see buttons](incident-handle.md#faq-buttons)                                |
| Closing says the postmortem must be completed first | [Closing says the postmortem must be completed first](incident-handle.md#faq-close) |

## Next steps {#next}

- Overrides for leave and business trips, and sharing the calendar externally: [Schedules and overrides](oncall-schedule.md)
- Turning jobs and workflows into playbooks, and proposing, approving and running remediation proposals in incidents: [Playbooks](incident-config.md#playbook) and [Proposals](incident-handle.md#proposal)
- Letting external systems open incidents, or pushing incident events to external systems: [Sources & Webhooks](incident-config.md#source)
- A status page for customers or the business that needs no sign-in: [Share links](incident-handle.md#share)
- Reducing useless alerts with mutes and inhibition, avoiding unnecessary incidents: [Handling alerts](monitor-alert.md)
