/** CI/CD: menu / element permissions / enums / shared log panel / workbench / apps / pipelines / runs / releases / stats / admin */
export default {
  // Menu / element permissions
  'menu.cicd': 'CI/CD',
  'menu.cicd.workbench': 'Workbench',
  'menu.cicd.app': 'Applications',
  'menu.cicd.app-detail': 'Application Detail',
  'menu.cicd.pipeline': 'Pipelines',
  'menu.cicd.pipeline-detail': 'Pipeline Detail',
  'menu.cicd.run': 'Runs',
  'menu.cicd.run-detail': 'Run Detail',
  'menu.cicd.release': 'Releases',
  'menu.cicd.release-detail': 'Release Detail',
  'menu.cicd.stats': 'Statistics',
  'menu.cicd.admin': 'Administration',
  'menu.cicd.project': 'Projects',
  'menu.cicd.project-detail': 'Project Detail',
  'menu.cicd.integration': 'Integrations',
  'menu.cicd.runner': 'Runners',
  'menu.cicd.overview': 'Overview',
  'permission.cicd.app.create': 'Onboard application',
  'permission.cicd.app.edit': 'Edit application / env bindings',
  'permission.cicd.app.delete': 'Delete application',
  'permission.cicd.app.release': 'Release / rollback',
  'permission.cicd.app.lock': 'Lock / unlock environment',
  'permission.cicd.pipeline.create': 'Create pipeline',
  'permission.cicd.pipeline.edit': 'Edit pipeline',
  'permission.cicd.pipeline.delete': 'Delete pipeline',
  'permission.cicd.pipeline.run': 'Run pipeline',
  'permission.cicd.pipeline.token': 'API trigger token',
  'permission.cicd.run.cancel': 'Cancel run',
  'permission.cicd.run.rerun': 'Rerun',
  'permission.cicd.release.cancel': 'Cancel release',
  'permission.cicd.project.create': 'Create project',
  'permission.cicd.project.edit': 'Edit project',
  'permission.cicd.project.delete': 'Delete project',
  'permission.cicd.project.env': 'Manage environments',
  'permission.cicd.project.credential': 'Project credentials',
  'permission.cicd.project.scope': 'Data scope',
  'permission.cicd.integration.scm': 'Manage code sources',
  'permission.cicd.integration.registry': 'Manage registries',
  'permission.cicd.integration.credential': 'Manage global credentials',
  'permission.cicd.integration.webhook': 'Webhook deliveries',
  'permission.cicd.runner.create': 'Register runner',
  'permission.cicd.runner.edit': 'Edit runner',
  'permission.cicd.runner.token': 'Reset runner token',
  'permission.cicd.runner.delete': 'Delete runner',
  'permission.cicd.overview.maintenance': 'Maintenance mode',

  // Enums
  'enum.cicd.envClass.dev': 'Dev',
  'enum.cicd.envClass.test': 'Test',
  'enum.cicd.envClass.staging': 'Staging',
  'enum.cicd.envClass.prod': 'Prod',
  'enum.cicd.level.1': 'View',
  'enum.cicd.level.2': 'Develop',
  'enum.cicd.level.3': 'Release',
  'enum.cicd.level.4': 'Admin',
  'enum.cicd.appKind.1': 'Container service',
  'enum.cicd.appKind.2': 'Static site',
  'enum.cicd.appKind.3': 'Host application',
  'enum.cicd.appKind.4': 'Artifact only',
  'enum.cicd.scmKind.1': 'GitLab',
  'enum.cicd.scmKind.2': 'GitHub',
  'enum.cicd.scmKind.3': 'Gitea',
  'enum.cicd.scmKind.4': 'Gitee',
  'enum.cicd.registryKind.1': 'Generic registry',
  'enum.cicd.registryKind.2': 'Harbor',
  'enum.cicd.credentialKind.1': 'Single secret',
  'enum.cicd.credentialKind.2': 'Username + password',
  'enum.cicd.executor.1': 'Docker',
  'enum.cicd.executor.2': 'Kubernetes',
  'enum.cicd.pipelineSource.1': 'Edited here',
  'enum.cicd.pipelineSource.2': 'Repository file',
  'enum.cicd.deployMethod.1': 'Set image',
  'enum.cicd.deployMethod.2': 'Manifest directory',
  'enum.cicd.deployMethod.3': 'Helm',
  'enum.cicd.trigger.1': 'Manual',
  'enum.cicd.trigger.2': 'Push',
  'enum.cicd.trigger.3': 'Tag',
  'enum.cicd.trigger.4': 'Merge request',
  'enum.cicd.trigger.5': 'Schedule',
  'enum.cicd.trigger.6': 'API',
  'enum.cicd.trigger.7': 'Upstream',
  'enum.cicd.trigger.8': 'Release',
  'enum.cicd.runStatus.1': 'Pending',
  'enum.cicd.runStatus.2': 'Queued',
  'enum.cicd.runStatus.3': 'Running',
  'enum.cicd.runStatus.4': 'Succeeded',
  'enum.cicd.runStatus.5': 'Failed',
  'enum.cicd.runStatus.6': 'Cancelled',
  'enum.cicd.runStatus.7': 'Unknown',
  'enum.cicd.jobStatus.1': 'Waiting',
  'enum.cicd.jobStatus.2': 'Queued',
  'enum.cicd.jobStatus.3': 'Running',
  'enum.cicd.jobStatus.4': 'Waiting external',
  'enum.cicd.jobStatus.5': 'Succeeded',
  'enum.cicd.jobStatus.6': 'Failed',
  'enum.cicd.jobStatus.7': 'Cancelled',
  'enum.cicd.jobStatus.8': 'Skipped',
  'enum.cicd.jobStatus.9': 'Unknown',
  'enum.cicd.stepStatus.0': 'Pending',
  'enum.cicd.stepStatus.1': 'Running',
  'enum.cicd.stepStatus.2': 'Succeeded',
  'enum.cicd.stepStatus.3': 'Failed',
  'enum.cicd.stepStatus.4': 'Skipped',
  'enum.cicd.stepStatus.5': 'Cancelled',
  'enum.cicd.failureClass.user': 'Code',
  'enum.cicd.failureClass.config': 'Configuration',
  'enum.cicd.failureClass.policy': 'Policy',
  'enum.cicd.failureClass.infra': 'Infrastructure',
  'enum.cicd.releaseKind.1': 'Release',
  'enum.cicd.releaseKind.2': 'Rollback',
  'enum.cicd.releaseKind.3': 'Config only',
  'enum.cicd.releaseStatus.1': 'Pending approval',
  'enum.cicd.releaseStatus.2': 'Queued',
  'enum.cicd.releaseStatus.3': 'Running',
  'enum.cicd.releaseStatus.4': 'Succeeded',
  'enum.cicd.releaseStatus.5': 'Failed',
  'enum.cicd.releaseStatus.6': 'Rejected',
  'enum.cicd.releaseStatus.7': 'Cancelled',
  'enum.cicd.deliveryResult.1': 'Triggered',
  'enum.cicd.deliveryResult.2': 'Skipped',
  'enum.cicd.deliveryResult.3': 'Failed',
  'enum.cicd.webhookState.pending': 'Pending',
  'enum.cicd.webhookState.pending.hint':
    'The webhook has not been created yet; pushes will not trigger builds',
  'enum.cicd.webhookState.ok': 'Connected',
  'enum.cicd.webhookState.ok.hint':
    'The webhook was created on the code platform automatically',
  'enum.cicd.webhookState.manual': 'Manual setup',
  'enum.cicd.webhookState.manual.hint':
    'The token lacks permission to create webhooks; configure it on the code platform with the delivery URL of the code source',
  'enum.cicd.webhookState.failed': 'Failed',
  'enum.cicd.webhookState.failed.hint':
    'Creating the webhook failed; configure it on the code platform manually',

  // Shared log panel
  'component.log.keyword': 'Search',
  'component.log.toBottom': 'Scroll to bottom',
  'component.log.copy': 'Copy all',
  'component.log.copied': 'Copied',
  'component.log.copyFailed': 'Copy failed',
  'component.log.download': 'Download',
  'component.log.clear': 'Clear',
  'component.log.wrap': 'Wrap',
  'component.log.lineNo': 'Line numbers',
  'component.log.time': 'Timestamps',
  'component.log.follow': 'Follow',
  'component.log.linkCopied': 'Line link copied',
  'component.log.lines': '{n} lines',
  'component.log.dropped':
    'The first {n} lines are omitted (download for the full log)',
  'component.log.empty': 'No log output',

  // Common
  'pages.cicd.common.name': 'Name',
  'pages.cicd.common.description': 'Description',
  'pages.cicd.common.project': 'Project',
  'pages.cicd.common.variables': 'Variables',
  'pages.cicd.common.yes': 'Yes',
  'pages.cicd.common.no': 'No',
  'pages.cicd.common.loading': 'Loading…',
  'pages.cicd.variables.add': 'Add variable',
  'pages.cicd.variables.invalid':
    'Variable names must start with a letter or underscore, contain only letters, digits and underscores, be unique, and values must be at most 4096 characters',
  'pages.cicd.duration.day': '{n}d',
  'pages.cicd.duration.hour': '{n}h',
  'pages.cicd.duration.minute': '{n}m',
  'pages.cicd.duration.second': '{n}s',
  'pages.cicd.ago': '{text} ago',
  'pages.cicd.ago.now': 'just now',
  'pages.cicd.token.ok': 'I have saved it',
  'pages.cicd.token.warning':
    'The token is shown only once and cannot be retrieved after closing; save it now',
  'pages.cicd.maintenance.banner':
    'CI/CD is in maintenance mode: new triggers (manual / webhook / schedule / API) are rejected; runs in progress continue',

  // Error reasons
  'pages.cicd.error.conflict':
    'The record was modified by someone else, refresh and retry',
  'pages.cicd.error.secretUnavailable':
    'The server has no master key configured; secrets cannot be saved',
  'pages.cicd.error.forbidden': 'Permission denied',
  'pages.cicd.error.maintenance':
    'CI/CD is in maintenance mode; new triggers are rejected',
  'pages.cicd.error.projectExists':
    'A project with this name or code already exists',
  'pages.cicd.error.projectInUse':
    'The project still has applications or pipelines and cannot be deleted',
  'pages.cicd.error.envExists': 'An environment with this name already exists',
  'pages.cicd.error.envInUse':
    'Applications are still bound to this environment',
  'pages.cicd.error.envLocked': 'The environment is locked',
  'pages.cicd.error.credentialExists':
    'A credential with this name already exists',
  'pages.cicd.error.scmExists': 'A code source with this name already exists',
  'pages.cicd.error.scmInUse': 'Applications still reference this code source',
  'pages.cicd.error.scmUnreachable':
    'The code platform is unreachable or the token is invalid',
  'pages.cicd.error.registryExists': 'A registry with this name already exists',
  'pages.cicd.error.registryInUse':
    'Applications still reference this registry',
  'pages.cicd.error.runnerExists': 'A runner with this name already exists',
  'pages.cicd.error.appExists':
    'An application with this name already exists in the project',
  'pages.cicd.error.pipelineExists': 'A pipeline with this name already exists',
  'pages.cicd.error.pipelineInvalid': 'The pipeline definition is invalid',
  'pages.cicd.error.pipelineDisabled': 'The pipeline is disabled',
  'pages.cicd.error.inputsInvalid': 'Invalid inputs',
  'pages.cicd.error.runFinished': 'The run has already finished',
  'pages.cicd.error.runActive': 'The run has not finished yet',
  'pages.cicd.error.quotaExceeded':
    'The project reached its concurrency limit; new runs are queued',
  'pages.cicd.error.releaseConflict':
    'A release is already in progress for this application and environment',
  'pages.cicd.error.releaseInvalid':
    'The release violates the promotion order or has invalid parameters',
  'pages.cicd.error.releaseFinished': 'The release has already finished',
  'pages.cicd.error.approvalUnavailable': 'The approval flow is unavailable',

  // Workbench
  'pages.cicd.workbench.apps': 'My applications',
  'pages.cicd.workbench.allApps': 'All applications',
  'pages.cicd.workbench.noApps': 'You do not own any application yet',
  'pages.cicd.workbench.prodVersion': 'Production',
  'pages.cicd.workbench.favorites': 'Favorite pipelines',
  'pages.cicd.workbench.allPipelines': 'All pipelines',
  'pages.cicd.workbench.noFavorites':
    'Star a pipeline in the list to add it here',
  'pages.cicd.workbench.pending': 'Needs my attention',
  'pages.cicd.workbench.noPending': 'Nothing needs your attention',
  'pages.cicd.workbench.recentReleases': 'My recent releases',
  'pages.cicd.workbench.noReleases': 'You have not started any release yet',

  // Applications
  'pages.cicd.app.create': 'Onboard application',
  'pages.cicd.app.search.placeholder': 'Search name / repository / description',
  'pages.cicd.app.mine': 'Owned by me',
  'pages.cicd.app.column.repo': 'Repository',
  'pages.cicd.app.column.owner': 'Owner',
  'pages.cicd.app.column.webhook': 'Webhook',
  'pages.cicd.app.column.lastRun': 'Last build',
  'pages.cicd.app.column.kind': 'Kind',
  'pages.cicd.app.neverBuilt': 'Never built',
  'pages.cicd.app.neverReleased': 'Never released',
  'pages.cicd.app.pendingConfig': 'Config pending',
  'pages.cicd.app.loadFailed': 'Failed to load the application',
  'pages.cicd.app.runMain': 'Run build',
  'pages.cicd.app.edit.title': 'Edit application: {name}',
  'pages.cicd.app.delete.title': 'Delete application "{name}"?',
  'pages.cicd.app.delete.description':
    'The platform stops managing it: the webhook is cleaned up and unfinished runs are cancelled. Workloads stay in the clusters; run and release records are kept for the retention period.',
  'pages.cicd.app.tab.envs': 'Environments',
  'pages.cicd.app.tab.versions': 'Versions',
  'pages.cicd.app.tab.pipelines': 'Pipelines',
  'pages.cicd.app.tab.runs': 'Runs',
  'pages.cicd.app.tab.releases': 'Releases',
  'pages.cicd.app.noEnvs':
    'The project has no environments yet: add them under Administration → Projects first',
  'pages.cicd.app.envUnbound': 'No deployment binding yet',
  'pages.cicd.app.bindEnv': 'Bind',
  'pages.cicd.app.form.name.tooltip':
    'Also the default workload and image name: lowercase letters, digits and hyphens',
  'pages.cicd.app.form.name.rule':
    'Starts with a lowercase letter; lowercase letters, digits and hyphens only; at most 64 characters',
  'pages.cicd.app.form.defaultBranch': 'Default branch',
  'pages.cicd.app.form.registry': 'Registry',
  'pages.cicd.app.form.registry.tooltip':
    'Built images are pushed here; leave empty to build without pushing',
  'pages.cicd.app.form.imageRepo': 'Image path',
  'pages.cicd.app.form.imageRepo.tooltip':
    'Without registry host and tag; empty = <project code>/<app name>',
  'pages.cicd.app.form.owner.tooltip':
    'Automatic runs and deployments execute as the owner: permissions and data scope are checked against them',
  'pages.cicd.app.form.cmdbCi': 'CMDB resource',
  'pages.cicd.app.form.cmdbCi.tooltip':
    'Optional CMDB resource ID: incidents correlate releases of this application through it',
  'pages.cicd.app.form.enabled.tooltip':
    'Disabled applications no longer accept automatic triggers',

  // Environment bindings
  'pages.cicd.appEnv.title': 'Environment binding: {env}',
  'pages.cicd.appEnv.hint':
    'After saving, the configuration is marked "pending": it is applied to the cluster by the next release (or a "config only" release)',
  'pages.cicd.appEnv.method': 'Deployment method',
  'pages.cicd.appEnv.workloadKind': 'Workload kind',
  'pages.cicd.appEnv.workloadName': 'Workload name',
  'pages.cicd.appEnv.workloadName.tooltip':
    'An existing workload in the target cluster; empty = application name',
  'pages.cicd.appEnv.container': 'Container',
  'pages.cicd.appEnv.sameAsApp': 'Same as application',
  'pages.cicd.appEnv.firstContainer': 'First container',
  'pages.cicd.appEnv.manifestPath': 'Manifest directory',
  'pages.cicd.appEnv.manifestPath.tooltip': `Kubernetes manifests in the repository; \${IMAGE} and other variables are rendered before a multi-document apply`,
  'pages.cicd.appEnv.chartPath': 'Chart directory',
  'pages.cicd.appEnv.chartPath.tooltip':
    "Helm chart directory in the application's repository (relative to the app subdirectory for mono-repos). At release time the directory is read at the version's commit, packaged and rendered/installed by the cluster; Chart.yaml is required, at most 200 files and 2 MiB in total. Mutually exclusive with a Helm repository",
  'pages.cicd.appEnv.chartPath.oneOf':
    'Choose a Helm repository or enter a chart directory (one of the two)',
  'pages.cicd.appEnv.chart': 'Chart',
  'pages.cicd.appEnv.chartVersion': 'Chart version',
  'pages.cicd.appEnv.releaseName': 'Release name',
  'pages.cicd.appEnv.imageKey': 'Image key',
  'pages.cicd.appEnv.imageKey.tooltip':
    'Parent key of the image in values (e.g. image); repository / tag are injected at release time',
  'pages.cicd.appEnv.values': 'Values override',
  'pages.cicd.appEnv.values.tooltip': `YAML text; may use \${IMAGE} and other variables`,
  'pages.cicd.appEnv.helmRepo': 'Helm repository',
  'pages.cicd.appEnv.configure': 'Configure',
  'pages.cicd.appEnv.unbind': 'Unbind',
  'pages.cicd.appEnv.unbind.title': 'Unbind "{env}"?',
  'pages.cicd.appEnv.unbind.description':
    'Releases to this environment are no longer possible; workloads in the cluster are left untouched.',
  'pages.cicd.appEnv.unbound': 'Unbound',

  // Environment lock / approval
  'pages.cicd.env.lock': 'Lock environment',
  'pages.cicd.env.unlock': 'Unlock environment',
  'pages.cicd.env.lock.title': 'Lock environment "{env}"?',
  'pages.cicd.env.lock.description':
    'While locked, every release is rejected with the locker and reason shown (prevents overwrites during joint testing); only the locker or a project admin can unlock.',
  'pages.cicd.env.lock.reason': 'Reason (recommended)',
  'pages.cicd.env.unlock.title': 'Unlock environment "{env}"?',
  'pages.cicd.env.unlock.description': 'Locked by {user}: {reason}',
  'pages.cicd.env.locked': 'Locked',
  'pages.cicd.env.unlocked': 'Unlocked',
  'pages.cicd.env.lockedBy': 'Locked by {user}: {reason}',
  'pages.cicd.env.lockedTag': 'Locked',
  'pages.cicd.env.approvalRequired': 'Approval required',

  // Onboarding wizard
  'pages.cicd.wizard.step.repo': 'Repository',
  'pages.cicd.wizard.step.pipeline': 'Build pipeline',
  'pages.cicd.wizard.step.app': 'Application & environments',
  'pages.cicd.wizard.prev': 'Previous',
  'pages.cicd.wizard.next': 'Next',
  'pages.cicd.wizard.submit': 'Finish',
  'pages.cicd.wizard.project.placeholder':
    'Select a project (Develop level or above)',
  'pages.cicd.wizard.scm': 'Code source',
  'pages.cicd.wizard.scm.placeholder': 'Select a code source',
  'pages.cicd.wizard.repo': 'Repository',
  'pages.cicd.wizard.repo.tooltip':
    'Repository path (group/project); type to search',
  'pages.cicd.wizard.repo.placeholder': 'Type to search repositories',
  'pages.cicd.wizard.repo.hint':
    'The next step reads the repository root to detect the language, Dockerfile and an existing pipeline file, then recommends a template.',
  'pages.cicd.wizard.subdir': 'Subdirectory',
  'pages.cicd.wizard.subdir.tooltip':
    'Subdirectory of the application in a monorepo; empty = repository root',
  'pages.cicd.wizard.detected.language': 'Language',
  'pages.cicd.wizard.detected.unknown': 'Unknown',
  'pages.cicd.wizard.detected.pipelineFile': 'Pipeline file',
  'pages.cicd.wizard.mode.template': 'From template',
  'pages.cicd.wizard.mode.yaml': 'Write YAML',
  'pages.cicd.wizard.mode.repo': 'Use repository file',
  'pages.cicd.wizard.recommended': 'Recommended',
  'pages.cicd.wizard.pickTemplate': 'Pick a template',
  'pages.cicd.wizard.yamlRequired': 'Fill in the pipeline definition',
  'pages.cicd.wizard.repoPathRequired':
    'Fill in the pipeline file path inside the repository',
  'pages.cicd.wizard.templateParams': 'Template parameters',
  'pages.cicd.wizard.preview':
    'Generated definition (editable in the pipeline detail after onboarding)',
  'pages.cicd.wizard.repoPath': 'File path in repository',
  'pages.cicd.wizard.repoPath.tooltip':
    'Read and compiled from the commit on every trigger',
  'pages.cicd.wizard.repoPath.hint':
    'The definition is versioned with the code: changing it means committing code.',
  'pages.cicd.wizard.appInfo': 'Application',
  'pages.cicd.wizard.envBindings':
    'Environment bindings (can be completed later in the application detail)',
  'pages.cicd.wizard.noEnvs':
    'The selected project has no environments: add them under Administration → Projects after onboarding, then bind them in the application detail.',
  'pages.cicd.wizard.runNow': 'Trigger the first build now',
  'pages.cicd.wizard.runNow.hint':
    'Runs the main build pipeline on the default branch; a successful build deploys to dev environments automatically.',
  'pages.cicd.wizard.created': 'Application onboarded',
  'pages.cicd.wizard.webhookHint.title': 'The webhook needs manual setup',

  // Pipelines
  'pages.cicd.pipeline.create': 'Create pipeline',
  'pages.cicd.pipeline.search.placeholder': 'Search name / description',
  'pages.cicd.pipeline.column.group': 'Group',
  'pages.cicd.pipeline.column.tag': 'Tags',
  'pages.cicd.pipeline.column.recent': 'Recent runs',
  'pages.cicd.pipeline.column.lastRun': 'Last run',
  'pages.cicd.pipeline.column.owner': 'Owner',
  'pages.cicd.pipeline.column.nextTime': 'Next schedule',
  'pages.cicd.pipeline.favoriteOnly': 'Favorites only',
  'pages.cicd.pipeline.favorite': 'Add to favorites',
  'pages.cicd.pipeline.unfavorite': 'Remove from favorites',
  'pages.cicd.pipeline.main': 'Main build',
  'pages.cicd.pipeline.releasePipeline': 'Release pipeline',
  'pages.cicd.pipeline.lintError': 'Invalid definition',
  'pages.cicd.pipeline.neverRun': 'Never run',
  'pages.cicd.pipeline.action.run': 'Run',
  'pages.cicd.pipeline.delete.title': 'Delete pipeline "{name}"?',
  'pages.cicd.pipeline.delete.description':
    'Unfinished runs are cancelled; run records are kept for the project retention period.',
  'pages.cicd.pipeline.edit.title': 'Edit pipeline: {name}',
  'pages.cicd.pipeline.editInfo': 'Settings',
  'pages.cicd.pipeline.form.app': 'Application',
  'pages.cicd.pipeline.form.app.tooltip':
    'Bound pipelines check out the application repository and register build artifacts as versions; unbound pipelines are utility pipelines',
  'pages.cicd.pipeline.form.source': 'Definition source',
  'pages.cicd.pipeline.form.source.tooltip':
    'Edited here: edit YAML in this page; Repository file: read from the repository on every trigger',
  'pages.cicd.pipeline.form.repoPath': 'File path in repository',
  'pages.cicd.pipeline.form.owner.tooltip':
    'Scheduled runs execute as the owner; empty = current user',
  'pages.cicd.pipeline.form.main.tooltip':
    'The main build pipeline of the application: push triggers, the onboarding wizard and "Run build" use it; one per application',
  'pages.cicd.pipeline.loadFailed': 'Failed to load the pipeline',
  'pages.cicd.pipeline.triggers': 'Triggers',
  'pages.cicd.pipeline.trigger.push': 'Push {branches}',
  'pages.cicd.pipeline.trigger.tag': 'Tag {tags}',
  'pages.cicd.pipeline.trigger.mr': 'Merge request → {targets}',
  'pages.cicd.pipeline.trigger.schedule': 'Schedule {cron} {branch}',
  'pages.cicd.pipeline.trigger.manual': 'Manual',
  'pages.cicd.pipeline.trigger.none': 'Manual / API only',
  'pages.cicd.pipeline.stats.title': 'Last 30 days',
  'pages.cicd.pipeline.stats.summary':
    '{total} runs, {rate} success, median {p50}, average queue {queue}',
  'pages.cicd.pipeline.stats.none': 'No runs in the last 30 days',
  'pages.cicd.pipeline.tab.definition': 'Definition',
  'pages.cicd.pipeline.tab.runs': 'Runs',
  'pages.cicd.pipeline.graph': 'Structure',
  'pages.cicd.pipeline.yaml.hint':
    'YAML and the graph above are the same definition: it is validated after you pause typing and can be saved only when valid; existing runs are unaffected',
  'pages.cicd.pipeline.yaml.discard': 'Discard changes',
  'pages.cicd.pipeline.saveBlocked':
    'The definition is invalid; fix the reported problems first',
  'pages.cicd.pipeline.lint.issues': '{n} problems',
  'pages.cicd.pipeline.repoSource.hint':
    'The definition comes from the repository file {path}: commit code to change it; shown here is the structure compiled by the latest run.',
  'pages.cicd.pipeline.token.tooltip':
    'Enable / reset the API trigger token (runs as the current user)',
  'pages.cicd.pipeline.token.enable': 'API trigger',
  'pages.cicd.pipeline.token.reset': 'Reset token',
  'pages.cicd.pipeline.token.title': 'Trigger token of pipeline "{name}"',
  'pages.cicd.pipeline.token.label': 'Trigger token (Bearer)',
  'pages.cicd.pipeline.token.resetWarning':
    'The previous token is invalid immediately',
  'pages.cicd.pipeline.token.usage': 'Example call (runs as the token owner)',
  'pages.cicd.pipeline.run.title': 'Run "{name}"',
  'pages.cicd.pipeline.run.ref': 'Branch / tag',
  'pages.cicd.pipeline.run.ref.tooltip':
    'Empty = default branch of the application',
  'pages.cicd.pipeline.run.started': 'Run created',
  'pages.cicd.pipeline.editor.canvas': 'Canvas',
  'pages.cicd.pipeline.editor.yaml': 'YAML',
  'pages.cicd.pipeline.editor.canvasUnavailable':
    'The YAML has dependencies the stage model cannot express; edit it as YAML only',
  'pages.cicd.pipeline.tab.revisions': 'History',
  'pages.cicd.pipeline.revision.version': 'Version',
  'pages.cicd.pipeline.revision.actor': 'Changed by',
  'pages.cicd.pipeline.revision.compare': 'Compare with current',
  'pages.cicd.pipeline.revision.restore': 'Restore this version',
  'pages.cicd.pipeline.revision.restore.title': 'Restore version v{version}?',
  'pages.cicd.pipeline.revision.restore.description':
    'Unsaved changes will be replaced; the restored definition still needs to be saved.',
  'pages.cicd.pipeline.revision.restored': 'v{version} loaded; save to apply',
  'pages.cicd.pipeline.revision.view.title': 'Version v{version}',
  'pages.cicd.pipeline.revision.compare.title': 'v{version} → current',
  'pages.cicd.pipeline.badge': 'Status badge',
  'pages.cicd.pipeline.form.badge.tooltip':
    'Generates a public SVG status badge that can be embedded in a README',
  'pages.cicd.pipeline.badge.copy': 'Copy Markdown',

  // Canvas editor
  'pages.cicd.editor.settings': 'Triggers & settings',
  'pages.cicd.editor.settings.name': 'Pipeline name (YAML)',
  'pages.cicd.editor.settings.name.tooltip': 'The name field in YAML; optional',
  'pages.cicd.editor.settings.timeout': 'Run timeout',
  'pages.cicd.editor.settings.concurrency': 'Concurrency',
  'pages.cicd.editor.settings.group': 'Concurrency group',
  'pages.cicd.editor.settings.group.tooltip':
    'Only one run per group is kept; empty = unlimited',
  'pages.cicd.editor.settings.cancelInProgress': 'Cancel in-progress runs',
  'pages.cicd.editor.duration.tooltip': 'e.g. 90s, 30m, 2h; empty = default',
  'pages.cicd.editor.duration.invalid':
    'Duration must look like 90s / 30m / 2h',
  'pages.cicd.editor.timeout': 'Timeout',
  'pages.cicd.editor.env': 'Environment variables',
  'pages.cicd.editor.trigger.push': 'Push',
  'pages.cicd.editor.trigger.branches': 'Branches',
  'pages.cicd.editor.trigger.globs.tooltip':
    'Globs such as main or release/*; empty matches all',
  'pages.cicd.editor.trigger.paths': 'Paths',
  'pages.cicd.editor.trigger.ignorePaths': 'Ignored paths',
  'pages.cicd.editor.trigger.tag': 'Tag',
  'pages.cicd.editor.trigger.tags': 'Tag patterns',
  'pages.cicd.editor.trigger.mr': 'Merge request',
  'pages.cicd.editor.trigger.mrBranches': 'Target branches',
  'pages.cicd.editor.trigger.mrDraft': 'Include drafts',
  'pages.cicd.editor.trigger.schedule': 'Schedule',
  'pages.cicd.editor.trigger.schedule.add': 'Add schedule',
  'pages.cicd.editor.trigger.branch': 'Branch',
  'pages.cicd.editor.trigger.manual': 'Manual',
  'pages.cicd.editor.trigger.manual.tooltip':
    'Allow manual runs from the page / API, with optional input parameters',
  'pages.cicd.editor.trigger.inputs': 'Inputs',
  'pages.cicd.editor.trigger.inputs.add': 'Add input',
  'pages.cicd.editor.trigger.input.code': 'Code',
  'pages.cicd.editor.trigger.input.required': 'Required',
  'pages.cicd.editor.trigger.input.default': 'Default',
  'pages.cicd.editor.trigger.input.options': 'Options',
  'pages.cicd.editor.stage.add': 'Add stage',
  'pages.cicd.editor.stage.rename': 'Rename',
  'pages.cicd.editor.stage.empty': 'No jobs',
  'pages.cicd.editor.stage.name.rule':
    'Stage name must be unique, without whitespace or slashes, at most 32 characters',
  'pages.cicd.editor.stage.remove.title': 'Delete stage "{name}"?',
  'pages.cicd.editor.stage.remove.description':
    'The {n} jobs in this stage will be deleted as well.',
  'pages.cicd.editor.job.addButton': 'Job',
  'pages.cicd.editor.job.script': 'Script job',
  'pages.cicd.editor.job.platform': 'Platform action',
  'pages.cicd.editor.job.add': 'Add {kind}',
  'pages.cicd.editor.job.edit': 'Edit job: {name}',
  'pages.cicd.editor.job.remove.title': 'Delete job "{name}"?',
  'pages.cicd.editor.job.name.tooltip':
    'Starts with a lowercase letter; lowercase letters, digits, underscores and hyphens only',
  'pages.cicd.editor.job.name.rule':
    'Starts with a lowercase letter; lowercase letters, digits, _ and - only; at most 64 characters',
  'pages.cicd.editor.job.name.duplicate': 'A job with this name already exists',
  'pages.cicd.editor.job.image': 'Image',
  'pages.cicd.editor.job.zone': 'Zone',
  'pages.cicd.editor.job.zone.tooltip':
    'Dispatch only to runners in this zone; empty = any',
  'pages.cicd.editor.job.labels': 'Runner labels',
  'pages.cicd.editor.job.cpu': 'CPU',
  'pages.cicd.editor.job.cpu.tooltip': 'e.g. 2, 0.5, 500m',
  'pages.cicd.editor.job.cpu.invalid': 'CPU must look like 2 / 0.5 / 500m',
  'pages.cicd.editor.job.memory': 'Memory',
  'pages.cicd.editor.job.memory.tooltip': 'e.g. 512Mi, 4Gi',
  'pages.cicd.editor.job.memory.invalid': 'Memory must look like 512Mi / 4Gi',
  'pages.cicd.editor.job.if': 'Condition',
  'pages.cicd.editor.job.if.tooltip':
    "Expression such as event == 'push' && branch == 'main'; empty = always run",
  'pages.cicd.editor.job.services': 'Service containers',
  'pages.cicd.editor.job.services.add': 'Add service',
  'pages.cicd.editor.step.addButton': 'Step',
  'pages.cicd.editor.step.script': 'Script',
  'pages.cicd.editor.step.builtin': 'Builtin step',
  'pages.cicd.editor.step.add': 'Add {kind}',
  'pages.cicd.editor.step.edit': 'Edit step: {name}',
  'pages.cicd.editor.step.remove.title': 'Delete step "{name}"?',
  'pages.cicd.editor.step.name.auto': 'Empty = first line of the script',
  'pages.cicd.editor.step.run': 'Script',
  'pages.cicd.editor.step.shell': 'Shell',
  'pages.cicd.editor.step.image.tooltip':
    'Overrides the job image; empty = job image',
  'pages.cicd.editor.step.workingDir': 'Working directory',
  'pages.cicd.editor.step.if': 'Run when',
  'pages.cicd.editor.step.if.tooltip':
    'always(): always run; failure(): run when a previous step failed; success(): run when previous steps succeeded',
  'pages.cicd.editor.step.if.default': 'Previous steps succeeded',
  'pages.cicd.editor.step.continueOnError': 'Continue on error',

  // Builtin steps / platform jobs
  'pages.cicd.builtin.build-image': 'Build image',
  'pages.cicd.builtin.build-image.context': 'Build context',
  'pages.cicd.builtin.build-image.dockerfile': 'Dockerfile',
  'pages.cicd.builtin.build-image.tags': 'Image tags',
  'pages.cicd.builtin.build-image.tags.tooltip':
    'Comma-separated tags; empty = application image and version',
  'pages.cicd.builtin.build-image.build_args': 'Build args',
  'pages.cicd.builtin.build-image.build_args.tooltip':
    'Comma-separated KEY=VALUE pairs',
  'pages.cicd.builtin.build-image.push': 'Push to registry',
  'pages.cicd.builtin.cache': 'Cache',
  'pages.cicd.builtin.cache.key': 'Cache key',
  'pages.cicd.builtin.cache.paths': 'Paths',
  'pages.cicd.builtin.cache.paths.tooltip': 'One per line',
  'pages.cicd.builtin.cache.restore_keys': 'Restore keys',
  'pages.cicd.builtin.cache.restore_keys.tooltip':
    'One prefix per line, up to 5; when the key misses, the most recently used cache matching each prefix is restored in order, and the result is still saved under the key',
  'pages.cicd.builtin.junit-report': 'Test report',
  'pages.cicd.builtin.junit-report.path': 'Report path',
  'pages.cicd.builtin.coverage-report': 'Coverage report',
  'pages.cicd.builtin.coverage-report.path': 'Report path',
  'pages.cicd.builtin.coverage-report.format': 'Format',
  'pages.cicd.builtin.coverage-report.format.tooltip':
    'lcov / cobertura / go / percent; empty = detect from content',
  'pages.cicd.builtin.trivy': 'Image scan',
  'pages.cicd.builtin.trivy.image': 'Image',
  'pages.cicd.builtin.trivy.image.tooltip':
    'Empty = the image built by this job',
  'pages.cicd.builtin.trivy.fail_on': 'Fail on',
  'pages.cicd.builtin.upload-artifact': 'Upload artifact',
  'pages.cicd.builtin.upload-artifact.name': 'Artifact name',
  'pages.cicd.builtin.upload-artifact.name.tooltip':
    'Other jobs of the same run download it by this name; same name overwrites, kept for 7 days',
  'pages.cicd.builtin.upload-artifact.paths': 'Paths',
  'pages.cicd.builtin.download-artifact': 'Download artifact',
  'pages.cicd.builtin.download-artifact.name': 'Artifact name',
  'pages.cicd.builtin.download-artifact.name.tooltip':
    'Must be uploaded by an upstream job (needs) of this run',
  'pages.cicd.builtin.download-artifact.path': 'Extract to',
  'pages.cicd.builtin.download-artifact.path.tooltip':
    'A directory inside the workspace; empty = workspace root',
  'pages.cicd.builtin.deploy': 'Deploy',
  'pages.cicd.builtin.deploy.environment': 'Environment',
  'pages.cicd.builtin.wait': 'Wait',
  'pages.cicd.builtin.wait.seconds': 'Seconds',
  'pages.cicd.builtin.observe': 'Observe',
  'pages.cicd.builtin.observe.timeout': 'Timeout (seconds)',

  // Runs
  'pages.cicd.run.column.number': 'No.',
  'pages.cicd.run.column.pipeline': 'Pipeline',
  'pages.cicd.run.column.ref': 'Branch / tag',
  'pages.cicd.run.column.branch': 'Branch',
  'pages.cicd.run.column.trigger': 'Trigger',
  'pages.cicd.run.column.actor': 'Actor',
  'pages.cicd.run.column.progress': 'Progress',
  'pages.cicd.run.column.duration': 'Duration',
  'pages.cicd.run.column.commit': 'Commit',
  'pages.cicd.run.column.startTime': 'Started',
  'pages.cicd.run.column.finishTime': 'Finished',
  'pages.cicd.run.column.version': 'Version',
  'pages.cicd.run.column.mr': 'Merge request',
  'pages.cicd.run.mine': 'Triggered by me',
  'pages.cicd.run.loadFailed': 'Failed to load the run',
  'pages.cicd.run.release': 'Release',
  'pages.cicd.run.cancelling': 'Cancelling',
  'pages.cicd.run.action.cancel': 'Cancel run',
  'pages.cicd.run.action.rerun': 'Rerun',
  'pages.cicd.run.action.rerunFailed': 'Rerun failed jobs only',
  'pages.cicd.run.cancel.title': 'Cancel run #{number}?',
  'pages.cicd.run.cancel.description':
    'Queued jobs are cancelled immediately; running jobs are told to stop.',
  'pages.cicd.run.cancel.requested': 'Cancellation requested',
  'pages.cicd.run.queuedFor': 'Queued for {text}',
  'pages.cicd.run.queuedHint':
    'Queued for a long time: check for an online runner with matching labels, or whether the project concurrency quota is full.',
  'pages.cicd.run.jobs': 'Jobs',
  'pages.cicd.run.job.title': 'Job',
  'pages.cicd.run.job.pick': 'Select a job in the graph above',
  'pages.cicd.run.job.runner': 'Runner {name}',
  'pages.cicd.run.job.externalRef': 'Open the related release',
  'pages.cicd.run.job.outputs': 'Outputs',
  'pages.cicd.run.job.platform':
    'Platform action {uses}: executed by the platform, no container log',
  'pages.cicd.run.job.waitingExternal':
    'Waiting for an external result (rollout ready / change approval)',
  'pages.cicd.run.job.notStarted.1': 'Waiting for upstream jobs',
  'pages.cicd.run.job.notStarted.2': 'Queued, waiting for a runner',
  'pages.cicd.run.job.notStarted.8':
    'Skipped: upstream failed or the condition was not met',

  // Job graph
  'pages.cicd.graph.noStage': 'Jobs',
  'pages.cicd.graph.empty': 'No jobs',
  'pages.cicd.graph.needs': 'Needs: {needs}',
  'pages.cicd.graph.platform': 'Platform action {uses}',
  'pages.cicd.graph.steps': '{n} steps',
  'pages.cicd.graph.attempt': 'Attempt {n}',

  // Logs
  'pages.cicd.log.allSteps': 'All steps',
  'pages.cicd.log.jobLevel': 'Job',
  'pages.cicd.log.truncated': 'Log exceeded the limit and was truncated',
  'pages.cicd.log.empty': 'No log output',
  'pages.cicd.log.waiting': 'Waiting for log output…',
  'pages.cicd.log.retryHint': 'Connection lost, reconnecting: {error}',
  'pages.cicd.log.restarted':
    '—— Job was re-executed on another node; new output follows ——',
  'pages.cicd.log.reconnect': 'Reconnect',
  'pages.cicd.log.archiveFailed': 'Failed to load the archived log: {error}',
  'pages.cicd.log.retry': 'Retry',
  'pages.cicd.log.state.connecting': 'Connecting',
  'pages.cicd.log.state.open': 'Live',
  'pages.cicd.log.state.retrying': 'Reconnecting',
  'pages.cicd.log.state.ended': 'Ended',
  'pages.cicd.log.state.failed': 'Connection failed',

  // Versions
  'pages.cicd.version.column.name': 'Version',
  'pages.cicd.version.column.image': 'Image',
  'pages.cicd.version.column.envs': 'Deployed to',
  'pages.cicd.version.column.reports': 'Reports',
  'pages.cicd.version.column.commit': 'Commit',
  'pages.cicd.version.notDeployed': 'Not deployed',
  'pages.cicd.version.tests': 'Tests {total} ({failed} failed)',
  'pages.cicd.version.coverage': 'Coverage {percent}%',
  'pages.cicd.version.vulns': 'Vulns critical {critical} / high {high}',
  'pages.cicd.version.releaseTo': 'Release to {env}',

  // Releases
  'pages.cicd.release.column.app': 'Application',
  'pages.cicd.release.column.env': 'Environment',
  'pages.cicd.release.column.version': 'Version',
  'pages.cicd.release.column.actor': 'Actor',
  'pages.cicd.release.column.ticket': 'Approval ticket',
  'pages.cicd.release.column.changes': 'Change requests',
  'pages.cicd.release.column.run': 'Release run',
  'pages.cicd.release.from': 'from {version}',
  'pages.cicd.release.loadFailed': 'Failed to load the release',
  'pages.cicd.release.openRun': 'Open run',
  'pages.cicd.release.runJobs': 'Release pipeline',
  'pages.cicd.release.action.release': 'Release',
  'pages.cicd.release.action.rollback.tooltip':
    'Roll back to a previous version',
  'pages.cicd.release.action.cancel': 'Cancel release',
  'pages.cicd.release.cancel.title': 'Cancel this release?',
  'pages.cicd.release.cancel.description.approval':
    'The approval ticket will be withdrawn.',
  'pages.cicd.release.cancel.description.running':
    'The release run is cancelled; changes already applied to the cluster are not rolled back automatically.',
  'pages.cicd.release.cancel.requested': 'Cancellation requested',
  'pages.cicd.release.submitted': 'Release started',
  'pages.cicd.release.submittedApproval':
    'Submitted for approval; it runs automatically once approved',
  'pages.cicd.release.pendingApproval.hint':
    'Waiting for approval: the release is queued automatically once approved; see the ticket for progress.',
  'pages.cicd.release.step.approval': 'Approval',
  'pages.cicd.release.step.queued': 'Queued',
  'pages.cicd.release.step.deploy': 'Deploy & observe',
  'pages.cicd.release.step.done': 'Done',
  'pages.cicd.release.target.cluster': 'Cluster / namespace',
  'pages.cicd.release.target.workload': 'Workload',
  'pages.cicd.release.target.image': 'Image',
  'pages.cicd.release.target.clusterApproval':
    'Cluster requires change approval',
  'pages.cicd.release.modal.title': '{app} → {env}',
  'pages.cicd.release.modal.ok': 'Start',
  'pages.cicd.release.modal.pickVersion': 'Select the version to release',
  'pages.cicd.release.modal.pickRelease':
    'Select the previous release to roll back to',
  'pages.cicd.release.modal.configOnly':
    'Keep the current version ({version}) and apply only the latest environment binding configuration',
  'pages.cicd.release.modal.locked':
    'The environment is locked; releases are blocked',
  'pages.cicd.release.modal.promotionBlocked': 'Promotion order not satisfied',
  'pages.cicd.release.modal.skipPromotion':
    'I confirm skipping the promotion check (audited)',
  'pages.cicd.release.modal.approval':
    'This environment requires approval: a ticket ({template}) is created and the release runs once approved',
  'pages.cicd.release.modal.configChanged':
    'The environment binding configuration differs from the last release and is applied as well',
  'pages.cicd.release.modal.ready': 'Preview ready',
  'pages.cicd.release.modal.help.title': 'How is a release executed?',
  'pages.cicd.release.modal.help.body':
    'A release is a run of the release pipeline: deploy (set image / apply manifests / Helm), then observe the workload until ready; everything runs as you through the container platform, and clusters with change approval turn it into a change request.',

  // Statistics
  'pages.cicd.stats.days': 'Last {n} days',
  'pages.cicd.stats.allProjects': 'All projects',
  'pages.cicd.stats.allPipelines': 'All pipelines',
  'pages.cicd.stats.timezone': 'Daily ({tz})',
  'pages.cicd.stats.total': 'Runs',
  'pages.cicd.stats.successRate': 'Success rate',
  'pages.cicd.stats.failed': 'Failed {n} · cancelled {cancelled}',
  'pages.cicd.stats.p50': 'Median duration',
  'pages.cicd.stats.p50.tooltip':
    'Median duration of successful runs from start to finish',
  'pages.cicd.stats.p95': 'P95 duration',
  'pages.cicd.stats.queue': 'Average queue',
  'pages.cicd.stats.queue.tooltip':
    'Average wait from creation to the first job starting; high values indicate too few runners or a small quota',
  'pages.cicd.stats.releases': 'Releases',
  'pages.cicd.stats.releaseRate': 'Success rate {rate}',
  'pages.cicd.stats.trend': 'Daily trend',
  'pages.cicd.stats.other': 'Other',
  'pages.cicd.stats.byFailureClass': 'Failure classes',
  'pages.cicd.stats.byTrigger': 'Triggers',
  'pages.cicd.stats.topFailedJobs': 'Most failing jobs',

  // Projects
  'pages.cicd.project.create': 'Create project',
  'pages.cicd.project.edit.title': 'Edit project: {name}',
  'pages.cicd.project.column.code': 'Code',
  'pages.cicd.project.column.level': 'My level',
  'pages.cicd.project.column.apps': 'Applications',
  'pages.cicd.project.column.pipelines': 'Pipelines',
  'pages.cicd.project.column.maxConcurrent': 'Concurrency',
  'pages.cicd.project.column.retentionDays': 'Retention',
  'pages.cicd.project.days': '{n} days',
  'pages.cicd.project.manage': 'Manage',
  'pages.cicd.project.myLevel': 'My level: {level}',
  'pages.cicd.project.loadFailed': 'Failed to load the project',
  'pages.cicd.project.form.code.tooltip':
    'Starts with a lowercase letter; letters, digits and hyphens; 2-32 characters; immutable after creation (namespace templates refer to it)',
  'pages.cicd.project.form.code.rule':
    'Starts with a lowercase letter; lowercase letters, digits and hyphens only; 2-32 characters',
  'pages.cicd.project.form.maxConcurrent.tooltip':
    'Maximum concurrent runs; the rest wait in the queue',
  'pages.cicd.project.form.retentionDays.tooltip':
    'Days to keep run and release records',
  'pages.cicd.project.form.cacheEnabled': 'Dependency cache',
  'pages.cicd.project.form.cacheEnabled.tooltip':
    'When off, jobs in this project no longer use the build cache',
  'pages.cicd.project.form.cacheQuota': 'Cache quota (MiB)',
  'pages.cicd.project.form.cacheQuota.tooltip':
    'Upper bound of build cache usage; empty = server default (10240 MiB)',
  'pages.cicd.project.delete.title': 'Delete project "{name}"?',
  'pages.cicd.project.delete.description':
    'Projects with applications or pipelines cannot be deleted.',
  'pages.cicd.project.tab.envs': 'Environments',
  'pages.cicd.project.tab.credentials': 'Project credentials',
  'pages.cicd.project.tab.scope': 'Data scope',

  // Environments
  'pages.cicd.env.create': 'Create environment',
  'pages.cicd.env.edit.title': 'Edit environment: {name}',
  'pages.cicd.env.column.class': 'Class',
  'pages.cicd.env.column.position': 'Order',
  'pages.cicd.env.form.name.tooltip':
    'Starts with a lowercase letter; letters, digits and hyphens; immutable after creation',
  'pages.cicd.env.form.name.rule':
    'Starts with a lowercase letter; lowercase letters, digits and hyphens only; at most 32 characters',
  'pages.cicd.env.form.class.tooltip':
    'Production environments require approval by default; the promotion check looks at the previous environment in order',
  'pages.cicd.env.form.position.tooltip':
    'Promotion goes in ascending order: a version must have been released to the previous environment first',
  'pages.cicd.env.form.approval.tooltip':
    'Default for this class: {default}; can be overridden',
  'pages.cicd.env.form.approvalTemplate': 'Approval ticket template',
  'pages.cicd.env.form.approvalTemplate.tooltip':
    'A ticket of this template is created on behalf of the requester; its required fields must be fillable by the system',
  'pages.cicd.env.targets': 'Deployment targets',
  'pages.cicd.env.targets.required': 'At least one deployment target',
  'pages.cicd.env.target.cluster': 'Cluster',
  'pages.cicd.env.target.namespace': 'Namespace',
  'pages.cicd.env.target.namespace.hint': `The namespace may use \${PROJECT} (project code), \${ENV} (environment name) and \${APP} (application name)`,
  'pages.cicd.env.target.add': 'Add target',
  'pages.cicd.env.delete.title': 'Delete environment "{name}"?',
  'pages.cicd.env.delete.description':
    'Environments with bound applications cannot be deleted.',

  // Data scope
  'pages.cicd.scope.hint':
    'Data scope is stored on roles: pick a role and set its level in this project (View / Develop / Release / Admin); a user gets the highest level of all enabled roles.',
  'pages.cicd.scope.pickRole': 'Select a role',
  'pages.cicd.scope.noAccess': 'No access',
  'pages.cicd.scope.empty': 'This role has no data scope in any project yet',

  // Credentials
  'pages.cicd.credential.create': 'Create credential',
  'pages.cicd.credential.edit.title': 'Edit credential: {name}',
  'pages.cicd.credential.column.name': 'Variable',
  'pages.cicd.credential.column.kind': 'Kind',
  'pages.cicd.credential.column.protected': 'Protected',
  'pages.cicd.credential.global': 'Global',
  'pages.cicd.credential.form.name.tooltip':
    'Injected into jobs as an environment variable: letters, digits and underscores, starting with a letter or underscore; must not start with REBORN_ / CI_',
  'pages.cicd.credential.form.name.rule':
    'Starts with a letter or underscore; letters, digits and underscores only; at most 64 characters',
  'pages.cicd.credential.form.username': 'Username',
  'pages.cicd.credential.form.username.tooltip':
    'Also injected as <VARIABLE>_USERNAME',
  'pages.cicd.credential.form.secret': 'Secret',
  'pages.cicd.credential.form.secret.tooltip':
    'Write-only; occurrences in logs are masked',
  'pages.cicd.credential.form.secret.keep':
    'Leave empty to keep the current value',
  'pages.cicd.credential.form.protected.tooltip':
    'Injected only into runs of protected branches / tags and releases to production environments; merge requests never get it',
  'pages.cicd.credential.delete.title': 'Delete credential "{name}"?',
  'pages.cicd.credential.delete.description':
    'Runs referencing it no longer receive the variable.',

  // Integrations
  'pages.cicd.integration.tab.scm': 'Code sources',
  'pages.cicd.integration.tab.registry': 'Registries',
  'pages.cicd.integration.tab.credential': 'Global credentials',
  'pages.cicd.integration.tab.webhook': 'Webhook deliveries',
  'pages.cicd.scm.create': 'Create code source',
  'pages.cicd.scm.edit.title': 'Edit code source: {name}',
  'pages.cicd.scm.column.kind': 'Kind',
  'pages.cicd.scm.column.baseUrl': 'Instance URL',
  'pages.cicd.scm.column.token': 'Token',
  'pages.cicd.scm.column.webhookUrl': 'Delivery URL',
  'pages.cicd.scm.column.apps': 'Applications',
  'pages.cicd.scm.tokenSet': 'Configured',
  'pages.cicd.scm.tokenMissing': 'Missing',
  'pages.cicd.scm.form.baseUrl.tooltip':
    'e.g. https://gitlab.example.com; for GitHub use https://github.com or your enterprise URL',
  'pages.cicd.scm.form.token': 'Access token',
  'pages.cicd.scm.form.token.tooltip':
    'Used to read repositories, create webhooks and report commit statuses; write-only',
  'pages.cicd.scm.form.webhookSecret': 'Webhook secret',
  'pages.cicd.scm.form.webhookSecret.tooltip':
    'Signing secret for deliveries; empty = generated by the platform',
  'pages.cicd.scm.form.webhookSecret.auto': 'Leave empty to generate',
  'pages.cicd.scm.form.caCert': 'Self-signed CA (PEM)',
  'pages.cicd.scm.form.caCert.tooltip':
    'Required when the instance uses a self-signed certificate',
  'pages.cicd.scm.test': 'Test connection',
  'pages.cicd.scm.testing': 'Testing…',
  'pages.cicd.scm.test.ok': 'Connected; token account: {login}',
  'pages.cicd.scm.test.failed': 'Connection failed',
  'pages.cicd.scm.delete.title': 'Delete code source "{name}"?',
  'pages.cicd.scm.delete.description':
    'Code sources referenced by applications cannot be deleted.',
  'pages.cicd.registry.create': 'Create registry',
  'pages.cicd.registry.edit.title': 'Edit registry: {name}',
  'pages.cicd.registry.column.kind': 'Kind',
  'pages.cicd.registry.column.server': 'Server',
  'pages.cicd.registry.form.server.tooltip':
    'Push address host[:port], e.g. harbor.example.com',
  'pages.cicd.registry.form.prefix': 'Path prefix',
  'pages.cicd.registry.form.prefix.tooltip':
    'e.g. reborn/: image reference = server/prefix/image path',
  'pages.cicd.registry.form.secret': 'Password',
  'pages.cicd.registry.form.insecure': 'Allow insecure',
  'pages.cicd.registry.form.insecure.tooltip': 'HTTP or self-signed registries',
  'pages.cicd.registry.anonymous': 'Anonymous',
  'pages.cicd.registry.delete.title': 'Delete registry "{name}"?',
  'pages.cicd.registry.delete.description':
    'Registries referenced by applications cannot be deleted.',
  'pages.cicd.webhook.column.result': 'Result',
  'pages.cicd.webhook.column.event': 'Event',
  'pages.cicd.webhook.column.reason': 'Runs / reason',
  'pages.cicd.webhook.column.deliveryId': 'Delivery ID',
  'pages.cicd.webhook.replay': 'Replay',
  'pages.cicd.webhook.replay.title': 'Replay this delivery?',
  'pages.cicd.webhook.replay.description':
    'The stored payload is matched and triggered again; runs already triggered are not revoked.',
  'pages.cicd.webhook.replayed': 'Replayed',

  // Runners
  'pages.cicd.runner.create': 'Register runner',
  'pages.cicd.runner.edit.title': 'Edit runner: {name}',
  'pages.cicd.runner.column.online': 'Status',
  'pages.cicd.runner.column.executor': 'Executor',
  'pages.cicd.runner.column.zone': 'Zone',
  'pages.cicd.runner.column.labels': 'Labels',
  'pages.cicd.runner.column.project': 'Scope',
  'pages.cicd.runner.column.load': 'Load',
  'pages.cicd.runner.column.load.tooltip': 'Running / capacity',
  'pages.cicd.runner.column.lastSeen': 'Last heartbeat',
  'pages.cicd.runner.column.hostname': 'Hostname',
  'pages.cicd.runner.column.agentVersion': 'Version',
  'pages.cicd.runner.column.maintenance': 'Maintenance',
  'pages.cicd.runner.online': 'Online',
  'pages.cicd.runner.offline': 'Offline',
  'pages.cicd.runner.neverSeen': 'Never connected',
  'pages.cicd.runner.global': 'Global',
  'pages.cicd.runner.form.zone.tooltip':
    'Jobs with runs_on.zone are dispatched only to runners in that zone',
  'pages.cicd.runner.form.zone.rule':
    'Starts with a letter or digit; letters, digits, dots, underscores and hyphens only; at most 64 characters',
  'pages.cicd.runner.form.zone.placeholder': 'e.g. cn-east',
  'pages.cicd.runner.form.labels.tooltip':
    'A job is dispatched only if all its runs_on.labels are present, e.g. docker, arm64',
  'pages.cicd.runner.form.project.tooltip':
    "Project-dedicated runners claim only that project's jobs; empty = global",
  'pages.cicd.runner.form.enabled.tooltip':
    'Disabled runners get no new jobs; running jobs keep reporting',
  'pages.cicd.runner.form.maintenance.tooltip':
    'Maintenance: finish current jobs, claim no new ones',
  'pages.cicd.runner.disable.title': 'Disable runner "{name}"?',
  'pages.cicd.runner.disable.description':
    'No new jobs are dispatched; running jobs finish normally.',
  'pages.cicd.runner.resetToken': 'Reset token',
  'pages.cicd.runner.resetToken.title': 'Reset the token of "{name}"?',
  'pages.cicd.runner.resetToken.description':
    'The old token is invalid immediately; restart the runner with the new one.',
  'pages.cicd.runner.delete.title': 'Delete runner "{name}"?',
  'pages.cicd.runner.delete.description':
    'Its token is invalid immediately; jobs running on it are marked "unknown" once the lease expires.',
  'pages.cicd.runner.token.title.create': 'Runner "{name}" registered',
  'pages.cicd.runner.token.title.reset': 'New token for runner "{name}"',
  'pages.cicd.runner.token.label':
    'Runner token (injected as an environment variable at startup)',
  'pages.cicd.runner.token.warning.reset':
    'The previous token is invalid immediately',
  'pages.cicd.runner.token.snippet':
    'On the runner host (docker and git required):',

  // Overview / maintenance
  'pages.cicd.overview.queued': 'Queued jobs',
  'pages.cicd.overview.oldestQueued': 'Oldest waiting {text}',
  'pages.cicd.overview.noQueue': 'No backlog',
  'pages.cicd.overview.running': 'Running jobs',
  'pages.cicd.overview.runners': 'Runners online',
  'pages.cicd.overview.capacity': 'Capacity {n}',
  'pages.cicd.overview.unknown': 'Unknown',
  'pages.cicd.overview.unknown.tooltip':
    'Jobs whose runner lost contact and lease expired',
  'pages.cicd.overview.runs24h': 'Runs (24h)',
  'pages.cicd.overview.infra24h': 'Infra failures (24h)',
  'pages.cicd.overview.infra24h.tooltip':
    'Infrastructure failures (image pull, runner lost, cluster unreachable…)',
  'pages.cicd.overview.releases24h': 'Releases (24h)',
  'pages.cicd.overview.releaseFailed': '{n} failed, success rate {rate}',
  'pages.cicd.maintenance.title': 'Maintenance mode',
  'pages.cicd.maintenance.state.on': 'On: new triggers are rejected',
  'pages.cicd.maintenance.state.off': 'Off',
  'pages.cicd.maintenance.help':
    'While on, new triggers (manual / webhook / schedule / API) are rejected with a hint; runs in progress continue. Use it for engine upgrades or database maintenance.',
  'pages.cicd.maintenance.noPermission':
    'Requires the "Maintenance mode" permission',
  'pages.cicd.maintenance.confirm.title': 'Turn on maintenance mode?',
  'pages.cicd.maintenance.confirm.description':
    'All new triggers are rejected with the reason shown to users.',
  'pages.cicd.maintenance.reason': 'Reason (shown to users)',
  'pages.cicd.maintenance.on': 'Maintenance mode is on',
  'pages.cicd.maintenance.off': 'Maintenance mode is off',
};
