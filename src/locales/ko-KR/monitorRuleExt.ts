export default {
  'pages.monitor.rule.section.ci': '리소스 연결(CMDB)',
  'pages.monitor.rule.section.ci.summary':
    '연결 방식, 보강 레이블, 지정 리소스만 적용, 토폴로지 억제, 리소스 책임자 알림',
  'pages.monitor.rule.section.process': '이벤트 처리',
  'pages.monitor.rule.section.process.summary': '레이블 재작성, 조건 폐기',
  'pages.monitor.rule.section.actions': '이벤트 동작',
  'pages.monitor.rule.section.actions.summary':
    '자동 티켓 전환, 워크플로 시작, AI 요약',
  'pages.monitor.rule.fold.configured': '설정됨',
  'pages.monitor.rule.fold.default': '기본',
  'pages.monitor.rule.options.failed':
    '티켓 템플릿, 워크플로, CMDB 후보를 불러오지 못했습니다(권한이 없을 수 있음). 선택한 항목은 유지됩니다. 잠시 후 다시 시도하거나 관리자에게 문의하세요',
  'pages.monitor.rule.form.simulate': '시뮬레이션',
  'pages.monitor.rule.form.effectiveMode': '적용 방식',
  'pages.monitor.rule.form.effectiveMode.windows': '시간대로 지정',
  'pages.monitor.rule.form.effectiveMode.work_time': '근무 시간만',
  'pages.monitor.rule.form.effectiveMode.off_time': '근무 시간 외만',
  'pages.monitor.rule.form.effectiveMode.calendarHint':
    '워크플로 센터의 근무 캘린더 기준으로 판정합니다. 캘린더가 설정되지 않았으면 항상 적용됩니다',
  'pages.monitor.rule.form.escalation': '에스컬레이션 정책',
  'pages.monitor.rule.form.escalation.tooltip':
    '경보가 미확인·미복구 상태로 지속되면 단계적으로 더 많은 사람에게 알립니다. 비워 두면 에스컬레이션하지 않습니다. 전역 정책과 소속 그룹(상위 포함)의 정책에서 선택할 수 있습니다',
  'pages.monitor.rule.form.escalation.placeholder': '에스컬레이션 안 함',
  'pages.monitor.rule.form.escalation.needGroup': '먼저 규칙 그룹을 선택하세요',
  'pages.monitor.rule.form.escalation.global': '전역',
  'pages.monitor.rule.form.escalation.option': '{levels}단 · {mode}',
  'pages.monitor.rule.form.escalation.failed':
    '에스컬레이션 정책 후보를 불러오지 못했습니다(권한이 없을 수 있음). 선택한 항목은 유지됩니다. 잠시 후 다시 시도하거나 관리자에게 문의하세요',
  'pages.monitor.rule.form.escalation.cleared':
    '선택한 규칙 그룹이 기존 에스컬레이션 정책을 참조할 수 없어 비웠습니다. 다시 선택하세요',
  'pages.monitor.rule.ci.mode': '연결 방식',
  'pages.monitor.rule.ci.mode.default': '전역 기본',
  'pages.monitor.rule.ci.mode.custom': '사용자 지정',
  'pages.monitor.rule.ci.mode.off': '연결 안 함',
  'pages.monitor.rule.ci.mode.default.hint':
    'ident 레이블로 리소스 이름을, 이어서 instance 레이블로 리소스 IP를 대조합니다. 여러 개가 일치하면 연결하지 않습니다',
  'pages.monitor.rule.ci.mode.custom.hint':
    '지정한 이벤트 레이블로 리소스를 찾습니다. 여러 개가 일치하면 연결하지 않습니다',
  'pages.monitor.rule.ci.mode.tooltip':
    '레이블 값이 host:port 형태면 포트를 제외하고 대조하며, 대소문자를 구분하지 않습니다',
  'pages.monitor.rule.ci.mode.off.hint':
    '리소스를 연결하지 않으면 레이블 보강, 유지보수 중 자동 음소거, 토폴로지 억제, 리소스 책임자 알림이 모두 적용되지 않습니다',
  'pages.monitor.rule.ci.mode.off.scope':
    "'지정 리소스만 적용'이 켜져 있어 리소스를 연결하지 않으면 이 규칙은 이벤트를 만들지 않습니다",
  'pages.monitor.rule.ci.label': '이벤트 레이블',
  'pages.monitor.rule.ci.label.tooltip':
    '어떤 이벤트 레이블의 값으로 리소스를 찾을지',
  'pages.monitor.rule.ci.label.rule':
    '영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함해야 합니다',
  'pages.monitor.rule.ci.by': '대조할 리소스의',
  'pages.monitor.rule.ci.by.name': '리소스 이름',
  'pages.monitor.rule.ci.by.attr': '속성',
  'pages.monitor.rule.ci.attr': '속성 이름',
  'pages.monitor.rule.ci.attr.tooltip':
    '배포 시 등록된 연결 가능한 속성만 선택할 수 있습니다. 비워 두면 ip입니다',
  'pages.monitor.rule.ci.attr.placeholder': 'ip(기본)',
  'pages.monitor.rule.ci.models': '모델 제한',
  'pages.monitor.rule.ci.models.hint':
    '이 모델의 리소스만 찾습니다. 최대 20개. 비워 두면 제한 없음',
  'pages.monitor.rule.ci.enrichTags': '보강 레이블',
  'pages.monitor.rule.ci.enrichTags.hint':
    '리소스가 이 레이블을 가지면 이벤트에 ci_tag_<레이블>="true"를 추가합니다. 최대 10개',
  'pages.monitor.rule.ci.enrichTags.tooltip':
    '리소스의 환경, 책임자, 모델은 항상 ci_env / ci_owner / ci_model 로 이벤트 레이블에 기록되므로 여기에 입력할 필요가 없습니다',
  'pages.monitor.rule.ci.tags.placeholder': '리소스 레이블 입력 후 Enter',
  'pages.monitor.rule.ci.items.rule':
    '최대 {max}개. 각 항목은 비워 둘 수 없고 {bytes}바이트를 넘을 수 없습니다',
  'pages.monitor.rule.ci.scope': '지정 리소스만 적용',
  'pages.monitor.rule.ci.scope.hint':
    '켜면 조건에 맞는 리소스에 연결된 이벤트만 남기고 나머지는 폐기합니다',
  'pages.monitor.rule.ci.scope.models': '리소스 모델',
  'pages.monitor.rule.ci.scope.envs': '리소스 환경',
  'pages.monitor.rule.ci.scope.tags': '리소스 레이블',
  'pages.monitor.rule.ci.scope.tags.tooltip':
    '리소스가 이 레이블 중 하나라도 가지고 있으면 됩니다',
  'pages.monitor.rule.ci.topology': '토폴로지 억제',
  'pages.monitor.rule.ci.topology.hint':
    '연결한 리소스의 상위(호스트, 상위 스위치 등)가 경보 중인 동안에는 알리지 않습니다',
  'pages.monitor.rule.ci.owner': '리소스 책임자에게 알림',
  'pages.monitor.rule.ci.owner.hint':
    '연결한 리소스의 책임자를 알림 대상에 추가합니다(사용 가능한 사용자여야 함)',
  'pages.monitor.rule.relabel': '레이블 재작성',
  'pages.monitor.rule.relabel.tooltip':
    '동작의 의미는 Prometheus relabel_config 와 같습니다. 정규식은 RE2 문법으로 전체 매칭됩니다',
  'pages.monitor.rule.relabel.hint':
    '최대 10단계, 순서대로 실행됩니다. 이 시점에는 아직 ci_ 로 시작하는 레이블이 없습니다',
  'pages.monitor.rule.relabel.refire':
    '재작성 단계를 수정하면 이 규칙의 활성 경보가 먼저 복구된 뒤 새 레이블로 다시 발생합니다',
  'pages.monitor.rule.relabel.add': '재작성 단계 추가',
  'pages.monitor.rule.relabel.moveUp': '위로',
  'pages.monitor.rule.relabel.moveDown': '아래로',
  'pages.monitor.rule.relabel.action': '동작',
  'pages.monitor.rule.relabel.action.replace':
    '소스 레이블 값을 이어 붙여 정규식에 매칭하고 바꿀 내용을 대상 레이블에 기록합니다(결과가 비면 해당 레이블 삭제)',
  'pages.monitor.rule.relabel.action.labelmap':
    '이름이 정규식에 매칭되는 레이블을 바꿀 내용으로 만든 새 이름으로 복제합니다',
  'pages.monitor.rule.relabel.action.labeldrop':
    '이름이 정규식에 매칭되는 레이블을 삭제합니다',
  'pages.monitor.rule.relabel.action.labelkeep':
    '이름이 정규식에 매칭되는 레이블만 남깁니다',
  'pages.monitor.rule.relabel.field.sourceLabels':
    '소스 레이블(최대 5개, 비워 두면 상수를 기록)',
  'pages.monitor.rule.relabel.field.sourceLabels.placeholder':
    '레이블 이름 입력 후 Enter',
  'pages.monitor.rule.relabel.field.separator': '구분자(비워 두면 ;)',
  'pages.monitor.rule.relabel.field.regex': '정규식',
  'pages.monitor.rule.relabel.field.targetLabel': '대상 레이블',
  'pages.monitor.rule.relabel.field.replacement': '바꿀 내용(비워 두면 $1)',
  'pages.monitor.rule.relabel.error.action': '{n}단계: 동작을 선택하세요',
  'pages.monitor.rule.relabel.error.source':
    '{n}단계: 소스 레이블은 최대 5개이며 각각 올바른 레이블 이름이어야 합니다',
  'pages.monitor.rule.relabel.error.targetRequired':
    '{n}단계: 대상 레이블을 입력하세요',
  'pages.monitor.rule.relabel.error.targetInvalid':
    '{n}단계: 대상 레이블은 올바른 레이블 이름이어야 하고 __ 로 시작할 수 없습니다',
  'pages.monitor.rule.relabel.error.regexRequired':
    '{n}단계: 정규식을 입력하세요',
  'pages.monitor.rule.relabel.error.regexInvalid':
    '{n}단계: 정규식이 올바르지 않습니다',
  'pages.monitor.rule.relabel.error.tooLong':
    '{n}단계: 정규식, 구분자, 바꿀 내용은 각각 256바이트를 넘을 수 없습니다',
  'pages.monitor.rule.dropExpr': '조건 폐기',
  'pages.monitor.rule.dropExpr.hint':
    '템플릿 렌더링 결과가 true이면 이벤트를 폐기합니다. $labels, $value 를 사용할 수 있습니다',
  'pages.monitor.rule.dropExpr.tooltip':
    '문법은 부가 정보와 같습니다. 리소스 연결 이후에 실행되므로 ci_ 로 시작하는 레이블을 읽을 수 있습니다. 렌더링 오류 시 폐기하지 않습니다',
  'pages.monitor.rule.dropExpr.rule': '{max}바이트를 넘을 수 없습니다',
  'pages.monitor.rule.action.ticket': '자동 티켓 전환',
  'pages.monitor.rule.action.ticket.hint':
    '발생 시 자동으로 티켓을 만듭니다. 이벤트마다 한 장이며, 경보 복구 시 티켓에 기록을 추가합니다',
  'pages.monitor.rule.action.ticket.template': '티켓 템플릿',
  'pages.monitor.rule.action.ticket.agent': '대리 작성자',
  'pages.monitor.rule.action.ticket.agent.tooltip':
    '티켓은 이 사용자 명의로 생성되며, 작성 가능 여부와 리소스 연결 가능 여부는 이 사용자의 권한으로 판정됩니다. 사용 가능한 사용자여야 합니다',
  'pages.monitor.rule.action.workflow': '워크플로 시작',
  'pages.monitor.rule.action.workflow.hint':
    '발생 시 이벤트마다 워크플로를 하나 시작하며, 이벤트 내용이 워크플로 변수가 됩니다',
  'pages.monitor.rule.action.workflow.tooltip': '워크플로 변수: {variables}',
  'pages.monitor.rule.action.workflow.definition': '워크플로',
  'pages.monitor.rule.action.workflow.definition.tooltip':
    '게시된 버전이 있어야 합니다',
  'pages.monitor.rule.action.workflow.agent': '시작자',
  'pages.monitor.rule.action.ai': 'AI 요약',
  'pages.monitor.rule.action.ai.hint':
    '발생 후 어시스턴트가 이벤트 요약과 조사 힌트를 생성해 이벤트 상세에 표시합니다',
  'pages.monitor.rule.action.ai.unavailable':
    '어시스턴트에 모델 키가 설정되지 않아 켜도 요약이 생성되지 않습니다',
  'pages.monitor.rule.batch.escalation.set': '지정 정책으로 변경',
  'pages.monitor.rule.batch.escalation.clear': '에스컬레이션 정책 해제',
  'pages.monitor.rule.batch.escalation.clear.hint':
    '선택한 규칙은 더 이상 에스컬레이션 알림을 보내지 않습니다',
  'pages.monitor.rule.batch.escalation.hint':
    '선택한 규칙이 모두 참조할 수 있는 활성 정책만 표시됩니다',
  'pages.monitor.rule.batch.escalation.globalOnly':
    '선택한 규칙이 {max}개 그룹 이상에 걸쳐 있어 전역 정책만 제공됩니다',
  'pages.monitor.rule.eval.viewInhibitor': '원 경보 보기',
  'pages.monitor.rule.version.ciMatch.custom': '레이블 {label} → {target}',
  'pages.monitor.rule.version.ciMatch.attr': '속성 {attr}',
  'pages.monitor.rule.version.models': '모델: {items}',
  'pages.monitor.rule.version.envs': '환경: {items}',
  'pages.monitor.rule.version.tags': '레이블: {items}',
  'pages.monitor.rule.version.ticket.template': '티켓 템플릿: {name}',
  'pages.monitor.rule.version.ticket.agent': '대리 작성자: {name}',
  'pages.monitor.rule.version.workflow.definition': '워크플로: {name}',
  'pages.monitor.rule.version.workflow.agent': '시작자: {name}',
};
