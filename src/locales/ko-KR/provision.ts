/** 资源编排：菜单 / 元素权限 / 错误码 / 各页面文案（键以 pages.provision. 开头） */
export default {
  'menu.provision': '리소스 오케스트레이션',
  'menu.provision.stack': '스택',
  'menu.provision.stack-detail': '스택 상세',
  'menu.provision.apply': '리소스 신청',
  'menu.provision.change': '변경 기록',
  'menu.provision.plan': '변경 계획',
  'menu.provision.plan-detail': '변경 계획 상세',
  'menu.provision.run': '실행 기록',
  'menu.provision.run-detail': '실행 상세',
  'menu.provision.pending-state': '미채택 상태',
  'menu.provision.permit': '삭제 허가',
  'menu.provision.template': '템플릿',
  'menu.provision.account': '클라우드 계정',
  'menu.provision.runner': '실행 노드',
  'permission.provision.stack.create': '리소스 신청',
  'permission.provision.stack.update': '스택 편집',
  'permission.provision.stack.delete': '스택 삭제',
  'permission.provision.stack.plan': '변경 제출',
  'permission.provision.stack.destroy': '삭제 시작',
  'permission.provision.stack.check': '대조 및 동기화',
  'permission.provision.stack.outputs': '출력값 보기',
  'permission.provision.plan.approve': '변경 승인',
  'permission.provision.plan.approve_elevated': '변경 상위 승인',
  'permission.provision.plan.withdraw': '본인 변경 철회',
  'permission.provision.plan.withdraw_any': '모든 변경 철회',
  'permission.provision.plan.cancel_run': '대기 중인 실행 취소',
  'permission.provision.plan.stop_run': '실행 중인 작업 중지',
  'permission.provision.plan.pending_state': '미채택 상태 처리',
  'permission.provision.permit.create': '삭제 허가 신청',
  'permission.provision.permit.approve': '삭제 허가 승인',
  'permission.provision.permit.approve_elevated': '삭제 허가 상위 승인',
  'permission.provision.permit.revoke': '삭제 허가 폐기',
  'permission.provision.template.create': '템플릿 생성',
  'permission.provision.template.update': '템플릿 편집 / 활성·비활성',
  'permission.provision.template.delete': '템플릿 삭제',
  'permission.provision.template.version': '템플릿 버전 게시',
  'permission.provision.account.create': '클라우드 계정 생성',
  'permission.provision.account.update': '클라우드 계정 편집 / 일시 중지',
  'permission.provision.account.delete': '클라우드 계정 삭제',
  'permission.provision.account.pause': '디스패치 일시 중지 / 재개',
  'permission.provision.account.recover': '데이터 복구 선언',
  'permission.provision.account.verify': '연결 테스트',
  'permission.provision.runner.create': '실행 노드 등록',
  'permission.provision.runner.update': '실행 노드 편집 / 활성·비활성',
  'permission.provision.runner.delete': '실행 노드 삭제',
  'permission.provision.runner.token': '실행 노드 토큰 재설정',
  'pages.provision.error.PROVISION_NOT_FOUND': '대상이 없거나 삭제되었습니다',
  'pages.provision.error.PROVISION_INVALID_ARGUMENT':
    '매개변수가 올바르지 않습니다',
  'pages.provision.error.PROVISION_NAME_EXISTS': '이름이 이미 사용 중입니다',
  'pages.provision.error.PROVISION_VERSION_CONFLICT':
    '다른 사용자가 수정했습니다. 새로 고친 후 다시 시도하세요',
  'pages.provision.error.PROVISION_SECRET_UNAVAILABLE':
    '암호화 마스터 키가 설정되지 않아 자격 증명이나 민감 변수를 저장할 수 없습니다',
  'pages.provision.error.PROVISION_IN_USE':
    '아직 참조 중이라 삭제할 수 없습니다',
  'pages.provision.error.PROVISION_TEMPLATE_REJECTED':
    '템플릿 버전 검사를 통과하지 못했습니다',
  'pages.provision.error.PROVISION_TEMPLATE_DISABLED':
    '템플릿이 비활성화되었습니다',
  'pages.provision.error.PROVISION_TEMPLATE_NOT_VALIDATED':
    '이 템플릿 버전은 실행기 검증을 통과하지 못해 스택 생성이나 버전 변경에 사용할 수 없습니다',
  'pages.provision.error.PROVISION_VARIABLES_INVALID':
    '변수 값이 올바르지 않습니다',
  'pages.provision.error.PROVISION_REFERENCE_INVALID':
    '스택 간 참조가 올바르지 않습니다',
  'pages.provision.error.PROVISION_STACK_BUSY':
    '스택에 끝나지 않은 실행 또는 계획이 있거나 상태 버전을 복원하는 중입니다. 완료될 때까지 기다리세요',
  'pages.provision.error.PROVISION_STACK_STATE':
    '스택의 현재 상태에서는 이 작업을 할 수 없습니다',
  'pages.provision.error.PROVISION_FENCED':
    '연결이 끊긴 실행이 아직 클라우드 리소스를 변경 중일 수 있습니다. 대기 기간에는 실행할 수 없습니다',
  'pages.provision.error.PROVISION_RUN_STATE':
    '실행의 현재 상태에서는 이 작업을 할 수 없습니다',
  'pages.provision.error.PROVISION_PLAN_STATE':
    '계획의 현재 상태에서는 이 작업을 할 수 없습니다',
  'pages.provision.error.PROVISION_APPROVAL_FORBIDDEN':
    '이 항목을 승인할 수 없습니다',
  'pages.provision.error.PROVISION_ALREADY_VOTED': '이미 의사 표시를 했습니다',
  'pages.provision.error.PROVISION_PERMIT_STATE':
    '삭제 허가의 현재 상태에서는 이 작업을 할 수 없습니다',
  'pages.provision.error.PROVISION_PENDING_STATE_STATE':
    '이 상태는 이미 처리되었습니다',
  'pages.provision.error.PROVISION_CONFIRM_MISMATCH':
    '확인 문구가 일치하지 않습니다',
  'pages.provision.error.PROVISION_FORBIDDEN':
    '이 작업을 할 수 없습니다. 스택이 속한 프로젝트의 멤버가 아니거나 등급이 부족합니다',
  'pages.provision.enum.stackStatus.empty': '비어 있음',
  'pages.provision.enum.stackStatus.synced': '동기화됨',
  'pages.provision.enum.stackStatus.partial': '부분 완료',
  'pages.provision.enum.stackStatus.needs_check': '대조 필요',
  'pages.provision.enum.stackStatus.drifted': '드리프트 발생',
  'pages.provision.enum.stackStatus.destroyed': '삭제됨',
  'pages.provision.enum.tier.standard': '표준',
  'pages.provision.enum.tier.strict': '엄격',
  'pages.provision.enum.layer.network': '네트워크',
  'pages.provision.enum.layer.data': '데이터',
  'pages.provision.enum.layer.compute': '컴퓨팅',
  'pages.provision.enum.layer.other': '기타',
  'pages.provision.enum.runKind.plan': '계획',
  'pages.provision.enum.runKind.apply': '적용',
  'pages.provision.enum.runKind.check': '읽기 전용 대조',
  'pages.provision.enum.runKind.sync': '상태 동기화',
  'pages.provision.enum.runStatus.queued': '대기 중',
  'pages.provision.enum.runStatus.running': '실행 중',
  'pages.provision.enum.runStatus.succeeded': '성공',
  'pages.provision.enum.runStatus.failed': '실패',
  'pages.provision.enum.runStatus.unknown': '결과 알 수 없음',
  'pages.provision.enum.runStatus.canceled': '취소됨',
  'pages.provision.enum.planStatus.blocked': '차단됨',
  'pages.provision.enum.planStatus.pending': '승인 대기',
  'pages.provision.enum.planStatus.approved': '승인됨',
  'pages.provision.enum.planStatus.rejected': '반려됨',
  'pages.provision.enum.planStatus.applying': '적용 중',
  'pages.provision.enum.planStatus.applied': '적용됨',
  'pages.provision.enum.planStatus.failed': '적용 실패',
  'pages.provision.enum.planStatus.void': '무효',
  'pages.provision.enum.planStatus.expired': '만료됨',
  'pages.provision.enum.planStatus.no_changes': '변경 없음',
  'pages.provision.enum.permitStatus.pending': '승인 대기',
  'pages.provision.enum.permitStatus.approved': '승인됨',
  'pages.provision.enum.permitStatus.rejected': '반려됨',
  'pages.provision.enum.permitStatus.used': '사용됨',
  'pages.provision.enum.permitStatus.revoked': '폐기됨',
  'pages.provision.enum.permitStatus.expired': '만료됨',
  'pages.provision.enum.pendingStatus.pending': '처리 대기',
  'pages.provision.enum.pendingStatus.approved': '승인됨, 채택 대기',
  'pages.provision.enum.pendingStatus.adopted': '채택됨',
  'pages.provision.enum.pendingStatus.discarded': '폐기됨',
  'pages.provision.enum.pendingStatus.failed': '채택 실패',
  'pages.provision.enum.action.create': '생성',
  'pages.provision.enum.action.update': '수정',
  'pages.provision.enum.action.replace': '교체',
  'pages.provision.enum.action.delete': '삭제',
  'pages.provision.enum.guardLevel.block': '차단',
  'pages.provision.enum.guardLevel.elevated': '상위 승인',
  'pages.provision.enum.guardLevel.warn': '알림',
  'pages.provision.enum.guardRule.protected_destroy':
    '보호된 리소스를 삭제하거나 교체합니다. 삭제 허가가 필요합니다',
  'pages.provision.enum.guardRule.destroy_protect':
    "스택에 '삭제 금지'가 켜져 있습니다",
  'pages.provision.enum.guardRule.stack_size':
    '스택의 리소스 수가 상한을 초과했습니다',
  'pages.provision.enum.guardRule.blast_radius':
    '한 번의 변경이 너무 많은 리소스에 영향을 줍니다',
  'pages.provision.enum.guardRule.missing_tag':
    '리소스에 플랫폼 스택 태그가 없습니다',
  'pages.provision.enum.guardRule.deletion_guard':
    '클라우드 측 삭제 보호를 끕니다',
  'pages.provision.enum.guardRule.upgrade_changes':
    '템플릿만 업그레이드했는데 리소스 변경이 발생합니다',
  'pages.provision.enum.guardRule.stale_reference':
    '참조하는 하위 스택 출력이 변경되었습니다',
  'pages.provision.enum.guardRule.cascade_delete':
    '삭제 시 관련 리소스나 데이터도 함께 삭제됨',
  'pages.provision.enum.cascadeKind.attached_disks':
    '인스턴스와 함께 해제되는 디스크',
  'pages.provision.enum.cascadeKind.public_ip':
    '리소스와 함께 해제되는 공인 IP',
  'pages.provision.enum.cascadeKind.backups': '자동 백업',
  'pages.provision.enum.cascadeKind.data': '리소스 안의 데이터',
  'pages.provision.enum.cascadeKind.objects': '오브젝트 스토리지 안의 파일',
  'pages.provision.enum.cascadeKind.encrypted_data':
    '암호화된 데이터(키가 삭제되면 복호화할 수 없음)',
  'pages.provision.enum.cascadeKind.listeners': '로드 밸런서의 리스너',
  'pages.provision.enum.templateWarning.count_indexed_stateful':
    '상태가 있는 리소스를 번호로 전개(count)하고 있습니다. 가운데 항목을 삭제하면 뒤의 항목이 모두 다시 만들어집니다. 이름을 키로 하는 for_each를 권장합니다.',
  'pages.provision.enum.templateWarning.deletion_guard_off':
    '상태가 있는 리소스의 삭제 보호가 꺼져 있습니다. 켜는 것이 좋으며, 내장 템플릿에서는 모두 켜야 합니다.',
  'pages.provision.enum.errorCategory.permission_denied': '자격 증명 권한 부족',
  'pages.provision.enum.errorCategory.permission_denied.hint':
    '실행 자격 증명에 이 변경에 필요한 권한이 없거나, 임시 자격 증명이 맡는 역할에 권한이 부여되지 않았습니다. 관리자에게 클라우드 계정의 쓰기 자격 증명이나 역할 권한을 확인해 달라고 요청한 뒤 다시 시도하세요.',
  'pages.provision.enum.errorCategory.quota': '할당량 부족',
  'pages.provision.enum.errorCategory.quota.hint':
    '클라우드 계정이 이 리전의 이 리소스 유형 할당량을 모두 사용했습니다. 클라우드 콘솔에서 할당량 증가를 신청하거나 리전이나 사양을 변경한 뒤, 승인되면 새 변경 계획을 생성하세요.',
  'pages.provision.enum.errorCategory.out_of_stock': '재고 부족',
  'pages.provision.enum.errorCategory.out_of_stock.hint':
    '선택한 사양이 현재 가용 영역에 일시적으로 재고가 없습니다. 가용 영역이나 사양을 변경하거나 잠시 후 새 변경 계획을 생성하세요.',
  'pages.provision.enum.errorCategory.invalid_parameter': '잘못된 매개변수',
  'pages.provision.enum.errorCategory.invalid_parameter.hint':
    '클라우드 API가 제출한 값(이름, 사양, CIDR 대역, 포트 범위 등)을 받지 않았습니다. 오류 내용에 따라 변수나 템플릿을 수정한 뒤 새 변경 계획을 생성하세요.',
  'pages.provision.enum.errorCategory.not_found': '찾을 수 없음',
  'pages.provision.enum.errorCategory.not_found.hint':
    '대상 리소스가 클라우드에 더 이상 없습니다. 플랫폼 외부에서 삭제되었을 수 있습니다. 먼저 읽기 전용 대조를 실행해 기록을 실제 상태로 맞춘 뒤 새 변경 계획을 생성하세요.',
  'pages.provision.enum.errorCategory.conflict': '작업 충돌',
  'pages.provision.enum.errorCategory.conflict.hint':
    '같은 리소스에서 완료되지 않은 작업이 있거나, 값이 기존 리소스와 충돌합니다(같은 이름, 같은 CIDR 대역 등). 이전 작업이 끝난 뒤 다시 시도하거나 값을 변경하세요.',
  'pages.provision.enum.errorCategory.throttling': '요청 제한',
  'pages.provision.enum.errorCategory.throttling.hint':
    '클라우드 API 호출 빈도가 제한을 초과했습니다. 프로바이더가 자동으로 대기 후 재시도하므로 가끔 발생하면 그대로 다시 시도할 수 있습니다. 자주 발생하면 관리자에게 이 클라우드 계정의 동시 실행 한도나 엔진 설정 engine.parallelism를 낮추도록 요청하세요.',
  'pages.provision.enum.errorCategory.timeout': '시간 초과',
  'pages.provision.enum.errorCategory.timeout.hint':
    '클라우드 API 호출이 시간 초과되었습니다. 대개 클라우드 쪽이나 네트워크의 일시적인 문제입니다. 잠시 후 다시 시도하세요. 다시 시도하기 전에 읽기 전용 대조를 실행해 수정 중인 리소스가 없는지 확인하세요.',
  'pages.provision.enum.outcome.ok': '정상 종료',
  'pages.provision.enum.outcome.no_changes': '변경 없음',
  'pages.provision.enum.outcome.drifted': '드리프트 발견',
  'pages.provision.enum.outcome.stale': '계획이 오래되었습니다',
  'pages.provision.enum.outcome.rejected': '정적 검사 실패',
  'pages.provision.enum.outcome.errored': '실행 오류',
  'pages.provision.enum.outcome.interrupted': '중단됨',
  'pages.provision.enum.outcome.error': '노드 내부 오류',
  'pages.provision.enum.varType.string': '텍스트',
  'pages.provision.enum.varType.number': '숫자',
  'pages.provision.enum.varType.bool': '불리언',
  'pages.provision.enum.varType.list': '리스트',
  'pages.provision.enum.varType.map': '맵',
  'pages.provision.common.name': '이름',
  'pages.provision.common.description': '설명',
  'pages.provision.common.creator': '요청자',
  'pages.provision.common.stack': '스택',
  'pages.provision.common.yes': '예',
  'pages.provision.common.no': '아니요',
  'pages.provision.common.sensitive': '민감',
  'pages.provision.common.confirmName':
    '확인하려면 스택 이름 {name}을(를) 입력하세요',
  'pages.provision.common.confirmName.tip':
    '삭제를 승인하기 전 마지막 확인입니다. 실수로 승인하지 않도록 스택 이름을 그대로 입력합니다.',
  'pages.provision.common.confirmName.mismatch':
    '스택 이름과 일치하지 않습니다',
  'pages.provision.common.listSeparator': ', ',
  'pages.provision.action.enable': '활성화',
  'pages.provision.action.disable': '비활성화',
  'pages.provision.duration.hour': '{n}시간',
  'pages.provision.duration.minute': '{n}분',
  'pages.provision.duration.second': '{n}초',
  'pages.provision.account.active': '정상',
  'pages.provision.account.paused': '일시 중지됨',
  'pages.provision.account.keyword': '이름',
  'pages.provision.account.column.provider': '공급자',
  'pages.provision.account.create.title': '클라우드 계정 생성',
  'pages.provision.account.edit.title': '클라우드 계정 편집',
  'pages.provision.account.verify.action': '연결 테스트',
  'pages.provision.account.verify.checking': '연결을 확인하는 중…',
  'pages.provision.account.verify.title': '클라우드 계정 "{name}"의 연결 상태',
  'pages.provision.account.verify.savedTitle':
    '클라우드 계정 "{name}"이(가) 저장되었지만 일부 자격 증명이 확인되지 않았습니다',
  'pages.provision.account.verify.passed': '연결 확인을 통과했습니다',
  'pages.provision.account.verify.skipped':
    '클라우드 계정은 저장되었지만 연결 확인이 완료되지 않았습니다. 나중에 목록에서 연결 테스트를 실행할 수 있습니다.',
  'pages.provision.account.verify.read': '읽기 전용 자격 증명',
  'pages.provision.account.verify.write': '읽기/쓰기 자격 증명',
  'pages.provision.account.verify.status.ok': '연결 정상',
  'pages.provision.account.verify.status.failed': '연결 실패',
  'pages.provision.account.verify.status.unknown': '확인 불가',
  'pages.provision.account.verify.status.unsupported': '확인 미지원',
  'pages.provision.account.verify.detail.ok':
    '클라우드 계정 {accountId}, ID {principal}',
  'pages.provision.account.verify.detail.failed':
    '클라우드 벤더가 이 자격 증명을 거부했습니다. 액세스 키를 잘못 입력했거나 비활성화 또는 삭제되지 않았는지 확인하세요.',
  'pages.provision.account.verify.detail.unknown':
    '이번에는 클라우드 벤더에 문의하지 못했습니다(네트워크 장애 또는 시간 초과). 자격 증명이 유효한지 결론이 없으니 나중에 다시 시도하세요.',
  'pages.provision.account.verify.detail.unsupported':
    '현재는 Alibaba Cloud와 Tencent Cloud 계정의 액세스 키만 확인할 수 있습니다.',
  'pages.provision.account.verify.hint':
    '이 확인은 액세스 키가 유효한지와 해당 ID만 확인합니다. 권한이 충분한지는 확인하지 않으며 저장된 자격 증명도 변경하지 않습니다.',
  'pages.provision.account.delete.title':
    '클라우드 계정 "{name}"을(를) 삭제할까요?',
  'pages.provision.account.delete.description':
    '스택에서 사용 중인 계정은 삭제할 수 없습니다. 삭제하면 저장된 자격 증명도 함께 지워지며 복구할 수 없습니다.',
  'pages.provision.account.form.provider.tooltip':
    '이 계정이 속한 클라우드입니다. 괄호 안은 해당 OpenTofu provider의 짧은 이름입니다. 표시와 필터링에 사용합니다.',
  'pages.provision.account.provider.alicloud': 'Alibaba Cloud',
  'pages.provision.account.provider.tencentcloud': 'Tencent Cloud',
  'pages.provision.account.provider.huaweicloud': 'Huawei Cloud',
  'pages.provision.account.provider.volcengine': 'Volcengine',
  'pages.provision.account.provider.baiducloud': 'Baidu AI Cloud',
  'pages.provision.account.provider.aws': 'AWS',
  'pages.provision.account.provider.azurerm': 'Azure',
  'pages.provision.account.provider.google': 'Google Cloud',
  'pages.provision.account.form.section.env': '자격 증명',
  'pages.provision.account.form.section.safety': '안전 설정',
  'pages.provision.account.form.readEnv': '읽기 전용 자격 증명',
  'pages.provision.account.form.readEnv.tooltip':
    '계획과 대조 시 실행 노드에 주입되는 환경 변수입니다. 읽기 전용 액세스 키를 사용하면 계획 단계에서 클라우드 리소스를 변경할 수 없습니다.',
  'pages.provision.account.form.writeEnv': '읽기·쓰기 자격 증명',
  'pages.provision.account.form.writeEnv.tooltip':
    '승인된 계획을 적용할 때 실행 노드에 주입되는 환경 변수입니다. 적용 단계에서만 전달됩니다.',
  'pages.provision.account.form.env.key': 'ALICLOUD_ACCESS_KEY',
  'pages.provision.account.form.env.value': '값',
  'pages.provision.account.form.env.add': '변수 추가',
  'pages.provision.account.form.env.keep':
    '저장된 자격 증명은 표시되지 않습니다. 비워 두면 유지되고, 입력하면 전체가 교체됩니다.',
  'pages.provision.account.form.env.rule':
    '변수명은 대문자, 숫자, 밑줄만 사용할 수 있으며 대문자 또는 밑줄로 시작해야 하고 중복될 수 없으며 최대 64자입니다',
  'pages.provision.account.form.maxConcurrency': '동시 실행 상한',
  'pages.provision.account.form.maxConcurrency.tooltip':
    '이 계정에서 동시에 실행되는 실행 수의 상한입니다. 공급자 API 제한을 피하기 위한 값입니다.',
  'pages.provision.account.form.allowProduction': '운영 환경 허용',
  'pages.provision.account.form.allowProduction.tooltip':
    '쓰기 자격 증명이 장기 키(임시 자격 증명을 켜지 않음)인 경우 이 항목을 켜야만 운영 환경 스택에 사용할 수 있습니다. 임시 자격 증명으로 실행하는 계정에는 제한이 없습니다.',
  'pages.provision.account.form.sts': '임시 자격 증명으로 실행',
  'pages.provision.account.form.sts.tooltip':
    '켜면 쓰기 자격 증명의 장기 키는 실행 엔진만 보관하고, 클라우드 공급자에서 임시 자격 증명을 발급받는 데만 사용합니다. 실행마다 그 실행 동안에만 유효한 임시 자격 증명이 전달되며 장기 키는 실행 노드에 더 이상 전달되지 않습니다. 실행 노드와 연결이 끊겨도 노드가 가진 임시 자격 증명은 만료되면 무효가 됩니다. 운영 환경 스택에 권장합니다.',
  'pages.provision.account.form.sts.kind': '발급 방식',
  'pages.provision.account.form.sts.kind.aliyun': 'Alibaba Cloud',
  'pages.provision.account.form.sts.kind.tencent': 'Tencent Cloud',
  'pages.provision.account.form.sts.roleArn': '역할 ARN',
  'pages.provision.account.form.sts.roleArn.tooltip':
    '실행 시 맡는 역할입니다. 리소스의 읽기·쓰기 권한은 이 역할에 부여합니다. 쓰기 자격 증명의 장기 키에는 이 역할을 맡을 권한이 있어야 합니다.',
  'pages.provision.account.form.sts.roleArn.rule':
    '형식이 올바르지 않습니다. 예: {example}',
  'pages.provision.account.form.sts.maxDuration': '역할 최대 세션 시간(초)',
  'pages.provision.account.form.sts.maxDuration.tooltip':
    '클라우드의 역할 설정과 같아야 합니다(900~43200, 비워 두면 3600). 실행에 필요한 유효 기간(실행 제한 시간 + 종료 유예)이 이를 넘으면 실행이 디스패치되지 않습니다.',
  'pages.provision.account.form.sts.region': '접속 리전',
  'pages.provision.account.form.sts.region.rule':
    '리전 ID 형식이 올바르지 않습니다. 예: ap-guangzhou',
  'pages.provision.account.form.sts.writeEnvHint':
    '켜면 쓰기 자격 증명에는 발급에 사용하는 액세스 키 한 쌍만 있으면 됩니다: {keys}.',
  'pages.provision.account.form.sts.needWriteEnv':
    '임시 자격 증명을 처음 켜거나 발급 방식을 바꿀 때는 쓰기 자격 증명에 {keys}를 함께 입력해야 합니다.',
  'pages.provision.account.column.credential': '쓰기 자격 증명',
  'pages.provision.account.column.credential.tooltip':
    '실행 계열 실행에 전달되는 쓰기 자격 증명: 임시 = 엔진이 장기 키로 발급하며 한 번의 실행 동안만 유효. 장기 키 = 실행 노드에 그대로 전달.',
  'pages.provision.account.credential.temporary': '임시',
  'pages.provision.account.credential.longTerm': '장기 키',
  'pages.provision.account.form.paused': '일시 중지',
  'pages.provision.account.form.paused.tooltip':
    '일시 중지하면 이 계정의 대기 중인 실행이 디스패치되지 않습니다. 이미 실행 중인 것은 영향받지 않습니다.',
  'pages.provision.account.form.pauseReason': '일시 중지 사유',
  'pages.provision.apply.section.template': '템플릿 선택',
  'pages.provision.apply.section.basic': '기본 정보',
  'pages.provision.apply.section.variables': '변수',
  'pages.provision.apply.section.references': '다른 스택의 출력 참조',
  'pages.provision.apply.name.tooltip':
    '생성 후에는 변경할 수 없습니다. 플랫폼이 이 스택이 만드는 리소스에 태그로 붙입니다.',
  'pages.provision.apply.account.tooltip':
    '리소스는 이 클라우드 계정에 생성되며 생성 후에는 바꿀 수 없습니다. 운영 환경 스택은 운영 환경을 허용했거나 쓰기 자격 증명을 폐기할 수 있는 계정만 선택할 수 있습니다.',
  'pages.provision.apply.region.tooltip':
    '공급자의 리전 ID(예: cn-hangzhou). 생성 후에는 변경할 수 없습니다.',
  'pages.provision.apply.region.rule':
    '소문자, 숫자, 하이픈만 사용할 수 있습니다',
  'pages.provision.apply.production.tooltip':
    "운영 환경 스택은 생성 시 '삭제 금지'가 자동으로 켜집니다. 리소스를 삭제하거나 교체하려면 두 사람이 승인한 삭제 허가가 필요합니다.",
  'pages.provision.apply.noVersion': '이 템플릿에는 게시된 버전이 없습니다',
  'pages.provision.apply.project.placeholder':
    '선택하지 않으면 프로젝트에 속하지 않음',
  'pages.provision.apply.project.none': '선택 가능한 프로젝트가 없습니다',
  'pages.provision.apply.planNow': '생성 후 바로 변경 계획 생성',
  'pages.provision.apply.submit': '신청 제출',
  'pages.provision.apply.created': '스택이 생성되었습니다',
  'pages.provision.approval.action.approve': '승인',
  'pages.provision.approval.action.approveElevated': '상위 승인',
  'pages.provision.approval.action.reject': '반려',
  'pages.provision.approval.approved': '승인',
  'pages.provision.approval.rejected': '반려',
  'pages.provision.approval.elevated': '상위 승인',
  'pages.provision.approval.comment': '의견',
  'pages.provision.approval.done': '제출되었습니다',
  'pages.provision.approval.none': '아직 승인이 없습니다',
  'pages.provision.changeset.action': '동작',
  'pages.provision.changeset.all': '전체',
  'pages.provision.changeset.attr': '속성',
  'pages.provision.changeset.before': '변경 전',
  'pages.provision.changeset.after': '변경 후',
  'pages.provision.changeset.empty': '리소스 변경이 없습니다',
  'pages.provision.changeset.forcesReplace': '교체 유발',
  'pages.provision.changeset.noAttrs': '표시할 속성 변경이 없습니다',
  'pages.provision.changeset.outputs': '출력값 변경',
  'pages.provision.changeset.unknown': '적용 후 확인 가능',
  'pages.provision.control.title': '전역 제어',
  'pages.provision.control.hint':
    '디스패치를 일시 중지하면 대기 중인 실행이 실행 노드로 전달되지 않으며, 이미 실행 중인 것은 영향받지 않습니다. 데이터베이스를 백업에서 복원한 뒤에는 여기서 데이터 복구를 선언하세요. 각 스택은 변경을 계속하기 전에 대조해야 합니다.',
  'pages.provision.control.dispatch': '디스패치',
  'pages.provision.control.running': '정상 디스패치',
  'pages.provision.control.paused': '일시 중지됨',
  'pages.provision.control.pausedNotice':
    '디스패치가 일시 중지되었습니다: {reason}',
  'pages.provision.control.pauseBy': '일시 중지한 사용자',
  'pages.provision.control.pauseReason': '사유',
  'pages.provision.control.epoch': '데이터 복구',
  'pages.provision.control.epoch.none': '선언한 적 없음',
  'pages.provision.control.epoch.value': '{n}번째, {user}이(가) {time}에 선언',
  'pages.provision.control.runners': '실행 노드',
  'pages.provision.control.runners.value': '{registered}개, {online}개 온라인',
  'pages.provision.control.runners.none':
    '활성화된 실행 노드가 없어 제출한 변경이 계속 대기합니다',
  'pages.provision.control.action.pause': '디스패치 일시 중지',
  'pages.provision.control.action.resume': '디스패치 재개',
  'pages.provision.control.action.recover': '데이터 복구 선언',
  'pages.provision.control.action.recoveryChecks': '일관성 확인 실행',
  'pages.provision.control.pause.title': '디스패치 일시 중지',
  'pages.provision.control.pause.description':
    '재개할 때까지 대기 중인 실행이 실행 노드로 전달되지 않습니다.',
  'pages.provision.control.resume.title': '디스패치를 재개할까요?',
  'pages.provision.control.resume.description':
    '대기 중인 실행이 다시 실행 노드로 전달됩니다.',
  'pages.provision.control.recover.title': '데이터 복구 선언',
  'pages.provision.control.recover.description':
    '데이터베이스를 백업에서 복원한 뒤에만 사용하세요. 선언하면 모든 스택은 변경을 계속하기 전에 읽기 전용 대조를 거쳐야 하고, 적용되지 않은 계획은 모두 무효가 됩니다. 되돌릴 수 없습니다.',
  'pages.provision.control.recover.confirmLabel': '확인 문구',
  'pages.provision.control.recover.confirm':
    '확인하려면 {text}을(를) 입력하세요',
  'pages.provision.control.recover.mismatch': '확인 문구가 일치하지 않습니다',
  'pages.provision.control.recoveryChecks.title':
    '대조가 필요한 모든 스택에 읽기 전용 대조를 제출할까요?',
  'pages.provision.control.recoveryChecks.description':
    '데이터베이스 복구 후에 사용합니다. 복구 선언 이후 아직 대조하지 않았거나 "대조 필요" 상태인 각 스택에 읽기 전용 대조를 한 번씩 제출해, 클라우드의 실제 상태에 맞게 기록을 수정합니다. 클라우드 리소스를 읽기만 하며 변경은 하지 않습니다. 실행 중이거나 끝나지 않은 계획이 있는 스택과 삭제된 스택은 건너뛰며, 한 번에 최대 200개까지 제출합니다.',
  'pages.provision.control.recoveryChecks.done':
    '읽기 전용 대조 {submitted}건을 제출했고 스택 {skipped}개를 건너뛰었습니다',
  'pages.provision.control.recover.done': '데이터 복구를 선언했습니다',
  'pages.provision.guard.none': '해당하는 규칙이 없습니다',
  'pages.provision.guard.cascadeOf':
    '이 리소스 {count}개를 삭제하면 다음도 함께 삭제됩니다: ',
  'pages.provision.log.loading': '로그 불러오는 중',
  'pages.provision.log.following': '실시간 추적 중',
  'pages.provision.log.done': '종료됨',
  'pages.provision.log.empty': '로그가 없습니다',
  'pages.provision.log.waiting': '실행 노드 출력을 기다리는 중',
  'pages.provision.log.truncated': '로그가 너무 길어 앞부분이 생략되었습니다',
  'pages.provision.output.name': '출력 이름',
  'pages.provision.output.none': '출력값이 없습니다',
  'pages.provision.output.sensitive': '민감한 값, 표시 안 함',
  'pages.provision.pending.column.run': '원본 실행',
  'pages.provision.pending.column.reason': '사유',
  'pages.provision.pending.column.review': '처리 결과',
  'pages.provision.pending.action.approve': '채택 승인',
  'pages.provision.pending.action.discard': '폐기',
  'pages.provision.pending.approve.title': '이 상태를 채택할까요?',
  'pages.provision.pending.approve.description':
    '채택하면 이 상태가 스택의 현재 상태가 됩니다. 클라우드의 실제 상황과 일치하는지 먼저 확인하세요.',
  'pages.provision.pending.discard.title': '이 상태를 폐기할까요?',
  'pages.provision.pending.discard.description':
    '폐기하면 복구할 수 없습니다. 스택은 현재 상태를 유지합니다. 필요하면 읽기 전용 대조를 실행하세요.',
  'pages.provision.pending.note': '처리 메모',
  'pages.provision.pending.viewStack': '스택 보기',
  'pages.provision.permit.create.title': '삭제 허가 신청',
  'pages.provision.permit.created': '삭제 허가를 제출했습니다',
  'pages.provision.permit.detail.title': '삭제 허가',
  'pages.provision.permit.column.scope': '범위',
  'pages.provision.permit.scope.whole': '스택 전체',
  'pages.provision.permit.scope.resources': '리소스 {n}개',
  'pages.provision.permit.usedPlan': '사용한 계획',
  'pages.provision.permit.action.revoke': '폐기',
  'pages.provision.permit.revoke.title': '이 삭제 허가를 폐기할까요?',
  'pages.provision.permit.revoke.description':
    '이후 어떤 계획에도 사용할 수 없습니다. 필요하면 다시 신청하세요.',
  'pages.provision.permit.revoked': '폐기되었습니다',
  'pages.provision.permit.approve.description':
    '승인하면 범위 내 리소스를 하나의 계획으로 한 번 삭제하거나 교체할 수 있습니다. 운영 환경의 허가는 두 명의 승인이 필요하며 그중 한 명 이상은 상위 승인이어야 합니다.',
  'pages.provision.permit.form.wholeStack': '스택 전체',
  'pages.provision.permit.form.wholeStack.tooltip':
    '스택 전체를 삭제할 때 켭니다. 개별 리소스만 삭제하거나 교체할 때는 끄고 아래에서 선택하세요.',
  'pages.provision.permit.form.addresses': '리소스',
  'pages.provision.permit.form.addresses.tooltip':
    '삭제 또는 교체를 허용할 보호된 리소스를 선택합니다.',
  'pages.provision.permit.form.reason': '삭제 사유',
  'pages.provision.permit.form.backupNote': '백업 상태',
  'pages.provision.permit.form.backupNote.tooltip':
    '데이터를 백업했는지, 어디에 있는지 적어 주세요. 승인자가 이를 근거로 판단합니다.',
  'pages.provision.permit.form.ttlHours': '유효 기간(시간)',
  'pages.provision.permit.form.ttlHours.tooltip':
    '승인 후 이 기간 동안 사용할 수 있고, 지나면 자동으로 만료됩니다. 비워 두면 시스템 기본값을 사용합니다.',
  'pages.provision.plan.column.kind': '유형',
  'pages.provision.plan.column.counts': '리소스 변경',
  'pages.provision.plan.column.expireTime': '만료 시각',
  'pages.provision.plan.kind.change': '변경',
  'pages.provision.plan.kind.destroy': '삭제',
  'pages.provision.plan.elevated': '상위 승인 필요',
  'pages.provision.plan.baseSerial': '기준 상태 시리얼',
  'pages.provision.plan.digest': '계획 다이제스트',
  'pages.provision.plan.planRun': '계획 실행',
  'pages.provision.plan.applyRun': '적용 실행',
  'pages.provision.plan.permit': '삭제 허가',
  'pages.provision.plan.section.changeset': '리소스 변경',
  'pages.provision.plan.section.guard': '규칙 검사',
  'pages.provision.plan.section.dependents': '영향을 받는 상위 스택',
  'pages.provision.plan.dependents.hint':
    '이 계획은 아래 출력을 변경하거나 삭제합니다. 이를 참조하는 상위 스택은 자동으로 실행되지 않습니다. 실행 후 해당 스택의 구성을 다시 저장하고 새 변경 계획을 생성하세요.',
  'pages.provision.plan.section.approvals': '승인 기록',
  'pages.provision.plan.notice.blocked':
    '이 계획은 규칙에 의해 차단되어 적용할 수 없습니다. 아래 규칙 검사 결과에 따라 조정한 뒤 변경을 다시 제출하세요.',
  'pages.provision.plan.notice.elevated':
    '이 계획은 상위 승인이 필요합니다. 두 명이 승인해야 하며 그중 한 명 이상은 상위 승인이어야 합니다.',
  'pages.provision.plan.notice.mine':
    '본인이 제출한 변경입니다. 다른 사용자가 승인해야 합니다.',
  'pages.provision.plan.notice.cooling':
    '승인되었습니다. 숙려 기간이 끝난 뒤({time}) 적용을 시작하며, 그 전에는 철회할 수 있습니다.',
  'pages.provision.plan.action.withdraw': '철회',
  'pages.provision.plan.withdraw.title': '이 변경 계획을 철회할까요?',
  'pages.provision.plan.withdraw.description':
    '계획이 무효가 되어 적용되지 않습니다. 필요하면 변경을 다시 제출하세요.',
  'pages.provision.plan.withdrawn': '철회되었습니다',
  'pages.provision.plan.approve.description':
    '승인하면 검토한 내용 그대로 계획이 적용됩니다. 그 사이 클라우드 상태가 바뀌면 계획은 무효가 됩니다.',
  'pages.provision.reference.add': '참조 추가',
  'pages.provision.reference.variable': '변수',
  'pages.provision.reference.stack': '원본 스택',
  'pages.provision.reference.output': '출력 이름',
  'pages.provision.reference.from': '출처',
  'pages.provision.reference.rule':
    '상위 계층에서 하위 계층만 참조할 수 있습니다: 네트워크 < 데이터 < 컴퓨팅. 같은 계층과 반대 방향은 참조할 수 없으며 기타 계층은 제한이 없습니다.',
  'pages.provision.reference.upper': '참조하는 스택',
  'pages.provision.reference.lower': '참조 대상 스택',
  'pages.provision.reference.upperTitle':
    '상위 스택: 이 스택의 출력을 참조하는 스택',
  'pages.provision.reference.upperEmpty':
    '이 스택의 출력을 참조하는 스택이 없습니다',
  'pages.provision.reference.upperCount': '이 스택의 출력이 {n}곳에서 참조됨',
  'pages.provision.reference.lowerTitle': '하위 스택: 이 스택이 참조하는 스택',
  'pages.provision.reference.lowerEmpty':
    '이 스택은 다른 스택의 출력을 참조하지 않습니다',
  'pages.provision.reference.lowerCount': '다른 스택의 출력 {n}곳을 참조',
  'pages.provision.reference.stale': '변경됨',
  'pages.provision.reference.stackNotAllowed':
    '{name}(이 계층에서는 참조할 수 없음)',
  'pages.provision.reference.sensitiveOutput': '{name}(민감하여 참조 불가)',
  'pages.provision.reference.stackMisplaced':
    '{name}(참조 방향 규칙에 어긋남. 강제 전에 등록된 참조는 유지할 수 있음)',
  'pages.provision.reference.misplaced': '방향 불일치',
  'pages.provision.reference.misplaced.tip':
    '이 참조는 "상위 계층만 하위 계층을 참조할 수 있다"는 규칙에 어긋납니다. 강제 전에 등록되어 그대로 유지할 수 있으며, 변경 후에는 규칙을 따라야 합니다.',
  'pages.provision.reference.output.tip':
    '이 스택의 현재 출력만 선택할 수 있으며, 민감한 출력은 참조할 수 없습니다.',
  'pages.provision.resource.address': '리소스 주소',
  'pages.provision.resource.type': '리소스 유형',
  'pages.provision.resource.externalId': '클라우드 ID',
  'pages.provision.resource.keyword': '주소 / 유형 / 클라우드 ID',
  'pages.provision.revision.seq': '구성 리비전',
  'pages.provision.revision.current': '현재 적용 중',
  'pages.provision.revision.upgrade': '템플릿 업그레이드',
  'pages.provision.revision.note': '변경 메모',
  'pages.provision.revision.edit.title': '구성 수정: {name}',
  'pages.provision.revision.version.tooltip':
    "템플릿 버전만 바꾸면 '템플릿 업그레이드' 구성으로 저장됩니다. 그로 인해 리소스 변경이 생기면 계획에 알림이 표시됩니다.",
  'pages.provision.revision.planNow': '저장 후 바로 변경 계획 생성',
  'pages.provision.revision.saved': '구성 리비전 {seq}(으)로 저장되었습니다',
  'pages.provision.revision.notApplied':
    '이 구성은 아직 클라우드에 적용되지 않았습니다. 아래는 최근 저장된 내용입니다.',
  'pages.provision.revision.secretsIncomplete':
    '민감 변수를 하나라도 입력하면 저장된 민감 변수를 모두 다시 입력해야 합니다(플랫폼은 저장된 값을 복호화할 수 없습니다). 누락: {names}',
  'pages.provision.run.column.kind': '유형',
  'pages.provision.run.column.duration': '소요 시간',
  'pages.provision.run.bySystem': '시스템',
  'pages.provision.run.outcome': '결과',
  'pages.provision.run.plan': '변경 계획',
  'pages.provision.run.executorImage': '실행 이미지',
  'pages.provision.run.applied': '클라우드 리소스 변경 여부',
  'pages.provision.run.tab.log': '로그',
  'pages.provision.run.tab.events': '리소스 진행 상황',
  'pages.provision.run.tab.changeset': '리소스 변경',
  'pages.provision.run.tab.drift': '드리프트',
  'pages.provision.run.drift.empty': '드리프트가 발견되지 않았습니다',
  'pages.provision.run.events.elapsed': '경과 시간',
  'pages.provision.run.events.phase': '단계',
  'pages.provision.run.events.phase.start': '시작',
  'pages.provision.run.events.phase.complete': '완료',
  'pages.provision.run.events.phase.errored': '오류',
  'pages.provision.run.events.message': '메시지',
  'pages.provision.run.events.empty': '아직 리소스 진행 상황이 없습니다',
  'pages.provision.run.notice.unknown':
    '실행 노드와 연결이 끊겨 이 실행의 결과를 알 수 없습니다. 클라우드에 이미 변경이 있었을 수 있습니다. 스택에 읽기 전용 대조를 실행하세요.',
  'pages.provision.run.notice.stopping':
    '{user}이(가) 중지를 요청했습니다. 실행 노드가 멈추기를 기다리는 중입니다.',
  'pages.provision.run.notice.violations': '정적 검사를 통과하지 못했습니다',
  'pages.provision.run.notice.failures': '다음 리소스에서 실패했습니다',
  'pages.provision.run.failure.category': '분류: {name}',
  'pages.provision.run.action.cancel': '취소',
  'pages.provision.run.action.stop': '중지',
  'pages.provision.run.cancel.title': '이 실행을 취소할까요?',
  'pages.provision.run.cancel.description':
    '실행이 아직 대기 중이며, 취소하면 실행되지 않습니다.',
  'pages.provision.run.canceled': '취소되었습니다',
  'pages.provision.run.stop.title': '이 실행을 중지할까요?',
  'pages.provision.run.stop.description':
    '실행 노드는 현재 리소스 작업이 끝난 뒤 멈춥니다. 이미 완료된 변경은 되돌려지지 않으며, 스택이 부분 완료 상태로 남을 수 있습니다.',
  'pages.provision.run.stopRequested': '중지를 요청했습니다',
  'pages.provision.runner.keyword': '이름',
  'pages.provision.runner.online': '온라인',
  'pages.provision.runner.offline': '오프라인',
  'pages.provision.runner.draining': '드레인 중',
  'pages.provision.runner.notDeployedHint':
    '활성화된 실행 노드가 없어 제출한 변경이 계속 대기합니다. 먼저 실행 엔진과 노드를 배포하거나 노드를 활성화하세요.',
  'pages.provision.runner.column.online': '연결',
  'pages.provision.runner.column.hostname': '호스트 이름',
  'pages.provision.runner.column.version': '버전',
  'pages.provision.runner.column.load': '부하',
  'pages.provision.runner.column.load.tooltip':
    '실행 중인 수 / 노드 동시 실행 용량',
  'pages.provision.runner.column.lastSeen': '최근 하트비트',
  'pages.provision.runner.create.title': '실행 노드 등록',
  'pages.provision.runner.edit.title': '실행 노드 편집',
  'pages.provision.runner.form.enabled.tooltip':
    '비활성화하면 이 노드는 새 실행을 받지 않습니다. 실행 중인 것은 끝까지 진행됩니다.',
  'pages.provision.runner.disable.title':
    '실행 노드 "{name}"을(를) 비활성화할까요?',
  'pages.provision.runner.disable.description':
    '새 실행을 받지 않습니다. 실행 중인 것은 끝까지 진행됩니다.',
  'pages.provision.runner.delete.title': '실행 노드 "{name}"을(를) 삭제할까요?',
  'pages.provision.runner.delete.description':
    '토큰이 즉시 무효가 되어 노드 프로세스가 더 이상 연결할 수 없습니다.',
  'pages.provision.runner.action.reset': '토큰 재설정',
  'pages.provision.runner.reset.title':
    '실행 노드 "{name}"의 토큰을 재설정할까요?',
  'pages.provision.runner.reset.description':
    '이전 토큰은 즉시 무효가 됩니다. 노드는 새 토큰으로 다시 시작해야 합니다.',
  'pages.provision.runner.token.title.create': '실행 노드가 등록되었습니다',
  'pages.provision.runner.token.title.reset': '토큰이 재설정되었습니다',
  'pages.provision.runner.token.label': '토큰',
  'pages.provision.runner.token.warning':
    '토큰은 이번 한 번만 표시됩니다. 지금 복사해 안전하게 보관하세요.',
  'pages.provision.runner.token.warning.reset':
    '이전 토큰은 무효가 되었습니다. 새 토큰은 이번 한 번만 표시됩니다. 지금 복사해 노드에 반영하세요.',
  'pages.provision.runner.token.snippet':
    '노드에서 환경 변수 {env}(으)로 설정한 뒤 시작하세요.',
  'pages.provision.runner.token.ok': '저장했습니다',
  'pages.provision.stack.keyword': '이름',
  'pages.provision.stack.busy': '변경 중',
  'pages.provision.stack.id': '스택 ID',
  'pages.provision.stack.lastCheck': '최근 대조',
  'pages.provision.stack.production': '운영 환경',
  'pages.provision.stack.tier': '관리 등급',
  'pages.provision.stack.tier.tooltip':
    '엄격: 관리 대상 리소스를 전용 클라우드 계정 또는 리소스 그룹에 두고 사람은 읽기 전용입니다. 표준: 사람의 쓰기 권한을 회수하지 않습니다. 등급은 현재 스택의 표시일 뿐이며 승인과 규칙 검사에 영향을 주지 않습니다.',
  'pages.provision.stack.templateVersion': '템플릿 버전',
  'pages.provision.stack.protected': '삭제 금지',
  'pages.provision.stack.unprotected': '삭제 허용',
  'pages.provision.stack.protectOffBy': '{user}이(가) 해제',
  'pages.provision.stack.destroyProtect.tooltip':
    '켜져 있으면 리소스를 삭제하거나 교체하는 모든 계획이 차단됩니다. 운영 환경 스택은 생성 시 자동으로 켜집니다. 끈 사용자는 기록되며 이 스택의 삭제 허가를 승인할 수 없습니다.',
  'pages.provision.stack.column.template': '템플릿',
  'pages.provision.stack.column.account': '클라우드 계정',
  'pages.provision.stack.column.region': '리전',
  'pages.provision.stack.column.project': '소속 프로젝트',
  'pages.provision.stack.filter.noProject': '프로젝트 없음',
  'pages.provision.stack.project.tooltip':
    '스택이 속한 프로젝트입니다. 조회·변경 가능 여부는 해당 프로젝트에서 내 등급을 따릅니다(뷰어는 조회, 개발은 변경, 프로덕션 스택은 릴리스 이상). 선택하지 않으면 어느 프로젝트에도 속하지 않으며, 권한이 있는 누구나 조회·변경할 수 있습니다.',
  'pages.provision.stack.column.env': '환경',
  'pages.provision.stack.column.owner': '담당자',
  'pages.provision.stack.column.resources': '리소스 수',
  'pages.provision.stack.column.destroyProtect': '삭제 보호',
  'pages.provision.stack.tab.resources': '리소스',
  'pages.provision.stack.tab.config': '구성',
  'pages.provision.stack.tab.references': '참조 관계',
  'pages.provision.stack.tab.outputs': '출력값',
  'pages.provision.stack.tab.revisions': '구성 이력',
  'pages.provision.stack.tab.states': '상태 버전',
  'pages.provision.stack.action.plan': '변경 계획 생성',
  'pages.provision.stack.action.revise': '구성 수정',
  'pages.provision.stack.action.check': '읽기 전용 대조',
  'pages.provision.stack.action.edit': '편집',
  'pages.provision.stack.action.destroy': '리소스 삭제',
  'pages.provision.stack.action.delete': '스택 삭제',
  'pages.provision.stack.edit.title': '스택 편집: {name}',
  'pages.provision.stack.plan.title': '변경 계획을 생성할까요?',
  'pages.provision.stack.plan.description':
    '먼저 클라우드의 실제 상황을 대조하고, 드리프트가 없으면 현재 구성에 따라 필요한 변경을 계산해 승인용 계획을 만듭니다. 이 단계는 클라우드 리소스를 읽기만 하고 아무것도 변경하지 않습니다.',
  'pages.provision.stack.check.title': '읽기 전용 대조를 실행할까요?',
  'pages.provision.stack.check.description':
    '클라우드의 실제 상황과 기록된 상태를 비교합니다. 일치하면 스택이 동기화됨으로 돌아가고, 다르면 드리프트로 표시됩니다. 아무것도 변경하지 않습니다.',
  'pages.provision.stack.destroy.title': '스택 "{name}" 삭제',
  'pages.provision.stack.destroy.description':
    '삭제 계획을 생성합니다. 승인되어 적용되면 스택의 클라우드 리소스 {n}개가 삭제되며 데이터는 복구할 수 없습니다.',
  'pages.provision.stack.destroy.confirm':
    '확인하려면 스택 이름 {name}을(를) 입력하세요',
  'pages.provision.stack.destroy.mismatch': '이름이 일치하지 않습니다',
  'pages.provision.stack.destroy.permitHint':
    "스택 전체를 삭제하려면 '삭제 금지'를 끄고 승인된 스택 전체 삭제 허가가 있어야 합니다.",
  'pages.provision.stack.delete.title': '스택 "{name}"을(를) 삭제할까요?',
  'pages.provision.stack.delete.description':
    '비어 있거나 삭제된 스택만 지울 수 있습니다. 플랫폼의 기록을 지우는 것이며 클라우드 리소스는 변경하지 않습니다.',
  'pages.provision.stack.protectOff.title': "'삭제 금지'를 끌까요?",
  'pages.provision.stack.protectOff.description':
    '리소스를 삭제하거나 교체하는 계획이 더 이상 이 스위치로 차단되지 않습니다. 끈 사용자는 기록되며 이 스택의 삭제 허가를 승인할 수 없습니다.',
  'pages.provision.stack.notice.activeRun': '실행이 진행 중입니다.',
  'pages.provision.stack.notice.viewRun': '실행 보기',
  'pages.provision.stack.notice.activePlan':
    '끝나지 않은 변경 계획이 있습니다.',
  'pages.provision.stack.notice.viewPlan': '계획 보기',
  'pages.provision.stack.notice.needsCheck':
    '지난 실행의 결과가 불확실합니다. 변경을 계속하기 전에 읽기 전용 대조를 실행하세요.',
  'pages.provision.stack.notice.partial':
    '기록된 상태와 구성이 아직 맞지 않습니다(지난 적용이 일부만 완료되었거나 방금 상태를 동기화했습니다). 변경 계획을 다시 생성하세요.',
  'pages.provision.stack.notice.fenced':
    '연결이 끊긴 실행이 아직 클라우드 리소스를 변경 중일 수 있습니다. {time} 전에는 새 변경을 적용할 수 없습니다.',
  'pages.provision.stack.notice.recovery':
    '데이터 복구가 선언되었습니다. 이 스택은 변경을 계속하기 전에 읽기 전용 대조가 필요합니다.',
  'pages.provision.stack.notice.staleReferences':
    '입력이 오래되었습니다. 이 스택이 참조하는 하위 스택의 출력이 구성 저장 후 변경되었습니다. 새 변경 계획을 생성하기 전에 구성을 수정해 최신 값을 가져오세요.',
  'pages.provision.state.serial': '시리얼',
  'pages.provision.state.resourceCount': '리소스 수',
  'pages.provision.state.size': '크기',
  'pages.provision.state.sha256': '다이제스트',
  'pages.provision.state.source': '출처',
  'pages.provision.state.adopted': '수동 채택',
  'permission.provision.stack.restore_state': '상태 버전 복원 신청',
  'permission.provision.stack.review_state_restore': '상태 버전 복원 승인',
  'pages.provision.error.PROVISION_STATE_RESTORE_STATE':
    '이 복원 신청은 이미 처리되었거나, 이 스택에 완료되지 않은 복원 신청이 있습니다',
  'pages.provision.enum.action.move': '이름 변경',
  'pages.provision.enum.restoreStatus.pending': '승인 대기',
  'pages.provision.enum.restoreStatus.approved': '승인됨, 복원 대기',
  'pages.provision.enum.restoreStatus.restored': '복원됨',
  'pages.provision.enum.restoreStatus.rejected': '반려됨',
  'pages.provision.enum.restoreStatus.failed': '복원 실패',
  'pages.provision.changeset.moveOnly':
    '플랫폼에서의 리소스 주소만 바뀝니다. 클라우드의 리소스는 변경되지 않습니다.',
  'pages.provision.restore.open.pending':
    '{user} 님이 상태를 버전 {serial}(으)로 복원하도록 신청했습니다. 다른 사람의 승인을 기다리는 중입니다',
  'pages.provision.restore.open.approved':
    '버전 {serial}(으)로의 복원이 승인되어 실행 엔진의 복원을 기다리는 중입니다. 완료되기 전에는 새 실행을 제출할 수 없습니다',
  'pages.provision.restore.request': '이 버전으로 복원',
  'pages.provision.restore.approve': '승인',
  'pages.provision.restore.reject': '반려',
  'pages.provision.restore.cancel': '복원 취소',
  'pages.provision.restore.history': '복원 신청',
  'pages.provision.restore.target': '복원 대상',
  'pages.provision.restore.result': '새 버전',
  'pages.provision.restore.reason': '신청 사유',
  'pages.provision.restore.requestUser': '신청자',
  'pages.provision.restore.review': '승인',
  'pages.provision.restore.note': '승인 메모',
  'pages.provision.restore.request.title': '상태 버전 {serial}(으)로 복원 신청',
  'pages.provision.restore.request.description':
    '복원하면 플랫폼이 기록한 리소스 목록이 이 버전으로 돌아가며, 클라우드의 실제 상태와 맞지 않을 수 있습니다. 신청은 다른 사람이 승인해야 합니다. 승인되면 현재 변경 계획은 무효가 되고, 복원 후에는 읽기 전용 대조를 한 번 거쳐야 변경을 계속할 수 있습니다.',
  'pages.provision.restore.approve.title': '상태 버전 {serial}(으)로 복원 승인',
  'pages.provision.restore.approve.description':
    '승인하면 이 스택의 현재 변경 계획은 무효가 되고 스택은 「대조 필요」 상태가 됩니다. 실행 엔진의 복원이 끝나기 전에는 새 실행을 제출할 수 없습니다. 신청자와 사유를 확인했는지 확인하세요.',
  'pages.provision.restore.reject.title': '복원 신청 반려',
  'pages.provision.restore.cancel.title': '승인된 복원 취소',
  'pages.provision.restore.reject.description':
    '반려하거나 취소한 뒤 다시 신청할 수 있습니다. 승인된 신청을 취소해도 스택은 읽기 전용 대조를 한 번 거쳐야 합니다.',
  'pages.provision.template.keyword': '이름',
  'pages.provision.template.column.layer': '계층',
  'pages.provision.template.create.title': '템플릿 생성',
  'pages.provision.template.edit.title': '템플릿 편집',
  'pages.provision.template.created':
    '템플릿이 생성되었습니다. 첫 버전을 게시하세요',
  'pages.provision.template.form.layer.tooltip':
    '스택 간 참조는 상위에서 하위로만 가능합니다. 컴퓨팅은 데이터와 네트워크를, 데이터는 네트워크를 참조할 수 있습니다.',
  'pages.provision.template.form.enabled.tooltip':
    '비활성화하면 새 스택 신청에 사용할 수 없습니다. 기존 스택은 영향받지 않습니다.',
  'pages.provision.template.disable.title':
    '템플릿 "{name}"을(를) 비활성화할까요?',
  'pages.provision.template.disable.description':
    '새 스택 신청에 사용할 수 없게 됩니다. 기존 스택은 영향받지 않습니다.',
  'pages.provision.template.delete.title': '템플릿 "{name}"을(를) 삭제할까요?',
  'pages.provision.template.delete.description':
    '스택에서 사용 중인 템플릿은 삭제할 수 없습니다. 삭제하면 모든 버전도 함께 삭제됩니다.',
  'pages.provision.template.action.versions': '버전',
  'pages.provision.template.version.title': '템플릿 버전: {name}',
  'pages.provision.template.version.create': '새 버전 게시',
  'pages.provision.template.version.create.title': '새 버전 게시: {name}',
  'pages.provision.template.version.publish': '게시',
  'pages.provision.template.version.published':
    '버전이 게시되었습니다. 실행기로 검증하는 중입니다',
  'pages.provision.template.warning.published':
    '버전이 게시되었으며 알림이 {n}건 있습니다',
  'pages.provision.template.warning.title': '알림 ({n})',
  'pages.provision.template.version.none': '게시된 버전이 아직 없습니다',
  'pages.provision.template.version.label': '버전 번호',
  'pages.provision.template.version.label.tooltip':
    '게시 후에는 변경할 수 없습니다(예: 1.0.0).',
  'pages.provision.template.version.label.rule':
    '문자, 숫자, 점, 밑줄, 하이픈만 사용할 수 있습니다',
  'pages.provision.template.version.note': '버전 설명',
  'pages.provision.template.version.variableCount': '변수 수',
  'pages.provision.template.version.providers': '허용 provider',
  'pages.provision.template.version.providers.tooltip':
    '템플릿에서 사용하는 provider 소스 주소(예: registry.opentofu.org/hashicorp/aws). 여기에 없는 provider는 정적 검사에서 거부됩니다.',
  'pages.provision.template.version.providers.rule':
    'provider 전체 소스 주소를 호스트/네임스페이스/이름 형식으로 입력하세요',
  'pages.provision.template.version.protectedTypes': '보호할 리소스 유형',
  'pages.provision.template.version.protectedTypes.tooltip':
    '이 유형의 리소스를 삭제하거나 교체하려면 삭제 허가가 필요합니다(예: 데이터베이스 인스턴스, 스토리지 버킷).',
  'pages.provision.template.version.protectedTypes.rule':
    '리소스 유형은 소문자, 숫자, 밑줄만 사용할 수 있습니다',
  'pages.provision.template.version.files': '템플릿 파일',
  'pages.provision.template.version.files.hint':
    'OpenTofu 구성 파일(.tf). 의존성 잠금 파일인 .terraform.lock.hcl을 포함해 프로바이더 버전과 체크섬을 고정할 수 있습니다. 파일에 액세스 키를 쓰지 마세요. 자격 증명은 클라우드 계정에서 제공됩니다.',
  'pages.provision.template.version.files.path': '파일 경로',
  'pages.provision.template.version.files.add': '파일 추가',
  'pages.provision.template.version.files.upload': '로컬 파일 선택',
  'pages.provision.template.version.files.untitled': '제목 없음',
  'pages.provision.template.version.starter': '샘플로 시작(새 버전만)',
  'pages.provision.template.version.starter.minimal':
    '최소 구성 · 플랫폼 변수만',
  'pages.provision.template.version.starter.ecs':
    '알리바바 클라우드 · ECS + VPC + 보안 그룹',
  'pages.provision.template.version.starter.apply': '채우기',
  'pages.provision.template.version.starter.applied':
    '샘플을 채웠습니다. 필요에 따라 수정한 뒤 게시하세요',
  'pages.provision.template.version.starter.overwrite':
    '샘플이 현재 모든 파일을 대체합니다. 계속할까요?',
  'pages.provision.template.version.files.required':
    '템플릿 파일이 하나 이상 필요합니다',
  'pages.provision.template.version.files.duplicate':
    '파일 경로는 중복될 수 없습니다',
  'pages.provision.template.version.variables': '변수 정의',
  'pages.provision.template.version.variables.hint':
    '신청자가 입력하는 변수이며 템플릿 파일의 variable과 일대일로 대응해야 합니다. {names}은(는) 플랫폼이 자동으로 전달하므로 여기서 정의할 필요가 없습니다.',
  'pages.provision.template.version.variables.add': '변수 추가',
  'pages.provision.variable.name': '변수 이름',
  'pages.provision.variable.name.rule':
    '문자, 숫자, 밑줄만 사용할 수 있으며 문자 또는 밑줄로 시작해야 합니다',
  'pages.provision.variable.name.reserved':
    '이 이름은 플랫폼에서 예약되어 있습니다',
  'pages.provision.variable.label': '표시 이름',
  'pages.provision.variable.type': '유형',
  'pages.provision.variable.help': '입력 안내',
  'pages.provision.variable.default': '기본값',
  'pages.provision.variable.default.tooltip':
    '리스트와 맵은 JSON으로 입력합니다. 민감 변수에는 기본값을 설정할 수 없습니다.',
  'pages.provision.variable.options': '선택 값',
  'pages.provision.variable.options.tooltip':
    '설정하면 신청자는 이 중에서만 선택할 수 있습니다.',
  'pages.provision.variable.flags': '속성',
  'pages.provision.variable.flag.required': '필수',
  'pages.provision.variable.flag.sensitive': '민감',
  'pages.provision.variable.flag.immutable': '생성 후 변경 불가',
  'pages.provision.variable.immutable': '생성 후에는 변경할 수 없습니다',
  'pages.provision.variable.keepSecret': '저장됨. 비워 두면 변경하지 않습니다',
  'pages.provision.variable.secretSaved': '저장됨, 표시 안 함',
  'pages.provision.variable.unset': '입력 안 됨',
  'pages.provision.variable.none': '이 템플릿 버전에는 입력할 변수가 없습니다',
  'pages.provision.variable.value': '값',
  'pages.provision.variable.rule.list':
    'JSON 배열을 입력하세요(예: ["a", "b"])',
  'pages.provision.variable.rule.map': 'JSON 객체(키-값 쌍)를 입력하세요',
  'pages.provision.variable.secretHint':
    '민감 변수를 비워 두면 저장된 값을 그대로 사용합니다. 하나라도 바꾸려면 저장된 민감 변수를 모두 다시 입력해야 합니다.',
  'pages.provision.template.version.files.tooMany':
    '템플릿 파일은 최대 {max}개입니다. 추가하면 한도를 넘어 추가하지 않았습니다',
  'pages.provision.template.version.files.tooLarge':
    '템플릿 파일의 합계는 1 MiB를 넘을 수 없습니다',
  'pages.provision.template.version.runTimeout': '실행 제한 시간',
  'pages.provision.template.version.runTimeout.tooltip':
    '이 템플릿 버전을 사용하는 실행의 최대 시간입니다. 도달하면 실행 노드는 실행기에 인터럽트를 보내고 마무리를 기다리며 강제 종료하지 않습니다. 임시 자격 증명의 유효 기간도 이 시간으로 신청합니다. 비워 두면 플랫폼 설정(기본 2시간)을 사용합니다.',
  'pages.provision.template.version.runTimeout.default': '플랫폼 기본값',
  'pages.provision.template.version.runTimeout.unit': '분',
  'pages.provision.template.version.runTimeout.value': '{n}분',
  'permission.provision.template.validate': '템플릿 버전 재검증',
  'permission.provision.template.pricing': '견적 규칙 수정',
  'pages.provision.enum.category.compute': '컴퓨팅',
  'pages.provision.enum.category.database': '데이터베이스',
  'pages.provision.enum.category.network': '네트워크',
  'pages.provision.enum.category.storage': '스토리지',
  'pages.provision.enum.category.cache': '캐시',
  'pages.provision.enum.category.other': '기타',
  'pages.provision.enum.validateStatus.none': '미검증',
  'pages.provision.enum.validateStatus.pending': '검증 중',
  'pages.provision.enum.validateStatus.passed': '검증 통과',
  'pages.provision.enum.validateStatus.failed': '검증 실패',
  'pages.provision.enum.optionsQuery.zones': '가용 영역',
  'pages.provision.enum.optionsQuery.instance_types': '인스턴스 유형',
  'pages.provision.enum.optionsQuery.images': '이미지',
  'pages.provision.enum.optionsQuery.vpcs': 'VPC',
  'pages.provision.enum.optionsQuery.vswitches': '서브넷(vSwitch)',
  'pages.provision.enum.optionsQuery.security_groups': '보안 그룹',
  'pages.provision.template.column.category': '분류',
  'pages.provision.template.column.applyRoles': '신청 가능 역할',
  'pages.provision.template.column.latest': '최신 버전',
  'pages.provision.template.category.none': '미분류',
  'pages.provision.template.form.category.tooltip':
    '리소스를 신청할 때 템플릿이 분류별로 묶여 표시됩니다. 선택하지 않으면 미분류입니다.',
  'pages.provision.template.form.applyRoles': '신청 가능 역할',
  'pages.provision.template.form.applyRoles.tooltip':
    '선택하지 않으면 누구나 이 템플릿으로 신청할 수 있습니다. 선택하면 해당 역할을 가진 사람과 템플릿 편집 권한이 있는 사람만 보고 사용할 수 있습니다.',
  'pages.provision.template.applyRoles.all': '제한 없음',
  'pages.provision.template.applyRoles.limited': '역할 {n}개로 제한',
  'pages.provision.template.builtin': '기본 제공',
  'pages.provision.template.versionCount': '총 {n}개',
  'pages.provision.template.filter.enabledOnly': '사용 중만',
  'pages.provision.template.version.publishFailed': '버전 게시 실패',
  'pages.provision.template.version.files.strict':
    '식별자는 ASCII만 사용하고 주석은 별도의 줄에 쓰세요. data "external" 데이터 소스와 허용 목록에 없는 provider는 받아들이지 않습니다.',
  'pages.provision.template.validate.title': '실행기 검증',
  'pages.provision.template.validate.hint':
    '버전을 게시하면 플랫폼이 실행기로 init과 validate를 한 번 실행하고 결과와 진단을 버전에 기록합니다. 플랫폼이 「검증을 통과한 템플릿만 허용」으로 설정된 경우, 통과하지 못한 버전은 스택 생성이나 버전 변경에 사용할 수 없습니다.',
  'pages.provision.template.validate.action': '재검증',
  'pages.provision.template.validate.busy':
    '이 버전의 검증이 진행 중입니다. 잠시 후 결과를 확인하세요',
  'pages.provision.template.validate.started':
    '검증을 시작했습니다. 결과는 잠시 후 갱신됩니다',
  'pages.provision.template.validate.errors': '오류 {n}개',
  'pages.provision.template.validate.counts': '오류 {errors} · 경고 {warnings}',
  'pages.provision.template.validate.severity.error': '오류',
  'pages.provision.template.validate.severity.warning': '경고',
  'pages.provision.template.validate.notPassedHint':
    '이 버전은 아직 실행기 검증을 통과하지 못했습니다. 플랫폼이 「검증을 통과한 템플릿만 허용」으로 설정된 경우 사용할 수 없습니다.',
  'pages.provision.variable.group': '그룹',
  'pages.provision.variable.group.tooltip':
    '신청 양식에서 같은 그룹의 변수가 함께 표시되고 그룹 이름이 소제목으로 표시됩니다. 비워 두면 그룹이 없습니다.',
  'pages.provision.variable.formRules': '규칙 및 연동',
  'pages.provision.variable.showIf': '표시 조건',
  'pages.provision.variable.showIf.tooltip':
    '변수를 하나 선택합니다. 그 변수의 값이 오른쪽에 지정한 값 중 하나일 때만 이 변수가 표시됩니다(필수 검사도 그때만). 텍스트, 숫자, 스위치 유형의 다른 변수만 참조할 수 있고 순환은 허용되지 않습니다. 선택하지 않으면 항상 표시됩니다.',
  'pages.provision.variable.showIf.always': '항상 표시',
  'pages.provision.variable.showIf.missing':
    '참조한 변수가 없거나 텍스트 / 숫자 / 스위치 유형이 아닙니다',
  'pages.provision.variable.showIf.values': '표시할 값',
  'pages.provision.variable.showIf.values.tooltip':
    '한 줄에 하나씩, 최대 50개. 텍스트는 그대로, 숫자는 숫자로, 스위치는 true 또는 false로 씁니다.',
  'pages.provision.variable.showIf.values.count':
    '값을 1~50개, 한 줄에 하나씩 입력하세요',
  'pages.provision.variable.showIf.values.type':
    '값의 유형은 참조한 변수와 같아야 합니다(숫자는 숫자, 스위치는 true 또는 false)',
  'pages.provision.variable.showIf.cycle':
    '표시 조건이 순환합니다(변수 {name} 관련). 참조 중 하나를 바꾸세요',
  'pages.provision.variable.showIf.text': '「{name}」이(가) {values}일 때 표시',
  'pages.provision.variable.rule.minLen': '최소 길이',
  'pages.provision.variable.rule.maxLen': '최대 길이',
  'pages.provision.variable.rule.pattern': '형식(정규식)',
  'pages.provision.variable.rule.pattern.tooltip':
    '정규식(Go 문법). 값 전체와 일치해야 하므로 ^와 $는 필요 없습니다. 최대 512자.',
  'pages.provision.variable.rule.min': '최솟값',
  'pages.provision.variable.rule.max': '최댓값',
  'pages.provision.variable.rule.minItems': '최소 항목 수',
  'pages.provision.variable.rule.maxItems': '최대 항목 수',
  'pages.provision.variable.rule.maxBelowMin':
    '상한은 하한보다 작을 수 없습니다',
  'pages.provision.variable.source': '후보 값 출처',
  'pages.provision.variable.source.tooltip':
    '신청할 때 선택한 클라우드 계정의 클라우드에서 후보 값을 실시간으로 조회합니다. 고정된 선택 값 대신 사용합니다(둘 중 하나만). 조회되지 않아도 신청자는 직접 입력할 수 있습니다.',
  'pages.provision.variable.source.none': '클라우드에서 조회하지 않음',
  'pages.provision.variable.source.exclusive':
    '선택 값이 이미 입력되어 있어 후보 값 출처를 설정할 수 없습니다',
  'pages.provision.variable.source.param.vpc': 'VPC로 필터링',
  'pages.provision.variable.source.param.zone': '가용 영역으로 필터링',
  'pages.provision.variable.source.param.tooltip':
    '텍스트 유형 변수를 하나 선택합니다. 그 변수의 현재 값에 속하는 후보만 표시하며, 입력되기 전에는 조회하지 않습니다. 선택하지 않으면 필터링하지 않습니다.',
  'pages.provision.variable.source.param.none': '필터 없음',
  'pages.provision.variable.source.text':
    '후보 값은 클라우드에서 조회: {query}',
  'pages.provision.variable.source.textWithParam':
    '후보 값은 클라우드에서 조회: {query}(「{name}」(으)로 필터링)',
  'pages.provision.varRule.len.between': '길이는 {min}~{max}자여야 합니다',
  'pages.provision.varRule.len.min': '{min}자 이상이어야 합니다',
  'pages.provision.varRule.pattern': '형식 {pattern}에 맞아야 합니다',
  'pages.provision.varRule.range.between': '{min}~{max} 사이여야 합니다',
  'pages.provision.varRule.range.min': '{min} 이상이어야 합니다',
  'pages.provision.varRule.range.max': '{max} 이하여야 합니다',
  'pages.provision.varRule.items.between': '항목은 {min}~{max}개여야 합니다',
  'pages.provision.varRule.items.min': '항목은 {min}개 이상이어야 합니다',
  'pages.provision.options.placeholder': '후보에서 선택하거나 직접 입력',
  'pages.provision.options.needTarget':
    '먼저 클라우드 계정을 선택하고 리전을 입력하세요',
  'pages.provision.options.needDep':
    '먼저 「{name}」을(를) 입력하세요. 직접 입력해도 됩니다',
  'pages.provision.options.loading':
    '후보 값을 조회하는 중입니다. 직접 입력해도 됩니다',
  'pages.provision.options.unavailable':
    '실시간 후보 값을 사용할 수 없습니다. 직접 입력하세요',
  'pages.provision.options.failed':
    '후보 값을 조회하지 못했습니다({reason}). 직접 입력하세요',
  'pages.provision.options.empty': '후보 값이 없습니다. 직접 입력하세요',
  'pages.provision.options.truncated':
    '후보가 많아 처음 {n}개만 표시합니다. 입력해 필터링하거나 직접 입력하세요',
  'pages.provision.pricing.title': '견적 규칙',
  'pages.provision.pricing.hint':
    '「리소스 주소 접두사 + 특정 속성의 값」별로 월 비용을 정합니다. 계획 상세에서 이를 바탕으로 이번 변경으로 월 비용이 얼마나 늘거나 줄어드는지 추정합니다. 가격은 템플릿 관리자가 입력하며 플랫폼은 클라우드 업체의 요금을 조회하지 않습니다. 수정할 때 새 버전을 게시할 필요가 없습니다.',
  'pages.provision.pricing.none':
    '견적 규칙이 없어 계획에 비용 추정이 표시되지 않습니다',
  'pages.provision.pricing.edit': '견적 규칙 수정',
  'pages.provision.pricing.edit.title': '견적 규칙 수정: {label}',
  'pages.provision.pricing.edit.hint':
    '규칙 하나가 한 종류의 리소스에 대응합니다. 규칙을 모두 삭제하고 저장하면 견적을 내지 않습니다.',
  'pages.provision.pricing.cleared': '견적을 사용하지 않도록 했습니다',
  'pages.provision.pricing.currency': '통화',
  'pages.provision.pricing.currency.tooltip':
    'ISO 4217 코드(대문자 3자). 예: CNY, USD.',
  'pages.provision.pricing.currency.rule': '대문자 3자로 입력하세요(예: CNY)',
  'pages.provision.pricing.resource': '리소스',
  'pages.provision.pricing.resource.tooltip':
    '리소스 주소 접두사(인덱스 제외). alicloud_instance.는 해당 유형의 모든 리소스와, alicloud_instance.web은 그 리소스 하나와만 일치합니다.',
  'pages.provision.pricing.label': '설명',
  'pages.provision.pricing.attribute': '가격 기준 속성',
  'pages.provision.pricing.attribute.tooltip':
    '리소스의 이 속성 값으로 가격을 찾습니다(예: instance_type). 비워 두면 값과 관계없이 월 비용이 하나입니다.',
  'pages.provision.pricing.monthly': '월 비용',
  'pages.provision.pricing.monthlyIn': '월 비용({currency})',
  'pages.provision.pricing.money.rule':
    '0 이상의 금액을 소수 둘째 자리까지 입력하세요',
  'pages.provision.pricing.prices': '값별 월 비용',
  'pages.provision.pricing.prices.tooltip':
    '한 줄에 하나씩 「값=월 비용」 형식으로 씁니다(예: ecs.g7.large=320.50). 최대 500줄.',
  'pages.provision.pricing.prices.rule':
    '「값=월 비용」을 한 줄에 하나씩 입력하세요(1~500줄, 값 중복 없음, 금액은 소수 둘째 자리까지)',
  'pages.provision.pricing.duplicate':
    '같은 리소스 접두사와 속성에는 규칙을 하나만 둘 수 있습니다',
  'pages.provision.pricing.add': '규칙 추가',
  'pages.provision.pricing.more': '…… 총 {n}개',
  'pages.provision.pricing.estimate.title': '비용 추정',
  'pages.provision.pricing.estimate.summary':
    '추정 월 비용 {currency} {after}(변경 전 {before}, 차이 {delta})',
  'pages.provision.pricing.estimate.disclaimer':
    '추정치이며 참고용입니다. 실제 금액은 클라우드 업체의 청구서를 기준으로 합니다. 템플릿의 견적 규칙에 있는 리소스만 포함합니다.',
  'pages.provision.pricing.estimate.count': '수량',
  'pages.provision.pricing.estimate.unpriced':
    '리소스 {n}종은 견적 규칙이 없어 포함되지 않았습니다:',
  'pages.provision.stack.empty.new': '아직 스택이 없습니다',
  'permission.provision.stack.resolve_drift': '대역 외 변경 처리 신청',
  'permission.provision.stack.review_drift': '대역 외 변경 처리 승인',
  'permission.provision.stack.remove_waiver': '드리프트 면제 철회',
  'pages.provision.error.PROVISION_DRIFT_STATE':
    '이 대역 외 변경 또는 신청의 상태가 바뀌었거나, 스택에 끝나지 않은 신청이 이미 있습니다',
  'pages.provision.enum.driftKind.attribute': '속성 차이',
  'pages.provision.enum.driftKind.external_write': '외부 쓰기',
  'pages.provision.enum.driftKind.orphan': '고아 리소스',
  'pages.provision.enum.driftStatus.open': '처리 대기',
  'pages.provision.enum.driftStatus.resolved': '처리됨',
  'pages.provision.enum.driftStatus.waived': '면제됨',
  'pages.provision.enum.driftStatus.closed': '닫힘',
  'pages.provision.enum.driftStatus.cleared': '사라짐',
  'pages.provision.enum.resolutionKind.adopt': '실제 상태 채택',
  'pages.provision.enum.resolutionKind.revert': '롤백',
  'pages.provision.enum.resolutionKind.waive': '면제',
  'pages.provision.enum.resolutionKind.close': '닫기',
  'pages.provision.enum.resolutionStatus.pending': '승인 대기',
  'pages.provision.enum.resolutionStatus.running': '진행 중',
  'pages.provision.enum.resolutionStatus.done': '완료',
  'pages.provision.enum.resolutionStatus.failed': '실패',
  'pages.provision.enum.resolutionStatus.rejected': '반려됨',
  'pages.provision.enum.trigger.manual': '수동',
  'pages.provision.enum.trigger.schedule': '정기 점검',
  'pages.provision.enum.trigger.event': '이벤트 트리거',
  'pages.provision.enum.trigger.resolution': '대역 외 변경 처리',
  'pages.provision.stack.action.drift': '대역 외 변경 처리',
  'pages.provision.stack.tab.drift': '대역 외 변경',
  'pages.provision.stack.notice.drifted':
    '클라우드의 실제 상태가 기록된 상태와 다릅니다. 처리하기 전에는 변경 계획을 만들 수 없습니다. 실제 상태 채택, 롤백, 면제, 닫기 중에서 선택할 수 있으며 채택·면제·닫기는 다른 사람의 승인이 필요합니다.',
  'pages.provision.stack.notice.viewDrift': '대역 외 변경 보기',
  'pages.provision.stack.notice.openDrifts':
    '처리 대기 중인 대역 외 변경이 {count}건 있습니다.',
  'pages.provision.stack.notice.checkRequested':
    '{time}에 이 스택 리소스의 변화가 감지되었습니다. 곧 읽기 전용 점검이 자동으로 실행됩니다.',
  'pages.provision.drift.attributes': '변경된 속성',
  'pages.provision.drift.attribute': '속성',
  'pages.provision.drift.externalId': '클라우드 ID',
  'pages.provision.drift.lastRun': '마지막으로 감지한 실행',
  'pages.provision.drift.column.kind': '종류',
  'pages.provision.drift.column.target': '리소스',
  'pages.provision.drift.column.source': '발견 경로',
  'pages.provision.drift.column.seen': '횟수',
  'pages.provision.drift.column.lastTime': '최근 발견',
  'pages.provision.drift.column.resolution': '처리 방식',
  'pages.provision.drift.column.scope': '범위',
  'pages.provision.drift.column.link': '관련',
  'pages.provision.drift.suspected': '의심',
  'pages.provision.drift.action.delete': '리소스가 대역 외에서 삭제됨',
  'pages.provision.drift.source.check': '읽기 전용 점검',
  'pages.provision.drift.source.audit': '클라우드 감사 로그',
  'pages.provision.drift.source.cmdb': '리소스 관리',
  'pages.provision.drift.open.pending':
    '{user} 님이 "{kind}"을(를) 신청했습니다. 다른 사람의 승인을 기다리는 중입니다.',
  'pages.provision.drift.open.running':
    '{user} 님이 시작한 "{kind}"이(가) 진행 중입니다.',
  'pages.provision.drift.approve': '승인',
  'pages.provision.drift.reject': '반려',
  'pages.provision.drift.cancel': '신청 취소',
  'pages.provision.drift.cancel.title': '이 신청을 취소할까요?',
  'pages.provision.drift.request.adopt': '채택 신청',
  'pages.provision.drift.request.revert': '대역 외 변경 롤백',
  'pages.provision.drift.request.waive': '면제 신청',
  'pages.provision.drift.request.close': '선택 항목 닫기',
  'pages.provision.drift.request.adopt.title':
    '클라우드의 실제 상태 채택을 신청할까요?',
  'pages.provision.drift.request.adopt.description':
    '다른 사람이 승인하면 플랫폼이 기록된 상태를 클라우드의 실제 모습으로 갱신하며, 클라우드 리소스는 변경하지 않습니다. 변경된 속성이 변수에서 온 값이면 실제 값도 변수에 반영하고 새 리비전을 생성합니다. 반영할 수 없는 경우(각 항목의 설명 참조) 다음 변경 계획에서 리소스가 구성대로 되돌려지므로, 클라우드 쪽 변경을 유지하려면 구성을 직접 수정해야 합니다.',
  'pages.provision.drift.request.revert.title': '대역 외 변경을 롤백할까요?',
  'pages.provision.drift.request.revert.description':
    '클라우드 리소스를 구성대로 되돌리는 롤백 계획이 바로 생성됩니다. 계획은 평소처럼 승인이 필요하며, 승인 후 실행이 성공하면 처리가 완료됩니다.',
  'pages.provision.drift.request.waive.title':
    '선택한 {count}건의 면제를 신청할까요?',
  'pages.provision.drift.request.waive.description':
    '다른 사람이 승인하면 이 리소스들의 변경된 속성은 구성과 달라도 더 이상 드리프트로 보지 않으며, 변경 계획도 되돌리지 않습니다. 오토 스케일링이 조정하는 인스턴스 수처럼 다른 시스템이 관리하는 속성에 적합합니다.',
  'pages.provision.drift.request.close.title': '선택한 {count}건을 닫을까요?',
  'pages.provision.drift.request.close.description':
    '이 외부 쓰기나 고아 리소스를 사람이 확인했고 더 처리할 필요가 없다는 뜻입니다. 확정 항목이 포함되면 다른 사람의 승인이 필요하고, 의심 항목만 있으면 바로 닫힙니다. 닫은 뒤 읽기 전용 점검이 한 번 실행됩니다.',
  'pages.provision.drift.waivers': '적용 중인 면제',
  'pages.provision.drift.removeWaiver.title': '이 면제를 철회할까요?',
  'pages.provision.drift.removeWaiver.description':
    '철회하면 이 속성이 구성과 다를 때 다시 드리프트로 보며, 읽기 전용 점검이 한 번 실행됩니다.',
  'pages.provision.drift.resolutions': '처리 신청',
  'pages.provision.drift.scope.all': '전체 차이',
  'pages.provision.drift.scope.items': '{count}건',
  'pages.provision.drift.reason': '사유',
  'pages.provision.drift.review': '승인',
  'pages.provision.drift.note': '설명',
  'pages.provision.drift.approve.title': '"{kind}"을(를) 승인할까요?',
  'pages.provision.drift.approve.adopt.description':
    '승인하면 플랫폼이 「상태를 실제에 맞춤」을 한 번 제출하여 기록된 상태를 클라우드의 실제 모습으로 갱신하며, 클라우드 리소스는 변경하지 않습니다. 성공하면 반영 가능한 실제 값을 변수에 반영하고 새 리비전을 생성합니다.',
  'pages.provision.drift.approve.waive.description':
    '승인하면 이 속성들의 차이는 더 이상 드리프트로 보지 않으며, 읽기 전용 점검이 한 번 실행됩니다.',
  'pages.provision.drift.approve.close.description':
    '승인하면 선택한 항목이 닫히고 읽기 전용 점검이 한 번 실행됩니다.',
  'pages.provision.drift.approve.revert.description':
    '롤백은 롤백 계획의 승인으로 진행됩니다.',
  'pages.provision.drift.reject.title': '이 신청을 반려할까요?',
  'pages.provision.drift.reject.description':
    '반려하면 대역 외 변경은 처리 대기 상태로 남으며 다시 신청할 수 있습니다.',
  'pages.provision.plan.kind.revert': '롤백',
  'pages.provision.plan.section.drift': '덮어쓸 대역 외 변경',
  'pages.provision.run.notice.waiversDropped':
    '이번 실행에는 면제가 적용되지 않았습니다. 면제를 넣으면 구성을 불러올 수 없어 실행 노드가 모든 면제를 빼고 다시 실행했습니다.',
  'pages.provision.account.form.section.drift': '대역 외 변경',
  'pages.provision.account.form.audit': '감사 로그 연동',
  'pages.provision.account.form.audit.tooltip':
    '켜면 실행 엔진이 읽기 전용 자격 증명으로 이 계정의 작업 감사 로그를 주기적으로 가져와 관리 대상 리소스의 대역 외 쓰기와 고아 리소스를 찾습니다. 읽기 전용 자격 증명에 감사 이벤트 조회 권한이 있어야 합니다. 엄격 등급 스택에는 필수이며, 엄격 등급 스택이 사용 중이면 끌 수 없습니다.',
  'pages.provision.account.form.cmdbSource': '연결된 수집 소스',
  'pages.provision.account.form.cmdbSource.tooltip':
    '이 클라우드 계정에 해당하는 리소스 관리의 클라우드 수집 소스입니다. 실행이 성공하면 한 번 동기화되며, 리소스 관리에서 리소스가 어느 스택에 속하는지 표시하는 데도 쓰입니다. 비워 두면 동기화하지 않습니다.',
  'pages.provision.account.form.identities': '자동화 ID',
  'pages.provision.account.form.identities.tooltip':
    '백업, 오토 스케일링, 운영 플랫폼 같은 자동화가 쓰는 ID입니다. 관리 대상 리소스에 대한 쓰기는 읽기 전용 점검을 한 번 실행시킬 뿐, 바로 대역 외 변경으로 보지 않습니다. 최대 50개.',
  'pages.provision.account.form.identities.add': 'ID 추가',
  'pages.provision.account.form.identities.match': '일치 방식',
  'pages.provision.account.form.identities.match.principal': '주체 ID',
  'pages.provision.account.form.identities.match.access_key': '액세스 키 ID',
  'pages.provision.account.form.identities.match.name': '사용자 또는 역할 이름',
  'pages.provision.account.form.identities.value': '값',
  'pages.provision.account.form.identities.note': '용도(선택)',
  'pages.provision.account.column.audit': '감사 로그',
  'pages.provision.account.column.audit.tooltip':
    '이 계정의 작업 감사 로그 연동 여부. "연동됨"을 누르면 리전별 수집 진행 상황을 볼 수 있습니다',
  'pages.provision.account.audit.on': '연동됨',
  'pages.provision.account.audit.off': '미연동',
  'pages.provision.account.audit.progress': '감사 로그 수집 진행 상황',
  'pages.provision.account.audit.none':
    '아직 수집 기록이 없습니다. 실행 엔진이 배포되지 않았거나 이 계정에 스택이 없으면 수집하지 않습니다.',
  'pages.provision.account.audit.cursor': '읽은 시점',
  'pages.provision.account.audit.lastPull': '최근 수집',
  'pages.provision.account.audit.events': '저장된 이벤트',
  'pages.provision.account.audit.ok': '정상',
  'pages.provision.account.audit.failed': '{count}회 연속 실패',
  'pages.provision.resource.view.list': '목록',
  'pages.provision.resource.view.graph': '의존 관계',
  'pages.provision.resource.cmdb': '리소스 등록',
  'pages.provision.resource.cmdb.view': '등록 보기',
  'pages.provision.resource.cmdb.missing': '미등록',
  'pages.provision.resource.cmdb.missing.tooltip':
    '리소스 관리에 아직 이 리소스의 등록이 없습니다. 클라우드 계정에 클라우드 수집 소스가 연결되어 있으면 다음 수집 때 추가되고, 연결되어 있지 않으면 실행 후 플랫폼이 자동으로 등록합니다(식별자, 유형, 리전만).',
  'pages.provision.resource.graph.hint':
    '화살표는 의존 대상 리소스에서 그것에 의존하는 리소스를 향합니다. 같은 주소의 여러 인스턴스는 하나의 노드로 합쳐집니다.',
  'pages.provision.resource.graph.truncated':
    '리소스가 많아 앞의 {shown}개만 그렸습니다(전체 {total}개).',
  'pages.provision.resource.graph.instances': '인스턴스 {count}개',
  'pages.provision.drift.adopt.values': '채택 시 변수에 반영되는 값',
  'pages.provision.drift.adopt.blocker': '채택 시 변수에 반영할 수 없음',
  'pages.provision.drift.adopt.blocker.hint':
    '채택 후 기록된 상태는 실제를 따라가지만 구성은 그대로이므로, 다음 변경 계획은 여전히 구성대로 이 리소스를 처리합니다. 클라우드 쪽 변경을 유지하려면 구성을 직접 수정하거나 면제를 사용하세요.',
  'pages.provision.drift.variables': '반영할 변수',
  'pages.provision.drift.revision': '변수를 반영하고 새 리비전을 생성했습니다',
  'pages.provision.apply.tier.productionHint':
    '프로덕션 환경의 스택에는 엄격 등급을 권장합니다. 클라우드 계정의 작업 감사 로그 연결이 필수가 되어 대역 외 변경을 더 빠짐없이 발견할 수 있습니다.',
  'pages.provision.apply.account.noAudit':
    '이 클라우드 계정은 작업 감사 로그가 연결되어 있지 않습니다. 관리 대상 리소스에 대한 외부 쓰기와 고아 리소스를 발견할 수 없습니다.',
  'pages.provision.stack.notice.noAudit':
    '사용 중인 클라우드 계정은 작업 감사 로그가 연결되어 있지 않습니다. 관리 대상 리소스에 대한 외부 쓰기와 고아 리소스를 발견할 수 없으며, 읽기 전용 점검으로 속성 차이만 발견됩니다.',
  'permission.provision.stack.import': '기존 리소스 가져오기',
  'permission.provision.stack.forget': '리소스를 상태에서 제외(삭제하지 않음)',
  'permission.provision.stack.export_state': '스택 내보내기',
  'permission.provision.stack.import_state': '상태 파일 반입',
  'permission.provision.stack.detach': '플랫폼 밖으로 이전',
  'permission.provision.stack.transfer': '스택 분할 / 병합',
  'pages.provision.error.PROVISION_PLANE_UNAVAILABLE':
    '실행 엔진의 내부 API가 설정되지 않았거나 일시적으로 연결할 수 없습니다. 플랫폼 관리자에게 문의하세요',
  'pages.provision.error.PROVISION_RATE_LIMITED':
    '이 작업의 시간당 한도에 도달했습니다. 잠시 후 다시 시도하세요',
  'pages.provision.error.PROVISION_PENDING_STATE_OPEN':
    '이 스택에 검토 대기 중인 미채택 상태가 있습니다. 먼저 채택하거나 폐기하세요',
  'pages.provision.error.PROVISION_FEATURE_DISABLED':
    '이 기능은 아직 활성화되지 않았습니다. 플랫폼 관리자에게 설정에서 provision.phase3_enabled를 켜 달라고 요청하세요',
  'pages.provision.pendingState.goto': '미채택 상태로 이동',
  'pages.provision.enum.runKind.validate': '템플릿 검증',
  'pages.provision.enum.runKind.detach': '플랫폼 밖으로 이전',
  'pages.provision.enum.trigger.launch': '계획 적용',
  'pages.provision.enum.trigger.ticket': '티켓',
  'pages.provision.enum.trigger.transfer': '분할 / 병합',
  'pages.provision.enum.trigger.confirm': '확인 계획',
  'pages.provision.enum.trigger.detach': '플랫폼 밖으로 이전',
  'pages.provision.enum.stateOpKind.import': '가져오기',
  'pages.provision.enum.stateOpKind.forget': '제외',
  'pages.provision.enum.stateOpStatus.pending': '처리 대기',
  'pages.provision.enum.stateOpStatus.planned': '계획에 포함됨',
  'pages.provision.enum.stateOpStatus.done': '완료',
  'pages.provision.enum.stateOpStatus.failed': '실패',
  'pages.provision.enum.stateOpStatus.cancelled': '취소됨',
  'pages.provision.enum.transferStatus.importing': '대상 스택으로 가져오는 중',
  'pages.provision.enum.transferStatus.forgetting': '원본 스택에서 제외하는 중',
  'pages.provision.enum.transferStatus.done': '완료',
  'pages.provision.enum.transferStatus.failed': '실패',
  'pages.provision.enum.transferStep.plan_import': '가져오기 계획',
  'pages.provision.enum.transferStep.apply_import': '가져오기 적용',
  'pages.provision.enum.transferStep.verify_import': '가져오기 확인',
  'pages.provision.enum.transferStep.plan_forget': '제외 계획',
  'pages.provision.enum.transferStep.apply_forget': '제외 적용',
  'pages.provision.enum.transferStep.verify_forget': '제외 확인',
  'pages.provision.stack.tab.stateOps': '상태 작업',
  'pages.provision.stack.tab.transfer': '이전',
  'pages.provision.stack.notice.stateAtRisk':
    '실행기의 마지막 상태가 플랫폼에 완전히 기록되지 않았을 수 있어, 상태에 없는 리소스가 클라우드에 있을 수 있습니다. 먼저 미채택 상태(있는 경우)를 처리한 다음 대조를 한 번 실행하세요.',
  'pages.provision.detach': '플랫폼 밖으로 이전',
  'pages.provision.detach.title': '"{name}"을(를) 플랫폼 밖으로 이전',
  'pages.provision.detach.description':
    '스택의 모든 리소스({n}개)가 플랫폼의 상태에서 제외되고 클라우드에 그대로 남으며, 이후 플랫폼은 이 리소스를 관리하지 않습니다. 이 작업은 되돌릴 수 없습니다. 제출하면 "플랫폼 밖으로 이전" 실행이 만들어지고, 완료되면 스택은 삭제됨 상태가 되며 이전 시각이 기록됩니다. 먼저 스택을 내보내 사본을 남겨 두는 것이 좋습니다.',
  'pages.provision.detach.detached': '플랫폼 밖으로 이전됨',
  'pages.provision.detach.detachedAt': '플랫폼 밖으로 이전됨 · {time}',
  'pages.provision.detach.detachedCount': '제외한 리소스 수',
  'pages.provision.stateIo.export': '스택 내보내기',
  'pages.provision.stateIo.export.title': '"{name}" 내보내기',
  'pages.provision.stateIo.export.description':
    '압축 파일에는 상태 파일의 평문(비밀번호, 키 등 민감한 값이 들어 있을 수 있음), 모듈 파일, 민감하지 않은 변수의 값이 들어 있습니다. 민감한 변수의 값은 내보내지 않습니다. 내려받은 파일을 안전하게 보관하세요.',
  'pages.provision.stateIo.export.limit':
    '사용자마다 시간당 횟수 한도가 있습니다(기본 10회, 실패한 시도도 포함). 이번 내보내기는 변경 기록에 남습니다.',
  'pages.provision.stateIo.export.ok': '내보내기',
  'pages.provision.stateIo.export.rateLimited':
    '내보내기 횟수가 한도에 도달했습니다. 잠시 후 다시 시도하세요',
  'pages.provision.stateIo.import': '상태 파일 반입',
  'pages.provision.stateIo.import.title': '"{name}"(으)로 상태 파일 반입',
  'pages.provision.stateIo.import.description':
    '기존 OpenTofu / Terraform 상태 파일을 선택하세요(최대 {max}). 플랫폼이 먼저 사전 점검을 합니다. 파일에 있는 리소스를 나열하고 소유 관계를 확인하며, 이 단계에서는 아무것도 기록하지 않습니다. 이미 다른 스택에 속한 리소스는 목록에 표시되고, 그 파일은 반입할 수 없습니다.',
  'pages.provision.stateIo.import.pick':
    '클릭하거나 상태 파일을 여기로 끌어다 놓으세요',
  'pages.provision.stateIo.import.inspecting': '사전 점검 중…',
  'pages.provision.stateIo.import.tooLarge':
    '파일이 {max}를 넘어 반입할 수 없습니다',
  'pages.provision.stateIo.import.fileSerial': '파일의 시리얼',
  'pages.provision.stateIo.import.foreign':
    '리소스 {count}개가 이미 다른 스택에 속해 있어 이 상태 파일을 반입할 수 없습니다',
  'pages.provision.stateIo.import.foreign.tag': '다른 스택에 속함',
  'pages.provision.stateIo.import.noResources': '상태 파일에 리소스가 없습니다',
  'pages.provision.stateIo.import.submit': '반입',
  'pages.provision.stateIo.import.close': '닫기',
  'pages.provision.stateIo.import.done': '반입했습니다',
  'pages.provision.stateIo.import.done.description':
    '리소스 {count}개를 상태 버전 {serial}(으)로 기록했습니다. 플랫폼이 확인 계획을 생성해 선언과 상태가 일치하는지 대조하고 있습니다. 변경이 없으면 스택은 "동기화됨"이 되고, 변경이 있으면 차이에 맞게 구성을 조정하세요.',
  'pages.provision.stateIo.import.viewConfirm': '확인 계획의 실행 보기',
  'pages.provision.stateIo.import.noConfirm':
    '확인 계획이 자동으로 제출되지 않았습니다(원인은 변경 기록 참고). 변경 계획을 직접 생성하세요.',
  'pages.provision.stateOp.import': '기존 리소스 가져오기',
  'pages.provision.stateOp.import.title': '기존 리소스 가져오기',
  'pages.provision.stateOp.import.description':
    '클라우드에 이미 있는 리소스를 이 스택의 관리 대상으로 넣습니다. 리소스는 템플릿에 선언되어 있어야 하고, 이 스택의 상태에 없어야 하며, 다른 스택에 속해 있지 않아야 합니다. 등록하면 다음 변경 계획에 포함되고, 승인·적용된 뒤에야 상태에 들어갑니다. 클라우드 리소스는 변경되지 않습니다.',
  'pages.provision.stateOp.import.address.tip':
    '템플릿 루트 모듈에 선언된 리소스 주소. 인덱스를 붙일 수 있습니다(예: alicloud_instance.web, alicloud_instance.web[0])',
  'pages.provision.stateOp.import.externalId.tip': '클라우드에서의 리소스 ID',
  'pages.provision.stateOp.note': '설명',
  'pages.provision.stateOp.forget': '리소스 제외',
  'pages.provision.stateOp.forget.action': '제외',
  'pages.provision.stateOp.forget.title':
    '리소스를 상태에서 제외(삭제하지 않음)',
  'pages.provision.stateOp.forget.description':
    '플랫폼은 이 리소스를 더 이상 관리하지 않으며 클라우드 리소스는 그대로 남습니다. 템플릿에서 이미 선언이 빠져 있어야 합니다(그렇지 않으면 다음 계획에서 다시 생성됩니다). 등록하면 다음 변경 계획에 포함되고, 승인·적용된 뒤에야 상태에서 제외됩니다.',
  'pages.provision.stateOp.forget.address.tip':
    '스택의 현재 상태에 있는 리소스 주소. 인덱스를 붙일 수 있습니다',
  'pages.provision.stateOp.hint':
    '가져오기와 제외는 플랫폼이 기록한 상태만 바꾸고 클라우드 리소스는 바꾸지 않습니다. 등록한 작업은 다음 변경 계획에 포함되며 계획이 승인·적용되면 반영됩니다. 계획이 반려·무효·만료되면 처리 대기로 돌아갑니다. 스택에 진행 중인 실행이나 끝나지 않은 계획이 있거나 분할 / 병합 중일 때는 등록하거나 삭제할 수 없습니다.',
  'pages.provision.stateOp.empty': '상태 작업이 아직 없습니다',
  'pages.provision.stateOp.column.kind': '유형',
  'pages.provision.stateOp.column.plan': '계획',
  'pages.provision.stateOp.failReason': '실패 원인: {reason}',
  'pages.provision.stateOp.source.transfer': '분할 / 병합으로 등록됨',
  'pages.provision.stateOp.delete.title': '이 상태 작업을 삭제하시겠습니까?',
  'pages.provision.stateOp.delete.description':
    '삭제하면 변경 계획에 더 이상 포함되지 않습니다.',
  'pages.provision.stateOp.blocked.transfer':
    '스택이 분할 / 병합 중이어서 지금은 상태 작업을 변경할 수 없습니다',
  'pages.provision.stateOp.blocked.run':
    '스택에 진행 중인 실행이 있습니다. 끝난 뒤에 진행하세요',
  'pages.provision.stateOp.blocked.plan':
    '스택에 끝나지 않은 변경 계획이 있습니다. 철회하거나 끝난 뒤에 진행하세요',
  'pages.provision.stateOp.blocked.status':
    '스택이 드리프트 발생 또는 대조 필요 상태입니다. 먼저 처리하세요',
  'pages.provision.stateOp.orphan': '상태로 가져오기',
  'pages.provision.stateOp.orphan.title':
    '이 고아 리소스를 상태로 가져오시겠습니까?',
  'pages.provision.stateOp.orphan.description':
    '리소스 주소 {address}, 클라우드 ID {externalId}. 리소스는 템플릿에 선언되어 있어야 합니다. 등록하면 다음 변경 계획에 포함되고, 승인·적용된 뒤에야 상태에 들어갑니다. 클라우드 리소스는 변경되지 않습니다.',
  'pages.provision.stateOp.registered':
    '등록했습니다. 변경 계획을 생성해 적용하면 반영됩니다',
  'pages.provision.stateOp.registered.planNow':
    '지금 변경 계획을 생성하시겠습니까?',
  'pages.provision.stateOp.registered.later': '나중에',
  'pages.provision.transfer.hint':
    '리소스 묶음을 한 스택에서 다른 스택으로 옮깁니다. 두 스택의 상태만 바뀌고 클라우드 리소스는 바뀌지 않습니다. 플랫폼은 여섯 단계를 차례로 수행합니다. 대상 스택에서 가져오기 계획을 생성·적용하고 차이가 없는지 확인한 다음, 원본 스택에서 제외 계획을 생성·적용하고 차이가 없는지 확인합니다. 도중에 실패하거나 중단되면 두 스택 모두 "대조 필요" 상태가 됩니다.',
  'pages.provision.transfer.create': '이전 시작',
  'pages.provision.transfer.create.title': '"{name}"에서 리소스 옮기기',
  'pages.provision.transfer.create.description':
    '선택한 리소스를 대상 스택으로 옮깁니다. 시작하기 전에 아래 항목을 확인하세요. 지켜지지 않으면 이전이 실패합니다.',
  'pages.provision.transfer.create.rule.revision':
    '원본 스택에는 이 리소스를 뺀 새 구성을, 대상 스택에는 이 리소스를 선언한 새 구성을 미리 저장해 두어야 합니다. 그렇지 않으면 계획에 가져오기·제외 외의 변경이 나타나 이전이 실패합니다.',
  'pages.provision.transfer.create.rule.locked':
    '이전하는 동안에는 두 스택 모두 다른 쓰기 작업을 할 수 없습니다.',
  'pages.provision.transfer.create.rule.clean':
    '두 스택 모두 검토 대기 중인 미채택 상태, 처리 대기 중인 상태 작업, 진행 중인 실행, 끝나지 않은 계획이 없어야 합니다.',
  'pages.provision.transfer.create.rule.production':
    '운영 환경의 스택이 포함되면 "상위 승인" 권한이 필요합니다.',
  'pages.provision.transfer.create.rule.autoApprove':
    '플랫폼은 상태만 바꾸는 계획만 자동 승인합니다. 계획에 다른 변경이 있으면 이전이 실패합니다.',
  'pages.provision.transfer.target': '대상 스택',
  'pages.provision.transfer.items': '옮길 리소스',
  'pages.provision.transfer.items.tip':
    '옮길 리소스를 선택하세요(최대 {max}개). 대상 주소를 비워 두면 원본 주소와 같습니다.',
  'pages.provision.transfer.items.selected': '{count}개 선택됨',
  'pages.provision.transfer.item.source': '원본 주소',
  'pages.provision.transfer.item.target': '대상 주소',
  'pages.provision.transfer.create.noItems': '리소스를 하나 이상 선택하세요',
  'pages.provision.transfer.created': '이전을 시작했습니다',
  'pages.provision.transfer.empty':
    '이 스택은 아직 이전에 참여한 적이 없습니다',
  'pages.provision.transfer.column.direction': '방향',
  'pages.provision.transfer.direction.out': '내보냄',
  'pages.provision.transfer.direction.in': '들여옴',
  'pages.provision.transfer.column.peer': '상대 스택',
  'pages.provision.transfer.column.step': '현재 단계',
  'pages.provision.transfer.column.current': '현재 계획 / 실행',
  'pages.provision.transfer.column.failReason': '실패 원인',
  'pages.provision.transfer.doneTime': '종료 {time}',
  'pages.provision.transfer.abort': '이전 중단',
  'pages.provision.transfer.abort.title': '이 이전을 중단하시겠습니까?',
  'pages.provision.transfer.abort.description':
    '이전으로 만들어졌지만 아직 적용되지 않은 계획은 무효가 되고, 두 스택 모두 "대조 필요" 상태가 됩니다. 각 스택에서 읽기 전용 대조를 실행하세요. 이미 적용된 단계는 되돌려지지 않습니다.',
  'pages.provision.transfer.abort.reason': '중단 사유',
  'pages.provision.transfer.abort.busy':
    '이 이전의 실행이 아직 진행 중입니다. 끝날 때까지 기다리거나 먼저 그 실행을 중지한 뒤 중단하세요',
  'pages.provision.transfer.aborted': '이전을 중단했습니다',
  'pages.provision.transfer.blocked.empty': '스택에 옮길 리소스가 없습니다',
  'pages.provision.transfer.blocked.transfer':
    '스택이 이미 이전에 참여하고 있습니다',
  'pages.provision.transfer.blocked.busy':
    '스택에 진행 중인 실행 또는 끝나지 않은 계획이 있습니다',
  'pages.provision.transfer.blocked.stateOps':
    '스택에 끝나지 않은 상태 작업이 있습니다. 먼저 계획을 생성해 적용하거나 삭제하세요',
  'pages.provision.transfer.notice':
    '"{peer}"와(과) 분할 / 병합하는 중입니다. 당분간 다른 쓰기 작업은 받지 않습니다.',
  'pages.provision.transfer.notice.view': '이전 보기',
};
