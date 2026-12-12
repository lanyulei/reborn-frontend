/** Enum wording: maps 1:1 to the textId values in src/constants *_META */
export default {
  'enum.gender.male': 'Male',
  'enum.gender.female': 'Female',
  'enum.gender.unknown': 'Unknown',

  'enum.userStatus.1': 'Active',
  'enum.userStatus.2': 'Disabled',
  'enum.userStatus.3': 'Suspended',
  'enum.userStatus.4': 'Resigned',

  'enum.roleStatus.1': 'Enabled',
  'enum.roleStatus.0': 'Disabled',

  'enum.loginLogResult.1': 'Success',
  'enum.loginLogResult.2': 'User not found',
  'enum.loginLogResult.3': 'Wrong password',
  'enum.loginLogResult.4': 'Account disabled',
  'enum.loginLogResult.5': 'Token issuance failed',
  'enum.loginLogResult.6': 'Locked out',
  'enum.loginLogResult.7': 'External sign-in not completed',

  'enum.channelType.email': 'Email (SMTP)',
  'enum.channelType.email.secretLabel': 'SMTP password',
  'enum.channelType.email.secretPlaceholder':
    'SMTP auth password, 1-512 characters',
  'enum.channelType.webhook': 'Webhook',
  'enum.channelType.webhook.secretLabel': 'HMAC signing secret',
  'enum.channelType.webhook.secretPlaceholder':
    'Outbound HMAC-SHA256 signing secret, optional, 1-512 characters',
  'enum.channelType.dingtalk': 'DingTalk bot',
  'enum.channelType.dingtalk.secretLabel': 'Bot token',
  'enum.channelType.dingtalk.secretPlaceholder':
    'The value after access_token= in the bot webhook URL',
  'enum.channelType.wecom': 'WeCom bot',
  'enum.channelType.wecom.secretLabel': 'Bot key',
  'enum.channelType.wecom.secretPlaceholder':
    'The value after key= in the bot webhook URL',
  'enum.channelType.feishu': 'Feishu bot',
  'enum.channelType.feishu.secretLabel': 'Bot token',
  'enum.channelType.feishu.secretPlaceholder':
    'The value after /hook/ in the bot webhook URL',

  'enum.severity.1': 'Info',
  'enum.severity.2': 'Warning',
  'enum.severity.3': 'Critical',
  'enum.severity.4': 'Fatal',

  'enum.templateChannel.any': 'Any channel',
  'enum.templateChannel.email': 'Email',
  'enum.templateChannel.webhook': 'Webhook',
  'enum.templateChannel.dingtalk': 'DingTalk',
  'enum.templateChannel.wecom': 'WeCom',
  'enum.templateChannel.feishu': 'Feishu',

  'enum.eventStatus.1': 'Received',
  'enum.eventStatus.2': 'Routed',
  'enum.eventStatus.3': 'Silenced',
  'enum.eventStatus.4': 'Routing failed',

  'enum.publishState.0': 'Pending',
  'enum.publishState.1': 'Published',

  'enum.dispatchStatus.1': 'Pending',
  'enum.dispatchStatus.2': 'Sending',
  'enum.dispatchStatus.3': 'Sent',
  'enum.dispatchStatus.4': 'Retrying',
  'enum.dispatchStatus.5': 'Dead letter',

  'enum.replayState.1': 'Not replayed',
  'enum.replayState.2': 'Pending replay',
  'enum.replayState.3': 'Replayed',

  'enum.eventSource.api': 'Producer API',
  'enum.eventSource.internal': 'Internal',

  'enum.enabled.true': 'Enabled',
  'enum.enabled.false': 'Disabled',

  'enum.deliveryOk.true': 'Success',
  'enum.deliveryOk.false': 'Failed',
  'enum.channelType.plugin': 'Plugin',
  'enum.channelType.plugin.secretLabel': 'Credential',
  'enum.channelType.plugin.secretPlaceholder':
    'Optional; passed to the plugin as is (see its documentation)',
  'enum.templateChannel.plugin': 'Plugin',
  'enum.loginLogResult.8': 'Two-step verification failed',
  'enum.channelType.sms': 'SMS',
  'enum.channelType.voice': 'Voice call',
  'enum.channelType.telecom.secretLabel': 'Provider secret',
  'enum.channelType.telecom.secretPlaceholder':
    'Alibaba Cloud AccessKey Secret / Tencent Cloud SecretKey',
  'enum.templateChannel.sms': 'SMS',
  'enum.templateChannel.voice': 'Voice call',
  'enum.dispatchStatus.6': 'Skipped',
  'enum.telecomProvider.aliyun': 'Alibaba Cloud',
  'enum.telecomProvider.tencent': 'Tencent Cloud',
  'enum.callResult.1': 'Answered',
  'enum.callResult.2': 'No answer',
  'enum.callResult.3': 'Busy',
  'enum.callResult.4': 'Rejected',
  'enum.callResult.5': 'Powered off or out of service',
  'enum.callResult.6': 'Number not in use',
  'enum.callResult.7': 'Other failure',
};
