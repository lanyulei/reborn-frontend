export default {
  'pages.monitor.rule.template.action': '템플릿에서 생성',
  'pages.monitor.rule.template.title': '내장 템플릿으로 규칙 생성',
  'pages.monitor.rule.template.import': '가져오기',
  'pages.monitor.rule.template.listFailed':
    '템플릿 팩 목록을 불러오지 못했습니다',
  'pages.monitor.rule.template.detailFailed':
    '템플릿 팩 내용을 불러오지 못했습니다. 다른 팩을 선택하거나 잠시 후 다시 시도하세요',
  'pages.monitor.rule.template.empty': '내장 템플릿이 없습니다',
  'pages.monitor.rule.template.noRules': '이 템플릿 팩에는 규칙이 없습니다',
  'pages.monitor.rule.template.ruleCount': '{count}건',
  'pages.monitor.rule.template.column.for': '지속 시간',
  'pages.monitor.rule.template.source': '템플릿 팩: {name}({count}개 규칙)',
  'pages.monitor.rule.template.category.host': '호스트',
  'pages.monitor.rule.template.category.container': '컨테이너',
  'pages.monitor.rule.template.category.middleware': '미들웨어',
  'pages.monitor.rule.template.category.database': '데이터베이스',
  'pages.monitor.rule.template.category.platform': '이 플랫폼 자체 모니터링',
  'pages.monitor.rule.template.category.other': '기타',
  'pages.monitor.rule.simulate.title': '시뮬레이션',
  'pages.monitor.rule.simulate.close': '닫기',
  'pages.monitor.rule.simulate.run': '시뮬레이션 시작',
  'pages.monitor.rule.simulate.runAndSend': '시뮬레이션 후 테스트 알림 발송',
  'pages.monitor.rule.simulate.failed': '시뮬레이션 실패',
  'pages.monitor.rule.simulate.noDatasource':
    '규칙의 데이터 소스 범위에 사용 가능한 데이터 소스가 없어 시뮬레이션할 수 없습니다',
  'pages.monitor.rule.simulate.datasource.hint.all':
    '이 규칙은 전체 데이터 소스에 적용됩니다. 활성화된 데이터 소스 중 하나를 골라 쿼리를 실행합니다',
  'pages.monitor.rule.simulate.datasource.hint.listed':
    '규칙이 지정한 데이터 소스만 선택할 수 있습니다',
  'pages.monitor.rule.simulate.sampleLabels': '샘플 레이블',
  'pages.monitor.rule.simulate.sampleLabels.rule':
    '레이블 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함하며 중복되지 않아야 합니다(최대 128자). 값은 최대 256자',
  'pages.monitor.rule.simulate.sampleValue': '샘플 값',
  'pages.monitor.rule.simulate.sample.hint':
    '쿼리 결과가 없을 때 이 값으로 이벤트를 합성합니다. 규칙의 추가 레이블은 자동으로 병합됩니다',
  'pages.monitor.rule.simulate.dryRun': '드라이런',
  'pages.monitor.rule.simulate.dryRun.on':
    '각 단계의 결과만 반환하고 알림은 보내지 않습니다',
  'pages.monitor.rule.simulate.dryRun.off':
    '이번 시뮬레이션은 [TEST] 표시가 붙은 실제 알림을 하나 보냅니다. 발송 후 자동으로 드라이런으로 돌아갑니다',
  'pages.monitor.rule.simulate.send.confirm.title':
    '드라이런을 끄고 실제 테스트 알림을 보내시겠습니까?',
  'pages.monitor.rule.simulate.send.confirm.content':
    '시뮬레이션은 확인된 알림 대상에게 [TEST] 제목의 실제 알림을 보내며 상대는 실제로 받게 됩니다. 구독자에게는 가지 않으며, 에스컬레이션과 이벤트 동작도 실행되지 않습니다.',
  'pages.monitor.rule.simulate.send.confirm.ok': '실제 발송',
  'pages.monitor.rule.simulate.noRoute':
    '알림 관리에 이 규칙의 경보 이벤트와 매칭되는 라우팅이 없습니다',
  'pages.monitor.rule.simulate.noRoute.description':
    "규칙이 발생해도 알림이 전달되지 않습니다. '알림 관리 → 라우팅'에서 모니터링 경보 이벤트의 라우팅을 설정하세요.",
  'pages.monitor.rule.simulate.notInEffect':
    '지금은 규칙의 적용 시간이 아닙니다. 평가 엔진은 이 규칙을 평가하지 않지만 아래 각 단계는 평소처럼 시뮬레이션됩니다',
  'pages.monitor.rule.simulate.synthetic':
    '쿼리 결과가 없어 아래 이벤트는 샘플 레이블과 샘플 값으로 합성되었습니다',
  'pages.monitor.rule.simulate.sent':
    '테스트 알림을 알림 파이프라인에 넣었습니다',
  'pages.monitor.rule.simulate.notSent':
    "테스트 알림을 보내지 않았습니다. 이유는 '테스트 알림 발송' 단계의 설명을 참고하세요",
  'pages.monitor.rule.simulate.stages': '처리 단계',
  'pages.monitor.rule.simulate.stage.query': '쿼리',
  'pages.monitor.rule.simulate.stage.effective': '적용 시간',
  'pages.monitor.rule.simulate.stage.relabel': '레이블 재작성',
  'pages.monitor.rule.simulate.stage.ci': '리소스 연결과 보강',
  'pages.monitor.rule.simulate.stage.drop': '조건 폐기',
  'pages.monitor.rule.simulate.stage.scope': '리소스 범위',
  'pages.monitor.rule.simulate.stage.level_inhibit': '심각도 억제',
  'pages.monitor.rule.simulate.stage.inhibit': '규칙 간 억제와 토폴로지 억제',
  'pages.monitor.rule.simulate.stage.mute': '음소거',
  'pages.monitor.rule.simulate.stage.notify': '알림 대상과 구독',
  'pages.monitor.rule.simulate.stage.send': '테스트 알림 발송',
  'pages.monitor.rule.simulate.status.pass': '통과',
  'pages.monitor.rule.simulate.status.warn': '주의',
  'pages.monitor.rule.simulate.status.block': '차단',
  'pages.monitor.rule.simulate.status.error': '오류',
  'pages.monitor.rule.simulate.status.skip': '건너뜀',
  'pages.monitor.rule.simulate.queries': '쿼리 결과',
  'pages.monitor.rule.simulate.query.index': '쿼리',
  'pages.monitor.rule.simulate.query.series': '시리즈 수',
  'pages.monitor.rule.simulate.query.truncated': '잘림',
  'pages.monitor.rule.simulate.query.duration': '소요 시간',
  'pages.monitor.rule.simulate.query.error': '오류',
  'pages.monitor.rule.simulate.events':
    '이벤트(총 {total}개 중 {shown}개 표시)',
  'pages.monitor.rule.simulate.event.outcome': '결과',
  'pages.monitor.rule.simulate.event.ci': '리소스',
  'pages.monitor.rule.simulate.event.fingerprint': '핑거프린트',
  'pages.monitor.rule.simulate.event.labels': '최종 레이블',
  'pages.monitor.rule.simulate.event.sourceLabels':
    '재작성 전 레이블(시리즈 레이블 + 규칙 추가 레이블)',
  'pages.monitor.rule.simulate.event.legend':
    '녹색 = 재작성·보강으로 추가, 주황 = 값이 재작성됨, 취소선 = 제거됨',
  'pages.monitor.rule.simulate.event.added': '재작성·보강으로 추가',
  'pages.monitor.rule.simulate.event.changed':
    '값이 재작성되었습니다. 원래 값: {from}',
  'pages.monitor.rule.simulate.event.removed': '재작성으로 제거',
  'pages.monitor.rule.simulate.outcome.notify': '알림 전달',
  'pages.monitor.rule.simulate.outcome.dropped': '조건으로 폐기',
  'pages.monitor.rule.simulate.outcome.out_of_scope': '리소스 범위 외',
  'pages.monitor.rule.simulate.outcome.level_inhibited':
    '더 높은 심각도로 억제됨',
  'pages.monitor.rule.simulate.outcome.inhibited': '억제됨',
  'pages.monitor.rule.simulate.outcome.muted_event': '음소거됨(이벤트 없음)',
  'pages.monitor.rule.simulate.outcome.muted_notify': '음소거됨(알림만 차단)',
  'pages.monitor.rule.simulate.outcome.maintenance':
    '리소스 유지보수 중(알림만 차단)',
  'pages.monitor.rule.simulate.ciStatus.matched': '연결됨',
  'pages.monitor.rule.simulate.ciStatus.disabled':
    '규칙에서 연결이 꺼져 있습니다',
  'pages.monitor.rule.simulate.ciStatus.no_label':
    '연결에 사용할 레이블이 없습니다',
  'pages.monitor.rule.simulate.ciStatus.not_found':
    '해당하는 리소스가 없습니다',
  'pages.monitor.rule.simulate.ciStatus.ambiguous': '여러 리소스에 해당합니다',
  'pages.monitor.rule.simulate.ciStatus.unavailable':
    '리소스 인덱스가 아직 준비되지 않았습니다',
  'pages.monitor.rule.simulate.recipients': '알림 대상',
  'pages.monitor.rule.simulate.recipients.empty':
    '이벤트에 수신자가 없습니다. 알림 관리의 라우팅과 구독이 결정합니다',
  'pages.monitor.rule.simulate.subscriptions': '매칭된 구독',
  'pages.monitor.rule.simulate.subscriptions.empty': '매칭된 구독이 없습니다',
  'pages.monitor.rule.simulate.subscriptions.noRecipients':
    '추가 수신자가 없습니다',
  'pages.monitor.rule.simulate.escalation': '에스컬레이션 정책 각 단계',
  'pages.monitor.rule.simulate.escalation.empty':
    '규칙이 에스컬레이션 정책을 참조하지 않습니다',
  'pages.monitor.rule.simulate.escalation.level':
    '제 {level}단 · {minutes}분 지속 후',
  'pages.monitor.rule.simulate.escalation.noRecipients':
    '현재 시점에 확인된 알림 대상이 없습니다',
};
