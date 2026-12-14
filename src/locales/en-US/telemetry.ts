import telemetryLog from './telemetryLog';
import telemetryTrace from './telemetryTrace';

/** Logs and traces: menus / element permissions / enums / error codes / configuration pages (datasources, access scope, query audit, settings, instrumentation) */
export default {
  // Menus / element permissions
  'menu.telemetry': 'Logs & Traces',
  'menu.telemetry.log': 'Log Search',
  'menu.telemetry.trace': 'Trace Search',
  'menu.telemetry.datasource': 'Datasources',
  'menu.telemetry.collect': 'Instrumentation',
  'menu.telemetry.scope': 'Access Scope',
  'menu.telemetry.audit': 'Query Audit',
  'menu.telemetry.setting': 'Settings',
  'permission.telemetry.log.save': 'Save queries',
  'permission.telemetry.log.native': 'Native query',
  'permission.telemetry.log.export': 'Export logs',
  'permission.telemetry.log.unmask': 'View unmasked content',
  'permission.telemetry.trace.save': 'Save queries',
  'permission.telemetry.trace.unmask': 'View unmasked content',
  'permission.telemetry.datasource.create': 'Create datasource',
  'permission.telemetry.datasource.update':
    'Edit / enable / disable datasource',
  'permission.telemetry.datasource.delete': 'Delete datasource',
  'permission.telemetry.datasource.test': 'Test connection',
  'permission.telemetry.collect.render': 'Generate manifests',
  'permission.telemetry.scope.manage': 'Manage access scope',
  'permission.telemetry.setting.link': 'Manage link rules',
  'permission.telemetry.setting.mask': 'Manage masking rules',
  'permission.telemetry.setting.limits': 'Change limits',

  // Enums
  'enum.telemetry.signal.1': 'Logs',
  'enum.telemetry.signal.2': 'Traces',
  'enum.telemetry.signal.3': 'External link',
  'enum.telemetry.kind.elasticsearch': 'Elasticsearch / OpenSearch',
  'enum.telemetry.kind.loki': 'Loki',
  'enum.telemetry.kind.clickhouse': 'ClickHouse',
  'enum.telemetry.kind.jaeger': 'Jaeger',
  'enum.telemetry.kind.tempo': 'Tempo',
  'enum.telemetry.kind.link': 'External link',
  'enum.telemetry.health.0': 'Unknown',
  'enum.telemetry.health.1': 'Healthy',
  'enum.telemetry.health.2': 'Unhealthy',
  'enum.telemetry.authType.1': 'No authentication',
  'enum.telemetry.authType.2': 'Basic (username + password)',
  'enum.telemetry.authType.3': 'Bearer (token)',
  'enum.telemetry.stdField.time': 'Time',
  'enum.telemetry.stdField.level': 'Level',
  'enum.telemetry.stdField.message': 'Message',
  'enum.telemetry.stdField.service': 'Service',
  'enum.telemetry.stdField.cluster': 'Cluster',
  'enum.telemetry.stdField.namespace': 'Namespace',
  'enum.telemetry.stdField.pod': 'Pod',
  'enum.telemetry.stdField.host': 'Host',
  'enum.telemetry.stdField.trace_id': 'Trace ID',
  'enum.telemetry.filterOp.eq': 'equals',
  'enum.telemetry.filterOp.ne': 'does not equal',
  'enum.telemetry.filterOp.in': 'is one of',
  'enum.telemetry.filterOp.not_in': 'is not one of',
  'enum.telemetry.filterOp.contains': 'contains',
  'enum.telemetry.filterOp.not_contains': 'does not contain',
  'enum.telemetry.filterOp.regex': 'matches regex',
  'enum.telemetry.filterOp.not_regex': 'does not match regex',
  'enum.telemetry.filterOp.exists': 'has a value',
  'enum.telemetry.filterOp.not_exists': 'has no value',
  'enum.telemetry.maskMode.1': 'Replace entirely with ***',
  'enum.telemetry.maskMode.2': 'Keep head and tail',
  'enum.telemetry.auditStatus.1': 'Succeeded',
  'enum.telemetry.auditStatus.2': 'Failed',
  'enum.telemetry.auditStatus.3': 'Denied',
  'enum.telemetry.auditOp.log.search': 'Search logs',
  'enum.telemetry.auditOp.log.histogram': 'Log volume histogram',
  'enum.telemetry.auditOp.log.fields': 'Log field list',
  'enum.telemetry.auditOp.log.field_values': 'Log field values',
  'enum.telemetry.auditOp.log.context': 'Log context',
  'enum.telemetry.auditOp.trace.search': 'Search traces',
  'enum.telemetry.auditOp.trace.get': 'Trace details',
  'enum.telemetry.auditOp.trace.services': 'Trace service list',
  'enum.telemetry.auditOp.trace.operations': 'Trace operation list',
  'enum.telemetry.collectMode.otel_operator':
    'OpenTelemetry Operator auto-instrumentation',
  'enum.telemetry.collectMode.ebpf': 'eBPF (Grafana Beyla)',

  // Shared: list separator, "name (detail)"
  'pages.telemetry.unavailable.title': 'Log & trace service unavailable',
  'pages.telemetry.unavailable.desc':
    'The service is not deployed or is temporarily unavailable. Contact an administrator.',
  'pages.telemetry.separator': ', ',
  'pages.telemetry.nameWithDetail': '{name} ({detail})',

  // Error codes (backend telemetry.v1.ErrorReason)
  'pages.telemetry.error.TELEMETRY_PLANE_UNAVAILABLE':
    'The logs and traces service is not deployed or is temporarily unavailable. Contact an administrator',
  'pages.telemetry.error.TELEMETRY_FORBIDDEN':
    'You do not have permission to perform this action',
  'pages.telemetry.error.TELEMETRY_VERSION_CONFLICT':
    'The content was modified by someone else. Refresh and try again',
  'pages.telemetry.error.TELEMETRY_NOT_IMPLEMENTED':
    'This feature is not implemented yet',
  'pages.telemetry.error.TELEMETRY_NOT_FOUND':
    'The object does not exist or is outside your data scope',
  'pages.telemetry.error.TELEMETRY_INVALID_ARGUMENT': 'Invalid argument',
  'pages.telemetry.error.TELEMETRY_NAME_EXISTS': 'The name is already taken',
  'pages.telemetry.error.TELEMETRY_SECRET_UNAVAILABLE':
    'The credential encryption service is unavailable. Ask an administrator to check the key configuration',
  'pages.telemetry.error.TELEMETRY_SECRET_REQUIRED':
    'The scheme, host or port of the address changed; enter the credential and header values again',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NOT_FOUND':
    'The datasource does not exist',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NAME_EXISTS':
    'The datasource name is already taken',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_IN_USE':
    'The datasource is still in use',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_DISABLED':
    'The datasource is disabled',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_UNREACHABLE':
    'The datasource is unreachable',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_ADDRESS_BLOCKED':
    'This address is blocked by the outbound access policy. Ask an administrator which address ranges are allowed',
  'pages.telemetry.error.TELEMETRY_QUERY_INVALID': 'Invalid query',
  'pages.telemetry.error.TELEMETRY_QUERY_TIMEOUT':
    'The query timed out. Narrow the time range or add filters, then try again',
  'pages.telemetry.error.TELEMETRY_RANGE_TOO_LARGE':
    'The time range exceeds the span this datasource allows',
  'pages.telemetry.error.TELEMETRY_SCOPE_DENIED':
    'You have no data scope on this datasource. Ask an administrator to configure your access scope',
  'pages.telemetry.error.TELEMETRY_SCOPE_TOO_COMPLEX':
    'Your data scope is too complex for this datasource to run. Ask an administrator to merge the access scope rules',
  'pages.telemetry.error.TELEMETRY_BUSY':
    'Too many queries are running at once. Try again later',
  'pages.telemetry.error.TELEMETRY_UNSUPPORTED':
    'This kind of datasource does not support the operation',
  'pages.telemetry.error.TELEMETRY_AUDIT_UNAVAILABLE':
    'The query audit could not be recorded right now; try again later',

  // Common
  'pages.telemetry.common.description': 'Description',
  'pages.telemetry.common.yes': 'Yes',
  'pages.telemetry.action.enable': 'Enable',
  'pages.telemetry.action.disable': 'Disable',
  'pages.telemetry.link.viewLogs': 'View logs',
  'pages.telemetry.link.viewTraces': 'View traces',
  'pages.telemetry.link.historyLogs': 'Log history',
  'pages.telemetry.link.relatedLogs': 'View related logs',
  'pages.telemetry.link.logsColumn': 'Logs',

  // Datasources
  'pages.telemetry.datasource.column.name': 'Name',
  'pages.telemetry.datasource.column.kind': 'Type',
  'pages.telemetry.datasource.column.signal': 'Signal',
  'pages.telemetry.datasource.column.env': 'Environment',
  'pages.telemetry.datasource.column.url': 'URL',
  'pages.telemetry.datasource.column.health': 'Health',
  'pages.telemetry.datasource.column.healthTime': 'Last probe',
  'pages.telemetry.datasource.search.placeholder': 'Name / URL',
  'pages.telemetry.datasource.disabledSuffix': '(disabled)',
  'pages.telemetry.datasource.create.title': 'Create datasource',
  'pages.telemetry.datasource.edit.title': 'Edit datasource "{name}"',
  'pages.telemetry.datasource.test': 'Test connection',
  'pages.telemetry.datasource.testing': 'Testing…',
  'pages.telemetry.datasource.test.ok': 'Connected in {ms} ms',
  'pages.telemetry.datasource.test.failed': 'Connection failed (took {ms} ms)',
  'pages.telemetry.datasource.disable.title': 'Disable datasource "{name}"?',
  'pages.telemetry.datasource.disable.description':
    'A disabled datasource cannot be queried and is no longer probed, and links stop resolving to it. Its configuration is kept and it can be enabled again at any time.',
  'pages.telemetry.datasource.delete.title': 'Delete datasource "{name}"?',
  'pages.telemetry.datasource.delete.description':
    'This cannot be undone. A datasource still referenced by access scope rules, link rules or saved queries cannot be deleted.',
  'pages.telemetry.datasource.delete.inUse.title':
    'The datasource is still in use and cannot be deleted',
  'pages.telemetry.datasource.delete.inUse.hint':
    'First delete or change the access scope rules, link rules and public saved queries that reference it (personal saved queries are unbound automatically). If you only want to stop using it for now, disable it instead.',
  'pages.telemetry.datasource.readonlyAccount':
    'Use a read-only account: this module only queries and never writes, so the account only needs read access to the relevant indices, tables or tenant.',
  'pages.telemetry.datasource.section.connection': 'Connection',
  'pages.telemetry.datasource.section.kind': '{kind} settings',
  'pages.telemetry.datasource.section.mapping': 'Field mapping',
  'pages.telemetry.datasource.section.scope': 'Data scope mode',
  'pages.telemetry.datasource.section.scope.hint':
    'Access scope rules decide who can query which data on this datasource. This setting controls whether the scope a user has on the container platform is included as well.',
  'pages.telemetry.datasource.section.limits': 'Limits',
  'pages.telemetry.datasource.section.limits.hint':
    'Leave empty to use the defaults.',
  'pages.telemetry.datasource.section.link': 'Link URLs',
  'pages.telemetry.datasource.form.url': 'URL',
  'pages.telemetry.datasource.form.url.hint':
    'Base URL of the backend without the query API path; a path prefix is allowed.',
  'pages.telemetry.datasource.form.url.rule':
    'Must start with http:// or https:// and contain no whitespace',
  'pages.telemetry.datasource.form.url.noExtras':
    'The address must not contain credentials, a query string or a # fragment',
  'pages.telemetry.datasource.form.url.privateHost':
    'This is a loopback, private or link-local address. Whether it can be reached is decided by the outbound access policy; if it is blocked, saving reports "the address is blocked by the outbound policy".',
  'pages.telemetry.datasource.form.authType': 'Authentication',
  'pages.telemetry.datasource.form.authType.clickhouse':
    'For a ClickHouse username and password, choose Basic.',
  'pages.telemetry.datasource.form.timeout': 'Request timeout (ms)',
  'pages.telemetry.datasource.form.username': 'Username',
  'pages.telemetry.datasource.form.password': 'Password',
  'pages.telemetry.datasource.form.token': 'Token',
  'pages.telemetry.datasource.form.secret.kept':
    'Already set; leave empty to keep it',
  'pages.telemetry.datasource.form.secret.required': 'Enter the credential',
  'pages.telemetry.datasource.form.secret.addressChanged':
    'The scheme, host or port of the address changed; enter the credential again',
  'pages.telemetry.datasource.form.headers': 'Custom headers',
  'pages.telemetry.datasource.form.headers.tooltip':
    'Headers sent with every request, up to 20, for example an X-API-Key required by a gateway. Values are stored encrypted and are not shown again after saving. Authorization, Cookie, Host, Content-Type and similar headers are not allowed.',
  'pages.telemetry.datasource.form.headers.key': 'Header name',
  'pages.telemetry.datasource.form.headers.value': 'Value',
  'pages.telemetry.datasource.form.headers.kept':
    'Already set; leave empty to keep it',
  'pages.telemetry.datasource.form.headers.add': 'Add header',
  'pages.telemetry.datasource.form.headers.rule':
    'Header names must not be empty, duplicated or contain invalid characters (up to 64 characters), and cannot be Authorization, Cookie, Host, Content-Type or similar; values up to 1024 characters',
  'pages.telemetry.datasource.form.headers.valueRequired':
    'Enter the header value',
  'pages.telemetry.datasource.form.headers.maskLiteral':
    'A header value cannot be ******',
  'pages.telemetry.datasource.form.headers.addressChanged':
    'The scheme, host or port of the address changed; enter the header values again',
  'pages.telemetry.datasource.form.tlsSkipVerify':
    'Skip TLS certificate verification',
  'pages.telemetry.datasource.form.tlsSkipVerify.tooltip':
    'Turn on when the backend uses a self-signed certificate. Certificates are then no longer verified, so use it on internal networks only.',
  'pages.telemetry.datasource.form.env.tooltip':
    'Environment label such as prod or test; used only for display and filtering.',
  'pages.telemetry.datasource.form.enabled.tooltip':
    'A disabled datasource cannot be queried and is no longer probed.',
  'pages.telemetry.datasource.form.es.index': 'Index pattern',
  'pages.telemetry.datasource.form.es.index.tooltip':
    'Indices to query. Wildcards are allowed; separate several with commas, for example logs-*.',
  'pages.telemetry.datasource.form.es.index.rule':
    'Only index name characters are allowed: letters, digits and _ . * , : - +, with no whitespace',
  'pages.telemetry.datasource.form.es.flavor': 'Distribution',
  'pages.telemetry.datasource.form.loki.parser': 'Line parser',
  'pages.telemetry.datasource.form.loki.parser.tooltip':
    'Choose the matching parser when log lines are JSON or logfmt; the parsed fields can then be used in filters. Choose "No parsing" for plain text.',
  'pages.telemetry.datasource.form.loki.parser.none': 'No parsing',
  'pages.telemetry.datasource.form.tenant': 'Tenant',
  'pages.telemetry.datasource.form.tenant.tooltip':
    'With multi-tenancy enabled, enter the tenant ID; it is sent in the X-Scope-OrgID header. Otherwise leave empty.',
  'pages.telemetry.datasource.form.tenant.rule':
    'Only letters, digits and _ . | - are allowed',
  'pages.telemetry.datasource.form.ch.database': 'Database',
  'pages.telemetry.datasource.form.ch.table': 'Table',
  'pages.telemetry.datasource.form.ch.schema': 'Table schema',
  'pages.telemetry.datasource.form.ch.schema.tooltip':
    'Choose "OpenTelemetry" for the otel_logs table created by the ClickHouse exporter of the OpenTelemetry Collector. Choose "Custom" for a table you created yourself; all column names then come from the field mapping.',
  'pages.telemetry.datasource.form.ch.schema.otel': 'OpenTelemetry',
  'pages.telemetry.datasource.form.ch.schema.custom': 'Custom',
  'pages.telemetry.datasource.form.ch.attrsColumn': 'Log attributes column',
  'pages.telemetry.datasource.form.ch.resourceColumn':
    'Resource attributes column',
  'pages.telemetry.datasource.form.ch.mapColumn.tooltip':
    'Name of the Map column that stores the attributes; leave empty if there is none.',
  'pages.telemetry.datasource.form.ident.rule':
    'Must start with a letter or underscore and contain only letters, digits and underscores',
  'pages.telemetry.datasource.form.k8sScope':
    'Include container platform scope',
  'pages.telemetry.datasource.form.k8sScope.tooltip':
    'When on, users can query data on this datasource for the namespaces of the clusters and namespaces they can see on the container platform, so access scope rules do not have to be configured role by role.',
  'pages.telemetry.datasource.form.k8sScope.needNamespace':
    'First set the field for "Namespace" in the field mapping',
  'pages.telemetry.datasource.form.k8sScope.needCluster':
    'Set the field for "Cluster" in the field mapping, or fill in "Cluster" below',
  'pages.telemetry.datasource.form.k8sCluster': 'Cluster',
  'pages.telemetry.datasource.form.k8sCluster.tooltip':
    'If this datasource holds data from a single cluster, enter the name that cluster is registered under on the container platform; the scope then no longer needs a cluster field. Leave empty if it holds data from several clusters.',
  'pages.telemetry.datasource.form.limits.default': 'Default {value}',
  'pages.telemetry.datasource.form.limits.maxRangeHours':
    'Maximum time span (hours)',
  'pages.telemetry.datasource.form.limits.maxRangeHours.tooltip':
    'The time range of a single query cannot exceed this; up to 8760.',
  'pages.telemetry.datasource.form.limits.concurrency': 'Concurrent queries',
  'pages.telemetry.datasource.form.limits.concurrency.tooltip':
    'Number of queries that may run on this datasource at once, up to 100; protects the backend.',
  'pages.telemetry.datasource.form.limits.pageSize': 'Rows per page',
  'pages.telemetry.datasource.form.limits.pageSize.tooltip':
    'Rows loaded per request in log search, up to 500.',
  'pages.telemetry.datasource.form.limits.maxRows': 'Maximum rows',
  'pages.telemetry.datasource.form.limits.maxRows.tooltip':
    'Most rows a single search can fetch, paging included; up to 100000.',
  'pages.telemetry.datasource.form.link.hint':
    'An external link datasource is not queried on this platform; links are simply rendered as URLs of a system you already have. Available placeholders:',
  'pages.telemetry.datasource.form.link.hint.tail':
    'Times are Unix milliseconds, and values are URL-encoded.',
  'pages.telemetry.datasource.form.link.logUrlTemplate': 'Log URL template',
  'pages.telemetry.datasource.form.link.traceUrlTemplate': 'Trace URL template',
  'pages.telemetry.datasource.form.link.required':
    'Fill in at least one of the two URL templates',

  // Field mapping
  'pages.telemetry.mapping.hint.log':
    'Map the standard fields to the actual field names in the backend. An unmapped standard field cannot be used in filters, access scope or links; "Time" and "Message" decide how logs are sorted and displayed.',
  'pages.telemetry.mapping.hint.trace':
    'Enter the key of a span resource attribute or attribute. An unmapped standard field cannot be used in access scope or links.',
  'pages.telemetry.mapping.unmapped': 'Not mapped',
  'pages.telemetry.mapping.rule':
    'Must start with a letter, underscore or @ and contain only letters, digits and _ . @ / -, up to 128 characters',
  'pages.telemetry.mapping.preset.placeholder': 'Fill from a collector preset',
  'pages.telemetry.mapping.preset.hint':
    'Presets are the field names of each collector under its default configuration; check them against your actual fields after filling.',
  'pages.telemetry.mapping.preset.applied':
    'Filled with the default field names of "{name}"',
  'pages.telemetry.mapping.preset.fluentbit': 'Fluent Bit',
  'pages.telemetry.mapping.preset.vector': 'Vector',
  'pages.telemetry.mapping.preset.promtail': 'Promtail',
  'pages.telemetry.mapping.preset.otel': 'OpenTelemetry',

  // Access scope
  'pages.telemetry.scope.intro.title': 'How access scope rules take effect',
  'pages.telemetry.scope.intro.none':
    'A role without any rule cannot see any data (system administrators are not restricted).',
  'pages.telemetry.scope.intro.union':
    'All conditions in a rule must hold; the scopes of several rules and several roles are combined.',
  'pages.telemetry.scope.intro.k8s':
    'When a datasource has "Include container platform scope" turned on, the clusters and namespaces a user can see on the container platform are included as well.',
  'pages.telemetry.scope.column.role': 'Role',
  'pages.telemetry.scope.column.datasource': 'Datasource',
  'pages.telemetry.scope.column.conditions': 'Conditions',
  'pages.telemetry.scope.allDatasources': 'All datasources',
  'pages.telemetry.scope.unrestricted': 'Unrestricted',
  'pages.telemetry.scope.roleDeleted': 'Role deleted',
  'pages.telemetry.scope.datasourceDeleted': 'Datasource deleted',
  'pages.telemetry.scope.create.title': 'Create scope rule',
  'pages.telemetry.scope.edit.title': 'Edit scope rule',
  'pages.telemetry.scope.disable.title': 'Disable this scope rule?',
  'pages.telemetry.scope.disable.description':
    'A disabled rule no longer grants any scope; users who get their scope only from it will no longer find the corresponding data.',
  'pages.telemetry.scope.delete.title': 'Delete this scope rule?',
  'pages.telemetry.scope.delete.description':
    'This cannot be undone; users who get their scope only from it will no longer find the corresponding data.',
  'pages.telemetry.scope.form.datasource.tooltip':
    'Leave empty to apply this rule to all datasources.',
  'pages.telemetry.scope.form.conditions.tooltip':
    'Each condition means "the field value is one of the listed values", and all conditions must hold. If a datasource has no mapping for a field used here, the rule does not apply to that datasource.',
  'pages.telemetry.scope.form.conditions.field': 'Field',
  'pages.telemetry.scope.form.conditions.values':
    'Type a value and press Enter; several allowed',
  'pages.telemetry.scope.form.conditions.add': 'Add condition',
  'pages.telemetry.scope.form.conditions.unrestricted':
    'No conditions added: the role is unrestricted on the selected datasources and can query all data.',
  'pages.telemetry.scope.form.conditions.rule.key':
    'Select a field for the condition',
  'pages.telemetry.scope.form.conditions.rule.duplicate':
    'A field can appear only once',
  'pages.telemetry.scope.form.conditions.rule.empty':
    'Each condition needs at least one value',
  'pages.telemetry.scope.form.conditions.rule.tooMany':
    'Up to 500 values per condition',
  'pages.telemetry.scope.form.conditions.rule.tooLong':
    'Up to 253 characters per value',

  // Query audit
  'pages.telemetry.audit.timeRange.required': 'Select a time range',
  'pages.telemetry.audit.timeRange.max':
    'The time range may span at most {days} days',
  'pages.telemetry.audit.column.time': 'Query time',
  'pages.telemetry.audit.column.user': 'User',
  'pages.telemetry.audit.search.user': 'Username',
  'pages.telemetry.audit.column.datasource': 'Datasource',
  'pages.telemetry.audit.column.signal': 'Signal',
  'pages.telemetry.audit.column.op': 'Operation',
  'pages.telemetry.audit.column.status': 'Result',
  'pages.telemetry.audit.column.reason': 'Reason',
  'pages.telemetry.audit.column.reasonCode': 'Error code',
  'pages.telemetry.audit.column.rows': 'Rows returned',
  'pages.telemetry.audit.column.dropped': 'Dropped (out of scope)',
  'pages.telemetry.audit.column.dropped.tooltip':
    "Rows the backend returned but that were dropped because they are outside the user's data scope. Normally 0; a value above 0 means the field mapping of the datasource does not line up with the scope conditions.",
  'pages.telemetry.audit.column.duration': 'Duration (ms)',
  'pages.telemetry.audit.column.clientIp': 'Source IP',
  'pages.telemetry.audit.column.queryRange': 'Queried time range',
  'pages.telemetry.audit.column.id': 'Record ID',
  'pages.telemetry.audit.filter.export': 'Exports only',
  'pages.telemetry.audit.filter.native': 'Native queries only',
  'pages.telemetry.audit.filter.unmask': 'Unmasked queries only',
  'pages.telemetry.audit.tag.unmask': 'Unmasked',
  'pages.telemetry.audit.tag.export': 'Export',
  'pages.telemetry.audit.tag.native': 'Native query',
  'pages.telemetry.audit.query.empty': 'No query conditions were recorded',

  // Settings
  'pages.telemetry.setting.tab.link': 'Link rules',
  'pages.telemetry.setting.tab.mask': 'Masking rules',
  'pages.telemetry.setting.tab.limits': 'Limits',
  'pages.telemetry.setting.limits.loadFailed': 'Failed to load settings',
  'pages.telemetry.setting.limits.defaultRangeMinutes':
    'Default time range (minutes)',
  'pages.telemetry.setting.limits.defaultRangeMinutes.hint':
    'How far back the search pages query by default when opened. Range {min} to {max}, default {fallback}.',
  'pages.telemetry.setting.limits.queryTimeoutSeconds':
    'Query timeout (seconds)',
  'pages.telemetry.setting.limits.queryTimeoutSeconds.hint':
    'A single query is aborted once it runs longer than this. Range {min} to {max}, default {fallback}.',
  'pages.telemetry.setting.limits.userConcurrency':
    'Concurrent queries per user',
  'pages.telemetry.setting.limits.userConcurrency.hint':
    'Number of queries each user may run at once; requests beyond it are rejected. Range {min} to {max}, default {fallback}.',
  'pages.telemetry.setting.limits.exportMaxRows': 'Maximum rows per export',
  'pages.telemetry.setting.limits.exportMaxRows.hint':
    'Most rows a single export can contain. Range {min} to {max}, default {fallback}.',
  'pages.telemetry.setting.limits.tailMaxMinutes':
    'Maximum live tail duration (minutes)',
  'pages.telemetry.setting.limits.tailMaxMinutes.hint':
    'Live tail stops automatically after running this long. Range {min} to {max}, default {fallback}.',
  'pages.telemetry.setting.limits.auditRetentionDays':
    'Query audit retention (days)',
  'pages.telemetry.setting.limits.auditRetentionDays.hint':
    'Audit records older than the retention period are purged. Range {min} to {max}, default {fallback}.',

  // Link rules
  'pages.telemetry.link.column.name': 'Name',
  'pages.telemetry.link.column.signal': 'Links to',
  'pages.telemetry.link.column.priority': 'Priority',
  'pages.telemetry.link.column.match': 'Match conditions',
  'pages.telemetry.link.column.datasource': 'Datasource',
  'pages.telemetry.link.column.fieldMap': 'Field map',
  'pages.telemetry.link.fallback': 'Fallback (always matches)',
  'pages.telemetry.link.fieldMap.same':
    'Fields with the same name map directly',
  'pages.telemetry.link.datasourceDeleted': 'Datasource deleted',
  'pages.telemetry.link.create.title': 'Create link rule',
  'pages.telemetry.link.edit.title': 'Edit link rule "{name}"',
  'pages.telemetry.link.disable.title': 'Disable link rule "{name}"?',
  'pages.telemetry.link.disable.description':
    'Once disabled, links no longer match this rule. If no other rule matches, the log / trace entries on other pages will fail to open the corresponding data.',
  'pages.telemetry.link.delete.title': 'Delete link rule "{name}"?',
  'pages.telemetry.link.delete.description':
    'This cannot be undone. If no other rule matches, the log / trace entries on other pages will fail to open the corresponding data.',
  'pages.telemetry.link.form.priority.tooltip':
    '0 to 1000; higher values are matched first, and on a tie the rule created earlier wins.',
  'pages.telemetry.link.form.datasource.tooltip':
    'Datasource used on a match: one of the same type as "Links to", or an external link datasource.',
  'pages.telemetry.link.form.match.tooltip':
    'The rule matches only when the values of all these context keys are among the listed values, for example cluster is one of prod-1. A rule without conditions is a fallback rule and matches any context.',
  'pages.telemetry.link.form.match.key': 'Context key, e.g. cluster',
  'pages.telemetry.link.form.match.values':
    'Type a value and press Enter; several allowed',
  'pages.telemetry.link.form.match.add': 'Add match condition',
  'pages.telemetry.link.form.match.rule.key':
    'A context key must start with a lowercase letter and contain only lowercase letters, digits and underscores, up to 32 characters',
  'pages.telemetry.link.form.match.rule.duplicate':
    'A context key can appear only once',
  'pages.telemetry.link.form.match.rule.empty':
    'Each condition needs at least one value',
  'pages.telemetry.link.form.match.rule.tooMany':
    'Up to 50 values per condition',
  'pages.telemetry.link.form.match.rule.tooLong':
    'Up to 253 characters per value',
  'pages.telemetry.link.form.fieldMap.tooltip':
    'Which datasource field a context key maps to (a standard field key or a raw backend field name). A context key not listed here maps to the standard field of the same name if there is one; otherwise it is ignored.',
  'pages.telemetry.link.form.fieldMap.key': 'Context key, e.g. pod',
  'pages.telemetry.link.form.fieldMap.value':
    'Field, e.g. pod or kubernetes.pod_name',
  'pages.telemetry.link.form.fieldMap.add': 'Add field map entry',
  'pages.telemetry.link.form.fieldMap.rule':
    'Context keys must start with a lowercase letter, contain only lowercase letters, digits and underscores, and be unique; fields must be valid field names',
  'pages.telemetry.link.resolve.title': 'Try it',
  'pages.telemetry.link.resolve.hint':
    'Enter a set of context key-value pairs to see which datasource the current rules resolve to and which filters they produce. The result is computed with your own data scope.',
  'pages.telemetry.link.resolve.traceId': 'Trace ID (optional)',
  'pages.telemetry.link.resolve.key': 'Context key',
  'pages.telemetry.link.resolve.value': 'Value',
  'pages.telemetry.link.resolve.add': 'Add context',
  'pages.telemetry.link.resolve.run': 'Resolve',
  'pages.telemetry.link.resolve.contextRule':
    'Context keys must start with a lowercase letter, contain only lowercase letters, digits and underscores, and be unique; values up to 253 characters',
  'pages.telemetry.link.resolve.traceIdRule':
    'A trace ID must be 1 to 64 hexadecimal digits',
  'pages.telemetry.link.resolve.unmatched': 'No match',
  'pages.telemetry.link.resolve.unmatched.hint':
    'Possible causes: no rule matches this context, the matched datasource is disabled, or you have no data scope on the matched datasource.',
  'pages.telemetry.link.resolve.filters': 'Filters',
  'pages.telemetry.link.resolve.noFilters': 'No filters were produced',
  'pages.telemetry.link.resolve.externalUrl': 'Link URL',

  // Masking rules
  'pages.telemetry.mask.intro':
    'Masking is applied to log messages, field values and trace attributes before results are returned; changes take effect within 30 seconds. Built-in rules can only be enabled or disabled, and there can be up to 50 rules. Masking relies on regex matching, so it only catches content with a fixed shape and is no substitute for not logging sensitive data in the application.',
  'pages.telemetry.mask.column.name': 'Name',
  'pages.telemetry.mask.column.pattern': 'Regular expression',
  'pages.telemetry.mask.column.mode': 'Replacement',
  'pages.telemetry.mask.column.datasources': 'Datasources',
  'pages.telemetry.mask.column.fields': 'Fields',
  'pages.telemetry.mask.builtin': 'Built-in',
  'pages.telemetry.mask.allDatasources': 'All datasources',
  'pages.telemetry.mask.allFields': 'Message and all fields',
  'pages.telemetry.mask.mode.keep':
    'Keep the first {head} and last {tail} characters',
  'pages.telemetry.mask.create.title': 'Create masking rule',
  'pages.telemetry.mask.edit.title': 'Edit masking rule "{name}"',
  'pages.telemetry.mask.disable.title': 'Disable masking rule "{name}"?',
  'pages.telemetry.mask.disable.description':
    'Once disabled, content this rule used to mask is shown as is in search results.',
  'pages.telemetry.mask.delete.title': 'Delete masking rule "{name}"?',
  'pages.telemetry.mask.delete.description':
    'This cannot be undone; content this rule used to mask is shown as is in search results.',
  'pages.telemetry.mask.form.pattern.tooltip':
    'Go RE2 syntax: no lookarounds or backreferences, up to 512 characters, and it must not match the empty string. Matched fragments are handled according to the replacement mode.',
  'pages.telemetry.mask.form.keepHead': 'Leading characters to keep',
  'pages.telemetry.mask.form.keepTail': 'Trailing characters to keep',
  'pages.telemetry.mask.form.datasources.rule':
    'Select up to {max} datasources',
  'pages.telemetry.mask.form.fields.tooltip':
    'Apply only to these fields: message means the log message; for the others enter the field or attribute key. Leave empty for the message and the values of all fields.',
  'pages.telemetry.mask.form.fields.rule':
    'Up to {max}, each a valid field name',
  'pages.telemetry.mask.preview.title': 'Sample preview',
  'pages.telemetry.mask.preview.placeholder':
    'Paste some sample text to see it masked with the regex and replacement mode above (nothing is saved)',
  'pages.telemetry.mask.preview.run': 'Preview',
  'pages.telemetry.mask.preview.matches': 'Matches: {count}',

  // Instrumentation
  'pages.telemetry.collect.title': 'Generate manifests',
  'pages.telemetry.collect.notes.title': 'Before you start',
  'pages.telemetry.collect.note.restart_required':
    'Auto-instrumentation only applies to newly created pods: after adding the annotation, do a rolling restart of the workload.',
  'pages.telemetry.collect.note.overhead':
    'Collection adds CPU, memory and startup time; the higher the sampling ratio, the higher the overhead.',
  'pages.telemetry.collect.note.verify_non_prod':
    'Verify in a non-production environment first and tell the developers involved in advance before rolling out to production.',
  'pages.telemetry.collect.note.notify_developers':
    'Instrumentation changes how the application starts; tell the developers involved in advance.',
  'pages.telemetry.collect.note.operator_required':
    'The OpenTelemetry Operator must be installed in the cluster first.',
  'pages.telemetry.collect.note.cert_manager_required':
    'The OpenTelemetry Operator depends on cert-manager, which must be installed first.',
  'pages.telemetry.collect.note.privileged':
    'eBPF collection needs privileged containers and the host PID namespace; make sure the security policy of the cluster allows it.',
  'pages.telemetry.collect.note.kernel_version':
    'eBPF collection has node kernel version requirements; first check that the node kernels meet the requirements of Beyla.',
  'pages.telemetry.collect.note.sampling':
    'The sampling ratio decides how many traces are kept; at a low ratio, intermittent problems may not be captured.',
  'pages.telemetry.collect.note.logs_disabled':
    'No log endpoint was entered, so the manifests do not include log collection.',
  'pages.telemetry.collect.form.mode': 'Instrumentation method',
  'pages.telemetry.collect.mode.otel_operator.desc':
    'The OpenTelemetry Operator injects language agents into pods automatically, with no code changes; supports Java, Python, Node.js and .NET. Gives the most complete data and requires restarting the workloads.',
  'pages.telemetry.collect.mode.ebpf.desc':
    'Deploys Grafana Beyla as a DaemonSet to observe HTTP / gRPC calls at the kernel level, with no application changes and no restarts, for any language. Only inbound and outbound calls are captured; there are no spans from inside the application.',
  'pages.telemetry.collect.form.namespace': 'Install namespace',
  'pages.telemetry.collect.form.namespace.tooltip':
    'The namespace in the cluster where the collection components are installed.',
  'pages.telemetry.collect.form.namespace.rule':
    'Must be a valid namespace name: lowercase letters, digits and -, starting and ending with a letter or digit, up to 63 characters',
  'pages.telemetry.collect.form.clusterName': 'Cluster name',
  'pages.telemetry.collect.form.clusterName.tooltip':
    'Written to the k8s.cluster.name attribute of the collected data; it must match the cluster name used in access scope and link rules.',
  'pages.telemetry.collect.form.clusterName.rule':
    'Only letters, digits and - _ . are allowed, starting and ending with a letter or digit, up to 63 characters',
  'pages.telemetry.collect.form.tracesEndpoint': 'Trace endpoint',
  'pages.telemetry.collect.form.endpoint.tooltip':
    'OTLP endpoint of the backend: a full URL for HTTP, host:port for gRPC.',
  'pages.telemetry.collect.form.endpoint.rule':
    'The endpoint cannot contain whitespace',
  'pages.telemetry.collect.form.logsEndpoint': 'Log endpoint',
  'pages.telemetry.collect.form.logsEndpoint.tooltip':
    'OTLP endpoint for logs; leave empty to skip log collection.',
  'pages.telemetry.collect.form.metricsRemoteWrite': 'Metrics Remote Write URL',
  'pages.telemetry.collect.form.metricsRemoteWrite.tooltip':
    'When set, request rate, error rate and duration metrics are generated from traces and written to this Prometheus Remote Write URL; leave empty to skip them.',
  'pages.telemetry.collect.form.metricsRemoteWrite.rule':
    'Must start with http:// or https:// and contain no whitespace',
  'pages.telemetry.collect.form.samplingRatio': 'Sampling ratio',
  'pages.telemetry.collect.form.samplingRatio.tooltip':
    '0 to 1, default 0.1 (keeps one trace in ten).',
  'pages.telemetry.collect.form.languages': 'Languages to auto-instrument',
  'pages.telemetry.collect.form.languages.tooltip':
    'An injection annotation is generated for each selected language; add it to the pod template of the corresponding workloads.',
  'pages.telemetry.collect.language.java': 'Java',
  'pages.telemetry.collect.language.python': 'Python',
  'pages.telemetry.collect.language.nodejs': 'Node.js',
  'pages.telemetry.collect.language.dotnet': '.NET',
  'pages.telemetry.collect.form.resources':
    'Resources for the collection components',
  'pages.telemetry.collect.form.resources.default': 'Default',
  'pages.telemetry.collect.form.cpuRequest': 'CPU request',
  'pages.telemetry.collect.form.cpuLimit': 'CPU limit',
  'pages.telemetry.collect.form.memoryRequest': 'Memory request',
  'pages.telemetry.collect.form.memoryLimit': 'Memory limit',
  'pages.telemetry.collect.form.cpu.rule': 'e.g. 100m or 0.5',
  'pages.telemetry.collect.form.memory.rule': 'e.g. 128Mi or 1Gi',
  'pages.telemetry.collect.render': 'Generate',
  'pages.telemetry.collect.result': 'Generated manifests',
  'pages.telemetry.collect.result.empty': 'No files were generated',
  'pages.telemetry.collect.download': 'Download',
  'pages.telemetry.collect.fileKind.helm_values': 'Helm values',
  'pages.telemetry.collect.fileKind.helm_values.hint':
    'Pass it with -f when installing the Helm Chart.',
  'pages.telemetry.collect.fileKind.manifest': 'Kubernetes manifest',
  'pages.telemetry.collect.fileKind.manifest.hint':
    'Apply it to the cluster with kubectl apply -f.',
  'pages.telemetry.collect.fileKind.annotation': 'Injection annotation',
  'pages.telemetry.collect.fileKind.annotation.hint':
    'Add it to the annotations of the pod template of the workload, then do a rolling restart.',
  'pages.telemetry.collect.fileKind.command': 'Commands',
  'pages.telemetry.collect.fileKind.command.hint':
    'Run them in order in a terminal that can reach the cluster.',
  'pages.telemetry.collect.coverage.title': 'Coverage',
  'pages.telemetry.collect.coverage.logDatasource': 'Select a log datasource',
  'pages.telemetry.collect.coverage.traceDatasource':
    'Select a trace datasource',
  'pages.telemetry.collect.coverage.range': 'Last {hours} h',
  'pages.telemetry.collect.coverage.refresh': 'Refresh',
  'pages.telemetry.collect.coverage.pick':
    'Select a log datasource and / or a trace datasource to see which services have logs and which have traces',
  'pages.telemetry.collect.coverage.summary':
    'Services: {total}; without logs: {noLogs}; without traces: {noTraces}. Only services within your data scope are counted.',
  'pages.telemetry.collect.coverage.truncated':
    'More than 500 services; only the first 500 are shown',
  'pages.telemetry.collect.coverage.service': 'Service',
  'pages.telemetry.collect.coverage.logs': 'Logs',
  'pages.telemetry.collect.coverage.traces': 'Traces',
  'pages.telemetry.collect.coverage.has': 'Yes',
  'pages.telemetry.collect.coverage.none': 'No',

  ...telemetryLog,
  ...telemetryTrace,
};
