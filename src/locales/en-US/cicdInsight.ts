/** CI/CD P2: overview metrics / probe / feature flags / drift / AI / artifacts / change marks */
export default {
  // P2:cicdInsight keys
  'permission.cicd.overview.features': 'Feature flags',
  'permission.cicd.pipeline.generate': 'AI pipeline generation',
  'permission.cicd.run.explain': 'AI failure explanation',

  'pages.cicd.error.featureDisabled':
    'This feature has been turned off by an administrator',
  'pages.cicd.error.aiUnavailable': 'The AI assistant is currently unavailable',

  // Overview: new metrics
  'pages.cicd.overview.queueWait': 'Queue wait (1h)',
  'pages.cicd.overview.queueWait.tooltip':
    'Average time jobs started in the last hour waited in the queue',
  'pages.cicd.overview.queueWait.p95': 'P95 {text}',
  'pages.cicd.overview.infraRate24h': 'Infra failure rate (24h)',
  'pages.cicd.overview.infraRate24h.tooltip':
    'Share of jobs finished in the last 24 hours that failed for infrastructure reasons',
  'pages.cicd.overview.releaseRate7d': 'Release success rate (7d)',
  'pages.cicd.overview.releaseRate7d.tooltip':
    'Share of releases finished in the last 7 days that succeeded',
  'pages.cicd.overview.capacityUsed': 'Capacity in use',
  'pages.cicd.overview.capacityUsed.tooltip':
    'Running jobs / total runner capacity',
  'pages.cicd.overview.policyBlocks24h': 'Policy blocks (24h)',
  'pages.cicd.overview.policyBlocks24h.tooltip':
    'Times a policy blocked an action in the last 24 hours',

  // Probe
  'pages.cicd.probe.title': 'Platform probe',
  'pages.cicd.probe.help':
    'Pick a tiny pipeline to run automatically at an interval as its owner, so platform problems are found before users hit them; results show here.',
  'pages.cicd.probe.enabled': 'Enable probe',
  'pages.cicd.probe.pipeline': 'Probe pipeline',
  'pages.cicd.probe.pipeline.placeholder':
    'Search pipelines (enabled, non-release)',
  'pages.cicd.probe.interval': 'Interval (minutes)',
  'pages.cicd.probe.lastRun': 'Last run',
  'pages.cicd.probe.noRun': 'Not run yet',
  'pages.cicd.probe.successRate24h': '24h success rate',
  'pages.cicd.probe.saved': 'Probe settings saved',
  'pages.cicd.probe.featureOff':
    'The probe feature is turned off; settings will not take effect',

  // Feature flags
  'pages.cicd.features.title': 'Feature flags',
  'pages.cicd.features.help':
    'Turning a feature off hides its entry points and rejects related actions; existing data is kept and comes back when re-enabled.',
  'pages.cicd.features.key.kubernetes_executor': 'Kubernetes executor',
  'pages.cicd.features.key.policy': 'Policy governance',
  'pages.cicd.features.key.debug_terminal': 'Debug terminal',
  'pages.cicd.features.key.form_manifest': 'Form-generated manifests',
  'pages.cicd.features.key.release_train': 'Release trains',
  'pages.cicd.features.key.ai': 'AI assistant',
  'pages.cicd.features.key.probe': 'Platform probe',
  'pages.cicd.features.confirm.title': 'Turn off "{name}"?',
  'pages.cicd.features.confirm.description':
    'Its entry points will be hidden and actions that use it will be rejected.',
  'pages.cicd.features.saved': 'Feature flags updated',
  'pages.cicd.features.noPermission': 'Requires the "Feature flags" permission',

  // Pipeline template ref / upgrade
  'pages.cicd.pipeline.template': 'Template',
  'pages.cicd.pipeline.template.upgrade.available':
    'Template {ref} has a newer released version available.',
  'pages.cicd.pipeline.template.upgrade.action': 'Upgrade template',
  'pages.cicd.pipeline.template.upgrade.confirm.title':
    'Upgrade to the latest template version?',
  'pages.cicd.pipeline.template.upgrade.confirm.description':
    'The definition is re-rendered with the saved template parameters and replaced; the previous definition stays in Revision history.',
  'pages.cicd.pipeline.template.upgraded':
    'Upgraded to the latest template version',
  'pages.cicd.template.canary': 'Canary',

  // AI: generate pipeline
  'pages.cicd.assist.generate': 'Generate with AI',
  'pages.cicd.assist.generate.title': 'Generate a pipeline with AI',
  'pages.cicd.assist.generate.hint':
    'Describe the pipeline you want (what it does, how it tests, builds and deploys). The assistant produces YAML that is lint-checked before you accept it; credentials and variable values are never sent.',
  'pages.cicd.assist.generate.description': 'Description',
  'pages.cicd.assist.generate.description.placeholder':
    'e.g. Go service: run unit tests, build and push an image, then deploy to dev',
  'pages.cicd.assist.generate.language': 'Primary language',
  'pages.cicd.assist.generate.deployEnv': 'Deploy environment',
  'pages.cicd.assist.generate.run': 'Generate',
  'pages.cicd.assist.generate.regenerate': 'Regenerate',
  'pages.cicd.assist.generate.apply': 'Use it',
  'pages.cicd.assist.generate.notes': 'Assistant notes',
  'pages.cicd.assist.generate.lintOk': 'Lint passed',
  'pages.cicd.assist.generate.lintIssues':
    'Lint failed ({n} issues); fix them after applying',
  'pages.cicd.assist.generate.applied': 'Filled into the definition',
  'pages.cicd.assist.generate.drawerHint':
    'The pipeline will be created with the AI-generated definition',
  'pages.cicd.assist.generate.projectRequired': 'Select a project first',

  // AI: explain failure
  'pages.cicd.assist.explain': 'Analyze with AI',
  'pages.cicd.assist.explain.title': 'Failure analysis #{number}',
  'pages.cicd.assist.explain.loading':
    'Reading the failed job steps and log tail…',
  'pages.cicd.assist.explain.conclusion': 'Conclusion',
  'pages.cicd.assist.explain.causes': 'Likely causes',
  'pages.cicd.assist.explain.fixes': 'Suggested fixes',
  'pages.cicd.assist.explain.links': 'Related links',
  'pages.cicd.assist.explain.retry': 'Analyze again',
  'pages.cicd.assist.category.user': 'Code / tests',
  'pages.cicd.assist.category.config': 'Definition / config',
  'pages.cicd.assist.category.policy': 'Policy block',
  'pages.cicd.assist.category.infra': 'Platform issue',
  'pages.cicd.assist.category.waiting': 'Waiting',

  // Drift
  'pages.cicd.drift.tag': 'Drift',
  'pages.cicd.drift.expected': 'Expected image',
  'pages.cicd.drift.actual': 'Actual image',
  'pages.cicd.drift.checkedAt': 'Checked at',
  'pages.cicd.drift.unknown': 'unavailable',
  'pages.cicd.drift.check': 'Check drift',
  'pages.cicd.drift.check.tooltip':
    'Compare the image released to each environment with what the cluster is actually running (also scanned automatically every 10 minutes)',
  'pages.cicd.drift.checked': 'Checked {n} environments, {drifted} drifted',

  // Run artifacts
  'pages.cicd.run.artifacts': 'Artifacts',
  'pages.cicd.run.artifacts.hint':
    'Produced by upload-artifact steps; archives are kept by the engine and cleaned up on expiry. Only metadata is shown here.',
  'pages.cicd.run.artifact.name': 'Name',
  'pages.cicd.run.artifact.job': 'Job',
  'pages.cicd.run.artifact.size': 'Size',
  'pages.cicd.run.artifact.entries': 'Entries',
  'pages.cicd.run.artifact.expire': 'Expires',

  // Monitor: change marks
  'pages.monitor.alert.changeMark.release': 'Release',
  'pages.monitor.alert.changeMark.rollback': 'Rollback',
  'pages.monitor.alert.changeMark.view': 'View',
};
