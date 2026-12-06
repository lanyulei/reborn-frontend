/** CI/CD P2: release trains / batches / host deploy / form manifest */
export default {
  'menu.cicd.release-train-detail': 'Release Train Detail',
  'permission.cicd.release.train': 'Manage release trains',
  'permission.cicd.release.resume': 'Resume batched release',

  'enum.cicd.deployMethod.4': 'Form-generated manifest',
  'enum.cicd.deployMethod.5': 'Host (job template)',
  'enum.cicd.trainStatus.1': 'Draft',
  'enum.cicd.trainStatus.2': 'Pending approval',
  'enum.cicd.trainStatus.3': 'Running',
  'enum.cicd.trainStatus.4': 'Paused between batches',
  'enum.cicd.trainStatus.5': 'Succeeded',
  'enum.cicd.trainStatus.6': 'Failed',
  'enum.cicd.trainStatus.7': 'Cancelled',
  'enum.cicd.trainStatus.8': 'Rejected',

  'pages.cicd.release.tab.releases': 'Releases',
  'pages.cicd.release.tab.trains': 'Release trains',
  'pages.cicd.release.column.train': 'Release train',
  'pages.cicd.release.action.resume': 'Continue next batch',
  'pages.cicd.release.batchWaiting.hint':
    'Current batch finished; waiting for confirmation to deploy the next batch of targets',
  'pages.cicd.release.resume.title': 'Deploy the next batch?',
  'pages.cicd.release.resume.description':
    'The same image will be applied to the next batch of targets.',
  'pages.cicd.release.resume.done': 'Next batch started',

  'pages.cicd.train.create': 'New release train',
  'pages.cicd.train.edit.title': 'Edit release train: {title}',
  'pages.cicd.train.loadFailed': 'Failed to load release train',
  'pages.cicd.train.column.title': 'Title',
  'pages.cicd.train.column.batch': 'Batch',
  'pages.cicd.train.column.batches': 'Batches',
  'pages.cicd.train.column.release': 'Release',
  'pages.cicd.train.column.error': 'Error',
  'pages.cicd.train.filter.mine': 'Started by me',
  'pages.cicd.train.batchProgress': 'Batch {current} / {total}',
  'pages.cicd.train.batchNo': 'Batch {n}',
  'pages.cicd.train.batchApps': '{n} app(s)',
  'pages.cicd.train.batchPrefix': 'Batch',
  'pages.cicd.train.releaseMark': 'Train · batch {n}',
  'pages.cicd.train.openTrain': 'Open release train',
  'pages.cicd.train.openRelease': 'Open release',
  'pages.cicd.train.items': 'Items',
  'pages.cicd.train.items.add': 'Add application',
  'pages.cicd.train.items.required': 'At least one item',
  'pages.cicd.train.items.duplicateApp':
    'Each application may appear only once',
  'pages.cicd.train.items.hint':
    'Items in the same batch run in parallel, batches run in order; any failure stops the remaining batches. Applications must already be bound to the environment.',
  'pages.cicd.train.item.pending': 'Pending',
  'pages.cicd.train.form.hint':
    'A release train bundles releases of several applications to one environment into a single preview and a single approval (when the environment requires it), executed batch by batch.',
  'pages.cicd.train.form.pauseBetween': 'Pause between batches',
  'pages.cicd.train.form.pauseBetween.tooltip':
    'Pause after each batch until someone confirms "Continue next batch"',
  'pages.cicd.train.action.preview': 'Preview',
  'pages.cicd.train.action.submit': 'Submit',
  'pages.cicd.train.action.resume': 'Continue next batch',
  'pages.cicd.train.action.cancel': 'Cancel train',
  'pages.cicd.train.action.rollback': 'Roll back',
  'pages.cicd.train.submit.title': 'Submit this release train?',
  'pages.cicd.train.submit.description':
    'If the environment requires approval, an approval ticket is created and execution starts once approved; otherwise batch 1 starts immediately.',
  'pages.cicd.train.submitted': 'Submitted',
  'pages.cicd.train.resume.title': 'Continue with batch {n}?',
  'pages.cicd.train.resume.description':
    'The next batch of items will start deploying.',
  'pages.cicd.train.resumed': 'Resumed',
  'pages.cicd.train.cancel.title': 'Cancel this release train?',
  'pages.cicd.train.cancel.description':
    'In-progress releases are cancelled on a best-effort basis; completed items are not rolled back automatically.',
  'pages.cicd.train.cancelled': 'Cancellation requested',
  'pages.cicd.train.rollback.title': 'Roll back this release train?',
  'pages.cicd.train.rollback.description':
    'Creates a rollback release for each successfully released item in reverse batch order (each follows the normal release flow, including approval).',
  'pages.cicd.train.rollback.done': '{n} rollback release(s) created',
  'pages.cicd.train.rollback.partial': 'Some items could not be rolled back',
  'pages.cicd.train.pendingApproval.hint':
    'Execution starts automatically once approved',
  'pages.cicd.train.paused.hint':
    'Batch {n} finished; waiting for confirmation to continue with the next batch',
  'pages.cicd.train.preview.title': 'Preview: {title}',
  'pages.cicd.train.preview.approval':
    'The environment requires approval; one "{template}" ticket will be created for the whole train',
  'pages.cicd.train.preview.summary': '{items} item(s) in {batches} batch(es)',

  'pages.cicd.workbench.trains': 'Release trains',

  'pages.cicd.project.form.retentionDaysMr': 'MR run retention (days)',
  'pages.cicd.project.form.retentionDaysMr.tooltip':
    'Retention for runs triggered by merge requests (default 30; other runs follow the retention period)',
  'pages.cicd.env.target.kind.k8s': 'Kubernetes',
  'pages.cicd.env.target.kind.host': 'Host',
  'pages.cicd.env.target.jobTemplate': 'Job template',
  'pages.cicd.env.target.params.key': 'Parameter',
  'pages.cicd.env.target.params.add': 'Add parameter mapping',
  'pages.cicd.env.target.params.hint':
    'Template parameter → value; values may use: {vars}',
  'pages.cicd.env.batch': 'Batched deployment',
  'pages.cicd.env.batchSize': 'Targets per batch',
  'pages.cicd.env.batchSize.tooltip':
    'How many targets to deploy per batch when there are several; 0 = all at once',
  'pages.cicd.env.batchPause': 'Pause between batches',
  'pages.cicd.env.batchPause.tooltip':
    'Wait for manual "Continue next batch" after each batch; only applies when batching',
  'pages.cicd.env.batchTag': '{n} per batch',
  'pages.cicd.env.batchTag.pause': '{n} per batch · pause between',

  'pages.cicd.appEnv.hostUnavailable': 'host apps with a host target only',
  'pages.cicd.appEnv.host.hint':
    'Releases run the job template of the environment host target; image / version / artifact are injected through the parameter mapping.',
  'pages.cicd.appEnv.form.hint':
    'Releases generate and apply a standard Deployment + Service manifest from the fields below (label app=<app name>, image = release image).',
  'pages.cicd.appEnv.form.replicas': 'Replicas',
  'pages.cicd.appEnv.form.port': 'Service port',
  'pages.cicd.appEnv.form.targetPort': 'Container port',
  'pages.cicd.appEnv.form.targetPort.tooltip': 'Empty = same as Service port',
  'pages.cicd.appEnv.form.targetPort.same': 'Same as Service port',
  'pages.cicd.appEnv.form.serviceType': 'Service type',
  'pages.cicd.appEnv.form.cpu': 'CPU',
  'pages.cicd.appEnv.form.memory': 'Memory',
  'pages.cicd.appEnv.form.resources.tooltip':
    'requests = limits, Kubernetes quantity (e.g. 500m / 256Mi); empty = unlimited',
  'pages.cicd.appEnv.form.healthPath': 'Health check path',
  'pages.cicd.appEnv.form.healthPath.tooltip':
    'HTTP path for readiness / liveness probes; empty = no probes',
  'pages.cicd.appEnv.form.env': 'Container environment variables',
  'pages.cicd.appEnv.form.env.tooltip': `Values may use \${IMAGE} \${VERSION} \${APP} \${ENV} \${PROJECT} \${NAMESPACE}`,
};
