# Tutorial: your first alert

This tutorial walks you through the whole path from zero: create a notification channel and its route, connect a metrics data source, write an alert rule, and confirm the notification really reaches someone. It strings together actions from the [Notifications](notify-overview.md) and [Monitoring](monitor-overview.md) modules; each step links to the detailed page in the corresponding document.

## Who it is for and what you end up with {#goal}

It suits the administrator or operations engineer configuring Monitoring for the first time. When you are done you will have:

- A channel that passed a test, and a notification route that brings Monitoring events to it.
- A data source with a successful connection.
- An enabled alert rule whose recipient is yourself.
- A test notification tagged `[TEST]`, proving the whole chain from rule to channel works.

## Before you start {#prerequisites}

- A Prometheus-compatible query endpoint (Prometheus or VictoriaMetrics both work) that the platform's network can reach. Monitoring does not collect metrics; it only queries data sources you already have.
- A working delivery outlet: the credentials of a group robot (DingTalk, WeCom or Feishu), or an SMTP mail server. A group robot is recommended for the first pass because it needs no extra recipient configuration.
- Permissions: in Notifications, the "Channels" and "Routes" pages with their create permissions and "Send Test Event"; in Monitoring, "Datasource Management" and "Alert Rules" with "Create alert rule", "Simulate alert rule" and "Alerts". Permissions are granted in [Roles](/system/role), see [Grant permissions to a role](system-role.md#grant).
- Only a super administrator can create top-level rule groups. If you are not one, have an administrator create the group first and grant your role "Manage", see [Rule groups and access](monitor-rule.md#groups).
- The alert evaluation engine and the notification pipeline must be available. If you have the permission, confirm this under "Dependencies and planes" in [System Status](/system/status), see [Dependencies and planes](system-config.md#components).

## Step 1: create a notification channel {#channel}

1. Open [Channels](/notify/channel) and click "Create channel".
2. Fill in "Channel name"; leave "Business" empty (that is `default`).
3. Choose the "Channel type" and fill in its configuration and credentials:
   - Group robot: fill in the robot credentials; when the robot enables signing or signature verification, also fill in the "Signing secret".
   - Email: fill in "SMTP server", "Port", "From address" and "SMTP password", and so on.
4. Leave the three rate-limit fields empty, confirm the "Enabled" switch and submit.

The channel type and business cannot be changed after creation. The fields of each type are described in [Create a channel](notify-channel.md#create-channel).

## Step 2: configure a notification route {#route}

A channel with no route pointing at it receives nothing. You need two routes here: one for Monitoring, and one dedicated to testing the channel.

1. Open [Routes](/notify/rule/route). If the list already contains a route whose event pattern is `monitor.alert.*` (for example the built-in 「监控告警通知」), click "Edit", add the channel created in the previous step under "Target channels" and submit, then jump to step 6; otherwise click "Create route".
2. Fill the "Event pattern" with `monitor.alert.*` and a "Name" as you like.
3. Leave "Min severity" and "Priority" at their defaults.
4. Select the channel from the previous step under "Target channels".
5. Confirm "Enabled" and submit.
6. Click "Create route", fill the "Event pattern" with `notify.test`, select the same channel under "Target channels", and submit.

A fresh installation already lists the built-in routes of every module; Monitoring uses three of them: 「监控告警通知」 (`monitor.alert.*`), 「监控告警订阅通知」 (`monitor.subscription.*`) and 「监控平台自监控通知」 (`monitor.engine.*`). No channel is available at installation time, so their "Target channels" are empty and nothing is delivered. This tutorial only needs the first one; when you later use alert subscriptions or receive platform self-monitoring notifications, add the channel to the other two in the same way, see [Routes used by Monitoring](monitor-notify.md#routes).

> [!NOTE]
> When the target channel is an email channel, the route must configure "Fixed recipients" or turn on "Add subscribers"; otherwise the email has no recipient address. Group robot and webhook channels are their own recipient and can leave it empty. See [Create a route](notify-rule.md#route-create).

The three ways to write an event pattern are in [Event patterns](notify-overview.md#event-pattern).

> [!NOTE]
> Channels and routes take up to about 10 seconds to be read by the notification service after saving. If you test immediately, the test event may end up "Routing failed" because the new route is not yet visible; wait a moment before the next step.

## Step 3: test the channel {#test-channel}

1. Go back to [Channels](/notify/channel) and click "Test" on the channel's row.
2. Keep "Event type" at the default `notify.test` in the dialog, leave the rest at their defaults, and click "Send".
3. On success the dialog shows the event ID. Check the group (or the mailbox) for a message titled "Notify channel connectivity test".

If nothing arrives, click the event ID to jump to [Dispatches](/notify/trace/dispatch) and inspect the delivery result, or follow [Locate step by step](notify-rule.md#trace-steps). Two common cases:

- The event in [Events](/notify/trace/event) is "Routing failed": the `notify.test` route from the previous step has not taken effect yet (wait 10 seconds), is disabled, or does not include this channel under "Target channels".
- A prompt says the action is too frequent: a channel can only be tested once every 10 seconds; wait and retry.

How the test works is in [Test a channel](notify-channel.md#test).

## Step 4: add a data source {#datasource}

1. Open [Datasource Management](/monitor/datasource) and click "New datasource".
2. Fill in "Name" and "Query URL". The query URL is the base address without `/api/v1/query`, for example `http://prometheus.example.com:9090`.
3. Choose the "Auth": "None", "Basic" or "Bearer".
4. Turn on "Default" so new rules and Explore select it by default; confirm "Enabled" and save.
5. Click "Test connection" on the row; "Connected" is all you need.

Then open [Explore](/monitor/explore) to confirm the data source returns data: select it, enter the expression below and click "Run query".

```bash
up
```

If the result lists series, the data source works. The remaining options are in [Add a data source](monitor-rule.md#datasource).

## Step 5: create a group and a rule {#rule}

1. Open [Alert Rules](/monitor/rule). When the "Rule groups" panel on the left has no group yet, click the plus next to the panel title to create a top-level group.
2. Click "Create rule".
3. "Basics": fill the "Rule name", for example "Scrape target down", and choose the "Rule group".
4. "Datasource & queries":
   - Under "Datasource scope" choose "Selected datasources" and check the data source from the previous step.
   - Under "Queries & severity" enter the PromQL below and choose severity "Warning". Click "Validate" to check the syntax and "Preview data" to see the current result.
   - Leave "Evaluation interval" and "Pending duration" at their defaults.
5. Leave "Active hours" at its default, that is "Always active".
6. "Event content": "Annotations" already contains a prefilled entry named `summary` with an empty value. The value cannot be empty, or both "Simulate" and saving are blocked by form validation. Fill the value with explanatory text (see the example below); when no annotation is needed, remove the row with the delete icon at its end.

The PromQL of step 4:

```bash
up == 0
```

This expression means: whenever a scrape target is down there is a result, and a result counts as abnormal. When all targets are healthy "Preview data" returns nothing, which is expected.

The `summary` value of step 6 can be filled like this, so the notification carries the address of the lost target:

```text
{{ $labels.instance }} scrape target is down
```

Do not save yet; continue with the notification settings. The meaning of each field is in [Create a rule](monitor-rule.md#create-rule).

## Step 6: set the recipients {#notify}

In the "Notification" section of the same rule form:

1. Under recipients choose "Users" and select yourself.
2. Confirm "Notify on recovery" is on (it is on by default for a new rule), so you receive one more notification when the alert recovers.
3. Leave "Repeat interval" and "Max notifications" at their defaults, and leave "Escalation policy" empty.

The rule only decides who is notified and how many times; which channel delivers it and what the content looks like is decided by Notifications, that is, the route from step 2. When using an email channel, first confirm your own email is filled in [Account Settings](/account/settings). All options are in [Notification settings in a rule](monitor-notify.md#rule-notify).

## Step 7: simulate {#simulate}

"Simulate" runs the complete processing with the current form content; no save is needed first.

1. Click "Simulate" at the bottom of the rule form. When the form has items that fail validation the simulation dialog does not open; the failing items show messages underneath instead. Fix them as prompted and click again. The data source is preselected and usually needs no change.
2. When the query currently returns nothing (no target is down), fill "Sample labels" and "Sample value" to synthesise an event, for example label name `instance`, label value `demo`, value `0`.
3. Keep "Dry run" on and click "Run simulation".
4. Watch "Stages". Following this tutorial, the normal result is:

   | Stage                            | Result  | Note                                                                                                    |
   | -------------------------------- | ------- | ------------------------------------------------------------------------------------------------------- |
   | Query                            | Warning | The query returned no series; the event was synthesised from samples. With a target down this is "Pass" |
   | Effective time                   | Pass    |                                                                                                         |
   | Relabeling                       | Skipped | The rule configures no relabeling                                                                       |
   | Resource match & enrichment      | Warning | The sample label `instance=demo` matches no CMDB resource; does not affect the notification             |
   | Conditional drop, resource scope | Skipped | The rule configures none                                                                                |
   | Severity inhibition              | Skipped | The rule has a single severity                                                                          |
   | Rule & topology inhibition       | Pass    |                                                                                                         |
   | Mute                             | Pass    |                                                                                                         |
   | Recipients & subscriptions       | Pass    | One recipient resolved; "Recipients" below shows yourself                                               |
   | Send test notification           | Skipped | Dry run sends nothing                                                                                   |

   "Warning" is informational and does not indicate a problem. What needs handling is "Blocked" and "Error", plus the "Warning" on the "Recipients & subscriptions" row.
5. If "No notification route matches the alert events of this rule" appears, go back to step 2 and check whether the `monitor.alert.*` route is enabled, whether its business is `default`, and whether "Min severity" is above the rule's severity. This check only looks for a matching route, not for a channel in it, so also confirm yourself that "Target channels" contains your channel.
6. Turn off "Dry run", click "Send for real" in the confirmation dialog, then click "Run and send a test notification". The system really sends one notification titled with `[TEST]` to the resolved recipients, the "Send test notification" row becomes "Pass", and the switch returns to dry run automatically.
7. Close the simulation dialog and save the rule.

The stages are described in [Simulate](monitor-rule.md#simulate).

## Verify {#verify}

- The channel received two messages: the "Notify channel connectivity test" from step 3 and the `[TEST]` test notification from step 7.
- In the [Alert Rules](/monitor/rule) list, the rule's "Last evaluation" has a value after one evaluation interval, which means the engine runs it on schedule. When no target is down, `up == 0` returns no series and this column shows "No data". For an expression with a threshold, "No data" means no anomaly; it is normal, see [Last evaluation is no data](monitor-rule.md#faq-nodata).
- The event you just created is in [Events](/notify/trace/event) with routing status "Routed".

To see a real alert event, temporarily change the rule expression to one that always has a result, wait one evaluation interval and check the "Active" tab of [Alerts](/monitor/alert); open "Detail" and confirm the timeline contains a notification record.

```bash
vector(1)
```

> [!WARNING]
> Remember to change the expression back to `up == 0` after verifying. When a rule is disabled or deleted, its active alerts close with it and no recovery notification is sent.

## When no notification arrives {#troubleshoot}

Check segment by segment from the alert side towards the notification side:

| Symptom                                                                  | Look first at                                                                                                                           |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| No alert at all in [Alerts](/monitor/alert)                              | The rule's "Evaluation records", see [Rule enabled but no alerts](monitor-rule.md#faq-no-alert)                                         |
| Alerts exist, timeline says "Muted" or "Inhibited"                       | [Mute rules](monitor-alert.md#silence) and [Inhibit rules](monitor-alert.md#inhibit)                                                    |
| Timeline has a notification record, but you are not among the recipients | The rule's recipients, subscription conditions, and who was on duty in the schedule                                                     |
| Timeline shows "No recipients" or "Notification was not delivered"       | [Routes](/notify/rule/route) and [Channels](/notify/channel)                                                                            |
| The event in [Events](/notify/trace/event) is "Routing failed"           | Whether the route's event pattern, min severity, label matching and business agree, and whether the target channel is enabled           |
| The event is "Silenced"                                                  | The [silence rules](notify-rule.md#silence) of Notifications                                                                            |
| The dispatch is "Retrying" or "Dead letter"                              | "Last error"; usually wrong credentials, an unreachable address or rate limiting, see [Locate step by step](notify-rule.md#trace-steps) |
| No evaluation records at all                                             | Whether the evaluation engine is healthy in [Engine Status](/monitor/engine)                                                            |
| "Simulate" or saving fails form validation                               | Whether an empty-valued `summary` row is left in "Annotations", see [Step 5](#rule)                                                     |
| The channel test event is "Routing failed"                               | Whether the `notify.test` route has taken effect (wait 10 seconds after saving) and includes the tested channel                         |

The complete check order on the alert side is in [No notification received](monitor-notify.md#faq-no-notice).

## Next steps {#next}

- More rule options, importing existing Prometheus rules or using built-in templates: [Datasources and rules](monitor-rule.md)
- Claiming and closing alerts, reducing noise with muting and inhibition: [Handling alerts](monitor-alert.md)
- Alerts reaching the on-call person, escalating when nobody reacts: [Notification and escalation](monitor-notify.md), or continue with the next tutorial [From alert to postmortem](tutorial-alert-to-incident.md)
- Customising notification titles and bodies: [Notification templates](notify-channel.md#template)
- Routing by severity and grouping similar notifications: [How to write routes](notify-rule.md#route-examples)
