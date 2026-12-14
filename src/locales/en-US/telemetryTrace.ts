/** Trace search page (/telemetry/trace): keys start with pages.telemetry.trace.; shared and configuration pages live in ./telemetry */
export default {
  'pages.telemetry.trace.unknownService': '(unknown service)',

  // Query bar
  'pages.telemetry.trace.query.datasource': 'Data source',
  'pages.telemetry.trace.query.datasource.placeholder':
    'Select a trace data source',
  'pages.telemetry.trace.query.range': 'Time range',
  'pages.telemetry.trace.query.service': 'Service',
  'pages.telemetry.trace.query.service.required': 'Service (required)',
  'pages.telemetry.trace.query.service.pick': 'Select a service',
  'pages.telemetry.trace.query.service.input': 'Enter a service name',
  'pages.telemetry.trace.query.operation': 'Operation',
  'pages.telemetry.trace.query.operation.needService': 'Select a service first',
  'pages.telemetry.trace.query.any': 'All',
  'pages.telemetry.trace.query.duration': 'Duration',
  'pages.telemetry.trace.query.duration.min': 'Min',
  'pages.telemetry.trace.query.duration.max': 'Max',
  'pages.telemetry.trace.query.durationOrder':
    'The maximum duration cannot be less than the minimum',
  'pages.telemetry.trace.query.status': 'Status',
  'pages.telemetry.trace.query.status.all': 'All',
  'pages.telemetry.trace.query.status.error': 'Errors only',
  'pages.telemetry.trace.query.tags': 'Tags',
  'pages.telemetry.trace.query.tags.placeholder':
    'Type key=value and press Enter, e.g. http.status_code=500 (up to 10)',
  'pages.telemetry.trace.query.tags.invalid':
    'Write tags as key=value; keys may contain letters, digits and _ . @ / -',
  'pages.telemetry.trace.query.limit': 'Limit',
  'pages.telemetry.trace.query.search': 'Search',
  'pages.telemetry.trace.query.reset': 'Reset',
  'pages.telemetry.trace.query.openById': 'Open by trace ID',
  'pages.telemetry.trace.query.openById.placeholder':
    'Paste a trace ID and press Enter',
  'pages.telemetry.trace.query.openById.open': 'Open',
  'pages.telemetry.trace.query.openById.invalid':
    'A trace ID is 1 to 64 hexadecimal characters',
  'pages.telemetry.trace.range.minutes': 'Last {n} min',
  'pages.telemetry.trace.range.hours': 'Last {n} h',
  'pages.telemetry.trace.range.days': 'Last {n} d',
  'pages.telemetry.trace.range.custom': 'Custom',

  // Results
  'pages.telemetry.trace.column.start': 'Start time',
  'pages.telemetry.trace.column.root': 'Root service · operation',
  'pages.telemetry.trace.column.duration': 'Duration',
  'pages.telemetry.trace.column.spans': 'Spans',
  'pages.telemetry.trace.column.errors': 'Errors',
  'pages.telemetry.trace.column.services': 'Services',
  'pages.telemetry.trace.result.count': '{n} traces, query took {ms} ms',
  'pages.telemetry.trace.result.limited':
    'Reached the limit of {limit}; there may be more. Narrow the time range or add conditions',
  'pages.telemetry.trace.result.dropped':
    '{n} more traces are outside your data scope and are not shown',
  'pages.telemetry.trace.result.empty': 'No traces match the conditions',

  // States
  'pages.telemetry.trace.state.noDatasource.title':
    'No trace data source available',
  'pages.telemetry.trace.state.noDatasource.desc':
    'No trace data source has been connected, or you have no data scope on the existing ones. Contact your administrator',
  'pages.telemetry.trace.state.noDatasource.manage': 'Go to data sources',
  'pages.telemetry.trace.state.invalidDatasource.title':
    'The data source in the address is unavailable',
  'pages.telemetry.trace.state.choose.title': 'Select a data source',
  'pages.telemetry.trace.state.choose.desc':
    'Cannot tell which data source holds this trace. Select one to open it',
  'pages.telemetry.trace.state.choose.searchDesc':
    'The data source is disabled or deleted, or you have no data scope on it. Select another one above',
  'pages.telemetry.trace.state.external.title':
    'This trace lives in an external system',
  'pages.telemetry.trace.state.external.desc':
    'According to the link rules, this trace is viewed in an external tracing system',
  'pages.telemetry.trace.state.external.searchDesc':
    'According to the link rules, these traces are viewed in an external tracing system. You can also select a data source above and search here',
  'pages.telemetry.trace.state.external.unsafe':
    'The external address produced by the link rule is not an http(s) address and cannot be opened. Ask your administrator to check the URL template of the external-link data source',
  'pages.telemetry.trace.state.external.open': 'Open external address',
  'pages.telemetry.trace.state.unhealthy':
    'The latest health check of this data source failed; queries may fail',
  'pages.telemetry.trace.error.retry': 'Retry',
  'pages.telemetry.trace.error.needService.title': 'Select a service first',
  'pages.telemetry.trace.error.needService.desc':
    'Jaeger data sources can only search traces by service. Select a service in the query bar, then search',
  'pages.telemetry.trace.error.forbidden.title': 'No data scope',
  'pages.telemetry.trace.error.forbidden.desc':
    'You have no data scope on this data source. Ask your administrator to configure access scopes',
  'pages.telemetry.trace.error.notFound.title': 'Not found',
  'pages.telemetry.trace.error.notFound.desc':
    'The data source does not exist or has been deleted',
  'pages.telemetry.trace.error.traceNotFound.title': 'Trace not found',
  'pages.telemetry.trace.error.traceNotFound.desc':
    'The trace does not exist, has expired, or has no spans within your data scope. It may also live in another data source',
  'pages.telemetry.trace.error.invalid.title': 'Invalid query conditions',
  'pages.telemetry.trace.error.invalid.desc':
    'Check the query conditions and try again',
  'pages.telemetry.trace.error.timeout.title': 'Query timed out',
  'pages.telemetry.trace.error.timeout.desc':
    'Narrow the time range or add filters, then try again',
  'pages.telemetry.trace.error.busy.title': 'Too many queries',
  'pages.telemetry.trace.error.busy.desc':
    'Too many queries are running at once. Try again later',
  'pages.telemetry.trace.error.unreachable.title': 'Data source unreachable',
  'pages.telemetry.trace.error.unreachable.desc':
    'The tracing backend did not respond. Try again later or ask your administrator to check the data source',
  'pages.telemetry.trace.error.unavailable.title':
    'Logs & traces service unavailable',
  'pages.telemetry.trace.error.unavailable.desc':
    'The logs & traces service is not deployed or is temporarily unavailable. Contact your administrator',
  'pages.telemetry.trace.error.audit.title':
    'The query audit could not be recorded',
  'pages.telemetry.trace.error.audit.desc':
    'Unmasked queries run only after they are recorded in the audit log. This one was not recorded. Try again later; if it persists, ask an administrator to check the database',
  'pages.telemetry.trace.error.other.title': 'Query failed',
  'pages.telemetry.trace.error.other.desc': 'Try again later',

  // Detail
  'pages.telemetry.trace.detail.back': 'Back to search',
  'pages.telemetry.trace.detail.traceId': 'Trace ID: {id}',
  'pages.telemetry.trace.summary.start': 'Start time',
  'pages.telemetry.trace.summary.duration': 'Duration',
  'pages.telemetry.trace.summary.spans': 'Spans',
  'pages.telemetry.trace.summary.services': 'Services',
  'pages.telemetry.trace.summary.errors': 'Errors',
  'pages.telemetry.trace.unmask.switch': 'Show original',
  'pages.telemetry.trace.unmask.active':
    'Showing unmasked content. Every trace opened meanwhile is recorded in the query audit; turn it off when you are done.',
  'pages.telemetry.trace.unmask.confirm.title': 'Show unmasked content?',
  'pages.telemetry.trace.unmask.confirm.description':
    'Span attributes and events will no longer be masked, and this trace is reloaded right away. The query is recorded in the query audit.',
  'pages.telemetry.trace.notice.hidden':
    '{n} spans are outside your data scope and are hidden; their child spans appear as detached roots',
  'pages.telemetry.trace.notice.truncated':
    'The trace is too large; only the first {n} spans are shown',
  'pages.telemetry.trace.waterfall.axis': 'Service · operation',
  'pages.telemetry.trace.waterfall.expandAll': 'Expand all',
  'pages.telemetry.trace.waterfall.collapseAll': 'Collapse all',
  'pages.telemetry.trace.waterfall.expand': 'Expand child spans',
  'pages.telemetry.trace.waterfall.collapse': 'Collapse child spans',
  'pages.telemetry.trace.waterfall.errorsOnly': 'Errors only',
  'pages.telemetry.trace.waterfall.search':
    'Search by service or operation, Enter to jump',
  'pages.telemetry.trace.waterfall.noMatch': 'No match',
  'pages.telemetry.trace.waterfall.prev': 'Previous match',
  'pages.telemetry.trace.waterfall.next': 'Next match',
  'pages.telemetry.trace.waterfall.empty': 'No spans to show',
  'pages.telemetry.trace.side.services': 'Time by service',
  'pages.telemetry.trace.side.span': 'Span details',
  'pages.telemetry.trace.side.pickSpan':
    'Click a span in the waterfall to see its details',
  'pages.telemetry.trace.breakdown.hint':
    'Self time summed per service: a span’s duration minus the time covered by its child spans',
  'pages.telemetry.trace.breakdown.value':
    '{duration} · {percent}% · {spans} spans',
  'pages.telemetry.trace.span.id': 'Span ID',
  'pages.telemetry.trace.span.service': 'Service',
  'pages.telemetry.trace.span.operation': 'Operation',
  'pages.telemetry.trace.span.kind': 'Kind',
  'pages.telemetry.trace.span.offset': 'Start offset',
  'pages.telemetry.trace.span.startTime': 'Start time',
  'pages.telemetry.trace.span.duration': 'Duration',
  'pages.telemetry.trace.span.status': 'Status',
  'pages.telemetry.trace.span.error': 'Error',
  'pages.telemetry.trace.span.ok': 'OK',
  'pages.telemetry.trace.span.orphan':
    'Parent span is not in the result (hidden or truncated); shown as a root',
  'pages.telemetry.trace.span.viewLogs': 'View logs',
  'pages.telemetry.trace.span.attributes': 'Attributes',
  'pages.telemetry.trace.span.resource': 'Resource',
  'pages.telemetry.trace.span.events': 'Events ({n})',
  'pages.telemetry.trace.span.none': 'None',
};
