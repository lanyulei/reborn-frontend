export default {
  'component.langDropdown.label': '언어 전환',
  'component.deptSelect.disabled': '{name}(비활성화)',
  'component.userDeptTags.primary': '주 부서',
  // 字段类型（全站统一的名称）
  'component.schemaForm.type.string': '한 줄 텍스트',
  'component.schemaForm.type.text': '여러 줄 텍스트',
  'component.schemaForm.type.int': '정수',
  'component.schemaForm.type.float': '소수',
  'component.schemaForm.type.bool': '예 / 아니요',
  'component.schemaForm.type.enum': '드롭다운',
  'component.schemaForm.type.datetime': '날짜 및 시간',
  'component.schemaForm.type.user': '사용자',
  'component.schemaForm.type.dept': '부서',
  'component.schemaForm.type.file': '첨부파일',
  'component.schemaForm.type.json': 'JSON',
  'component.schemaForm.type.ip': 'IP 주소',
  'component.schemaForm.type.ref': '리소스 참조',
  // 字段配置
  'component.schemaForm.field.name': '필드 이름',
  'component.schemaForm.field.code': '필드 코드',
  'component.schemaForm.field.type': '필드 유형',
  'component.schemaForm.field.required': '필수',
  'component.schemaForm.field.options': '선택 항목',
  'component.schemaForm.field.options.placeholder': '입력 후 Enter 키로 추가',
  'component.schemaForm.field.options.invalid':
    '각 선택 항목은 1-{max}자여야 합니다',
  'component.schemaForm.field.options.tooltip':
    '저장과 필터에는 항상 실제 값을 사용합니다. 표시값은 화면 표시에만 사용됩니다',
  'component.schemaForm.field.options.add': '선택 항목 추가',
  'component.schemaForm.field.options.value': '실제 값',
  'component.schemaForm.field.options.label': '표시값',
  'component.schemaForm.field.options.label.tip':
    '설정하면 화면에 표시값이 우선 표시되고, 비워 두면 실제 값이 표시됩니다',
  'component.schemaForm.field.refModel': '참조할 모델',
  'component.schemaForm.field.min': '최솟값',
  'component.schemaForm.field.max': '최댓값',
  'component.schemaForm.field.max.invalid':
    '최댓값은 최솟값보다 작을 수 없습니다',
  'component.schemaForm.field.minLen': '최소 길이',
  'component.schemaForm.field.maxLen': '최대 길이',
  'component.schemaForm.field.pattern': '형식 검사(정규식)',
  'component.schemaForm.field.pattern.tooltip':
    '입력한 내용이 이 정규식과 일치해야 하며, 비워 두면 검사하지 않습니다',
  'component.schemaForm.field.pattern.invalid': '정규식이 올바르지 않습니다',
  'component.schemaForm.field.description': '입력 안내',
  'component.schemaForm.type.date': '날짜',
  'component.schemaForm.format.email.invalid':
    '유효한 이메일 주소를 입력해 주세요',
  'component.schemaForm.format.phone.invalid':
    '유효한 전화번호를 입력해 주세요',
  'component.schemaForm.format.url.invalid':
    'http:// 또는 https://로 시작하는 링크를 입력해 주세요',
  'component.schemaForm.field.multiple': '다중 선택 허용',
  'component.schemaForm.field.multiple.file': '여러 파일 허용',
  'component.schemaForm.field.format': '내용 형식',
  'component.schemaForm.field.format.none': '제한 없음',
  'component.schemaForm.field.format.email': '이메일',
  'component.schemaForm.field.format.phone': '전화',
  'component.schemaForm.field.format.url': '링크',
  'component.schemaForm.field.unit': '단위',
  'component.schemaForm.field.unit.placeholder': '예: GB, 위안',
  'component.schemaForm.field.precision': '소수 자릿수',
  'component.schemaForm.field.placeholder': '입력 힌트',
  'component.schemaForm.field.placeholder.tooltip':
    '입력창에 표시되는 회색 예시 텍스트',
  'component.schemaForm.field.defaultValue': '초기값',
  'component.schemaForm.field.defaultValue.tooltip':
    '입력 시 미리 채워지는 값이며 변경할 수 있습니다',
  'component.schemaForm.field.bool.true': '예',
  'component.schemaForm.field.bool.false': '아니요',
  'component.schemaForm.field.width': '필드 너비',
  'component.schemaForm.field.width.tooltip':
    '2열 레이아웃에서만 적용됩니다. 기본값: 여러 줄 텍스트는 한 줄 전체, 나머지 필드는 반 줄',
  'component.schemaForm.field.width.auto': '기본',
  'component.schemaForm.field.width.full': '한 줄 전체',
  'component.schemaForm.field.width.half': '반 줄',
  'component.schemaForm.field.group': '소속 그룹',
  'component.schemaForm.field.group.tooltip':
    '인접한 같은 그룹의 필드는 같은 소제목 아래 묶입니다',
  'component.schemaForm.field.group.placeholder': '그룹 이름을 입력하거나 선택',
  'component.schemaForm.field.showWhen': '표시 조건',
  'component.schemaForm.field.showWhen.tooltip':
    '앞선 필드가 지정한 값 중 하나를 선택한 경우에만 표시되며, 숨겨진 동안에는 필수가 아닙니다',
  'component.schemaForm.field.showWhen.field': '항상 표시',
  'component.schemaForm.field.showWhen.values': '값이',
  'component.schemaForm.field.showWhen.values.required': '값을 선택해 주세요',
  'component.schemaForm.field.options.duplicate':
    "실제 값 '{value}'이(가) 중복됩니다",
  'component.schemaForm.field.options.bulk': '일괄 추가',
  'component.schemaForm.field.options.bulk.tip':
    "한 줄에 선택 항목 하나씩. 표시값이 필요하면 '실제 값|표시값' 형식으로 입력합니다. 이미 있는 실제 값은 건너뜁니다.",
  'component.schemaForm.field.options.bulk.overflow':
    '선택 항목은 최대 {max}개이며, 초과한 {n}개는 추가하지 않았습니다',
  'component.schemaForm.field.pattern.unsupported':
    '룩어라운드((?=…), (?!…) 등)와 역참조(\\1 등)는 지원하지 않습니다',
  'component.schemaForm.field.defaultValue.range':
    '초기값이 최솟값과 최댓값 범위를 벗어났습니다',
  'component.schemaForm.field.defaultValue.length':
    '초기값 길이가 길이 제한에 맞지 않습니다',
  'component.schemaForm.field.defaultValue.pattern':
    '초기값이 형식 검사 정규식과 일치하지 않습니다',
  'component.schemaForm.json.invalid': '유효한 JSON이어야 합니다',
  'component.schemaForm.ip.invalid': '유효한 IP 주소여야 합니다',

  // 流程设计器
  'component.flow.start': '신청자',
  'component.flow.start.hint': '제출 후 워크플로가 시작됩니다',
  'component.flow.finish': '워크플로 종료',
  'component.flow.add': '노드 추가',
  'component.flow.add.task': '승인자',
  'component.flow.add.cc': '참조',
  'component.flow.add.exclusive': '조건 분기',
  'component.flow.add.parallel': '병렬 분기',
  'component.flow.node.task': '승인',
  'component.flow.node.cc': '참조',
  'component.flow.node.task.empty': '승인자를 설정해 주세요',
  'component.flow.node.cc.empty': '참조자를 설정해 주세요',
  'component.flow.group.exclusive': '조건 분기',
  'component.flow.group.parallel': '병렬 분기',
  'component.flow.group.exclusive.add': '조건 추가',
  'component.flow.group.parallel.add': '분기 추가',
  'component.flow.branch.name': '분기 {n}',
  'component.flow.branch.default': '그 외의 경우',
  'component.flow.branch.default.hint':
    '다른 조건이 모두 맞지 않을 때 진행합니다',
  'component.flow.branch.default.desc':
    '다른 조건이 모두 맞지 않을 때 이 분기가 사용되며 삭제할 수 없습니다.',
  'component.flow.branch.parallel.hint': '다른 분기와 동시에 진행됩니다',
  'component.flow.branch.parallel.desc':
    '병렬 분기는 동시에 진행되며 모두 완료되어야 다음으로 진행합니다.',
  'component.flow.branch.condition.empty': '조건을 설정해 주세요',
  'component.flow.end.join': '병합 후 계속',
  'component.flow.end.finish': '워크플로 종료',
  'component.flow.end.jump': '이동: {name}',
  'component.flow.panel.task': '승인자 설정',
  'component.flow.panel.cc': '참조 설정',
  'component.flow.panel.branch': '분기 설정',
  'component.flow.field.name': '노드 이름',
  'component.flow.field.branchName': '분기 이름',
  'component.flow.field.assignee.task': '승인자',
  'component.flow.field.assignee.cc': '참조자',
  'component.flow.field.assignee.tooltip':
    '여러 규칙을 추가할 수 있으며 결과는 통합 후 중복 제거됩니다',
  'component.flow.field.mode': '여러 명의 승인 방식',
  'component.flow.field.mode.tooltip':
    '1명 승인: 한 명만 승인하면 충분. 전원 승인: 모두 승인해야 함. 순차 승인: 순서대로 한 명씩 처리',
  'component.flow.field.onEmpty': '담당자가 없을 때',
  'component.flow.field.onEmpty.tooltip':
    "규칙으로 사용 가능한 사용자를 찾지 못했을 때의 처리 방식입니다. 워크플로 중단: 워크플로가 이 노드에 들어가지 않고 자동으로 통과하지도 않으며, 신청이나 이전 단계 처리가 담당자를 찾지 못해 실패합니다. 타이머 만료, 시간 초과 자동 처리 등으로 여기에 도달한 경우 워크플로 상세의 '대기 중'에 '처리 필요' 항목이 나타납니다. 자동 건너뛰기: 이 노드를 건너뛰고 계속 진행하며 이 단계 승인은 통과로 간주됩니다",
  'component.flow.field.rejectTo': '거부 후',
  'component.flow.field.rejectTo.placeholder': '워크플로 종료(거부됨)',
  'component.flow.field.rejectTo.tooltip':
    "선택하지 않으면 워크플로가 '거부됨'으로 종료됩니다. 노드를 선택하면 해당 노드로 되돌려 다시 처리합니다",
  'component.flow.field.condition': '진입 조건',
  'component.flow.field.condition.tooltip':
    '분기를 왼쪽에서 오른쪽 순으로 판정하며 처음으로 맞는 분기가 적용됩니다',
  'component.flow.field.end': '분기 통과 후',
  'component.flow.field.end.tooltip':
    '이동으로 앞선 노드로 되돌아가 재처리할 수 있습니다. 이동할 수 있는 노드는 같은 병렬 분기 안으로 제한됩니다',
  'component.flow.mode.any': '1명 승인',
  'component.flow.mode.all': '전원 승인',
  'component.flow.mode.sequential': '순차 승인',
  'component.flow.onEmpty.skip': '자동 건너뛰기',
  'component.flow.onEmpty.admin': '워크플로 관리자에게 전달',
  'component.flow.onEmpty.block': '워크플로 중단',
  'component.flow.rule.add': '규칙 추가',
  'component.flow.rule.user': '지정 멤버',
  'component.flow.rule.role': '지정 역할',
  'component.flow.rule.initiator': '신청자 본인',
  'component.flow.rule.deptLeader': '부서 책임자',
  'component.flow.rule.deptLeaderOf': '지정 부서의 책임자',
  'component.flow.rule.formUser': '양식의 사용자',
  'component.flow.rule.formDeptLeader': '양식 부서의 책임자',
  'component.flow.rule.formOncall': '양식 온콜 스케줄의 담당자',
  'component.flow.rule.oncall': '온콜 담당자',
  'component.flow.rule.oncall.group': '온콜 그룹 선택',
  'component.flow.rule.oncall.schedule': '스케줄 선택',
  'component.flow.rule.oncall.disabled': '{name}(비활성화)',
  'component.flow.rule.oncall.text': '온콜 담당자: {group} / {schedule}',
  'component.flow.rule.oncall.skipHint':
    "스케줄에 빈 구간이 있거나 비활성화되었거나 담당자가 신청자 본인이면 담당자가 없습니다. '자동 건너뛰기'를 선택하면 이 단계 승인을 바로 건너뜁니다",
  'component.flow.rule.user.placeholder': '멤버 검색 후 선택',
  'component.flow.rule.role.placeholder': '역할 선택',
  'component.flow.rule.role.text': '역할: {names}',
  'component.flow.rule.initiator.hint': '신청자 본인이 처리합니다',
  'component.flow.rule.superAdmin': '시스템 관리자',
  'component.flow.rule.superAdmin.hint':
    '현재 모든 슈퍼 관리자가 처리합니다. 계정, 역할, 부서를 미리 설정할 필요가 없습니다',
  'component.flow.rule.handlerDeptLeader': '처리 부서의 책임자',
  'component.flow.rule.handlerDeptLeader.hint':
    '티켓 템플릿에 설정된 처리 부서의 책임자가 처리합니다. 해당 부서에 책임자가 없으면 상위 부서를 찾습니다',
  'component.flow.rule.deptMember': '지정 부서의 멤버',
  'component.flow.rule.deptMember.text': '{name}의 멤버',
  'component.flow.rule.formDeptMember': '양식 부서의 멤버',
  'component.flow.rule.formDeptMember.text': '양식 부서의 멤버: {field}',
  'component.flow.rule.handlerDeptMember': '처리 부서의 멤버',
  'component.flow.rule.handlerDeptMember.hint':
    '티켓 템플릿에 설정된 처리 부서의 모든 멤버가 처리하며 한 명만 처리하면 됩니다',
  'component.flow.rule.member.includeSub': '하위 부서 포함',
  'component.flow.rule.member.includeSub.tooltip':
    '모든 하위 부서의 멤버를 포함합니다. 작업 하나의 담당자는 최대 100명이며 초과분은 알림을 받지 못합니다',
  'component.flow.rule.member.excludeInitiator': '신청자 제외',
  'component.flow.rule.member.excludeInitiator.tooltip':
    '승인 단계용입니다: 신청자 본인은 처리할 수 없습니다',
  'component.flow.rule.deptLeader.prefix': '위로 ',
  'component.flow.rule.deptLeader.suffix': '번째',
  'component.flow.rule.deptLeader.direct': '신청자 부서의 책임자',
  'component.flow.rule.deptLeader.text': '위로 {level}번째 부서의 책임자',
  'component.flow.rule.deptLeader.hint':
    '1번째는 신청자의 소속 부서입니다. 해당 단계에 책임자가 없거나 책임자가 신청자 본인이면 계속 위로 올라가 찾습니다',
  'component.flow.rule.deptLeaderOf.placeholder': '부서 선택',
  'component.flow.rule.deptLeaderOf.text': '{name} 책임자',
  'component.flow.rule.field.placeholder': '양식 필드',
  'component.flow.rule.formUser.text': '양식 사용자: {field}',
  'component.flow.rule.formDeptLeader.text': '양식 부서 책임자: {field}',
  'component.flow.rule.formOncall.text': '양식 온콜 담당자: {field}',
  'component.flow.condition.builder': '조건 설정',
  'component.flow.condition.expr': '표현식',
  'component.flow.condition.expr.hint':
    '결과가 불리언이어야 하는 CEL 표현식입니다. form.필드로 양식 데이터를 참조합니다.',
  'component.flow.condition.and': '모두 만족',
  'component.flow.condition.or': '하나라도 만족',
  'component.flow.condition.and.sep': ' 그리고 ',
  'component.flow.condition.or.sep': ' 또는 ',
  'component.flow.condition.field': '필드',
  'component.flow.condition.value': '값',
  'component.flow.condition.add': '조건 추가',
  'component.flow.condition.op.==': '같음',
  'component.flow.condition.op.!=': '같지 않음',
  'component.flow.condition.op.>': '보다 큼',
  'component.flow.condition.op.>=': '이상',
  'component.flow.condition.op.<': '보다 작음',
  'component.flow.condition.op.<=': '이하',
  'component.flow.condition.op.contains': '포함',
  'component.flow.remove.node.title': '노드 삭제',
  'component.flow.remove.node.content':
    "'{name}'을(를) 삭제할까요? 설정된 담당자도 함께 삭제됩니다.",
  'component.flow.remove.branch.title': '분기 삭제',
  'component.flow.remove.branch.content':
    "'{name}'을(를) 삭제할까요? 분기 안의 모든 노드도 함께 삭제됩니다.",
  'component.flow.condition.type': '값 유형',
  'component.flow.condition.type.auto': '자동',
  'component.flow.condition.type.string': '텍스트',
  'component.flow.condition.type.number': '숫자',
  'component.flow.condition.type.bool': '불리언',
  'component.flow.condition.contains.text': '{field}가 {value} 포함',

  // 流程校验问题（按后端问题码）
  'component.flow.issue.ASSIGNEE_MISSING': '담당자가 설정되지 않았습니다',
  'component.flow.issue.ASSIGNEE_RULE_INVALID':
    '담당자 규칙이 완전하지 않습니다',
  'component.flow.issue.ASSIGNEE_TOO_MANY': '담당자 규칙이 너무 많습니다',
  'component.flow.issue.CONDITION_MISSING': '진입 조건이 설정되지 않았습니다',
  'component.flow.issue.CONDITION_INVALID': '조건식이 잘못되었습니다',
  'component.flow.issue.CONDITION_TOO_LONG': '조건식이 너무 깁니다',
  'component.flow.issue.GRAPH_INVALID':
    '저장된 초안이 올바른 워크플로 그래프가 아닙니다',
  'component.flow.issue.GRAPH_SIZE':
    '워크플로의 노드나 연결 수가 한도를 초과했습니다',
  'component.flow.issue.NODE_ID_INVALID': '노드 ID 형식이 올바르지 않습니다',
  'component.flow.issue.NODE_ID_DUPLICATE': '노드 ID가 중복됩니다',
  'component.flow.issue.NODE_TYPE_UNKNOWN': '지원하지 않는 노드 유형입니다',
  'component.flow.issue.START_COUNT':
    '워크플로에는 시작 노드가 정확히 하나만 있어야 합니다',
  'component.flow.issue.END_MISSING': '워크플로에 종료 노드가 없습니다',
  'component.flow.issue.ADMINS_INVALID':
    '워크플로 관리자 설정이 올바르지 않거나 인원이 한도를 초과합니다',
  'component.flow.issue.ADMINS_REQUIRED':
    "노드가 '워크플로 관리자에게 전달'로 설정되어 있지만 워크플로 관리자가 아직 설정되지 않았습니다",
  'component.flow.issue.EDGE_ID_INVALID': '연결 ID 형식이 올바르지 않습니다',
  'component.flow.issue.EDGE_ID_DUPLICATE': '연결 ID가 중복됩니다',
  'component.flow.issue.EDGE_ENDPOINT_MISSING':
    '연결이 가리키는 노드가 없습니다',
  'component.flow.issue.EDGE_SELF_LOOP':
    '이 분기는 자기 자신의 마지막 노드로 이동합니다. 다른 대상을 선택해 주세요',
  'component.flow.issue.CONDITION_NOT_ALLOWED':
    '조건을 설정할 수 있는 것은 조건 분기와 포괄 분기뿐입니다',
  'component.flow.issue.START_DEGREE':
    '시작 노드 다음에는 정확히 하나의 노드만 연결되어야 합니다',
  'component.flow.issue.END_DEGREE':
    '워크플로 종료에 도달하는 경로가 없습니다: 모든 분기가 다른 곳으로 이동했습니다',
  'component.flow.issue.TASK_DEGREE': '이 노드의 앞뒤 연결이 완전하지 않습니다',
  'component.flow.issue.ON_REJECT_NOT_ALLOWED':
    '거부 후 대상을 설정할 수 있는 것은 수동 작업뿐입니다',
  'component.flow.issue.GATEWAY_DEGREE': '분기 그룹의 연결이 완전하지 않습니다',
  'component.flow.issue.DEFAULT_WITH_CONDITION':
    '기본 분기에는 조건을 설정할 수 없습니다',
  'component.flow.issue.DEFAULT_BRANCH':
    '조건 분기 그룹에는 기본 분기가 정확히 하나만 있어야 합니다',
  'component.flow.issue.ASSIGNEE_MODE': '지원하지 않는 다중 담당 방식입니다',
  'component.flow.issue.ASSIGNEE_ON_EMPTY':
    "지원하지 않는 '담당자 없음' 정책입니다",
  'component.flow.issue.ASSIGNEE_RULE_UNKNOWN':
    '지원하지 않는 담당자 규칙입니다',
  'component.flow.issue.JOIN_NOT_ALLOWED':
    '병합을 지정할 수 있는 것은 병렬 / 포괄 분기의 갈림뿐입니다',
  'component.flow.issue.JOIN_MISSING':
    '병렬 / 포괄 분기에 짝이 되는 병합이 없습니다',
  'component.flow.issue.JOIN_SHARED':
    '하나의 병합은 하나의 갈림하고만 짝이 될 수 있습니다',
  'component.flow.issue.JOIN_MISMATCH':
    '갈림의 분기 수와 병합의 입구 수가 일치하지 않습니다',
  'component.flow.issue.JOIN_UNPAIRED':
    '입구가 여러 개인 병렬 병합은 갈림과 짝을 이뤄야 합니다',
  'component.flow.issue.PARALLEL_CROSS':
    '연결이 서로 다른 두 병렬 분기를 잇을 수 없습니다',
  'component.flow.issue.JOIN_OUTSIDE':
    '중첩된 분기 그룹의 병합은 바깥 병렬 분기 안에 있어야 합니다',
  'component.flow.condition.incomplete':
    "조건 행이 절반만 채워져 있습니다(필드 또는 값 누락): 채우거나 삭제해야 조건이 적용됩니다. 빈 텍스트와 비교하려면 값 유형을 '텍스트'로 선택해 주세요",
  'component.flow.issue.EDGE_DUPLICATE':
    '같은 분기 그룹에 빈 분기가 여러 개 있습니다. 병합하거나 삭제해 주세요',
  'component.flow.issue.UNREACHABLE':
    '이 노드에 도달할 수 없습니다: 앞선 분기가 모두 이동했거나 종료되었습니다',
  'component.flow.issue.DEAD_END':
    '이 노드 이후로는 워크플로 종료에 도달할 수 없습니다',
  'component.flow.issue.AUTO_LOOP':
    '승인 노드를 하나도 거치지 않는 순환이 있습니다',
  'component.flow.issue.ON_REJECT_TARGET': '거부 후 대상이 유효하지 않습니다',
  'component.flow.issue.ON_REJECT_REGION':
    '거부 후 대상은 같은 병렬 분기 안에 있어야 합니다',
  'component.flow.issue.PARALLEL_ENTRY':
    '병렬 분기 안을 외부에서 이동해 들어올 수 없습니다',
  'component.flow.issue.PARALLEL_ESCAPE':
    '병렬 분기는 모두 병합 지점에 도달해야 하며 도중에 끝나거나 벗어날 수 없습니다',
  'component.flow.issue.PARALLEL_OVERLAP':
    '병렬 분기끼리는 서로 이동할 수 없습니다',
  'component.flow.issue.NODE_NAME_TOO_LONG': '노드 이름이 너무 깁니다',
  'component.flow.copy': '복사',
  'component.flow.group.copy': '분기 그룹 전체 복사',
  'component.flow.group.collapse': '접기',
  'component.flow.group.expand': '분기 펼치기',
  'component.flow.group.collapsed': '분기 {branches}개 · 노드 {nodes}개',
  'component.flow.group.collapsed.issues':
    '분기 안에 문제 {n}건이 있습니다. 펼쳐서 확인',
  'component.flow.add.inclusive': '포괄 분기',
  'component.flow.add.timer': '타이머 / 대기',
  'component.flow.add.service': '자동 작업',
  'component.flow.add.sub': '하위 프로세스',
  'component.flow.node.timer': '대기',
  'component.flow.node.service': '자동 작업',
  'component.flow.node.sub': '하위 프로세스',
  'component.flow.node.timer.empty': '대기 방식을 설정해 주세요',
  'component.flow.node.service.empty': 'Webhook 엔드포인트를 선택해 주세요',
  'component.flow.node.sub.empty': '시작할 워크플로를 선택해 주세요',
  'component.flow.panel.timer': '타이머 / 대기 설정',
  'component.flow.panel.service': '자동 작업 설정',
  'component.flow.panel.sub': '하위 프로세스 설정',
  'component.flow.group.inclusive': '포괄 분기',
  'component.flow.group.inclusive.add': '조건 추가',
  'component.flow.branch.inclusive.desc':
    '조건이 참인 분기는 모두 진행합니다. 진행한 분기가 모두 끝나야 병합되어 계속하므로, 분기 끝에서 이동하거나 워크플로를 종료할 수 없습니다.',
  'component.flow.branch.default.hint.inclusive':
    '다른 조건이 모두 거짓일 때 진행합니다',
  'component.flow.branch.default.desc.inclusive':
    '다른 분기의 조건이 모두 거짓일 때 이 분기가 사용됩니다(하나라도 참이면 진행하지 않습니다).',
  'component.flow.unit.minute': '분',
  'component.flow.unit.hour': '시간',
  'component.flow.unit.day': '일',
  'component.flow.duration.minute': '{n}분',
  'component.flow.duration.hour': '{n}시간',
  'component.flow.duration.day': '{n}일',
  'component.flow.duration.minute.work': '근무 {n}분',
  'component.flow.duration.hour.work': '근무 {n}시간',
  'component.flow.duration.day.work': '근무 {n}일',
  'component.flow.duration.workTime': '근무 시간 기준',
  'component.flow.timer.delay': '지연',
  'component.flow.timer.until': '지정 시각까지',
  'component.flow.timer.signal': '외부 신호 대기',
  'component.flow.timer.delay.text': '{duration} 대기',
  'component.flow.timer.until.text': '양식 필드 {field}의 시각까지 대기',
  'component.flow.timer.signal.text': '신호 {signal} 대기',
  'component.flow.service.text': '{name} 호출',
  'component.flow.sub.text': '{name} 시작',
  'component.flow.timeout.text': '제한 시간 {duration}',
  'component.flow.timeout.remind': '담당자에게만 알림',
  'component.flow.timeout.approve': '자동 승인',
  'component.flow.timeout.reject': '자동 거부',
  'component.flow.timeout.admin': '워크플로 관리자에게 전달',
  'component.flow.field.timerMode': '대기 방식',
  'component.flow.field.duration': '대기 시간',
  'component.flow.field.untilField': '시각이 들어 있는 양식 필드',
  'component.flow.field.untilField.extra':
    '필드 값은 날짜 및 시간이어야 하며, 가져올 수 없거나 지난 시각이면 대기하지 않고 바로 계속합니다.',
  'component.flow.field.signal': '신호 이름',
  'component.flow.field.signal.extra':
    '외부 시스템이나 관리자가 같은 이름의 신호를 보낼 때까지 워크플로가 여기서 멈춥니다.',
  'component.flow.field.signal.pattern':
    '영문자로 시작하며 1-64자의 영문자·숫자·점·밑줄·하이픈',
  'component.flow.field.webhook': 'Webhook 엔드포인트',
  'component.flow.field.webhook.placeholder': '호출할 엔드포인트 선택',
  'component.flow.field.webhook.extra':
    "이 노드에 도달하면 자동으로 호출되며 성공 시 계속합니다. 실패하면 재시도하고, 여러 번 실패하면 멈춰 관리자의 처리를 기다립니다. 엔드포인트는 '워크플로 설정'에서 관리합니다.",
  'component.flow.field.webhook.disabled': '{name}(비활성화)',
  'component.flow.field.webhook.warn.disabled':
    '선택한 엔드포인트가 비활성화되어 있어 워크플로가 여기서 실패합니다',
  'component.flow.field.webhook.warn.missing':
    '선택한 엔드포인트가 없거나 삭제되었습니다',
  'component.flow.field.subProcess': '하위 프로세스',
  'component.flow.field.subProcess.placeholder': '시작할 워크플로 선택',
  'component.flow.field.subProcess.extra':
    '이 노드에 도달하면 선택한 워크플로의 현재 게시 버전을 시작하고 종료를 기다립니다: 승인되면 계속하고, 거부 / 중단되면 이 워크플로도 함께 종료됩니다.',
  'component.flow.field.timeout': '처리 기한',
  'component.flow.field.timeout.tooltip':
    '기한까지 처리가 끝나지 않으면 선택한 동작을 실행합니다. 기한 전에 한 번 알림을 보낼 수도 있습니다',
  'component.flow.field.timeout.action': '기한 초과 시',
  'component.flow.field.timeout.remind': '기한 전 알림',
  'component.flow.issue.TIMER_INVALID':
    '대기 방식이 완전히 설정되지 않았습니다',
  'component.flow.issue.SERVICE_INVALID':
    'Webhook 엔드포인트가 선택되지 않았습니다',
  'component.flow.issue.SERVICE_WEBHOOK_MISSING':
    '선택한 Webhook 엔드포인트가 없거나 비활성화되었습니다',
  'component.flow.issue.SUBPROCESS_INVALID':
    '시작할 워크플로가 선택되지 않았습니다',
  'component.flow.issue.SUBPROCESS_MISSING': '선택한 하위 프로세스가 없습니다',
  'component.flow.field.permissions': '양식 권한',
  'component.flow.field.permissions.tooltip':
    "워크플로가 이 노드에 왔을 때 담당자가 각 양식 필드에 할 수 있는 작업을 설정합니다. 각 행에서 이 워크플로를 사용하는 템플릿 하나와 그 필드를 선택합니다. '모든 템플릿'은 전체 템플릿에 적용되고, 같은 필드를 특정 템플릿에서 따로 설정했다면 따로 설정한 값이 우선합니다. 나열되지 않은 필드는 읽기 전용으로 표시됩니다",
  'component.flow.field.permissions.allForms': '모든 템플릿',
  'component.flow.field.permissions.template': '양식 템플릿',
  'component.flow.field.permissions.select': '필드 선택',
  'component.flow.field.permissions.code': '필드 코드',
  'component.flow.field.permissions.add': '필드 권한 추가',
  'component.flow.field.permissions.invalid':
    '필드 코드는 영문자로 시작하고 영문자·숫자·밑줄로만 구성되어야 하며 같은 템플릿 안에서 중복될 수 없습니다',
  'component.flow.permission.readonly': '읽기 전용',
  'component.flow.permission.editable': '편집 가능',
  'component.flow.permission.required': '필수',
  'component.flow.permission.hidden': '숨김',
  'component.flow.issue.FORM_PERMISSION_INVALID':
    '양식 권한 설정이 올바르지 않습니다',
  'component.flow.issue.SUBPROCESS_CYCLE':
    '하위 프로세스가 다시 이 워크플로를 호출해 순환됩니다',
  'component.flow.issue.SUBPROCESS_SELF':
    '워크플로는 자기 자신을 하위 프로세스로 지정할 수 없습니다',
  'component.flow.issue.TIMEOUT_INVALID': '처리 기한 설정이 올바르지 않습니다',
  'component.flow.issue.TIMEOUT_NOT_ALLOWED':
    '처리 기한을 설정할 수 있는 것은 수동 작업뿐입니다',
  // 图标库（全站共用的图标选择器）
  'component.icon.select': '아이콘 선택',
  'component.icon.default': '기본',
  'component.icon.search': '아이콘 검색',
  'component.icon.empty': '일치하는 아이콘이 없습니다',
  'component.icon.group.infra': '인프라',
  'component.icon.group.office': '오피스 · 협업',
  'component.icon.group.general': '일반',
  'component.icon.server': '서버',
  'component.icon.vm': '가상 머신',
  'component.icon.network': '네트워크',
  'component.icon.switch': '스위치',
  'component.icon.router': '라우터',
  'component.icon.firewall': '방화벽',
  'component.icon.balancer': '로드 밸런서',
  'component.icon.cloud': '클라우드 리소스',
  'component.icon.cloud-server': '클라우드 서버',
  'component.icon.database': '데이터베이스',
  'component.icon.storage': '스토리지',
  'component.icon.chip': '칩 / 미들웨어',
  'component.icon.app': '앱',
  'component.icon.container': '컨테이너',
  'component.icon.cluster': '클러스터',
  'component.icon.service': '서비스',
  'component.icon.domain': '도메인',
  'component.icon.certificate': '인증서',
  'component.icon.key': '키',
  'component.icon.rack': '랙',
  'component.icon.datacenter': '데이터센터',
  'component.icon.monitor': '모니터링',
  'component.icon.queue': '메시지 큐',
  'component.icon.ticket': '티켓',
  'component.icon.calendar': '달력',
  'component.icon.clock': '시간',
  'component.icon.file': '문서',
  'component.icon.chat': '채팅',
  'component.icon.mail': '메일',
  'component.icon.phone': '휴대전화',
  'component.icon.bell': '알림',
  'component.icon.team': '팀',
  'component.icon.idcard': '계정',
  'component.icon.wallet': '비용',
  'component.icon.cart': '구매',
  'component.icon.truck': '물류',
  'component.icon.printer': '인쇄',
  'component.icon.laptop': '컴퓨터',
  'component.icon.book': '지식베이스',
  'component.icon.project': '프로젝트',
  'component.icon.business': '업무',
  'component.icon.user': '사용자',
  'component.icon.cube': '일반',
  'component.icon.sliders': '설정 변경',
  'component.icon.alert': '경보',
  'component.icon.lock': '권한',
  'component.icon.bug': '결함',
  'component.icon.rocket': '릴리스',
  'component.icon.tag': '태그',
  'component.icon.home': '홈',
  'component.icon.question': '문의',
  'component.chat.citation': '지식베이스 #{n}',

  // 流程设计器：起止节点名称（随图保存）与列表分隔符
  'component.flow.node.start': '시작',
  'component.flow.node.end': '종료',
  'component.flow.separator': ', ',

  // 通用终端组件（@/components/Terminal）
  'component.terminal.state.connecting': '연결 중',
  'component.terminal.state.open': '연결됨',
  'component.terminal.state.resuming': '재연결 중',
  'component.terminal.state.closed': '종료됨',
  'component.terminal.resuming': '연결이 끊겼습니다. 세션을 복구하는 중…',
  'component.terminal.resumed': '세션이 복구되었습니다',
  'component.terminal.lost': '세션이 끊겨 복구할 수 없습니다',
  'component.terminal.disconnected': '연결이 끊어졌습니다',
  'component.terminal.closed': '세션이 종료되었습니다',
  'component.terminal.end.clientClose': '클라이언트 종료',
  'component.terminal.end.idleTimeout': '유휴 시간 초과',
  'component.terminal.end.maxDuration': '최대 시간 도달',
  'component.terminal.end.detachTimeout': '연결 끊김 후 기한 내 복구 실패',
  'component.terminal.end.containerExit': '컨테이너 또는 셸 종료',
  'component.terminal.end.shutdown': '서비스 재시작',
  'component.terminal.end.error': '오류',
  'component.terminal.end.workspaceGone': '워크스페이스가 정리되었습니다',
  'component.stats.loadFailed': '불러오기 실패',
  'component.stats.loadFailedPartial': '일부 데이터를 불러오지 못했습니다',
  'component.stats.days': '최근 {n}일',
  'component.emptyGuide.go': '{dep}(으)로 이동',
};
