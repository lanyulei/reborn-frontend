/** CI/CD P3 release side: progressive delivery (canary / blue-green), GitOps deploy, automatic rollback */
export default {
  'permission.cicd.app.gitops_external': 'Bind external config repo',
  'pages.cicd.error.gitopsForbidden':
    'The config repo is not the app\'s own repository. Saving needs an administrator or the "Bind external config repo" permission',
  'pages.cicd.gitops.external.hint':
    'When the config repo differs from the app\'s code repo, saving needs the "Bind external config repo" permission: commits are made with the code source token, not your own identity.',
  'permission.cicd.release.promote': 'Promote canary / blue-green',
  'permission.cicd.release.abort_rollout': 'Abort canary / blue-green',
  'enum.cicd.deployMethod.6': 'GitOps (commit to config repo)',
  'pages.cicd.error.rolloutState':
    'The release cannot be promoted or aborted right now',
  'pages.cicd.error.rolloutsNotInstalled':
    'Argo Rollouts is not installed in the target cluster',

  'pages.cicd.rollout.title': 'Rollout progress',
  'pages.cicd.rollout.strategy.rolling': 'Rolling update',
  'pages.cicd.rollout.strategy.canary': 'Canary',
  'pages.cicd.rollout.strategy.bluegreen': 'Blue-green',
  'pages.cicd.rollout.phase.progressing': 'Progressing',
  'pages.cicd.rollout.phase.paused': 'Paused',
  'pages.cicd.rollout.phase.healthy': 'Healthy',
  'pages.cicd.rollout.phase.degraded': 'Degraded',
  'pages.cicd.rollout.step.setWeight': 'Traffic {n}%',
  'pages.cicd.rollout.step.pause': 'Pause {text}',
  'pages.cicd.rollout.step.pauseManual': 'Wait for manual promotion',
  'pages.cicd.rollout.step.analysis': 'Analysis',
  'pages.cicd.rollout.step.other': 'Other step',
  'pages.cicd.rollout.weight': 'New version traffic',
  'pages.cicd.rollout.waiting': 'Waiting for manual promotion',
  'pages.cicd.rollout.column.phase': 'Phase',
  'pages.cicd.rollout.column.step': 'Step',
  'pages.cicd.rollout.column.ready': 'Ready / desired',
  'pages.cicd.rollout.column.message': 'Message',
  'pages.cicd.rollout.action.promote': 'Promote',
  'pages.cicd.rollout.action.promoteFull': 'Promote fully',
  'pages.cicd.rollout.action.abort': 'Abort',
  'pages.cicd.rollout.promote.done': 'Promoted',
  'pages.cicd.rollout.promoteFull.title':
    'Skip the remaining steps and go to 100%?',
  'pages.cicd.rollout.promoteFull.description':
    'The new version takes all traffic immediately; the remaining weight and pause steps are skipped.',
  'pages.cicd.rollout.promoteFull.done': 'Fully promoted',
  'pages.cicd.rollout.abort.title': 'Abort this rollout?',
  'pages.cicd.rollout.abort.description':
    'Every target returns to the stable version, which keeps serving traffic; this release ends as failed.',
  'pages.cicd.rollout.abort.done': 'Aborted',
  'pages.cicd.rollout.changeSubmitted':
    'The target cluster requires change approval: a change request was submitted and takes effect once executed',
  'pages.cicd.rollout.lastAction': 'Last action: {user} {action} · {time}',
  'pages.cicd.rollout.lastAction.promote': 'promoted',
  'pages.cicd.rollout.lastAction.promote-full': 'promoted fully',
  'pages.cicd.rollout.lastAction.abort': 'aborted',
  'pages.cicd.rollout.lastAction.changes':
    'Change requests (effective once executed)',
  'pages.cicd.rollout.form.strategy': 'Release strategy',
  'pages.cicd.rollout.form.steps': 'Canary steps',
  'pages.cicd.rollout.form.steps.hint':
    'Up to 20 steps; pause 0 seconds = wait for manual promotion. Leave empty for the default: 20% → wait for manual promotion → 50% → pause 60 seconds → 100%',
  'pages.cicd.rollout.form.steps.invalid':
    'Every step needs a value: traffic 1-100, pause 0-86400 seconds',
  'pages.cicd.rollout.form.step.weight': 'Set traffic',
  'pages.cicd.rollout.form.step.pause': 'Pause',
  'pages.cicd.rollout.form.step.seconds': 's',
  'pages.cicd.rollout.form.step.add': 'Add step',
  'pages.cicd.rollout.form.autoPromotion': 'Auto promotion',
  'pages.cicd.rollout.form.autoPromotion.tooltip':
    'Switch traffic automatically once the new version is ready; when off, wait for someone to promote',
  'pages.cicd.rollout.form.previewService': 'Preview Service',
  'pages.cicd.rollout.form.previewService.tooltip':
    'Create another Service pointing at the new version (app name plus -preview) to verify it before the switch',
  'pages.cicd.rollout.form.hint.canary':
    'Canary weights are replica-based (no traffic router): 20% traffic means about 20% of the replicas run the new version, which is approximate with few replicas.',
  'pages.cicd.rollout.form.hint.bluegreen':
    'Blue-green: traffic switches once the whole new version is ready; the old version keeps serving until then.',
  'pages.cicd.rollout.form.hint.workload':
    'The strategy and steps live on the Rollout object in the cluster; promote or abort from the release detail page.',
  'pages.cicd.rollout.form.hint.common':
    'The target cluster must have Argo Rollouts installed. Switching an existing app between Deployment and Rollout leaves the old object in place; delete it by hand.',

  'pages.cicd.gitops.unavailable': 'environment has no K8s target',
  'pages.cicd.gitops.hint':
    'A release commits the image to the config repository and a GitOps controller in the cluster (Argo CD / Flux) syncs it; the platform never writes to the cluster in this mode.',
  'pages.cicd.gitops.hint.detail':
    'The environment needs at least one K8s target; drift is not detected for this method.',
  'pages.cicd.gitops.scmSource': 'Config repo code source',
  'pages.cicd.gitops.scmSource.tooltip':
    'May differ from the code source of the app; commits use the token of this code source, which needs write access to the config repo',
  'pages.cicd.gitops.repo': 'Config repository',
  'pages.cicd.gitops.branch': 'Target branch',
  'pages.cicd.gitops.branch.tooltip':
    'The branch must exist and accept direct pushes from the code source token',
  'pages.cicd.gitops.kind': 'Update mode',
  'pages.cicd.gitops.kind.kustomize': 'Kustomize (images)',
  'pages.cicd.gitops.kind.yaml_path': 'YAML path',
  'pages.cicd.gitops.kind.helm_value': 'Helm values',
  'pages.cicd.gitops.path': 'File path',
  'pages.cicd.gitops.path.hint':
    'Variables: {vars}; targets of one environment that expand to the same file are committed once',
  'pages.cicd.gitops.key': 'Field path',
  'pages.cicd.gitops.key.tooltip':
    'Dot path to a scalar, list items by index (e.g. spec.template.spec.containers.0.image); the path must already exist',
  'pages.cicd.gitops.valueFormat': 'Value written',
  'pages.cicd.gitops.valueFormat.image': 'Full image reference',
  'pages.cicd.gitops.valueFormat.tag': 'Tag only',
  'pages.cicd.gitops.valueFormat.digest': 'Digest only',
  'pages.cicd.gitops.doc': 'Document index',
  'pages.cicd.gitops.doc.tooltip':
    'Advanced: which document of a multi-document YAML file to change, starting at 0',
  'pages.cicd.gitops.helmMode': 'Write to',
  'pages.cicd.gitops.helmMode.image': 'Image map key',
  'pages.cicd.gitops.helmMode.tag': 'Tag key',
  'pages.cicd.gitops.imageKey': 'Image map key',
  'pages.cicd.gitops.imageKey.tooltip':
    'E.g. image: writes repository and tag under it, plus digest / registry when those keys already exist in the file',
  'pages.cicd.gitops.tagKey': 'Tag key',
  'pages.cicd.gitops.tagKey.tooltip':
    'A single key holding only the tag, e.g. app.image.tag',
  'pages.cicd.gitops.imageName': 'Image name',
  'pages.cicd.gitops.imageName.tooltip':
    'The images[].name to match; an entry is appended when none matches',
  'pages.cicd.gitops.imageName.placeholder':
    'Defaults to the image repository address',
  'pages.cicd.gitops.pin': 'Pin by',
  'pages.cicd.gitops.pin.auto': 'Auto (digest when available)',
  'pages.cicd.gitops.pin.digest': 'Digest',
  'pages.cicd.gitops.pin.tag': 'Tag (newTag)',
  'pages.cicd.gitops.commitMessage': 'Commit message',
  'pages.cicd.gitops.commitMessage.tooltip':
    'May contain release variables; the display name of the releaser goes into a Released-by trailer',
  'pages.cicd.gitops.commitMessage.placeholder':
    'Leave empty for the default message (app, version, environment and release ID)',
  'pages.cicd.gitops.waitSync': 'Wait for sync',
  'pages.cicd.gitops.waitSync.tooltip':
    'After the commit, the release succeeds only once the workload on every K8s target of the environment runs the new image and is ready; when off, the commit alone is success',
  'pages.cicd.gitops.commits': 'Config repo commits',
  'pages.cicd.gitops.file.error': 'Cannot preview',
  'pages.cicd.gitops.file.unchanged': 'No change',
  'pages.cicd.gitops.file.unchanged.hint':
    'The file already has the target content; the release will not create a commit.',

  'pages.cicd.autoRollback.title': 'Automatic rollback',
  'pages.cicd.autoRollback.mode': 'Auto rollback',
  'pages.cicd.autoRollback.mode.0': 'Off',
  'pages.cicd.autoRollback.mode.1': 'On release failure',
  'pages.cicd.autoRollback.mode.2': 'On release failure or alert',
  'pages.cicd.autoRollback.window': 'Alert watch window (s)',
  'pages.cicd.autoRollback.window.tooltip':
    'How long to watch after a successful release, 60-7200 seconds',
  'pages.cicd.autoRollback.hint':
    'The rollback is created as the original releaser through the normal rollback path, so policies, approval and the environment lock still apply; releases in a release train and canaries aborted by a person are not rolled back automatically.',
  'pages.cicd.autoRollback.hint.alert':
    'Alert mode: rolls back when a critical alert attributable to the app (labels namespace + workload, or app=app name) fires after the release within the watch window.',
  'pages.cicd.autoRollback.tag.1': 'Auto rollback on failure',
  'pages.cicd.autoRollback.tag.2': 'Auto rollback on failure / alert',
  'pages.cicd.autoRollback.of':
    'This release is an automatic rollback of another release.',
  'pages.cicd.autoRollback.viewOrigin': 'View the original release',
  'pages.cicd.autoRollback.by': 'This release was rolled back automatically.',
  'pages.cicd.autoRollback.viewRollback': 'View the rollback release',
  'pages.cicd.autoRollback.watching': 'Watching alerts until {time}',
  'pages.cicd.autoRollback.note': 'Auto rollback: {note}',
};
