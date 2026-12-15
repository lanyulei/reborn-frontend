/** 에이전트 모듈 문구(Agent 정의 / 실행 기록 / 스킬 / MCP 서버 / 메모리 검토) */
export default {
  'menu.agent': '에이전트',
  'menu.agent.definition': 'Agent 정의',
  'menu.agent.run': '실행 기록',
  'menu.agent.skill': '스킬',
  'menu.agent.mcp': 'MCP 서버',
  'menu.agent.memory': '메모리 검토',
  'permission.agent.agent.create': 'Agent 생성',
  'permission.agent.agent.edit': 'Agent 편집',
  'permission.agent.agent.delete': 'Agent 삭제',
  'permission.agent.run.start': '실행 시작',
  'permission.agent.run.decide': '쓰기 작업 승인',
  'permission.agent.run.cancel': '실행 취소',
  'permission.agent.skill.create': '스킬 생성',
  'permission.agent.skill.edit': '스킬 편집',
  'permission.agent.skill.delete': '스킬 삭제',
  'permission.agent.mcp.create': 'MCP 서버 등록',
  'permission.agent.mcp.edit': 'MCP 서버 편집',
  'permission.agent.mcp.delete': 'MCP 서버 삭제',
  'permission.agent.memory.review': '메모리 검토',
  'permission.agent.memory.delete': '메모리 삭제',

  'enum.agent.mcpAuth.none': '없음',
  'enum.agent.mcpAuth.bearer': 'Bearer 토큰',
  'enum.agent.mcpAuth.header': '사용자 지정 헤더',
  'enum.agent.mcpSync.never': '미동기화',
  'enum.agent.mcpSync.ok': '동기화됨',
  'enum.agent.mcpSync.changed': '변경 있음',
  'enum.agent.mcpSync.failed': '동기화 실패',
  'enum.agent.trigger.manual': '수동',
  'enum.agent.trigger.schedule': '예약',
  'enum.agent.trigger.incident': '인시던트',
  'enum.agent.writePolicy.propose': '쓰기 작업 승인 대기',
  'enum.agent.writePolicy.deny': '읽기 전용',
  'enum.agent.run.pending': '큐 대기',
  'enum.agent.run.waiting': '승인 대기',
  'enum.agent.run.succeeded': '완료됨',
  'enum.agent.run.failed': '실패',
  'enum.agent.run.cancelled': '취소됨',
  'enum.agent.memoryScope.user': '사용자',
  'enum.agent.memoryScope.object': '객체',
  'enum.agent.memoryScope.agent': 'Agent',
  'enum.agent.memoryStatus.pending': '검토 대기',
  'enum.agent.memoryStatus.active': '활성',
  'enum.agent.memoryStatus.rejected': '기각됨',

  // 스킬
  'pages.agent.skill.intro':
    "스킬은 어시스턴트가 보는 처리 매뉴얼입니다: 시스템 프롬프트에는 이름과 한 줄 설명만 넣고, 본문은 필요할 때 로드합니다. '추천 도구'는 어떤 도구를 우선할지 알려주는 힌트일 뿐 권한을 확대하지 않습니다.",
  'pages.agent.skill.search.placeholder': '이름 / 제목 / 설명',
  'pages.agent.skill.column.name': '이름',
  'pages.agent.skill.column.title': '제목',
  'pages.agent.skill.column.description': '설명',
  'pages.agent.skill.column.tools': '추천 도구',
  'pages.agent.skill.column.version': '버전',
  'pages.agent.skill.create.title': '스킬 생성',
  'pages.agent.skill.edit.title': '스킬 편집: {name}',
  'pages.agent.skill.form.name.tooltip':
    '소문자 영문으로 시작하고 소문자, 숫자, 밑줄, 하이픈만 사용하며 2-64자입니다. 생성 후에는 변경할 수 없습니다.',
  'pages.agent.skill.form.name.pattern':
    '소문자 영문으로 시작, 소문자·숫자·밑줄·하이픈만, 2-64자',
  'pages.agent.skill.form.description.tooltip':
    '어시스턴트가 이 문장으로 스킬을 로드할 시점을 판단합니다. 적용되는 상황을 한 문장으로 명확히 쓰세요.',
  'pages.agent.skill.form.body': '본문',
  'pages.agent.skill.form.body.tooltip':
    'Markdown 처리 절차이며 최대 64KB입니다. 어시스턴트는 로드 후 절차대로 실행합니다. 지시만 쓰고 자격 증명을 붙여 넣지 마세요.',
  'pages.agent.skill.form.tools.tooltip':
    '플랫폼 도구 이름(예: CmdbCIService_ListCIs)을 쉼표로 구분해 최대 32개까지. 도구 카탈로그에 있는 도구여야 하며 MCP 도구 이름은 지정할 수 없습니다. 어떤 도구를 우선할지 알려주는 힌트일 뿐, 쓸 수 있는 도구를 제한하지도 권한을 확대하지도 않습니다. 비워 두면 힌트 없음.',
  'pages.agent.skill.form.tools.placeholder':
    'CmdbCIService_ListCIs, MonitorAlertService_ListAlerts',
  'pages.agent.skill.disable.title': "스킬 '{name}'을(를) 비활성화할까요?",
  'pages.agent.skill.disable.description':
    '비활성화하면 어시스턴트가 이 스킬을 볼 수 없게 됩니다. 진행 중인 대화에는 영향이 없습니다.',
  'pages.agent.skill.delete.title': "스킬 '{name}'을(를) 삭제할까요?",
  'pages.agent.skill.delete.description':
    '이 스킬을 참조하는 Agent 정의는 오류가 나지 않고, 로드만 되지 않습니다.',

  // MCP 서버
  'pages.agent.mcp.intro':
    '원격 MCP 서버(Streamable HTTP)를 등록합니다. 자격 증명은 쓰기 전용입니다. 도구는 데이터 플레인이 발견해 여기에 스냅숏으로 등록되며, 하나씩 승인해야 어시스턴트가 볼 수 있고, 도구 설명이나 입력 파라미터가 바뀌면 승인이 자동으로 취소됩니다.',
  'pages.agent.mcp.search.placeholder': '이름 / 제목 / 주소',
  'pages.agent.mcp.column.name': '이름',
  'pages.agent.mcp.column.title': '제목',
  'pages.agent.mcp.column.description': '설명',
  'pages.agent.mcp.column.url': '주소',
  'pages.agent.mcp.column.auth': '인증',
  'pages.agent.mcp.column.tools': '도구',
  'pages.agent.mcp.column.sync': '동기화',
  'pages.agent.mcp.tools.count': '{approved} / {total} 승인됨',
  'pages.agent.mcp.action.create': '서버 등록',
  'pages.agent.mcp.action.tools': '도구',
  'pages.agent.mcp.action.sync': '도구 동기화',
  'pages.agent.mcp.action.review': '검토 저장',
  'pages.agent.mcp.create.title': 'MCP 서버 등록',
  'pages.agent.mcp.create.success':
    '등록했습니다. 먼저 도구를 동기화하고 승인한 뒤 활성화하세요',
  'pages.agent.mcp.edit.title': 'MCP 서버 편집: {name}',
  'pages.agent.mcp.edit.retarget.title': '주소나 인증 방식을 변경할까요?',
  'pages.agent.mcp.edit.retarget.description':
    "주소나 인증 방식이 바뀌면 등록된 도구 스냅숏이 새 서버와 더는 일치하지 않을 수 있습니다. 저장하면 이 서버는 비활성화되고 모든 도구 승인이 취소됩니다. '도구 동기화'를 다시 하고 하나씩 승인한 뒤 다시 활성화해야 합니다. 그때까지는 모든 대화에서 이 도구를 쓸 수 없습니다.",
  'pages.agent.mcp.edit.retarget.success':
    '저장했습니다. 서버가 비활성화되고 도구 승인이 취소되었으니, 도구를 다시 동기화하고 승인한 뒤 활성화하세요',
  'pages.agent.mcp.form.name.tooltip':
    '소문자 영문으로 시작하고 소문자, 숫자, 밑줄, 하이픈만 사용하며 2-32자입니다. 모델이 보는 도구 이름의 접두사가 되며 생성 후에는 변경할 수 없습니다.',
  'pages.agent.mcp.form.name.pattern':
    '소문자 영문으로 시작, 소문자·숫자·밑줄·하이픈만, 2-32자',
  'pages.agent.mcp.form.url.tooltip':
    'http / https 주소입니다(내부 주소는 아웃바운드 정책에 따라 허용). 로컬 stdio 프로세스는 지원하지 않습니다.',
  'pages.agent.mcp.form.authHeader': '헤더 이름',
  'pages.agent.mcp.form.credential': '자격 증명',
  'pages.agent.mcp.form.credential.keep': '비워 두면 기존 자격 증명 유지',
  'pages.agent.mcp.form.roles': '사용 가능한 역할',
  'pages.agent.mcp.form.roles.tooltip':
    '이 역할을 가진 사용자(및 그 Agent 머신 계정)만 이 서버의 도구를 쓸 수 있습니다. 비워 두면 모두를 뜻합니다.',
  'pages.agent.mcp.form.roles.placeholder': '비워 두면 제한 없음',
  'pages.agent.mcp.disable.title': "MCP 서버 '{name}'을(를) 비활성화할까요?",
  'pages.agent.mcp.disable.description':
    '비활성화하면 모든 대화에서 즉시 이 도구가 보이지 않게 됩니다.',
  'pages.agent.mcp.delete.title': "MCP 서버 '{name}'을(를) 삭제할까요?",
  'pages.agent.mcp.delete.description':
    '도구 스냅숏과 승인 기록도 함께 삭제됩니다.',
  'pages.agent.mcp.sync.success':
    '도구 스냅숏을 동기화했습니다. 하나씩 검토하세요',
  'pages.agent.mcp.tools.title': '도구 검토: {name}',
  'pages.agent.mcp.tools.intro':
    "먼저 '도구 동기화'로 서버가 선언한 도구를 가져온 뒤 '승인'을 하나씩 체크하세요. '읽기 전용'으로 표시되지 않은 도구는 모두 쓰기 작업으로 취급됩니다: 채팅에서는 사용자 확인이 필요하고, 자율 실행에서는 사람이 결정할 때까지 보류됩니다.",
  'pages.agent.mcp.tools.empty':
    '아직 도구 스냅숏이 없습니다. 먼저 동기화하세요',
  'pages.agent.mcp.tool.name': '도구',
  'pages.agent.mcp.tool.description': '설명',
  'pages.agent.mcp.tool.hint': '서버 선언',
  'pages.agent.mcp.tool.hint.readOnly': '읽기 전용',
  'pages.agent.mcp.tool.hint.write': '쓰기 있음',
  'pages.agent.mcp.tool.readOnly': '읽기 전용으로 취급',
  'pages.agent.mcp.tool.approved': '승인',
  'pages.agent.mcp.tool.changed': '변경',
  'pages.agent.mcp.tool.changed.yes': '변경됨',

  // Agent 정의
  'pages.agent.definition.intro':
    'Agent는 머신 계정 신분으로 자율 실행되며 권한은 그 계정의 역할에서 나옵니다. 여기의 도구 / 스킬 / MCP 허용 목록은 권한을 좁히기만 합니다. 쓰기 작업은 기본적으로 사람의 결정을 기다리고, 작업 실행은 반드시 승인을 거칩니다.',
  'pages.agent.definition.search.placeholder': '이름 / 제목',
  'pages.agent.definition.column.name': '이름',
  'pages.agent.definition.column.title': '제목',
  'pages.agent.definition.column.user': '머신 계정',
  'pages.agent.definition.column.writePolicy': '쓰기 정책',
  'pages.agent.definition.column.scope': '범위',
  'pages.agent.definition.scope.tools': '도구 {n}',
  'pages.agent.definition.scope.skills': '스킬 {n}',
  'pages.agent.definition.scope.allSkills': '모든 스킬',
  'pages.agent.definition.scope.mcp': 'MCP {n}',
  'pages.agent.definition.action.triggers': '트리거',
  'pages.agent.definition.action.start': '실행 시작',
  'pages.agent.definition.create.title': 'Agent 생성',
  'pages.agent.definition.create.success':
    "생성했으며 현재 비활성화 상태입니다. 설정을 확인한 뒤 '활성화'를 누르고, 그다음 트리거를 설정하거나 수동으로 실행을 시작하세요",
  'pages.agent.definition.edit.title': 'Agent 편집: {name}',
  'pages.agent.definition.form.name.tooltip':
    '소문자 영문으로 시작하고 소문자, 숫자, 밑줄, 하이픈만 사용하며 2-64자입니다. 생성 후에는 변경할 수 없습니다.',
  'pages.agent.definition.form.name.pattern':
    '소문자 영문으로 시작, 소문자·숫자·밑줄·하이픈만, 2-64자',
  'pages.agent.definition.form.description': '설명',
  'pages.agent.definition.form.user.tooltip':
    '실행 시의 신분입니다. 활성화된 비관리자 사용자여야 하며, 전용 머신 계정을 만들어 최소 역할만 부여할 것을 권장합니다. 다른 사람의 계정을 연결할 수 있는 것은 슈퍼 관리자뿐이며, 그 외 담당자는 자신의 계정만 연결할 수 있습니다.',
  'pages.agent.definition.form.user.selfOnly':
    '슈퍼 관리자가 아니므로 자신의 계정만 선택할 수 있습니다(Agent는 사용자의 권한으로 실행됩니다). 전용 머신 계정을 연결하려면 슈퍼 관리자에게 문의하세요.',
  'pages.agent.definition.form.user.placeholder': '사용자 이름 / 이름 검색',
  'pages.agent.definition.form.instructions': '지시문',
  'pages.agent.definition.form.instructions.tooltip':
    '시스템 프롬프트에 추가하는 역할과 경계 설명입니다. 최대 16KB.',
  'pages.agent.definition.form.tools': '도구 허용 목록',
  'pages.agent.definition.form.tools.tooltip':
    '플랫폼 또는 MCP 도구 이름을 쉼표로 구분해 지정합니다. 비워 두면 머신 계정 권한 안의 모든 도구를 뜻합니다.',
  'pages.agent.definition.form.restrictSkills': '스킬 제한',
  'pages.agent.definition.form.restrictSkills.tooltip':
    '끄면 활성화된 모든 스킬을 로드할 수 있습니다. 켜면 아래에 나열한 스킬만 로드할 수 있습니다.',
  'pages.agent.definition.form.skills': '스킬 이름',
  'pages.agent.definition.form.mcp': 'MCP 서버',
  'pages.agent.definition.form.mcp.tooltip':
    '사용을 허락할 MCP 서버 이름을 쉼표로 구분해 지정합니다. 비워 두면 MCP를 사용하지 않습니다.',
  'pages.agent.definition.form.writePolicy.tooltip':
    "'쓰기 작업 승인 대기': 쓰기 도구를 만나면 실행이 멈추고 누군가 승인해야 계속합니다. '읽기 전용': 쓰기 도구를 모두 숨깁니다.",
  'pages.agent.definition.form.maxSteps': '최대 단계 수',
  'pages.agent.definition.form.timeout': '시간 초과(초)',
  'pages.agent.definition.form.budget': '일일 토큰 예산',
  'pages.agent.definition.form.budget.tooltip':
    '0은 제한 없음을 뜻합니다. 초과하면 그날 남은 실행은 곧바로 실패합니다.',
  'pages.agent.definition.disable.title':
    "Agent '{name}'을(를) 비활성화할까요?",
  'pages.agent.definition.disable.description':
    '비활성화하면 즉시 비웁니다: 대기와 보류 중인 실행이 모두 취소되고 트리거도 실행을 만들지 않습니다.',
  'pages.agent.definition.delete.title': "Agent '{name}'을(를) 삭제할까요?",
  'pages.agent.definition.delete.description':
    '트리거도 함께 삭제됩니다. 실행 기록은 유지됩니다.',
  'pages.agent.definition.start.title': '실행 시작: {name}',
  'pages.agent.definition.start.success':
    "큐에 넣었습니다. '실행 기록'에서 확인하세요",
  'pages.agent.definition.start.prompt': '작업',
  'pages.agent.definition.start.prompt.tooltip':
    '비워 두면 수동 트리거의 프롬프트를 사용합니다. 수동 트리거가 없으면 필수입니다.',

  // 트리거
  'pages.agent.trigger.title': '트리거: {name}',
  'pages.agent.trigger.intro':
    "예약 트리거의 최소 간격은 5분입니다. 인시던트 트리거는 인시던트가 열릴 때 실행을 만들고, 프롬프트에는 '{{.Title}}' / '{{.Severity}}' / '{{.Number}}' 등의 필드를 쓸 수 있습니다. 경보 / 티켓 트리거는 새 경보나 새 티켓이 있을 때 실행을 만듭니다(쿨다운마다 최대 한 번, 활성화 이후의 새 이벤트만 대상).",
  'pages.agent.trigger.action.create': '트리거 생성',
  'pages.agent.trigger.edit.title': '트리거 편집: {name}',
  'pages.agent.trigger.delete.title': "트리거 '{name}'을(를) 삭제할까요?",
  'pages.agent.trigger.form.name': '이름',
  'pages.agent.trigger.form.kind': '유형',
  'pages.agent.trigger.form.prompt': '프롬프트',
  'pages.agent.trigger.form.prompt.tooltip': '매번 실행의 작업 설명입니다.',
  'pages.agent.trigger.form.prompt.incident':
    "Go 템플릿. '{{.ID}}' '{{.Number}}' '{{.Title}}' '{{.Severity}}' '{{.BusinessID}}' '{{.URL}}' 을(를) 참조할 수 있습니다.",
  'pages.agent.trigger.form.cron': 'Cron',
  'pages.agent.trigger.form.cron.tooltip':
    '표준 5필드 cron입니다. 최소 간격 5분.',
  'pages.agent.trigger.form.timezone': '시간대',
  'pages.agent.trigger.form.timezone.tooltip':
    'IANA 시간대 이름(예: Asia/Shanghai). cron은 이 시간대로 해석되며 여러 인스턴스에서 일치합니다.',
  'pages.agent.trigger.form.severities': '인시던트 심각도',
  'pages.agent.trigger.form.severities.placeholder': '비워 두면 모든 등급',
  'pages.agent.trigger.form.cooldown': '쿨다운(초)',
  'pages.agent.trigger.form.cooldown.tooltip':
    '같은 트리거의 두 실행 사이 최단 간격으로, 인시던트 폭주를 막습니다.',
  'pages.agent.trigger.form.businessIds': '비즈니스 범위',
  'pages.agent.trigger.form.businessIds.tooltip':
    '인시던트가 속한 비즈니스 ID를 쉼표로 구분해 지정합니다. 비워 두면 모두.',
  'pages.agent.trigger.column.detail': '내용',
  'pages.agent.trigger.allSeverities': '모든 등급',

  // 실행
  'pages.agent.run.intro':
    "자율 실행은 데이터 플레인에서 진행되며 여기서 큐와 결과를 봅니다. '승인 대기' 상태의 실행은 상세를 열어 보류 중인 쓰기 작업을 승인하거나 거부할 수 있습니다.",
  'pages.agent.run.column.agent': 'Agent',
  'pages.agent.run.column.kind': '트리거',
  'pages.agent.run.column.prompt': '작업',
  'pages.agent.run.column.result': '결과',
  'pages.agent.run.column.finishTime': '종료 시각',
  'pages.agent.run.column.usage': '사용량',
  'pages.agent.run.column.attempts': '시도 횟수',
  'pages.agent.run.column.error': '오류',
  'pages.agent.run.usage':
    '{steps}단계 · 입력 {prompt} / 출력 {completion} token',
  'pages.agent.run.running': '실행 중',
  'pages.agent.run.action.cancel': '취소',
  'pages.agent.run.cancel.title': '이 실행을 취소할까요?',
  'pages.agent.run.cancel.description':
    '대기 중인 것은 곧바로 무효화되고, 실행 중인 것은 다음 단계에서 멈춥니다.',
  'pages.agent.run.cancel.success': '취소했습니다',
  'pages.agent.run.detail.title': '실행 상세: {name}',
  'pages.agent.run.pending.title': '보류 중인 쓰기 작업: {tool}',
  'pages.agent.run.decide.approve': '승인하고 실행',
  'pages.agent.run.decide.reject': '거부',
  'pages.agent.run.decide.approved': '승인했습니다. 실행을 계속합니다',
  'pages.agent.run.decide.rejected': '거부했습니다. 실행을 계속합니다',
  'pages.agent.run.messages.empty': '아직 대화 메시지가 없습니다',
  'pages.agent.run.messages.user': '작업',
  'pages.agent.run.messages.assistant': '어시스턴트',
  'pages.agent.run.tool.write': '쓰기',

  // 메모리
  'pages.agent.memory.intro':
    "어시스턴트가 대화를 넘어 기억하는 사실입니다. 채팅에서는 사용자가 확인하면 곧바로 활성화됩니다. 자율 실행이 쓴 것은 먼저 '검토 대기'가 되고, 승인된 뒤에야 이후 대화에서 읽힙니다.",
  'pages.agent.memory.column.scope': '범위',
  'pages.agent.memory.column.scopeKey': '범위 키',
  'pages.agent.memory.search.scopeKey': '사용자 ID / 객체 키 / Agent ID',
  'pages.agent.memory.column.content': '내용',
  'pages.agent.memory.column.source': '출처',
  'pages.agent.memory.column.reviewer': '검토자',
  'pages.agent.memory.action.approve': '승인',
  'pages.agent.memory.action.reject': '기각',
  'pages.agent.memory.approve.success': '활성화되었습니다',
  'pages.agent.memory.reject.title': '이 메모리를 기각할까요?',
  'pages.agent.memory.reject.success': '기각했습니다',
  'menu.agent.insight': '에이전트 인사이트',
  'permission.agent.skill.distill': '실행에서 스킬 증류',
  'pages.agent.skill.column.source': '출처',
  'pages.agent.skill.source.manual': '수작업',
  'pages.agent.skill.source.distilled': '증류',
  'pages.agent.skill.form.modules': '미리 로드할 모듈',
  'pages.agent.skill.form.modules.tooltip':
    '스킬을 로드할 때 이 도구 모듈(cmdb, monitor 등)을 함께 로드해 load_tools를 한 번 아낍니다.',
  'pages.agent.skill.form.outputSchema': '결론 스키마',
  'pages.agent.skill.form.outputSchema.tooltip':
    'JSON Schema입니다. 자율 실행이 이 스킬을 로드하면 최종 결론은 이 스키마에 맞는 JSON이어야 하며, 검증을 통과한 결론은 구조화되어 실행 기록에 저장됩니다. 비워 두면 자유 텍스트입니다.',
  'pages.agent.skill.form.outputSchema.tooLarge':
    '결론 스키마는 16 KiB를 넘을 수 없습니다(UTF-8 바이트 수 기준, 한자 한 자는 3바이트)',
  'pages.agent.run.column.resultJson': '구조화된 결론',
  'pages.agent.run.action.distill': '스킬로 증류',
  'pages.agent.run.action.exportEval': '평가 케이스로 내보내기',
  'pages.agent.run.action.exportEval.source': '에이전트 실행',
  'pages.agent.run.distill.success':
    "스킬 초안 {name}을(를) 생성했습니다(비활성화). '스킬' 페이지에서 검토한 뒤 활성화하세요",
  'pages.agent.run.decide.note.placeholder':
    '메모나 추가 지시(선택): 사용자 메시지로 대화에 들어가고 모델이 이에 따라 계속합니다',
  'pages.agent.insight.tools.hint':
    '실패가 많거나 실패 직후 재시도가 많은 도구는 대개 설명이 불명확한 것이므로 우선적으로 다시 쓰세요.',
  'pages.agent.insight.days': '통계 기간',
  'pages.agent.insight.tools.title': '도구 호출',
  'pages.agent.insight.turns.title': '턴',
  'pages.agent.insight.models.title': '모델 사용량',
  'pages.agent.insight.col.tool': '도구',
  'pages.agent.insight.col.calls': '호출',
  'pages.agent.insight.col.succeeded': '성공',
  'pages.agent.insight.col.failed': '실패',
  'pages.agent.insight.col.denied': '권한 없음',
  'pages.agent.insight.col.rejected': '거부됨',
  'pages.agent.insight.col.retry': '실패 후 재시도',
  'pages.agent.insight.col.avgMs': '평균 소요 시간(밀리초)',
  'pages.agent.insight.col.kind': '종류',
  'pages.agent.insight.col.turns': '턴',
  'pages.agent.insight.col.completed': '완료',
  'pages.agent.insight.col.awaiting': '확인 대기',
  'pages.agent.insight.col.awaiting.tip':
    "'사용자의 쓰기 작업 확인 대기'에서 멈춘 턴 수입니다: 어시스턴트가 쓰기 작업을 제안해 이 턴은 거기서 끝나고, 사용자가 확인하거나 거부하기를 기다립니다.",
  'pages.agent.insight.col.cancelled': '취소',
  'pages.agent.insight.col.steps': '단계 수',
  'pages.agent.insight.col.tokens': 'token(입력 / 출력)',
  'pages.agent.insight.col.feedback': '피드백(좋아요 / 싫어요)',
  'pages.agent.insight.col.compacted': '압축',
  'pages.agent.insight.col.compacted.tip':
    '대화가 너무 길어져 이전 기록을 요약으로 압축한 턴 수입니다. 수가 많으면 대화가 전반적으로 길다는 뜻입니다.',
  'pages.agent.insight.col.model': '모델',
  'enum.agent.turnKind.chat': '대화',
  'enum.agent.turnKind.confirm': '확인',
  'enum.agent.turnKind.agent': '자율 실행',
  'enum.agent.turnKind.subagent': '서브 에이전트',
  'pages.agent.memory.delete.title': '이 메모리를 삭제할까요?',
  // 자율 루프: 자동 승인, 결론 검증, 실행 알림, 경보 / 티켓 트리거
  'enum.agent.trigger.alert': '경보',
  'enum.agent.trigger.ticket': '티켓',
  'enum.agent.verify.verified': '검증됨',
  'enum.agent.verify.unverified': '맞지 않는 진술 있음',
  'enum.agent.verify.skipped': '검증 못 함',
  'enum.agent.toolStatus.pending': '승인 대기',
  'enum.agent.toolStatus.approved': '승인됨, 실행 중',
  'enum.agent.toolStatus.rejected': '거부됨',
  'enum.agent.toolStatus.denied': '권한 없음',
  'enum.agent.toolStatus.succeeded': '성공',
  'enum.agent.toolStatus.failed': '실패',
  'enum.agent.toolStatus.cancelled': '취소됨',
  'pages.agent.definition.scope.auto': '자동 승인 {n}',
  'pages.agent.definition.form.autoTools': '자동 승인할 쓰기 작업',
  'pages.agent.definition.form.autoTools.tooltip':
    '자율 실행에서 이 쓰기 작업은 사람의 결정을 기다리지 않고 곧바로 실행되며 기록이 남습니다. 플랫폼이 지정한 저위험 부가적 작업(경보 확인 / 코멘트, 인시던트 코멘트와 처리 제안, 티켓 만들기와 댓글 등)만 선택할 수 있고, 닫기, 승인, 삭제, 일괄류 작업은 선택할 수 없습니다. 외부 데이터(MCP)를 읽은 실행에는 적용되지 않으며, 여전히 모두 사람을 기다립니다.',
  'pages.agent.definition.form.autoTools.extra':
    '선택한 도구는 위의 도구 허용 목록에도 함께 있어야 합니다. 실행마다 자동 승인은 최대 10회입니다.',
  'pages.agent.definition.form.autoTools.placeholder':
    '선택 안 함 = 모든 쓰기 작업이 사람의 결정 대기',
  'pages.agent.definition.form.notifyUsers': '알림 대상',
  'pages.agent.definition.form.notifyUsers.tooltip':
    '실행이 아래에서 체크한 상태에 도달하면 이 사람들에게 알립니다. 수동으로 시작한 실행은 시작한 사람에게 따로 알립니다. 선택하지 않으면 알림 규칙의 구독 해석에 맡깁니다.',
  'pages.agent.definition.form.notifyUsers.placeholder':
    '사용자 검색, 최대 20명',
  'pages.agent.definition.form.notifyEvents': '알림 시점',
  'pages.agent.definition.notifyEvent.waiting': '승인 대기 중인 쓰기 작업 있음',
  'pages.agent.definition.notifyEvent.failed': '실행 실패',
  'pages.agent.definition.notifyEvent.succeeded': '실행 성공',
  'pages.agent.trigger.form.prompt.feed':
    "Go 템플릿. '{{.ID}}' '{{.Title}}' '{{.Severity}}' '{{.Time}}', 그리고 '{{index .Fields \"이름\"}}' 을(를) 참조할 수 있습니다: 경보에는 rule_name / severity_label / datasource_name과 각 이벤트 레이블(예: instance), 티켓에는 number / template_name / category_name이 있습니다.",
  'pages.agent.trigger.form.alertSeverities': '경보 심각도',
  'pages.agent.trigger.form.ticketPriorities': '티켓 우선순위',
  'pages.agent.trigger.alertSeverity.1': '정보',
  'pages.agent.trigger.alertSeverity.2': '경고',
  'pages.agent.trigger.alertSeverity.3': '심각',
  'pages.agent.trigger.alertSeverity.4': '치명적',
  'pages.agent.trigger.ticketPriority': '우선순위 {n}',
  'pages.agent.trigger.form.cooldown.feed':
    '두 번 트리거 사이의 최소 간격이며 최소 60초입니다. 쿨다운 기간에 도착한 이벤트는 실행을 일으키지 않습니다(경보 폭주로 큐가 차는 것을 막습니다).',
  'pages.agent.trigger.cooldownText': '쿨다운 {n}초',
  'pages.agent.run.tool.auto': '자동 승인',
  'pages.agent.run.column.verify': '결론 검증',
  // 지속성: 후속 작업, Agent 릴레이, 결론 기록, 모델 성과, 평가 후보
  'enum.agent.trigger.agent': '상류 Agent',
  'enum.agent.trigger.followup': '후속',
  'enum.agent.followup.pending': '트리거 대기',
  'enum.agent.followup.fired': '트리거됨',
  'enum.agent.followup.cancelled': '취소됨',
  'enum.agent.followup.expired': '만료됨',
  'pages.agent.definition.form.maxFollowups': '최대 후속 횟수',
  'pages.agent.definition.form.maxFollowups.tooltip':
    "Agent가 실행이 끝나기 전에 '잠시 뒤에 다시 보기'를 등록할 수 있고, 기한이 되면 지난 결론을 담아 자동으로 한 번 더 실행합니다. 한 건을 최대 몇 번까지 후속할 수 있는지입니다(0 = 허용 안 함, 최대 10회). 마지막 회차에서는 반드시 최종 결론을 내야 합니다. 후속 간격은 10분에서 7일까지, 후속 체인 전체는 최대 14일입니다.",
  'pages.agent.definition.form.strongSteps': '강력 모델 단계 수',
  'pages.agent.definition.form.strongSteps.tooltip':
    '한 번의 실행에서 강력 모델로 바꿔 쓸 수 있는 최대 단계 수입니다(실행이 버거울 때 자동 승격). 0 = 플랫폼 설정 따름, -1 = 승격 안 함.',
  'pages.agent.definition.form.postResult': '결론 기록 대상',
  'pages.agent.definition.form.postResult.tooltip':
    '실행이 성공하면 결론을 대상 객체에 기록합니다: 현재는 인시던트를 지원합니다(검증 결과와 실행 링크를 담은 타임라인의 플랫폼 안내 한 건).',
  'pages.agent.trigger.form.sourceAgent': '상류 Agent',
  'pages.agent.trigger.form.sourceAgent.tooltip':
    '상류 Agent의 실행이 성공하고 결론이 아래 조건을 만족하면 이 Agent를 트리거합니다. 상류의 결론은 배경 자료로 전달됩니다. 릴레이는 최대 2단계이며 순환을 만들 수 없습니다.',
  'pages.agent.trigger.form.match': '결론 조건',
  'pages.agent.trigger.form.match.tooltip':
    "한 줄에 '필드=값' 형식으로 상류 구조화 결론의 최상위 필드와 동등 비교를 하며, 모두 만족해야 트리거합니다. 비워 두면 상류가 성공할 때마다 트리거합니다.",
  'pages.agent.trigger.form.requireVerified': '검증된 결론만 허용',
  'pages.agent.trigger.form.requireVerified.tooltip':
    '상류 결론이 검증을 통과하지 못했으면(도구 데이터에 출처를 찾을 수 없는 진술이 있거나 검증 자체를 하지 않았으면) 트리거하지 않습니다.',
  'pages.agent.trigger.sourceText': '상류: {name}',
  'pages.agent.run.column.lineage': '계보',
  'pages.agent.run.lineage.followup': '후속 {n}회차',
  'pages.agent.run.lineage.chain': '릴레이 {n}단계',
  'pages.agent.run.lineage.posted': '결론을 객체에 기록함',
  'pages.agent.run.lineage.source': '이전 실행 보기',
  'pages.agent.followup.title': '후속 작업',
  'pages.agent.followup.intro':
    'Agent가 실행 종료 전에 등록한 재확인으로, 기한이 되면 자동으로 한 번 더 실행됩니다. Agent가 비활성화되었거나, 원본 실행이 성공하지 않았거나, 횟수 한도를 넘었거나, 하루 넘게 지연되면 트리거되지 않습니다.',
  'pages.agent.followup.column.note': '기한에 볼 것',
  'pages.agent.followup.column.seq': '회차',
  'pages.agent.followup.column.due': '기한 시각',
  'pages.agent.followup.action.run': '실행 보기',
  'pages.agent.followup.cancel.title': '이 후속을 취소할까요?',
  'pages.agent.insight.col.successRate': '완료율',
  'pages.agent.insight.col.avgSteps': '평균 단계 수',
  'pages.agent.insight.col.toolFailRate': '도구 실패율',
  'pages.agent.insight.col.escalated': '승격',
  'pages.agent.insight.col.escalated.tip':
    '한 단계 이상 강력 모델로 바꿔 쓴 턴 수입니다(실행이 버거울 때 자동 승격). 승격된 턴은 강력 모델 행에 계상됩니다.',
  'pages.agent.insight.col.fallback': '폴백',
  'pages.agent.insight.col.fallback.tip':
    '선택한 모델 엔드포인트를 사용할 수 없어(서킷 브레이크, 네트워크 오류, 5xx 또는 속도 제한) 한 단계 이상 폴백 엔드포인트로 전환한 턴 수입니다.',
  'pages.agent.insight.col.guardBlocks': '가드 차단',
  'pages.agent.insight.col.guardBlocks.tip':
    '실행 전에 차단된 도구 호출 횟수입니다: 입력 파라미터가 도구의 파라미터 정의에 맞지 않거나 동일한 호출을 반복한 경우입니다.',
  'pages.agent.insight.col.verify': '검증(통과 / 미통과)',
  'pages.agent.insight.col.reasons': '선정 이유',
  'pages.agent.insight.col.who': 'Agent / 사용자',
  'pages.agent.insight.col.note': '피드백 메모',
  'pages.agent.insight.action.openRun': '실행 열기',
  'pages.agent.insight.candidates.title': '평가 후보',
  'pages.agent.insight.candidates.hint':
    '평가 케이스로 보강할 가치가 있는 턴입니다. 자율 실행은 실행 상세에서 내보내고, 대화는 본인이 대화에서 내보냅니다',
  'pages.agent.insight.reason.feedback_down': '사용자가 도움 안 됨 표시',
  'pages.agent.insight.reason.write_rejected': '쓰기 작업 거부됨',
  'pages.agent.insight.reason.unverified': '결론 검증 미통과',
  'pages.agent.insight.reason.failed': '실행 실패',
};
