# Datasources, access scope and settings

This page covers the configuration of logs and traces: connecting data sources, limiting access scope per role, reading the query audit, and maintaining link rules, masking rules and limits. For the concepts and the overall flow see [Logs and traces overview](telemetry-overview.md). Every create, change and delete of this configuration is written to the audit center's [change log](#change-log).

## Connect a data source {#datasource}

Data sources are maintained in [Datasources](/telemetry/datasource), which needs the "Datasources" menu permission; creating, editing and enabling / disabling, deleting, and testing the connection each have their own button permission. Supported types:

| Type                       | Signal        | Notes                                                                                                                           |
| -------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Elasticsearch / OpenSearch | Logs          | Fill in the "Index pattern"; wildcards allowed, several separated by commas, for example `logs-*`                               |
| Loki                       | Logs          | Optional "Line parser" and "Tenant"                                                                                             |
| ClickHouse                 | Logs          | Fill in "Database", "Table" and "Table schema" ("OpenTelemetry" or "Custom")                                                    |
| Jaeger                     | Traces        | Fill in the address of the query service                                                                                        |
| Tempo                      | Traces        | Optional "Tenant"                                                                                                               |
| External link              | External link | Not queried on the platform; only points jumps at a system you already have, see [External-link data sources](#datasource-link) |

1. Click "Create datasource" and choose the type. The type cannot be changed after saving. Creating a log or trace data source requires your data scope to be unrestricted (system administrator, or one of your roles has an [access scope](#scope) rule with no conditions that applies to all data sources); a scope-restricted user is refused even with the create permission, for the reason in the editing section below. External-link data sources are exempt.
2. Fill in the "Connection" section: "Name", "URL", "Authentication" and so on. The "URL" is the backend's base address, without the query API path; a path prefix is allowed, for example `http://loki.example.com:3100`.
3. Fill in the type's own settings and the [field mapping](#mapping).
4. Click "Test connection" at the bottom of the drawer; it tests what is currently filled in, no need to save first.
5. Save after it says the connection succeeded. You can test again at any time from the row in the list.

> [!TIP]
> Use a read-only account. Logs and traces only query and never write, so the account needs nothing more than read access to the relevant indices, tables or tenant.

Fields of the connection section:

| Field                               | Meaning                                                                                        | Default and limits                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Name"                              | Display name of the data source; must be unique                                                | Required, up to 64 characters                                                                                                                                                                                                                                                                                                                                                              |
| "Environment"                       | Environment label such as prod or test; display and filtering only                             | Optional, up to 32 characters                                                                                                                                                                                                                                                                                                                                                              |
| "URL"                               | The backend's base address                                                                     | Required, starts with `http://` or `https://`, no whitespace, no credentials, query string or `#` fragment, up to 512 characters. Entering a loopback, private or link-local address (such as `localhost`, `10.x`, `192.168.x`) triggers a form notice first; whether it can be reached is decided by the platform's outbound access policy                                                |
| "Authentication"                    | "No authentication", "Basic (username + password)" or "Bearer (token)"                         | Defaults to "No authentication"                                                                                                                                                                                                                                                                                                                                                            |
| "Request timeout (ms)"              | Timeout of a single request to the backend                                                     | Default 10000, range 1000 to 30000                                                                                                                                                                                                                                                                                                                                                         |
| "Custom headers"                    | Extra headers sent with queries                                                                | Up to 20; names up to 64 characters, values up to 1024 characters. Credential headers (Authorization, Proxy-Authorization, Cookie, Set-Cookie), hop-by-hop headers (Connection, Keep-Alive, Proxy-Connection, Transfer-Encoding, TE, Trailer, Upgrade, Expect) and headers the client decides itself (Host, Content-Type, Content-Length, Content-Encoding, Accept-Encoding) cannot be set |
| "Skip TLS certificate verification" | Turn on when the backend uses a self-signed certificate; recommended on internal networks only | Off by default                                                                                                                                                                                                                                                                                                                                                                             |
| "Description"                       | Remark                                                                                         | Optional, up to 255 characters                                                                                                                                                                                                                                                                                                                                                             |
| "Enabled"                           | A disabled data source cannot be queried, is no longer probed, and links stop resolving to it  | On by default                                                                                                                                                                                                                                                                                                                                                                              |

The "Health" in the list ("Healthy", "Unhealthy", "Unknown") and "Last probe" come from scheduled system probes.

Editing, disabling and deleting:

- Passwords, tokens and header values are not shown again after saving; while editing they read "Already set; leave empty to keep it". When the scheme, host or port of the address changes, or "Skip TLS certificate verification" goes from off to on, those credentials and header values must be entered again.
- The address and credentials, field mapping, the two items that bound scope by container platform permissions, and the index / tenant / database / table settings decide which data the data source reads and how access scope takes effect; only someone unrestricted on this data source can change them: a system administrator, or someone one of whose roles has a condition-less [access scope](#scope) rule. Other users with edit permission can only change the name, description, environment, limits and enabled state; saving changes to the items above is refused.
- Disabling a data source asks for confirmation. The configuration is kept and it can be enabled again at any time.
- A data source still referenced by access scope rules, link rules or shared saved queries cannot be deleted; the message says the datasource is still in use and gives the reason. Delete or change the referencing objects first; if you only want to stop using it for now, disable it. Personal saved queries do not block deletion: once the data source is gone they become unbound and use the currently selected one when applied. Masking rules do not block it either: the deleted data source is removed from a rule's "Datasources" automatically, and a rule scoped to only that data source applies to all data sources from then on.
- A failed connection test gives the reason. "This address is blocked by the outbound access policy" means the address is outside what the platform allows; an administrator has to confirm it.
- The data source drop-downs on the access scope, link rule, masking rule and query audit pages take only the name, type and enabled state; they need no "Datasources" menu permission and never show the URL, authentication or health.

### Field mapping {#mapping}

The field mapping maps the standard fields to the real field names in the backend. An unmapped standard field cannot be used in filters, access scope or links; a log data source's "Time" and "Message" also decide how logs are sorted and displayed.

- You can first pick Fluent Bit, Vector, Promtail or OpenTelemetry with "Fill from a collector preset", then check against the actual fields. Presets are the field names under each collector's default configuration; adjust by hand when your collection config renamed fields.
- A trace data source takes the key of a span resource attribute or attribute. Left empty, the OpenTelemetry conventions apply: cluster `k8s.cluster.name`, namespace `k8s.namespace.name`, pod `k8s.pod.name`, host `host.name`, and the service is the span's own service name. Fill them in only when your trace data uses other keys.
- Field names start with a letter, underscore or `@` and contain only letters, digits and `_ . @ / -`, up to 128 characters.

### Data scope mode and limits {#datasource-scope}

The "Data scope mode" section decides whether a user's scope on the container platform counts as well:

- With "Include container platform scope" on, users can query on this data source the namespaces of the clusters and namespaces they can see on the container platform, with no need to configure access scope rules role by role. Using it requires the "Namespace" field to be mapped, plus the "Cluster" field mapped or "Cluster" filled in.
- "Cluster" is for data sources holding data of a single cluster; enter the name that cluster is registered under on the container platform. Leave empty when several clusters' data is stored.

The "Limits" section protects the backend; leave empty for the defaults:

| Field                       | Meaning                                           | Default and maximum         |
| --------------------------- | ------------------------------------------------- | --------------------------- |
| "Maximum time span (hours)" | The time range of a single query cannot exceed it | Default 168, up to 8760     |
| "Concurrent queries"        | Queries running at once on this data source       | Default 10, up to 100       |
| "Rows per page"             | Rows loaded per request in log search             | Default 100, up to 500      |
| "Maximum rows"              | Most rows one search can fetch, paging included   | Default 10000, up to 100000 |

### External-link data sources {#datasource-link}

When you already have a mature log or trace system and do not want to query it on the platform for now, create an "External link" data source: jumps skip the platform's search page and open an address assembled from a template instead.

- Fill in at least one of "Log URL template" and "Trace URL template", each up to 2048 characters.
- Available placeholders: `{from}`, `{to}` (Unix milliseconds), `{traceId}`, and `{ctx.key}`, for example `{ctx.namespace}`, `{ctx.pod}`. Values are URL-encoded.
- For example `https://logs.example.com/search?from={from}&to={to}&namespace={ctx.namespace}`.
- After creating it you still need a [link rule](#link) pointing to it before jumps use it.

## Access scope {#scope}

Access scope is maintained in [Access Scope](/telemetry/scope), which needs the "Access Scope" menu permission; creating, editing, enabling / disabling and deleting need the "Manage access scope" permission. It decides which data a role can query on a data source:

- A role without any rule sees no data; system administrators are unrestricted.
- All conditions in a rule must hold; the scopes of several rules and several roles are combined.
- When a data source has "Include container platform scope" on, the clusters and namespaces a user can see on the container platform count as well.

Create a rule:

1. Click "Create scope rule" and pick the "Role".
2. Leave "Datasource" empty to apply to all data sources, or pick a single one.
3. Add conditions: pick a field (a standard field such as "Cluster", "Namespace", "Service"), type a value and press Enter; several values are allowed. Each condition means "the field's value is one of the listed values".
4. Save.

| Limit                | Value                                   |
| -------------------- | --------------------------------------- |
| Conditions per rule  | At most 5; a field can appear only once |
| Values per condition | At most 500, each up to 253 characters  |

> [!WARNING]
> A rule without any conditions means the role is unrestricted on the selected data sources and can query all data.

Notes:

- Rules cannot be created or changed for a role you hold; the message says access scope rules cannot be maintained for a role you hold. Otherwise someone with the "Manage access scope" permission could add a condition-less rule to their own role and open up all data to themselves. To scope such roles, have a system administrator or someone outside the role do it; system administrators are exempt. Deleting a rule only narrows scope and is exempt too.
- When a data source has no mapping for a field a condition uses, the rule does not apply to that data source.
- After a rule is disabled or deleted, users who got their scope only from it will no longer find the corresponding data.
- When the scope is too complex for the data source to run, the query says "Your data scope is too complex"; rules need merging, for example combining one role's several rules into one.

## Query audit {#audit}

The query audit lives in the audit center: [Log & Trace Queries](/audit/telemetry) records every log and trace query, is read-only, and needs the audit center's "Log & Trace Queries" menu permission. The old address `/telemetry/audit` redirects here.

Click "Export CSV" at the top right of the list to download all records matching the current filters as a CSV file; above 5000 records, narrow the filters first.

- A time range is required, defaulting to the last day, spanning at most 92 days per query: after fixing one end, dates beyond the span are unselectable in the picker, and going beyond shows "The time range may span at most 92 days". You can also filter by username, data source, signal and result, or show only exports, only native queries, only unmasked queries.
- Live tail queries every 3 seconds; the same tail (same user, data source and conditions) is recorded once per 60 seconds. Changed conditions, exports and unmasked queries are recorded every time.
- Exports and unmasked queries write the audit before results return: when the audit cannot be written (the database being briefly down, say) the query fails with "The query audit could not be recorded" and returns no data; other queries write the audit asynchronously and are unaffected.
- Each record has the query time, user, data source, operation, result, rows returned, duration and source IP. "Result" is "Succeeded", "Failed" or "Denied"; failures and denials carry a reason.
- "Dropped (out of scope)" is the number of rows the backend returned but dropped for being outside the user's data scope. When it stays above zero, the data source's field mapping or access scope does not line up with the actual data, and is worth checking.
- Expand a row to see the query conditions of the time (paging cursors excluded).
- The retention of records is set under [Limits](#limits). Cleanup runs hourly: records expired for whole months are deleted month by month in bulk, the rest record by record in batches, so a record is gone within at most an hour of passing retention (in several rounds when the backlog is large).

## Link rules {#link}

Link rules are maintained on the "Link rules" tab of [Settings](/telemetry/setting?tab=link); creating, editing, enabling / disabling and deleting need the "Manage link rules" permission. When "View logs" or "View traces" is clicked on the alert, incident, pod and other pages, the platform carries a context (for example `cluster`, `namespace`, `pod`) to match the rules; the matched rule decides which data source the jump lands on and which filters it carries.

| Field              | Meaning                                                                                                                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Name"             | Display name of the rule; must be unique                                                                                                                                                                                                                     |
| "Links to"         | "Logs" or "Traces"                                                                                                                                                                                                                                           |
| "Priority"         | 0 to 1000; higher values are matched first, and on a tie the rule created earlier wins                                                                                                                                                                       |
| "Datasource"       | Data source used on a match: one of the same type as "Links to", or an external-link data source                                                                                                                                                             |
| "Match conditions" | The rule matches only when the values of these context keys are among the listed values, for example `cluster` is one of `prod-1`. At most 10 conditions, each with at most 50 values. A rule without conditions is a fallback rule that matches any context |
| "Field map"        | Which data source field a context key maps to, up to 20 entries. A context key not listed maps to the standard field of the same name if there is one; the rest are ignored                                                                                  |

A common arrangement: one rule per cluster, with the match condition `cluster` is one of that cluster's name and the data source holding its logs; plus a final fallback rule with the lowest priority and no conditions.

"Try it" at the bottom of the page takes a set of context key-value pairs (and an optional "Trace ID") and shows which data source the current rules resolve to and which filters they produce. The result is computed with your own data scope. "No match" means either no rule matches the context, the matched data source is disabled, or you have no data scope on the matched data source.

After a rule is disabled or deleted, when no other rule matches, the log and trace entries on other pages will fail to open the corresponding data.

## Masking rules {#mask}

Masking rules are maintained on the "Masking rules" tab of [Settings](/telemetry/setting?tab=mask); creating, editing, enabling / disabling and deleting need the "Manage masking rules" permission. Masking applies to log messages, field values and trace attributes before results are returned; changes take effect within 30 seconds.

Six rules are built in: 「JWT 令牌」, 「Bearer 令牌」, 「密码 / 密钥（key=value 形态）」, 「身份证号」, 「手机号」, 「邮箱」. Built-in rules can only be enabled or disabled, not edited or deleted.

Create a rule:

1. Click "Create masking rule" and fill in the "Name" and the "Regular expression". The regex is Go RE2 syntax, without lookarounds or backreferences, up to 512 characters, and must not match the empty string.
2. Choose the "Replacement": "Replace entirely with \*\*\*", or "Keep head and tail" with the number of leading and trailing characters to keep.
3. Optionally limit the "Datasources" and "Fields" it applies to. Data sources must be registered and not deleted (they may be disabled); a deleted data source is removed from the rule automatically. Among fields, `message` means the log message; for the others enter the field or attribute key. Leaving both empty applies the rule to the messages and all field values of all data sources. Field value statistics match field names loosely: a rule for `phone` also applies to the values of `phone.keyword` and `user.phone`.
4. Paste sample text into the "Sample preview" and click "Preview" to see the masked result and the number of matches. The preview is not saved.
5. Save.

At most 50 rules. After a rule is disabled or deleted, the content it used to mask is shown as is in search results.

> [!WARNING]
> Masking relies on regex matching, so it only catches content with a fixed shape and is no substitute for not logging sensitive data in the application.

Users with the "View unmasked content" permission can view original content on the search pages; grant it only to those who truly need it.

## Limits {#limits}

The module-level limits sit on the "Limits" tab of [Settings](/telemetry/setting?tab=limits); changing them needs the "Change limits" permission. Each data source's own limits are in its form, see [Data scope mode and limits](#datasource-scope).

| Field                                  | Meaning                                                                                                                                       | Default | Range           |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------- |
| "Default time range (minutes)"         | How far back the search pages query by default when opened                                                                                    | 15      | 1 to 10080      |
| "Query timeout (seconds)"              | A single query is aborted once it runs longer than this                                                                                       | 30      | 1 to 30         |
| "Concurrent queries per user"          | Queries each user may run at once; requests beyond it are rejected                                                                            | 3       | 1 to 20         |
| "Maximum rows per export"              | Most rows a single export contains; the server counts exports cumulatively per set of conditions and refuses further pages past it            | 50000   | 1000 to 1000000 |
| "Maximum live tail duration (minutes)" | Live tail stops automatically after running this long; the server accepts only tails that started within this duration and end at the present | 30      | 1 to 240        |
| "Query audit retention (days)"         | Audit records older than the retention period are purged, see [Query audit](#audit)                                                           | 180     | 7 to 3650       |

Concurrent queries, export counters and tail duration are each counted within every instance of the platform: with N instances running, one user can actually run up to N times the configured number of concurrent queries.

## Change log {#change-log}

Every create, change and delete of data sources, access scope rules, link rules, masking rules, saved queries and limits is written to the audit center's [Change Records](/audit/event); filter the module 「日志与链路追踪」 to see who changed what and when (with the before-and-after diff). Records of a data source contain no passwords, tokens or header values: passwords and tokens record only whether they were set, headers record only names. Saved queries record only the name, owner and size, not the search conditions themselves.
