# Datasources and rules

This page covers how to connect metrics datasources, debug PromQL in Explore, maintain alert rules, and precompute metrics with recording rules. For concepts and the overall flow see [Monitoring overview](monitor-overview.md).

## Add a data source {#datasource}

Datasources are maintained in [Datasource Management](/monitor/datasource); the "Datasource Management" menu permission is required, and creating, editing, deleting and testing the connection each have their own button permission. Prometheus-compatible datasources are supported, for example Prometheus and VictoriaMetrics, both single-node and cluster.

1. Click "New datasource" and fill in the table below; at least "Name" and "Query URL" are required.
2. Click "Test connection" at the bottom of the drawer. It tests with what is currently filled in, no save needed; the create or edit permission is enough to use it.
3. After it says "Connected", save. You can click "Test connection" on the row in the list at any time afterwards (requires the "Test datasource connection" permission).

| Field                | Description                                                                                                                                                                                   | Default and limits                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| "Name"               | Display name of the datasource; must be unique among datasources                                                                                                                              | Required, at most 64 characters                                                                                                                |
| "Query timeout (ms)" | Timeout of a single query                                                                                                                                                                     | Default 10000, range 1000 to 30000                                                                                                             |
| "Query URL"          | Base URL without `/api/v1/query`; a path prefix is allowed, for example `http://prometheus.example.com:9090`                                                                                  | Required, starts with `http://` or `https://`, no whitespace, at most 512 characters                                                           |
| "Auth"               | "None", "Basic" (username and password) or "Bearer" (token)                                                                                                                                   | Default "None"                                                                                                                                 |
| "Custom headers"     | Extra request headers sent with queries                                                                                                                                                       | At most 20; headers such as `Authorization`, `Cookie`, `Host` and `Content-Type` are not allowed; names up to 64 characters, values up to 1024 |
| "Remote write URL"   | Recording rules write metrics back through it. Required to use [recording rules](#record) on this datasource; on a VictoriaMetrics cluster it is the insert URL, different from the query URL | Optional                                                                                                                                       |
| "Description"        | A note                                                                                                                                                                                        | Optional, at most 255 characters                                                                                                               |
| "Skip TLS verify"    | For internal datasources with self-signed certificates                                                                                                                                        | Off by default                                                                                                                                 |
| "Default"            | Preselected for Explore and for "Simulate" on rules; with no default datasource, the first in the list is selected                                                                            | At most one; setting it clears the previous default                                                                                            |
| "Enabled"            | When off, rules that select it stop evaluating on it and their active alerts on it close, and Explore cannot query it; when on again, rules scoped to all datasources run on it automatically | On by default                                                                                                                                  |

The list can be filtered by name or URL, health and enabled state. "Health" ("Healthy" "Unhealthy" "Unknown") and "Last probe" come from periodic probing by the system. "Rules" is the number of rules that explicitly select this datasource, excluding rules scoped to all datasources.

A failed connection test reports the reason; the common ones:

| Message                                                                | What to do                                                                      |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| "Network error; cannot reach the datasource", "Request timed out"      | Check the address and port, and the network from the platform to the datasource |
| "The datasource returned an error status"                              | Usually an auth failure or a wrong path prefix; check the auth and the address  |
| "The datasource response is not valid Prometheus API output"           | The address is not the base of the query API, for example with an extra path    |
| "The datasource answered with a redirect (redirects are not followed)" | Change the address to the final URL after the redirect                          |
| "The datasource address is not allowed"                                | The address points to a blocked target such as link-local or cloud metadata     |

Editing and deleting:

- While editing, the password, token and header values show as "Already set; leave empty to keep it". If the scheme, host or port of the address changed, these credentials must be entered again. A renamed header needs its value entered again too.
- With only the "Test datasource connection" permission and no edit permission, a test cannot reuse the saved credentials.
- A datasource still explicitly selected by alert rules, or still used by recording rules, cannot be deleted; the message is "The datasource is still in use". Filter [Alert Rules](/monitor/rule) by it, and find the recording rules using it in [Recording Rules](/monitor/record), and switch them to another datasource.
- After a datasource is deleted, rules scoped to all datasources drop it automatically and their active alerts on it close.
- When a datasource stays unavailable, the system sends a platform self-monitoring notification, see [Platform self-monitoring notifications](monitor-notify.md#self-monitor).

## Explore {#explore}

[Explore](/monitor/explore) sits under the "Metrics" menu and runs PromQL directly against a datasource; it is the right place to get an expression right before writing a rule.

The "Explore" menu permission is required.

1. Select a datasource (the default datasource is preselected). Disabled datasources cannot be queried.
2. Choose "Instant" or "Range"; the default is Instant. An instant query can set the evaluation time, which defaults to now; a range query picks a time range from "Last 5 minutes" to "Last 7 days" (default "Last 1 hour") or "Custom range", and a "Step" in seconds, empty meaning auto.
3. Enter PromQL and click "Run query". While typing, the editor suggests metric names, label names and label values from the selected datasource.

```bash
up == 0
```

The result lists each series and its value in a table, with the series count and duration. A range query also has a "Query result trend" chart; only the first 10 series are plotted, the rest appear only in the table. When you can use log search, the table gains a "Logs" column: when the series labels include `cluster`, `namespace`, `pod`, `service`, `host` (or labels such as `instance`, `deployment` that map to a host or service), click "View logs" to jump to log search with those labels; the time range is the 15 minutes before the instant query time, or the queried range for a range query. When none of those labels are present the cell is empty. The display conditions and label mapping rules are in [Jumped from other pages](telemetry-log.md#jump).

Limits:

- The expression is at most 8192 bytes.
- One query returns at most 500 series and 200,000 sample points; beyond that the result is truncated with "The result exceeded the series or point limit and was truncated. Narrow the query.".
- A too-small step in a range query is enlarged automatically so that the time range divided by the step stays within 11000.
- When "Too many concurrent queries. Try again later." appears, wait a moment and query again.

"Open in Explore" at the end of the "Expression" row in the alert detail jumps here with the datasource and expression and runs it once.

## Rule groups and access {#groups}

The left side of [Alert Rules](/monitor/rule) is the "Rule groups" tree; the right side lists the rules of the selected group. Click "All rules" to see every rule you can access.

- New top-level group: click the plus next to the panel title. Only super administrators can create top-level groups.
- Maintaining groups: right-click a group for "New subgroup", "Edit", "Role access" and "Delete". Creating subgroups, editing and deleting need the "Maintain rule groups" button permission plus Manage access to the group; top-level groups can only be deleted by super administrators, and "Role access" needs its own button permission and super administrator status. Right-clicking a group with no available action shows no menu.
- The group form has "Group name" (required, at most 64 characters, unique among siblings), "Sort order" (siblings sort ascending by it, 0 to 9999) and "Description" (at most 255 characters).
- Groups are at most 5 levels deep; a group on level 5 has no "New subgroup". The built-in default group cannot be deleted.
- Role access: click "Add role" in the dialog and pick a role and a level ("Read only" or "Manage"). A granted group includes its subgroups; access inherited from a parent is edited on the source group.

A group that still has subgroups or rules cannot be deleted; one still referenced by mute rules or subscriptions cannot be deleted either, and the message says how many mute rules and subscriptions reference it. A group cannot move to another parent after creation. When a group is deleted, the role scopes granted on it lapse with it.

The number after a group name is the group's own rule count, subgroups excluded.

When the left side shows "No accessible rule groups. Ask an administrator for access.", your roles have not been granted any group.

## Create a rule {#create-rule}

Requires the "Create alert rule" button permission and Manage access to at least one group.

1. Click "New rule" in [Alert Rules](/monitor/rule).
2. "Basics": fill the "Rule name" (unique within the group), pick the "Rule group" (only groups you can manage; preselected when a manageable group is selected on the left) and optionally the "Description". "Extra labels" are merged into the event labels (they win on conflict) and can be used in mutes, subscriptions and routes, for example `team=infra`. "Enabled" is on by default; turn it off to save first and enable later.
3. "Datasource & queries":
   - "Datasource scope": choose "Selected datasources" and check datasources (at most 20), or "All datasources" (runs on every enabled datasource; new ones are included automatically, disabled or deleted ones drop out). Each datasource is evaluated separately and produces its own events.
   - Under "Queries & severity" write the PromQL and pick the severity, "Warning" by default. The threshold lives in the expression: any result is an anomaly, and the query must return an instant vector. "Validate" checks the syntax and "Preview data" shows the current result.
   - For several thresholds click "Add query", one per severity; severities must differ, at most 4. With two or more queries a "Severity inhibition" switch appears, on by default: a series matching several thresholds keeps only the highest severity; turned off, each severity fires its own event.
   - "Evaluation interval": how often to query, 15 to 3600 seconds.
   - "Pending duration": the anomaly must last this long before firing; 0 fires immediately.
   - "Recovery hold": the series must stay normal this long before resolving, as anti-flapping; 0 resolves immediately.
   - "Keep after series vanishes": seconds to keep the alert after the query stops returning the series, so a brief scrape gap is not mistaken for a recovery. When both this and the recovery hold are set, the wait is the longer of the two.
4. "Active hours": the "Effective mode" is "Time windows", "Working hours only" or "Non-working hours only".
   - Time windows with none added means always active. After "Add time window", each window picks days and start and end times; an end before the start runs into the next day, an end equal to the start means all day, at most 10. "Time zone" takes an IANA name, prefilled with the browser's zone on creation, empty meaning UTC.
   - Working hours follow the workflow center's working calendar; until the calendar is configured it is always in effect.
   - Outside the effective time the rule is not evaluated; existing alerts stay as they are and are not resolved.
5. "Event content":
   - "Annotations" are the text sent with notifications, commonly `summary` and `runbook_url`, at most 10, and values may use templates. A row named `summary` with an empty value is prefilled at creation: the value cannot be empty — either fill it or remove the row with the delete icon at its end, otherwise both "Simulate" and saving are blocked by validation.
   - "Recovery query" is a PromQL (no threshold) run when the alert resolves; its result is written into the recovery notification as the recovery value, and `{{ $labels.<name> }}` is available.
6. Expand the "Linked resource (CMDB)" and "Event processing" sections as needed, see [Advanced configuration](#advanced).
7. "Notification": choose the recipients and the repeat behaviour, see [Notification settings in a rule](monitor-notify.md#rule-notify).
8. Expand the "Event actions" section as needed, see [Advanced configuration](#advanced).
9. Click "Simulate" to confirm the effect, then save. When editing an existing rule the form has one more field at the bottom, "Change note", optional and recorded in the change history.

Limits of the form fields:

| Item                                                              | Limit or range                                                                                                                                |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| "Rule name"                                                       | 128 characters                                                                                                                                |
| "Description"                                                     | 512 characters                                                                                                                                |
| "Extra labels"                                                    | 20; names start with a letter or underscore, contain only letters, digits and underscores, do not start with `__`; values 1 to 256 characters |
| Selected datasources                                              | 20                                                                                                                                            |
| Queries                                                           | 1 to 4, each expression at most 8192 bytes                                                                                                    |
| "Evaluation interval"                                             | 15 to 3600 seconds, default 60                                                                                                                |
| "Pending duration", "Recovery hold", "Keep after series vanishes" | 0 to 86400 seconds; pending duration defaults to 60, the rest to 0                                                                            |
| Time windows                                                      | 10                                                                                                                                            |
| "Annotations"                                                     | 10, values 1 to 2048 characters                                                                                                               |
| "Change note"                                                     | 255 characters                                                                                                                                |

A few evaluation behaviours:

- The pending and recovery durations count only time actually observed. After a failed round or time outside the effective window, counting restarts from the next round; occasional failed rounds in a row do not reset the clock.
- A query returns a limited number of series (2000 by default, per the deployment configuration); beyond it the round is marked "Incomplete" and series that were not returned keep their state.
- Editing a rule's timing parameters or notification settings does not reset existing alerts; the next round simply continues with the new parameters.

A sample query with a threshold:

```bash
100 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100 > 90
```

Annotation values can reference the event's labels and firing value, and template functions such as `printf` and `humanize`:

```yaml
summary: '{{ $labels.instance }} CPU 使用率 {{ printf "%.1f" $value }}%'
```

Common errors when saving:

| Message                                                                   | Cause                                                                               |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| "A rule with the same name already exists in this group"                  | Use another name or another group                                                   |
| "The rule configuration is invalid"                                       | Followed by the specific cause, usually an invalid expression, label or time window |
| "This record was changed by someone else. Refresh and try again."         | Someone saved this rule while you were editing; close and reopen the form           |
| "Outside your data scope, or Manage access to the rule group is required" | You do not have Manage access to the selected group                                 |

> [!NOTE]
> Editing a rule's "Extra labels", its relabel steps or the "Severity inhibition" switch changes the event fingerprint: the rule's active alerts first resolve, then fire again.

## Simulate {#simulate}

The "Simulate" button at the bottom of the rule form (requires the "Simulate alert rule" permission) runs the whole pipeline with the current form content; no save needed.

Clicking it first validates the form; failing items are flagged where they are (ones inside collapsed sections expand automatically). Fix them and click again.

1. Pick the datasource to run the queries on; a default is preselected (the default datasource preferred). With "Selected datasources" only the rule's own can be chosen; with "All datasources" any enabled one. With no usable datasource in scope it says "No usable datasource within the scope of this rule; cannot simulate". When the queries return nothing, fill in "Sample labels" and a "Sample value" to synthesise an event; the rule's extra labels are merged in automatically.
2. Click "Run simulation". The result lists each "Stage": query, effective time, relabeling, resource match & enrichment, conditional drop, resource scope, severity inhibition, rule & topology inhibition, mute, recipients & subscriptions, send test notification — each marked "Pass", "Warning", "Blocked", "Error" or "Skipped".
3. Below you can see each query's result, each event's outcome, its final labels (labels added by relabeling or enrichment, rewritten values and removed labels are colour-coded), the resolved recipients, and the matched subscriptions and escalation levels. At most 20 events and 50 matched subscriptions are listed.

What each outcome means:

| Outcome | Meaning                                                                          |
| ------- | -------------------------------------------------------------------------------- |
| Pass    | This stage let the event through                                                 |
| Skipped | The rule does not configure this stage, or the event was already stopped earlier |
| Warning | Does not stop the event, but there is something to know; see below               |
| Blocked | The event was dropped, inhibited or muted at this stage; the reason follows      |
| Error   | This stage failed, for example the query failed                                  |

Common "Warning" items:

- Query: the query returned no series and the event was synthesised from the samples; or some queries failed or the result was truncated.
- Effective time: right now the rule is outside its effective time, so the engine would not evaluate it; the other stages are still simulated as usual.
- Resource match & enrichment: the event matched no resource (no label to match on, no matching resource, several matching resources, or the resource index not ready). Safe to ignore if you do not use the CMDB association.
- Recipients & subscriptions: no route matches, no recipients were resolved, or some recipients resolved to nobody. This warning needs attention.

The default is a "Dry run": nothing is sent. With dry run off, a real notification titled with `[TEST]` is sent to the resolved recipients; subscribers do not receive it, and no escalation or event action is triggered. After one send it switches back to dry run.

If it says "No notification route matches the alert events of this rule", notifications will not be delivered even when the rule fires; configure a route in [Routes](/notify/rule/route) first. This check only looks for a matching route, not for a usable channel in it — confirm the route's channels yourself, see [Routes used by Monitoring](monitor-notify.md#routes).

## Advanced configuration {#advanced}

The rule form has three collapsed sections: "Linked resource (CMDB)" and "Event processing" after "Event content", and "Event actions" after "Notification". All three start collapsed on a new rule; opening a saved rule auto-expands the ones with content. The section title row shows "Configured" or "Default" on the right.

### Link resources (CMDB) {#advanced-ci}

Associates events with CMDB resources, so the event detail can show the resource and its impact, and enables the capabilities below.

1. Pick the "Association":
   - "Global default": first matches the `ident` label against resource names, then the `instance` label against resource IPs.
   - "Custom": fill the "Event label" (whose value looks the resource up) and choose whether it matches the resource's "Name" or an "Attribute"; with an attribute, pick the "Attribute name", empty meaning `ip`. Only attributes registered for matching at deployment can be chosen (the deployment key `monitor.ci_match_attrs`, `ip` only by default).
   - "Do not associate": nothing below applies, and this rule's events are excluded from the CMDB [unregistered monitored targets](cmdb-overview.md#unregistered) check.
2. "Restrict to models": search only among resources of these models, at most 20, empty meaning any.
3. "Enrichment tags": when the resource carries a listed tag, the event gains `ci_tag_<tag>="true"`, at most 10. The resource's environment, owner and model need no entry; they are always written as the `ci_env`, `ci_owner` and `ci_model` labels.
4. "Only for specific resources": when on, fill "Resource models", "Resource environments" and "Resource tags" (20 items each; one matching tag is enough); only events associated with matching resources are kept, the rest are dropped.
5. "Topology inhibition": no notification while an upstream of the associated resource (host, uplink switch, …) is alerting. Which CMDB relations count as upstream is decided by the deployment key `monitor.topology_relations`.
6. "Notify resource owner": adds the associated resource's owner to the recipients; the owner must be an active user.

Matching rules: a label value shaped `host:port` is matched without the port, case-insensitively; several matching resources means no association. When the associated resource is under maintenance, the event is automatically muted for notifications only.

> [!WARNING]
> With "Do not associate" and "Only for specific resources" both on, this rule produces no events at all.

### Event processing {#advanced-process}

- "Relabeling": click "Add relabel step", at most 10 steps, run in order, movable up and down. The action semantics are the same as Prometheus relabel configs; regexes use RE2 syntax and match the whole value:

  | Action      | Effect                                                                                                                             | Fields to fill                                                                                                           |
  | ----------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
  | `replace`   | Joins the source label values, matches the regex and writes the replacement to the target label; an empty result removes the label | Target label required; at most 5 source labels, empty writes a constant; separator empty = `;`, replacement empty = `$1` |
  | `labelmap`  | Copies every label whose name matches the regex to a new name built from the replacement                                           | Regex                                                                                                                    |
  | `labeldrop` | Removes the labels whose names match the regex                                                                                     | Regex                                                                                                                    |
  | `labelkeep` | Keeps only the labels whose names match the regex                                                                                  | Regex                                                                                                                    |

  Relabeling runs before resource association, so no `ci_` labels exist yet. The target label must not start with `__`; the regex, separator and replacement are at most 256 bytes each.

- "Conditional drop": a template whose rendered result of `true` drops the event; `$labels` and `$value` are available, the syntax is the same as annotations, at most 2048 bytes. It runs after resource association and can read `ci_` labels; a render error keeps the event.

For example, drop events on test-environment resources:

```text
{{ eq $labels.ci_env "test" }}
```

### Event actions {#advanced-actions}

- "Auto ticket": creates one ticket per event when it fires and appends a record to the ticket when the alert resolves. When on, a "Ticket template" and an "Agent requester" are required; the ticket is created as the agent requester and follows their permissions for submitting and linking resources.
- "Start workflow": starts one workflow per event when it fires. When on, a "Workflow" (with a published version) and an "Initiator" are required. The event content is passed as workflow variables: `alert_id`, `alert_url`, `rule_id`, `rule_name`, `group_name`, `datasource_name`, `severity`, `value`, `labels`, `annotations`, `first_fire_time`, `ci_id`, `ci_name`.
- "AI summary": after firing, the assistant generates an event summary and troubleshooting suggestions, shown in the event detail. Without a model key configured for the assistant, nothing is generated even when this is on; the form says so.

Event actions run the first time the event can be notified outward: events muted or inhibited at firing wait, and run once the mute or inhibition is lifted while still firing. One rule applies actions to at most 20 events per evaluation round (the default, per the deployment configuration); the rest are raised and notified as usual, just without tickets, workflows or summaries.

A failed action does not affect the alert or its notifications; the failure is recorded on the event detail's timeline ("Action failed"). When the ticket template, workflow or CMDB candidates fail to load (usually a missing permission for that module), the form says so and keeps the selected items.

## Day-to-day maintenance {#maintain}

The rule list filters by keyword (name, description, PromQL), enabled state, severity, whether firing, last evaluation, datasource, and extra labels (each `name=value`, at most 5, ANDed together). The group selected on the left is kept in the URL, so a refresh or a shared link stays in that group. The column selection is remembered by the browser.

List columns:

| Column            | Content                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------ |
| "Rule name"       | Name and group; click the name to open the rule                                                  |
| "Status"          | Enabled or disabled                                                                              |
| "Severity"        | The severity of each query; hover to see the expression                                          |
| "Active alerts"   | The rule's currently firing events; click the number to see them with the Alerts menu permission |
| "Last evaluation" | The latest evaluation's result and time; values below                                            |
| "Datasource"      | The selected datasources, or all datasources                                                     |
| "Interval / for"  | Evaluation interval and pending duration                                                         |
| "Extra labels"    | The rule's extra labels                                                                          |
| "Last modified"   | Who last changed it and when                                                                     |

Last evaluation values:

| Value                  | Meaning                                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| "Not evaluated"        | The rule has not been evaluated yet — just created, disabled, or no usable datasource in scope                                  |
| "OK"                   | The query has results but no active alert, for example the anomaly is still pending                                             |
| "Firing"               | There are active alerts                                                                                                         |
| "No data"              | The query returned no series. For a rule whose threshold lives in the expression this is the normal state when nothing is wrong |
| "Query error"          | The query failed; hover the status for the reason                                                                               |
| "Outside active hours" | Currently outside the rule's effective time                                                                                     |

An "Incomplete" next to the status means series were truncated or the datasource returned a partial result; missing series keep their state and are not resolved.

Row actions:

| Action               | Where  | Button permission required                    | Notes                                                                                                                                                                                                                                           |
| -------------------- | ------ | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Edit"               | Row    | "Edit / clone / move / roll back alert rules" | Clicking the rule name also opens it; without edit permission or Manage access on the group it opens read-only                                                                                                                                  |
| "Disable" / "Enable" | Row    | "Enable / disable alert rules"                | Disabling asks for confirmation; the dialog says how many active alerts will be closed                                                                                                                                                          |
| "Clone"              | "More" | "Create alert rule"                           | Fill the "New rule name" (defaults to the original plus " - copy") and the target group. The clone is disabled by default; enable it after review                                                                                               |
| "Move"               | "More" | "Edit / clone / move / roll back alert rules" | Pick the "Target group" and move the rule to another group you can manage                                                                                                                                                                       |
| "History"            | "More" | None                                          | Lists each version's action, change note, operator and time. View a version, check two and "Compare the two selected", or "Roll back" to one. Rolling back needs the edit permission and is recorded as a new version; history is not rewritten |
| "Evaluation records" | "More" | None                                          | "Current state per datasource" (result, active alerts, evaluated at, next evaluation, error) and the per-round records. Expand a round for each query's series count and each anomalous point's outcome, at most 50 points listed               |
| "Delete"             | "More" | "Delete alert rule"                           | Asks for confirmation. Active alerts close with it; past alerts are kept                                                                                                                                                                        |

Except for clone, history and evaluation records, every action requires Manage access to the rule's group; cloning requires at least one manageable group. Evaluation records are kept for 7 days by default — look here first when asking "why no alert".

> [!WARNING]
> Disabling or deleting a rule closes its active alerts without a recovery notification. To silence it temporarily, use a [mute rule](monitor-alert.md#silence) instead.

### Batch actions {#batch}

Select several rules and "Batch actions" appears above the table. The selection survives paging, at most 200 rules at once. Each rule is processed independently; failures do not affect the rest, and the result lists each rule's outcome and failure reason. Rules whose group you cannot manage fail.

| Batch action                   | Button permission required                    | Notes                                                                                                                                                                                                                                        |
| ------------------------------ | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Enable" / "Disable"           | "Enable / disable alert rules"                | Disabling closes the rules' active alerts                                                                                                                                                                                                    |
| "Move to group"                | "Edit / clone / move / roll back alert rules" | Pick the "Target group"                                                                                                                                                                                                                      |
| "Set severity"                 | As above                                      | Only for rules with a single query; rules with several thresholds fail                                                                                                                                                                       |
| "Set timing"                   | As above                                      | Changes "Evaluation interval", "Pending duration" and "Recovery hold"; only filled fields are changed                                                                                                                                        |
| "Add labels" / "Remove labels" | As above                                      | Adding overwrites same-name labels; each rule may still have at most 20 after the merge; removing takes the "Label names to remove"                                                                                                          |
| "Set notification"             | As above                                      | Of recipients, "Notify on recovery", "Repeat interval" and "Max notifications", only the checked items change. Recipients are replaced as a whole; leaving all empty clears them, and "Notify resource owner" on the rules is turned off too |
| "Set escalation policy"        | As above                                      | "Set a policy" or "Remove escalation policy". Only enabled policies every selected rule can use are listed; when the rules span more than 10 groups only global policies are offered                                                         |
| "Delete"                       | "Delete alert rule"                           | Active alerts close with the deletion                                                                                                                                                                                                        |

## Import, export and templates {#import-export}

Importing and creating from a template require the "Import alert rules" permission and Manage access to at least one group; exporting requires "Export alert rules".

### Import {#import}

Prometheus / vmalert alerting rule YAML and JSON exported from this system are accepted. The content must not exceed 1 MiB and at most 500 rules per import; split larger files.

1. Click "Import", paste the content into "Rule content", or click "Choose a YAML / JSON file".
2. Pick "Import into group" (required; only manageable groups).
3. Pick "Datasource scope" (required): "Selected datasources" with a checklist, or "All datasources". Every imported rule uses this scope.
4. YAML also needs a "Default severity" (used when a rule has no recognisable `severity` label); when `severity` values do not map to a severity here, add entries under "Severity mapping", case-insensitive, at most 50. When the content is recognised as JSON exported here, both do not apply and the file is imported as is.
5. Optionally fill the recipients ("Notify users", "On-call schedules", "Department leaders"). They can be left empty and set in batch afterwards; when importing JSON, empty keeps the targets in the file, anything filled replaces them.
6. Click "Preview". The preview page totals how many rules parsed and lists each one's "Outcome" and "Problems & notes":

   | Outcome         | Meaning                                                                        |
   | --------------- | ------------------------------------------------------------------------------ |
   | "New"           | Can be imported                                                                |
   | "Name conflict" | A rule with the same name exists in the target group; handled by the next step |
   | "Invalid"       | This rule has a problem and will not be imported; see "Problems & notes"       |
   | "Skipped"       | Not imported, for example a recording rule in the YAML                         |

7. Pick the "On name conflict" choice: "Skip", "Overwrite existing rule" or "Rename and create". Leaving "Enable right after import" unchecked is recommended; enable in batch after review.
8. Click the import button (it states how many will be imported). The result page reports how many were created, overwritten, skipped and failed, with each rule's outcome and failure reason. Click "Back" to adjust.

YAML fields map to rules like this:

| YAML field             | Maps to                                                                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `alert`                | "Rule name"                                                                                                                         |
| `expr`                 | One query's PromQL                                                                                                                  |
| `for`                  | "Pending duration", at most 1 day                                                                                                   |
| `keep_firing_for`      | "Recovery hold", at most 1 day                                                                                                      |
| a group's `interval`   | "Evaluation interval"; 60 seconds when absent, values outside 15 seconds to 1 hour are adjusted into range and noted in the preview |
| `severity` in `labels` | Severity: first the "Severity mapping", then the built-in mapping, then the "Default severity"                                      |
| other `labels`         | "Extra labels"; empty values are ignored, template syntax in values is kept verbatim                                                |
| `annotations`          | "Annotations"                                                                                                                       |
| `record`               | Recording rules are not imported; their outcome is "Skipped"                                                                        |

The built-in severity mapping (case-insensitive):

| Severity   | `severity` values recognised                                       |
| ---------- | ------------------------------------------------------------------ |
| "Info"     | `info`, `information`, `informational`, `notice`, `low`, `p4`, `1` |
| "Warning"  | `warning`, `warn`, `minor`, `medium`, `p3`, `2`                    |
| "Critical" | `critical`, `crit`, `error`, `major`, `high`, `p2`, `3`            |
| "Fatal"    | `fatal`, `emergency`, `disaster`, `page`, `p1`, `p0`, `4`          |

Rules imported from YAML get "Notify on recovery" and "Severity inhibition" turned on; everything else keeps its default. Unrecognised fields are ignored and listed under "Problems & notes".

When the content cannot be parsed, the message is "The import content cannot be parsed"; check that the file is in alerting-rule format. What a Prometheus rule file looks like:

```yaml
groups:
  - name: host
    rules:
      - alert: HostDown
        expr: up == 0
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "{{ $labels.instance }} 失联"
```

### From template {#template}

Click "From template": the left side lists the built-in template packs by category (Host, Containers, Middleware, Database, Platform self-monitoring, …) with each pack's rule count; the right side shows each rule's name, severity, pending duration and PromQL in the selected pack. Click "Import" to enter the same import form as above, starting from the group and datasource scope. The metric names in the templates follow common collectors; after importing, use "Preview data" to confirm your datasources carry these metrics. The "Host" category includes a GPU (DCGM exporter) pack covering NVIDIA GPU collection status, temperature, memory, XID errors and ECC; it requires dcgm-exporter (deployed automatically by the NVIDIA GPU Operator), and its thresholds target datacenter cards — adjust them for consumer GPUs.

### Export {#export}

First select rules, or select a group on the left (exporting the group's rules and its subgroups'), then click "Export" and pick a format:

- "Prometheus YAML (for exchange)": for other systems, contains only what a Prometheus rule can express: rule name, expression, evaluation interval, pending duration, recovery hold, extra labels and annotations. The severity becomes a `severity` label (`info`, `warning`, `critical`, `fatal`), and rules with several thresholds are split by severity; recipients, effective time and other settings specific to this system are not included.
- "JSON (full content, re-importable)": contains the rule's complete configuration, for backup or migration to another environment.

With rules selected, only they are exported. With neither rules selected nor a group picked, the message is "Select rules first, or pick a group on the left". When the export finishes it reports how many rules were exported.

## Recording rules {#record}

[Recording Rules](/monitor/record) sits under the "Metrics" menu and needs the "Recording Rules" permission. It runs a PromQL on a schedule and writes the result back to the datasource via Remote Write as a new metric, ready for alert rules or queries to reference — suited to expensive expressions.

Creating, editing / toggling and deleting need the "Create recording rule", "Edit / toggle recording rule" and "Delete recording rule" button permissions respectively, plus Manage access to the rule's group; without it the buttons and the enable switch are greyed out.

1. Confirm the datasource has a "Remote write URL" filled in. With no writable datasource the form says "No datasource can be used for recording rules" with a "Go to datasources" link.
2. Click "Create recording rule" and fill the "Metric name" (the name written back; starts with a letter, underscore or colon and contains only letters, digits, underscores and colons; `level:metric:operations` is the recommended shape; unique within a group and datasource), the rule group (only manageable ones) and the datasource (only ones with a Remote Write URL are listed).
3. Enter the PromQL and use "Validate" and "Data preview" to confirm the series that would be written back.
4. Set the "Interval" (15 to 3600 seconds, 60 recommended) and optional "Extra labels" (at most 20, merged into the result series' labels on write-back, winning on conflict), confirm "Enabled" and save.

```bash
sum by (job) (rate(http_requests_total[5m]))
```

The list's "Last run" shows "Not run", "Written", "No result", "Query failed" or "Write failed"; under "Last run time" are the run's duration and the number of series written. "Datasource not writable" in the datasource column means the datasource is missing, disabled or has no Remote Write URL; the rule will not run until the datasource is fixed.

"Write failed" is usually a wrong Remote Write URL or the datasource refusing writes; check the datasource's "Remote write URL" — on a VictoriaMetrics cluster it must be the insert component's address. When saving says "The selected datasource has no Remote Write URL and cannot be used for recording rules", add the URL in Datasource Management first.

After a recording rule is disabled or deleted the metric is no longer produced, and alert rules referencing it see no new data; data already written is kept.

## FAQ {#faq}

### Rule enabled but no alerts {#faq-no-alert}

Start with "Last evaluation" in the rule list, then open the rule's "Evaluation records" and check "Result" and "Outcome":

- "Not evaluated": the rule has not been evaluated. Confirm it is enabled, an enabled datasource is in scope, and wait one evaluation interval.
- "No data": the query returned no series — nothing currently matches. Run the same expression in [Explore](/monitor/explore) to confirm; if there is still nothing after removing the comparison, the metric name or a label is wrong, or the datasource does not have the metric.
- "Query error": read the error; usually a bad expression, an unreachable datasource or a timeout.
- "Pending (waiting for duration)": the anomaly has not lasted the "Pending duration" yet.
- "Outside active hours": currently outside the rule's effective time.
- "Muted (no event)", "Dropped by condition (no event)", "Outside resource scope (no event)": the event was stopped by a mute rule, the conditional drop or the resource scope.
- "Muted (not notified)", "Inhibited by rule (not notified)", "Upstream resource alerting (not notified)", "Resource in maintenance (not notified)", "Inhibited by higher severity": the event was raised but not notified; see [Handling alerts](monitor-alert.md#silence).

With no evaluation records at all, check the evaluation engine in [Engine Status](/monitor/engine). Evaluation records do not keep the expression used at the time; if the rule has changed, see the matching version in "History".

### Last evaluation is no data {#faq-nodata}

"No data" means this round's query returned no series. An alert rule's threshold lives in the expression, for example `up == 0`; when nothing is wrong the expression naturally returns nothing, so a healthy rule showing "No data" for a long time is normal and needs no action. Only when you are sure there should be an anomaly and it still says "No data", troubleshoot the expression as in [Rule enabled but no alerts](#faq-no-alert).

### Buttons are greyed out {#faq-disabled}

When "Requires Manage access to the rule group" appears, ask an administrator to grant your role "Manage" on the rule group, see [Rule groups and access](#groups).
