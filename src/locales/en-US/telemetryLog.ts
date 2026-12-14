/** 日志检索页（/telemetry/log）的文案：键以 pages.telemetry.log. 开头；公共与配置类页面的文案在 ./telemetry */
export default {
  // 查询栏
  'pages.telemetry.log.datasource.placeholder': 'Select a data source',
  'pages.telemetry.log.run': 'Run query',
  'pages.telemetry.log.share': 'Copy link',
  'pages.telemetry.log.share.copied': 'Link to this query copied',
  'pages.telemetry.log.copyFailed':
    'Copy failed. Select the content and copy it manually',
  'pages.telemetry.log.mode.builder': 'Filters',
  'pages.telemetry.log.mode.native': 'Native query',
  'pages.telemetry.log.range.custom': 'Custom',
  'pages.telemetry.log.range.last.minute': 'Last {count} min',
  'pages.telemetry.log.range.last.hour': 'Last {count} h',
  'pages.telemetry.log.range.last.day': 'Last {count} d',
  'pages.telemetry.log.range.unit.hour': '{count} h',
  'pages.telemetry.log.range.unit.day': '{count} d',
  'pages.telemetry.log.range.tooLarge.hour':
    'The time range exceeds the {count} h allowed by this data source. Narrow it down',
  'pages.telemetry.log.range.tooLarge.day':
    'The time range exceeds the {count} d allowed by this data source. Narrow it down',
  'pages.telemetry.log.keyword.placeholder':
    'Keyword: text contained in the message (press Enter to run)',
  'pages.telemetry.log.filter.add': 'Add filter',
  'pages.telemetry.log.filter.field': 'Field',
  'pages.telemetry.log.filter.value': 'Value',
  'pages.telemetry.log.filter.values':
    'Type a value and press Enter; multiple allowed',
  'pages.telemetry.log.filter.noValue': 'No value needed',
  'pages.telemetry.log.filter.group.std': 'Standard fields',
  'pages.telemetry.log.filter.group.raw': 'Raw fields',
  'pages.telemetry.log.filter.exists': 'This filter already exists',
  'pages.telemetry.log.filter.limit':
    'At most 20 filters, each with at most 100 values',
  'pages.telemetry.log.filter.valueTooLong':
    'The value is too long to filter by (at most 1024 bytes)',
  'pages.telemetry.log.native.placeholder':
    'Native query (Enter to run, Shift + Enter for a new line); empty = no condition',
  'pages.telemetry.log.native.hint.elasticsearch':
    'Lucene query string syntax, e.g.',
  'pages.telemetry.log.native.hint.loki':
    'LogQL log query (metric queries are rejected), e.g.',
  'pages.telemetry.log.native.hint.clickhouse':
    'A filter fragment (what follows WHERE; a full SQL statement is rejected), e.g.',

  // 结果
  'pages.telemetry.log.view.list': 'List',
  'pages.telemetry.log.view.raw': 'Raw text',
  'pages.telemetry.log.result.count': '{count} rows loaded',
  'pages.telemetry.log.result.took': 'first page took {ms} ms',
  'pages.telemetry.log.result.dropped':
    '{count} rows outside your data scope were dropped',
  'pages.telemetry.log.result.dropped.hint':
    'Normally 0. A higher number means the field mapping of the data source does not match the access scope conditions; ask an administrator to check.',
  'pages.telemetry.log.result.truncated':
    'Some content was too long and has been truncated',
  'pages.telemetry.log.result.columns': 'Show fields as columns',
  'pages.telemetry.log.result.columns.limit': 'At most {max} extra columns',
  'pages.telemetry.log.result.loadMore': 'Load more',
  'pages.telemetry.log.result.loadingMore': 'Loading…',
  'pages.telemetry.log.result.end': 'All {count} rows loaded',
  'pages.telemetry.log.result.capped':
    '{count} rows loaded, the most this data source returns for one search. Narrow the time range or add filters',
  'pages.telemetry.log.result.empty':
    'No matching logs. Try loosening the filters or widening the time range',
  'pages.telemetry.log.result.idle':
    'Query cancelled. Click Run query to search again',
  'pages.telemetry.log.row.context': 'View context',
  'pages.telemetry.log.row.copy': 'Copy row',
  'pages.telemetry.log.row.trace': 'View trace',
  'pages.telemetry.log.row.unfold': 'Show all ({count} characters)',
  'pages.telemetry.log.row.fold': 'Show less',
  'pages.telemetry.log.field.title': 'Fields ({count})',
  'pages.telemetry.log.field.search': 'Search fields',
  'pages.telemetry.log.field.std': 'std',
  'pages.telemetry.log.field.include': 'Filter for value',
  'pages.telemetry.log.field.exclude': 'Filter out value',
  'pages.telemetry.log.field.columnOn': 'Show as column',
  'pages.telemetry.log.field.columnOff': 'Hide column',
  'pages.telemetry.log.field.noValues':
    'No values under the current conditions',
  'pages.telemetry.log.field.emptyValue': '(empty)',

  // 直方图
  'pages.telemetry.log.histogram.title': '{count} rows',
  'pages.telemetry.log.histogram.brushHint': 'drag to select a time range',
  'pages.telemetry.log.histogram.keyboardHint':
    'Log count histogram: use Left/Right to pick a bar, hold Shift to extend the selection, press Enter to narrow the time range to the selection, Esc to cancel',
  'pages.telemetry.log.export.cancelConfirm.title': 'Cancel this export?',
  'pages.telemetry.log.export.cancelConfirm.description':
    '{count} rows exported so far. Cancelling produces no file; you will have to start over if you need it.',
  'pages.telemetry.log.export.cancelConfirm.keep': 'Keep exporting',
  'pages.telemetry.log.histogram.total': 'Total',
  'pages.telemetry.log.histogram.aria': 'Log volume over time',
  'pages.telemetry.log.tone.error': 'Error',
  'pages.telemetry.log.tone.warn': 'Warning',
  'pages.telemetry.log.tone.info': 'Info',
  'pages.telemetry.log.tone.debug': 'Debug',
  'pages.telemetry.log.tone.other': 'Other',

  // 上下文
  'pages.telemetry.log.context.title': 'Log context',
  'pages.telemetry.log.context.empty': 'No context found for this row',
  'pages.telemetry.log.context.earlier': 'Load {count} earlier rows',
  'pages.telemetry.log.context.later': 'Load {count} later rows',
  'pages.telemetry.log.context.noEarlier': 'No earlier rows',
  'pages.telemetry.log.context.noLater': 'No later rows',

  // 实时追踪
  'pages.telemetry.log.tail.switch': 'Live tail',
  'pages.telemetry.log.tail.title': 'Live tail',
  'pages.telemetry.log.tail.count': '{count} rows received',
  'pages.telemetry.log.tail.trimmed':
    'only the latest rows are kept; {count} older rows were discarded',
  'pages.telemetry.log.tail.pause': 'Pause',
  'pages.telemetry.log.tail.resume': 'Resume',
  'pages.telemetry.log.tail.phase.running': 'Waiting for new logs…',
  'pages.telemetry.log.tail.phase.paused':
    'Paused (also pauses while the page is hidden)',
  'pages.telemetry.log.tail.phase.expired':
    'Live tail stopped automatically after {minutes} minutes. Switch it off and on again to continue',
  'pages.telemetry.log.tail.phase.failed': 'Live tail stopped',
  'pages.telemetry.log.tail.errorDetail': ' ({detail})',

  // 保存的查询
  'pages.telemetry.log.saved.title': 'Saved queries',
  'pages.telemetry.log.saved.save': 'Save current query',
  'pages.telemetry.log.saved.rename': 'Rename',
  'pages.telemetry.log.saved.empty': 'No saved queries yet',
  'pages.telemetry.log.saved.shared': 'Shared',
  'pages.telemetry.log.saved.noDatasource': 'No data source bound',
  'pages.telemetry.log.saved.name': 'Name',
  'pages.telemetry.log.saved.name.placeholder': 'Give this query a name',
  'pages.telemetry.log.saved.name.required': 'Enter a name',
  'pages.telemetry.log.saved.shared.label': 'Save as a shared query',
  'pages.telemetry.log.saved.shared.hint':
    'Shared queries are visible to everyone; only system administrators can change or delete them.',
  'pages.telemetry.log.saved.delete.title': 'Delete the saved query "{name}"?',
  'pages.telemetry.log.saved.delete.description': 'This cannot be undone.',
  'pages.telemetry.log.saved.datasourceMissing':
    'The data source this query was saved with is no longer available; the current one is used instead',

  // 导出
  'pages.telemetry.log.export.button': 'Export',
  'pages.telemetry.log.export.title': 'Export logs',
  'pages.telemetry.log.export.ndjson': 'NDJSON (one JSON object per line)',
  'pages.telemetry.log.export.csv': 'CSV (spreadsheet)',
  'pages.telemetry.log.export.hint':
    'Exports with the current data source, time range and query, up to {max} rows. The file is built in the browser, so keep this page open. Every export is recorded in the query audit.',
  'pages.telemetry.log.export.unmask':
    '"Show original" is on, so the exported content is unmasked.',
  'pages.telemetry.log.export.start': 'Start export',
  'pages.telemetry.log.export.restart': 'Export again',
  'pages.telemetry.log.export.cancel': 'Cancel export',
  'pages.telemetry.log.export.done':
    '{count} rows exported; the download has started',
  'pages.telemetry.log.export.capped':
    '{count} rows exported, which is the row limit; there may be more data. Narrow the time range and export in batches',
  'pages.telemetry.log.export.cancelled':
    'Export cancelled; no file was created',
  'pages.telemetry.log.export.failed': 'Export failed; no file was created',

  // 显示原文
  'pages.telemetry.log.unmask.switch': 'Show original',
  'pages.telemetry.log.unmask.active':
    'Unmasked original content is being shown. Every query made meanwhile is recorded in the query audit; switch it off when you are done.',
  'pages.telemetry.log.unmask.confirm.title': 'Show unmasked original content?',
  'pages.telemetry.log.unmask.confirm.description':
    'Once on, results are no longer masked by the masking rules and the current query runs again immediately. This and every later query is recorded in the query audit.',
  'pages.telemetry.log.unmask.confirm.ok': 'Show original',

  // 从其它页面跳转进来
  'pages.telemetry.log.link.external.title':
    'Logs for this source live in an external system',
  'pages.telemetry.log.link.external.hint':
    'The link rule for this source points to an external-link data source. Use the button to open the external address in a new window.',
  'pages.telemetry.log.link.external.invalid':
    'The link rule for this source points to an external-link data source, but its address is not a valid http / https URL. Ask an administrator to check the URL template.',
  'pages.telemetry.log.link.external.open': 'Open external address',
  'pages.telemetry.log.link.noRule.title':
    'No link rule is configured for this source',
  'pages.telemetry.log.link.noRule.hint':
    'The cluster, namespace, pod and similar values carried over were kept as filters; pick a data source yourself. To land on the right data source automatically, ask an administrator to add a link rule in Settings.',
  'pages.telemetry.log.link.failed.title':
    'This jump could not be resolved by the link rules; the values carried over were kept',

  // 查不了的情形
  'pages.telemetry.log.block.noDatasource.title': 'No log data source to query',
  'pages.telemetry.log.block.noDatasource.hint':
    'There is no enabled log data source, or your roles have no access scope on any of them. Ask an administrator to add a data source or configure an access scope for your role.',
  'pages.telemetry.log.block.toDatasource': 'Add a data source',
  'pages.telemetry.log.block.toScope': 'Configure access scope',
  'pages.telemetry.log.block.datasourceMissing.title':
    'The data source in this link is unavailable',
  'pages.telemetry.log.block.datasourceMissing.hint':
    'It may have been deleted or disabled, or you have no access scope on it. Pick another data source above.',
  'pages.telemetry.log.block.rangeTooLarge.title':
    'The time range exceeds the data source limit',
  'pages.telemetry.log.block.rangeTooLarge.hint':
    'A single query on this data source may span at most {limit}. Narrow the time range, or ask an administrator to raise its maximum time range.',

  // 查询失败
  'pages.telemetry.log.error.unavailable.title':
    'The log and trace service is unavailable',
  'pages.telemetry.log.error.unavailable.hint':
    'Try again later. If it persists, ask an administrator to check that the service is running.',
  'pages.telemetry.log.error.scope.title': 'No data scope on this data source',
  'pages.telemetry.log.error.scope.hint':
    'Your roles have no access scope on this data source. Ask an administrator to configure a rule for your role under Access scope.',
  'pages.telemetry.log.error.scopeComplex.title':
    'The data scope is too complex',
  'pages.telemetry.log.error.scopeComplex.hint':
    'Too many access scope rules apply to you for this data source to run in one go. Ask an administrator to merge them.',
  'pages.telemetry.log.error.forbidden.title': 'You are not allowed to do this',
  'pages.telemetry.log.error.forbidden.hint':
    'Native queries, export and showing original content each need their own permission. Ask an administrator to grant it.',
  'pages.telemetry.log.error.invalid.title': 'The query is invalid',
  'pages.telemetry.log.error.invalid.hint':
    'Fix it according to the message below and run the query again.',
  'pages.telemetry.log.error.range.title':
    'The time range exceeds the data source limit',
  'pages.telemetry.log.error.range.hint':
    'Narrow the time range, or ask an administrator to raise the maximum time range of the data source.',
  'pages.telemetry.log.error.timeout.title': 'The query timed out',
  'pages.telemetry.log.error.timeout.hint':
    'Narrow the time range or add filters, then try again.',
  'pages.telemetry.log.error.busy.title': 'Too many queries at once',
  'pages.telemetry.log.error.busy.hint':
    'There is a concurrency limit per user and per data source. Try again shortly.',
  'pages.telemetry.log.error.unreachable.title':
    'The data source is unreachable',
  'pages.telemetry.log.error.unreachable.hint':
    'The log backend did not respond or returned an error. Try again later; if it persists, ask an administrator to test the connection under Data sources.',
  'pages.telemetry.log.error.datasource.title':
    'The data source is unavailable',
  'pages.telemetry.log.error.datasource.hint':
    'This data source has been disabled or deleted. Pick another one.',
  'pages.telemetry.log.error.network.title': 'Network error',
  'pages.telemetry.log.error.network.hint':
    'No response from the server. Check your network and try again.',
  'pages.telemetry.log.error.unknown.title': 'The query failed',
  'pages.telemetry.log.error.unknown.hint':
    'Try again later. If it persists, contact an administrator.',
  'pages.telemetry.log.error.audit.title':
    'The query audit could not be recorded',
  'pages.telemetry.log.error.audit.hint':
    'Exports and unmasked queries run only after they are recorded in the audit log. This one was not recorded, so the query did not run. Try again later; if it persists, ask an administrator to check the database.',
  'pages.telemetry.log.export.retrying':
    'Page {n} failed; retrying ({attempt}/{max})',
};
