export default {
  'enum.monitor.recordStatus.0': '미실행',
  'enum.monitor.recordStatus.1': '기록됨',
  'enum.monitor.recordStatus.2': '쿼리 결과 없음',
  'enum.monitor.recordStatus.3': '쿼리 실패',
  'enum.monitor.recordStatus.4': '기록 실패',
  'pages.monitor.stats.empty': '선택한 범위에 데이터가 없습니다',
  'pages.monitor.stats.total': '합계',
  'pages.monitor.stats.other': '기타',
  'pages.monitor.stats.loadFailed': "'{name}'을(를) 불러오지 못했습니다",
  'pages.monitor.stats.range.days': '최근 {n}일',
  'pages.monitor.stats.range.custom': '사용자 지정',
  'pages.monitor.stats.range.hint':
    '경보 최초 발생 시각 기준으로 집계하며 범위는 최대 {max}일입니다',
  'pages.monitor.stats.group.placeholder': '모든 규칙 그룹',
  'pages.monitor.stats.overview': '개요',
  'pages.monitor.stats.overview.hint':
    '현재 상태이며 시간 범위의 영향을 받지 않습니다',
  'pages.monitor.stats.overview.firing': '활성 경보',
  'pages.monitor.stats.overview.unacked': '미확인',
  'pages.monitor.stats.overview.unacked.tooltip':
    '아직 아무도 확인하지 않은 활성 경보 수입니다. 음소거됨과 억제됨은 제외합니다',
  'pages.monitor.stats.overview.muted': '음소거됨',
  'pages.monitor.stats.overview.inhibited': '억제됨',
  'pages.monitor.stats.overview.todayFired': '금일 발생',
  'pages.monitor.stats.overview.todayResolved': '금일 복구',
  'pages.monitor.stats.overview.todayClosed': '금일 종료',
  'pages.monitor.stats.overview.todayClosed.tooltip':
    '수동으로 종료되었거나 규칙 삭제·비활성화로 종료된 건수입니다',
  'pages.monitor.stats.trend': '경보 추이',
  'pages.monitor.stats.by.severity': '심각도별',
  'pages.monitor.stats.by.group': '그룹별',
  'pages.monitor.stats.top.rule': '노이즈가 많은 규칙',
  'pages.monitor.stats.top.ci': '경보가 많은 리소스',
  'pages.monitor.stats.top.total': '경보 이벤트 총 {n}건',
  'pages.monitor.stats.top.gone': '삭제됨',
  'pages.monitor.stats.top.firing': '경보 중 {n}건',
  'pages.monitor.stats.efficiency': '처리 효율(MTTA / MTTR)',
  'pages.monitor.stats.efficiency.alerts': '경보 이벤트',
  'pages.monitor.stats.efficiency.acked': '확인됨',
  'pages.monitor.stats.efficiency.resolved': '복구됨',
  'pages.monitor.stats.efficiency.mtta': '평균 확인 소요 시간(MTTA)',
  'pages.monitor.stats.efficiency.mttr': '평균 복구 소요 시간(MTTR)',
  'pages.monitor.stats.noise': '노이즈 감소 효과',
  'pages.monitor.stats.noise.alerts': '발생한 경보',
  'pages.monitor.stats.noise.notified': '알림 발송됨',
  'pages.monitor.stats.noise.silent': '알림 미발송',
  'pages.monitor.stats.noise.muted': '음소거됨',
  'pages.monitor.stats.noise.inhibited': '억제됨',
  'pages.monitor.stats.noise.hint':
    "'알림 미발송'에는 음소거됨, 억제됨, 알림 대상이 없는 경보가 포함됩니다. 하나가 양쪽에 모두 해당할 수 있습니다",
  'pages.monitor.stats.noise.rate': '노이즈 감소율',
  'pages.monitor.stats.noise.rate.tooltip':
    '발생한 경보 중 알림을 보내지 않은 비율입니다',
  'pages.monitor.stats.noise.notifications': '발송된 알림',
  'pages.monitor.stats.noise.notifications.tooltip':
    '실제 발송된 알림 횟수입니다. 한 번의 알림을 여러 명에게 보내도 1회로 계산합니다',
  'pages.monitor.stats.noise.source.rule': '규칙 알림',
  'pages.monitor.stats.noise.source.subscription': '구독 알림',
  'pages.monitor.stats.noise.source.escalation': '에스컬레이션 알림',
  'pages.monitor.engine.ms': '{n}밀리초',
  'pages.monitor.engine.lasting': '지속 {duration}',
  'pages.monitor.engine.refresh': '새로 고침',
  'pages.monitor.engine.loadedAt': '{time}에 업데이트됨',
  'pages.monitor.engine.loadFailed': '엔진 상태를 불러오지 못했습니다',
  'pages.monitor.engine.healthy': '평가 엔진이 정상입니다',
  'pages.monitor.engine.healthy.description':
    '살아 있는 평가 인스턴스와 리더가 있고 작업이 크게 밀려 있지 않습니다',
  'pages.monitor.engine.unhealthy': '평가 엔진 비정상',
  'pages.monitor.engine.unhealthy.description':
    '살아 있는 평가 인스턴스나 리더가 없거나 작업이 크게 밀려 있습니다. 경보가 제때 발생하지 않을 수 있습니다',
  'pages.monitor.engine.reason.noInstance':
    '살아 있는 엔진 인스턴스가 없습니다',
  'pages.monitor.engine.reason.noLeader':
    '리더가 없습니다(작업 계획과 데이터 소스 프로브 중지됨)',
  'pages.monitor.engine.reason.overdue': '평가 작업 {n}건 기한 초과',
  'pages.monitor.engine.reason.separator': '; ',
  'pages.monitor.engine.tile.taskTotal': '평가 작업 총수',
  'pages.monitor.engine.tile.taskTotal.tooltip': '규칙 × 데이터 소스',
  'pages.monitor.engine.tile.taskOverdue': '기한 초과 작업',
  'pages.monitor.engine.tile.taskOverdue.tooltip':
    '평가 예정 시각에서 두 평가 주기를 지나도 시작하지 않은 작업입니다',
  'pages.monitor.engine.tile.taskError': '쿼리 오류',
  'pages.monitor.engine.tile.taskError.tooltip':
    '최근 평가가 쿼리 오류로 끝난 작업 수입니다',
  'pages.monitor.engine.tile.maxLag': '최대 평가 지연',
  'pages.monitor.engine.tile.maxLag.tooltip':
    '가장 오래 평가되지 않은 기한 도래 작업의 지연 시간입니다',
  'pages.monitor.engine.tile.recordTask': '기록 규칙 작업',
  'pages.monitor.engine.tile.recordTask.failed': '최근 실행 실패 {n}건',
  'pages.monitor.engine.tile.notifyPending': '발송 대기 알림',
  'pages.monitor.engine.tile.notifyPending.tooltip':
    '발송을 기다리는 경보 알림 수입니다(알림 아웃박스 적체)',
  'pages.monitor.engine.tile.ci': 'CMDB 리소스 인덱스',
  'pages.monitor.engine.tile.ci.syncTime': '최근 동기화 {time}',
  'pages.monitor.engine.tile.ci.never': '동기화된 적 없음',
  'pages.monitor.engine.instances': '엔진 인스턴스',
  'pages.monitor.engine.noInstance': '살아 있는 엔진 인스턴스가 없습니다',
  'pages.monitor.engine.noInstance.description':
    '규칙이 평가되지 않으며 경보가 발생하거나 복구되지도 않습니다. 평가 엔진 서비스가 실행 중인지 확인하세요',
  'pages.monitor.engine.instance': '인스턴스',
  'pages.monitor.engine.leader': '리더',
  'pages.monitor.engine.stale': '하트비트 끊김',
  'pages.monitor.engine.roles': '역할',
  'pages.monitor.engine.role.planner': '작업 계획과 프로브',
  'pages.monitor.engine.role.evaluator': '규칙 평가',
  'pages.monitor.engine.version': '버전',
  'pages.monitor.engine.startTime': '시작 시각',
  'pages.monitor.engine.lastSeen': '최근 하트비트',
  'pages.monitor.engine.taskCount': '평가 작업 수',
  'pages.monitor.engine.evalLag': '평가 지연',
  'pages.monitor.engine.evalCount': '평가 횟수',
  'pages.monitor.engine.failCount': '쿼리 오류 횟수',
  'pages.monitor.engine.datasources': '비정상 데이터 소스',
  'pages.monitor.engine.datasources.ok': '모두 정상: 비정상 데이터 소스 없음',
  'pages.monitor.engine.error': '오류 메시지',
  'pages.monitor.engine.since': '발생 시각',
  'pages.monitor.engine.ruleCount': '영향 받는 규칙 수',
  'pages.monitor.engine.rules': '평가가 계속 실패하는 규칙',
  'pages.monitor.engine.rules.ok': '모두 정상: 계속 실패하는 규칙 없음',
  'pages.monitor.engine.rule': '규칙',
  'pages.monitor.engine.failures': '연속 실패 횟수',
  'pages.monitor.record.create.title': '기록 규칙 생성',
  'pages.monitor.record.edit.title': '기록 규칙 편집 - {name}',
  'pages.monitor.record.search.placeholder': '메트릭 이름 / 설명 / PromQL',
  'pages.monitor.record.form.name': '메트릭 이름',
  'pages.monitor.record.form.name.tooltip':
    '규칙 이름이 그대로 기록되는 메트릭 이름입니다. 같은 그룹, 같은 데이터 소스 안에서 고유해야 합니다',
  'pages.monitor.record.form.name.hint': 'level:metric:operations 형식 권장',
  'pages.monitor.record.form.name.rule':
    '영문자, 밑줄 또는 콜론으로 시작하고 영숫자·밑줄·콜론만 포함해야 합니다',
  'pages.monitor.record.form.datasource.tooltip':
    '이 데이터 소스에서 쿼리하고 다시 기록합니다. Remote Write 주소가 설정되어 있어야 합니다',
  'pages.monitor.record.noWritable.title':
    '기록 규칙에 사용할 수 있는 데이터 소스가 없습니다',
  'pages.monitor.record.noWritable.description':
    '기록 규칙은 Remote Write 주소로 메트릭을 다시 기록합니다. 먼저 데이터 소스에 설정하세요.',
  'pages.monitor.record.noWritable.link': '데이터 소스 관리로 이동',
  'pages.monitor.record.section.query': '쿼리와 기록',
  'pages.monitor.record.form.expr.placeholder':
    '예: sum by (job) (rate(http_requests_total[5m]))',
  'pages.monitor.record.form.expr.rule': '식은 최대 {max}바이트입니다',
  'pages.monitor.record.validate': '검증',
  'pages.monitor.record.validate.ok': '검증을 통과했습니다. 저장할 수 있습니다',
  'pages.monitor.record.validate.issues': '검증에서 문제를 찾았습니다',
  'pages.monitor.record.preview': '데이터 미리보기',
  'pages.monitor.record.preview.tooltip':
    '현재 식을 선택한 데이터 소스에서 실행해 기록될 시리즈를 확인합니다',
  'pages.monitor.record.form.interval': '실행 주기',
  'pages.monitor.record.form.interval.tooltip':
    '계산해 기록하는 간격입니다. 15-3600초, 권장 60초',
  'pages.monitor.record.form.labels': '추가 레이블',
  'pages.monitor.record.form.labels.tooltip':
    '기록 시 결과 시리즈의 레이블과 병합됩니다(같은 이름이면 추가 레이블이 우선)',
  'pages.monitor.record.form.labels.rule':
    '최대 20개. 레이블 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함하며, __ 로 시작하지 않고 중복되지 않아야 합니다. 값은 1-256자',
  'pages.monitor.record.form.labels.add': '레이블 추가',
  'pages.monitor.record.notWritable': '기록할 수 없는 데이터 소스',
  'pages.monitor.record.notWritable.tooltip':
    '데이터 소스가 없거나, 비활성화되었거나, Remote Write 주소가 설정되지 않아 규칙이 실행되지 않습니다',
  'pages.monitor.record.column.lastStatus': '최근 실행',
  'pages.monitor.record.column.lastEval': '최근 실행 시각',
  'pages.monitor.record.column.lastEval.detail':
    '소요 {ms}ms · {series}개 시리즈 기록',
  'pages.monitor.record.disable.title':
    "기록 규칙 '{name}'을(를) 비활성화하시겠습니까?",
  'pages.monitor.record.disable.description':
    '비활성화하면 이 메트릭을 더는 계산해 기록하지 않으며, 이를 참조하는 경보 규칙은 새 데이터를 찾지 못합니다. 이미 기록된 데이터는 유지됩니다.',
  'pages.monitor.record.delete.title':
    "기록 규칙 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.record.delete.description':
    '삭제하면 이 메트릭이 더는 만들어지지 않습니다. 이미 기록된 메트릭 데이터는 영향을 받지 않고 유지됩니다.',
};
