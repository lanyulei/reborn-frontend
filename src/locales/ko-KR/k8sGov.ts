/** 컨테이너 플랫폼 · 거버넌스(시간 제한 kubeconfig, 점검, 터미널 녹화 재생, 디버그 컨테이너, 파일 전송, 알림 규칙 템플릿) */
export default {
  'menu.k8s.inspection': '점검',
  'menu.k8s.kubeconfig': '액세스 자격 증명',
  'permission.k8s.workload.debug': '디버그 컨테이너',
  'permission.k8s.workload.file': '파일 전송',
  'permission.audit.k8s.replay': '터미널 녹화 재생',
  'permission.k8s.inspection.run': '즉시 점검',
  'permission.k8s.kubeconfig.issue': 'kubeconfig 발급',
  'pages.k8s.action.debug': '디버그 컨테이너',
  'pages.k8s.action.debug.title': '{name}에서 디버그 컨테이너를 시작할까요?',
  'pages.k8s.action.debug.content':
    '이 Pod에 임시 컨테이너를 추가하고 진입합니다. shell이 없는 컨테이너 문제 해결에 사용합니다. 임시 컨테이너는 단독으로 삭제할 수 없으며 Pod가 다시 만들어질 때까지 유지됩니다.',
  'pages.k8s.action.file': '파일 전송',
  'pages.k8s.exec.debug': '디버그',
  'pages.k8s.file.title': '파일 전송 · {pod}',
  'pages.k8s.file.hint':
    '컨테이너에 tar가 필요합니다. 1회 상한은 100 MB이며 전송은 감사에 기록됩니다(내용은 기록하지 않음).',
  'pages.k8s.file.download': '다운로드',
  'pages.k8s.file.download.path': '컨테이너 내 파일 또는 디렉터리',
  'pages.k8s.file.download.help':
    '절대 경로를 입력하세요. 디렉터리는 tar로 묶어 다운로드됩니다',
  'pages.k8s.file.downloaded': '다운로드했습니다({size})',
  'pages.k8s.file.upload': '업로드',
  'pages.k8s.file.upload.dir': '업로드 대상 디렉터리',
  'pages.k8s.file.upload.choose': '파일 선택',
  'pages.k8s.file.uploaded': '{path}에 업로드했습니다',
  'pages.k8s.file.path.invalid':
    '정규화된 절대 경로를 입력하세요(. , .. , 중복 슬래시 제외)',
  'pages.k8s.file.tooLarge': '파일이 전송 상한 100 MB를 초과합니다',
  'pages.k8s.error.fileTooLarge': '파일이 전송 크기 상한을 초과합니다',
  'pages.k8s.error.approvalRequired':
    '이 클러스터의 변경에는 승인이 필요합니다',
  'pages.k8s.error.kubeTokenLimit':
    '유효한 kubeconfig 수가 상한에 도달했습니다. 사용하지 않는 것부터 먼저 폐기하세요',
  'pages.k8s.error.inspectionBusy':
    '이 클러스터에는 대기 중이거나 실행 중인 점검이 이미 있습니다',
  'pages.k8s.record.replay': '재생',
  'pages.k8s.record.title': '터미널 재생 · {pod}({user})',
  'pages.k8s.record.hint':
    '터미널 출력만 녹화하고 키보드 입력은 녹화하지 않습니다. 유휴 간격은 압축되었으며 이번 재생은 감사에 기록되었습니다.',
  'pages.k8s.record.truncated':
    '출력이 녹화 상한을 초과해 재생이 불완전합니다. 출력만 녹화하며 키보드 입력은 녹화하지 않습니다.',
  'pages.k8s.record.failed': '녹화 내용을 읽을 수 없습니다',
  'pages.k8s.audit.action.debug': '디버그 컨테이너',
  'pages.k8s.audit.action.file_upload': '파일 업로드',
  'pages.k8s.audit.action.file_download': '파일 다운로드',
  'pages.k8s.audit.action.exec_replay': '터미널 녹화 재생',
  'pages.k8s.audit.action.kubeconfig_issue': 'kubeconfig 발급',
  'pages.k8s.audit.action.kubeconfig_revoke': 'kubeconfig 폐기',
  'pages.k8s.audit.action.inspect': '수동 점검',
  'pages.k8s.kubeconfig.issue': 'kubeconfig 발급',
  'pages.k8s.kubeconfig.hint':
    '권한은 사용자의 플랫폼 권한과 동일합니다. 만료, 폐기 또는 계정 비활성화 후 즉시 무효화되며 쓰기 작업은 감사에 기록됩니다.',
  'pages.k8s.kubeconfig.ttl': '유효 기간',
  'pages.k8s.kubeconfig.ttl.hours': '{n}시간',
  'pages.k8s.kubeconfig.ttl.days': '{n}일',
  'pages.k8s.kubeconfig.note': '용도 메모',
  'pages.k8s.kubeconfig.note.placeholder':
    '선택 입력(예: 로컬에서 온라인 문제 조사)',
  'pages.k8s.kubeconfig.cluster.placeholder':
    '자격 증명을 발급할 클러스터를 선택하세요',
  'pages.k8s.kubeconfig.once':
    '내용은 이번 한 번만 표시됩니다. 즉시 저장하세요. 유효 기간: {time}.',
  'pages.k8s.kubeconfig.usage':
    '사용법: kubectl --kubeconfig <파일> get pods. port-forward / proxy는 지원하지 않습니다. 승인이 필요한 클러스터에서는 변경할 수 없습니다(슈퍼 관리자는 제외하며, 그 변경은 긴급 변경으로 감사에 기록됨).',
  'pages.k8s.kubeconfig.saved': '저장했습니다',
  'pages.k8s.kubeconfig.copied': '복사했습니다',
  'pages.k8s.kubeconfig.copyFailed':
    '복사에 실패했습니다. 직접 선택하여 복사하세요',
  'pages.k8s.kubeconfig.download': '다운로드',
  'pages.k8s.kubeconfig.status': '상태',
  'pages.k8s.kubeconfig.active': '유효',
  'pages.k8s.kubeconfig.revoked': '폐기됨',
  'pages.k8s.kubeconfig.expired': '만료됨',
  'pages.k8s.kubeconfig.createTime': '발급 시간',
  'pages.k8s.kubeconfig.expireTime': '만료 시간',
  'pages.k8s.kubeconfig.lastUsed': '마지막 사용',
  'pages.k8s.kubeconfig.neverUsed': '사용한 적 없음',
  'pages.k8s.kubeconfig.revoke': '폐기',
  'pages.k8s.kubeconfig.revoke.title': '이 kubeconfig를 폐기할까요?',
  'pages.k8s.kubeconfig.revoke.content':
    '폐기하면 즉시 무효화되며 사용 중인 kubectl은 거부됩니다. 복구할 수 없습니다.',
  'pages.k8s.kubeconfig.revoke.done': '폐기했습니다',
  'pages.k8s.kubeconfig.activeOnly': '유효한 것만 보기',
  'pages.k8s.kubeconfig.all': '전체 사용자',
  'pages.k8s.inspection.run': '즉시 점검',
  'pages.k8s.inspection.run.title': '클러스터 {name}을(를) 즉시 점검할까요?',
  'pages.k8s.inspection.run.content':
    '점검은 클러스터의 노드, 워크로드, Pod, TLS 인증서를 페이지 단위로 읽습니다. 큰 클러스터는 몇 분 걸립니다.',
  'pages.k8s.inspection.run.started': '점검이 시작되었습니다',
  'pages.k8s.inspection.running': '점검 진행 중',
  'pages.k8s.inspection.pending':
    '이번 점검이 아직 완료되지 않았습니다. 완료되면 자동으로 결과가 표시됩니다.',
  'pages.k8s.inspection.failed': '점검 실패',
  'pages.k8s.inspection.none': '점검 기록이 없습니다',
  'pages.k8s.inspection.empty':
    '점검 기록이 없습니다. 시스템이 매일 한 번 자동 점검하며, 즉시 점검할 수도 있습니다.',
  'pages.k8s.inspection.trigger.1': '정기',
  'pages.k8s.inspection.trigger.2': '수동',
  'pages.k8s.inspection.status.1': '대기 중',
  'pages.k8s.inspection.status.2': '실행 중',
  'pages.k8s.inspection.status.3': '완료',
  'pages.k8s.inspection.status.4': '실패',
  'pages.k8s.inspection.score': '점수',
  'pages.k8s.inspection.score.n': '{n}점',
  'pages.k8s.inspection.severity.critical': '심각',
  'pages.k8s.inspection.severity.warning': '경고',
  'pages.k8s.inspection.severity.info': '안내',
  'pages.k8s.inspection.objects': '점검 범위',
  'pages.k8s.inspection.objects.detail':
    '노드 {nodes}개 · 워크로드 {workloads}개 · Pod {pods}개 · 인증서 {certs}장',
  'pages.k8s.inspection.partial':
    '클러스터 객체 수가 점검 탐색 상한을 초과해 결과가 불완전합니다.',
  'pages.k8s.inspection.scoped':
    '위쪽 통계는 클러스터 전체 기준입니다. 아래쪽에는 권한이 있는 네임스페이스와 클러스터 수준 발견 항목만 나열됩니다.',
  'pages.k8s.inspection.findings': '발견 항목',
  'pages.k8s.inspection.clean': '발견된 문제가 없습니다',
  'pages.k8s.inspection.message': '설명',
  'pages.k8s.inspection.more':
    '{shown}건 표시, 전체 {total}건(각 점검 항목당 최대 500건 유지, 나머지는 데이터 범위 밖)',
  'pages.k8s.inspection.check.no_requests': '리소스 요청 미설정',
  'pages.k8s.inspection.check.no_requests.desc':
    '컨테이너에 CPU 또는 메모리 요청이 설정되어 있지 않습니다: 스케줄러가 리소스를 예약할 수 없고, 노드 리소스가 부족할 때 가장 먼저 축출됩니다.',
  'pages.k8s.inspection.check.no_limits': '메모리 제한 미설정',
  'pages.k8s.inspection.check.no_limits.desc':
    '컨테이너에 메모리 제한이 없습니다: 메모리 누수 시 같은 노드의 다른 워크로드를 압박합니다.',
  'pages.k8s.inspection.check.image_latest':
    '이미지가 latest 사용 또는 태그 미지정',
  'pages.k8s.inspection.check.image_latest.desc':
    '이미지 태그가 고정되어 있지 않습니다: Pod 재생성 시 다른 버전을 가져올 수 있고 정확한 롤백도 불가능합니다.',
  'pages.k8s.inspection.check.single_replica': '레플리카 1개뿐',
  'pages.k8s.inspection.check.single_replica.desc':
    'Deployment / StatefulSet의 레플리카가 1개뿐입니다: 노드 장애나 롤링 배포 시 서비스가 중단됩니다.',
  'pages.k8s.inspection.check.no_probe': '프로브 없음',
  'pages.k8s.inspection.check.no_probe.desc':
    '컨테이너에 Readiness 프로브도 Liveness 프로브도 없습니다: 준비되지 않은 상태에서 트래픽을 받고, 멈춰도 재시작되지 않습니다.',
  'pages.k8s.inspection.check.cert_expiring':
    'TLS 인증서가 곧 만료되거나 만료됨',
  'pages.k8s.inspection.check.cert_expiring.desc':
    '유형이 kubernetes.io/tls인 Secret의 인증서가 만료되었거나 30일 이내에 만료됩니다.',
  'pages.k8s.inspection.check.pod_restarts': 'Pod가 빈번하게 재시작',
  'pages.k8s.inspection.check.pod_restarts.desc':
    '컨테이너의 누적 재시작 횟수가 10회 이상입니다.',
  'pages.k8s.inspection.check.pvc_pending': 'PVC가 오래 Pending',
  'pages.k8s.inspection.check.pvc_pending.desc':
    'PVC가 1시간 이상 Pending 상태입니다: 보통 일치하는 스토리지 클래스가 없거나 용량이 부족합니다.',
  'pages.k8s.inspection.check.node_unhealthy': '노드 비정상',
  'pages.k8s.inspection.check.node_unhealthy.desc':
    '노드가 NotReady이거나 메모리 / 디스크 / PID 부족 상태입니다.',
  'pages.k8s.inspection.check.version_skew': '노드 버전 편차',
  'pages.k8s.inspection.check.version_skew.desc':
    '노드의 kubelet 버전이 컨트롤 플레인보다 2개 이상 마이너 버전 뒤지거나, 컨트롤 플레인보다 최신입니다.',
  'pages.k8s.alertLink': '컨테이너 플랫폼에서 해당 리소스 보기',
};
