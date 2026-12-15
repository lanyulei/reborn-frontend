/** CI/CD P2: 릴리스 트레인 / 배치 / 호스트 배포 / 폼 매니페스트 */
export default {
  'menu.cicd.release-train-detail': '릴리스 트레인 상세',
  'permission.cicd.release.train': '릴리스 트레인 관리',
  'permission.cicd.release.resume': '배치 릴리스 계속 진행',

  'enum.cicd.deployMethod.4': '폼 생성 매니페스트',
  'enum.cicd.deployMethod.5': '호스트(작업 템플릿)',
  'enum.cicd.trainStatus.1': '초안',
  'enum.cicd.trainStatus.2': '승인 대기',
  'enum.cicd.trainStatus.3': '실행 중',
  'enum.cicd.trainStatus.4': '배치 간 일시 중지',
  'enum.cicd.trainStatus.5': '성공',
  'enum.cicd.trainStatus.6': '실패',
  'enum.cicd.trainStatus.7': '취소됨',
  'enum.cicd.trainStatus.8': '승인 거부됨',

  // 릴리스 기록 탭 / 릴리스 상세의 배치와 트레인 정보
  'pages.cicd.release.tab.releases': '릴리스 기록',
  'pages.cicd.release.tab.trains': '릴리스 트레인',
  'pages.cicd.release.column.train': '소속 트레인',
  'pages.cicd.release.action.resume': '다음 배치 진행',
  'pages.cicd.release.batchWaiting.hint':
    '현재 배치가 완료되었습니다. 확인 후 다음 배치 대상을 배포합니다',
  'pages.cicd.release.resume.title': '다음 배치를 배포할까요?',
  'pages.cicd.release.resume.description':
    '다음 배포 대상에 같은 이미지를 적용합니다.',
  'pages.cicd.release.resume.done': '다음 배치를 진행했습니다',

  // 릴리스 트레인
  'pages.cicd.train.create': '릴리스 트레인 생성',
  'pages.cicd.train.edit.title': '릴리스 트레인 편집: {title}',
  'pages.cicd.train.loadFailed': '릴리스 트레인을 불러오지 못했습니다',
  'pages.cicd.train.column.title': '제목',
  'pages.cicd.train.column.batch': '배치 번호',
  'pages.cicd.train.column.batches': '배치',
  'pages.cicd.train.column.release': '릴리스',
  'pages.cicd.train.column.error': '오류',
  'pages.cicd.train.filter.mine': '내가 시작한 것만',
  'pages.cicd.train.batchProgress': '배치 {current} / {total}',
  'pages.cicd.train.batchNo': '배치 {n}',
  'pages.cicd.train.batchApps': '애플리케이션 {n}개',
  'pages.cicd.train.batchPrefix': '배치',
  'pages.cicd.train.releaseMark': '릴리스 트레인 · 배치 {n}',
  'pages.cicd.train.openTrain': '릴리스 트레인 보기',
  'pages.cicd.train.openRelease': '릴리스 보기',
  'pages.cicd.train.items': '릴리스 항목',
  'pages.cicd.train.items.add': '애플리케이션 추가',
  'pages.cicd.train.items.required': '최소 한 개의 항목',
  'pages.cicd.train.items.duplicateApp':
    '같은 애플리케이션은 한 번만 나올 수 있습니다',
  'pages.cicd.train.items.hint':
    '같은 배치는 병렬, 배치 간에는 순서대로 실행하며 하나라도 실패하면 이후 배치를 멈춥니다. 애플리케이션이 해당 환경에 바인딩되어 있어야 합니다.',
  'pages.cicd.train.item.pending': '대기 중',
  'pages.cicd.train.form.hint':
    '릴리스 트레인은 한 환경에 있는 여러 애플리케이션의 릴리스를 미리보기 한 번, 승인 한 번(환경이 승인을 요구할 때)으로 묶어 배치별로 실행합니다.',
  'pages.cicd.train.form.pauseBetween': '배치 간 일시 중지',
  'pages.cicd.train.form.pauseBetween.tooltip':
    "각 배치가 끝나면 일시 중지하고 누군가 '다음 배치 진행'을 확인한 뒤에 실행합니다",
  'pages.cicd.train.action.preview': '미리보기',
  'pages.cicd.train.action.submit': '제출',
  'pages.cicd.train.action.resume': '다음 배치 진행',
  'pages.cicd.train.action.cancel': '릴리스 트레인 취소',
  'pages.cicd.train.action.rollback': '롤백',
  'pages.cicd.train.submit.title': '이 릴리스 트레인을 제출할까요?',
  'pages.cicd.train.submit.description':
    '환경이 승인을 요구하면 승인 티켓이 생성되고 통과 후 자동으로 실행을 시작합니다. 그렇지 않으면 즉시 1번 배치를 시작합니다.',
  'pages.cicd.train.submitted': '제출했습니다',
  'pages.cicd.train.resume.title': '배치 {n}을(를) 계속 실행할까요?',
  'pages.cicd.train.resume.description': '다음 배치 항목의 배포를 시작합니다.',
  'pages.cicd.train.resumed': '계속 진행했습니다',
  'pages.cicd.train.cancel.title': '이 릴리스 트레인을 취소할까요?',
  'pages.cicd.train.cancel.description':
    '진행 중인 릴리스는 가능한 범위에서 취소하며, 완료된 항목은 자동 롤백되지 않습니다.',
  'pages.cicd.train.cancelled': '취소를 요청했습니다',
  'pages.cicd.train.rollback.title': '이 릴리스 트레인을 롤백할까요?',
  'pages.cicd.train.rollback.description':
    '릴리스에 성공한 항목에 대해 배치 번호 역순으로 롤백 릴리스를 하나씩 생성합니다(각각 승인을 포함한 정상 릴리스 흐름을 따릅니다).',
  'pages.cicd.train.rollback.done': '롤백 릴리스 {n}건을 생성했습니다',
  'pages.cicd.train.rollback.partial':
    '일부 항목은 롤백 릴리스를 생성하지 못했습니다',
  'pages.cicd.train.pendingApproval.hint':
    '승인 통과 후 자동으로 실행을 시작합니다',
  'pages.cicd.train.paused.hint':
    '배치 {n}이(가) 완료되었습니다. 확인 후 다음 배치를 진행합니다',
  'pages.cicd.train.preview.title': '미리보기: {title}',
  'pages.cicd.train.preview.approval':
    "환경이 승인을 요구합니다. 트레인 전체에 '{template}' 티켓 한 장이 생성됩니다",
  'pages.cicd.train.preview.summary':
    '총 {items}개 항목을 {batches}배치로 나누어 실행합니다',

  // 워크벤치
  'pages.cicd.workbench.trains': '릴리스 트레인',

  // 프로젝트 / 환경: 머지 리퀘스트 보존, 호스트 대상, 배치
  'pages.cicd.project.form.retentionDaysMr': '머지 리퀘스트 실행 보존 일수',
  'pages.cicd.project.form.retentionDaysMr.tooltip':
    '머지 리퀘스트로 트리거된 실행의 보존 일수(기본 30, 나머지 실행은 보존 기간을 따름)',
  'pages.cicd.env.target.kind.k8s': 'Kubernetes',
  'pages.cicd.env.target.kind.host': '호스트',
  'pages.cicd.env.target.jobTemplate': '작업 템플릿',
  'pages.cicd.env.target.params.key': '파라미터 이름',
  'pages.cicd.env.target.params.add': '파라미터 매핑 추가',
  'pages.cicd.env.target.params.hint':
    '템플릿 파라미터 이름 → 값. 값에는 변수를 사용할 수 있습니다: {vars}',
  'pages.cicd.env.batch': '배치 배포',
  'pages.cicd.env.batchSize': '배치당 대상 수',
  'pages.cicd.env.batchSize.tooltip':
    '배포 대상이 여러 개일 때 배치마다 몇 개씩 배포할지. 0 = 배치로 나누지 않음',
  'pages.cicd.env.batchPause': '배치 간 일시 중지',
  'pages.cicd.env.batchPause.tooltip':
    "각 배치가 끝날 때마다 '다음 배치 진행' 수동 확인을 기다렸다가 계속합니다. 배치로 나눌 때만 적용됩니다",
  'pages.cicd.env.batchTag': '배치당 {n}개',
  'pages.cicd.env.batchTag.pause': '배치당 {n}개 · 배치 간 일시 중지',

  // 애플리케이션 환경 바인딩: 폼 매니페스트 / 호스트
  'pages.cicd.appEnv.hostUnavailable':
    '호스트 애플리케이션이면서 환경에 호스트 대상이 있는 경우만',
  'pages.cicd.appEnv.host.hint':
    '릴리스 시 환경 호스트 대상의 작업 템플릿으로 실행하며, 이미지 / 버전 / 아티팩트 등은 파라미터 매핑으로 주입됩니다.',
  'pages.cicd.appEnv.form.hint':
    '릴리스 시 아래 항목으로 표준 Deployment + Service 매니페스트를 생성해 apply합니다(레이블 app=애플리케이션 이름, 이미지 = 릴리스 이미지).',
  'pages.cicd.appEnv.form.replicas': '레플리카 수',
  'pages.cicd.appEnv.form.port': 'Service 포트',
  'pages.cicd.appEnv.form.targetPort': '컨테이너 포트',
  'pages.cicd.appEnv.form.targetPort.tooltip': '비워 두면 Service 포트와 동일',
  'pages.cicd.appEnv.form.targetPort.same': 'Service 포트와 동일',
  'pages.cicd.appEnv.form.serviceType': 'Service 유형',
  'pages.cicd.appEnv.form.cpu': 'CPU',
  'pages.cicd.appEnv.form.memory': '메모리',
  'pages.cicd.appEnv.form.resources.tooltip':
    'requests = limits, K8s 수량 형식(예: 500m / 256Mi). 비워 두면 무제한',
  'pages.cicd.appEnv.form.healthPath': '헬스 체크 경로',
  'pages.cicd.appEnv.form.healthPath.tooltip':
    '준비 / 활성 프로브의 HTTP 경로. 비워 두면 프로브 없음',
  'pages.cicd.appEnv.form.env': '컨테이너 환경 변수',
  'pages.cicd.appEnv.form.env.tooltip': `값에는 \${IMAGE} \${VERSION} \${APP} \${ENV} \${PROJECT} \${NAMESPACE}를 포함할 수 있습니다`,
};
