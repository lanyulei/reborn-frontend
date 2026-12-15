# Logs and traces overview

Logs and traces let you search application logs, inspect call traces, and jump to the matching logs or traces from the alert, incident, pod and other pages, all inside the platform. It stores no data: logs and traces stay in the Elasticsearch, Loki, ClickHouse, Jaeger or Tempo you already have; this module only queries them, controls who can see what, and masks sensitive content before it is returned.

## Basic concepts {#concepts}

- Data source: the query address of a log or trace backend. Searches run against data sources, see [Connect a data source](telemetry-config.md#datasource).
- Signal: what a data source is for — "Logs", "Traces" or "External link". An external-link data source is not queried on the platform; it only points jumps at a system you already have.
- Standard fields: "Time", "Level", "Message", "Service", "Cluster", "Namespace", "Pod", "Host", "Trace ID". Field names differ between backends; the data source's "Field mapping" maps them to the standard fields, and filters, access scope and links all work on the standard fields.
- Access scope: which data a role can query on a data source, for example only a few namespaces. A user with no scope at all sees no data, see [Access scope](telemetry-config.md#scope).
- Link rules: when jumping in from another page, they decide which data source the jump lands on and which filters it carries, see [Link rules](telemetry-config.md#link).
- Masking rules: mask sensitive content such as tokens and phone numbers with regular expressions before results are returned, see [Masking rules](telemetry-config.md#mask).
- Query audit: who searched what and when, see [Query audit](telemetry-config.md#audit).

## Where the menus are {#menus}

Logs and traces sit under the "Operations" group of the top navigation. The sidebar menus are:

| Menu                                  | Purpose                                                                                  | Doc                                                     |
| ------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| [Log Search](/telemetry/log)          | Search logs by time range and filters                                                    | [Log search](telemetry-log.md)                          |
| [Trace Search](/telemetry/trace)      | Find traces by service, duration and other conditions, inspect the calls                 | [Trace search](telemetry-trace.md)                      |
| [Datasources](/telemetry/datasource)  | Connect log and trace backends                                                           | [Connect a data source](telemetry-config.md#datasource) |
| [Instrumentation](/telemetry/collect) | Generate installation manifests for the collection components, see which services report | [Collection setup](telemetry-collect.md)                |
| [Access Scope](/telemetry/scope)      | Restrict the data each role can query                                                    | [Access scope](telemetry-config.md#scope)               |
| [Settings](/telemetry/setting)        | Link rules, masking rules, limits                                                        | [Settings](telemetry-config.md#link)                    |

The query log is not in this group; it lives in the audit center as [Log & Trace Queries](/audit/telemetry), described in [Query audit](telemetry-config.md#audit).

Each menu has one menu permission, granted in [Roles](/system/role); creating, editing, deleting and other actions have separate button permissions.

> [!NOTE]
> When the logs and traces service is not deployed, the "Logs & Traces" menus still show (permission only): the log search and trace search pages say the service is unavailable; the datasource, access scope and other configuration pages stay usable, but operations that go through the service, such as testing a connection or checking coverage, fail with a message; the "View logs" and "View traces" entries on other pages are hidden. Ask an administrator to deploy it when you need it.

## Getting started from zero {#quickstart}

1. Connect at least one log or trace data source in [Datasources](/telemetry/datasource), fill in the field mapping, and save after the connection test passes.
2. Configure the scope of the roles that need to search in [Access Scope](/telemetry/scope). System administrators are unrestricted; other roles see no data without a rule.
3. Go to [Log Search](/telemetry/log) or [Trace Search](/telemetry/trace), pick a data source and start querying.
4. To jump in from other pages, add link rules under [Settings](/telemetry/setting?tab=link).
5. When the applications do not report traces yet, generate installation manifests with [Instrumentation](/telemetry/collect).

## Entries on other pages {#entries}

"View logs" and "View traces" entries appear on pages of other modules; opening one carries the current object's information (cluster, namespace, pod, time range, etc.) into the search page. An entry shows only when all of these hold:

- the logs and traces service is deployed;
- you have the "Log Search" or "Trace Search" menu permission;
- at least one enabled data source of the matching type is within your scope.

Which data source a jump lands on is decided by the [link rules](telemetry-config.md#link). When no rule matches, the search page keeps the carried-over conditions and leaves the choice of data source to you.

## When no data is found {#no-data}

| Symptom                                                                     | What to do                                                                                                                         |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| "You have no data scope on this datasource"                                 | Ask an administrator to configure a rule for your role in [Access Scope](/telemetry/scope)                                         |
| "The time range exceeds the span this datasource allows"                    | Narrow the time range, or ask an administrator to raise the data source's maximum time span (hours)                                |
| "Too many queries are running at once"                                      | Try again later; there is a concurrency limit per user and per data source, see [Limits](telemetry-config.md#limits)               |
| "The query timed out"                                                       | Narrow the time range or add filters                                                                                               |
| "The datasource is unreachable"                                             | Ask an administrator to test the connection in [Datasources](/telemetry/datasource) and check the address, credentials and network |
| "The logs and traces service is not deployed or is temporarily unavailable" | Ask an administrator to check that the logs and traces service is running                                                          |
| Queries work but the result is empty                                        | Check the time range and filters; when the data source's field mapping is wrong, filtering by standard fields also finds nothing   |
