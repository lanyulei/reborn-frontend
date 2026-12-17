/** 알림 관리 모듈 페이지 문구(채널 / 라우팅 / 무음 / 템플릿 / 구독 / 소스 / 배달 추적) */
export default {
  // 페이지 공통
  'pages.notify.common.channelOption': '{name} ({type})',
  'pages.notify.common.biz': '비즈니스',
  'pages.notify.common.biz.tooltip':
    '비즈니스(테넌트) 식별자. 라우팅/쿼터/템플릿 해석이 비즈니스별로 분리됩니다. 비워 두면 default',
  'pages.notify.common.biz.tooltip.restricted':
    '역할에 부여된 알림 비즈니스 범위 내에서만 생성할 수 있습니다',
  'pages.notify.common.biz.tooltip.readonly':
    '비즈니스(테넌트) 식별자. 생성 후 변경할 수 없습니다',
  'pages.notify.common.biz.placeholder': '비워 두면 default',
  'pages.notify.common.biz.filterPlaceholder': '비즈니스 식별자(정확히 일치)',
  'pages.notify.common.bizIdRule': '1-64자의 소문자/숫자/밑줄/하이픈',
  'pages.notify.common.name': '이름',
  'pages.notify.common.name.placeholder': '선택, 최대 64자, 목록에 표시됨',
  'pages.notify.common.description': '설명',
  'pages.notify.common.keyword.placeholder': '이름 / 이벤트 패턴',
  'pages.notify.common.eventPattern': '이벤트 패턴',
  'pages.notify.common.eventPattern.rule':
    '정확히 일치 / 접두사 와일드카드(monitor.alert.*) / 전체 일치(*)',
  'pages.notify.common.channel': '채널',
  'pages.notify.common.deliveryChannel': '배달 채널',
  'pages.notify.common.eventId': '이벤트 ID',
  'pages.notify.common.eventId.placeholder': '이벤트로 드릴다운(정확히 일치)',
  'pages.notify.common.dispatchId': '작업 ID',
  'pages.notify.common.dispatchId.placeholder':
    '작업으로 드릴다운(정확히 일치)',
  'pages.notify.common.recipient': '수신 대상',
  'pages.notify.common.attempts': '시도 횟수',
  'pages.notify.common.failReason': '실패 사유',
  'pages.notify.common.viewDispatch': '작업 보기',
  'pages.notify.common.viewDeliveryLog': '내역 보기',
  'pages.notify.common.unlimited': '무제한',
  'pages.notify.common.zeroUnlimited': '0 = 무제한',
  'pages.notify.common.noDuplicate': '항목은 중복될 수 없습니다',
  'pages.notify.common.recipientLength': '수신자당 1-255자',

  // 알림 채널
  'pages.notify.channel.create.title': '채널 생성',
  'pages.notify.channel.edit.title': '채널 편집: {name}',
  'pages.notify.channel.column.name': '채널 이름',
  'pages.notify.channel.column.type': '유형',
  'pages.notify.channel.column.config': '설정 요약',
  'pages.notify.channel.config.atMobiles': '@ {count}개 전화번호',
  'pages.notify.channel.action.test': '테스트',
  'pages.notify.channel.delete.title': '채널 삭제',
  'pages.notify.channel.delete.description':
    '라우트에서 참조 중인 채널은 먼저 라우트에서 해제해야 합니다. 삭제해도 이름을 다시 사용할 수 있고 배달 기록에는 영향이 없습니다. 삭제하시겠습니까?',
  'pages.notify.channel.form.name.placeholder':
    '1-128자, 같은 비즈니스 내 고유',
  'pages.notify.channel.form.type': '채널 유형',
  'pages.notify.channel.form.type.tooltip':
    '설정 구조와 발신 어댑터가 결정됩니다. 생성 후 변경할 수 없습니다',
  'pages.notify.channel.form.type.readonlyTooltip':
    '생성 후 변경할 수 없습니다. 유형을 바꾸려면 새 채널을 만드세요',
  'pages.notify.channel.form.host': 'SMTP 서버',
  'pages.notify.channel.form.host.placeholder': '예: smtp.example.com',
  'pages.notify.channel.form.port': '포트',
  'pages.notify.channel.form.username': '인증 사용자 이름',
  'pages.notify.channel.form.fromAddr': '발신자 주소',
  'pages.notify.channel.form.url': '대상 주소',
  'pages.notify.channel.form.url.https': 'https://로 시작해야 합니다',
  'pages.notify.channel.form.headers': '추가 요청 헤더',
  'pages.notify.channel.form.headers.tooltip':
    '아웃바운드 요청에 실어 보내는 사용자 지정 헤더, 최대 16쌍. Authorization, Cookie, X-API-Key 같은 자격 증명류 헤더는 여기에 입력할 수 없습니다. 발신자 검증은 아래 HMAC 서명 비밀 키를 사용하세요',
  'pages.notify.channel.form.headers.add': '헤더 추가',
  'pages.notify.channel.form.headers.key': '이름',
  'pages.notify.channel.form.headers.key.sensitive':
    '자격 증명류 헤더는 여기에 입력할 수 없습니다. HMAC 서명 비밀 키를 사용하세요',
  'pages.notify.channel.form.headers.value': '값',
  'pages.notify.channel.form.headers.value.editPlaceholder':
    '비워 두면 기존 값을 유지합니다. 대상 주소의 호스트를 바꿨다면 다시 입력해야 합니다',
  'pages.notify.channel.form.timeout': '아웃바운드 시간 초과(초)',
  'pages.notify.channel.form.timeout.tooltip': '1-10초, 백엔드 기본값 5',
  'pages.notify.channel.form.timeout.required':
    '아웃바운드 시간 초과를 입력하세요(1-10초)',
  'pages.notify.channel.form.atMobiles': '@ 언급 전화번호',
  'pages.notify.channel.form.atMobiles.tooltip': '선택, 최대 20개, 각 5-32자',
  'pages.notify.channel.form.atMobiles.placeholder':
    '전화번호를 입력한 후 Enter, 여러 개 가능',
  'pages.notify.channel.form.atMobiles.max': '최대 20개',
  'pages.notify.channel.form.atMobiles.length': '전화번호당 5-32자',
  'pages.notify.channel.form.secret.editPlaceholder':
    '비워 두면 기존 자격 증명을 유지합니다. 입력하면 교체됩니다',
  'pages.notify.channel.form.secret.emailEditTooltip':
    'SMTP 서버나 포트를 변경하거나 STARTTLS를 끄면 비밀번호를 다시 입력해야 합니다',
  'pages.notify.channel.form.signSecret': '서명 비밀 키',
  'pages.notify.channel.form.signSecret.tooltip':
    '봇 보안 설정의 딩딩 ‘서명(加签)’ / 페이슈 ‘서명 검증’ 비밀 키. 봇에서 켠 경우에만 필요하며 쓰기 전용입니다',
  'pages.notify.channel.form.signSecret.editPlaceholder':
    '비워 두면 기존 비밀 키를 유지합니다. 입력하면 교체됩니다',
  'pages.notify.channel.form.signSecret.placeholder': '선택, 1-512자',
  'pages.notify.channel.form.clearSignSecret': '서명 비밀 키 삭제',
  'pages.notify.channel.form.clearSignSecret.tooltip':
    '켠 상태로 저장하면 서명이 비활성화됩니다(위 입력은 무시됨)',
  'pages.notify.channel.form.qps': '속도 제한 QPS',
  'pages.notify.channel.form.burst': '버스트 상한',
  'pages.notify.channel.form.cardUrl': '카드 링크',
  'pages.notify.channel.form.cardUrl.tooltip':
    '템플릿 형식이 카드일 때 적용되며 https여야 합니다. 비워 두면 딩딩/위챗 워크는 Markdown으로 대체되고 페이슈 카드에는 버튼이 없습니다',
  'pages.notify.channel.form.cardUrl.rule': 'https://로 시작해야 합니다',
  'pages.notify.channel.form.cardButton': '카드 버튼 텍스트',
  'pages.notify.channel.form.cardButton.placeholder': '기본값 ‘자세히 보기’',
  'pages.notify.channel.form.cardButton.needUrl': '먼저 카드 링크를 입력하세요',
  'pages.notify.channel.form.perMinute': '분당 할당량',
  'pages.notify.channel.form.perMinute.tooltip':
    'QPS가 0일 때 적용됩니다. 둘 다 0이면 채널 유형의 기본값을 따릅니다(딩딩/위챗 워크 20건/분, 페이슈 100건/분)',
  'pages.notify.channel.form.perMinute.placeholder': '0 = 유형 기본값',
  'pages.notify.channel.test.title': '테스트 이벤트 발송: {name}',
  'pages.notify.channel.test.defaultTitle': '알림 채널 연결 테스트',
  'pages.notify.channel.test.submit': '발송',
  'pages.notify.channel.test.created': '테스트 이벤트가 생성되었습니다',
  'pages.notify.channel.test.eventType': '이벤트 유형',
  'pages.notify.channel.test.eventType.tooltip':
    '이 유형을 포괄하는 event_pattern 라우트가 있고 그 채널 집합에 이 인스턴스가 포함될 때만 실제로 배달됩니다',
  'pages.notify.channel.test.eventType.rule':
    '소문자 또는 숫자로 시작하는 점 구분 문자열, 최대 128자',
  'pages.notify.channel.test.eventTitle': '이벤트 제목',
  'pages.notify.channel.test.recipients': '수신자 지정',
  'pages.notify.channel.test.recipients.tooltip':
    '비워 두면 라우트가 수신자 정책에 따라 해석합니다(운영 이벤트와 동일한 경로). 입력할 수 있는 것은 본인(사용자 ID, 프로필의 이메일로 발송)과 이 채널에 연결된 라우트의 고정 수신자뿐입니다. 봇과 플러그인 채널은 $bot(채널 자체의 기본 대상)도 입력할 수 있습니다. 그 외 이메일이나 그룹 식별자는 거부됩니다',
  'pages.notify.channel.test.recipients.placeholder':
    '비워 두면 라우트가 해석. 본인 또는 라우트의 고정 수신자를 입력한 후 Enter',
  'pages.notify.channel.test.recipients.self': '본인({name})',
  'pages.notify.channel.test.recipients.bot': '채널 자체의 기본 대상($bot)',
  'pages.notify.channel.test.recipients.rejected':
    '테스트 이벤트가 발송되지 않았습니다. ‘수신자 지정’을 확인하세요. 입력할 수 있는 것은 본인의 사용자 ID와 이 채널에 연결된 라우트의 고정 수신자뿐이며, 봇과 플러그인 채널은 $bot도 입력할 수 있습니다',
  'pages.notify.channel.test.hint':
    '테스트 이벤트는 실제로 수신자에게 발송됩니다. 같은 채널은 {seconds}초에 한 번만 테스트할 수 있습니다.',
  'pages.notify.channel.test.recipients.max': '최대 20개',
  'pages.notify.channel.test.payload': '추가 페이로드(JSON)',
  'pages.notify.channel.test.payload.tooltip':
    '선택, 이벤트 payload의 test 컨텍스트로 병합됩니다',
  'pages.notify.channel.test.payload.object': 'JSON 객체여야 합니다',
  'pages.notify.channel.test.payload.invalid': 'JSON 형식이 올바르지 않습니다',
  'pages.notify.channel.test.result.desc':
    '이벤트가 비동기 배달 경로에 들어갔습니다(라우팅 → 템플릿 → 발신). ‘배달 추적’에서 이벤트 ID로 발신 작업과 배달 내역을 확인할 수 있습니다:',

  // 알림 라우팅
  'pages.notify.route.create.title': '라우트 생성',
  'pages.notify.route.edit.title': '라우트 편집: {name}',
  'pages.notify.route.column.severityMin': '최소 심각도',
  'pages.notify.route.column.priority': '우선순위',
  'pages.notify.route.column.recipient': '수신자 정책',
  'pages.notify.route.recipient.fixed': '고정 {count}',
  'pages.notify.route.recipient.subscription': '구독자',
  'pages.notify.route.delete.title': '라우트 삭제',
  'pages.notify.route.delete.description':
    '삭제해도 진행 중인 발신 작업은 정상적으로 완료됩니다. 삭제하시겠습니까?',
  'pages.notify.route.form.severityMin.tooltip':
    '심각도가 하한 이상인 이벤트만 일치합니다. 기본값 1(정보)',
  'pages.notify.route.form.severityMin.placeholder': '기본값 1(정보)',
  'pages.notify.route.form.priority.tooltip':
    '1-9, 1이 최고. 여러 라우트가 일치하면 가장 높은 우선순위가 적용됩니다. 기본값 5',
  'pages.notify.route.form.priority.placeholder': '기본값 5',
  'pages.notify.route.form.tags': '태그 일치',
  'pages.notify.route.form.tags.tooltip':
    'payload 태그가 모두 일치할 때만 매칭(AND), 최대 16쌍. 입력하지 않으면 조건 없음',
  'pages.notify.route.form.tags.add': '태그 조건 추가',
  'pages.notify.route.form.tags.key': '키',
  'pages.notify.route.form.tags.value': '값',
  'pages.notify.route.form.channels': '대상 채널',
  'pages.notify.route.form.channels.tooltip':
    '일치할 때 전개되는 채널 인스턴스 집합(라우트와 같은 비즈니스여야 함). 활성화된 채널마다 발신 작업이 병렬로 생성됩니다',
  'pages.notify.route.form.channels.placeholder': '채널 선택, 1-50개',
  'pages.notify.route.form.channels.max': '최대 50개',
  'pages.notify.route.form.recipientFixed': '고정 수신자',
  'pages.notify.route.form.recipientFixed.tooltip':
    '이메일 채널의 수신 주소입니다. 선택한 채널에 이메일이 포함되면 고정 수신자를 입력하거나 ‘구독자 추가’를 켜야 합니다. SMS/음성 채널은 전화번호를 입력합니다(+와 국가 번호 가능, 없으면 채널의 기본 국가 번호가 보충됩니다). 전화번호가 아닌 항목은 이 두 유형의 채널에서 발송되지 않습니다. Webhook은 채널 자체 주소로, 딩딩/위챗 워크/페이슈 봇은 채널에 연결된 그룹으로 보내므로 여기를 보지 않습니다. 플러그인 채널은 여기의 각 항목마다 한 번씩 발송합니다(비워 두면 채널의 기본 대상으로 발송)',
  'pages.notify.route.form.recipientFixed.placeholder.email':
    '이메일 채널에는 수신 주소가 필요합니다. 입력한 후 Enter, 최대 100개',
  'pages.notify.route.form.recipientFixed.placeholder':
    '선택: 입력한 후 Enter, 최대 100개',
  'pages.notify.route.form.recipientFixed.required':
    '이메일 채널 포함: 고정 수신자를 설정하거나 ‘구독자 추가’를 켜세요',
  'pages.notify.route.form.recipientFixed.max': '최대 100개',
  'pages.notify.route.form.recipientSubscription': '구독자 추가',
  'pages.notify.route.form.recipientSubscription.tooltip':
    '이런 종류의 이벤트를 ‘이메일’로 구독한 사용자를 이메일 채널의 수신자에 추가하고 고정 수신자와 중복을 제거합니다. 이메일 채널에만 작동합니다',
  'pages.notify.route.form.aggregateWindow': '집계 윈도우(초)',
  'pages.notify.route.form.aggregateWindow.tooltip':
    '0 = 집계 안 함(기본값). 0보다 크면 30-300이어야 하며, 그룹 키가 있는 이벤트는 마이크로 배치됩니다',
  'pages.notify.route.form.aggregateWindow.placeholder': '기본값 0',
  'pages.notify.route.form.aggregateWindow.rule': '0 또는 30-300',
  'pages.notify.route.form.suppressThreshold': '집계 억제 임계값',
  'pages.notify.route.form.suppressThreshold.tooltip':
    '그룹 수가 이 값을 초과하면 요약 모드로 전환됩니다. 기본값 500',
  'pages.notify.route.form.suppressThreshold.placeholder': '기본값 500',
  'pages.notify.route.form.suppressDuration': '억제 시간(분)',
  'pages.notify.route.form.suppressDuration.tooltip':
    '임계값 초과 후 같은 그룹 키의 무음 윈도우. 기본값 30',
  'pages.notify.route.form.suppressDuration.placeholder': '기본값 30',

  // 알림 무음
  'pages.notify.silence.create.title': '무음 규칙 생성',
  'pages.notify.silence.edit.title': '무음 규칙 편집: {name}',
  'pages.notify.silence.column.severityMax': '최대 심각도',
  'pages.notify.silence.column.timeWindow': '적용 시간',
  'pages.notify.silence.window.summary': '{start}-{end} ({tz})',
  'pages.notify.silence.window.always': '항상',
  'pages.notify.silence.delete.title': '무음 규칙 삭제',
  'pages.notify.silence.delete.description':
    '삭제하면 이 규칙은 더 이상 매칭에 참여하지 않습니다. 삭제하시겠습니까?',
  'pages.notify.silence.form.severityMax.tooltip':
    '이 수준 이하의 이벤트만 무음 처리할 수 있습니다. 기본값 2(경고)',
  'pages.notify.silence.form.severityMax.placeholder': '기본값 2(경고)',
  'pages.notify.silence.form.windowEnabled': '적용 시간 제한',
  'pages.notify.silence.form.windowEnabled.tooltip':
    '끄면 항상 무음 처리됩니다. 저장할 때 끄면 적용 시간이 지워집니다',
  'pages.notify.silence.form.windowStart': '시작 시각',
  'pages.notify.silence.form.windowStart.tooltip':
    '24시간제 HH:MM, 자정을 넘을 수 있습니다(예: 22:00→08:00는 야간 커버)',
  'pages.notify.silence.form.windowEnd': '종료 시각',
  'pages.notify.silence.form.windowEnd.sameAsStart':
    '종료는 시작과 같을 수 없습니다',
  'pages.notify.silence.form.tz': '시간대',
  'pages.notify.silence.form.tz.tooltip': 'IANA 시간대 이름, 기본값 UTC',
  'pages.notify.silence.form.tz.rule': 'IANA 시간대 이름(예: Asia/Shanghai)',

  // 알림 템플릿
  'pages.notify.template.create.title': '템플릿 생성',
  'pages.notify.template.edit.title': '템플릿 편집: {name}',
  'pages.notify.template.search.placeholder': '이벤트 유형 / 채널 / 제목',
  'pages.notify.template.column.eventType': '이벤트 유형',
  'pages.notify.template.column.channelType': '채널 유형',
  'pages.notify.template.column.subject': '제목 템플릿',
  'pages.notify.template.column.format': '출력 형식',
  'pages.notify.template.form.format.tooltip':
    '이메일은 HTML만 적용됩니다(나머지는 일반 텍스트로 발송). 그룹 봇: 카드 → 카드 메시지, Markdown/HTML → Markdown, 텍스트 → 텍스트. Webhook은 그대로 전달됩니다',
  'pages.notify.template.column.version': '버전',
  'pages.notify.template.delete.title': '템플릿 삭제',
  'pages.notify.template.delete.description':
    '삭제해도 3축 조합은 다시 사용할 수 있고 배달 기록에는 영향이 없습니다. 삭제하시겠습니까?',
  'pages.notify.template.form.eventType.tooltip':
    "정확히 일치 또는 '*' 와일드카드. '*' 외의 값은 소문자 또는 숫자로 시작하는 점 구분 문자열입니다",
  'pages.notify.template.form.eventType.placeholder':
    'monitor.alert.firing 또는 *',
  'pages.notify.template.form.eventType.rule':
    "'*' 또는 소문자/숫자로 시작하는 점 구분 문자열, 최대 128자",
  'pages.notify.template.form.channelType.tooltip':
    "3축 재정의의 채널 축. '*' 와일드카드 가능",
  'pages.notify.template.form.subject.tooltip':
    '이메일 제목/봇 타이틀, Go template 문법',
  'pages.notify.template.form.subject.placeholder': '경보: {title}',
  'pages.notify.template.form.body': '본문 템플릿',
  'pages.notify.template.form.body.tooltip.title': 'Go template 문법',
  'pages.notify.template.form.body.tooltip.content':
    '사용 가능한 변수: Title / Payload / Severity / Count / Samples / BizID / EventTime',
  'pages.notify.template.form.body.placeholder':
    '이벤트: {title}\n비즈니스: {biz}',

  // 구독 관리
  'pages.notify.subscription.create.title': '구독 생성',
  'pages.notify.subscription.edit.title': '구독 편집: {name}',
  'pages.notify.subscription.column.userId': '구독자',
  'pages.notify.subscription.column.userId.tooltip':
    '사용자 ID(본인 또는 관리자 대리)',
  'pages.notify.subscription.column.userId.placeholder':
    '사용자 ID(기본은 본인 조회)',
  'pages.notify.subscription.column.channelPrefs': '채널 설정',
  'pages.notify.subscription.prefWithTarget': '{channel}: {target}',
  'pages.notify.subscription.delete.title': '구독 삭제',
  'pages.notify.subscription.delete.description':
    '삭제해도 같은 키로 다시 만들 수 있습니다. 삭제하시겠습니까?',
  'pages.notify.subscription.form.userId.tooltip':
    '비워 두면 본인. 다른 사람 지정은 관리자 권한 필요(대리)',
  'pages.notify.subscription.form.userId.placeholder': '비워 두면 본인',
  'pages.notify.subscription.form.userId.rule':
    '사용자 ID는 UUID 형식이어야 합니다',
  'pages.notify.subscription.form.biz.tooltip':
    '구독은 비즈니스별로 격리 매칭됩니다. 비워 두면 default',
  'pages.notify.subscription.form.eventPattern.tooltip':
    '정확히 일치 / 접두사 와일드카드(monitor.alert.*) / 전체 일치(*), 라우트와 동일한 형식',
  'pages.notify.subscription.form.prefs.title': '채널 설정(최소 1개)',
  'pages.notify.subscription.form.email.tooltip':
    '구독하면 프로필의 이메일 주소로 발송됩니다',
  'pages.notify.subscription.form.pref.none': '구독 안 함',
  'pages.notify.subscription.form.pref.subscribed': '구독',
  'pages.notify.subscription.form.pref.subscribedDefault': '구독(기본 연결)',
  'pages.notify.subscription.form.pref.target': '지정 대상 그룹',
  'pages.notify.subscription.form.target.label': '{channel} 대상 그룹',
  'pages.notify.subscription.form.target.tooltip':
    '$로 시작하는 그룹 식별자(예: $group:ops). 딩딩/위챗 워크/페이슈 봇 채널은 항상 채널에 연결된 그룹으로 보내며, 여기의 구독과 대상 그룹은 메시지가 어느 그룹으로 가는지 바꾸지 않습니다',
  'pages.notify.subscription.form.target.placeholder':
    '‘지정 대상 그룹’을 선택한 후 입력하세요',
  'pages.notify.subscription.msg.atLeastOne':
    '최소한 하나의 채널에 구독 설정을 구성하세요',

  // 이벤트 소스
  'pages.notify.producer.create.title': '소스 생성',
  'pages.notify.producer.edit.title': '소스 편집: {name}',
  'pages.notify.producer.column.name': '이름',
  'pages.notify.producer.column.id': '소스 ID',
  'pages.notify.producer.column.id.tooltip':
    '외부 푸시 시 Authorization 헤더에 들어갑니다: HMAC <소스 ID>:<서명>:<타임스탬프>. 비밀 키가 아니므로 여기서 언제든 복사할 수 있습니다',
  'pages.notify.producer.column.whitelist': '이벤트 화이트리스트',
  'pages.notify.producer.column.limit': '유입 제한',
  'pages.notify.producer.column.limit.tooltip':
    '초당/일당(UTC) 유입 이벤트 상한, 초과 시 429',
  'pages.notify.producer.column.expireTime': '만료 시간',
  'pages.notify.producer.neverExpire': '만료 없음',
  'pages.notify.producer.limit.perSecond': '{n}/초',
  'pages.notify.producer.limit.perDay': '{n}/일',
  'pages.notify.producer.limit.summary': '{qps} · {daily}',
  'pages.notify.producer.rotate.title': '토큰 로테이션',
  'pages.notify.producer.rotate.description':
    '이전 토큰은 즉시 무효화되고(10초 이내 적용) 새 토큰은 한 번만 표시됩니다. 로테이션하시겠습니까?',
  'pages.notify.producer.rotate.success': '로테이션했습니다',
  'pages.notify.producer.delete.title': '소스 삭제',
  'pages.notify.producer.delete.description':
    '삭제하면 토큰도 함께 무효화됩니다(이름은 재사용 가능). 삭제하시겠습니까?',
  'pages.notify.producer.form.name.tooltip':
    '같은 비즈니스 내 삭제되지 않은 행에서 고유',
  'pages.notify.producer.form.name.placeholder': '1-64자',
  'pages.notify.producer.form.whitelist': '이벤트 유형 화이트리스트',
  'pages.notify.producer.form.whitelist.tooltip':
    '비워 두면 이벤트 유형을 제한하지 않습니다(토큰 범위는 여전히 비즈니스로 한정). 항목은 이벤트 패턴입니다',
  'pages.notify.producer.form.whitelist.placeholder':
    'monitor.alert.*(Enter로 확정, 최대 32개)',
  'pages.notify.producer.form.whitelist.max': '최대 32개',
  'pages.notify.producer.form.qpsLimit': '초당 유입 상한',
  'pages.notify.producer.form.qpsLimit.tooltip':
    '파이프라인 유입에서 소스별로 집계되며 초과 시 429. 0 = 무제한',
  'pages.notify.producer.form.dailyLimit': '일일 유입 상한',
  'pages.notify.producer.form.dailyLimit.tooltip':
    'UTC 기준 일 단위로 집계. 0 = 무제한',
  'pages.notify.producer.form.expireTime.tooltip':
    '비워 두면 만료 없음. 저장할 때 비워 두면 만료 시간이 지워집니다',
  'pages.notify.producer.form.expireTime.past':
    '만료 시간은 현재보다 이후여야 합니다',
  'pages.notify.producer.token.title': '접속 토큰: {name}',
  'pages.notify.producer.token.ok': '저장했습니다',
  'pages.notify.producer.token.warning':
    '토큰은 이번 한 번만 표시됩니다. 저장은 해시뿐이며 어떤 API로도 다시 가져올 수 없습니다. 잃어버리면 로테이션으로 재발급할 수밖에 없습니다. 지금 바로 안전하게 보관하세요.',
  'pages.notify.producer.token.id': '소스 ID: {id}',
  'pages.notify.producer.token.hint':
    '데이터 플레인 접근: Authorization: HMAC {id}:{sig}:{ts}(±5분 재생 방지)',

  // 알림 이벤트
  'pages.notify.event.column.eventType': '이벤트 유형',
  'pages.notify.event.column.eventType.placeholder': '이벤트 유형(정확히 일치)',
  'pages.notify.event.column.title': '제목',
  'pages.notify.event.column.severity': '심각도',
  'pages.notify.event.column.status': '라우팅 상태',
  'pages.notify.event.column.publishState': '발행 상태',
  'pages.notify.event.column.source': '소스',
  'pages.notify.event.column.publishAttempts': '발행 시도',
  'pages.notify.event.column.createTime': '등록 시간',
  'pages.notify.event.detail.nextPublishTime': '다음 발행 시간',
  'pages.notify.event.detail.dedupKey': '중복 제거 키',
  'pages.notify.event.detail.groupKey': '집계 그룹 키',
  'pages.notify.event.detail.recipients': '명시적 수신자',
  'pages.notify.event.detail.recipients.empty':
    '—(라우트 수신자 정책으로 해석)',
  'pages.notify.event.detail.payload': '페이로드',
  'pages.notify.event.detail.payload.empty': '—(페이로드 없음)',
  'pages.notify.event.replay.action': '재발송',
  'pages.notify.event.replay.title': '이벤트 재발송',
  'pages.notify.event.replay.description':
    '이 이벤트의 내용으로 새 이벤트를 만들어 라우팅, 템플릿, 발신을 다시 진행합니다. 일치하는 채널에 알림이 한 번 더 도착합니다. 같은 이벤트는 {seconds}초에 한 번만 재발송할 수 있습니다. 재발송하시겠습니까?',
  'pages.notify.event.replay.success':
    '재발송했습니다. 새 이벤트는 목록 상단에 있습니다',

  // 백엔드 오류 코드
  'pages.notify.error.NOTIFY_TEST_TOO_FREQUENT':
    '작업이 너무 잦습니다. 같은 채널 테스트와 같은 이벤트 재발송은 10초에 한 번만 가능합니다. 잠시 후 다시 시도하세요',

  // 발신 작업
  'pages.notify.dispatch.column.channel.placeholder': '대상 채널',
  'pages.notify.dispatch.column.nextRetry': '다음 재시도',
  'pages.notify.dispatch.column.lastError': '최근 실패 사유',
  'pages.notify.dispatch.column.createTime': '생성 시간',
  'pages.notify.dispatch.detail.pending': '—(발신 시 렌더링)',
  'pages.notify.dispatch.detail.sendKey': '멱등성 키',
  'pages.notify.dispatch.detail.template': '렌더링 템플릿',
  'pages.notify.dispatch.detail.template.default': '내장 기본 템플릿',
  'pages.notify.dispatch.detail.agg': '집계 요약',
  'pages.notify.dispatch.detail.agg.count': '이벤트 {count}건',
  'pages.notify.dispatch.detail.agg.digest':
    '요약 모드(임계값 초과, 내역 없음)',
  'pages.notify.dispatch.detail.agg.samples': '샘플 {count}건',
  'pages.notify.dispatch.detail.agg.single': '—(단일 이벤트)',
  'pages.notify.dispatch.detail.subject': '렌더링된 제목',
  'pages.notify.dispatch.detail.body': '렌더링된 본문',
  'pages.notify.dispatch.detail.raw': '원본 스냅샷',
  'pages.notify.dispatch.detail.raw.empty': '—(스냅샷 없음)',

  // 데드레터 큐
  'pages.notify.dlq.column.replayState': '재처리 상태',
  'pages.notify.dlq.column.createTime': '이동 시간',
  'pages.notify.dlq.replay.action': '재처리 표시',
  'pages.notify.dlq.replay.description':
    '데드레터 워커가 발신 작업을 다시 생성합니다. 표시하시겠습니까?',
  'pages.notify.dlq.replay.success': '재처리 대기로 표시했습니다',

  // 배달 내역
  'pages.notify.deliveryLog.column.ok': '결과',
  'pages.notify.deliveryLog.column.attempt': '시도 횟수',
  'pages.notify.deliveryLog.column.latency': '소요 시간',
  'pages.notify.deliveryLog.latency.ms': '{ms} ms',
  'pages.notify.deliveryLog.column.providerMsgId': '공급자 메시지 ID',
  'pages.notify.deliveryLog.column.createTime': '등록 시간',
  'pages.notify.channel.form.plugin': '플러그인',
  'pages.notify.channel.form.plugin.tooltip':
    '‘플러그인 관리’의 알림 채널 그룹에 등록된 플러그인이 발송합니다. 생성 후 변경할 수 없습니다.',
  'pages.notify.channel.form.plugin.disabled': '(비활성화됨)',
  'pages.notify.channel.form.pluginConfig': '플러그인 설정',
  'pages.notify.channel.form.pluginConfig.tooltip':
    'JSON 객체. 구조는 해당 채널 플러그인이 정의합니다(플러그인 설명 참조). 자격 증명을 여기에 입력하지 마세요. 자격 증명은 아래에 입력합니다.',
  'pages.notify.channel.form.pluginConfig.rule':
    'JSON 객체(중괄호로 묶인 키-값 쌍)여야 하며 배열이나 다른 타입은 불가능합니다',
  'pages.notify.channel.form.pluginConfig.tooLarge':
    '설정은 64KB를 넘을 수 없습니다',
  'pages.notify.channel.telecom.provider': '공급자',
  'pages.notify.channel.telecom.provider.tooltip':
    'SMS/음성 통화는 클라우드 공급자가 발송합니다. 생성 후 변경할 수 없으며, 공급자를 바꾸려면 새 채널을 만들어야 합니다',
  'pages.notify.channel.telecom.accessKeyId.editTooltip':
    '변경하면 공급자 비밀 키도 함께 다시 입력해야 합니다',
  'pages.notify.channel.telecom.secret.rekey':
    '액세스 키 ID를 변경했습니다. 해당하는 공급자 비밀 키도 입력하세요',
  'pages.notify.channel.telecom.id.rule': '1-64자의 영문자/숫자/밑줄/점/하이픈',
  'pages.notify.channel.telecom.region': '리전',
  'pages.notify.channel.telecom.region.tooltip':
    '텐센트 클라우드는 필수(예: ap-guangzhou). 알리바바 클라우드는 생략 가능',
  'pages.notify.channel.telecom.region.aliyunPlaceholder':
    '선택, 예: cn-hangzhou',
  'pages.notify.channel.telecom.region.rule': '1-32자의 소문자/숫자/하이픈',
  'pages.notify.channel.telecom.appId': '애플리케이션 ID',
  'pages.notify.channel.telecom.appId.tooltip':
    '텐센트 클라우드 콘솔의 SMS/음성 애플리케이션 SdkAppId',
  'pages.notify.channel.telecom.signName': 'SMS 서명',
  'pages.notify.channel.telecom.signName.tooltip':
    '공급자에서 신고·승인된 서명을 그대로 입력합니다',
  'pages.notify.channel.telecom.templateCode': '템플릿 코드',
  'pages.notify.channel.telecom.templateCode.tooltip':
    '공급자에서 신고·승인된 템플릿. 본문은 공급자 쪽에 있으며 플랫폼은 변수만 채웁니다',
  'pages.notify.channel.telecom.templateCode.tencentPlaceholder': '템플릿 ID',
  'pages.notify.channel.telecom.countryCode': '기본 국가 번호',
  'pages.notify.channel.telecom.countryCode.tooltip':
    '국가 번호가 없는 번호에 보충되며 +는 붙지 않습니다. 비워 두면 86',
  'pages.notify.channel.telecom.countryCode.aliyunVoiceTooltip':
    '국가 번호가 없는 번호에 보충되며 +는 붙지 않습니다. 비워 두면 86. 알리바바 클라우드 음성은 중국 대륙 번호만 지원합니다',
  'pages.notify.channel.telecom.countryCode.rule':
    '1-4자리 숫자, 0으로 시작할 수 없습니다',
  'pages.notify.channel.telecom.params': '템플릿 변수',
  'pages.notify.channel.telecom.params.aliyunTooltip':
    '공급자 템플릿의 변수와 일대일 대응, 최대 16개. 알리바바 클라우드는 변수 이름으로 값을 전달하므로 이름이 템플릿과 일치해야 합니다. 값은 모두 한 줄로 압축되며 최대 길이를 초과하면 잘립니다',
  'pages.notify.channel.telecom.params.tencentTooltip':
    '공급자 템플릿의 변수와 일대일 대응, 최대 16개. 텐센트 클라우드는 여기 순서대로 값을 전달하며 이름은 표시일 뿐입니다. 화살표로 순서를 바꿀 수 있습니다. 값은 모두 한 줄로 압축되며 최대 길이를 초과하면 잘립니다',
  'pages.notify.channel.telecom.params.add': '변수 추가',
  'pages.notify.channel.telecom.params.name': '변수명',
  'pages.notify.channel.telecom.params.name.rule':
    '영문자 또는 밑줄로 시작, 영문자·숫자·밑줄만 포함, 최대 32자',
  'pages.notify.channel.telecom.params.name.duplicate':
    '변수명은 중복될 수 없습니다',
  'pages.notify.channel.telecom.params.source': '값 소스',
  'pages.notify.channel.telecom.params.payload.placeholder':
    '필드 경로(예: labels.instance)',
  'pages.notify.channel.telecom.params.payload.rule':
    '점 구분 경로. 각 세그먼트는 영문자·숫자·밑줄·하이픈만 가능, 최대 8세그먼트',
  'pages.notify.channel.telecom.params.const.placeholder': '고정 텍스트',
  'pages.notify.channel.telecom.params.maxLen': '최대 길이',
  'pages.notify.channel.telecom.source.title': '이벤트 제목',
  'pages.notify.channel.telecom.source.subject': '렌더링된 제목',
  'pages.notify.channel.telecom.source.body': '렌더링된 본문',
  'pages.notify.channel.telecom.source.severity': '심각도',
  'pages.notify.channel.telecom.source.time': '이벤트 시간',
  'pages.notify.channel.telecom.source.count': '집계 건수',
  'pages.notify.channel.telecom.source.payload': '페이로드 필드',
  'pages.notify.channel.telecom.source.const': '고정 텍스트',
  'pages.notify.channel.telecom.dailyLimit': '일일 상한',
  'pages.notify.channel.telecom.dailyLimit.tooltip':
    '이 채널이 하루(UTC 기준) 최대로 보낼 수 있는 건수/통화 수. 0은 무제한. 상한에 도달하면 당일 작업은 데드레터로 이동하며 다음 날 재처리할 수 있습니다',
  'pages.notify.channel.telecom.dailyLimit.placeholder':
    '비워 두면 1000, 0은 무제한',
  'pages.notify.channel.telecom.recipientInterval': '같은 번호 최소 간격(초)',
  'pages.notify.channel.telecom.recipientInterval.tooltip':
    '같은 번호로 두 알림 사이에 최소한 비워야 하는 시간. 이벤트와 동일 유형 채널을 통틀어 계산됩니다. 0은 무제한. 간격 내의 알림은 ‘건너뜀’으로 표시됩니다. 같은 이벤트의 재시도와 재다이얼은 제한되지 않습니다',
  'pages.notify.channel.telecom.recipientInterval.voicePlaceholder':
    '비워 두면 120, 0은 무제한',
  'pages.notify.channel.telecom.recipientInterval.smsPlaceholder':
    '비워 두면 0(무제한)',
  'pages.notify.channel.telecom.recipientHourly': '같은 번호 시간당 상한',
  'pages.notify.channel.telecom.recipientHourly.tooltip':
    '같은 번호가 한 시간에 최대 받을 수 있는 건수/통화 수. 동일 유형 채널을 통틀어 계산됩니다. 0은 무제한. 초과분은 ‘건너뜀’으로 표시됩니다',
  'pages.notify.channel.telecom.recipientHourly.voicePlaceholder':
    '비워 두면 10, 0은 무제한',
  'pages.notify.channel.telecom.recipientHourly.smsPlaceholder':
    '비워 두면 30, 0은 무제한',
  'pages.notify.channel.telecom.showNumber': '발신자 번호',
  'pages.notify.channel.telecom.showNumber.tooltip':
    '알리바바 클라우드에서 구매한 발신 번호. 비워 두면 공용 번호 풀을 사용합니다',
  'pages.notify.channel.telecom.showNumber.placeholder': '선택',
  'pages.notify.channel.telecom.showNumber.rule':
    '숫자만 가능, +를 붙일 수 있습니다',
  'pages.notify.channel.telecom.playTimes': '안내 횟수',
  'pages.notify.channel.telecom.playTimes.placeholder': '1-3, 비워 두면 2',
  'pages.notify.channel.telecom.ackKey': '인지 키',
  'pages.notify.channel.telecom.ackKey.tooltip':
    '응답 후 이 숫자 키를 누르면 경보를 인지합니다. 비워 두면 끕니다. 어떤 키를 누를지는 템플릿 안내 내용에 직접 안내해야 합니다. 콜백 토큰 구성이 필요하며, 수신 번호가 플랫폼 사용자에 대응되고 그 사용자가 이 경보의 알림 수신자여야 합니다',
  'pages.notify.channel.telecom.ackKey.placeholder':
    '한 자리 숫자, 비워 두면 끔',
  'pages.notify.channel.telecom.ackKey.rule': '한 자리 숫자(0-9)만 가능',
  'pages.notify.channel.telecom.redial': '무응답 재다이얼 횟수',
  'pages.notify.channel.telecom.redial.tooltip':
    '무응답·통화 중·전원 꺼짐일 때 다시 거는 횟수. 0은 재다이얼 없음. 콜백 토큰 구성이 필요합니다',
  'pages.notify.channel.telecom.redial.placeholder': '0-3, 비워 두면 0',
  'pages.notify.channel.telecom.redialInterval': '재다이얼 간격(초)',
  'pages.notify.channel.telecom.redialInterval.placeholder':
    '30-600, 비워 두면 60',
  'pages.notify.channel.telecom.token': '콜백 토큰',
  'pages.notify.channel.telecom.token.tooltip':
    '공급자가 통화 결과와 키 입력을 플랫폼에 되돌릴 때 사용하는 유일한 자격 증명으로, 콜백 주소 끝에 붙습니다. 반드시 무작위 문자열을 사용하세요. 저장 후 다시 볼 수 없습니다',
  'pages.notify.channel.telecom.token.placeholder':
    '24-128자의 영문자/숫자/하이픈/밑줄',
  'pages.notify.channel.telecom.token.editPlaceholder':
    '구성됨. 비워 두면 유지, 입력하면 교체됩니다',
  'pages.notify.channel.telecom.token.generate': '무작위 생성',
  'pages.notify.channel.telecom.token.rule':
    '24-128자, 영문자·숫자·하이픈·밑줄만 포함',
  'pages.notify.channel.telecom.token.required':
    '인지 키 또는 무응답 재다이얼을 켤 때는 콜백 토큰을 반드시 구성해야 합니다',
  'pages.notify.channel.telecom.token.clear': '콜백 토큰 삭제',
  'pages.notify.channel.telecom.token.clear.tooltip':
    '삭제하면 공급자 콜백이 더 이상 수락되지 않습니다. 인지 키 또는 무응답 재다이얼이 켜져 있으면 삭제할 수 없습니다',
  'pages.notify.channel.telecom.callback.title': '공급자 콜백 주소',
  'pages.notify.channel.telecom.callback.afterCreate':
    '저장 후 표시됩니다. 주소에 채널 식별자가 포함되어 생성 완료 후에 확정됩니다',
  'pages.notify.channel.telecom.callback.tokenMark': '<콜백 토큰>',
  'pages.notify.channel.telecom.callback.tokenHidden':
    '콜백 토큰이 구성되어 다시 볼 수 없습니다. 잊어버렸으면 새로 입력하고 공급자 콘솔의 주소도 함께 바꾸세요',
  'pages.notify.channel.telecom.callback.noToken':
    '아직 콜백 토큰이 없습니다. 입력하거나 무작위 생성하면 여기에 전체 주소가 표시됩니다',
  'pages.notify.channel.telecom.callback.desc':
    '앞에 알림 파이프라인 서비스의 대외 도메인(https)을 붙여 공급자 콘솔의 통화 회신/키 입력 콜백 주소에 입력하세요. 알림 파이프라인 서비스의 /callback/v1/voice/는 공개망에서 접근 가능해야 합니다. 주소 자체가 자격 증명이므로 외부에 노출하지 마세요',
  'pages.notify.channel.telecom.callback.savedTitle': '콜백 주소를 저장하세요',
  'pages.notify.channel.telecom.callback.savedDesc':
    '토큰이 포함된 전체 주소를 볼 수 있는 것은 이번뿐입니다. 닫으면 경로만 표시됩니다.',
  'pages.notify.channel.test.telecom.sms':
    '실제로 프로필의 전화번호로 SMS를 한 건 발송하며 비용이 발생합니다. 테스트는 본인에게만 발송됩니다',
  'pages.notify.channel.test.telecom.voice':
    '실제로 프로필의 전화번호로 전화를 한 통 걸며 비용이 발생합니다. 테스트는 본인에게만 발신됩니다',
  'pages.notify.channel.test.telecom.noPhone':
    '프로필에 아직 전화번호가 없습니다. 먼저 ‘프로필’에서 입력하세요. 없으면 테스트를 보낼 수 없습니다',
  'pages.notify.dispatch.detail.userId': '해당 사용자',
  'pages.notify.dispatch.detail.receipts': '공급자 응답',
  'pages.notify.dispatch.receipt.digit': '키 {digit}',
  'pages.notify.dispatch.receipt.duration': '통화 {seconds}초',
  'pages.notify.dispatch.receipt.ack.pending': '인지 대기',
  'pages.notify.dispatch.receipt.ack.handled': '인지 처리됨({time}): {note}',
  'pages.notify.subscription.form.phone.tooltip':
    '프로필의 전화번호로 발송되며 입력할 대상이 없습니다. 프로필에 전화번호가 없으면 받을 수 없습니다',
  'pages.notify.template.form.channelType.telecom':
    'SMS/음성의 본문은 공급자에 신고된 템플릿에 있습니다. 여기서 렌더링된 제목과 본문은 일반 텍스트로, 채널의 템플릿 변수에서 ‘렌더링된 제목 / 본문’을 선택했을 때만 채워지며 한 줄로 압축됩니다',
  'pages.notify.route.empty.noChannel':
    '알림 채널이 없습니다. 라우팅을 설정하려면 먼저 채널을 만드세요',
  'pages.notify.channel.empty.new': '아직 알림 채널이 없습니다',
};
