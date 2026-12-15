# Cost management

Cost management pulls cloud bills into the platform to show where the money goes by service, region, project and department, allocates resource charges to departments, and notifies when cost approaches or exceeds a budget. Bills are ingested per day: Alibaba Cloud and Tencent Cloud are fetched by the platform on a schedule, other clouds and offline bills come in through file import.

## What you can do {#features}

- Dashboard: how much a month cost, how it compares with last month and roughly where it will land, daily or monthly trend, breakdown by dimension, and which items changed most versus the previous period, the same period last month and the same period last year. Every item on the dashboard drills into Resource Cost for the details.
- Resource cost: what each resource cost over a date range, which department it belongs to, and which allocation rule matched.
- Allocation: rules assign resources to departments; a department sees only its own costs.
- Cost anomalies: newly ingested billing days are checked hourly; when a service, department or billing account deviates clearly from its usual level on a day, an anomaly is recorded and summarised in one daily notification.
- Expiry & idle: finds subscription resources about to expire, plus unattached disks, unbound elastic IPs and stopped hosts, with their cost over the last 30 days and one reminder per day.
- Budgets: monthly amounts for all costs, one billing account or one department; notified when a threshold is crossed or the forecast exceeds the budget.
- Periodic reports: a weekly or monthly cost summary sent to chosen recipients.
- Reconciliation: after a month ends, compare the provider's monthly total with the sum of stored lines.
- "Cost" in the CMDB resource detail: once a billed resource is linked to a CMDB resource, its detail page shows the cost of recent months.

## Where the menus are {#menus}

Cost management sits under the "Infrastructure" group of the top navigation. The left menu:

| Menu                                 | Purpose                                                              | More                            |
| ------------------------------------ | -------------------------------------------------------------------- | ------------------------------- |
| [Overview](/cost/overview)           | Metric cards, trend, breakdown, comparison                           | [Dashboard](#dashboard)         |
| [Resource Cost](/cost/resource)      | Cost and attribution per resource                                    | [Resource cost](#resource)      |
| [Anomalies](/cost/anomaly)           | Services and departments deviating on a day                          | [Cost anomalies](#anomaly)      |
| [Expiry & Idle](/cost/advisor)       | Expiring and idle cloud resources                                    | [Expiry & idle](#advisor)       |
| [Budgets](/cost/budget)              | Monthly budgets and their alerts                                     | [Budgets](#budget)              |
| [Reports](/cost/digest)              | Weekly or monthly cost summaries                                     | [Periodic reports](#digest)     |
| [Allocation Rules](/cost/allocation) | Assign resources to departments                                      | [Allocation rules](#allocation) |
| [Billing Accounts](/cost/account)    | Cloud account credentials; fetching, importing and reconciling bills | [Connect billing](#onboarding)  |

Each menu has one menu permission, granted in [Roles](/system/role). Among the preset roles, Read-only viewer, Developer and On-call responder carry the four pages Overview, Resource Cost, Anomalies and Expiry & Idle (read-only, limited to their own departments' costs, anomalies and resources); Operations engineer carries all eight pages and every button permission. Custom roles need the pages chosen by hand. Actions inside the pages have their own button permissions:

| Menu             | Button permissions                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| Overview         | "View all costs", see [Data scope](#scope)                                                                   |
| Resource Cost    | "Export resource costs", see [Resource cost](#resource)                                                      |
| Anomalies        | "Handle and reopen", "Edit settings"                                                                         |
| Expiry & Idle    | "Ignore and restore", "Edit settings"                                                                        |
| Budgets          | "Manage budgets"                                                                                             |
| Reports          | "Manage report plans"                                                                                        |
| Allocation Rules | "Manage allocation rules", "Lock period", "Unlock period", see [Billing period lock](#period-lock)           |
| Billing Accounts | "Create account", "Edit account", "Delete account", "Test credentials", "Re-fetch bills", "Import bill file" |

## Connect billing {#onboarding}

API fetching currently supports Alibaba Cloud and Tencent Cloud. Other clouds (AWS, Huawei Cloud, …) and offline bills go through [file import](#import).

### Step 1: create a read-only sub-account in the cloud {#onboarding-credential}

The platform only needs to read bills, nothing else. Create a dedicated sub-account with only the read-only billing policy, then create access keys for it:

| Provider      | Policy required                     | The two values entered in the platform |
| ------------- | ----------------------------------- | -------------------------------------- |
| Alibaba Cloud | `AliyunBSSReadOnlyAccess`           | AccessKey ID, AccessKey Secret         |
| Tencent Cloud | `QCloudFinanceBillReadOnlyAccess`   | SecretId, SecretKey                    |
| AWS           | IAM permission `ce:GetCostAndUsage` | Access key ID, Secret access key       |
| Huawei Cloud  | `BSS Finance ReadOnlyAccess`        | Access Key ID, Secret Access Key       |

Notes on AWS and Huawei Cloud:

- AWS supports the global site (`amazonaws.com`) only, through the Cost Explorer API. AWS bills Cost Explorer API calls by count (USD 0.01 each): usually one call per billing day plus one for the monthly reconciliation. Lines are grouped by "service × linked account", without resource IDs, regions or tags (the API allows only two grouping dimensions per call, and resource-level data must be enabled separately and is kept for 14 days only), so allocation rules for an AWS account can use only the three attributes billing account, sub-account and service code; the charge category is always "Usage", and credits and deductions appear as negative amounts.
- Huawei Cloud supports the China site (`myhuaweicloud.com`) only, through the billing center's "resource consumption records" and "monthly consumption summary" APIs; lines carry the resource ID, region, enterprise project and tags.
- Neither integration has been tested against real accounts. After connecting one, first verify with "Test credentials" and the first day of backfill; when the numbers do not match, report the error code the provider returned.

### Step 2: create a billing account {#onboarding-account}

Click "New billing account" in [Billing Accounts](/cost/account):

| Item        | Description                                                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name        | 1 to 64 characters, unique                                                                                                                                       |
| Provider    | "Alibaba Cloud", "Tencent Cloud", "AWS" and "Huawei Cloud" are fetched via API; "File import" only accepts uploaded bill files. Cannot be changed after creation |
| Credentials | The access keys from the previous step. Write-only: after saving the page shows only "secret saved", never the value                                             |
| Currency    | The billing currency, three uppercase letters, default CNY. Cannot be changed after creation                                                                     |
| Start date  | Bills are backfilled from this day; defaults to the 1st of last month, at most 24 months back. Cannot be changed after creation                                  |
| Enabled     | When disabled, bills are no longer fetched on schedule; existing data is kept                                                                                    |

When editing an account, an empty secret keeps the stored one; changing the AccessKey ID (SecretId / Access key ID) requires entering the secret again.

After saving, "Test credentials" is available under "More" in the list: the platform sends one read-only billing query to the provider with the stored credentials. When it fails, the provider's error code and message are shown; the usual causes are a mistyped key or a sub-account without the read-only billing policy.

> [!NOTE]
> Account secrets are stored encrypted with the platform's encryption master key. When no master key is configured, creating an API-based account fails with "The encryption master key is not configured"; contact your administrator. File-import accounts are not affected.

### Step 3: wait for the backfill {#onboarding-backfill}

After the account is created, the platform backfills bills day by day from the start date, one fetch task per day. "Pending tasks" in the list is the number of days still queued; "Latest billing day" is the newest day already stored. Once the backfill finishes, the overview has data.

From then on bills are maintained automatically in the background:

- The last 3 days are re-fetched every 6 hours. Providers revise freshly issued bills; re-fetching picks up the revised numbers.
- After the 5th of each month, the whole previous month is re-fetched once.
- Automatic gap filling: days that never arrived because of an expired credential or a network failure are found within the last 62 days, and each round backfills at most 31 days per account; days whose backfill failed are retried 24 hours later.
- Fetching replaces a whole day at a time, so fetching the same day any number of times never counts it twice.
- Months whose [billing period is locked](#period-lock) are no longer fetched; routine re-fetches and automatic gap filling skip them.

Billing days are cut in Beijing time.

"Missing days" in the list is the number of days in the last 62 days (excluding the latest 2 — bills usually appear a day or two later) with no successfully fetched bills; hover to see the first and last day of the gap. Accounts with gaps get a "Fill gaps" action in the row, which opens the re-fetch dialog pre-filled with the gap range. Only enabled, API-fetched accounts are checked for gaps.

### Fetch history and manual re-fetch {#onboarding-tasks}

Under "More" in the list:

- "Fetch history": this account's fetch tasks, one per billing day, with the reason (routine, month-end re-fetch, backfill, manual re-fetch, auto backfill), status, attempts, ingested lines, that day's amount and the error.
- "Re-fetch bills" (in the action column): manually re-fetches a range of dates. Not before the start date, not after yesterday, at most 366 days; days already queued are not queued again. When the range touches a locked month the whole request is refused; unlock it first.

When "Latest fetch" shows "Failed", hover the reason underneath to read it in full, then wait for the next routine fetch or re-fetch manually after fixing the cause.

### Delete an account {#onboarding-delete}

Deleting a billing account deletes all of its billing data with it, unrecoverably. An account still used as a budget's scope cannot be deleted; delete or change that budget first. An account with bills in a locked month cannot be deleted either; unlock that month first.

## File import {#import}

For clouds without API fetching and for offline bills, create a billing account with the provider "File import", then click "Import bills" in the action column of the list to upload a CSV.

File requirements:

- CSV, UTF-8 encoded, at most 32 MiB.
- Column names follow the FOCUS spec, case-insensitive.
- One file covers at most 366 days.
- The currency must match the account's currency.

| Column              | Required | Meaning                                                               |
| ------------------- | -------- | --------------------------------------------------------------------- |
| `ChargePeriodStart` | Yes      | Start of the charge period. The billing day takes its date part as-is |
| `BilledCost`        | Yes      | Billed cost (after discounts)                                         |
| `BillingCurrency`   | Yes      | Currency, must match the account                                      |
| `ServiceName`       | Yes      | Service name                                                          |
| `ListCost`          | No       | List cost                                                             |
| `ResourceId`        | No       | Resource ID                                                           |
| `ResourceName`      | No       | Resource name                                                         |
| `RegionId`          | No       | Region                                                                |
| `SubAccountId`      | No       | Sub-account                                                           |
| `ChargeCategory`    | No       | Charge category: `Usage`, `Purchase`, `Credit`, `Adjustment`, `Tax`   |
| `PricingCategory`   | No       | Pricing: `Standard`, `Dynamic`, `Committed`                           |
| `Tags`              | No       | Tags, a JSON object                                                   |
| `x_Project`         | No       | Project or resource group                                             |

A minimal example:

```
ChargePeriodStart,BilledCost,BillingCurrency,ServiceName,ResourceId,RegionId
2026-11-01T00:00:00Z,12.50,USD,Compute,i-example-01,region-a
2026-11-01T00:00:00Z,3.20,USD,Object Storage,bucket-example,region-a
```

Importing takes two steps:

1. After the file is picked, the platform only validates it, writing nothing, and shows the data rows, billing days, period, merged lines and the total amount.
2. Only when the numbers check out does "Import" write the data.

Import rules:

- One invalid row rejects the whole file and nothing is written. The message names the row and the problem.
- Every billing day present in the file is replaced as a whole: existing bills for those days are overwritten by the file. Keep one billing day in one file; split across two files, the second overwrites the first.
- A file containing billing days in a locked month is rejected at validation; unlock that month first.
- File-import accounts have no automatic fetching, no monthly reconciliation, and no missing-days count.

## Dashboard and data scope {#dashboard}

[Overview](/cost/overview) picks the month at the top, defaulting to the current one. With bills in several currencies you can switch currency; currencies are shown separately and never converted. Next to the month is the billing day the data runs through.

Metric cards:

| Metric                 | Meaning                                                                                                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Month to date          | Billed cost of the chosen month from its start to the data-through day                                                                                                                                  |
| Same period last month | Billed cost over the same number of days last month, with the change below                                                                                                                              |
| Last month total       | Billed cost of the whole last month                                                                                                                                                                     |
| Month-end forecast     | Extrapolated from last month's curve shape first, falling back to an average-day extrapolation when last month is not usable — see [Budgets](#budget). For a finished month it equals that month's cost |
| Unallocated            | Month-to-date cost matched by no allocation rule. Visible only to those who can view all costs                                                                                                          |

When a billing account's latest fetch failed, the top of the page shows how many, and the data may be incomplete; "View billing accounts" leads there to fix it. When account-days in the last two months fetched no bills, another banner shows how many: the platform backfills them automatically, or you can handle it manually with "Fill gaps" on the billing accounts page. These two banners are global and not trimmed to the viewer's department scope.

When the chosen month's [billing period is locked](#period-lock), "Period locked" appears next to the month and its numbers no longer change. When the month has open [anomalies](#anomaly), another banner shows the count and "View anomalies" leads there; people limited to their department scope only count their own departments' anomalies.

Below the metric cards are the filters (billing account, service, region, project, department, unallocated only) and the cost metric. Filters combine with AND, multiple values within one filter with OR; they drive the trend and breakdown, not the metric cards above. There are two cost metrics:

- Billed cost: what is actually payable after discounts; the default.
- List cost: the list price without discounts.

The trend chart can be viewed daily or monthly, or split by a dimension: service, region, project, department, billing account, charge category, pricing. When split, only the top items by amount are kept and the rest merge into "Other". Daily view covers the chosen month; monthly view covers the 12 months up to the chosen one.

The breakdown table lists the chosen month's amount and share per chosen dimension, plus the previous equal-length period's amount and the change. When there are many values only the top 50 by amount are listed and the rest merge into one "Other" row, so the rows always add up to the total.

Below the breakdown is the period comparison: per chosen dimension, the amounts of the current and base period, the difference and the percentage, largest absolute difference first, so the biggest risers and fallers are both on top. There are three base periods:

| Base period            | Meaning                                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Previous period        | The equal-length span right before this one; the default. When this period is a whole month the base period is too (last month) |
| Same period last month | Start and end moved back one month. When last month lacks the day, the month end is used, e.g. March 31 maps to February 28     |
| Same period last year  | Start and end moved back one year. February 29 maps to February 28 of last year                                                 |

The comparison lists only the 20 items that changed most; the rest merge into one "Other" row, and the rows add up to the total. Above it the page shows both periods' totals and the change. When the base period has no bills yet (for example right after connecting), its amount is 0 and the percentage shows "—".

Names in the breakdown and comparison tables are links: they open [Resource Cost](#resource) filtered to the same dates, the same value and the current filters, showing which resources the money went to. Charge category and pricing have no matching filter in Resource Cost, so they cannot be clicked through; the merged "Other" row cannot either.

What a few values mean:

- Charge category: usage, purchase, credit, adjustment, tax, other.
- Pricing: on-demand, subscription, other.
- A region or project shown as "Unspecified" means the bill has no value for it.
- A department shown as "Unallocated" means no allocation rule matched.

### Data scope {#scope}

Being able to open the reports is not the same as seeing all costs:

- Whoever holds "View all costs" (a button permission under Overview) sees everything.
- Everyone else sees only the costs of the departments they belong to or lead, sub-departments included. The top of the page notes "Only costs of the departments you belong to or lead are shown".

People limited to their department scope also cannot see unallocated cost and get no "Unallocated" metric card; they cannot split or filter by billing account and get no "Unallocated only" filter.

The budget list is a global management view; progress is not trimmed to the viewer's department scope.

### Resource cost {#resource}

[Resource Cost](/cost/resource) lists the cost of each resource over a date range, highest amount first. The range is at most 92 days and defaults to this month. Filter by billing account, service, region, project, owning department and unallocated only, or search by resource name or resource ID.

A resource whose "Department" shows "Unallocated" was matched by no rule; "Matched rule" is the rule that assigned it to the current department. Some charges are not tied to a resource (for example account-level fees); such rows show "Charges not tied to a resource".

When the resource is linked to a CMDB resource and you have the Instances menu permission, the resource name is a link into the CMDB resource detail. In the other direction, the bottom of the attributes tab of a CMDB resource detail shows its cost of recent months, see [Resource detail](cmdb-ci.md#attrs).

When the date range crosses a locked month, the resource's attribution inside the locked month comes from the snapshot taken at lock time and the other months from the current rules; when they differ the resource occupies two rows, each with its department and matched rule.

Resource-level detail can be given a retention period by operations configuration (kept forever by default). Months past retention lose only the detail; daily aggregates and reports continue, but the Resource Cost page, exports and per-resource drilldown no longer cover those months.

Whoever holds "Export resource costs" gets "Export CSV" at the top right of the list: under the current filters and search terms it exports the top 10000 resources by amount as a CSV with the same columns as the list plus service code and cloud tags. The export covers the same scope as the list, so a department-scoped viewer exports only their departments' resources; above 10000 a note says only the leading part was exported — narrow the dates or filters and export the rest. Every export is recorded in the audit center.

## Cost anomalies {#anomaly}

[Anomalies](/cost/anomaly) lists services, departments or billing accounts whose cost on a day clearly deviates from their usual level. Once bills are ingested the platform checks each new billing day hourly; the top of the page states through which day it has checked.

### What counts as an anomaly {#anomaly-rule}

For each dimension enabled in settings, each value's (each service, each department including "Unallocated", each billing account) billed cost of the day is compared with the median of its daily amounts over the preceding baseline days; days without cost inside the baseline count as 0. Both conditions together record one anomaly:

- The day is at least the threshold percentage above the baseline, or at least that far below it.
- The difference between the day and the baseline is at least the minimum difference.

A few notes:

- The median, not the mean, keeps a one- or two-day spike from raising the baseline.
- A value must have appeared on at least 7 days inside the baseline window to be checked, so freshly connected accounts and newly launched services are silent for the first days.
- Currencies are evaluated separately and never converted. The minimum difference is compared in the original currency.
- A drop is judged only once that day's bills are complete (all accounts ingested successfully). While some account has not delivered that day, a low amount is normal, so only rises are checked and drops wait until the gap is filled; if the day stays incomplete for more than 5 days it is checked on the available data, waiting no longer.
- One anomaly per day and per value; days already checked are never rechecked, and settings changes apply only to later days. Days missed during platform downtime are caught up after recovery, at most the last 14.

### What is on the page {#anomaly-page}

The list is newest billing day first, larger deviation first within a day; it defaults to the last 31 days, the range (at most 366 days) and dimension filters can be changed, and it switches between "Open" and "Handled". Each row shows that day's amount, the baseline, up or down and the deviation percentage; "Baseline is 0" means no cost in the preceding days and cost suddenly appeared. The item name is a link into [Resource Cost](#resource) listing the resources for that day and value.

The data scope matches the cost reports, see [Data scope](#scope): without "View all costs" you see only the department dimension, only your own departments (sub-departments included), and no service-dimension, account-dimension or "Unallocated" anomalies; the top of the page says so.

### Handling {#anomaly-handle}

The platform only finds them. Once the cause is confirmed (a batch of subscription hosts added, a big promotion on a day), click "Mark handled" (requires the "Handle and reopen" button permission); the note is optional, up to 255 characters. Once handled the item no longer counts as open and leaves the overview banner; under "Handled" the note and time are shown, and "Reopen" puts it back. Handling and reopening are recorded in the audit center.

### Settings {#anomaly-setting}

"Settings" at the top right of the page (requires the "Edit settings" button permission):

| Item               | Description                                                                             |
| ------------------ | --------------------------------------------------------------------------------------- |
| Enable detection   | When off, new billing days are not checked; found anomalies are kept. On by default     |
| Dimensions         | Service, department and billing account can each be toggled; all on by default          |
| Baseline days      | Integer 7 to 90, default 28. More days is steadier but less sensitive to gradual growth |
| Threshold          | Integer percent 5 to 1000, default 30                                                   |
| Minimum difference | An amount of 0 or more with up to 6 decimals, default 100, to ignore small fluctuations |
| Notifications      | Whether to send the [digest](#anomaly-notify); on by default                            |
| Recipients         | Up to 20 users, optional                                                                |

The settings are one global copy and apply to days checked after saving. If saving says "Someone else changed this", someone edited first; close and reopen, then edit again.

### Notifications {#anomaly-notify}

- One digest is sent when new anomalies are found, gathering that day's findings; at most one a day, nothing on days without anomalies.
- One digest lists at most 20 items individually (larger deviation first); the rest are counted only — see the page for the full list.

Who receives it:

- The recipients filled in settings, when present.
- Otherwise the notification center's route 「成本异常提醒」 decides.

The event type is `cost.anomaly.digest`; its route and template can be changed in the notification center, see [Routes, silences and subscriptions](notify-rule.md).

> [!NOTE]
> The route 「成本异常提醒」 is created during upgrade and bound only to the email channels enabled at that time. When there was no email channel then, its target channels are empty and the digest does not go out; pick a channel for it in [Routes](/notify/rule/route).

## Expiry & idle {#advisor}

[Expiry & Idle](/cost/advisor) lists two kinds of cloud resources worth acting on: subscription resources about to expire and stop working, and resources that look unused yet still billed. The platform scans the hosts, databases, disks and elastic IPs in the CMDB hourly; the top of the page shows the last scan. With a monitoring datasource connected it also finds running hosts whose CPU stays low, see [Under-utilized hosts](#advisor-util).

> [!NOTE]
> The data comes from CMDB cloud discovery, not from bills. Without a cloud sync source configured this page is empty, see [Resource sync](cmdb-sync.md#cloud).

### What is detected {#advisor-kinds}

| Type                | Resources involved                   | Basis                                                                                                                                                |
| ------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Expiring            | Hosts, databases, disks, elastic IPs | The resource has an expiry time, its billing method is not on-demand or spot, and it expires within the lead time or has already expired             |
| Unattached disk     | Disks                                | The provider reports the state unattached                                                                                                            |
| Unbound elastic IP  | Elastic IPs                          | The provider reports the state unbound                                                                                                               |
| Stopped host        | Hosts                                | The provider reports the state stopped                                                                                                               |
| Under-utilized host | Hosts                                | Running, with the average CPU usage of the last few days in monitoring below the threshold. A monitoring datasource must be chosen in settings first |

A few notes:

- Expiry looks only at the expiry time and billing method. A manually filled expiry time counts the same.
- Idle looks only at the provider-reported state, and only at discovered resources synced within 3 days. Manually entered resources, and resources whose discovery is stale or long unsynced, are not judged idle.
- The idle judgement is conservative: only unambiguous states count, and unrecognized states are never idle.
- One resource can appear on two tabs at once, for example a subscription host that is stopped.
- Under-utilized looks only at running hosts; stopped ones belong to "Stopped host" and their usage is not considered.

### Lead times and observation days {#advisor-days}

- Expiry lead times: 30, 7 and 1 day by default. A resource is listed once it expires within the largest value (30 days), and expired resources stay listed; a reminder fires each time it crosses one value.
- Idle observation days: 7 by default. A resource is listed and reminded only after being idle this many days in a row, to avoid counting a brief stop or a freshly detached disk as idle. Those not yet at the count appear in "Observing" at the top and not in the list. Entering 0 lists a resource as soon as it is found.

These two, which types are enabled and whether to remind are all changed under "Settings" at the top right (requires the "Edit settings" button permission):

| Item              | Description                                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Enabled types     | The five types toggle individually; unchecked types are neither listed nor reminded. Enabling "Under-utilized host" requires choosing a monitoring datasource |
| Expiry lead times | Integers 1 to 90, 1 to 5 values, no duplicates                                                                                                                |
| Idle observation  | Integer 0 to 90; applies to under-utilized too                                                                                                                |
| Daily reminder    | Whether to send the [daily reminder](#advisor-notify); on by default                                                                                          |
| Recipients        | Up to 20 users, optional                                                                                                                                      |
| Under-utilized    | Monitoring datasource, CPU threshold, window, PromQL expression, host address label, see [Under-utilized hosts](#advisor-util)                                |

The settings are one global copy and take effect on the list and summary immediately, without waiting for the next scan. If saving says "Someone else changed this", someone edited first; close and reopen, then edit again.

### Under-utilized hosts {#advisor-util}

This type ignores the provider state and looks at monitoring: choose a Prometheus-compatible datasource enabled in the monitoring center, and each scan runs one PromQL that brings back each host's average CPU usage of the last few days; hosts below the threshold are listed as under-utilized. No datasource is chosen by default, so nothing is detected.

| Item                  | Description                                                                                                                                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Monitoring datasource | The dropdown holds datasources enabled in the monitoring center and needs view permission on them; leave empty for no detection. When the datasource is disabled or deleted this type stops, and existing items stay until metrics are queryable again |
| CPU threshold         | A percentage 1 to 100, default 10                                                                                                                                                                                                                      |
| Window                | 1 to 30, default 7: averaged over this many recent days                                                                                                                                                                                                |
| PromQL expression     | Leave empty for the built-in expression (node_exporter's `node_cpu_seconds_total`). A custom one returns one series per host whose value is the CPU usage percentage; `{days}` is replaced by the window. At most 1024 characters                      |
| Host address label    | The label name carrying the host address, default `instance`. Values look like `10.0.0.5` or `10.0.0.5:9100`; the port is stripped                                                                                                                     |

How hosts are matched: the series' host address is compared with the CMDB host's private and public IPs; matching either is enough, and when one host matches several series the highest-usage one is taken. Unmatched hosts are not judged. The requirements match the other idle types: discovered, synced within 3 days, provider state running. After the observation days it is listed and reminded; the list has a "CPU usage" column with the value at the last scan.

When the monitoring query fails (datasource unreachable, bad expression) that round skips under-utilized; listed items do not disappear because of it, and a warning goes to the platform log. When the expression returns more than 20000 series only the leading part is evaluated.

### What is on the page {#advisor-page}

The summary at the top counts open items only:

| Metric                  | Meaning                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Expiring                | Resources expiring and already expired; below are those expiring within 7 days and those expired                                                                   |
| Idle resources          | Idle resources past the observation days; below is the count of each kind                                                                                          |
| Idle cost, last 30 days | Total billed cost of these idle resources over the last 30 days. With several currencies only the one with the highest cost counts; "—" when there is no cost data |
| Observing               | Resources found idle but not yet past the observation days                                                                                                         |

Below are the two tabs "Expiring" and "Idle", both searchable by resource name or cloud resource ID, filterable by provider, and switchable between "Open" and "Ignored"; the idle tab also filters by type. Expiring sorts by expiry time, nearest first, with expired and within-7-days entries highlighted; idle sorts by last-30-day cost, highest first.

The "State" in the list is the provider's raw value. "Cost, last 30 days" is the resource's billed cost of the last 30 days in the bills; it is empty when the resource is not found there (that cloud account's bills are not connected, or the resource ID does not match), and so is the department. With the Instances menu permission the resource name links into the CMDB resource detail.

The data scope matches the cost reports, see [Data scope](#scope): without "View all costs" you see only resources attributed to your own departments, as the top of the page notes. Attribution comes from allocation rules, and resources not found in the bills have none, so they are invisible to these viewers.

### Handling and ignoring {#advisor-ignore}

The platform only finds them; renewing, releasing and re-attaching happen in the provider's console. Once a resource is back to normal (renewed so the expiry moved out, disk re-attached, host restarted, resource released), the item disappears at the next scan — no manual close is needed.

Items confirmed as not needing action can be "Ignored" (requires the "Ignore and restore" button permission); the reason is optional, up to 255 characters. An ignored item leaves the summary and the reminders; under "Ignored" the reason and time are shown, and "Restore" puts it back. When an ignored resource returns to normal and later shows up again, it is listed as a new item.

### Daily reminder {#advisor-notify}

- At most one a day, sent after 9:00 (Beijing time), gathering that day's reminders.
- Only new situations are reminded: a resource newly crossing a lead time (once more at expiry), or an idle resource just past its observation days. Already-reminded, unchanged items are not repeated daily. Days with nothing new get no email.
- One email lists at most 20 resources individually — expiring first (sooner first), then idle (higher cost first); the rest are counted only — see the page for the full list.
- Ignored items and disabled types are not reminded.

Who receives it:

- The recipients filled in settings, when present.
- Otherwise the notification center's route 「到期与闲置提醒」 decides.

The event type is `cost.advisor.digest`; its route and template can be changed in the notification center, see [Routes, silences and subscriptions](notify-rule.md).

> [!NOTE]
> The route 「到期与闲置提醒」 is created during upgrade and bound only to the email channels enabled at that time. When there was no email channel then, its target channels are empty and the reminder does not go out; pick a channel for it in [Routes](/notify/rule/route).

## Allocation rules {#allocation}

[Allocation Rules](/cost/allocation) decide which department each resource's cost belongs to.

- Rules are checked in priority order, lower numbers first, and the first match wins; the resource goes to that rule's target department, or is split across departments by the rule's allocation (see [Shared costs](#allocation-shared)).
- Conditions within one rule combine with AND and must all hold; multiple values within one condition are OR, any one suffices. Values are case-sensitive.
- Resources matched by no rule are "Unallocated".
- A department's cost view includes its sub-departments.

Attributes available to conditions:

| Attribute                                          | Meaning                                                                                                                    |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Billing account                                    | Which billing account the resource belongs to. Supports "is one of" only                                                   |
| Sub-account                                        | The sub-account in the cloud                                                                                               |
| Service code                                       | The cloud service's code. Does not support "has a value"                                                                   |
| Region                                             | The resource's region                                                                                                      |
| Project / resource group                           | The cloud project or resource group                                                                                        |
| Resource ID, resource name                         | The provider-side resource ID and name                                                                                     |
| Cloud tag                                          | The resource's tags in the cloud; a tag key is required                                                                    |
| CMDB environment, CMDB owner, CMDB tag, CMDB model | Once the billed resource is linked to a CMDB resource by its cloud resource ID: the CMDB environment, owner, tag and model |

There are three comparisons: "is one of", "starts with one of", "has a value". "Has a value" needs no values.

| Limit                       | Value                             |
| --------------------------- | --------------------------------- |
| Rules in total              | 200                               |
| Conditions per rule         | 1 to 10                           |
| Values per condition        | 100                               |
| Priority                    | 1 to 10000, ties by creation time |
| Departments per shared rule | 2 to 20, weights 1 to 10000       |

When creating or editing a rule you can click "Preview matches": nothing is saved; it returns how many resources these conditions match, with a few samples. The preview evaluates these conditions alone and ignores the rules ahead of them; with many resources only part are checked and a note says the real count may be higher.

### Shared costs {#allocation-shared}

When one resource's cost is borne by several departments together (a shared database, gateway, common cluster, …), change the rule's "Allocation" from "Single department" to one of the two below and list the sharing departments:

| Allocation     | How it splits                                                                                                                                                                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fixed ratio    | Each department gets a weight (1 to 10000); its share = weight ÷ sum of weights. The form shows the percentages live                                                                                                                                                                                          |
| By direct cost | Computed per billing month: in the same billing account, how much these departments spent on resources assigned to them alone by "Single department" rules sets the ratio for splitting the shared resource's cost; shared evenly when none has any that month. The shared resource itself is not direct cost |

The split amounts are booked under each department, and Overview, department views, Resource Cost, budgets, anomalies and reports all show the split numbers; in Resource Cost a shared resource occupies one row per department with its share. Department-scoped viewers see only their own department's share. Resources matched by shared rules are not "Unallocated".

Changing a shared rule's departments or weights does not re-match its resources, but history is re-aggregated under the new shares; for rules split by direct cost, any day's bills landing recomputes the whole month's shares. Locked months are unaffected: at lock time each shared resource's shares per department were frozen as a snapshot too.

### After changing rules {#allocation-apply}

After a rule is created, changed, toggled or deleted, the background re-evaluates all existing resources and re-aggregates historical bills under the new attribution, so rule changes apply to past data as well. While recomputing, the top of the page shows "Applying" and department attribution in reports stays as before; above the rule list the current unallocated resource count and the time rules were last applied are shown, and hovering the yellow question mark next to it explains allocation rules.

Changes to CMDB environment, owner or tags do not trigger a recompute immediately; attribution updates at the resource's next routine fetch.

### Unallocated analysis {#allocation-unallocated}

Whoever holds "View all costs" sees "Unallocated cost analysis" below the rule list: pick a date range (at most 92 days, default this month) and it shows how much cost in that span reached no department, its share of all cost and how many resources are involved, split three ways: the top 10 by amount per billing account, service and region, the rest merged into "Other"; below are the top 10 unallocated resources and the cloud tag keys seen on them (the count of resources carrying each key in parentheses).

With the "Manage allocation rules" permission each row has "Create rule from this": clicking an account, service, region or resource ID opens the new-rule drawer with the condition prefilled ("is one of"); clicking a tag key prefills "has a value", which can be changed to split by value into different departments before saving. Once the rule is saved and applied, the block recomputes automatically.

### Billing period lock {#period-lock}

After finance has reconciled a month, the month can be locked so its numbers stop moving. "Billing periods" below the allocation rules page lists the last 24 finished months, each with its lock state, billed and unallocated amounts per currency, and the three pre-lock checks: how many account-days are missing, how many accounts mismatch, how many fetch tasks are still queued.

After a month is locked (requires the "Lock period" permission):

- The month accepts no more changes: routine re-fetches and automatic gap filling skip it, manual re-fetches and file imports touching it are refused, and accounts with bills in it cannot be deleted.
- Each resource's department and matched rule in the month are frozen as a snapshot; later allocation rule or CMDB attribute changes do not affect it, and reports aggregate the month from the snapshot.
- A note of at most 255 characters can be filled in, for example "Reconciled by finance".

When locking is impossible: only finished months can be locked, not the current one; when allocation rules are recomputing or fetch tasks for the month are still queued, they must finish first. Missing days and mismatches do not block locking, but the dialog lists them — confirm before locking.

After unlocking (requires the "Unlock period" permission) the snapshot is deleted, the month is re-attributed under the current allocation rules, and later re-fetches and imports take effect again. Locking and unlocking are recorded in the audit center.

## Budgets {#budget}

[Budgets](/cost/budget) sets amounts per month, quarter or year. The list shows each budget's scope, period, amount, spent this period and its share (with the period's dates), forecast, alert thresholds and enabled state.

Creating a budget:

| Item             | Description                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Scope            | "All costs", "Billing account", "Department". A department scope includes sub-departments. Cannot be changed after creation                      |
| Period           | "Monthly" (calendar month), "Quarterly" (calendar quarter), "Yearly" (calendar year). The amount is per period. Cannot be changed after creation |
| Currency         | Only bills in this currency are counted. An account scope follows the account's currency. Cannot be changed after creation                       |
| Budget           | The amount for one period, greater than 0, up to 6 decimals                                                                                      |
| Alert thresholds | Percent of the budget, integers 1 to 1000, at most 5 levels, default 80 and 100                                                                  |
| Forecast alert   | When on, an advance notice is sent when the forecast exceeds the budget                                                                          |
| Recipients       | Up to 20 users, optional                                                                                                                         |

At most 200 budgets.

When notifications are sent:

- Checked after every bill ingestion. One notification when the actual amount crosses a threshold level.
- Crossing several levels at once sends only the highest; each level of each budget fires once per period.
- When the forecast exceeds the budget while the actual amount has not reached it, one warning is sent. During the first 7 days of a period the previous period keeps being checked too, because its last days' bills arrive only now.

How the period-end forecast is computed:

- The month-end forecast extrapolates from last month's curve shape first: the ratio of last month's usage charges through the same day to last month's total, divided into this month's usage charges to date, gives the estimate of the month's usage charges, plus the non-usage charges already incurred this month. Bills with a steady in-month rhythm (low weekends, mid-month settlement) are predicted better this way than by an average day.
- When last month has no data, its same-day portion is under 25% of the month, or this month has fewer than 3 days of data, it falls back to an average day: month-to-date amount + the average daily usage charges of up to the last 7 days × the days remaining. Overview's "Month-end forecast" uses the same method.
- Quarterly and yearly budgets: the amount incurred this period + the rest-of-month forecast of the data-through month + an estimate for each remaining full month taken from the data-through month's forecast.

Who receives them:

- The recipients on the budget, when present.
- Otherwise the notification center's route 「成本预算告警」 decides.

The two event types are `cost.budget.exceeded` (threshold crossed) and `cost.budget.forecast` (forecast exceeded); their routes and templates can be changed in the notification center, see [Routes, silences and subscriptions](notify-rule.md). The notification carries the budget name, scope, period (e.g. 2026-05, Q2 2026), the period's last day, the percent used, the amount and the data-through day, with no links — open Budgets or Overview for the details.

> [!NOTE]
> The route 「成本预算告警」 is created during upgrade and bound only to the email channels enabled at that time. When there was no email channel then, its target channels are empty and the notifications do not go out; pick a channel for it in [Routes](/notify/rule/route).

## Periodic reports {#digest}

[Reports](/cost/digest) sends a weekly or monthly cost summary to chosen recipients — handy for department leaders and finance to glance at without signing in. The list shows each plan's period, scope, currency, recipients, the last period sent and the next expected send date.

Creating a report plan (requires the "Manage report plans" button permission):

| Item       | Description                                                                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| Name       | 1 to 64 characters, unique                                                                                             |
| Period     | "Weekly" runs Monday to Sunday; "Monthly" is a calendar month                                                          |
| Currency   | Only bills in this currency are counted, default CNY                                                                   |
| Scope      | "All costs" sums every bill in the platform; "Department" sums only that department's (sub-departments included) costs |
| Recipients | Up to 20 users, optional                                                                                               |

At most 50 report plans. Report plans are a global management view: whoever can open the page sees every plan, and report content follows the plan's scope rather than the viewer's department scope, so who gets a department-scoped report — and who receives it — is the administrator's call.

When they are sent:

- Weekly reports go out 2 days after the week ends (Tuesday), monthly reports on the 7th of the next month, both after 9:00 (Beijing time). The two-day wait is for the last two days' bills to arrive; monthly waits until the 7th because the month-end re-fetch finishes only after the 5th.
- One send per period. When downtime misses a send date, the most recent due period is sent after recovery; earlier ones are not.
- A disabled plan stops sending; re-enabling continues from the next period, without making up the disabled ones.
- Changing the period (weekly to monthly or back) restarts from the next period.
- "Send now" sends the most recent finished period at once, without affecting scheduled sending or "Last sent"; every send-now is recorded in the audit center.

What is in a report:

- The period total versus the previous period's total and the change percentage, with the billing day the data runs through.
- The top 5 services and top 5 departments by amount, each with amount and share.
- The 5 services that grew most versus the previous period (growth only).
- The progress of each budget in scope (at most 10; a department-scoped report lists only that department's budgets).
- The count of open cost anomalies in the period.

Who receives it:

- The recipients on the plan, when present.
- Otherwise the notification center's route 「定期成本报告」 decides.

The event type is `cost.report.digest`; its route and template can be changed in the notification center, see [Routes, silences and subscriptions](notify-rule.md). Report content carries no links — open Overview for the details.

> [!NOTE]
> The route 「定期成本报告」 is created during upgrade and bound only to the email channels enabled at that time. When there was no email channel then, its target channels are empty and the report does not go out; pick a channel for it in [Routes](/notify/rule/route).

## Reconciliation {#reconcile}

The platform checks once a month whether the bills are complete. Open it with "Monthly reconciliation" under "More" in the [Billing Accounts](/cost/account) list.

- When: the month has ended and has no pending fetch tasks.
- How: the provider's whole-month billed total is compared with the sum of the platform's lines for that month.
- A difference within 1 currency unit, or within 0.01%, counts as matched.

| Result        | Meaning                                                  | What to do                                                                                      |
| ------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Matched       | The stored data agrees with the provider's monthly total | Nothing needed                                                                                  |
| Mismatch      | The difference exceeds the allowed range                 | Read the "Details" column, re-fetch the month with "Re-fetch bills" and wait for the next check |
| Cannot verify | The provider's monthly total cannot be fetched           | Read the "Details" column; usually a credential or permission problem                           |

File-import accounts are not reconciled.

## FAQ {#faq}

### The overview has no data after creating an account {#faq-empty}

Backfilling takes time. Check in [Billing Accounts](/cost/account) whether the account's "Pending tasks" is still high and where "Latest billing day" has reached; when "Latest fetch" is "Failed", fix the cause first. Bills arrive at latest through yesterday, so the data-through day is never today.

### "Test credentials" fails {#faq-credential}

The dialog shows the provider's error code and message. First check the access keys for typos, then confirm the sub-account carries the read-only billing policy from [step 1](#onboarding-credential).

### Yesterday's amount changed today {#faq-revised}

Providers revise freshly issued bills. The platform re-fetches the last 3 days every 6 hours and the whole previous month once at the start of a month; the latest fetch wins.

### I see smaller amounts than my colleague {#faq-scope}

Without "View all costs" you see only the costs of the departments you belong to or lead, and the unallocated part is invisible too, see [Data scope](#scope).

### I changed an allocation rule and the reports did not move {#faq-applying}

The background is applying the rules to existing resources; the allocation rules page shows "Applying" at the top and the reports change once it finishes, see [After changing rules](#allocation-apply).

### The imported file was rejected {#faq-import}

The message names the row and the reason. Common ones: a required column missing, a currency different from the account's, an amount or date that cannot be parsed. Fix the file and upload it whole again. A "This month is locked" message means the file contains billing days in a locked month; unlock that month first, see [Billing period lock](#period-lock).

### A message says the month's billing period is locked {#faq-locked}

Meeting this while re-fetching, importing or deleting means the month involved is locked and accepts no changes. To change it for real, have someone with the "Unlock period" permission unlock it under "Billing periods" on the allocation rules page, then lock it back.

### Locking says "rules are being re-applied or tasks for this month are still queued" {#faq-period-busy}

The allocation rules were just changed and the background is recomputing, or the month still has fetch tasks to run. Wait for "Applying" at the top of the allocation rules page to disappear and the month's "tasks queued" in the period list to reach zero, then lock.

### An account's "Missing days" never reaches zero {#faq-gaps}

Each automatic gap-filling round covers at most 31 days and failed days retry after 24 hours, so while a credential or permission problem persists the gap persists. Confirm the credentials with "Test credentials", then read those days' errors in "Fetch history"; after fixing, wait for the automatic fill or click "Fill gaps" to re-fetch at once. Gaps older than 62 days are no longer filled automatically — fetch them manually with "Re-fetch bills".

### No budget alerts arrived {#faq-budget-notify}

Check in order: is the budget enabled; did the actual amount really cross a threshold (each level fires once per period); does the route 「成本预算告警」 have a usable channel bound. Deliveries can be looked up by event type in the notification center's [Events](/notify/trace/event).

### The anomalies page stays empty {#faq-anomaly-empty}

First read the "Detected through" date at the top: never detected means the bills are not in yet, or detection is off in settings. Detected but empty usually means cost is genuinely steady, or the threshold and minimum difference are high: by default the day must be 30% above or below the baseline with a difference of at least 100. Department-scoped viewers see only department-dimension anomalies; service- and account-dimension ones are invisible to them. Freshly connected accounts are not checked for the first 7 days.

### Cost clearly rose but no anomaly was reported {#faq-anomaly-missed}

Common causes: the rise did not reach the threshold, or the difference not the minimum; it is gradual growth, where no single day stands out against the median of the previous 28 — the overview's trend and comparison suit that better; that day's bills were not complete yet, and drops are judged only once complete. Also, one anomaly per day and value, and handled ones are not reported again.

### No cost report arrived {#faq-digest-notify}

First check that the plan is enabled and when the next send date is: weekly on Tuesday, monthly on the 7th, both after 9:00. Then check that the notification center's route 「定期成本报告」 has a channel bound, and that the recipients have a usable email or other contact. Try "Send now" once, then look up that message in the notification center's event records.

### The Expiry & idle page is empty {#faq-advisor-empty}

This page's data comes from CMDB cloud discovery: first confirm a cloud sync source is configured and synced in [Sync](/cmdb/sync). When the last-scan time at the top is empty, wait for the next scan around the hour. Idle resources are listed only after the full observation days; before that they count as "Observing". Without "View all costs" you see only your departments' resources, and resources not found in the bills are invisible.

### Under-utilized hosts never appear {#faq-advisor-util}

Check in order: a monitoring datasource is chosen and "Under-utilized host" is checked in settings; the expression, run as an instant query in the monitoring center, returns one series per host with a percentage value; the series' host address label matches the CMDB host's private or public IP; the host's provider state is running and it synced within 3 days; the idle observation days have passed. The "cost advisor" warning in the platform log states why the query failed.

### A host has no expiry time {#faq-advisor-expire}

A host's billing method and expiry time are written by cloud discovery. After upgrading to a version with this feature, data appears only after the next discovery run; if the discovery service was not upgraded along, it never will.

### Saving says "Someone else changed this" {#faq-conflict}

Someone edited the same record after you opened the form. Close the form, refresh the list and edit again.

## Limits {#limits}

The current version does not have:

- API fetching for Baidu Cloud, Volcengine, Kingsoft Cloud, China Telecom Cloud or China Mobile Cloud, nor AWS China or Huawei Cloud global. Use [file import](#import) for these bills.
- Container cost (splitting cluster cost by namespace or workload).
- Multi-currency conversion: currencies are reported separately and never converted into one.

Expiry & idle currently does not detect:

- Under-utilization of databases, load balancers, NAT gateways, snapshots or other resource types: monitoring metrics are used for host CPU only, the rest still rely on the provider-reported state.
- Load balancers, NAT gateways, snapshots or other resource types at all.
- Resources not seen by CMDB cloud discovery: without a cloud sync source there is no data, and manually entered resources are judged for expiry only, never for idleness.

Cost anomalies look only at each day's total: checked on the three dimensions service, department and billing account only, not region, project or single resources; no forecasting, no detection of gradual growth; currencies evaluated separately and never converted. Periodic reports come weekly or monthly only, with no custom period, send time or content.

A few more caps: the trend covers at most 92 days daily and 36 months monthly; the breakdown and comparison ranges span at most 366 days, Resource Cost 92 days; each filter takes at most 50 values; Resource Cost exports at most 10000 resources at a time; automatic gap filling looks back 62 days; the period list shows the last 24 months; the anomalies range is at most 366 days; at most 50 report plans.
