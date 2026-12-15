/** 트레이스 검색 페이지(/telemetry/trace) 문안: 키는 pages.telemetry.trace. 로 시작합니다. 공통 및 설정류 페이지 문안은 ./telemetry 참조 */
export default {
  'pages.telemetry.trace.unknownService': '(알 수 없는 서비스)',

  // 쿼리 막대
  'pages.telemetry.trace.query.datasource': '데이터 소스',
  'pages.telemetry.trace.query.datasource.placeholder':
    '트레이스 데이터 소스 선택',
  'pages.telemetry.trace.query.range': '시간 범위',
  'pages.telemetry.trace.query.service': '서비스',
  'pages.telemetry.trace.query.service.required': '서비스(필수)',
  'pages.telemetry.trace.query.service.pick': '서비스를 선택해 주세요',
  'pages.telemetry.trace.query.service.input': '서비스 이름 입력',
  'pages.telemetry.trace.query.operation': '작업',
  'pages.telemetry.trace.query.operation.needService': '먼저 서비스를 선택',
  'pages.telemetry.trace.query.any': '전체',
  'pages.telemetry.trace.query.duration': '소요 시간 범위',
  'pages.telemetry.trace.query.duration.min': '최소',
  'pages.telemetry.trace.query.duration.max': '최대',
  'pages.telemetry.trace.query.durationOrder':
    '최대 소요 시간은 최소 소요 시간보다 작을 수 없습니다',
  'pages.telemetry.trace.query.status': '상태',
  'pages.telemetry.trace.query.status.all': '전체',
  'pages.telemetry.trace.query.status.error': '오류만',
  'pages.telemetry.trace.query.tags': '태그',
  'pages.telemetry.trace.query.tags.placeholder':
    '키=값 을 입력하고 Enter, 예: http.status_code=500, 최대 10개',
  'pages.telemetry.trace.query.tags.invalid':
    '태그는 키=값 형식으로 작성하세요. 키에는 영문자, 숫자와 _ . @ / - 만 사용할 수 있습니다',
  'pages.telemetry.trace.query.limit': '건수 한도',
  'pages.telemetry.trace.query.search': '검색',
  'pages.telemetry.trace.query.reset': '재설정',
  'pages.telemetry.trace.query.openById': 'TraceID로 열기',
  'pages.telemetry.trace.query.openById.placeholder':
    'TraceID를 붙여넣고 Enter',
  'pages.telemetry.trace.query.openById.open': '열기',
  'pages.telemetry.trace.query.openById.invalid':
    'TraceID는 1~64자의 16진수 문자입니다',
  'pages.telemetry.trace.range.minutes': '최근 {n}분',
  'pages.telemetry.trace.range.hours': '최근 {n}시간',
  'pages.telemetry.trace.range.days': '최근 {n}일',
  'pages.telemetry.trace.range.custom': '사용자 지정',

  // 결과 목록
  'pages.telemetry.trace.column.start': '시작 시각',
  'pages.telemetry.trace.column.root': '루트 서비스 · 작업',
  'pages.telemetry.trace.column.duration': '총 소요 시간',
  'pages.telemetry.trace.column.spans': '스팬 수',
  'pages.telemetry.trace.column.errors': '오류 수',
  'pages.telemetry.trace.column.services': '관련 서비스',
  'pages.telemetry.trace.result.count':
    '{n}건의 트레이스, 쿼리 소요 시간 {ms} ms',
  'pages.telemetry.trace.result.limited':
    '건수 한도 {limit}에 도달했습니다. 더 있을 수 있습니다. 시간 범위를 좁히거나 조건을 추가해 주세요',
  'pages.telemetry.trace.result.dropped':
    '다른 {n}건의 트레이스가 데이터 범위 밖이라 표시되지 않았습니다',
  'pages.telemetry.trace.result.empty': '조건에 일치하는 트레이스가 없습니다',

  // 여러 상태
  'pages.telemetry.trace.state.noDatasource.title':
    '사용할 수 있는 트레이스 데이터 소스가 없습니다',
  'pages.telemetry.trace.state.noDatasource.desc':
    '트레이스 데이터 소스가 아직 연동되지 않았거나, 기존 데이터 소스에서 데이터 범위가 없습니다. 관리자에게 문의해 주세요',
  'pages.telemetry.trace.state.noDatasource.manage': '데이터 소스로 이동',
  'pages.telemetry.trace.state.invalidDatasource.title':
    '주소의 데이터 소스를 사용할 수 없습니다',
  'pages.telemetry.trace.state.choose.title': '데이터 소스를 선택해 주세요',
  'pages.telemetry.trace.state.choose.desc':
    '이 트레이스가 어느 데이터 소스에 있는지 알 수 없습니다. 데이터 소스를 선택한 뒤 여세요',
  'pages.telemetry.trace.state.choose.searchDesc':
    '데이터 소스가 비활성되거나 삭제되었거나, 이 데이터 소스에 데이터 범위가 없습니다. 위에서 다시 선택해 주세요',
  'pages.telemetry.trace.state.external.title':
    '이 트레이스는 외부 시스템에 있습니다',
  'pages.telemetry.trace.state.external.desc':
    '연결 규칙에 따라 이 트레이스는 외부 트레이스 시스템에서 확인합니다',
  'pages.telemetry.trace.state.external.searchDesc':
    '연결 규칙에 따라 이 트레이스들은 외부 트레이스 시스템에서 확인합니다. 위에서 데이터 소스를 선택해 여기서 검색할 수도 있습니다',
  'pages.telemetry.trace.state.external.unsafe':
    '연결 규칙이 만든 외부 주소가 http(s) 주소가 아니라 열 수 없습니다. 관리자에게 외부 링크형 데이터 소스의 주소 템플릿 확인을 요청해 주세요',
  'pages.telemetry.trace.state.external.open': '외부 주소 열기',
  'pages.telemetry.trace.state.unhealthy':
    '이 데이터 소스의 최근 헬스 체크가 비정상입니다. 쿼리가 실패할 수 있습니다',
  'pages.telemetry.trace.error.retry': '재시도',
  'pages.telemetry.trace.error.needService.title':
    '먼저 서비스를 선택해 주세요',
  'pages.telemetry.trace.error.needService.desc':
    'Jaeger 계열 데이터 소스는 서비스 단위로만 트레이스를 검색할 수 있습니다. 쿼리 막대에서 서비스를 선택한 뒤 검색해 주세요',
  'pages.telemetry.trace.error.forbidden.title':
    '검색할 수 있는 데이터 범위가 없습니다',
  'pages.telemetry.trace.error.forbidden.desc':
    '이 데이터 소스에서 검색할 수 있는 데이터 범위가 없습니다. 관리자에게 접근 범위 설정을 요청해 주세요',
  'pages.telemetry.trace.error.notFound.title': '검색한 대상이 없습니다',
  'pages.telemetry.trace.error.notFound.desc':
    '데이터 소스가 없거나 삭제되었습니다',
  'pages.telemetry.trace.error.traceNotFound.title':
    '이 트레이스를 찾지 못했습니다',
  'pages.telemetry.trace.error.traceNotFound.desc':
    '트레이스가 없거나 보존 기간이 지났거나, 데이터 범위 안의 스팬이 없습니다. 다른 데이터 소스에 있을 수도 있습니다',
  'pages.telemetry.trace.error.invalid.title': '쿼리 조건에 문제가 있습니다',
  'pages.telemetry.trace.error.invalid.desc':
    '쿼리 조건을 확인한 뒤 다시 시도해 주세요',
  'pages.telemetry.trace.error.timeout.title': '쿼리 시간이 초과되었습니다',
  'pages.telemetry.trace.error.timeout.desc':
    '시간 범위를 좁히거나 필터를 추가한 뒤 다시 시도해 주세요',
  'pages.telemetry.trace.error.busy.title': '쿼리 혼잡',
  'pages.telemetry.trace.error.busy.desc':
    '동시에 실행되는 쿼리가 너무 많습니다. 잠시 후 다시 시도해 주세요',
  'pages.telemetry.trace.error.unreachable.title':
    '데이터 소스에 접근할 수 없습니다',
  'pages.telemetry.trace.error.unreachable.desc':
    '트레이스 백엔드가 응답하지 않았습니다. 잠시 후 다시 시도하거나 관리자에게 데이터 소스 확인을 요청해 주세요',
  'pages.telemetry.trace.error.unavailable.title':
    '로그·트레이스 서비스를 사용할 수 없습니다',
  'pages.telemetry.trace.error.unavailable.desc':
    '로그·트레이스 서비스가 배포되지 않았거나 일시적으로 사용할 수 없습니다. 관리자에게 문의해 주세요',
  'pages.telemetry.trace.error.audit.title':
    '쿼리 감사를 일시적으로 기록할 수 없습니다',
  'pages.telemetry.trace.error.audit.desc':
    '원문 표시 쿼리는 먼저 감사에 기록되어야 실행됩니다. 이번에는 기록에 실패했습니다. 잠시 후 다시 시도해 주세요. 계속되면 관리자에게 데이터베이스 확인을 요청해 주세요',
  'pages.telemetry.trace.error.other.title': '쿼리 실패',
  'pages.telemetry.trace.error.other.desc': '잠시 후 다시 시도해 주세요',

  // 상세
  'pages.telemetry.trace.detail.back': '검색으로 돌아가기',
  'pages.telemetry.trace.detail.traceId': 'TraceID: {id}',
  'pages.telemetry.trace.summary.start': '시작 시각',
  'pages.telemetry.trace.summary.duration': '총 소요 시간',
  'pages.telemetry.trace.summary.spans': '스팬 수',
  'pages.telemetry.trace.summary.services': '서비스 수',
  'pages.telemetry.trace.summary.errors': '오류 수',
  'pages.telemetry.trace.unmask.switch': '원문 표시',
  'pages.telemetry.trace.unmask.active':
    '마스킹되지 않은 원문을 표시하고 있습니다. 이 기간에 트레이스를 열 때마다 쿼리 감사에 기록됩니다. 사용을 마치면 즉시 꺼 주세요.',
  'pages.telemetry.trace.unmask.confirm.title':
    '마스킹되지 않은 원문을 표시하시겠습니까?',
  'pages.telemetry.trace.unmask.confirm.description':
    '켜면 스팬의 속성과 이벤트가 마스킹 규칙으로 민감한 내용을 가리지 않으며, 이 트레이스가 즉시 다시 로드됩니다. 이 쿼리는 쿼리 감사에 기록됩니다.',
  'pages.telemetry.trace.notice.hidden':
    '{n}개의 스팬이 데이터 범위 밖이라 숨겼습니다. 그 하위 스팬은 분리된 루트 노드로 표시됩니다',
  'pages.telemetry.trace.notice.truncated':
    '트레이스가 너무 커 처음 {n}개의 스팬만 표시하고 나머지는 잘랐습니다',
  'pages.telemetry.trace.waterfall.axis': '서비스 · 작업',
  'pages.telemetry.trace.waterfall.expandAll': '모두 펼치기',
  'pages.telemetry.trace.waterfall.collapseAll': '모두 접기',
  'pages.telemetry.trace.waterfall.expand': '하위 스팬 펼치기',
  'pages.telemetry.trace.waterfall.collapse': '하위 스팬 접기',
  'pages.telemetry.trace.waterfall.errorsOnly': '오류만 보기',
  'pages.telemetry.trace.waterfall.search':
    '서비스 또는 작업 이름으로 검색, Enter로 이동',
  'pages.telemetry.trace.waterfall.noMatch': '일치 없음',
  'pages.telemetry.trace.waterfall.prev': '이전 일치',
  'pages.telemetry.trace.waterfall.next': '다음 일치',
  'pages.telemetry.trace.waterfall.empty': '표시할 스팬이 없습니다',
  'pages.telemetry.trace.side.services': '서비스별 소요 시간 비중',
  'pages.telemetry.trace.side.span': '스팬 상세',
  'pages.telemetry.trace.side.pickSpan':
    '워터폴에서 스팬을 클릭하면 상세가 표시됩니다',
  'pages.telemetry.trace.breakdown.hint':
    '서비스별 자체 시간 합계: 스팬의 소요 시간에서 하위 스팬이 덮는 시간을 뺀 값',
  'pages.telemetry.trace.breakdown.value':
    '{duration} · {percent}% · 스팬 {spans}개',
  'pages.telemetry.trace.span.id': 'Span ID',
  'pages.telemetry.trace.span.service': '서비스',
  'pages.telemetry.trace.span.operation': '작업',
  'pages.telemetry.trace.span.kind': '유형',
  'pages.telemetry.trace.span.offset': '시작 오프셋',
  'pages.telemetry.trace.span.startTime': '시작 시각',
  'pages.telemetry.trace.span.duration': '소요 시간',
  'pages.telemetry.trace.span.status': '상태',
  'pages.telemetry.trace.span.error': '오류',
  'pages.telemetry.trace.span.ok': '정상',
  'pages.telemetry.trace.span.orphan':
    '상위 스팬이 결과에 없습니다(숨겨지거나 잘림). 루트 노드로 표시합니다',
  'pages.telemetry.trace.span.viewLogs': '로그 보기',
  'pages.telemetry.trace.span.attributes': '속성',
  'pages.telemetry.trace.span.resource': '리소스',
  'pages.telemetry.trace.span.events': '이벤트({n})',
  'pages.telemetry.trace.span.none': '없음',
};
