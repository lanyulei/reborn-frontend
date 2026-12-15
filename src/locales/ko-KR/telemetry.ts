import telemetryLog from './telemetryLog';
import telemetryTrace from './telemetryTrace';

/** 로그 및 트레이스: 메뉴 / 요소 권한 / 열거형 / 오류 코드 / 설정류 페이지(데이터 소스, 접근 범위, 쿼리 감사, 설정, 수집 연동) */
export default {
  // 메뉴 / 요소 권한
  'menu.telemetry': '로그 및 트레이스',
  'menu.telemetry.log': '로그 검색',
  'menu.telemetry.trace': '트레이스 검색',
  'menu.telemetry.datasource': '데이터 소스',
  'menu.telemetry.collect': '수집 연동',
  'menu.telemetry.scope': '접근 범위',
  'menu.telemetry.audit': '쿼리 감사',
  'menu.telemetry.setting': '검색 설정',
  'permission.telemetry.log.save': '쿼리 저장',
  'permission.telemetry.log.native': '네이티브 쿼리',
  'permission.telemetry.log.export': '로그 내보내기',
  'permission.telemetry.log.unmask': '마스킹 해제 내용 보기',
  'permission.telemetry.trace.save': '쿼리 저장',
  'permission.telemetry.trace.unmask': '마스킹 해제 내용 보기',
  'permission.telemetry.datasource.create': '데이터 소스 생성',
  'permission.telemetry.datasource.update':
    '데이터 소스 편집 / 활성화·비활성화',
  'permission.telemetry.datasource.delete': '데이터 소스 삭제',
  'permission.telemetry.datasource.test': '연결 테스트',
  'permission.telemetry.collect.render': '수집 매니페스트 생성',
  'permission.telemetry.scope.manage': '접근 범위 관리',
  'permission.telemetry.setting.link': '연결 규칙 관리',
  'permission.telemetry.setting.mask': '마스킹 규칙 관리',
  'permission.telemetry.setting.limits': '제한 변경',

  // 열거형
  'enum.telemetry.signal.1': '로그',
  'enum.telemetry.signal.2': '트레이스',
  'enum.telemetry.signal.3': '외부 링크',
  'enum.telemetry.kind.elasticsearch': 'Elasticsearch / OpenSearch',
  'enum.telemetry.kind.loki': 'Loki',
  'enum.telemetry.kind.clickhouse': 'ClickHouse',
  'enum.telemetry.kind.jaeger': 'Jaeger',
  'enum.telemetry.kind.tempo': 'Tempo',
  'enum.telemetry.kind.link': '외부 링크',
  'enum.telemetry.health.0': '알 수 없음',
  'enum.telemetry.health.1': '정상',
  'enum.telemetry.health.2': '비정상',
  'enum.telemetry.authType.1': '인증 없음',
  'enum.telemetry.authType.2': 'Basic(사용자 이름 + 비밀번호)',
  'enum.telemetry.authType.3': 'Bearer(토큰)',
  'enum.telemetry.stdField.time': '시각',
  'enum.telemetry.stdField.level': '레벨',
  'enum.telemetry.stdField.message': '본문',
  'enum.telemetry.stdField.service': '서비스',
  'enum.telemetry.stdField.cluster': '클러스터',
  'enum.telemetry.stdField.namespace': '네임스페이스',
  'enum.telemetry.stdField.pod': 'Pod',
  'enum.telemetry.stdField.host': '호스트',
  'enum.telemetry.stdField.trace_id': '트레이스 ID',
  'enum.telemetry.filterOp.eq': '같음',
  'enum.telemetry.filterOp.ne': '같지 않음',
  'enum.telemetry.filterOp.in': '다음 중 하나',
  'enum.telemetry.filterOp.not_in': '다음 중 아님',
  'enum.telemetry.filterOp.contains': '포함함',
  'enum.telemetry.filterOp.not_contains': '포함하지 않음',
  'enum.telemetry.filterOp.regex': '정규식 일치',
  'enum.telemetry.filterOp.not_regex': '정규식 불일치',
  'enum.telemetry.filterOp.exists': '값 있음',
  'enum.telemetry.filterOp.not_exists': '값 없음',
  'enum.telemetry.maskMode.1': '전체를 ***로 대체',
  'enum.telemetry.maskMode.2': '앞뒤 유지',
  'enum.telemetry.auditStatus.1': '성공',
  'enum.telemetry.auditStatus.2': '실패',
  'enum.telemetry.auditStatus.3': '거부됨',
  'enum.telemetry.auditOp.log.search': '로그 검색',
  'enum.telemetry.auditOp.log.histogram': '로그 수량 분포',
  'enum.telemetry.auditOp.log.fields': '로그 필드 목록',
  'enum.telemetry.auditOp.log.field_values': '로그 필드 값',
  'enum.telemetry.auditOp.log.context': '로그 컨텍스트',
  'enum.telemetry.auditOp.trace.search': '트레이스 검색',
  'enum.telemetry.auditOp.trace.get': '트레이스 상세',
  'enum.telemetry.auditOp.trace.services': '트레이스 서비스 목록',
  'enum.telemetry.auditOp.trace.operations': '트레이스 작업 목록',
  'enum.telemetry.collectMode.otel_operator':
    'OpenTelemetry Operator 자동 주입',
  'enum.telemetry.collectMode.ebpf': 'eBPF(Grafana Beyla)',

  // 공통: 목록 구분 기호, '이름 (보충 설명)'
  'pages.telemetry.unavailable.title':
    '로그·트레이스 서비스를 사용할 수 없습니다',
  'pages.telemetry.unavailable.desc':
    '서비스가 배포되지 않았거나 일시적으로 사용할 수 없습니다. 관리자에게 문의해 주세요.',
  'pages.telemetry.separator': ', ',
  'pages.telemetry.nameWithDetail': '{name} ({detail})',
  // 오류 코드(백엔드 telemetry.v1.ErrorReason)
  'pages.telemetry.error.TELEMETRY_PLANE_UNAVAILABLE':
    '로그·트레이스 서비스가 배포되지 않았거나 일시적으로 사용할 수 없습니다. 관리자에게 문의해 주세요',
  'pages.telemetry.error.TELEMETRY_FORBIDDEN':
    '이 작업을 실행할 권한이 없습니다',
  'pages.telemetry.error.TELEMETRY_VERSION_CONFLICT':
    '내용이 다른 사람에 의해 수정되었습니다. 새로 고친 후 다시 시도해 주세요',
  'pages.telemetry.error.TELEMETRY_NOT_IMPLEMENTED':
    '이 기능은 아직 구현되지 않았습니다',
  'pages.telemetry.error.TELEMETRY_NOT_FOUND':
    '객체가 없거나 데이터 범위 밖입니다',
  'pages.telemetry.error.TELEMETRY_INVALID_ARGUMENT':
    '매개변수가 올바르지 않습니다',
  'pages.telemetry.error.TELEMETRY_NAME_EXISTS': '이름이 이미 존재합니다',
  'pages.telemetry.error.TELEMETRY_SECRET_UNAVAILABLE':
    '자격 증명 암호화 서비스를 사용할 수 없습니다. 관리자에게 키 설정 확인을 요청해 주세요',
  'pages.telemetry.error.TELEMETRY_SECRET_REQUIRED':
    '주소의 스킴·호스트·포트가 변경되어 자격 증명과 요청 헤더 값을 다시 입력해야 합니다',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NOT_FOUND':
    '데이터 소스가 없습니다',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_NAME_EXISTS':
    '데이터 소스 이름이 이미 존재합니다',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_IN_USE':
    '데이터 소스가 아직 참조되고 있습니다',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_DISABLED':
    '데이터 소스가 비활성되었습니다',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_UNREACHABLE':
    '데이터 소스에 접근할 수 없습니다',
  'pages.telemetry.error.TELEMETRY_DATASOURCE_ADDRESS_BLOCKED':
    '이 주소는 아웃바운드 정책으로 거부되었습니다. 관리자에게 허용된 주소 범위 확인을 요청해 주세요',
  'pages.telemetry.error.TELEMETRY_QUERY_INVALID':
    '쿼리 조건이 올바르지 않습니다',
  'pages.telemetry.error.TELEMETRY_QUERY_TIMEOUT':
    '쿼리 시간이 초과되었습니다. 시간 범위를 좁히거나 필터를 추가한 뒤 다시 시도해 주세요',
  'pages.telemetry.error.TELEMETRY_RANGE_TOO_LARGE':
    '시간 범위가 데이터 소스에서 허용하는 범위를 초과했습니다',
  'pages.telemetry.error.TELEMETRY_SCOPE_DENIED':
    '이 데이터 소스에서 검색할 수 있는 데이터 범위가 없습니다. 관리자에게 접근 범위 설정을 요청해 주세요',
  'pages.telemetry.error.TELEMETRY_SCOPE_TOO_COMPLEX':
    '데이터 범위가 너무 복잡해 이 데이터 소스에서 실행할 수 없습니다. 관리자에게 접근 범위 규칙 병합을 요청해 주세요',
  'pages.telemetry.error.TELEMETRY_BUSY':
    '동시에 실행되는 쿼리가 너무 많습니다. 잠시 후 다시 시도해 주세요',
  'pages.telemetry.error.TELEMETRY_UNSUPPORTED':
    '이 종류의 데이터 소스는 이 작업을 지원하지 않습니다',
  'pages.telemetry.error.TELEMETRY_AUDIT_UNAVAILABLE':
    '쿼리 감사를 일시적으로 기록할 수 없습니다. 잠시 후 다시 시도해 주세요',

  // 공통
  'pages.telemetry.common.description': '설명',
  'pages.telemetry.common.yes': '예',
  'pages.telemetry.action.enable': '활성화',
  'pages.telemetry.action.disable': '비활성화',
  'pages.telemetry.link.viewLogs': '로그 보기',
  'pages.telemetry.link.viewTraces': '트레이스 보기',
  'pages.telemetry.link.historyLogs': '과거 로그',
  'pages.telemetry.link.relatedLogs': '관련 로그 보기',
  'pages.telemetry.link.logsColumn': '로그',

  // 데이터 소스
  'pages.telemetry.datasource.column.name': '이름',
  'pages.telemetry.datasource.column.kind': '유형',
  'pages.telemetry.datasource.column.signal': '시그널',
  'pages.telemetry.datasource.column.env': '환경',
  'pages.telemetry.datasource.column.url': '주소',
  'pages.telemetry.datasource.column.health': '헬스 상태',
  'pages.telemetry.datasource.column.healthTime': '최근 헬스 체크',
  'pages.telemetry.datasource.search.placeholder': '이름 / 주소',
  'pages.telemetry.datasource.disabledSuffix': '(비활성화됨)',
  'pages.telemetry.datasource.create.title': '데이터 소스 생성',
  'pages.telemetry.datasource.edit.title': '데이터 소스 ‘{name}’ 편집',
  'pages.telemetry.datasource.test': '연결 테스트',
  'pages.telemetry.datasource.testing': '테스트 중…',
  'pages.telemetry.datasource.test.ok': '연결 성공, 소요 시간 {ms} ms',
  'pages.telemetry.datasource.test.failed': '연결 실패(소요 시간 {ms} ms)',
  'pages.telemetry.datasource.disable.title':
    '데이터 소스 ‘{name}’을(를) 비활성화하시겠습니까?',
  'pages.telemetry.datasource.disable.description':
    '비활성화하면 이 데이터 소스를 쿼리할 수 없고 헬스 체크도 중단되며, 연결 이동도 더 이상 여기로 해석되지 않습니다. 설정은 유지되며 언제든 다시 활성화할 수 있습니다.',
  'pages.telemetry.datasource.delete.title':
    '데이터 소스 ‘{name}’을(를) 삭제하시겠습니까?',
  'pages.telemetry.datasource.delete.description':
    '삭제하면 되돌릴 수 없습니다. 접근 범위 규칙, 연결 규칙 또는 저장된 쿼리에서 참조 중인 데이터 소스는 삭제할 수 없습니다.',
  'pages.telemetry.datasource.delete.inUse.title':
    '데이터 소스가 사용 중이라 삭제할 수 없습니다',
  'pages.telemetry.datasource.delete.inUse.hint':
    '이를 참조하는 접근 범위 규칙, 연결 규칙, 공용 저장 쿼리를 먼저 삭제하거나 수정해 주세요(개인 저장 쿼리는 자동으로 연결이 해제됩니다). 당장 사용하지 않을 뿐이라면 비활성화로 전환하세요.',
  'pages.telemetry.datasource.readonlyAccount':
    '읽기 전용 계정을 사용해 주세요. 이 모듈은 조회만 하고 쓰지 않으므로, 계정은 해당 인덱스·테이블·테넌트에 대한 읽기 권한만 있으면 됩니다.',
  'pages.telemetry.datasource.section.connection': '연결',
  'pages.telemetry.datasource.section.kind': '{kind} 설정',
  'pages.telemetry.datasource.section.mapping': '필드 매핑',
  'pages.telemetry.datasource.section.scope': '데이터 범위 방식',
  'pages.telemetry.datasource.section.scope.hint':
    '누가 이 데이터 소스에서 어떤 데이터를 검색할 수 있는지는 접근 범위 규칙이 결정합니다. 여기서는 사용자의 컨테이너 플랫폼 범위를 포함할지 설정합니다.',
  'pages.telemetry.datasource.section.limits': '제한',
  'pages.telemetry.datasource.section.limits.hint':
    '비워 두면 기본값을 사용합니다.',
  'pages.telemetry.datasource.section.link': '이동 주소',
  'pages.telemetry.datasource.form.url': '주소',
  'pages.telemetry.datasource.form.url.hint':
    '백엔드의 루트 주소입니다. 쿼리 API 경로는 포함하지 않으며 경로 접두사는 붙일 수 있습니다.',
  'pages.telemetry.datasource.form.url.rule':
    'http:// 또는 https:// 로 시작하고 공백 문자를 포함하지 않아야 합니다',
  'pages.telemetry.datasource.form.url.noExtras':
    '주소에 사용자 이름·비밀번호, 쿼리 매개변수, # 조각을 포함할 수 없습니다',
  'pages.telemetry.datasource.form.url.privateHost':
    '루프백·사설·링크 로컬 주소입니다. 접근 가능 여부는 플랫폼의 아웃바운드 정책이 결정하며, 거부되면 저장 시 ‘이 주소는 아웃바운드 정책으로 거부되었습니다’라는 안내가 표시됩니다.',
  'pages.telemetry.datasource.form.authType': '인증 방식',
  'pages.telemetry.datasource.form.authType.clickhouse':
    'ClickHouse의 사용자 이름과 비밀번호는 Basic으로 입력하세요.',
  'pages.telemetry.datasource.form.timeout': '요청 시간 제한(밀리초)',
  'pages.telemetry.datasource.form.username': '사용자 이름',
  'pages.telemetry.datasource.form.password': '비밀번호',
  'pages.telemetry.datasource.form.token': '토큰',
  'pages.telemetry.datasource.form.secret.kept':
    '설정됨. 비워 두면 기존 값 사용',
  'pages.telemetry.datasource.form.secret.required':
    '자격 증명을 입력해 주세요',
  'pages.telemetry.datasource.form.secret.addressChanged':
    '주소의 스킴·호스트·포트가 변경되었습니다. 자격 증명을 다시 입력해 주세요',
  'pages.telemetry.datasource.form.headers': '사용자 지정 요청 헤더',
  'pages.telemetry.datasource.form.headers.tooltip':
    '매 요청마다 함께 보내는 헤더입니다. 최대 20개(예: 게이트웨이가 요구하는 X-API-Key). 값은 암호화되어 저장되며 저장 후 다시 표시되지 않습니다. Authorization, Cookie, Host, Content-Type 등은 설정할 수 없습니다.',
  'pages.telemetry.datasource.form.headers.key': '헤더 이름',
  'pages.telemetry.datasource.form.headers.value': '값',
  'pages.telemetry.datasource.form.headers.kept':
    '설정됨. 비워 두면 기존 값 사용',
  'pages.telemetry.datasource.form.headers.add': '헤더 추가',
  'pages.telemetry.datasource.form.headers.rule':
    '헤더 이름은 비어 있거나 중복되거나 잘못된 문자를 포함할 수 없고(최대 64자) Authorization, Cookie, Host, Content-Type 등이면 안 됩니다. 값은 최대 1024자입니다',
  'pages.telemetry.datasource.form.headers.valueRequired':
    '요청 헤더의 값을 입력해 주세요',
  'pages.telemetry.datasource.form.headers.maskLiteral':
    '요청 헤더의 값으로 ****** 는 사용할 수 없습니다',
  'pages.telemetry.datasource.form.headers.addressChanged':
    '주소의 스킴·호스트·포트가 변경되어 요청 헤더의 값을 다시 입력해 주세요',
  'pages.telemetry.datasource.form.tlsSkipVerify': 'TLS 인증서 검증 건너뛰기',
  'pages.telemetry.datasource.form.tlsSkipVerify.tooltip':
    '백엔드가 자체 서명 인증서를 사용할 때 켜세요. 켜면 인증서를 검증하지 않으므로 내부 네트워크에서만 사용을 권장합니다.',
  'pages.telemetry.datasource.form.env.tooltip':
    '환경 라벨(예: prod, test). 표시와 필터링에만 사용됩니다.',
  'pages.telemetry.datasource.form.enabled.tooltip':
    '비활성화하면 쿼리할 수 없고 헬스 체크도 중단됩니다.',
  'pages.telemetry.datasource.form.es.index': '인덱스 패턴',
  'pages.telemetry.datasource.form.es.index.tooltip':
    '검색할 인덱스입니다. 와일드카드 사용 가능, 여러 개는 쉼표로 구분(예: logs-*).',
  'pages.telemetry.datasource.form.es.index.rule':
    '영문자, 숫자와 _ . * , : - + 등 인덱스 이름 문자만 포함할 수 있고 공백은 불가합니다',
  'pages.telemetry.datasource.form.es.flavor': '배포판',
  'pages.telemetry.datasource.form.loki.parser': '줄 파서',
  'pages.telemetry.datasource.form.loki.parser.tooltip':
    '로그 줄이 JSON 또는 logfmt 형식일 때 해당 파서를 선택하세요. 파싱된 필드는 필터에 사용할 수 있습니다. 일반 텍스트는 ‘파싱 안 함’을 선택하세요.',
  'pages.telemetry.datasource.form.loki.parser.none': '파싱 안 함',
  'pages.telemetry.datasource.form.tenant': '테넌트',
  'pages.telemetry.datasource.form.tenant.tooltip':
    '멀티 테넌시를 켜면 테넌트 ID를 입력하고 X-Scope-OrgID 요청 헤더로 전송됩니다. 꺼져 있으면 비워 두세요.',
  'pages.telemetry.datasource.form.tenant.rule':
    '영문자, 숫자와 _ . | - 만 포함할 수 있습니다',
  'pages.telemetry.datasource.form.ch.database': '데이터베이스 이름',
  'pages.telemetry.datasource.form.ch.table': '테이블 이름',
  'pages.telemetry.datasource.form.ch.schema': '테이블 구조',
  'pages.telemetry.datasource.form.ch.schema.tooltip':
    'OpenTelemetry Collector의 ClickHouse 익스포터가 만든 otel_logs 테이블은 ‘OpenTelemetry’를 선택하세요. 직접 만든 테이블은 ‘사용자 지정’을 선택하면 열 이름을 모두 필드 매핑에서 가져옵니다.',
  'pages.telemetry.datasource.form.ch.schema.otel': 'OpenTelemetry',
  'pages.telemetry.datasource.form.ch.schema.custom': '사용자 지정',
  'pages.telemetry.datasource.form.ch.attrsColumn': '로그 속성 열',
  'pages.telemetry.datasource.form.ch.resourceColumn': '리소스 속성 열',
  'pages.telemetry.datasource.form.ch.mapColumn.tooltip':
    '속성을 저장하는 Map 형 열의 이름입니다. 없으면 비워 두세요.',
  'pages.telemetry.datasource.form.ident.rule':
    '영문자 또는 밑줄로 시작하고 영문자, 숫자, 밑줄만 포함해야 합니다',
  'pages.telemetry.datasource.form.k8sScope': '컨테이너 플랫폼 범위 포함',
  'pages.telemetry.datasource.form.k8sScope.tooltip':
    '켜면 사용자가 컨테이너 플랫폼에서 볼 수 있는 클러스터와 네임스페이스의 데이터를 이 데이터 소스에서 검색할 수 있어, 역할마다 접근 범위 규칙을 설정할 필요가 없습니다.',
  'pages.telemetry.datasource.form.k8sScope.needNamespace':
    '먼저 필드 매핑에서 ‘네임스페이스’에 해당하는 필드를 입력해 주세요',
  'pages.telemetry.datasource.form.k8sScope.needCluster':
    '필드 매핑에서 ‘클러스터’에 해당하는 필드를 입력하거나 아래 ‘소속 클러스터’를 입력해 주세요',
  'pages.telemetry.datasource.form.k8sCluster': '소속 클러스터',
  'pages.telemetry.datasource.form.k8sCluster.tooltip':
    '이 데이터 소스가 단일 클러스터의 데이터만 저장할 때 컨테이너 플랫폼에 등록된 해당 클러스터 이름을 입력하세요. 범위에 클러스터 필드가 더 이상 필요 없습니다. 여러 클러스터의 데이터를 저장하면 비워 두세요.',
  'pages.telemetry.datasource.form.limits.default': '기본값 {value}',
  'pages.telemetry.datasource.form.limits.maxRangeHours':
    '최대 시간 범위(시간)',
  'pages.telemetry.datasource.form.limits.maxRangeHours.tooltip':
    '한 번의 쿼리 시간 범위는 이 값을 초과할 수 없습니다. 최대 8760.',
  'pages.telemetry.datasource.form.limits.concurrency': '동시 쿼리 수',
  'pages.telemetry.datasource.form.limits.concurrency.tooltip':
    '이 데이터 소스에서 동시에 실행되는 쿼리 수입니다. 최대 100이며 백엔드 보호용입니다.',
  'pages.telemetry.datasource.form.limits.pageSize': '페이지당 행 수',
  'pages.telemetry.datasource.form.limits.pageSize.tooltip':
    '로그 검색이 한 번에 불러오는 행 수입니다. 최대 500.',
  'pages.telemetry.datasource.form.limits.maxRows': '최대 가져올 행 수',
  'pages.telemetry.datasource.form.limits.maxRows.tooltip':
    '한 번의 검색에서 페이징을 포함해 가져올 수 있는 최대 행 수입니다. 최대 100000.',
  'pages.telemetry.datasource.form.link.hint':
    '외부 링크형 데이터 소스는 이 플랫폼에서 쿼리하지 않고, 이동만 기존 시스템의 주소로 렌더링합니다. 사용 가능한 자리 표시자:',
  'pages.telemetry.datasource.form.link.hint.tail':
    '시각은 Unix 밀리초이며 값은 URL 인코딩됩니다.',
  'pages.telemetry.datasource.form.link.logUrlTemplate': '로그 주소 템플릿',
  'pages.telemetry.datasource.form.link.traceUrlTemplate':
    '트레이스 주소 템플릿',
  'pages.telemetry.datasource.form.link.required':
    '두 주소 템플릿 중 최소 하나는 입력해야 합니다',

  // 필드 매핑
  'pages.telemetry.mapping.hint.log':
    '표준 필드를 백엔드의 실제 필드 이름에 대응시킵니다. 매핑되지 않은 표준 필드는 필터, 접근 범위, 연결 이동에 사용할 수 없습니다. ‘시각’과 ‘본문’은 로그의 정렬과 표시 방식을 결정합니다.',
  'pages.telemetry.mapping.hint.trace':
    '스팬의 리소스 속성 또는 속성 키를 입력합니다. 매핑되지 않은 표준 필드는 접근 범위와 연결 이동에 사용할 수 없습니다.',
  'pages.telemetry.mapping.unmapped': '미매핑',
  'pages.telemetry.mapping.rule':
    '영문자, 밑줄 또는 @ 로 시작하고 영문자, 숫자와 _ . @ / - 만 포함. 최대 128자',
  'pages.telemetry.mapping.preset.placeholder': '수집기 프리셋으로 채우기',
  'pages.telemetry.mapping.preset.hint':
    '프리셋은 각 수집기의 기본 설정에서의 필드 이름입니다. 채운 뒤 실제 필드와 대조해 주세요.',
  'pages.telemetry.mapping.preset.applied':
    '‘{name}’의 기본 필드 이름으로 채웠습니다',
  'pages.telemetry.mapping.preset.fluentbit': 'Fluent Bit',
  'pages.telemetry.mapping.preset.vector': 'Vector',
  'pages.telemetry.mapping.preset.promtail': 'Promtail',
  'pages.telemetry.mapping.preset.otel': 'OpenTelemetry',

  // 접근 범위
  'pages.telemetry.scope.intro.title': '접근 범위 규칙의 적용 방식',
  'pages.telemetry.scope.intro.none':
    '규칙이 하나도 없는 역할은 데이터를 검색할 수 없습니다(시스템 관리자는 제한되지 않음).',
  'pages.telemetry.scope.intro.union':
    '한 규칙 안의 조건은 모두 동시에 충족해야 하며, 여러 규칙·여러 역할의 범위는 합집합으로 합쳐집니다.',
  'pages.telemetry.scope.intro.k8s':
    '데이터 소스에서 ‘컨테이너 플랫폼 범위 포함’이 켜져 있으면 사용자가 컨테이너 플랫폼에서 볼 수 있는 클러스터와 네임스페이스도 범위에 포함됩니다.',
  'pages.telemetry.scope.column.role': '역할',
  'pages.telemetry.scope.column.datasource': '데이터 소스',
  'pages.telemetry.scope.column.conditions': '조건',
  'pages.telemetry.scope.allDatasources': '전체 데이터 소스',
  'pages.telemetry.scope.unrestricted': '제한 없음',
  'pages.telemetry.scope.roleDeleted': '역할 삭제됨',
  'pages.telemetry.scope.datasourceDeleted': '데이터 소스 삭제됨',
  'pages.telemetry.scope.create.title': '범위 규칙 생성',
  'pages.telemetry.scope.edit.title': '범위 규칙 편집',
  'pages.telemetry.scope.disable.title': '이 범위 규칙을 비활성화하시겠습니까?',
  'pages.telemetry.scope.disable.description':
    '비활성화하면 이 규칙은 더 이상 범위를 부여하지 않습니다. 이 규칙만으로 범위를 얻던 사용자는 해당 데이터를 검색할 수 없게 됩니다.',
  'pages.telemetry.scope.delete.title': '이 범위 규칙을 삭제하시겠습니까?',
  'pages.telemetry.scope.delete.description':
    '삭제하면 되돌릴 수 없습니다. 이 규칙만으로 범위를 얻던 사용자는 해당 데이터를 검색할 수 없게 됩니다.',
  'pages.telemetry.scope.form.datasource.tooltip':
    '비워 두면 이 규칙이 전체 데이터 소스에 적용됩니다.',
  'pages.telemetry.scope.form.conditions.tooltip':
    '각 조건은 ‘필드의 값이 나열된 값 중 하나’를 의미하며, 모든 조건을 동시에 충족해야 합니다. 데이터 소스에 조건에서 사용하는 필드의 매핑이 없으면 이 규칙은 해당 데이터 소스에 적용되지 않습니다.',
  'pages.telemetry.scope.form.conditions.field': '필드',
  'pages.telemetry.scope.form.conditions.values':
    '값을 입력하고 Enter를 누르세요. 여러 개 입력할 수 있습니다',
  'pages.telemetry.scope.form.conditions.add': '조건 추가',
  'pages.telemetry.scope.form.conditions.unrestricted':
    '조건이 추가되지 않았습니다: 이 역할은 선택한 데이터 소스에서 제한 없이 모든 데이터를 검색할 수 있습니다.',
  'pages.telemetry.scope.form.conditions.rule.key':
    '조건의 필드를 선택해 주세요',
  'pages.telemetry.scope.form.conditions.rule.duplicate':
    '같은 필드는 한 번만 사용할 수 있습니다',
  'pages.telemetry.scope.form.conditions.rule.empty':
    '각 조건에는 최소 하나의 값이 필요합니다',
  'pages.telemetry.scope.form.conditions.rule.tooMany':
    '각 조건의 값은 최대 500개입니다',
  'pages.telemetry.scope.form.conditions.rule.tooLong':
    '각 값은 최대 253자입니다',

  // 쿼리 감사
  'pages.telemetry.audit.timeRange.required': '시간 범위를 선택해 주세요',
  'pages.telemetry.audit.timeRange.max': '시간 범위는 최대 {days}일입니다',
  'pages.telemetry.audit.column.time': '쿼리 시각',
  'pages.telemetry.audit.column.user': '사용자',
  'pages.telemetry.audit.search.user': '사용자 이름',
  'pages.telemetry.audit.column.datasource': '데이터 소스',
  'pages.telemetry.audit.column.signal': '시그널',
  'pages.telemetry.audit.column.op': '작업',
  'pages.telemetry.audit.column.status': '결과',
  'pages.telemetry.audit.column.reason': '사유',
  'pages.telemetry.audit.column.reasonCode': '오류 코드',
  'pages.telemetry.audit.column.rows': '반환 행 수',
  'pages.telemetry.audit.column.dropped': '범위 밖 버림',
  'pages.telemetry.audit.column.dropped.tooltip':
    '백엔드가 반환했지만 사용자의 데이터 범위 밖이라 버려진 행 수입니다. 정상적으로는 0이며, 0보다 크면 데이터 소스의 필드 매핑과 범위 조건이 맞지 않는 것입니다.',
  'pages.telemetry.audit.column.duration': '소요 시간(ms)',
  'pages.telemetry.audit.column.clientIp': '출발 IP',
  'pages.telemetry.audit.column.queryRange': '쿼리한 시간 범위',
  'pages.telemetry.audit.column.id': '기록 ID',
  'pages.telemetry.audit.filter.export': '내보내기만 보기',
  'pages.telemetry.audit.filter.native': '네이티브 쿼리만 보기',
  'pages.telemetry.audit.filter.unmask': '원문 표시만 보기',
  'pages.telemetry.audit.tag.unmask': '원문 표시',
  'pages.telemetry.audit.tag.export': '내보내기',
  'pages.telemetry.audit.tag.native': '네이티브 쿼리',
  'pages.telemetry.audit.query.empty': '쿼리 조건이 기록되지 않았습니다',

  // 설정
  'pages.telemetry.setting.tab.link': '연결 규칙',
  'pages.telemetry.setting.tab.mask': '마스킹 규칙',
  'pages.telemetry.setting.tab.limits': '제한',
  'pages.telemetry.setting.limits.loadFailed': '설정을 불러오지 못했습니다',
  'pages.telemetry.setting.limits.defaultRangeMinutes': '기본 시간 범위(분)',
  'pages.telemetry.setting.limits.defaultRangeMinutes.hint':
    '검색 페이지를 열 때 기본으로 최근 얼마를 쿼리할지입니다. 범위 {min}~{max}, 기본값 {fallback}.',
  'pages.telemetry.setting.limits.queryTimeoutSeconds': '쿼리 시간 제한(초)',
  'pages.telemetry.setting.limits.queryTimeoutSeconds.hint':
    '한 번의 쿼리가 이 값을 넘으면 중단됩니다. 범위 {min}~{max}, 기본값 {fallback}.',
  'pages.telemetry.setting.limits.userConcurrency': '사용자별 동시 쿼리 수',
  'pages.telemetry.setting.limits.userConcurrency.hint':
    '각 사용자가 동시에 실행할 수 있는 쿼리 수이며, 초과 요청은 거부됩니다. 범위 {min}~{max}, 기본값 {fallback}.',
  'pages.telemetry.setting.limits.exportMaxRows': '한 번의 내보내기 행 수 한도',
  'pages.telemetry.setting.limits.exportMaxRows.hint':
    '한 번의 내보내기에서 최대 몇 행을 내보내는지입니다. 범위 {min}~{max}, 기본값 {fallback}.',
  'pages.telemetry.setting.limits.tailMaxMinutes': '라이브 테일 최대 시간(분)',
  'pages.telemetry.setting.limits.tailMaxMinutes.hint':
    '라이브 테일이 이 시간에 도달하면 자동 중지됩니다. 범위 {min}~{max}, 기본값 {fallback}.',
  'pages.telemetry.setting.limits.auditRetentionDays': '쿼리 감사 보존 일수',
  'pages.telemetry.setting.limits.auditRetentionDays.hint':
    '보존 기간이 지난 감사 기록은 정리됩니다. 범위 {min}~{max}, 기본값 {fallback}.',

  // 연결 규칙
  'pages.telemetry.link.column.name': '이름',
  'pages.telemetry.link.column.signal': '이동 대상',
  'pages.telemetry.link.column.priority': '우선순위',
  'pages.telemetry.link.column.match': '매칭 조건',
  'pages.telemetry.link.column.datasource': '데이터 소스',
  'pages.telemetry.link.column.fieldMap': '필드 대응',
  'pages.telemetry.link.fallback': '폴백(항상 매칭)',
  'pages.telemetry.link.fieldMap.same': '같은 이름의 필드는 직접 대응',
  'pages.telemetry.link.datasourceDeleted': '데이터 소스 삭제됨',
  'pages.telemetry.link.create.title': '연결 규칙 생성',
  'pages.telemetry.link.edit.title': '연결 규칙 ‘{name}’ 편집',
  'pages.telemetry.link.disable.title':
    '연결 규칙 ‘{name}’을(를) 비활성화하시겠습니까?',
  'pages.telemetry.link.disable.description':
    '비활성화하면 이동이 더 이상 이 규칙에 매칭되지 않습니다. 다른 규칙이 매칭되지 않으면 다른 페이지의 로그 / 트레이스 입구가 해당 데이터를 열지 못합니다.',
  'pages.telemetry.link.delete.title':
    '연결 규칙 ‘{name}’을(를) 삭제하시겠습니까?',
  'pages.telemetry.link.delete.description':
    '삭제하면 되돌릴 수 없습니다. 다른 규칙이 매칭되지 않으면 다른 페이지의 로그 / 트레이스 입구가 해당 데이터를 열지 못합니다.',
  'pages.telemetry.link.form.priority.tooltip':
    '0~1000이며 값이 클수록 먼저 매칭됩니다. 같으면 먼저 생성된 것이 우선합니다.',
  'pages.telemetry.link.form.datasource.tooltip':
    '매칭됐을 때 사용할 데이터 소스: ‘이동 대상’과 같은 유형의 데이터 소스 또는 외부 링크형 데이터 소스입니다.',
  'pages.telemetry.link.form.match.tooltip':
    '이 키들의 값이 모두 나열된 값 안에 있어야 매칭됩니다(예: cluster 가 prod-1 에 속함). 조건을 붙이지 않으면 폴백 규칙이 되어 어떤 컨텍스트에도 매칭됩니다.',
  'pages.telemetry.link.form.match.key': '컨텍스트 키(예: cluster)',
  'pages.telemetry.link.form.match.values':
    '값을 입력하고 Enter를 누르세요. 여러 개 입력할 수 있습니다',
  'pages.telemetry.link.form.match.add': '매칭 조건 추가',
  'pages.telemetry.link.form.match.rule.key':
    '컨텍스트 키는 소문자 영문자로 시작하고 소문자 영문자, 숫자, 밑줄만 포함하며 최대 32자여야 합니다',
  'pages.telemetry.link.form.match.rule.duplicate':
    '같은 컨텍스트 키는 한 번만 사용할 수 있습니다',
  'pages.telemetry.link.form.match.rule.empty':
    '각 조건에는 최소 하나의 값이 필요합니다',
  'pages.telemetry.link.form.match.rule.tooMany':
    '각 조건의 값은 최대 50개입니다',
  'pages.telemetry.link.form.match.rule.tooLong': '각 값은 최대 253자입니다',
  'pages.telemetry.link.form.fieldMap.tooltip':
    '컨텍스트 키가 데이터 소스의 어느 필드에 대응하는지(표준 필드 키 또는 백엔드 원본 필드 이름). 나열하지 않은 컨텍스트 키는 표준 필드와 같은 이름이면 해당 표준 필드에 직접 대응하고 나머지는 무시됩니다.',
  'pages.telemetry.link.form.fieldMap.key': '컨텍스트 키(예: pod)',
  'pages.telemetry.link.form.fieldMap.value':
    '필드(예: pod 또는 kubernetes.pod_name)',
  'pages.telemetry.link.form.fieldMap.add': '필드 대응 추가',
  'pages.telemetry.link.form.fieldMap.rule':
    '컨텍스트 키는 소문자 영문자로 시작하고 소문자 영문자, 숫자, 밑줄만 포함하며 중복되지 않아야 합니다. 필드는 유효한 필드 이름이어야 합니다',
  'pages.telemetry.link.resolve.title': '시뮬레이션',
  'pages.telemetry.link.resolve.hint':
    '컨텍스트 키-값 한 묶음을 입력하면 현재 규칙대로 어느 데이터 소스로 해석되고 어떤 필터 조건으로 변환되는지 확인할 수 있습니다. 결과는 나 자신의 데이터 범위로 계산됩니다.',
  'pages.telemetry.link.resolve.traceId': '트레이스 ID(선택)',
  'pages.telemetry.link.resolve.key': '컨텍스트 키',
  'pages.telemetry.link.resolve.value': '값',
  'pages.telemetry.link.resolve.add': '컨텍스트 추가',
  'pages.telemetry.link.resolve.run': '시뮬레이션',
  'pages.telemetry.link.resolve.contextRule':
    '컨텍스트 키는 소문자 영문자로 시작하고 소문자 영문자, 숫자, 밑줄만 포함하며 중복되지 않아야 합니다. 값은 최대 253자입니다',
  'pages.telemetry.link.resolve.traceIdRule':
    '트레이스 ID는 1~64자의 16진수여야 합니다',
  'pages.telemetry.link.resolve.unmatched': '매칭 없음',
  'pages.telemetry.link.resolve.unmatched.hint':
    '가능한 원인: 이 컨텍스트에 매칭되는 규칙이 없거나, 매칭된 데이터 소스가 비활성되었거나, 매칭된 데이터 소스에 데이터 범위가 없습니다.',
  'pages.telemetry.link.resolve.filters': '필터 조건',
  'pages.telemetry.link.resolve.noFilters': '변환된 필터 조건이 없습니다',
  'pages.telemetry.link.resolve.externalUrl': '이동 주소',

  // 마스킹 규칙
  'pages.telemetry.mask.intro':
    '마스킹은 결과를 반환하기 전에 로그 본문, 필드 값, 트레이스 속성에 적용되며 변경 후 최대 30초 내에 반영됩니다. 내장 규칙은 활성화 / 비활성화만 가능하고 규칙은 최대 50개입니다. 마스킹은 정규식 매칭에 의존하므로 형태가 고정된 내용만 막을 수 있으며, 애플리케이션에서 민감한 정보를 출력하지 않는 것을 대체하지 못합니다.',
  'pages.telemetry.mask.column.name': '이름',
  'pages.telemetry.mask.column.pattern': '정규식',
  'pages.telemetry.mask.column.mode': '대체 방식',
  'pages.telemetry.mask.column.datasources': '적용 데이터 소스',
  'pages.telemetry.mask.column.fields': '적용 필드',
  'pages.telemetry.mask.builtin': '내장',
  'pages.telemetry.mask.allDatasources': '전체 데이터 소스',
  'pages.telemetry.mask.allFields': '본문과 전체 필드',
  'pages.telemetry.mask.mode.keep': '앞 {head}자와 뒤 {tail}자 유지',
  'pages.telemetry.mask.create.title': '마스킹 규칙 생성',
  'pages.telemetry.mask.edit.title': '마스킹 규칙 ‘{name}’ 편집',
  'pages.telemetry.mask.disable.title':
    '마스킹 규칙 ‘{name}’을(를) 비활성화하시겠습니까?',
  'pages.telemetry.mask.disable.description':
    '비활성화하면 이 규칙이 가렸던 내용이 검색 결과에 그대로 표시됩니다.',
  'pages.telemetry.mask.delete.title':
    '마스킹 규칙 ‘{name}’을(를) 삭제하시겠습니까?',
  'pages.telemetry.mask.delete.description':
    '삭제하면 되돌릴 수 없으며, 이 규칙이 가렸던 내용이 검색 결과에 그대로 표시됩니다.',
  'pages.telemetry.mask.form.pattern.tooltip':
    'Go RE2 문법입니다. 전방·후방 탐색과 역참조는 불가하고 최대 512자이며 빈 문자열에 매칭되면 안 됩니다. 매칭된 조각은 대체 방식대로 처리됩니다.',
  'pages.telemetry.mask.form.keepHead': '앞쪽 유지 문자 수',
  'pages.telemetry.mask.form.keepTail': '뒤쪽 유지 문자 수',
  'pages.telemetry.mask.form.datasources.rule':
    '데이터 소스는 최대 {max}개까지 선택할 수 있습니다',
  'pages.telemetry.mask.form.fields.tooltip':
    '이 필드에만 적용됩니다. message 는 로그 본문을 뜻하고 나머지는 필드 또는 속성 키를 입력합니다. 비워 두면 본문과 전체 필드의 값입니다.',
  'pages.telemetry.mask.form.fields.rule':
    '최대 {max}개이며 각각 유효한 필드 이름이어야 합니다',
  'pages.telemetry.mask.preview.title': '샘플 미리보기',
  'pages.telemetry.mask.preview.placeholder':
    '샘플 텍스트를 붙여넣으면 위의 정규식과 대체 방식으로 마스킹한 결과를 확인할 수 있습니다(저장되지 않음)',
  'pages.telemetry.mask.preview.run': '미리보기',
  'pages.telemetry.mask.preview.matches': '{count}곳 매칭됨',

  // 수집 연동
  'pages.telemetry.collect.title': '수집 매니페스트 생성',
  'pages.telemetry.collect.notes.title': '연동 전 주의 사항',
  'pages.telemetry.collect.note.restart_required':
    '자동 주입은 새로 생성되는 Pod에만 적용됩니다. 어노테이션을 추가한 뒤 워크로드를 롤링 재시작해 주세요.',
  'pages.telemetry.collect.note.overhead':
    '수집은 CPU, 메모리, 시작 시간에 추가 비용을 발생시킵니다. 샘플링 비율이 높을수록 오버헤드가 커집니다.',
  'pages.telemetry.collect.note.verify_non_prod':
    '먼저 비프로덕션 환경에서 검증하고 관련 개발자에게 미리 알린 뒤 프로덕션에 적용하세요.',
  'pages.telemetry.collect.note.notify_developers':
    '연동은 애플리케이션의 시작 방식을 바꿉니다. 관련 개발자에게 미리 알려 주세요.',
  'pages.telemetry.collect.note.operator_required':
    '먼저 클러스터에 OpenTelemetry Operator를 설치해야 합니다.',
  'pages.telemetry.collect.note.cert_manager_required':
    'OpenTelemetry Operator는 cert-manager에 의존하므로 먼저 설치해야 합니다.',
  'pages.telemetry.collect.note.privileged':
    'eBPF 수집에는 특권 컨테이너와 호스트 PID 네임스페이스가 필요합니다. 클러스터의 보안 정책이 허용하는지 확인해 주세요.',
  'pages.telemetry.collect.note.kernel_version':
    'eBPF 수집에는 노드 커널 버전 요구 사항이 있습니다. 노드 커널이 Beyla 요구 사항을 충족하는지 먼저 확인해 주세요.',
  'pages.telemetry.collect.note.sampling':
    '샘플링 비율은 유지할 트레이스의 양을 결정합니다. 비율이 낮으면 간헐적인 문제가 수집되지 않을 수 있습니다.',
  'pages.telemetry.collect.note.logs_disabled':
    '로그 수신 주소를 입력하지 않아 매니페스트에 로그 수집이 포함되지 않습니다.',
  'pages.telemetry.collect.form.mode': '연동 방식',
  'pages.telemetry.collect.mode.otel_operator.desc':
    'OpenTelemetry Operator가 각 언어의 에이전트를 Pod에 자동 주입합니다. 코드 변경 없이 Java, Python, Node.js, .NET을 지원합니다. 가장 완전한 데이터를 얻을 수 있지만 워크로드 재시작이 필요합니다.',
  'pages.telemetry.collect.mode.ebpf.desc':
    'Grafana Beyla를 DaemonSet으로 배포해 커널 수준에서 HTTP / gRPC 호출을 관찰합니다. 앱 변경도 재시작도 없이 모든 언어를 수집할 수 있습니다. 입구와 출구 호출뿐이며 앱 내부의 스팬은 없습니다.',
  'pages.telemetry.collect.form.namespace': '설치할 네임스페이스',
  'pages.telemetry.collect.form.namespace.tooltip':
    '수집 컴포넌트를 클러스터의 어느 네임스페이스에 설치할지입니다.',
  'pages.telemetry.collect.form.namespace.rule':
    '유효한 네임스페이스 이름이어야 합니다: 소문자, 숫자와 - 로 영문자 또는 숫자로 시작하고 끝나며 최대 63자',
  'pages.telemetry.collect.form.clusterName': '클러스터 이름',
  'pages.telemetry.collect.form.clusterName.tooltip':
    '수집 데이터의 k8s.cluster.name 속성에 기록됩니다. 접근 범위와 연결 규칙에서 사용하는 클러스터 이름과 일치시켜 주세요.',
  'pages.telemetry.collect.form.clusterName.rule':
    '영문자, 숫자와 - _ . 만 포함할 수 있고 영문자 또는 숫자로 시작하고 끝나며 최대 63자입니다',
  'pages.telemetry.collect.form.tracesEndpoint': '트레이스 수신 주소',
  'pages.telemetry.collect.form.endpoint.tooltip':
    '백엔드의 OTLP 수신 주소입니다. HTTP는 전체 주소, gRPC는 호스트:포트로 입력하세요.',
  'pages.telemetry.collect.form.endpoint.rule':
    '주소에 공백 문자를 포함할 수 없습니다',
  'pages.telemetry.collect.form.logsEndpoint': '로그 수신 주소',
  'pages.telemetry.collect.form.logsEndpoint.tooltip':
    '로그의 OTLP 수신 주소입니다. 비워 두면 로그를 수집하지 않습니다.',
  'pages.telemetry.collect.form.metricsRemoteWrite': '메트릭 Remote Write 주소',
  'pages.telemetry.collect.form.metricsRemoteWrite.tooltip':
    '입력하면 요청량, 오류율, 소요 시간 메트릭이 트레이스에서 생성되어 이 Prometheus Remote Write 주소로 기록됩니다. 비워 두면 생성하지 않습니다.',
  'pages.telemetry.collect.form.metricsRemoteWrite.rule':
    'http:// 또는 https:// 로 시작하고 공백 문자를 포함하지 않아야 합니다',
  'pages.telemetry.collect.form.samplingRatio': '샘플링 비율',
  'pages.telemetry.collect.form.samplingRatio.tooltip':
    '0~1이며 기본값은 0.1입니다(트레이스의 10분의 1 유지).',
  'pages.telemetry.collect.form.languages': '자동 주입할 언어',
  'pages.telemetry.collect.form.languages.tooltip':
    '선택한 언어별로 주입 어노테이션을 생성해 해당 워크로드의 Pod 템플릿에 추가합니다.',
  'pages.telemetry.collect.language.java': 'Java',
  'pages.telemetry.collect.language.python': 'Python',
  'pages.telemetry.collect.language.nodejs': 'Node.js',
  'pages.telemetry.collect.language.dotnet': '.NET',
  'pages.telemetry.collect.form.resources': '수집 컴포넌트 리소스 할당',
  'pages.telemetry.collect.form.resources.default': '기본값',
  'pages.telemetry.collect.form.cpuRequest': 'CPU 요청',
  'pages.telemetry.collect.form.cpuLimit': 'CPU 상한',
  'pages.telemetry.collect.form.memoryRequest': '메모리 요청',
  'pages.telemetry.collect.form.memoryLimit': '메모리 상한',
  'pages.telemetry.collect.form.cpu.rule': '예: 100m 또는 0.5',
  'pages.telemetry.collect.form.memory.rule': '예: 128Mi 또는 1Gi',
  'pages.telemetry.collect.render': '매니페스트 생성',
  'pages.telemetry.collect.result': '생성된 매니페스트',
  'pages.telemetry.collect.result.empty': '생성된 파일이 없습니다',
  'pages.telemetry.collect.download': '다운로드',
  'pages.telemetry.collect.fileKind.helm_values': 'Helm values',
  'pages.telemetry.collect.fileKind.helm_values.hint':
    'Helm Chart 설치 시 -f로 지정합니다.',
  'pages.telemetry.collect.fileKind.manifest': 'Kubernetes 매니페스트',
  'pages.telemetry.collect.fileKind.manifest.hint':
    'kubectl apply -f로 클러스터에 적용합니다.',
  'pages.telemetry.collect.fileKind.annotation': '주입 어노테이션',
  'pages.telemetry.collect.fileKind.annotation.hint':
    '워크로드의 Pod 템플릿 annotations에 추가한 뒤 롤링 재시작하세요.',
  'pages.telemetry.collect.fileKind.command': '명령',
  'pages.telemetry.collect.fileKind.command.hint':
    '클러스터에 접근할 수 있는 터미널에서 순서대로 실행하세요.',
  'pages.telemetry.collect.coverage.title': '수집 현황',
  'pages.telemetry.collect.coverage.logDatasource': '로그 데이터 소스 선택',
  'pages.telemetry.collect.coverage.traceDatasource':
    '트레이스 데이터 소스 선택',
  'pages.telemetry.collect.coverage.range': '최근 {hours}시간',
  'pages.telemetry.collect.coverage.refresh': '새로 고침',
  'pages.telemetry.collect.coverage.pick':
    '로그 데이터 소스와(또는) 트레이스 데이터 소스를 선택하면 각 서비스에 로그가 있는지, 트레이스가 있는지 확인할 수 있습니다',
  'pages.telemetry.collect.coverage.summary':
    '총 {total}개 서비스 중 {noLogs}개에 로그가 없고 {noTraces}개에 트레이스가 없습니다. 내 데이터 범위 안의 서비스만 집계합니다.',
  'pages.telemetry.collect.coverage.truncated':
    '서비스 수가 500을 초과해 처음 500개만 표시합니다',
  'pages.telemetry.collect.coverage.service': '서비스',
  'pages.telemetry.collect.coverage.logs': '로그',
  'pages.telemetry.collect.coverage.traces': '트레이스',
  'pages.telemetry.collect.coverage.has': '있음',
  'pages.telemetry.collect.coverage.none': '없음',

  ...telemetryLog,
  ...telemetryTrace,
};
