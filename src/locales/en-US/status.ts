/** System status page, getting-started checklist and the forced initial-password change hint */
export default {
  'app.passwordChangeRequired':
    'This account still uses the initial password. Change it before using anything else.',
  'enum.system.status.component.database': 'Database',
  'enum.system.status.component.event_bus': 'Event bus',
  'enum.system.status.component.notify': 'Notification pipeline',
  'enum.system.status.component.cmdb': 'Resource sync plane',
  'enum.system.status.component.monitor': 'Alert evaluation engine',
  'enum.system.status.component.job': 'Job engine',
  'enum.system.status.component.k8s': 'Kubernetes plane',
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
  'enum.system.status.reason.internal_key_missing':
    'Internal key is not configured',
  'enum.system.status.reason.addr_or_key_missing':
    'Service address or key is not configured',
  'enum.system.status.reason.url_missing': 'Connection URL is not configured',
  'enum.system.status.reason.no_probe': 'No probe available',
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
  'pages.system.status.schema.title': 'Database schema version',
  'pages.system.status.schema.dbVersion': 'Database version',
  'pages.system.status.schema.binaryVersion': 'Program version',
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
  'pages.system.status.column.reason': 'Details',
  'pages.system.status.onboarding.title': 'Getting started',
  'pages.system.status.onboarding.progress': '{done} of {total} done',
  'pages.system.status.onboarding.viewStatus': 'View system status',
  'pages.system.status.onboarding.state.done': 'Done',
  'pages.system.status.onboarding.state.todo': 'To do',
  'pages.system.status.onboarding.state.unknown': 'Unknown',
  'pages.system.status.onboarding.go': 'Go',
  'pages.system.status.onboarding.view': 'View',
  'pages.system.status.onboarding.item.admin_password_changed':
    'Change the administrator initial password',
  'pages.system.status.onboarding.item.users_created':
    'Create users other than the administrator',
  'pages.system.status.onboarding.item.dept_created': 'Create a department',
  'pages.system.status.onboarding.item.notify_channel_enabled':
    'Enable a notification channel',
  'pages.system.status.onboarding.item.notify_delivered':
    'Deliver a notification (use test send on the channel page)',
  'pages.system.status.onboarding.item.monitor_datasource_added':
    'Add a monitoring data source',
  'pages.system.status.onboarding.item.k8s_cluster_added':
    'Add a Kubernetes cluster',
  'pages.system.status.onboarding.item.cmdb_populated':
    'Add a resource sync source or resources',
  'pages.system.status.onboarding.item.oncall_schedule_created':
    'Create an on-call schedule',
};
