/** 티켓 페이지 문구(티켓 제출 / 티켓 목록 / 전체 티켓 / 티켓 템플릿)와 메뉴, 권한, 열거형 항목 */
export default {
  'menu.ticket': '티켓 시스템',
  'menu.ticket.create': '티켓 제출',
  'menu.ticket.create-form': '티켓 작성',
  'menu.ticket.detail': '티켓 상세',
  'pages.ticket.create.loadFailed':
    '템플릿을 불러오지 못했습니다. 비활성화되었거나 존재하지 않을 수 있습니다',
  'pages.ticket.detail.loadFailed':
    '티켓을 불러오지 못했습니다. 존재하지 않거나 조회 권한이 없을 수 있습니다',
  'menu.ticket.mine': '티켓 목록',
  'menu.ticket.all': '전체 티켓',
  'menu.ticket.catalog': '티켓 템플릿',
  'permission.ticket.mine.create': '티켓 제출',
  'permission.ticket.catalog.category': '티켓 카테고리 관리',
  'permission.ticket.catalog.template': '티켓 템플릿 관리',
  'enum.ticket.status.1': '처리 중',
  'enum.ticket.status.2': '완료',
  'enum.ticket.status.3': '거부됨',
  'enum.ticket.status.4': '철회됨',
  'enum.ticket.status.5': '중단됨',
  'enum.ticket.priority.1': '낮음',
  'enum.ticket.priority.2': '보통',
  'enum.ticket.priority.3': '높음',
  'enum.ticket.priority.4': '긴급',

  // 티켓 목록과 상세
  'pages.ticket.view.todo': '내 처리 대기',
  'pages.ticket.view.done': '내가 처리함',
  'pages.ticket.view.cc': '나에게 참조',
  'pages.ticket.view.mine': '내가 제출함',
  'pages.ticket.search.placeholder': '제목 / 티켓 번호',
  'pages.ticket.search.title': '제목',
  'pages.ticket.column.number': '티켓 번호',
  'pages.ticket.column.title': '제목',
  'pages.ticket.column.template': '서비스',
  'pages.ticket.column.priority': '우선순위',
  'pages.ticket.column.status': '티켓 상태',
  'pages.ticket.column.node': '현재 노드',
  'pages.ticket.column.creator': '신청자',
  'pages.ticket.column.myStatus': '내 처리',
  'pages.ticket.column.createTime': '제출 시각',
  'pages.ticket.column.arriveTime': '도착 시각',
  'pages.ticket.column.actionTime': '처리 시각',
  'pages.ticket.column.endTime': '종료 시각',
  'pages.ticket.column.description': '설명',
  'pages.ticket.column.sort': '정렬',
  'pages.ticket.form.sort.tooltip': '숫자가 작은 것이 앞에 옵니다',
  'pages.ticket.action.handle': '처리',
  'pages.ticket.bool.true': '예',
  'pages.ticket.bool.false': '아니요',
  'pages.ticket.detail.form': '양식 내용',

  // 티켓 제출
  'pages.ticket.create.title': '티켓 제출',
  'pages.ticket.create.titleOf': '티켓 제출: {name}',
  'pages.ticket.create.empty':
    '제출할 수 있는 서비스가 없습니다. 관리자에게 티켓 템플릿 설정을 요청하세요',
  'pages.ticket.create.noDesc': '설명이 없습니다',
  'pages.ticket.create.submit': '제출',
  'pages.ticket.create.success': '티켓 {number}을(를) 제출했습니다',
  'pages.ticket.create.discard.title': '입력을 버리시겠습니까?',
  'pages.ticket.create.discard.description':
    '입력한 내용과 업로드한 첨부 파일은 저장되지 않습니다.',
  'pages.ticket.create.discard.ok': '버리기',
  'pages.ticket.attachment.label': '첨부 파일',
  'pages.ticket.attachment.upload': '업로드',
  'pages.ticket.attachment.hint': '파일당 5MB 이하, 최대 {max}개',
  'pages.ticket.attachment.hint.one': '파일은 1개만, 5MB 이하',
  'pages.ticket.attachment.tooLarge':
    "'{name}'이(가) 5MB를 초과해 업로드할 수 없습니다",
  'pages.ticket.attachment.tooMany':
    '첨부 파일은 최대 {max}개입니다. 초과한 파일은 업로드되지 않았습니다',

  // 댓글
  'pages.ticket.comment.placeholder': '보충 설명이나 진행 상황 공유…',
  'pages.ticket.comment.heading': '댓글',
  'pages.ticket.comment.empty': '댓글이 없습니다',
  'pages.ticket.comment.reply': '답장',
  'pages.ticket.comment.reply.placeholder': '{name}님에게 답장…',
  'pages.ticket.comment.post': '게시',
  'pages.ticket.comment.posted': '댓글을 게시했습니다',
  'pages.ticket.comment.rateLimited':
    '댓글을 너무 자주 보내고 있습니다. 1분 후 다시 시도해 주세요(1인당 분당 최대 30건)',

  // 서비스 카탈로그: 카테고리
  'pages.ticket.category.title': '카테고리 관리',
  'pages.ticket.category.create': '카테고리 생성',
  'pages.ticket.category.edit': '카테고리 편집',
  'pages.ticket.category.name': '카테고리 이름',
  'pages.ticket.category.tag.builtin': '기본 제공',
  'pages.ticket.category.templates': '템플릿 수',
  'pages.ticket.category.delete.title': '카테고리 삭제',
  'pages.ticket.category.delete.description':
    "'{name}' 카테고리를 삭제하시겠습니까? 카테고리에 템플릿(비활성화 포함)이 남아 있으면 삭제할 수 없습니다.",

  // 서비스 카탈로그: 템플릿
  'pages.ticket.template.create': '템플릿 생성',
  'pages.ticket.template.edit': '템플릿 편집',
  'pages.ticket.template.search.placeholder': '템플릿 이름',
  'pages.ticket.template.name': '템플릿 이름',
  'pages.ticket.template.tag.builtin': '기본 제공',
  'pages.ticket.template.category': '속한 카테고리',
  'pages.ticket.template.workflow': '승인 워크플로',
  'pages.ticket.template.workflow.tooltip':
    '티켓 제출 시 이 워크플로로 진행합니다. 게시되고 활성화된 워크플로만 표시됩니다',
  'pages.ticket.template.prefix': '번호 접두사',
  'pages.ticket.template.prefix.tooltip':
    '티켓 번호는 접두사-날짜-순번 형식입니다(예: REQ-20260101-0001)',
  'pages.ticket.template.prefix.pattern': '2-8자의 대문자',
  'pages.ticket.template.status.tooltip':
    '비활성화하면 이 템플릿으로 새 티켓을 제출할 수 없습니다. 기존 티켓에는 영향이 없습니다',
  'pages.ticket.template.description.tooltip':
    '티켓 제출 페이지의 서비스 목록에 표시되어 신청자가 올바른 서비스를 고르는 데 도움이 됩니다',
  'pages.ticket.template.formColumns': '양식 레이아웃',
  'pages.ticket.template.formColumns.1': '1열',
  'pages.ticket.template.formColumns.2': '2열',
  'pages.ticket.template.formColumns.tooltip':
    '티켓 작성 시 필드 배치 방식입니다. 1열은 한 줄에 필드 1개, 2열은 한 줄에 필드 2개입니다(여러 줄 텍스트는 기본적으로 한 줄 전체를 차지하며 필드별로 너비를 따로 설정할 수 있습니다). 변경은 이후 제출되는 티켓에만 적용됩니다',
  'pages.ticket.template.form': '양식 필드',
  'pages.ticket.template.form.tooltip':
    '신청자가 입력할 내용입니다. 변경은 이후 제출되는 티켓에만 적용됩니다',
  'pages.ticket.template.copy': '템플릿 복제',
  'pages.ticket.template.copy.name': '{name} 사본',
  'pages.ticket.template.icon': '아이콘',
  'pages.ticket.template.icon.tooltip':
    '티켓 제출 페이지의 템플릿 카드에 표시됩니다',
  'pages.ticket.submit.search.placeholder': '템플릿 이름 검색',
  'pages.ticket.submit.noMatch': '일치하는 템플릿이 없습니다',
  'pages.ticket.template.delete.title': '템플릿 삭제',
  'pages.ticket.template.delete.description':
    "'{name}' 템플릿을 삭제하시겠습니까? 이미 제출된 티켓에는 영향이 없습니다.",

  // 템플릿 양식 필드
  'pages.ticket.field.add': '필드 추가',
  'pages.ticket.field.edit': '필드 편집',
  'pages.ticket.field.empty':
    '아직 필드가 없습니다. 신청자는 제목과 우선순위만 입력합니다',
  'pages.ticket.field.code.tooltip':
    '워크플로의 분기 조건에서 form.필드 코드로 이 필드의 값을 참조합니다',
  'pages.ticket.field.code.pattern':
    '영문자로 시작하며 1-32자의 영문자·숫자·언더스코어',
  'pages.ticket.field.code.reserved':
    'priority는 예약된 필드 코드입니다(티켓 우선순위를 나타냄)',
  'pages.ticket.field.code.duplicate': '이미 사용 중인 필드 코드입니다',
  'pages.ticket.field.type.ref': '플랫폼 데이터',
  'pages.ticket.field.source': '데이터 소스',
  'pages.ticket.field.source.tooltip':
    '신청자가 플랫폼에 이미 있는 데이터에서 선택하며, 선택한 값은 양식과 함께 워크플로로 들어갑니다. 이후 대상의 이름이 바뀌거나 삭제되어도 티켓에는 당시의 이름이 표시됩니다',
  'pages.ticket.field.source.ci': '리소스',
  'pages.ticket.field.source.role': '역할',
  'pages.ticket.field.source.k8s_cluster': 'Kubernetes 클러스터',
  'pages.ticket.field.source.oncall_schedule': '온콜 스케줄',
  'pages.ticket.field.source.job_template': '작업 템플릿',
  'pages.ticket.handler.title': '처리와 자동 작업',
  'pages.ticket.handler.dept': '처리 부서',
  'pages.ticket.handler.dept.tooltip':
    "이런 티켓을 항상 처리하는 부서입니다. 워크플로에서 '처리 부서의 책임자'나 '처리 부서의 멤버' 규칙을 사용하면 이 부서의 책임자나 멤버가 처리합니다. 신청자에게는 보이지 않고 변경할 수도 없습니다",
  'pages.ticket.handler.dept.placeholder': '설정 안 함',
  'pages.ticket.action.kind': '승인 후',
  'pages.ticket.action.kind.tooltip':
    '워크플로가 승인되어 완료된 후 시스템이 자동 실행합니다. 결과는 댓글로 티켓에 기록되며, 실패하면 티켓 상세에 표시되어 수동 처리가 필요합니다',
  'pages.ticket.action.kind.none': '자동 작업 없음',
  'pages.ticket.action.kind.bind_role': '역할 자동 바인딩',
  'pages.ticket.action.roleField': '바인딩할 역할',
  'pages.ticket.action.roleField.tooltip':
    "양식의 이 필드에서 선택한 역할을 사용합니다. 필드는 '플랫폼 데이터' 유형이고 데이터 소스가 '역할'이어야 합니다",
  'pages.ticket.action.roleField.empty':
    "데이터 소스가 '역할'인 필드가 양식에 아직 없습니다",
  'pages.ticket.action.userField': '바인딩 대상',
  'pages.ticket.action.userField.tooltip':
    '양식의 이 사용자 필드에서 선택한 사람에게 바인딩합니다. 선택하지 않으면 신청자에게 바인딩합니다',
  'pages.ticket.action.userField.placeholder': '신청자',
  'pages.ticket.action.kind.cmdb_transition': '리소스 상태 자동 변경',
  'pages.ticket.action.ciField': '변경할 리소스',
  'pages.ticket.action.ciField.tooltip':
    "양식의 이 필드에서 선택한 리소스를 사용합니다. 필드는 '플랫폼 데이터' 유형이고 데이터 소스가 '리소스'여야 합니다",
  'pages.ticket.action.ciField.empty':
    "데이터 소스가 '리소스'인 필드가 양식에 아직 없습니다",
  'pages.ticket.action.targetStatus': '변경할 상태',
  'pages.ticket.action.targetStatus.tooltip':
    '승인 후 선택한 리소스를 이 상태로 전환합니다. 리소스의 현재 상태에서 전환할 수 없으면 작업이 실패하여 수동 처리가 필요하며, 이미 이 상태인 리소스는 변경되지 않습니다',
  'pages.ticket.action.status.pending':
    '승인되었으며 시스템이 후속 작업을 실행하고 있습니다',
  'pages.ticket.action.status.done': '후속 작업이 자동으로 완료되었습니다',
  'pages.ticket.action.status.failed':
    '승인되었지만 후속 작업이 자동으로 완료되지 않았습니다. 수동으로 처리해 주세요',
  'pages.ticket.field.refScope': '선택 범위',
  'pages.ticket.field.refScope.tooltip':
    "'아직 자신에게 없는 권한 신청' 같은 티켓에서는 '전체'를 선택하세요. 후보에는 이름만 표시되고 다른 내용은 표시되지 않습니다",
  'pages.ticket.field.refScope.own': '자신이 조회할 수 있는 것만 선택',
  'pages.ticket.field.refScope.all': '전체',
  'pages.ticket.field.refModels': '리소스 모델 제한',
  'pages.ticket.field.refModels.tooltip':
    "이 모델의 리소스만 선택할 수 있습니다. 제한하지 않으면 신청자가 모든 모델을 선택할 수 있습니다. 선택 범위가 '전체'일 때는 제한해야 합니다",
  'pages.ticket.field.refItems': '선택 가능한 역할 제한',
  'pages.ticket.field.refItems.tooltip':
    "이 역할만 선택할 수 있습니다. 제한하지 않으면 활성화된 모든 역할을 선택할 수 있습니다. 템플릿에 '승인 후 역할 자동 바인딩'을 설정했으면 제한해야 하며, 그렇지 않으면 활성화할 수 없습니다",
  'pages.ticket.field.preview': '양식 미리 보기',
  'pages.ticket.field.copy.name': '{name} 사본',
  'pages.ticket.field.multiple.suffix': '(다중 선택)',
  'pages.ticket.field.multiple.suffix.file': '(여러 개)',
  'pages.ticket.field.file.tooMany':
    '하나의 양식에 첨부 파일 필드는 최대 {max}개입니다',
  'pages.ticket.field.usage':
    "워크플로 노드 '{nodes}'이(가) 이 필드를 참조하고 있습니다(양식 권한, 분기 조건 또는 담당자 규칙). 필드 코드를 변경하거나 삭제하면 이 설정들은 더 이상 적용되지 않습니다.",
  'pages.ticket.field.condition.dropped':
    '{n}개 필드의 표시 조건이 더 이상 성립하지 않아 자동으로 제거했습니다',
  'pages.ticket.field.delete.dependents':
    "필드 '{names}'의 표시 조건이 이 필드에 의존하여, 삭제하면 해당 조건도 함께 제거됩니다.",
  'pages.ticket.field.insertBelow': '아래에 필드 삽입',
  'pages.ticket.field.drag': '드래그하여 정렬',
  'pages.ticket.field.search': '필드 이름 또는 필드 코드 검색',
  'pages.ticket.field.search.empty': '일치하는 필드가 없습니다',
  'pages.ticket.field.tag.condition': '조건부',
  'pages.ticket.field.tag.condition.tip': "'{field}'이(가) {values}일 때 표시",
  'pages.ticket.field.tag.default': '초기값',
  'pages.ticket.field.tag.default.tip': '초기값: {value}',
  'pages.ticket.field.group.split':
    "그룹 '{names}'의 필드가 다른 필드에 의해 나뉘어 있어 양식에 같은 이름의 그룹 제목이 여러 번 나타납니다.",
  'pages.ticket.field.group.merge': '같은 그룹 필드 모으기',
  'pages.ticket.field.group.rename': '그룹 이름 변경',
  'pages.ticket.field.group.rename.tip':
    '이 그룹의 모든 필드가 함께 변경됩니다. 비워 두면 그룹이 해제됩니다.',
  'pages.ticket.field.moveUp': '위로 이동',
  'pages.ticket.field.moveDown': '아래로 이동',
  'pages.ticket.field.delete.title': '필드 삭제',
  'pages.ticket.field.delete.description': "'{name}' 필드를 삭제하시겠습니까?",

  // SLA, 연결 리소스, 양식 수정, 평가와 통계
  'menu.ticket.stats': '티켓 통계',
  'pages.ticket.column.sla': 'SLA',
  'pages.ticket.filter.overdue': '기한 초과만 보기',
  'pages.ticket.span.dh': '{d}일 {h}시간',
  'pages.ticket.span.hm': '{h}시간 {m}분',
  'pages.ticket.span.m': '{m}분',
  'pages.ticket.sla.title': 'SLA',
  'pages.ticket.sla.response': '응답 기한',
  'pages.ticket.sla.resolve': '해결 기한',
  'pages.ticket.sla.unit': '단위',
  'pages.ticket.sla.unit.minute': '분',
  'pages.ticket.sla.unit.hour': '시간',
  'pages.ticket.sla.unit.day': '일',
  'pages.ticket.sla.unset': '없음',
  'pages.ticket.sla.workTime': '근무 시간 기준',
  'pages.ticket.sla.hint':
    '체크한 우선순위에만 기한이 적용됩니다. 응답은 담당자의 첫 처리, 해결은 티켓 종료를 뜻합니다. 근무 시간은 워크플로에 설정된 업무 캘린더 기준으로 계산됩니다',
  'pages.ticket.sla.incomplete':
    '체크한 우선순위에는 응답 기한 또는 해결 기한을 설정해야 합니다',
  'pages.ticket.sla.inverted':
    '해결 기한이 응답 기한보다 짧은 우선순위가 있습니다. 반대로 입력하지 않았는지 확인하세요',
  'pages.ticket.sla.escalate': '기한 초과 에스컬레이션 알림',
  'pages.ticket.sla.escalate.tooltip':
    '티켓이 응답 또는 해결 기한을 넘기면 현재 담당자 외에 이 사람들에게도 알립니다',
  'pages.ticket.sla.escalate.placeholder': '추가로 알릴 사람 선택(생략 가능)',
  'pages.ticket.sla.none': '미설정',
  'pages.ticket.sla.state.met': '달성',
  'pages.ticket.sla.state.ok': '정상',
  'pages.ticket.sla.state.breached': '기한 초과',
  'pages.ticket.sla.state.running': '{left} 남음',
  'pages.ticket.ciLink.title': '연결 리소스',
  'pages.ticket.ciLink.label': '제출 시 CMDB 리소스 연결',
  'pages.ticket.ciLink.tooltip':
    '신청자는 자신이 조회할 수 있는 리소스만 연결할 수 있습니다. 필수로 설정하면 리소스 조회 권한이 없는 사람은 이 서비스를 제출할 수 없습니다',
  'pages.ticket.ciLink.0': '연결 안 함',
  'pages.ticket.ciLink.1': '선택',
  'pages.ticket.ciLink.2': '필수',
  'pages.ticket.resource.label': '연결 리소스',
  'pages.ticket.resource.placeholder': '이름을 입력해 리소스 검색',
  'pages.ticket.create.ci.blocked':
    '이 서비스는 CMDB 리소스 연결이 필요하지만 리소스 조회 권한이 없어 제출할 수 없습니다. 관리자에게 권한을 요청하세요',
  'pages.ticket.form.edit': '양식 수정',
  'pages.ticket.form.missing': '승인 전에 먼저 입력해야 합니다: {fields}',
  'pages.ticket.rating.label': '만족도',
  'pages.ticket.rating.prompt':
    '티켓이 종료되었습니다. 이번 서비스를 평가해 주세요',
  'pages.ticket.rating.placeholder':
    '좋았던 점이나 개선할 점을 적어 주세요(선택)',
  'pages.ticket.rating.submit': '평가 제출',
  'pages.ticket.rating.done': '평가해 주셔서 감사합니다',
  'pages.ticket.rating.todo': '미평가',
  'pages.ticket.stats.total': '티켓 총수',
  'pages.ticket.stats.processing': '처리 중',
  'pages.ticket.stats.avgResolve': '평균 처리 시간',
  'pages.ticket.stats.responseSla': '응답 SLA 달성률',
  'pages.ticket.stats.resolveSla': '해결 SLA 달성률',
  'pages.ticket.stats.rating': '평균 만족도(평가 {n}건)',
  'pages.ticket.stats.processing.tip':
    '현재 처리 중인 티켓입니다. 제출 시각은 제한하지 않습니다',
  'pages.ticket.stats.trend': '일별 추세',
  'pages.ticket.stats.created': '제출',
  'pages.ticket.stats.closed': '종료',
  'pages.ticket.stats.byStatus': '상태 분포',
  'pages.ticket.stats.byPriority': '우선순위 분포',
  'pages.ticket.stats.byTemplate': '서비스 Top 10',
  'pages.ticket.separator': ', ',
};
