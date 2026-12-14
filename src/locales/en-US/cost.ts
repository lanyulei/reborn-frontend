/** Cost management: menus, element permissions, error reasons and page copy (keys start with pages.cost.) */
export default {
  'menu.cost': 'Cost',
  'menu.cost.overview': 'Overview',
  'menu.cost.resource': 'Resource Cost',
  'menu.cost.anomaly': 'Anomalies',
  'menu.cost.advisor': 'Expiry & Idle',
  'menu.cost.budget': 'Budgets',
  'menu.cost.digest': 'Reports',
  'menu.cost.allocation': 'Allocation Rules',
  'menu.cost.account': 'Billing Accounts',
  'permission.cost.overview.view_all': 'View all costs',
  'permission.cost.anomaly.manage': 'Handle and reopen',
  'permission.cost.anomaly.setting': 'Edit settings',
  'permission.cost.advisor.manage': 'Ignore and restore',
  'permission.cost.advisor.setting': 'Edit settings',
  'permission.cost.digest.manage': 'Manage report plans',
  'permission.cost.budget.manage': 'Manage budgets',
  'permission.cost.allocation.manage': 'Manage allocation rules',
  'permission.cost.account.create': 'Create account',
  'permission.cost.account.update': 'Edit account',
  'permission.cost.account.delete': 'Delete account',
  'permission.cost.account.test': 'Test credentials',
  'permission.cost.account.sync': 'Re-fetch bills',
  'permission.cost.account.import': 'Import bill file',
  'permission.cost.resource.export': 'Export resource costs',
  'permission.cost.allocation.lock': 'Lock period',
  'permission.cost.allocation.unlock': 'Unlock period',
  'pages.cost.error.COST_PERIOD_LOCKED':
    'This month is locked; its bills can no longer be changed',
  'pages.cost.error.COST_PERIOD_BUSY':
    'Rules are being re-applied or tasks for this month are still queued; try again later',
  'pages.cost.error.COST_NOT_FOUND':
    'Not found. It may have been deleted; refresh and try again',
  'pages.cost.error.COST_INVALID_ARGUMENT': 'Invalid argument',
  'pages.cost.error.COST_NAME_EXISTS': 'The name is already in use',
  'pages.cost.error.COST_VERSION_CONFLICT':
    'Someone else changed this; refresh and try again',
  'pages.cost.error.COST_FORBIDDEN':
    'You cannot view this cost data: you can only see costs of the departments you belong to or lead',
  'pages.cost.error.COST_SECRET_UNAVAILABLE':
    'The encryption master key is not configured, so account secrets cannot be saved or used. Contact your administrator',
  'pages.cost.error.COST_SECRET_REQUIRED':
    'A secret is required when creating an API-based account or changing the AccessKey ID',
  'pages.cost.error.COST_PROVIDER_REJECTED':
    'The cloud provider rejected the request',
  'pages.cost.error.COST_PROVIDER_UNAVAILABLE':
    'The cloud provider API is temporarily unavailable; try again later',
  'pages.cost.error.COST_ACCOUNT_IN_USE':
    'This account is still used by a budget. Delete or change that budget first',
  'pages.cost.error.COST_ACCOUNT_NOT_SYNCABLE':
    'This account cannot be fetched via API (file-import account, disabled, or no secret)',
  'pages.cost.error.COST_IMPORT_REJECTED': 'The bill file was rejected',
  'pages.cost.action.enable': 'Enable',
  'pages.cost.action.disable': 'Disable',
  'pages.cost.currency': 'Currency',
  'pages.cost.currencyUnit': 'Amounts in {currency}',
  'pages.cost.amount': 'Amount',
  'pages.cost.amountWithCurrency': 'Amount ({currency})',
  'pages.cost.description': 'Notes',
  'pages.cost.metric': 'Cost metric',
  'pages.cost.metric.billed': 'Billed cost',
  'pages.cost.metric.list': 'List cost',
  'pages.cost.rangeTooLong': 'The date range is at most {days} days',
  'pages.cost.form.currency.rule':
    'Enter a three-letter uppercase currency code, e.g. CNY',
  'pages.cost.filter.unallocated': 'Unallocated only',
  'pages.cost.key.total': 'Total',
  'pages.cost.key.other': 'Other',
  'pages.cost.key.unallocated': 'Unallocated',
  'pages.cost.key.unspecified': 'Unspecified',
  'pages.cost.dim.account': 'Billing account',
  'pages.cost.dim.service': 'Service',
  'pages.cost.dim.region': 'Region',
  'pages.cost.dim.project': 'Project',
  'pages.cost.dim.dept': 'Department',
  'pages.cost.dim.chargeCategory': 'Charge category',
  'pages.cost.dim.pricing': 'Pricing',
  'pages.cost.chargeCategory.usage': 'Usage',
  'pages.cost.chargeCategory.purchase': 'Purchase',
  'pages.cost.chargeCategory.credit': 'Credit',
  'pages.cost.chargeCategory.adjustment': 'Adjustment',
  'pages.cost.chargeCategory.tax': 'Tax',
  'pages.cost.chargeCategory.other': 'Other',
  'pages.cost.pricing.onDemand': 'On-demand',
  'pages.cost.pricing.committed': 'Subscription',
  'pages.cost.pricing.other': 'Other',
  'pages.cost.provider.aliyun': 'Alibaba Cloud',
  'pages.cost.provider.tencent': 'Tencent Cloud',
  'pages.cost.provider.aws': 'AWS',
  'pages.cost.provider.huawei': 'Huawei Cloud',
  'pages.cost.provider.file': 'File import',
  'pages.cost.syncStatus.never': 'Never fetched',
  'pages.cost.syncStatus.ok': 'Succeeded',
  'pages.cost.syncStatus.failed': 'Failed',
  'pages.cost.taskReason.routine': 'Routine',
  'pages.cost.taskReason.monthly': 'Month-end re-fetch',
  'pages.cost.taskReason.backfill': 'Backfill',
  'pages.cost.taskReason.manual': 'Manual re-fetch',
  'pages.cost.taskReason.gap': 'Auto backfill',
  'pages.cost.taskStatus.pending': 'Pending',
  'pages.cost.taskStatus.done': 'Done',
  'pages.cost.taskStatus.failed': 'Failed',
  'pages.cost.checkStatus.match': 'Matched',
  'pages.cost.checkStatus.mismatch': 'Mismatch',
  'pages.cost.checkStatus.unknown': 'Cannot verify',
  'pages.cost.overview.restricted':
    'Only costs of the departments you belong to or lead are shown',
  'pages.cost.overview.failedAccounts':
    '{count} billing account(s) failed their latest fetch; data may be incomplete',
  'pages.cost.overview.missingDays':
    '{count} account-days in the last two months have no bills; amounts may be understated',
  'pages.cost.overview.missingDays.description':
    'The system backfills them automatically when idle; you can also re-fetch the gap range on the billing accounts page.',
  'pages.cost.overview.locked': 'Period locked',
  'pages.cost.overview.locked.tooltip':
    'Amounts and attribution for this month are frozen and no longer change with re-fetches, rules or resource attributes',
  'pages.cost.overview.failedAccounts.link': 'View billing accounts',
  'pages.cost.overview.dataDay': 'Data through {day}',
  'pages.cost.overview.noData': 'No billing data for this month yet',
  'pages.cost.overview.monthToDate': 'Month to date',
  'pages.cost.overview.prevSamePeriod': 'Same period last month',
  'pages.cost.overview.prevSamePeriod.tooltip':
    'Billed cost over the same number of days last month',
  'pages.cost.overview.prevMonthTotal': 'Last month total',
  'pages.cost.overview.forecast': 'Month-end forecast',
  'pages.cost.overview.forecast.tooltip':
    "Month-to-date cost plus the average daily usage charges of the last 7 days times the days remaining; for a finished month it equals that month's cost",
  'pages.cost.overview.unallocated': 'Unallocated',
  'pages.cost.overview.unallocated.tooltip':
    'Month-to-date cost not matched by any allocation rule',
  'pages.cost.overview.unallocated.link': 'Configure allocation rules',
  'pages.cost.overview.change': 'Change',
  'pages.cost.overview.vsPrevMonth': 'vs last month',
  'pages.cost.overview.trend': 'Cost trend',
  'pages.cost.overview.trend.noSplit': 'No split',
  'pages.cost.overview.trend.daily': 'Daily',
  'pages.cost.overview.trend.monthly': 'Monthly',
  'pages.cost.overview.breakdown': 'Cost breakdown',
  'pages.cost.overview.breakdown.summary':
    '{start} to {end}: {total} in total; previous period of the same length: {prevTotal}',
  'pages.cost.overview.breakdown.amount': 'This period',
  'pages.cost.overview.breakdown.share': 'Share',
  'pages.cost.overview.breakdown.prevAmount': 'Previous period',
  'pages.cost.resource.column.range': 'Date range',
  'pages.cost.resource.column.resource': 'Resource',
  'pages.cost.resource.export': 'Export CSV',
  'pages.cost.resource.export.empty':
    'No resource costs to export under the current filters',
  'pages.cost.resource.export.truncated':
    'Only the top {rows} resources by amount were exported; narrow the filters to export the rest',
  'pages.cost.resource.column.dept': 'Department',
  'pages.cost.resource.column.rule': 'Matched rule',
  'pages.cost.resource.keyword': 'Resource name or ID',
  'pages.cost.resource.noResource': 'Charges not tied to a resource',
  'pages.cost.resource.toCi': 'Open the resource in CMDB',
  'pages.cost.budget.create.title': 'New budget',
  'pages.cost.budget.edit.title': 'Edit budget',
  'pages.cost.budget.column.name': 'Name',
  'pages.cost.budget.column.scope': 'Scope',
  'pages.cost.budget.column.amount': 'Budget',
  'pages.cost.budget.column.period': 'Period',
  'pages.cost.budget.period.month': 'Monthly',
  'pages.cost.budget.period.quarter': 'Quarterly',
  'pages.cost.budget.period.year': 'Yearly',
  'pages.cost.budget.column.spent': 'Spent this period',
  'pages.cost.budget.column.spent.tooltip':
    'Billed cost so far in the current period (month / quarter / year) and its share of the budget',
  'pages.cost.budget.column.forecast': 'Forecast',
  'pages.cost.budget.column.forecast.tooltip':
    "Extrapolated from last month's shape (or from the average daily usage charges of up to the last 7 days when last month is not usable); quarterly and yearly budgets add an estimate for each remaining full month",
  'pages.cost.budget.column.thresholds': 'Alert thresholds',
  'pages.cost.budget.forecastAlert': 'Forecast alert',
  'pages.cost.budget.scope.all': 'All costs',
  'pages.cost.budget.scope.account': 'Billing account',
  'pages.cost.budget.scope.dept': 'Department',
  'pages.cost.budget.scopeDeleted': 'Deleted',
  'pages.cost.budget.disable.title': 'Disable this budget?',
  'pages.cost.budget.disable.description':
    'It will no longer be checked or send notifications until re-enabled.',
  'pages.cost.budget.delete.title': 'Delete this budget?',
  'pages.cost.budget.delete.description':
    'This cannot be undone. Billing data is not affected.',
  'pages.cost.budget.form.scope.tooltip':
    'A department scope includes its sub-departments. Scope and currency cannot be changed after creation',
  'pages.cost.budget.form.currency.tooltip':
    "Only bills in this currency are counted; currencies are not converted. For an account scope it follows the account's currency",
  'pages.cost.budget.form.amount': 'Budget',
  'pages.cost.budget.form.period.tooltip':
    'Calendar month, calendar quarter or calendar year; the amount is per period. Cannot be changed after creation',
  'pages.cost.budget.form.amount.rule':
    'Enter an amount greater than 0, up to 12 integer digits and 6 decimals',
  'pages.cost.budget.form.thresholds.tooltip':
    'Percent of the budget. One notification when actual cost crosses a level; if several are crossed at once only the highest is sent, and each level fires once per period',
  'pages.cost.budget.form.thresholds.placeholder':
    'Type a percent and press Enter, e.g. 80',
  'pages.cost.budget.form.thresholds.rule':
    'At most {count} levels, each an integer from 1 to {max}',
  'pages.cost.budget.form.forecast.tooltip':
    'Notify once in advance when the forecast exceeds the budget while actual cost has not reached it',
  'pages.cost.budget.form.notifyUsers': 'Recipients',
  'pages.cost.budget.form.notifyUsers.tooltip':
    'Up to 20 users. Leave empty to let the notification route "成本预算告警" decide who is notified',
  'pages.cost.budget.form.notifyUsers.placeholder': 'Search and select users',
  'pages.cost.alloc.unallocated.title': 'Unallocated cost analysis',
  'pages.cost.alloc.unallocated.summary':
    '{total} unallocated from {start} to {end}, {share} of all cost, across {resources} resource(s).',
  'pages.cost.alloc.unallocated.empty':
    'No unallocated cost from {start} to {end}.',
  'pages.cost.alloc.unallocated.by.account': 'By billing account',
  'pages.cost.alloc.unallocated.by.service': 'By service',
  'pages.cost.alloc.unallocated.by.region': 'By region',
  'pages.cost.alloc.unallocated.amount': 'Unallocated amount',
  'pages.cost.alloc.unallocated.share': 'Share',
  'pages.cost.alloc.unallocated.resources':
    'Most expensive unallocated resources',
  'pages.cost.alloc.unallocated.column.resource': 'Resource',
  'pages.cost.alloc.unallocated.column.service': 'Service',
  'pages.cost.alloc.unallocated.column.region': 'Region',
  'pages.cost.alloc.unallocated.column.account': 'Billing account',
  'pages.cost.alloc.unallocated.noResource': 'Charges not tied to a resource',
  'pages.cost.alloc.unallocated.tags': 'Cloud tag keys on these resources',
  'pages.cost.alloc.unallocated.tags.hint':
    'The number in parentheses is how many unallocated resources carry the key; click one to create a rule with "has a value", then split it by value into departments',
  'pages.cost.alloc.unallocated.createRule': 'Create rule from this',
  'pages.cost.alloc.create.title': 'New allocation rule',
  'pages.cost.alloc.edit.title': 'Edit allocation rule',
  'pages.cost.alloc.column.priority': 'Priority',
  'pages.cost.alloc.column.name': 'Name',
  'pages.cost.alloc.column.conditions': 'Conditions',
  'pages.cost.alloc.column.dept': 'Target department',
  'pages.cost.alloc.column.resourceCount': 'Resources',
  'pages.cost.alloc.column.resourceCount.tooltip':
    'Resources currently allocated by this rule',
  'pages.cost.alloc.deptDeleted': 'Department deleted',
  'pages.cost.alloc.applying':
    'Rules changed and are being applied to existing resources; department attribution in reports stays as before until it finishes',
  'pages.cost.alloc.intro.title':
    'Resources are allocated to departments by rules',
  'pages.cost.alloc.intro.match':
    'Rules are checked in ascending priority and the first match wins; resources matching no rule are unallocated.',
  'pages.cost.alloc.intro.apply':
    'After a rule is created, changed or deleted, existing resources are re-evaluated in the background and historical bills are re-aggregated under the new attribution.',
  'pages.cost.alloc.intro.state':
    '{unallocated} resource(s) are unallocated; rules were last applied at {time}.',
  'pages.cost.alloc.changeNote':
    'Existing resources will be re-evaluated in the background and historical bills re-aggregated.',
  'pages.cost.alloc.disable.title': 'Disable this rule?',
  'pages.cost.alloc.delete.title': 'Delete this rule?',
  'pages.cost.alloc.field.account': 'Billing account',
  'pages.cost.alloc.field.sub_account': 'Sub-account',
  'pages.cost.alloc.field.service': 'Service code',
  'pages.cost.alloc.field.region': 'Region',
  'pages.cost.alloc.field.project': 'Project / resource group',
  'pages.cost.alloc.field.resource_id': 'Resource ID',
  'pages.cost.alloc.field.resource_name': 'Resource name',
  'pages.cost.alloc.field.tag': 'Cloud tag',
  'pages.cost.alloc.field.ci_env': 'CMDB environment',
  'pages.cost.alloc.field.ci_owner': 'CMDB owner',
  'pages.cost.alloc.field.ci_tag': 'CMDB tag',
  'pages.cost.alloc.field.ci_model': 'CMDB model',
  'pages.cost.alloc.op.in': 'is one of',
  'pages.cost.alloc.op.prefix': 'starts with one of',
  'pages.cost.alloc.op.exists': 'has a value',
  'pages.cost.alloc.form.priority.tooltip':
    '1 to 10000; lower numbers match first, ties are ordered by creation time',
  'pages.cost.alloc.form.dept.tooltip':
    "Matched resources are allocated to this department; a department's cost view includes its sub-departments",
  'pages.cost.alloc.column.shareMode': 'Allocation',
  'pages.cost.alloc.column.shares': 'Shared departments',
  'pages.cost.alloc.share.single': 'Single department',
  'pages.cost.alloc.share.fixed': 'Fixed ratio',
  'pages.cost.alloc.share.proportional': 'By direct cost',
  'pages.cost.alloc.form.shareMode.tooltip':
    'Single department: matched resources go to one department as a whole. Fixed ratio: split across several departments by weight. By direct cost: split by the cost of singly-owned resources these departments have in the same account and billing month; shared evenly when none has any',
  'pages.cost.alloc.form.shares.fixed.tooltip':
    '2 to 20 departments, weights 1 to 10000; each department gets weight ÷ sum of weights',
  'pages.cost.alloc.form.shares.proportional.tooltip':
    '2 to 20 departments. Each billing month is split by the cost of singly-owned resources these departments have in the same billing account; shared evenly when none has any that month',
  'pages.cost.alloc.form.shares.dept.placeholder': 'Select a department',
  'pages.cost.alloc.form.shares.weight': 'Weight',
  'pages.cost.alloc.form.shares.percent': '{percent}%',
  'pages.cost.alloc.form.shares.add': 'Add department',
  'pages.cost.alloc.form.shares.count':
    'A shared rule needs 2 to {max} departments',
  'pages.cost.alloc.form.shares.dept': 'Select a department on every row',
  'pages.cost.alloc.form.shares.duplicate': 'Departments must be unique',
  'pages.cost.alloc.form.shares.weightRange': 'Weight must be 1 to {weightMax}',
  'pages.cost.alloc.form.conditions.tooltip':
    '1 to 10 conditions, all must hold; within a condition any one value suffices, and values are case-sensitive. CMDB attributes come from the CMDB resource linked to the billed resource by its cloud resource ID',
  'pages.cost.alloc.form.field': 'Attribute',
  'pages.cost.alloc.form.tagKey': 'Tag key',
  'pages.cost.alloc.form.values':
    'Type a value and press Enter; multiple allowed',
  'pages.cost.alloc.form.addCondition': 'Add condition',
  'pages.cost.alloc.form.rule.none': 'Add at least one condition',
  'pages.cost.alloc.form.rule.field': 'Choose an attribute for every condition',
  'pages.cost.alloc.form.rule.key': 'A cloud tag condition needs a tag key',
  'pages.cost.alloc.form.rule.empty':
    '"is one of" and "starts with one of" need at least one value',
  'pages.cost.alloc.form.rule.tooMany': 'At most {max} values per condition',
  'pages.cost.alloc.form.rule.tooLong':
    'Each value is at most {len} characters',
  'pages.cost.alloc.preview': 'Preview matches',
  'pages.cost.alloc.preview.result':
    '{resources} resource(s) matched ({scanned} checked)',
  'pages.cost.alloc.preview.truncated':
    'There are too many resources and only part of them were checked; the real number may be higher.',
  'pages.cost.alloc.preview.samples': 'Samples (service / resource ID):',
  'pages.cost.alloc.preview.note':
    'The preview evaluates these conditions alone and ignores higher-priority rules.',
  'pages.cost.account.create.title': 'New billing account',
  'pages.cost.account.edit.title': 'Edit billing account',
  'pages.cost.account.created':
    'Created. Bills will be backfilled from the start date',
  'pages.cost.account.keyword': 'Name or AccessKey ID',
  'pages.cost.account.secretSaved': 'secret saved',
  'pages.cost.account.column.name': 'Name',
  'pages.cost.account.column.provider': 'Provider',
  'pages.cost.account.column.lastStatus': 'Latest fetch',
  'pages.cost.account.column.lastSyncTime': 'Fetched at',
  'pages.cost.account.column.lastBillDay': 'Latest billing day',
  'pages.cost.account.column.lastBillDay.tooltip':
    'Latest billing day stored; days are cut in Beijing time',
  'pages.cost.account.column.missingDays': 'Missing days',
  'pages.cost.account.column.missingDays.tooltip':
    'Days in the last 62 days (excluding the latest 2) with no successfully fetched bills; backfilled automatically, or re-fetch manually',
  'pages.cost.account.missing.range': 'Gap range {first} ~ {last}',
  'pages.cost.account.action.fillGaps': 'Fill gaps',
  'pages.cost.account.column.pendingTasks': 'Pending tasks',
  'pages.cost.account.action.test': 'Test credentials',
  'pages.cost.account.action.sync': 'Re-fetch bills',
  'pages.cost.account.action.import': 'Import bills',
  'pages.cost.account.action.tasks': 'Fetch history',
  'pages.cost.account.action.checks': 'Monthly reconciliation',
  'pages.cost.account.test.running': 'Testing credentials…',
  'pages.cost.account.test.ok': 'Credentials work and bills can be read',
  'pages.cost.account.test.failed': 'Credential test failed',
  'pages.cost.account.disable.title': 'Disable billing account "{name}"?',
  'pages.cost.account.disable.description':
    'Bills will no longer be fetched on schedule; existing data is kept.',
  'pages.cost.account.delete.title': 'Delete billing account "{name}"?',
  'pages.cost.account.delete.description':
    'All of its billing data is deleted with it and cannot be recovered. An account still used by a budget cannot be deleted.',
  'pages.cost.account.form.provider.tooltip':
    'Alibaba Cloud and Tencent Cloud are fetched via API; choose File import for other clouds and offline bills. Cannot be changed after creation',
  'pages.cost.account.form.hint.aliyun':
    'Requires the read-only billing policy AliyunBSSReadOnlyAccess. A dedicated read-only sub-account is recommended.',
  'pages.cost.account.form.hint.tencent':
    'Requires the read-only billing policy QCloudFinanceBillReadOnlyAccess. A dedicated read-only sub-account is recommended.',
  'pages.cost.account.form.hint.aws':
    'Global (non-China) accounts; the IAM user needs ce:GetCostAndUsage. Cost Explorer API calls are billed by AWS (USD 0.01 each); lines are grouped by service and linked account, without resource IDs, regions or tags',
  'pages.cost.account.form.hint.huawei':
    'Huawei Cloud China site; the IAM user needs BSS Finance ReadOnlyAccess (billing center read-only)',
  'pages.cost.account.form.hint.file':
    'A file-import account has no credentials and is never fetched automatically. After creating it, use Import bills in the list to upload a CSV with FOCUS column names.',
  'pages.cost.account.form.secret.kept': 'Saved; leave empty to keep it',
  'pages.cost.account.form.secret.required': 'Enter the secret',
  'pages.cost.account.form.secret.keyChanged':
    'The AccessKey ID changed; enter the secret again',
  'pages.cost.account.form.currency.tooltip':
    'Billing currency, three uppercase letters. Cannot be changed after creation; costs in different currencies are reported separately and never converted',
  'pages.cost.account.form.syncFrom': 'Start date',
  'pages.cost.account.form.syncFrom.tooltip':
    'Bills are backfilled from this day, at most {months} months back; defaults to the 1st of last month. Cannot be changed after creation',
  'pages.cost.account.form.syncFrom.placeholder':
    'Defaults to the 1st of last month',
  'pages.cost.account.form.enabled.tooltip':
    'When disabled, bills are no longer fetched on schedule; existing data is kept',
  'pages.cost.account.sync.title': 'Re-fetch bills: {name}',
  'pages.cost.account.sync.range': 'Billing days',
  'pages.cost.account.sync.range.required': 'Choose the billing days',
  'pages.cost.account.sync.hint':
    'Not before the start date {from}, not after yesterday, at most {days} days. Each day is replaced as a whole, so nothing is counted twice; days already queued are not queued again.',
  'pages.cost.account.sync.done': '{count} fetch task(s) queued',
  'pages.cost.account.import.title': 'Import bills: {name}',
  'pages.cost.account.import.intro':
    'Upload a CSV with FOCUS column names (UTF-8, up to 32 MiB) in {currency}. It is validated first and written only after you confirm; one invalid row rejects the whole file.',
  'pages.cost.account.import.format': 'See the file format',
  'pages.cost.account.import.pick': 'Choose a CSV file',
  'pages.cost.account.import.tooLarge':
    'The file is empty or larger than {size}',
  'pages.cost.account.import.failed': 'Request failed; try again',
  'pages.cost.account.import.rejected':
    'The file did not pass validation and nothing was written',
  'pages.cost.account.import.rows': 'Data rows',
  'pages.cost.account.import.days': 'Billing days',
  'pages.cost.account.import.period': 'Period',
  'pages.cost.account.import.lines': 'Lines after merging',
  'pages.cost.account.import.replaceNote':
    'After you confirm, every billing day present in the file is replaced as a whole: existing bills for those days are overwritten by the file.',
  'pages.cost.account.import.confirm': 'Import',
  'pages.cost.account.import.done':
    'Imported {days} billing day(s), {lines} line(s)',
  'pages.cost.task.title': 'Fetch history: {name}',
  'pages.cost.task.column.billingDay': 'Billing day',
  'pages.cost.task.column.reason': 'Reason',
  'pages.cost.task.column.attempts': 'Attempts',
  'pages.cost.task.column.lineCount': 'Lines',
  'pages.cost.task.column.lastError': 'Error',
  'pages.cost.task.column.doneTime': 'Finished at',
  'pages.cost.check.title': 'Monthly reconciliation: {name}',
  'pages.cost.check.intro':
    "Once a month has ended and has no pending fetch tasks, the provider's monthly billed total is compared with the sum of stored lines; a difference within 1 currency unit or 0.01% counts as matched.",
  'pages.cost.check.column.month': 'Month',
  'pages.cost.check.column.providerTotal': 'Provider total',
  'pages.cost.check.column.lineTotal': 'Stored lines total',
  'pages.cost.check.column.message': 'Details',
  'pages.cost.check.column.checkTime': 'Checked at',
  'pages.cost.advisor.restricted':
    'Only resources attributed to the departments you belong to or lead are shown',
  'pages.cost.advisor.lastScan': 'Last scan {time}; scans run hourly',
  'pages.cost.advisor.neverScanned':
    'Not scanned yet; cloud resources in the CMDB are scanned hourly',
  'pages.cost.advisor.summary.expiring': 'Expiring',
  'pages.cost.advisor.summary.expiring.tooltip':
    'Subscription resources that expire within the largest lead time, or have already expired; open items only',
  'pages.cost.advisor.summary.expiring.extra':
    'Within 7 days {soon} · Expired {expired}',
  'pages.cost.advisor.summary.idle': 'Idle resources',
  'pages.cost.advisor.summary.idleCost': 'Idle cost, last 30 days',
  'pages.cost.advisor.summary.idleCost.tooltip':
    'Billed cost of these idle resources over the last 30 days. With several currencies only the one with the highest cost is counted; resources not found in the bills are left out',
  'pages.cost.advisor.summary.observing': 'Observing',
  'pages.cost.advisor.summary.observing.tooltip':
    'Resources found idle that have not yet reached the observation period; not listed yet',
  'pages.cost.advisor.tab.expiring': 'Expiring',
  'pages.cost.advisor.tab.idle': 'Idle',
  'pages.cost.advisor.status.open': 'Open',
  'pages.cost.advisor.status.ignored': 'Ignored',
  'pages.cost.advisor.kind.expiring': 'Expiring',
  'pages.cost.advisor.kind.disk': 'Unattached disk',
  'pages.cost.advisor.kind.eip': 'Unbound elastic IP',
  'pages.cost.advisor.kind.host': 'Stopped host',
  'pages.cost.advisor.kind.lowUtil': 'Under-utilized host',
  'pages.cost.advisor.model.cloud_host': 'Cloud host',
  'pages.cost.advisor.model.cloud_database': 'Cloud database',
  'pages.cost.advisor.model.cloud_disk': 'Cloud disk',
  'pages.cost.advisor.model.cloud_eip': 'Elastic IP',
  'pages.cost.advisor.chargeType.prepaid': 'Subscription',
  'pages.cost.advisor.chargeType.postpaid': 'Pay-as-you-go',
  'pages.cost.advisor.chargeType.spot': 'Spot',
  'pages.cost.advisor.chargeType.other': 'Other',
  'pages.cost.advisor.keyword': 'Resource name or cloud resource ID',
  'pages.cost.advisor.column.name': 'Resource',
  'pages.cost.advisor.column.type': 'Type',
  'pages.cost.advisor.column.externalId': 'Cloud resource ID',
  'pages.cost.advisor.column.state': 'State',
  'pages.cost.advisor.column.state.tooltip':
    'The state as reported by the cloud provider',
  'pages.cost.advisor.column.chargeType': 'Billing method',
  'pages.cost.advisor.column.expireTime': 'Expires',
  'pages.cost.advisor.column.idleDays': 'Idle for',
  'pages.cost.advisor.column.idleDays.tooltip':
    'Counted from when it was first found idle',
  'pages.cost.advisor.column.util': 'CPU usage',
  'pages.cost.advisor.column.util.tooltip':
    'Under-utilized hosts: average CPU usage over the last few days as of the last scan',
  'pages.cost.advisor.column.monthlyCost': 'Cost, last 30 days',
  'pages.cost.advisor.column.monthlyCost.tooltip':
    'Billed cost of this resource over the last 30 days; empty when the resource is not found in the bills',
  'pages.cost.advisor.column.owner': 'Owner',
  'pages.cost.advisor.column.ignoreReason': 'Reason',
  'pages.cost.advisor.column.ignoreTime': 'Ignored at',
  'pages.cost.advisor.days': '{days} d',
  'pages.cost.advisor.daysLeft': '{days} d left',
  'pages.cost.advisor.expireToday': 'Less than 1 day left',
  'pages.cost.advisor.expired': 'Expired {days} d ago',
  'pages.cost.advisor.action.ignore': 'Ignore',
  'pages.cost.advisor.action.restore': 'Restore',
  'pages.cost.advisor.ignore.title': 'Ignore: {name}',
  'pages.cost.advisor.ignore.description':
    'An ignored item no longer counts in the summary or triggers reminders; you can restore it under Ignored. If the resource recovers and shows up again later, it is listed anew.',
  'pages.cost.advisor.ignore.placeholder': 'Optional, e.g. kept on purpose',
  'pages.cost.advisor.ignore.done': 'Ignored',
  'pages.cost.advisor.restore.done': 'Restored',
  'pages.cost.advisor.setting.title': 'Settings',
  'pages.cost.advisor.setting.kinds': 'Enabled types',
  'pages.cost.advisor.setting.kinds.tooltip':
    'Types left unchecked are neither listed nor reminded',
  'pages.cost.advisor.setting.expireDays': 'Expiry lead times (days)',
  'pages.cost.advisor.setting.expireDays.tooltip':
    'A resource is listed once it expires within the largest value, and a reminder is sent each time it crosses one. Press Enter to add a value',
  'pages.cost.advisor.setting.expireDays.placeholder': 'e.g. 30, 7, 1',
  'pages.cost.advisor.setting.expireDays.rule':
    'Enter 1 to {count} distinct integers between 1 and {max}',
  'pages.cost.advisor.setting.idleDays': 'Idle observation (days)',
  'pages.cost.advisor.setting.idleDays.tooltip':
    'A resource is listed and reminded only after it has been idle this many days in a row; 0 lists it as soon as it is found',
  'pages.cost.advisor.setting.idleDays.rule':
    'Enter an integer between 0 and {max}',
  'pages.cost.advisor.setting.notify': 'Daily reminder',
  'pages.cost.advisor.setting.notify.tooltip':
    'At most one per day, sent after 9:00, covering only resources that newly crossed a lead time and newly listed idle resources',
  'pages.cost.advisor.setting.notifyUsers': 'Recipients',
  'pages.cost.advisor.setting.notifyUsers.tooltip':
    'Up to 20 users. When empty, the notification route "到期与闲置提醒" decides',
  'pages.cost.advisor.setting.util.title': 'Under-utilized hosts',
  'pages.cost.advisor.setting.util.datasource': 'Monitoring datasource',
  'pages.cost.advisor.setting.util.datasource.tooltip':
    'An enabled Prometheus-compatible datasource from the monitoring center. Leave empty to skip detection; required once "Under-utilized host" is enabled',
  'pages.cost.advisor.setting.util.datasource.placeholder': 'Not detected',
  'pages.cost.advisor.setting.util.datasource.rule':
    'Select a monitoring datasource before enabling "Under-utilized host"',
  'pages.cost.advisor.setting.util.percent': 'CPU threshold',
  'pages.cost.advisor.setting.util.percent.tooltip':
    'A host is under-utilized when its average CPU usage over the last few days is below this percentage, 1 to 100',
  'pages.cost.advisor.setting.util.days': 'Window (days)',
  'pages.cost.advisor.setting.util.days.tooltip':
    'Average over this many recent days, 1 to 30; {days} in the expression is replaced with it',
  'pages.cost.advisor.setting.util.expr': 'PromQL expression',
  'pages.cost.advisor.setting.util.expr.tooltip':
    'One series per host whose value is the CPU usage percentage. Leave empty for the built-in expression (node_exporter node_cpu_seconds_total)',
  'pages.cost.advisor.setting.util.label': 'Host address label',
  'pages.cost.advisor.setting.util.label.tooltip':
    'The label holding the host address, e.g. 10.0.0.5 or 10.0.0.5:9100, matched against the private / public IP of CMDB cloud hosts. Defaults to instance',
  'pages.cost.advisor.setting.util.label.rule':
    'Letters, digits and underscores only, not starting with a digit',
  'pages.cost.period.title': 'Billing periods',
  'pages.cost.period.intro':
    'Locking a month freezes its amounts and department attribution: no more re-fetches or imports, and later rule or resource changes do not affect it. Unlocking re-applies the current rules.',
  'pages.cost.period.lockedCount': '{count} months locked',
  'pages.cost.period.empty': 'No completed months yet',
  'pages.cost.period.column.month': 'Month',
  'pages.cost.period.column.totals': 'Amount',
  'pages.cost.period.column.checks': 'Pre-lock checks',
  'pages.cost.period.status.locked': 'Locked',
  'pages.cost.period.status.open': 'Open',
  'pages.cost.period.noBills': 'No bills',
  'pages.cost.period.ready': 'Ready to lock',
  'pages.cost.period.warn.missing': '{count} account-days missing',
  'pages.cost.period.warn.mismatch': '{count} accounts mismatched',
  'pages.cost.period.warn.pending': '{count} tasks queued',
  'pages.cost.period.action.lock': 'Lock',
  'pages.cost.period.action.unlock': 'Unlock',
  'pages.cost.period.blocked.applying':
    'Allocation rules are being re-applied; lock after they finish',
  'pages.cost.period.blocked.pending':
    'Fetch tasks for this month are still queued; lock after they finish',
  'pages.cost.period.lock.title': 'Lock {month}',
  'pages.cost.period.lock.description':
    'Once locked, this month cannot be re-fetched or imported and its attribution stops changing; unlock it first to make changes.',
  'pages.cost.period.lock.note': 'Note',
  'pages.cost.period.lock.note.placeholder': 'e.g. Reconciled by finance',
  'pages.cost.period.locked':
    '{month} locked; attribution of {resources} resources frozen',
  'pages.cost.period.unlock.title': 'Unlock {month}?',
  'pages.cost.period.unlock.description':
    'After unlocking, this month is re-attributed by the current allocation rules and its amounts change with later re-fetches.',
  'pages.cost.period.unlocked':
    '{month} unlocked; re-applying the current rules',
  'pages.cost.ci.title': 'Cost',
  'pages.cost.overview.anomalies': '{count} open cost anomalies this month',
  'pages.cost.overview.anomalies.link': 'View anomalies',
  'pages.cost.overview.drill': 'View this item in Resource Cost',
  'pages.cost.overview.compare': 'Period comparison',
  'pages.cost.overview.compare.previous': 'Previous period',
  'pages.cost.overview.compare.lastMonth': 'Same period last month',
  'pages.cost.overview.compare.lastYear': 'Same period last year',
  'pages.cost.overview.compare.summary':
    '{start} to {end}: {total}; base period {baseStart} to {baseEnd}: {baseTotal}; change',
  'pages.cost.overview.compare.baseAmount': 'Base period',
  'pages.cost.overview.compare.delta': 'Change',
  'pages.cost.anomaly.restricted':
    'Showing only anomalies of your departments (department dimension)',
  'pages.cost.anomaly.lastDetect': 'Detected through {day}; runs hourly',
  'pages.cost.anomaly.neverDetected':
    'Not detected yet; runs hourly once bills are ingested',
  'pages.cost.anomaly.openCount': '{count} open in range',
  'pages.cost.anomaly.status.open': 'Open',
  'pages.cost.anomaly.status.handled': 'Handled',
  'pages.cost.anomaly.direction.up': 'Up',
  'pages.cost.anomaly.direction.down': 'Down',
  'pages.cost.anomaly.column.day': 'Billing day',
  'pages.cost.anomaly.column.dim': 'Dimension',
  'pages.cost.anomaly.column.name': 'Item',
  'pages.cost.anomaly.column.actual': 'Amount that day',
  'pages.cost.anomaly.column.expected': 'Baseline',
  'pages.cost.anomaly.column.expected.tooltip':
    'Median of the daily amounts over the preceding baseline days',
  'pages.cost.anomaly.column.deviation': 'Deviation',
  'pages.cost.anomaly.deviation.noBaseline': 'Baseline is 0',
  'pages.cost.anomaly.column.detectTime': 'Detected at',
  'pages.cost.anomaly.column.handleNote': 'Note',
  'pages.cost.anomaly.column.handleTime': 'Handled at',
  'pages.cost.anomaly.drill': 'View that day in Resource Cost',
  'pages.cost.anomaly.action.handle': 'Mark handled',
  'pages.cost.anomaly.action.reopen': 'Reopen',
  'pages.cost.anomaly.handle.title': 'Mark handled: {name}',
  'pages.cost.anomaly.handle.description':
    '{actual} on {day}, baseline {expected}. Once handled it no longer counts as open or shows on the overview.',
  'pages.cost.anomaly.handle.placeholder':
    'Optional, e.g. 3 new prepaid hosts were added',
  'pages.cost.anomaly.handle.done': 'Marked as handled',
  'pages.cost.anomaly.reopen.done': 'Reopened',
  'pages.cost.anomaly.setting.title': 'Settings',
  'pages.cost.anomaly.setting.enabled': 'Enable detection',
  'pages.cost.anomaly.setting.enabled.tooltip':
    'When off, new billing days are not checked; existing anomalies are kept',
  'pages.cost.anomaly.setting.dims': 'Dimensions',
  'pages.cost.anomaly.setting.dims.tooltip':
    'Each dimension is checked per value: services by code, departments by attribution (including unallocated), accounts by account',
  'pages.cost.anomaly.setting.baselineDays': 'Baseline days',
  'pages.cost.anomaly.setting.baselineDays.tooltip':
    'Compare the day with the median of the preceding days. More days is steadier but less sensitive to gradual growth',
  'pages.cost.anomaly.setting.thresholdPercent': 'Threshold',
  'pages.cost.anomaly.setting.thresholdPercent.tooltip':
    'Flag only when the day is above or below the baseline by at least this percentage',
  'pages.cost.anomaly.setting.range.rule':
    'Enter an integer between {min} and {max}',
  'pages.cost.anomaly.setting.minAmount': 'Minimum difference',
  'pages.cost.anomaly.setting.minAmount.tooltip':
    'Flag only when the difference from the baseline is at least this amount, to ignore small fluctuations. Compared in the original currency',
  'pages.cost.anomaly.setting.minAmount.rule':
    'Enter an amount of 0 or more with up to 6 decimals',
  'pages.cost.anomaly.setting.notify': 'Notifications',
  'pages.cost.anomaly.setting.notify.tooltip':
    'Send one digest per day when new anomalies are found',
  'pages.cost.anomaly.setting.notifyUsers.tooltip':
    'Up to 20 users. Leave empty to let the "Cost anomaly digest" route decide',
  'pages.cost.digest.create.title': 'New report plan',
  'pages.cost.digest.edit.title': 'Edit report plan',
  'pages.cost.digest.column.period': 'Period',
  'pages.cost.digest.period.weekly': 'Weekly',
  'pages.cost.digest.period.monthly': 'Monthly',
  'pages.cost.digest.column.recipients': 'Recipients',
  'pages.cost.digest.column.recipients.tooltip':
    'Without recipients, the "Periodic cost report" route decides',
  'pages.cost.digest.recipients.count': '{count} users',
  'pages.cost.digest.recipients.route': 'By route',
  'pages.cost.digest.column.lastPeriod': 'Last sent',
  'pages.cost.digest.neverSent': 'Never sent',
  'pages.cost.digest.column.next': 'Next',
  'pages.cost.digest.column.next.tooltip':
    'Weekly reports go out 2 days after the week ends; monthly reports on the 7th of the next month; both after 9:00 (Beijing time)',
  'pages.cost.digest.next.period': 'Period starting {period}',
  'pages.cost.digest.action.send': 'Send now',
  'pages.cost.digest.send.title': 'Send now: {name}',
  'pages.cost.digest.send.description':
    'Sends the most recent completed period right away; scheduled sending is unaffected.',
  'pages.cost.digest.send.done': 'Report for {period} sent',
  'pages.cost.digest.disable.title': 'Disable this report plan?',
  'pages.cost.digest.disable.description':
    'No reports are sent while disabled; re-enabling continues from the next period.',
  'pages.cost.digest.delete.title': 'Delete this report plan?',
  'pages.cost.digest.delete.description':
    'This cannot be undone. Reports already sent are unaffected.',
  'pages.cost.digest.form.period.tooltip':
    'Weekly: Monday to Sunday, sent on Tuesday. Monthly: calendar month, sent on the 7th of the next month. Changing the period restarts from the next period',
  'pages.cost.digest.form.currency.tooltip':
    'Only bills in this currency are counted',
  'pages.cost.digest.form.scope.tooltip':
    '"All costs" sums every bill; "Department" sums only costs attributed to that department and its children',
  'pages.cost.digest.form.recipients.tooltip':
    'Up to 20 users. Leave empty to let the "Periodic cost report" route decide',
  'pages.cost.ci.total': 'Total',
  'pages.cost.ci.hint':
    'Billed cost of recent months in {currency}, from the bills in Cost.',
};
