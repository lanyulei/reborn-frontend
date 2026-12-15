/** 모니터링 · 에스컬레이션 정책과 억제 규칙(monitor.ts 에서 병합) */
export default {
  // 에스컬레이션 정책
  'pages.monitor.escalation.create.title': '에스컬레이션 정책 생성',
  'pages.monitor.escalation.edit.title': '에스컬레이션 정책 편집 - {name}',
  'pages.monitor.escalation.search.placeholder': '이름 / 설명',
  'pages.monitor.escalation.global': '전역',
  'pages.monitor.escalation.column.scope': '정책 범위',
  'pages.monitor.escalation.scope.global': '전역 정책',
  'pages.monitor.escalation.scope.group': '그룹 정책',
  'pages.monitor.escalation.column.levels': '각 단계',
  'pages.monitor.escalation.column.estimate': '24시간 알림량',
  'pages.monitor.escalation.column.estimate.tooltip':
    '아무도 처리하지 않는 경보가 24시간 동안 받는 최대 알림 횟수(규칙 자체의 반복 알림 제외)',
  'pages.monitor.escalation.times': '{n}회',
  'pages.monitor.escalation.column.ruleCount': '참조 규칙',
  'pages.monitor.escalation.delete.title':
    "에스컬레이션 정책 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.escalation.delete.description':
    '규칙에서 참조 중인 정책은 삭제할 수 없습니다. 삭제하면 복구할 수 없습니다.',
  'pages.monitor.escalation.rules.title': "'{name}'을(를) 참조하는 규칙",
  'pages.monitor.escalation.form.group': '소속 그룹',
  'pages.monitor.escalation.form.group.tooltip':
    '이 그룹과 하위 그룹의 규칙이 참조할 수 있습니다. 비워 두면 전역 정책입니다(특권 관리자만 생성 가능). 생성 후 변경할 수 없습니다',
  'pages.monitor.escalation.form.group.global': '비워 두면 = 전역 정책',
  'pages.monitor.escalation.form.group.placeholder':
    '소속할 규칙 그룹을 선택하세요',
  'pages.monitor.escalation.form.mode': '에스컬레이션 방식',
  'pages.monitor.escalation.form.mode.1.hint':
    '에스컬레이션된 후에도 이전 단계와 규칙 알림 대상에 대한 반복 알림은 계속됩니다',
  'pages.monitor.escalation.form.mode.2.hint':
    '에스컬레이션된 후에는 현재 단계에만 알립니다. 복구 알림은 알림을 받은 모두에게 계속 전달됩니다',
  'pages.monitor.escalation.form.minSeverity': '최소 심각도',
  'pages.monitor.escalation.form.minSeverity.tooltip':
    "이보다 낮은 심각도의 이벤트는 에스컬레이션하지 않습니다(예: '심각' 선택 시 심각 이상만)",
  'pages.monitor.escalation.form.enabled.tooltip':
    '비활성화하면 참조하는 규칙이 더는 에스컬레이션하지 않습니다',
  'pages.monitor.escalation.section.levels': '각 단계',
  'pages.monitor.escalation.oncallGroups.failed':
    '온콜 그룹 후보를 불러오지 못했습니다(권한이 없을 수 있음). 선택한 항목은 유지됩니다. 잠시 후 다시 시도하거나 관리자에게 문의하세요',
  'pages.monitor.escalation.level.title': '{n}단계',
  'pages.monitor.escalation.level.remove': '이 단계 제거',
  'pages.monitor.escalation.level.add': '단계 추가',
  'pages.monitor.escalation.level.trigger': '트리거 조건',
  'pages.monitor.escalation.level.afterM': '지속 분',
  'pages.monitor.escalation.level.afterM.hint':
    '최초 발생부터 계산하며 단계마다 점증해야 합니다',
  'pages.monitor.escalation.level.backupOnly': '예비 담당만',
  'pages.monitor.escalation.level.schedule.add': '온콜 일정 추가',
  'pages.monitor.escalation.level.oncallGroups': '온콜 그룹',
  'pages.monitor.escalation.level.oncallGroups.placeholder':
    '온콜 그룹 선택(그룹 관리자에게 알림)',
  'pages.monitor.escalation.level.depts': '부서 책임자',
  'pages.monitor.escalation.level.depts.placeholder': '부서 선택',
  'pages.monitor.escalation.level.dept.self': '이 부서 책임자',
  'pages.monitor.escalation.level.dept.up': '{n}단계 위 부서의 책임자',
  'pages.monitor.escalation.level.dept.upLabel': '몇 단계 위',
  'pages.monitor.escalation.level.dept.add': '부서 추가',
  'pages.monitor.escalation.level.repeat': '반복 알림 간격',
  'pages.monitor.escalation.level.repeat.hint':
    '0 = 반복 없음, 그 외에는 5–10080분',
  'pages.monitor.escalation.level.maxNotify': '알림 횟수 상한',
  'pages.monitor.escalation.level.maxNotify.unit': '회',
  'pages.monitor.escalation.level.maxNotify.hint':
    '에스컬레이션 시 1회 포함, 0 = 무제한',
  'pages.monitor.escalation.level.required': '최소 1개 단계를 설정하세요',
  'pages.monitor.escalation.level.invalid': '{n}단계: {reason}',
  'pages.monitor.escalation.level.error.trigger': '트리거 조건을 선택하세요',
  'pages.monitor.escalation.level.error.afterM':
    '지속 분은 1–10080의 정수여야 합니다',
  'pages.monitor.escalation.level.error.increasing':
    '지속 분은 이전 단계보다 커야 합니다(각 단계 엄격 증가)',
  'pages.monitor.escalation.level.error.schedule':
    '선택하지 않은 온콜 일정이 있습니다. 선택하거나 해당 행을 제거하세요',
  'pages.monitor.escalation.level.error.scheduleDup':
    '같은 온콜 일정은 한 번만 사용할 수 있습니다',
  'pages.monitor.escalation.level.error.dept':
    '선택하지 않은 부서가 있습니다. 선택하거나 해당 행을 제거하세요',
  'pages.monitor.escalation.level.error.targets':
    '최소 한 종류의 알림 대상을 선택하세요',
  'pages.monitor.escalation.level.error.repeat':
    '반복 알림 간격은 0 또는 5–10080분이어야 합니다',
  'pages.monitor.escalation.level.error.maxNotify':
    '알림 횟수 상한은 0–100의 정수여야 합니다',
  'pages.monitor.escalation.estimate.pending':
    '이름을 입력하고 각 단계를 설정하면 여기에 24시간 알림량 추정이 표시됩니다',
  'pages.monitor.escalation.estimate.total':
    '현재 설정에서 아무도 처리하지 않는 경보가 24시간 동안 최대 {total}회 알림을 받습니다',
  'pages.monitor.escalation.estimate.rule': '규칙 자체 {n}회',
  'pages.monitor.escalation.estimate.level': '{level}단계 {n}회',
  'pages.monitor.escalation.estimate.warn':
    '알림이 너무 잦습니다. 반복 알림 간격을 늘리거나 알림 횟수 상한을 설정하세요.',
  'pages.monitor.escalation.summary.trigger.1': '{n}분 미확인',
  'pages.monitor.escalation.summary.trigger.2': '{n}분 미복구',
  'pages.monitor.escalation.summary.backupOnly': '{name}(예비 담당만)',
  'pages.monitor.escalation.summary.oncallGroup': '{name} 관리자',
  'pages.monitor.escalation.summary.dept': '{name} 책임자',
  'pages.monitor.escalation.summary.deptUp': '{name} {n}단계 위 책임자',
  'pages.monitor.escalation.summary.once': '1회만 알림',
  'pages.monitor.escalation.summary.repeat': '{interval}분마다 반복',
  'pages.monitor.escalation.summary.repeatMax':
    '{interval}분마다 반복, 최대 {max}회',
  // 억제 규칙
  'pages.monitor.inhibit.create.title': '억제 규칙 생성',
  'pages.monitor.inhibit.edit.title': '억제 규칙 편집 - {name}',
  'pages.monitor.inhibit.search.placeholder': '이름 / 설명',
  'pages.monitor.inhibit.column.inhibitedCount': '현재 억제 수',
  'pages.monitor.inhibit.column.inhibitedCount.tooltip':
    '현재 이 규칙에 의해 알림이 억제된 활성 경보 수',
  'pages.monitor.inhibit.delete.title':
    "억제 규칙 '{name}'을(를) 삭제하시겠습니까?",
  'pages.monitor.inhibit.delete.description':
    '억제 중인 경보는 다음 평가 때 억제가 해제됩니다. 여전히 경보 중이라면 새 알림 1회로 처리됩니다.',
  'pages.monitor.inhibit.form.hint':
    '원본 경보가 활성인 동안 일치 레이블 값이 같은 대상 경보는 알림과 에스컬레이션이 중단되며, 기록은 평소처럼 남습니다.',
  'pages.monitor.inhibit.form.hint.example':
    "예: 원본 조건에 규칙 '호스트 연결 끊김', 일치 레이블에 ident 를 지정하면 같은 호스트의 다른 경보가 억제됩니다.",
  'pages.monitor.inhibit.form.group.tooltip':
    '원본 경보와 대상 경보가 모두 이 그룹(하위 포함) 안에 있어야 합니다. 비워 두면 모든 그룹이며 특권 관리자만 설정할 수 있습니다',
  'pages.monitor.inhibit.section.source': '원본 조건',
  'pages.monitor.inhibit.section.target': '대상 조건',
  'pages.monitor.inhibit.form.source.required':
    '원본 조건은 비워 둘 수 없습니다: 규칙, 심각도, 레이블 매칭 중 최소 하나를 지정하세요',
  'pages.monitor.inhibit.form.target.required':
    '대상 조건과 일치 레이블을 모두 비워 둘 수는 없습니다',
  'pages.monitor.inhibit.form.equalLabels': '일치 레이블',
  'pages.monitor.inhibit.form.equalLabels.tooltip':
    '원본 경보와 대상 경보가 이 레이블 모두에서 값이 같을 때만 억제합니다(없는 레이블은 빈 값으로 비교). 최대 10개',
  'pages.monitor.inhibit.form.equalLabels.placeholder':
    '레이블 이름 입력 후 Enter(예: ident)',
  'pages.monitor.inhibit.form.equalLabels.rule':
    '레이블 이름은 영문자 또는 밑줄로 시작하고 영숫자와 밑줄만 포함하며 최대 128자입니다',
  'pages.monitor.inhibit.preview.action': '미리보기',
  'pages.monitor.inhibit.preview.title': '억제 효과 미리보기',
  'pages.monitor.inhibit.preview.sources':
    '현재 원본 조건을 만족하는 경보: 총 {total}건, {shown}건 표시',
  'pages.monitor.inhibit.preview.targets':
    '억제될 경보: 총 {total}건, {shown}건 표시',
};
