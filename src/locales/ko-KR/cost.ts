/** 비용 관리: 메뉴 / 요소 권한 / 오류 코드 / 각 페이지 문안(키는 pages.cost.로 시작) */
export default {
  'menu.cost': '비용 관리',
  'menu.cost.overview': '비용 개요',
  'menu.cost.resource': '리소스 비용',
  'menu.cost.anomaly': '비용 이상',
  'menu.cost.advisor': '만료 및 유휴',
  'menu.cost.budget': '비용 예산',
  'menu.cost.digest': '비용 보고서',
  'menu.cost.allocation': '배부 규칙',
  'menu.cost.account': '청구서 계정',
  'permission.cost.overview.view_all': '전체 비용 보기',
  'permission.cost.anomaly.manage': '처리 및 다시 열기',
  'permission.cost.anomaly.setting': '설정 변경',
  'permission.cost.advisor.manage': '무시 및 무시 해제',
  'permission.cost.advisor.setting': '설정 변경',
  'permission.cost.digest.manage': '보고서 계획 관리',
  'permission.cost.budget.manage': '예산 관리',
  'permission.cost.allocation.manage': '배부 규칙 관리',
  'permission.cost.account.create': '계정 생성',
  'permission.cost.account.update': '계정 편집',
  'permission.cost.account.delete': '계정 삭제',
  'permission.cost.account.test': '자격 증명 테스트',
  'permission.cost.account.sync': '청구서 다시 가져오기',
  'permission.cost.account.import': '청구서 파일 가져오기',
  'permission.cost.resource.export': '리소스 비용 내보내기',
  'permission.cost.allocation.lock': '청구 기간 잠금',
  'permission.cost.allocation.unlock': '청구 기간 잠금 해제',
  'pages.cost.error.COST_PERIOD_LOCKED':
    '이 달은 청구 기간이 잠겨 있어 해당 청구서를 더 이상 변경할 수 없습니다',
  'pages.cost.error.COST_PERIOD_BUSY':
    '규칙을 다시 적용 중이거나 이 달에 대기 중인 작업이 있습니다. 잠시 후 다시 잠가 주세요',
  'pages.cost.error.COST_NOT_FOUND':
    '객체가 존재하지 않습니다. 이미 삭제되었을 수 있으니 새로고침 후 다시 시도하세요',
  'pages.cost.error.COST_INVALID_ARGUMENT': '파라미터가 올바르지 않습니다',
  'pages.cost.error.COST_NAME_EXISTS': '이름이 이미 존재합니다',
  'pages.cost.error.COST_VERSION_CONFLICT':
    '데이터가 다른 사용자에 의해 수정되었습니다. 새로고침 후 다시 시도하세요',
  'pages.cost.error.COST_FORBIDDEN':
    '이 비용 데이터를 볼 권한이 없습니다: 속하거나 담당하는 부서 명의의 비용만 볼 수 있습니다',
  'pages.cost.error.COST_SECRET_UNAVAILABLE':
    '암호화 마스터 키가 설정되어 있지 않아 계정 시크릿을 저장하거나 사용할 수 없습니다. 관리자에게 문의하세요',
  'pages.cost.error.COST_SECRET_REQUIRED':
    '시크릿을 입력해야 합니다: API로 가져오는 계정을 새로 만들었거나 AccessKey ID를 변경했습니다',
  'pages.cost.error.COST_PROVIDER_REJECTED':
    '클라우드 제공업체가 요청을 거부했습니다',
  'pages.cost.error.COST_PROVIDER_UNAVAILABLE':
    '클라우드 제공업체 API를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도하세요',
  'pages.cost.error.COST_ACCOUNT_IN_USE':
    '이 청구서 계정은 아직 예산에서 참조되어 삭제할 수 없습니다. 참조하는 예산을 먼저 삭제하거나 수정하세요',
  'pages.cost.error.COST_ACCOUNT_NOT_SYNCABLE':
    '이 계정은 API로 가져올 수 없습니다(파일 가져오기 계정, 비활성화 또는 시크릿 없음)',
  'pages.cost.error.COST_IMPORT_REJECTED': '청구서 파일이 거부되었습니다',
  'pages.cost.action.enable': '활성화',
  'pages.cost.action.disable': '비활성화',
  'pages.cost.currency': '통화',
  'pages.cost.currencyUnit': '금액 단위 {currency}',
  'pages.cost.amount': '금액',
  'pages.cost.amountWithCurrency': '금액({currency})',
  'pages.cost.description': '메모',
  'pages.cost.metric': '금액 기준',
  'pages.cost.metric.billed': '지불 금액',
  'pages.cost.metric.list': '정가',
  'pages.cost.rangeTooLong': '날짜 범위는 최대 {days}일입니다',
  'pages.cost.form.currency.rule':
    '세 자리 대문자 알파벳 통화 코드를 입력하세요(예: CNY)',
  'pages.cost.filter.unallocated': '미배부만 보기',
  'pages.cost.key.total': '합계',
  'pages.cost.key.other': '기타',
  'pages.cost.key.unallocated': '미배부',
  'pages.cost.key.unspecified': '미지정',
  'pages.cost.dim.account': '청구서 계정',
  'pages.cost.dim.service': '제품',
  'pages.cost.dim.region': '리전',
  'pages.cost.dim.project': '프로젝트',
  'pages.cost.dim.dept': '부서',
  'pages.cost.dim.chargeCategory': '비용 카테고리',
  'pages.cost.dim.pricing': '과금 방식',
  'pages.cost.chargeCategory.usage': '사용량',
  'pages.cost.chargeCategory.purchase': '구매',
  'pages.cost.chargeCategory.credit': '환불',
  'pages.cost.chargeCategory.adjustment': '조정',
  'pages.cost.chargeCategory.tax': '세금',
  'pages.cost.chargeCategory.other': '기타',
  'pages.cost.pricing.onDemand': '종량제',
  'pages.cost.pricing.committed': '정액제',
  'pages.cost.pricing.other': '기타',
  'pages.cost.provider.aliyun': 'Alibaba Cloud',
  'pages.cost.provider.tencent': 'Tencent Cloud',
  'pages.cost.provider.aws': 'AWS',
  'pages.cost.provider.huawei': 'Huawei Cloud',
  'pages.cost.provider.file': '파일 가져오기',
  'pages.cost.syncStatus.never': '가져온 적 없음',
  'pages.cost.syncStatus.ok': '성공',
  'pages.cost.syncStatus.failed': '실패',
  'pages.cost.taskReason.routine': '정기',
  'pages.cost.taskReason.monthly': '월간 마감 재가져오기',
  'pages.cost.taskReason.backfill': '최초 백필',
  'pages.cost.taskReason.manual': '수동 재가져오기',
  'pages.cost.taskReason.gap': '자동 결손 보완',
  'pages.cost.taskStatus.pending': '대기 중',
  'pages.cost.taskStatus.done': '완료',
  'pages.cost.taskStatus.failed': '실패',
  'pages.cost.checkStatus.match': '일치',
  'pages.cost.checkStatus.mismatch': '불일치',
  'pages.cost.checkStatus.unknown': '대조 불가',
  'pages.cost.overview.restricted':
    '속하거나 담당하는 부서 명의의 비용만 표시합니다',
  'pages.cost.overview.failedAccounts':
    '{count}개 청구서 계정의 최근 가져오기가 실패했습니다. 데이터가 불완전할 수 있습니다',
  'pages.cost.overview.missingDays':
    '최근 두 달 동안 {count}계정일의 청구서를 가져오지 못했습니다. 금액이 적게 표시될 수 있습니다',
  'pages.cost.overview.missingDays.description':
    '시스템이 한가할 때 자동으로 다시 가져옵니다. 청구서 계정 페이지에서 결손 범위를 수동으로 다시 가져올 수도 있습니다.',
  'pages.cost.overview.locked': '청구 기간 잠김',
  'pages.cost.overview.locked.tooltip':
    '이 달의 금액과 귀속이 확정되어 재가져오기, 규칙, 리소스 속성 변화의 영향을 받지 않습니다',
  'pages.cost.overview.failedAccounts.link': '청구서 계정 보기',
  'pages.cost.overview.dataDay': '데이터 기준일 {day}',
  'pages.cost.overview.noData': '이 달에는 아직 청구서 데이터가 없습니다',
  'pages.cost.overview.monthToDate': '이번 달 누계',
  'pages.cost.overview.prevSamePeriod': '지난달 동기간',
  'pages.cost.overview.prevSamePeriod.tooltip':
    '지난달 같은 일수 동안의 지불 금액',
  'pages.cost.overview.prevMonthTotal': '지난달 전체',
  'pages.cost.overview.forecast': '월말 예측',
  'pages.cost.overview.forecast.tooltip':
    '월초부터의 금액에 최근 7일 사용량 계열 비용의 일평균에 남은 일수를 곱한 값을 더합니다. 끝난 달은 그 달의 금액과 같습니다',
  'pages.cost.overview.unallocated': '미배부 금액',
  'pages.cost.overview.unallocated.tooltip':
    '이번 달 누계에서 배부 규칙에 하나도 해당되지 않은 비용',
  'pages.cost.overview.unallocated.link': '배부 규칙 설정하기',
  'pages.cost.overview.change': '전월 대비',
  'pages.cost.overview.vsPrevMonth': '지난달 전체 대비',
  'pages.cost.overview.trend': '비용 추이',
  'pages.cost.overview.trend.noSplit': '분할 안 함',
  'pages.cost.overview.trend.daily': '일별',
  'pages.cost.overview.trend.monthly': '월별',
  'pages.cost.overview.breakdown': '비용 구성',
  'pages.cost.overview.breakdown.summary':
    '{start} ~ {end} 합계 {total}, 직전 같은 길이 기간 {prevTotal}',
  'pages.cost.overview.breakdown.amount': '이번 기간 금액',
  'pages.cost.overview.breakdown.share': '비율',
  'pages.cost.overview.breakdown.prevAmount': '이전 기간',
  'pages.cost.resource.column.range': '날짜 범위',
  'pages.cost.resource.column.resource': '리소스',
  'pages.cost.resource.export': 'CSV 내보내기',
  'pages.cost.resource.export.empty':
    '현재 조건에서 내보낼 리소스 비용이 없습니다',
  'pages.cost.resource.export.truncated':
    '금액이 가장 큰 상위 {rows}개 리소스만 내보냈습니다. 범위를 좁혀 나머지를 내보내 주세요',
  'pages.cost.resource.column.dept': '귀속 부서',
  'pages.cost.resource.column.rule': '일치한 규칙',
  'pages.cost.resource.keyword': '리소스 이름 또는 리소스 식별자',
  'pages.cost.resource.noResource': '개별 리소스에 귀속되지 않은 비용',
  'pages.cost.resource.toCi': '리소스 상세 보기',
  'pages.cost.budget.create.title': '예산 생성',
  'pages.cost.budget.edit.title': '예산 편집',
  'pages.cost.budget.column.name': '이름',
  'pages.cost.budget.column.scope': '범위',
  'pages.cost.budget.column.amount': '한도액',
  'pages.cost.budget.column.period': '주기',
  'pages.cost.budget.period.month': '월별',
  'pages.cost.budget.period.quarter': '분기별',
  'pages.cost.budget.period.year': '연별',
  'pages.cost.budget.column.spent': '이번 기간 사용',
  'pages.cost.budget.column.spent.tooltip':
    '이번 기간(주기: 이번 달 / 이번 분기 / 올해)에 발생한 지불 금액과 예산 대비 비율',
  'pages.cost.budget.column.forecast': '기말 예측',
  'pages.cost.budget.column.forecast.tooltip':
    '지난달 곡선 형태에서 이번 달을 외삽합니다(지난달을 참조하기에 부족하면 최대 최근 7일 사용량 계열 비용의 일평균로 외삽). 분기별 / 연별 예산에는 이후 남은 전체 달의 추정치를 더합니다',
  'pages.cost.budget.column.thresholds': '알림 임계값',
  'pages.cost.budget.forecastAlert': '예측 알림',
  'pages.cost.budget.scope.all': '전체 비용',
  'pages.cost.budget.scope.account': '청구서 계정',
  'pages.cost.budget.scope.dept': '부서',
  'pages.cost.budget.scopeDeleted': '객체가 삭제됨',
  'pages.cost.budget.disable.title': '이 예산을 비활성화할까요?',
  'pages.cost.budget.disable.description':
    '비활성화하면 대조와 알림을 하지 않습니다. 다시 활성화하면 재개됩니다.',
  'pages.cost.budget.delete.title': '이 예산을 삭제할까요?',
  'pages.cost.budget.delete.description':
    '삭제하면 되돌릴 수 없습니다. 청구서 데이터는 영향을 받지 않습니다.',
  'pages.cost.budget.form.scope.tooltip':
    '부서 범위에는 하위 부서가 포함됩니다. 범위와 통화는 생성 후 변경할 수 없습니다',
  'pages.cost.budget.form.currency.tooltip':
    '이 통화의 청구서만 집계하며 다른 통화는 환산하지 않습니다. 범위가 청구서 계정이면 계정의 통화를 따릅니다',
  'pages.cost.budget.form.amount': '한도액',
  'pages.cost.budget.form.period.tooltip':
    '월별은 역월, 분기별은 역분기, 연별은 역연입니다. 한도액은 한 주기 기준입니다. 생성 후 변경할 수 없습니다',
  'pages.cost.budget.form.amount.rule':
    '0보다 큰 금액을 입력하세요. 정수는 최대 12자리, 소수는 최대 6자리입니다',
  'pages.cost.budget.form.thresholds.tooltip':
    '예산에 대한 백분율입니다. 실제 금액이 어느 단계를 넘으면 한 번 알립니다. 한 번에 여러 단계를 넘으면 가장 높은 단계만, 같은 기간 같은 단계는 한 번만 알립니다',
  'pages.cost.budget.form.thresholds.placeholder':
    '백분율을 입력하고 Enter를 누르세요(예: 80)',
  'pages.cost.budget.form.thresholds.rule':
    '최대 {count}단계, 각 단계는 1에서 {max} 사이의 정수입니다',
  'pages.cost.budget.form.forecast.tooltip':
    '기말 예측이 예산을 초과하는데 실제는 아직 예산에 미치지 못할 때 미리 한 번 알립니다',
  'pages.cost.budget.form.notifyUsers': '알림 대상',
  'pages.cost.budget.form.notifyUsers.tooltip':
    "최대 20명. 비워 두면 알림 센터 라우팅 '成本预算告警'이(가) 대상을 정합니다",
  'pages.cost.budget.form.notifyUsers.placeholder': '사용자 검색 후 선택',
  'pages.cost.alloc.unallocated.title': '미배부 분석',
  'pages.cost.alloc.unallocated.summary':
    '{start} ~ {end} 미배부 {total}, 전체 비용의 {share}, {resources}개 리소스가 해당합니다.',
  'pages.cost.alloc.unallocated.empty':
    '{start} ~ {end}에 미배부 비용이 없습니다.',
  'pages.cost.alloc.unallocated.by.account': '청구서 계정별',
  'pages.cost.alloc.unallocated.by.service': '제품별',
  'pages.cost.alloc.unallocated.by.region': '리전별',
  'pages.cost.alloc.unallocated.amount': '미배부 금액',
  'pages.cost.alloc.unallocated.share': '비율',
  'pages.cost.alloc.unallocated.resources': '금액이 가장 큰 미배부 리소스',
  'pages.cost.alloc.unallocated.column.resource': '리소스',
  'pages.cost.alloc.unallocated.column.service': '제품',
  'pages.cost.alloc.unallocated.column.region': '리전',
  'pages.cost.alloc.unallocated.column.account': '청구서 계정',
  'pages.cost.alloc.unallocated.noResource': '개별 리소스에 귀속되지 않은 비용',
  'pages.cost.alloc.unallocated.tags': '이 리소스들의 클라우드 태그 키',
  'pages.cost.alloc.unallocated.tags.hint':
    "괄호 안은 이 태그 키를 가진 미배부 리소스 수입니다. 클릭하면 '값 있음'으로 규칙을 만들고, 이후 값별로 다른 부서에 배부하도록 변경할 수 있습니다",
  'pages.cost.alloc.unallocated.createRule': '이 항목으로 규칙 만들기',
  'pages.cost.alloc.create.title': '배부 규칙 생성',
  'pages.cost.alloc.edit.title': '배부 규칙 편집',
  'pages.cost.alloc.column.priority': '우선순위',
  'pages.cost.alloc.column.name': '이름',
  'pages.cost.alloc.column.conditions': '조건',
  'pages.cost.alloc.column.dept': '배부 대상 부서',
  'pages.cost.alloc.column.resourceCount': '귀속 리소스 수',
  'pages.cost.alloc.column.resourceCount.tooltip':
    '현재 이 규칙에 귀속된 리소스 수',
  'pages.cost.alloc.deptDeleted': '부서가 삭제됨',
  'pages.cost.alloc.applying':
    '규칙이 변경되어 기존 리소스에 적용 중입니다. 완료될 때까지 보고서의 부서 귀속은 이전 상태입니다',
  'pages.cost.alloc.intro.title': '리소스는 규칙에 따라 부서에 귀속됩니다',
  'pages.cost.alloc.intro.match':
    "규칙은 우선순위가 작은 것부터 하나씩 비교하며 처음 일치하는 것이 적용됩니다. 어느 것에도 해당되지 않는 리소스가 '미배부'입니다.",
  'pages.cost.alloc.intro.apply':
    '규칙을 만들거나 수정·삭제하면 백그라운드가 기존 리소스를 다시 계산하고 과거 청구서도 새 귀속으로 다시 집계합니다.',
  'pages.cost.alloc.intro.state':
    '현재 미배부 리소스는 {unallocated}개입니다. 최근 적용은 {time}에 완료되었습니다.',
  'pages.cost.alloc.changeNote':
    '변경하면 백그라운드가 기존 리소스를 다시 계산하고 과거 청구서도 새 귀속으로 다시 집계합니다.',
  'pages.cost.alloc.disable.title': '이 규칙을 비활성화할까요?',
  'pages.cost.alloc.delete.title': '이 규칙을 삭제할까요?',
  'pages.cost.alloc.field.account': '청구서 계정',
  'pages.cost.alloc.field.sub_account': '하위 계정',
  'pages.cost.alloc.field.service': '제품 코드',
  'pages.cost.alloc.field.region': '리전',
  'pages.cost.alloc.field.project': '프로젝트 / 리소스 그룹',
  'pages.cost.alloc.field.resource_id': '리소스 식별자',
  'pages.cost.alloc.field.resource_name': '리소스 이름',
  'pages.cost.alloc.field.tag': '클라우드 태그',
  'pages.cost.alloc.field.ci_env': 'CMDB 환경',
  'pages.cost.alloc.field.ci_owner': 'CMDB 담당자',
  'pages.cost.alloc.field.ci_tag': 'CMDB 태그',
  'pages.cost.alloc.field.ci_model': 'CMDB 모델',
  'pages.cost.alloc.op.in': '다음 중 하나와 같음',
  'pages.cost.alloc.op.prefix': '다음 중 하나로 시작',
  'pages.cost.alloc.op.exists': '값 있음',
  'pages.cost.alloc.form.priority.tooltip':
    '1에서 10000 사이이며 숫자가 작을수록 먼저 일치합니다. 같으면 생성 시각 순입니다',
  'pages.cost.alloc.form.dept.tooltip':
    '일치한 리소스는 이 부서로 귀속됩니다. 부서의 비용 화면에는 하위 부서가 포함됩니다',
  'pages.cost.alloc.column.shareMode': '배부 방식',
  'pages.cost.alloc.column.shares': '공유 부서',
  'pages.cost.alloc.share.single': '단일 부서',
  'pages.cost.alloc.share.fixed': '고정 비율',
  'pages.cost.alloc.share.proportional': '직접 비용 비율',
  'pages.cost.alloc.form.shareMode.tooltip':
    '단일 부서: 일치한 리소스 전체가 하나의 부서로 귀속됩니다. 고정 비율: 가중치로 여러 부서에 나눕니다. 직접 비용 비율: 같은 계정·같은 청구 달에 이 부서들이 단독 귀속 리소스를 갖고 있으면 그 비용 비율로 나누고, 모두 없으면 균등하게 나눕니다',
  'pages.cost.alloc.form.shares.fixed.tooltip':
    '2~20개 부서, 가중치 1~10000. 각 부서의 배분 비율 = 가중치 ÷ 가중치 합계',
  'pages.cost.alloc.form.shares.proportional.tooltip':
    '2~20개 부서. 각 청구 달마다 같은 청구서 계정에서 단독 귀속 리소스의 비용 비율로 나누고, 그 달에 직접 비용이 없으면 균등하게 나눕니다',
  'pages.cost.alloc.form.shares.dept.placeholder': '부서 선택',
  'pages.cost.alloc.form.shares.weight': '가중치',
  'pages.cost.alloc.form.shares.percent': '{percent}%',
  'pages.cost.alloc.form.shares.add': '부서 추가',
  'pages.cost.alloc.form.shares.count':
    '공유 규칙에는 2~{max}개 부서가 필요합니다',
  'pages.cost.alloc.form.shares.dept': '모든 행에서 부서를 선택해야 합니다',
  'pages.cost.alloc.form.shares.duplicate': '부서는 중복될 수 없습니다',
  'pages.cost.alloc.form.shares.weightRange':
    '가중치는 1~{weightMax} 사이여야 합니다',
  'pages.cost.alloc.form.conditions.tooltip':
    '1~10개 조건이 모두 만족되어야 일치합니다. 한 조건의 여러 값은 하나라도 맞으면 되고 값은 대소문자를 구분합니다. CMDB 유형 속성은 청구서 리소스를 클라우드의 리소스 식별자로 연결한 CMDB 리소스에서 가져옵니다',
  'pages.cost.alloc.form.field': '속성 선택',
  'pages.cost.alloc.form.tagKey': '태그 키',
  'pages.cost.alloc.form.values':
    '값을 입력하고 Enter를 누르세요. 여러 개 입력할 수 있습니다',
  'pages.cost.alloc.form.addCondition': '조건 추가',
  'pages.cost.alloc.form.rule.none': '조건을 하나 이상 추가하세요',
  'pages.cost.alloc.form.rule.field': '모든 조건에 대해 속성을 선택하세요',
  'pages.cost.alloc.form.rule.key':
    '클라우드 태그 조건에는 태그 키가 필요합니다',
  'pages.cost.alloc.form.rule.empty':
    "'다음 중 하나와 같음', '다음 중 하나로 시작'에는 값이 하나 이상 필요합니다",
  'pages.cost.alloc.form.rule.tooMany': '각 조건의 값은 최대 {max}개입니다',
  'pages.cost.alloc.form.rule.tooLong': '각 값은 최대 {len}자입니다',
  'pages.cost.alloc.preview': '일치 미리보기',
  'pages.cost.alloc.preview.result':
    '{resources}개 리소스 일치({scanned}개 검사)',
  'pages.cost.alloc.preview.truncated':
    '리소스가 너무 많아 일부만 검사했습니다. 실제 일치 수는 더 많을 수 있습니다.',
  'pages.cost.alloc.preview.samples': '예시(제품 / 리소스 식별자):',
  'pages.cost.alloc.preview.note':
    '미리보기는 이 조건만 평가하며 앞선 규칙은 고려하지 않습니다.',
  'pages.cost.account.create.title': '청구서 계정 생성',
  'pages.cost.account.edit.title': '청구서 계정 편집',
  'pages.cost.account.created':
    '생성되었습니다. 청구서는 시작일부터 백필됩니다',
  'pages.cost.account.keyword': '이름 또는 AccessKey ID',
  'pages.cost.account.secretSaved': '시크릿 저장됨',
  'pages.cost.account.column.name': '이름',
  'pages.cost.account.column.provider': '클라우드 제공업체',
  'pages.cost.account.column.lastStatus': '최근 가져오기',
  'pages.cost.account.column.lastSyncTime': '가져오기 시각',
  'pages.cost.account.column.lastBillDay': '최신 과금일',
  'pages.cost.account.column.lastBillDay.tooltip':
    '저장된 최신 과금일입니다. 하루는 베이징 시간 기준으로 나뉩니다',
  'pages.cost.account.column.missingDays': '결손 일수',
  'pages.cost.account.column.missingDays.tooltip':
    '최근 62일(최근 2일 제외) 중 청구서 가져오기에 성공하지 못한 날의 수입니다. 시스템이 자동으로 보완하며 수동으로 다시 가져올 수도 있습니다',
  'pages.cost.account.missing.range': '결손 범위 {first} ~ {last}',
  'pages.cost.account.action.fillGaps': '결손 보완',
  'pages.cost.account.column.pendingTasks': '대기 중인 작업',
  'pages.cost.account.action.test': '자격 증명 테스트',
  'pages.cost.account.action.sync': '청구서 다시 가져오기',
  'pages.cost.account.action.import': '청구서 가져오기',
  'pages.cost.account.action.tasks': '가져오기 기록',
  'pages.cost.account.action.checks': '월간 대조',
  'pages.cost.account.test.running': '자격 증명을 테스트하는 중…',
  'pages.cost.account.test.ok':
    '자격 증명을 사용할 수 있으며 청구서를 읽을 수 있습니다',
  'pages.cost.account.test.failed': '자격 증명 테스트 실패',
  'pages.cost.account.disable.title':
    "'{name}' 청구서 계정을 비활성화하시겠습니까?",
  'pages.cost.account.disable.description':
    '비활성화하면 더 이상 정기적으로 청구서를 가져오지 않습니다. 기존 데이터는 유지됩니다.',
  'pages.cost.account.delete.title': "'{name}' 청구서 계정을 삭제하시겠습니까?",
  'pages.cost.account.delete.description':
    '모든 청구서 데이터가 함께 삭제되며 되돌릴 수 없습니다. 예산에서 참조 중인 계정은 삭제할 수 없습니다.',
  'pages.cost.account.form.provider.tooltip':
    "Alibaba Cloud와 Tencent Cloud는 API로 가져옵니다. 다른 클라우드와 오프라인 청구서는 '파일 가져오기'를 선택하세요. 생성 후 변경할 수 없습니다",
  'pages.cost.account.form.hint.aliyun':
    '청구서 읽기 전용 권한 AliyunBSSReadOnlyAccess가 필요합니다. 읽기 전용 하위 계정을 따로 만드는 것을 권장합니다.',
  'pages.cost.account.form.hint.tencent':
    '청구서 읽기 전용 권한 QCloudFinanceBillReadOnlyAccess가 필요합니다. 읽기 전용 하위 계정을 따로 만드는 것을 권장합니다.',
  'pages.cost.account.form.hint.aws':
    '국제 사이트 계정입니다. 하위 계정에는 IAM 권한 ce:GetCostAndUsage가 필요합니다. Cost Explorer API는 호출 횟수로 과금됩니다(회당 0.01달러). 명세는 서비스와 연결 계정 기준으로 집계되며 리소스 식별자, 리전, 태그는 없습니다',
  'pages.cost.account.form.hint.huawei':
    '중국 사이트 계정입니다. 하위 계정에는 권한 BSS Finance ReadOnlyAccess(비용 센터 읽기 전용)가 필요합니다',
  'pages.cost.account.form.hint.file':
    "파일 가져오기 계정에는 자격 증명이 없고 자동으로 가져오지도 않습니다. 생성 후 목록에서 '청구서 가져오기'로 FOCUS 열 이름의 CSV를 업로드하세요.",
  'pages.cost.account.form.secret.kept':
    '저장되어 있습니다. 비워 두면 수정하지 않습니다',
  'pages.cost.account.form.secret.required': '시크릿을 입력하세요',
  'pages.cost.account.form.secret.keyChanged':
    'AccessKey ID를 변경했으므로 시크릿을 다시 입력해야 합니다',
  'pages.cost.account.form.currency.tooltip':
    '청구서의 통화입니다. 세 자리 대문자 알파벳. 생성 후 변경할 수 없으며 서로 다른 통화의 비용은 따로 집계되고 환산하지 않습니다',
  'pages.cost.account.form.syncFrom': '시작일',
  'pages.cost.account.form.syncFrom.tooltip':
    '이 날부터 청구서를 백필합니다. 최대 {months}개월 전까지 거슬러 갈 수 있습니다. 비워 두면 지난달 1일부터 시작합니다. 생성 후 변경할 수 없습니다',
  'pages.cost.account.form.syncFrom.placeholder': '기본값은 지난달 1일',
  'pages.cost.account.form.enabled.tooltip':
    '비활성화하면 더 이상 정기적으로 청구서를 가져오지 않습니다. 기존 데이터는 유지됩니다',
  'pages.cost.account.sync.title': '청구서 다시 가져오기: {name}',
  'pages.cost.account.sync.range': '과금일 범위',
  'pages.cost.account.sync.range.required': '과금일 범위를 선택하세요',
  'pages.cost.account.sync.hint':
    '시작일 {from}보다 이르지 않고 어제보다 늦지 않아야 하며 최대 {days}일입니다. 다시 가져오기는 하루 단위로 치환되므로 이중 계산되지 않습니다. 이미 대기 중인 날은 중복 등록되지 않습니다.',
  'pages.cost.account.sync.done': '{count}개 가져오기 작업을 등록했습니다',
  'pages.cost.account.import.title': '청구서 가져오기: {name}',
  'pages.cost.account.import.intro':
    'FOCUS 열 이름의 CSV(UTF-8, 최대 32 MiB)를 업로드합니다. 통화는 {currency}여야 합니다. 먼저 검증하고 확인해야만 기록하며, 한 줄이라도 올바르지 않으면 전체가 거부됩니다.',
  'pages.cost.account.import.format': '파일 형식 설명 보기',
  'pages.cost.account.import.pick': 'CSV 파일 선택',
  'pages.cost.account.import.tooLarge':
    '파일이 비어 있거나 {size}을(를) 초과했습니다',
  'pages.cost.account.import.failed': '요청이 실패했습니다. 다시 시도하세요',
  'pages.cost.account.import.rejected':
    '파일이 검증을 통과하지 못해 아무것도 기록되지 않았습니다',
  'pages.cost.account.import.rows': '데이터 행 수',
  'pages.cost.account.import.days': '과금일 수',
  'pages.cost.account.import.period': '과금일 기간',
  'pages.cost.account.import.lines': '병합 후 명세 행 수',
  'pages.cost.account.import.replaceNote':
    '확인하면 파일에 있는 각 과금일이 하루 단위로 치환됩니다. 해당 날짜의 기존 청구서는 파일을 따릅니다.',
  'pages.cost.account.import.confirm': '가져오기 확인',
  'pages.cost.account.import.done':
    '가져오기 완료: {days}개 과금일, {lines}행 명세',
  'pages.cost.task.title': '가져오기 기록: {name}',
  'pages.cost.task.column.billingDay': '과금일',
  'pages.cost.task.column.reason': '사유',
  'pages.cost.task.column.attempts': '시도 횟수',
  'pages.cost.task.column.lineCount': '명세 행 수',
  'pages.cost.task.column.lastError': '실패 사유',
  'pages.cost.task.column.doneTime': '종료 시각',
  'pages.cost.check.title': '월간 대조: {name}',
  'pages.cost.check.intro':
    '달이 끝나고 그 달에 대기 중인 가져오기 작업이 없으면, 클라우드 제공업체가 제시한 그 달 전체의 지불 금액과 플랫폼 명세 합계를 비교합니다. 차액이 1통화 단위 또는 1만분의 1을 넘지 않으면 일치로 봅니다.',
  'pages.cost.check.column.month': '월',
  'pages.cost.check.column.providerTotal': '클라우드 제공업체 월간 금액',
  'pages.cost.check.column.lineTotal': '플랫폼 명세 합계',
  'pages.cost.check.column.message': '설명',
  'pages.cost.check.column.checkTime': '대조 시각',
  'pages.cost.advisor.restricted':
    '속하거나 담당하는 부서 명의로 귀속된 리소스만 표시합니다',
  'pages.cost.advisor.lastScan': '최근 스캔 {time}, 매시 스캔합니다',
  'pages.cost.advisor.neverScanned':
    '아직 스캔한 적이 없습니다. 플랫폼은 매시 CMDB의 클라우드 리소스를 스캔합니다',
  'pages.cost.advisor.summary.expiring': '만료 임박',
  'pages.cost.advisor.summary.expiring.tooltip':
    '정액제 리소스가 가장 큰 사전 일수 이내에 만료되거나 이미 만료된 경우입니다. 대기 중인 항목만 집계합니다',
  'pages.cost.advisor.summary.expiring.extra':
    '7일 이내 {soon} · 만료됨 {expired}',
  'pages.cost.advisor.summary.idle': '유휴 리소스',
  'pages.cost.advisor.summary.idleCost': '유휴 리소스 최근 30일 비용',
  'pages.cost.advisor.summary.idleCost.tooltip':
    '청구서에서 이 유휴 리소스의 최근 30일 지불 금액 합계입니다. 통화가 여러 개이면 비용이 가장 큰 통화만 집계합니다. 청구서에서 찾을 수 없는 리소스는 포함하지 않습니다',
  'pages.cost.advisor.summary.observing': '관찰 중',
  'pages.cost.advisor.summary.observing.tooltip':
    '유휴로 발견되었지만 아직 관찰 일수에 도달하지 않은 리소스로, 지금은 나열하지 않습니다',
  'pages.cost.advisor.tab.expiring': '만료 임박',
  'pages.cost.advisor.tab.idle': '유휴 리소스',
  'pages.cost.advisor.status.open': '대기 중',
  'pages.cost.advisor.status.ignored': '무시됨',
  'pages.cost.advisor.kind.expiring': '만료 임박',
  'pages.cost.advisor.kind.disk': '마운트되지 않은 클라우드 디스크',
  'pages.cost.advisor.kind.eip': '바인딩되지 않은 탄력적 공인 IP',
  'pages.cost.advisor.kind.host': '종료된 클라우드 호스트',
  'pages.cost.advisor.kind.lowUtil': '저사용률 클라우드 호스트',
  'pages.cost.advisor.model.cloud_host': '클라우드 호스트',
  'pages.cost.advisor.model.cloud_database': '클라우드 데이터베이스',
  'pages.cost.advisor.model.cloud_disk': '클라우드 디스크',
  'pages.cost.advisor.model.cloud_eip': '탄력적 공인 IP',
  'pages.cost.advisor.chargeType.prepaid': '정액제',
  'pages.cost.advisor.chargeType.postpaid': '종량제',
  'pages.cost.advisor.chargeType.spot': '스팟',
  'pages.cost.advisor.chargeType.other': '기타',
  'pages.cost.advisor.keyword': '리소스 이름 또는 클라우드 리소스 ID',
  'pages.cost.advisor.column.name': '리소스 이름',
  'pages.cost.advisor.column.type': '유형',
  'pages.cost.advisor.column.externalId': '클라우드 리소스 ID',
  'pages.cost.advisor.column.state': '상태',
  'pages.cost.advisor.column.state.tooltip':
    '클라우드 제공업체가 반환한 상태 원문',
  'pages.cost.advisor.column.chargeType': '결제 방식',
  'pages.cost.advisor.column.expireTime': '만료 시각',
  'pages.cost.advisor.column.idleDays': '유휴 기간',
  'pages.cost.advisor.column.idleDays.tooltip':
    '플랫폼이 처음 유휴로 판단한 시점부터 계산합니다',
  'pages.cost.advisor.column.util': 'CPU 사용률',
  'pages.cost.advisor.column.util.tooltip':
    '저사용률 클라우드 호스트: 최근 스캔 시점의 모니터링에서 최근 며칠의 평균 CPU 사용률',
  'pages.cost.advisor.column.monthlyCost': '최근 30일 비용',
  'pages.cost.advisor.column.monthlyCost.tooltip':
    '청구서에서 이 리소스의 최근 30일 지불 금액입니다. 청구서에 이 리소스가 없으면 표시하지 않습니다',
  'pages.cost.advisor.column.owner': '담당자',
  'pages.cost.advisor.column.ignoreReason': '무시 사유',
  'pages.cost.advisor.column.ignoreTime': '무시 시각',
  'pages.cost.advisor.days': '{days}일',
  'pages.cost.advisor.daysLeft': '{days}일 남음',
  'pages.cost.advisor.expireToday': '1일 미만',
  'pages.cost.advisor.expired': '만료 후 {days}일',
  'pages.cost.advisor.action.ignore': '무시',
  'pages.cost.advisor.action.restore': '무시 해제',
  'pages.cost.advisor.ignore.title': '무시: {name}',
  'pages.cost.advisor.ignore.description':
    "무시하면 이 항목은 집계에도 알림에도 포함되지 않으며 '무시됨'에서 해제할 수 있습니다. 리소스가 정상으로 돌아와 다시 나타나면 새로 나열됩니다.",
  'pages.cost.advisor.ignore.placeholder':
    '비워 둬도 됩니다(예: 유지하기로 확인함)',
  'pages.cost.advisor.ignore.done': '무시했습니다',
  'pages.cost.advisor.restore.done': '무시를 해제했습니다',
  'pages.cost.advisor.setting.title': '설정',
  'pages.cost.advisor.setting.kinds': '활성화할 유형',
  'pages.cost.advisor.setting.kinds.tooltip':
    '선택하지 않은 유형은 표시하지도 알리지도 않습니다',
  'pages.cost.advisor.setting.expireDays': '만료 사전 일수',
  'pages.cost.advisor.setting.expireDays.tooltip':
    '가장 큰 단계 이내에 만료하면 나열하고, 단계를 넘을 때마다 한 번 알립니다. 입력 후 Enter로 추가합니다',
  'pages.cost.advisor.setting.expireDays.placeholder': '예: 30, 7, 1',
  'pages.cost.advisor.setting.expireDays.rule':
    '1에서 {max} 사이의 정수를 1~{count}개 입력하세요. 중복할 수 없습니다',
  'pages.cost.advisor.setting.idleDays': '유휴 관찰 일수',
  'pages.cost.advisor.setting.idleDays.tooltip':
    '연속으로 이 일수만큼 유휴이면 나열하고 알립니다. 0은 발견 즉시 나열입니다',
  'pages.cost.advisor.setting.idleDays.rule':
    '0에서 {max} 사이의 정수를 입력하세요',
  'pages.cost.advisor.setting.notify': '매일 알림',
  'pages.cost.advisor.setting.notify.tooltip':
    '하루 최대 한 통, 오전 9시 이후 발송합니다. 새로 단계를 넘은 만료 리소스와 새로 나열된 유휴 리소스만 알립니다',
  'pages.cost.advisor.setting.notifyUsers': '알림 대상',
  'pages.cost.advisor.setting.notifyUsers.tooltip':
    "최대 20명. 비워 두면 알림 라우팅 '到期与闲置提醒'이(가) 정합니다",
  'pages.cost.advisor.setting.util.title': '저사용률 클라우드 호스트',
  'pages.cost.advisor.setting.util.datasource': '모니터링 데이터 소스',
  'pages.cost.advisor.setting.util.datasource.tooltip':
    "모니터링 센터에서 활성화된 Prometheus 호환 데이터 소스입니다. 선택하지 않으면 저사용률을 식별하지 않습니다. '저사용률 클라우드 호스트'를 선택했으면 반드시 선택해야 합니다",
  'pages.cost.advisor.setting.util.datasource.placeholder': '식별 안 함',
  'pages.cost.advisor.setting.util.datasource.rule':
    "'저사용률 클라우드 호스트'를 활성화하려면 먼저 모니터링 데이터 소스를 선택하세요",
  'pages.cost.advisor.setting.util.percent': 'CPU 임계값',
  'pages.cost.advisor.setting.util.percent.tooltip':
    '최근 며칠의 평균 CPU 사용률이 이 백분율보다 낮으면 저사용률로 봅니다. 1~100',
  'pages.cost.advisor.setting.util.days': '볼 최근 일수',
  'pages.cost.advisor.setting.util.days.tooltip':
    '최근 이 일수의 평균을 사용합니다. 1~30. 식의 {days}는 이 숫자로 바뀝니다',
  'pages.cost.advisor.setting.util.expr': 'PromQL 표현식',
  'pages.cost.advisor.setting.util.expr.tooltip':
    '호스트마다 한 개 시리즈를 반환하며 값은 CPU 사용률 백분율입니다. 비워 두면 내장 식(node_exporter의 node_cpu_seconds_total)을 사용합니다',
  'pages.cost.advisor.setting.util.label': '호스트 주소 레이블',
  'pages.cost.advisor.setting.util.label.tooltip':
    '시리즈에서 호스트 주소를 나타내는 레이블입니다. 값은 10.0.0.5 또는 10.0.0.5:9100 형태이며 CMDB 클라우드 호스트의 내부망 / 공인 IP와 대조합니다. 기본값은 instance',
  'pages.cost.advisor.setting.util.label.rule':
    '레이블 이름은 영문자, 숫자, 밑줄만 사용할 수 있고 숫자로 시작할 수 없습니다',
  'pages.cost.period.title': '청구 기간',
  'pages.cost.period.intro':
    '한 달을 잠그면 금액과 부서 귀속이 확정됩니다: 다시 가져오기와 가져오기를 받지 않고 이후 규칙이나 리소스 속성 변화의 영향도 받지 않습니다. 잠금을 해제하면 현재 규칙으로 다시 계산합니다.',
  'pages.cost.period.lockedCount': '{count}개월 잠김',
  'pages.cost.period.empty': '아직 끝난 달이 없습니다',
  'pages.cost.period.column.month': '월',
  'pages.cost.period.column.totals': '금액',
  'pages.cost.period.column.checks': '잠금 전 검사',
  'pages.cost.period.status.locked': '잠김',
  'pages.cost.period.status.open': '잠기지 않음',
  'pages.cost.period.noBills': '청구서 없음',
  'pages.cost.period.ready': '잠글 수 있음',
  'pages.cost.period.warn.missing': '{count}계정일 결손',
  'pages.cost.period.warn.mismatch': '{count}개 계정 대조 불일치',
  'pages.cost.period.warn.pending': '{count}개 작업 대기 중',
  'pages.cost.period.action.lock': '잠금',
  'pages.cost.period.action.unlock': '잠금 해제',
  'pages.cost.period.blocked.applying':
    '배부 규칙을 다시 적용 중입니다. 완료 후 잠글 수 있습니다',
  'pages.cost.period.blocked.pending':
    '이 달에 가져오기 작업이 아직 대기 중입니다. 완료 후 잠글 수 있습니다',
  'pages.cost.period.lock.title': '{month} 잠금',
  'pages.cost.period.lock.description':
    '잠그면 이 달은 다시 가져오기와 청구서 가져오기를 할 수 없고 귀속도 더 이상 변하지 않습니다. 변경하려면 먼저 잠금을 해제해야 합니다.',
  'pages.cost.period.lock.note': '메모',
  'pages.cost.period.lock.note.placeholder': '예: 재무가 대조 완료',
  'pages.cost.period.locked':
    '{month}을(를) 잠갔습니다. {resources}개 리소스의 귀속을 확정했습니다',
  'pages.cost.period.unlock.title': '{month}의 잠금을 해제할까요?',
  'pages.cost.period.unlock.description':
    '잠금을 해제하면 이 달은 현재 배부 규칙으로 다시 귀속되며 금액도 이후 다시 가져오기에 따라 변합니다.',
  'pages.cost.period.unlocked':
    '{month}의 잠금을 해제했습니다. 현재 규칙으로 다시 계산하는 중입니다',
  'pages.cost.ci.title': '비용',
  'pages.cost.overview.anomalies':
    '이번 달에 대기 중인 비용 이상 {count}건이 있습니다',
  'pages.cost.overview.anomalies.link': '비용 이상 보기',
  'pages.cost.overview.drill': '이 항목의 명세를 리소스 비용에서 보기',
  'pages.cost.overview.compare': '기간 비교',
  'pages.cost.overview.compare.previous': '이전 기간',
  'pages.cost.overview.compare.lastMonth': '지난달 동기간',
  'pages.cost.overview.compare.lastYear': '작년 동기간',
  'pages.cost.overview.compare.summary':
    '이번 기간 {start} ~ {end} 합계 {total}, 비교 기간 {baseStart} ~ {baseEnd} 합계 {baseTotal}, 변화',
  'pages.cost.overview.compare.baseAmount': '비교 기간 금액',
  'pages.cost.overview.compare.delta': '증감액',
  'pages.cost.anomaly.restricted':
    '속하거나 담당하는 부서 명의의 비용 이상만 표시합니다(부서 차원)',
  'pages.cost.anomaly.lastDetect': '{day}까지 검출했습니다. 매시 검출합니다',
  'pages.cost.anomaly.neverDetected':
    '아직 검출한 적이 없습니다: 청구서가 들어온 후 매시 검출합니다',
  'pages.cost.anomaly.openCount': '범위 내 대기 {count}건',
  'pages.cost.anomaly.status.open': '대기 중',
  'pages.cost.anomaly.status.handled': '처리됨',
  'pages.cost.anomaly.direction.up': '상승',
  'pages.cost.anomaly.direction.down': '하락',
  'pages.cost.anomaly.column.day': '과금일',
  'pages.cost.anomaly.column.dim': '차원',
  'pages.cost.anomaly.column.name': '대상',
  'pages.cost.anomaly.column.actual': '당일 금액',
  'pages.cost.anomaly.column.expected': '기준선',
  'pages.cost.anomaly.column.expected.tooltip':
    '이전 며칠(설정의 기준선 일수) 일금액의 중앙값',
  'pages.cost.anomaly.column.deviation': '편차',
  'pages.cost.anomaly.deviation.noBaseline': '기준선이 0',
  'pages.cost.anomaly.column.detectTime': '검출 시각',
  'pages.cost.anomaly.column.handleNote': '처리 설명',
  'pages.cost.anomaly.column.handleTime': '처리 시각',
  'pages.cost.anomaly.drill': '이 날의 명세를 리소스 비용에서 보기',
  'pages.cost.anomaly.action.handle': '처리됨으로 표시',
  'pages.cost.anomaly.action.reopen': '다시 열기',
  'pages.cost.anomaly.handle.title': '처리됨으로 표시: {name}',
  'pages.cost.anomaly.handle.description':
    '{day} 당일 {actual}, 기준선 {expected}. 처리됨으로 표시하면 이 항목은 대기 중에 포함되지 않고 개요의 안내에도 나타나지 않습니다.',
  'pages.cost.anomaly.handle.placeholder':
    '비워 둬도 됩니다(예: 정액제 호스트 3대 추가)',
  'pages.cost.anomaly.handle.done': '처리됨으로 표시했습니다',
  'pages.cost.anomaly.reopen.done': '다시 열었습니다',
  'pages.cost.anomaly.setting.title': '설정',
  'pages.cost.anomaly.setting.enabled': '검출 활성화',
  'pages.cost.anomaly.setting.enabled.tooltip':
    '끄면 새로운 과금일을 검출하지 않습니다. 이미 검출된 이상은 유지됩니다',
  'pages.cost.anomaly.setting.dims': '검출할 차원',
  'pages.cost.anomaly.setting.dims.tooltip':
    '각 차원을 값별로 검출합니다: 제품은 제품 코드, 부서는 귀속 부서(미배부 포함), 청구서 계정은 계정별',
  'pages.cost.anomaly.setting.baselineDays': '기준선 일수',
  'pages.cost.anomaly.setting.baselineDays.tooltip':
    '당일 금액을 이 일수만큼 이전 날짜들의 일금액 중앙값과 비교합니다. 일수가 많을수록 안정적이지만 점진적 상승에는 둔감합니다',
  'pages.cost.anomaly.setting.thresholdPercent': '편차 임계값',
  'pages.cost.anomaly.setting.thresholdPercent.tooltip':
    '당일 금액이 기준선보다 이 백분율 이상 높거나 낮을 때 이상으로 봅니다',
  'pages.cost.anomaly.setting.range.rule':
    '{min}에서 {max} 사이의 정수를 입력하세요',
  'pages.cost.anomaly.setting.minAmount': '최소 차액',
  'pages.cost.anomaly.setting.minAmount.tooltip':
    '당일 금액과 기준선의 차액이 이 값 이상일 때 이상으로 보고, 작은 금액의 변동을 무시합니다. 통화 원래 값으로 비교하며 환산하지 않습니다',
  'pages.cost.anomaly.setting.minAmount.rule':
    '0 이상의 금액을 입력하세요. 소수는 최대 6자리입니다',
  'pages.cost.anomaly.setting.notify': '이상 알림',
  'pages.cost.anomaly.setting.notify.tooltip':
    '새 이상을 검출하면 요약 알림 한 통을 보냅니다. 하루 최대 한 통입니다',
  'pages.cost.anomaly.setting.notifyUsers.tooltip':
    "최대 20명. 비워 두면 알림 라우팅 '成本异常提醒'이(가) 정합니다",
  'pages.cost.digest.create.title': '보고서 계획 생성',
  'pages.cost.digest.edit.title': '보고서 계획 편집',
  'pages.cost.digest.column.period': '주기',
  'pages.cost.digest.period.weekly': '매주',
  'pages.cost.digest.period.monthly': '매월',
  'pages.cost.digest.column.recipients': '수신자',
  'pages.cost.digest.column.recipients.tooltip':
    "수신자를 지정하지 않으면 알림 라우팅 '定期成本报告'이(가) 정합니다",
  'pages.cost.digest.recipients.count': '{count}명',
  'pages.cost.digest.recipients.route': '알림 라우팅 따름',
  'pages.cost.digest.column.lastPeriod': '최근 발송',
  'pages.cost.digest.neverSent': '아직 보낸 적 없음',
  'pages.cost.digest.column.next': '다음',
  'pages.cost.digest.column.next.tooltip':
    '주간 보고서는 기간 종료 후 2일째에, 월간 보고서는 다음 달 7일에 발송합니다. 모두 오전 9시 이후입니다(베이징 시간)',
  'pages.cost.digest.next.period': '기간 시작 {period}',
  'pages.cost.digest.action.send': '지금 보내기',
  'pages.cost.digest.send.title': '지금 보내기: {name}',
  'pages.cost.digest.send.description':
    '가장 최근에 끝난 기간을 지금 한 번 보냅니다. 정기 발송에는 영향을 주지 않습니다.',
  'pages.cost.digest.send.done': '{period} 보고서를 보냈습니다',
  'pages.cost.digest.disable.title': '이 보고서 계획을 비활성화할까요?',
  'pages.cost.digest.disable.description':
    '비활성화하면 보내지 않습니다. 다시 활성화하면 다음 기간부터 이어집니다.',
  'pages.cost.digest.delete.title': '이 보고서 계획을 삭제할까요?',
  'pages.cost.digest.delete.description':
    '삭제하면 되돌릴 수 없습니다. 이미 보낸 보고서는 영향을 받지 않습니다.',
  'pages.cost.digest.form.period.tooltip':
    '매주: 월요일부터 일요일, 화요일 발송. 매월: 역월, 다음 달 7일 발송. 주기를 바꾸면 다음 기간부터 다시 시작합니다',
  'pages.cost.digest.form.currency.tooltip': '이 통화의 청구서만 집계합니다',
  'pages.cost.digest.form.scope.tooltip':
    "'전체 비용'은 플랫폼의 모든 청구서를 집계합니다. '부서'는 그 부서(하위 포함) 명의로 귀속된 비용만 집계합니다",
  'pages.cost.digest.form.recipients.tooltip':
    "최대 20명. 비워 두면 알림 라우팅 '定期成本报告'이(가) 정합니다",
  'pages.cost.ci.total': '합계',
  'pages.cost.ci.hint':
    '최근 몇 달의 지불 금액이며 단위는 {currency}입니다. 데이터는 비용 관리의 청구서에서 옵니다.',
};
