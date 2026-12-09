/** System status page and the forced initial-password change hint */
export default {
  'app.passwordChangeRequired':
    'This account still uses the initial password. Change it before using anything else.',
  'enum.system.status.component.core': 'Platform service (core)',
  'enum.system.status.component.database': 'Database',
  'enum.system.status.component.event_bus': 'Event bus',
  'enum.system.status.component.notify': 'Notification pipeline',
  'enum.system.status.component.cmdb': 'Resource sync plane',
  'enum.system.status.component.monitor': 'Alert evaluation engine',
  'enum.system.status.component.job': 'Job engine',
  'enum.system.status.component.job_runner': 'Job runners',
  'enum.system.status.component.k8s': 'Kubernetes plane',
  'enum.system.status.component.cicd': 'CI/CD engine',
  'enum.system.status.component.cicd_runner': 'CI/CD runners',
  'enum.system.status.component.ai': 'AI plane',
  'enum.system.status.componentState.ok': 'Available',
  'enum.system.status.componentState.down': 'Down',
  'enum.system.status.componentState.not_configured': 'Not configured',
  'enum.system.status.componentState.unknown': 'Unknown',
  'enum.system.status.feature.llm':
    'Chat model (assistant, AI summaries, agents)',
  'enum.system.status.feature.knowledge_embedding':
    'Knowledge base vector search',
  'enum.system.status.feature.knowledge_rerank': 'Knowledge base reranking',
  'enum.system.status.featureState.enabled': 'Enabled',
  'enum.system.status.featureState.disabled': 'Disabled',
  'enum.system.status.featureState.unknown': 'Unknown',
  'enum.system.status.reason.unreachable': 'Unreachable',
  'enum.system.status.reason.disconnected': 'Disconnected',
  'enum.system.status.reason.no_live_instance': 'No live instance',
  'enum.system.status.reason.no_worker_instance':
    'No instance runs background tasks (worker role); schedules and notifications will not advance',
  'enum.system.status.reason.no_runner_registered': 'No runner registered yet',
  'enum.system.status.reason.internal_key_missing':
    'Internal key is not configured',
  'enum.system.status.reason.addr_or_key_missing':
    'Service address or key is not configured',
  'enum.system.status.reason.url_missing': 'Connection URL is not configured',
  'enum.system.status.reason.probe_failed': 'Probe failed or timed out',
  'enum.system.status.reason.ai_not_configured': 'AI plane is not configured',
  'enum.system.status.reason.ai_unreachable': 'AI plane is unreachable',
  'enum.system.status.reason.model_not_configured': 'Model is not configured',
  'enum.system.status.reason.api_key_missing':
    'Model API key is not configured',
  'enum.system.status.reason.pgvector_missing':
    'The pgvector extension is not installed in the database',
  'enum.system.status.reason.not_configured': 'Not configured',
  'enum.system.status.schema.ok': 'Up to date',
  'enum.system.status.schema.behind': 'Migrations pending',
  'enum.system.status.schema.dirty': 'Migration failed midway',
  'enum.system.status.schema.ahead': 'Database is newer than the program',
  'enum.system.status.schema.unknown': 'Unknown',
  'pages.system.status.refresh': 'Refresh',
  'pages.system.status.loadedAt': 'Updated at {time}',
  'pages.system.status.loadFailed': 'Failed to load system status',
  'pages.system.status.retry': 'Retry',
  'pages.system.status.schema.title': 'Versions',
  'pages.system.status.schema.dbVersion': 'Database schema',
  'pages.system.status.schema.binaryVersion': 'Schema built into the program',
  'pages.system.status.schema.pending': 'Pending migrations',
  'pages.system.status.schema.hint.behind':
    'The database schema is behind the program and some features may fail. Run make migrate in the backend directory to upgrade.',
  'pages.system.status.schema.hint.dirty':
    'The last migration failed midway and the schema may be incomplete. Check the migration output, fix the problem, then run make migrate again.',
  'pages.system.status.schema.hint.ahead':
    'The database schema is newer than this program, usually after a rollback. Upgrade the program to a version that matches the database.',
  'pages.system.status.schema.hint.unknown':
    'The schema version could not be read. Refresh later to try again.',
  'pages.system.status.components.title': 'Dependencies and planes',
  'pages.system.status.features.title': 'Optional features',
  'pages.system.status.column.component': 'Component',
  'pages.system.status.column.feature': 'Feature',
  'pages.system.status.column.state': 'State',
  'pages.system.status.column.version': 'Version',
  'pages.system.status.column.instances': 'Live instances',
  'pages.system.status.column.reason': 'Details',
};
