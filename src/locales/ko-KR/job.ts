/** 작업 센터: 메뉴 / 요소 권한 / 열거형 / 자격 증명 / 프로젝트 / 러너 / 작업 템플릿 / 실행 기록 / 로그 */
export default {
  // 메뉴 / 요소 권한
  'menu.job': '작업 센터',
  'menu.job.library': '작업 관리',
  'menu.job.history': '실행 기록',
  'menu.job.automation': '정기 트리거',
  'menu.job.resource': '리소스 구성',
  'menu.job.template': '작업 템플릿',
  'menu.job.execution': '실행 기록',
  'menu.job.execution-detail': '실행 상세',
  'menu.job.project': '프로젝트',
  'menu.job.credential': '자격 증명',
  'menu.job.runner': '러너',
  'permission.job.template.create': '작업 템플릿 생성',
  'permission.job.template.edit': '작업 템플릿 편집 / 활성화·비활성화',
  'permission.job.template.delete': '작업 템플릿 삭제',
  'permission.job.template.run': '작업 실행',
  'permission.job.execution.cancel': '실행 취소',
  'permission.job.project.create': '프로젝트 생성',
  'permission.job.project.edit': '프로젝트 편집',
  'permission.job.project.delete': '프로젝트 삭제',
  'permission.job.credential.create': '자격 증명 생성',
  'permission.job.credential.edit': '자격 증명 편집',
  'permission.job.credential.delete': '자격 증명 삭제',
  'permission.job.runner.create': '러너 등록',
  'permission.job.runner.edit': '러너 편집 / 활성화·비활성화',
  'permission.job.runner.delete': '러너 삭제',
  'permission.job.runner.token': '러너 토큰 재설정',

  // 열거형
  'enum.job.credentialType.1': 'SSH 개인 키',
  'enum.job.credentialType.2': 'SSH 비밀번호',
  'enum.job.becomeMethod.none': '권한 상승 없음',
  'enum.job.becomeMethod.sudo': 'sudo',
  'enum.job.becomeMethod.su': 'su',
  'enum.job.projectAuth.1': '없음',
  'enum.job.projectAuth.2': '사용자 이름 + 토큰',
  'enum.job.projectAuth.3': 'SSH 개인 키',
  'enum.job.targetMode.1': '리소스 지정',
  'enum.job.targetMode.2': '조건으로 필터링',
  'enum.job.paramType.string': '한 줄 텍스트',
  'enum.job.paramType.text': '여러 줄 텍스트',
  'enum.job.paramType.int': '정수',
  'enum.job.paramType.float': '소수',
  'enum.job.paramType.bool': '스위치',
  'enum.job.paramType.enum': '단일 선택',
  'enum.job.executionStatus.1': '대기 중',
  'enum.job.executionStatus.2': '실행 중',
  'enum.job.executionStatus.3': '성공',
  'enum.job.executionStatus.4': '실패',
  'enum.job.executionStatus.5': '일부 실패',
  'enum.job.executionStatus.6': '취소됨',
  'enum.job.executionStatus.7': '시간 초과',
  'enum.job.executionStatus.8': '결과 알 수 없음',
  'enum.job.hostStatus.0': '미실행',
  'enum.job.hostStatus.1': '성공',
  'enum.job.hostStatus.2': '변경 있음',
  'enum.job.hostStatus.3': '실패',
  'enum.job.hostStatus.4': '도달 불가',
  'enum.job.hostStatus.5': '건너뜀',
  'enum.job.hostProblem.address_empty': '주소가 비어 있습니다',
  'enum.job.hostProblem.address_invalid': '주소가 올바르지 않습니다',
  'enum.job.hostProblem.address_duplicate': '주소가 중복됩니다',

  // 공통
  'pages.job.common.name': '이름',
  'pages.job.common.description': '설명',
  'pages.job.common.templateCount': '사용 템플릿 수',
  'pages.job.common.updated': '수정자 / 수정 시각',
  'pages.job.common.yes': '예',
  'pages.job.common.no': '아니요',
  'pages.job.checkMode': '사전 검사',
  'pages.job.zone.rule':
    '영문자, 숫자, 점, 밑줄, 하이픈만 사용할 수 있으며 영문자 또는 숫자로 시작하고 최대 64자입니다',
  'pages.job.duration.day': '{n}일',
  'pages.job.duration.hour': '{n}시간',
  'pages.job.duration.minute': '{n}분',
  'pages.job.duration.second': '{n}초',
  'pages.job.unit.second': '초',
  'pages.job.unit.minute': '분',
  'pages.job.unit.hour': '시간',
  'pages.job.ago': '{text} 전',
  'pages.job.ago.now': '방금',

  // 오류 안내
  'pages.job.error.conflict':
    '데이터가 다른 사용자에 의해 수정되었습니다. 새로고침 후 다시 시도하세요',
  'pages.job.error.secretUnavailable':
    '플랫폼에 암호화 마스터 키가 설정되어 있지 않아 자격 증명을 저장할 수 없습니다. 관리자에게 문의하세요',
  'pages.job.error.credentialInUse':
    '이 자격 증명은 아직 작업 템플릿에서 사용 중이므로 삭제할 수 없습니다',
  'pages.job.error.projectInUse':
    '이 프로젝트는 아직 작업 템플릿에서 사용 중이므로 삭제할 수 없습니다',
  'pages.job.error.templateDisabled':
    '이 작업 템플릿은 비활성화되어 실행할 수 없습니다',
  'pages.job.error.targetForbidden':
    '대상의 리소스 유형 또는 필터링된 환경이 내 CMDB 데이터 범위에 없습니다',
  'pages.job.error.runForbidden':
    '작업을 실행할 권한이 없습니다: 저장한 사람이 담당자가 되며 작업은 그 사용자의 신분으로 실행됩니다(비활성화는 제외)',
  'pages.job.error.executionConflict':
    '이 템플릿은 동시 실행이 금지되어 있고 아직 끝나지 않은 실행이 있습니다. 끝난 후 다시 시도하세요',
  'pages.job.error.executionFinished':
    '실행이 이미 종료되어 취소할 수 없습니다',

  // 대상 호스트 목록
  'pages.job.host.column.name': '리소스 이름',
  'pages.job.host.column.env': '환경',
  'pages.job.host.column.address': '접속 주소',
  'pages.job.host.column.problem': '검사 결과',
  'pages.job.host.runnable': '실행 가능',
  'pages.job.hosts.truncated':
    '일치하는 호스트가 {max}대를 초과하여 초과분은 표시되지 않습니다. 이런 대상은 실행을 제출할 수 없으니 범위를 좁혀 주세요',

  // 자격 증명
  'pages.job.credential.create.title': '자격 증명 생성',
  'pages.job.credential.edit.title': '자격 증명 편집: {name}',
  'pages.job.credential.search.placeholder': '이름 / 사용자 이름 / 설명',
  'pages.job.credential.writeOnly':
    '개인 키, 비밀번호, 권한 상승 비밀번호는 쓰기 전용입니다. 저장 후 다시 볼 수 없고 실행 시에만 사용됩니다.',
  'pages.job.credential.column.type': '유형',
  'pages.job.credential.column.username': '로그인 사용자 이름',
  'pages.job.credential.column.become': '권한 상승 방식',
  'pages.job.credential.column.fingerprint': '지문',
  'pages.job.credential.column.fingerprint.tooltip':
    '개인 키에 대응하는 공개 키의 SHA256 지문으로, 어떤 키인지 확인하는 데 사용합니다. 비밀번호 유형에는 지문이 없습니다',
  'pages.job.credential.username.rule':
    '영문자, 숫자, 밑줄, 점, 하이픈만 사용할 수 있고 하이픈으로 시작하지 않으며 최대 64자입니다',
  'pages.job.credential.form.privateKey': '개인 키',
  'pages.job.credential.form.privateKey.extra':
    'OpenSSH / PEM 형식. 암호가 걸린 개인 키는 지원하지 않습니다',
  'pages.job.credential.form.password': '비밀번호',
  'pages.job.credential.form.secret.kept':
    '비워 두면 기존 자격 증명을 유지합니다',
  'pages.job.credential.form.secret.requiredOnTypeChange':
    '유형을 변경한 후에는 {label}을(를) 다시 입력해야 합니다',
  'pages.job.credential.section.become': '권한 상승',
  'pages.job.credential.form.become.extra':
    "템플릿에서 '권한 상승 실행'을 켰을 때 이 방식으로 사용자를 전환합니다",
  'pages.job.credential.form.becomeUser': '권한 상승 사용자',
  'pages.job.credential.form.becomeSecret': '권한 상승 비밀번호',
  'pages.job.credential.form.becomeSecret.placeholder':
    '비밀번호 없이 상승할 때는 비워 둡니다',
  'pages.job.credential.form.becomeSecret.kept':
    '비워 두면 저장된 권한 상승 비밀번호를 유지합니다',
  'pages.job.credential.form.becomeSecret.saved': '권한 상승 비밀번호 저장됨',
  'pages.job.credential.form.becomeSecret.none':
    '권한 상승 비밀번호가 저장되어 있지 않습니다',
  'pages.job.credential.form.becomeSecret.clear':
    '저장된 권한 상승 비밀번호 지우기',
  'pages.job.credential.delete.title': "'{name}' 자격 증명을 삭제하시겠습니까?",
  'pages.job.credential.delete.description':
    '삭제하면 되돌릴 수 없으며 개인 키 / 비밀번호도 함께 파기됩니다.',
  'pages.job.credential.delete.inUse':
    '아직 {n}개의 작업 템플릿에서 사용 중이므로 삭제할 수 없습니다',

  // 프로젝트
  'pages.job.project.create.title': '프로젝트 생성',
  'pages.job.project.edit.title': '프로젝트 편집: {name}',
  'pages.job.project.search.placeholder': '이름 / 저장소 주소 / 설명',
  'pages.job.project.column.repoUrl': '저장소 주소',
  'pages.job.project.column.ref': '브랜치 / 태그',
  'pages.job.project.column.authType': '인증 방식',
  'pages.job.project.form.ref.extra':
    '실행할 때마다 해당 브랜치 또는 태그의 최신 커밋을 가져옵니다',
  'pages.job.project.form.repoUrl.extra':
    'http(s):// 및 ssh 주소(ssh://… 또는 user@host:path)를 지원합니다. 계정 정보를 포함하지 마세요',
  'pages.job.project.form.repoUrl.rule':
    'http(s) 또는 ssh 저장소 주소를 입력하세요',
  'pages.job.project.form.auth.tokenNeedsHttp':
    "'사용자 이름 + 토큰'은 http(s) 저장소 주소에만 사용할 수 있습니다",
  'pages.job.project.form.auth.keyNeedsSsh':
    "'SSH 개인 키'는 ssh 저장소 주소(ssh://… 또는 user@host:path)에만 사용할 수 있습니다",
  'pages.job.project.form.username': '사용자 이름',
  'pages.job.project.form.username.extra':
    'GitLab 액세스 토큰에는 아무 값이나 입력할 수 있습니다(예: oauth2)',
  'pages.job.project.form.token': '액세스 토큰',
  'pages.job.project.form.privateKey': 'SSH 개인 키',
  'pages.job.project.form.privateKey.extra':
    'OpenSSH / PEM 형식. 암호가 걸린 개인 키는 지원하지 않습니다',
  'pages.job.project.form.secret.kept': '비워 두면 기존 자격 증명을 유지합니다',
  'pages.job.project.form.secret.requiredOnAuthChange':
    '인증 방식을 변경한 후에는 {label}을(를) 다시 입력해야 합니다',
  'pages.job.project.delete.title': "'{name}' 프로젝트를 삭제하시겠습니까?",
  'pages.job.project.delete.description':
    '삭제하면 되돌릴 수 없으며 저장소 자격 증명도 함께 파기됩니다. 기존 실행 기록은 영향을 받지 않습니다.',
  'pages.job.project.delete.inUse':
    '아직 {n}개의 작업 템플릿에서 사용 중이므로 삭제할 수 없습니다',

  // 러너
  'pages.job.runner.create.title': '러너 등록',
  'pages.job.runner.create.hint':
    '등록하면 접속 토큰이 생성되며 한 번만 표시됩니다. 바로 노드 설정에 기록해 주세요.',
  'pages.job.runner.edit.title': '러너 편집: {name}',
  'pages.job.runner.search.placeholder': '이름 / 존 / 호스트 이름',
  'pages.job.runner.column.zone': '존',
  'pages.job.runner.column.online': '온라인 상태',
  'pages.job.runner.column.lastSeen': '최근 하트비트',
  'pages.job.runner.column.hostname': '호스트 이름',
  'pages.job.runner.column.agentVersion': '프로그램 버전',
  'pages.job.runner.column.load': '부하',
  'pages.job.runner.column.load.tooltip':
    '실행 중인 작업 수 / 동시 실행 가능한 작업 수',
  'pages.job.runner.online': '온라인',
  'pages.job.runner.offline': '오프라인',
  'pages.job.runner.neverSeen': '접속 이력 없음',
  'pages.job.runner.form.zone.tooltip':
    '존을 지정한 작업은 같은 존의 노드에만 배포됩니다. 존을 지정하지 않은 작업은 아무 노드에나 배포될 수 있습니다',
  'pages.job.runner.form.zone.placeholder':
    '존을 선택하거나 입력합니다. 비워 둘 수 있습니다',
  'pages.job.runner.form.enabled.tooltip':
    '비활성화하면 새 작업을 가져오지 않습니다. 실행 중인 작업은 영향을 받지 않습니다',
  'pages.job.runner.disable.title': "'{name}' 러너를 비활성화하시겠습니까?",
  'pages.job.runner.disable.description':
    '비활성화하면 이 노드는 새 작업을 가져오지 않습니다. 실행 중인 작업은 영향을 받지 않습니다. 해당 존에 다른 사용 가능한 노드가 없으면 그 존을 지정한 작업은 계속 대기 상태로 남습니다.',
  'pages.job.runner.resetToken': '토큰 재설정',
  'pages.job.runner.resetToken.title':
    "'{name}' 러너의 접속 토큰을 재설정하시겠습니까?",
  'pages.job.runner.resetToken.description':
    '이전 토큰은 즉시 무효화됩니다: 새 토큰을 이 노드의 설정에 기록하고 다시 시작할 때까지 작업을 가져오거나 결과를 보고할 수 없습니다. 새 토큰은 한 번만 표시됩니다.',
  'pages.job.runner.delete.title': "'{name}' 러너를 삭제하시겠습니까?",
  'pages.job.runner.delete.description':
    "삭제하면 해당 토큰이 즉시 무효화됩니다. 이 노드에서 실행 중인 작업은 리스 만료 후 '결과 알 수 없음'으로 표시되며 플랫폼이 자동으로 다시 실행하지 않습니다.",
  'pages.job.runner.token.title.create': "'{name}' 러너가 등록되었습니다",
  'pages.job.runner.token.title.reset': "'{name}' 러너의 새 토큰",
  'pages.job.runner.token.warning':
    '토큰은 이번에만 표시되며 닫으면 다시 볼 수 없습니다. 지금 복사해 잘 보관해 주세요.',
  'pages.job.runner.token.warning.reset':
    '이전 토큰이 무효화되었습니다. 최대한 빨리 노드 설정을 업데이트하고 다시 시작해 주세요.',
  'pages.job.runner.token.label': '접속 토큰',
  'pages.job.runner.token.snippet': '노드의 환경 변수 {env}에 기록하세요:',
  'pages.job.runner.token.ok': '저장했습니다. 닫기',

  // 작업 템플릿
  'pages.job.template.create.title': '작업 템플릿 생성',
  'pages.job.template.edit.title': '작업 템플릿 편집: {name}',
  'pages.job.template.search.placeholder': '이름 / Playbook / 설명',
  'pages.job.template.column.project': '프로젝트',
  'pages.job.template.column.playbook': 'Playbook',
  'pages.job.template.column.target': '대상 호스트',
  'pages.job.template.column.credential': '자격 증명',
  'pages.job.template.column.version': '버전',
  'pages.job.template.exclusive': '동시 실행 금지',
  'pages.job.template.project.missing': '프로젝트 삭제됨',
  'pages.job.template.credential.missing': '자격 증명 삭제됨',
  'pages.job.template.target.ids': '{model} · {n}대 지정',
  'pages.job.template.target.filter': '{model} · 조건 {filters}',
  'pages.job.template.target.all': '{model} · 전체',
  'pages.job.template.target.keyword': "이름에 '{keyword}' 포함",
  'pages.job.template.run': '실행',
  'pages.job.template.executions': '실행 기록',
  'pages.job.template.disable.title':
    "'{name}' 작업 템플릿을 비활성화하시겠습니까?",
  'pages.job.template.disable.description':
    '비활성화하면 더 이상 실행할 수 없습니다. 이미 제출된 실행은 영향을 받지 않습니다.',
  'pages.job.template.delete.title': "'{name}' 작업 템플릿을 삭제하시겠습니까?",
  'pages.job.template.delete.description':
    "삭제하면 되돌릴 수 없습니다. 기존 실행 기록은 유지되지만 '다시 실행'은 할 수 없습니다.",
  'pages.job.template.section.basic': '기본 정보',
  'pages.job.template.section.content': '실행 내용',
  'pages.job.template.section.target': '대상 호스트',
  'pages.job.template.section.params': '실행 파라미터',
  'pages.job.template.section.options': '실행 옵션',
  'pages.job.template.form.enabled.tooltip': '비활성화하면 실행할 수 없습니다',
  'pages.job.template.form.project.missing':
    '(프로젝트가 삭제되었습니다. 다시 선택해 주세요)',
  'pages.job.template.form.credential.missing':
    '(자격 증명이 삭제되었습니다. 다시 선택해 주세요)',
  'pages.job.template.form.playbook.extra':
    '저장소 루트 기준 상대 경로입니다. Playbook의 hosts는 all이어야 합니다',
  'pages.job.template.form.playbook.rule':
    '저장소 내의 상대 경로를 .yml 또는 .yaml로 끝나게 입력하세요. ..는 포함할 수 없습니다',
  'pages.job.template.form.credential.extra':
    '대상 호스트에 로그인하는 SSH 계정입니다. 권한 상승 방식과 비밀번호도 여기서 가져옵니다',
  'pages.job.template.form.model': '리소스 유형',
  'pages.job.template.form.model.extra':
    'CMDB의 이 리소스 유형에서 호스트를 선택하며 실행자의 데이터 범위로 필터링됩니다',
  'pages.job.template.form.addressField': '접속 주소 가져오기',
  'pages.job.template.form.addressField.name': '리소스 이름',
  'pages.job.template.form.addressField.extra':
    'IP 또는 호스트 이름을 담는 속성입니다. 민감 속성은 선택할 수 없습니다',
  'pages.job.template.form.mode': '선택 방식',
  'pages.job.template.form.ciIds': '리소스 지정',
  'pages.job.template.form.ciIds.placeholder':
    '키워드를 입력해 리소스를 검색하고 선택하세요',
  'pages.job.template.form.ciIds.needModel': '먼저 리소스 유형을 선택하세요',
  'pages.job.template.form.ciIds.empty': '일치하는 리소스가 없습니다',
  'pages.job.template.form.ciIds.count': '{n} / {max} 선택됨',
  'pages.job.template.form.ciIds.clear': '비우기',
  'pages.job.template.form.ciIds.invisible': '보이지 않음 {id}',
  'pages.job.template.form.ciIds.required': '리소스를 하나 이상 선택하세요',
  'pages.job.template.form.env': '환경',
  'pages.job.template.form.tag': '태그',
  'pages.job.template.form.keyword': '이름 키워드',
  'pages.job.template.form.filter.hint':
    '실행할 때마다 다시 필터링됩니다. 모두 비워 두면 이 유형의 전체 리소스(최대 500대)가 대상입니다',
  'pages.job.template.preview': '호스트 미리보기',
  'pages.job.template.preview.summary':
    '총 {total}대 일치, 그중 {runnable}대 실행 가능',
  'pages.job.template.preview.problems':
    '{n}대에 문제가 있습니다. 실행 전에 수정해 주세요',
  'pages.job.template.form.params.hint':
    '실행 시 입력하며 같은 이름의 변수(extra vars)로 Playbook에 전달됩니다',
  'pages.job.template.form.params.rule':
    '실행 파라미터에 오류가 있습니다. 각 행 아래의 안내에 따라 수정하세요',
  'pages.job.param.empty': '정의된 실행 파라미터가 없습니다',
  'pages.job.param.add': '파라미터 추가',
  'pages.job.param.remove': '파라미터 제거',
  'pages.job.param.count': '{n} / {max}',
  'pages.job.param.required': '필수',
  'pages.job.param.code.placeholder': '변수명(예: app_version)',
  'pages.job.param.name.placeholder': '표시명',
  'pages.job.param.default.placeholder': '기본값(선택)',
  'pages.job.param.options.placeholder':
    '선택값: 입력 후 Enter. 쉼표로 여러 개 지정할 수 있습니다',
  'pages.job.param.description.placeholder': '설명 입력(선택)',
  'pages.job.param.error.code':
    '변수명은 소문자로 시작하고 소문자, 숫자, 밑줄만 포함하며 최대 64자입니다',
  'pages.job.param.error.codePrefix':
    '변수명은 ansible_ 또는 cmdb_로 시작할 수 없습니다',
  'pages.job.param.error.codeReserved':
    '{code}은(는) Ansible 예약어입니다. 다른 변수명을 사용하세요(예: 업무 접두사를 붙인 app_{code})',
  'pages.job.param.error.codeDuplicate': '변수명 {code}이(가) 중복됩니다',
  'pages.job.param.error.name': '표시명을 입력하세요(최대 {max}자)',
  'pages.job.param.error.options':
    '단일 선택 유형에는 1-{max}개의 선택값이 필요하며 각각 최대 {len}자입니다',
  'pages.job.param.error.default': '기본값이 유형과 일치하지 않습니다',
  'pages.job.param.error.defaultTooLong': '기본값은 최대 {max}자입니다',
  'pages.job.param.error.descriptionTooLong': '설명은 최대 {max}자입니다',

  // 실행 옵션
  'pages.job.options.forks': '병렬 호스트 수',
  'pages.job.options.forks.tooltip': '동시에 실행할 호스트 수입니다. 1-100',
  'pages.job.options.timeout': '실행 시간 제한',
  'pages.job.options.timeout.tooltip':
    '시간 초과 시 작업이 종료되고 시간 초과로 표시됩니다',
  'pages.job.options.timeout.rule':
    '실행 시간 제한은 1분 이상 24시간 이하여야 합니다',
  'pages.job.options.port': 'SSH 포트',
  'pages.job.options.verbosity': '출력 상세도',
  'pages.job.options.verbosity.0': '보통',
  'pages.job.options.verbosity.1': '상세(-v)',
  'pages.job.options.verbosity.2': '더 상세(-vv)',
  'pages.job.options.verbosity.3': '디버그(-vvv)',
  'pages.job.options.runnerZone': '러너 존',
  'pages.job.options.runnerZone.tooltip':
    '이 존의 러너에만 배포됩니다. 비워 두면 모든 존의 노드가 실행할 수 있습니다',
  'pages.job.options.runnerZone.placeholder': '비워 두면 모든 존',
  'pages.job.options.runnerZone.any': '모든 존',
  'pages.job.options.become': '권한 상승 실행',
  'pages.job.options.become.tooltip':
    '권한 상승 방식과 비밀번호는 자격 증명에서 가져옵니다. 자격 증명에 상승 방식이 없으면 sudo를 사용합니다',
  'pages.job.options.check': '사전 검사 모드',
  'pages.job.options.check.tooltip':
    '기본으로 사전 검사 모드로 실행합니다. 발생할 변경만 보고하고 대상 호스트를 수정하지 않습니다. 실행 시 변경할 수 있습니다',
  'pages.job.options.diff': '변경 차이 출력',
  'pages.job.options.diff.tooltip': '로그에 파일 변경의 차이를 출력합니다',
  'pages.job.options.exclusive': '동시 실행 금지',
  'pages.job.options.exclusive.extra':
    '켜면 끝나지 않은 실행이 있을 때 다시 제출할 수 없습니다',

  // 작업 실행 대화상자
  'pages.job.run.title': '작업 실행',
  'pages.job.run.template': '작업 템플릿',
  'pages.job.run.loadFailed': '작업 템플릿을 불러올 수 없습니다',
  'pages.job.run.hostCount': '{n}대의 호스트에서 실행됩니다',
  'pages.job.run.hostList': '호스트 목록 보기({n}대)',
  'pages.job.run.retryOnly': '지난번 실패 / 도달 불가 호스트에서만 실행',
  'pages.job.run.problems':
    '{n}대 호스트의 접속 주소에 문제가 있습니다. 수정 전에는 실행할 수 없습니다',
  'pages.job.run.noHosts': '실행할 수 있는 호스트가 없습니다',
  'pages.job.run.outOfScope':
    '템플릿이 지정한 호스트 중 {n}대가 내 데이터 범위 밖이거나 더 이상 존재하지 않거나 폐기되어 실행되지 않습니다',
  'pages.job.run.dropped':
    '지난번 호스트 중 {n}대가 템플릿 대상에서 빠졌거나 내 데이터 범위 밖이라 실행되지 않습니다',
  'pages.job.run.check': '사전 검사 모드(실제 변경 없음)',
  'pages.job.run.check.hint':
    '발생할 변경만 보고하고 대상 호스트를 실제로 수정하지 않습니다.',
  'pages.job.run.realWarning':
    '{n}대의 호스트에 실제 변경을 수행합니다. 호스트 목록과 파라미터에 오류가 없는지 확인하세요.',
  'pages.job.run.submitFailed': '제출 실패',
  'pages.job.params.notReady':
    '파라미터 정의가 아직 로드되지 않았습니다. 잠시 후에 저장하세요(로드에 실패하면 다시 열어 주세요)',
  'pages.job.run.templateChanged':
    '확인하는 동안 작업 템플릿이 수정되었습니다. 닫았다가 다시 열어 확인하세요',
  'pages.job.adhoc.script.loadFailed':
    '선택한 스크립트의 최신 내용을 불러올 수 없습니다. 다시 선택해 주세요',
  'pages.job.run.ok': '실행',
  'pages.job.run.ok.check': '사전 검사',

  // 실행 기록
  'pages.job.execution.search.placeholder': '템플릿 이름',
  'pages.job.execution.search.template': '작업 템플릿을 검색해 선택',
  'pages.job.execution.mine': '내 것만 보기',
  'pages.job.execution.column.template': '작업 템플릿',
  'pages.job.execution.column.hosts': '호스트',
  'pages.job.execution.column.creator': '실행자',
  'pages.job.execution.column.runner': '러너',
  'pages.job.execution.column.createTime': '제출 시각',
  'pages.job.execution.column.startTime': '시작 시각',
  'pages.job.execution.column.finishTime': '종료 시각',
  'pages.job.execution.column.duration': '소요 시간',
  'pages.job.execution.column.commit': '커밋',
  'pages.job.execution.column.cancelUser': '취소자',
  'pages.job.execution.hosts.unreachable': '{n}대 도달 불가',
  'pages.job.execution.hosts.total': '총 {n}',
  'pages.job.execution.hosts.tooltip':
    '성공 {ok} / 실패 {failed} / 도달 불가 {unreachable}(총 {total}대)',
  'pages.job.execution.detail': '상세',
  'pages.job.execution.cancel': '취소',
  'pages.job.execution.cancelling': '취소 중…',
  'pages.job.execution.cancelling.hint':
    '{name} 취소가 요청되어 러너의 작업 종료를 기다리는 중입니다…',
  'pages.job.execution.cancel.title':
    "'{name}'의 이번 실행을 취소하시겠습니까?",
  'pages.job.execution.cancel.description.queued':
    '작업이 아직 시작되지 않았습니다. 취소하면 실행되지 않습니다.',
  'pages.job.execution.cancel.description.running':
    '작업이 실행 중입니다: 러너가 먼저 종료 신호를 보내고 유예 시간 후 강제 종료합니다. 이미 완료된 변경은 롤백되지 않으며 일부 호스트는 중간 상태에 남을 수 있습니다.',
  'pages.job.execution.cancel.requested': '취소 요청됨',
  'pages.job.execution.cancel.unknown': '연결 복구 후 종료',
  'pages.job.execution.cancel.description.unknown':
    '노드와 연결이 끊긴 동안에는 작업이 실행 중인지 확인할 수 없습니다. 종료 요청을 등록하면 러너는 연결이 복구되는 즉시 이 작업을 종료합니다. 이미 끝났다면 아무 영향이 없습니다.',
  'pages.job.execution.unknown.cancelRequested':
    '종료 요청이 등록되었습니다: 러너가 연결을 복구하면 즉시 이 작업을 종료합니다.',
  'pages.job.execution.backToList': '실행 기록으로 돌아가기',
  'pages.job.execution.loadFailed': '실행 상세를 불러올 수 없습니다',
  'pages.job.execution.refreshFailed':
    '상태 새로 고침에 실패했습니다. 다시 시도하는 중입니다',
  'pages.job.execution.rerun': '다시 실행',
  'pages.job.execution.retryFailed': '실패 호스트만 재시도({n})',
  'pages.job.execution.retryFailed.none':
    '실패 또는 도달 불가 호스트가 없습니다',
  'pages.job.execution.unknown.title': '결과 알 수 없음: 러너 연결 끊김',
  'pages.job.execution.unknown.description':
    '작업이 대상 호스트에서 아직 실행 중일 수도, 이미 중단되었을 수도 있습니다. 플랫폼이 자동으로 다시 실행하지는 않습니다. 먼저 호스트에서 실제 상황을 확인한 뒤 다시 실행할지 결정하세요.',
  'pages.job.execution.queued': '러너의 가져가기를 기다리는 중…',
  'pages.job.execution.queued.slow':
    '{text}째 대기 중이며 아직 러너가 가져가지 않았습니다',
  'pages.job.execution.queued.slow.zone':
    "'{zone}' 존에 활성화되어 온라인인 러너가 있는지, 가득 차 있지는 않은지 확인해 주세요.",
  'pages.job.execution.queued.slow.any':
    '활성화되어 온라인인 러너가 있는지, 가득 차 있지는 않은지 확인해 주세요.',
  'pages.job.execution.error': '실패 사유',
  'pages.job.execution.tab.log': '로그',
  'pages.job.execution.tab.hosts': '호스트({n})',
  'pages.job.execution.tab.content': '실행 내용',
  'pages.job.execution.hostFilter.all': '전체',
  'pages.job.execution.hostFilter.ok': '성공',
  'pages.job.execution.hostFilter.failed': '실패',
  'pages.job.execution.hostFilter.unreachable': '도달 불가',
  'pages.job.execution.hostFilter.other': '미실행 / 건너뜀',
  'pages.job.execution.hostSearch.placeholder': '이름 / 주소',
  'pages.job.execution.section.params': '파라미터 값',
  'pages.job.execution.params.code': '변수명',
  'pages.job.execution.params.value': '값',
  'pages.job.execution.params.empty': '이번 실행에는 파라미터가 없습니다',

  // 로그
  'pages.job.log.follow': '출력 따라가기',
  'pages.job.log.streaming': '실시간 출력 중',
  'pages.job.log.paused': '페이지가 보이지 않아 일시중지됨',
  'pages.job.log.done': '로그를 모두 불러왔습니다',
  'pages.job.log.toBottom': '맨 아래로',
  'pages.job.log.download': '다운로드',
  'pages.job.log.downloadFull': '전체 로그 다운로드',
  'pages.job.log.dropped': '앞의 {n}행 생략, ',
  'pages.job.log.empty': '로그 출력이 없습니다',
  'pages.job.log.waiting': '로그 출력 대기 중…',
  'pages.job.log.pendingApproval': '승인 대기',
  'pages.job.log.lost':
    '러너와 연결이 끊겼습니다. 복구 후 로그가 다시 전송됩니다',
  'pages.job.log.queued': '대기 중',
  'pages.job.log.pendingApproval.hint':
    '승인되면 실행이 시작되며 그때 로그가 여기에 표시됩니다.',
  'pages.job.log.queued.hint':
    '러너가 작업을 가져가기를 기다리는 중입니다. 시작되면 로그가 여기에 표시됩니다.',
  'pages.job.log.truncated':
    '로그가 32MB 한도를 초과하여 초과분은 저장되지 않았습니다',
  'pages.job.log.error': '로그를 읽을 수 없습니다',
  'pages.job.log.error.retrying':
    '로그 읽기에 실패했습니다. 다시 시도하는 중입니다',
  'pages.job.log.copyFailed': '복사에 실패했습니다. 다운로드를 이용해 주세요',

  // 2차: 메뉴 / 요소 권한
  'menu.job.adhoc': '빠른 실행',
  'menu.job.schedule': '정기 작업',
  'menu.job.trigger': '트리거',
  'menu.job.script': '스크립트 라이브러리',
  'menu.job.policy': '보안 정책',
  'menu.job.stats': '실행 통계',
  'permission.job.adhoc.run': '빠른 실행(명령 / 스크립트 / 파일 배포)',
  'permission.job.script.create': '스크립트 생성',
  'permission.job.script.edit': '스크립트 편집',
  'permission.job.script.delete': '스크립트 삭제',
  'permission.job.schedule.create': '정기 작업 생성',
  'permission.job.schedule.edit': '정기 작업 편집 / 활성화·비활성화',
  'permission.job.schedule.delete': '정기 작업 삭제',
  'permission.job.trigger.create': '트리거 생성',
  'permission.job.trigger.edit': '트리거 편집 / 활성화·비활성화',
  'permission.job.trigger.delete': '트리거 삭제',
  'permission.job.trigger.token': '트리거 토큰 재설정',
  'permission.job.policy.rule': '위험 명령 규칙 관리',
  'permission.job.policy.edit': '전역 정책 수정',

  // 2차: 열거형
  'enum.job.executionStatus.9': '승인 대기',
  'enum.job.executionStatus.10': '승인 거부됨',
  'enum.job.kind.1': '작업 템플릿',
  'enum.job.kind.2': '명령 실행',
  'enum.job.kind.3': '스크립트 실행',
  'enum.job.kind.4': '파일 배포',
  'enum.job.triggerSource.1': '수동',
  'enum.job.triggerSource.2': '정기 작업',
  'enum.job.triggerSource.3': '오픈 API',
  'enum.job.triggerSource.4': '알림',
  'enum.job.triggerSource.5': '지속적 배포',
  'enum.job.riskAction.1': '차단',
  'enum.job.riskAction.2': '승인 필요',
  'enum.job.riskAction.3': '알림만',
  'enum.job.misfire.1': '건너뛰기',
  'enum.job.misfire.2': '1회 보충 실행',
  'enum.job.triggerType.1': '오픈 API',
  'enum.job.triggerType.2': '알림',
  'enum.job.fireResult.1': '실행 제출됨',
  'enum.job.fireResult.2': '건너뜀',
  'enum.job.fireResult.3': '실패',
  'enum.job.signalState.0': '발송 불필요',
  'enum.job.signalState.1': '발송 대기',
  'enum.job.signalState.2': '발송됨',
  'enum.job.signalState.3': '중단됨',

  // 2차: 공통 / 오류 / 승인
  'pages.job.common.owner': '담당자',
  'pages.job.common.owner.tooltip':
    '담당자 신분으로 실행이 제출되며 대상 호스트는 담당자의 CMDB 데이터 범위로 해석됩니다. 편집하거나 활성화·비활성화하면 담당자가 조작한 사용자로 바뀝니다',
  'pages.job.error.riskBlocked':
    "'차단' 유형의 위험 규칙에 일치하여 제출할 수 없습니다(제출한 명령, 스크립트, 배포한 파일, 파라미터 값)",
  'pages.job.error.approvalUnavailable':
    '이번 실행에는 승인이 필요하지만 사용 가능한 승인 플로우가 설정되어 있지 않습니다. 관리자에게 보안 정책에서 설정해 달라고 요청하세요',
  'pages.job.approval.notice':
    '이번 실행에는 승인이 필요합니다: {reasons}. 제출 후 승인 대기가 되며 승인되어야 실행됩니다',
  'pages.job.approval.unavailable':
    '승인이 필요하지만 사용 가능한 승인 플로우가 설정되어 있지 않습니다. 관리자에게 보안 정책에서 설정해 달라고 요청하세요',
  'pages.job.params.needTemplate': '먼저 작업 템플릿을 선택하세요',
  'pages.job.params.none': '이 템플릿에는 실행 파라미터가 없습니다',
  'pages.job.params.loadFailed':
    '작업 템플릿의 파라미터 정의를 불러올 수 없습니다(템플릿이 삭제되었거나 볼 권한이 없음)',

  // 2차: 실행 옵션 / 작업 템플릿 / 실행 대화상자
  'pages.job.options.batchSize': '롤링 실행 시 한 배치 호스트 수',
  'pages.job.options.batchSize.tooltip':
    '호스트 순서대로 배치로 나누어 순차 실행하며 배치마다 한 번씩 실행합니다. Playbook 자체의 serial과는 무관합니다',
  'pages.job.options.batchSize.extra': '0은 배치 분할 안 함',
  'pages.job.options.maxFailPercent': '실패 임계값',
  'pages.job.options.maxFailPercent.tooltip':
    '각 배치가 끝날 때마다 지금까지 실행한 전체 호스트 누적 기준으로 판정합니다: 실패와 도달 불가 비율이 이 값을 넘으면 중단하고 나머지 호스트는 실행하지 않습니다',
  'pages.job.options.maxFailPercent.extra': '0은 어떤 실패가 있어도 즉시 중단',
  'pages.job.options.maxFailPercent.disabled':
    '롤링 실행(배치 분할)일 때만 적용됩니다',
  'pages.job.options.sliceSize': '작업 슬라이스의 한 조각당 호스트 수',
  'pages.job.options.sliceSize.tooltip':
    '한 번의 제출을 여러 실행으로 나눕니다(최대 10조각). 여러 러너가 병렬로 실행할 수 있습니다',
  'pages.job.options.sliceSize.extra': '0은 슬라이스 안 함',
  'pages.job.options.sliceSize.disabled':
    "'동시 실행 금지'가 켜져 있어 슬라이스할 수 없습니다",
  'pages.job.options.exclusive.disabled':
    '작업 슬라이스가 설정되어 있어 동시 실행 금지를 켤 수 없습니다',
  'pages.job.template.form.requireApproval': '승인 필요',
  'pages.job.template.form.requireApproval.extra':
    '매번의 실행(사전 검사 포함)에 먼저 승인이 필요합니다. 대상에 보호 환경이 포함되면 항상 승인이 필요합니다',
  'pages.job.template.requireApproval': '승인 필요',
  'pages.job.template.slice': '슬라이스',
  'pages.job.template.slice.tooltip':
    '작업 슬라이스: 한 조각당 {size}대 호스트',
  'pages.job.run.slices':
    '이 템플릿은 작업 슬라이스가 켜져 있습니다(한 조각당 {size}대): 이번 제출은 {n}건의 실행으로 나뉩니다',
  'pages.job.run.submittedForApproval': '제출되었습니다. 승인 대기 중입니다',

  // 2차: 실행 기록 / 실행 상세
  'pages.job.execution.column.kind': '유형',
  'pages.job.execution.column.trigger': '트리거 출처',
  'pages.job.execution.column.approval': '승인',
  'pages.job.execution.slice': '슬라이스 {no}/{total}',
  'pages.job.execution.slice.tooltip':
    '작업 슬라이스: 클릭하면 같은 제출의 모든 슬라이스를 봅니다',
  'pages.job.execution.filter.group':
    '현재 같은 제출의 각 슬라이스만 표시하고 있습니다',
  'pages.job.execution.filter.triggerRef':
    '현재 지정한 정기 작업 / 트리거가 제출한 실행만 표시하고 있습니다',
  'pages.job.execution.filter.clear': '전체 보기',
  'pages.job.execution.withdraw': '회수',
  'pages.job.execution.cancel.description.approval':
    '작업이 승인 대기 중입니다: 회수하면 승인 플로우도 함께 회수되며 작업은 실행되지 않습니다.',
  'pages.job.execution.approval.pending': '승인 대기 중',
  'pages.job.execution.approval.pending.hint':
    '승인되면 대기열에 들어가 실행됩니다. 거부, 회수 또는 종료되면 실행되지 않습니다.',
  'pages.job.execution.approval.reason': '승인이 필요한 이유: {reason}',
  'pages.job.execution.approval.rejected':
    '승인되지 않아 작업이 실행되지 않았습니다',
  'pages.job.execution.approval.view': '승인 플로우 보기',
  'pages.job.execution.riskHits': '제출 시 일치한 위험 명령 규칙',
  'pages.job.execution.content.scriptFrom':
    '스크립트 라이브러리: {name}(v{version})',
  'pages.job.execution.content.fileSize': '파일 크기',
  'pages.job.execution.content.batch':
    '한 배치 {size}대, 실패 임계값 {percent}%',
  'pages.job.execution.content.batch.off': '배치 분할 안 함',

  // 2차: 빠른 실행
  'pages.job.adhoc.command': '명령',
  'pages.job.adhoc.command.extra':
    '대상 호스트에서 Shell로 실행되며 제출 전에 위험 명령 규칙으로 검사합니다',
  'pages.job.adhoc.command.tooLarge':
    '명령은 최대 4096바이트입니다. 긴 내용은 스크립트 실행을 이용하세요',
  'pages.job.adhoc.scriptSource': '스크립트 출처',
  'pages.job.adhoc.scriptSource.inline': '즉석 입력',
  'pages.job.adhoc.scriptSource.library': '스크립트 라이브러리',
  'pages.job.adhoc.scriptId': '스크립트',
  'pages.job.adhoc.scriptId.placeholder': '스크립트를 검색해 선택',
  'pages.job.adhoc.scriptId.extra':
    '현재 버전의 스크립트를 실행하며 내용은 실행 기록에 저장됩니다',
  'pages.job.adhoc.scriptId.version': 'v{version}',
  'pages.job.adhoc.scriptId.loadFailed':
    '스크립트를 불러올 수 없습니다(삭제되었거나 볼 권한이 없음)',
  'pages.job.adhoc.interpreter': '인터프리터',
  'pages.job.adhoc.script': '스크립트 내용',
  'pages.job.adhoc.scriptArgs': '스크립트 인자',
  'pages.job.adhoc.scriptArgs.extra': '한 줄이며 Shell 규칙에 따라 분리됩니다',
  'pages.job.adhoc.scriptArgs.tooLarge':
    '스크립트 인자는 최대 1024바이트입니다',
  'pages.job.adhoc.file': '파일',
  'pages.job.adhoc.file.upload': '파일 선택',
  'pages.job.adhoc.file.extra':
    '파일 1개, 최대 4MB. 내용은 실행 기록에 저장됩니다',
  'pages.job.adhoc.file.required': '먼저 배포할 파일을 업로드하세요',
  'pages.job.adhoc.file.tooLarge': '파일은 {max}을(를) 넘을 수 없습니다',
  'pages.job.adhoc.fileName': '대상 파일명',
  'pages.job.adhoc.fileName.extra':
    '비워 두면 업로드할 때의 파일명을 사용합니다',
  'pages.job.adhoc.fileName.rule':
    '영문자, 숫자, . _ + -만 사용할 수 있고 점 또는 하이픈으로 시작하지 않으며 최대 128자입니다',
  'pages.job.adhoc.dest': '저장 디렉터리',
  'pages.job.adhoc.dest.extra':
    '대상 호스트의 절대 경로입니다. 없으면 자동으로 생성됩니다',
  'pages.job.adhoc.dest.rule':
    '절대 경로를 입력하세요. 영문자, 숫자, . _ / + -만 포함하고 ..는 포함하지 않습니다',
  'pages.job.adhoc.mode': '파일 권한',
  'pages.job.adhoc.mode.rule': '0으로 시작하는 세 자리 8진수(예: 0644)',
  'pages.job.adhoc.check': '사전 검사',
  'pages.job.adhoc.check.title': '검사 결과',
  'pages.job.adhoc.check.ok': '검사를 통과했습니다. 제출할 수 있습니다',
  'pages.job.adhoc.check.blocked':
    "'차단' 유형의 위험 명령 규칙에 일치하여 제출할 수 없습니다",
  'pages.job.adhoc.check.riskHits':
    '위험 명령 규칙에 일치했습니다. 확인해 주세요',
  'pages.job.adhoc.check.notSubmittable':
    '검사를 통과하지 못했습니다. 검사 결과에 따라 수정한 뒤 제출하세요',
  'pages.job.adhoc.submit.hint':
    '제출 전에 한 번 더 검사하고 확인을 요구합니다',
  'pages.job.adhoc.submit.noPermission':
    '빠른 실행 권한이 없어 검사만 할 수 있습니다',
  'pages.job.adhoc.submit.approval': '승인 제출',
  'pages.job.adhoc.confirm.title':
    '{kind}을(를) 실행할까요? {n}대의 호스트에서 실행됩니다',
  'pages.job.adhoc.confirm.credential': '자격 증명: {name}',
  'pages.job.adhoc.confirm.file': '파일: {name} → {dest}({mode})',
  'pages.job.adhoc.confirm.more': '…… 나머지 {n}행은 표시되지 않습니다',
  'pages.job.adhoc.confirm.warning':
    '제출 후 즉시 대상 호스트에서 실행됩니다. 이미 발생한 변경은 되돌릴 수 없습니다.',
  'pages.job.adhoc.confirm.approval':
    '제출 후 승인 대기가 되며 승인되어야 실행됩니다.',
  'pages.job.adhoc.rerun.loaded':
    "'{name}' 지난번 실행의 내용을 불러왔습니다. 확인한 뒤 제출하세요",
  'pages.job.adhoc.rerun.file':
    "'{name}' 지난번 실행의 대상과 옵션을 불러왔습니다. 파일은 가져올 수 없으니 다시 업로드하세요",
  'pages.job.adhoc.rerun.notAdhoc':
    '이 실행은 빠른 실행이 아니어서 내용을 가져올 수 없습니다',
  'pages.job.adhoc.rerun.failed':
    '지난번 실행의 내용을 가져올 수 없습니다: {reason}',

  // 2차: 스크립트 라이브러리
  'pages.job.script.create.title': '스크립트 생성',
  'pages.job.script.edit.title': '스크립트 편집: {name}',
  'pages.job.script.search.placeholder': '이름 / 설명',
  'pages.job.script.column.size': '크기',
  'pages.job.script.form.content': '스크립트 내용',
  'pages.job.script.form.content.stat': '{lines}행 · {size}(최대 256KB)',
  'pages.job.script.form.content.tooLarge':
    '스크립트 내용은 256KB를 넘을 수 없습니다',
  'pages.job.script.delete.title': "'{name}' 스크립트를 삭제하시겠습니까?",
  'pages.job.script.delete.description':
    '삭제하면 되돌릴 수 없습니다. 기존 실행 기록은 영향을 받지 않습니다.',

  // 2차: 정기 작업
  'pages.job.schedule.create.title': '정기 작업 생성',
  'pages.job.schedule.edit.title': '정기 작업 편집: {name}',
  'pages.job.schedule.search.placeholder': '이름 / 설명',
  'pages.job.schedule.notice.owner':
    '사용자(담당자) 신분으로 실행됩니다. 승인이 필요하면 트리거될 때마다 승인 대기 실행이 하나 생성됩니다.',
  'pages.job.schedule.column.cron': 'Cron 표현식',
  'pages.job.schedule.column.timezone': '시간대',
  'pages.job.schedule.column.lastTime': '최근 트리거',
  'pages.job.schedule.next': '다음 {time}',
  'pages.job.schedule.next.none': '비활성화되어 트리거되지 않습니다',
  'pages.job.schedule.template.missing': '템플릿 삭제됨',
  'pages.job.schedule.form.cron.extra':
    '표준 5필드: 분 시 일 월 요일. 최소 간격은 1분입니다',
  'pages.job.schedule.preset': '자주 쓰는 설정',
  'pages.job.schedule.preset.every5m': '5분마다',
  'pages.job.schedule.preset.hourly': '매시',
  'pages.job.schedule.preset.daily': '매일 3:00',
  'pages.job.schedule.preset.weekly': '매주 월요일 3:00',
  'pages.job.schedule.preset.monthly': '매월 1일 3:00',
  'pages.job.schedule.nextTimes': '다음 5회 트리거(로컬 시간 기준)',
  'pages.job.schedule.section.params': '고정 파라미터 값',
  'pages.job.schedule.form.misfire': '트리거를 놓친 경우',
  'pages.job.schedule.form.misfire.extra':
    '서비스 중단 등으로 트리거 시각을 놓쳤을 때의 처리 방법',
  'pages.job.schedule.enable.title': "'{name}' 정기 작업을 활성화하시겠습니까?",
  'pages.job.schedule.enable.description':
    '활성화하면 Cron 표현식에 따라 자동 실행되며 사용자 신분으로 제출됩니다(담당자가 사용자로 바뀝니다).',
  'pages.job.schedule.disable.title':
    "'{name}' 정기 작업을 비활성화하시겠습니까?",
  'pages.job.schedule.disable.description':
    '비활성화하면 더 이상 트리거되지 않습니다. 이미 제출된 실행은 영향을 받지 않습니다.',
  'pages.job.schedule.delete.title': "'{name}' 정기 작업을 삭제하시겠습니까?",
  'pages.job.schedule.delete.description':
    '삭제하면 더 이상 트리거되지 않고 되돌릴 수 없습니다. 이미 제출된 실행은 영향을 받지 않습니다.',

  // 2차: 트리거
  'pages.job.trigger.create.title': '트리거 생성',
  'pages.job.trigger.edit.title': '트리거 편집: {name}',
  'pages.job.trigger.search.placeholder': '이름 / 설명',
  'pages.job.trigger.notice.owner':
    '사용자(담당자) 신분으로 실행이 제출되며 검증과 승인 규칙은 수동 실행과 같습니다.',
  'pages.job.trigger.column.type': '유형',
  'pages.job.trigger.column.cooldown': '쿨다운',
  'pages.job.trigger.column.lastFire': '최근 트리거',
  'pages.job.trigger.cooldown.none': '제한 없음',
  'pages.job.trigger.form.type.1.extra':
    '플로우 서비스 노드나 외부 시스템에서 호출됩니다. 생성 후 호출 토큰이 발급됩니다. 유형은 생성 후 변경할 수 없습니다',
  'pages.job.trigger.form.type.2.extra':
    '알림 발생 시 실행됩니다(알림 자가 치유). 음소거되지 않은 이벤트마다 한 번만 트리거됩니다. 유형은 생성 후 변경할 수 없습니다',
  'pages.job.trigger.section.api': '오픈 API',
  'pages.job.trigger.section.alert': '알림 일치 조건',
  'pages.job.trigger.form.passParams': '호출자의 파라미터 전달 허용',
  'pages.job.trigger.form.passParams.extra':
    '호출자가 고정값을 덮어쓰고 필수 항목을 채워 넣을 수 있습니다',
  'pages.job.trigger.form.signal': '플로우 시그널명',
  'pages.job.trigger.form.signal.extra':
    '선택. 작업 종료 후 호출자의 플로우 인스턴스로 이 시그널을 보냅니다',
  'pages.job.trigger.form.signal.tooltip':
    '요청에 플로우 인스턴스 ID가 포함되어야 합니다. 서비스 노드 뒤에 시그널 대기 노드를 두면 작업이 끝난 뒤 이어서 진행할 수 있습니다',
  'pages.job.trigger.form.signal.rule':
    '영문자로 시작하고 영문자, 숫자, _ . -만 포함하며 최대 64자',
  'pages.job.trigger.form.rules': '알림 규칙',
  'pages.job.trigger.form.rules.placeholder': '알림 규칙을 검색해 선택',
  'pages.job.trigger.form.rules.extra':
    '최대 50건. 비워 두면 모든 규칙을 뜻하며 이때는 태그 조건을 입력해야 합니다',
  'pages.job.trigger.form.rules.rule':
    '알림 규칙을 제한하지 않을 때는 태그 조건을 하나 이상 입력해야 합니다',
  'pages.job.trigger.form.severities': '알림 등급',
  'pages.job.trigger.form.severities.extra':
    '선택하지 않으면 모든 등급을 뜻합니다',
  'pages.job.trigger.form.labels': '태그 조건',
  'pages.job.trigger.form.labels.extra':
    '알림 태그가 모두 같아야 일치합니다. 최대 10개',
  'pages.job.trigger.form.labels.key': '태그명',
  'pages.job.trigger.form.labels.value': '태그값',
  'pages.job.trigger.form.labels.add': '조건 추가',
  'pages.job.trigger.form.labels.rule':
    '태그명은 영문자 또는 밑줄로 시작하고 영문자, 숫자, 밑줄만 포함하며 중복되지 않아야 합니다. 태그값은 최대 256자',
  'pages.job.trigger.form.hostLabel': '호스트 태그',
  'pages.job.trigger.form.hostLabel.extra':
    '호스트 주소를 담은 알림 태그(예: instance). 비워 두면 템플릿의 전체 대상 호스트에서 실행됩니다',
  'pages.job.trigger.form.hostLabel.tooltip':
    '입력하면 접속 주소가 이 태그값(:포트 제외)과 같은 대상 호스트에서만 실행됩니다. 찾지 못하면 건너뜁니다',
  'pages.job.trigger.form.hostLabel.rule':
    '영문자 또는 밑줄로 시작하고 영문자, 숫자, 밑줄만 포함',
  'pages.job.trigger.form.cooldown.extra':
    '트리거 후 이 시간 이내의 이벤트는 건너뜁니다. 0은 제한 없음',
  'pages.job.trigger.form.cooldown.rule': '쿨다운은 24시간을 넘을 수 없습니다',
  'pages.job.trigger.enable.title': "'{name}' 트리거를 활성화하시겠습니까?",
  'pages.job.trigger.enable.description':
    '활성화하면 외부 호출 / 일치한 알림이 작업을 자동 실행하며 사용자 신분으로 제출됩니다(담당자가 사용자로 바뀝니다).',
  'pages.job.trigger.disable.title': "'{name}' 트리거를 비활성화하시겠습니까?",
  'pages.job.trigger.disable.description':
    '비활성화하면 외부 호출이 거부되고 일치한 알림도 더 이상 트리거되지 않습니다. 이미 제출된 실행은 영향을 받지 않습니다.',
  'pages.job.trigger.resetToken.title':
    "'{name}' 트리거의 호출 토큰을 재설정하시겠습니까?",
  'pages.job.trigger.resetToken.description':
    '이전 토큰은 즉시 무효화됩니다: 이전 토큰을 쓰는 플로우 Webhook과 외부 시스템은 새 토큰으로 바꿀 때까지 호출에 실패합니다. 새 토큰은 한 번만 표시됩니다.',
  'pages.job.trigger.delete.title': "'{name}' 트리거를 삭제하시겠습니까?",
  'pages.job.trigger.delete.description':
    '삭제하면 해당 호출 토큰이 즉시 무효화되며 되돌릴 수 없습니다. 이미 제출된 실행은 영향을 받지 않습니다.',
  'pages.job.trigger.token.title.create': "'{name}' 트리거가 생성되었습니다",
  'pages.job.trigger.token.title.reset': "'{name}' 트리거의 새 토큰",
  'pages.job.trigger.token.warning.reset':
    '이전 토큰이 무효화되었습니다. 최대한 빨리 호출자의 설정을 업데이트해 주세요.',
  'pages.job.trigger.token.label': '호출 토큰',
  'pages.job.trigger.usage.url': '호출 주소(POST)',
  'pages.job.trigger.usage.curl': '호출 예시(requestId는 멱등 키, 선택)',
  'pages.job.trigger.usage.workflow': '플로우에서 사용',
  'pages.job.trigger.usage.workflow.webhook':
    '플로우 센터 → 플로우 설정 → Webhook: 주소에 위의 호출 주소를, 서명 키에 호출 토큰을 입력하세요.',
  'pages.job.trigger.usage.workflow.signal':
    "플로우에서 서비스 노드 뒤에 '시그널 대기' 노드를 추가하고 시그널명에 {signal}을(를) 입력하면 작업 종료 후 플로우가 이어집니다.",
  'pages.job.trigger.usage.workflow.noSignal':
    "이 트리거에는 시그널명이 설정되지 않았습니다: 플로우는 작업 종료를 기다리지 않습니다. 기다려야 한다면 트리거를 편집해 '플로우 시그널명'을 입력하세요.",
  'pages.job.trigger.usage.workflow.vars':
    '시그널 변수: jobExecutionId(실행 ID), jobStatus(실행 상태 3-10), jobSuccess(성공 여부).',
  'pages.job.trigger.fires': '트리거 기록',
  'pages.job.trigger.fires.title': '트리거 기록: {name}',
  'pages.job.trigger.fires.column.time': '트리거 시각',
  'pages.job.trigger.fires.column.result': '결과',
  'pages.job.trigger.fires.column.summary': '출처 요약',
  'pages.job.trigger.fires.column.reason': '건너뜀 / 실패 사유',
  'pages.job.trigger.fires.column.execution': '실행',
  'pages.job.trigger.fires.column.signal': '플로우 시그널',

  // 2차: 보안 정책
  'pages.job.policy.tab.rules': '위험 명령 규칙',
  'pages.job.policy.tab.global': '전역 정책',
  'pages.job.policy.rule.intro':
    '규칙은 정규식(RE2 문법)으로 빠른 실행의 명령, 스크립트 내용과 스크립트 인자, 배포 파일의 저장 경로와 파일 내용, 작업 템플릿 실행 시 입력하는 파라미터 값과 일치 여부를 검사합니다. 작업 템플릿의 Playbook 자체는 일치 대상이 아닙니다.',
  'pages.job.policy.rule.create.title': '규칙 생성',
  'pages.job.policy.rule.edit.title': '규칙 편집: {name}',
  'pages.job.policy.rule.draftName': '이름 없는 규칙',
  'pages.job.policy.rule.column.pattern': '정규식',
  'pages.job.policy.rule.column.action': '일치 시',
  'pages.job.policy.rule.form.pattern.extra':
    'RE2 문법. 검사 대상 텍스트에서 찾습니다. 역참조와 둘러보기는 지원하지 않습니다',
  'pages.job.policy.rule.form.action.1': '차단: 제출할 수 없습니다',
  'pages.job.policy.rule.form.action.2':
    '승인 필요: 제출 후 승인 대기가 되며 승인되어야 실행됩니다',
  'pages.job.policy.rule.form.action.3':
    '알림만: 실행자에게 알립니다. 제출에는 영향 없음',
  'pages.job.policy.rule.form.description.extra':
    '일치 시 실행자와 승인자에게 표시됩니다',
  'pages.job.policy.rule.form.test': '이 규칙 테스트',
  'pages.job.policy.rule.disable.title':
    "'{name}' 규칙을 비활성화하시겠습니까?",
  'pages.job.policy.rule.disable.description':
    '비활성화하면 이 규칙은 더 이상 일치에 참여하지 않으며 이전에 차단되거나 승인이 필요했던 명령을 바로 실행할 수 있습니다.',
  'pages.job.policy.rule.delete.title': "'{name}' 규칙을 삭제하시겠습니까?",
  'pages.job.policy.rule.delete.description':
    '삭제하면 되돌릴 수 없으며 이전에 차단되거나 승인이 필요했던 명령을 바로 실행할 수 있습니다.',
  'pages.job.policy.testAll': '전체 규칙 테스트',
  'pages.job.policy.test': '테스트',
  'pages.job.policy.test.placeholder': '명령 또는 스크립트 내용을 입력하세요',
  'pages.job.policy.test.hit': '{n}건 일치',
  'pages.job.policy.test.miss': '일치 없음',
  'pages.job.policy.global.workflow': '승인 플로우',
  'pages.job.policy.global.workflow.placeholder':
    '플로우 정의를 선택하세요. 비워 두면 미설정입니다',
  'pages.job.policy.global.workflow.extra':
    '승인이 필요한 실행은 이 플로우로 시작합니다. 활성화되어 게시되어 있어야 합니다. 미설정이면 이런 제출은 거부됩니다',
  'pages.job.policy.global.workflow.vars':
    '플로우에서 쓸 수 있는 변수: kind(유형 1-4), name, host_count, envs, reason, check, trigger(출처 1-5)',
  'pages.job.policy.global.workflow.notReady':
    '{name}({key}) · 비활성화되었거나 미게시',
  'pages.job.policy.global.workflow.unset': '승인 플로우가 설정되지 않았습니다',
  'pages.job.policy.global.workflow.unsaved': '변경됨. 저장 후 적용됩니다',
  'pages.job.policy.global.workflow.ready': "'{name}' 시작 가능",
  'pages.job.policy.global.workflow.unready':
    '이 플로우는 현재 시작할 수 없습니다(비활성화, 미게시 또는 삭제됨)',
  'pages.job.policy.global.workflow.warning':
    '승인 플로우를 사용할 수 없습니다: 승인이 필요한 템플릿, 보호 환경, 승인 필요 규칙에 일치한 빠른 실행을 모두 제출할 수 없습니다.',
  'pages.job.policy.global.protectedEnvs': '보호 환경',
  'pages.job.policy.global.protectedEnvs.extra':
    'CMDB 환경값(예: prod). Enter로 추가합니다. 대상에 이 환경이 포함되면 승인이 필요합니다(사전 검사도 동일)',
  'pages.job.policy.global.protectedEnvs.rule':
    '최대 {max}개, 각각 최대 {len}자',
  'pages.job.policy.global.adhocApproval': '빠른 실행은 항상 승인 필요',
  'pages.job.policy.global.adhocApproval.extra':
    '켜면 매번 빠른 실행에 먼저 승인이 필요합니다',
  'pages.job.policy.global.maxHosts': '한 건 실행의 호스트 수 상한',
  'pages.job.policy.global.maxHosts.extra':
    '상한을 넘는 대상은 제출할 수 없습니다. 0은 시스템 상한 {max} 사용',
  'pages.job.policy.global.updated': '{name}이(가) {time}에 수정됨',

  // 2차: 실행 통계
  'pages.job.stats.total': '총 실행 수',
  'pages.job.stats.successRate': '성공률',
  'pages.job.stats.avgDuration': '평균 소요 시간',
  'pages.job.stats.hostRuns': '호스트 실행 횟수',
  'pages.job.stats.active': '진행 중',
  'pages.job.stats.runners': '온라인 / 활성 노드',
  'pages.job.stats.trend': '일일 추이',
  'pages.job.stats.trend.total': '제출',
  'pages.job.stats.trend.success': '성공',
  'pages.job.stats.trend.failed': '실패',
  'pages.job.stats.byStatus': '상태별',
  'pages.job.stats.byKind': '유형별',
  'pages.job.stats.byTrigger': '트리거 출처별',
  'pages.job.stats.topTemplates': '가장 많이 실행된 작업 템플릿',
  'pages.job.stats.count': '실행 횟수',
  'pages.job.stats.failed': '실패 횟수',

  // 공통 결합 요소와 실행 호스트 열
  'pages.job.common.separator': '; ',
  'pages.job.common.withCode': '{name}({code})',
  'pages.job.execution.hostCol.ok': '성공',
  'pages.job.execution.hostCol.changed': '변경 있음',
  'pages.job.execution.hostCol.failed': '실패',
  'pages.job.execution.hostCol.unreachable': '도달 불가',
  'pages.job.execution.hostCol.skipped': '건너뜀',
  'pages.job.error.scheduleInvalid': '정기 작업 설정이 유효하지 않습니다',
  'pages.job.error.triggerInvalid': '트리거 설정이 유효하지 않습니다',
  'pages.job.runner.empty.new': '아직 등록된 실행 노드가 없습니다',
};
