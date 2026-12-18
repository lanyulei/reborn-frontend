# Monitoring overview

Monitoring queries your metrics datasources on a schedule with the rules you write, raises an alert event when it finds an anomaly, and notifies people. It does not collect metrics: they still live in your existing Prometheus or VictoriaMetrics; this side only queries, evaluates, notifies and handles.

When the deployment enables self-monitoring (the compose observability component), the platform automatically registers a "Reborn self-monitoring" datasource and ships a set of built-in alert rules that only match the platform's own metrics — no external time-series store needed; platform alerts show up right after install. To monitor your own services, add your existing Prometheus / VictoriaMetrics under "Datasources".

## Concepts {#concepts}

- Datasource: a query URL compatible with the Prometheus API. Rules and Explore both run against datasources.
- Alert rule: one or several PromQL expressions with thresholds, plus the evaluation interval, recipients and other settings. Any result of the query counts as an anomaly.
- Rule group: rules are stored in a tree of groups. Which rules and alerts you can see, and whether you can change them, is granted per group to roles.
- Alert event: each series in a rule's query result is one alert object; an event is raised after the anomaly lasts for the "Pending duration". Events have three states: "Firing", "Resolved" and "Closed", see [Alert event states](#lifecycle).
- Severity: from low to high, "Info", "Warning", "Critical", "Fatal".
- Labels: event labels are the series labels merged with the rule's "Extra labels"; muting, inhibition and subscriptions all match on labels.
- Event fingerprint: an identifier computed from the rule, the datasource and the event labels. It never changes for the same alert object, and you can use it to look up every past alert of that object.
- Noise reduction rules: mute rules stop notifications for a period of time; inhibit rules stop related alerts while a source alert exists.
- Alert subscription: lets people who are not the rule's recipients also receive a class of alerts.
- Escalation policy: notifies more people, level by level, when an alert stays unacknowledged or unresolved for a long time.
- Recording rule: writes the result of a PromQL expression back to the datasource on a schedule as a new metric.

## Where the menus are {#menus}

Monitoring sits under the "Operations" group in the top navigation. The left menu is below; five of the entries open pages with tabs:

| Menu                                         | Tabs                                                                               | Purpose                                 |
| -------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------- |
| [Alerts](/monitor/alert)                     | Active, History                                                                    | View and handle alerts                  |
| [Alert Rules](/monitor/rule)                 |                                                                                    | Maintain rule groups and rules          |
| Noise Reduction                              | [Mute Rules](/monitor/mute/silence), [Inhibit Rules](/monitor/mute/inhibit)        | Reduce unnecessary notifications        |
| Notification Policies                        | [Subscriptions](/monitor/subscription), [Escalation Policies](/monitor/escalation) | Decides who else is notified            |
| Metrics                                      | [Explore](/monitor/explore), [Recording Rules](/monitor/record)                    | Query and precompute metrics            |
| Insights                                     | [Alert Statistics](/monitor/stats), [Engine Status](/monitor/engine)               | Overall alert picture and engine health |
| [Datasource Management](/monitor/datasource) |                                                                                    | Maintain metrics datasources            |

You only see the menus and tabs you have permission for.

## Permissions {#permissions}

What you can do is decided by two layers of permissions:

1. Menu and button permissions: checked onto roles in [Roles](/system/role). They decide whether a menu appears and whether buttons such as "New rule", "Acknowledge" or "Close manually" are shown.

   | Menu permission                                | Pages it covers                       | Button permissions under it                                                                                                                            |
   | ---------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | "Alerts"                                       | Alerts                                | Acknowledge / transfer alerts, comment on alerts, close alerts manually, create ticket from alert, save aggregate views                                |
   | "Alert Rules"                                  | Alert Rules                           | Create, edit / clone / move / roll back, delete, enable / disable, import, export alert rules; maintain rule groups, grant rule groups, simulate rules |
   | "Noise Reduction"                              | The Mute Rules and Inhibit Rules tabs | Create, edit, delete mute rules; create, edit, delete inhibit rules                                                                                    |
   | "Subscriptions"                                | Subscriptions                         | Create, edit / toggle, delete alert subscriptions                                                                                                      |
   | "Escalation Policies"                          | Escalation Policies                   | Create, edit, delete escalation policies                                                                                                               |
   | "Recording Rules"                              | Recording Rules                       | Create, edit / toggle, delete recording rules                                                                                                          |
   | "Datasource Management"                        | Datasource Management                 | Create, edit, delete datasources; test datasource connections                                                                                          |
   | "Explore", "Alert Statistics", "Engine Status" | Their own pages                       | None                                                                                                                                                   |

2. Group access: set on the rule groups on the left of [Alert Rules](/monitor/rule), at the levels "Read only" and "Manage". Read only can view the group's rules and alerts and acknowledge, transfer and comment on alerts; Manage additionally covers maintaining rules, mute rules, inhibit rules, escalation policies and recording rules, closing alerts manually and creating tickets. Each action still needs its own button permission. Granting a group includes all of its subgroups.

A button that is shown but greyed out with "Requires Manage access to the rule group" means you have the button permission but not enough group access for the group this record is in. How to grant group access is in [Rule groups and access](monitor-rule.md#groups).

## From a datasource to a notification {#path}

On first use, walk through the steps in this order:

1. Add a datasource in [Datasource Management](/monitor/datasource) and test the connection, see [Add a data source](monitor-rule.md#datasource).
2. Tune the PromQL in [Explore](/monitor/explore) until it returns the data you want, see [Explore](monitor-rule.md#explore).
3. In [Alert Rules](/monitor/rule), create a group and a rule, fill in the query and the recipients, see [Create a rule](monitor-rule.md#create-rule).
4. Confirm that notifications can be delivered: enable a channel in [Channels](/notify/channel) and configure a route for monitoring alert events in [Routes](/notify/rule/route). A rule only decides who is notified and how many times; which channel delivers it and what the content looks like is decided by Notifications.
5. Before saving the rule, click "Simulate" and confirm stage by stage whether an event would be raised and who would be notified, see [Simulate](monitor-rule.md#simulate).
6. Once the rule is enabled, its alerts appear in [Alerts](/monitor/alert); how to handle them is in [Handling alerts](monitor-alert.md).

> [!TIP]
> Instead of writing rules from scratch, use "From template" to import a built-in template pack, or import existing Prometheus alerting rule YAML, see [Import, export and templates](monitor-rule.md#import-export).

## What an alert goes through {#pipeline}

At every evaluation interval the rule queries each of its datasources once, and each series in the result goes through the following in turn:

1. Effective time: outside the rule's effective time nothing is evaluated; existing alerts stay as they are.
2. Relabeling, resource association, conditional drop, resource scope: the "Event processing" and "Linked resource (CMDB)" settings of the rule may rewrite labels, attach resource information to the event, or drop the event outright.
3. Severity inhibition: when a rule has several thresholds and "Severity inhibition" is on, a series that matches several thresholds at once keeps only the highest-severity alert; when it is off, each severity raises its own event.
4. Pending duration: an event is raised only after the anomaly lasts for the rule's "Pending duration"; before that, the evaluation record just shows "Pending (waiting for duration)".
5. Inhibition and muting: events that match an [inhibit rule](monitor-alert.md#inhibit) or [mute rule](monitor-alert.md#silence) are not notified; with the mode "Drop events" no event is created at all.
6. Notification: sent to the rule's recipients and the matched [subscriptions](monitor-notify.md#subscription); while nobody handles the alert, notifications continue per the [escalation policy](monitor-notify.md#escalation). Delivery is handed to Notifications and needs a matching route and channel, see [Routes used by Monitoring](monitor-notify.md#routes).
7. Event actions: when the rule is configured to create tickets automatically, start workflows or write AI summaries, they run the first time the event can be notified outward, see [Event actions](monitor-rule.md#advanced-actions).

The actual outcome of every step is visible in the rule's "Evaluation records" and in the "Timeline" of the event detail. Before saving a rule you can rehearse these steps with "Simulate".

## Alert event states {#lifecycle}

An event only ever moves as in the table below:

| From         | What happened                                                                                                                        | To       | Notification                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------- |
| No event yet | The query returns the series and that lasts for the "Pending duration"                                                               | Firing   | First notification sent; afterwards repeats per the rule and the escalation policy continue |
| Firing       | The query no longer returns the series, and that lasts for the longer of "Recovery hold" and "Keep after series vanishes"            | Resolved | Recovery notification sent if "Notify on recovery" is on and it was notified before         |
| Firing       | Closed manually; the rule is disabled or deleted; the datasource is disabled or deleted, or removed from the rule's datasource scope | Closed   | No recovery notification                                                                    |

A few notes:

- "Resolved" and "Closed" are terminal states. When the same object goes abnormal again, a new event is raised with the same fingerprint as before.
- If the series reappears while waiting for recovery, the event returns to normal firing; no new event is raised.
- When a round of queries fails, is outside the effective time, or returns an incomplete result, alerts that were not observed stay as they are and are not resolved.
- A manual close is applied by the evaluation engine in its next round; until then the event shows "Closing". If the condition still holds after the close, the next round raises a new event.
- Muted and inhibited events still move through states as usual; they are just not notified and not escalated.

Firing events also carry a "Handling" state, shown in the alert list. Of its four values, the first that applies wins, in this order: "Inhibited", "Muted", "Acknowledged", "Unacknowledged". So an alert that is both muted and acknowledged shows as "Muted".

Resolved and closed events are kept for 180 days by default, and rule evaluation records for 7 days; the deployment configuration decides.

## Insights {#insight}

### Alert statistics {#stats}

[Alert Statistics](/monitor/stats) requires the "Alert Statistics" permission and counts only the alerts from groups you have access to.

- The "Overview" at the top is the current state and does not change with the time range: "Firing alerts", "Unacknowledged" (excluding muted and inhibited), "Muted", "Inhibited", "Fired today", "Resolved today", "Closed today" (closed manually, or because the rule was deleted or disabled).
- The blocks below are counted by the selected time range and rule group. The range can be the last 7, 30 or 90 days or custom, at most 90 days, counted by when each alert first fired.

| Block                               | Content                                                                                                                                                                                                                                                                            | How to use it                                                                    |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| "Alert trend"                       | Alerts raised per day; switch between "By severity" and "By group"                                                                                                                                                                                                                 | See whether alert volume is rising and which kind                                |
| "Noisiest rules"                    | The 10 rules with the most alerts; click a name to open the rule                                                                                                                                                                                                                   | Adjust their thresholds and pending durations first, or add mutes and inhibition |
| "Resources with the most alerts"    | The 10 resources with the most linked alerts; click a name to see that resource's alerts                                                                                                                                                                                           | Find resources that break repeatedly                                             |
| "Handling efficiency (MTTA / MTTR)" | "Mean time to acknowledge (MTTA)" is the average time from firing to acknowledgement; "Mean time to resolve (MTTR)" from firing to resolution; switch by group or severity                                                                                                         | A long MTTA means nobody picks alerts up promptly; consider an escalation policy |
| "Noise reduction"                   | Of the "Alerts generated", how many "Notified" and how many "Never notified", and among those how many "Muted" and "Inhibited"; the "Noise reduction rate" is the share that never notified; "Notifications sent" breaks down into rule, subscription and escalation notifications | See how many notifications mutes and inhibit rules actually stopped              |

"Never notified" also includes alerts without recipients, besides muted and inhibited ones; one alert may be both muted and inhibited.

### Engine status {#engine}

[Engine Status](/monitor/engine) requires the "Engine Status" permission. The top of the page shows "The evaluation engine is healthy" or "The evaluation engine is unhealthy"; the top right offers a manual "Refresh" or automatic refresh every 10 seconds, 30 seconds or 1 minute.

Healthy is shown when all three hold: there is a live evaluator instance, a live leader instance, and overdue tasks are at most 5% of all evaluation tasks. An instance counts as live with a heartbeat within 60 seconds.

| Metric                  | Meaning                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| "Evaluation tasks"      | The number of rules times their respective datasources                                            |
| "Overdue tasks"         | Tasks still not started two evaluation intervals after they were due                              |
| "Query errors"          | Tasks whose latest evaluation ended in a query error                                              |
| "Max evaluation lag"    | How long the oldest due task not yet evaluated has been overdue                                   |
| "Recording rule tasks"  | The number of recording rule tasks and how many failed on the latest run                          |
| "Pending notifications" | Alert notifications waiting to be handed to Notifications; steady growth means a dispatch backlog |
| "CMDB resource index"   | How many resources the association index holds, and the last sync time                            |

Below are three tables:

| Table                     | Content                                                                                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Engine instances"        | Each instance's role ("Planner", "Evaluator"), version, start time, last heartbeat, evaluation tasks, evaluation lag, evaluations, query errors; the leader is tagged "Leader", lost ones "Stale" |
| "Unhealthy datasources"   | Datasources whose probe failed, with the error, the start time and the number of affected rules                                                                                                   |
| "Rules that keep failing" | The rule's group, datasource, error, start time and consecutive failures; click the rule name to open the rule                                                                                    |

After either of the last two situations persists for a while, the system also sends a platform self-monitoring notification, to super administrators by default, see [Platform self-monitoring notifications](monitor-notify.md#self-monitor).

When the engine is unhealthy the page lists the reasons:

| Reason                                                          | Impact and what to do                                                                                                                               |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| "No live engine instance"                                       | Rules are not evaluated and alerts neither fire nor resolve. Ask an administrator to check that the evaluation engine service is running            |
| "No leader (task planning and datasource probing have stopped)" | Newly created or changed rules get no evaluation tasks and datasource health stops updating. Ask an administrator to check the engine service       |
| "N evaluation tasks overdue"                                    | Evaluation cannot keep up. Check "Unhealthy datasources" and "Query errors" for slow or unusable datasources, or ask for the engine to be scaled up |

> [!WARNING]
> While Engine Status shows "The evaluation engine is unhealthy", rules may not be evaluated on time and alerts may not fire or resolve on time. Contact an administrator to check the evaluation engine service first.

## Further reading {#next}

- [Datasources and rules](monitor-rule.md)
- [Handling alerts](monitor-alert.md)
- [Notification and escalation](monitor-notify.md)
