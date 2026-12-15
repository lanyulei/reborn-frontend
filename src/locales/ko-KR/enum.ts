/** 열거형 문구: src/constants의 각 *_META의 textId와 1:1 대응 */
export default {
  'enum.gender.male': '남성',
  'enum.gender.female': '여성',
  'enum.gender.unknown': '알 수 없음',

  'enum.userStatus.1': '사용 가능',
  'enum.userStatus.2': '비활성화',
  'enum.userStatus.3': '일시 중지',
  'enum.userStatus.4': '퇴직',

  'enum.roleStatus.1': '활성화',
  'enum.roleStatus.0': '비활성화',

  'enum.loginLogResult.1': '성공',
  'enum.loginLogResult.2': '사용자 없음',
  'enum.loginLogResult.3': '비밀번호 오류',
  'enum.loginLogResult.4': '계정 비활성화',
  'enum.loginLogResult.5': '토큰 발급 실패',
  'enum.loginLogResult.6': '로그인 잠김',
  'enum.loginLogResult.7': '외부 로그인 미완료',

  'enum.channelType.email': '이메일(SMTP)',
  'enum.channelType.email.secretLabel': 'SMTP 비밀번호',
  'enum.channelType.email.secretPlaceholder': 'SMTP 인증 비밀번호, 1-512자',
  'enum.channelType.webhook': 'Webhook',
  'enum.channelType.webhook.secretLabel': 'HMAC 서명 키',
  'enum.channelType.webhook.secretPlaceholder':
    '아웃바운드 HMAC-SHA256 서명 키, 선택 사항, 1-512자',
  'enum.channelType.dingtalk': 'DingTalk 봇',
  'enum.channelType.dingtalk.secretLabel': '봇 토큰',
  'enum.channelType.dingtalk.secretPlaceholder':
    '봇 Webhook 주소에서 access_token= 뒤의 값',
  'enum.channelType.wecom': 'WeCom 봇',
  'enum.channelType.wecom.secretLabel': '봇 키',
  'enum.channelType.wecom.secretPlaceholder':
    '봇 Webhook 주소에서 key= 뒤의 값',
  'enum.channelType.feishu': 'Feishu 봇',
  'enum.channelType.feishu.secretLabel': '봇 토큰',
  'enum.channelType.feishu.secretPlaceholder':
    '봇 Webhook 주소에서 /hook/ 뒤의 값',

  'enum.severity.1': '정보',
  'enum.severity.2': '경고',
  'enum.severity.3': '심각',
  'enum.severity.4': '치명적',

  'enum.templateChannel.any': '아무 채널',
  'enum.templateChannel.email': '이메일',
  'enum.templateChannel.webhook': 'Webhook',
  'enum.templateChannel.dingtalk': 'DingTalk',
  'enum.templateChannel.wecom': 'WeCom',
  'enum.templateChannel.feishu': 'Feishu',

  'enum.eventStatus.1': '수신됨',
  'enum.eventStatus.2': '라우팅됨',
  'enum.eventStatus.3': '사일런스됨',
  'enum.eventStatus.4': '라우팅 실패',

  'enum.publishState.0': '게시 대기',
  'enum.publishState.1': '게시됨',

  'enum.dispatchStatus.1': '발송 대기',
  'enum.dispatchStatus.2': '발송 중',
  'enum.dispatchStatus.3': '발송됨',
  'enum.dispatchStatus.4': '재시도 중',
  'enum.dispatchStatus.5': '데드레터',

  'enum.replayState.1': '재생 전',
  'enum.replayState.2': '재생 대기',
  'enum.replayState.3': '재생됨',

  'enum.eventSource.api': '프로듀서 연동',
  'enum.eventSource.internal': '내부 생성',

  'enum.enabled.true': '활성화',
  'enum.enabled.false': '비활성화',

  'enum.deliveryOk.true': '성공',
  'enum.deliveryOk.false': '실패',
  'enum.channelType.plugin': '플러그인',
  'enum.channelType.plugin.secretLabel': '자격 증명',
  'enum.channelType.plugin.secretPlaceholder':
    '선택 사항. 그대로 플러그인에 전달됩니다(의미는 플러그인 설명 참고)',
  'enum.templateChannel.plugin': '플러그인',
  'enum.loginLogResult.8': '이중 인증 실패',
  'enum.channelType.sms': 'SMS',
  'enum.channelType.voice': '음성 전화',
  'enum.channelType.telecom.secretLabel': '공급자 비밀 키',
  'enum.channelType.telecom.secretPlaceholder':
    'Alibaba Cloud AccessKey Secret / Tencent Cloud SecretKey',
  'enum.templateChannel.sms': 'SMS',
  'enum.templateChannel.voice': '음성 전화',
  'enum.dispatchStatus.6': '건너뜀',
  'enum.telecomProvider.aliyun': 'Alibaba Cloud',
  'enum.telecomProvider.tencent': 'Tencent Cloud',
  'enum.callResult.1': '응답함',
  'enum.callResult.2': '무응답',
  'enum.callResult.3': '통화 중',
  'enum.callResult.4': '거절',
  'enum.callResult.5': '꺼짐 또는 서비스권 밖',
  'enum.callResult.6': '없는 번호',
  'enum.callResult.7': '기타 실패',
};
