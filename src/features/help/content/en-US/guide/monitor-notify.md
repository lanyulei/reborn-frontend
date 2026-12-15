# Notification and escalation

Who a notification reaches is decided by three settings together: the recipients in the alert rule, alert subscriptions, and escalation policies. This page covers each, and where they hand over to Notifications. For concepts see [Monitoring overview](monitor-overview.md).

## Who is notified {#who}

| Source             | Where it is configured                                          | Suited to                                                |
| ------------------ | --------------------------------------------------------------- | -------------------------------------------------------- |
| Rule recipients    | The rule's "Notification" section                               | People responsible for the rule                          |
| Alert subscription | [Subscriptions](/monitor/subscription)                          | People, schedules or groups watching but not responsible |
| Escalation policy  | [Escalation Policies](/monitor/escalation), referenced by rules | People to notify when an alert stays unhandled           |

The three do not affect each other and can be in effect at the same time. In the "Timeline" of the event detail, every notification states its source: the rule's recipients, a subscription, or an escalation policy.

When they notify:

| Source             | When it notifies                                                                                                                                       | When it does not                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Rule recipients    | Once on firing; repeats at the "Repeat interval" while firing; once more on recovery with "Notify on recovery" on                                      | While muted or inhibited; no repeats after acknowledgement; no repeats past "Max notifications"                                           |
| Alert subscription | Follows the rule's notifications: matched subscriptions receive the firing and recovery notifications; ones with "Follow repeats" also receive repeats | When that notification was not sent (muted, inhibited, or "Notify on recovery" off); when the receiver already got this very notification |
| Escalation policy  | When the alert stays unacknowledged or unresolved for each level's minutes, plus each level's own repeat reminders                                     | While muted or inhibited; below the policy's "Min severity"; after the alert resolves or closes                                           |

Alerts closed manually, or closed because the rule was disabled or deleted, send no recovery notification.

Monitoring only decides who is notified and how many times. Which channel delivers it and what the content looks like is decided by Notifications: channels in [Channels](/notify/channel), routes in [Routes](/notify/rule/route).

The receivers Monitoring resolves are users. What actually reaches them depends on the channel type in the route:

| Channel type                | Who receives it                                                                                                                                                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Email                       | The email in the receiver's profile. No email, no message                                                                                                                                                                                    |
| DingTalk, WeCom, Feishu bot | The group bound to the channel. Everyone in the group sees it regardless of who the receiver is; one notification is sent once per bot channel                                                                                               |
| Webhook                     | The URL configured on the channel                                                                                                                                                                                                            |
| SMS, voice call             | The phone number in the receiver's profile. No number, no call; one number is not notified repeatedly, and unsent messages are dropped once the alert is acknowledged or resolved, see [SMS and voice call notifications](notify-telecom.md) |
| Plugin                      | Sent to the group identifier when the subscription fills "Chat groups", otherwise to the route's "Fixed recipients" or the channel's default target                                                                                          |

The [Subscriptions](/notify/subscription) page of Notifications has no effect on alert notifications that carry receivers: when the event has its own recipients, email goes to them only, ignoring the route's "Fixed recipients" and "Add subscribers". Only when a rule's recipients are all empty (the event carries none) do the route's "Fixed recipients" and the users subscribed to this event type in Notifications decide who gets the email. The note on the alert subscription page (the yellow question mark above the list, expanded on hover) says the receiving channel is set in Subscriptions; the actual behaviour is as described here.

> [!WARNING]
> When no route in Notifications matches monitoring alert events, or the matching route has no usable channel, notifications are not delivered even if the rule fires. After creating a rule, confirm with "Simulate", see [Simulate](monitor-rule.md#simulate).

## Routes used by Monitoring {#routes}

Monitoring produces four kinds of notification events, each needing a matching route. Three routes are built in at installation, all with the business `default`:

| Notification                           | Event types                                                    | Built-in route                                          |
| -------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------- |
| Rule firing, repeat, recovery          | `monitor.alert.firing`, `monitor.alert.resolved`               | 「监控告警通知」, matching `monitor.alert.*`            |
| Escalation                             | `monitor.alert.escalated`                                      | As above                                                |
| Alert subscription notifications       | `monitor.subscription.firing`, `monitor.subscription.resolved` | 「监控告警订阅通知」, matching `monitor.subscription.*` |
| Platform self-monitoring notifications | `monitor.engine.*`                                             | 「监控平台自监控通知」, matching `monitor.engine.*`     |

Things to note:

- The "Target channels" of the built-in routes include only the email and group-bot channels enabled under the business `default` at the moment of installation. A fresh installation has no channel at all, so all three routes have empty target channels and deliver nothing. After creating channels, open "Edit" on each in [Routes](/notify/rule/route) and add them to "Target channels".
- Subscription notifications are not covered by `monitor.alert.*`. With a channel added only to 「监控告警通知」, the rule's recipients are notified but subscribers are not; add a channel to 「监控告警订阅通知」 too.
- All four event types ship with their own templates (viewable and editable in [Templates](/notify/rule/template)); no template needs to be created.
- Routes and channels take effect within about 10 seconds of saving.

### Platform self-monitoring notifications {#self-monitor}

When the evaluation engine finds a datasource persistently unavailable, or a rule persistently failing, and when they recover, it sends one notification each. No rule is needed, but the route 「监控平台自监控通知」 needs a channel.

| Event type                            | When it is sent                                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------- |
| `monitor.engine.datasource_down`      | Datasource probing failed continuously for 5 minutes                                        |
| `monitor.engine.datasource_recovered` | The datasource above became available again                                                 |
| `monitor.engine.rule_failing`         | A rule had query errors on a datasource for 10 minutes with at least 3 consecutive failures |
| `monitor.engine.rule_recovered`       | The rule above evaluates normally again                                                     |

The durations and counts in the table are defaults; the evaluation engine's deployment configuration decides.

The recipients are the active users under the roles named in the deployment configuration (`monitor.engine_notify_roles`); with nothing configured (the default) they are all active super administrators, so a fresh installation needs no change. Only when both resolve to nobody does the event carry no recipient, and the route's "Fixed recipients" and subscribers decide. With a group-bot channel it goes straight to the group. On a fresh installation this route's "Target channels" is empty — add a channel before anything is delivered, see [Routes used by Monitoring](#routes). The current troubles are also visible in the "Unhealthy datasources" and "Rules that keep failing" tables of [Engine Status](/monitor/engine).

## Notification settings in a rule {#rule-notify}

When creating or editing a rule in [Alert Rules](/monitor/rule), the "Notification" section has these options:

| Field                | Description                                                                                                                                   | Default and limits                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| "Users"              | Pick users directly                                                                                                                           | At most 50                                                   |
| "On-call schedules"  | Resolved to whoever is on call when the notification is sent; schedules are maintained in [Groups](/oncall/group)                             | At most 20                                                   |
| "Department leaders" | Notifies the leaders of the selected departments                                                                                              | At most 20 departments                                       |
| "Notify on recovery" | Whether a recovery notification is sent when the alert resolves                                                                               | On by default when creating                                  |
| "Repeat interval"    | Notify again at this interval while the alert keeps firing                                                                                    | Default 0 (no repeat), otherwise 5 to 10080 minutes (7 days) |
| "Max notifications"  | Cap on notifications per event, including the first, excluding recovery and escalation                                                        | Default 0 (unlimited), at most 1000                          |
| "Escalation policy"  | Pick a policy; empty means no escalation. Global policies and the rule group's (and its ancestors') are offered, so pick the rule group first | No escalation by default                                     |
| "Grouping labels"    | Label names used to group notifications, for example datacenter, service; empty groups the rule's events together                             | At most 10                                                   |

The three recipient kinds can be combined; resolved users are deduplicated and each receives one copy; disabled users receive nothing.

A few sending rules:

- The recovery notification goes only where this alert was notified: an alert muted or inhibited from start to end, with no notification ever sent, gets none on recovery either; neither does one still muted or inhibited at the moment of recovery.
- Repeats stop when the alert is acknowledged and resume at the interval after unacknowledging.
- After a mute or inhibition is lifted while still firing, one new notification is sent immediately, without waiting for the repeat interval.
- When the first dispatch fails the system retries automatically; meanwhile the top of the detail shows "The notification was not delivered; it will be retried automatically".
- For the "View detail" link in a notification to open from outside, configure the frontend site URL at deployment (`monitor.site_url`); without it the link is an in-site relative path.

With all recipients empty, the rule's alert events carry no recipient and the notification routes decide who is notified: group bots post to their group as usual, and email goes to the route's "Fixed recipients" and the subscribers in Notifications.

When the schedule or department candidates fail to load (usually no view permission for on-call or departments), the form says so and keeps the selected items.

Also, turning on "Notify resource owner" in the rule's "Linked resource (CMDB)" adds the linked resource's owner to the recipients, see [Advanced configuration](monitor-rule.md#advanced).

To change the notification settings or escalation policy of many rules at once, select them in the rule list and use "Set notification" and "Set escalation policy" under "Batch actions". In a batch, recipients are replaced as a whole and "Notify resource owner" on the rules is turned off too; turn it back on individually for rules that need it.

## Alert subscriptions {#subscription}

[Subscriptions](/monitor/subscription) sits under the "Notification Policies" menu and needs the "Subscriptions" permission. It subscribes you to alerts you do not own but want to watch, independent of each rule's recipients.

Confirm two things before starting:

- You have at least "Read only" access to the rule groups you want to subscribe to; otherwise the groups cannot be selected.
- The route in [Routes](/notify/rule/route) matching `monitor.subscription.*` (the built-in 「监控告警订阅通知」) has a usable channel. Subscription notifications do not travel the rule route, see [Routes used by Monitoring](#routes).

Creating, editing / toggling and deleting need the "Create alert subscription", "Edit / enable / disable alert subscriptions" and "Delete alert subscription" button permissions.

### Create a subscription {#create-subscription}

1. Click "New subscription" and fill the "Name".
2. Fill the filters; they are ANDed together:

   | Field            | Description                                                                                      | Default and limits                         |
   | ---------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
   | "Rule groups"    | Only groups you can access; selecting a parent includes all its subgroups                        | Required, at most 50                       |
   | "Rules"          | Subscribe only to these rules' alerts                                                            | Empty means any, at most 200               |
   | "Datasource"     | Subscribe only to alerts on these datasources                                                    | Empty means any, at most 50                |
   | "Severities"     | Multi-select                                                                                     | Required, all four preselected on creation |
   | "Events"         | "Firing" and "Resolved"                                                                          | At least one                               |
   | "Label matchers" | Match on event labels, both series labels and the rule's extra labels, same syntax as mute rules | Empty means any, at most 20 rows           |

3. Pick the receivers, at least one:
   - "Notify me".
   - "Users" (at most 50), "On-call schedules" (at most 20) or "Chat groups": subscribing on behalf of others, schedules or groups requires "Manage" on the selected groups. Chat groups take identifiers starting with `$`, for example `$group:ops`, at most 10; identifiers only matter for plugin channels in Notifications — the built-in group-bot channels always post to the group they are bound to.
4. "Follow repeats": off by default — one notification on first firing and one on recovery; on, every repeat notification of the rule also notifies.
5. Confirm the "Enabled" switch (on by default), click "Preview matches" to see how many currently active alerts and alerts from the last 24 hours of history would match, and save.

After saving, when a matching alert fires or resolves the receivers get a notification with "Subscription" in the title, and the timeline of the event detail names the subscription as its source.

Subscription notifications follow the rule's, so subscribers miss them in a few cases:

- While the alert is muted or inhibited, the rule does not notify and neither does the subscription.
- With the rule's "Notify on recovery" off, subscribing to "Resolved" still yields no recovery notification.
- A receiver who is already one of the rule's recipients, or already got this very notification from an earlier subscription, does not get it twice.
- Escalation notifications go only to the escalation policy's recipients, not to subscribers.
- When the subscription's owner loses access to the alert's group, that group's alerts no longer go to this subscription.

With no rule, datasource or label restriction, the form warns that you will receive every alert of these severities in the selected groups; make sure that is the scope you want.

> [!TIP]
> "Subscribe to similar" in the alert detail prefills the filters from that alert — faster than filling them by hand, see [Mute and subscribe to similar alerts](monitor-alert.md#quick-actions).

### Manage subscriptions {#manage-subscription}

The toolbar dropdown switches between "My subscriptions" and "All subscriptions": "My subscriptions" are the ones you created; "All subscriptions" covers everyone within your group access and adds an "Owner" column. The list filters by subscription name, rule group and enabled state. The "Filter" and "Receivers" columns summarise the subscription; "Last hit" and "Hits (7 days)" help judge whether it is still useful, and never-matched ones show "Never".

| Action               | Button permission                             | Notes                                                                                     |
| -------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| "Edit"               | "Edit / enable / disable alert subscriptions" | Change the filters, receivers and behaviour                                               |
| "Disable" / "Enable" | "Edit / enable / disable alert subscriptions" | Disabling asks for confirmation; receivers stop getting notifications; re-enable any time |
| "Delete"             | "Delete alert subscription"                   | Asks for confirmation; receivers stop getting notifications                               |

All three require being the subscription's owner or having Manage access to all of its groups; otherwise the buttons are greyed out.

When a group shows "The owner can no longer access this group; its alerts are no longer sent to this subscription", the owner has lost access to that group — grant it again or adjust the subscription.

## Escalation policies {#escalation}

[Escalation Policies](/monitor/escalation) sits under the "Notification Policies" menu and needs the "Escalation Policies" permission. It defines how, while an alert stays unacknowledged or unresolved, more people are notified level by level over time. A policy does nothing by itself; it takes effect only when referenced by an alert rule.

Who can maintain them:

| Action | Button permission          | Additional requirement                                                          |
| ------ | -------------------------- | ------------------------------------------------------------------------------- |
| Create | "Create escalation policy" | Be a super administrator, or have "Manage" on at least one rule group           |
| Edit   | "Edit escalation policy"   | "Manage" on the policy's owner group; global policies only super administrators |
| Delete | "Delete escalation policy" | As edit, and the policy must not be referenced by any rule                      |

When a requirement is not met the button is greyed out with "Requires Manage access to the rule group".

### Create an escalation policy {#create-escalation}

1. Click "New escalation policy", fill the "Name" (at most 128 characters, unique within the same scope) and the optional "Description" (at most 255 characters).
2. Pick the "Owner group": rules in this group and its subgroups can reference the policy. Empty means a global policy, which only super administrators can create. The owner group cannot be changed after creation.
3. Pick the "Mode", "Stack" by default:
   - "Stack": after escalating, earlier levels and the rule recipients' repeat reminders continue as before.
   - "Take over": after escalating only the current level is reminded; the recovery notification still goes to everyone notified.
4. Pick the "Min severity", "Info" by default, meaning every severity escalates: events below it do not. With "Critical", only critical and above escalate.
5. Configure each level under "Levels"; click "Add level" to add (a new level defaults to "Still unacknowledged", 15 minutes more than the previous):
   - "Trigger": "Still unacknowledged" or "Still unresolved", with the minutes. Minutes count from the first firing and must increase level by level.
   - Recipients, at least one kind: "On-call schedules" (with a "Backup only" checkbox), "On-call groups" (notifies the group's admins), "Department leaders" (this department, or n levels up), "Users".
   - "Repeat interval": 0 means no repeat, otherwise 5 to 10080 minutes.
   - "Max notifications": including the one sent on escalation; 0 means unlimited.
6. Below the form an estimate appears: with the current configuration, how many notifications an alert nobody handles gets at most in 24 hours, broken down by level. Above 50 it warns that notifications are too frequent — lengthen the repeat interval or set a max.
7. Confirm the "Enabled" switch (on by default) and save.

Ranges of the fields:

| Item                   | Range                                          |
| ---------------------- | ---------------------------------------------- |
| Levels                 | At least 1, at most 10                         |
| "Minutes"              | 1 to 10080, strictly increasing                |
| Each recipient kind    | At most 20 items; a schedule appears only once |
| Department "Levels up" | 0 (this department) to 5                       |
| "Repeat interval"      | 0, or 5 to 10080 minutes                       |
| "Max notifications"    | 0 to 100, 0 meaning unlimited                  |

Example: a "Critical" alert nobody handles should remind the backup on-call after 15 minutes and notify the department leader after 60 minutes without recovery.

| Level | Trigger                   | Recipients                      | Repeat interval | Max notifications |
| ----- | ------------------------- | ------------------------------- | --------------- | ----------------- |
| 1     | Unacknowledged for 15 min | Schedule, "Backup only" checked | 30              | 3                 |
| 2     | Unresolved for 60 min     | Department leaders              | 0               | 0                 |

The effect: 15 minutes after the alert first fires with nobody acknowledging it, level 1 escalates, the backup on-call is notified, then reminded every 30 minutes, at most 3 times; once acknowledged, level 1 stops. Regardless of acknowledgement, once 60 minutes pass without recovery, level 2 escalates and the department leaders are notified once. Escalation stops when the alert resolves or is closed.

How escalation proceeds:

| Case                                         | Result                                                                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| A level's minutes are reached                | "Still unresolved" levels escalate directly; "Still unacknowledged" levels only when nobody has acknowledged                                      |
| The alert is acknowledged                    | "Still unacknowledged" levels stop notifying; "Still unresolved" levels continue. After unacknowledging, the "Still unacknowledged" levels resume |
| The alert is muted or inhibited              | No escalation or notification meanwhile; after it is lifted, still-firing alerts continue from the levels already satisfied                       |
| The event's severity is below "Min severity" | No escalation                                                                                                                                     |
| The alert resolves or closes                 | Escalation stops. The recovery notification follows the rule's "Notify on recovery"                                                               |
| The policy is disabled                       | Rules referencing it stop escalating; the "Escalated to level N" mark already on events is kept                                                   |

### Manage escalation policies {#manage-escalation}

The list filters by name or description, owner group, "Scope" ("Global policies" or "Group policies") and enabled state. The "Levels" column summarises each level's trigger, recipients and repeat behaviour; "Notifications / 24h" is how many notifications the policy sends at most in 24 hours for an alert nobody handles, excluding the rule's own repeats.

When editing, the owner group cannot be changed and everything else can; enable and disable are the "Enabled" switch in the edit form. Deleting asks for confirmation; while still referenced the message is "The escalation policy is still referenced by {count} rule(s) and cannot be deleted" — switch or remove the policy in those rules first.

### Using escalation policies in rules {#use-escalation}

Pick the "Escalation policy" in the rule's "Notification" section, or select several rules and use "Set escalation policy" under "Batch actions".

After an escalation the alert event shows "Escalated to level N", and the timeline has an "Escalated" record.

Things to note:

- The list's "Rules" is the number of rules referencing the policy; with the Alert Rules menu permission you can open it to see which rules.
- After the policy is disabled, rules referencing it no longer escalate.
- An inhibited alert is not notified and not escalated while inhibited.
- After changing a rule's group in the form, if the new group cannot reference the previous policy, it is cleared and you are asked to pick again.

## FAQ {#faq}

### No notification received {#faq-no-notice}

Check in this order:

1. Open the alert's detail and read the "Timeline". A "Muted" or "Inhibited" record means a [noise reduction rule](monitor-alert.md#silence) stopped it.
2. The timeline has notification records but you are not among the receivers: check the rule's recipients, your subscription filters, and whether you were the person on call in the schedule at that moment.
3. The notification record shows "No recipients": nobody was resolved for this notification — the rule's recipients all empty, nobody on call, or no department leader set. Such a notification still goes to the route, and group-bot channels post to their group as usual.
4. The top of the detail says "The notification was not delivered; it will be retried automatically": no notification of this alert has been recorded yet, usually a dispatch failure from the alert side to Notifications. The system retries automatically; if it persists, check "Pending notifications" in [Engine Status](/monitor/engine) for a backlog and contact an administrator.
5. The timeline has a notification addressed to you but nothing arrived: open the delivery from the notification record (needs the view permission for dispatches), or follow [Locating step by step](notify-rule.md#trace-steps) in Notifications. Common causes:
   - The matching route has no channel. Rule and escalation notifications use the route matching `monitor.alert.*`, subscription notifications the one matching `monitor.subscription.*`, see [Routes used by Monitoring](#routes).
   - The route has only an email channel and your profile has no email. Fill it in [Account Settings](/account/settings).
   - The route uses a group-bot channel and the message went to the bound group, which you are not in.
   - The notification was stopped by a [silence rule](notify-rule.md#silence) in Notifications; the notification event's route status is "Silenced".
6. The alert does not exist at all: see [Rule enabled but no alerts](monitor-rule.md#faq-no-alert).

### No recovery notification received {#faq-no-recovery}

- The rule has "Notify on recovery" off. Subscribers' recovery notifications depend on it too.
- The alert was closed, not resolved: a manual close, or the rule disabled or deleted, sends no recovery notification.
- The alert was never notified at all (for example muted or inhibited throughout), or was still muted or inhibited at the moment of recovery.
- The subscription's "Events" does not include "Resolved".

### Too many notifications {#faq-too-many}

- Lengthen the rule's "Pending duration" and "Recovery hold" to cut flapping alerts.
- Lengthen the "Repeat interval" or set "Max notifications".
- Remove known noise with [mute rules](monitor-alert.md#silence) and [inhibit rules](monitor-alert.md#inhibit).
- Find the rules producing the most alerts in "Noisiest rules" of [Alert Statistics](/monitor/stats) and adjust them first.

### Do subscriptions follow rule repeats {#faq-follow-repeat}

Not by default. Subscriptions and the rule's recipients are independent notification sources; a subscription notifies once on first firing and once on recovery by default and does not follow the rule's repeats. Turn on "Follow repeats" when you want them followed.
