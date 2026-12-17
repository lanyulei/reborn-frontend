/** Notify module pages (channels / routes / silences / templates / subscriptions / sources / delivery trace) */
export default {
  // Shared across pages
  'pages.notify.common.channelOption': '{name} ({type})',
  'pages.notify.common.biz': 'Business',
  'pages.notify.common.biz.tooltip':
    'Business tenant id; routes, quotas and template resolution are isolated per biz. Leave empty for default',
  'pages.notify.common.biz.tooltip.restricted':
    'You can only create within the notify business scope granted to your roles',
  'pages.notify.common.biz.tooltip.readonly':
    'Business tenant id; immutable after creation',
  'pages.notify.common.biz.placeholder': 'Leave empty for default',
  'pages.notify.common.biz.filterPlaceholder': 'Business id (exact)',
  'pages.notify.common.bizIdRule':
    '1-64 lowercase letters, digits, underscores or hyphens',
  'pages.notify.common.name': 'Name',
  'pages.notify.common.name.placeholder':
    'Optional, up to 64 chars, shown in the list',
  'pages.notify.common.description': 'Description',
  'pages.notify.common.keyword.placeholder': 'Name / event pattern',
  'pages.notify.common.eventPattern': 'Event pattern',
  'pages.notify.common.eventPattern.rule':
    'Exact / prefix wildcard (monitor.alert.*) / match all (*)',
  'pages.notify.common.channel': 'Channel',
  'pages.notify.common.deliveryChannel': 'Delivery channel',
  'pages.notify.common.eventId': 'Event ID',
  'pages.notify.common.eventId.placeholder': 'Drill down by event (exact)',
  'pages.notify.common.dispatchId': 'Dispatch ID',
  'pages.notify.common.dispatchId.placeholder':
    'Drill down by dispatch (exact)',
  'pages.notify.common.recipient': 'Recipient',
  'pages.notify.common.attempts': 'Attempts',
  'pages.notify.common.failReason': 'Failure reason',
  'pages.notify.common.viewDispatch': 'View dispatches',
  'pages.notify.common.viewDeliveryLog': 'View deliveries',
  'pages.notify.common.unlimited': 'Unlimited',
  'pages.notify.common.zeroUnlimited': '0 = unlimited',
  'pages.notify.common.noDuplicate': 'Items must be unique',
  'pages.notify.common.recipientLength':
    'Each recipient must be 1-255 characters',

  // Channels
  'pages.notify.channel.create.title': 'Create channel',
  'pages.notify.channel.edit.title': 'Edit channel: {name}',
  'pages.notify.channel.column.name': 'Channel name',
  'pages.notify.channel.column.type': 'Type',
  'pages.notify.channel.column.config': 'Config summary',
  'pages.notify.channel.config.atMobiles': '@ {count} phone number(s)',
  'pages.notify.channel.action.test': 'Test',
  'pages.notify.channel.delete.title': 'Delete channel',
  'pages.notify.channel.delete.description':
    'Channels still referenced by routes must be unbound first; the name becomes reusable and delivery history is kept. Delete?',
  'pages.notify.channel.form.name.placeholder':
    '1-128 characters, unique within the business',
  'pages.notify.channel.form.type': 'Channel type',
  'pages.notify.channel.form.type.tooltip':
    'Determines the config structure and sending adapter; immutable after creation',
  'pages.notify.channel.form.type.readonlyTooltip':
    'Immutable after creation; create a new channel to switch type',
  'pages.notify.channel.form.host': 'SMTP server',
  'pages.notify.channel.form.host.placeholder': 'e.g. smtp.example.com',
  'pages.notify.channel.form.port': 'Port',
  'pages.notify.channel.form.username': 'Auth username',
  'pages.notify.channel.form.fromAddr': 'From address',
  'pages.notify.channel.form.url': 'Target URL',
  'pages.notify.channel.form.url.https': 'Must start with https://',
  'pages.notify.channel.form.headers': 'Extra headers',
  'pages.notify.channel.form.headers.tooltip':
    'Custom headers sent with outbound requests, up to 16 pairs. Credential headers such as Authorization, Cookie or X-API-Key are not accepted here; use the HMAC signing secret below to authenticate the sender',
  'pages.notify.channel.form.headers.add': 'Add header',
  'pages.notify.channel.form.headers.key': 'Name',
  'pages.notify.channel.form.headers.key.sensitive':
    'Credential headers are not accepted here; use the HMAC signing secret instead',
  'pages.notify.channel.form.headers.value': 'Value',
  'pages.notify.channel.form.headers.value.editPlaceholder':
    'Blank keeps the current value; re-enter after changing the target host',
  'pages.notify.channel.form.timeout': 'Outbound timeout (s)',
  'pages.notify.channel.form.timeout.tooltip':
    '1-10 seconds; backend default 5',
  'pages.notify.channel.form.timeout.required':
    'Please enter the outbound timeout (1-10 s)',
  'pages.notify.channel.form.atMobiles': '@ mention phones',
  'pages.notify.channel.form.atMobiles.tooltip':
    'Optional, up to 20, each 5-32 characters',
  'pages.notify.channel.form.atMobiles.placeholder':
    'Type a phone number and press Enter; multiple allowed',
  'pages.notify.channel.form.atMobiles.max': 'At most 20',
  'pages.notify.channel.form.atMobiles.length':
    'Each phone number must be 5-32 characters',
  'pages.notify.channel.form.secret.editPlaceholder':
    'Leave empty to keep the current credential; enter a value to rotate',
  'pages.notify.channel.form.secret.emailEditTooltip':
    'Re-enter the password when you change the SMTP server or port, or turn STARTTLS off',
  'pages.notify.channel.form.signSecret': 'Signing secret',
  'pages.notify.channel.form.signSecret.tooltip':
    'The DingTalk "sign" / Feishu "signature verification" secret from the bot security settings; only needed when the bot has it turned on. Write-only',
  'pages.notify.channel.form.signSecret.editPlaceholder':
    'Leave empty to keep the current secret; enter a value to rotate',
  'pages.notify.channel.form.signSecret.placeholder':
    'Optional, 1-512 characters',
  'pages.notify.channel.form.clearSignSecret': 'Clear signing secret',
  'pages.notify.channel.form.clearSignSecret.tooltip':
    'When on, saving disables signing (the input above is ignored)',
  'pages.notify.channel.form.qps': 'Rate limit QPS',
  'pages.notify.channel.form.burst': 'Burst limit',
  'pages.notify.channel.form.cardUrl': 'Card link',
  'pages.notify.channel.form.cardUrl.tooltip':
    'Used when the template format is card; must be https. If empty, DingTalk/WeCom fall back to Markdown and Feishu cards have no button',
  'pages.notify.channel.form.cardUrl.rule': 'Must start with https://',
  'pages.notify.channel.form.cardButton': 'Card button text',
  'pages.notify.channel.form.cardButton.placeholder':
    'Defaults to "View details"',
  'pages.notify.channel.form.cardButton.needUrl': 'Fill in the card link first',
  'pages.notify.channel.form.perMinute': 'Per-minute quota',
  'pages.notify.channel.form.perMinute.tooltip':
    'Applies when QPS is 0; if both are 0 the channel-type default is used (DingTalk/WeCom 20/min, Feishu 100/min)',
  'pages.notify.channel.form.perMinute.placeholder': '0 = type default',
  'pages.notify.channel.test.title': 'Send test event: {name}',
  'pages.notify.channel.test.defaultTitle': 'Notify channel connectivity test',
  'pages.notify.channel.test.submit': 'Send',
  'pages.notify.channel.test.created': 'Test event created',
  'pages.notify.channel.test.eventType': 'Event type',
  'pages.notify.channel.test.eventType.tooltip':
    'Delivered only if a route event_pattern covers this type and its channel set includes this instance',
  'pages.notify.channel.test.eventType.rule':
    'Dot-separated string starting with a lowercase letter or digit, up to 128 characters',
  'pages.notify.channel.test.eventTitle': 'Event title',
  'pages.notify.channel.test.recipients': 'Recipients',
  'pages.notify.channel.test.recipients.tooltip':
    'Leave empty to let routes resolve recipients (same path as production events). Allowed values: yourself (user ID, sent to your profile email) and the fixed recipients of routes bound to this channel; bot and plugin channels also accept $bot (the channel default target). Any other email or group id is rejected',
  'pages.notify.channel.test.recipients.placeholder':
    'Empty = resolved by routes; pick yourself, or type a fixed recipient of a route and press Enter',
  'pages.notify.channel.test.recipients.self': 'Myself ({name})',
  'pages.notify.channel.test.recipients.bot':
    'The channel default target ($bot)',
  'pages.notify.channel.test.recipients.rejected':
    'The test event was not sent. Check Recipients: only your own user ID and the fixed recipients of routes bound to this channel are allowed; bot and plugin channels also accept $bot',
  'pages.notify.channel.test.hint':
    'A test event is really delivered to the recipients. Each channel can be tested once every {seconds} seconds.',
  'pages.notify.channel.test.recipients.max': 'At most 20',
  'pages.notify.channel.test.payload': 'Extra payload (JSON)',
  'pages.notify.channel.test.payload.tooltip':
    'Optional; merged into the event payload as test context',
  'pages.notify.channel.test.payload.object': 'Must be a JSON object',
  'pages.notify.channel.test.payload.invalid': 'Invalid JSON',
  'pages.notify.channel.test.result.desc':
    'The event has entered the async delivery pipeline (route → template → send). Track dispatches and deliveries by event ID in Delivery Trace:',

  // Routes
  'pages.notify.route.create.title': 'Create route',
  'pages.notify.route.edit.title': 'Edit route: {name}',
  'pages.notify.route.column.severityMin': 'Min severity',
  'pages.notify.route.column.priority': 'Priority',
  'pages.notify.route.column.recipient': 'Recipient policy',
  'pages.notify.route.recipient.fixed': 'Fixed {count}',
  'pages.notify.route.recipient.subscription': 'Subscribers',
  'pages.notify.route.delete.title': 'Delete route',
  'pages.notify.route.delete.description':
    'In-flight dispatches will still complete. Delete?',
  'pages.notify.route.form.severityMin.tooltip':
    'Matches only events with severity ≥ this level; default 1 (Info)',
  'pages.notify.route.form.severityMin.placeholder': 'Default 1 (Info)',
  'pages.notify.route.form.priority.tooltip':
    '1-9, 1 is highest; when several routes match, the highest priority wins. Default 5',
  'pages.notify.route.form.priority.placeholder': 'Default 5',
  'pages.notify.route.form.tags': 'Tag match',
  'pages.notify.route.form.tags.tooltip':
    'Matches only when all payload tags are equal (AND), up to 16 pairs; empty = no condition',
  'pages.notify.route.form.tags.add': 'Add tag condition',
  'pages.notify.route.form.tags.key': 'Key',
  'pages.notify.route.form.tags.value': 'Value',
  'pages.notify.route.form.channels': 'Target channels',
  'pages.notify.route.form.channels.tooltip':
    'Channel instances to fan out to (must share the route business); each enabled channel gets a dispatch',
  'pages.notify.route.form.channels.placeholder': 'Select 1-50 channels',
  'pages.notify.route.form.channels.max': 'At most 50',
  'pages.notify.route.form.recipientFixed': 'Fixed recipients',
  'pages.notify.route.form.recipientFixed.tooltip':
    'Addresses for email channels: when an email channel is selected, fill in fixed recipients or turn on "Add subscribers". For SMS / voice channels enter phone numbers (a plus sign and country code are allowed; numbers without one get the channel default country code); entries that are not phone numbers are not sent by these two channel types. Webhook channels post to their own URL and DingTalk / WeCom / Feishu bot channels post to the group the channel is bound to, so both ignore this; plugin channels send once per entry (or to the channel default target when empty)',
  'pages.notify.route.form.recipientFixed.placeholder.email':
    'Email channels need recipients: type and press Enter, up to 100',
  'pages.notify.route.form.recipientFixed.placeholder':
    'Optional: type and press Enter, up to 100',
  'pages.notify.route.form.recipientFixed.required':
    'Email channel included: configure fixed recipients or enable "Add subscribers"',
  'pages.notify.route.form.recipientFixed.max': 'At most 100',
  'pages.notify.route.form.recipientSubscription': 'Add subscribers',
  'pages.notify.route.form.recipientSubscription.tooltip':
    'Adds users who subscribed to this kind of event with Email as recipients of email channels, deduplicated against fixed recipients. Only affects email channels',
  'pages.notify.route.form.aggregateWindow': 'Aggregation window (s)',
  'pages.notify.route.form.aggregateWindow.tooltip':
    '0 = no aggregation (default); >0 must be 30-300, events with a group key are batched',
  'pages.notify.route.form.aggregateWindow.placeholder': 'Default 0',
  'pages.notify.route.form.aggregateWindow.rule': '0 or 30-300',
  'pages.notify.route.form.suppressThreshold': 'Suppression threshold',
  'pages.notify.route.form.suppressThreshold.tooltip':
    'Switches to digest mode once the group count exceeds this; default 500',
  'pages.notify.route.form.suppressThreshold.placeholder': 'Default 500',
  'pages.notify.route.form.suppressDuration': 'Suppression duration (min)',
  'pages.notify.route.form.suppressDuration.tooltip':
    'Silence window for the same group key after the threshold is exceeded; default 30',
  'pages.notify.route.form.suppressDuration.placeholder': 'Default 30',

  // Silences
  'pages.notify.silence.create.title': 'Create silence rule',
  'pages.notify.silence.edit.title': 'Edit silence rule: {name}',
  'pages.notify.silence.column.severityMax': 'Max severity',
  'pages.notify.silence.column.timeWindow': 'Time window',
  'pages.notify.silence.window.summary': '{start}-{end} ({tz})',
  'pages.notify.silence.window.always': 'Always',
  'pages.notify.silence.delete.title': 'Delete silence rule',
  'pages.notify.silence.delete.description':
    'The rule will no longer be matched. Delete?',
  'pages.notify.silence.form.severityMax.tooltip':
    'Only events at or below this level can be silenced; default 2 (Warning)',
  'pages.notify.silence.form.severityMax.placeholder': 'Default 2 (Warning)',
  'pages.notify.silence.form.windowEnabled': 'Restrict time window',
  'pages.notify.silence.form.windowEnabled.tooltip':
    'Off = silence all day; turning it off when saving clears the window',
  'pages.notify.silence.form.windowStart': 'Window start',
  'pages.notify.silence.form.windowStart.tooltip':
    '24-hour HH:MM, may cross midnight (e.g. 22:00→08:00 covers the night)',
  'pages.notify.silence.form.windowEnd': 'Window end',
  'pages.notify.silence.form.windowEnd.sameAsStart':
    'End must differ from start',
  'pages.notify.silence.form.tz': 'Time zone',
  'pages.notify.silence.form.tz.tooltip': 'IANA time zone name, default UTC',
  'pages.notify.silence.form.tz.rule':
    'IANA time zone name, e.g. Asia/Shanghai',

  // Templates
  'pages.notify.template.create.title': 'Create template',
  'pages.notify.template.edit.title': 'Edit template: {name}',
  'pages.notify.template.search.placeholder': 'Event type / channel / subject',
  'pages.notify.template.column.eventType': 'Event type',
  'pages.notify.template.column.channelType': 'Channel type',
  'pages.notify.template.column.subject': 'Subject template',
  'pages.notify.template.column.format': 'Output format',
  'pages.notify.template.form.format.tooltip':
    'Email only honours HTML (others are sent as plain text); chat robots: card → card message, Markdown/HTML → Markdown, text → text; webhooks pass it through',
  'pages.notify.template.column.version': 'Version',
  'pages.notify.template.delete.title': 'Delete template',
  'pages.notify.template.delete.description':
    'The (business, event type, channel type) combination becomes reusable; delivery history is kept. Delete?',
  'pages.notify.template.form.eventType.tooltip':
    "Exact match or '*' wildcard; other values are dot-separated strings starting with a lowercase letter or digit",
  'pages.notify.template.form.eventType.placeholder':
    'monitor.alert.firing or *',
  'pages.notify.template.form.eventType.rule':
    "'*' or a dot-separated string starting with a lowercase letter or digit, up to 128 characters",
  'pages.notify.template.form.channelType.tooltip':
    "Channel dimension of the 3-D override; '*' wildcard allowed",
  'pages.notify.template.form.subject.tooltip':
    'Email subject / bot title, Go template syntax',
  'pages.notify.template.form.subject.placeholder': 'Alert: {title}',
  'pages.notify.template.form.body': 'Body template',
  'pages.notify.template.form.body.tooltip.title': 'Go template syntax',
  'pages.notify.template.form.body.tooltip.content':
    'Available variables: Title / Payload / Severity / Count / Samples / BizID / EventTime',
  'pages.notify.template.form.body.placeholder':
    'Event: {title}\nBusiness: {biz}',

  // Subscriptions
  'pages.notify.subscription.create.title': 'Create subscription',
  'pages.notify.subscription.edit.title': 'Edit subscription: {name}',
  'pages.notify.subscription.column.userId': 'Subscriber',
  'pages.notify.subscription.column.userId.tooltip':
    'User ID (yourself or managed by an admin)',
  'pages.notify.subscription.column.userId.placeholder':
    'User ID (defaults to yourself)',
  'pages.notify.subscription.column.channelPrefs': 'Channel preferences',
  'pages.notify.subscription.prefWithTarget': '{channel}: {target}',
  'pages.notify.subscription.delete.title': 'Delete subscription',
  'pages.notify.subscription.delete.description':
    'The same key can be recreated afterwards. Delete?',
  'pages.notify.subscription.form.userId.tooltip':
    'Leave empty for yourself; specifying another user requires admin (managed)',
  'pages.notify.subscription.form.userId.placeholder':
    'Leave empty for yourself',
  'pages.notify.subscription.form.userId.rule': 'User ID must be a UUID',
  'pages.notify.subscription.form.biz.tooltip':
    'Subscriptions are matched per business; leave empty for default',
  'pages.notify.subscription.form.eventPattern.tooltip':
    'Exact / prefix wildcard (monitor.alert.*) / match all (*), same as routes',
  'pages.notify.subscription.form.prefs.title':
    'Channel preferences (at least one)',
  'pages.notify.subscription.form.email.tooltip':
    'Recipient address is taken from the user profile email',
  'pages.notify.subscription.form.pref.none': 'Not subscribed',
  'pages.notify.subscription.form.pref.subscribed': 'Subscribe',
  'pages.notify.subscription.form.pref.subscribedDefault':
    'Subscribe (default binding)',
  'pages.notify.subscription.form.pref.target': 'Specific target group',
  'pages.notify.subscription.form.target.label': '{channel} target group',
  'pages.notify.subscription.form.target.tooltip':
    'A group id starting with $, e.g. $group:ops. DingTalk / WeCom / Feishu bot channels always post to the group the channel is bound to; subscribing or naming a target group here does not change where messages go',
  'pages.notify.subscription.form.target.placeholder':
    'Choose "Specific target group" first',
  'pages.notify.subscription.msg.atLeastOne':
    'Configure a preference for at least one channel',

  // Event sources
  'pages.notify.producer.create.title': 'Create source',
  'pages.notify.producer.edit.title': 'Edit source: {name}',
  'pages.notify.producer.column.name': 'Name',
  'pages.notify.producer.column.id': 'Source ID',
  'pages.notify.producer.column.id.tooltip':
    'Goes into the Authorization header of external pushes: HMAC <source ID>:<signature>:<timestamp>. It is not a secret and can be copied here at any time',
  'pages.notify.producer.column.whitelist': 'Event whitelist',
  'pages.notify.producer.column.limit': 'Ingress limit',
  'pages.notify.producer.column.limit.tooltip':
    'Per-second / per-day (UTC) ingress caps; 429 when exceeded',
  'pages.notify.producer.column.expireTime': 'Expires at',
  'pages.notify.producer.neverExpire': 'Never',
  'pages.notify.producer.limit.perSecond': '{n}/s',
  'pages.notify.producer.limit.perDay': '{n}/day',
  'pages.notify.producer.limit.summary': '{qps} · {daily}',
  'pages.notify.producer.rotate.title': 'Rotate token',
  'pages.notify.producer.rotate.description':
    'The old token is revoked immediately (≤10s) and the new one is shown only once. Rotate?',
  'pages.notify.producer.rotate.success': 'Token rotated',
  'pages.notify.producer.delete.title': 'Delete source',
  'pages.notify.producer.delete.description':
    'The token is revoked as well (the name becomes reusable). Delete?',
  'pages.notify.producer.form.name.tooltip':
    'Unique among non-deleted rows within the business',
  'pages.notify.producer.form.name.placeholder': '1-64 characters',
  'pages.notify.producer.form.whitelist': 'Event type whitelist',
  'pages.notify.producer.form.whitelist.tooltip':
    'Empty = any event type (the token is still scoped to the business); items are event patterns',
  'pages.notify.producer.form.whitelist.placeholder':
    'monitor.alert.* (press Enter to confirm, up to 32)',
  'pages.notify.producer.form.whitelist.max': 'At most 32 items',
  'pages.notify.producer.form.qpsLimit': 'Per-second limit',
  'pages.notify.producer.form.qpsLimit.tooltip':
    'Counted per source by the pipeline ingress; 429 when exceeded. 0 = unlimited',
  'pages.notify.producer.form.dailyLimit': 'Per-day limit',
  'pages.notify.producer.form.dailyLimit.tooltip':
    'Counted per UTC day; 0 = unlimited',
  'pages.notify.producer.form.expireTime.tooltip':
    'Leave empty for never; leaving it empty when saving clears the expiry',
  'pages.notify.producer.form.expireTime.past':
    'The expiry must be later than now',
  'pages.notify.producer.token.title': 'Access token: {name}',
  'pages.notify.producer.token.ok': 'I have saved it',
  'pages.notify.producer.token.warning':
    'The token is shown only once: only its hash is stored and no API can return it again. If lost, rotate to issue a new one. Save it now.',
  'pages.notify.producer.token.id': 'Source ID: {id}',
  'pages.notify.producer.token.hint':
    'Data-plane access: Authorization: HMAC {id}:{sig}:{ts} (±5 min replay protection)',

  // Events
  'pages.notify.event.column.eventType': 'Event type',
  'pages.notify.event.column.eventType.placeholder': 'Event type (exact)',
  'pages.notify.event.column.title': 'Title',
  'pages.notify.event.column.severity': 'Severity',
  'pages.notify.event.column.status': 'Routing status',
  'pages.notify.event.column.publishState': 'Publish state',
  'pages.notify.event.column.source': 'Source',
  'pages.notify.event.column.publishAttempts': 'Publish attempts',
  'pages.notify.event.column.createTime': 'Stored at',
  'pages.notify.event.detail.nextPublishTime': 'Next publish time',
  'pages.notify.event.detail.dedupKey': 'Dedup key',
  'pages.notify.event.detail.groupKey': 'Group key',
  'pages.notify.event.detail.recipients': 'Explicit recipients',
  'pages.notify.event.detail.recipients.empty':
    '— (resolved by route recipient policy)',
  'pages.notify.event.detail.payload': 'Payload',
  'pages.notify.event.detail.payload.empty': '— (no payload)',
  'pages.notify.event.replay.action': 'Resend',
  'pages.notify.event.replay.title': 'Resend event',
  'pages.notify.event.replay.description':
    'A new event is created from this one and goes through routing, templates and sending again, so the matching channels receive the notification once more. An event can be resent once every {seconds} seconds. Resend?',
  'pages.notify.event.replay.success':
    'Resent. The new event is at the top of the list',

  // Backend error codes
  'pages.notify.error.NOTIFY_TEST_TOO_FREQUENT':
    'Too frequent: a channel can be tested, and an event resent, once every 10 seconds. Try again shortly',

  // Dispatches
  'pages.notify.dispatch.column.channel.placeholder': 'Target channel',
  'pages.notify.dispatch.column.nextRetry': 'Next retry',
  'pages.notify.dispatch.column.lastError': 'Last error',
  'pages.notify.dispatch.column.createTime': 'Created at',
  'pages.notify.dispatch.detail.pending': '— (rendered at send time)',
  'pages.notify.dispatch.detail.sendKey': 'Idempotency key',
  'pages.notify.dispatch.detail.template': 'Render template',
  'pages.notify.dispatch.detail.template.default': 'Built-in default template',
  'pages.notify.dispatch.detail.agg': 'Aggregation',
  'pages.notify.dispatch.detail.agg.count': '{count} event(s)',
  'pages.notify.dispatch.detail.agg.digest':
    'Digest mode (threshold exceeded, no details)',
  'pages.notify.dispatch.detail.agg.samples': '{count} sample(s)',
  'pages.notify.dispatch.detail.agg.single': '— (single event)',
  'pages.notify.dispatch.detail.subject': 'Rendered subject',
  'pages.notify.dispatch.detail.body': 'Rendered body',
  'pages.notify.dispatch.detail.raw': 'Raw snapshot',
  'pages.notify.dispatch.detail.raw.empty': '— (no snapshot)',

  // Dead letters
  'pages.notify.dlq.column.replayState': 'Replay state',
  'pages.notify.dlq.column.createTime': 'Moved at',
  'pages.notify.dlq.replay.action': 'Mark for replay',
  'pages.notify.dlq.replay.description':
    'The dead-letter worker will regenerate the dispatch. Mark?',
  'pages.notify.dlq.replay.success': 'Marked for replay',

  // Delivery logs
  'pages.notify.deliveryLog.column.ok': 'Result',
  'pages.notify.deliveryLog.column.attempt': 'Attempt #',
  'pages.notify.deliveryLog.column.latency': 'Latency',
  'pages.notify.deliveryLog.latency.ms': '{ms} ms',
  'pages.notify.deliveryLog.column.providerMsgId': 'Provider message ID',
  'pages.notify.deliveryLog.column.createTime': 'Stored at',
  'pages.notify.channel.form.plugin': 'Plugin',
  'pages.notify.channel.form.plugin.tooltip':
    'Delivered by a plugin registered under the notification channel group in Plugins. Cannot be changed later.',
  'pages.notify.channel.form.plugin.disabled': ' (disabled)',
  'pages.notify.channel.form.pluginConfig': 'Plugin config',
  'pages.notify.channel.form.pluginConfig.tooltip':
    'A JSON object whose structure is defined by the channel plugin (see its documentation). Do not put credentials here; use the field below.',
  'pages.notify.channel.form.pluginConfig.rule':
    'Must be a JSON object (key-value pairs in curly braces), not an array or any other type',
  'pages.notify.channel.form.pluginConfig.tooLarge':
    'The config must not exceed 64KB',
  'pages.notify.channel.telecom.provider': 'Provider',
  'pages.notify.channel.telecom.provider.tooltip':
    'SMS and voice calls are sent by a cloud provider. It cannot be changed after creation; create a new channel to switch providers',
  'pages.notify.channel.telecom.accessKeyId.editTooltip':
    'If you change it, the provider secret must be entered again',
  'pages.notify.channel.telecom.secret.rekey':
    'The key ID was changed; enter the matching provider secret as well',
  'pages.notify.channel.telecom.id.rule':
    '1-64 letters, digits, underscores, dots or hyphens',
  'pages.notify.channel.telecom.region': 'Region',
  'pages.notify.channel.telecom.region.tooltip':
    'Required for Tencent Cloud (for example ap-guangzhou); optional for Alibaba Cloud',
  'pages.notify.channel.telecom.region.aliyunPlaceholder':
    'Optional, e.g. cn-hangzhou',
  'pages.notify.channel.telecom.region.rule':
    '1-32 lowercase letters, digits or hyphens',
  'pages.notify.channel.telecom.appId': 'App ID',
  'pages.notify.channel.telecom.appId.tooltip':
    'The SdkAppId of the SMS / voice application in the Tencent Cloud console',
  'pages.notify.channel.telecom.signName': 'SMS signature',
  'pages.notify.channel.telecom.signName.tooltip':
    'A signature already approved by the provider, entered exactly as registered',
  'pages.notify.channel.telecom.templateCode': 'Template code',
  'pages.notify.channel.telecom.templateCode.tooltip':
    'A template already approved by the provider. The wording lives at the provider; the platform only fills in its variables',
  'pages.notify.channel.telecom.templateCode.tencentPlaceholder': 'Template ID',
  'pages.notify.channel.telecom.countryCode': 'Default country code',
  'pages.notify.channel.telecom.countryCode.tooltip':
    'Added to numbers that have no country code, without the plus sign; 86 when empty',
  'pages.notify.channel.telecom.countryCode.aliyunVoiceTooltip':
    'Added to numbers that have no country code, without the plus sign; 86 when empty. Alibaba Cloud voice only supports mainland China numbers',
  'pages.notify.channel.telecom.countryCode.rule':
    '1-4 digits, not starting with 0',
  'pages.notify.channel.telecom.params': 'Template variables',
  'pages.notify.channel.telecom.params.aliyunTooltip':
    'One entry per variable in the provider template, 16 at most. Alibaba Cloud passes values by name, so names must match the template. Values are flattened to one line and cut at the maximum length',
  'pages.notify.channel.telecom.params.tencentTooltip':
    'One entry per variable in the provider template, 16 at most. Tencent Cloud passes values in this order and the names are only labels; use the arrows to reorder. Values are flattened to one line and cut at the maximum length',
  'pages.notify.channel.telecom.params.add': 'Add variable',
  'pages.notify.channel.telecom.params.name': 'Variable name',
  'pages.notify.channel.telecom.params.name.rule':
    'Starts with a letter or underscore; letters, digits and underscores only, 32 at most',
  'pages.notify.channel.telecom.params.name.duplicate':
    'Variable names must be unique',
  'pages.notify.channel.telecom.params.source': 'Value source',
  'pages.notify.channel.telecom.params.payload.placeholder':
    'Field path, e.g. labels.instance',
  'pages.notify.channel.telecom.params.payload.rule':
    'Dot-separated path; each part uses letters, digits, underscores or hyphens, 8 parts at most',
  'pages.notify.channel.telecom.params.const.placeholder': 'Fixed text',
  'pages.notify.channel.telecom.params.maxLen': 'Max length',
  'pages.notify.channel.telecom.source.title': 'Event title',
  'pages.notify.channel.telecom.source.subject': 'Rendered subject',
  'pages.notify.channel.telecom.source.body': 'Rendered body',
  'pages.notify.channel.telecom.source.severity': 'Severity',
  'pages.notify.channel.telecom.source.time': 'Event time',
  'pages.notify.channel.telecom.source.count': 'Aggregated count',
  'pages.notify.channel.telecom.source.payload': 'Payload field',
  'pages.notify.channel.telecom.source.const': 'Fixed text',
  'pages.notify.channel.telecom.dailyLimit': 'Daily limit',
  'pages.notify.channel.telecom.dailyLimit.tooltip':
    'The most messages / calls this channel sends per day (UTC), 0 for unlimited. Once reached, the rest of the day goes to dead letters and can be replayed the next day',
  'pages.notify.channel.telecom.dailyLimit.placeholder':
    '1000 when empty, 0 for unlimited',
  'pages.notify.channel.telecom.recipientInterval':
    'Min interval per number (s)',
  'pages.notify.channel.telecom.recipientInterval.tooltip':
    'The shortest gap between two notifications to the same number, counted across events and across channels of the same type; 0 for unlimited. Notifications inside the gap are shown as Skipped. Retries and redials of the same event are not limited',
  'pages.notify.channel.telecom.recipientInterval.voicePlaceholder':
    '120 when empty, 0 for unlimited',
  'pages.notify.channel.telecom.recipientInterval.smsPlaceholder':
    '0 (unlimited) when empty',
  'pages.notify.channel.telecom.recipientHourly': 'Hourly limit per number',
  'pages.notify.channel.telecom.recipientHourly.tooltip':
    'The most messages / calls one number receives per hour, counted across channels of the same type; 0 for unlimited. The excess is shown as Skipped',
  'pages.notify.channel.telecom.recipientHourly.voicePlaceholder':
    '10 when empty, 0 for unlimited',
  'pages.notify.channel.telecom.recipientHourly.smsPlaceholder':
    '30 when empty, 0 for unlimited',
  'pages.notify.channel.telecom.showNumber': 'Caller number',
  'pages.notify.channel.telecom.showNumber.tooltip':
    'An outbound number purchased from Alibaba Cloud; the shared number pool is used when empty',
  'pages.notify.channel.telecom.showNumber.placeholder': 'Optional',
  'pages.notify.channel.telecom.showNumber.rule':
    'Digits only, optionally with a plus sign',
  'pages.notify.channel.telecom.playTimes': 'Play count',
  'pages.notify.channel.telecom.playTimes.placeholder': '1-3, 2 when empty',
  'pages.notify.channel.telecom.ackKey': 'Acknowledge key',
  'pages.notify.channel.telecom.ackKey.tooltip':
    'Pressing this digit after answering acknowledges the alert; leave empty to turn it off. The template wording must tell the listener which key to press. Needs a callback token, and the called number must belong to a platform user who is a recipient of that alert',
  'pages.notify.channel.telecom.ackKey.placeholder':
    'One digit; off when empty',
  'pages.notify.channel.telecom.ackKey.rule': 'Must be a single digit (0-9)',
  'pages.notify.channel.telecom.redial': 'Redials when unanswered',
  'pages.notify.channel.telecom.redial.tooltip':
    'How many more times to call when there is no answer, the line is busy or the phone is off; 0 for none. Needs a callback token',
  'pages.notify.channel.telecom.redial.placeholder': '0-3, 0 when empty',
  'pages.notify.channel.telecom.redialInterval': 'Redial interval (s)',
  'pages.notify.channel.telecom.redialInterval.placeholder':
    '30-600, 60 when empty',
  'pages.notify.channel.telecom.token': 'Callback token',
  'pages.notify.channel.telecom.token.tooltip':
    'The only credential the provider presents when it reports call results and key presses; it is the last part of the callback address. Use a random string; it cannot be viewed after saving',
  'pages.notify.channel.telecom.token.placeholder':
    '24-128 letters, digits, hyphens or underscores',
  'pages.notify.channel.telecom.token.editPlaceholder':
    'Configured; leave empty to keep it, or enter a new one to replace it',
  'pages.notify.channel.telecom.token.generate': 'Generate',
  'pages.notify.channel.telecom.token.rule':
    '24-128 characters; letters, digits, hyphens and underscores only',
  'pages.notify.channel.telecom.token.required':
    'A callback token is required when the acknowledge key or redial is on',
  'pages.notify.channel.telecom.token.clear': 'Remove callback token',
  'pages.notify.channel.telecom.token.clear.tooltip':
    'Provider callbacks are no longer accepted once removed. It cannot be removed while the acknowledge key or redial is on',
  'pages.notify.channel.telecom.callback.title': 'Provider callback address',
  'pages.notify.channel.telecom.callback.afterCreate':
    'Shown after saving: the address contains the channel ID, which is only known once the channel exists',
  'pages.notify.channel.telecom.callback.tokenMark': '<callback token>',
  'pages.notify.channel.telecom.callback.tokenHidden':
    'A callback token is configured and cannot be viewed again. If it is lost, enter a new one and update the address in the provider console as well',
  'pages.notify.channel.telecom.callback.noToken':
    'No callback token yet: enter or generate one and the full address appears here',
  'pages.notify.channel.telecom.callback.desc':
    'Put the public https domain of the notify pipeline service in front and enter it as the call receipt / key press callback address in the provider console; /callback/v1/voice/ on the notify pipeline service must be reachable from the internet. The address itself is the credential, so do not share it',
  'pages.notify.channel.telecom.callback.savedTitle':
    'Save the callback address',
  'pages.notify.channel.telecom.callback.savedDesc':
    'This is the only time the full address with the token is shown; after closing, only the path is visible.',
  'pages.notify.channel.test.telecom.sms':
    'This really sends an SMS to the phone number in your profile and is billed. Tests only go to yourself',
  'pages.notify.channel.test.telecom.voice':
    'This really calls the phone number in your profile and is billed. Tests only go to yourself',
  'pages.notify.channel.test.telecom.noPhone':
    'Your profile has no phone number yet. Add one under Profile first, otherwise the test cannot be sent',
  'pages.notify.dispatch.detail.userId': 'Matched user',
  'pages.notify.dispatch.detail.receipts': 'Provider receipts',
  'pages.notify.dispatch.receipt.digit': 'Key {digit}',
  'pages.notify.dispatch.receipt.duration': '{seconds}s call',
  'pages.notify.dispatch.receipt.ack.pending': 'Acknowledge pending',
  'pages.notify.dispatch.receipt.ack.handled':
    'Acknowledge handled ({time}): {note}',
  'pages.notify.subscription.form.phone.tooltip':
    'Sent to the phone number in the profile; there is no target to fill in. Nothing is received when the profile has no number',
  'pages.notify.template.form.channelType.telecom':
    'The wording of SMS and voice calls lives in the template registered with the provider. The subject and body rendered here are plain text, used only where a channel template variable is set to Rendered subject / body, and flattened to one line',
  'pages.notify.route.empty.noChannel':
    'No notify channels yet — create one before configuring routes',
  'pages.notify.channel.empty.new': 'No channels yet',
};
