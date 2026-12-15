/** 백엔드 오류 코드(Kratos Status.reason)의 공통 문구: 각 도메인 요청 계층에서 별도로 처리하지 않는 오류 코드는 @/services/system/errorReasons 가 여기로 폴백됩니다. 키: app.reason.<REASON> */
export default {
  'app.reason.AGENT_SKILL_NOT_FOUND': '스킬이 없거나 삭제되었습니다',
  'app.reason.AGENT_SKILL_NAME_EXISTS': '스킬 이름이 이미 사용 중입니다',
  'app.reason.AGENT_SKILL_INVALID': '스킬 내용이 유효하지 않습니다',
  'app.reason.AGENT_MCP_SERVER_NOT_FOUND': 'MCP 서버가 없거나 삭제되었습니다',
  'app.reason.AGENT_MCP_SERVER_NAME_EXISTS':
    'MCP 서버 이름이 이미 사용 중입니다',
  'app.reason.AGENT_MCP_SERVER_INVALID': 'MCP 서버 설정이 유효하지 않습니다',
  'app.reason.AGENT_MCP_TOOL_NOT_FOUND':
    '검토할 도구가 동기화된 도구 목록에 없습니다. 먼저 도구를 동기화하세요',
  'app.reason.AGENT_MCP_SYNC_FAILED':
    '동기화 실패: MCP 서버에 연결할 수 없거나 서버가 오류를 반환했습니다',
  'app.reason.AGENT_NOT_FOUND': 'Agent가 없거나 삭제되었습니다',
  'app.reason.AGENT_NAME_EXISTS': 'Agent 이름이 이미 사용 중입니다',
  'app.reason.AGENT_INVALID': 'Agent 또는 트리거 설정이 유효하지 않습니다',
  'app.reason.AGENT_TRIGGER_NOT_FOUND': '트리거가 없습니다',
  'app.reason.AGENT_RUN_NOT_FOUND': '실행 기록이 없습니다',
  'app.reason.AGENT_RUN_STATE':
    '실행의 현재 상태에서는 이 작업을 수행할 수 없습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.AGENT_MEMORY_NOT_FOUND': '메모리가 없습니다',
  'app.reason.AGENT_MEMORY_STATE': '이 메모리는 검토 대기 상태가 아닙니다',
  'app.reason.ASSISTANT_DISABLED':
    'AI 어시스턴트에 모델 서비스가 설정되어 있지 않습니다. 관리자에게 문의하세요',
  'app.reason.ASSISTANT_CONVERSATION_NOT_FOUND': '대화가 없습니다',
  'app.reason.ASSISTANT_RUN_BUSY':
    '이 대화가 답변 중입니다. 잠시 후 다시 시도하세요',
  'app.reason.ASSISTANT_CONFIRMATION_NOT_PENDING':
    '이 작업은 이미 처리되어 다시 확인할 필요가 없습니다',
  'app.reason.ASSISTANT_LLM_UNAVAILABLE':
    '모델 서비스를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하세요',
  'app.reason.AI_PLANE_UNAVAILABLE':
    'AI 서비스가 배포되지 않았거나 일시적으로 사용할 수 없습니다. 관리자에게 문의하세요',
  'app.reason.CICD_PROJECT_NOT_FOUND': '프로젝트가 없거나 데이터 범위 밖입니다',
  'app.reason.CICD_PROJECT_INVALID': '프로젝트 내용이 유효하지 않습니다',
  'app.reason.CICD_SCOPE_INVALID': '데이터 범위가 유효하지 않습니다',
  'app.reason.CICD_ENV_NOT_FOUND': '환경이 없습니다',
  'app.reason.CICD_ENV_INVALID': '환경 설정이 유효하지 않습니다',
  'app.reason.CICD_CREDENTIAL_NOT_FOUND': '자격 증명이 없습니다',
  'app.reason.CICD_CREDENTIAL_INVALID': '자격 증명 내용이 유효하지 않습니다',
  'app.reason.CICD_SCM_NOT_FOUND': '코드 소스가 없습니다',
  'app.reason.CICD_SCM_INVALID': '코드 소스 설정이 유효하지 않습니다',
  'app.reason.CICD_REGISTRY_NOT_FOUND': '이미지 레지스트리가 없습니다',
  'app.reason.CICD_REGISTRY_INVALID':
    '이미지 레지스트리 설정이 유효하지 않습니다',
  'app.reason.CICD_RUNNER_NOT_FOUND': '러너가 없습니다',
  'app.reason.CICD_RUNNER_INVALID': '러너 설정이 유효하지 않습니다',
  'app.reason.CICD_APP_NOT_FOUND': '애플리케이션이 없습니다',
  'app.reason.CICD_APP_INVALID': '애플리케이션 내용이 유효하지 않습니다',
  'app.reason.CICD_APP_ENV_INVALID':
    '애플리케이션의 환경 바인딩이 유효하지 않습니다',
  'app.reason.CICD_PIPELINE_NOT_FOUND': '파이프라인이 없습니다',
  'app.reason.CICD_PIPELINE_UNAUTHORIZED':
    '호출 토큰 또는 서명이 유효하지 않습니다',
  'app.reason.CICD_RUN_NOT_FOUND': '실행 기록이 없습니다',
  'app.reason.CICD_JOB_NOT_FOUND': '작업이 없습니다',
  'app.reason.CICD_VERSION_NOT_FOUND': '버전이 없습니다',
  'app.reason.CICD_RELEASE_NOT_FOUND': '릴리스가 없습니다',
  'app.reason.CICD_WEBHOOK_UNAUTHORIZED': 'Webhook 서명이 유효하지 않습니다',
  'app.reason.CICD_WEBHOOK_INVALID': 'Webhook 내용을 해석할 수 없습니다',
  'app.reason.CICD_POLICY_NOT_FOUND': '정책이 없습니다',
  'app.reason.CICD_POLICY_INVALID': '정책 내용이 유효하지 않습니다',
  'app.reason.CICD_POLICY_BLOCKED': '요청이 정책에 의해 차단되었습니다',
  'app.reason.CICD_EXEMPTION_NOT_FOUND': '면제가 없습니다',
  'app.reason.CICD_EXEMPTION_INVALID': '면제 내용이 유효하지 않습니다',
  'app.reason.CICD_TRAIN_NOT_FOUND': '릴리스 트레인이 없습니다',
  'app.reason.CICD_TRAIN_INVALID': '릴리스 트레인 내용이 유효하지 않습니다',
  'app.reason.CICD_TRAIN_STATE':
    '릴리스 트레인의 현재 상태에서는 이 작업을 수행할 수 없습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.CICD_FORK_NOT_FOUND': '포크 머지 리퀘스트의 승인 기록이 없습니다',
  'app.reason.CICD_FORK_DECIDED': '이 포크 머지 리퀘스트는 이미 처리되었습니다',
  'app.reason.CICD_TEMPLATE_NOT_FOUND': '템플릿 버전이 없습니다',
  'app.reason.CICD_TEMPLATE_INVALID': '템플릿 내용이 유효하지 않습니다',
  'app.reason.CICD_TEMPLATE_STATE':
    '템플릿 버전의 현재 상태에서는 이 작업을 수행할 수 없습니다',
  'app.reason.CICD_ARTIFACT_NOT_FOUND': '아티팩트가 없습니다',
  'app.reason.CICD_DEBUG_TICKET_INVALID':
    '디버그 터미널 티켓이 유효하지 않거나, 사용했거나, 만료되었습니다. 다시 열어 주세요',
  'app.reason.CICD_GITOPS_INVALID':
    'GitOps 설정이 유효하지 않거나, 설정 파일을 설정대로 변경할 수 없습니다',
  'app.reason.CICD_GITOPS_CONFLICT':
    '설정 파일을 다른 사람이 자주 수정하고 있습니다. 잠시 후 다시 시도하세요',
  'app.reason.CICD_GITOPS_FILE_NOT_FOUND':
    '설정 파일 또는 대상 브랜치가 없습니다',
  'app.reason.CMDB_MODEL_NOT_FOUND': '리소스 유형이 없습니다',
  'app.reason.CMDB_MODEL_CODE_EXISTS': '리소스 유형 코드가 이미 사용 중입니다',
  'app.reason.CMDB_MODEL_IN_USE':
    '이 리소스 유형에 아직 리소스 또는 관계 정의가 있어 삭제할 수 없습니다',
  'app.reason.CMDB_FIELD_NOT_FOUND': '필드가 없습니다',
  'app.reason.CMDB_FIELD_CODE_EXISTS':
    '필드 코드가 이 유형 안에서 이미 사용 중입니다',
  'app.reason.CMDB_FIELD_INVALID': '필드 정의가 유효하지 않습니다',
  'app.reason.CMDB_RELATION_TYPE_NOT_FOUND': '관계 유형이 없습니다',
  'app.reason.CMDB_RELATION_TYPE_CODE_EXISTS':
    '관계 유형 코드가 이미 사용 중입니다',
  'app.reason.CMDB_RELATION_TYPE_IN_USE':
    '이 관계 유형에 아직 관계가 있어 삭제할 수 없습니다',
  'app.reason.CMDB_CI_NOT_FOUND': '리소스가 없습니다',
  'app.reason.CMDB_CI_INVALID': '리소스 속성이 필드 정의와 일치하지 않습니다',
  'app.reason.CMDB_CI_DUPLICATE':
    '리소스 이름 또는 고유 키가 같은 유형의 다른 리소스와 중복됩니다',
  'app.reason.CMDB_CI_VERSION_CONFLICT':
    '이 리소스는 다른 사람이 수정했습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.CMDB_CI_TRANSITION_INVALID': '이 상태로 변경할 수 없습니다',
  'app.reason.CMDB_CI_IN_USE': '리소스에 아직 관계가 있어 삭제할 수 없습니다',
  'app.reason.CMDB_RELATION_NOT_ALLOWED':
    '이 관계 유형에서는 이 두 종류의 리소스를 연결할 수 없습니다',
  'app.reason.CMDB_RELATION_EXISTS': '관계가 이미 존재합니다',
  'app.reason.CMDB_RELATION_NOT_FOUND': '관계가 없습니다',
  'app.reason.CMDB_RELATION_CARDINALITY':
    '이 관계 유형이 허용하는 연결 수를 초과했습니다',
  'app.reason.CMDB_VIEW_INVALID': '상세 레이아웃 설정이 유효하지 않습니다',
  'app.reason.CMDB_SCOPE_FORBIDDEN':
    '이 리소스의 유형 또는 환경이 데이터 범위 밖입니다',
  'app.reason.CMDB_SOURCE_NOT_FOUND': '수집 소스가 없습니다',
  'app.reason.CMDB_SOURCE_NAME_EXISTS': '수집 소스 이름이 이미 사용 중입니다',
  'app.reason.CMDB_SOURCE_INVALID': '수집 소스 설정이 유효하지 않습니다',
  'app.reason.CMDB_SOURCE_VERSION_CONFLICT':
    '수집 소스를 다른 사람이 수정했습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.CMDB_SYNC_BUSY':
    '이 수집 소스에는 대기 중이거나 실행 중인 동기화 작업이 이미 있습니다',
  'app.reason.CMDB_SECRET_UNAVAILABLE':
    '암호화 마스터 키가 설정되지 않아 수집 소스 자격 증명을 저장할 수 없습니다',
  'app.reason.CMDB_GROUP_NOT_FOUND': '모델 그룹이 없습니다',
  'app.reason.CMDB_GROUP_CODE_EXISTS': '모델 그룹 코드가 이미 사용 중입니다',
  'app.reason.CMDB_GROUP_IN_USE':
    '내장 그룹 또는 아직 모델을 포함한 그룹은 삭제할 수 없습니다',
  'app.reason.CMDB_UNIQUE_RULE_NOT_FOUND': '고유 규칙이 없습니다',
  'app.reason.CMDB_UNIQUE_RULE_INVALID': '고유 규칙이 유효하지 않습니다',
  'app.reason.CMDB_UNIQUE_RULE_EXISTS':
    '규칙 이름 또는 필드 조합이 기존 규칙과 중복됩니다',
  'app.reason.CMDB_UNIQUE_RULE_CONFLICT':
    '기존 리소스가 이 규칙에서 중복됩니다. 먼저 데이터를 정리하세요',
  'app.reason.CMDB_FIELD_IN_USE':
    '필드가 고유 규칙에서 참조되고 있어 폐기하거나 민감으로 설정할 수 없습니다',
  'app.reason.CMDB_UNIQUE_RULE_BUSY':
    '이 유형에 쓰기 중인 리소스(예: 동기화 중)가 있습니다. 잠시 후 다시 시도하세요',
  'app.reason.FILE_NOT_FOUND': '파일이 없거나 삭제되었습니다',
  'app.reason.FILE_TYPE_NOT_ALLOWED': '이 파일 형식은 지원하지 않습니다',
  'app.reason.FILE_FORBIDDEN': '이 파일에 접근할 권한이 없습니다',
  'app.reason.FILE_NAME_INVALID': '파일 이름이 유효하지 않습니다',
  'app.reason.FILE_QUOTA_EXCEEDED':
    '제출하지 않은 임시 파일이 너무 많습니다. 먼저 제출하거나 잠시 후 다시 시도하세요',
  'app.reason.JOB_CREDENTIAL_NOT_FOUND': '자격 증명이 없습니다',
  'app.reason.JOB_CREDENTIAL_NAME_EXISTS':
    '자격 증명 이름이 이미 사용 중입니다',
  'app.reason.JOB_CREDENTIAL_INVALID': '자격 증명 내용이 유효하지 않습니다',
  'app.reason.JOB_CREDENTIAL_FORBIDDEN':
    '이 자격 증명을 사용할 수 있는 역할 범위에 있지 않습니다',
  'app.reason.JOB_PROJECT_NOT_FOUND': '프로젝트가 없습니다',
  'app.reason.JOB_PROJECT_NAME_EXISTS': '프로젝트 이름이 이미 사용 중입니다',
  'app.reason.JOB_PROJECT_INVALID': '프로젝트 설정이 유효하지 않습니다',
  'app.reason.JOB_TEMPLATE_NOT_FOUND': '작업 템플릿이 없습니다',
  'app.reason.JOB_TEMPLATE_NAME_EXISTS':
    '작업 템플릿 이름이 이미 사용 중입니다',
  'app.reason.JOB_TEMPLATE_INVALID': '작업 템플릿 설정이 유효하지 않습니다',
  'app.reason.JOB_TARGET_INVALID': '대상 호스트가 유효하지 않습니다',
  'app.reason.JOB_PARAMS_INVALID': '실행 파라미터가 유효하지 않습니다',
  'app.reason.JOB_EXECUTION_NOT_FOUND': '실행 기록이 없습니다',
  'app.reason.JOB_ADHOC_INVALID': '빠른 실행 내용이 유효하지 않습니다',
  'app.reason.JOB_RUNNER_NOT_FOUND': '러너가 없습니다',
  'app.reason.JOB_RUNNER_NAME_EXISTS': '러너 이름이 이미 사용 중입니다',
  'app.reason.JOB_RUNNER_INVALID': '러너 설정이 유효하지 않습니다',
  'app.reason.JOB_SCRIPT_NOT_FOUND': '스크립트가 없습니다',
  'app.reason.JOB_SCRIPT_NAME_EXISTS': '스크립트 이름이 이미 사용 중입니다',
  'app.reason.JOB_SCRIPT_INVALID': '스크립트 내용이 유효하지 않습니다',
  'app.reason.JOB_RISK_RULE_NOT_FOUND': '위험 명령 규칙이 없습니다',
  'app.reason.JOB_RISK_RULE_NAME_EXISTS':
    '위험 명령 규칙 이름이 이미 사용 중입니다',
  'app.reason.JOB_RISK_RULE_INVALID': '위험 명령 규칙이 유효하지 않습니다',
  'app.reason.JOB_POLICY_INVALID': '전역 정책이 유효하지 않습니다',
  'app.reason.JOB_SCHEDULE_NOT_FOUND': '정기 작업이 없습니다',
  'app.reason.JOB_SCHEDULE_NAME_EXISTS': '정기 작업 이름이 이미 사용 중입니다',
  'app.reason.JOB_TRIGGER_NOT_FOUND': '트리거가 없습니다',
  'app.reason.JOB_TRIGGER_NAME_EXISTS': '트리거 이름이 이미 사용 중입니다',
  'app.reason.JOB_TRIGGER_UNAUTHORIZED':
    '호출 토큰 또는 서명이 유효하지 않습니다',
  'app.reason.JOB_TRIGGER_DISABLED': '트리거가 비활성화되었습니다',
  'app.reason.K8S_CLUSTER_INVALID': '클러스터 설정이 유효하지 않습니다',
  'app.reason.K8S_SCOPE_INVALID': '데이터 범위가 유효하지 않습니다',
  'app.reason.K8S_AUDIT_NOT_FOUND': '감사 기록이 없습니다',
  'app.reason.K8S_TIME_RANGE_INVALID':
    '조회 시간 범위가 유효하지 않습니다: 기간은 90일을 넘을 수 없고 시작 시각은 종료 시각보다 앞서야 합니다',
  'app.reason.K8S_TICKET_INVALID':
    '터미널 티켓이 유효하지 않거나 만료되었습니다. 터미널을 다시 열어 주세요',
  'app.reason.K8S_INVALID_ARGUMENT': '요청 파라미터가 유효하지 않습니다',
  'app.reason.K8S_NOT_FOUND': '리소스 객체가 없습니다',
  'app.reason.K8S_UNSUPPORTED': '이 리소스는 이 작업을 지원하지 않습니다',
  'app.reason.K8S_UPSTREAM_ERROR': '클러스터가 오류를 반환했습니다',
  'app.reason.K8S_HELM_REPO_INVALID': 'Helm 저장소 설정이 유효하지 않습니다',
  'app.reason.K8S_CHANGE_NOT_FOUND':
    '변경 신청이 없거나 조회할 권한이 없습니다',
  'app.reason.K8S_CHANGE_INVALID': '신청 내용이 유효하지 않습니다',
  'app.reason.K8S_CHANGE_STATE':
    '변경 신청의 현재 상태에서는 이 작업을 수행할 수 없습니다',
  'app.reason.K8S_CHANGE_BYPASS_FORBIDDEN':
    '이 클러스터의 변경에는 승인이 필요하며, 긴급 변경(승인 면제) 권한이 없습니다',
  'app.reason.K8S_CHANGE_TEMPLATE_UNAVAILABLE':
    '승인에 사용하는 티켓 템플릿을 사용할 수 없습니다',
  'app.reason.K8S_CHANGE_REQUEST_DISABLED':
    '셀프서비스 신청은 아직 개방되지 않았습니다',
  'app.reason.K8S_KUBE_TOKEN_NOT_FOUND': '액세스 자격 증명이 없습니다',
  'app.reason.K8S_KUBE_TOKEN_INVALID':
    '액세스 자격 증명 파라미터가 유효하지 않습니다',
  'app.reason.K8S_INSPECTION_NOT_FOUND': '점검 기록이 없습니다',
  'app.reason.K8S_EXEC_RECORD_NOT_FOUND':
    '터미널 세션이 없거나 녹화 내용이 없습니다',
  'app.reason.K8S_FILE_INVALID': '파일 전송 파라미터가 유효하지 않습니다',
  'app.reason.K8S_APPROVAL_REQUIRED':
    '이 클러스터의 변경에는 승인이 필요해 직접 쓸 수 없습니다',
  'app.reason.K8S_SHELL_IMAGE_PULL':
    '클러스터 터미널 시작 실패: 클러스터가 도구 이미지를 가져올 수 없습니다',
  'app.reason.K8S_SHELL_START_FAILED':
    '클러스터 터미널 시작 실패: 도구 파드를 만들거나 시작하지 못했습니다',
  'app.reason.K8S_SHELL_PLATFORM_UNREACHABLE':
    '클러스터 터미널 시작 실패: 도구 컨테이너가 플랫폼 접속 주소에 연결할 수 없습니다',
  'app.reason.KNOWLEDGE_SPACE_NOT_FOUND':
    '지식 공간이 없거나 조회할 권한이 없습니다',
  'app.reason.KNOWLEDGE_SPACE_CODE_EXISTS': '공간 코드가 이미 사용 중입니다',
  'app.reason.KNOWLEDGE_SPACE_NOT_EMPTY':
    '공간에 아직 문서가 있어 삭제할 수 없습니다',
  'app.reason.KNOWLEDGE_DOCUMENT_NOT_FOUND':
    '문서가 없거나 조회할 권한이 없습니다',
  'app.reason.KNOWLEDGE_SLUG_EXISTS':
    '이 식별자는 이 공간 안에서 이미 사용 중입니다',
  'app.reason.KNOWLEDGE_FORBIDDEN':
    '이 공간 또는 문서에 필요한 권한이 없습니다',
  'app.reason.KNOWLEDGE_INVALID_STATE':
    '문서의 현재 상태에서는 이 작업을 수행할 수 없습니다',
  'app.reason.KNOWLEDGE_SECRET_DETECTED':
    '본문에서 시크릿 또는 비밀번호로 보이는 내용이 감지되어 저장을 거부했습니다',
  'app.reason.KNOWLEDGE_VERSION_NOT_FOUND': '버전이 없습니다',
  'app.reason.KNOWLEDGE_LINK_EXISTS': '연결이 이미 존재합니다',
  'app.reason.KNOWLEDGE_LINK_NOT_FOUND': '연결이 없습니다',
  'app.reason.KNOWLEDGE_INGEST_NOT_FOUND': '가져오기 작업이 없습니다',
  'app.reason.KNOWLEDGE_INGEST_UNSUPPORTED':
    '이 파일 형식은 가져올 수 없습니다',
  'app.reason.KNOWLEDGE_SEARCH_LOG_NOT_FOUND': '검색 기록이 없습니다',
  'app.reason.KNOWLEDGE_CONTENT_TOO_LARGE': '본문이 길이 제한을 초과했습니다',
  'app.reason.KNOWLEDGE_ACL_INVALID': '권한 설정이 유효하지 않습니다',
  'app.reason.KNOWLEDGE_INVALID': '내용이 유효하지 않습니다',
  'app.reason.KNOWLEDGE_DOCUMENT_CONFLICT':
    '문서를 다른 사람이 수정했습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.NOTIFY_CHANNEL_NOT_FOUND': '알림 채널이 없습니다',
  'app.reason.NOTIFY_CHANNEL_NAME_EXISTS': '채널 이름이 이미 사용 중입니다',
  'app.reason.NOTIFY_CHANNEL_CONFIG_INVALID': '채널 설정이 유효하지 않습니다',
  'app.reason.NOTIFY_SECRET_UNAVAILABLE':
    '암호화 마스터 키가 설정되지 않아 채널 자격 증명을 저장할 수 없습니다',
  'app.reason.NOTIFY_TEMPLATE_NOT_FOUND': '알림 템플릿이 없습니다',
  'app.reason.NOTIFY_TEMPLATE_SPEC_EXISTS':
    '이 이벤트 유형과 채널 유형의 템플릿이 이미 존재합니다',
  'app.reason.NOTIFY_TEMPLATE_INVALID': '템플릿이 유효하지 않습니다',
  'app.reason.NOTIFY_ROUTE_NOT_FOUND': '알림 라우팅이 없습니다',
  'app.reason.NOTIFY_ROUTE_INVALID': '라우팅 설정이 유효하지 않습니다',
  'app.reason.NOTIFY_SILENCE_NOT_FOUND': '사일런스 규칙이 없습니다',
  'app.reason.NOTIFY_SILENCE_INVALID': '사일런스 규칙이 유효하지 않습니다',
  'app.reason.NOTIFY_SUBSCRIPTION_NOT_FOUND': '구독이 없습니다',
  'app.reason.NOTIFY_SUBSCRIPTION_INVALID': '구독 설정이 유효하지 않습니다',
  'app.reason.NOTIFY_SUBSCRIPTION_FORBIDDEN':
    '자신의 구독만 관리할 수 있습니다',
  'app.reason.NOTIFY_PRODUCER_NOT_FOUND': '프로듀서가 없습니다',
  'app.reason.NOTIFY_PRODUCER_NAME_EXISTS':
    '프로듀서 이름이 이미 사용 중입니다',
  'app.reason.NOTIFY_PRODUCER_INVALID': '프로듀서 설정이 유효하지 않습니다',
  'app.reason.NOTIFY_DLQ_NOT_FOUND': '데드레터가 없습니다',
  'app.reason.NOTIFY_DLQ_INVALID_STATE':
    '이 데드레터는 이미 재생 대기열에 있거나 재생이 완료되었습니다',
  'app.reason.NOTIFY_CHANNEL_DISABLED': '채널이 비활성화되었습니다',
  'app.reason.NOTIFY_EVENT_INVALID': '이벤트 내용이 유효하지 않습니다',
  'app.reason.NOTIFY_CHANNEL_IN_USE':
    '채널이 아직 알림 라우팅에서 참조되고 있습니다. 먼저 라우팅에서 제거하세요',
  'app.reason.NOTIFY_BIZ_FORBIDDEN':
    '이 비즈니스 라인은 관리할 수 있는 범위 밖입니다',
  'app.reason.NOTIFY_BIZ_REQUIRED': '먼저 비즈니스 라인을 선택한 뒤 조회하세요',
  'app.reason.NOTIFY_TIME_RANGE_INVALID': '조회 기간은 90일을 넘을 수 없습니다',
  'app.reason.NOTIFY_EVENT_NOT_FOUND':
    '이벤트가 없거나 보존 기간에 따라 정리되었습니다',
  'app.reason.NOTIFY_DISPATCH_NOT_FOUND': '발송 작업이 없습니다',
  'app.reason.ONCALL_GROUP_NOT_FOUND': '온콜 그룹이 없습니다',
  'app.reason.ONCALL_GROUP_NAME_EXISTS': '그룹 이름이 이미 사용 중입니다',
  'app.reason.ONCALL_GROUP_IN_USE':
    '그룹에 아직 당직 일정이 있어 삭제할 수 없습니다',
  'app.reason.ONCALL_FORBIDDEN': '그룹 관리자 권한이 필요합니다',
  'app.reason.ONCALL_MEMBER_INVALID': '멤버가 유효하지 않습니다',
  'app.reason.ONCALL_MEMBER_NOT_FOUND': '멤버가 그룹 안에 없습니다',
  'app.reason.ONCALL_MEMBER_IN_USE':
    '멤버가 아직 당직 일정의 로테이션 명단에 있어 제외할 수 없습니다',
  'app.reason.ONCALL_LAST_ADMIN':
    '그룹에는 최소 한 명의 관리자가 남아 있어야 합니다',
  'app.reason.ONCALL_SCHEDULE_NOT_FOUND': '당직 일정이 없습니다',
  'app.reason.ONCALL_SCHEDULE_NAME_EXISTS':
    '당직 일정 이름이 이 그룹 안에서 이미 사용 중입니다',
  'app.reason.ONCALL_SCHEDULE_INVALID': '당직 일정 설정이 유효하지 않습니다',
  'app.reason.ONCALL_SHIFT_NOT_FOUND': '교대가 없습니다',
  'app.reason.ONCALL_OVERRIDE_INVALID': '대체 요청이 유효하지 않습니다',
  'app.reason.ONCALL_SHIFT_CONFLICT':
    '교대를 다른 사람이 수정했습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.ONCALL_SHARE_LINK_NOT_FOUND':
    '공개 링크가 없거나, 만료되었거나, 폐기되었습니다',
  'app.reason.ONCALL_SHARE_LINK_INVALID':
    '공개 링크 파라미터가 유효하지 않습니다',
  'app.reason.ONCALL_TIME_RANGE_INVALID':
    '조회 시간 범위가 유효하지 않거나 한도를 초과했습니다',
  'app.reason.ONCALL_GROUP_INVALID': '그룹 파라미터가 유효하지 않습니다',
  'app.reason.ONCALL_SECRET_UNAVAILABLE':
    '암호화 마스터 키가 설정되지 않아 공개 링크를 저장하거나 조회할 수 없습니다',
  'app.reason.PLUGIN_BUNDLE_NOT_FOUND': '플러그인 번들이 없습니다',
  'app.reason.PLUGIN_BUNDLE_NAME_EXISTS':
    '플러그인 번들 이름이 이미 사용 중입니다',
  'app.reason.PLUGIN_ITEM_NAME_EXISTS':
    '플러그인 이름이 다른 플러그인 번들에서 이미 사용 중입니다',
  'app.reason.PLUGIN_BUNDLE_INVALID': '플러그인 번들이 유효하지 않습니다',
  'app.reason.PLUGIN_BUNDLE_IN_USE':
    '플러그인이 아직 업무 데이터에서 참조되고 있어 삭제하거나 제거할 수 없습니다',
  'app.reason.PLUGIN_BUNDLE_DISABLED':
    '플러그인 번들이 비활성화되었습니다. 먼저 활성화하세요',
  'app.reason.PLUGIN_DISCOVERY_NOT_FOUND':
    '이 파일을 보고한 온라인 인스턴스가 없습니다',
  'app.reason.PLUGIN_BUNDLE_DIGEST_EXISTS':
    '이 실행 파일은 이미 다른 플러그인 번들에 등록되어 있습니다',
  'app.reason.USER_NOT_FOUND': '사용자가 없습니다',
  'app.reason.USER_EXISTS': '사용자 이름이 이미 사용 중입니다',
  'app.reason.USER_EMAIL_EXISTS': '이메일이 이미 사용 중입니다',
  'app.reason.USER_PHONE_EXISTS': '전화번호가 이미 사용 중입니다',
  'app.reason.ROLE_NOT_FOUND': '역할이 없습니다',
  'app.reason.ROLE_CODE_EXISTS': '역할 코드가 이미 사용 중입니다',
  'app.reason.INVALID_CREDENTIALS':
    '사용자 이름 또는 비밀번호가 올바르지 않습니다',
  'app.reason.ACCOUNT_DISABLED':
    '계정이 비활성화되었습니다. 관리자에게 문의하세요',
  'app.reason.PERMISSION_DENIED': '이 작업을 수행할 권한이 없습니다',
  'app.reason.OPERATION_INVALID':
    '권한 부여에 등록되지 않은 API가 포함되어 있습니다',
  'app.reason.GRANT_INVALID':
    '권한 부여에 등록되지 않은 메뉴 또는 페이지 요소가 포함되어 있습니다',
  'app.reason.USER_SELF_OPERATION':
    '현재 로그인한 계정에는 이 작업을 수행할 수 없습니다',
  'app.reason.ROLE_BUILTIN_PROTECTED': '내장 역할은 삭제할 수 없습니다',
  'app.reason.DEPT_NOT_FOUND': '부서가 없습니다',
  'app.reason.DEPT_NAME_EXISTS':
    '같은 상위 부서 아래에 같은 이름의 부서가 이미 있습니다',
  'app.reason.DEPT_CODE_EXISTS': '부서 코드가 이미 사용 중입니다',
  'app.reason.DEPT_HAS_CHILDREN':
    '부서에 아직 하위 부서가 있어 삭제할 수 없습니다',
  'app.reason.DEPT_HAS_MEMBERS': '부서에 아직 멤버가 있어 삭제할 수 없습니다',
  'app.reason.DEPT_MOVE_INVALID':
    '부서를 자기 자신 또는 자신의 하위 부서 아래로 이동할 수 없습니다',
  'app.reason.DEPT_DEPTH_EXCEEDED': '부서 계층이 한도를 초과했습니다',
  'app.reason.DEPT_LIMIT_EXCEEDED': '부서 수가 한도를 초과했습니다',
  'app.reason.IMAGE_TYPE_INVALID': '이 이미지 형식은 지원하지 않습니다',
  'app.reason.PASSWORD_MISMATCH': '현재 비밀번호가 올바르지 않습니다',
  'app.reason.ROLE_GRANT_CONFLICT':
    '역할 권한 부여를 다른 사람이 수정했습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.IDENTITY_PROVIDER_NOT_FOUND':
    '로그인 방식이 없거나 활성화되어 있지 않습니다',
  'app.reason.IDENTITY_PROVIDER_CODE_EXISTS':
    '로그인 방식 코드가 이미 사용 중입니다',
  'app.reason.IDENTITY_PROVIDER_INVALID':
    '로그인 방식 설정이 유효하지 않습니다',
  'app.reason.EXTERNAL_AUTH_FAILED':
    '외부 로그인이 완료되지 않았습니다. 다시 시도하세요',
  'app.reason.EXTERNAL_ACCOUNT_UNBOUND':
    '이 외부 계정은 아직 플랫폼 계정에 연결되지 않았습니다',
  'app.reason.EXTERNAL_IDENTITY_BOUND':
    '연결 충돌: 이 외부 계정은 이미 다른 사용자에게 연결되어 있거나, 이 로그인 방식의 다른 계정을 이미 연결했습니다',
  'app.reason.TICKET_CATEGORY_NOT_FOUND': '티켓 분류가 없습니다',
  'app.reason.TICKET_CATEGORY_NAME_EXISTS': '분류 이름이 이미 사용 중입니다',
  'app.reason.TICKET_CATEGORY_IN_USE':
    '분류에 아직 템플릿이 있어 삭제할 수 없습니다',
  'app.reason.TICKET_TEMPLATE_NOT_FOUND': '티켓 템플릿이 없습니다',
  'app.reason.TICKET_TEMPLATE_NAME_EXISTS': '템플릿 이름이 이미 사용 중입니다',
  'app.reason.TICKET_TEMPLATE_INVALID': '템플릿의 폼 정의가 유효하지 않습니다',
  'app.reason.TICKET_TEMPLATE_UNAVAILABLE':
    '템플릿이 비활성화되어 티켓을 제출할 수 없습니다',
  'app.reason.TICKET_NOT_FOUND': '티켓이 없습니다',
  'app.reason.TICKET_FORBIDDEN': '이 티켓을 조회할 권한이 없습니다',
  'app.reason.TICKET_FORM_INVALID': '폼 내용이 검증을 통과하지 못했습니다',
  'app.reason.TICKET_LIMIT_EXCEEDED': '수량이 한도에 도달했습니다',
  'app.reason.TICKET_COMMENT_RATE_LIMITED':
    '댓글이 너무 잦습니다. 잠시 후 다시 시도하세요',
  'app.reason.TICKET_RATING_UNAVAILABLE':
    '지금은 평가할 수 없습니다: 제출자만 티켓 종료 후 한 번 평가할 수 있습니다',
  'app.reason.TICKET_FORM_LOCKED': '지금은 폼을 수정할 수 없습니다',
  'app.reason.TICKET_CATEGORY_BUILTIN': '내장 티켓 분류는 삭제할 수 없습니다',
  'app.reason.TICKET_TEMPLATE_BUILTIN':
    '내장 티켓 템플릿은 삭제할 수 없지만 비활성화할 수 있습니다',
  'app.reason.WORKFLOW_DEFINITION_NOT_FOUND':
    '워크플로우 또는 그 버전이 없습니다',
  'app.reason.WORKFLOW_DEFINITION_KEY_EXISTS':
    '워크플로우 식별자가 이미 사용 중입니다',
  'app.reason.WORKFLOW_DEFINITION_INVALID':
    '워크플로우 정의가 검증을 통과하지 못했습니다',
  'app.reason.WORKFLOW_DEFINITION_UNAVAILABLE':
    '워크플로우가 게시되지 않았거나 비활성화되어 시작할 수 없습니다',
  'app.reason.WORKFLOW_DEFINITION_CONFLICT':
    '워크플로우 정의를 다른 사람이 수정했습니다. 새로 고침 후 다시 시도하세요',
  'app.reason.WORKFLOW_DEFINITION_IN_USE':
    '워크플로우에 아직 실행 중인 인스턴스가 있어 삭제할 수 없습니다',
  'app.reason.WORKFLOW_INSTANCE_NOT_FOUND': '워크플로우 인스턴스가 없습니다',
  'app.reason.WORKFLOW_INSTANCE_NOT_RUNNING':
    '워크플로우 인스턴스가 종료되어 더는 작업할 수 없습니다',
  'app.reason.WORKFLOW_INSTANCE_FORBIDDEN':
    '이 워크플로우 인스턴스를 조회하거나 작업할 권한이 없습니다',
  'app.reason.WORKFLOW_INSTANCE_LIMIT':
    '워크플로우 인스턴스의 태스크 수 또는 한 번에 진행하는 단계 수가 한도를 초과했습니다. 워크플로우에 루프가 있는지 확인하세요',
  'app.reason.WORKFLOW_BUSINESS_DUPLICATE':
    '이 업무 객체에는 이미 워크플로우가 시작되었습니다',
  'app.reason.WORKFLOW_VARIABLES_INVALID':
    '워크플로우 변수가 유효하지 않습니다',
  'app.reason.WORKFLOW_TASK_NOT_FOUND': '태스크가 없습니다',
  'app.reason.WORKFLOW_TASK_NOT_PENDING':
    '태스크가 이미 처리되었거나 아직 차례가 아닙니다',
  'app.reason.WORKFLOW_TASK_NOT_ASSIGNEE': '이 태스크의 처리자가 아닙니다',
  'app.reason.WORKFLOW_TASK_TARGET_INVALID':
    '이관 대상 또는 반려 노드가 유효하지 않습니다',
  'app.reason.WORKFLOW_SIGNAL_NOT_AWAITED':
    '워크플로우 인스턴스에 이 시그널을 기다리는 노드가 없습니다',
  'app.reason.WORKFLOW_JOB_NOT_FOUND': '작업이 없거나 종결되었습니다',
  'app.reason.WORKFLOW_DELEGATION_NOT_FOUND': '대리 설정이 없습니다',
  'app.reason.WORKFLOW_DELEGATION_INVALID': '대리 설정이 유효하지 않습니다',
  'app.reason.WORKFLOW_CALENDAR_INVALID':
    '업무일 캘린더 설정이 유효하지 않습니다',
  'app.reason.WORKFLOW_WEBHOOK_NOT_FOUND': 'Webhook 엔드포인트가 없습니다',
  'app.reason.WORKFLOW_WEBHOOK_NAME_EXISTS':
    'Webhook 엔드포인트 이름이 이미 사용 중입니다',
  'app.reason.WORKFLOW_WEBHOOK_INVALID':
    'Webhook 엔드포인트 설정이 유효하지 않습니다',
  'app.reason.WORKFLOW_WEBHOOK_IN_USE':
    'Webhook 엔드포인트가 아직 게시된 워크플로우에서 참조되고 있습니다',
  'app.reason.WORKFLOW_SECRET_UNAVAILABLE':
    '암호화 마스터 키가 설정되지 않아 서명 키를 저장할 수 없습니다',
  'app.reason.WORKFLOW_SUBPROCESS_UNAVAILABLE':
    '하위 워크플로우를 시작할 수 없습니다: 게시되지 않았거나, 비활성화되었거나, 중첩이 너무 깊습니다',
  'app.reason.WORKFLOW_CLIENT_NOT_FOUND': '연동 자격 증명이 없습니다',
  'app.reason.WORKFLOW_CLIENT_NAME_EXISTS':
    '연동 자격 증명 이름이 이미 사용 중입니다',
  'app.reason.WORKFLOW_CLIENT_INVALID':
    '연동 자격 증명 설정이 유효하지 않습니다',
  'app.reason.WORKFLOW_CLIENT_UNAUTHORIZED':
    '토큰이 없거나 유효하지 않거나, 자격 증명이 비활성화되었습니다',
  'app.reason.WORKFLOW_CLIENT_FORBIDDEN':
    '이 자격 증명은 이 워크플로우를 시작할 권한이 없거나, 그 사용자가 이미 사용할 수 없습니다',
  'app.reason.WORKFLOW_GRAPH_TOO_LARGE':
    '워크플로우 다이어그램이 크기 한도를 초과했습니다',
  'app.reason.WORKFLOW_NO_ASSIGNEE': '수동 태스크의 처리자를 찾을 수 없습니다',
  'app.reason.WORKFLOW_DEFINITION_BUILTIN':
    '내장 워크플로우는 삭제할 수 없지만 비활성화할 수 있습니다',
  'app.reason.VALIDATOR': '요청 파라미터가 유효하지 않습니다',
  'app.reason.CODEC': '요청 내용을 해석할 수 없습니다',
  'app.reason.MFA_CHALLENGE_INVALID':
    '인증이 시간 초과되었거나 시도 횟수가 너무 많습니다. 다시 로그인하세요',
  'app.reason.MFA_CODE_INVALID':
    '인증에 실패했습니다: 인증 코드가 올바르지 않거나, 만료되었거나, 방금 사용되었습니다',
  'app.reason.MFA_ENROLLMENT_REQUIRED': '먼저 이중 인증을 켜세요',
  'app.reason.MFA_VERIFICATION_REQUIRED':
    '먼저 기존 인증 수단으로 신원을 인증하세요',
  'app.reason.MFA_UNAVAILABLE': '이 인증 수단은 사용할 수 없습니다',
  'app.reason.MFA_STATE_INVALID':
    '현재 상태에서는 이 작업을 수행할 수 없습니다. 새로 고침 후 다시 시도하세요',
};
