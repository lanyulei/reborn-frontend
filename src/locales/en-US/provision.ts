/** 资源编排：菜单 / 元素权限 / 错误码 / 各页面文案（键以 pages.provision. 开头） */
export default {
  'menu.provision': 'Provisioning',
  'menu.provision.stack': 'Stacks',
  'menu.provision.stack-detail': 'Stack details',
  'menu.provision.apply': 'Request resources',
  'menu.provision.change': 'Changes',
  'menu.provision.plan': 'Plans',
  'menu.provision.plan-detail': 'Plan details',
  'menu.provision.run': 'Runs',
  'menu.provision.run-detail': 'Run details',
  'menu.provision.pending-state': 'Pending states',
  'menu.provision.permit': 'Destroy permits',
  'menu.provision.template': 'Templates',
  'menu.provision.account': 'Cloud accounts',
  'menu.provision.runner': 'Runners',
  'permission.provision.stack.create': 'Request resources',
  'permission.provision.stack.update': 'Edit stacks',
  'permission.provision.stack.delete': 'Delete stacks',
  'permission.provision.stack.plan': 'Submit changes',
  'permission.provision.stack.destroy': 'Start destroy',
  'permission.provision.stack.check': 'Check and sync',
  'permission.provision.stack.outputs': 'View outputs',
  'permission.provision.plan.approve': 'Approve changes',
  'permission.provision.plan.approve_elevated': 'Elevated approval of changes',
  'permission.provision.plan.withdraw': 'Withdraw own changes',
  'permission.provision.plan.withdraw_any': 'Withdraw any change',
  'permission.provision.plan.cancel_run': 'Cancel queued runs',
  'permission.provision.plan.stop_run': 'Stop running runs',
  'permission.provision.plan.pending_state': 'Handle pending states',
  'permission.provision.permit.create': 'Request destroy permits',
  'permission.provision.permit.approve': 'Approve destroy permits',
  'permission.provision.permit.approve_elevated':
    'Elevated approval of destroy permits',
  'permission.provision.permit.revoke': 'Revoke destroy permits',
  'permission.provision.template.create': 'Create templates',
  'permission.provision.template.update': 'Edit / enable / disable templates',
  'permission.provision.template.delete': 'Delete templates',
  'permission.provision.template.version': 'Publish template versions',
  'permission.provision.account.create': 'Create cloud accounts',
  'permission.provision.account.update': 'Edit / pause cloud accounts',
  'permission.provision.account.delete': 'Delete cloud accounts',
  'permission.provision.account.pause': 'Pause / resume dispatch',
  'permission.provision.account.recover': 'Declare data recovery',
  'permission.provision.account.verify': 'Test connection',
  'permission.provision.runner.create': 'Register runners',
  'permission.provision.runner.update': 'Edit / enable / disable runners',
  'permission.provision.runner.delete': 'Delete runners',
  'permission.provision.runner.token': 'Reset runner tokens',
  'pages.provision.error.PROVISION_NOT_FOUND':
    'The object does not exist or has been deleted',
  'pages.provision.error.PROVISION_INVALID_ARGUMENT': 'Invalid argument',
  'pages.provision.error.PROVISION_NAME_EXISTS': 'The name is already in use',
  'pages.provision.error.PROVISION_VERSION_CONFLICT':
    'Modified by someone else. Refresh and try again',
  'pages.provision.error.PROVISION_SECRET_UNAVAILABLE':
    'The encryption master key is not configured, so credentials and sensitive variables cannot be saved',
  'pages.provision.error.PROVISION_IN_USE':
    'Still in use and cannot be deleted',
  'pages.provision.error.PROVISION_TEMPLATE_REJECTED':
    'The template version failed validation',
  'pages.provision.error.PROVISION_TEMPLATE_DISABLED':
    'The template is disabled',
  'pages.provision.error.PROVISION_TEMPLATE_NOT_VALIDATED':
    'This template version has not passed the executor validation and cannot be used to create a stack or switch versions',
  'pages.provision.error.PROVISION_VARIABLES_INVALID':
    'Invalid variable values',
  'pages.provision.error.PROVISION_REFERENCE_INVALID':
    'Invalid cross-stack reference',
  'pages.provision.error.PROVISION_STACK_BUSY':
    'The stack has an unfinished run or plan, or a state version restore in progress. Wait for it to finish',
  'pages.provision.error.PROVISION_STACK_STATE':
    "The stack's current state does not allow this action",
  'pages.provision.error.PROVISION_FENCED':
    'A lost run may still be changing cloud resources. Nothing can run during the waiting period',
  'pages.provision.error.PROVISION_RUN_STATE':
    "The run's current state does not allow this action",
  'pages.provision.error.PROVISION_PLAN_STATE':
    "The plan's current state does not allow this action",
  'pages.provision.error.PROVISION_APPROVAL_FORBIDDEN':
    'You cannot approve this item',
  'pages.provision.error.PROVISION_ALREADY_VOTED': 'You have already voted',
  'pages.provision.error.PROVISION_PERMIT_STATE':
    "The permit's current state does not allow this action",
  'pages.provision.error.PROVISION_PENDING_STATE_STATE':
    'This state has already been handled',
  'pages.provision.error.PROVISION_CONFIRM_MISMATCH':
    'The confirmation text does not match',
  'pages.provision.error.PROVISION_FORBIDDEN':
    'You are not allowed to do this: you are not a member of the project the stack belongs to, or your level is too low',
  'pages.provision.enum.stackStatus.empty': 'Empty',
  'pages.provision.enum.stackStatus.synced': 'In sync',
  'pages.provision.enum.stackStatus.partial': 'Partially applied',
  'pages.provision.enum.stackStatus.needs_check': 'Needs check',
  'pages.provision.enum.stackStatus.drifted': 'Drifted',
  'pages.provision.enum.stackStatus.destroyed': 'Destroyed',
  'pages.provision.enum.tier.standard': 'Standard',
  'pages.provision.enum.tier.strict': 'Strict',
  'pages.provision.enum.layer.network': 'Network',
  'pages.provision.enum.layer.data': 'Data',
  'pages.provision.enum.layer.compute': 'Compute',
  'pages.provision.enum.layer.other': 'Other',
  'pages.provision.enum.runKind.plan': 'Plan',
  'pages.provision.enum.runKind.apply': 'Apply',
  'pages.provision.enum.runKind.check': 'Read-only check',
  'pages.provision.enum.runKind.sync': 'Sync state',
  'pages.provision.enum.runStatus.queued': 'Queued',
  'pages.provision.enum.runStatus.running': 'Running',
  'pages.provision.enum.runStatus.succeeded': 'Succeeded',
  'pages.provision.enum.runStatus.failed': 'Failed',
  'pages.provision.enum.runStatus.unknown': 'Unknown',
  'pages.provision.enum.runStatus.canceled': 'Canceled',
  'pages.provision.enum.planStatus.blocked': 'Blocked',
  'pages.provision.enum.planStatus.pending': 'Pending approval',
  'pages.provision.enum.planStatus.approved': 'Approved',
  'pages.provision.enum.planStatus.rejected': 'Rejected',
  'pages.provision.enum.planStatus.applying': 'Applying',
  'pages.provision.enum.planStatus.applied': 'Applied',
  'pages.provision.enum.planStatus.failed': 'Failed',
  'pages.provision.enum.planStatus.void': 'Void',
  'pages.provision.enum.planStatus.expired': 'Expired',
  'pages.provision.enum.planStatus.no_changes': 'No changes',
  'pages.provision.enum.permitStatus.pending': 'Pending approval',
  'pages.provision.enum.permitStatus.approved': 'Approved',
  'pages.provision.enum.permitStatus.rejected': 'Rejected',
  'pages.provision.enum.permitStatus.used': 'Used',
  'pages.provision.enum.permitStatus.revoked': 'Revoked',
  'pages.provision.enum.permitStatus.expired': 'Expired',
  'pages.provision.enum.pendingStatus.pending': 'Pending',
  'pages.provision.enum.pendingStatus.approved': 'Approved, awaiting adoption',
  'pages.provision.enum.pendingStatus.adopted': 'Adopted',
  'pages.provision.enum.pendingStatus.discarded': 'Discarded',
  'pages.provision.enum.pendingStatus.failed': 'Adoption failed',
  'pages.provision.enum.action.create': 'Create',
  'pages.provision.enum.action.update': 'Update',
  'pages.provision.enum.action.replace': 'Replace',
  'pages.provision.enum.action.delete': 'Destroy',
  'pages.provision.enum.guardLevel.block': 'Blocked',
  'pages.provision.enum.guardLevel.elevated': 'Elevated approval',
  'pages.provision.enum.guardLevel.warn': 'Notice',
  'pages.provision.enum.guardRule.protected_destroy':
    'Destroys or replaces a protected resource; a destroy permit is required',
  'pages.provision.enum.guardRule.destroy_protect':
    'The stack has destroy protection on',
  'pages.provision.enum.guardRule.stack_size':
    'The stack exceeds the resource limit',
  'pages.provision.enum.guardRule.blast_radius':
    'The change affects too many resources at once',
  'pages.provision.enum.guardRule.missing_tag':
    'The resource is missing the platform stack tag',
  'pages.provision.enum.guardRule.deletion_guard':
    'Turns off cloud-side deletion protection',
  'pages.provision.enum.guardRule.upgrade_changes':
    'A template-only upgrade produces resource changes',
  'pages.provision.enum.guardRule.stale_reference':
    'A referenced upstream output has changed',
  'pages.provision.enum.guardRule.cascade_delete':
    'Destroying also removes dependent resources or data',
  'pages.provision.enum.cascadeKind.attached_disks':
    'disks released with the instance',
  'pages.provision.enum.cascadeKind.public_ip':
    'public IPs released with the resource',
  'pages.provision.enum.cascadeKind.backups': 'automatic backups',
  'pages.provision.enum.cascadeKind.data': 'data stored in the resource',
  'pages.provision.enum.cascadeKind.objects':
    'files in the object storage bucket',
  'pages.provision.enum.cascadeKind.encrypted_data':
    'encrypted data (it cannot be decrypted once the key is destroyed)',
  'pages.provision.enum.cascadeKind.listeners':
    'listeners on the load balancer',
  'pages.provision.enum.templateWarning.count_indexed_stateful':
    'A stateful resource is expanded by index (count): removing one item in the middle rebuilds all the ones after it. Prefer for_each keyed by name.',
  'pages.provision.enum.templateWarning.deletion_guard_off':
    'Deletion protection is off for a stateful resource. Turn it on; built-in templates should have it on everywhere.',
  'pages.provision.enum.errorCategory.permission_denied':
    'Insufficient credential permissions',
  'pages.provision.enum.errorCategory.permission_denied.hint':
    'The credentials lack a permission this change needs, or the role assumed by temporary credentials was not granted it. Ask an administrator to check the write credentials or the role of the cloud account, then retry.',
  'pages.provision.enum.errorCategory.quota': 'Quota exhausted',
  'pages.provision.enum.errorCategory.quota.hint':
    'The cloud account has used up its quota for this type of resource in this region. Request a quota increase in the cloud console, or change the region or size, then generate a new plan once it is approved.',
  'pages.provision.enum.errorCategory.out_of_stock': 'Out of stock',
  'pages.provision.enum.errorCategory.out_of_stock.hint':
    'The selected size is temporarily out of stock in this zone. Change the zone or size, or generate a new plan later.',
  'pages.provision.enum.errorCategory.invalid_parameter': 'Invalid parameter',
  'pages.provision.enum.errorCategory.invalid_parameter.hint':
    'The cloud API rejected a submitted value (a name, size, CIDR block, port range, etc.). Fix the variable or template as the error says, then generate a new plan.',
  'pages.provision.enum.errorCategory.not_found': 'Not found',
  'pages.provision.enum.errorCategory.not_found.hint':
    'The resource no longer exists in the cloud; someone may have deleted it outside the platform. Run a read-only check first so the recorded state follows reality, then generate a new plan.',
  'pages.provision.enum.errorCategory.conflict': 'Operation conflict',
  'pages.provision.enum.errorCategory.conflict.hint':
    'Another operation on the same resource has not finished, or a value collides with an existing resource (same name, same CIDR block, etc.). Retry after the previous operation completes, or change the value.',
  'pages.provision.enum.errorCategory.throttling': 'Throttled',
  'pages.provision.enum.errorCategory.throttling.hint':
    'Calls to the cloud API exceeded the rate limit. The provider backs off and retries on its own, so an occasional occurrence can simply be retried. If it happens often, ask an administrator to lower the concurrency limit of the cloud account, or the engine.parallelism setting of the engine.',
  'pages.provision.enum.errorCategory.timeout': 'Timeout',
  'pages.provision.enum.errorCategory.timeout.hint':
    'A call to the cloud API timed out, usually because of a hiccup on the cloud side or on the network. Retry later; run a read-only check first to make sure no resource was left half-modified.',
  'pages.provision.enum.outcome.ok': 'Completed',
  'pages.provision.enum.outcome.no_changes': 'No changes',
  'pages.provision.enum.outcome.drifted': 'Drift found',
  'pages.provision.enum.outcome.stale': 'Plan is stale',
  'pages.provision.enum.outcome.rejected': 'Static check failed',
  'pages.provision.enum.outcome.errored': 'Errored',
  'pages.provision.enum.outcome.interrupted': 'Interrupted',
  'pages.provision.enum.outcome.error': 'Runner internal error',
  'pages.provision.enum.varType.string': 'Text',
  'pages.provision.enum.varType.number': 'Number',
  'pages.provision.enum.varType.bool': 'Boolean',
  'pages.provision.enum.varType.list': 'List',
  'pages.provision.enum.varType.map': 'Map',
  'pages.provision.common.name': 'Name',
  'pages.provision.common.description': 'Description',
  'pages.provision.common.creator': 'Requester',
  'pages.provision.common.stack': 'Stack',
  'pages.provision.common.yes': 'Yes',
  'pages.provision.common.no': 'No',
  'pages.provision.common.sensitive': 'sensitive',
  'pages.provision.common.confirmName': 'Type the stack name {name} to confirm',
  'pages.provision.common.confirmName.tip':
    'A last check before releasing a destroy: type the stack name exactly, so a destroy is never approved by reflex.',
  'pages.provision.common.confirmName.mismatch':
    'Does not match the stack name',
  'pages.provision.common.listSeparator': ', ',
  'pages.provision.action.enable': 'Enable',
  'pages.provision.action.disable': 'Disable',
  'pages.provision.duration.hour': '{n} h',
  'pages.provision.duration.minute': '{n} min',
  'pages.provision.duration.second': '{n} s',
  'pages.provision.account.active': 'Active',
  'pages.provision.account.paused': 'Paused',
  'pages.provision.account.keyword': 'Name',
  'pages.provision.account.column.provider': 'Provider',
  'pages.provision.account.create.title': 'New cloud account',
  'pages.provision.account.edit.title': 'Edit cloud account',
  'pages.provision.account.verify.action': 'Test connection',
  'pages.provision.account.verify.checking': 'Checking connectivity…',
  'pages.provision.account.verify.title':
    'Connectivity of cloud account "{name}"',
  'pages.provision.account.verify.savedTitle':
    'Cloud account "{name}" was saved, but not every credential passed the check',
  'pages.provision.account.verify.passed': 'Connectivity check passed',
  'pages.provision.account.verify.skipped':
    'The cloud account was saved, but the connectivity check did not finish. You can test the connection from the list later.',
  'pages.provision.account.verify.read': 'Read-only credential',
  'pages.provision.account.verify.write': 'Read-write credential',
  'pages.provision.account.verify.status.ok': 'Connected',
  'pages.provision.account.verify.status.failed': 'Failed',
  'pages.provision.account.verify.status.unknown': 'Not confirmed',
  'pages.provision.account.verify.status.unsupported': 'Not supported',
  'pages.provision.account.verify.detail.ok':
    'Cloud account {accountId}, identity {principal}',
  'pages.provision.account.verify.detail.failed':
    'The cloud vendor rejected this credential. Check whether the access key is mistyped, disabled or deleted.',
  'pages.provision.account.verify.detail.unknown':
    'The cloud vendor could not be reached this time (network failure or timeout), so there is no conclusion. Try again later.',
  'pages.provision.account.verify.detail.unsupported':
    'Only access keys of Alibaba Cloud and Tencent Cloud accounts can be checked for now.',
  'pages.provision.account.verify.hint':
    'The check only confirms that the access key is valid and which identity it belongs to. It does not check whether the permissions are sufficient and does not change the saved credentials.',
  'pages.provision.account.delete.title': 'Delete cloud account "{name}"?',
  'pages.provision.account.delete.description':
    'An account still used by stacks cannot be deleted. Its saved credentials are removed and cannot be recovered.',
  'pages.provision.account.form.provider.tooltip':
    'Which cloud this account belongs to; the name in brackets is the matching OpenTofu provider. Used for display and filtering.',
  'pages.provision.account.provider.alicloud': 'Alibaba Cloud',
  'pages.provision.account.provider.tencentcloud': 'Tencent Cloud',
  'pages.provision.account.provider.huaweicloud': 'Huawei Cloud',
  'pages.provision.account.provider.volcengine': 'Volcengine',
  'pages.provision.account.provider.baiducloud': 'Baidu AI Cloud',
  'pages.provision.account.provider.aws': 'AWS',
  'pages.provision.account.provider.azurerm': 'Azure',
  'pages.provision.account.provider.google': 'Google Cloud',
  'pages.provision.account.form.section.env': 'Credentials',
  'pages.provision.account.form.section.safety': 'Safety',
  'pages.provision.account.form.readEnv': 'Read-only credentials',
  'pages.provision.account.form.readEnv.tooltip':
    'Environment variables injected into the runner for plans and checks. Use a read-only access key so the plan stage cannot change cloud resources.',
  'pages.provision.account.form.writeEnv': 'Read-write credentials',
  'pages.provision.account.form.writeEnv.tooltip':
    'Environment variables injected into the runner when applying an approved plan. Issued only for the apply stage.',
  'pages.provision.account.form.env.key': 'ALICLOUD_ACCESS_KEY',
  'pages.provision.account.form.env.value': 'Value',
  'pages.provision.account.form.env.add': 'Add variable',
  'pages.provision.account.form.env.keep':
    'Saved credentials are never shown. Leave empty to keep them; fill in to replace the whole set.',
  'pages.provision.account.form.env.rule':
    'Variable names may contain uppercase letters, digits and underscores, must start with an uppercase letter or underscore, must be unique, and are at most 64 characters',
  'pages.provision.account.form.maxConcurrency': 'Max concurrency',
  'pages.provision.account.form.maxConcurrency.tooltip':
    'The maximum number of runs executing at once under this account, to avoid provider API throttling.',
  'pages.provision.account.form.allowProduction': 'Allow production',
  'pages.provision.account.form.allowProduction.tooltip':
    'When the write credentials are a long-lived key (temporary credentials not enabled), the account can serve production stacks only with this on. Accounts that run with temporary credentials are not restricted.',
  'pages.provision.account.form.sts': 'Run with temporary credentials',
  'pages.provision.account.form.sts.tooltip':
    'When on, the long-lived key in the write credentials is kept by the execution engine only, to obtain temporary credentials from the cloud provider. Each run receives a temporary credential valid only for that run; the long-lived key is no longer handed to runners. If a runner loses contact, the credential it holds simply expires. Recommended for production stacks.',
  'pages.provision.account.form.sts.kind': 'Issuing method',
  'pages.provision.account.form.sts.kind.aliyun': 'Alibaba Cloud',
  'pages.provision.account.form.sts.kind.tencent': 'Tencent Cloud',
  'pages.provision.account.form.sts.roleArn': 'Role ARN',
  'pages.provision.account.form.sts.roleArn.tooltip':
    'The role assumed at run time; read and write permissions on the resources are granted to it. The long-lived key in the write credentials must be allowed to assume it.',
  'pages.provision.account.form.sts.roleArn.rule':
    'Not a valid ARN; expected a form like {example}',
  'pages.provision.account.form.sts.maxDuration':
    'Maximum session duration (seconds)',
  'pages.provision.account.form.sts.maxDuration.tooltip':
    'Must match the role setting in the cloud (900 to 43200; blank means 3600). A run is not dispatched if the validity it needs (run timeout plus stop grace) exceeds it.',
  'pages.provision.account.form.sts.region': 'STS region',
  'pages.provision.account.form.sts.region.rule':
    'Not a valid region id, e.g. ap-guangzhou',
  'pages.provision.account.form.sts.writeEnvHint':
    'With this on, the write credentials only need the access key pair used for issuing: {keys}.',
  'pages.provision.account.form.sts.needWriteEnv':
    'Enter {keys} in the write credentials when enabling temporary credentials for the first time or changing the issuing method.',
  'pages.provision.account.column.credential': 'Write credentials',
  'pages.provision.account.column.credential.tooltip':
    'What executing runs receive: temporary = issued by the engine from the long-lived key, valid for one run; long-lived key = handed to the runner as is.',
  'pages.provision.account.credential.temporary': 'Temporary',
  'pages.provision.account.credential.longTerm': 'Long-lived key',
  'pages.provision.account.form.paused': 'Paused',
  'pages.provision.account.form.paused.tooltip':
    'While paused, queued runs under this account are not dispatched. Runs already executing are not affected.',
  'pages.provision.account.form.pauseReason': 'Pause reason',
  'pages.provision.apply.section.template': 'Template',
  'pages.provision.apply.section.basic': 'Basics',
  'pages.provision.apply.section.variables': 'Variables',
  'pages.provision.apply.section.references': 'Outputs from other stacks',
  'pages.provision.apply.name.tooltip':
    'Cannot be changed after creation. The platform tags the resources this stack creates with it.',
  'pages.provision.apply.account.tooltip':
    'Resources are created under this cloud account; it cannot be changed later. Production stacks can only use accounts that allow production or have revocable write credentials.',
  'pages.provision.apply.region.tooltip':
    "The provider's region ID, e.g. cn-hangzhou. Cannot be changed after creation.",
  'pages.provision.apply.region.rule':
    'Use lowercase letters, digits and hyphens only',
  'pages.provision.apply.production.tooltip':
    'Production stacks are created with destroy protection on. Destroying or replacing any of their resources requires a destroy permit approved by two people.',
  'pages.provision.apply.noVersion':
    'This template has no published version yet',
  'pages.provision.apply.project.placeholder': 'Leave empty for no project',
  'pages.provision.apply.project.none': 'No delivery project available',
  'pages.provision.apply.planNow': 'Generate a plan right after creation',
  'pages.provision.apply.submit': 'Submit',
  'pages.provision.apply.created': 'Stack created',
  'pages.provision.approval.action.approve': 'Approve',
  'pages.provision.approval.action.approveElevated': 'Approve (elevated)',
  'pages.provision.approval.action.reject': 'Reject',
  'pages.provision.approval.approved': 'Approved',
  'pages.provision.approval.rejected': 'Rejected',
  'pages.provision.approval.elevated': 'Elevated',
  'pages.provision.approval.comment': 'Comment',
  'pages.provision.approval.done': 'Submitted',
  'pages.provision.approval.none': 'No approvals yet',
  'pages.provision.changeset.action': 'Action',
  'pages.provision.changeset.all': 'All',
  'pages.provision.changeset.attr': 'Attribute',
  'pages.provision.changeset.before': 'Before',
  'pages.provision.changeset.after': 'After',
  'pages.provision.changeset.empty': 'No resource changes',
  'pages.provision.changeset.forcesReplace': 'forces replacement',
  'pages.provision.changeset.noAttrs': 'No attribute changes to show',
  'pages.provision.changeset.outputs': 'Output changes',
  'pages.provision.changeset.unknown': 'Known after apply',
  'pages.provision.control.title': 'Global control',
  'pages.provision.control.hint':
    'While dispatch is paused, no queued run is sent to runners; runs already executing are not affected. After restoring the database from a backup, declare data recovery here so that every stack must be checked before further changes.',
  'pages.provision.control.dispatch': 'Dispatch',
  'pages.provision.control.running': 'Dispatching',
  'pages.provision.control.paused': 'Paused',
  'pages.provision.control.pausedNotice': 'Dispatch is paused: {reason}',
  'pages.provision.control.pauseBy': 'Paused by',
  'pages.provision.control.pauseReason': 'Reason',
  'pages.provision.control.epoch': 'Data recovery',
  'pages.provision.control.epoch.none': 'Never declared',
  'pages.provision.control.epoch.value': '#{n}, declared by {user} at {time}',
  'pages.provision.control.runners': 'Runners',
  'pages.provision.control.runners.value':
    '{registered} registered, {online} online',
  'pages.provision.control.runners.none':
    'No runner is enabled; submitted changes stay queued',
  'pages.provision.control.action.pause': 'Pause dispatch',
  'pages.provision.control.action.resume': 'Resume dispatch',
  'pages.provision.control.action.recover': 'Declare data recovery',
  'pages.provision.control.action.recoveryChecks': 'Run consistency checks',
  'pages.provision.control.pause.title': 'Pause dispatch',
  'pages.provision.control.pause.description':
    'No queued run is sent to runners until dispatch is resumed.',
  'pages.provision.control.resume.title': 'Resume dispatch?',
  'pages.provision.control.resume.description':
    'Queued runs will be sent to runners again.',
  'pages.provision.control.recover.title': 'Declare data recovery',
  'pages.provision.control.recover.description':
    'Use only after the database has been restored from a backup. Every stack must then pass a read-only check before further changes, and all unapplied plans become void. This cannot be undone.',
  'pages.provision.control.recover.confirmLabel': 'Confirmation',
  'pages.provision.control.recover.confirm': 'Type {text} to confirm',
  'pages.provision.control.recover.mismatch':
    'The confirmation text does not match',
  'pages.provision.control.recoveryChecks.title':
    'Submit a read-only check for every stack that needs one?',
  'pages.provision.control.recoveryChecks.description':
    'Use this after a database restore: submits one read-only check for each stack not checked since the recovery was declared, or in the Needs check state, so the recorded state is corrected against the cloud. It only reads cloud resources and changes nothing. Stacks with a run or an unfinished plan in flight, and destroyed stacks, are skipped; at most 200 are submitted at a time.',
  'pages.provision.control.recoveryChecks.done':
    '{submitted} read-only checks submitted, {skipped} stacks skipped',
  'pages.provision.control.recover.done': 'Data recovery declared',
  'pages.provision.guard.none': 'No rule was triggered',
  'pages.provision.guard.cascadeOf':
    'Destroying these {count} resources also deletes: ',
  'pages.provision.log.loading': 'Loading log',
  'pages.provision.log.following': 'Following',
  'pages.provision.log.done': 'Finished',
  'pages.provision.log.empty': 'No log',
  'pages.provision.log.waiting': 'Waiting for runner output',
  'pages.provision.log.truncated':
    'The log is too long; earlier content is omitted',
  'pages.provision.output.name': 'Output',
  'pages.provision.output.none': 'No outputs',
  'pages.provision.output.sensitive': 'Sensitive, hidden',
  'pages.provision.pending.column.run': 'Source run',
  'pages.provision.pending.column.reason': 'Reason',
  'pages.provision.pending.column.review': 'Resolution',
  'pages.provision.pending.action.approve': 'Adopt',
  'pages.provision.pending.action.discard': 'Discard',
  'pages.provision.pending.approve.title': 'Adopt this state?',
  'pages.provision.pending.approve.description':
    "Once adopted, this becomes the stack's current state. Make sure it matches what actually exists in the cloud.",
  'pages.provision.pending.discard.title': 'Discard this state?',
  'pages.provision.pending.discard.description':
    'This cannot be undone. The stack keeps its current state; run a read-only check if needed.',
  'pages.provision.pending.note': 'Note',
  'pages.provision.pending.viewStack': 'View stack',
  'pages.provision.permit.create.title': 'Request a destroy permit',
  'pages.provision.permit.created': 'Destroy permit submitted',
  'pages.provision.permit.detail.title': 'Destroy permit',
  'pages.provision.permit.column.scope': 'Scope',
  'pages.provision.permit.scope.whole': 'Whole stack',
  'pages.provision.permit.scope.resources': '{n} resources',
  'pages.provision.permit.usedPlan': 'Used by plan',
  'pages.provision.permit.action.revoke': 'Revoke',
  'pages.provision.permit.revoke.title': 'Revoke this destroy permit?',
  'pages.provision.permit.revoke.description':
    'It can no longer be used by any plan. Request a new one if needed.',
  'pages.provision.permit.revoked': 'Revoked',
  'pages.provision.permit.approve.description':
    'Once approved, the resources in scope may be destroyed or replaced once by a single plan. Production permits need two approvers, at least one with elevated approval.',
  'pages.provision.permit.form.wholeStack': 'Whole stack',
  'pages.provision.permit.form.wholeStack.tooltip':
    'Turn on to destroy the whole stack. Turn off to destroy or replace individual resources and pick them below.',
  'pages.provision.permit.form.addresses': 'Resources',
  'pages.provision.permit.form.addresses.tooltip':
    'Pick the protected resources that may be destroyed or replaced.',
  'pages.provision.permit.form.reason': 'Reason',
  'pages.provision.permit.form.backupNote': 'Backup status',
  'pages.provision.permit.form.backupNote.tooltip':
    'State whether the data has been backed up and where. Approvers rely on this.',
  'pages.provision.permit.form.ttlHours': 'Valid for (hours)',
  'pages.provision.permit.form.ttlHours.tooltip':
    'Usable for this long after approval, then expires. Leave empty for the system default.',
  'pages.provision.plan.column.kind': 'Type',
  'pages.provision.plan.column.counts': 'Resource changes',
  'pages.provision.plan.column.expireTime': 'Expires',
  'pages.provision.plan.kind.change': 'Change',
  'pages.provision.plan.kind.destroy': 'Destroy',
  'pages.provision.plan.elevated': 'Elevated approval',
  'pages.provision.plan.baseSerial': 'Base state serial',
  'pages.provision.plan.digest': 'Plan digest',
  'pages.provision.plan.planRun': 'Plan run',
  'pages.provision.plan.applyRun': 'Apply run',
  'pages.provision.plan.permit': 'Destroy permit',
  'pages.provision.plan.section.changeset': 'Resource changes',
  'pages.provision.plan.section.guard': 'Rule checks',
  'pages.provision.plan.section.dependents': 'Affected upper stacks',
  'pages.provision.plan.dependents.hint':
    'This plan changes or removes the outputs below. The upper stacks that reference them are not applied automatically: after this plan runs, save their configuration again and generate new plans.',
  'pages.provision.plan.section.approvals': 'Approvals',
  'pages.provision.plan.notice.blocked':
    'This plan is blocked by rules and cannot be applied. Adjust according to the rule checks below and submit the change again.',
  'pages.provision.plan.notice.elevated':
    'This plan needs elevated approval: two approvers, at least one using elevated approval.',
  'pages.provision.plan.notice.mine':
    'You submitted this change. Someone else has to approve it.',
  'pages.provision.plan.notice.cooling':
    'Approved. It starts after the cooling-off period ends ({time}) and can be withdrawn until then.',
  'pages.provision.plan.action.withdraw': 'Withdraw',
  'pages.provision.plan.withdraw.title': 'Withdraw this plan?',
  'pages.provision.plan.withdraw.description':
    'The plan becomes void and will not be applied. Submit the change again if needed.',
  'pages.provision.plan.withdrawn': 'Withdrawn',
  'pages.provision.plan.approve.description':
    'Once approved, the plan is applied exactly as reviewed. It becomes void if the cloud state changes in the meantime.',
  'pages.provision.reference.add': 'Add reference',
  'pages.provision.reference.variable': 'Variable',
  'pages.provision.reference.stack': 'Source stack',
  'pages.provision.reference.output': 'Output',
  'pages.provision.reference.from': 'From',
  'pages.provision.reference.rule':
    'Only an upper layer may reference a lower one: Network < Data < Compute. The same layer and the reverse direction cannot be referenced; the Other layer is unrestricted.',
  'pages.provision.reference.upper': 'Referencing stack',
  'pages.provision.reference.lower': 'Referenced stack',
  'pages.provision.reference.upperTitle':
    'Upper stacks: they use outputs of this stack',
  'pages.provision.reference.upperEmpty':
    'No stack references outputs of this stack',
  'pages.provision.reference.upperCount': 'Outputs referenced in {n} places',
  'pages.provision.reference.lowerTitle':
    'Lower stacks: this stack uses their outputs',
  'pages.provision.reference.lowerEmpty':
    'This stack references no outputs of other stacks',
  'pages.provision.reference.lowerCount':
    'References to other stacks’ outputs: {n}',
  'pages.provision.reference.stale': 'Changed',
  'pages.provision.reference.stackNotAllowed':
    '{name} (outputs cannot be referenced from this layer)',
  'pages.provision.reference.sensitiveOutput':
    '{name} (sensitive, cannot be referenced)',
  'pages.provision.reference.stackMisplaced':
    '{name} (breaks the layer rule; registered before it was enforced and may stay)',
  'pages.provision.reference.misplaced': 'Wrong direction',
  'pages.provision.reference.misplaced.tip':
    'This reference breaks the rule that only an upper layer references lower ones. It was registered before the rule was enforced and may stay as it is; once changed it has to follow the rule.',
  'pages.provision.reference.output.tip':
    'Only current outputs of this stack can be chosen; sensitive outputs cannot be referenced.',
  'pages.provision.resource.address': 'Address',
  'pages.provision.resource.type': 'Type',
  'pages.provision.resource.externalId': 'Cloud ID',
  'pages.provision.resource.keyword': 'Address / type / cloud ID',
  'pages.provision.revision.seq': 'Revision',
  'pages.provision.revision.current': 'Current',
  'pages.provision.revision.upgrade': 'Template upgrade',
  'pages.provision.revision.note': 'Note',
  'pages.provision.revision.edit.title': 'Edit configuration: {name}',
  'pages.provision.revision.version.tooltip':
    'Changing only the template version saves a "template upgrade" revision. If that leads to resource changes, the plan shows a notice.',
  'pages.provision.revision.planNow': 'Generate a plan right after saving',
  'pages.provision.revision.saved': 'Saved as revision {seq}',
  'pages.provision.revision.notApplied':
    'This configuration has not been applied yet. The latest saved content is shown below.',
  'pages.provision.revision.secretsIncomplete':
    'Once you enter any sensitive variable, every previously saved sensitive variable must be entered again (the platform cannot decrypt saved values). Still missing: {names}',
  'pages.provision.run.column.kind': 'Type',
  'pages.provision.run.column.duration': 'Duration',
  'pages.provision.run.bySystem': 'System',
  'pages.provision.run.outcome': 'Outcome',
  'pages.provision.run.plan': 'Plan',
  'pages.provision.run.executorImage': 'Executor image',
  'pages.provision.run.applied': 'Changed cloud resources',
  'pages.provision.run.tab.log': 'Log',
  'pages.provision.run.tab.events': 'Resource progress',
  'pages.provision.run.tab.changeset': 'Resource changes',
  'pages.provision.run.tab.drift': 'Drift',
  'pages.provision.run.drift.empty': 'No drift found',
  'pages.provision.run.events.elapsed': 'Elapsed',
  'pages.provision.run.events.phase': 'Phase',
  'pages.provision.run.events.phase.start': 'Started',
  'pages.provision.run.events.phase.complete': 'Completed',
  'pages.provision.run.events.phase.errored': 'Errored',
  'pages.provision.run.events.message': 'Message',
  'pages.provision.run.events.empty': 'No resource progress yet',
  'pages.provision.run.notice.unknown':
    'The runner was lost and the outcome of this run is unknown; cloud resources may have been changed. Run a read-only check on the stack.',
  'pages.provision.run.notice.stopping':
    '{user} requested a stop. Waiting for the runner to stop.',
  'pages.provision.run.notice.violations': 'Static check failed',
  'pages.provision.run.notice.failures': 'These resources failed',
  'pages.provision.run.failure.category': 'Category: {name}',
  'pages.provision.run.action.cancel': 'Cancel',
  'pages.provision.run.action.stop': 'Stop',
  'pages.provision.run.cancel.title': 'Cancel this run?',
  'pages.provision.run.cancel.description':
    'The run is still queued and will not execute once canceled.',
  'pages.provision.run.canceled': 'Canceled',
  'pages.provision.run.stop.title': 'Stop this run?',
  'pages.provision.run.stop.description':
    'The runner stops after the current resource operation finishes. Completed changes are not rolled back, so the stack may end up partially applied.',
  'pages.provision.run.stopRequested': 'Stop requested',
  'pages.provision.runner.keyword': 'Name',
  'pages.provision.runner.online': 'Online',
  'pages.provision.runner.offline': 'Offline',
  'pages.provision.runner.draining': 'Draining',
  'pages.provision.runner.notDeployedHint':
    'No runner is enabled, so submitted changes stay queued. Deploy the engine and runners first, or enable a runner.',
  'pages.provision.runner.column.online': 'Connection',
  'pages.provision.runner.column.hostname': 'Hostname',
  'pages.provision.runner.column.version': 'Version',
  'pages.provision.runner.column.load': 'Load',
  'pages.provision.runner.column.load.tooltip':
    'Runs in progress / runner capacity',
  'pages.provision.runner.column.lastSeen': 'Last heartbeat',
  'pages.provision.runner.create.title': 'Register runner',
  'pages.provision.runner.edit.title': 'Edit runner',
  'pages.provision.runner.form.enabled.tooltip':
    'A disabled runner takes no new runs. Runs in progress finish normally.',
  'pages.provision.runner.disable.title': 'Disable runner "{name}"?',
  'pages.provision.runner.disable.description':
    'It takes no new runs. Runs in progress finish normally.',
  'pages.provision.runner.delete.title': 'Delete runner "{name}"?',
  'pages.provision.runner.delete.description':
    'Its token stops working immediately and the runner process can no longer connect.',
  'pages.provision.runner.action.reset': 'Reset token',
  'pages.provision.runner.reset.title': 'Reset the token of runner "{name}"?',
  'pages.provision.runner.reset.description':
    'The old token stops working immediately. The runner must be restarted with the new token.',
  'pages.provision.runner.token.title.create': 'Runner registered',
  'pages.provision.runner.token.title.reset': 'Token reset',
  'pages.provision.runner.token.label': 'Token',
  'pages.provision.runner.token.warning':
    'The token is shown only once. Copy it now and keep it safe.',
  'pages.provision.runner.token.warning.reset':
    'The old token no longer works. The new token is shown only once; copy it now and update the runner.',
  'pages.provision.runner.token.snippet':
    'Set it as the environment variable {env} on the runner, then start it.',
  'pages.provision.runner.token.ok': 'I have saved it',
  'pages.provision.stack.keyword': 'Name',
  'pages.provision.stack.busy': 'In progress',
  'pages.provision.stack.id': 'Stack ID',
  'pages.provision.stack.lastCheck': 'Last check',
  'pages.provision.stack.production': 'Production',
  'pages.provision.stack.tier': 'Tier',
  'pages.provision.stack.tier.tooltip':
    'Strict: managed resources live in a dedicated cloud account or resource group where humans are read-only. Standard: human write access is not withdrawn. The tier is currently only a label and does not affect approvals or rule checks.',
  'pages.provision.stack.templateVersion': 'Template version',
  'pages.provision.stack.protected': 'Destroy protected',
  'pages.provision.stack.unprotected': 'Destroy allowed',
  'pages.provision.stack.protectOffBy': 'Turned off by {user}',
  'pages.provision.stack.destroyProtect.tooltip':
    'While on, any plan that would destroy or replace resources is blocked. Turned on automatically when a production stack is created. Whoever turns it off is recorded and cannot approve destroy permits for this stack.',
  'pages.provision.stack.column.template': 'Template',
  'pages.provision.stack.column.account': 'Cloud account',
  'pages.provision.stack.column.region': 'Region',
  'pages.provision.stack.column.project': 'Project',
  'pages.provision.stack.filter.noProject': 'No project',
  'pages.provision.stack.project.tooltip':
    'The delivery project the stack belongs to. Who can view or change it follows your level in that project (View to see, Develop to change; production stacks need Release). Leave it empty and the stack belongs to no project: anyone with the permission can view and change it.',
  'pages.provision.stack.column.env': 'Environment',
  'pages.provision.stack.column.owner': 'Owner',
  'pages.provision.stack.column.resources': 'Resources',
  'pages.provision.stack.column.destroyProtect': 'Destroy protection',
  'pages.provision.stack.tab.resources': 'Resources',
  'pages.provision.stack.tab.config': 'Configuration',
  'pages.provision.stack.tab.references': 'References',
  'pages.provision.stack.tab.outputs': 'Outputs',
  'pages.provision.stack.tab.revisions': 'Revisions',
  'pages.provision.stack.tab.states': 'State versions',
  'pages.provision.stack.action.plan': 'Generate plan',
  'pages.provision.stack.action.revise': 'Edit configuration',
  'pages.provision.stack.action.check': 'Read-only check',
  'pages.provision.stack.action.edit': 'Edit',
  'pages.provision.stack.action.destroy': 'Destroy',
  'pages.provision.stack.action.delete': 'Delete',
  'pages.provision.stack.edit.title': 'Edit stack: {name}',
  'pages.provision.stack.plan.title': 'Generate a plan?',
  'pages.provision.stack.plan.description':
    'The platform first checks the cloud for drift; if there is none it computes the changes for the current configuration and produces a plan for approval. This step only reads cloud resources and changes nothing.',
  'pages.provision.stack.check.title': 'Run a read-only check?',
  'pages.provision.stack.check.description':
    'Compares what actually exists in the cloud with the recorded state: the stack returns to in sync when they match and is marked drifted when they differ. Nothing is changed.',
  'pages.provision.stack.destroy.title': 'Destroy stack "{name}"',
  'pages.provision.stack.destroy.description':
    'This generates a destroy plan. Once approved and applied, the {n} cloud resources in the stack are deleted and their data cannot be recovered.',
  'pages.provision.stack.destroy.confirm':
    'Type the stack name {name} to confirm',
  'pages.provision.stack.destroy.mismatch': 'The name does not match',
  'pages.provision.stack.destroy.permitHint':
    'Destroying a whole stack requires destroy protection to be off and an approved whole-stack destroy permit.',
  'pages.provision.stack.delete.title': 'Delete stack "{name}"?',
  'pages.provision.stack.delete.description':
    'Only empty or destroyed stacks can be deleted. This removes the record in the platform and does not touch cloud resources.',
  'pages.provision.stack.protectOff.title': 'Turn off destroy protection?',
  'pages.provision.stack.protectOff.description':
    'Plans that destroy or replace resources are no longer blocked by this switch. Who turned it off is recorded, and that person cannot approve destroy permits for this stack.',
  'pages.provision.stack.notice.activeRun': 'A run is in progress.',
  'pages.provision.stack.notice.viewRun': 'View run',
  'pages.provision.stack.notice.activePlan': 'A plan is still open.',
  'pages.provision.stack.notice.viewPlan': 'View plan',
  'pages.provision.stack.notice.needsCheck':
    'The outcome of the last run is uncertain. Run a read-only check before making further changes.',
  'pages.provision.stack.notice.partial':
    'The recorded state and the configuration are not aligned yet (the last apply completed only partially, or the state was just synced). Generate a new plan.',
  'pages.provision.stack.notice.fenced':
    'A lost run may still be changing cloud resources. No new change can be applied before {time}.',
  'pages.provision.stack.notice.recovery':
    'Data recovery was declared. This stack needs a read-only check before further changes.',
  'pages.provision.stack.notice.staleReferences':
    'Inputs are out of date: an output of a stack referenced by this one changed after the configuration was saved. Edit the configuration to pick up the latest value before generating a new plan.',
  'pages.provision.state.serial': 'Serial',
  'pages.provision.state.resourceCount': 'Resources',
  'pages.provision.state.size': 'Size',
  'pages.provision.state.sha256': 'Digest',
  'pages.provision.state.source': 'Source',
  'pages.provision.state.adopted': 'Adopted manually',
  'permission.provision.stack.restore_state': 'Request state version restore',
  'permission.provision.stack.review_state_restore':
    'Review state version restores',
  'pages.provision.error.PROVISION_STATE_RESTORE_STATE':
    'This restore request has already been handled, or the stack already has an open restore request',
  'pages.provision.enum.action.move': 'Rename',
  'pages.provision.enum.restoreStatus.pending': 'Pending approval',
  'pages.provision.enum.restoreStatus.approved': 'Approved, waiting to restore',
  'pages.provision.enum.restoreStatus.restored': 'Restored',
  'pages.provision.enum.restoreStatus.rejected': 'Rejected',
  'pages.provision.enum.restoreStatus.failed': 'Restore failed',
  'pages.provision.changeset.moveOnly':
    'Only the address the platform knows the resource by changes. The cloud resource is not touched.',
  'pages.provision.restore.open.pending':
    '{user} requested restoring the state to version {serial}. Waiting for another person to approve',
  'pages.provision.restore.open.approved':
    'The restore to version {serial} is approved and waiting for the execution engine. New runs cannot be submitted until it finishes',
  'pages.provision.restore.request': 'Restore to this version',
  'pages.provision.restore.approve': 'Approve',
  'pages.provision.restore.reject': 'Reject',
  'pages.provision.restore.cancel': 'Cancel restore',
  'pages.provision.restore.history': 'Restore requests',
  'pages.provision.restore.target': 'Restore to',
  'pages.provision.restore.result': 'New version',
  'pages.provision.restore.reason': 'Reason',
  'pages.provision.restore.requestUser': 'Requested by',
  'pages.provision.restore.review': 'Review',
  'pages.provision.restore.note': 'Review note',
  'pages.provision.restore.request.title':
    'Request restoring state version {serial}',
  'pages.provision.restore.request.description':
    'Restoring rolls the resource list the platform remembers back to this version, which may no longer match what is in the cloud. Another person must approve the request. On approval the current change plan is voided, and after the restore a read-only check is required before any further change.',
  'pages.provision.restore.approve.title':
    'Approve restoring state version {serial}',
  'pages.provision.restore.approve.description':
    'On approval the current change plan of this stack is voided and the stack moves to "Needs check". New runs cannot be submitted until the execution engine finishes the restore. Make sure you have verified the reason with the requester.',
  'pages.provision.restore.reject.title': 'Reject restore request',
  'pages.provision.restore.cancel.title': 'Cancel approved restore',
  'pages.provision.restore.reject.description':
    'A new request can be made after rejecting or cancelling. After cancelling an approved request the stack still needs a read-only check.',
  'pages.provision.template.keyword': 'Name',
  'pages.provision.template.column.layer': 'Layer',
  'pages.provision.template.create.title': 'New template',
  'pages.provision.template.edit.title': 'Edit template',
  'pages.provision.template.created':
    'Template created. Publish its first version',
  'pages.provision.template.form.layer.tooltip':
    'Cross-stack references only go downwards: compute may reference data and network; data may reference network.',
  'pages.provision.template.form.enabled.tooltip':
    'A disabled template cannot be used for new stacks. Existing stacks are not affected.',
  'pages.provision.template.disable.title': 'Disable template "{name}"?',
  'pages.provision.template.disable.description':
    'It cannot be used for new stacks. Existing stacks are not affected.',
  'pages.provision.template.delete.title': 'Delete template "{name}"?',
  'pages.provision.template.delete.description':
    'A template still used by stacks cannot be deleted. All of its versions are deleted with it.',
  'pages.provision.template.action.versions': 'Versions',
  'pages.provision.template.version.title': 'Template versions: {name}',
  'pages.provision.template.version.create': 'Publish version',
  'pages.provision.template.version.create.title': 'Publish version: {name}',
  'pages.provision.template.version.publish': 'Publish',
  'pages.provision.template.version.published':
    'Version published. The platform is validating it with the executor',
  'pages.provision.template.warning.published':
    'Version published with {n} notices',
  'pages.provision.template.warning.title': 'Notices ({n})',
  'pages.provision.template.version.none': 'No published versions yet',
  'pages.provision.template.version.label': 'Version',
  'pages.provision.template.version.label.tooltip':
    'Cannot be changed once published, e.g. 1.0.0.',
  'pages.provision.template.version.label.rule':
    'Use letters, digits, dots, underscores and hyphens only',
  'pages.provision.template.version.note': 'Release note',
  'pages.provision.template.version.variableCount': 'Variables',
  'pages.provision.template.version.providers': 'Allowed providers',
  'pages.provision.template.version.providers.tooltip':
    'Source addresses of the providers the template uses, e.g. registry.opentofu.org/hashicorp/aws. Providers not listed here are rejected by the static check.',
  'pages.provision.template.version.providers.rule':
    'Enter a full provider source address in the form host/namespace/name',
  'pages.provision.template.version.protectedTypes': 'Protected resource types',
  'pages.provision.template.version.protectedTypes.tooltip':
    'Destroying or replacing resources of these types requires a destroy permit, e.g. database instances and storage buckets.',
  'pages.provision.template.version.protectedTypes.rule':
    'Resource types may contain lowercase letters, digits and underscores only',
  'pages.provision.template.version.files': 'Template files',
  'pages.provision.template.version.files.hint':
    'OpenTofu configuration files (.tf). A dependency lock file, .terraform.lock.hcl, may be included to pin provider versions and checksums. Never put access keys in the files; credentials come from the cloud account.',
  'pages.provision.template.version.files.path': 'File path',
  'pages.provision.template.version.files.add': 'Add file',
  'pages.provision.template.version.files.upload': 'Choose local files',
  'pages.provision.template.version.files.untitled': 'Untitled',
  'pages.provision.template.version.starter':
    'Start from a sample (new versions only)',
  'pages.provision.template.version.starter.minimal':
    'Minimal · platform variables only',
  'pages.provision.template.version.starter.ecs':
    'Alibaba Cloud · ECS + VPC + security group',
  'pages.provision.template.version.starter.apply': 'Fill in',
  'pages.provision.template.version.starter.applied':
    'Sample filled in; edit as needed before publishing',
  'pages.provision.template.version.starter.overwrite':
    'The sample replaces all current files. Continue?',
  'pages.provision.template.version.files.required':
    'At least one template file is required',
  'pages.provision.template.version.files.duplicate':
    'File paths must be unique',
  'pages.provision.template.version.variables': 'Variable definitions',
  'pages.provision.template.version.variables.hint':
    'Variables the requester fills in; they must match the variable blocks in the template files. {names} are passed in by the platform and need not be defined here.',
  'pages.provision.template.version.variables.add': 'Add variable',
  'pages.provision.variable.name': 'Name',
  'pages.provision.variable.name.rule':
    'Use letters, digits and underscores, starting with a letter or underscore',
  'pages.provision.variable.name.reserved':
    'This name is reserved by the platform',
  'pages.provision.variable.label': 'Label',
  'pages.provision.variable.type': 'Type',
  'pages.provision.variable.help': 'Help text',
  'pages.provision.variable.default': 'Default',
  'pages.provision.variable.default.tooltip':
    'Enter lists and maps as JSON. Sensitive variables cannot have a default.',
  'pages.provision.variable.options': 'Options',
  'pages.provision.variable.options.tooltip':
    'When set, requesters can only choose from these.',
  'pages.provision.variable.flags': 'Flags',
  'pages.provision.variable.flag.required': 'Required',
  'pages.provision.variable.flag.sensitive': 'Sensitive',
  'pages.provision.variable.flag.immutable': 'Immutable',
  'pages.provision.variable.immutable': 'Cannot be changed after creation',
  'pages.provision.variable.keepSecret': 'Saved. Leave empty to keep it',
  'pages.provision.variable.secretSaved': 'Saved, hidden',
  'pages.provision.variable.unset': 'Not set',
  'pages.provision.variable.none':
    'This template version has no variables to fill in',
  'pages.provision.variable.value': 'Value',
  'pages.provision.variable.rule.list': 'Enter a JSON array, e.g. ["a", "b"]',
  'pages.provision.variable.rule.map': 'Enter a JSON object (key-value pairs)',
  'pages.provision.variable.secretHint':
    'Leave sensitive variables empty to keep the saved values. If you change one of them, all previously saved sensitive variables must be entered again.',
  'pages.provision.template.version.files.tooMany':
    'A template can have at most {max} files. Adding these would exceed the limit, so nothing was added',
  'pages.provision.template.version.files.tooLarge':
    'Template files must not exceed 1 MiB in total',
  'pages.provision.template.version.runTimeout': 'Run time limit',
  'pages.provision.template.version.runTimeout.tooltip':
    'How long a run using this template version may take. When the limit is reached the runner interrupts the executor and waits for it to finish up instead of killing it. Temporary credentials are requested for this duration too. Leave empty to use the platform setting (2 hours by default).',
  'pages.provision.template.version.runTimeout.default': 'Platform default',
  'pages.provision.template.version.runTimeout.unit': 'min',
  'pages.provision.template.version.runTimeout.value': '{n} min',
  'permission.provision.template.validate': 'Re-validate template versions',
  'permission.provision.template.pricing': 'Edit pricing rules',
  'pages.provision.enum.category.compute': 'Compute',
  'pages.provision.enum.category.database': 'Database',
  'pages.provision.enum.category.network': 'Network',
  'pages.provision.enum.category.storage': 'Storage',
  'pages.provision.enum.category.cache': 'Cache',
  'pages.provision.enum.category.other': 'Other',
  'pages.provision.enum.validateStatus.none': 'Not validated',
  'pages.provision.enum.validateStatus.pending': 'Validating',
  'pages.provision.enum.validateStatus.passed': 'Passed',
  'pages.provision.enum.validateStatus.failed': 'Failed',
  'pages.provision.enum.optionsQuery.zones': 'Availability zones',
  'pages.provision.enum.optionsQuery.instance_types': 'Instance types',
  'pages.provision.enum.optionsQuery.images': 'Images',
  'pages.provision.enum.optionsQuery.vpcs': 'VPCs',
  'pages.provision.enum.optionsQuery.vswitches': 'Subnets (vSwitches)',
  'pages.provision.enum.optionsQuery.security_groups': 'Security groups',
  'pages.provision.template.column.category': 'Category',
  'pages.provision.template.column.applyRoles': 'Who can request',
  'pages.provision.template.column.latest': 'Latest version',
  'pages.provision.template.category.none': 'Uncategorized',
  'pages.provision.template.form.category.tooltip':
    'Templates are grouped by category when requesting resources. Leave empty for uncategorized.',
  'pages.provision.template.form.applyRoles': 'Roles that can request',
  'pages.provision.template.form.applyRoles.tooltip':
    'Leave empty to let everyone request with this template. Once roles are chosen, only people with those roles and people who can edit templates can see and use it.',
  'pages.provision.template.applyRoles.all': 'Everyone',
  'pages.provision.template.applyRoles.limited': '{n} role(s)',
  'pages.provision.template.builtin': 'Built-in',
  'pages.provision.template.versionCount': '{n} in total',
  'pages.provision.template.filter.enabledOnly': 'Enabled only',
  'pages.provision.template.version.publishFailed':
    'Failed to publish the version',
  'pages.provision.template.version.files.strict':
    'Use ASCII-only identifiers and put comments on their own lines. The data "external" data source and providers outside the allowed list are rejected.',
  'pages.provision.template.validate.title': 'Executor validation',
  'pages.provision.template.validate.hint':
    'After a version is published, the platform has the executor run init and validate on it; the result and diagnostics are kept on the version. When the platform only accepts validated templates, a version that has not passed cannot be used to create a stack or to switch versions.',
  'pages.provision.template.validate.action': 'Re-validate',
  'pages.provision.template.validate.busy':
    'A validation of this version is already running; check the result shortly',
  'pages.provision.template.validate.started':
    'Validation started; the result will show up shortly',
  'pages.provision.template.validate.errors': '{n} error(s)',
  'pages.provision.template.validate.counts':
    '{errors} error(s) · {warnings} warning(s)',
  'pages.provision.template.validate.severity.error': 'Error',
  'pages.provision.template.validate.severity.warning': 'Warning',
  'pages.provision.template.validate.notPassedHint':
    'This version has not passed executor validation. It cannot be used when the platform only accepts validated templates.',
  'pages.provision.variable.group': 'Group',
  'pages.provision.variable.group.tooltip':
    'Variables in the same group are shown together in the request form under the group name. Leave empty for no group.',
  'pages.provision.variable.formRules': 'Rules and conditions',
  'pages.provision.variable.showIf': 'Show when',
  'pages.provision.variable.showIf.tooltip':
    'Pick a variable: this variable is shown (and required, if marked so) only while that variable has one of the values given on the right. Only other text, number or switch variables can be referenced, and references must not form a cycle. Leave empty to always show.',
  'pages.provision.variable.showIf.always': 'Always shown',
  'pages.provision.variable.showIf.missing':
    'The referenced variable does not exist or is not a text, number or switch variable',
  'pages.provision.variable.showIf.values': 'Shown for these values',
  'pages.provision.variable.showIf.values.tooltip':
    'One value per line, up to 50. Write text as is, numbers as numbers, and true or false for a switch.',
  'pages.provision.variable.showIf.values.count':
    'Enter 1 to 50 values, one per line',
  'pages.provision.variable.showIf.values.type':
    'Values must match the type of the referenced variable (numbers for a number, true or false for a switch)',
  'pages.provision.variable.showIf.cycle':
    'The show conditions form a cycle (involving {name}); change one of the references',
  'pages.provision.variable.showIf.text': 'Shown when "{name}" is {values}',
  'pages.provision.variable.rule.minLen': 'Min length',
  'pages.provision.variable.rule.maxLen': 'Max length',
  'pages.provision.variable.rule.pattern': 'Format (regex)',
  'pages.provision.variable.rule.pattern.tooltip':
    'A regular expression (Go syntax) matched against the whole value, so ^ and $ are not needed. Up to 512 characters.',
  'pages.provision.variable.rule.min': 'Min value',
  'pages.provision.variable.rule.max': 'Max value',
  'pages.provision.variable.rule.minItems': 'Min items',
  'pages.provision.variable.rule.maxItems': 'Max items',
  'pages.provision.variable.rule.maxBelowMin':
    'The upper limit cannot be below the lower limit',
  'pages.provision.variable.source': 'Live options',
  'pages.provision.variable.source.tooltip':
    'Options are queried live from the selected cloud account when requesting, instead of a fixed option list (use one or the other). Requesters can still type a value when nothing is found.',
  'pages.provision.variable.source.none': 'No live query',
  'pages.provision.variable.source.exclusive':
    'Fixed options are already set; live options cannot be used as well',
  'pages.provision.variable.source.param.vpc': 'Filter by VPC',
  'pages.provision.variable.source.param.zone': 'Filter by zone',
  'pages.provision.variable.source.param.tooltip':
    'Pick a text variable: only options that belong to its current value are listed, and nothing is queried until it is filled in. Leave empty for no filter.',
  'pages.provision.variable.source.param.none': 'No filter',
  'pages.provision.variable.source.text': 'Live options: {query}',
  'pages.provision.variable.source.textWithParam':
    'Live options: {query} (filtered by "{name}")',
  'pages.provision.varRule.len.between':
    'Must be {min} to {max} characters long',
  'pages.provision.varRule.len.min': 'Must be at least {min} characters long',
  'pages.provision.varRule.pattern': 'Must match the format {pattern}',
  'pages.provision.varRule.range.between': 'Must be between {min} and {max}',
  'pages.provision.varRule.range.min': 'Must not be less than {min}',
  'pages.provision.varRule.range.max': 'Must not be greater than {max}',
  'pages.provision.varRule.items.between': 'Must have {min} to {max} items',
  'pages.provision.varRule.items.min': 'Must have at least {min} items',
  'pages.provision.options.placeholder': 'Pick an option or type a value',
  'pages.provision.options.needTarget':
    'Select a cloud account and enter the region first',
  'pages.provision.options.needDep':
    'Fill in "{name}" first, or just type a value',
  'pages.provision.options.loading':
    'Loading options. You can also type a value',
  'pages.provision.options.unavailable':
    'Live options are unavailable. You can type the value',
  'pages.provision.options.failed':
    'Failed to load options ({reason}). You can type the value',
  'pages.provision.options.empty': 'No options found. You can type the value',
  'pages.provision.options.truncated':
    'Only the first {n} options are listed. Type to filter or enter a value',
  'pages.provision.pricing.title': 'Pricing rules',
  'pages.provision.pricing.hint':
    'Monthly cost by resource address prefix plus the value of one attribute. Plan details use it to estimate how much a change adds or saves per month. Prices are maintained by the template owner; the platform does not query cloud price lists. Editing them does not require a new version.',
  'pages.provision.pricing.none':
    'No pricing rules; plans show no cost estimate',
  'pages.provision.pricing.edit': 'Edit pricing rules',
  'pages.provision.pricing.edit.title': 'Edit pricing rules: {label}',
  'pages.provision.pricing.edit.hint':
    'Each rule matches one kind of resource. Saving with no rules turns the estimate off.',
  'pages.provision.pricing.cleared': 'Cost estimate turned off',
  'pages.provision.pricing.currency': 'Currency',
  'pages.provision.pricing.currency.tooltip':
    'ISO 4217 code: three upper-case letters such as CNY or USD.',
  'pages.provision.pricing.currency.rule':
    'Enter three upper-case letters, such as CNY',
  'pages.provision.pricing.resource': 'Resource',
  'pages.provision.pricing.resource.tooltip':
    'A resource address prefix without an index: alicloud_instance. matches every resource of that type, alicloud_instance.web matches only that one.',
  'pages.provision.pricing.label': 'Label',
  'pages.provision.pricing.attribute': 'Priced by attribute',
  'pages.provision.pricing.attribute.tooltip':
    'Prices are looked up by the value of this resource attribute, for example instance_type. Leave empty for one monthly cost regardless of values.',
  'pages.provision.pricing.monthly': 'Monthly cost',
  'pages.provision.pricing.monthlyIn': 'Monthly cost ({currency})',
  'pages.provision.pricing.money.rule':
    'Enter a non-negative amount with at most two decimal places',
  'pages.provision.pricing.prices': 'Monthly cost per value',
  'pages.provision.pricing.prices.tooltip':
    'One per line as value=monthly cost, for example ecs.g7.large=320.50. Up to 500 lines.',
  'pages.provision.pricing.prices.rule':
    'Enter one value=monthly cost per line (1 to 500 lines, no repeated values, at most two decimal places)',
  'pages.provision.pricing.duplicate':
    'Only one rule is allowed per resource prefix and attribute',
  'pages.provision.pricing.add': 'Add rule',
  'pages.provision.pricing.more': '... {n} in total',
  'pages.provision.pricing.estimate.title': 'Cost estimate',
  'pages.provision.pricing.estimate.summary':
    'Estimated monthly cost {currency} {after} (before the change {before}, difference {delta})',
  'pages.provision.pricing.estimate.disclaimer':
    'An estimate for reference only; the cloud provider bill is authoritative. It covers only resources that have a pricing rule in the template.',
  'pages.provision.pricing.estimate.count': 'Count',
  'pages.provision.pricing.estimate.unpriced':
    '{n} kind(s) of resources have no pricing rule and are not included:',
  'pages.provision.stack.empty.new': 'No stacks yet',
  'permission.provision.stack.resolve_drift':
    'Request out-of-band change handling',
  'permission.provision.stack.review_drift':
    'Review out-of-band change handling',
  'permission.provision.stack.remove_waiver': 'Remove drift waivers',
  'pages.provision.error.PROVISION_DRIFT_STATE':
    'The out-of-band change or its request has changed state, or the stack already has an unfinished request',
  'pages.provision.enum.driftKind.attribute': 'Attribute difference',
  'pages.provision.enum.driftKind.external_write': 'External write',
  'pages.provision.enum.driftKind.orphan': 'Orphan resource',
  'pages.provision.enum.driftStatus.open': 'Open',
  'pages.provision.enum.driftStatus.resolved': 'Resolved',
  'pages.provision.enum.driftStatus.waived': 'Waived',
  'pages.provision.enum.driftStatus.closed': 'Closed',
  'pages.provision.enum.driftStatus.cleared': 'Cleared',
  'pages.provision.enum.resolutionKind.adopt': 'Adopt actual state',
  'pages.provision.enum.resolutionKind.revert': 'Revert',
  'pages.provision.enum.resolutionKind.waive': 'Waive',
  'pages.provision.enum.resolutionKind.close': 'Close',
  'pages.provision.enum.resolutionStatus.pending': 'Pending approval',
  'pages.provision.enum.resolutionStatus.running': 'In progress',
  'pages.provision.enum.resolutionStatus.done': 'Done',
  'pages.provision.enum.resolutionStatus.failed': 'Failed',
  'pages.provision.enum.resolutionStatus.rejected': 'Rejected',
  'pages.provision.enum.trigger.manual': 'Manual',
  'pages.provision.enum.trigger.schedule': 'Scheduled check',
  'pages.provision.enum.trigger.event': 'Event-triggered',
  'pages.provision.enum.trigger.resolution': 'Out-of-band handling',
  'pages.provision.stack.action.drift': 'Handle out-of-band changes',
  'pages.provision.stack.tab.drift': 'Out-of-band changes',
  'pages.provision.stack.notice.drifted':
    'The actual cloud state differs from the recorded state; no change plan can be generated until it is handled. You can adopt the actual state, revert, waive or close; adopting, waiving and closing need approval from another person.',
  'pages.provision.stack.notice.viewDrift': 'View out-of-band changes',
  'pages.provision.stack.notice.openDrifts':
    '{count} out-of-band change(s) are waiting to be handled.',
  'pages.provision.stack.notice.checkRequested':
    "A change to this stack's resources was noticed at {time}; a read-only check will run automatically shortly.",
  'pages.provision.drift.attributes': 'Changed attributes',
  'pages.provision.drift.attribute': 'Attribute',
  'pages.provision.drift.externalId': 'Cloud ID',
  'pages.provision.drift.lastRun': 'Last run that saw it',
  'pages.provision.drift.column.kind': 'Kind',
  'pages.provision.drift.column.target': 'Resource',
  'pages.provision.drift.column.source': 'Found by',
  'pages.provision.drift.column.seen': 'Seen',
  'pages.provision.drift.column.lastTime': 'Last seen',
  'pages.provision.drift.column.resolution': 'Handling',
  'pages.provision.drift.column.scope': 'Scope',
  'pages.provision.drift.column.link': 'Related',
  'pages.provision.drift.suspected': 'Suspected',
  'pages.provision.drift.action.delete': 'resource deleted out of band',
  'pages.provision.drift.source.check': 'Read-only check',
  'pages.provision.drift.source.audit': 'Cloud audit log',
  'pages.provision.drift.source.cmdb': 'Resource management',
  'pages.provision.drift.open.pending':
    '{user} requested "{kind}"; waiting for approval from another person.',
  'pages.provision.drift.open.running':
    '"{kind}" started by {user} is in progress.',
  'pages.provision.drift.approve': 'Approve',
  'pages.provision.drift.reject': 'Reject',
  'pages.provision.drift.cancel': 'Cancel request',
  'pages.provision.drift.cancel.title': 'Cancel this request?',
  'pages.provision.drift.request.adopt': 'Request adopt',
  'pages.provision.drift.request.revert': 'Revert changes',
  'pages.provision.drift.request.waive': 'Request waiver',
  'pages.provision.drift.request.close': 'Close selected',
  'pages.provision.drift.request.adopt.title':
    'Request to adopt the actual cloud state?',
  'pages.provision.drift.request.adopt.description':
    'Once another person approves, the platform updates the recorded state to match the cloud without touching cloud resources. Where a changed attribute comes from a variable, the actual value is also written back to that variable in a new revision. Where it cannot be written back (see the note on each item), the next change plan will change the resource back to the configuration; edit the configuration by hand to keep the cloud-side change.',
  'pages.provision.drift.request.revert.title':
    'Revert the out-of-band changes?',
  'pages.provision.drift.request.revert.description':
    'The platform immediately generates a revert plan that changes cloud resources back to the configuration. The plan needs approval as usual; handling is complete once it is approved and applied successfully.',
  'pages.provision.drift.request.waive.title':
    'Request a waiver for the {count} selected item(s)?',
  'pages.provision.drift.request.waive.description':
    'After another person approves, differences on the changed attributes of these resources no longer count as drift, and change plans will not change them back. Suitable for attributes managed by other systems, such as an instance count adjusted by auto scaling.',
  'pages.provision.drift.request.close.title':
    'Close the {count} selected item(s)?',
  'pages.provision.drift.request.close.description':
    'This means the external writes or orphan resources have been reviewed by a person and need no further handling. Confirmed items need approval from another person; suspected-only selections close immediately. The platform runs a read-only check afterwards.',
  'pages.provision.drift.waivers': 'Active waivers',
  'pages.provision.drift.removeWaiver.title': 'Remove this waiver?',
  'pages.provision.drift.removeWaiver.description':
    'Afterwards a difference on this attribute counts as drift again, and the platform runs a read-only check.',
  'pages.provision.drift.resolutions': 'Handling requests',
  'pages.provision.drift.scope.all': 'All differences',
  'pages.provision.drift.scope.items': '{count} item(s)',
  'pages.provision.drift.reason': 'Reason',
  'pages.provision.drift.review': 'Review',
  'pages.provision.drift.note': 'Note',
  'pages.provision.drift.approve.title': 'Approve "{kind}"?',
  'pages.provision.drift.approve.adopt.description':
    'On approval the platform submits a state sync run that updates the recorded state to match the cloud without touching cloud resources. When it succeeds, the actual values that can be written back are saved to variables in a new revision.',
  'pages.provision.drift.approve.waive.description':
    'On approval, differences on these attributes no longer count as drift, and the platform runs a read-only check.',
  'pages.provision.drift.approve.close.description':
    'On approval the selected items are closed, and the platform runs a read-only check.',
  'pages.provision.drift.approve.revert.description':
    'A revert is approved through its revert plan.',
  'pages.provision.drift.reject.title': 'Reject this request?',
  'pages.provision.drift.reject.description':
    'After rejection the out-of-band changes stay open and a new request can be made.',
  'pages.provision.plan.kind.revert': 'Revert',
  'pages.provision.plan.section.drift': 'Out-of-band changes to be overwritten',
  'pages.provision.run.notice.waiversDropped':
    'Waivers were not applied in this run: the configuration failed to load with them, so the runner dropped all waivers and ran again.',
  'pages.provision.account.form.section.drift': 'Out-of-band changes',
  'pages.provision.account.form.audit': 'Use cloud audit log',
  'pages.provision.account.form.audit.tooltip':
    "When on, the engine periodically pulls this account's cloud audit log with the read-only credential to find out-of-band writes on managed resources and orphan resources. The read-only credential needs permission to query audit events. Strict-tier stacks require it; it cannot be turned off while a strict-tier stack uses the account.",
  'pages.provision.account.form.cmdbSource': 'Linked collection source',
  'pages.provision.account.form.cmdbSource.tooltip':
    'The resource-management cloud collection source for this account. It is synced once after a successful apply, and resource management uses it to show which stack a resource belongs to. Leave empty to skip.',
  'pages.provision.account.form.identities': 'Automation identities',
  'pages.provision.account.form.identities.tooltip':
    'Identities used by automation such as backup, auto scaling or operations platforms. Their writes to managed resources only trigger a read-only check and are not counted as out-of-band changes directly. Up to 50.',
  'pages.provision.account.form.identities.add': 'Add identity',
  'pages.provision.account.form.identities.match': 'Match by',
  'pages.provision.account.form.identities.match.principal': 'Principal ID',
  'pages.provision.account.form.identities.match.access_key': 'Access key ID',
  'pages.provision.account.form.identities.match.name': 'User or role name',
  'pages.provision.account.form.identities.value': 'Value',
  'pages.provision.account.form.identities.note': 'Purpose (optional)',
  'pages.provision.account.column.audit': 'Audit log',
  'pages.provision.account.column.audit.tooltip':
    'Whether this account\'s cloud audit log is in use; click "On" to see pull progress per region',
  'pages.provision.account.audit.on': 'On',
  'pages.provision.account.audit.off': 'Off',
  'pages.provision.account.audit.progress': 'Audit log pull progress',
  'pages.provision.account.audit.none':
    'No pulls yet. Nothing is pulled when the engine is not deployed or the account has no stacks.',
  'pages.provision.account.audit.cursor': 'Read up to',
  'pages.provision.account.audit.lastPull': 'Last pull',
  'pages.provision.account.audit.events': 'Stored events',
  'pages.provision.account.audit.ok': 'OK',
  'pages.provision.account.audit.failed': 'Failed {count} time(s) in a row',
  'pages.provision.resource.view.list': 'List',
  'pages.provision.resource.view.graph': 'Dependencies',
  'pages.provision.resource.cmdb': 'Inventory record',
  'pages.provision.resource.cmdb.view': 'View record',
  'pages.provision.resource.cmdb.missing': 'Not recorded',
  'pages.provision.resource.cmdb.missing.tooltip':
    'Resource management has no record of this resource yet. If the cloud account is linked to a cloud collection source, the next collection adds it; otherwise the platform records it after an apply (identifier, type and region only).',
  'pages.provision.resource.graph.hint':
    'Arrows point from a resource to the resources that depend on it. Instances at the same address are merged into one node.',
  'pages.provision.resource.graph.truncated':
    'Too many resources: only the first {shown} of {total} are drawn.',
  'pages.provision.resource.graph.instances': '{count} instances',
  'pages.provision.drift.adopt.values': 'Written back to variables on adoption',
  'pages.provision.drift.adopt.blocker': 'Cannot be written back to variables',
  'pages.provision.drift.adopt.blocker.hint':
    'After adoption the recorded state follows reality, but the configuration stays the same, so the next change plan still treats this resource as configured. To keep the cloud-side change, edit the configuration by hand or use a waiver instead.',
  'pages.provision.drift.variables': 'Variables to write back',
  'pages.provision.drift.revision': 'Variables written back in a new revision',
  'pages.provision.apply.tier.productionHint':
    'The strict tier is recommended for production stacks: it requires the cloud account to have its operation audit log connected, so out-of-band changes are detected more completely.',
  'pages.provision.apply.account.noAudit':
    'This cloud account has no operation audit log connected: external writes on managed resources and orphan resources cannot be detected.',
  'pages.provision.stack.notice.noAudit':
    'The cloud account has no operation audit log connected: external writes on managed resources and orphan resources cannot be detected; only attribute differences found by read-only checks are reported.',
  'permission.provision.stack.import': 'Import existing resources',
  'permission.provision.stack.forget':
    'Remove resources from state (no destroy)',
  'permission.provision.stack.export_state': 'Export stack',
  'permission.provision.stack.import_state': 'Import state file',
  'permission.provision.stack.detach': 'Move off the platform',
  'permission.provision.stack.transfer': 'Split / merge stacks',
  'pages.provision.error.PROVISION_PLANE_UNAVAILABLE':
    'The internal API of the execution engine is not configured or temporarily unreachable. Contact the platform administrator',
  'pages.provision.error.PROVISION_RATE_LIMITED':
    'The hourly limit for this operation has been reached. Try again later',
  'pages.provision.error.PROVISION_PENDING_STATE_OPEN':
    'This stack has a pending state awaiting review. Adopt or discard it first',
  'pages.provision.error.PROVISION_FEATURE_DISABLED':
    'This feature is not enabled. Ask the platform administrator to turn on provision.phase3_enabled in the configuration',
  'pages.provision.pendingState.goto': 'Go to pending states',
  'pages.provision.enum.runKind.validate': 'Template validation',
  'pages.provision.enum.runKind.detach': 'Move off the platform',
  'pages.provision.enum.trigger.launch': 'Plan execution',
  'pages.provision.enum.trigger.ticket': 'Ticket',
  'pages.provision.enum.trigger.transfer': 'Split / merge',
  'pages.provision.enum.trigger.confirm': 'Confirmation plan',
  'pages.provision.enum.trigger.detach': 'Move off the platform',
  'pages.provision.enum.stateOpKind.import': 'Import',
  'pages.provision.enum.stateOpKind.forget': 'Remove',
  'pages.provision.enum.stateOpStatus.pending': 'Pending',
  'pages.provision.enum.stateOpStatus.planned': 'In a plan',
  'pages.provision.enum.stateOpStatus.done': 'Done',
  'pages.provision.enum.stateOpStatus.failed': 'Failed',
  'pages.provision.enum.stateOpStatus.cancelled': 'Cancelled',
  'pages.provision.enum.transferStatus.importing': 'Importing into target',
  'pages.provision.enum.transferStatus.forgetting': 'Removing from source',
  'pages.provision.enum.transferStatus.done': 'Done',
  'pages.provision.enum.transferStatus.failed': 'Failed',
  'pages.provision.enum.transferStep.plan_import': 'Import plan',
  'pages.provision.enum.transferStep.apply_import': 'Import apply',
  'pages.provision.enum.transferStep.verify_import': 'Import verify',
  'pages.provision.enum.transferStep.plan_forget': 'Removal plan',
  'pages.provision.enum.transferStep.apply_forget': 'Removal apply',
  'pages.provision.enum.transferStep.verify_forget': 'Removal verify',
  'pages.provision.stack.tab.stateOps': 'State operations',
  'pages.provision.stack.tab.transfer': 'Transfers',
  'pages.provision.stack.notice.stateAtRisk':
    'The final state from the executor may not have been fully written to the platform, so there may be cloud resources that are not in the state. Handle the pending state first (if any), then run a check.',
  'pages.provision.detach': 'Move off the platform',
  'pages.provision.detach.title': 'Move "{name}" off the platform',
  'pages.provision.detach.description':
    'All {n} resources in the stack are removed from the platform state and stay in the cloud; the platform no longer manages them. This cannot be undone. Submitting creates a run of kind Move off the platform; when it finishes the stack becomes Destroyed and the time is recorded. Export the stack first to keep a copy.',
  'pages.provision.detach.detached': 'Moved off the platform',
  'pages.provision.detach.detachedAt': 'Moved off the platform · {time}',
  'pages.provision.detach.detachedCount': 'Resources removed',
  'pages.provision.stateIo.export': 'Export stack',
  'pages.provision.stateIo.export.title': 'Export "{name}"',
  'pages.provision.stateIo.export.description':
    'The archive contains the state file in plain text (which may include passwords, keys and other sensitive values), the module files and the values of non-sensitive variables. Values of sensitive variables are not exported. Keep the downloaded file safe.',
  'pages.provision.stateIo.export.limit':
    'Each user has an hourly limit (10 by default; failed attempts count too). This export is recorded in the change log.',
  'pages.provision.stateIo.export.ok': 'Export',
  'pages.provision.stateIo.export.rateLimited':
    'The export limit has been reached. Try again later',
  'pages.provision.stateIo.import': 'Import state file',
  'pages.provision.stateIo.import.title': 'Import a state file into "{name}"',
  'pages.provision.stateIo.import.description':
    'Choose an existing OpenTofu / Terraform state file (up to {max}). The platform inspects it first: it lists the resources and checks who owns them, without writing anything. Resources that already belong to another stack are listed, and the file cannot be imported.',
  'pages.provision.stateIo.import.pick': 'Click or drag a state file here',
  'pages.provision.stateIo.import.inspecting': 'Inspecting…',
  'pages.provision.stateIo.import.tooLarge':
    'The file is larger than {max} and cannot be imported',
  'pages.provision.stateIo.import.fileSerial': 'Serial in the file',
  'pages.provision.stateIo.import.foreign':
    '{count} resources already belong to another stack; this state file cannot be imported',
  'pages.provision.stateIo.import.foreign.tag': 'Belongs to another stack',
  'pages.provision.stateIo.import.noResources':
    'The state file contains no resources',
  'pages.provision.stateIo.import.submit': 'Import',
  'pages.provision.stateIo.import.close': 'Close',
  'pages.provision.stateIo.import.done': 'Imported',
  'pages.provision.stateIo.import.done.description':
    '{count} resources were written as state version {serial}. The platform is generating a confirmation plan to check that the declarations match the state: with no changes the stack becomes In sync; if there are changes, adjust the configuration accordingly.',
  'pages.provision.stateIo.import.viewConfirm': 'View the confirmation run',
  'pages.provision.stateIo.import.noConfirm':
    'The confirmation plan could not be submitted automatically (see the change log for the reason). Generate a plan manually.',
  'pages.provision.stateOp.import': 'Import existing resource',
  'pages.provision.stateOp.import.title': 'Import an existing resource',
  'pages.provision.stateOp.import.description':
    'Bring a resource that already exists in the cloud under this stack. It must be declared in the template, must not be in the state of this stack and must not belong to another stack. Once recorded it goes with the next plan and only enters the state after that plan is approved and applied. The cloud resource is not changed.',
  'pages.provision.stateOp.import.address.tip':
    'Address of a resource declared in the root module of the template, optionally with an index, such as alicloud_instance.web or alicloud_instance.web[0]',
  'pages.provision.stateOp.import.externalId.tip':
    'ID of the resource in the cloud',
  'pages.provision.stateOp.note': 'Note',
  'pages.provision.stateOp.forget': 'Remove resource',
  'pages.provision.stateOp.forget.action': 'Remove',
  'pages.provision.stateOp.forget.title':
    'Remove a resource from state (no destroy)',
  'pages.provision.stateOp.forget.description':
    'The platform stops managing this resource and the cloud resource is kept. The template must no longer declare it, otherwise the next plan would recreate it. Once recorded it goes with the next plan and only leaves the state after that plan is approved and applied.',
  'pages.provision.stateOp.forget.address.tip':
    'Address of a resource in the current state of the stack, optionally with an index',
  'pages.provision.stateOp.hint':
    'Importing and removing only change the state recorded by the platform, never the cloud resources. Recorded operations go with the next plan and take effect once that plan is approved and applied; if the plan is rejected, voided or expires they return to Pending. Operations cannot be recorded or deleted while the stack has a run in progress, an unfinished plan or a split / merge in progress.',
  'pages.provision.stateOp.empty': 'No state operations yet',
  'pages.provision.stateOp.column.kind': 'Kind',
  'pages.provision.stateOp.column.plan': 'Plan',
  'pages.provision.stateOp.failReason': 'Failure reason: {reason}',
  'pages.provision.stateOp.source.transfer': 'Recorded by a split / merge',
  'pages.provision.stateOp.delete.title': 'Delete this state operation?',
  'pages.provision.stateOp.delete.description':
    'After deletion it will no longer go with a plan.',
  'pages.provision.stateOp.blocked.transfer':
    'The stack is being split / merged; state operations cannot be changed for now',
  'pages.provision.stateOp.blocked.run':
    'The stack has a run in progress. Wait for it to finish',
  'pages.provision.stateOp.blocked.plan':
    'The stack has an unfinished plan. Withdraw it or wait for it to finish',
  'pages.provision.stateOp.blocked.status':
    'The stack is Drifted or Needs check. Resolve that first',
  'pages.provision.stateOp.orphan': 'Import into state',
  'pages.provision.stateOp.orphan.title':
    'Import this orphan resource into the state?',
  'pages.provision.stateOp.orphan.description':
    'Address {address}, cloud ID {externalId}. The resource must be declared in the template. Once recorded it goes with the next plan and only enters the state after that plan is approved and applied. The cloud resource is not changed.',
  'pages.provision.stateOp.registered':
    'Recorded. It takes effect after a plan is generated and applied',
  'pages.provision.stateOp.registered.planNow': 'Generate a plan now?',
  'pages.provision.stateOp.registered.later': 'Later',
  'pages.provision.transfer.hint':
    'Moves a set of resources from one stack to another. Only the state of the two stacks changes, never the cloud resources. The platform runs six steps in order: generate an import plan on the target stack, apply it and confirm there is no difference, then generate a removal plan on the source stack, apply it and confirm there is no difference. If it fails or is aborted midway, both stacks become Needs check.',
  'pages.provision.transfer.create': 'Start transfer',
  'pages.provision.transfer.create.title': 'Move resources out of "{name}"',
  'pages.provision.transfer.create.description':
    'Move the selected resources to the target stack. Check the following before you start, otherwise the transfer fails:',
  'pages.provision.transfer.create.rule.revision':
    'Save a new configuration on the source stack without these resources, and a new configuration on the target stack that declares them. Otherwise the plans contain changes other than imports and removals and the transfer fails.',
  'pages.provision.transfer.create.rule.locked':
    'No other write operation is accepted on either stack during the transfer.',
  'pages.provision.transfer.create.rule.clean':
    'Neither stack may have a pending state awaiting review, pending state operations, a run in progress or an unfinished plan.',
  'pages.provision.transfer.create.rule.production':
    'Stacks in production require the elevated approval permission.',
  'pages.provision.transfer.create.rule.autoApprove':
    'The platform only auto-approves plans that touch the state alone; if a plan contains any other change, the transfer fails.',
  'pages.provision.transfer.target': 'Target stack',
  'pages.provision.transfer.items': 'Resources to move',
  'pages.provision.transfer.items.tip':
    'Select the resources to move, up to {max}. Leave the target address empty to keep the source address.',
  'pages.provision.transfer.items.selected': '{count} selected',
  'pages.provision.transfer.item.source': 'Source address',
  'pages.provision.transfer.item.target': 'Target address',
  'pages.provision.transfer.create.noItems': 'Select at least one resource',
  'pages.provision.transfer.created': 'Transfer started',
  'pages.provision.transfer.empty':
    'This stack has not taken part in any transfer yet',
  'pages.provision.transfer.column.direction': 'Direction',
  'pages.provision.transfer.direction.out': 'Out',
  'pages.provision.transfer.direction.in': 'In',
  'pages.provision.transfer.column.peer': 'Other stack',
  'pages.provision.transfer.column.step': 'Current step',
  'pages.provision.transfer.column.current': 'Current plan / run',
  'pages.provision.transfer.column.failReason': 'Failure reason',
  'pages.provision.transfer.doneTime': 'Ended {time}',
  'pages.provision.transfer.abort': 'Abort',
  'pages.provision.transfer.abort.title': 'Abort this transfer?',
  'pages.provision.transfer.abort.description':
    'Plans created by the transfer that have not been applied are voided, and both stacks become Needs check; run a read-only check on each. Steps that were already applied are not rolled back.',
  'pages.provision.transfer.abort.reason': 'Reason',
  'pages.provision.transfer.abort.busy':
    'A run of this transfer is still in progress. Wait for it to finish, or stop that run first, then abort',
  'pages.provision.transfer.aborted': 'Transfer aborted',
  'pages.provision.transfer.blocked.empty':
    'The stack has no resources to move',
  'pages.provision.transfer.blocked.transfer':
    'The stack already takes part in a transfer',
  'pages.provision.transfer.blocked.busy':
    'The stack has a run in progress or an unfinished plan',
  'pages.provision.transfer.blocked.stateOps':
    'The stack has open state operations. Plan and apply them, or delete them first',
  'pages.provision.transfer.notice':
    'A split / merge with "{peer}" is in progress. Other write operations are not accepted for now.',
  'pages.provision.transfer.notice.view': 'View transfer',
};
