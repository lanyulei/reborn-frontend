/** 워크플로 페이지 문구(내 워크플로 / 워크플로 설계 / 워크플로 모니터링)와 메뉴, 권한, 열거형 항목 */
export default {
  'menu.workflow': '워크플로',
  'menu.workflow.definition': '워크플로 설계',
  'menu.workflow.definition-design': '워크플로 디자이너',
  'menu.workflow.instance-detail': '워크플로 상세',
  'menu.workflow.instance': '워크플로 모니터링',
  'permission.workflow.definition.create': '워크플로 생성',
  'permission.workflow.definition.edit': '워크플로 편집',
  'permission.workflow.definition.publish': '워크플로 게시',
  'permission.workflow.definition.delete': '워크플로 삭제',
  'permission.workflow.instance.terminate': '워크플로 중단',
  'permission.workflow.instance.reassign': '작업 재배정',
  'enum.workflow.instance.1': '진행 중',
  'enum.workflow.instance.2': '승인됨',
  'enum.workflow.instance.3': '거부됨',
  'enum.workflow.instance.4': '철회됨',
  'enum.workflow.instance.5': '중단됨',
  'enum.workflow.assignee.1': '처리 대기',
  'enum.workflow.assignee.2': '큐 대기 중',
  'enum.workflow.assignee.3': '승인됨',
  'enum.workflow.assignee.4': '거부됨',
  'enum.workflow.assignee.5': '취소됨',
  'enum.workflow.assignee.6': '이첩됨',
  'enum.workflow.assignee.7': '반려됨',
  'enum.workflow.assignee.8': '참조됨',

  // 워크플로 정의
  'pages.workflow.definition.create.title': '워크플로 생성',
  'pages.workflow.definition.edit.title': '워크플로 편집: {name}',
  'pages.workflow.definition.search.placeholder': '워크플로 이름 / 키',
  'pages.workflow.definition.column.name': '워크플로 이름',
  'pages.workflow.definition.column.key': '키',
  'pages.workflow.definition.column.category': '카테고리',
  'pages.workflow.definition.column.version': '게시 버전',
  'pages.workflow.definition.published': '게시됨',
  'pages.workflow.definition.unpublished': '미게시',
  'pages.workflow.definition.action.design': '설계',
  'pages.workflow.definition.delete.title': '워크플로 삭제',
  'pages.workflow.definition.delete.description':
    "'{name}' 워크플로를 삭제하시겠습니까? 진행 중인 인스턴스가 남아 있거나, 활성화된 티켓 템플릿·다른 워크플로의 하위 프로세스 노드·액세스 자격 증명이 참조 중이면 삭제할 수 없습니다.",
  'pages.workflow.definition.inUse.running':
    '이 워크플로에는 진행 중인 인스턴스가 있어 삭제할 수 없습니다. 종료를 기다리거나 워크플로 모니터링에서 중단한 뒤 다시 시도하세요',
  'pages.workflow.definition.inUse.referenced':
    '이 워크플로는 여전히 참조되고 있어 비활성화하거나 삭제할 수 없습니다. 먼저 다음 참조를 해제하세요: {refs}',
  'pages.workflow.definition.inUse.ref.template': "티켓 템플릿 '{name}'",
  'pages.workflow.definition.inUse.ref.subProcess':
    "워크플로 '{name}'의 하위 프로세스 노드",
  'pages.workflow.definition.inUse.ref.client': "액세스 자격 증명 '{name}'",
  'pages.workflow.definition.form.key.tooltip':
    '업무 시스템은 이 키로 워크플로를 시작합니다. 생성 후에는 변경할 수 없습니다',
  'pages.workflow.definition.form.key.placeholder':
    '2-64자의 소문자·숫자·언더스코어·하이픈, 영문자로 시작',
  'pages.workflow.definition.form.key.pattern':
    '2-64자의 소문자·숫자·언더스코어·하이픈, 영문자로 시작',
  'pages.workflow.definition.form.description': '설명',
  'pages.workflow.definition.form.key.reserved':
    "'builtin_' 접두사는 시스템 기본 제공 워크플로용으로 예약되어 있습니다. 다른 키를 사용하세요",
  'pages.workflow.definition.tag.builtin': '기본 제공',
  'pages.workflow.definition.form.status.tooltip':
    '새로 만든 워크플로는 기본으로 활성화됩니다. 비활성화하면 새 워크플로를 시작할 수 없지만 진행 중인 워크플로에는 영향이 없습니다. 활성화된 티켓 템플릿, 다른 워크플로의 하위 프로세스 노드, 액세스 자격 증명이 참조하는 동안에는 비활성화할 수 없습니다',

  // 디자이너 페이지
  'pages.workflow.design.save': '초안 저장',
  'pages.workflow.design.publish': '게시',
  'pages.workflow.design.version': '현재 버전 v{version}',
  'pages.workflow.design.settings': '워크플로 설정',
  'pages.workflow.design.settings.admins': '워크플로 관리자',
  'pages.workflow.design.settings.admins.extra':
    "노드의 승인자가 비어 있고 '워크플로 관리자에게 전달'로 설정된 경우 이 멤버가 처리합니다. 워크플로 관리자를 설정하지 않으면 이런 워크플로를 게시할 수 없고, 실행 중 사용 가능한 관리자가 없으면 워크플로가 멈춰 해당 노드에 들어가지 않습니다.",
  'pages.workflow.design.unsaved': '저장하지 않은 변경 사항이 있습니다',
  'pages.workflow.design.issues': '해결해야 할 문제가 {n}군데 있습니다',
  'pages.workflow.design.saved.issues':
    '초안을 저장했으며, 해결할 문제가 {n}군데 남았습니다',
  'pages.workflow.design.publish.blocked':
    '해결되지 않은 문제가 있어 게시할 수 없습니다',
  'pages.workflow.design.publish.title': '워크플로 게시',
  'pages.workflow.design.publish.content':
    '게시하면 이후 시작되는 워크플로가 이 버전으로 실행됩니다. 진행 중인 워크플로에는 영향이 없습니다. 게시하시겠습니까?',
  'pages.workflow.design.published': 'v{version}(으)로 게시했습니다',
  'pages.workflow.design.leave.title': '저장하지 않은 변경 사항 버리기',
  'pages.workflow.design.leave.content':
    '저장하지 않은 변경 사항이 있으며 페이지를 떠나면 사라집니다. 떠나시겠습니까?',
  'pages.workflow.design.unsupported.title':
    '이 워크플로는 화면 편집을 지원하지 않습니다',
  'pages.workflow.design.unsupported.desc':
    '이 워크플로 다이어그램은 디자이너로 만든 것이 아닙니다(API로 직접 작성됨). 아래는 읽기 전용 표시이므로 API로 관리하세요.',

  // 내 워크플로 / 모니터링
  'pages.workflow.search.placeholder': '제목',
  'pages.workflow.column.title': '제목',
  'pages.workflow.column.definition': '워크플로',
  'pages.workflow.column.businessType': '업무 유형',
  'pages.workflow.businessType.ticket': '티켓',
  'pages.workflow.businessType.none': '단독 워크플로',
  'pages.workflow.businessType.other': '기타 업무',
  'pages.workflow.column.node': '현재 노드',
  'pages.workflow.column.initiator': '신청자',
  'pages.workflow.column.startTime': '시작 시각',
  'pages.workflow.column.endTime': '종료 시각',
  'pages.workflow.action.approve': '승인',
  'pages.workflow.action.reject': '거부',
  'pages.workflow.action.return': '반려',
  'pages.workflow.action.transfer': '이첩',
  'pages.workflow.action.cancel': '철회',
  'pages.workflow.action.terminate': '워크플로 중단',
  'pages.workflow.action.reassign': '재배정',
  'pages.workflow.msg.approved': '승인했습니다',
  'pages.workflow.msg.rejected': '거부했습니다',
  'pages.workflow.msg.returned': '반려했습니다',
  'pages.workflow.msg.transferred': '이첩했습니다',
  'pages.workflow.msg.cancelled': '철회했습니다',
  'pages.workflow.msg.terminated': '워크플로를 중단했습니다',
  'pages.workflow.msg.reassigned': '재배정했습니다',
  'pages.workflow.form.comment': '처리 의견',
  'pages.workflow.form.reason': '사유',
  'pages.workflow.form.returnTo': '반려할 노드',
  'pages.workflow.form.transferTo': '이첩할 사람',
  'pages.workflow.form.reassignTo': '새 담당자',
  'pages.workflow.form.user.placeholder': '사용자를 검색해 선택',
  // 시뮬레이션 실행의 양식 데이터 입력
  'pages.workflow.start.variables': '양식 데이터',
  'pages.workflow.start.variables.invalid': '유효한 JSON 객체여야 합니다',
  'pages.workflow.detail.title': '워크플로 상세',
  'pages.workflow.detail.current': '현재 처리',
  'pages.workflow.detail.flow': '워크플로 진행 상황',
  'pages.workflow.detail.flowChart': '흐름도 보기',
  'pages.workflow.detail.history': '처리 기록',
  'pages.workflow.history.system': '시스템',
  'pages.workflow.history.start': '{who} 님이 워크플로를 시작했습니다',
  'pages.workflow.history.approve': "{who} 님이 '{node}'을(를) 승인했습니다",
  'pages.workflow.history.reject': "{who} 님이 '{node}'을(를) 거부했습니다",
  'pages.workflow.history.return':
    "{who} 님이 '{node}'을(를) '{to}'(으)로 반렸습니다",
  'pages.workflow.history.transfer': "{who} 님이 '{node}'을(를) 이첩했습니다",
  'pages.workflow.history.reassign':
    "{who} 님이 '{node}'의 담당자를 재배정했습니다",
  'pages.workflow.history.skip':
    "'{node}'에 사용 가능한 담당자가 없어 자동으로 건너뛰었습니다",
  'pages.workflow.history.cc': "'{node}'에 참조를 보냈습니다",
  'pages.workflow.history.cancel': '{who} 님이 워크플로를 철회했습니다',
  'pages.workflow.history.terminate': '{who} 님이 워크플로를 중단했습니다',
  'pages.workflow.history.complete': '워크플로가 종료되었습니다',
  'pages.workflow.compare.title': '버전 비교',
  'pages.workflow.compare.draft': '현재 초안',
  'pages.workflow.compare.before': '이전',
  'pages.workflow.compare.after': '새 버전',
  'pages.workflow.compare.legend': '이전 버전 대비:',
  'pages.workflow.compare.added': '{n}개 추가',
  'pages.workflow.compare.removed': '{n}개 삭제',
  'pages.workflow.compare.modified': '{n}개 수정',
  'pages.workflow.compare.same': '두 버전의 노드와 분기 설정이 완전히 같습니다',
  'pages.workflow.compare.raw':
    '한쪽은 디자이너로 만든 워크플로가 아니어서 나란히 보기만 가능하고 항목별 차이 표시는 되지 않습니다',
  'pages.workflow.compare.empty':
    '비교할 버전이 아직 없습니다. 게시 후 다시 확인하세요',
  'menu.workflow.config': '워크플로 설정',
  'permission.workflow.instance.wait': '대기 노드 처리',
  'permission.workflow.instance.handover': '작업 인계',
  'permission.workflow.config.calendar': '업무 캘린더 편집',
  'permission.workflow.config.webhook': 'Webhook 엔드포인트 관리',
  'permission.workflow.config.client': '액세스 자격 증명 관리',
  'enum.workflow.assignee.9': '다른 사람 대기 중',
  'pages.workflow.action.addSign': '추가 승인',
  'pages.workflow.action.delegate': '위임',
  'pages.workflow.action.reply.agree': '회신: 동의',
  'pages.workflow.action.reply.disagree': '회신: 동의 안 함',
  'pages.workflow.action.retry': '재시도',
  'pages.workflow.action.skip': '건너뛰기',
  'pages.workflow.action.signal': '신호 보내기',
  'pages.workflow.msg.addSigned': '추가 승인자를 지정했습니다',
  'pages.workflow.msg.delegated': '위임했습니다',
  'pages.workflow.msg.replied': '회신했습니다',
  'pages.workflow.msg.retried': '다시 대기열에 넣었습니다',
  'pages.workflow.msg.skipped': '건너뛰었습니다',
  'pages.workflow.msg.signaled': '신호를 보냈습니다',
  'pages.workflow.form.delegateTo': '위임할 사람',
  'pages.workflow.form.delegate.extra':
    '상대가 의견(동의 / 동의 안 함)을 보내면 작업이 나에게 돌아와 내가 결정합니다.',
  'pages.workflow.form.addSignTo': '추가 승인자',
  'pages.workflow.form.addSign.position': '추가 방식',
  'pages.workflow.form.addSign.before':
    '사전 승인: 추가한 사람이 모두 승인하면 작업이 나에게 돌아와 처리합니다',
  'pages.workflow.form.addSign.after':
    '사후 승인: 내가 먼저 승인하고, 추가한 사람이 모두 승인해야 내 승인이 확정됩니다',
  'pages.workflow.form.skip.hint':
    "'{node}'을(를) 건너뛰면 워크플로는 이후부터 계속되며, 해당 노드에서 수행했어야 할 일은 일어나지 않습니다.",
  'pages.workflow.form.signal': '신호',
  'pages.workflow.form.signal.extra':
    '해당 대기 노드에 멈춰 있는 워크플로만 계속됩니다. 기다리는 노드가 없으면 안내가 표시됩니다.',
  'pages.workflow.seat.origin.before': '추가 승인',
  'pages.workflow.seat.origin.after': '추가 승인',
  'pages.workflow.seat.origin.delegate': '위임',
  'pages.workflow.seat.onBehalf': '{name}님을 대신해 처리',
  'pages.workflow.detail.due': '기한 {time}',
  'pages.workflow.detail.overdue': '기한 초과(기한 {time})',
  'pages.workflow.detail.waits': '대기 중',
  'pages.workflow.detail.children': '하위 프로세스',
  'pages.workflow.detail.back': '← 상위 워크플로로 돌아가기',
  'pages.workflow.detail.child.hint': '이것은 하위 프로세스입니다. ',
  'pages.workflow.detail.child.parent': '상위 워크플로 보기',
  'pages.workflow.wait.timer': '타이머 대기',
  'pages.workflow.wait.service': '자동 작업',
  'pages.workflow.wait.dead': '처리 필요',
  'pages.workflow.wait.timer.until': '{time}까지 대기',
  'pages.workflow.wait.service.pending': '실행 대기',
  'pages.workflow.wait.service.retrying':
    '{n}회 시도했으며 {time}에 재시도합니다',
  'pages.workflow.wait.service.dead':
    '{n}회 시도했지만 계속 실패합니다. 재시도하거나 건너뛰세요',
  'pages.workflow.wait.lastError': '마지막 실패: {error}',
  'pages.workflow.wait.signal': '신호 대기',
  'pages.workflow.wait.signal.name': "신호 '{name}' 대기 중",
  'pages.workflow.wait.system.dead':
    '시스템 작업이 실패했습니다. 재시도해 주세요',
  'pages.workflow.history.addSign.before':
    "{who} 님이 '{node}' 앞에 {users} 님을 사전 승인자로 추가했습니다",
  'pages.workflow.history.addSign.after':
    "{who} 님이 '{node}'을(를) 승인하고 {users} 님을 사후 승인자로 추가했습니다",
  'pages.workflow.history.delegate':
    "{who} 님이 '{node}'을(를) {to} 님에게 위임했습니다",
  'pages.workflow.history.reply.agree':
    "{who} 님이 '{node}'에 회신했습니다: 동의",
  'pages.workflow.history.reply.disagree':
    "{who} 님이 '{node}'에 회신했습니다: 동의 안 함",
  'pages.workflow.history.handover':
    "{who} 님이 {from} 님의 '{node}' 작업을 {to} 님에게 인계했습니다",
  'pages.workflow.history.amend':
    '{who} 님이 양식 필드를 수정했습니다: {fields}',
  'pages.workflow.history.conditionError':
    '일부 분기 조건 계산에 실패해 조건이 맞지 않는 것으로 처리했습니다',
  'pages.workflow.history.timeout.remind':
    "'{node}'이(가) 기한을 초과해 담당자에게 알렸습니다",
  'pages.workflow.history.timeout.blocked':
    "'{node}'이(가) 기한을 초과했지만 이 단계의 필수 항목이 아직 입력되지 않아 자동 승인하지 않고 담당자에게 알렸습니다",
  'pages.workflow.history.timeout.approve':
    "'{node}'이(가) 기한을 초과해 시스템이 자동 승인했습니다",
  'pages.workflow.history.timeout.reject':
    "'{node}'이(가) 기한을 초과해 시스템이 자동 거부했습니다",
  'pages.workflow.history.timeout.admin':
    "'{node}'이(가) 기한을 초과해 워크플로 관리자에게 전달했습니다",
  'pages.workflow.history.timer':
    "'{node}' 대기가 끝나 워크플로가 계속 진행됩니다",
  'pages.workflow.history.timer.signal':
    "'{node}'이(가) 신호 {signal}을(를) 받아 워크플로가 계속 진행됩니다",
  'pages.workflow.history.timer.skipped':
    "'{node}'은(는) 대기할 필요가 없어 그대로 계속 진행했습니다",
  'pages.workflow.history.service': "'{node}' 자동 작업이 성공했습니다",
  'pages.workflow.history.serviceFailed':
    "'{node}' 자동 작업이 여러 번 실패해 관리자의 처리를 기다립니다",
  'pages.workflow.history.subProcess.start':
    "'{node}'에서 하위 프로세스를 시작했습니다",
  'pages.workflow.history.subProcess.done':
    "'{node}'의 하위 프로세스가 승인되었습니다",
  'pages.workflow.history.subProcess.failed':
    "'{node}'의 하위 프로세스가 승인되지 않았습니다",
  'pages.workflow.history.skip.manual':
    "{who} 님이 '{node}'을(를) 건너뛰었습니다",
  'pages.workflow.simulate.title': '시뮬레이션',
  'pages.workflow.simulate.desc':
    '현재 캔버스의 워크플로(먼저 저장하지 않아도 됨)를 한 번 실행해 봅니다. 실제 워크플로가 만들어지지 않고, 알림도 발송되지 않으며, 외부 시스템도 호출하지 않습니다. 수동 작업은 모두 승인으로 진행합니다.',
  'pages.workflow.simulate.variables.tooltip':
    "조건 분기와 '양식의 사용자 / 부서' 규칙에 사용되는 양식 데이터입니다",
  'pages.workflow.simulate.initiator': '신청자',
  'pages.workflow.simulate.initiator.extra':
    "선택하지 않으면 본인이 신청자가 됩니다('신청자의 상위 부서 책임자' 등 규칙 결과에 영향)",
  'pages.workflow.simulate.run': '실행',
  'pages.workflow.simulate.failed': '시뮬레이션할 수 없습니다',
  'pages.workflow.simulate.completed': '워크플로가 끝까지 도달할 수 있습니다',
  'pages.workflow.simulate.incomplete':
    '워크플로가 끝까지 도달하지 못했습니다(단계가 너무 많아 추론을 중단함)',
  'pages.workflow.simulate.blocked':
    "워크플로가 막힙니다: 노드 '{node}'의 담당자를 찾을 수 없습니다",
  'pages.workflow.simulate.blockedStep':
    '담당자를 찾을 수 없어 워크플로가 여기서 막힙니다',
  'pages.workflow.simulate.path': '지나간 경로',
  'pages.workflow.simulate.steps': '각 노드의 담당자',
  'pages.workflow.simulate.skipped': '담당자가 없어 건너뛰었습니다',
  'pages.workflow.simulate.auto':
    '시스템 자동 처리(시뮬레이션에서는 통과로 간주)',
  'pages.workflow.config.tab.calendar': '업무 캘린더',
  'pages.workflow.config.tab.webhook': 'Webhook 엔드포인트',
  'pages.workflow.config.tab.client': '액세스 자격 증명',
  'pages.workflow.client.create': '자격 증명 생성',
  'pages.workflow.client.edit': '자격 증명 편집',
  'pages.workflow.client.name': '이름',
  'pages.workflow.client.name.tooltip':
    '보통 연동 시스템의 이름을 입력하면 식별하기 쉽습니다',
  'pages.workflow.client.token': '토큰',
  'pages.workflow.client.actingUser': '대리 사용자',
  'pages.workflow.client.actingUser.tooltip':
    "이 시스템이 시작하는 워크플로에서 이 사용자가 신청자가 됩니다('신청자의 상위 부서 책임자' 등 신청자 기준으로 정해지는 규칙에 영향)",
  'pages.workflow.client.definitions': '시작을 허용한 워크플로',
  'pages.workflow.client.definitions.tooltip':
    '여기서 선택한 워크플로만 시작할 수 있으며, 조회와 조작도 자신이 시작한 인스턴스로 제한됩니다',
  'pages.workflow.client.status.tooltip':
    '비활성화하면 토큰이 즉시 만료됩니다. 시작된 워크플로에는 영향이 없습니다',
  'pages.workflow.client.description': '설명',
  'pages.workflow.client.lastUsed': '최근 호출',
  'pages.workflow.client.rotate': '토큰 재설정',
  'pages.workflow.client.rotate.title': '토큰 재설정',
  'pages.workflow.client.rotate.description':
    "'{name}'의 토큰을 재설정하시겠습니까? 기존 토큰은 즉시 만료되며 연동 시스템은 새 토큰으로 바꿔야 합니다.",
  'pages.workflow.client.delete.title': '자격 증명 삭제',
  'pages.workflow.client.delete.description':
    "'{name}' 자격 증명을 삭제하시겠습니까? 토큰은 즉시 만료되며 시작된 워크플로에는 영향이 없습니다.",
  'pages.workflow.client.issued.title': "'{name}'의 토큰",
  'pages.workflow.client.issued.warning':
    '토큰은 한 번만 표시됩니다. 즉시 복사해 안전하게 보관하세요. 닫으면 다시 볼 수 없고 재설정만 가능합니다.',
  'pages.workflow.client.issued.usage':
    '공개 API 호출 시 요청 헤더에 넣습니다: Authorization: Bearer <토큰>',
  'pages.workflow.calendar.timezone': '시간대',
  'pages.workflow.calendar.timezone.tooltip':
    '근무 시간대와 휴일은 이 시간대를 기준으로 해석됩니다',
  'pages.workflow.calendar.weekdays': '매주 근무일',
  'pages.workflow.calendar.weekday.0': '일',
  'pages.workflow.calendar.weekday.1': '월',
  'pages.workflow.calendar.weekday.2': '화',
  'pages.workflow.calendar.weekday.3': '수',
  'pages.workflow.calendar.weekday.4': '목',
  'pages.workflow.calendar.weekday.5': '금',
  'pages.workflow.calendar.weekday.6': '토',
  'pages.workflow.calendar.segments': '매일 근무 시간대',
  'pages.workflow.calendar.segments.tooltip':
    "순서대로 입력하고 서로 겹치지 않게 하세요. 최대 6구간입니다. 워크플로의 '근무 시간 기준' 기한은 이 시간대만 소모합니다. 종료 시각을 23:59로 선택하면 당일 24:00까지를 뜻합니다",
  'pages.workflow.calendar.segments.add': '시간대 추가',
  'pages.workflow.calendar.segments.required':
    '시작 및 종료 시각을 선택해 주세요',
  'pages.workflow.calendar.segments.order':
    '종료 시각은 시작 시각보다 늦어야 합니다',
  'pages.workflow.calendar.segments.overlap':
    '이전 시간대의 종료 시각보다 빠를 수 없습니다',
  'pages.workflow.calendar.holidays': '휴일',
  'pages.workflow.calendar.holidays.tooltip': '이 날짜는 평일이어도 휴무합니다',
  'pages.workflow.calendar.workdays': '대체 근무일',
  'pages.workflow.calendar.workdays.tooltip': '이 날짜는 주말이어도 근무합니다',
  'pages.workflow.calendar.days.max': '최대 {max}개 날짜',
  'pages.workflow.webhook.create': '엔드포인트 생성',
  'pages.workflow.webhook.edit': '엔드포인트 편집',
  'pages.workflow.webhook.name': '이름',
  'pages.workflow.webhook.url': '주소',
  'pages.workflow.webhook.url.tooltip':
    'https 주소여야 하며, 계정·비밀번호를 포함하거나 내부망을 가리킬 수 없습니다',
  'pages.workflow.webhook.url.pattern':
    'https://로 시작하는 주소를 입력해 주세요',
  'pages.workflow.webhook.secret': '서명 시크릿',
  'pages.workflow.webhook.secret.tooltip':
    '설정하면 매 호출에 서명(X-Workflow-Signature)이 포함됩니다. 수신 측은 이를 통해 요청이 이 시스템에서 왔는지 확인합니다',
  'pages.workflow.webhook.secret.placeholder':
    '입력하지 않으면 서명하지 않습니다',
  'pages.workflow.webhook.secret.keep':
    '입력하지 않으면 기존 시크릿을 유지합니다',
  'pages.workflow.webhook.secret.clear':
    '서명 시크릿 삭제(이후 호출은 서명 안 함)',
  'pages.workflow.webhook.secret.set': '설정됨',
  'pages.workflow.webhook.secret.unset': '미설정',
  'pages.workflow.webhook.status.tooltip':
    '비활성화하면 이 엔드포인트를 사용하는 자동 작업이 실패하고 관리자의 처리를 기다립니다',
  'pages.workflow.webhook.description': '설명',
  'pages.workflow.webhook.delete.title': '엔드포인트 삭제',
  'pages.workflow.webhook.delete.description':
    "'{name}' 엔드포인트를 삭제하시겠습니까? 게시된 워크플로가 참조 중이면 삭제할 수 없습니다.",
  'pages.workflow.delegation.title': '대리 설정',
  'pages.workflow.delegation.desc':
    '선택한 기간 동안 새로 도착하는 내 작업은 대리인이 처리합니다(조회는 가능). 이미 내가 맡고 있는 작업에는 영향이 없습니다.',
  'pages.workflow.delegation.create': '대리 설정 추가',
  'pages.workflow.delegation.delegate': '대리인',
  'pages.workflow.delegation.period': '적용 기간',
  'pages.workflow.delegation.period.extra':
    '최대 1년이며 기존 대리 설정과 겹칠 수 없습니다',
  'pages.workflow.delegation.period.past':
    '종료 시각은 현재 시각보다 늦어야 합니다',
  'pages.workflow.delegation.reason': '설명',
  'pages.workflow.delegation.state.active': '적용 중',
  'pages.workflow.delegation.state.upcoming': '시작 전',
  'pages.workflow.delegation.state.ended': '종료됨',
  'pages.workflow.delegation.delete.title': '대리 설정 삭제',
  'pages.workflow.delegation.delete.description':
    '삭제하면 새로 도착하는 작업은 더 이상 대리인에게 넘어가지 않습니다. 이미 넘어간 작업에는 영향이 없습니다.',
  'pages.workflow.handover.title': '작업 인계',
  'pages.workflow.handover.desc':
    '어떤 사람의 미처리 작업 전체를 다른 사람에게 넘깁니다. 퇴사나 부서 이동 때 주로 사용합니다.',
  'pages.workflow.handover.from': '인계자',
  'pages.workflow.handover.to': '인수자',
  'pages.workflow.handover.same': '인수자는 인계자와 같을 수 없습니다',
  'pages.workflow.handover.submit': '인계',
  'pages.workflow.handover.confirm.title': '인계하시겠습니까?',
  'pages.workflow.handover.confirm.content':
    '인계자의 미완료 작업 전체가 즉시 인수자에게 넘어갑니다. 이 작업은 한 번에 되돌릴 수 없습니다.',
  'pages.workflow.handover.done': '작업 {n}건을 인계했습니다',
  'pages.workflow.handover.failed':
    '작업 {n}건을 인계했습니다. 다만 워크플로 {failed}개는 인계되지 않았으며 해당 작업은 여전히 원래 담당자에게 있습니다. 워크플로 모니터링에서 하나씩 확인하세요',
  'pages.workflow.design.conflict.title':
    '초안이 다른 사람에 의해 수정되었습니다',
  'pages.workflow.design.conflict.content':
    '편집하는 동안 다른 사람이 이 워크플로의 초안을 저장했습니다. 최신 초안을 불러오거나(저장하지 않은 내용 버리기) 내가 편집 중인 내용으로 상대방의 수정을 덮어쓸 수 있습니다.',
  'pages.workflow.design.conflict.reload': '최신 불러오기(내 수정 버림)',
  'pages.workflow.design.conflict.overwrite': '덮어쓰기 저장',
  'pages.workflow.design.tooLarge':
    '워크플로 내용이 너무 커서 저장할 수 없습니다: 단일 노드에 지정된 사용자 / 필드 권한을 줄이거나 일부 단계를 하위 프로세스로 분리하세요',
  'pages.workflow.design.loadFailed':
    '워크플로를 불러오지 못했습니다: 편집 권한이 없거나 삭제되었을 수 있습니다',
  'pages.workflow.design.back': '목록으로 돌아가기',
  'pages.workflow.design.retry': '재시도',
  'pages.workflow.compare.failed': '이 버전을 불러오지 못했습니다',
  'pages.workflow.compare.retry': '재시도',
  'pages.workflow.compare.settings': '두 버전의 워크플로 관리자가 다릅니다',
  'pages.workflow.handover.failedMore':
    '작업 {n}건을 인계했습니다. 워크플로 {failed}개는 인계되지 않았고, 아직 처리되지 않은 워크플로가 더 있을 수 있습니다. 먼저 워크플로 모니터링에서 인계되지 않은 워크플로를 처리한 뒤 다시 실행하세요',
  'pages.workflow.handover.partial':
    '작업 {n}건을 인계했으며 남은 작업이 있으니 다시 실행하세요',

  'pages.workflow.problem.edge': '{name}: {error}',
  'pages.workflow.separator': ', ',
};
