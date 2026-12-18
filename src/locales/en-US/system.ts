/** System domain pages (users / roles / permissions / config / login log / account / header widgets) */
export default {
  // Users
  'pages.system.user.create.title': 'Create user',
  'pages.system.user.edit.title': 'Edit user: {name}',
  'pages.system.user.search.placeholder': 'Username / nickname / email / phone',
  'pages.system.user.column.username': 'Username',
  'pages.system.user.column.nickname': 'Nickname',
  'pages.system.user.column.email': 'Email',
  'pages.system.user.column.phone': 'Phone',
  'pages.system.user.column.gender': 'Gender',
  'pages.system.user.column.isAdmin': 'Admin',
  'pages.system.user.tag.superAdmin': 'Super admin',
  'pages.system.user.tag.normal': 'Regular user',
  'pages.system.user.tag.machine': 'Machine account',
  'pages.system.user.action.resetPassword': 'Reset password',
  'pages.system.user.action.bindRoles': 'Role binding',
  'pages.system.user.action.changeStatus': 'Change status',
  'pages.system.user.action.more': 'More',
  'pages.system.user.statusChange.title': 'Change user status',
  'pages.system.user.statusChange.content':
    'Change the status of "{name}" to "{status}"?',
  'pages.system.user.statusChange.success': 'Status changed',
  'pages.system.user.statusChange.hint':
    'Disabled, Suspended and Resigned have the same effect: the account cannot sign in and its current sessions end at once. They differ only in the reason recorded.',
  'pages.system.user.action.selfBlocked':
    'This action cannot be performed on your own account',
  'pages.system.user.action.adminOnly':
    'Super admin accounts can only be managed by a super admin',
  'pages.system.user.form.isAdmin.adminOnly':
    'Only a super admin can grant or revoke super admin',
  'pages.system.user.form.isAdmin.self':
    'You cannot change your own super admin status',
  'pages.system.user.form.isAdmin.revokeHint':
    "Turning this off ends the user's sessions; they have to sign in again",
  'pages.system.user.reset.hint':
    "After the reset the user's sessions end and they sign in again with the new password",
  'pages.system.user.reset.denied':
    "You cannot reset this user's password: they hold roles you do not hold, or they are a super admin",
  'pages.system.user.roles.ceilingHint':
    'You can only grant roles you hold yourself; other roles are disabled. Roles the user already has can be kept or removed',
  'pages.system.user.delete.title': 'Delete user',
  'pages.system.user.delete.content':
    'All role bindings of this user will be removed as well. Delete?',
  'pages.system.user.form.username.rule':
    '3-64 letters, digits, underscores or hyphens',
  'pages.system.user.form.phone.rule': '5-20 digits, may include +',
  'pages.system.user.form.password': 'Password',
  'pages.system.user.form.password.placeholder': '8-64 characters',
  'pages.system.user.form.newPassword': 'New password',
  'pages.system.user.form.confirmPassword': 'Confirm password',
  'pages.system.user.form.confirmPassword.placeholder':
    'Enter the password again',
  'pages.system.user.form.confirmPassword.required':
    'Please enter the password again',
  'pages.system.user.form.confirmPassword.mismatch': 'Passwords do not match',
  'pages.system.user.reset.title': 'Reset password: {name}',
  'pages.system.user.reset.submit': 'Reset',
  'pages.system.user.reset.success': 'Password has been reset',
  'pages.system.user.roles.title': 'Role binding: {name}',
  'pages.system.user.roles.label': 'Bound roles',
  'pages.system.user.roles.placeholder': 'Select roles (up to 100)',
  'pages.system.user.roles.option': '{name} ({code})',
  'pages.system.user.roles.optionBuiltin': '{name} ({code}) · built-in',
  'pages.system.user.roles.success': 'Role binding saved',
  'pages.system.user.roles.builtinHint':
    'Built-in roles are bound by default and cannot be unbound',
  'pages.system.user.column.depts': 'Departments',
  'pages.system.user.search.dept':
    'Select a department (incl. sub-departments)',
  'pages.system.user.form.depts.tooltip':
    'A user may belong to several departments; when more than one is selected, pick one as the primary department',
  'pages.system.user.form.depts.placeholder': 'Select departments (up to 20)',
  'pages.system.user.form.primaryDept': 'Primary Department',
  'pages.system.user.form.primaryDept.tooltip':
    'Used as the default initiating department when starting a workflow',
  'pages.system.user.form.primaryDept.placeholder':
    'Defaults to the first department',

  // Departments
  'pages.system.dept.create.title': 'Create Department',
  'pages.system.dept.edit.title': 'Edit Department: {name}',
  'pages.system.dept.search.placeholder': 'Department name / code',
  'pages.system.dept.column.name': 'Department Name',
  'pages.system.dept.column.code': 'Department Code',
  'pages.system.dept.column.leaders': 'Leaders',
  'pages.system.dept.column.memberCount': 'Members',
  'pages.system.dept.column.sort': 'Sort',
  'pages.system.dept.leader.inactive':
    'This user is no longer active and will be skipped in workflows',
  'pages.system.dept.action.addChild': 'Add Sub-department',
  'pages.system.dept.action.members': 'Members',
  'pages.system.dept.delete.title': 'Delete Department',
  'pages.system.dept.delete.description':
    'Delete department "{name}"? A department with sub-departments or members cannot be deleted.',
  'pages.system.dept.form.parent': 'Parent Department',
  'pages.system.dept.form.parent.tooltip':
    'Changing the parent moves the department together with all of its sub-departments',
  'pages.system.dept.form.parent.placeholder':
    'Leave empty for a root department',
  'pages.system.dept.form.code.placeholder':
    '2-64 letters, digits, underscores or hyphens (optional)',
  'pages.system.dept.form.code.pattern':
    '2-64 letters, digits, underscores or hyphens',
  'pages.system.dept.form.leaders.tooltip':
    'Several leaders are allowed, kept in the selected order; a leader does not have to be a member of the department',
  'pages.system.dept.form.leaders.placeholder':
    'Search and select leaders (up to 20)',
  'pages.system.dept.form.sort.tooltip':
    'Sibling departments are ordered by this value, ascending',
  'pages.system.dept.form.description': 'Description',
  'pages.system.dept.member.title': 'Department Members: {name}',
  'pages.system.dept.member.includeSub': 'Include sub-departments',
  'pages.system.dept.member.add': 'Add Members',
  'pages.system.dept.member.add.title': 'Add Members: {name}',
  'pages.system.dept.member.add.users': 'Users',
  'pages.system.dept.member.add.tooltip':
    'Users already in the department are skipped; if a user has no primary department yet, this one becomes it',
  'pages.system.dept.member.add.placeholder':
    'Search and select users (up to 100 at a time)',
  'pages.system.dept.member.added': 'Members added',
  'pages.system.dept.member.remove': 'Remove',
  'pages.system.dept.member.remove.title': 'Remove from Department',
  'pages.system.dept.member.remove.description':
    'Remove "{user}" from department "{dept}"?',
  'pages.system.dept.member.removed': 'Removed from department',

  // Roles
  'pages.system.role.create.title': 'Create role',
  'pages.system.role.edit.title': 'Edit role: {name}',
  'pages.system.role.search.placeholder': 'Role name / code',
  'pages.system.role.column.name': 'Role name',
  'pages.system.role.column.code': 'Role code',
  'pages.system.role.action.permission': 'Permissions',
  'pages.system.role.delete.title': 'Delete role',
  'pages.system.role.delete.description':
    'All users bound to this role will be unbound as well. Delete?',
  'pages.system.role.form.code.placeholder':
    '2-64 lowercase letters, digits or underscores; immutable after creation',
  'pages.system.role.form.code.pattern':
    '2-64 lowercase letters, digits or underscores',
  'pages.system.role.form.code.tooltip':
    'The code cannot be changed after creation',
  'pages.system.role.bizScope.label': 'Notify business scope',
  'pages.system.role.bizScope.tooltip':
    'Restricts which notify businesses (biz) this role can manage; leave empty for unrestricted. Multiple roles are unioned; any unrestricted role means unrestricted',
  'pages.system.role.bizScope.placeholder':
    'Type a biz id and press Enter; leave empty for unrestricted',
  'pages.system.role.bizScope.max': 'At most 64 items',
  'pages.system.role.bizScope.duplicate': 'Items must be unique',
  'pages.system.role.bizScope.pattern':
    '1-64 lowercase letters, digits, underscores or hyphens',
  'pages.system.role.bizScope.unlimited': 'Unrestricted',
  'pages.system.role.tag.builtin': 'Built-in',

  // Account settings
  'pages.account.avatar.upload': 'Upload avatar',
  'pages.account.avatar.hint': 'PNG / JPEG / WebP, up to 1MB',
  'pages.account.avatar.type': 'Only PNG / JPEG / WebP images are supported',
  'pages.account.avatar.size': 'Image must be 1MB or smaller',
  'pages.account.avatar.success': 'Avatar updated',
  'pages.account.base.success': 'Basic information updated',
  'pages.account.base.submit': 'Update information',
  'pages.account.base.nickname.required': 'Please enter your nickname!',
  'pages.account.base.email.invalid': 'Invalid email address!',
  'pages.account.security.modify': 'Change',
  'pages.account.security.password.title': 'Account password',
  'pages.account.security.password.desc':
    'Changing your password regularly keeps your account safe',
  'pages.account.security.phone.title': 'Security phone',
  'pages.account.security.phone.bound': 'Bound phone: {phone}',
  'pages.account.security.phone.unbound':
    'No phone bound; you can add one in Basic settings',
  'pages.account.security.email.title': 'Backup email',
  'pages.account.security.email.bound': 'Bound email: {email}',
  'pages.account.security.email.unbound':
    'No email bound; you can add one in Basic settings',
  'pages.account.security.changePassword.title': 'Change password',
  'pages.account.security.changePassword.submit': 'Confirm',
  'pages.account.security.changePassword.success': 'Password changed',
  'pages.account.security.changePassword.oldPassword': 'Current password',
  'pages.account.security.changePassword.oldPassword.placeholder':
    'Enter your current password',
  'pages.account.security.changePassword.oldInvalid':
    'Current password is incorrect',
  'pages.account.menu.base': 'Basic settings',
  'pages.account.menu.security': 'Security settings',
  'pages.account.menu.binding': 'Account binding',
  'pages.account.binding.empty': 'No sign-in method is enabled yet',
  'pages.account.binding.column.name': 'Sign-in method',
  'pages.account.binding.column.displayName': 'External account',
  'pages.account.binding.column.bindTime': 'Bound at',
  'pages.account.binding.column.lastLoginTime': 'Last sign-in',
  'pages.account.binding.bound': 'Bound',
  'pages.account.binding.unbound': 'Not bound',
  'pages.account.binding.action.bind': 'Bind',
  'pages.account.binding.action.unbind': 'Unbind',
  'pages.account.binding.unbind.title': 'Unbind "{name}"?',
  'pages.account.binding.unbind.description':
    'You will no longer be able to sign in to this system with that external account.',
  'pages.account.binding.unbind.success': 'Unbound',
  'pages.account.binding.ldap.title': 'Bind {name} account',
  'pages.account.binding.ldap.username': 'LDAP username',
  'pages.account.binding.ldap.password': 'LDAP password',
  'pages.account.binding.ldap.invalid': 'Incorrect LDAP username or password',
  'pages.account.binding.code.title': 'Code platform accounts',
  'pages.account.binding.code.hint':
    'Bind your login on each code source (GitLab, Gitee, …) to use comment commands (/retest, /cancel, /deploy) on merge requests. Commands are authorized as your platform account. When a code source has authorized binding configured, click "Authorize and bind" and sign in on the code platform to prove the account is yours.',
  'pages.account.binding.code.column.source': 'Code source',
  'pages.account.binding.code.column.login': 'Login',
  'pages.account.binding.code.auto': 'auto-matched, notifications only',
  'pages.account.binding.code.verified': 'Verified',
  'pages.account.binding.code.unverified': 'Unverified',
  'pages.account.binding.code.unverified.tooltip':
    'This login was typed by hand and not verified by the code platform. Once the code source has authorized binding configured, comment commands only accept verified bindings; click "Authorize and bind" again.',
  'pages.account.binding.code.action.change': 'Change',
  'pages.account.binding.code.action.authorize': 'Authorize and bind',
  'pages.account.binding.code.action.reauthorize': 'Re-authorize',
  'pages.account.binding.code.verifyRequired':
    'This code source requires signing in on the code platform to bind; click "Authorize and bind"',
  'pages.account.binding.code.authFailed':
    'Authorized binding did not complete: the authorization expired, was already used, or the code platform did not return your identity. Start again',
  'pages.account.binding.code.authDenied':
    'You cancelled the authorization on the code platform; nothing was bound',
  'pages.account.binding.code.authMismatch':
    'This authorization was not started from this page; nothing was bound. Click "Authorize and bind" again',
  'pages.account.binding.code.modal.title': 'Bind your login on "{name}"',
  'pages.account.binding.code.modal.extra':
    'Enter your login (username) on this code platform, not your email or display name, with the same letter case as on the code platform. Bind only your own account.',
  'pages.account.binding.code.login.invalid':
    'The login must not contain whitespace',
  'pages.account.binding.code.taken':
    'This login is already bound to another platform account. Check that it is your own login; if it is, ask an administrator for help',
  'pages.account.binding.code.unbind.title': 'Unbind your login on "{name}"?',
  'pages.account.binding.code.unbind.description':
    'After unbinding you can no longer use comment commands on merge requests of this code source.',

  // Sign-in methods (external identity providers)
  'pages.system.identity.action.create': 'New sign-in method',
  'pages.system.identity.create.title': 'New sign-in method',
  'pages.system.identity.create.success': 'Created',
  'pages.system.identity.form.enabled.tooltip':
    'Off saves it disabled: it stays off the login page until enabled in the list',
  'pages.system.identity.edit.title': 'Edit sign-in method: {name}',
  'pages.system.identity.type.oidc': 'OIDC',
  'pages.system.identity.type.ldap': 'LDAP',
  'pages.system.identity.type.feishu': 'Feishu',
  'pages.system.identity.type.dingtalk': 'DingTalk',
  'pages.system.identity.type.wecom': 'WeCom',
  'pages.system.identity.yes': 'Yes',
  'pages.system.identity.no': 'No',
  'pages.system.identity.column.name': 'Name',
  'pages.system.identity.column.code': 'Code',
  'pages.system.identity.column.type': 'Type',
  'pages.system.identity.column.autoCreate': 'Auto create',
  'pages.system.identity.column.matchEmail': 'Match e-mail',
  'pages.system.identity.column.identityCount': 'Bound accounts',
  'pages.system.identity.disable.title': 'Disable sign-in method "{name}"?',
  'pages.system.identity.disable.description':
    'It disappears from the sign-in page and users can no longer sign in with it; existing bindings are kept.',
  'pages.system.identity.delete.title': 'Delete sign-in method "{name}"?',
  'pages.system.identity.delete.description':
    '{count} account(s) are bound to it and will be unbound; users who can only sign in with it need an administrator to reset their password.',
  'pages.system.identity.section.config': 'Connection',
  'pages.system.identity.form.code.tooltip':
    'The code cannot be changed after creation',
  'pages.system.identity.form.code.pattern':
    '2-32 characters, starting with a lowercase letter; lowercase letters, digits, underscores and hyphens only',
  'pages.system.identity.form.name.tooltip':
    'Shown on the sign-in page as the button or sign-in method name',
  'pages.system.identity.form.sort': 'Sort',
  'pages.system.identity.form.sort.tooltip':
    'Order on the sign-in page, smaller first',
  'pages.system.identity.form.autoCreate.hint':
    'Creates a user when the external account is not bound: default roles, no usable password',
  'pages.system.identity.form.matchEmail.hint':
    'Links an existing user by verified e-mail when not bound; never applies to super administrators',
  'pages.system.identity.form.secret.keep':
    'Already set; leave empty to keep it',
  'pages.system.identity.form.issuer.pattern': 'Must be an https:// address',
  'pages.system.identity.form.usernameClaim': 'Username claim',
  'pages.system.identity.form.dingtalkCorpId.hint':
    'Only members of this organisation may sign in',
  'pages.system.identity.form.ldapUrl': 'Server URL',
  'pages.system.identity.form.ldapUrl.pattern':
    'Must start with ldap:// or ldaps://',
  'pages.system.identity.form.ldapStartTls.hint':
    'Upgrade an ldap:// connection to TLS',
  'pages.system.identity.form.ldapSkipVerify': 'Skip certificate verification',
  'pages.system.identity.form.ldapSkipVerify.hint':
    'Only for internal networks with self-signed certificates: without verification the server can be impersonated and passwords may leak',
  'pages.system.identity.form.ldapBindDn': 'Bind DN',
  'pages.system.identity.form.ldapBindPassword': 'Bind password',
  'pages.system.identity.form.ldapBaseDn': 'Base DN',
  'pages.system.identity.form.ldapUserFilter': 'User filter',
  'pages.system.identity.form.ldapUserFilter.pattern':
    'Must contain the placeholder {username}',
  'pages.system.identity.form.ldapUsernameAttr': 'Username attribute',
  'pages.system.identity.form.ldapNameAttr': 'Name attribute',
  'pages.system.identity.form.ldapEmailAttr': 'E-mail attribute',
  'pages.system.identity.form.callback': 'Callback URL',
  'pages.system.identity.form.callback.hint.oidc':
    'Register it as a redirect URI at the identity provider',
  'pages.system.identity.form.callback.hint.feishu':
    'Add it under Security Settings → Redirect URLs (安全设置 → 重定向 URL) of the app on the Feishu open platform',
  'pages.system.identity.form.callback.hint.dingtalk':
    'Add it under Login & Sharing → Callback Domain (登录与分享 → 回调域名) of the app on the DingTalk open platform',
  'pages.system.identity.form.callback.hint.wecom':
    "Set this domain as the trusted domain (可信域名) under WeCom Authorized Login (企业微信授权登录) of the WeCom app, and add this server's egress IP to the trusted IPs (企业可信IP)",

  // Login log
  'pages.system.loginLog.column.result': 'Result',
  'pages.system.loginLog.column.ip': 'IP address',
  'pages.system.loginLog.column.loginTime': 'Login time',

  // Role permissions
  'pages.system.permission.tab.elements': 'Page elements',
  'pages.system.permission.tab.apis': 'API permissions',
  'pages.system.permission.desc.elements':
    'Check the actions allowed on this page; leaving all unchecked grants read-only access.',
  'pages.system.permission.desc.apis':
    'Checking grants the API directly; APIs linked to checked menus/elements are locked and unlock once those are unchecked.',
  'pages.system.permission.tip.noApis': 'No API bound to this element',
  'pages.system.permission.tip.apis': 'APIs linked to this element:',
  'pages.system.permission.tip.apiPath': 'Path: {path}',
  'pages.system.permission.tip.apiMethod': 'Method: {method}',
  'pages.system.permission.origin.menuDefault': 'Page default',
  'pages.system.permission.origin.menuDefaultOf': 'Page default · {name}',
  'pages.system.permission.save.title': 'Save permissions',
  'pages.system.permission.save.content':
    "The current selection will fully replace this role's permissions. Save?",
  'pages.system.permission.saved': 'Permissions saved',
  'pages.system.permission.readonly':
    'This is a built-in role; only super admins can change its permissions. The content below is read-only.',
  'pages.system.permission.loadFailed': 'Failed to load permissions',
  'pages.system.permission.retry': 'Retry',
  'pages.system.permission.extra':
    'Other grants (not in this frontend catalog, kept as-is on save): ',

  // System config
  'pages.system.config.readonly':
    'Your role is not granted "Edit system config"; the content below is read-only.',
  'pages.system.config.submit': 'Save config',
  'pages.system.config.saved': 'System config saved',
  'pages.system.config.title.label': 'System title',
  'pages.system.config.title.placeholder':
    'Shown in the header, browser tab and login page; leave empty for the default',
  'pages.system.config.subTitle.label': 'System subtitle',
  'pages.system.config.subTitle.placeholder':
    'Small text next to the title; leave empty to hide',
  'pages.system.config.logo.label': 'System logo',
  'pages.system.config.logo.mode.url': 'Image URL',
  'pages.system.config.logo.mode.upload': 'Upload',
  'pages.system.config.logo.preview': 'Logo preview',
  'pages.system.config.logo.urlPlaceholder':
    'https://example.com/logo.svg; leave empty for the default logo',
  'pages.system.config.logo.uploadButton': 'Upload image',
  'pages.system.config.logo.hint':
    'PNG/JPEG/SVG/WebP/ICO, ≤2MB; takes effect after saving the config',
  'pages.system.config.logo.unsupported':
    'Unsupported image type {type}; only PNG/JPEG/SVG/WebP/ICO are allowed',
  'pages.system.config.logo.unknownType': '(unknown)',
  'pages.system.config.logo.tooLarge': 'Image must not exceed 2MB',
  'pages.system.config.logo.uploaded':
    'Logo uploaded; save the config to apply it',
  'pages.system.config.logo.uploadFailed': 'Upload failed, please retry',
  'pages.system.config.footer.label': 'Footer text',
  'pages.system.config.footer.placeholder':
    'Copyright/description shown at the bottom; leave empty for the default',

  // Header / assistant
  'component.avatar.settings': 'Account settings',
  'component.avatar.logout': 'Sign out',
  'component.avatar.logout.confirm': 'Are you sure you want to sign out?',
  'component.chat.title': 'Assistant',
  'component.chat.newConversationPlain': 'New chat',
  'component.chat.create': 'New chat',
  'component.chat.group.today': 'Today',
  'component.chat.group.yesterday': 'Yesterday',
  'component.chat.group.earlier': 'Earlier',
  'component.chat.placeholder':
    'Ask a question, or have the assistant run an operation for you…',
  'component.chat.thinking': 'Thinking',
  'component.chat.steps': 'Steps',
  'component.chat.steps.summary': '{count} tool calls',
  'component.chat.steps.failed': '{count} failed',
  'component.chat.steps.running': 'Running: {name} (step {index})',
  'component.chat.pendingNotice':
    'An action is waiting for confirmation; sending a new message cancels it.',
  'component.chat.confirm.title':
    'This action modifies data. Review and confirm to run it.',
  'component.chat.confirm.approve': 'Confirm',
  'component.chat.confirm.reject': 'Reject',
  'component.chat.step.input': 'Input',
  'component.chat.confirm.intent': 'What this will do',
  'component.chat.plan': 'Plan',
  'component.chat.feedback.up': 'Helpful',
  'component.chat.feedback.down': 'Not helpful',
  'component.chat.exportEval': 'Export as eval case',
  'component.chat.exportEval.source': 'assistant chat',
  'component.chat.step.output': 'Result',
  'component.chat.step.pending': 'Awaiting confirmation',
  'component.chat.step.approved': 'Running',
  'component.chat.step.rejected': 'Rejected',
  'component.chat.step.denied': 'Permission denied',
  'component.chat.step.succeeded': 'Done',
  'component.chat.step.failed': 'Failed',
  'component.chat.step.cancelled': 'Cancelled',
  'component.chat.error.disabled':
    'The assistant is not configured yet. Please contact an administrator.',
  'component.chat.error.unavailable':
    'The AI service is not deployed or is temporarily unavailable. Please contact an administrator.',
  'component.chat.error.busy':
    'This conversation is still replying. Please try again later.',
  'component.chat.error.notPending': 'This action has already been handled.',
  'component.chat.error.generic': 'Assistant request failed. Please retry.',
  'component.chat.error.loadFailed': 'Failed to load conversation',
  'component.chat.deleteConfirm': 'Delete this conversation?',
  'component.chat.stopped': 'Stopped',
  'component.chat.prompt.recent': 'Recent questions',
  'component.chat.prompt.alert':
    'Which alerts are firing right now? Summarize by severity',
  'component.chat.prompt.ticket': 'Which tickets are waiting for me?',
  'component.chat.prompt.k8s':
    'Are the nodes and workloads of each K8s cluster healthy?',
  'component.chat.prompt.incident':
    'Which recent incidents are still open, and how are they going?',
  'component.chat.prompt.knowledge':
    'Find runbooks for common incidents in the knowledge base',
  'component.chat.prompt.cmdb': 'Count CMDB resources by model',
  'component.chat.greeting.night': 'Up late, {name}?',
  'component.chat.greeting.morning': 'Good morning, {name}',
  'component.chat.greeting.noon': 'Good afternoon, {name}',
  'component.chat.greeting.afternoon': 'Good afternoon, {name}',
  'component.chat.greeting.evening': 'Good evening, {name}',
  'component.chat.intro':
    'Ask me about alerts, tickets, cluster health or the knowledge base. Anything that changes data waits for your confirmation first.',
  'component.chat.inputHint':
    'Enter to send · Shift + Enter for a new line · ↑ for history',
  'component.chat.disclaimer':
    'AI-generated content. Verify before acting on anything critical.',
  'component.chat.prompt.alert.label': 'Alerts',
  'component.chat.prompt.ticket.label': 'My tickets',
  'component.chat.prompt.k8s.label': 'Cluster health',
  'component.chat.prompt.incident.label': 'Incidents',
  'component.chat.prompt.knowledge.label': 'Knowledge',
  'component.chat.prompt.cmdb.label': 'Inventory',
  'component.chat.reedit': 'Edit and resend',
  'component.chat.copyFailed':
    'Copy failed. Select the text and copy it manually',
  'component.chat.scrollBottom': 'Back to bottom',

  // Request errors (requestErrorConfig / request.ts)
  'app.request.httpFailed': 'Request failed (HTTP {status})',
  'app.request.retry': 'Request failed, please retry',
  'app.request.tooFrequent': 'Too many requests. Please try again later.',
  'app.profile.loadFailed': 'Failed to load your session. Please try again.',
  'app.profile.retry': 'Reload',
  'app.request.noResponse': 'No response from server. Please retry.',
  'app.request.error': 'Request error, please retry.',
  // Domain error text + backend detail (domainRequest / k8s request)
  'app.request.withDetail': '{text}: {detail}',
  'app.mfaEnrollmentRequired':
    'Two-step verification is required for this account. Turn it on under Security settings before using anything else.',
  'pages.system.user.column.mfa': 'Two-step',
  'pages.system.user.mfa.on': 'On',
  'pages.system.user.mfa.off': 'Off',
  'pages.system.user.action.resetMfa': 'Reset two-step verification',
  'pages.system.user.resetMfa.title': 'Reset two-step verification for {name}?',
  'pages.system.user.resetMfa.content':
    'This removes the authenticator app, all passkeys and recovery codes of this user and signs out all of their sessions. They can then sign in with the password alone until they turn two-step verification on again. Confirm their identity first.',
  'pages.system.user.resetMfa.success': 'Two-step verification reset',
  'pages.login.mfa.title': 'Two-step verification',
  'pages.login.mfa.totp.hint':
    'Enter the 6-digit code from your authenticator app',
  'pages.login.mfa.recovery.hint':
    'Enter an unused recovery code. Each code works only once',
  'pages.login.mfa.passkey.hint':
    'Verify with a passkey or security key you registered',
  'pages.login.mfa.recovery.placeholder':
    'Recovery code, e.g. abcd-efgh-ijkl-mnop',
  'pages.login.mfa.verify': 'Verify',
  'pages.login.mfa.usePasskey': 'Use a passkey',
  'pages.login.mfa.useRecovery': 'Use a recovery code',
  'pages.login.mfa.useTotp': 'Use an authenticator code',
  'pages.login.mfa.backToPasskey': 'Back to passkey',
  'pages.login.mfa.restart': 'Back to sign-in',
  'pages.login.mfa.expired':
    'Verification timed out or too many attempts. Please sign in again',
  'pages.login.mfa.invalid':
    'Verification failed: the code is wrong, expired or already used. Try again',
  'pages.login.mfa.recoveryLow':
    '{count} recovery codes left. Generate new ones under Account settings → Security',
  'pages.mfa.title': 'Two-step verification',
  'pages.mfa.status.on': 'On',
  'pages.mfa.status.off': 'Off',
  'pages.mfa.desc':
    'When on, signing in takes one more verification step after your password or third-party sign-in.',
  'pages.mfa.totp.title': 'Authenticator app',
  'pages.mfa.totp.on': 'On since {time}',
  'pages.mfa.totp.off':
    'Use an authenticator app (Google Authenticator, Microsoft Authenticator, …) to generate 6-digit codes',
  'pages.mfa.totp.unavailable':
    'The server has no master key configured, so an authenticator app cannot be set up. Contact your administrator',
  'pages.mfa.totp.enabled': 'Authenticator app turned on',
  'pages.mfa.totp.remove.title': 'Remove the authenticator app?',
  'pages.mfa.totp.enroll.title': 'Set up an authenticator app',
  'pages.mfa.totp.enroll.scan': 'Scan this QR code with your authenticator app',
  'pages.mfa.totp.enroll.manual': 'Cannot scan? Enter this key manually',
  'pages.mfa.totp.enroll.code':
    'Then enter the 6-digit code shown in the app to finish',
  'pages.mfa.passkey.title': 'Passkeys',
  'pages.mfa.passkey.count': '{count} registered',
  'pages.mfa.passkey.off':
    'Verify with fingerprint, face, device PIN or a hardware security key instead of typing a code',
  'pages.mfa.passkey.unavailable':
    'Passkeys are not configured on the server. Contact your administrator',
  'pages.mfa.passkey.unsupported':
    'This browser or connection does not support passkeys (a recent browser and https are required)',
  'pages.mfa.passkey.limit': 'You can register up to {max} passkeys',
  'pages.mfa.passkey.cancelled':
    'The passkey prompt was cancelled or timed out',
  'pages.mfa.passkey.failed':
    'The passkey could not be used. Try another method',
  'pages.mfa.passkey.duplicate': 'This passkey is already registered',
  'pages.mfa.passkey.added': 'Passkey registered',
  'pages.mfa.passkey.remove.title': 'Remove the passkey "{name}"?',
  'pages.mfa.passkey.item.used': 'Added {created}, last used {used}',
  'pages.mfa.passkey.item.unused': 'Added {created}, never used',
  'pages.mfa.passkey.add.title': 'Register a passkey',
  'pages.mfa.passkey.add.desc':
    'Give it a name you will recognise, then follow the browser prompt.',
  'pages.mfa.passkey.add.placeholder': 'e.g. Work laptop, YubiKey',
  'pages.mfa.passkey.add.submit': 'Continue',
  'pages.mfa.recovery.title': 'Recovery codes',
  'pages.mfa.recovery.left':
    'Use one to sign in when your authenticator or key is unavailable. Each works once; {count} left',
  'pages.mfa.recovery.regenerate.title': 'Generate new recovery codes?',
  'pages.mfa.recovery.regenerate.content':
    'All existing recovery codes stop working.',
  'pages.mfa.recovery.show.title': 'Save your recovery codes',
  'pages.mfa.recovery.show.desc':
    'These codes are shown only once. Keep them somewhere safe, such as a password manager. They are the only way to get back in by yourself if you lose your authenticator or key.',
  'pages.mfa.recovery.show.done': 'Done',
  'pages.mfa.recovery.show.copy': 'Copy',
  'pages.mfa.recovery.show.copied': 'Copied',
  'pages.mfa.recovery.show.copyFailed':
    'Copy failed. Write the codes down or download them',
  'pages.mfa.recovery.show.download': 'Download',
  'pages.mfa.recovery.show.saved': 'I have saved these codes',
  'pages.mfa.remove.content':
    'You will no longer be able to verify with it when signing in.',
  'pages.mfa.remove.last':
    'This is your last method: removing it turns two-step verification off, voids your recovery codes, and sign-in will need the password only.',
  'pages.mfa.removed': 'Removed',
  'pages.mfa.action.enable': 'Turn on',
  'pages.mfa.action.remove': 'Remove',
  'pages.mfa.action.add': 'Add',
  'pages.mfa.action.regenerate': 'Regenerate',
  'pages.mfa.verify.title': 'Verify it is you',
  'pages.mfa.verify.desc':
    'Before changing two-step verification, verify once with a method you already have. It stays valid for ten minutes. A recovery code used here is spent.',
  'pages.mfa.verify.placeholder': '6-digit code or recovery code',
};
