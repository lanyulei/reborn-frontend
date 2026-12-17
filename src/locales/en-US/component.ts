export default {
  'component.langDropdown.label': 'Switch language',
  'component.deptSelect.disabled': '{name} (disabled)',
  'component.userDeptTags.primary': 'Primary department',
  // 字段类型（全站统一的名称）
  'component.schemaForm.type.string': 'Single-line text',
  'component.schemaForm.type.text': 'Multi-line text',
  'component.schemaForm.type.int': 'Integer',
  'component.schemaForm.type.float': 'Decimal',
  'component.schemaForm.type.bool': 'Yes / No',
  'component.schemaForm.type.enum': 'Dropdown',
  'component.schemaForm.type.datetime': 'Date & time',
  'component.schemaForm.type.user': 'User',
  'component.schemaForm.type.dept': 'Department',
  'component.schemaForm.type.file': 'Attachment',
  'component.schemaForm.type.json': 'JSON',
  'component.schemaForm.type.ip': 'IP address',
  'component.schemaForm.type.ref': 'Resource reference',
  // 字段配置
  'component.schemaForm.field.name': 'Field name',
  'component.schemaForm.field.code': 'Field code',
  'component.schemaForm.field.type': 'Field type',
  'component.schemaForm.field.required': 'Required',
  'component.schemaForm.field.options': 'Options',
  'component.schemaForm.field.options.placeholder':
    'Type and press Enter to add',
  'component.schemaForm.field.options.invalid':
    'Each option must be 1-{max} characters',
  'component.schemaForm.field.options.tooltip':
    'The actual value is what gets stored and filtered; the display value is only shown in the UI',
  'component.schemaForm.field.options.add': 'Add option',
  'component.schemaForm.field.options.value': 'Actual value',
  'component.schemaForm.field.options.label': 'Display value',
  'component.schemaForm.field.options.label.tip':
    'Shown instead of the actual value when set',
  'component.schemaForm.field.refModel': 'Referenced model',
  'component.schemaForm.field.min': 'Minimum',
  'component.schemaForm.field.max': 'Maximum',
  'component.schemaForm.field.max.invalid':
    'Maximum cannot be less than minimum',
  'component.schemaForm.field.minLen': 'Min length',
  'component.schemaForm.field.maxLen': 'Max length',
  'component.schemaForm.field.pattern': 'Format check (regex)',
  'component.schemaForm.field.pattern.tooltip':
    'Input must match this regular expression; leave empty to skip the check',
  'component.schemaForm.field.pattern.invalid': 'Invalid regular expression',
  'component.schemaForm.field.description': 'Help text',
  'component.schemaForm.type.date': 'Date',
  'component.schemaForm.format.email.invalid': 'Enter a valid email address',
  'component.schemaForm.format.phone.invalid': 'Enter a valid phone number',
  'component.schemaForm.format.url.invalid':
    'Enter a link starting with http:// or https://',
  'component.schemaForm.field.multiple': 'Allow multiple',
  'component.schemaForm.field.multiple.file': 'Allow multiple files',
  'component.schemaForm.field.format': 'Content format',
  'component.schemaForm.field.format.none': 'Any',
  'component.schemaForm.field.format.email': 'Email',
  'component.schemaForm.field.format.phone': 'Phone',
  'component.schemaForm.field.format.url': 'Link',
  'component.schemaForm.field.unit': 'Unit',
  'component.schemaForm.field.unit.placeholder': 'e.g. GB',
  'component.schemaForm.field.precision': 'Decimal places',
  'component.schemaForm.field.placeholder': 'Placeholder',
  'component.schemaForm.field.placeholder.tooltip':
    'Grey example text shown inside the input',
  'component.schemaForm.field.defaultValue': 'Initial value',
  'component.schemaForm.field.defaultValue.tooltip':
    'Pre-filled when the form opens; can be changed',
  'component.schemaForm.field.bool.true': 'Yes',
  'component.schemaForm.field.bool.false': 'No',
  'component.schemaForm.field.width': 'Field width',
  'component.schemaForm.field.width.tooltip':
    'Only applies to the two-column layout. Default: multi-line text takes a full row, other fields take half a row',
  'component.schemaForm.field.width.auto': 'Default',
  'component.schemaForm.field.width.full': 'Full row',
  'component.schemaForm.field.width.half': 'Half row',
  'component.schemaForm.field.group': 'Group',
  'component.schemaForm.field.group.tooltip':
    'Adjacent fields with the same group share one heading',
  'component.schemaForm.field.group.placeholder': 'Type or pick a group name',
  'component.schemaForm.field.showWhen': 'Display condition',
  'component.schemaForm.field.showWhen.tooltip':
    'Shown only when an earlier field has one of the chosen values; not required while hidden',
  'component.schemaForm.field.showWhen.field': 'Always shown',
  'component.schemaForm.field.showWhen.values': 'Is one of',
  'component.schemaForm.field.showWhen.values.required':
    'Select at least one value',
  'component.schemaForm.field.options.duplicate':
    'Actual value "{value}" is duplicated',
  'component.schemaForm.field.options.bulk': 'Add in bulk',
  'component.schemaForm.field.options.bulk.tip':
    'One option per line; write "actual value|display value" to set a display value. Actual values that already exist are skipped.',
  'component.schemaForm.field.options.bulk.overflow':
    'At most {max} options are allowed; {n} were not added',
  'component.schemaForm.field.pattern.unsupported':
    'Lookarounds such as (?=…) or (?!…) and backreferences such as \\1 are not supported',
  'component.schemaForm.field.defaultValue.range':
    'The initial value is outside the minimum and maximum',
  'component.schemaForm.field.defaultValue.length':
    'The length of the initial value violates the length limit',
  'component.schemaForm.field.defaultValue.pattern':
    'The initial value does not match the format check regex',
  'component.schemaForm.json.invalid': 'Must be valid JSON',
  'component.schemaForm.ip.invalid': 'Must be a valid IP address',

  // Flow designer
  'component.flow.start': 'Initiator',
  'component.flow.start.hint': 'The flow begins after submission',
  'component.flow.finish': 'End',
  'component.flow.add': 'Add step',
  'component.flow.add.task': 'Approver',
  'component.flow.add.cc': 'CC',
  'component.flow.add.exclusive': 'Conditional Branches',
  'component.flow.add.parallel': 'Parallel Branches',
  'component.flow.node.task': 'Approval',
  'component.flow.node.cc': 'CC',
  'component.flow.node.task.empty': 'Set the approvers',
  'component.flow.node.cc.empty': 'Set the recipients',
  'component.flow.group.exclusive': 'Conditional',
  'component.flow.group.parallel': 'Parallel',
  'component.flow.group.exclusive.add': 'Add Condition',
  'component.flow.group.parallel.add': 'Add Branch',
  'component.flow.branch.name': 'Branch {n}',
  'component.flow.branch.default': 'Otherwise',
  'component.flow.branch.default.hint': 'Taken when no other condition matches',
  'component.flow.branch.default.desc':
    'This branch is taken when no other condition matches; it cannot be removed.',
  'component.flow.branch.parallel.hint': 'Runs alongside the other branches',
  'component.flow.branch.parallel.desc':
    'Parallel branches run together; the flow continues once all of them finish.',
  'component.flow.branch.condition.empty': 'Set the condition',
  'component.flow.end.join': 'Continue after merging',
  'component.flow.end.finish': 'End the flow',
  'component.flow.end.jump': 'Jump to: {name}',
  'component.flow.panel.task': 'Approver Settings',
  'component.flow.panel.cc': 'CC Settings',
  'component.flow.panel.branch': 'Branch Settings',
  'component.flow.field.name': 'Step Name',
  'component.flow.field.branchName': 'Branch Name',
  'component.flow.field.assignee.task': 'Approvers',
  'component.flow.field.assignee.cc': 'Recipients',
  'component.flow.field.assignee.tooltip':
    'Several rules may be added; their results are merged',
  'component.flow.field.mode': 'When Several Approvers',
  'component.flow.field.mode.tooltip':
    'Any: one approval is enough; All: everyone must approve; In order: approvers act one after another',
  'component.flow.field.onEmpty': 'When No One Is Found',
  'component.flow.field.onEmpty.tooltip':
    'What to do when the rules resolve to no active user. Hold the Flow: the flow does not enter this step and does not pass by itself; starting the flow or the previous action fails with a no-assignee error, and when a timer or timeout was moving the flow here, an item marked Needs Attention appears under Waiting in the flow details; Skip: the step is bypassed, so this approval counts as passed',
  'component.flow.field.rejectTo': 'On Rejection',
  'component.flow.field.rejectTo.placeholder': 'End the flow (rejected)',
  'component.flow.field.rejectTo.tooltip':
    'Leave empty to end the flow as rejected, or pick a step to send it back to',
  'component.flow.field.condition': 'Condition',
  'component.flow.field.condition.tooltip':
    'Branches are evaluated left to right; the first match wins',
  'component.flow.field.end': 'After This Branch',
  'component.flow.field.end.tooltip':
    'A jump can send the flow back to an earlier step; only steps in the same parallel branch are allowed',
  'component.flow.mode.any': 'Any',
  'component.flow.mode.all': 'All',
  'component.flow.mode.sequential': 'In Order',
  'component.flow.onEmpty.skip': 'Skip',
  'component.flow.onEmpty.admin': 'Hand to Workflow Admin',
  'component.flow.onEmpty.block': 'Hold the Flow',
  'component.flow.rule.add': 'Add Rule',
  'component.flow.rule.user': 'Specific Users',
  'component.flow.rule.role': 'Roles',
  'component.flow.rule.initiator': 'Initiator',
  'component.flow.rule.deptLeader': 'Department Leader',
  'component.flow.rule.deptLeaderOf': 'Leader of Department',
  'component.flow.rule.formUser': 'User in Form',
  'component.flow.rule.formDeptLeader': 'Leader of Form Department',
  'component.flow.rule.formOncall': 'On-call of Form Schedule',
  'component.flow.rule.oncall': 'On-call',
  'component.flow.rule.oncall.group': 'Select on-call group',
  'component.flow.rule.oncall.schedule': 'Select schedule',
  'component.flow.rule.oncall.disabled': '{name} (disabled)',
  'component.flow.rule.oncall.text': 'On-call: {group} / {schedule}',
  'component.flow.rule.oncall.skipHint':
    'There is no handler when the schedule has a gap, is disabled, or the on-call person is the initiator; Skip would bypass this approval step',
  'component.flow.rule.user.placeholder': 'Search and select users',
  'component.flow.rule.role.placeholder': 'Select roles',
  'component.flow.rule.role.text': 'Roles: {names}',
  'component.flow.rule.initiator.hint': 'Handled by the initiator',
  'component.flow.rule.superAdmin': 'System Administrators',
  'component.flow.rule.superAdmin.hint':
    'Handled by all current super admins; no account, role or department has to be set up first',
  'component.flow.rule.handlerDeptLeader': 'Leader of Handler Department',
  'component.flow.rule.handlerDeptLeader.hint':
    'Handled by the leader of the handler department set on the ticket template; falls back to the parent department when it has no leader',
  'component.flow.rule.deptMember': 'Members of Department',
  'component.flow.rule.deptMember.text': 'Members of {name}',
  'component.flow.rule.formDeptMember': 'Members of Form Department',
  'component.flow.rule.formDeptMember.text':
    'Members of form department: {field}',
  'component.flow.rule.handlerDeptMember': 'Members of Handler Department',
  'component.flow.rule.handlerDeptMember.hint':
    'Handled by any member of the handler department set on the ticket template',
  'component.flow.rule.member.includeSub': 'Include sub-departments',
  'component.flow.rule.member.includeSub.tooltip':
    'Also members of every sub-department; a task takes at most 100 assignees, the rest are not notified',
  'component.flow.rule.member.excludeInitiator': 'Exclude initiator',
  'component.flow.rule.member.excludeInitiator.tooltip':
    'For approval steps: the initiator cannot handle it',
  'component.flow.rule.deptLeader.prefix': 'Level',
  'component.flow.rule.deptLeader.suffix': 'up',
  'component.flow.rule.deptLeader.direct':
    "Leader of the initiator's department",
  'component.flow.rule.deptLeader.text':
    'Leader of the department {level} levels up',
  'component.flow.rule.deptLeader.hint':
    "Level 1 is the initiator's own department; when that level has no leader (or the leader is the initiator), the search continues upward",
  'component.flow.rule.deptLeaderOf.placeholder': 'Select a department',
  'component.flow.rule.deptLeaderOf.text': 'Leader of {name}',
  'component.flow.rule.field.placeholder': 'Form field',
  'component.flow.rule.formUser.text': 'Form user: {field}',
  'component.flow.rule.formDeptLeader.text':
    'Leader of form department: {field}',
  'component.flow.rule.formOncall.text': 'On-call of form schedule: {field}',
  'component.flow.condition.builder': 'Builder',
  'component.flow.condition.expr': 'Expression',
  'component.flow.condition.expr.hint':
    'A CEL expression that evaluates to a boolean; reference form data as form.field.',
  'component.flow.condition.and': 'All of',
  'component.flow.condition.or': 'Any of',
  'component.flow.condition.and.sep': ' and ',
  'component.flow.condition.or.sep': ' or ',
  'component.flow.condition.field': 'Field',
  'component.flow.condition.value': 'Value',
  'component.flow.condition.add': 'Add Condition',
  'component.flow.condition.op.==': 'equals',
  'component.flow.condition.op.!=': 'not equal',
  'component.flow.condition.op.>': 'greater than',
  'component.flow.condition.op.>=': 'at least',
  'component.flow.condition.op.<': 'less than',
  'component.flow.condition.op.<=': 'at most',
  'component.flow.condition.op.contains': 'contains',
  'component.flow.remove.node.title': 'Delete step',
  'component.flow.remove.node.content':
    'Delete "{name}"? Its configured assignees will be removed as well.',
  'component.flow.remove.branch.title': 'Delete branch',
  'component.flow.remove.branch.content':
    'Delete "{name}"? All steps inside this branch will be removed as well.',
  'component.flow.condition.type': 'Value type',
  'component.flow.condition.type.auto': 'Auto',
  'component.flow.condition.type.string': 'Text',
  'component.flow.condition.type.number': 'Number',
  'component.flow.condition.type.bool': 'Boolean',
  'component.flow.condition.contains.text': '{field} contains {value}',

  // Validation issues (by backend code)
  'component.flow.issue.ASSIGNEE_MISSING': 'No assignee is configured',
  'component.flow.issue.ASSIGNEE_RULE_INVALID':
    'An assignee rule is incomplete',
  'component.flow.issue.ASSIGNEE_TOO_MANY': 'Too many assignee rules',
  'component.flow.issue.CONDITION_MISSING': 'The branch condition is missing',
  'component.flow.issue.CONDITION_INVALID': 'The branch condition is invalid',
  'component.flow.issue.CONDITION_TOO_LONG': 'The branch condition is too long',
  'component.flow.issue.GRAPH_INVALID':
    'The stored draft is not a valid workflow graph',
  'component.flow.issue.GRAPH_SIZE':
    'The flow has too many steps or connections',
  'component.flow.issue.NODE_ID_INVALID': 'A step ID is malformed',
  'component.flow.issue.NODE_ID_DUPLICATE': 'Duplicate step ID',
  'component.flow.issue.NODE_TYPE_UNKNOWN': 'Unsupported step type',
  'component.flow.issue.START_COUNT': 'The flow must have exactly one start',
  'component.flow.issue.END_MISSING': 'The flow has no end',
  'component.flow.issue.ADMINS_INVALID':
    'Workflow admins are invalid or exceed the limit',
  'component.flow.issue.ADMINS_REQUIRED':
    'This step is set to "Hand to Workflow Admin", but the flow has no workflow admins yet',
  'component.flow.issue.EDGE_ID_INVALID': 'A connection ID is malformed',
  'component.flow.issue.EDGE_ID_DUPLICATE': 'Duplicate connection ID',
  'component.flow.issue.EDGE_ENDPOINT_MISSING':
    'A connection points to a missing step',
  'component.flow.issue.EDGE_SELF_LOOP':
    'This branch jumps to its own last step; choose another destination',
  'component.flow.issue.CONDITION_NOT_ALLOWED':
    'Only conditional and inclusive branches may carry a condition',
  'component.flow.issue.START_DEGREE':
    'The start must lead to exactly one step',
  'component.flow.issue.END_DEGREE':
    'No path reaches the end of the flow: every branch jumps away',
  'component.flow.issue.TASK_DEGREE': 'This step is not properly connected',
  'component.flow.issue.ON_REJECT_NOT_ALLOWED':
    'Only user tasks may set a reject destination',
  'component.flow.issue.GATEWAY_DEGREE':
    'This branch group is not properly connected',
  'component.flow.issue.DEFAULT_WITH_CONDITION':
    'The default branch must not carry a condition',
  'component.flow.issue.DEFAULT_BRANCH':
    'A conditional group must have exactly one default branch',
  'component.flow.issue.ASSIGNEE_MODE': 'Unsupported multi-assignee mode',
  'component.flow.issue.ASSIGNEE_ON_EMPTY': 'Unsupported empty-assignee policy',
  'component.flow.issue.ASSIGNEE_RULE_UNKNOWN': 'Unsupported assignee rule',
  'component.flow.issue.JOIN_NOT_ALLOWED':
    'Only parallel or inclusive forks may reference a join',
  'component.flow.issue.JOIN_MISSING':
    'A parallel or inclusive group has no matching join',
  'component.flow.issue.JOIN_SHARED': 'A join can pair with only one fork',
  'component.flow.issue.JOIN_MISMATCH':
    'The fork and its join have different branch counts',
  'component.flow.issue.JOIN_UNPAIRED':
    'A parallel join with several inputs must pair with a fork',
  'component.flow.issue.PARALLEL_CROSS':
    'A connection may not link two different parallel branches',
  'component.flow.issue.JOIN_OUTSIDE':
    'The join of a nested group must stay inside the enclosing parallel branch',
  'component.flow.condition.incomplete':
    'A condition row is half filled (no field or no value): complete or remove it for the condition to take effect. To compare with empty text, set the value type to Text',
  'component.flow.issue.EDGE_DUPLICATE':
    'Several empty branches in one group; merge or remove them',
  'component.flow.issue.UNREACHABLE':
    'This step is unreachable: every branch before it jumps away or ends',
  'component.flow.issue.DEAD_END':
    'The flow cannot reach its end from this step',
  'component.flow.issue.AUTO_LOOP':
    'There is a loop that passes no approval step',
  'component.flow.issue.ON_REJECT_TARGET': 'The rejection target is invalid',
  'component.flow.issue.ON_REJECT_REGION':
    'The rejection target must be in the same parallel branch',
  'component.flow.issue.PARALLEL_ENTRY':
    'A jump may not enter a parallel branch from outside',
  'component.flow.issue.PARALLEL_ESCAPE':
    'Every parallel branch must reach the merge point; it cannot end or jump out',
  'component.flow.issue.PARALLEL_OVERLAP':
    'Parallel branches may not jump into each other',
  'component.flow.issue.NODE_NAME_TOO_LONG': 'The step name is too long',
  'component.flow.copy': 'Duplicate',
  'component.flow.group.copy': 'Duplicate the whole branch group',
  'component.flow.group.collapse': 'Collapse',
  'component.flow.group.expand': 'Expand branches',
  'component.flow.group.collapsed': '{branches} branches · {nodes} nodes',
  'component.flow.group.collapsed.issues':
    '{n} issue(s) inside; expand to view',
  'component.flow.add.inclusive': 'Inclusive branches',
  'component.flow.add.timer': 'Timer / wait',
  'component.flow.add.service': 'Automatic task',
  'component.flow.add.sub': 'Sub-process',
  'component.flow.node.timer': 'Wait',
  'component.flow.node.service': 'Automatic task',
  'component.flow.node.sub': 'Sub-process',
  'component.flow.node.timer.empty': 'Set how long to wait',
  'component.flow.node.service.empty': 'Choose a webhook endpoint',
  'component.flow.node.sub.empty': 'Choose the workflow to start',
  'component.flow.panel.timer': 'Timer settings',
  'component.flow.panel.service': 'Automatic task settings',
  'component.flow.panel.sub': 'Sub-process settings',
  'component.flow.group.inclusive': 'Inclusive branches',
  'component.flow.group.inclusive.add': 'Add condition',
  'component.flow.branch.inclusive.desc':
    'Every branch whose condition holds is taken; the flow continues once all taken branches finish, so a branch cannot jump away or end the flow.',
  'component.flow.branch.default.hint.inclusive':
    'Taken when no other condition holds',
  'component.flow.branch.default.desc.inclusive':
    'Taken only when no other branch condition holds.',
  'component.flow.unit.minute': 'minutes',
  'component.flow.unit.hour': 'hours',
  'component.flow.unit.day': 'days',
  'component.flow.duration.minute': '{n} min',
  'component.flow.duration.hour': '{n} h',
  'component.flow.duration.day': '{n} d',
  'component.flow.duration.minute.work': '{n} working min',
  'component.flow.duration.hour.work': '{n} working h',
  'component.flow.duration.day.work': '{n} working d',
  'component.flow.duration.workTime': 'Working time only',
  'component.flow.timer.delay': 'Delay',
  'component.flow.timer.until': 'Until a time',
  'component.flow.timer.signal': 'Wait for a signal',
  'component.flow.timer.delay.text': 'Wait {duration}',
  'component.flow.timer.until.text': 'Until the time in form field {field}',
  'component.flow.timer.signal.text': 'Wait for signal {signal}',
  'component.flow.service.text': 'Call {name}',
  'component.flow.sub.text': 'Start {name}',
  'component.flow.timeout.text': 'due in {duration}',
  'component.flow.timeout.remind': 'Remind the assignees only',
  'component.flow.timeout.approve': 'Approve automatically',
  'component.flow.timeout.reject': 'Reject automatically',
  'component.flow.timeout.admin': 'Hand over to the workflow admins',
  'component.flow.field.timerMode': 'Wait mode',
  'component.flow.field.duration': 'Duration',
  'component.flow.field.untilField': 'Form field holding the time',
  'component.flow.field.untilField.extra':
    'The field must hold a date-time. If it is missing or already past, the flow continues immediately.',
  'component.flow.field.signal': 'Signal name',
  'component.flow.field.signal.extra':
    'The flow waits here until an external system or an admin sends a signal with this name.',
  'component.flow.field.signal.pattern':
    'Start with a letter; 1-64 letters, digits, dots, underscores or hyphens',
  'component.flow.field.webhook': 'Webhook endpoint',
  'component.flow.field.webhook.placeholder': 'Choose the endpoint to call',
  'component.flow.field.webhook.extra':
    'Called automatically on arrival; the flow continues on success, retries on failure and stops for an admin after repeated failures. Endpoints are managed under Workflow Settings.',
  'component.flow.field.webhook.disabled': '{name} (disabled)',
  'component.flow.field.webhook.warn.disabled':
    'This endpoint is disabled; the flow will fail here',
  'component.flow.field.webhook.warn.missing':
    'This endpoint does not exist or was deleted',
  'component.flow.field.subProcess': 'Sub-process',
  'component.flow.field.subProcess.placeholder': 'Choose the workflow to start',
  'component.flow.field.subProcess.extra':
    'Starts the published version of the chosen workflow on arrival and waits for it: the flow continues if it passes and ends with it if it is rejected or terminated.',
  'component.flow.field.timeout': 'Time limit',
  'component.flow.field.timeout.tooltip':
    'What happens if the task is still pending when the limit is reached; a reminder can be sent beforehand',
  'component.flow.field.timeout.action': 'When overdue',
  'component.flow.field.timeout.remind': 'Remind before due',
  'component.flow.issue.TIMER_INVALID': 'The timer is not fully configured',
  'component.flow.issue.SERVICE_INVALID': 'No webhook endpoint chosen',
  'component.flow.issue.SERVICE_WEBHOOK_MISSING':
    'The webhook endpoint does not exist or is disabled',
  'component.flow.issue.SUBPROCESS_INVALID':
    'No workflow chosen for the sub-process',
  'component.flow.issue.SUBPROCESS_MISSING':
    'The sub-process workflow does not exist',
  'component.flow.field.permissions': 'Form permissions',
  'component.flow.field.permissions.tooltip':
    'What the handler can do with each form field at this step. Each row picks a template that uses this workflow and one of its fields; "All templates" applies to every template, and a template-specific row for the same field takes precedence. Unlisted fields are read-only.',
  'component.flow.field.permissions.allForms': 'All templates',
  'component.flow.field.permissions.template': 'Form template',
  'component.flow.field.permissions.select': 'Select a field',
  'component.flow.field.permissions.code': 'Field code',
  'component.flow.field.permissions.add': 'Add field permission',
  'component.flow.field.permissions.invalid':
    'Field codes must start with a letter, contain only letters, digits and underscores, and be unique within a template',
  'component.flow.permission.readonly': 'Read-only',
  'component.flow.permission.editable': 'Editable',
  'component.flow.permission.required': 'Required',
  'component.flow.permission.hidden': 'Hidden',
  'component.flow.issue.FORM_PERMISSION_INVALID':
    'Form permissions are invalid',
  'component.flow.issue.SUBPROCESS_CYCLE':
    'The sub-process calls back into this workflow, forming a loop',
  'component.flow.issue.SUBPROCESS_SELF':
    'A workflow cannot call itself as a sub-process',
  'component.flow.issue.TIMEOUT_INVALID': 'The time limit is not valid',
  'component.flow.issue.TIMEOUT_NOT_ALLOWED':
    'Only user tasks may have a time limit',
  // 图标库（全站共用的图标选择器）
  'component.icon.select': 'Select an icon',
  'component.icon.default': 'Default',
  'component.icon.search': 'Search icons',
  'component.icon.empty': 'No matching icons',
  'component.icon.group.infra': 'Infrastructure',
  'component.icon.group.office': 'Office',
  'component.icon.group.general': 'General',
  'component.icon.server': 'Server',
  'component.icon.vm': 'Virtual machine',
  'component.icon.network': 'Network',
  'component.icon.switch': 'Switch',
  'component.icon.router': 'Router',
  'component.icon.firewall': 'Firewall',
  'component.icon.balancer': 'Load balancer',
  'component.icon.cloud': 'Cloud resource',
  'component.icon.cloud-server': 'Cloud server',
  'component.icon.database': 'Database',
  'component.icon.storage': 'Storage',
  'component.icon.chip': 'Chip / middleware',
  'component.icon.app': 'Application',
  'component.icon.container': 'Container',
  'component.icon.cluster': 'Cluster',
  'component.icon.service': 'Service',
  'component.icon.domain': 'Domain',
  'component.icon.certificate': 'Certificate',
  'component.icon.key': 'Key',
  'component.icon.rack': 'Rack',
  'component.icon.datacenter': 'Data center',
  'component.icon.monitor': 'Monitoring',
  'component.icon.queue': 'Message queue',
  'component.icon.ticket': 'Ticket',
  'component.icon.calendar': 'Calendar',
  'component.icon.clock': 'Time',
  'component.icon.file': 'Document',
  'component.icon.chat': 'Chat',
  'component.icon.mail': 'Mail',
  'component.icon.phone': 'Phone',
  'component.icon.bell': 'Notification',
  'component.icon.team': 'Team',
  'component.icon.idcard': 'Account',
  'component.icon.wallet': 'Expense',
  'component.icon.cart': 'Purchase',
  'component.icon.truck': 'Logistics',
  'component.icon.printer': 'Printing',
  'component.icon.laptop': 'Computer',
  'component.icon.book': 'Knowledge base',
  'component.icon.project': 'Project',
  'component.icon.business': 'Business',
  'component.icon.user': 'User',
  'component.icon.cube': 'General',
  'component.icon.sliders': 'Config change',
  'component.icon.alert': 'Alert',
  'component.icon.lock': 'Permission',
  'component.icon.bug': 'Bug',
  'component.icon.rocket': 'Release',
  'component.icon.tag': 'Tag',
  'component.icon.home': 'Home',
  'component.icon.question': 'Inquiry',
  'component.chat.citation': 'Knowledge #{n}',

  // Flow designer: start / end node names (saved with the graph) and list separator
  'component.flow.node.start': 'Start',
  'component.flow.node.end': 'End',
  'component.flow.separator': ', ',

  // Shared terminal component (@/components/Terminal)
  'component.terminal.state.connecting': 'Connecting',
  'component.terminal.state.open': 'Connected',
  'component.terminal.state.resuming': 'Reconnecting',
  'component.terminal.state.closed': 'Ended',
  'component.terminal.resuming': 'Connection lost, resuming the session…',
  'component.terminal.resumed': 'Session resumed',
  'component.terminal.lost': 'Session disconnected and could not be resumed',
  'component.terminal.disconnected': 'Connection lost',
  'component.terminal.closed': 'Session ended',
  'component.terminal.end.clientClose': 'closed by client',
  'component.terminal.end.idleTimeout': 'idle timeout',
  'component.terminal.end.maxDuration': 'maximum duration reached',
  'component.terminal.end.detachTimeout':
    'not resumed in time after disconnect',
  'component.terminal.end.containerExit': 'container or shell exited',
  'component.terminal.end.shutdown': 'service restarting',
  'component.terminal.end.error': 'error',
  'component.terminal.end.workspaceGone': 'workspace is gone',
  'component.stats.loadFailed': 'Failed to load',
  'component.stats.loadFailedPartial': 'Some data failed to load',
  'component.stats.days': 'Last {n} days',
  'component.emptyGuide.go': 'Go to {dep}',
};
