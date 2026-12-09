/** Agent module messages (definitions / runs / skills / MCP servers / memory review) */
export default {
  'menu.agent': 'Agents',
  'menu.agent.definition': 'Agent definitions',
  'menu.agent.run': 'Runs',
  'menu.agent.skill': 'Skills',
  'menu.agent.mcp': 'MCP servers',
  'menu.agent.memory': 'Memory review',
  'permission.agent.agent.create': 'Create agent',
  'permission.agent.agent.edit': 'Edit agent',
  'permission.agent.agent.delete': 'Delete agent',
  'permission.agent.run.start': 'Start run',
  'permission.agent.run.decide': 'Decide write operations',
  'permission.agent.run.cancel': 'Cancel run',
  'permission.agent.skill.create': 'Create skill',
  'permission.agent.skill.edit': 'Edit skill',
  'permission.agent.skill.delete': 'Delete skill',
  'permission.agent.mcp.create': 'Register MCP server',
  'permission.agent.mcp.edit': 'Edit MCP server',
  'permission.agent.mcp.delete': 'Delete MCP server',
  'permission.agent.memory.review': 'Review memory',
  'permission.agent.memory.delete': 'Delete memory',

  'enum.agent.mcpAuth.none': 'None',
  'enum.agent.mcpAuth.bearer': 'Bearer token',
  'enum.agent.mcpAuth.header': 'Custom header',
  'enum.agent.mcpSync.never': 'Never synced',
  'enum.agent.mcpSync.ok': 'Synced',
  'enum.agent.mcpSync.changed': 'Changed',
  'enum.agent.mcpSync.failed': 'Sync failed',
  'enum.agent.trigger.manual': 'Manual',
  'enum.agent.trigger.schedule': 'Schedule',
  'enum.agent.trigger.incident': 'Incident',
  'enum.agent.writePolicy.propose': 'Hold writes for a human',
  'enum.agent.writePolicy.deny': 'Read only',
  'enum.agent.run.pending': 'Queued',
  'enum.agent.run.waiting': 'Awaiting decision',
  'enum.agent.run.succeeded': 'Succeeded',
  'enum.agent.run.failed': 'Failed',
  'enum.agent.run.cancelled': 'Cancelled',
  'enum.agent.memoryScope.user': 'User',
  'enum.agent.memoryScope.object': 'Object',
  'enum.agent.memoryScope.agent': 'Agent',
  'enum.agent.memoryStatus.pending': 'Pending review',
  'enum.agent.memoryStatus.active': 'Active',
  'enum.agent.memoryStatus.rejected': 'Rejected',

  // Skills
  'pages.agent.skill.intro':
    'A skill is a runbook written for the assistant: the system prompt only carries its name and one-line description, and the body is loaded on demand. "Suggested tools" narrows the assistant\'s attention; it never grants extra permissions.',
  'pages.agent.skill.search.placeholder': 'Name / title / description',
  'pages.agent.skill.column.name': 'Name',
  'pages.agent.skill.column.title': 'Title',
  'pages.agent.skill.column.description': 'Description',
  'pages.agent.skill.column.tools': 'Suggested tools',
  'pages.agent.skill.column.version': 'Version',
  'pages.agent.skill.create.title': 'New skill',
  'pages.agent.skill.edit.title': 'Edit skill: {name}',
  'pages.agent.skill.form.name.tooltip':
    'Starts with a lowercase letter; lowercase letters, digits, underscores and hyphens only; 2-64 characters. Cannot be changed later.',
  'pages.agent.skill.form.name.pattern':
    'Lowercase letter first; lowercase letters, digits, underscores, hyphens; 2-64 characters',
  'pages.agent.skill.form.description.tooltip':
    'The assistant decides when to load the skill from this sentence, so state the situation it applies to.',
  'pages.agent.skill.form.body': 'Body',
  'pages.agent.skill.form.body.tooltip':
    'Markdown steps, up to 64KB. The assistant follows them after loading; write instructions only, never paste credentials.',
  'pages.agent.skill.form.tools.tooltip':
    'Platform tool names (e.g. CmdbCIService_ListCIs), comma separated, up to 32. Each must exist in the tool catalog; MCP tool names are not accepted. This is only a hint about which tools to prefer: it neither restricts the tools the assistant can use nor widens its permissions. Empty = no hint.',
  'pages.agent.skill.form.tools.placeholder':
    'CmdbCIService_ListCIs, MonitorAlertService_ListAlerts',
  'pages.agent.skill.disable.title': 'Disable skill "{name}"?',
  'pages.agent.skill.disable.description':
    'The assistant will no longer see this skill; conversations already running are not affected.',
  'pages.agent.skill.delete.title': 'Delete skill "{name}"?',
  'pages.agent.skill.delete.description':
    'Agent definitions that reference it keep working; the skill simply cannot be loaded.',

  // MCP servers
  'pages.agent.mcp.intro':
    "Register remote MCP servers (Streamable HTTP). Credentials are write-only. Tools are discovered by the data plane and snapshotted here; the assistant only sees tools you approve one by one, and approval is revoked automatically when a tool's description or input schema changes.",
  'pages.agent.mcp.search.placeholder': 'Name / title / URL',
  'pages.agent.mcp.column.name': 'Name',
  'pages.agent.mcp.column.title': 'Title',
  'pages.agent.mcp.column.description': 'Description',
  'pages.agent.mcp.column.url': 'URL',
  'pages.agent.mcp.column.auth': 'Auth',
  'pages.agent.mcp.column.tools': 'Tools',
  'pages.agent.mcp.column.sync': 'Sync',
  'pages.agent.mcp.tools.count': '{approved} / {total} approved',
  'pages.agent.mcp.action.create': 'Register server',
  'pages.agent.mcp.action.tools': 'Tools',
  'pages.agent.mcp.action.sync': 'Sync tools',
  'pages.agent.mcp.action.review': 'Save review',
  'pages.agent.mcp.create.title': 'Register MCP server',
  'pages.agent.mcp.create.success':
    'Registered. Sync and approve its tools before enabling it.',
  'pages.agent.mcp.edit.title': 'Edit MCP server: {name}',
  'pages.agent.mcp.edit.retarget.title': 'Change the URL or auth type?',
  'pages.agent.mcp.edit.retarget.description':
    'The registered tool snapshot may no longer match the new target. After saving, the server is disabled and every tool approval is revoked; sync the tools again, approve them one by one, then re-enable it. Until then no conversation can use its tools.',
  'pages.agent.mcp.edit.retarget.success':
    'Saved. The server is disabled and tool approvals are revoked; sync and approve the tools again before enabling it',
  'pages.agent.mcp.form.name.tooltip':
    'Starts with a lowercase letter; lowercase letters, digits, underscores and hyphens only; 2-32 characters. It prefixes the tool names the model sees and cannot be changed later.',
  'pages.agent.mcp.form.name.pattern':
    'Lowercase letter first; lowercase letters, digits, underscores, hyphens; 2-32 characters',
  'pages.agent.mcp.form.url.tooltip':
    'http / https URL (internal addresses follow the outbound policy). Local stdio processes are not supported.',
  'pages.agent.mcp.form.authHeader': 'Header name',
  'pages.agent.mcp.form.credential': 'Credential',
  'pages.agent.mcp.form.credential.keep':
    'Leave empty to keep the current credential',
  'pages.agent.mcp.form.roles': 'Allowed roles',
  'pages.agent.mcp.form.roles.tooltip':
    "Only users with these roles (and agent machine accounts holding them) may use this server's tools. Empty means everyone.",
  'pages.agent.mcp.form.roles.placeholder': 'Empty means unrestricted',
  'pages.agent.mcp.disable.title': 'Disable MCP server "{name}"?',
  'pages.agent.mcp.disable.description':
    'Its tools disappear from every conversation immediately.',
  'pages.agent.mcp.delete.title': 'Delete MCP server "{name}"?',
  'pages.agent.mcp.delete.description':
    'The tool snapshot and approvals are deleted with it.',
  'pages.agent.mcp.sync.success': 'Tool snapshot synced; review each tool',
  'pages.agent.mcp.tools.title': 'Tool review: {name}',
  'pages.agent.mcp.tools.intro':
    'Click "Sync tools" to fetch what the server declares, then tick "Approve" per tool. Any tool not marked "read only" is treated as a write: the user must confirm it in chat, and autonomous runs hold it for a human decision.',
  'pages.agent.mcp.tools.empty': 'No tool snapshot yet; sync first',
  'pages.agent.mcp.tool.name': 'Tool',
  'pages.agent.mcp.tool.description': 'Description',
  'pages.agent.mcp.tool.hint': 'Declared',
  'pages.agent.mcp.tool.hint.readOnly': 'Read only',
  'pages.agent.mcp.tool.hint.write': 'Writes',
  'pages.agent.mcp.tool.readOnly': 'Treat as read only',
  'pages.agent.mcp.tool.approved': 'Approve',
  'pages.agent.mcp.tool.changed': 'Changed',
  'pages.agent.mcp.tool.changed.yes': 'Changed',

  // Agent definitions
  'pages.agent.definition.intro':
    "An agent runs autonomously as a machine account; its permissions come from that account's roles, and the tool / skill / MCP allowlists here can only narrow them. Writes are held for a human by default, and job execution always goes through approval.",
  'pages.agent.definition.search.placeholder': 'Name / title',
  'pages.agent.definition.column.name': 'Name',
  'pages.agent.definition.column.title': 'Title',
  'pages.agent.definition.column.user': 'Machine account',
  'pages.agent.definition.column.writePolicy': 'Write policy',
  'pages.agent.definition.column.scope': 'Scope',
  'pages.agent.definition.scope.tools': 'Tools {n}',
  'pages.agent.definition.scope.skills': 'Skills {n}',
  'pages.agent.definition.scope.allSkills': 'All skills',
  'pages.agent.definition.scope.mcp': 'MCP {n}',
  'pages.agent.definition.action.triggers': 'Triggers',
  'pages.agent.definition.action.start': 'Start run',
  'pages.agent.definition.create.title': 'New agent',
  'pages.agent.definition.create.success':
    'Created in the disabled state. Review the configuration and enable it, then configure triggers or start a run manually.',
  'pages.agent.definition.edit.title': 'Edit agent: {name}',
  'pages.agent.definition.form.name.tooltip':
    'Starts with a lowercase letter; lowercase letters, digits, underscores and hyphens only; 2-64 characters. Cannot be changed later.',
  'pages.agent.definition.form.name.pattern':
    'Lowercase letter first; lowercase letters, digits, underscores, hyphens; 2-64 characters',
  'pages.agent.definition.form.description': 'Description',
  'pages.agent.definition.form.user.tooltip':
    'The identity used at run time. Must be an enabled non-admin user; create a dedicated machine account with the minimum roles. Only a super administrator can bind another user’s account; everyone else can bind only their own.',
  'pages.agent.definition.form.user.selfOnly':
    'You are not a super administrator, so you can only choose your own account (the agent runs with your permissions). Ask a super administrator to bind a dedicated machine account.',
  'pages.agent.definition.form.user.placeholder': 'Search username / name',
  'pages.agent.definition.form.instructions': 'Instructions',
  'pages.agent.definition.form.instructions.tooltip':
    'Role and boundary text appended to the system prompt, up to 16KB.',
  'pages.agent.definition.form.tools': 'Tool allowlist',
  'pages.agent.definition.form.tools.tooltip':
    'Platform or MCP tool names, comma separated. Empty means every tool the machine account is allowed to use.',
  'pages.agent.definition.form.restrictSkills': 'Restrict skills',
  'pages.agent.definition.form.restrictSkills.tooltip':
    'Off: any enabled skill can be loaded. On: only the skills listed below.',
  'pages.agent.definition.form.skills': 'Skill names',
  'pages.agent.definition.form.mcp': 'MCP servers',
  'pages.agent.definition.form.mcp.tooltip':
    'MCP server names the agent may use, comma separated. Empty means no MCP.',
  'pages.agent.definition.form.writePolicy.tooltip':
    '"Hold writes for a human": the run pauses at a write tool until someone approves. "Read only": write tools are hidden entirely.',
  'pages.agent.definition.form.maxSteps': 'Max steps',
  'pages.agent.definition.form.timeout': 'Timeout (s)',
  'pages.agent.definition.form.budget': 'Daily token budget',
  'pages.agent.definition.form.budget.tooltip':
    '0 means unlimited; once exceeded, runs for the rest of the day fail.',
  'pages.agent.definition.disable.title': 'Disable agent "{name}"?',
  'pages.agent.definition.disable.description':
    'Disabling drains the agent: queued and held runs are cancelled and triggers stop producing runs.',
  'pages.agent.definition.delete.title': 'Delete agent "{name}"?',
  'pages.agent.definition.delete.description':
    'Its triggers are deleted too; run history is kept.',
  'pages.agent.definition.start.title': 'Start run: {name}',
  'pages.agent.definition.start.success': 'Queued. Check it under "Runs".',
  'pages.agent.definition.start.prompt': 'Task',
  'pages.agent.definition.start.prompt.tooltip':
    "Empty uses the manual trigger's prompt; required when the agent has no manual trigger.",

  // Triggers
  'pages.agent.trigger.title': 'Triggers: {name}',
  'pages.agent.trigger.intro':
    "Schedules fire at most every 5 minutes. Incident triggers create a run when an incident opens; the prompt may use fields such as '{{.Title}}' / '{{.Severity}}' / '{{.Number}}'. Alert and ticket triggers create a run when a new alert fires or a ticket is created (at most once per cooldown; only events after enabling count).",
  'pages.agent.trigger.action.create': 'New trigger',
  'pages.agent.trigger.edit.title': 'Edit trigger: {name}',
  'pages.agent.trigger.delete.title': 'Delete trigger "{name}"?',
  'pages.agent.trigger.form.name': 'Name',
  'pages.agent.trigger.form.kind': 'Kind',
  'pages.agent.trigger.form.prompt': 'Prompt',
  'pages.agent.trigger.form.prompt.tooltip':
    'The task description for each run.',
  'pages.agent.trigger.form.prompt.incident':
    "Go template; may reference '{{.ID}}' '{{.Number}}' '{{.Title}}' '{{.Severity}}' '{{.BusinessID}}' '{{.URL}}'.",
  'pages.agent.trigger.form.cron': 'Cron',
  'pages.agent.trigger.form.cron.tooltip':
    'Standard five-field cron; minimum interval 5 minutes.',
  'pages.agent.trigger.form.timezone': 'Time zone',
  'pages.agent.trigger.form.timezone.tooltip':
    'IANA zone name such as Asia/Shanghai; the cron is interpreted in this zone on every instance.',
  'pages.agent.trigger.form.severities': 'Severities',
  'pages.agent.trigger.form.severities.placeholder':
    'Empty means all severities',
  'pages.agent.trigger.form.cooldown': 'Cooldown (s)',
  'pages.agent.trigger.form.cooldown.tooltip':
    'Minimum gap between two runs of the same trigger, to survive incident storms.',
  'pages.agent.trigger.form.businessIds': 'Business scope',
  'pages.agent.trigger.form.businessIds.tooltip':
    'Business IDs of the incident, comma separated. Empty means all.',
  'pages.agent.trigger.column.detail': 'Details',
  'pages.agent.trigger.allSeverities': 'All severities',

  // Runs
  'pages.agent.run.intro':
    'Autonomous runs execute on the data plane; this page shows the queue and results. Open a run that is "Awaiting decision" to approve or reject the held write.',
  'pages.agent.run.column.agent': 'Agent',
  'pages.agent.run.column.kind': 'Trigger',
  'pages.agent.run.column.prompt': 'Task',
  'pages.agent.run.column.result': 'Result',
  'pages.agent.run.column.finishTime': 'Finished',
  'pages.agent.run.column.usage': 'Usage',
  'pages.agent.run.column.attempts': 'Attempts',
  'pages.agent.run.column.error': 'Error',
  'pages.agent.run.usage':
    '{steps} steps · {prompt} prompt / {completion} completion tokens',
  'pages.agent.run.running': 'Running',
  'pages.agent.run.action.cancel': 'Cancel',
  'pages.agent.run.cancel.title': 'Cancel this run?',
  'pages.agent.run.cancel.description':
    'A queued run is voided; a running one stops at its next step.',
  'pages.agent.run.cancel.success': 'Cancelled',
  'pages.agent.run.detail.title': 'Run: {name}',
  'pages.agent.run.pending.title': 'Held write operation: {tool}',
  'pages.agent.run.decide.approve': 'Approve',
  'pages.agent.run.decide.reject': 'Reject',
  'pages.agent.run.decide.approved': 'Approved; the run continues',
  'pages.agent.run.decide.rejected': 'Rejected; the run continues',
  'pages.agent.run.messages.empty': 'No conversation messages yet',
  'pages.agent.run.messages.user': 'Task',
  'pages.agent.run.messages.assistant': 'Assistant',
  'pages.agent.run.tool.write': 'write',

  // Memory
  'pages.agent.memory.intro':
    'Facts the assistant keeps across conversations. Memories confirmed by a user in chat take effect at once; those written by autonomous runs start as "Pending review" and are only read by later conversations after approval.',
  'pages.agent.memory.column.scope': 'Scope',
  'pages.agent.memory.column.scopeKey': 'Scope key',
  'pages.agent.memory.search.scopeKey': 'User ID / object key / agent ID',
  'pages.agent.memory.column.content': 'Content',
  'pages.agent.memory.column.source': 'Source',
  'pages.agent.memory.column.reviewer': 'Reviewer',
  'pages.agent.memory.action.approve': 'Approve',
  'pages.agent.memory.action.reject': 'Reject',
  'pages.agent.memory.approve.success': 'Now active',
  'pages.agent.memory.reject.title': 'Reject this memory?',
  'pages.agent.memory.reject.success': 'Rejected',
  'menu.agent.insight': 'Agent insights',
  'permission.agent.skill.distill': 'Distill skill from a run',
  'pages.agent.skill.column.source': 'Source',
  'pages.agent.skill.source.manual': 'Manual',
  'pages.agent.skill.source.distilled': 'Distilled',
  'pages.agent.skill.form.modules': 'Preloaded modules',
  'pages.agent.skill.form.modules.tooltip':
    'Tool modules loaded together with the skill (e.g. cmdb, monitor), saving a load_tools round trip.',
  'pages.agent.skill.form.outputSchema': 'Output schema',
  'pages.agent.skill.form.outputSchema.tooltip':
    'JSON Schema. After an autonomous run loads this skill its final answer must be JSON matching the schema; validated output is stored structurally on the run. Empty means free text.',
  'pages.agent.skill.form.outputSchema.tooLarge':
    'The result schema can be at most 16 KiB (counted in UTF-8 bytes)',
  'pages.agent.run.column.resultJson': 'Structured result',
  'pages.agent.run.action.distill': 'Distill into a skill',
  'pages.agent.run.action.exportEval': 'Export as eval case',
  'pages.agent.run.action.exportEval.source': 'agent run',
  'pages.agent.run.distill.success':
    'Skill draft {name} created (disabled); review it under Skills before enabling',
  'pages.agent.run.decide.note.placeholder':
    'Optional note or extra instruction: it reaches the model as a user message',
  'pages.agent.insight.tools.hint':
    'Tools with many failures, or many retries right after a failure, usually have unclear descriptions — rewrite those first.',
  'pages.agent.insight.days': 'Window',
  'pages.agent.insight.tools.title': 'Tool calls',
  'pages.agent.insight.turns.title': 'Turns',
  'pages.agent.insight.models.title': 'Model usage',
  'pages.agent.insight.col.tool': 'Tool',
  'pages.agent.insight.col.calls': 'Calls',
  'pages.agent.insight.col.succeeded': 'Succeeded',
  'pages.agent.insight.col.failed': 'Failed',
  'pages.agent.insight.col.denied': 'Denied',
  'pages.agent.insight.col.rejected': 'Rejected',
  'pages.agent.insight.col.retry': 'Retry after failure',
  'pages.agent.insight.col.avgMs': 'Avg duration (ms)',
  'pages.agent.insight.col.kind': 'Kind',
  'pages.agent.insight.col.turns': 'Turns',
  'pages.agent.insight.col.completed': 'Completed',
  'pages.agent.insight.col.awaiting': 'Awaiting',
  'pages.agent.insight.col.awaiting.tip':
    'Turns that ended waiting for the user to confirm a write operation proposed by the assistant.',
  'pages.agent.insight.col.cancelled': 'Cancelled',
  'pages.agent.insight.col.steps': 'Steps',
  'pages.agent.insight.col.tokens': 'Tokens (prompt / completion)',
  'pages.agent.insight.col.feedback': 'Feedback (up / down)',
  'pages.agent.insight.col.compacted': 'Compacted',
  'pages.agent.insight.col.compacted.tip':
    'Turns in which the conversation got too long and earlier history was compacted into a summary.',
  'pages.agent.insight.col.model': 'Model',
  'enum.agent.turnKind.chat': 'Chat',
  'enum.agent.turnKind.confirm': 'Confirm',
  'enum.agent.turnKind.agent': 'Autonomous run',
  'enum.agent.turnKind.subagent': 'Subagent',
  'pages.agent.memory.delete.title': 'Delete this memory?',
  // 自主闭环：自动放行、结论核验、运行通知、告警 / 工单触发
  'enum.agent.trigger.alert': 'Alert',
  'enum.agent.trigger.ticket': 'Ticket',
  'enum.agent.verify.verified': 'Verified',
  'enum.agent.verify.unverified': 'Unsupported claims',
  'enum.agent.verify.skipped': 'Not verified',
  'enum.agent.toolStatus.pending': 'Awaiting decision',
  'enum.agent.toolStatus.approved': 'Approved, running',
  'enum.agent.toolStatus.rejected': 'Rejected',
  'enum.agent.toolStatus.denied': 'No permission',
  'enum.agent.toolStatus.succeeded': 'Succeeded',
  'enum.agent.toolStatus.failed': 'Failed',
  'enum.agent.toolStatus.cancelled': 'Cancelled',
  'pages.agent.definition.scope.auto': 'Auto-approved {n}',
  'pages.agent.definition.form.autoTools': 'Auto-approved writes',
  'pages.agent.definition.form.autoTools.tooltip':
    'In autonomous runs these writes execute without waiting for a decision and are audited. Only low-risk additive operations named by the platform are eligible (acknowledge or comment on alerts, incident comments and proposals, create or comment on tickets, and so on); close, approve, delete and batch operations are never eligible. Runs that have read external data (MCP) are excluded and always wait for a person.',
  'pages.agent.definition.form.autoTools.extra':
    'Each selected tool must also be listed in the tool whitelist above; at most 10 writes are auto-approved per run.',
  'pages.agent.definition.form.autoTools.placeholder':
    'None selected = every write waits for a decision',
  'pages.agent.definition.form.notifyUsers': 'Notify',
  'pages.agent.definition.form.notifyUsers.tooltip':
    'These people are notified when a run reaches a state ticked below; whoever started a manual run is notified as well. Leave empty to let notification routes and subscriptions decide.',
  'pages.agent.definition.form.notifyUsers.placeholder':
    'Search users, up to 20',
  'pages.agent.definition.form.notifyEvents': 'Notify when',
  'pages.agent.definition.notifyEvent.waiting':
    'A write is waiting for a decision',
  'pages.agent.definition.notifyEvent.failed': 'The run failed',
  'pages.agent.definition.notifyEvent.succeeded': 'The run succeeded',
  'pages.agent.trigger.form.prompt.feed':
    "Go template. Available: '{{.ID}}' '{{.Title}}' '{{.Severity}}' '{{.Time}}' and '{{index .Fields \"name\"}}' — alerts carry rule_name / severity_label / datasource_name plus the event labels (such as instance); tickets carry number / template_name / category_name.",
  'pages.agent.trigger.form.alertSeverities': 'Alert severity',
  'pages.agent.trigger.form.ticketPriorities': 'Ticket priority',
  'pages.agent.trigger.alertSeverity.1': 'Info',
  'pages.agent.trigger.alertSeverity.2': 'Warning',
  'pages.agent.trigger.alertSeverity.3': 'Critical',
  'pages.agent.trigger.alertSeverity.4': 'Fatal',
  'pages.agent.trigger.ticketPriority': 'Priority {n}',
  'pages.agent.trigger.form.cooldown.feed':
    'Minimum gap between two firings, at least 60 seconds. Events arriving during the cooldown do not start a run (protects the queue from alert storms).',
  'pages.agent.trigger.cooldownText': 'cooldown {n}s',
  'pages.agent.run.tool.auto': 'Auto-approved',
  'pages.agent.run.column.verify': 'Conclusion check',
  // 持续性：跟进事项、Agent 接力、结论写回、模型效果、评测候选
  'enum.agent.trigger.agent': 'Upstream agent',
  'enum.agent.trigger.followup': 'Follow-up',
  'enum.agent.followup.pending': 'Scheduled',
  'enum.agent.followup.fired': 'Fired',
  'enum.agent.followup.cancelled': 'Cancelled',
  'enum.agent.followup.expired': 'Expired',
  'pages.agent.definition.form.maxFollowups': 'Max follow-ups',
  'pages.agent.definition.form.maxFollowups.tooltip':
    'Lets the agent schedule a "look again later" before a run ends; when due, it runs again with the previous conclusion as input. This is how many times one matter may be followed up (0 = not allowed, at most 10); the last follow-up must give a final conclusion. Each follow-up is 10 minutes to 7 days away, and a whole chain lives at most 14 days.',
  'pages.agent.definition.form.strongSteps': 'Strong-model steps',
  'pages.agent.definition.form.strongSteps.tooltip':
    'How many steps of a run may use the strong model (runs escalate automatically when they struggle). 0 = platform default, -1 = never escalate.',
  'pages.agent.definition.form.postResult': 'Post conclusion back',
  'pages.agent.definition.form.postResult.tooltip':
    'After a successful run, write the conclusion onto the object it is about. Incidents are supported today: a platform note on the timeline with the verification result and a link to the run.',
  'pages.agent.trigger.form.sourceAgent': 'Upstream agent',
  'pages.agent.trigger.form.sourceAgent.tooltip':
    'Fires this agent when a run of the upstream agent succeeds and its conclusion meets the conditions below; the upstream conclusion is passed along as background. Chains are at most two levels deep and may not form a loop.',
  'pages.agent.trigger.form.match': 'Conclusion conditions',
  'pages.agent.trigger.form.match.tooltip':
    'One "field=value" per line, compared for equality against top-level fields of the upstream structured conclusion; all must hold. Leave empty to fire on every successful upstream run.',
  'pages.agent.trigger.form.requireVerified': 'Verified conclusions only',
  'pages.agent.trigger.form.requireVerified.tooltip':
    'Do not fire when the upstream conclusion did not pass verification (unsupported claims, or not verified at all).',
  'pages.agent.trigger.sourceText': 'Upstream: {name}',
  'pages.agent.run.column.lineage': 'Lineage',
  'pages.agent.run.lineage.followup': 'Follow-up #{n}',
  'pages.agent.run.lineage.chain': 'Chain level {n}',
  'pages.agent.run.lineage.posted': 'Conclusion posted back',
  'pages.agent.run.lineage.source': 'Open the previous run',
  'pages.agent.followup.title': 'Follow-ups',
  'pages.agent.followup.intro':
    'Re-checks an agent scheduled before its run ended; the agent runs again when one is due. Skipped if the agent is disabled, the source run did not succeed, the limit is exceeded, or it is over a day overdue.',
  'pages.agent.followup.column.note': 'What to check',
  'pages.agent.followup.column.seq': 'No.',
  'pages.agent.followup.column.due': 'Due',
  'pages.agent.followup.action.run': 'Open run',
  'pages.agent.followup.cancel.title': 'Cancel this follow-up?',
  'pages.agent.insight.col.successRate': 'Completion',
  'pages.agent.insight.col.avgSteps': 'Avg steps',
  'pages.agent.insight.col.toolFailRate': 'Tool failures',
  'pages.agent.insight.col.escalated': 'Escalated',
  'pages.agent.insight.col.escalated.tip':
    'Turns in which at least one step was escalated to the strong-tier model. Escalated turns are counted under the strong model.',
  'pages.agent.insight.col.fallback': 'Fallback',
  'pages.agent.insight.col.fallback.tip':
    'Turns in which at least one step used the fallback endpoint because the selected one was unavailable (circuit open, network error, 5xx or rate limit).',
  'pages.agent.insight.col.guardBlocks': 'Guard blocks',
  'pages.agent.insight.col.guardBlocks.tip':
    'Tool calls blocked before execution: arguments that do not match the tool’s schema, or a repeat of an identical call.',
  'pages.agent.insight.col.verify': 'Verified / not',
  'pages.agent.insight.col.reasons': 'Why',
  'pages.agent.insight.col.who': 'Agent / user',
  'pages.agent.insight.col.note': 'Feedback note',
  'pages.agent.insight.action.openRun': 'Open run',
  'pages.agent.insight.candidates.title': 'Eval candidates',
  'pages.agent.insight.candidates.hint':
    'Turns worth turning into eval cases; export autonomous runs from the run detail, chats are exported by their owner',
  'pages.agent.insight.reason.feedback_down': 'Marked not helpful',
  'pages.agent.insight.reason.write_rejected': 'A write was rejected',
  'pages.agent.insight.reason.unverified': 'Conclusion not verified',
  'pages.agent.insight.reason.failed': 'Run failed',
};
