/** 列挙型の文言：src/constants の各 *_META の textId と 1:1 で対応 */
export default {
  'enum.gender.male': '男性',
  'enum.gender.female': '女性',
  'enum.gender.unknown': '不明',

  'enum.userStatus.1': '利用可能',
  'enum.userStatus.2': '無効',
  'enum.userStatus.3': '一時停止',
  'enum.userStatus.4': '退職',

  'enum.roleStatus.1': '有効',
  'enum.roleStatus.0': '無効',

  'enum.loginLogResult.1': '成功',
  'enum.loginLogResult.2': 'ユーザーが見つからない',
  'enum.loginLogResult.3': 'パスワードが誤り',
  'enum.loginLogResult.4': 'アカウントが無効',
  'enum.loginLogResult.5': 'トークン発行に失敗',
  'enum.loginLogResult.6': 'ログインがロック中',
  'enum.loginLogResult.7': '外部サインインが未完了',

  'enum.channelType.email': 'メール（SMTP）',
  'enum.channelType.email.secretLabel': 'SMTP パスワード',
  'enum.channelType.email.secretPlaceholder': 'SMTP 認証パスワード、1-512 文字',
  'enum.channelType.webhook': 'Webhook',
  'enum.channelType.webhook.secretLabel': 'HMAC 署名キー',
  'enum.channelType.webhook.secretPlaceholder':
    'アウトバウンド HMAC-SHA256 署名キー、任意、1-512 文字',
  'enum.channelType.dingtalk': 'DingTalk ボット',
  'enum.channelType.dingtalk.secretLabel': 'ボットトークン',
  'enum.channelType.dingtalk.secretPlaceholder':
    'ボットの Webhook URL の access_token= 以降の値',
  'enum.channelType.wecom': 'WeCom ボット',
  'enum.channelType.wecom.secretLabel': 'ボットキー',
  'enum.channelType.wecom.secretPlaceholder':
    'ボットの Webhook URL の key= 以降の値',
  'enum.channelType.feishu': 'Feishu ボット',
  'enum.channelType.feishu.secretLabel': 'ボットトークン',
  'enum.channelType.feishu.secretPlaceholder':
    'ボットの Webhook URL の /hook/ 以降の値',

  'enum.severity.1': '情報',
  'enum.severity.2': '警告',
  'enum.severity.3': '重大',
  'enum.severity.4': '致命的',

  'enum.templateChannel.any': '任意のチャネル',
  'enum.templateChannel.email': 'メール',
  'enum.templateChannel.webhook': 'Webhook',
  'enum.templateChannel.dingtalk': 'DingTalk',
  'enum.templateChannel.wecom': 'WeCom',
  'enum.templateChannel.feishu': 'Feishu',

  'enum.eventStatus.1': '受信済み',
  'enum.eventStatus.2': 'ルーティング済み',
  'enum.eventStatus.3': 'サイレンス済み',
  'enum.eventStatus.4': 'ルーティング失敗',

  'enum.publishState.0': '公開待ち',
  'enum.publishState.1': '公開済み',

  'enum.dispatchStatus.1': '送信待ち',
  'enum.dispatchStatus.2': '送信中',
  'enum.dispatchStatus.3': '送信済み',
  'enum.dispatchStatus.4': 'リトライ中',
  'enum.dispatchStatus.5': 'デッドレター',

  'enum.replayState.1': '未リプレイ',
  'enum.replayState.2': 'リプレイ待ち',
  'enum.replayState.3': 'リプレイ済み',

  'enum.eventSource.api': 'プロデューサー接続',
  'enum.eventSource.internal': '内部生成',

  'enum.enabled.true': '有効',
  'enum.enabled.false': '無効',

  'enum.deliveryOk.true': '成功',
  'enum.deliveryOk.false': '失敗',
  'enum.channelType.plugin': 'プラグイン',
  'enum.channelType.plugin.secretLabel': 'クレデンシャル',
  'enum.channelType.plugin.secretPlaceholder':
    '任意。そのままプラグインに渡されます（意味はプラグインの説明を参照）',
  'enum.templateChannel.plugin': 'プラグイン',
  'enum.loginLogResult.8': '二段階認証に失敗',
  'enum.channelType.sms': 'SMS',
  'enum.channelType.voice': '音声通話',
  'enum.channelType.telecom.secretLabel': 'プロバイダーシークレット',
  'enum.channelType.telecom.secretPlaceholder':
    'Alibaba Cloud AccessKey Secret / Tencent Cloud SecretKey',
  'enum.templateChannel.sms': 'SMS',
  'enum.templateChannel.voice': '音声通話',
  'enum.dispatchStatus.6': 'スキップ済み',
  'enum.telecomProvider.aliyun': 'Alibaba Cloud',
  'enum.telecomProvider.tencent': 'Tencent Cloud',
  'enum.callResult.1': '応答あり',
  'enum.callResult.2': '無応答',
  'enum.callResult.3': '話し中',
  'enum.callResult.4': '拒否',
  'enum.callResult.5': '電源オフまたは圏外',
  'enum.callResult.6': '空番',
  'enum.callResult.7': 'その他の失敗',
};
