# Log search

[Log Search](/telemetry/log) finds logs in the connected log data sources by time range and conditions. For the concepts and the overall flow see [Logs and traces overview](telemetry-overview.md); for configuring data sources, access scope and masking rules see [Datasources, access scope and settings](telemetry-config.md).

Opening this page needs the "Log Search" menu permission. Native queries, export, showing original content and saving queries each have a button permission, granted in [Roles](/system/role); without the permission the matching entry is hidden.

## Run a query {#search}

1. Pick a data source. The drop-down lists only enabled log data sources within your access scope; the page remembers the data source you chose last time.
2. Pick a time range, see [Time range](#range).
3. Fill in the query conditions, see [Filters](#builder) or [Native query](#native). No conditions means all logs in the time range.
4. Click "Run query", or press Enter in the input box.

Changing the conditions does not query on its own; a request goes out only when you click "Run query", press Enter, or use a one-click action such as "Filter for value". Clicking "Run query" again while a query is running, or re-querying after changing the conditions, cancels the previous request that has not returned yet.

The logs you can see are constrained by your [access scope](telemetry-config.md#scope); logs outside it never appear in the results, the histogram or the field values.

### Time range {#range}

- The quick ranges run from "Last 5 minutes" to "Last 7 days"; the default when the page opens comes from "Default time range (minutes)" under [Limits](telemetry-config.md#limits). A quick range ends at the moment you click "Run query"; click it again to reach the newest logs.
- "Custom" sets an exact start and end, down to the second.
- Every data source has a "Maximum time span (hours)". Quick ranges beyond it cannot be picked; when a custom range exceeds it, a hint under the query bar shows the allowed span, the results send no request, and you narrow the range first.

### Filters {#builder}

The "Filters" mode combines a keyword and several conditions, all joined with "and".

- Keyword: logs whose message contains this text, up to 512 characters. Matching text is highlighted in the results.
- Conditions: click "Add filter" to add a row; each row is "field + operator + value".
  - Fields can be picked from the drop-down or typed in. The drop-down has two groups, "Standard fields" and "Raw fields": standard fields mean the same in every data source; raw fields are the fields this data source has shown in the selected time range.
  - The operators are "equals", "does not equal", "is one of", "is not one of", "contains", "does not contain", "matches regex", "does not match regex", "has a value", "has no value". "Is one of" and "is not one of" take several values — type one, press Enter, type the next; "has a value" and "has no value" take none.
  - When the value input is focused it suggests the values of this field that appear most often in the current data source and time range (unaffected by the other conditions); you can also type freely. Data sources that do not support field values offer no suggestions, so type the values by hand.

At most 20 filters, at most 100 values per condition, and at most 1024 bytes per value. Incomplete rows are ignored when the query runs.

How each kind of data source interprets the conditions differs slightly:

- Elasticsearch: on fields that only have an analyzed (text) field and no keyword sub-field, "equals" and "is one of" degenerate to a phrase match and may also match values containing the phrase; "matches regex" is a Lucene regular expression that must match the whole value, and on analyzed fields it matches the produced tokens rather than the whole message, so prefer keyword fields for regex conditions. Case sensitivity follows the backend field: keyword fields are case-sensitive, analyzed fields usually are not.
- Loki: only stream labels can list values, and the counts come from the rows in the time range; when Loki rejects that stats query (time range too long, version too old), the values are still listed with a count of 0. "Contains" and the keyword are case-sensitive.
- ClickHouse: "contains" and the keyword are case-sensitive; "matches regex" is an RE2 regular expression that matches anywhere in the value.

### Native query {#native}

"Native query" uses the data source's own query syntax, for cases the filters cannot express. It needs the "Native query" permission and a data source that supports it; the option is hidden when either is missing. A one-line syntax hint for the current data source sits under the input box.

| Data source type | Syntax                                                                  | Example                                            |
| ---------------- | ----------------------------------------------------------------------- | -------------------------------------------------- |
| Elasticsearch    | Lucene query string                                                     | `level:error AND message:"connection timeout"`     |
| Loki             | LogQL log query; metric queries are rejected                            | `{namespace="prod", app="api"} \|= "timeout"`      |
| ClickHouse       | A filter fragment, what follows WHERE; a full SQL statement is rejected | `SeverityText = 'ERROR' AND Body LIKE '%timeout%'` |

- Enter runs the query; Shift + Enter adds a new line. Up to 4096 bytes; empty means no condition.
- Field names in a native query are the raw field names in the data source, not the standard field names.
- While using a native query, the keyword and conditions in the "Filters" mode do not take part; they are still there when you switch back.
- Native queries are constrained by your access scope too, so out-of-scope data cannot be written into one. Every native query is flagged in the [query audit](telemetry-config.md#audit).
- On a syntax error the results show "The query is invalid" together with the explanation returned by the data source.

## View the results {#result}

Results are ordered newest first. Each row shows the time, level and message, with a color bar on the left colored by level: errors red, warnings yellow, info green, debug blue, the rest gray.

- Scrolling to the bottom loads the next batch automatically; you can also click "Load more" at the end. When everything is loaded it says so.
- The number of rows one search can load is capped, decided by the data source's maximum rows per query. At the cap, the end of the list asks you to narrow the time range or add filters.
- Click a row to expand all its fields; without a mouse, Tab to the row and press Enter or Space to expand and collapse. Each field has "Filter for value", "Filter out value" and "Copy" buttons; "Filter for value" and "Filter out value" add the value to the filters and re-query at once. Adding the same field several times merges into one "is one of" condition. The two buttons are hidden in native query mode.
- Long messages show only their beginning in the list; when expanded, content beyond 1500 characters is folded first — click "Show all" for the full text. When the data source already truncated the content, the toolbar notes "Some content was too long and has been truncated".
- In an expanded row, "Copy row" copies the row's time, level, message and all fields as JSON.
- The right of the toolbar switches between the "List" and "Raw text" views. "Raw text" shows each row's full message and suits multi-line stacks.
- Pick fields in "Show fields as columns", or click the table icon after a field in the sidebar, to show fields as extra columns, up to 8.
- When a row has a trace ID and you can use trace search, the expanded row offers "View trace", or click the trace ID value, jumping to [Trace Search](telemetry-trace.md) for that trace.

When the toolbar says "N rows outside your data scope were dropped", the data source's field mapping does not line up with the access scope conditions; ask an administrator to check the [field mapping](telemetry-config.md#mapping).

### Histogram {#histogram}

The histogram above the results shows the log volume over time, stacked and colored by level.

- Hovering a bar shows the per-level counts and the total for that interval.
- Drag across the chart to select an interval; the time range narrows to it and the query runs again.
- It works without a mouse too: Tab to the histogram, pick a bar with the arrow keys (the per-level counts show alongside), hold Shift and press an arrow key to extend the selection, press Enter to narrow the time range to the selection, Esc to cancel; Home and End jump to the earliest and latest bars.
- The histogram is requested after the first page of the result list returns. When the data source does not support histograms, or that request fails, it is not shown and the list is unaffected.
- On a Loki data source, when your access scope has several overlapping rules (one per cluster and one per namespace, say), logs matching both are counted twice.

The "N rows" in the histogram's top left corner is the total number of matching rows in the time range, which may exceed the rows loaded in the list.

### Field sidebar {#fields}

The sidebar on the left lists the fields this data source has shown in the selected time range, standard fields first with a "std" marker, searchable by name.

- Click a field to expand its most frequent values under the current conditions, with counts. The field list loads after the first page of the result list returns.
- Click the button after a value to filter for it or filter it out.
- Click the table icon after a field to show it as a column; click again to undo.

When the data source cannot list fields, the sidebar shows only the standard fields and the fields seen in the current results; when it cannot list field values, fields cannot be expanded.

### Context {#context}

After finding a suspicious row, expand it and click "View context"; the drawer on the right shows 20 rows before and after it from the same source (same container, file or log stream), ignoring the current filters, with the selected row highlighted. The source is the first that has a value, in the order pod (with namespace and cluster), host, service; rows with none of the three cannot show context.

Click "Load 20 earlier rows" at the top or "Load 20 later rows" at the bottom to page further. The button is hidden when the data source does not support context.

Context searches only within 2 hours before and after the anchor row (or less, bounded by the data source's maximum time span), the same for all three kinds; when the same source has no adjacent logs within two hours, it shows it has reached the end.

## Live tail {#tail}

Turn on "Live tail" in the query bar and the page fetches new logs every 3 seconds with the current data source and conditions, appends them at the bottom and scrolls along automatically.

- Scrolling up to read stops the auto-scrolling; it resumes when you scroll back to the bottom.
- "Pause" stops fetching; "Resume" restarts. Switching to another browser tab or minimizing the window pauses it automatically, and it continues when you come back.
- It stops automatically after the "Maximum live tail duration (minutes)" from [Limits](telemetry-config.md#limits). To continue, switch it off and on again.
- The page keeps only the latest 5000 rows; older ones are discarded and the toolbar reports how many.
- During live tail the histogram is hidden and the time range has no effect. After changing the conditions, click "Run query" to restart the tail with them.
- Switching it off returns to a normal search, which re-queries with the current conditions.

Live tail shows only logs produced after it was switched on (plus those from roughly the minute before), and runs about 5 seconds behind: each fetch takes the logs from 5 seconds ago, leaving time for stragglers of the same batch to arrive. When the delay from a log being produced to reaching the data source exceeds those seconds, such rows may be missing from the tail; use a normal search for complete results. The switch is hidden when the data source does not support live tail.

## Saved queries {#saved}

Queries you use often can be saved and reused. Click "Saved queries" to open the list:

- Click "Save current query", give it a name and save. You can only save onto data sources within your access scope. The saved content covers the data source, query mode, filters, keyword, native query text, time range, view and shown columns. Quick ranges are saved as "last how long"; custom ranges as their exact start and end.
- Click an entry to apply it and query at once. When the data source it was saved with is no longer available, the current one is used instead with a notice.
- Your own saved queries can be renamed and deleted; deleting asks for confirmation.
- Check "Save as a shared query" and everyone can see and apply it; people without scope on the data source a shared query uses do not see the data source name, and their own current data source is used when applying it. Only system administrators can create, change and delete shared queries; shared queries carry a "Shared" tag in the list.

Saving, renaming and deleting need the "Save queries" permission; without it you can still apply existing queries.

## Share and export {#share}

### Copy link {#share-link}

The page address carries every condition of the current query: data source, time range, query mode, filters, keyword, native query text, view and shown columns. Click "Copy link" to put it on the clipboard; a colleague opening it lands on the same query.

- A quick range stays "last how long" in the link and ends at the moment the recipient opens it; switch to a custom range first if they should see the exact same interval.
- What the recipient sees is still constrained by their own access scope. When the data source in the link is unavailable to them, the page asks them to pick another.
- The states of "Show original" and "Live tail" are not part of the link.

### Export {#export}

Export needs the "Export logs" permission. Click "Export", pick a format and click "Start export"; the export follows the current data source, time range and query conditions:

- NDJSON: one JSON object per line with time, level, message, standard fields and raw fields, suited for programmatic handling.
- CSV: the first row holds the column names, suited for spreadsheets. Cells starting with `=`, `+`, `-` or `@` get a single quote prefixed so spreadsheets do not evaluate them as formulas.

The row limit of an export is the smaller of "Maximum rows per export" from [Limits](telemetry-config.md#limits) and the data source's maximum rows. At the limit you are told there may be more data; narrow the time range and export in batches. The server counts the limit cumulatively per set of conditions, and the counter resets when an export starts from scratch.

While exporting, the exported row count is shown; "Cancel export" or the close button in the top right aborts it, after one confirmation. Aborting produces no file. Pressing Esc or clicking outside the dialog during an export does not close it, to avoid losing progress by accident. The file is built in the browser; keep the page open. Every export is recorded in the [query audit](telemetry-config.md#audit); when the audit cannot be written, the export stops with "The query audit could not be recorded".

A page that hits the concurrency limit, a query timeout, a temporarily unreachable data source or a network error is retried automatically, at most 3 times with growing intervals, showing that it is retrying; any other error fails the whole export and no file is created. When a page exceeds the server's per-response limit (16 MiB), the server shrinks the page size and continues; nothing to handle.

## Show original {#unmask}

Results are masked by the [masking rules](telemetry-config.md#mask) before being returned. Users with the "View unmasked content" permission see a "Show original" switch; it is off by default and has to be turned on again on every visit.

Turning it on asks for confirmation. After confirming, the current conditions re-query at once; results, field values, context and exports are no longer masked, and a notice stays at the top of the page.

Switching "Show original" during live tail does not clear the rows already fetched: displayed rows stay as they are, and later rows return per the new switch state. To bring existing rows to the new state too, turn the tail off and on, or click "Run query" to search again.

> [!WARNING]
> Every query made while "Show original" is on is first recorded in the query audit (marked as viewing unmasked content) before results are returned; when the audit cannot be written, the query fails with "The query audit could not be recorded". Turn it off when done, and never copy or export unmasked content somewhere uncontrolled.

## Jumping in from other pages {#jump}

"View logs" on the alert, incident, pod and other pages opens this page with the current object's information (cluster, namespace, pod, time range, etc.); which data source the jump lands on is decided by the [link rules](telemetry-config.md#link):

- On a match, the data source is picked, the filters and time range are carried over, and the query starts.
- When the rule points to an [external-link data source](telemetry-config.md#datasource-link), the page says the logs for this source are viewed in an external system; click "Open external address" to open it in a new window. When the address does not start with http or https there is no button; ask an administrator to check the URL template.
- With no rule matched, the page says "No link rule is configured for this source"; the carried-over cluster, namespace, pod and so on stay as filters, and you pick the data source and query yourself. This is not an error.

These entries show only when the platform has the logs and traces service deployed, you have the "Log Search" menu permission, and at least one log data source is within your scope. What each entry carries over:

| Entry                                                                                 | Conditions carried over                                                                                                                                                                                                                                                                         | Time range                                                                                                                                                               |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Log history" on the "Logs" tab of the pod detail                                     | Cluster, namespace, pod                                                                                                                                                                                                                                                                         | Default range                                                                                                                                                            |
| "Log history" above the pod list of the workload detail                               | Cluster, namespace, and the workload name as the service (the service / app label of most app logs is exactly it; drop the condition and query again when it does not match)                                                                                                                    | Default range                                                                                                                                                            |
| "Log history" on the "Status" tab of the node detail                                  | Cluster, host (node name)                                                                                                                                                                                                                                                                       | Default range                                                                                                                                                            |
| "Log history" on the "Pods" tab of the namespace detail                               | Cluster, namespace                                                                                                                                                                                                                                                                              | Default range                                                                                                                                                            |
| The "Logs" column of the [Events](/k8s/event) list                                    | Cluster, namespace; plus the pod name when the object is a pod                                                                                                                                                                                                                                  | 15 minutes before the first occurrence to 15 minutes after the most recent one; spans over a day show the last day only                                                  |
| The detail of host-type resources in the CMDB (models with a hostname or ip field)    | Host: the hostname attribute, or the resource name when absent. When the hostname in the logs differs from it nothing is found; drop the condition and use another                                                                                                                              | Default range                                                                                                                                                            |
| The "Logs" column on the "Hosts" tab of the job execution detail                      | Host: the host's name, or its address when it has no name                                                                                                                                                                                                                                       | From this execution's start to its end, up to now when not finished                                                                                                      |
| "View logs" next to the app name in the CI/CD run detail header                       | Service: the app name (hidden when the run has no linked app)                                                                                                                                                                                                                                   | The run's start (creation time when not started yet) to its end, up to now when not finished                                                                             |
| "View logs" in the incident detail header                                             | No conditions (an incident itself carries no service or host labels; for an alert's logs use the link on the "Alerts" tab)                                                                                                                                                                      | The incident's occurrence time (or opening time) to its recovery or closing, up to now when unrecovered                                                                  |
| Each series in the alert detail, the incident "Alerts" tab, and instant query results | The `cluster`, `namespace`, `pod`, `service`, `host` labels; without `host`, `instance` minus its port counts as the host (paths do not); without `service`, `deployment`, `statefulset`, `daemonset` count as the service; `container` is carried as is. With none of them the entry is hidden | Alert: 15 minutes either side of the first firing, up to now while unresolved; instant query: the 15 minutes before the query moment, a range query is the queried range |

## Common messages {#errors}

Why a query failed shows in the results area; no global notification pops up.

| Message                                        | Cause and what to do                                                                                                                                                                                                                               |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The log and trace service is unavailable"     | The platform has not deployed the logs and traces service, or it is temporarily down. Try later; if it persists, contact an administrator                                                                                                          |
| "No log data source to query"                  | No enabled log data source exists, or your roles have no access scope on any of them. Contact an administrator                                                                                                                                     |
| "The data source in this link is unavailable"  | The data source in the link was deleted or disabled, or you have no scope on it. Pick another one above                                                                                                                                            |
| "No data scope on this data source"            | Ask an administrator to configure a rule for your role in [Access Scope](/telemetry/scope)                                                                                                                                                         |
| "The data scope is too complex"                | You have too many access scope rules for the data source to run at once; ask an administrator to merge them                                                                                                                                        |
| "You are not allowed to do this"               | Native queries, export and showing original content each need their own permission. Ask an administrator to grant it                                                                                                                               |
| "The query audit could not be recorded"        | Exports and unmasked queries must write the audit before returning data; nothing returns when it cannot be written. Try later; if it persists, ask an administrator to check the database                                                          |
| "The query is invalid"                         | The native query has a syntax error, or a regex in the filters is wrong. Fix it per the data source's explanation in the message; when it says the response is too large, narrow the time range or add conditions                                  |
| "The time range exceeds the data source limit" | Narrow the time range, or ask an administrator to raise the data source's maximum time span (hours)                                                                                                                                                |
| "The query timed out"                          | Narrow the time range or add filters, then try again                                                                                                                                                                                               |
| "Too many queries at once"                     | There is a concurrency limit per user and per data source. Try again later, see [Limits](telemetry-config.md#limits)                                                                                                                               |
| "The data source is unreachable"               | The log backend did not respond or returned an error (partial shard failures and unavailable nodes in Elasticsearch land here too). Try later; if it persists, ask an administrator to test the connection in [Datasources](/telemetry/datasource) |
| "The data source is unavailable"               | The data source was disabled or deleted. Pick another one                                                                                                                                                                                          |
| "No matching logs"                             | Check the time range and filters; when the data source's field mapping is wrong, filtering by standard fields also finds nothing                                                                                                                   |
