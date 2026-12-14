/** Ticket pages (submit ticket / ticket list / all tickets / ticket templates) plus menu, permission and enum entries */
export default {
  'menu.ticket': 'Tickets',
  'menu.ticket.create': 'Submit Ticket',
  'menu.ticket.create-form': 'New Ticket',
  'menu.ticket.detail': 'Ticket Details',
  'pages.ticket.create.loadFailed':
    'Failed to load the template. It may be disabled or no longer exist.',
  'pages.ticket.detail.loadFailed':
    'Failed to load the ticket. It may not exist or you may not have access.',
  'menu.ticket.mine': 'Ticket List',
  'menu.ticket.all': 'All Tickets',
  'menu.ticket.catalog': 'Ticket Templates',
  'permission.ticket.mine.create': 'Submit ticket',
  'permission.ticket.catalog.category': 'Manage categories',
  'permission.ticket.catalog.template': 'Manage templates',
  'enum.ticket.status.1': 'In progress',
  'enum.ticket.status.2': 'Completed',
  'enum.ticket.status.3': 'Rejected',
  'enum.ticket.status.4': 'Withdrawn',
  'enum.ticket.status.5': 'Terminated',
  'enum.ticket.priority.1': 'Low',
  'enum.ticket.priority.2': 'Normal',
  'enum.ticket.priority.3': 'High',
  'enum.ticket.priority.4': 'Urgent',

  // Ticket lists and detail
  'pages.ticket.view.todo': 'To Do',
  'pages.ticket.view.done': 'Done',
  'pages.ticket.view.cc': "CC'd to Me",
  'pages.ticket.view.mine': 'Submitted',
  'pages.ticket.search.placeholder': 'Title / ticket number',
  'pages.ticket.search.title': 'Title',
  'pages.ticket.column.number': 'Number',
  'pages.ticket.column.title': 'Title',
  'pages.ticket.column.template': 'Service',
  'pages.ticket.column.priority': 'Priority',
  'pages.ticket.column.status': 'Status',
  'pages.ticket.column.node': 'Current step',
  'pages.ticket.column.creator': 'Requester',
  'pages.ticket.column.myStatus': 'My action',
  'pages.ticket.column.createTime': 'Submitted at',
  'pages.ticket.column.arriveTime': 'Arrived at',
  'pages.ticket.column.actionTime': 'Handled at',
  'pages.ticket.column.endTime': 'Closed at',
  'pages.ticket.column.description': 'Description',
  'pages.ticket.column.sort': 'Sort',
  'pages.ticket.form.sort.tooltip': 'Smaller values come first',
  'pages.ticket.action.handle': 'Handle',
  'pages.ticket.bool.true': 'Yes',
  'pages.ticket.bool.false': 'No',
  'pages.ticket.detail.form': 'Form',

  // Submit a ticket
  'pages.ticket.create.title': 'Submit Ticket',
  'pages.ticket.create.titleOf': 'Submit Ticket: {name}',
  'pages.ticket.create.empty':
    'No services available yet. Ask an administrator to set up ticket templates.',
  'pages.ticket.create.noDesc': 'No description',
  'pages.ticket.create.submit': 'Submit',
  'pages.ticket.create.success': 'Ticket {number} submitted',
  'pages.ticket.create.discard.title': 'Discard this ticket?',
  'pages.ticket.create.discard.description':
    'What you have filled in and the uploaded attachments will not be saved.',
  'pages.ticket.create.discard.ok': 'Discard',
  'pages.ticket.attachment.label': 'Attachments',
  'pages.ticket.attachment.upload': 'Upload',
  'pages.ticket.attachment.hint': 'Up to {max} files, 5 MB each',
  'pages.ticket.attachment.hint.one': 'One file only, up to 5 MB',
  'pages.ticket.attachment.tooLarge':
    '"{name}" is larger than 5 MB and cannot be uploaded',
  'pages.ticket.attachment.tooMany':
    'At most {max} attachments; extra files were not uploaded',

  // Comments
  'pages.ticket.comment.placeholder': 'Add details or an update…',
  'pages.ticket.comment.heading': 'Comments',
  'pages.ticket.comment.empty': 'No comments yet',
  'pages.ticket.comment.reply': 'Reply',
  'pages.ticket.comment.reply.placeholder': 'Reply to {name}…',
  'pages.ticket.comment.post': 'Post',
  'pages.ticket.comment.posted': 'Comment posted',
  'pages.ticket.comment.rateLimited':
    'You are commenting too fast. Try again in a minute (30 comments per minute at most).',

  // Service catalog: categories
  'pages.ticket.category.title': 'Categories',
  'pages.ticket.category.create': 'New Category',
  'pages.ticket.category.edit': 'Edit Category',
  'pages.ticket.category.name': 'Category name',
  'pages.ticket.category.tag.builtin': 'Built-in',
  'pages.ticket.category.templates': 'Templates',
  'pages.ticket.category.delete.title': 'Delete category',
  'pages.ticket.category.delete.description':
    'Delete category "{name}"? A category that still has templates, disabled ones included, cannot be deleted.',

  // Service catalog: templates
  'pages.ticket.template.create': 'New Template',
  'pages.ticket.template.edit': 'Edit Template',
  'pages.ticket.template.search.placeholder': 'Template name',
  'pages.ticket.template.name': 'Template name',
  'pages.ticket.template.tag.builtin': 'Built-in',
  'pages.ticket.template.category': 'Category',
  'pages.ticket.template.workflow': 'Workflow',
  'pages.ticket.template.workflow.tooltip':
    'Tickets follow this workflow. Only published, enabled workflows are listed.',
  'pages.ticket.template.prefix': 'Number prefix',
  'pages.ticket.template.prefix.tooltip':
    'Ticket numbers look like PREFIX-date-sequence, e.g. REQ-20260101-0001',
  'pages.ticket.template.prefix.pattern': '2-8 uppercase letters',
  'pages.ticket.template.status.tooltip':
    'A disabled template cannot be used for new tickets; existing tickets are unaffected',
  'pages.ticket.template.description.tooltip':
    'Shown in the service list to help requesters pick the right service',
  'pages.ticket.template.formColumns': 'Form layout',
  'pages.ticket.template.formColumns.1': 'Single column',
  'pages.ticket.template.formColumns.2': 'Two columns',
  'pages.ticket.template.formColumns.tooltip':
    'How fields are arranged when a ticket is filled in: one field per row, or two fields per row (multi-line text takes a full row by default; each field can set its own width). Changes only affect tickets submitted afterwards.',
  'pages.ticket.template.form': 'Form fields',
  'pages.ticket.template.form.tooltip':
    'What requesters fill in. Changes only affect tickets submitted afterwards.',
  'pages.ticket.template.copy': 'Copy Template',
  'pages.ticket.template.copy.name': '{name} (copy)',
  'pages.ticket.template.icon': 'Icon',
  'pages.ticket.template.icon.tooltip':
    'Shown on the template card of the Submit Ticket page',
  'pages.ticket.submit.search.placeholder': 'Search templates',
  'pages.ticket.submit.noMatch': 'No matching templates',
  'pages.ticket.template.delete.title': 'Delete template',
  'pages.ticket.template.delete.description':
    'Delete template "{name}"? Tickets already submitted are unaffected.',

  // Template form fields
  'pages.ticket.field.add': 'Add Field',
  'pages.ticket.field.edit': 'Edit Field',
  'pages.ticket.field.empty':
    'No fields yet. Requesters only fill in the title and priority.',
  'pages.ticket.field.code.tooltip':
    'Workflow conditions refer to this value as form.<code>',
  'pages.ticket.field.code.pattern':
    'Start with a letter; 1-32 letters, digits or underscores',
  'pages.ticket.field.code.reserved':
    '"priority" is reserved for the ticket priority',
  'pages.ticket.field.code.duplicate': 'This code is already used',
  'pages.ticket.field.type.ref': 'Platform Data',
  'pages.ticket.field.source': 'Data Source',
  'pages.ticket.field.source.tooltip':
    'The submitter picks from data that already exists on the platform; the value goes into the workflow with the form. If the item is renamed or deleted later, the ticket keeps the name it had',
  'pages.ticket.field.source.ci': 'Resource',
  'pages.ticket.field.source.role': 'Role',
  'pages.ticket.field.source.k8s_cluster': 'Kubernetes Cluster',
  'pages.ticket.field.source.oncall_schedule': 'On-call Schedule',
  'pages.ticket.field.source.job_template': 'Job Template',
  'pages.ticket.handler.title': 'Handling and Automation',
  'pages.ticket.handler.dept': 'Handler Department',
  'pages.ticket.handler.dept.tooltip':
    'The department that always handles this kind of ticket. Workflows using the "Leader of Handler Department" or "Members of Handler Department" rule assign work to its leader or members; submitters cannot see or change it',
  'pages.ticket.handler.dept.placeholder': 'Not set',
  'pages.ticket.action.kind': 'After Approval',
  'pages.ticket.action.kind.tooltip':
    'Run by the system once the workflow completes as approved; the result is posted on the ticket as a comment. If it fails, the ticket shows it and someone has to handle it manually',
  'pages.ticket.action.kind.none': 'Nothing',
  'pages.ticket.action.kind.bind_role': 'Bind Roles',
  'pages.ticket.action.roleField': 'Roles to Bind',
  'pages.ticket.action.roleField.tooltip':
    'The roles picked in this form field. It must be a Platform Data field whose data source is Role',
  'pages.ticket.action.roleField.empty':
    'The form has no field whose data source is Role yet',
  'pages.ticket.action.userField': 'Bind To',
  'pages.ticket.action.userField.tooltip':
    'The users picked in this user field; leave empty to bind to the submitter',
  'pages.ticket.action.userField.placeholder': 'The submitter',
  'pages.ticket.action.kind.cmdb_transition': 'Change Resource Status',
  'pages.ticket.action.ciField': 'Resources to Change',
  'pages.ticket.action.ciField.tooltip':
    'The resources picked in this form field. It must be a Platform Data field whose data source is Resource',
  'pages.ticket.action.ciField.empty':
    'The form has no field whose data source is Resource yet',
  'pages.ticket.action.targetStatus': 'Target Status',
  'pages.ticket.action.targetStatus.tooltip':
    'Once approved, the selected resources are moved to this status. The action fails and needs manual handling if a resource cannot move there from its current status; resources already in it are left alone',
  'pages.ticket.action.status.pending':
    'Approved; the system is carrying out the follow-up',
  'pages.ticket.action.status.done':
    'The follow-up was completed automatically',
  'pages.ticket.action.status.failed':
    'Approved, but the follow-up was not completed automatically. Please handle it manually',
  'pages.ticket.field.refScope': 'Selectable Items',
  'pages.ticket.field.refScope.tooltip':
    'Choose "All" for requests for access the submitter does not have yet: candidates show names only',
  'pages.ticket.field.refScope.own': 'Only what the submitter can view',
  'pages.ticket.field.refScope.all': 'All',
  'pages.ticket.field.refModels': 'Limit to Resource Models',
  'pages.ticket.field.refModels.tooltip':
    'Only resources of these models can be picked; unlimited lets the submitter pick any model. Required when all items are selectable',
  'pages.ticket.field.refItems': 'Limit to Roles',
  'pages.ticket.field.refItems.tooltip':
    'Only these roles can be picked; unlimited allows any enabled role. Required before a template that binds roles after approval can be enabled',
  'pages.ticket.field.preview': 'Preview form',
  'pages.ticket.field.copy.name': '{name} (copy)',
  'pages.ticket.field.multiple.suffix': ' (multiple)',
  'pages.ticket.field.multiple.suffix.file': ' (multiple)',
  'pages.ticket.field.file.tooMany':
    'A form can have at most {max} attachment fields',
  'pages.ticket.field.usage':
    'Workflow step(s) "{nodes}" reference this field (form permissions, branch conditions or assignee rules); changing its code or deleting it will silently break those settings.',
  'pages.ticket.field.condition.dropped':
    'Removed the display condition of {n} field(s) because it no longer holds',
  'pages.ticket.field.delete.dependents':
    'The display condition of "{names}" depends on it and will be removed as well.',
  'pages.ticket.field.insertBelow': 'Insert a field below',
  'pages.ticket.field.drag': 'Drag to reorder',
  'pages.ticket.field.search': 'Search by field name or code',
  'pages.ticket.field.search.empty': 'No matching fields',
  'pages.ticket.field.tag.condition': 'Conditional',
  'pages.ticket.field.tag.condition.tip': 'Shown when "{field}" is {values}',
  'pages.ticket.field.tag.default': 'Initial value',
  'pages.ticket.field.tag.default.tip': 'Initial value: {value}',
  'pages.ticket.field.group.split':
    'Fields of group "{names}" are separated by other fields, so the form will show the same group heading more than once.',
  'pages.ticket.field.group.merge': 'Bring group fields together',
  'pages.ticket.field.group.rename': 'Rename group',
  'pages.ticket.field.group.rename.tip':
    'Applies to every field in this group; leave empty to remove the group.',
  'pages.ticket.field.moveUp': 'Move up',
  'pages.ticket.field.moveDown': 'Move down',
  'pages.ticket.field.delete.title': 'Delete field',
  'pages.ticket.field.delete.description': 'Delete field "{name}"?',

  // SLA, linked resources, form editing, rating and statistics
  'menu.ticket.stats': 'Ticket Stats',
  'pages.ticket.column.sla': 'SLA',
  'pages.ticket.filter.overdue': 'Overdue only',
  'pages.ticket.span.dh': '{d}d {h}h',
  'pages.ticket.span.hm': '{h}h {m}m',
  'pages.ticket.span.m': '{m}m',
  'pages.ticket.sla.title': 'SLA',
  'pages.ticket.sla.response': 'Response time',
  'pages.ticket.sla.resolve': 'Resolution time',
  'pages.ticket.sla.unit': 'Unit',
  'pages.ticket.sla.unit.minute': 'min',
  'pages.ticket.sla.unit.hour': 'hours',
  'pages.ticket.sla.unit.day': 'days',
  'pages.ticket.sla.unset': 'None',
  'pages.ticket.sla.workTime': 'Work time',
  'pages.ticket.sla.hint':
    "Only checked priorities have targets. Response = handler's first action; resolution = ticket closed. Work time follows the workflow calendar.",
  'pages.ticket.sla.incomplete':
    'Each checked priority needs a response or a resolution time',
  'pages.ticket.sla.inverted':
    'A resolution time is shorter than its response time — please double-check',
  'pages.ticket.sla.escalate': 'Escalation recipients',
  'pages.ticket.sla.escalate.tooltip':
    'Notified together with the current handlers when a ticket misses its response or resolution time',
  'pages.ticket.sla.escalate.placeholder':
    'Pick extra people to notify (optional)',
  'pages.ticket.sla.none': 'Not set',
  'pages.ticket.sla.state.met': 'Met',
  'pages.ticket.sla.state.ok': 'On track',
  'pages.ticket.sla.state.breached': 'Overdue',
  'pages.ticket.sla.state.running': '{left} left',
  'pages.ticket.ciLink.title': 'Linked resources',
  'pages.ticket.ciLink.label': 'Link CMDB resources on submit',
  'pages.ticket.ciLink.tooltip':
    'Requesters can only link resources they may view. When required, users without resource access cannot submit this service.',
  'pages.ticket.ciLink.0': 'None',
  'pages.ticket.ciLink.1': 'Optional',
  'pages.ticket.ciLink.2': 'Required',
  'pages.ticket.resource.label': 'Linked resources',
  'pages.ticket.resource.placeholder': 'Search resources by name',
  'pages.ticket.create.ci.blocked':
    'This service requires linking a CMDB resource, but you have no access to resources, so it cannot be submitted. Ask an administrator for access.',
  'pages.ticket.form.edit': 'Edit form',
  'pages.ticket.form.missing': 'Fill in before approving: {fields}',
  'pages.ticket.rating.label': 'Satisfaction',
  'pages.ticket.rating.prompt':
    'This ticket is closed — please rate the service',
  'pages.ticket.rating.placeholder':
    'What went well or could be better (optional)',
  'pages.ticket.rating.submit': 'Submit rating',
  'pages.ticket.rating.done': 'Thanks for your rating',
  'pages.ticket.rating.todo': 'Rate',
  'pages.ticket.stats.total': 'Tickets',
  'pages.ticket.stats.processing': 'In progress',
  'pages.ticket.stats.avgResolve': 'Avg. resolution',
  'pages.ticket.stats.responseSla': 'Response SLA met',
  'pages.ticket.stats.resolveSla': 'Resolution SLA met',
  'pages.ticket.stats.rating': 'Avg. rating ({n} rated)',
  'pages.ticket.stats.processing.tip':
    'Tickets in progress right now, regardless of when they were submitted',
  'pages.ticket.stats.trend': 'Daily trend',
  'pages.ticket.stats.created': 'Submitted',
  'pages.ticket.stats.closed': 'Closed',
  'pages.ticket.stats.byStatus': 'By status',
  'pages.ticket.stats.byPriority': 'By priority',
  'pages.ticket.stats.byTemplate': 'Top 10 services',
  'pages.ticket.separator': ', ',
};
