/** CMDB: menu / element permissions / models / resources / relations / history */
export default {
  'menu.cmdb': 'CMDB',
  'menu.cmdb.search': 'Search',
  'menu.cmdb.ci': 'Instances',
  'menu.cmdb.ci-detail': 'Resource Detail',
  'menu.cmdb.model': 'Models',
  'permission.cmdb.model.create': 'Create model',
  'permission.cmdb.model.edit': 'Edit model',
  'permission.cmdb.model.delete': 'Delete model',
  'permission.cmdb.model.field': 'Manage fields',
  'permission.cmdb.model.relation_type': 'Manage relation types',
  'permission.cmdb.ci.create': 'Create resource',
  'permission.cmdb.ci.edit': 'Edit resource',
  'permission.cmdb.ci.transition': 'Change resource status',
  'permission.cmdb.ci.delete': 'Delete resource',
  'permission.cmdb.ci.purge': 'Permanently delete resource',
  'permission.cmdb.ci.link': 'Manage relations',

  'enum.cmdb.category.compute': 'Compute',
  'enum.cmdb.category.network': 'Network',
  'enum.cmdb.category.storage': 'Storage',
  'enum.cmdb.category.cloud': 'Cloud',
  'enum.cmdb.category.component': 'Component',
  'enum.cmdb.category.other': 'Other',
  'enum.cmdb.modelStatus.1': 'Enabled',
  'enum.cmdb.modelStatus.2': 'Disabled',
  'enum.cmdb.fieldOwner.manual': 'Manual',
  'enum.cmdb.fieldOwner.sync': 'Sync (read-only)',
  'enum.cmdb.fieldOwner.both': 'Sync (overridable)',
  'enum.cmdb.fieldType.multi_enum': 'Multi-select',
  'enum.cmdb.cardinality.one_to_one': 'One to one',
  'enum.cmdb.cardinality.one_to_many': 'One to many',
  'enum.cmdb.cardinality.many_to_many': 'Many to many',
  'enum.cmdb.onDelete.restrict': 'Block retire',
  'enum.cmdb.onDelete.cascade_retire': 'Cascade retire',
  'enum.cmdb.ciStatus.planning': 'Planning',
  'enum.cmdb.ciStatus.active': 'Active',
  'enum.cmdb.ciStatus.maintenance': 'Maintenance',
  'enum.cmdb.ciStatus.retired': 'Retired',
  'enum.cmdb.action.create': 'Create',
  'enum.cmdb.action.update': 'Update',
  'enum.cmdb.action.transition': 'Status change',
  'enum.cmdb.action.delete': 'Delete',
  'enum.cmdb.action.restore': 'Restore',
  'enum.cmdb.action.purge': 'Permanent delete',
  'enum.cmdb.action.link': 'Link',
  'enum.cmdb.action.unlink': 'Unlink',
  'enum.cmdb.schemaTarget.group': 'Group',
  'enum.cmdb.schemaTarget.model': 'Model',
  'enum.cmdb.schemaTarget.field': 'Field',
  'enum.cmdb.schemaTarget.relation_type': 'Relation Type',
  'enum.cmdb.schemaTarget.unique_rule': 'Unique Rule',

  'pages.cmdb.model.tab.models': 'Models',
  'pages.cmdb.model.tab.relationTypes': 'Relation types',
  'pages.cmdb.model.create.title': 'New model',
  'pages.cmdb.model.edit.title': 'Edit model: {name}',
  'pages.cmdb.model.search.placeholder': 'Code / name',
  'pages.cmdb.model.column.code': 'Model code',
  'pages.cmdb.model.column.name': 'Model name',
  'pages.cmdb.model.column.category': 'Category',
  'pages.cmdb.model.column.ciCount': 'Resources',
  'pages.cmdb.model.column.description': 'Description',
  'pages.cmdb.model.column.icon': 'Icon',
  'pages.cmdb.model.form.code.placeholder':
    'Lowercase letter first, letters/digits/underscore, 2-64 chars',
  'pages.cmdb.model.form.code.pattern':
    'Start with a lowercase letter; lowercase letters, digits, underscore; 2-64 chars',
  'pages.cmdb.model.form.icon.placeholder': 'antd icon name, e.g. hdd, cloud',
  'pages.cmdb.model.tag.builtin': 'Built-in',
  'pages.cmdb.model.tag.custom': 'Custom',
  'pages.cmdb.model.action.fields': 'Fields',
  'pages.cmdb.model.action.disable': 'Disable',
  'pages.cmdb.model.action.enable': 'Enable',
  'pages.cmdb.model.delete.title': 'Delete model',
  'pages.cmdb.model.disableConfirm.title': 'Disable model',
  'pages.cmdb.model.disableConfirm.description':
    'Instances of this type cannot be created while it is disabled. Disable it?',
  'pages.cmdb.model.delete.description':
    'Models with resources or referenced by relation types cannot be deleted. Delete?',

  'pages.cmdb.field.drawer.title': 'Fields: {name}',
  'pages.cmdb.field.create.title': 'New field',
  'pages.cmdb.field.edit.title': 'Edit field: {name}',
  'pages.cmdb.field.column.unique': 'Unique',
  'pages.cmdb.field.column.owner': 'Owner',
  'pages.cmdb.field.column.listVisible': 'In list',
  'pages.cmdb.field.column.sort': 'Sort',
  'pages.cmdb.field.column.rule': 'Rule',
  'pages.cmdb.field.form.code.pattern':
    'Start with a lowercase letter; lowercase letters, digits, underscore; 1-64 chars',
  'pages.cmdb.field.form.group': 'Field group',
  'pages.cmdb.field.form.multiple': 'Allow multiple',
  'pages.cmdb.field.form.multiple.tooltip':
    'Several options can be selected at once; the field is saved as the multi-select type and cannot be changed afterwards',
  'pages.cmdb.field.form.defaultValue': 'Default value',
  'pages.cmdb.field.form.defaultValue.tooltip':
    'Used when a new resource is created without this field; it applies to new resources only and never changes existing ones',
  'pages.cmdb.field.form.defaultValue.notInOptions':
    'The default value must be one of the option values',
  'pages.cmdb.field.tag.deprecated': 'Deprecated',
  'pages.cmdb.field.deprecate.title': 'Deprecate field',
  'pages.cmdb.field.deprecate.description':
    'The field is hidden and no longer validated; existing data is kept. Deprecate?',
  'pages.cmdb.field.deprecate.action': 'Deprecate',

  'pages.cmdb.relationType.create.title': 'New relation type',
  'pages.cmdb.relationType.edit.title': 'Edit relation type: {name}',
  'pages.cmdb.relationType.column.code': 'Code',
  'pages.cmdb.relationType.column.name': 'Name',
  'pages.cmdb.relationType.column.forwardName': 'Forward name',
  'pages.cmdb.relationType.column.backwardName': 'Backward name',
  'pages.cmdb.relationType.column.srcModel': 'Source model',
  'pages.cmdb.relationType.column.dstModel': 'Target model',
  'pages.cmdb.relationType.column.cardinality': 'Cardinality',
  'pages.cmdb.relationType.column.onDelete': 'On retire',
  'pages.cmdb.relationType.column.relationCount': 'Relations',
  'pages.cmdb.relationType.form.forwardName.tooltip':
    'Panel title on the source resource, e.g. "Installed components"',
  'pages.cmdb.relationType.form.backwardName.tooltip':
    'Panel title on the target resource, e.g. "Installed in"',
  'pages.cmdb.relationType.form.anyModel': 'Any model',
  'pages.cmdb.relationType.form.cardinality.tooltip':
    'One to many: a source links many targets; each target belongs to one source',
  'pages.cmdb.relationType.delete.title': 'Delete relation type',
  'pages.cmdb.relationType.delete.description':
    'Relation types with existing relations cannot be deleted. Delete?',

  'pages.cmdb.ci.models.title': 'Models',
  'pages.cmdb.ci.models.empty': 'Create a model first',
  'pages.cmdb.ci.create.title': 'New {model}',
  'pages.cmdb.ci.preview.title': 'Form preview · {model}',
  'pages.cmdb.ci.preview.validate': 'Validate',
  'pages.cmdb.ci.preview.close': 'Close',
  'pages.cmdb.ci.preview.passed':
    'Validation passed. Nothing is saved in preview',
  'pages.cmdb.ci.preview.hint':
    'The form for creating a {model}. Try it and validate; nothing is saved, and owner and reference fields have no options.',
  'pages.cmdb.ci.edit.title': 'Edit resource: {name}',
  'pages.cmdb.ci.search.placeholder': 'Name / external ID',
  'pages.cmdb.ci.column.name': 'Name',
  'pages.cmdb.ci.column.model': 'Model',
  'pages.cmdb.ci.column.env': 'Environment',
  'pages.cmdb.ci.column.owner': 'Owner',
  'pages.cmdb.ci.column.tags': 'Tags',
  'pages.cmdb.ci.column.source': 'Source',
  'pages.cmdb.ci.column.externalId': 'External ID',
  'pages.cmdb.ci.column.version': 'Version',
  'pages.cmdb.ci.form.tags.placeholder': 'Type and press Enter to add a tag',
  'pages.cmdb.ci.form.attrs': 'Attributes',
  'pages.cmdb.ci.form.ref.placeholder': 'Type a name to search',
  'pages.cmdb.ci.delete.title': 'Delete resource',
  'pages.cmdb.ci.delete.description':
    'Resources that still have relations cannot be deleted; unlink them first. Deleted resources go to the recycle bin. Delete?',
  'pages.cmdb.ci.stale': 'Stale',
  'pages.cmdb.ci.conflict':
    'The resource was modified by someone else. Refresh and retry.',

  'pages.cmdb.detail.tab.relations': 'Relations',
  'pages.cmdb.detail.tab.history': 'History',
  'pages.cmdb.detail.section.basic': 'Basic',
  'pages.cmdb.detail.section.attrs': 'Attributes',
  'pages.cmdb.detail.transition': 'Change status',
  'pages.cmdb.detail.transition.confirm':
    'Change status to "{status}"? Retiring cascades per relation policy.',
  'pages.cmdb.detail.relation.link': 'Link existing',
  'pages.cmdb.detail.relation.createAndLink': 'Create and link',
  'pages.cmdb.detail.relation.unlink': 'Unlink',
  'pages.cmdb.detail.relation.unlink.title': 'Unlink "{name}"',
  'pages.cmdb.detail.relation.unlink.confirm':
    'Only the relation is removed; the resource is kept. Unlink?',
  'pages.cmdb.detail.relation.move': 'Move',
  'pages.cmdb.detail.relation.move.title': 'Move relation: {name}',
  'pages.cmdb.detail.relation.move.target': 'Move to',
  'pages.cmdb.detail.relation.link.title': 'Link existing resources: {panel}',
  'pages.cmdb.detail.relation.link.model': 'Model',
  'pages.cmdb.detail.relation.link.targets': 'Target resources',
  'pages.cmdb.detail.relation.link.targets.placeholder':
    'Type a name to search; multiple allowed',
  'pages.cmdb.detail.relation.linked': '{count} linked',
  'pages.cmdb.detail.relation.empty': 'No related resources',
  'pages.cmdb.detail.relation.targetModel': 'Target model',
  'pages.cmdb.detail.history.column.action': 'Action',
  'pages.cmdb.detail.history.column.operator': 'Operator',
  'pages.cmdb.detail.history.column.source': 'Source',
  'pages.cmdb.detail.history.column.diff': 'Changes',
  'pages.cmdb.detail.history.column.time': 'Time',
  'pages.cmdb.detail.notFound': 'Resource not found or deleted',
  'pages.cmdb.detail.loadFailed': 'Failed to load. Please retry.',
  'pages.cmdb.detail.retry': 'Retry',

  'permission.cmdb.ci.import': 'Import resources',
  'permission.cmdb.ci.export': 'Export resources',
  'pages.cmdb.import.title': 'Import {model}',
  'pages.cmdb.import.action': 'Import',
  'pages.cmdb.export.action': 'Export',
  'pages.cmdb.import.upload': 'Choose a CSV / JSON file',
  'pages.cmdb.import.hint':
    'CSV with a header row (name required; relation columns rel:<type>:<direction>[:<target model>] hold target names, semicolon-separated; for a name that itself contains a semicolon use a rel1: column, one name per cell) or a JSON file in export format; preview with a dry run before importing.',
  'pages.cmdb.import.parseError': 'Row {row} could not be parsed: {message}',
  'pages.cmdb.import.empty': 'The file has no data rows',
  'pages.cmdb.import.preview':
    'Dry run: {created} to create, {updated} to update, {skipped} unchanged, {failed} errors',
  'pages.cmdb.import.result':
    'Imported: {created} created, {updated} updated, {skipped} unchanged, {failed} failed',
  'pages.cmdb.import.relationFailed':
    '; {n} rows were saved but their relations failed',
  'pages.cmdb.import.confirm': 'Confirm import',
  'pages.cmdb.import.column.row': 'Row',
  'pages.cmdb.import.column.name': 'Name',
  'pages.cmdb.import.column.action': 'Action',
  'pages.cmdb.import.column.message': 'Message',
  'enum.cmdb.importAction.create': 'Create',
  'enum.cmdb.importAction.update': 'Update',
  'enum.cmdb.importAction.skip': 'Unchanged',
  'enum.cmdb.importAction.error': 'Error',

  'permission.cmdb.model.view': 'Configure detail layout',
  'permission.cmdb.model.scope': 'Configure data scope',
  'permission.cmdb.model.export': 'Export model definitions',
  'permission.cmdb.model.import': 'Import model definitions',
  'pages.cmdb.model.action.view': 'Layout',
  'pages.cmdb.model.tab.scopes': 'Data scope',
  'pages.cmdb.model.tab.envs': 'Environments',
  'pages.cmdb.env.create.title': 'Add environment',
  'pages.cmdb.env.edit.title': 'Edit environment: {code}',
  'pages.cmdb.env.column.code': 'Code',
  'pages.cmdb.env.column.name': 'Name',
  'pages.cmdb.env.column.sort': 'Order',
  'pages.cmdb.env.column.usage': 'Usage',
  'pages.cmdb.env.usage':
    '{cis} resources · {sources} sources · {clusters} clusters',
  'pages.cmdb.env.form.code.hint':
    'Value of the "environment" field on resources, sync sources and clusters; matched verbatim and case-sensitively, immutable after creation',
  'pages.cmdb.env.form.code.pattern': 'Must not contain whitespace',
  'pages.cmdb.env.form.sort.hint':
    'Options are listed in ascending order; default 500',
  'pages.cmdb.env.delete.confirm': 'Delete environment {code}?',
  'pages.cmdb.env.delete.inUse':
    'Still used by resources, sync sources or clusters; cannot be deleted',
  'pages.cmdb.env.notice.loose':
    'Environments defined here are offered as options for the "environment" field of resources, sync sources and clusters; free input is currently allowed. Enable cmdb.env_strict in the core config to allow dictionary values only.',
  'pages.cmdb.env.notice.strict':
    'Strict mode is on (cmdb.env_strict): resources and sync sources can only use enabled environments listed here; clusters are not restricted.',
  'pages.cmdb.env.input.hint':
    'Options come from the "Environments" tab in model management; free input is also accepted',
  'pages.cmdb.env.input.strict':
    'Strict mode: only enabled environments from the dictionary',
  'pages.cmdb.env.input.placeholder': 'Select or type an environment',
  'pages.cmdb.view.drawer.title': 'Detail layout: {name}',
  'pages.cmdb.view.default':
    'Default layout in use (all fields in one group, one panel per applicable relation).',
  'pages.cmdb.view.section.attrs': 'Attribute group',
  'pages.cmdb.view.section.relation': 'Relation panel',
  'pages.cmdb.view.section.title': 'Title',
  'pages.cmdb.view.section.fields': 'Fields',
  'pages.cmdb.view.section.relation.type': 'Relation (direction)',
  'pages.cmdb.view.section.columns': 'Columns',
  'pages.cmdb.view.section.columns.placeholder':
    'Leave empty to use the target model list fields',
  'pages.cmdb.view.section.collapsed': 'Collapsed by default',
  'pages.cmdb.view.add.attrs': 'Add attribute group',
  'pages.cmdb.view.add.relation': 'Add relation panel',
  'pages.cmdb.view.attrs.hint':
    'Shown on the resource Attributes tab and in the create / edit form',
  'pages.cmdb.view.relation.hint': 'Shown on the resource Relations tab',
  'pages.cmdb.view.attrs.empty':
    'With no attribute groups, all fields are shown as one group',
  'pages.cmdb.view.relation.empty':
    'With no relation panels, resource details show no relations',
  'pages.cmdb.view.reset': 'Reset to default',
  'pages.cmdb.view.empty': 'Keep at least one section',
  'pages.cmdb.scope.column.role': 'Role',
  'pages.cmdb.scope.column.models': 'Visible models',
  'pages.cmdb.scope.column.envs': 'Visible environments',
  'pages.cmdb.scope.unlimited': 'Unlimited',
  'pages.cmdb.scope.unset': 'Not configured (sees nothing)',
  'pages.cmdb.scope.revoke': 'Revoke scope',
  'pages.cmdb.scope.revoke.confirm':
    'Users who only have this role will no longer see any resource. Continue?',
  'pages.cmdb.scope.revoked': 'Revoked',
  'pages.cmdb.scope.edit.title': 'Data scope: {name}',
  'pages.cmdb.scope.form.models': 'Visible models',
  'pages.cmdb.scope.form.models.hint':
    'Empty = unlimited; users of this role only see and manage the selected models',
  'pages.cmdb.scope.form.envs': 'Visible environments',
  'pages.cmdb.scope.form.envs.hint':
    'Empty = unlimited; type and press Enter, e.g. prod, test',
  'pages.cmdb.scope.notice':
    "Data scope is a second gate beyond API permissions: a resource is visible only when it falls within the model × environment scope of one of the user's enabled roles; a role without a scope grants nothing; super admins are always unlimited.",

  'menu.cmdb.sync': 'Sync',
  'permission.cmdb.sync.create': 'Create sync source',
  'permission.cmdb.sync.edit': 'Edit sync source',
  'permission.cmdb.sync.delete': 'Delete sync source',
  'permission.cmdb.sync.trigger': 'Trigger sync',
  'enum.cmdb.provider.aliyun': 'Alibaba Cloud',
  'enum.cmdb.provider.vmware': 'VMware vCenter',
  'enum.cmdb.runStatus.never': 'Never run',
  'enum.cmdb.runStatus.running': 'Running',
  'enum.cmdb.runStatus.succeeded': 'Succeeded',
  'enum.cmdb.runStatus.failed': 'Failed',
  'pages.cmdb.sync.search.placeholder': 'Search by name',
  'pages.cmdb.sync.column.name': 'Source',
  'pages.cmdb.sync.column.provider': 'Provider',
  'pages.cmdb.sync.column.target': 'Target',
  'pages.cmdb.sync.column.schedule': 'Interval / grace',
  'pages.cmdb.sync.column.lastStatus': 'Last status',
  'pages.cmdb.sync.column.lastRunTime': 'Last run',
  'pages.cmdb.sync.column.nextRunTime': 'Next run',
  'pages.cmdb.sync.schedule': 'Every {interval} min / grace {grace} h',
  'pages.cmdb.sync.disabled': 'Disabled',
  'pages.cmdb.sync.activeTask': 'A task is queued or running',
  'pages.cmdb.sync.action.runs': 'Runs',
  'pages.cmdb.sync.action.trigger': 'Sync now',
  'pages.cmdb.sync.triggered': 'Queued for sync',
  'pages.cmdb.sync.create.title': 'New sync source',
  'pages.cmdb.sync.edit.title': 'Edit sync source: {name}',
  'pages.cmdb.sync.delete.title': 'Delete sync source',
  'pages.cmdb.sync.delete.description':
    'Syncing stops; existing resources are kept and become stale after several consecutive missed sync intervals (3 by default). Delete?',
  'pages.cmdb.sync.form.regionId': 'Region',
  'pages.cmdb.sync.form.regions.tooltip':
    'Pick or type one or more regions. Regions are collected one after another; if any region fails the whole run fails and nothing is changed. When a region returns nothing while the platform still holds its resources, the run does not mark resources as gone. Remove a region here to confirm it is no longer collected',
  'pages.cmdb.sync.form.regions.rule':
    'A region may only contain lowercase letters, digits and hyphens, e.g. cn-hangzhou, up to 64 characters',
  'pages.cmdb.sync.form.resources': 'Resources',
  'pages.cmdb.sync.form.resources.tooltip':
    'Pick by platform resource type; the vendor product is shown in brackets. Each type needs read-only access to that product: if any type fails to collect, the whole run fails and nothing is changed. After a type is unticked, resources already collected for it stay as they are; they are no longer updated and are not marked as gone',
  'pages.cmdb.sync.resource.cloud_host': 'Cloud hosts',
  'pages.cmdb.sync.resource.cloud_database': 'Cloud databases',
  'pages.cmdb.sync.resource.cloud_disk': 'Cloud disks',
  'pages.cmdb.sync.resource.cloud_vpc': 'VPCs',
  'pages.cmdb.sync.resource.cloud_subnet': 'Subnets',
  'pages.cmdb.sync.resource.cloud_eip': 'Elastic IPs',
  'pages.cmdb.sync.resource.cloud_security_group': 'Security groups',
  'pages.cmdb.sync.resource.separator': ', ',
  'pages.cmdb.sync.form.endpoint': 'Endpoint',
  'pages.cmdb.sync.form.endpoint.tooltip':
    'Leave empty for the vendor public endpoints (one per product and region); set a full URL for private or proxied access and requests for every region and resource type are sent there',
  'pages.cmdb.sync.form.accessKeySecret': 'AccessKey Secret',
  'pages.cmdb.sync.form.vcenterUrl': 'vCenter URL',
  'pages.cmdb.sync.form.username': 'Username',
  'pages.cmdb.sync.form.password': 'Password',
  'pages.cmdb.sync.form.insecure': 'Skip TLS verification',
  'pages.cmdb.sync.form.insecure.tooltip':
    'Enable for self-signed certificates; use a trusted certificate in production',
  'pages.cmdb.sync.form.credential.editPlaceholder':
    'Leave empty to keep the current credential',
  'pages.cmdb.sync.form.env': 'Environment',
  'pages.cmdb.sync.form.env.tooltip':
    'Environment tag written to newly synced resources, e.g. prod / test',
  'pages.cmdb.sync.form.interval': 'Interval (minutes)',
  'pages.cmdb.sync.form.grace': 'Grace period (hours)',
  'pages.cmdb.sync.form.grace.tooltip':
    'Resources missing from the source are retired after the grace period; 0 = immediately',
  'pages.cmdb.sync.run.title': 'Runs: {name}',
  'pages.cmdb.sync.run.statusFilter': 'Filter by status',
  'pages.cmdb.sync.run.column.startTime': 'Started',
  'pages.cmdb.sync.run.column.counts': 'Reconciliation',
  'pages.cmdb.sync.run.column.error': 'Error',
  'pages.cmdb.sync.run.discovered': 'Discovered {n}',
  'pages.cmdb.sync.run.created': 'Created {n}',
  'pages.cmdb.sync.run.updated': 'Updated {n}',
  'pages.cmdb.sync.run.disappeared': 'Disappeared {n}',
  'pages.cmdb.sync.run.retired': 'Retired {n}',
  'pages.cmdb.sync.run.failed': 'Failed {n}',

  'pages.cmdb.detail.tab.topology': 'Topology',
  'pages.cmdb.topology.title': 'Resource topology',
  'pages.cmdb.topology.depth': 'Depth',
  'pages.cmdb.topology.flow.all': 'All',
  'pages.cmdb.topology.flow.upstream': 'Upstream',
  'pages.cmdb.topology.flow.downstream': 'Downstream',
  'pages.cmdb.export.withRelations': '{format} (with relations)',
  'pages.cmdb.topology.summary': '{nodes} nodes · {edges} relations',
  'pages.cmdb.topology.truncated':
    'Node limit reached; only part of the graph is shown. Reduce the depth or use the relation panels.',
  'pages.cmdb.topology.empty': 'No related resources',
  'pages.cmdb.topology.zoomIn': 'Zoom in',
  'pages.cmdb.topology.zoomOut': 'Zoom out',
  'pages.cmdb.topology.fit': 'Fit view',
  'pages.cmdb.topology.hint':
    'Scroll to zoom · drag to pan · hover for details · click to open',
  'pages.cmdb.topology.tooltip.model': 'Model',
  'pages.cmdb.topology.tooltip.status': 'Status',
  'pages.cmdb.topology.tooltip.env': 'Environment',
  'pages.cmdb.topology.tooltip.layer': 'Layer',
  'pages.cmdb.topology.tooltip.view': 'Click to open details',
  'pages.cmdb.modelGraph.summary': '{models} models · {relations} relations',
  'pages.cmdb.modelGraph.search.placeholder': 'Search models',
  'pages.cmdb.modelGraph.tooltip.code': 'Code',
  'pages.cmdb.modelGraph.tooltip.group': 'Group',
  'pages.cmdb.modelGraph.tooltip.instances': 'Instances',
  'pages.cmdb.modelGraph.tooltip.type': 'Type',
  'pages.cmdb.modelGraph.tooltip.disabled': 'Disabled',
  'pages.cmdb.modelGraph.tooltip.cardinality': 'Cardinality',
  'pages.cmdb.modelGraph.tooltip.view': 'Click to open model',
  'pages.cmdb.modelGraph.unlinked': 'Models without relations',
  'pages.cmdb.search.action': 'Global search',
  'pages.cmdb.search.title': 'Global search',
  'pages.cmdb.search.button': 'Search',
  'pages.cmdb.search.placeholder':
    'Name / IP / serial number / tag / external ID…',
  'pages.cmdb.search.hint':
    'Type a keyword to match name, external ID and tags across all models; keywords of 3 or more characters also match attribute values (sensitive fields excluded)',
  'pages.cmdb.search.result': '"{q}": {n} hits (up to 50)',
  'pages.cmdb.search.empty': 'No matching resources',
  'pages.cmdb.search.column.matched': 'Matched field',

  'permission.cmdb.sync.webhook': 'Manage webhook token',
  'enum.cmdb.provider.tencent': 'Tencent Cloud',
  'enum.cmdb.provider.aws': 'AWS',
  'enum.cmdb.provider.huawei': 'Huawei Cloud',
  'enum.cmdb.provider.baidu': 'Baidu AI Cloud',
  'enum.cmdb.provider.volcengine': 'Volcengine',
  'enum.cmdb.provider.ksyun': 'Kingsoft Cloud',
  'enum.cmdb.provider.ctyun': 'CTyun (China Telecom Cloud)',
  'enum.cmdb.provider.ecloud': 'ecloud (China Mobile Cloud)',
  'pages.cmdb.sync.form.regions.poolTooltip':
    'Enter resource pool IDs as regions; find them in the resource pool (region) list of the vendor console. Several may be given.',
  'pages.cmdb.sync.form.endpoint.singleRegion':
    'With a custom endpoint, Baidu AI Cloud supports a single region only',
  'pages.cmdb.sync.form.regions.cloudRule':
    'A region may contain only letters, digits and hyphens, up to 64 characters',
  'pages.cmdb.field.column.indexed': 'Indexed',
  'pages.cmdb.field.column.sensitive': 'Sensitive',
  'pages.cmdb.field.form.indexed.tooltip':
    'Create an expression index for this attribute to speed up equality filters (enable for hot filter fields)',
  'pages.cmdb.field.form.sensitive.tooltip':
    'Sensitive attributes are shown as ****** in lists, details, history and exports; leaving ****** untouched on edit keeps the stored value',
  'pages.cmdb.ci.filter.relation': 'Relation',
  'pages.cmdb.ci.filter.relation.placeholder': 'Choose a relation direction',
  'pages.cmdb.ci.filter.relMode': 'Condition',
  'pages.cmdb.ci.filter.relMode.any': 'Has relation',
  'pages.cmdb.ci.filter.relMode.none': 'No relation',
  'pages.cmdb.ci.filter.relMode.target': 'Linked to resource',
  'pages.cmdb.ci.filter.relTarget': 'Target resource',
  'pages.cmdb.ci.filter.relTarget.placeholder': 'Search by name',
  'pages.cmdb.ci.batchLink.action': 'Link to…',
  'pages.cmdb.ci.batchLink.title': 'Batch link ({n} selected)',
  'pages.cmdb.detail.transition.cascade':
    'The following related resources will be retired as well:',
  'pages.cmdb.detail.transition.cascade.more': ' and {n} more',
  'pages.cmdb.detail.source.manual': 'Manual',
  'pages.cmdb.detail.source.assistant': 'Assistant',
  'pages.cmdb.detail.source.sync': 'Sync · {name}',
  'pages.cmdb.detail.source.deleted': 'Source deleted',
  'pages.cmdb.detail.lastSyncedAt': 'Last synced',
  'pages.cmdb.sync.action.webhook': 'Webhook',
  'pages.cmdb.sync.webhook.title': 'Webhook trigger: {name}',
  'pages.cmdb.sync.webhook.hint':
    'Cloud events (EventBridge / monitoring / vCenter alarms) calling this data-plane path trigger an immediate sync; send the token in the header, at most once per 60 seconds per source.',
  'pages.cmdb.sync.webhook.path': 'Path',
  'enum.cmdb.provider.push': 'Push',
  'pages.cmdb.sync.form.pushModels': 'Accepted models',
  'enum.cmdb.provider.container': 'Container platform',
  'pages.cmdb.sync.form.containerClusters': 'Clusters',
  'pages.cmdb.sync.form.containerClusters.tooltip':
    'Only sync these clusters and their nodes; leave empty to sync every enabled cluster registered in container management',
  'pages.cmdb.sync.form.containerClusters.placeholder': 'All enabled clusters',
  'pages.cmdb.sync.form.container.hint':
    "Data comes from this platform's container management, so no credential is needed: every sync interval the cluster registry and each cluster's node list are written to the CMDB (container cluster / container node). A cluster disabled or deleted in container management is treated as disappeared together with its nodes.",
  'pages.cmdb.sync.target.container.all':
    'Container management: all enabled clusters',
  'pages.cmdb.sync.target.container.some':
    'Container management: {count} clusters',
  'pages.cmdb.sync.form.pushModels.tooltip':
    'Only resources of these models may appear in a pushed snapshot; a registered model with no resources in a push is treated as "none this time" and does not mark existing resources as disappeared',
  'pages.cmdb.sync.form.push.hint':
    'A push source has no credential: after saving, enable the token under "More › Webhook"; the external system POSTs a full snapshot to the push path, and every push triggers one sync. "Sync interval" is only used to decide when resources become stale (no push for several intervals in a row, 3 by default).',
  'pages.cmdb.sync.target.push': 'Push: {models}',
  'pages.cmdb.sync.nextRun.push': 'On push',
  'pages.cmdb.sync.webhook.hint.push':
    'An external system POSTs a snapshot (JSON, {"resources": [...]}, optionally "mode": "merge" for an incremental merge) to this path to trigger one sync; send the token in the header, at most one full snapshot per 10 seconds per source, up to 20000 resources per snapshot. See the help docs for the format.',
  'pages.cmdb.sync.webhook.pushPath': 'Push path',
  'pages.cmdb.sync.webhook.header': 'Token header',
  'pages.cmdb.sync.webhook.token': 'Token',
  'pages.cmdb.sync.webhook.token.hidden': 'Configured (hidden; can be rotated)',
  'pages.cmdb.sync.webhook.token.none': 'Not enabled',
  'pages.cmdb.sync.webhook.token.once':
    'The token is shown only once. Copy it now; it cannot be viewed again after closing.',
  'pages.cmdb.sync.webhook.enable': 'Enable webhook',
  'pages.cmdb.sync.webhook.rotate': 'Rotate token',
  'pages.cmdb.sync.webhook.rotate.confirm':
    'The old token stops working immediately; update the provider configuration. Rotate?',
  'pages.cmdb.sync.webhook.rotated': 'Token generated',
  'pages.cmdb.sync.webhook.disable': 'Disable webhook',
  'pages.cmdb.sync.webhook.disable.confirm':
    'The path returns 404 afterwards; scheduled and manual syncs are unaffected. Disable?',
  'pages.cmdb.sync.form.secretKey': 'SecretKey',
  'pages.cmdb.sync.form.fieldMap': 'Field map',
  'pages.cmdb.sync.form.fieldMap.tooltip':
    'One per line: collector key=model field code, applied to every resource type this source collects. Prefix the resource type code to apply it to one type only, e.g. cloud_database.instance_type=spec; when both forms exist the prefixed one wins; fields the model does not define are dropped',
  'pages.cmdb.audit.column.timeRange': 'Time',
  'pages.cmdb.audit.keyword.placeholder': 'Resource name',
  // menus (model relations / model detail)
  'menu.cmdb.topology': 'Model Relations',
  'menu.cmdb.model-detail': 'Model Detail',
  'menu.cmdb.stats': 'Statistics',
  // resource catalog
  'pages.cmdb.overview.favorites': 'My Favorites',
  // resource instance list
  'pages.cmdb.ci.models.search': 'Search models',
  'pages.cmdb.ci.batch.delete': 'Batch Delete',
  'pages.cmdb.ci.batch.delete.title': 'Delete {n} instances',
  'pages.cmdb.ci.batch.delete.description':
    'Resources that still have relations are not deleted; unlink them first. Deleted resources go to the recycle bin',
  'pages.cmdb.ci.batch.transition': 'Batch Transition',
  'pages.cmdb.ci.batch.done': '{ok} succeeded, {failed} failed',
  'pages.cmdb.ci.form.owner.placeholder': 'Search and select a user',
  'pages.cmdb.ci.batch.edit': 'Batch edit',
  'pages.cmdb.ci.batch.edit.title': 'Batch edit {n} resources',
  'pages.cmdb.ci.batch.edit.tip':
    'Only the fields you fill in are changed; empty ones are left as is.',
  'pages.cmdb.ci.batch.edit.empty': 'Fill in at least one field',
  'pages.cmdb.ci.batch.edit.clearOwner': 'Clear the owner',
  'pages.cmdb.ci.batch.notProcessed':
    'Not processed: the request failed, please retry',
  'pages.cmdb.ci.batch.edit.addTags': 'Add tags',
  'pages.cmdb.ci.batch.edit.removeTags': 'Remove tags',
  'pages.cmdb.ci.recycle.action': 'Recycle bin',
  'pages.cmdb.ci.recycle.back': 'Back to list',
  'pages.cmdb.ci.recycle.tip': 'Deleted resources; they can be restored',
  'pages.cmdb.ci.recycle.deleteTime': 'Deleted at',
  'pages.cmdb.ci.recycle.restore': 'Restore',
  'pages.cmdb.ci.recycle.restore.confirm': 'Restore resource "{name}"?',
  'pages.cmdb.ci.recycle.restored': 'Restored',
  'pages.cmdb.ci.recycle.purge': 'Delete permanently',
  'pages.cmdb.ci.recycle.purge.title': 'Permanently delete resource "{name}"?',
  'pages.cmdb.ci.recycle.purge.batchTitle': 'Permanently delete {n} resources',
  'pages.cmdb.ci.recycle.purge.description':
    'This cannot be undone. The earlier change records of the resource will no longer be shown.',
  // instance detail
  'pages.cmdb.detail.tab.attrs': 'Attributes',
  'pages.cmdb.detail.backToList': 'Back to list',
  'pages.cmdb.detail.history.link': 'Link to "{target}"',
  'pages.cmdb.detail.history.unlink': 'Unlink "{target}"',
  // model groups
  'pages.cmdb.model.group.create.title': 'New group',
  'pages.cmdb.model.group.rename': 'Rename group',
  'pages.cmdb.model.group.name': 'Group name',
  'pages.cmdb.model.group.code': 'Group code',
  'pages.cmdb.model.group.manage': 'Group settings',
  'pages.cmdb.model.group.delete.title': 'Delete group',
  'pages.cmdb.model.group.delete.description':
    'Delete group "{name}"? Builtin groups and groups that still contain models cannot be deleted.',
  // model list
  'pages.cmdb.model.filter.all': 'All',
  'pages.cmdb.model.empty': 'No matching models',
  'pages.cmdb.model.tip':
    'A model defines the data structure of one kind of resource. To manage a new kind of device or service, create a model, define its fields, then configure its relations to other models.',
  'pages.cmdb.model.form.icon.tooltip':
    'Icon shown in the instance list and relation graph',
  // model definition export / import
  'pages.cmdb.model.schema.export': 'Export definitions',
  'pages.cmdb.model.schema.export.done':
    'Exported the definitions of {count} models',
  'pages.cmdb.model.schema.import': 'Import definitions',
  'pages.cmdb.model.schema.import.title': 'Import model definitions',
  'pages.cmdb.model.schema.import.hint':
    'Choose a JSON file produced by "Export definitions". Objects are matched to this environment by code: missing ones are created, existing ones get their editable properties updated; a different field type, referenced model or relation endpoints is reported as a conflict and skipped. Nothing is ever deleted or deprecated. A change plan is shown first; nothing is written until you confirm.',
  'pages.cmdb.model.schema.import.upload': 'Choose JSON file',
  'pages.cmdb.model.schema.import.confirm': 'Import',
  'pages.cmdb.model.schema.import.preview':
    'Plan: {created} to create, {updated} to update, {unchanged} unchanged, {conflicts} conflicts, {skipped} skipped. Conflicts and skipped items are not written and do not block the rest.',
  'pages.cmdb.model.schema.import.nothing':
    'Nothing to write: {unchanged} unchanged, {conflicts} conflicts, {skipped} skipped.',
  'pages.cmdb.model.schema.import.done':
    'Import finished: {created} created, {updated} updated, {unchanged} unchanged, {conflicts} conflicts, {skipped} skipped.',
  'pages.cmdb.model.schema.import.failed':
    'Import stopped: items before the error were written (marked "Written"), the ones after it were not run. Fix the cause and import again to continue.',
  'pages.cmdb.model.schema.readError': 'Failed to read the file',
  'pages.cmdb.model.schema.parseError':
    'The file is not a valid model definition bundle: {reason}',
  'pages.cmdb.model.schema.column.target': 'Object',
  'pages.cmdb.model.schema.column.model': 'Model',
  'pages.cmdb.model.schema.column.code': 'Code',
  'pages.cmdb.model.schema.column.kind': 'Change',
  'pages.cmdb.model.schema.column.applied': 'Run',
  'pages.cmdb.model.schema.column.changed': 'Changed properties',
  'pages.cmdb.model.schema.column.reason': 'Note',
  'pages.cmdb.model.schema.applied': 'Written',
  'pages.cmdb.model.schema.notApplied': 'Not run',
  'enum.cmdb.schemaTarget.view': 'Detail layout',
  'enum.cmdb.schemaChange.create': 'Create',
  'enum.cmdb.schemaChange.update': 'Update',
  'enum.cmdb.schemaChange.unchanged': 'Unchanged',
  'enum.cmdb.schemaChange.conflict': 'Conflict',
  'enum.cmdb.schemaChange.skipped': 'Skipped',
  // model detail
  'pages.cmdb.modelDetail.notFound': 'Model not found or deleted',
  'pages.cmdb.modelDetail.backToList': 'Back to models',
  'pages.cmdb.modelDetail.tab.fields': 'Fields',
  'pages.cmdb.modelDetail.tab.relations': 'Relations',
  'pages.cmdb.modelDetail.tab.unique': 'Uniqueness',
  'pages.cmdb.modelDetail.tab.layout': 'Detail layout',
  'pages.cmdb.modelDetail.fields.add': 'New field',
  'pages.cmdb.modelDetail.fields.addGroup': 'New group',
  'pages.cmdb.modelDetail.fields.preview': 'Preview form',
  'pages.cmdb.modelDetail.fields.defaultGroup': 'Default group',
  'pages.cmdb.modelDetail.fields.otherGroup': 'Others',
  'pages.cmdb.modelDetail.fields.empty': 'No fields yet',
  'pages.cmdb.modelDetail.fields.groupEmpty':
    'No fields in this group; adjust in "Detail layout"',
  'pages.cmdb.modelDetail.fields.group.delete.title': 'Delete group',
  'pages.cmdb.modelDetail.fields.group.delete.content':
    'Delete group "{name}"?',
  'pages.cmdb.modelDetail.fields.group.delete.contentFields':
    'The {n} fields in "{name}" will move to "Others". Delete?',
  'pages.cmdb.modelDetail.fields.syncReadonly': 'Sync read-only',
  'pages.cmdb.uniqueRule.explain':
    'Values of the fields in a rule must not repeat: one field is single-field unique, several are composite. Resources with an empty field are not constrained.',
  'pages.cmdb.uniqueRule.empty': 'No unique rules',
  'pages.cmdb.uniqueRule.create.title': 'New unique rule',
  'pages.cmdb.uniqueRule.edit.title': 'Edit unique rule: {name}',
  'pages.cmdb.uniqueRule.form.name': 'Rule name',
  'pages.cmdb.uniqueRule.form.name.placeholder':
    'e.g. Management IP, Data center + slot',
  'pages.cmdb.uniqueRule.form.fields': 'Fields',
  'pages.cmdb.uniqueRule.form.fields.extra':
    'One field = single-field unique, several = composite; up to {max}. Deprecated or sensitive fields and float / bool / JSON types cannot be used.',
  'pages.cmdb.uniqueRule.kind.single': 'Single field',
  'pages.cmdb.uniqueRule.kind.composite': 'Composite',
  'pages.cmdb.uniqueRule.check.ok':
    'No existing resources share the same values on these fields. Safe to save.',
  'pages.cmdb.uniqueRule.check.conflict':
    '{count} group(s) of existing resources share the same values on these fields; resolve them before saving:',
  'pages.cmdb.uniqueRule.check.failed':
    'Could not check for duplicates; you can still save, and duplicates will be rejected.',
  'pages.cmdb.uniqueRule.delete.confirm': 'Delete unique rule "{name}"?',
  'pages.cmdb.uniqueRule.delete.description':
    'These fields will no longer be checked for duplicates.',
  'pages.cmdb.uniqueRule.limit': 'Up to {max} unique rules per model',
  // relation graph
  'pages.cmdb.topology.allModels': 'All models',
  'pages.cmdb.topology.groups': 'Model groups',
  // field-level diff
  'pages.cmdb.diff.field': 'Field',
  'pages.cmdb.diff.before': 'Before',
  'pages.cmdb.diff.after': 'After',
  'pages.cmdb.diff.summary.sep': ', ',
  'pages.cmdb.diff.summary.more': 'and {n} in total',
  // stats
  'pages.cmdb.stats.trend.total': 'Total',
  // audit (two tabs)
  'pages.cmdb.audit.tab.instances': 'Instance Changes',
  'pages.cmdb.audit.tab.schema': 'Schema Changes',
  'pages.cmdb.audit.column.targetType': 'Target Type',
  'pages.cmdb.audit.column.target': 'Target',
  // statistics
  'pages.cmdb.stats.partial':
    'Statistics API is unavailable (old backend or no permission). Showing basic figures aggregated from the model catalog only.',
  'pages.cmdb.stats.modelCount': 'Models',
  'pages.cmdb.stats.ciCount': 'Instances',
  'pages.cmdb.stats.relationCount': 'Relations',
  'pages.cmdb.stats.changeCount': 'Changes ({days}d)',
  'pages.cmdb.stats.byModel': 'By Model',
  'pages.cmdb.stats.byStatus': 'By Status',
  'pages.cmdb.stats.byEnv': 'By Environment',
  'pages.cmdb.stats.bySource': 'By Source',
  'pages.cmdb.stats.trend': 'Change Trend',
  'pages.cmdb.sync.conflict.capped':
    'Too many conflicts: the list is incomplete (up to 2000 per model). This usually points to a problem with the unique rules or the source configuration; investigate the cause rather than handling them one by one.',
  'pages.cmdb.detail.unclaim': 'Detach from sync',
  'pages.cmdb.detail.unclaim.title': 'Detach from sync',
  'pages.cmdb.detail.unclaim.content':
    'The resource goes back to manual maintenance: sync no longer updates it or retires it when the source stops reporting it, and its sync-created relations are kept as manual relations. If the source still reports this device, the next sync treats it as a new resource (it lands in the conflict list when the name clashes). Note: cascade-retire configured on a relation type applies to every resource, whether sync-managed or not.',
  'pages.cmdb.ci.views.action': 'Views',
  'pages.cmdb.ci.views.save': 'Save current filters as a view',
  'pages.cmdb.ci.views.name': 'View name',
  'pages.cmdb.ci.views.delete.title': 'Delete view "{name}"?',
  'pages.cmdb.ci.views.unavailable':
    'The view service is unavailable right now. Please try again later',
  'pages.cmdb.ci.views.tip':
    'Saved to your account; a view with the same name is overwritten',
  'pages.cmdb.ci.views.empty': 'There are no filters to save',
  'pages.cmdb.ci.views.limit': 'Up to {max} views per model',
  'pages.cmdb.detail.history.stateAt': 'State then',
  'pages.cmdb.detail.history.stateAt.title': 'Resource state at {time}',
  'pages.cmdb.detail.history.stateAt.tip':
    'Basic info and attributes reconstructed from the change history; relations are not included.',
  'pages.cmdb.detail.history.stateAt.deleted':
    'The resource was deleted at that time (and restored later).',
  'pages.cmdb.sync.conflict.claim': 'Claim',
  'pages.cmdb.sync.conflict.claim.title': 'Claim "{name}"',
  'pages.cmdb.sync.conflict.claim.tip':
    'Pick an existing manually created resource to receive this discovered row: it will be maintained by this source from now on, and later syncs update it directly. Use this when the same device was both entered by hand and discovered by sync.',
  'pages.cmdb.sync.conflict.claim.target': 'Existing resource',
  'pages.cmdb.sync.conflict.claim.warning':
    'Claiming cannot be undone: sync will overwrite the name and synced fields of this resource, and will retire it automatically after the grace period once the source no longer reports it.',
  'pages.cmdb.sync.conflict.claimed': 'Claimed; takes effect on the next sync',
  'pages.cmdb.quality.title': 'Data quality',
  'pages.cmdb.quality.tip':
    'In-service resources only (not deleted or retired); stale ones are not counted again as not updated for 180 days after they go stale. Click a number to see them',
  'pages.cmdb.quality.total': 'In service',
  'pages.cmdb.quality.issue.missing_required': 'Missing required',
  'pages.cmdb.quality.issue.no_owner': 'No owner',
  'pages.cmdb.quality.issue.orphan': 'No relations',
  'pages.cmdb.quality.issue.stale': 'Stale sync',
  'pages.cmdb.quality.issue.outdated': 'Not updated in {days} days',
  'pages.cmdb.quality.issue.outdated.unknown': 'Not updated for a long time',
  'pages.cmdb.unregistered.title': 'Unregistered Monitored Targets',
  'pages.cmdb.unregistered.tip':
    'Targets that alerted in the last {days} days but match no resource by their alert labels (up to 200). They disappear on the next refresh once registered',
  'pages.cmdb.unregistered.value': 'Address / Name',
  'pages.cmdb.unregistered.label': 'Label',
  'pages.cmdb.unregistered.alerts': 'Alerts',
  'pages.cmdb.unregistered.rules': 'Rules',
  'pages.cmdb.unregistered.lastTime': 'Last Alert',
  'pages.cmdb.unregistered.register': 'New Resource',
  'pages.cmdb.unregistered.register.title': 'Register {value}',
  'pages.cmdb.unregistered.register.tooltip.attr':
    'Pick a resource type to open the creation form with the value pre-filled as the name and the "{attr}" attribute; only the name is pre-filled if the type has no such attribute',
  'pages.cmdb.unregistered.register.tooltip.name':
    'Pick a resource type to open the creation form with the value pre-filled as the name',
  'pages.cmdb.ci.issue.tip': 'Showing only in-service resources with: {issue}',
  'pages.cmdb.ci.sourceFilter.staleOf':
    'Showing only stale resources synced from "{source}". Switch the model on the left for other types; close this notice to show all.',
  'pages.cmdb.ci.sourceFilter.stale':
    'Showing only stale resources. Switch the model on the left for other types; close this notice to show all.',
  'pages.cmdb.ci.sourceFilter.of':
    'Showing only resources from "{source}". Switch the model on the left for other types; close this notice to show all.',
  'pages.cmdb.ci.stale.reason.deleted':
    'The sync source was deleted; no longer synced',
  'pages.cmdb.ci.stale.reason.disabled': 'The sync source is disabled',
  'pages.cmdb.ci.stale.reason.failed': 'The last sync of the source failed',
  'pages.cmdb.ci.stale.reason.missed':
    'Not seen by the sync for several consecutive intervals',
  'pages.cmdb.sync.column.staleCount': 'Stale',
  'pages.cmdb.sync.staleCount.tip':
    'Resources not seen for several consecutive intervals; click to view',
  'pages.cmdb.sync.action.conflicts': 'Conflicts',
  'pages.cmdb.sync.conflict.title': 'Sync conflicts: {name}',
  'pages.cmdb.sync.conflict.tip':
    'Discovered rows that could not be written in the latest sync because of a name or unique-rule conflict. Once the conflicting resource is fixed, the next sync writes them and they disappear from here.',
  'pages.cmdb.sync.conflict.column.externalId': 'External ID',
  'pages.cmdb.sync.conflict.column.reason': 'Reason',
  'pages.cmdb.sync.conflict.column.firstSeen': 'First seen',
  'pages.cmdb.stats.envEmpty': 'No environment',
  // resource sync
  'pages.cmdb.sync.intro':
    'Discovery and reconciliation run in a separate data-plane process; this page maintains sources, triggers runs and shows results. Credentials are write-only.',
  'pages.cmdb.labelValue': '{label}: {value}',
  'pages.cmdb.ci.option.label': '{name} ({model})',
  'pages.cmdb.detail.transition.cascade.failed':
    'Failed to load the affected related resources; proceed with care',
  'pages.cmdb.modelDetail.loadFailed': 'Failed to load model details',
  'pages.cmdb.sync.form.pluginConfig': 'Plugin config',
  'pages.cmdb.sync.form.pluginConfig.tooltip':
    'A JSON object whose structure is defined by the collector plugin (see its documentation). Do not put credentials here; use the field below.',
  'pages.cmdb.sync.form.pluginConfig.rule':
    'Must be a JSON object (key-value pairs in curly braces), not an array or any other type',
  'pages.cmdb.sync.form.pluginConfig.tooLarge':
    'The config must not exceed 64KB',
  'pages.cmdb.sync.form.pluginCredential': 'Credential',
  'pages.cmdb.sync.form.pluginCredential.tooltip':
    'Passed to the plugin as is (see its documentation for the format). Stored encrypted and never returned by any API.',
  'pages.cmdb.sync.provider.pluginDisabled': ' (disabled)',
  'pages.cmdb.detail.managed': 'Managed by stack',
  'pages.cmdb.detail.managed.tooltip':
    'This resource is managed by a provisioning stack: its name and sync-written fields follow the declaration in the stack. Retire, delete or detach it from the stack, not here.',
  'pages.cmdb.detail.managed.hidden':
    'managed (you do not have permission to view the stack)',
  'pages.cmdb.form.managed.name':
    'This resource is managed by a provisioning stack; its name follows the stack and cannot be changed here.',
};
