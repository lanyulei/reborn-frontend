/** 컨테이너 플랫폼: 변경 승인(변경 신청, 긴급 변경, 셀프서비스 신청) */
export default {
  'menu.k8s.change': '변경 신청',
  'permission.k8s.change.cancel': '변경 신청 회수',
  'permission.k8s.change.bypass': '긴급 변경(승인 면제)',
  'pages.k8s.approval.notice':
    '이 클러스터의 변경에는 승인이 필요합니다: 제출하면 티켓이 생성되고, 승인되면 시스템이 사용자 신분으로 실행합니다.',
  'pages.k8s.approval.emergencyOn':
    '긴급 변경 모드가 켜져 있습니다: 작업이 즉시 실행되며(승인 없음) 감사에 긴급 변경으로 표시됩니다.',
  'pages.k8s.approval.emergency': '긴급 변경(승인 면제)',
  'pages.k8s.approval.emergency.title': '긴급 변경(승인 면제)을 켤까요?',
  'pages.k8s.approval.emergency.content':
    '켜면 이 클러스터에서의 변경이 승인을 건너뛰고 즉시 실행되며, 모든 작업이 감사에 긴급 변경으로 표시됩니다. 페이지를 떠나거나 클러스터를 전환하면 자동으로 꺼집니다.',
  'pages.k8s.approval.emergency.type':
    '확인을 위해 클러스터 이름 {name}을(를) 입력하세요',
  'pages.k8s.approval.emergency.ok': '켜기',
  'pages.k8s.approval.submitted': '승인에 제출했습니다',
  'pages.k8s.approval.submitted.desc':
    '클러스터는 아직 변경되지 않았습니다. 승인 후 시스템이 실행하고 결과를 알려드립니다.',
  'pages.k8s.approval.viewTicket': '티켓 {number} 보기',
  'pages.k8s.approval.viewChange': '변경 신청 보기',
  'pages.k8s.approval.template': '승인 티켓 템플릿',
  'pages.k8s.approval.template.tooltip':
    '설정하면 이 클러스터의 쓰기 작업이 먼저 티켓으로 제출되고, 승인 후 시스템이 신청자 신분으로 실행합니다. 템플릿 필수 필드는 텍스트 유형 summary / cluster / namespace / target / detail / link / reason 만 가능합니다.',
  'pages.k8s.approval.template.placeholder': '선택 안 함 = 변경에 승인 불필요',
  'pages.k8s.approval.setting': '셀프서비스 신청 설정',
  'pages.k8s.approval.setting.desc':
    '티켓 템플릿을 지정해야 해당 신청 입구가 열립니다. 신청은 승인 후 시스템이 실행합니다.',
  'pages.k8s.approval.setting.namespaceRequestTemplateId':
    '네임스페이스 신청에 사용하는 티켓 템플릿',
  'pages.k8s.approval.setting.permissionRequestTemplateId':
    '클러스터 권한 신청에 사용하는 티켓 템플릿',
  'pages.k8s.approval.setting.placeholder': '선택 안 함 = 열지 않음',
  'pages.k8s.approval.setting.extra':
    '템플릿 필수 필드는 텍스트 유형 summary / cluster / namespace / target / detail / link / reason 만 가능합니다',
  'pages.k8s.approval.saved': '저장되었습니다',
  'pages.k8s.approval.reason': '신청 사유',
  'pages.k8s.approval.request.submit': '신청 제출',
  'pages.k8s.approval.request.submitted':
    '티켓 {number}이(가) 생성되었습니다. 승인 후 시스템이 실행합니다.',
  'pages.k8s.approval.ns.request': '네임스페이스 신청',
  'pages.k8s.approval.ns.desc':
    '승인 후 시스템이 네임스페이스를 생성하고 입력 내용에 따라 쿼터와 컨테이너 기본 리소스를 설정합니다. 비워 둔 항목은 설정하지 않습니다.',
  'pages.k8s.approval.ns.requestsCpu': '쿼터: CPU requests',
  'pages.k8s.approval.ns.requestsMemory': '쿼터: 메모리 requests',
  'pages.k8s.approval.ns.limitsCpu': '쿼터: CPU limits',
  'pages.k8s.approval.ns.limitsMemory': '쿼터: 메모리 limits',
  'pages.k8s.approval.ns.pods': '쿼터: Pod 수',
  'pages.k8s.approval.ns.defaultRequestCpu': '컨테이너 기본 CPU requests',
  'pages.k8s.approval.ns.defaultRequestMemory': '컨테이너 기본 메모리 requests',
  'pages.k8s.approval.ns.defaultCpu': '컨테이너 기본 CPU limits',
  'pages.k8s.approval.ns.defaultMemory': '컨테이너 기본 메모리 limits',
  'pages.k8s.approval.perm.request': '권한 신청',
  'pages.k8s.approval.perm.desc':
    '승인 후 권한이 본인에게 부여되며 약 10초 후 적용됩니다. 클러스터 관리자는 신청할 수 없습니다.',
  'pages.k8s.approval.perm.namespace.extra':
    '네임스페이스 이름을 입력하세요. * 는 전체 네임스페이스를 의미합니다',
  'pages.k8s.changeOrder.detail': '변경 신청 상세',
  'pages.k8s.changeOrder.search': '객체 이름 / 설명 / 신청자 / 티켓 번호',
  'pages.k8s.changeOrder.scope.mine': '내가 제출한 것',
  'pages.k8s.changeOrder.scope.all': '전체',
  'pages.k8s.changeOrder.summary': '변경 내용',
  'pages.k8s.changeOrder.status': '상태',
  'pages.k8s.changeOrder.status.1': '승인 대기',
  'pages.k8s.changeOrder.status.2': '승인됨, 실행 대기',
  'pages.k8s.changeOrder.status.3': '실행 중',
  'pages.k8s.changeOrder.status.4': '실행 성공',
  'pages.k8s.changeOrder.status.5': '실행 실패',
  'pages.k8s.changeOrder.status.6': '승인 거부',
  'pages.k8s.changeOrder.status.7': '회수됨',
  'pages.k8s.changeOrder.status.8': '만료됨',
  'pages.k8s.changeOrder.ticket': '승인 티켓',
  'pages.k8s.changeOrder.requester': '신청자',
  'pages.k8s.changeOrder.createTime': '제출 시간',
  'pages.k8s.changeOrder.approveTime': '승인 시간',
  'pages.k8s.changeOrder.finishTime': '종료 시간',
  'pages.k8s.changeOrder.message': '설명',
  'pages.k8s.changeOrder.approvedHint':
    '승인되어 시스템 실행을 기다리고 있습니다. {time} 이후에도 미실행이면 무효화됩니다.',
  'pages.k8s.changeOrder.applied':
    '실행 도중 실패했습니다. 아래 객체는 이미 변경되었습니다',
  'pages.k8s.changeOrder.params': '신청 내용',
  'pages.k8s.changeOrder.items': '대상 객체',
  'pages.k8s.changeOrder.items.hint':
    '실행 전 아래 필드를 항목별로 대조합니다: 제출 시와 일치할 때만 실행됩니다. 승인 중 변경되었다면 실행되지 않고 어떤 필드인지 표시됩니다.',
  'pages.k8s.changeOrder.field': '대상 필드',
  'pages.k8s.changeOrder.field.before': '제출 시',
  'pages.k8s.changeOrder.field.after': '변경 후',
  'pages.k8s.changeOrder.cancel': '회수',
  'pages.k8s.changeOrder.cancel.title': '이 변경 신청을 회수할까요?',
  'pages.k8s.changeOrder.cancel.desc':
    '신청자 본인 또는 슈퍼 관리자만 회수할 수 있습니다. 승인 티켓도 함께 회수되며 변경은 실행되지 않습니다.',
  'pages.k8s.changeOrder.cancel.done': '회수했습니다',
};
