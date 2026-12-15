/** 플러그인 관리 페이지 문구(시스템 관리 → 플러그인 관리) */
export default {
  'enum.plugin.group.notify': '알림 채널',
  'enum.plugin.group.cmdb': '리소스 수집기',
  'enum.plugin.state.running': '실행 중',
  'enum.plugin.state.stopped': '중지됨',
  'enum.plugin.state.backoff': '백오프 중',
  'enum.plugin.state.quarantined': '격리됨',
  'enum.plugin.state.disabled': '비활성화됨',
  'enum.plugin.state.failed': '로드 실패',
  'pages.system.plugin.intro':
    "플러그인 파일(매니페스트와 서명 포함)을 각 호스트 인스턴스의 플러그인 디렉터리에 넣으면 시스템이 자동으로 발견합니다. '등록 대기'에서 확인하기만 하면 되고 수동 입력은 필요 없습니다. 버전과 플러그인 정보는 매니페스트에서 가져오며, 로드 시 프로그램과 항목별로 대조하고 일치하지 않으면 적용되지 않습니다.",
  'pages.system.plugin.search.placeholder': '번들 이름 / 메모',
  'pages.system.plugin.edit.title': '플러그인 번들 편집: {name}',
  'pages.system.plugin.detail.title': '플러그인 번들: {name}',
  'pages.system.plugin.detail.revision': '리비전 {n}',
  'pages.system.plugin.detail.signed': '서명 있음',
  'pages.system.plugin.detail.unsigned': '서명 없음',
  'pages.system.plugin.column.name': '번들 이름',
  'pages.system.plugin.column.group': '그룹',
  'pages.system.plugin.column.version': '버전',
  'pages.system.plugin.column.items': '플러그인',
  'pages.system.plugin.column.instances': '인스턴스',
  'pages.system.plugin.column.instances.tooltip':
    '최근 2분 안에 보고한 호스트 인스턴스입니다. 로드 실패, 격리, 또는 현재 리비전을 아직 따라가지 못한 인스턴스는 비정상으로 간주합니다.',
  'pages.system.plugin.instances.none': '인스턴스 없음',
  'pages.system.plugin.instances.ok': '{total}개 정상',
  'pages.system.plugin.instances.failed': '{failed} / {total} 비정상',
  'pages.system.plugin.action.detail': '상세',
  'pages.system.plugin.action.enable': '활성화',
  'pages.system.plugin.action.disable': '비활성화',
  'pages.system.plugin.action.restart': '재시작',
  'pages.system.plugin.enable.success':
    '활성화했습니다. 각 인스턴스의 다음 비교 주기에 적용됩니다',
  'pages.system.plugin.disable.title':
    "플러그인 번들 '{name}'을(를) 비활성화할까요?",
  'pages.system.plugin.disable.description':
    '비활성화하면 각 인스턴스가 해당 프로세스를 중지하고, 이 플러그인을 사용하는 업무(수집 소스 등)는 다시 활성화할 때까지 실패합니다.',
  'pages.system.plugin.disable.success':
    '비활성화했습니다. 각 인스턴스의 다음 비교 주기에 적용됩니다',
  'pages.system.plugin.restart.title':
    "플러그인 번들 '{name}'을(를) 재시작할까요?",
  'pages.system.plugin.restart.description':
    '각 인스턴스가 새 프로세스로 교체합니다: 새 프로세스가 준비된 뒤에 전환되므로 진행 중인 호출에는 영향이 없습니다.',
  'pages.system.plugin.restart.success':
    '재시작을 요청했습니다. 각 인스턴스의 다음 비교 주기에 실행됩니다',
  'pages.system.plugin.delete.title':
    "플러그인 번들 '{name}'을(를) 삭제할까요?",
  'pages.system.plugin.delete.description':
    '삭제하면 각 인스턴스가 이를 언로드하고 프로세스를 중지합니다. 아직 업무에서 참조하는(수집 소스의 공급자 등) 플러그인 번들은 삭제할 수 없습니다.',
  'pages.system.plugin.section.limits': '리소스 및 호출 한도',
  'pages.system.plugin.form.fileName': '파일 이름',
  'pages.system.plugin.form.signature': '서명',
  'pages.system.plugin.form.remark': '메모',
  'pages.system.plugin.limit.allDefault': '모두 기본값 사용',
  'pages.system.plugin.limit.memoryMb': '메모리(MiB)',
  'pages.system.plugin.limit.memoryMb.tooltip':
    '프로세스의 메모리 상한입니다. 한도를 초과한 프로세스는 종료되고 크래시로 처리됩니다. 16-65536.',
  'pages.system.plugin.limit.memoryMb.default': '기본값 256',
  'pages.system.plugin.limit.cpus': 'CPU(코어)',
  'pages.system.plugin.limit.cpus.tooltip':
    '사용 가능한 CPU 코어 수입니다. 소수도 가능합니다. 0.05-64.',
  'pages.system.plugin.limit.cpus.default': '기본값 1',
  'pages.system.plugin.limit.pids': '프로세스 수',
  'pages.system.plugin.limit.pids.tooltip':
    '프로세스와 스레드 총수의 상한입니다. 호스트에서 cgroup 격리를 켰을 때만 적용됩니다. 16-4096.',
  'pages.system.plugin.limit.pids.default': '기본값 128',
  'pages.system.plugin.limit.maxConcurrency': '동시 호출',
  'pages.system.plugin.limit.maxConcurrency.tooltip':
    '동시에 진행 중인 호출 수의 상한입니다. 초과한 호출은 대기열에 쌓입니다. 1-1024.',
  'pages.system.plugin.limit.maxConcurrency.default': '기본값 16',
  'pages.system.plugin.limit.callTimeoutMs': '호출 시간 초과(밀리초)',
  'pages.system.plugin.limit.callTimeoutMs.tooltip':
    '한 번 호출의 소요 시간 상한입니다. 연속해서 시간 초과되는 프로세스는 멈춤으로 처리됩니다. 100-600000.',
  'pages.system.plugin.limit.callTimeoutMs.default': '기본값 10000',
  'pages.system.plugin.limit.idleTimeoutS': '유휴 회수(초)',
  'pages.system.plugin.limit.idleTimeoutS.tooltip':
    '호출이 없는 상태가 이 시간(초) 지속되면 프로세스를 중지하고, 다음 호출 때 자동으로 다시 띄웁니다. 비워 두면 유휴 때문에 중지하지 않습니다. 최대 86400.',
  'pages.system.plugin.limit.idleTimeoutS.default': '기본값은 회수 안 함',
  'pages.system.plugin.limit.maxResponseMb': '응답 상한(MiB)',
  'pages.system.plugin.limit.maxResponseMb.tooltip':
    '한 번 호출의 응답 본문 크기 상한입니다. 1-64.',
  'pages.system.plugin.limit.maxResponseMb.default': '기본값 4',
  'pages.system.plugin.instance.title': '인스턴스 상태',
  'pages.system.plugin.instance.tip':
    '각 호스트 인스턴스가 보고하며 10초마다 자동 새로 고침됩니다. 상태는 최대 한 비교 주기 늦어질 수 있습니다. 오류 메시지가 있는 행은 펼쳐서 볼 수 있습니다.',
  'pages.system.plugin.instance.empty':
    '아직 보고한 인스턴스가 없습니다. 해당 서비스에서 플러그인 런타임(plugin.enabled)을 켰고 레지스트리에 접근할 수 있는지 확인하세요.',
  'pages.system.plugin.instance.id': '인스턴스',
  'pages.system.plugin.instance.outOfSync': '업데이트 대기',
  'pages.system.plugin.instance.notLoaded': '로드 안 됨',
  'pages.system.plugin.instance.isolation': '격리 방식',
  'pages.system.plugin.instance.memory': '메모리',
  'pages.system.plugin.instance.starts': '시작 횟수',
  'pages.system.plugin.instance.reportTime': '보고 시각',
  'pages.system.plugin.instance.stale': '응답 없음',
  'enum.plugin.discovery.new': '등록 대기',
  'enum.plugin.discovery.upgrade': '업그레이드 가능',
  'enum.plugin.discovery.registered': '등록됨',
  'enum.plugin.discovery.invalid': '사용 불가',
  'enum.plugin.audit.create': '등록',
  'enum.plugin.audit.upgrade': '업그레이드',
  'enum.plugin.audit.update': '수정',
  'enum.plugin.audit.enable': '활성화',
  'enum.plugin.audit.disable': '비활성화',
  'enum.plugin.audit.restart': '재시작',
  'enum.plugin.audit.delete': '삭제',
  'pages.system.plugin.discovery.title': '등록 대기',
  'pages.system.plugin.discovery.tip':
    "각 호스트 인스턴스의 플러그인 디렉터리에서 발견한 파일이며 10초마다 새로 고침됩니다. 복사가 끝나고 두 차례 안정된 뒤에야 표시됩니다. '인스턴스' 열은: 이 파일을 가진 인스턴스 수 / 온라인 인스턴스 총수입니다.",
  'pages.system.plugin.discovery.empty':
    '아직 발견된 파일이 없습니다. 해당 서비스에서 플러그인 런타임(plugin.enabled)을 켰고, 플러그인 파일을 그 플러그인 디렉터리에 넣었는지 확인하세요.',
  'pages.system.plugin.discovery.file': '파일',
  'pages.system.plugin.discovery.bundle': '플러그인 번들 / 버전',
  'pages.system.plugin.discovery.coverage': '인스턴스',
  'pages.system.plugin.discovery.sig.verified': '검증됨',
  'pages.system.plugin.discovery.sig.unverified': '미검증',
  'pages.system.plugin.discovery.sig.none': '서명 없음',
  'pages.system.plugin.discovery.register': '등록',
  'pages.system.plugin.discovery.upgrade': '업그레이드',
  'pages.system.plugin.discovery.register.title':
    "플러그인 번들 '{name}' {version}을(를) 등록할까요?",
  'pages.system.plugin.discovery.register.description':
    '등록하면 각 인스턴스가 다음 비교 주기에 로드합니다. 서명 필수 인스턴스는 서명 검증을 통과한 파일만 로드합니다.',
  'pages.system.plugin.discovery.register.success':
    '등록했습니다. 각 인스턴스가 다음 비교 주기에 로드합니다',
  'pages.system.plugin.discovery.upgrade.title':
    "플러그인 번들 '{name}'을(를) {version}(으)로 업그레이드할까요?",
  'pages.system.plugin.discovery.upgrade.description':
    '각 인스턴스가 이 파일로 핫 스왑합니다: 새 프로세스가 대조를 통과한 뒤에 전환되며, 뜨지 않으면 이전 버전을 계속 씁니다. 새 버전에서 빠진 플러그인이 아직 업무에서 참조되면 업그레이드가 거부됩니다.',
  'pages.system.plugin.discovery.upgrade.success':
    '업그레이드했습니다. 각 인스턴스가 다음 비교 주기에 핫 스왑합니다',
  'pages.system.plugin.discovery.partial':
    '{have} / {total} 인스턴스에만 이 파일이 있고 나머지 인스턴스는 파일이 갖춰지기 전까지 로드에 실패합니다(이미 실행 중인 이전 버전은 영향을 받지 않습니다).',
  'pages.system.plugin.host.warning':
    '보안 기준을 충족하지 않는 호스트 인스턴스가 있습니다',
  'pages.system.plugin.host.conflict':
    '인스턴스 식별자 충돌(여러 프로세스가 같은 식별자를 공유해 보고된 상태가 서로 덮어씁니다. 인스턴스마다 다른 plugin.instance_id를 설정하세요): ',
  'pages.system.plugin.host.unsigned':
    '서명 불필요(개발 모드. 플러그인을 등록할 수 있고 플러그인 디렉터리에 쓸 수 있는 사람이면 누구나 임의 코드를 실행할 수 있음): ',
  'pages.system.plugin.host.noCgroup':
    'cgroup 격리 없음(리소스 한도가 주기 샘플링으로 강등됨): ',
  'pages.system.plugin.audit.title': '작업 기록',
  'pages.system.plugin.audit.time': '시각',
  'pages.system.plugin.audit.action': '작업',
  'pages.system.plugin.audit.operator': '작업자',
  'pages.system.plugin.audit.detail': '변경 내용',
  'pages.system.plugin.discovery.unverified':
    '이 파일의 서명이 검증을 통과하지 못했습니다(서명이 없거나 인스턴스에 해당 공개 키가 설정되어 있지 않음): 서명 필수 인스턴스는 로드를 거부합니다.',
  'enum.plugin.discovery.previous': '이전 버전',
  'pages.system.plugin.discovery.rollback': '롤백',
  'pages.system.plugin.discovery.rollback.title':
    "플러그인 번들 '{name}'을(를) {version}(으)로 롤백할까요?",
  'pages.system.plugin.discovery.rollback.description':
    '업그레이드 전에 사용하던 파일입니다. 각 인스턴스가 이 파일로 핫 스왑해 돌아갑니다: 새 프로세스가 대조를 통과한 뒤에 전환되며, 뜨지 않으면 현재 버전을 계속 씁니다.',
  'pages.system.plugin.discovery.rollback.success':
    '롤백했습니다. 각 인스턴스가 다음 비교 주기에 핫 스왑합니다',
};
