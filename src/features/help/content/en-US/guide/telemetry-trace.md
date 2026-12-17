# Trace search

This page covers how to find traces in [Trace Search](/telemetry/trace) by service, duration and other conditions, how to read a trace's waterfall and the details of each span, and how to jump from a trace to logs. For the concepts and the overall flow see [Logs and traces overview](telemetry-overview.md).

A trace is the complete path of one request across services, made of many spans; a span is one call along the way, recording which service it belongs to, what it did, when it started, how long it took, and whether it failed.

## Search traces {#search}

1. Pick the "Data source". Only trace data sources within your access scope are listed; a single one is selected automatically.
2. Pick the "Time range" and fill in the other conditions as needed.
3. Click "Search". Results are ordered newest first by start time.

| Condition    | Meaning                                                                                                                                                                                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Time range" | Quick options (last 5 minutes to last 7 days) or a "Custom" start and end. When left unset, the default configured by an administrator under [Limits](telemetry-config.md#limits) applies; quick options never exceed the data source's maximum time span |
| "Service"    | Picked from the services seen in the data source; at most 500 are listed                                                                                                                                                                                  |
| "Operation"  | Operation names of the selected service; selectable only after a service is chosen                                                                                                                                                                        |
| "Duration"   | Lower and upper bound of the total trace duration, in µs, ms or s. The API filters in milliseconds: the lower bound is rounded down, the upper bound up; a lower bound under 1 millisecond has no effect                                                  |
| "Status"     | "All" or "Errors only" (only traces containing a failed span)                                                                                                                                                                                             |
| "Tags"       | Filters on span attributes, written as `key=value` and entered with Enter, for example `http.status_code=500`. At most 10, all must match; when a key is entered twice the last one wins                                                                  |
| "Limit"      | 20, 50 or 100, default 20                                                                                                                                                                                                                                 |

Every condition is kept in the address; copy it and send it to someone, and they open the same search. With a quick time range, each click of "Search" recomputes the start and end from the current time.

When you know a trace ID, paste it into "Open by trace ID" and press Enter to open the trace directly, without searching first.

> [!NOTE]
> Jaeger data sources require a "Service" to be selected before searching; this is a limitation of the Jaeger query API. Without a service the results show "Select a service first". Tempo data sources have no such limit.

### Result list {#result}

| Column                     | Meaning                                                                      |
| -------------------------- | ---------------------------------------------------------------------------- |
| "Start time"               | When the trace started, to the millisecond                                   |
| "Root service · operation" | The service name and operation of the root span                              |
| "Duration"                 | The bar behind it is its share of the longest duration in this batch         |
| "Spans"                    | Total spans of the trace                                                     |
| "Errors"                   | Failed spans; shown in the error color when above 0                          |
| "Services"                 | Each service and its span count; over 3 collapse into "+N", hover to see all |

Click the "Start time" or "Duration" header to sort. Sorting applies to the current batch only and does not re-query. Click a row to open the trace detail; the "Root service · operation" column is itself a link — Tab to it and press Enter to open, or open it in a new tab. With more than 50 results the list paginates at the bottom; sorting always applies to the whole batch, not just the visible page.

When the result reaches the limit, a note above the list says there may be more; narrow the time range or add conditions. When a Jaeger search result exceeds the server's per-response limit (64 MiB), the server retries with fewer traces (down to at least 5); if it still exceeds, the message says the query is invalid due to the oversized response — narrow the time range or add conditions.

## Trace details {#detail}

The detail page's address carries the trace ID, so it can be copied and shared directly. "Back to search" returns to the results.

The top is a summary: trace ID (copyable), start time, duration, span count, service count, error count.

### Waterfall {#waterfall}

Each row is a span: on the left the "service · operation", indented by the call hierarchy; on the right a bar on the timeline whose position is its offset from the trace start, whose length is its duration, with the duration printed after it. The timeline has a scale on top.

- Spans of the same service share a color. There are only 6 colors, so with more services two may share one; the service name in the row is what counts.
- A failed span's bar has an error-colored outline and an error icon after its name.
- Click the arrow before a name to collapse or expand its child spans; when collapsed, the number of hidden spans shows. "Expand all" and "Collapse all" act on the whole trace.
- With "Errors only" on, only failed spans and the parent spans leading to them remain.
- Type part of a service or operation name in the search box and matching rows highlight; press Enter or click the up and down arrows to jump between matches, expanding collapsed ones automatically.
- A span whose name carries the broken-link icon has its parent span missing from the result (hidden or truncated) and is shown as a root.

### Span details {#span}

Click a row in the waterfall and "Span details" on the right shows the span's span ID, service, operation, kind, start offset, start time, duration and status, plus:

- "Attributes": the span's own attributes, such as the request method, status code or SQL statement.
- "Resource": attributes of the process that produced it, such as its cluster, namespace, pod or host.
- "Events": events recorded during the span (exceptions, for example), each with its time relative to the trace start and the event's attributes.

Every value can be copied. Sensitive content in attributes, events, operation names and event names is handled by the [masking rules](telemetry-config.md#mask) before being returned; for a field-scoped rule to mask operation and event names, set the field to `operation` or `event.name`.

Users with the "View unmasked content" permission see a "Show original" switch above the waterfall; it is off by default and has to be turned on again for every trace opened. Turning it on asks for confirmation; after confirming, the trace reloads at once, unmasked, with a notice staying at the top of the page, and the query is recorded in the query audit.

### Time by service {#breakdown}

"Time by service" on the right sums self time per service and ranks them. Self time is a span's duration minus the time covered by its child spans: overlapping parallel children count once, and parts of a child reaching beyond its parent do not count. It answers where the time actually went, not which service has the longest spans.

### View logs {#logs}

Click "View logs" in "Span details" to jump to [Log Search](telemetry-log.md) with this span's trace ID, service, and the cluster, namespace, pod and host from its resource; the time range is the span's start and end relaxed by one minute on each side. Which log data source it lands on is decided by the [link rules](telemetry-config.md#link). The entry is hidden when you lack the log search permission or have no log data source to query.

## Jumping in from other pages {#jump}

"View traces" on other pages opens this page with a trace ID:

- With exactly one usable trace data source, the trace is looked up in it directly.
- With several, the [link rules](telemetry-config.md#link) decide which one.
- When the rule points to an external-link data source, the page says the trace lives in an external system; click "Open external address" to open it in a new tab.
- When it still cannot be decided, the page asks you to pick a data source.

The alert detail also offers "View traces" when its labels carry `service`: it opens the search here with the service name and the alert's time window (15 minutes either side of the first firing, up to now while unresolved, at most the last day) and queries automatically. The data source follows the same rules as above; with several usable data sources and no matching rule, the first in the list is used. The entry shows only when the platform has the logs and traces service deployed, you have the "Trace Search" menu permission, and at least one trace data source is within your scope.

## How data scope affects traces {#scope}

Your [access scope](telemetry-config.md#scope) applies to traces too, not quite the same as to logs:

- The result list shows only traces with at least one span inside your scope. But "Spans" and "Errors" in the list count the whole trace, spans you cannot see included.
- In the detail, out-of-scope spans are hidden and a note under the summary says how many. Their child spans, when inside your scope, appear as detached roots. The span, service and error counts in the summary count only the spans you can see.
- When no span of a trace is inside your scope, the message is "Trace not found", the same as for a trace that does not exist.
- The service list of a Jaeger data source is not constrained by namespace-type scopes: a user authorized by namespace only sees every service name in the drop-down (a Jaeger search must pick a service first), yet out-of-scope trace content stays invisible. The operation list is offered only to users authorized by service with that service included; a namespace-only user gets an empty operation drop-down after picking a service on Jaeger and may search without an operation. Users authorized by service see only the services in their scope.
- The service and operation lists of a Tempo data source are filtered by scope, but when a scope rule's values contain spaces, or the mapped attribute keys contain characters beyond `. _ -`, the services and operations under that rule do not appear in the drop-down (Tempo's value API cannot filter reliably on such conditions); searching and the detail are unaffected.

## Limitations to know {#limits}

- A trace shows at most 5000 spans; beyond that a note under the summary says it was truncated. The same note appears when Tempo returned only part of the spans because of its own per-trace byte limit. A trace whose raw data in the backend exceeds 64 MiB cannot be shown; the message says the query is invalid due to the oversized trace.
- Applications instrumented automatically (no code changes) only have the calls entering and leaving services (HTTP, gRPC, databases and so on) in their traces; method-level timing inside the business is invisible. Async handling and message queues may break traces: one request splits into several disconnected traces. The difference between the two methods is in [Choose an instrumentation method](telemetry-collect.md#mode).
- How long traces are kept in the backend is up to the backend; past the retention they can no longer be found.

## Common messages {#errors}

| Message                             | Cause and what to do                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| "No trace data source available"    | No trace data source has been connected, or you have no scope on the existing ones. Contact an administrator             |
| "Select a service first"            | Jaeger data sources require a service                                                                                    |
| "No data scope"                     | Ask an administrator to configure a rule for your role in [Access Scope](/telemetry/scope)                               |
| "Trace not found"                   | The trace does not exist, has passed retention, is outside your scope, or lives in another data source                   |
| "Invalid query conditions"          | Adjust the conditions per the specific reason in the message; usually the time range exceeds the allowed span            |
| "Query timed out"                   | Narrow the time range or add conditions, then try again                                                                  |
| "Too many queries"                  | Too many queries are running at once. Try again later, see [Limits](telemetry-config.md#limits)                          |
| "Data source unreachable"           | The tracing backend did not respond; ask an administrator to test the connection in [Datasources](/telemetry/datasource) |
| "Logs & traces service unavailable" | Ask an administrator to check that the logs and traces service is running                                                |
