/** CI/CD P3 릴리스 측: 점진적 배포(카나리아 / 블루-그린), GitOps 배포, 릴리스 후 자동 롤백 */
export default {
  'permission.cicd.app.gitops_external': '외부 설정 리포지토리 바인딩',
  'pages.cicd.error.gitopsForbidden':
    "설정 리포지토리가 애플리케이션 자신의 코드 리포지토리가 아니어서 저장하려면 관리자 또는 '외부 설정 리포지토리 바인딩' 권한이 필요합니다",
  'pages.cicd.gitops.external.hint':
    "설정 리포지토리가 애플리케이션의 코드 리포지토리와 다르면 저장에 '외부 설정 리포지토리 바인딩' 권한이 필요합니다: 커밋은 내 개인 신분이 아니라 코드 소스의 토큰으로 이루어집니다.",
  'permission.cicd.release.promote': '카나리아 / 블루-그린 진행',
  'permission.cicd.release.abort_rollout': '카나리아 / 블루-그린 중단',
  'enum.cicd.deployMethod.6': 'GitOps(설정 리포지토리로 커밋)',
  'pages.cicd.error.rolloutState':
    '이 릴리스는 지금 진행하거나 중단할 수 없습니다',
  'pages.cicd.error.rolloutsNotInstalled':
    '대상 클러스터에 Argo Rollouts가 설치되어 있지 않습니다',

  'pages.cicd.rollout.title': '롤아웃 진행 상황',
  'pages.cicd.rollout.strategy.rolling': '롤링 업데이트',
  'pages.cicd.rollout.strategy.canary': '카나리아',
  'pages.cicd.rollout.strategy.bluegreen': '블루-그린',
  'pages.cicd.rollout.phase.progressing': '진행 중',
  'pages.cicd.rollout.phase.paused': '일시 중지됨',
  'pages.cicd.rollout.phase.healthy': '정상',
  'pages.cicd.rollout.phase.degraded': '비정상',
  'pages.cicd.rollout.step.setWeight': '트래픽 {n}%',
  'pages.cicd.rollout.step.pause': '일시 중지 {text}',
  'pages.cicd.rollout.step.pauseManual': '수동 진행 대기',
  'pages.cicd.rollout.step.analysis': '분석',
  'pages.cicd.rollout.step.other': '기타 단계',
  'pages.cicd.rollout.weight': '새 버전 트래픽',
  'pages.cicd.rollout.waiting': '수동 진행을 기다리는 중입니다',
  'pages.cicd.rollout.column.phase': '단계',
  'pages.cicd.rollout.column.step': '스텝',
  'pages.cicd.rollout.column.ready': '준비 / 기대',
  'pages.cicd.rollout.column.message': '설명',
  'pages.cicd.rollout.action.promote': '진행',
  'pages.cicd.rollout.action.promoteFull': '전체 진행',
  'pages.cicd.rollout.action.abort': '중단',
  'pages.cicd.rollout.promote.done': '진행했습니다',
  'pages.cicd.rollout.promoteFull.title':
    '남은 단계를 건너뛰고 바로 전체로 진행할까요?',
  'pages.cicd.rollout.promoteFull.description':
    '새 버전이 즉시 전체 트래픽을 받으며 남은 트래픽 증가와 일시 중지 단계는 실행되지 않습니다.',
  'pages.cicd.rollout.promoteFull.done': '전체로 진행했습니다',
  'pages.cicd.rollout.abort.title': '이 롤아웃을 중단할까요?',
  'pages.cicd.rollout.abort.description':
    '각 대상은 안정 버전으로 돌아가고 안정 버전이 계속 서비스를 제공합니다. 이번 릴리스는 실패로 끝납니다.',
  'pages.cicd.rollout.abort.done': '중단했습니다',
  'pages.cicd.rollout.changeSubmitted':
    '대상 클러스터가 변경 승인을 요구합니다: 변경 티켓을 제출했으며 실행 후 적용됩니다',
  'pages.cicd.rollout.lastAction': '최근 작업: {user} {action} · {time}',
  'pages.cicd.rollout.lastAction.promote': '진행',
  'pages.cicd.rollout.lastAction.promote-full': '전체 진행',
  'pages.cicd.rollout.lastAction.abort': '중단',
  'pages.cicd.rollout.lastAction.changes': '변경 티켓(실행 후 적용)',
  'pages.cicd.rollout.form.strategy': '배포 전략',
  'pages.cicd.rollout.form.steps': '카나리아 단계',
  'pages.cicd.rollout.form.steps.hint':
    '최대 20단계. 일시 중지 0초 = 수동 진행 대기. 비워 두면 기본값: 20% → 수동 진행 대기 → 50% → 60초 일시 중지 → 100%',
  'pages.cicd.rollout.form.steps.invalid':
    '모든 단계에 값을 입력해야 합니다: 트래픽 1-100, 일시 중지 0-86400초',
  'pages.cicd.rollout.form.step.weight': '트래픽 설정',
  'pages.cicd.rollout.form.step.pause': '일시 중지',
  'pages.cicd.rollout.form.step.seconds': '초',
  'pages.cicd.rollout.form.step.add': '단계 추가',
  'pages.cicd.rollout.form.autoPromotion': '자동 전환',
  'pages.cicd.rollout.form.autoPromotion.tooltip':
    '새 버전이 준비되면 자동으로 트래픽을 전환합니다. 끄면 사람이 진행할 때까지 멈춥니다',
  'pages.cicd.rollout.form.previewService': '미리보기 Service',
  'pages.cicd.rollout.form.previewService.tooltip':
    '새 버전을 가리키는 Service를 하나 더 만듭니다(애플리케이션 이름-preview). 전환 전에 이것으로 검증할 수 있습니다',
  'pages.cicd.rollout.form.hint.canary':
    '카나리아는 레플리카 수 비율로 트래픽을 나눕니다(트래픽 라우팅은 구성하지 않음): 트래픽 20%는 약 20%의 레플리카가 새 버전으로 바뀐다는 뜻이며, 레플리카 수가 적으면 비율은 근사값입니다.',
  'pages.cicd.rollout.form.hint.bluegreen':
    '블루-그린: 새 버전 전체가 준비된 뒤 트래픽을 전환하며, 전환 전까지 이전 버전이 계속 서비스를 제공합니다.',
  'pages.cicd.rollout.form.hint.workload':
    '롤아웃의 전략과 단계는 클러스터의 Rollout 오브젝트에 기록되며, 릴리스 상세에서 진행하거나 중단할 수 있습니다.',
  'pages.cicd.rollout.form.hint.common':
    '대상 클러스터에 Argo Rollouts가 설치되어 있어야 합니다. 기존 애플리케이션을 Deployment와 Rollout 사이에서 전환해도 이전 오브젝트는 자동 삭제되지 않으므로 수동으로 정리해야 합니다.',

  'pages.cicd.gitops.unavailable': '환경에 K8s 대상이 없습니다',
  'pages.cicd.gitops.hint':
    '릴리스 시 이 이미지를 설정 리포지토리에 커밋하면 클러스터의 GitOps 컨트롤러(Argo CD / Flux)가 동기화합니다. 이 방식에서는 플랫폼이 클러스터에 직접 쓰지 않습니다.',
  'pages.cicd.gitops.hint.detail':
    '환경에는 K8s 대상이 최소 하나 필요합니다. 이 방식에서는 설정 드리프트를 감지하지 않습니다.',
  'pages.cicd.gitops.scmSource': '설정 리포지토리 코드 소스',
  'pages.cicd.gitops.scmSource.tooltip':
    '애플리케이션 자신의 코드 소스와 달라도 됩니다. 커밋은 이 코드 소스의 토큰으로 이루어지며 설정 리포지토리에 대한 쓰기 권한이 필요합니다',
  'pages.cicd.gitops.repo': '설정 리포지토리',
  'pages.cicd.gitops.branch': '대상 브랜치',
  'pages.cicd.gitops.branch.tooltip':
    '브랜치가 이미 존재하고 코드 소스 토큰으로 직접 푸시할 수 있어야 합니다',
  'pages.cicd.gitops.kind': '갱신 방식',
  'pages.cicd.gitops.kind.kustomize': 'Kustomize(images)',
  'pages.cicd.gitops.kind.yaml_path': 'YAML 경로',
  'pages.cicd.gitops.kind.helm_value': 'Helm values',
  'pages.cicd.gitops.path': '파일 경로',
  'pages.cicd.gitops.path.hint':
    '사용 가능한 변수: {vars}. 같은 환경의 여러 대상이 같은 파일로 확장되면 한 번만 커밋됩니다',
  'pages.cicd.gitops.key': '필드 경로',
  'pages.cicd.gitops.key.tooltip':
    '스칼라를 가리키는 점 표기 경로이며 시퀀스는 인덱스로 지정합니다(예: spec.template.spec.containers.0.image). 경로는 이미 존재해야 합니다',
  'pages.cicd.gitops.valueFormat': '기록할 내용',
  'pages.cicd.gitops.valueFormat.image': '전체 이미지 참조',
  'pages.cicd.gitops.valueFormat.tag': '태지만',
  'pages.cicd.gitops.valueFormat.digest': '다이제스트만',
  'pages.cicd.gitops.doc': '문서 인덱스',
  'pages.cicd.gitops.doc.tooltip':
    '고급: 여러 문서 YAML 파일에서 수정할 문서이며 0부터 시작합니다',
  'pages.cicd.gitops.helmMode': '기록 방식',
  'pages.cicd.gitops.helmMode.image': '이미지 매핑 키',
  'pages.cicd.gitops.helmMode.tag': '태그 키',
  'pages.cicd.gitops.imageKey': '이미지 매핑 키',
  'pages.cicd.gitops.imageKey.tooltip':
    '예: image이면 그 아래의 repository와 tag를 기록합니다. 파일에 digest / registry 키가 이미 있으면 함께 기록합니다',
  'pages.cicd.gitops.tagKey': '태그 키',
  'pages.cicd.gitops.tagKey.tooltip': '태그만 담는 단일 키(예: app.image.tag)',
  'pages.cicd.gitops.imageName': '이미지 이름',
  'pages.cicd.gitops.imageName.tooltip':
    '일치시킬 images[].name이며 일치하는 항목이 없으면 하나 추가됩니다',
  'pages.cicd.gitops.imageName.placeholder': '기본값은 이미지 레지스트리 주소',
  'pages.cicd.gitops.pin': '고정 방식',
  'pages.cicd.gitops.pin.auto': '자동(다이제스트가 있으면 다이제스트)',
  'pages.cicd.gitops.pin.digest': '다이제스트(digest)',
  'pages.cicd.gitops.pin.tag': '태그(newTag)',
  'pages.cicd.gitops.commitMessage': '커밋 메시지',
  'pages.cicd.gitops.commitMessage.tooltip':
    '릴리스 변수를 포함할 수 있습니다. 릴리스한 사람의 표시 이름은 커밋 메시지의 Released-by 트레일러에 기록됩니다',
  'pages.cicd.gitops.commitMessage.placeholder':
    '비워 두면 기본 메시지 사용(애플리케이션, 버전, 환경, 릴리스 ID)',
  'pages.cicd.gitops.waitSync': '동기화 완료까지 대기',
  'pages.cicd.gitops.waitSync.tooltip':
    '커밋 후 환경의 각 K8s 대상에서 워크로드가 새 이미지로 실행되어 준비되어야 릴리스가 성공합니다. 끄면 커밋만으로 성공입니다',
  'pages.cicd.gitops.commits': '설정 리포지토리 커밋',
  'pages.cicd.gitops.file.error': '미리 볼 수 없습니다',
  'pages.cicd.gitops.file.unchanged': '변경 없음',
  'pages.cicd.gitops.file.unchanged.hint':
    '파일이 이미 목표 내용이라 릴리스 시 커밋이 발생하지 않습니다.',

  'pages.cicd.autoRollback.title': '릴리스 후 자동 롤백',
  'pages.cicd.autoRollback.mode': '자동 롤백',
  'pages.cicd.autoRollback.mode.0': '끔',
  'pages.cicd.autoRollback.mode.1': '릴리스 실패 시',
  'pages.cicd.autoRollback.mode.2': '릴리스 실패 또는 알림 시',
  'pages.cicd.autoRollback.window': '알림 관찰 창(초)',
  'pages.cicd.autoRollback.window.tooltip':
    '릴리스 성공 후 관찰하는 시간. 60-7200초',
  'pages.cicd.autoRollback.hint':
    '롤백은 원래 릴리스한 사람의 신분으로 정상 롤백 절차를 거쳐 생성되므로 정책, 승인, 환경 잠금 제약을 그대로 받습니다. 릴리스 트레인 안의 릴리스와 사람이 중단한 카나리아는 자동 롤백되지 않습니다.',
  'pages.cicd.autoRollback.hint.alert':
    '알림 모드: 릴리스 성공 후 관찰 창 안에서 이 애플리케이션에 귀속되는 심각 알림(레이블 namespace + 워크로드 또는 app=애플리케이션 이름)이 릴리스 이후에 발생하면 롤백합니다.',
  'pages.cicd.autoRollback.tag.1': '실패 시 자동 롤백',
  'pages.cicd.autoRollback.tag.2': '실패 / 알림 시 자동 롤백',
  'pages.cicd.autoRollback.of':
    '이 릴리스는 다른 릴리스에 대한 자동 롤백입니다.',
  'pages.cicd.autoRollback.viewOrigin': '원래 릴리스 보기',
  'pages.cicd.autoRollback.by': '이 릴리스는 자동 롤백되었습니다.',
  'pages.cicd.autoRollback.viewRollback': '롤백 릴리스 보기',
  'pages.cicd.autoRollback.watching': '알림 관찰 중, {time}까지',
  'pages.cicd.autoRollback.note': '자동 롤백: {note}',
};
