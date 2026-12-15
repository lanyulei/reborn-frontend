/** 로그 검색 페이지(/telemetry/log) 문안: 키는 pages.telemetry.log. 로 시작합니다. 공통 및 설정류 페이지 문안은 ./telemetry 참조 */
export default {
  // 쿼리 막대
  'pages.telemetry.log.datasource.placeholder': '데이터 소스 선택',
  'pages.telemetry.log.run': '검색',
  'pages.telemetry.log.share': '링크 복사',
  'pages.telemetry.log.share.copied': '현재 쿼리의 링크를 복사했습니다',
  'pages.telemetry.log.copyFailed':
    '복사에 실패했습니다. 내용을 직접 선택하여 복사해 주세요',
  'pages.telemetry.log.mode.builder': '필터 조건',
  'pages.telemetry.log.mode.native': '네이티브 쿼리',
  'pages.telemetry.log.range.custom': '사용자 지정',
  'pages.telemetry.log.range.last.minute': '최근 {count}분',
  'pages.telemetry.log.range.last.hour': '최근 {count}시간',
  'pages.telemetry.log.range.last.day': '최근 {count}일',
  'pages.telemetry.log.range.unit.hour': '{count}시간',
  'pages.telemetry.log.range.unit.day': '{count}일',
  'pages.telemetry.log.range.tooLarge.hour':
    '시간 범위가 이 데이터 소스에서 허용하는 {count}시간을 초과했습니다. 시간 범위를 좁혀 주세요',
  'pages.telemetry.log.range.tooLarge.day':
    '시간 범위가 이 데이터 소스에서 허용하는 {count}일을 초과했습니다. 시간 범위를 좁혀 주세요',
  'pages.telemetry.log.keyword.placeholder':
    '키워드: 본문에 이 문자열이 포함된 로그 검색(Enter로 검색)',
  'pages.telemetry.log.filter.add': '조건 추가',
  'pages.telemetry.log.filter.field': '필드',
  'pages.telemetry.log.filter.value': '값',
  'pages.telemetry.log.filter.values':
    '값을 입력하고 Enter를 누르세요. 여러 개 입력할 수 있습니다',
  'pages.telemetry.log.filter.noValue': '값이 필요 없습니다',
  'pages.telemetry.log.filter.group.std': '표준 필드',
  'pages.telemetry.log.filter.group.raw': '원본 필드',
  'pages.telemetry.log.filter.exists': '동일한 필터 조건이 이미 있습니다',
  'pages.telemetry.log.filter.limit':
    '필터 조건은 최대 20개, 각 조건의 값은 최대 100개입니다',
  'pages.telemetry.log.filter.valueTooLong':
    '값이 너무 길어 필터 조건으로 사용할 수 없습니다(최대 1024바이트)',
  'pages.telemetry.log.native.placeholder':
    '네이티브 쿼리 입력(Enter로 검색, Shift + Enter로 줄 바꿈). 비워 두면 조건 없음',
  'pages.telemetry.log.native.hint.elasticsearch':
    'Lucene 쿼리 문자열 문법, 예:',
  'pages.telemetry.log.native.hint.loki':
    'LogQL 로그 쿼리(메트릭 쿼리는 불가), 예:',
  'pages.telemetry.log.native.hint.clickhouse':
    '필터 조건 조각(WHERE 뒤 부분. SQL 전체는 불가), 예:',

  // 결과
  'pages.telemetry.log.view.list': '목록',
  'pages.telemetry.log.view.raw': '원본 텍스트',
  'pages.telemetry.log.result.count': '{count}행 로드됨',
  'pages.telemetry.log.result.took': '첫 페이지 소요 시간 {ms} ms',
  'pages.telemetry.log.result.dropped':
    '{count}행이 데이터 범위 밖이라 버려졌습니다',
  'pages.telemetry.log.result.dropped.hint':
    '정상적으로는 0입니다. 0보다 크면 데이터 소스의 필드 매핑과 접근 범위 조건이 맞지 않는 것이므로 관리자에게 확인을 요청해 주세요.',
  'pages.telemetry.log.result.truncated': '일부 내용이 너무 길어 잘렸습니다',
  'pages.telemetry.log.result.columns': '필드를 열로 표시',
  'pages.telemetry.log.result.columns.limit': '추가 열은 최대 {max}개입니다',
  'pages.telemetry.log.result.loadMore': '더 불러오기',
  'pages.telemetry.log.result.loadingMore': '불러오는 중…',
  'pages.telemetry.log.result.end': '모두 {count}행을 로드했습니다',
  'pages.telemetry.log.result.capped':
    '{count}행을 로드하여 이 데이터 소스의 1회 검색 한도에 도달했습니다. 시간 범위를 좁히거나 필터를 추가해 주세요',
  'pages.telemetry.log.result.empty':
    '일치하는 로그가 없습니다. 필터 조건을 완화하거나 시간 범위를 넓혀 보세요',
  'pages.telemetry.log.result.idle':
    '쿼리가 취소되었습니다. ‘검색’을 눌러 다시 검색해 주세요',
  'pages.telemetry.log.row.context': '컨텍스트 보기',
  'pages.telemetry.log.row.copy': '전체 행 복사',
  'pages.telemetry.log.row.trace': '트레이스 보기',
  'pages.telemetry.log.row.unfold': '모두 펼치기(총 {count}자)',
  'pages.telemetry.log.row.fold': '접기',
  'pages.telemetry.log.field.title': '필드({count})',
  'pages.telemetry.log.field.search': '필드 검색',
  'pages.telemetry.log.field.std': '표준',
  'pages.telemetry.log.field.include': '필터에 추가',
  'pages.telemetry.log.field.exclude': '제외',
  'pages.telemetry.log.field.columnOn': '열로 표시',
  'pages.telemetry.log.field.columnOff': '열 표시 중지',
  'pages.telemetry.log.field.noValues': '현재 조건에서 값이 없습니다',
  'pages.telemetry.log.field.emptyValue': '(비어 있음)',

  // 히스토그램
  'pages.telemetry.log.histogram.title': '총 {count}행',
  'pages.telemetry.log.histogram.brushHint':
    '드래그하여 시간 범위를 선택할 수 있습니다',
  'pages.telemetry.log.histogram.keyboardHint':
    '로그 수량 히스토그램: 좌우 방향키로 막대 선택, Shift를 누른 채로 선택 확대, Enter로 선택한 구간으로 시간 범위 좁히기, Esc로 취소',
  'pages.telemetry.log.export.cancelConfirm.title':
    '이 내보내기를 취소하시겠습니까?',
  'pages.telemetry.log.export.cancelConfirm.description':
    '{count}행을 내보냈습니다. 취소하면 파일이 생성되지 않으며, 필요할 때 처음부터 다시 내보내야 합니다.',
  'pages.telemetry.log.export.cancelConfirm.keep': '계속 내보내기',
  'pages.telemetry.log.histogram.total': '합계',
  'pages.telemetry.log.histogram.aria': '시간에 따른 로그 수량 분포',
  'pages.telemetry.log.tone.error': '오류',
  'pages.telemetry.log.tone.warn': '경고',
  'pages.telemetry.log.tone.info': '정보',
  'pages.telemetry.log.tone.debug': '디버그',
  'pages.telemetry.log.tone.other': '기타',

  // 컨텍스트
  'pages.telemetry.log.context.title': '로그 컨텍스트',
  'pages.telemetry.log.context.empty': '이 행의 컨텍스트를 찾지 못했습니다',
  'pages.telemetry.log.context.earlier': '이전 {count}행 불러오기',
  'pages.telemetry.log.context.later': '이후 {count}행 불러오기',
  'pages.telemetry.log.context.noEarlier': '앞에 더 없습니다',
  'pages.telemetry.log.context.noLater': '뒤에 더 없습니다',

  // 라이브 테일
  'pages.telemetry.log.tail.switch': '라이브 테일',
  'pages.telemetry.log.tail.title': '라이브 테일',
  'pages.telemetry.log.tail.count': '{count}행 수신됨',
  'pages.telemetry.log.tail.trimmed':
    '최근 행만 유지하고 이전 {count}행은 버렸습니다',
  'pages.telemetry.log.tail.pause': '일시 정지',
  'pages.telemetry.log.tail.resume': '계속',
  'pages.telemetry.log.tail.phase.running': '새 로그 대기 중…',
  'pages.telemetry.log.tail.phase.paused':
    '일시 정지됨(페이지가 보이지 않을 때도 정지됩니다)',
  'pages.telemetry.log.tail.phase.expired':
    '라이브 테일이 {minutes}분 지속되어 자동 중지되었습니다. 계속하려면 끄고 다시 켜 주세요',
  'pages.telemetry.log.tail.phase.failed': '라이브 테일이 중지되었습니다',
  'pages.telemetry.log.tail.errorDetail': '({detail})',

  // 저장된 쿼리
  'pages.telemetry.log.saved.title': '저장된 쿼리',
  'pages.telemetry.log.saved.save': '현재 쿼리 저장',
  'pages.telemetry.log.saved.rename': '이름 바꾸기',
  'pages.telemetry.log.saved.empty': '저장된 쿼리가 아직 없습니다',
  'pages.telemetry.log.saved.shared': '공용',
  'pages.telemetry.log.saved.noDatasource': '데이터 소스 미지정',
  'pages.telemetry.log.saved.name': '이름',
  'pages.telemetry.log.saved.name.placeholder': '이 쿼리의 이름을 지어 주세요',
  'pages.telemetry.log.saved.name.required': '이름을 입력해 주세요',
  'pages.telemetry.log.saved.shared.label': '공용 쿼리로 저장',
  'pages.telemetry.log.saved.shared.hint':
    '공용 쿼리는 모두에게 보입니다. 수정과 삭제는 시스템 관리자만 할 수 있습니다.',
  'pages.telemetry.log.saved.delete.title':
    '저장된 쿼리 ‘{name}’을(를) 삭제하시겠습니까?',
  'pages.telemetry.log.saved.delete.description':
    '삭제하면 되돌릴 수 없습니다.',
  'pages.telemetry.log.saved.datasourceMissing':
    '이 쿼리가 저장될 때 사용된 데이터 소스를 사용할 수 없게 되어 현재 데이터 소스로 변경했습니다',

  // 내보내기
  'pages.telemetry.log.export.button': '내보내기',
  'pages.telemetry.log.export.title': '로그 내보내기',
  'pages.telemetry.log.export.ndjson': 'NDJSON(한 줄에 JSON 객체 하나)',
  'pages.telemetry.log.export.csv': 'CSV(표)',
  'pages.telemetry.log.export.hint':
    '현재 데이터 소스, 시간 범위와 쿼리 조건으로 내보냅니다. 최대 {max}행. 파일은 브라우저에서 생성되므로 내보내는 동안 페이지를 닫지 마세요. 내보낼 때마다 쿼리 감사에 기록됩니다.',
  'pages.telemetry.log.export.unmask':
    '현재 ‘원문 표시’가 켜져 있어 내보내는 내용이 마스킹되지 않았습니다.',
  'pages.telemetry.log.export.start': '내보내기 시작',
  'pages.telemetry.log.export.restart': '다시 내보내기',
  'pages.telemetry.log.export.cancel': '내보내기 취소',
  'pages.telemetry.log.export.done':
    '{count}행을 내보냈고 파일 다운로드가 시작되었습니다',
  'pages.telemetry.log.export.capped':
    '{count}행을 내보내어 행 수 한도에 도달했습니다. 이후 데이터가 더 있을 수 있습니다. 시간 범위를 좁혀 나누어 내보내 주세요',
  'pages.telemetry.log.export.cancelled':
    '내보내기가 취소되어 파일이 생성되지 않았습니다',
  'pages.telemetry.log.export.failed':
    '내보내기에 실패하여 파일이 생성되지 않았습니다',

  // 원문 표시
  'pages.telemetry.log.unmask.switch': '원문 표시',
  'pages.telemetry.log.unmask.active':
    '마스킹되지 않은 원문을 표시하고 있습니다. 이 기간의 모든 쿼리는 쿼리 감사에 기록됩니다. 사용을 마치면 즉시 꺼 주세요.',
  'pages.telemetry.log.unmask.confirm.title':
    '마스킹되지 않은 원문을 표시하시겠습니까?',
  'pages.telemetry.log.unmask.confirm.description':
    '켜면 쿼리 결과가 마스킹 규칙으로 민감한 내용을 가리지 않으며, 현재 조건으로 즉시 다시 조회합니다. 이번 및 이후 모든 쿼리는 쿼리 감사에 기록됩니다.',
  'pages.telemetry.log.unmask.confirm.ok': '원문 표시',

  // 다른 페이지에서 이동해 온 경우
  'pages.telemetry.log.link.external.title':
    '이 출처의 로그는 외부 시스템에서 확인합니다',
  'pages.telemetry.log.link.external.hint':
    '연결 규칙에 따라 이 출처는 외부 링크형 데이터 소스에 해당합니다. 오른쪽 버튼으로 외부 주소를 새 창에서 여세요.',
  'pages.telemetry.log.link.external.invalid':
    '연결 규칙에 따라 이 출처는 외부 링크형 데이터 소스에 해당하지만, 제공된 주소가 유효한 http / https 주소가 아닙니다. 관리자에게 주소 템플릿 확인을 요청해 주세요.',
  'pages.telemetry.log.link.external.open': '외부 주소 열기',
  'pages.telemetry.log.link.noRule.title':
    '이 출처에는 연결 규칙이 설정되어 있지 않습니다',
  'pages.telemetry.log.link.noRule.hint':
    '가져온 클러스터, 네임스페이스, Pod 등의 조건은 필터 조건으로 유지했습니다. 데이터 소스를 직접 선택해 주세요. 자동으로 해당 데이터 소스로 이동하게 하려면 관리자가 ‘검색 설정’에서 연결 규칙을 추가해야 합니다.',
  'pages.telemetry.log.link.failed.title':
    '연결 규칙으로 이번 이동을 해석하지 못했습니다. 가져온 조건은 유지했습니다',

  // 검색할 수 없는 경우
  'pages.telemetry.log.block.noDatasource.title':
    '검색할 수 있는 로그 데이터 소스가 없습니다',
  'pages.telemetry.log.block.noDatasource.hint':
    '활성화된 로그 데이터 소스가 아직 없거나, 내 역할이 어느 데이터 소스에도 접근 범위가 없습니다. 관리자에게 데이터 소스 연동 또는 역할 접근 범위 설정을 요청해 주세요.',
  'pages.telemetry.log.block.toDatasource': '데이터 소스 연동하러 가기',
  'pages.telemetry.log.block.toScope': '접근 범위 설정하러 가기',
  'pages.telemetry.log.block.datasourceMissing.title':
    '링크의 데이터 소스를 사용할 수 없습니다',
  'pages.telemetry.log.block.datasourceMissing.hint':
    '삭제 또는 비활성되었거나, 이 데이터 소스에 접근 범위가 없습니다. 위에서 데이터 소스를 다시 선택해 주세요.',
  'pages.telemetry.log.block.rangeTooLarge.title':
    '시간 범위가 데이터 소스 한도를 초과했습니다',
  'pages.telemetry.log.block.rangeTooLarge.hint':
    '이 데이터 소스에서 한 번의 쿼리에 지정할 수 있는 시간 범위는 {limit}까지입니다. 시간 범위를 좁히거나 관리자에게 데이터 소스의 ‘최대 시간 범위(시간)’ 조정을 요청해 주세요.',

  // 쿼리 실패
  'pages.telemetry.log.error.unavailable.title':
    '로그·트레이스 서비스를 사용할 수 없습니다',
  'pages.telemetry.log.error.unavailable.hint':
    '잠시 후 다시 시도해 주세요. 계속되면 관리자에게 로그·트레이스 서비스 실행 여부 확인을 요청해 주세요.',
  'pages.telemetry.log.error.scope.title':
    '검색할 수 있는 데이터 범위가 없습니다',
  'pages.telemetry.log.error.scope.hint':
    '내 역할은 이 데이터 소스에 접근 범위가 없습니다. 관리자에게 ‘접근 범위’에서 역할 규칙 설정을 요청해 주세요.',
  'pages.telemetry.log.error.scopeComplex.title':
    '데이터 범위가 너무 복잡합니다',
  'pages.telemetry.log.error.scopeComplex.hint':
    '접근 범위 규칙이 너무 많아 이 데이터 소스에서 한 번에 실행할 수 없습니다. 관리자에게 접근 범위 규칙 병합을 요청해 주세요.',
  'pages.telemetry.log.error.forbidden.title':
    '이 작업을 실행할 권한이 없습니다',
  'pages.telemetry.log.error.forbidden.hint':
    '네이티브 쿼리, 내보내기, 원문 표시에는 각각 별도의 권한이 필요합니다. 관리자에게 부여를 요청해 주세요.',
  'pages.telemetry.log.error.invalid.title': '쿼리 조건이 올바르지 않습니다',
  'pages.telemetry.log.error.invalid.hint':
    '아래 설명에 따라 수정한 뒤 다시 검색해 주세요.',
  'pages.telemetry.log.error.range.title':
    '시간 범위가 데이터 소스 한도를 초과했습니다',
  'pages.telemetry.log.error.range.hint':
    '시간 범위를 좁히거나 관리자에게 데이터 소스의 ‘최대 시간 범위(시간)’ 조정을 요청해 주세요.',
  'pages.telemetry.log.error.timeout.title': '쿼리 시간이 초과되었습니다',
  'pages.telemetry.log.error.timeout.hint':
    '시간 범위를 좁히거나 필터를 추가한 뒤 다시 시도해 주세요.',
  'pages.telemetry.log.error.busy.title':
    '동시에 실행되는 쿼리가 너무 많습니다',
  'pages.telemetry.log.error.busy.hint':
    '사용자별·데이터 소스별 동시 실행 한도가 있습니다. 잠시 후 다시 시도해 주세요.',
  'pages.telemetry.log.error.unreachable.title':
    '데이터 소스에 접근할 수 없습니다',
  'pages.telemetry.log.error.unreachable.hint':
    '로그 백엔드가 응답하지 않았거나 오류를 반환했습니다. 잠시 후 다시 시도해 주세요. 계속되면 관리자에게 ‘데이터 소스’에서 연결 테스트를 요청해 주세요.',
  'pages.telemetry.log.error.datasource.title':
    '데이터 소스를 사용할 수 없습니다',
  'pages.telemetry.log.error.datasource.hint':
    '이 데이터 소스는 비활성되거나 삭제되었습니다. 데이터 소스를 다시 선택해 주세요.',
  'pages.telemetry.log.error.network.title': '네트워크 오류',
  'pages.telemetry.log.error.network.hint':
    '서버에서 응답이 없습니다. 네트워크를 확인한 뒤 다시 시도해 주세요.',
  'pages.telemetry.log.error.unknown.title': '쿼리에 실패했습니다',
  'pages.telemetry.log.error.unknown.hint':
    '잠시 후 다시 시도해 주세요. 계속되면 관리자에게 문의해 주세요.',
  'pages.telemetry.log.error.audit.title':
    '쿼리 감사를 일시적으로 기록할 수 없습니다',
  'pages.telemetry.log.error.audit.hint':
    '내보내기와 원문 표시 쿼리는 먼저 감사에 기록되어야 실행됩니다. 이번에는 기록에 실패하여 쿼리가 실행되지 않았습니다. 잠시 후 다시 시도해 주세요. 계속되면 관리자에게 데이터베이스 확인을 요청해 주세요.',
  'pages.telemetry.log.export.retrying':
    '{n} 페이지 요청이 실패하여 재시도 중입니다({attempt}/{max})',
};
