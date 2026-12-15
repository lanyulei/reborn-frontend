/** 컨테이너 플랫폼 · 리소스 상세(네임스페이스 / 노드 / 워크로드 / Pod 및 각종 리소스의 상세 페이지와 공통 컴포넌트) */
export default {
  // ---- 공통 ----
  'pages.k8s.detail.tab.metadata': '메타데이터',
  'pages.k8s.detail.basicInfo': '기본 정보',
  'pages.k8s.detail.loading': '불러오는 중',
  'pages.k8s.detail.index': '순번',
  'pages.k8s.detail.ip': 'IP 주소',
  'pages.k8s.detail.capacity': '용량',
  'pages.k8s.detail.usage': '사용량',
  'pages.k8s.detail.used': '사용됨',
  'pages.k8s.detail.usedPercent': '사용됨: {percent}%',
  'pages.k8s.detail.noLimit': '상한 없음',
  'pages.k8s.detail.noRequest': '요청 없음',
  'pages.k8s.detail.keyLabel': '키:',
  'pages.k8s.detail.valueLabel': '값:',
  'pages.k8s.detail.containerName': '컨테이너: {name}',
  'pages.k8s.detail.containerEnv': '컨테이너 환경 변수',
  'pages.k8s.detail.containerPorts': '컨테이너 포트',
  'pages.k8s.detail.containerMounts': '컨테이너 마운트',
  'pages.k8s.detail.source': '출처',
  'pages.k8s.detail.target': '대상',
  'pages.k8s.detail.all': '전체',
  'pages.k8s.detail.resourceName': '리소스 이름',
  'pages.k8s.detail.shell.empty': '리소스 상세가 아직 없습니다',

  // ---- 상태 원문 → 문구 ----
  'pages.k8s.detail.status.succeeded': '완료됨',
  'pages.k8s.detail.status.terminated': '종료됨',
  'pages.k8s.detail.status.containerCreating': '컨테이너 생성 중',
  'pages.k8s.detail.status.podInitializing': '초기화 중',
  'pages.k8s.detail.status.crashLoopBackOff': '크래시 루프',
  'pages.k8s.detail.status.imagePullFailed': '이미지 풀 실패',
  'pages.k8s.detail.status.invalidImageName': '이미지 이름이 잘못됨',
  'pages.k8s.detail.status.createContainerConfigError': '컨테이너 설정 오류',
  'pages.k8s.detail.status.oomKilled': '메모리 초과(OOM)',
  'pages.k8s.detail.status.unschedulable': '스케줄링 불가',
  'pages.k8s.detail.status.notReady': '준비 안 됨',
  'pages.k8s.detail.status.schedulingDisabled': '스케줄링 금지됨',
  'pages.k8s.detail.status.active': '활성',
  'pages.k8s.detail.status.bound': '바인딩됨',
  'pages.k8s.detail.status.available': '사용 가능',
  'pages.k8s.detail.status.released': '해제됨',
  'pages.k8s.detail.status.lost': '유실',

  // ---- 네임스페이스 ----
  'pages.k8s.detail.namespace.notFound': '네임스페이스를 찾을 수 없습니다',
  'pages.k8s.detail.namespace.resourceStatus': '리소스 상태',
  'pages.k8s.detail.quota.cpuRequest': 'CPU 요청',
  'pages.k8s.detail.quota.cpuLimit': 'CPU 제한',
  'pages.k8s.detail.quota.memoryRequest': '메모리 요청',
  'pages.k8s.detail.quota.memoryLimit': '메모리 제한',
  'pages.k8s.detail.quota.empty':
    "이 네임스페이스에는 쿼터와 기본 컨테이너 쿼터가 아직 설정되어 있지 않습니다. 네임스페이스 목록의 '쿼터' 작업에서 설정할 수 있습니다.",
  'pages.k8s.detail.quota.defaultContainer': '기본 컨테이너 쿼터',
  'pages.k8s.detail.quota.project': '프로젝트 쿼터',
  'pages.k8s.detail.quota.resourceType': '리소스 유형',

  // ---- 이벤트 ----
  'pages.k8s.detail.event.daysAgo': '{count}일 전',
  'pages.k8s.detail.event.hoursAgo': '{count}시간 전',
  'pages.k8s.detail.event.minutesAgo': '{count}분 전',
  'pages.k8s.detail.event.justNow': '방금',
  'pages.k8s.detail.event.normal': '정상',
  'pages.k8s.detail.event.warning': '경고',
  'pages.k8s.detail.event.lastTime': '발생 시간',
  'pages.k8s.detail.event.source': '출처',
  'pages.k8s.detail.event.message': '메시지',
  'pages.k8s.detail.event.search': '이벤트 유형 / 사유 / 출처 / 메시지 검색',

  // ---- 레플리카 ----
  'pages.k8s.detail.replica.title': '레플리카',
  'pages.k8s.detail.replica.desired': '원하는 레플리카 수: {count}',
  'pages.k8s.detail.replica.current': '현재 레플리카 수: {count}',
  'pages.k8s.detail.replica.increase': '레플리카 늘리기',
  'pages.k8s.detail.replica.decrease': '레플리카 줄이기',
  'pages.k8s.detail.replica.unsupported':
    '이 유형은 수동 레플리카 조정을 지원하지 않습니다',

  // ---- 워크로드 ----
  'pages.k8s.detail.workload.stopped': '중지됨',
  'pages.k8s.detail.workload.updating': '업데이트 중',
  'pages.k8s.detail.workload.starting': '시작 중',
  'pages.k8s.detail.workload.env.configMap': 'ConfigMap {name} / {key}',
  'pages.k8s.detail.workload.env.secret': 'Secret {name} / {key}',
  'pages.k8s.detail.workload.env.field': '필드 {path}',
  'pages.k8s.detail.workload.env.resource': '리소스 {resource}',
  'pages.k8s.detail.workload.notFound': '워크로드를 찾을 수 없습니다',
  'pages.k8s.detail.workload.scaled': '레플리카 수가 업데이트되었습니다',
  'pages.k8s.detail.workload.scale.title': '레플리카 수를 조정할까요?',
  'pages.k8s.detail.workload.scale.content':
    '현재 원하는 레플리카 수는 {current}입니다. {next}(으)로 조정할까요?',
  'pages.k8s.detail.workload.scale.ok': '조정 확인',
  'pages.k8s.detail.workload.scale.noPermission':
    '레플리카를 조정할 권한이 없습니다',
  'pages.k8s.detail.workload.containers': '컨테이너 상태 관리',
  'pages.k8s.detail.workload.revisions': '수정 기록',
  'pages.k8s.detail.workload.metadata.title': '레이블 및 어노테이션',
  'pages.k8s.detail.workload.metadata.desc':
    '워크로드 자체의 레이블과 어노테이션입니다.',

  // ---- 컨테이너(워크로드 템플릿) ----
  'pages.k8s.detail.container.memory': '메모리 {value}',
  'pages.k8s.detail.container.pull.always': '매번 이미지 풀',
  'pages.k8s.detail.container.pull.never': '로컬 이미지만 사용',
  'pages.k8s.detail.container.pull.ifNotPresent': '로컬 이미지 우선',
  'pages.k8s.detail.container.volume.pvc': '영구 볼륨 클레임',
  'pages.k8s.detail.container.registry': '이미지 레지스트리 주소',
  'pages.k8s.detail.container.requests': '리소스 요청',
  'pages.k8s.detail.container.pullPolicy': '이미지 풀 정책',
  'pages.k8s.detail.container.protocol': '프로토콜',
  'pages.k8s.detail.container.volumeType': '볼륨 유형: {type}',
  'pages.k8s.detail.container.readOnly': '(읽기 전용)',
  'pages.k8s.detail.container.current': '컨테이너: {name}',
  'pages.k8s.detail.container.empty': '컨테이너가 없습니다',

  // ---- Pod 표 / Pod 상세 ----
  'pages.k8s.detail.pod.nodeIp': '노드 IP',
  'pages.k8s.detail.pod.nodeName': '노드 이름',
  'pages.k8s.detail.pod.containerLogs': '컨테이너 로그',
  'pages.k8s.detail.pod.logsTitle': '컨테이너 로그 · {pod} / {container}',
  'pages.k8s.detail.pod.search': 'Pod 이름 / IP / 노드 / 상태 검색',
  'pages.k8s.detail.pod.image': '이미지: {image}',
  'pages.k8s.detail.pod.desiredCpu': '원하는 CPU',
  'pages.k8s.detail.pod.actualCpu': '실제 CPU',
  'pages.k8s.detail.pod.desiredMemory': '원하는 메모리',
  'pages.k8s.detail.pod.actualMemory': '실제 메모리',
  'pages.k8s.detail.pod.allocatedCpu': '할당 CPU',
  'pages.k8s.detail.pod.allocatedMemory': '할당 메모리',
  'pages.k8s.detail.pod.cpuPolicy': 'CPU 정책',
  'pages.k8s.detail.pod.memoryPolicy': '메모리 정책',
  'pages.k8s.detail.pod.collapseResources': '리소스 상세 접기',
  'pages.k8s.detail.pod.expandResources': '리소스 상세 펼치기',
  'pages.k8s.detail.pod.volumes': '볼륨',
  'pages.k8s.detail.pod.path': '경로',
  'pages.k8s.detail.pod.noVolumes': '볼륨이 없습니다',
  'pages.k8s.detail.pod.env.fieldRef': '필드 참조: {path}',
  'pages.k8s.detail.pod.env.resourceRef': '리소스 참조: {resource}',
  'pages.k8s.detail.pod.cond.scheduled': 'Pod 스케줄링 완료',
  'pages.k8s.detail.pod.cond.scheduled.desc':
    'Pod를 클러스터 내 노드에 스케줄링합니다.',
  'pages.k8s.detail.pod.cond.initialized': '초기화 완료',
  'pages.k8s.detail.pod.cond.initialized.desc':
    '모든 초기화 컨테이너를 시작합니다.',
  'pages.k8s.detail.pod.cond.containersReady': '모든 컨테이너 준비됨',
  'pages.k8s.detail.pod.cond.containersReady.desc':
    'Pod 내 모든 컨테이너를 시작합니다.',
  'pages.k8s.detail.pod.cond.ready': 'Pod 준비됨',
  'pages.k8s.detail.pod.cond.ready.desc':
    '실행을 시작하고 Pod 접근을 허용합니다.',
  'pages.k8s.detail.pod.scheduleResult': '스케줄링 결과',
  'pages.k8s.detail.pod.scheduledTo': '{node}에 스케줄됨',
  'pages.k8s.detail.pod.scheduleResultTip': 'Pod 스케줄링 결과',
  'pages.k8s.detail.pod.statusInfo': '상태 정보',
  'pages.k8s.detail.pod.currentStatus': '현재 상태',

  // ---- 헬스 체크 ----
  'pages.k8s.detail.probe.readiness.desc': '통과해야 Pod가 트래픽을 받습니다.',
  'pages.k8s.detail.probe.liveness.desc': '실패하면 컨테이너를 재시작합니다.',
  'pages.k8s.detail.probe.startup.desc':
    '설정하면 컨테이너 시작이 완료되기 전까지 Readiness와 Liveness 점검을 하지 않습니다.',
  'pages.k8s.detail.probe.times': '{value}회',
  'pages.k8s.detail.probe.notConfigured': '미구성',
  'pages.k8s.detail.probe.initialDelay': '초기 지연',
  'pages.k8s.detail.probe.timeout': '타임아웃',
  'pages.k8s.detail.probe.period': '간격',
  'pages.k8s.detail.probe.items': '{count}항목',
  'pages.k8s.detail.probe.imageDefault': '이미지 기본값 사용',
  'pages.k8s.detail.probe.httpDetail': '{path}(포트 {port})',
  'pages.k8s.detail.probe.tcpDetail': '포트 {port}',
  'pages.k8s.detail.probe.exec': '명령',
  'pages.k8s.detail.probe.generic': '프로브',

  // ---- QoS ----
  'pages.k8s.detail.qos.title': 'QoS 등급',
  'pages.k8s.detail.qos.help': 'QoS 등급 설명',
  'pages.k8s.detail.qos.guaranteed':
    'CPU/메모리 request와 limit이 모두 설정되어 있고 서로 같습니다. 리소스 보장이 가장 높고, 노드 리소스가 부족할 때 가장 마지막에 축출됩니다.',
  'pages.k8s.detail.qos.burstable':
    'request 또는 limit이 최소 하나 설정되어 있지만 Guaranteed 조건은 만족하지 않습니다. 여유 리소스에서 버스트 사용이 가능합니다.',
  'pages.k8s.detail.qos.bestEffort':
    'CPU/메모리 request와 limit이 설정되어 있지 않습니다. 리소스 보장이 없고, 노드 리소스가 부족할 때 가장 먼저 축출됩니다.',

  // ---- 자리에서 리소스 조정 ----
  'pages.k8s.detail.resize.action': '컨테이너 리소스 조정',
  'pages.k8s.detail.resize.noPermission': '리소스를 조정할 권한이 없습니다',
  'pages.k8s.detail.resize.noContainer':
    '컨테이너 데이터가 없습니다. 새로 고침 후 다시 시도하세요',
  'pages.k8s.detail.resize.windows':
    'Windows Pod는 자리에서의 리소스 조정을 지원하지 않습니다',
  'pages.k8s.detail.resize.terminating':
    'Pod가 삭제 중이므로 리소스를 조정할 수 없습니다',
  'pages.k8s.detail.resize.finished':
    '종료된 Pod는 리소스를 조정할 수 없습니다',
  'pages.k8s.detail.resize.notMainContainer':
    '초기화 컨테이너와 임시 컨테이너는 자리에서의 리소스 조정을 지원하지 않습니다',
  'pages.k8s.detail.resize.bestEffort':
    'BestEffort Pod는 리소스를 선언하지 않아, 자리 조정으로 리소스를 추가하면 QoS 등급이 바뀝니다. 상위 워크로드 템플릿에서 조정한 뒤 Pod를 다시 만드세요',
  'pages.k8s.detail.resize.cpuExceeds':
    'CPU 요청은 CPU 제한보다 클 수 없습니다',
  'pages.k8s.detail.resize.memoryExceeds':
    '메모리 요청은 메모리 제한보다 클 수 없습니다',
  'pages.k8s.detail.resize.qosChange':
    '자리 조정으로 QoS 등급을 바꿀 수 없습니다. 현재는 {current}이며 조정 후 {next}(으)로 바뀝니다',

  // ---- 노드 ----
  'pages.k8s.detail.node.notFound': '노드를 찾을 수 없습니다',
  'pages.k8s.detail.node.role.controlPlane': '컨트롤 플레인 노드',
  'pages.k8s.detail.node.role.worker': '워커 노드',
  'pages.k8s.detail.node.osImage': 'OS 버전',
  'pages.k8s.detail.node.os': 'OS 유형',
  'pages.k8s.detail.node.kernel': '커널 버전',
  'pages.k8s.detail.node.runtime': '컨테이너 런타임',
  'pages.k8s.detail.node.kubelet': 'kubelet 버전',
  'pages.k8s.detail.node.kubeProxy': 'kube-proxy 버전',
  'pages.k8s.detail.node.arch': '시스템 아키텍처',
  'pages.k8s.detail.node.tab.status': '실행 상태',
  'pages.k8s.detail.node.tab.capacity': '리소스 사용량',
  'pages.k8s.detail.node.cores': '{value}코어',
  'pages.k8s.detail.node.allocatableCpu': '할당 가능 CPU · 전체 {total}',
  'pages.k8s.detail.node.allocatableMemory': '할당 가능 메모리 · 전체 {total}',
  'pages.k8s.detail.node.allocatableStorage':
    '할당 가능 임시 스토리지 · 전체 {total}',
  'pages.k8s.detail.node.allocatable': '할당 가능 리소스',
  'pages.k8s.detail.node.scheduled': '스케줄됨',
  'pages.k8s.detail.node.health': '건강 상태',
  'pages.k8s.detail.node.taints': '테인트',
  'pages.k8s.detail.node.taintEffect': '정책:',
  'pages.k8s.detail.node.cond.memoryPressure': '메모리 부족',
  'pages.k8s.detail.node.cond.memoryPressure.desc':
    '노드의 여유 메모리가 임계값 미만인지 여부.',
  'pages.k8s.detail.node.cond.diskPressure': '디스크 부족',
  'pages.k8s.detail.node.cond.diskPressure.desc':
    '노드의 여유 디스크 용량 또는 Inode 수가 임계값 미만인지 여부.',
  'pages.k8s.detail.node.cond.pidPressure': '프로세스 부족',
  'pages.k8s.detail.node.cond.pidPressure.desc':
    '노드에서 생성 가능한 프로세스 수가 임계값 미만인지 여부.',
  'pages.k8s.detail.node.cond.ready.desc':
    '노드가 Pod를 받아들일 수 있는지 여부.',

  // ---- Ingress / Service ----
  'pages.k8s.detail.ingress.rules': '규칙',
  'pages.k8s.detail.ingress.protocol': '프로토콜: {protocol}',
  'pages.k8s.detail.ingress.inaccessible': 'Service에 접근할 수 없음',
  'pages.k8s.detail.ingress.noAddress':
    '규칙에 직접 접근 가능한 도메인 또는 게이트웨이 주소가 없습니다',
  'pages.k8s.detail.ingress.path': '경로:',
  'pages.k8s.detail.ingress.service': 'Service:',
  'pages.k8s.detail.ingress.port': '포트:',
  'pages.k8s.detail.ingress.visit': 'Service 접근',
  'pages.k8s.detail.service.port': 'Service 포트',
  'pages.k8s.detail.service.nodePort': '노드 포트',

  // ---- Job / CronJob ----
  'pages.k8s.detail.cronjob.concurrency.allow': '동시 실행 허용',
  'pages.k8s.detail.cronjob.concurrency.forbid': '새 Job 건너뛰기',
  'pages.k8s.detail.cronjob.concurrency.replace': '기존 Job 교체',

  // ---- 스토리지 ----
  'pages.k8s.detail.storage.reclaim.retain': '유지',
  'pages.k8s.detail.storage.reclaim.recycle': '재활용',

  // ---- 네트워크 정책 ----
  'pages.k8s.detail.netpol.expressions': '식 {count}개',
  'pages.k8s.detail.netpol.any': '모두',
  'pages.k8s.detail.netpol.anyPeer': '{label} 모두',
  'pages.k8s.detail.netpol.ports': '포트 {ports}',
  'pages.k8s.detail.netpol.allPorts': '포트 전체',

  // ---- 기본 정보 열 ----
  'pages.k8s.detail.basic.apiVersion': 'API 버전',
  'pages.k8s.detail.basic.scope': '범위',
  'pages.k8s.detail.basic.defaultClass': '기본 스토리지 볼륨',
  'pages.k8s.detail.basic.provisioner': '프로비저너',
  'pages.k8s.detail.basic.allowClone': '볼륨 복제 허용',
  'pages.k8s.detail.basic.allowExpansion': '볼륨 확장 허용',
  'pages.k8s.detail.basic.scReclaimPolicy': '회수 방식',
  'pages.k8s.detail.basic.allowSnapshot': '볼륨 스냅샷 허용',
  'pages.k8s.detail.basic.accessModes': '접근 모드',
  'pages.k8s.detail.basic.pvReclaimPolicy': '회수 정책',
  'pages.k8s.detail.basic.claimRef': '바인딩된 클레임',
  'pages.k8s.detail.basic.nodeAffinity': '노드 어피니티',
  'pages.k8s.detail.basic.volumeMode': '볼륨 모드',
  'pages.k8s.detail.basic.scaleTarget': '스케일 대상',
  'pages.k8s.detail.basic.minReplicas': '최소 레플리카',
  'pages.k8s.detail.basic.maxReplicas': '최대 레플리카',
  'pages.k8s.detail.basic.currentReplicas': '현재 레플리카',
  'pages.k8s.detail.basic.desiredReplicas': '원하는 레플리카',
  'pages.k8s.detail.basic.currentMetrics': '현재 메트릭',
  'pages.k8s.detail.basic.podSelector': 'Pod 셀렉터',
  'pages.k8s.detail.basic.policyTypes': '정책 유형',
  'pages.k8s.detail.basic.ingressRules': '인바운드 규칙',
  'pages.k8s.detail.basic.egressRules': '아웃바운드 규칙',
  'pages.k8s.detail.basic.default': '기본',
  'pages.k8s.detail.basic.controller': '컨트롤러',
  'pages.k8s.detail.basic.parameters': '파라미터 참조',
  'pages.k8s.detail.basic.addressType': '주소 유형',
  'pages.k8s.detail.basic.endpoints': '엔드포인트',
  'pages.k8s.detail.basic.readyEndpoints': '준비된 엔드포인트',
  'pages.k8s.detail.basic.gatewayAddress': '게이트웨이 주소',
  'pages.k8s.detail.basic.clusterIp': '가상 IP 주소',
  'pages.k8s.detail.basic.externalIp': '외부 IP 주소',
  'pages.k8s.detail.basic.ipFamilyPolicy': 'IP Family 정책',
  'pages.k8s.detail.basic.internalTrafficPolicy': '내부 트래픽 정책',
  'pages.k8s.detail.basic.externalTrafficPolicy': '외부 트래픽 정책',
  'pages.k8s.detail.basic.trafficDistribution': '트래픽 분포',
  'pages.k8s.detail.basic.sessionAffinity': '세션 어피니티',
  'pages.k8s.detail.basic.selector': '셀렉터',
  'pages.k8s.detail.basic.backoffLimit': '최대 재시도 횟수',
  'pages.k8s.detail.basic.completions': 'Pod 완료 수',
  'pages.k8s.detail.basic.parallelism': '병렬 Pod 수',
  'pages.k8s.detail.basic.activeDeadline': '최대 실행 시간(s)',
  'pages.k8s.detail.basic.schedule': '스케줄',
  'pages.k8s.detail.basic.startingDeadline': '최대 시작 지연 시간(s)',
  'pages.k8s.detail.basic.successfulHistory': '성공 Job 보존 수',
  'pages.k8s.detail.basic.failedHistory': '실패 Job 보존 수',
  'pages.k8s.detail.basic.podIp': 'Pod IP 주소',
  'pages.k8s.detail.basic.nodeIp': '노드 IP 주소',

  // ---- RBAC ----
  'pages.k8s.detail.rbac.apiGroups': 'API 그룹',
  'pages.k8s.detail.rbac.resources': '리소스 / 비리소스 URL',
  'pages.k8s.detail.rbac.verbs': '작업',
  'pages.k8s.detail.rbac.risk': '위험도',
  'pages.k8s.detail.rbac.rules': '권한 규칙',
  'pages.k8s.detail.rbac.roleRef': '롤 참조',
  'pages.k8s.detail.rbac.subjects': '서브젝트',
  'pages.k8s.detail.rbac.refRules': '참조하는 롤의 권한 규칙',

  // ---- 리소스 목록 빈 상태 / 폴백 ----
  'pages.k8s.detail.view.empty': '이 유형의 리소스가 아직 없습니다',
  'pages.k8s.detail.view.emptyNamespaced':
    '네임스페이스 {namespace}에는 이 유형의 리소스가 아직 없습니다',
  'pages.k8s.detail.rollback.done': '워크로드를 롤백했습니다',
  'pages.k8s.detail.rollback.current': '현재 수정 기록',
  'pages.k8s.detail.rollback.target': '대상 수정 기록',
  'pages.k8s.detail.rollback.selectTarget': '대상 수정 기록을 선택하세요',

  // ---- 일반 리소스 상세(Job / CronJob / Service / 스토리지 / 네트워크 정책 등) ----
  'pages.k8s.detail.tab.resourceStatus': '리소스 상태',
  'pages.k8s.detail.tab.scheduling': '스케줄링 정보',
  'pages.k8s.detail.tab.health': '헬스 체크',
  'pages.k8s.detail.tab.env': '환경 변수',
  'pages.k8s.detail.tab.runs': '실행 기록',
  'pages.k8s.detail.tab.claim': '바인딩 관계',
  'pages.k8s.detail.tab.persistentVolumeClaims': '영구 볼륨 클레임',
  'pages.k8s.detail.tab.hpaTarget': '대상 및 메트릭',
  'pages.k8s.detail.tab.networkPolicyRules': '규칙 요약',
  'pages.k8s.detail.tab.customResources': '사용자 정의 리소스',
  'pages.k8s.detail.tab.rbac': '규칙 및 바인딩',
  'pages.k8s.detail.job.parallelismHint':
    "Job의 병렬 수는 'YAML 편집'으로 조정하세요",
  'pages.k8s.detail.pvc.claimPodsTruncated':
    '이 네임스페이스의 Pod가 많아 앞의 {n}개만 점검했습니다.',
  'pages.k8s.detail.rowsTruncated':
    '객체 수가 {n}개를 초과해 이름 순서로 앞부분만 가져왔으며, 여기 목록은 불완전할 수 있습니다.',
  'pages.k8s.detail.netpol.noRules': 'ingress/egress 규칙이 아직 없습니다',
  'pages.k8s.detail.noEndpoints': '엔드포인트가 아직 없습니다',
};
