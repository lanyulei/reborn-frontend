import monitorAlert from './monitorAlert';
import monitorNoise from './monitorNoise';
import monitorOps from './monitorOps';
import monitorRuleExt from './monitorRuleExt';
import monitorRuleTools from './monitorRuleTools';

/** 모니터링: 메뉴 / 요소 권한 / 열거형 / 경보 이벤트 / 경보 규칙 / 음소거 규칙 / 경보 구독 / 데이터 소스 / 즉시 쿼리 */
export default {
  // 메뉴 / 요소 권한
  'menu.monitor': '모니터링',
  'menu.monitor.notice': '알림 정책',
  'menu.monitor.metric': '메트릭 데이터',
  'menu.monitor.insight': '운영 분석',
  'menu.monitor.alert': '경보 이벤트',
  'menu.monitor.alert-detail': '경보 상세',
  'menu.monitor.rule': '경보 규칙',
  'menu.monitor.mute': '노이즈 감소 규칙',
  'menu.monitor.subscription': '경보 구독',
  'menu.monitor.datasource': '데이터 소스 관리',
  'menu.monitor.explore': '즉시 쿼리',
  'permission.monitor.rule.create': '경보 규칙 생성',
  'permission.monitor.rule.edit': '경보 규칙 편집 / 복제 / 이동 / 롤백',
  'permission.monitor.rule.delete': '경보 규칙 삭제',
  'permission.monitor.rule.toggle': '경보 규칙 활성화 / 비활성화',
  'permission.monitor.rule.import': '경보 규칙 가져오기',
  'permission.monitor.rule.export': '경보 규칙 내보내기',
  'permission.monitor.rule.group': '규칙 그룹 관리',
  'permission.monitor.rule.scope': '그룹 권한 부여',
  'permission.monitor.mute.create': '음소거 규칙 생성',
  'permission.monitor.mute.edit': '음소거 규칙 편집',
  'permission.monitor.mute.delete': '음소거 규칙 삭제',
  'permission.monitor.subscription.create': '경보 구독 생성',
  'permission.monitor.subscription.edit': '경보 구독 편집 / 활성화·비활성화',
  'permission.monitor.subscription.delete': '경보 구독 삭제',
  'permission.monitor.datasource.create': '데이터 소스 생성',
  'permission.monitor.datasource.edit': '데이터 소스 편집',
  'permission.monitor.datasource.delete': '데이터 소스 삭제',
  'permission.monitor.datasource.test': '데이터 소스 연결 테스트',

  // 열거형
  'enum.monitor.evalStatus.0': '미평가',
  'enum.monitor.evalStatus.1': '정상',
  'enum.monitor.evalStatus.2': '경보 중',
  'enum.monitor.evalStatus.3': '데이터 없음',
  'enum.monitor.evalStatus.4': '쿼리 오류',
  'enum.monitor.evalStatus.5': '유효 시간 외',
  'enum.monitor.alertStatus.1': '경보 중',
  'enum.monitor.alertStatus.2': '복구됨',
  'enum.monitor.alertStatus.3': '종료됨',
  'enum.monitor.health.0': '알 수 없음',
  'enum.monitor.health.1': '정상',
  'enum.monitor.health.2': '비정상',
  'enum.monitor.authType.1': '없음',
  'enum.monitor.authType.2': 'Basic',
  'enum.monitor.authType.3': 'Bearer',
  'enum.monitor.datasourceScope.1': '지정 데이터 소스',
  'enum.monitor.datasourceScope.2': '전체 데이터 소스',
  'enum.monitor.scopeLevel.0': '권한 없음',
  'enum.monitor.scopeLevel.1': '읽기 전용',
  'enum.monitor.scopeLevel.2': '관리 가능',
  'enum.monitor.muteMode.1': '알림만 음소거',
  'enum.monitor.muteMode.2': '이벤트 음소거',
  'enum.monitor.muteTimeType.1': '1회',
  'enum.monitor.muteTimeType.2': '주기',
  'enum.monitor.muteState.pending': '시작 전',
  'enum.monitor.muteState.active': '적용 중',
  'enum.monitor.muteState.expired': '종료됨',
  'enum.monitor.muteState.disabled': '비활성화됨',
  'enum.monitor.notifyKind.1': '발생',
  'enum.monitor.notifyKind.2': '반복',
  'enum.monitor.notifyKind.3': '복구',
  'enum.monitor.evalStep.pending': '지속 시간 대기 중',
  'enum.monitor.evalStep.fired': '이번 발생',
  'enum.monitor.evalStep.firing': '경보 지속 중',
  'enum.monitor.evalStep.muted_event': '음소거됨(이벤트 없음)',
  'enum.monitor.evalStep.muted_notify': '음소거됨(알림 안 함)',
  'enum.monitor.evalStep.inhibited': '더 높은 심각도로 억제됨',
  'enum.monitor.evalStep.recovering': '복구 확인 중',
  'enum.monitor.evalStep.resolved': '이번 복구',
  'enum.monitor.versionAction.create': '생성',
  'enum.monitor.versionAction.update': '편집',
  'enum.monitor.versionAction.enable': '활성화',
  'enum.monitor.versionAction.disable': '비활성화',
  'enum.monitor.versionAction.move': '그룹 이동',
  'enum.monitor.versionAction.rollback': '롤백',
  'enum.monitor.versionAction.import': '가져오기',
  'enum.monitor.versionAction.delete': '삭제',
  'enum.monitor.versionAction.batch': '일괄 작업',
  'enum.monitor.batchAction.enable': '일괄 활성화',
  'enum.monitor.batchAction.disable': '일괄 비활성화',
  'enum.monitor.batchAction.move': '그룹으로 이동',
  'enum.monitor.batchAction.set_severity': '심각도 변경',
  'enum.monitor.batchAction.set_timing': '시간 파라미터 변경',
  'enum.monitor.batchAction.add_labels': '추가 레이블 추가',
  'enum.monitor.batchAction.remove_labels': '추가 레이블 제거',
  'enum.monitor.batchAction.set_notify': '알림 설정',
  'enum.monitor.batchAction.delete': '일괄 삭제',
  'enum.monitor.importStatus.new': '생성 가능',
  'enum.monitor.importStatus.conflict': '이름 중복',
  'enum.monitor.importStatus.invalid': '변환 불가',
  'enum.monitor.importStatus.skipped': '건너뜀',
  'enum.monitor.importConflict.skip': '건너뛰기',
  'enum.monitor.importConflict.overwrite': '기존 규칙 덮어쓰기',
  'enum.monitor.importConflict.rename': '이름 변경 후 생성',
  'enum.monitor.importResult.created': '생성됨',
  'enum.monitor.importResult.updated': '덮어쓰기됨',
  'enum.monitor.importResult.skipped': '건너뜀',
  'enum.monitor.importResult.failed': '실패',

  // 공통
  'pages.monitor.needManage': '소속 그룹에 대한 관리 가능 권한이 필요합니다',
  'pages.monitor.ref.missing':
    '삭제되었거나 사용할 수 없어 더 이상 적용되지 않습니다',
  'pages.monitor.ref.missingOption': '{name}(삭제됨)',
  'pages.monitor.retry': '재시도',
  'pages.monitor.action.enable': '활성화',
  'pages.monitor.action.disable': '비활성화',
  'pages.monitor.upstream.raw': '데이터 소스 응답: {detail}',
  'pages.monitor.upstream.query': '쿼리 {n}',
  'pages.monitor.upstream.http': '{text}(HTTP {status})',
  'pages.monitor.upstream.incomplete':
    '결과가 불완전합니다. 반환되지 않은 시리즈는 기존 상태를 유지합니다',
  'pages.monitor.upstream.busy':
    '데이터 소스 쿼리 동시 실행 한도가 가득 차 이번 요청은 제한 시간 내에 시작되지 못했습니다',
  'pages.monitor.upstream.disabled': '데이터 소스가 비활성화되었습니다',
  'pages.monitor.upstream.credential':
    '데이터 소스 자격 증명을 사용할 수 없습니다: 마스터 키가 없거나 일치하지 않습니다',
  'pages.monitor.upstream.configInvalid':
    '데이터 소스 설정이 올바르지 않습니다',
  'pages.monitor.upstream.noQueries': '규칙에 사용 가능한 쿼리가 없습니다',
  'pages.monitor.upstream.invalidSeverity':
    '{n}번째 쿼리의 심각도가 올바르지 않습니다',
  'pages.monitor.upstream.notVector':
    '쿼리는 인스턴트 벡터를 반환해야 하지만 {type}을(를) 반환했습니다',
  'pages.monitor.upstream.type.bad_data':
    '쿼리 식 또는 파라미터가 올바르지 않습니다',
  'pages.monitor.upstream.type.timeout': '요청이 시간 초과되었습니다',
  'pages.monitor.upstream.type.canceled': '요청이 취소되었습니다',
  'pages.monitor.upstream.type.network':
    '네트워크 오류로 데이터 소스에 연결할 수 없습니다',
  'pages.monitor.upstream.type.blocked': '허용되지 않는 데이터 소스 주소입니다',
  'pages.monitor.upstream.type.redirect':
    '데이터 소스가 리다이렉트를 반환했습니다(리다이렉트를 따르지 않습니다)',
  'pages.monitor.upstream.type.body_too_large':
    '데이터 소스 응답이 너무 큽니다',
  'pages.monitor.upstream.type.bad_response':
    '데이터 소스 응답이 유효한 Prometheus API 형식이 아닙니다',
  'pages.monitor.upstream.type.http': '데이터 소스가 오류 상태를 반환했습니다',
  'pages.monitor.labelFilter.invalid':
    '각 항목은 name=value 형식이어야 하며, 레이블 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함해야 합니다',
  'pages.monitor.targets.failed':
    '온콜 일정과 부서 후보를 불러오지 못했습니다(권한이 없을 수 있음). 선택한 항목은 유지됩니다. 잠시 후 다시 시도하거나 관리자에게 문의하세요',
  'pages.monitor.listSeparator': ', ',
  'pages.monitor.editor.remove': '제거',
  'pages.monitor.common.name': '이름',
  'pages.monitor.common.description': '설명',
  'pages.monitor.common.group': '규칙 그룹',
  'pages.monitor.common.group.placeholder': '규칙 그룹을 선택하세요',
  'pages.monitor.common.datasource': '데이터 소스',
  'pages.monitor.common.datasources': '데이터 소스',
  'pages.monitor.common.rules': '대상 규칙',
  'pages.monitor.common.severities': '심각도',
  'pages.monitor.common.matchers': '레이블 매칭',
  'pages.monitor.common.users': '대상 사용자',
  'pages.monitor.common.users.placeholder': '사용자를 검색하여 선택',
  'pages.monitor.common.schedules': '온콜 일정',
  'pages.monitor.common.schedules.placeholder': '온콜 일정 선택',
  'pages.monitor.common.schedules.tooltip':
    '알림 발송 시 각 일정의 현재 당직자에게 전송합니다',
  'pages.monitor.common.unlimited': '제한 없음',
  'pages.monitor.common.unlimitedIfEmpty': '비워 두면 제한 없음',
  'pages.monitor.common.creator': '생성자',
  'pages.monitor.common.yes': '예',
  'pages.monitor.common.no': '아니요',
  'pages.monitor.unit.second': '초',
  'pages.monitor.unit.minute': '분',
  'pages.monitor.unit.seconds': '{n}초',
  'pages.monitor.unit.minutes': '{n}분',
  'pages.monitor.duration.day': '{n}일',
  'pages.monitor.duration.hour': '{n}시간',
  'pages.monitor.duration.minute': '{n}분',
  'pages.monitor.duration.second': '{n}초',
  'pages.monitor.weekday.1': '월요일',
  'pages.monitor.weekday.2': '화요일',
  'pages.monitor.weekday.3': '수요일',
  'pages.monitor.weekday.4': '목요일',
  'pages.monitor.weekday.5': '금요일',
  'pages.monitor.weekday.6': '토요일',
  'pages.monitor.weekday.7': '일요일',
  'pages.monitor.window.timezone': '시간대',
  'pages.monitor.window.timezone.hint': 'IANA 시간대 이름. 비워 두면 UTC',
  'pages.monitor.window.add': '시간대 추가',
  'pages.monitor.window.hint':
    '종료가 시작보다 이르면 다음 날로 이어지고, 종료와 시작이 같으면 하루 종일입니다',
  'pages.monitor.window.invalid':
    '각 시간대마다 요일을 1개 이상 선택하고 시작·종료 시각을 입력하세요',
  'pages.monitor.matcher.label': '레이블 이름',
  'pages.monitor.matcher.value': '값',
  'pages.monitor.matcher.regex': '정규식(전체 레이블 값 매칭)',
  'pages.monitor.matcher.values': '입력 후 Enter. 여러 개 입력 가능',
  'pages.monitor.matcher.add': '매칭 조건 추가',
  'pages.monitor.matcher.tooltip':
    '각 행은 AND 관계입니다. 시리즈 레이블과 규칙의 추가 레이블을 매칭할 수 있으며, 이벤트에 없는 레이블은 빈 값으로 비교합니다',
  'pages.monitor.matcher.invalid':
    '매칭 조건이 불완전합니다: 레이블 이름(영문자 또는 밑줄로 시작, 영숫자·밑줄만 포함)과 값을 확인하세요',
  'pages.monitor.matcher.op.eq': '== 같음',
  'pages.monitor.matcher.op.ne': '!= 같지 않음',
  'pages.monitor.matcher.op.re': '=~ 정규식 매칭',
  'pages.monitor.matcher.op.nre': '!~ 정규식 불일치',
  'pages.monitor.matcher.op.in': 'in 포함',
  'pages.monitor.matcher.op.nin': 'not in 미포함',
  'pages.monitor.preview.action': '매칭 미리보기',
  'pages.monitor.preview.title': '매칭 대상',
  'pages.monitor.chart.title': '쿼리 결과 추이',
  'pages.monitor.chart.empty': '그릴 데이터 포인트가 없습니다',
  'pages.monitor.query.run': '쿼리 실행',
  'pages.monitor.query.failed': '쿼리 실패',
  'pages.monitor.query.truncated':
    '결과가 시리즈 또는 포인트 수 한도를 초과해 잘렸습니다. 쿼리 범위를 좁히세요',
  'pages.monitor.query.summary': '시리즈 {count}건, 소요 {ms}ms',
  'pages.monitor.query.chartLimit': '차트에는 처음 {max}건만 그립니다',
  'pages.monitor.query.column.series': '시리즈',
  'pages.monitor.query.column.value': '값',
  'pages.monitor.query.column.latest': '최신값',
  'pages.monitor.query.column.time': '샘플 시각',
  'pages.monitor.query.time.now': '현재 시각',
  'pages.monitor.query.step': '스텝',
  'pages.monitor.query.step.auto': '자동',
  'pages.monitor.query.range.300': '최근 5분',
  'pages.monitor.query.range.900': '최근 15분',
  'pages.monitor.query.range.3600': '최근 1시간',
  'pages.monitor.query.range.10800': '최근 3시간',
  'pages.monitor.query.range.21600': '최근 6시간',
  'pages.monitor.query.range.43200': '최근 12시간',
  'pages.monitor.query.range.86400': '최근 1일',
  'pages.monitor.query.range.172800': '최근 2일',
  'pages.monitor.query.range.604800': '최근 7일',
  'pages.monitor.query.range.custom': '사용자 지정 범위',

  // 오류 코드(백엔드 MONITOR_* reason → 메시지. 구체 원인은 withDetail로 연결)
  'pages.monitor.error.withDetail': '{text}: {detail}',
  'pages.monitor.error.MONITOR_FORBIDDEN':
    '데이터 범위를 벗어났거나 소속 그룹에 대한 관리 가능 권한이 필요합니다',
  'pages.monitor.error.MONITOR_VERSION_CONFLICT':
    '데이터가 다른 사람에 의해 수정되었습니다. 새로 고친 후 다시 시도하세요',
  'pages.monitor.error.MONITOR_TIME_RANGE_INVALID':
    '시간 범위가 올바르지 않거나 한도를 초과했습니다',
  'pages.monitor.error.MONITOR_SECRET_UNAVAILABLE':
    '서버에 암호화 마스터 키가 설정되어 있지 않아 데이터 소스 자격 증명을 저장하거나 사용할 수 없습니다. 관리자에게 문의하세요',
  'pages.monitor.error.MONITOR_DATASOURCE_NOT_FOUND':
    '데이터 소스가 존재하지 않거나 삭제되었습니다',
  'pages.monitor.error.MONITOR_DATASOURCE_NAME_EXISTS':
    '데이터 소스 이름이 이미 사용 중입니다',
  'pages.monitor.error.MONITOR_DATASOURCE_INVALID':
    '데이터 소스 설정이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_DATASOURCE_IN_USE':
    '데이터 소스가 경보 규칙 또는 기록 규칙에서 지정되어 사용 중이라 삭제할 수 없습니다',
  'pages.monitor.error.MONITOR_DATASOURCE_DISABLED':
    '데이터 소스가 비활성화되어 쿼리할 수 없습니다',
  'pages.monitor.error.MONITOR_DATASOURCE_UNREACHABLE':
    '데이터 소스에 연결할 수 없거나 예상과 다른 응답을 반환했습니다',
  'pages.monitor.error.MONITOR_QUERY_INVALID': '쿼리가 올바르지 않습니다',
  'pages.monitor.error.MONITOR_QUERY_BUSY':
    '쿼리 동시 실행 수가 한도에 도달했습니다. 잠시 후 다시 시도하세요',
  'pages.monitor.error.MONITOR_DATASOURCE_SECRET_REQUIRED':
    '저장된 자격 증명이나 요청 헤더 값을 그대로 사용할 수 없습니다. 다시 입력한 후 시도하세요(주소의 프로토콜·호스트·포트가 변경된 후, 테스트 권한만 있는 경우에도 다시 입력해야 함)',
  'pages.monitor.error.MONITOR_DATASOURCE_ADDRESS_BLOCKED':
    '데이터 소스 주소가 허용되지 않는 주소(링크 로컬, 클라우드 메타데이터 등)를 가리킵니다',
  'pages.monitor.error.MONITOR_GROUP_NOT_FOUND':
    '규칙 그룹이 존재하지 않거나 삭제되었습니다',
  'pages.monitor.error.MONITOR_GROUP_NAME_EXISTS':
    '같은 상위 그룹 아래에 같은 이름의 그룹이 이미 있습니다',
  'pages.monitor.error.MONITOR_GROUP_IN_USE':
    '그룹 아래에 하위 그룹 또는 규칙이 남아 있어 삭제할 수 없습니다',
  'pages.monitor.error.MONITOR_GROUP_IN_USE.refs':
    '그룹이 음소거 규칙 {mutes}건과 구독 {subscriptions}건에서 참조되고 있어 삭제할 수 없습니다. 먼저 조정하거나 삭제하세요',
  'pages.monitor.error.MONITOR_GROUP_INVALID':
    '그룹 파라미터가 올바르지 않습니다',
  'pages.monitor.error.MONITOR_ROLE_SCOPE_INVALID':
    '역할 권한 설정이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_RULE_NOT_FOUND':
    '경보 규칙이 존재하지 않거나 삭제되었습니다',
  'pages.monitor.error.MONITOR_RULE_NAME_EXISTS':
    '이 그룹 안에 같은 이름의 규칙이 이미 있습니다',
  'pages.monitor.error.MONITOR_RULE_INVALID': '규칙 설정이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_RULE_VERSION_NOT_FOUND':
    '해당 이력 버전이 존재하지 않습니다',
  'pages.monitor.error.MONITOR_RULE_BATCH_INVALID':
    '일괄 작업 파라미터가 올바르지 않습니다',
  'pages.monitor.error.MONITOR_RULE_IMPORT_INVALID':
    '가져오기 내용을 해석할 수 없습니다',
  'pages.monitor.error.MONITOR_ALERT_NOT_FOUND':
    '경보 이벤트가 존재하지 않거나 조회 권한이 없습니다',
  'pages.monitor.error.MONITOR_MUTE_NOT_FOUND':
    '음소거 규칙이 존재하지 않거나 삭제되었습니다',
  'pages.monitor.error.MONITOR_MUTE_INVALID': '음소거 규칙이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_SUBSCRIPTION_NOT_FOUND':
    '구독이 존재하지 않거나 삭제되었습니다',
  'pages.monitor.error.MONITOR_SUBSCRIPTION_INVALID':
    '구독이 올바르지 않습니다',

  // 경보 이벤트
  'pages.monitor.alert.tab.active': '활성 경보',
  'pages.monitor.alert.tab.history': '지난 경보',
  'pages.monitor.alert.search.placeholder': '규칙 이름',
  'pages.monitor.alert.search.labels.tooltip':
    '이벤트 레이블로 정확히 필터링합니다. 각 항목은 name=value 형식, 최대 5개, 항목 간 AND',
  'pages.monitor.alert.search.muted': '음소거 상태',
  'pages.monitor.alert.search.mine': '내 담당',
  'pages.monitor.alert.search.mine.only':
    '나에게 알림이 온 것 또는 내가 확인한 것만 보기',
  'pages.monitor.alert.search.mine.tooltip':
    '내가 규칙의 알림 대상, 구독 수신자, 에스컬레이션 대상, 확인자 중 하나인 경우',
  'pages.monitor.alert.search.fireTime': '최초 발생 시각',
  'pages.monitor.alert.column.severity': '심각도',
  'pages.monitor.alert.column.rule': '규칙',
  'pages.monitor.alert.column.labels': '레이블',
  'pages.monitor.alert.column.value': '발생값',
  'pages.monitor.alert.column.firstFireTime': '최초 발생',
  'pages.monitor.alert.column.resolveTime': '복구 / 종료 시각',
  'pages.monitor.alert.column.duration': '지속 시간',
  'pages.monitor.alert.column.notifyCount': '알림 횟수',
  'pages.monitor.alert.action.detail': '상세',
  'pages.monitor.alert.action.mute': '음소거',
  'pages.monitor.alert.action.subscribe': '같은 종류 경보 구독',
  'pages.monitor.alert.muted': '음소거됨',
  'pages.monitor.alert.notMuted': '음소거 안 됨',
  'pages.monitor.alert.labels.compact': '간단히',
  'pages.monitor.alert.labels.full': '모든 레이블',
  'pages.monitor.alert.refresh.0': '자동 새로 고침 안 함',
  'pages.monitor.alert.refresh.10': '10초마다 새로 고침',
  'pages.monitor.alert.refresh.30': '30초마다 새로 고침',
  'pages.monitor.alert.refresh.60': '1분마다 새로 고침',
  'pages.monitor.alert.agg.title': '집계',
  'pages.monitor.alert.agg.by.none': '집계 안 함',
  'pages.monitor.alert.agg.by.rule': '규칙별',
  'pages.monitor.alert.agg.by.severity': '심각도별',
  'pages.monitor.alert.agg.by.group': '그룹별',
  'pages.monitor.alert.agg.by.label': '레이블별',
  'pages.monitor.alert.agg.summary':
    '활성 경보 {total}건을 {count}개로 집계했습니다(카드를 클릭해 필터링)',
  'pages.monitor.alert.agg.emptyFiltered':
    '필터 조건에 맞는 활성 경보가 없습니다',
  'pages.monitor.alert.agg.error': '집계 뷰를 불러오지 못했습니다',
  'pages.monitor.alert.agg.noLabel': '({label} 레이블 없음)',
  'pages.monitor.alert.agg.filtered': "'{name}'(으)로 필터링 중",
  'pages.monitor.alert.agg.partial':
    "집계 카드는 키워드, '내 담당', 처리 상태, 규칙, 리소스로 필터링하지 않으므로 수량이 아래 목록보다 많을 수 있습니다",
  'pages.monitor.alert.agg.labelLimit':
    '레이블 필터는 최대 {max}개이며 모두 찼으므로 이 카드로는 필터링할 수 없습니다. 먼저 레이블 필터 하나를 제거하세요',
  'pages.monitor.alert.rule.filtered': "규칙 '{name}'의 경보를 보는 중",
  'pages.monitor.alert.fingerprint': '이벤트 핑거프린트',
  'pages.monitor.alert.fingerprint.filtered':
    '같은 객체의 지난 경보를 보는 중(핑거프린트 {fingerprint})',
  'pages.monitor.alert.sameObject': '같은 객체의 지난 경보 보기',
  'pages.monitor.alert.detail.title': '경보 상세',
  'pages.monitor.alert.backToList': '경보 이벤트로 돌아가기',
  'pages.monitor.alert.notFound':
    '경보 이벤트가 존재하지 않거나 조회 권한이 없습니다',
  'pages.monitor.alert.loadFailed': '경보 상세를 불러오지 못했습니다',
  'pages.monitor.alert.ruleDeleted': '규칙이 삭제되었습니다',
  'pages.monitor.alert.section.basic': '기본 정보',
  'pages.monitor.alert.section.expr': '트리거 식',
  'pages.monitor.alert.section.timeline': '알림 타임라인',
  'pages.monitor.alert.recoveryValue': '복구값',
  'pages.monitor.alert.lastFireTime': '최근 발생',
  'pages.monitor.alert.openExplore': '즉시 쿼리에서 열기',
  'pages.monitor.alert.notify.seq': '{n}번째 알림',
  'pages.monitor.alert.notify.source.rule': '출처: 규칙의 알림 대상',
  'pages.monitor.alert.notify.source.subscription': "출처: 구독 '{name}'",
  'pages.monitor.alert.notify.noRecipient': '수신자가 없습니다',
  'pages.monitor.alert.notify.delivery': '전달 상황 {n}',
  'pages.monitor.alert.notify.empty': '아직 발송된 알림이 없습니다',
  'pages.monitor.alert.notify.undelivered':
    '알림이 전달되지 않았습니다. 자동으로 재시도합니다',
  'pages.monitor.alert.mute.prefillName': '{name} 음소거',
  'pages.monitor.alert.subscribe.prefillName': '{name} 구독',

  // 경보 규칙: 그룹과 권한
  'pages.monitor.group.title': '규칙 그룹',
  'pages.monitor.group.contextTip':
    '그룹을 마우스 오른쪽 버튼으로 클릭하면 해당 그룹을 관리할 수 있습니다',
  'pages.monitor.group.all': '모든 규칙',
  'pages.monitor.group.empty':
    '접근 가능한 규칙 그룹이 없습니다. 관리자에게 권한 부여를 요청하세요',
  'pages.monitor.group.createRoot': '최상위 그룹 생성',
  'pages.monitor.group.createChild': '하위 그룹 생성',
  'pages.monitor.group.createChild.title': "'{name}' 아래에 그룹 생성",
  'pages.monitor.group.edit.title': '그룹 편집 - {name}',
  'pages.monitor.group.scope': '그룹 권한 부여',
  'pages.monitor.group.delete.title': "그룹 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.group.delete.description':
    '하위 그룹이나 규칙이 남아 있는 그룹은 삭제할 수 없습니다. 삭제하면 이 그룹에 부여된 역할 권한도 함께 소멸됩니다.',
  'pages.monitor.group.form.name': '그룹 이름',
  'pages.monitor.group.form.name.blank': '이름은 공백일 수 없습니다',
  'pages.monitor.group.form.sort': '정렬',
  'pages.monitor.group.form.sort.tooltip':
    '같은 계층의 그룹은 이 값의 오름차순으로 정렬됩니다(0-9999). 그룹의 상위 그룹은 변경할 수 없습니다',
  'pages.monitor.scope.title': '그룹 권한 부여 - {name}',
  'pages.monitor.scope.notice':
    '그룹에 권한을 부여하면 모든 하위 그룹이 포함됩니다. 읽기 전용은 규칙과 경보 조회, 경보 확인·이관·코멘트가 가능합니다. 관리 가능은 추가로 규칙, 음소거 규칙, 억제 규칙, 에스컬레이션 정책, 기록 규칙 관리와 경보 수동 종료, 티켓 전환이 가능합니다. 각 작업에는 해당 버튼 권한도 필요합니다.',
  'pages.monitor.scope.role.placeholder': '역할 선택',
  'pages.monitor.scope.roleDisabled': '{name}(비활성화됨)',
  'pages.monitor.scope.add': '역할 추가',
  'pages.monitor.scope.loadFailed':
    '권한을 불러오지 못해 편집할 수 없습니다. 다시 시도하세요',
  'pages.monitor.scope.inherited':
    '상위 그룹에서 상속된 권한입니다(원본 그룹에서 수정)',
  'pages.monitor.scope.column.role': '역할',
  'pages.monitor.scope.column.level': '수준',
  'pages.monitor.scope.column.from': '원본 그룹',

  // 경보 규칙: 목록
  'pages.monitor.rule.search.placeholder': '이름 / 설명 / PromQL',
  'pages.monitor.rule.search.labels.tooltip':
    '추가 레이블로 필터링합니다. 각 항목은 name=value 형식, 최대 5개, 항목 간 AND',
  'pages.monitor.rule.search.firing.yes': '경보 발생 중',
  'pages.monitor.rule.search.firing.no': '발생 안 함',
  'pages.monitor.rule.column.name': '규칙 이름',
  'pages.monitor.rule.column.expr': 'PromQL',
  'pages.monitor.rule.column.timing': '주기 / 지속',
  'pages.monitor.rule.column.timing.tooltip': '실행 주기 / 지속 시간',
  'pages.monitor.rule.column.firing': '활성 경보',
  'pages.monitor.rule.column.lastStatus': '최근 판정',
  'pages.monitor.rule.column.updatedBy': '최종 수정',
  'pages.monitor.rule.create.title': '규칙 생성',
  'pages.monitor.rule.edit.title': '규칙 편집 - {name}',
  'pages.monitor.rule.view.title': '규칙 보기 - {name}',
  'pages.monitor.rule.action.clone': '복제',
  'pages.monitor.rule.action.move': '이동',
  'pages.monitor.rule.action.versions': '변경 이력',
  'pages.monitor.rule.action.evalRecords': '평가 기록',
  'pages.monitor.rule.disable.title':
    "규칙 '{name}'을(를) 비활성화하시겠습니까?",
  'pages.monitor.rule.disable.description':
    '비활성화하면 규칙이 더는 평가되지 않으며 활성 경보도 복구 알림 없이 종료됩니다. 일시적으로 알림을 끊고 싶은 것이라면 음소거 규칙을 사용하세요.',
  'pages.monitor.rule.disable.firing':
    '이 규칙에는 현재 활성 경보 {count}건이 있습니다. 비활성화하면 이 경보들이 종료되며 복구 알림도 보내지 않습니다. 일시적으로 알림을 끊고 싶은 것이라면 음소거 규칙을 사용하세요.',
  'pages.monitor.rule.delete.title': "규칙 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.rule.delete.description':
    '삭제하면 활성 경보가 복구 알림 없이 함께 종료되며, 지난 경보는 유지됩니다.',
  'pages.monitor.rule.clone.title': '규칙 복제 - {name}',
  'pages.monitor.rule.clone.name': '새 규칙 이름',
  'pages.monitor.rule.clone.name.placeholder':
    "입력하지 않으면 '{name} - 사본'",
  'pages.monitor.rule.clone.done':
    '복제했습니다. 새 규칙은 기본적으로 비활성화됩니다',
  'pages.monitor.rule.noRepeat': '반복 없음',

  // 경보 규칙: 폼
  'pages.monitor.rule.section.basic': '기본 정보',
  'pages.monitor.rule.section.query': '데이터 소스와 쿼리',
  'pages.monitor.rule.section.effective': '적용 범위',
  'pages.monitor.rule.section.content': '이벤트 내용',
  'pages.monitor.rule.section.notify': '알림 설정',
  'pages.monitor.rule.form.labels': '추가 레이블',
  'pages.monitor.rule.form.labels.tooltip':
    '시리즈 레이블과 합쳐져 이벤트 레이블이 됩니다(같은 이름이면 이쪽이 우선). 음소거, 구독, 알림 라우팅에 사용할 수 있습니다. 예: team=infra',
  'pages.monitor.rule.form.labels.add': '레이블 추가',
  'pages.monitor.rule.form.labels.rule':
    '최대 20개. 레이블 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함하며, __ 로 시작하지 않고 중복되지 않아야 합니다. 값은 1-256자',
  'pages.monitor.rule.form.labels.refire':
    '추가 레이블을 변경하면 이벤트 레이블이 달라집니다. 이 규칙의 활성 경보는 먼저 복구된 뒤 새 레이블로 다시 발생합니다',
  'pages.monitor.rule.form.datasourceScope': '데이터 소스 범위',
  'pages.monitor.rule.form.datasourceScope.allHint':
    '현재 활성화된 {count}개 데이터 소스에서 실행 중입니다. 새로 추가된 데이터 소스는 자동으로 포함되고 비활성화·삭제된 것은 자동으로 빠집니다.',
  'pages.monitor.rule.form.datasourceScope.eachHint':
    '각 데이터 소스에서 독립적으로 평가하고 독립적으로 이벤트를 만듭니다',
  'pages.monitor.rule.form.queries': '쿼리와 심각도',
  'pages.monitor.rule.form.queries.tooltip':
    '임계값은 PromQL 안에 작성합니다. 결과가 있으면 이상이며 시리즈마다 경보 대상이 하나씩 생깁니다. 다단 임계값에서는 심각도마다 쿼리를 하나씩 둡니다',
  'pages.monitor.rule.form.queries.add': '쿼리 추가',
  'pages.monitor.rule.form.queries.rule':
    '쿼리는 1-4개. 각 식은 비워 둘 수 없으며 각 쿼리의 심각도는 서로 달라야 합니다',
  'pages.monitor.rule.form.expr.placeholder':
    '비교 조건을 포함한 PromQL(예: cpu_usage > 90)',
  'pages.monitor.rule.form.expr.valid': '문법이 올바릅니다',
  'pages.monitor.rule.form.validate': '검증',
  'pages.monitor.rule.form.preview': '데이터 미리보기',
  'pages.monitor.rule.form.levelInhibit': '심각도 억제',
  'pages.monitor.rule.form.levelInhibit.tooltip':
    '같은 시리즈가 여러 단에 동시에 걸리면 가장 높은 심각도의 경보만 남깁니다. 끄면 각 심각도가 각자 이벤트를 만듭니다',
  'pages.monitor.rule.form.levelInhibit.refire':
    '심각도 억제를 전환하면 이 규칙의 활성 경보가 먼저 복구된 뒤 다시 발생합니다',
  'pages.monitor.rule.form.evalInterval': '실행 주기',
  'pages.monitor.rule.form.evalInterval.tooltip':
    '얼마나 자주 쿼리할지. 15-3600초, 권장 60',
  'pages.monitor.rule.form.for': '지속 시간',
  'pages.monitor.rule.form.for.tooltip':
    '이상이 이 시간 동안 지속되어야 경보가 발생합니다. 0이면 즉시 발생',
  'pages.monitor.rule.form.recover': '복구 대기 시간',
  'pages.monitor.rule.form.recover.tooltip':
    '이상이 사라지고 이 시간이 지속되어야 복구로 판정합니다(채터링 방지). 0이면 즉시 복구',
  'pages.monitor.rule.form.nodataKeep': '시리즈 소실 후 유지',
  'pages.monitor.rule.form.nodataKeep.tooltip':
    '쿼리가 이 시리즈를 더는 반환하지 않은 뒤 경보를 유지하는 초 수. 수집 일시 중단으로 인한 오복구를 막습니다. 0이면 복구 대기 시간 기준으로 판정',
  'pages.monitor.rule.form.effective': '적용 시간',
  'pages.monitor.rule.form.effective.tooltip':
    '적용 시간 외에는 평가하지 않으며 기존 경보는 그대로 유지됩니다',
  'pages.monitor.rule.form.effective.always': '항상 적용',
  'pages.monitor.rule.form.annotations': '어노테이션',
  'pages.monitor.rule.form.annotations.tooltip':
    '알림과 함께 발송되는 설명 텍스트. summary, runbook_url 등이 자주 쓰입니다. 값에는 printf, humanize 등 템플릿 함수를 사용할 수 있습니다',
  'pages.monitor.rule.form.annotations.hint':
    "값은 템플릿을 지원합니다. 예: '{{ $labels.instance }}', '{{ $value }}'",
  'pages.monitor.rule.form.annotations.add': '어노테이션 추가',
  'pages.monitor.rule.form.annotations.rule':
    '최대 10개. 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함하며 중복되지 않아야 합니다. 값은 1-2048자',
  'pages.monitor.rule.form.recoveryExpr': '복구값 쿼리',
  'pages.monitor.rule.form.recoveryExpr.tooltip':
    "경보 복구 시 실행하는 PromQL(임계값 없음). 결과는 복구값으로 복구 알림에 기록됩니다. '{{ $labels.<레이블 이름> }}' 을(를) 사용할 수 있습니다",
  'pages.monitor.rule.form.notify.hint':
    "규칙은 알림 대상과 알림 횟수만 결정하며 채널과 내용은 '알림 관리'가 결정합니다. 모두 비워 두면 알림 라우팅과 구독에 맡깁니다.",
  'pages.monitor.rule.form.depts': '부서 책임자',
  'pages.monitor.rule.form.depts.tooltip': '선택한 부서의 책임자에게 알립니다',
  'pages.monitor.rule.form.depts.placeholder': '부서 선택',
  'pages.monitor.rule.form.notifyRecovery': '복구 시 알림',
  'pages.monitor.rule.form.repeatInterval': '반복 알림 간격',
  'pages.monitor.rule.form.repeatInterval.tooltip':
    '경보가 지속되는 동안 이 간격으로 다시 알립니다. 0이면 반복 없음, 그 외에는 5-10080분',
  'pages.monitor.rule.form.repeatInterval.rule':
    '0(반복 없음) 또는 5-10080 입력',
  'pages.monitor.rule.form.maxNotify': '최대 알림 횟수',
  'pages.monitor.rule.form.maxNotify.tooltip':
    '이벤트 하나당 알림 횟수 상한(첫 회 포함, 복구 알림 제외). 0이면 제한 없음',
  'pages.monitor.rule.form.groupKeyLabels': '집계 키 레이블',
  'pages.monitor.rule.form.groupKeyLabels.tooltip':
    '알림 집계에 사용하는 레이블 이름(예: 데이터센터, 서비스). 비워 두면 같은 규칙의 이벤트를 함께 묶습니다',
  'pages.monitor.rule.form.groupKeyLabels.placeholder':
    '레이블 이름 입력 후 Enter. 비워 두면 규칙 단위로 집계',
  'pages.monitor.rule.form.groupKeyLabels.rule':
    '레이블 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함해야 합니다',
  'pages.monitor.rule.form.summary': '변경 설명',
  'pages.monitor.rule.form.summary.tooltip':
    '선택 사항. 변경 이력에 기록됩니다',

  // 경보 규칙: 일괄 작업, 가져오기 / 내보내기
  'pages.monitor.rule.batch.action': '일괄 작업',
  'pages.monitor.rule.batch.clear': '선택 해제',
  'pages.monitor.rule.batch.limit':
    '한 번에 최대 {max}개의 규칙만 선택할 수 있고, 초과분은 선택되지 않습니다',
  'pages.monitor.rule.batch.affected':
    '선택한 {count}개 규칙에 이 작업을 실행합니다. 규칙별로 독립 실행되며 일부 실패는 나머지에 영향하지 않습니다',
  'pages.monitor.rule.batch.targetGroup': '대상 그룹',
  'pages.monitor.rule.batch.severity.hint':
    '쿼리가 1개인 규칙에만 적용됩니다. 다단 임계값 규칙은 실패합니다',
  'pages.monitor.rule.batch.timing.hint':
    '입력한 항목만 변경되며 비워 둔 항목은 유지됩니다',
  'pages.monitor.rule.batch.addLabels.hint':
    '같은 이름의 레이블은 덮어써지며, 병합 후에도 규칙당 최대 20개입니다',
  'pages.monitor.rule.batch.labelNames': '제거할 레이블 이름',
  'pages.monitor.rule.batch.labelNames.rule':
    '올바른 레이블 이름을 1개 이상 입력하세요',
  'pages.monitor.rule.batch.notify.hint':
    '체크한 항목만 변경됩니다. 알림 대상은 전체 교체입니다',
  'pages.monitor.rule.batch.notify.targets':
    "알림 대상(전체 교체, 모두 비워 두면 삭제. 규칙의 '리소스 책임자에게 알림'도 함께 꺼집니다)",
  'pages.monitor.rule.batch.nothing': '1개 이상 입력하거나 체크하세요',
  'pages.monitor.rule.batch.result': '성공 {succeeded}건, 실패 {failed}건',
  'pages.monitor.rule.batch.column.result': '결과',
  'pages.monitor.rule.batch.column.reason': '원인',
  'pages.monitor.rule.batch.ok': '성공',
  'pages.monitor.rule.batch.failed': '실패',
  'pages.monitor.rule.import.action': '가져오기',
  'pages.monitor.rule.import.title.input': '경보 규칙 가져오기',
  'pages.monitor.rule.import.title.preview': '가져오기 미리보기',
  'pages.monitor.rule.import.title.result': '가져오기 결과',
  'pages.monitor.rule.import.hint':
    'Prometheus / vmalert 경보 규칙 YAML과 이 시스템에서 내보낸 JSON을 지원합니다. 기록 규칙은 건너뜁니다.',
  'pages.monitor.rule.import.content': '규칙 내용',
  'pages.monitor.rule.import.upload': 'YAML / JSON 파일 선택',
  'pages.monitor.rule.import.tooLarge':
    '내용은 1 MiB를 초과할 수 없습니다. 파일을 나누세요',
  'pages.monitor.rule.import.group': '가져올 그룹',
  'pages.monitor.rule.import.defaultSeverity': '기본 심각도',
  'pages.monitor.rule.import.defaultSeverity.hint':
    '규칙에 인식 가능한 severity 레이블이 없을 때 사용합니다',
  'pages.monitor.rule.import.severityMap': '심각도 매핑',
  'pages.monitor.rule.import.severityMap.tooltip':
    'severity 레이블 값을 이 시스템의 심각도에 대응시킵니다(대소문자 구분 안 함). 나열되지 않은 값은 내장 매핑을 적용한 뒤 기본 심각도를 사용합니다',
  'pages.monitor.rule.import.severityMap.label': 'severity 레이블 값(예: P1)',
  'pages.monitor.rule.import.severityMap.add': '매핑 추가',
  'pages.monitor.rule.import.severityMap.rule':
    '레이블 값은 비워 둘 수 없고 중복될 수 없습니다(대소문자 구분 안 함)',
  'pages.monitor.rule.import.jsonHint':
    '이 시스템에서 내보낸 JSON으로 인식되었습니다: 파일 내용 그대로 가져오며 기본 심각도와 심각도 매핑은 적용되지 않습니다.',
  'pages.monitor.rule.import.notifyUsers': '알림 사용자',
  'pages.monitor.rule.import.notify.hint':
    '알림 대상은 비워 둬도 되며 가져온 뒤 일괄 설정할 수 있습니다',
  'pages.monitor.rule.import.notify.jsonHint':
    '비워 두면 파일의 알림 대상을 그대로 사용합니다. 입력하면 덮어씁니다',
  'pages.monitor.rule.import.preview': '미리보기',
  'pages.monitor.rule.import.back': '수정으로 돌아가기',
  'pages.monitor.rule.import.submit': '{count}건 가져오기',
  'pages.monitor.rule.import.close': '완료',
  'pages.monitor.rule.import.preview.summary':
    '{total}건 해석: 생성 가능 {newCount}, 이름 중복 {conflict}, 변환 불가 {invalid}, 건너뜀 {skipped}',
  'pages.monitor.rule.import.preview.limit':
    '아래 표에는 처음 {shown}건만 표시합니다. 파일이 크면 분할해 나누어 가져오세요',
  'pages.monitor.rule.import.column.sourceGroup': '원본 그룹',
  'pages.monitor.rule.import.column.status': '미리보기 결론',
  'pages.monitor.rule.import.column.problems': '문제와 힌트',
  'pages.monitor.rule.import.problem.error': '가져올 수 없음: {detail}',
  'pages.monitor.rule.import.onConflict': '이름 중복 처리',
  'pages.monitor.rule.import.enabled': '가져온 직후 활성화',
  'pages.monitor.rule.import.enabled.hint':
    '비활성 상태로 가져온 뒤 확인하고 일괄 활성화하는 것을 권장합니다',
  'pages.monitor.rule.import.result.summary':
    '생성 {created}건, 덮어쓰기 {updated}건, 건너뜀 {skipped}건, 실패 {failed}건',
  'pages.monitor.rule.export.action': '내보내기',
  'pages.monitor.rule.export.yaml': 'Prometheus YAML(외부 교환용)',
  'pages.monitor.rule.export.json': 'JSON(전체 내용, 다시 가져오기 가능)',
  'pages.monitor.rule.export.needScope':
    '먼저 규칙을 선택하거나 왼쪽에서 그룹을 선택하세요',
  'pages.monitor.rule.export.done': '{count}개 규칙을 내보냈습니다',

  // 경보 규칙: 변경 이력, 평가 기록
  'pages.monitor.rule.version.drawer': '변경 이력 - {name}',
  'pages.monitor.rule.version.column.version': '버전',
  'pages.monitor.rule.version.column.action': '작업',
  'pages.monitor.rule.version.column.operator': '작업자',
  'pages.monitor.rule.version.column.time': '작업 시각',
  'pages.monitor.rule.version.current': '현재',
  'pages.monitor.rule.version.compare': '선택한 두 버전 비교',
  'pages.monitor.rule.version.compare.title': '버전 비교: v{from} → v{to}',
  'pages.monitor.rule.version.title': '버전 v{version}',
  'pages.monitor.rule.version.field': '필드',
  'pages.monitor.rule.version.onlyChanged': '차이가 있는 필드만 보기',
  'pages.monitor.rule.version.same': '두 버전의 내용에 차이가 없습니다',
  'pages.monitor.rule.version.rollback': '롤백',
  'pages.monitor.rule.version.rollback.title':
    '버전 v{version}(으)로 롤백하시겠습니까?',
  'pages.monitor.rule.version.rollback.description':
    '규칙 내용이 해당 버전으로 돌아가 즉시 적용됩니다. 롤백 자체는 새 버전으로 기록되며 이력은 다시 쓰지 않습니다.',
  'pages.monitor.rule.version.rollback.done': '롤백했습니다',
  'pages.monitor.rule.eval.drawer': '평가 기록 - {name}',
  'pages.monitor.rule.eval.tasks': '각 데이터 소스의 현재 상태',
  'pages.monitor.rule.eval.records': '매 평가 라운드 기록(7일 보관)',
  'pages.monitor.rule.eval.nextTime': '다음 평가',
  'pages.monitor.rule.eval.column.time': '평가 시각',
  'pages.monitor.rule.eval.column.status': '평가 결과',
  'pages.monitor.rule.eval.column.series': '시리즈 수',
  'pages.monitor.rule.eval.column.anomalies': '이상',
  'pages.monitor.rule.eval.column.recovered': '복구',
  'pages.monitor.rule.eval.column.duration': '소요 시간',
  'pages.monitor.rule.eval.column.error': '오류 메시지',
  'pages.monitor.rule.eval.query': '쿼리',
  'pages.monitor.rule.eval.query.index': '{n}번째',
  'pages.monitor.rule.eval.query.note':
    "평가 기록에는 당시의 식이 저장되지 않습니다. 규칙이 수정되었다면 '변경 이력'에서 해당 버전을 확인하세요",
  'pages.monitor.rule.eval.truncated': '잘림',
  'pages.monitor.rule.eval.partial': '일부 결과',
  'pages.monitor.rule.eval.incomplete': '결과가 불완전합니다',
  'pages.monitor.rule.eval.incomplete.tooltip':
    '시리즈가 잘렸거나 데이터 소스가 일부 결과만 반환했습니다. 반환되지 않은 시리즈는 기존 상태를 유지하며 복구로 판정하지 않습니다',
  'pages.monitor.rule.eval.step': '판정 결과',
  'pages.monitor.rule.eval.viewAlert': '이벤트 보기',
  'pages.monitor.rule.eval.pointsTruncated':
    '이상 포인트가 50건을 초과해 나머지는 표시하지 않습니다',

  // 음소거 규칙
  'pages.monitor.mute.search.placeholder': '이름 / 사유',
  'pages.monitor.mute.create.title': '음소거 규칙 생성',
  'pages.monitor.mute.edit.title': '음소거 규칙 편집 - {name}',
  'pages.monitor.mute.created': '생성했습니다. 최대 5초 후 적용됩니다',
  'pages.monitor.mute.allGroups': '모든 그룹',
  'pages.monitor.mute.column.conditions': '매칭 조건',
  'pages.monitor.mute.column.time': '음소거 시간',
  'pages.monitor.mute.column.state': '현재 상태',
  'pages.monitor.mute.column.mutedCount': '음소거 중',
  'pages.monitor.mute.column.mutedCount.tooltip':
    '현재 이 규칙에 의해 알림이 음소거된 활성 경보 수',
  'pages.monitor.mute.time.open': '무기한',
  'pages.monitor.mute.delete.title':
    "음소거 규칙 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.mute.delete.description':
    '삭제하면 음소거되었던 경보의 알림이 다시 전달됩니다. 여전히 경보 중이라면 새 알림 1회로 처리됩니다.',
  'pages.monitor.mute.section.match':
    '매칭 조건(각 항목은 AND, 비워 두면 제한 없음)',
  'pages.monitor.mute.section.behaviour': '음소거 방식과 시간',
  'pages.monitor.mute.form.group': '적용 그룹',
  'pages.monitor.mute.form.group.tooltip':
    '이 그룹(하위 포함) 안의 규칙 경보만 음소거합니다. 모든 그룹에 적용하는 것은 특권 관리자만 설정할 수 있습니다',
  'pages.monitor.mute.form.group.placeholder': '적용할 규칙 그룹을 선택하세요',
  'pages.monitor.mute.form.group.all': '비워 두면 = 모든 그룹에 적용',
  'pages.monitor.mute.form.reason': '음소거 사유',
  'pages.monitor.mute.form.mode': '음소거 방식',
  'pages.monitor.mute.form.mode.1.hint':
    '이벤트는 평소처럼 생성되어 기록되고 알림만 보내지 않습니다. 변경, 유지보수에 적합합니다',
  'pages.monitor.mute.form.mode.2.hint':
    '걸리면 이벤트를 만들지 않고 나중에 조회할 기록도 남지 않습니다. 확인된 무시해도 되는 노이즈에만 사용하세요',
  'pages.monitor.mute.form.timeType': '시간 유형',
  'pages.monitor.mute.form.range': '음소거 기간',
  'pages.monitor.mute.form.periodic': '주기 시간대',
  'pages.monitor.mute.form.periodic.required':
    '시간대를 1개 이상 추가하고 각 시간대에 요일과 시작·종료 시각을 지정하세요',
  'pages.monitor.mute.form.validity': '유효 기간',
  'pages.monitor.mute.form.validity.tooltip':
    '선택 사항: 주기 음소거는 시작 시각부터 적용되어 종료 시각에 만료됩니다. 한쪽만 지정해도 됩니다',
  'pages.monitor.mute.quick.30': '30분',
  'pages.monitor.mute.quick.60': '1시간',
  'pages.monitor.mute.quick.120': '2시간',
  'pages.monitor.mute.quick.360': '6시간',
  'pages.monitor.mute.quick.1440': '1일',
  'pages.monitor.mute.quick.10080': '7일',
  'pages.monitor.mute.preview.summary':
    '현재 활성 경보 중 {total}건이 걸립니다(시간 범위는 고려하지 않음). 최근 {shown}건을 아래 표에 표시합니다',

  // 경보 구독
  'pages.monitor.subscription.tab.mine': '내 구독',
  'pages.monitor.subscription.tab.all': '모든 구독',
  'pages.monitor.subscription.notice':
    "내 담당은 아니지만 주목하고 싶은 경보를 구독합니다. 규칙의 알림 대상과는 서로 영향하지 않습니다. 수신 채널은 '알림 관리 → 구독 관리'에서 설정합니다.",
  'pages.monitor.subscription.search.placeholder': '구독 이름',
  'pages.monitor.subscription.create.title': '구독 생성',
  'pages.monitor.subscription.edit.title': '구독 편집 - {name}',
  'pages.monitor.subscription.column.owner': '소유자',
  'pages.monitor.subscription.column.filter': '필터 조건',
  'pages.monitor.subscription.column.receivers': '수신자',
  'pages.monitor.subscription.column.lastHitTime': '최근 적중',
  'pages.monitor.subscription.column.hitCount7d': '최근 7일 적중',
  'pages.monitor.subscription.neverHit': '적중 없음',
  'pages.monitor.subscription.outOfScope':
    '소유자가 이 그룹에 더는 접근할 수 없어 이 부분의 경보는 이 구독으로 보내지 않습니다',
  'pages.monitor.subscription.receiver.me': '나 자신',
  'pages.monitor.subscription.receiver.owner': '소유자 본인',
  'pages.monitor.subscription.event.firing': '발생',
  'pages.monitor.subscription.event.resolved': '복구',
  'pages.monitor.subscription.disable.title':
    "구독 '{name}'을(를) 비활성화하시겠습니까?",
  'pages.monitor.subscription.disable.description':
    '비활성화하면 수신자에게 구독 알림을 보내지 않습니다. 언제든 다시 활성화할 수 있습니다.',
  'pages.monitor.subscription.delete.title':
    "구독 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.subscription.delete.description':
    '삭제하면 수신자에게 구독 알림을 보내지 않습니다.',
  'pages.monitor.subscription.section.filter': '필터 조건(각 항목은 AND)',
  'pages.monitor.subscription.section.receiver': '수신자와 알림 동작',
  'pages.monitor.subscription.form.groups': '규칙 그룹',
  'pages.monitor.subscription.form.groups.tooltip':
    '자신이 접근할 수 있는 그룹만 선택할 수 있으며, 상위를 선택하면 모든 하위 그룹이 포함됩니다',
  'pages.monitor.subscription.form.events': '이벤트 유형',
  'pages.monitor.subscription.form.broad':
    '규칙, 데이터 소스, 레이블로 제한하지 않으면 선택한 그룹 안에서 이 심각도의 경보를 모두 받게 됩니다.',
  'pages.monitor.subscription.form.self': '나에게 알림',
  'pages.monitor.subscription.form.receiver.required':
    '수신자를 1개 이상 선택하세요: 나 자신, 대상 사용자, 온콜 일정 또는 알림 그룹',
  'pages.monitor.subscription.form.followRepeat': '반복 알림 따르기',
  'pages.monitor.subscription.form.followRepeat.tooltip':
    '기본값은 따르지 않음: 최초 발생과 복구 시 각 1회만 알립니다. 켜면 규칙이 반복 알림을 보낼 때마다 함께 알립니다',
  'pages.monitor.subscription.form.others.tooltip':
    "다른 사람, 온콜 일정, 그룹을 위한 구독을 만들려면 선택한 그룹에 대한 '관리 가능' 권한이 필요합니다",
  'pages.monitor.subscription.form.robotGroups': '알림 그룹',
  'pages.monitor.subscription.form.robotGroups.tooltip':
    "그룹 식별자는 $ 로 시작합니다(예: $group:ops). 최대 10개. '알림 관리'의 플러그인 채널에서만 의미가 있습니다. DingTalk / WeCom / Feishu 봇 채널은 그룹 식별자를 보지 않고 항상 채널에 연결된 그룹으로 보냅니다",
  'pages.monitor.subscription.form.robotGroups.rule':
    '그룹 식별자는 $ 로 시작하고 이어서 1-63자의 영숫자 또는 : _ . - 이(가) 와야 합니다',
  'pages.monitor.subscription.preview.summary':
    '현재 활성 경보와 최근 24시간 지난 경보 중 {total}건이 걸립니다. 최근 {shown}건을 아래 표에 표시합니다',

  // 데이터 소스
  'pages.monitor.datasource.search.placeholder': '이름 / 주소',
  'pages.monitor.datasource.create.title': '데이터 소스 생성',
  'pages.monitor.datasource.edit.title': '데이터 소스 편집 - {name}',
  'pages.monitor.datasource.default': '기본',
  'pages.monitor.datasource.defaultSuffix': '(기본)',
  'pages.monitor.datasource.disabledSuffix': '(비활성화됨)',
  'pages.monitor.datasource.column.name': '이름',
  'pages.monitor.datasource.column.url': '쿼리 주소',
  'pages.monitor.datasource.column.authType': '인증 방식',
  'pages.monitor.datasource.column.health': '헬스 상태',
  'pages.monitor.datasource.column.healthTime': '최근 헬스 체크',
  'pages.monitor.datasource.column.ruleCount': '참조 규칙',
  'pages.monitor.datasource.column.ruleCount.tooltip':
    "이 데이터 소스를 명시적으로 지정한 경보 규칙 수(범위가 '전체 데이터 소스'인 규칙 제외). 0보다 크거나 기록 규칙이 사용 중이면 삭제할 수 없습니다",
  'pages.monitor.datasource.url.hint':
    '기본 주소를 입력하세요. /api/v1/query 는 제외하고 경로 접두사는 포함할 수 있습니다',
  'pages.monitor.datasource.url.example.vmSingle': 'VictoriaMetrics 단일 노드',
  'pages.monitor.datasource.url.example.vmCluster':
    'VictoriaMetrics 클러스터(0은 테넌트 ID)',
  'pages.monitor.datasource.url.example.prometheus': 'Prometheus',
  'pages.monitor.datasource.url.rule':
    'http:// 또는 https:// 로 시작하고 공백 문자를 포함하지 않아야 합니다',
  'pages.monitor.datasource.form.timeout': '쿼리 제한 시간(밀리초)',
  'pages.monitor.datasource.form.username': '사용자 이름',
  'pages.monitor.datasource.form.password': '비밀번호',
  'pages.monitor.datasource.form.token': '토큰',
  'pages.monitor.datasource.form.secret.kept': '설정됨. 비워 두면 그대로 사용',
  'pages.monitor.datasource.form.secret.required': '자격 증명을 입력하세요',
  'pages.monitor.datasource.form.secret.addressChanged':
    '주소의 프로토콜·호스트·포트가 변경되어 자격 증명을 다시 입력해야 합니다',
  'pages.monitor.datasource.form.headers': '사용자 지정 요청 헤더',
  'pages.monitor.datasource.form.headers.tooltip':
    '최대 20개. Authorization, Cookie, Host, Content-Type 등의 헤더는 설정할 수 없습니다',
  'pages.monitor.datasource.form.headers.key': '헤더 이름',
  'pages.monitor.datasource.form.headers.value': '값',
  'pages.monitor.datasource.form.headers.kept': '설정됨. 비워 두면 그대로 사용',
  'pages.monitor.datasource.form.headers.addressChanged':
    "주소의 프로토콜·호스트·포트가 변경되어 '설정됨'으로 표시된 헤더 값을 다시 입력해야 합니다",
  'pages.monitor.datasource.form.headers.add': '헤더 추가',
  'pages.monitor.datasource.form.headers.rule':
    '헤더 이름은 올바르고(최대 64자) 중복되지 않아야 하며(대소문자 구분 안 함), 값은 최대 1024자입니다',
  'pages.monitor.datasource.form.headers.valueRequired':
    "각 헤더의 값을 입력하세요. 이름을 바꾼 헤더는 값을 다시 입력해야 하고, 이름을 바꾸지 않고 '설정됨'으로 표시된 것만 비워 두고 유지할 수 있습니다",
  'pages.monitor.datasource.form.headers.maskLiteral':
    '헤더 값은 ****** 일 수 없습니다(저장된 값을 그대로 쓴다는 의미)',
  'pages.monitor.datasource.form.remoteWriteUrl': 'Remote Write 주소',
  'pages.monitor.datasource.form.remoteWriteUrl.tooltip':
    '선택 사항. 기록 규칙이 이 주소로 메트릭을 다시 기록합니다. 클러스터 버전에서는 vminsert 의 쓰기 주소를 입력하며 쿼리 주소와 다릅니다',
  'pages.monitor.datasource.form.tlsSkipVerify': 'TLS 검증 건너뛰기',
  'pages.monitor.datasource.form.tlsSkipVerify.tooltip':
    '자체 서명 인증서를 쓰는 사내 데이터 소스용입니다',
  'pages.monitor.datasource.form.isDefault': '기본으로 설정',
  'pages.monitor.datasource.form.isDefault.tooltip':
    '새 규칙과 즉시 쿼리에서 기본 선택됩니다. 최대 1개이며 기본으로 설정하면 이전 기본 데이터 소스는 해제됩니다',
  'pages.monitor.datasource.form.enabled.tooltip':
    "비활성화하면 이 데이터 소스를 참조하는 규칙이 더는 평가되지 않습니다. 활성화하면 범위가 '전체 데이터 소스'인 규칙이 자동으로 적용됩니다",
  'pages.monitor.datasource.test': '연결 테스트',
  'pages.monitor.datasource.testing': '테스트 중…',
  'pages.monitor.datasource.test.ok': '연결 성공, 소요 {ms}ms',
  'pages.monitor.datasource.test.failed': '연결 실패({ms}ms)',
  'pages.monitor.datasource.delete.title':
    "데이터 소스 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.datasource.delete.description':
    "경보 규칙이 명시적으로 지정 중이거나 기록 규칙이 사용 중이면 삭제할 수 없습니다. 범위가 '전체 데이터 소스'인 규칙은 자동으로 빠지며 그 위의 활성 경보도 함께 종료됩니다.",
  'pages.monitor.datasource.delete.inUse.title':
    '데이터 소스가 사용 중이라 삭제할 수 없습니다',
  'pages.monitor.datasource.delete.inUse.hint':
    "'경보 규칙'에서 이 데이터 소스로 필터링하거나 '기록 규칙'에서 사용하는 규칙을 찾아 다른 데이터 소스로 바꾼 뒤 삭제하세요.",

  // 즉시 쿼리
  'pages.monitor.explore.datasource.placeholder': '데이터 소스 선택',
  'pages.monitor.explore.expr.placeholder': 'PromQL 입력(예: up == 0)',
  'pages.monitor.explore.mode.range': '범위 쿼리',
  'pages.monitor.explore.mode.instant': '인스턴트 쿼리',
  // ---------- 2·3차: 메뉴 / 요소 권한 / 열거형 / 오류 코드(각 페이지 문안은 monitor*.ts 분할 파일) ----------
  'menu.monitor.mute.silence': '음소거 규칙',
  'menu.monitor.mute.inhibit': '억제 규칙',
  'menu.monitor.escalation': '에스컬레이션 정책',
  'menu.monitor.record': '기록 규칙',
  'menu.monitor.stats': '경보 통계',
  'menu.monitor.engine': '엔진 상태',
  'permission.monitor.alert.ack': '경보 확인 / 이관',
  'permission.monitor.alert.comment': '경보 코멘트',
  'permission.monitor.alert.close': '경보 수동 종료',
  'permission.monitor.alert.ticket': '경보 티켓 전환',
  'permission.monitor.alert.view': '집계 뷰 저장',
  'permission.monitor.rule.simulate': '경보 규칙 시뮬레이션',
  'permission.monitor.mute.inhibit_create': '억제 규칙 생성',
  'permission.monitor.mute.inhibit_edit': '억제 규칙 편집',
  'permission.monitor.mute.inhibit_delete': '억제 규칙 삭제',
  'permission.monitor.escalation.create': '에스컬레이션 정책 생성',
  'permission.monitor.escalation.edit': '에스컬레이션 정책 편집',
  'permission.monitor.escalation.delete': '에스컬레이션 정책 삭제',
  'permission.monitor.record.create': '기록 규칙 생성',
  'permission.monitor.record.edit': '기록 규칙 편집 / 활성화·비활성화',
  'permission.monitor.record.delete': '기록 규칙 삭제',
  'enum.monitor.notifyKind.4': '에스컬레이션',
  'enum.monitor.handleState.1': '미확인',
  'enum.monitor.handleState.2': '확인됨',
  'enum.monitor.handleState.3': '음소거됨',
  'enum.monitor.handleState.4': '억제됨',
  'enum.monitor.escalationMode.1': '누적',
  'enum.monitor.escalationMode.2': '인계',
  'enum.monitor.escalationTrigger.1': '미확인 지속',
  'enum.monitor.escalationTrigger.2': '미복구 지속',
  'enum.monitor.evalStep.dropped': '조건으로 폐기됨(이벤트 없음)',
  'enum.monitor.evalStep.out_of_scope': '리소스 범위 외(이벤트 없음)',
  'enum.monitor.evalStep.inhibited_rule': '억제 규칙으로 억제됨(알림 안 함)',
  'enum.monitor.evalStep.inhibited_topology': '상위 리소스 경보 중(알림 안 함)',
  'enum.monitor.evalStep.muted_maintenance': '리소스 유지보수 중(알림 안 함)',
  'enum.monitor.batchAction.set_escalation': '에스컬레이션 정책 설정',
  'pages.monitor.error.MONITOR_NOT_IMPLEMENTED':
    '이 기능은 서버에서 아직 제공되지 않습니다',
  'pages.monitor.error.MONITOR_RULE_TEMPLATE_NOT_FOUND':
    '규칙 템플릿 팩이 존재하지 않습니다',
  'pages.monitor.error.MONITOR_SIMULATE_INVALID':
    '시뮬레이션 파라미터가 올바르지 않습니다',
  'pages.monitor.error.MONITOR_ALERT_NOT_FIRING':
    '이벤트가 이미 복구되었거나 종료되어 더는 확인, 이관, 종료할 수 없습니다',
  'pages.monitor.error.MONITOR_ALERT_ALREADY_ACKED':
    '이벤트가 다른 사람에 의해 이미 확인되었습니다. 인수하려면 이관을 사용하세요',
  'pages.monitor.error.MONITOR_ALERT_ALREADY_ACKED.by':
    '이벤트가 {name}에 의해 이미 확인되었습니다. 인수하려면 이관을 사용하세요',
  'pages.monitor.error.MONITOR_ALERT_ACTION_INVALID':
    '작업 파라미터가 올바르지 않습니다',
  'pages.monitor.error.MONITOR_ALERT_TICKET_EXISTS':
    '이벤트에 이미 티켓이 연결되어 있어 중복 전환할 수 없습니다',
  'pages.monitor.error.MONITOR_ALERT_VIEW_NOT_FOUND':
    '집계 뷰가 존재하지 않거나 조작 권한이 없습니다',
  'pages.monitor.error.MONITOR_ALERT_VIEW_NAME_EXISTS':
    '같은 이름의 집계 뷰가 이미 있습니다',
  'pages.monitor.error.MONITOR_ALERT_VIEW_INVALID':
    '집계 뷰가 올바르지 않습니다',
  'pages.monitor.error.MONITOR_ESCALATION_NOT_FOUND':
    '에스컬레이션 정책이 존재하지 않습니다',
  'pages.monitor.error.MONITOR_ESCALATION_NAME_EXISTS':
    '같은 소속 안에 같은 이름의 에스컬레이션 정책이 이미 있습니다',
  'pages.monitor.error.MONITOR_ESCALATION_INVALID':
    '에스컬레이션 정책이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_ESCALATION_IN_USE':
    '에스컬레이션 정책이 규칙에서 참조되고 있어 삭제할 수 없습니다',
  'pages.monitor.error.MONITOR_ESCALATION_IN_USE.refs':
    '에스컬레이션 정책이 {count}개 규칙에서 참조되고 있어 삭제할 수 없습니다',
  'pages.monitor.error.MONITOR_INHIBIT_NOT_FOUND':
    '억제 규칙이 존재하지 않습니다',
  'pages.monitor.error.MONITOR_INHIBIT_INVALID':
    '억제 규칙이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_RECORD_RULE_NOT_FOUND':
    '기록 규칙이 존재하지 않습니다',
  'pages.monitor.error.MONITOR_RECORD_RULE_NAME_EXISTS':
    '같은 그룹, 같은 데이터 소스에 같은 이름(같은 메트릭 이름)의 기록 규칙이 이미 있습니다',
  'pages.monitor.error.MONITOR_RECORD_RULE_INVALID':
    '기록 규칙이 올바르지 않습니다',
  'pages.monitor.error.MONITOR_RECORD_RULE_NO_WRITE_URL':
    '선택한 데이터 소스에 Remote Write 주소가 설정되어 있지 않아 기록 규칙에 사용할 수 없습니다',
  'pages.monitor.ciAlerts.tab': '경보',
  'pages.monitor.ciAlerts.active': '활성 경보',
  'pages.monitor.ciAlerts.history': '지난 경보',
  'pages.monitor.ciAlerts.viewAll': '경보 이벤트에서 보기',
  'pages.monitor.ciAlerts.failed': '경보를 불러오지 못했습니다',
  'pages.monitor.ciAlerts.empty.active':
    '이 리소스에는 현재 활성 경보가 없습니다',
  'pages.monitor.ciAlerts.empty.history': '이 리소스에는 지난 경보가 없습니다',
  'pages.monitor.shiftAlerts.title': '당직 중 경보 {total}건:',
  'pages.monitor.shiftAlerts.primary': '{day} 주담당 {name}',
  'pages.monitor.shiftAlerts.backup': '{day} 예비담당 {name}',
  'pages.monitor.shiftAlerts.tooltip':
    '{start} ~ {end}, 당직자에게 통지된 경보 {count}건',
  'pages.monitor.shiftAlerts.more': '추가로 {count}개 교대',
  ...monitorAlert,
  ...monitorNoise,
  ...monitorRuleExt,
  ...monitorRuleTools,
  ...monitorOps,
  'pages.monitor.rule.empty.noDatasource':
    '데이터 소스가 없습니다. 규칙을 만들려면 먼저 데이터 소스를 추가하세요',
  'pages.monitor.datasource.empty.new': '아직 데이터 소스가 없습니다',
};
