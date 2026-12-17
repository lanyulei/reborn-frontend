/** CI/CD: 메뉴 / 요소 권한 / 열거형 / 공통 로그 패널 / 워크벤치 / 애플리케이션 / 파이프라인 / 실행 / 릴리스 / 통계 / 관리 */
export default {
  // 메뉴 / 요소 권한
  'menu.cicd': 'CI/CD',
  'menu.cicd.workbench': '워크벤치',
  'menu.cicd.app': '애플리케이션',
  'menu.cicd.app-detail': '애플리케이션 상세',
  'menu.cicd.pipeline': '파이프라인',
  'menu.cicd.pipeline-detail': '파이프라인 상세',
  'menu.cicd.run': '실행 기록',
  'menu.cicd.run-detail': '실행 상세',
  'menu.cicd.release': '릴리스 기록',
  'menu.cicd.release-detail': '릴리스 상세',
  'menu.cicd.stats': '통계',
  'menu.cicd.admin': '관리',
  'menu.cicd.project': '프로젝트',
  'menu.cicd.project-detail': '프로젝트 상세',
  'menu.cicd.integration': '연동',
  'menu.cicd.runner': '러너',
  'menu.cicd.overview': '개요',
  'permission.cicd.app.create': '애플리케이션 등록',
  'permission.cicd.app.edit': '애플리케이션 / 환경 바인딩 편집',
  'permission.cicd.app.delete': '애플리케이션 삭제',
  'permission.cicd.app.release': '릴리스 / 롤백',
  'permission.cicd.app.lock': '환경 잠금 / 해제',
  'permission.cicd.pipeline.create': '파이프라인 생성',
  'permission.cicd.pipeline.edit': '파이프라인 편집',
  'permission.cicd.pipeline.delete': '파이프라인 삭제',
  'permission.cicd.pipeline.run': '파이프라인 실행',
  'permission.cicd.pipeline.token': 'API 트리거 토큰',
  'permission.cicd.run.cancel': '실행 취소',
  'permission.cicd.run.rerun': '재실행',
  'permission.cicd.release.cancel': '릴리스 취소',
  'permission.cicd.project.create': '프로젝트 생성',
  'permission.cicd.project.edit': '프로젝트 편집',
  'permission.cicd.project.delete': '프로젝트 삭제',
  'permission.cicd.project.env': '환경 관리',
  'permission.cicd.project.credential': '프로젝트 자격 증명',
  'permission.cicd.project.scope': '데이터 범위',
  'permission.cicd.integration.scm': '코드 소스 관리',
  'permission.cicd.integration.registry': '이미지 레지스트리 관리',
  'permission.cicd.integration.credential': '전역 자격 증명 관리',
  'permission.cicd.integration.webhook': 'webhook 배달',
  'permission.cicd.integration.identity': '코드 플랫폼 계정 바인딩 관리',
  'permission.cicd.runner.create': '러너 등록',
  'permission.cicd.runner.edit': '러너 편집',
  'permission.cicd.runner.token': '연결 토큰 재설정',
  'permission.cicd.runner.delete': '러너 삭제',
  'permission.cicd.overview.maintenance': '유지 관리 모드 / 프로브',

  // 열거형
  'enum.cicd.envClass.dev': '개발',
  'enum.cicd.envClass.test': '테스트',
  'enum.cicd.envClass.staging': '스테이징',
  'enum.cicd.envClass.prod': '프로덕션',
  'enum.cicd.level.1': '뷰어',
  'enum.cicd.level.2': '개발',
  'enum.cicd.level.3': '릴리스',
  'enum.cicd.level.4': '프로젝트 관리',
  'enum.cicd.appKind.1': '컨테이너 서비스',
  'enum.cicd.appKind.2': '정적 사이트',
  'enum.cicd.appKind.3': '호스트 애플리케이션',
  'enum.cicd.appKind.4': '아티팩트만',
  'enum.cicd.scmKind.1': 'GitLab',
  'enum.cicd.scmKind.2': 'GitHub',
  'enum.cicd.scmKind.3': 'Gitea',
  'enum.cicd.scmKind.4': 'Gitee',
  'enum.cicd.registryKind.1': '일반 Registry',
  'enum.cicd.registryKind.2': 'Harbor',
  'enum.cicd.credentialKind.1': '단일 시크릿',
  'enum.cicd.credentialKind.2': '사용자 이름 + 비밀번호',
  'enum.cicd.executor.1': 'Docker',
  'enum.cicd.executor.2': 'Kubernetes',
  'enum.cicd.pipelineSource.1': '플랫폼 편집',
  'enum.cicd.pipelineSource.2': '리포지토리 파일',
  'enum.cicd.deployMethod.1': '이미지 업데이트',
  'enum.cicd.deployMethod.2': '매니페스트 디렉터리',
  'enum.cicd.deployMethod.3': 'Helm',
  'enum.cicd.trigger.1': '수동',
  'enum.cicd.trigger.2': '푸시',
  'enum.cicd.trigger.3': '태그',
  'enum.cicd.trigger.4': '머지 리퀘스트',
  'enum.cicd.trigger.5': '스케줄',
  'enum.cicd.trigger.6': 'API',
  'enum.cicd.trigger.7': '업스트림',
  'enum.cicd.trigger.8': '릴리스',
  'enum.cicd.runStatus.1': '대기 중',
  'enum.cicd.runStatus.2': '큐 대기 중',
  'enum.cicd.runStatus.3': '실행 중',
  'enum.cicd.runStatus.4': '성공',
  'enum.cicd.runStatus.5': '실패',
  'enum.cicd.runStatus.6': '취소됨',
  'enum.cicd.runStatus.7': '결과 알 수 없음',
  'enum.cicd.jobStatus.1': '선행 작업 대기',
  'enum.cicd.jobStatus.2': '큐 대기 중',
  'enum.cicd.jobStatus.3': '실행 중',
  'enum.cicd.jobStatus.4': '외부 대기',
  'enum.cicd.jobStatus.5': '성공',
  'enum.cicd.jobStatus.6': '실패',
  'enum.cicd.jobStatus.7': '취소됨',
  'enum.cicd.jobStatus.8': '건너뜀',
  'enum.cicd.jobStatus.9': '결과 알 수 없음',
  'enum.cicd.stepStatus.0': '시작 전',
  'enum.cicd.stepStatus.1': '실행 중',
  'enum.cicd.stepStatus.2': '성공',
  'enum.cicd.stepStatus.3': '실패',
  'enum.cicd.stepStatus.4': '건너뜀',
  'enum.cicd.stepStatus.5': '취소됨',
  'enum.cicd.failureClass.user': '코드',
  'enum.cicd.failureClass.config': '설정',
  'enum.cicd.failureClass.policy': '정책',
  'enum.cicd.failureClass.infra': '인프라',
  'enum.cicd.releaseKind.1': '릴리스',
  'enum.cicd.releaseKind.2': '롤백',
  'enum.cicd.releaseKind.3': '설정만 적용',
  'enum.cicd.releaseStatus.1': '승인 대기',
  'enum.cicd.releaseStatus.2': '큐 대기 중',
  'enum.cicd.releaseStatus.3': '실행 중',
  'enum.cicd.releaseStatus.4': '성공',
  'enum.cicd.releaseStatus.5': '실패',
  'enum.cicd.releaseStatus.6': '승인 거부됨',
  'enum.cicd.releaseStatus.7': '취소됨',
  'enum.cicd.deliveryResult.1': '트리거됨',
  'enum.cicd.deliveryResult.2': '건너뜀',
  'enum.cicd.deliveryResult.3': '실패',
  'enum.cicd.webhookState.pending': '생성 대기',
  'enum.cicd.webhookState.pending.hint':
    "webhook이 아직 자동 생성되지 않았습니다. 코드 플랫폼에서 코드 소스의 배달 주소로 직접 구성해도 같은 방식으로 트리거할 수 있으며, 첫 배달을 받으면 여기가 '연결됨'으로 바뀝니다",
  'enum.cicd.webhookState.ok': '연결됨',
  'enum.cicd.webhookState.ok.hint':
    '코드 플랫폼의 webhook이 연결되었습니다: 자동 생성되었거나 수동 구성한 webhook의 배달을 받은 상태입니다',
  'enum.cicd.webhookState.manual': '수동 구성 필요',
  'enum.cicd.webhookState.manual.hint':
    "토큰 권한이 부족해 webhook을 자동 생성할 수 없습니다: 코드 플랫폼에서 코드 소스의 배달 주소로 직접 구성하세요. 구성하면 바로 트리거할 수 있고 첫 배달을 받으면 여기가 '연결됨'으로 바뀝니다",
  'enum.cicd.webhookState.failed': '생성 실패',
  'enum.cicd.webhookState.failed.hint':
    "webhook 자동 생성에 실패했습니다: 코드 플랫폼에서 코드 소스의 배달 주소로 직접 구성하세요. 구성하면 바로 트리거할 수 있고 첫 배달을 받으면 여기가 '연결됨'으로 바뀝니다",

  // 공통 로그 패널
  'component.log.keyword': '키워드 검색',
  'component.log.toBottom': '맨 아래로',
  'component.log.copy': '모두 복사',
  'component.log.copied': '복사했습니다',
  'component.log.copyFailed': '복사 실패',
  'component.log.download': '다운로드',
  'component.log.clear': '지우기',
  'component.log.wrap': '줄 바꿈',
  'component.log.lineNo': '줄 번호',
  'component.log.time': '타임스탬프',
  'component.log.follow': '추적',
  'component.log.linkCopied': '해당 줄 링크를 복사했습니다',
  'component.log.lines': '{n}줄',
  'component.log.dropped':
    '앞의 {n}줄을 생략했습니다(전체 내용은 다운로드하세요)',
  'component.log.empty': '로그가 없습니다',

  // 공통
  'pages.cicd.common.name': '이름',
  'pages.cicd.common.description': '설명',
  'pages.cicd.common.project': '프로젝트',
  'pages.cicd.common.needLevel':
    "이 프로젝트에서 최소 '{level}' 등급이 필요합니다",
  'pages.cicd.common.variables': '변수',
  'pages.cicd.common.yes': '예',
  'pages.cicd.common.no': '아니요',
  'pages.cicd.common.loading': '불러오는 중…',
  'pages.cicd.variables.add': '변수 추가',
  'pages.cicd.variables.invalid':
    '변수 이름은 영문자 또는 밑줄로 시작하고 영문자, 숫자, 밑줄만 포함하며 중복되지 않아야 하고, 값은 4096자 이하입니다',
  'pages.cicd.duration.day': '{n}일',
  'pages.cicd.duration.hour': '{n}시간',
  'pages.cicd.duration.minute': '{n}분',
  'pages.cicd.duration.second': '{n}초',
  'pages.cicd.ago': '{text} 전',
  'pages.cicd.ago.now': '방금',
  'pages.cicd.token.ok': '저장했습니다',
  'pages.cicd.token.warning':
    '토큰 평문은 이번에만 표시되며 닫은 후 다시 가져올 수 없습니다. 지금 저장하세요',
  'pages.cicd.maintenance.banner':
    'CI/CD가 유지 관리 모드입니다: 새 트리거(수동 / webhook / 스케줄 / API)를 받지 않으며 진행 중인 실행은 계속됩니다',

  // 오류 코드
  'pages.cicd.error.conflict':
    '데이터가 다른 사람에 의해 수정되었습니다. 새로고침 후 다시 시도하세요',
  'pages.cicd.error.secretUnavailable':
    '서버에 마스터 키가 설정되어 있지 않아 시크릿을 저장할 수 없습니다',
  'pages.cicd.error.forbidden': '권한이 없습니다',
  'pages.cicd.error.maintenance':
    'CI/CD가 유지 관리 모드여서 새 트리거를 받지 않습니다',
  'pages.cicd.error.projectExists':
    '같은 프로젝트 이름 또는 식별자가 이미 존재합니다',
  'pages.cicd.error.projectInUse':
    '프로젝트에 애플리케이션이나 파이프라인, 스택이 남아 있어 삭제할 수 없습니다',
  'pages.cicd.error.envExists': '같은 이름의 환경이 이미 존재합니다',
  'pages.cicd.error.envInUse':
    '이 환경에 바인딩된 애플리케이션이 남아 있어 삭제할 수 없습니다',
  'pages.cicd.error.envLocked': '환경이 잠겨 있습니다',
  'pages.cicd.error.credentialExists':
    '같은 이름의 자격 증명이 이미 존재합니다',
  'pages.cicd.error.scmExists': '같은 이름의 코드 소스가 이미 존재합니다',
  'pages.cicd.error.scmInUse':
    '이 코드 소스를 참조하는 애플리케이션이 남아 있어 삭제할 수 없습니다',
  'pages.cicd.error.scmUnreachable':
    '코드 플랫폼에 연결할 수 없거나 토큰이 유효하지 않습니다',
  'pages.cicd.error.registryExists':
    '같은 이름의 이미지 레지스트리가 이미 존재합니다',
  'pages.cicd.error.registryInUse':
    '이 이미지 레지스트리를 참조하는 애플리케이션이 남아 있어 삭제할 수 없습니다',
  'pages.cicd.error.runnerExists': '같은 이름의 러너가 이미 존재합니다',
  'pages.cicd.error.appExists':
    '프로젝트 안에 같은 이름의 애플리케이션이 이미 존재합니다',
  'pages.cicd.error.pipelineExists': '같은 이름의 파이프라인이 이미 존재합니다',
  'pages.cicd.error.pipelineInvalid': '파이프라인 정의가 올바르지 않습니다',
  'pages.cicd.error.pipelineDisabled': '파이프라인이 비활성화되었습니다',
  'pages.cicd.error.inputsInvalid': '입력이 올바르지 않습니다',
  'pages.cicd.error.runFinished': '실행이 이미 종료되었습니다',
  'pages.cicd.error.runActive': '실행이 아직 종료되지 않았습니다',
  'pages.cicd.error.quotaExceeded':
    '프로젝트 동시 실행 수가 상한에 도달해 새 실행은 대기열에서 기다립니다',
  'pages.cicd.error.releaseConflict':
    '이 애플리케이션은 이 환경에서 진행 중인 릴리스가 있습니다',
  'pages.cicd.error.releaseInvalid':
    '릴리스가 승격 순서를 만족하지 않거나 파라미터가 올바르지 않습니다',
  'pages.cicd.error.releaseFinished': '릴리스가 이미 종료되었습니다',
  'pages.cicd.error.approvalUnavailable': '승인 흐름을 사용할 수 없습니다',

  // 워크벤치
  'pages.cicd.workbench.apps': '내가 담당하는 애플리케이션',
  'pages.cicd.workbench.allApps': '모든 애플리케이션',
  'pages.cicd.workbench.noApps': '담당하는 애플리케이션이 아직 없습니다',
  'pages.cicd.workbench.prodVersion': '프로덕션 버전',
  'pages.cicd.workbench.favorites': '즐겨찾기한 파이프라인',
  'pages.cicd.workbench.allPipelines': '모든 파이프라인',
  'pages.cicd.workbench.noFavorites':
    '목록의 별표를 누르면 즐겨찾기에 추가됩니다',
  'pages.cicd.workbench.pending': '내가 처리할 항목',
  'pages.cicd.workbench.noPending': '처리할 항목이 없습니다',
  'pages.cicd.workbench.recentReleases': '내가 최근 시작한 릴리스',
  'pages.cicd.workbench.noReleases': '아직 릴리스를 시작한 적이 없습니다',

  // 애플리케이션
  'pages.cicd.app.create': '애플리케이션 등록',
  'pages.cicd.app.search.placeholder': '이름 / 리포지토리 / 설명 검색',
  'pages.cicd.app.mine': '내가 담당하는 것만',
  'pages.cicd.app.column.repo': '리포지토리',
  'pages.cicd.app.column.owner': '담당자',
  'pages.cicd.app.column.webhook': 'webhook',
  'pages.cicd.app.column.lastRun': '최근 빌드',
  'pages.cicd.app.column.kind': '유형',
  'pages.cicd.app.neverBuilt': '아직 빌드 없음',
  'pages.cicd.app.currentVersion': '현재 버전',
  'pages.cicd.app.neverReleased': '아직 릴리스 안 함',
  'pages.cicd.app.pendingConfig': '설정 미적용',
  'pages.cicd.app.loadFailed': '애플리케이션을 불러오지 못했습니다',
  'pages.cicd.app.runMain': '빌드 실행',
  'pages.cicd.app.edit.title': '애플리케이션 편집: {name}',
  'pages.cicd.app.delete.title': "'{name}' 애플리케이션을 삭제할까요?",
  'pages.cicd.app.delete.description':
    '플랫폼의 이 애플리케이션 관리가 해제됩니다: 파이프라인을 비활성화하고 삭제하며, 끝나지 않은 실행과 릴리스를 취소합니다. 코드 플랫폼의 webhook은 삭제되지 않으므로 필요할 때 직접 정리하세요. 클러스터의 워크로드는 그대로 남고 실행과 릴리스 기록은 보존 기간에 따라 보존됩니다.',
  'pages.cicd.app.tab.envs': '환경',
  'pages.cicd.app.tab.versions': '버전',
  'pages.cicd.app.tab.pipelines': '파이프라인',
  'pages.cicd.app.tab.runs': '실행',
  'pages.cicd.app.tab.releases': '릴리스 기록',
  'pages.cicd.app.noEnvs':
    "프로젝트에 아직 환경이 없습니다: 먼저 '관리 → 프로젝트'에서 환경을 추가하세요",
  'pages.cicd.app.envUnbound': '배포 방식이 바인딩되지 않았습니다',
  'pages.cicd.app.bindEnv': '바인딩하기',
  'pages.cicd.app.form.name.tooltip':
    '기본 워크로드 이름이자 이미지 이름입니다: 소문자로 시작하고 영문자, 숫자, 하이픈만',
  'pages.cicd.app.form.name.rule':
    '소문자로 시작하고 소문자, 숫자, 하이픈만, 최대 64자',
  'pages.cicd.app.form.defaultBranch': '기본 브랜치',
  'pages.cicd.app.form.registry': '이미지 레지스트리',
  'pages.cicd.app.form.registry.tooltip':
    '빌드한 이미지를 여기로 푸시합니다. 선택하지 않으면 빌드만 하고 푸시하지 않습니다',
  'pages.cicd.app.form.imageRepo': '이미지 경로',
  'pages.cicd.app.form.imageRepo.tooltip':
    '레지스트리 주소와 태그를 제외합니다. 비워 두면 <프로젝트 식별자>/<애플리케이션 이름>',
  'pages.cicd.app.form.owner.tooltip':
    '자동 트리거된 실행과 자동 배포는 담당자 신분으로 실행됩니다: 권한과 데이터 범위는 담당자 기준으로 판정됩니다',
  'pages.cicd.app.form.cmdbCi': 'CMDB 리소스',
  'pages.cicd.app.form.cmdbCi.tooltip':
    '연결할 CMDB 리소스 ID(선택): 장애를 변경과 연결할 때 이것으로 이 애플리케이션의 릴리스를 찾습니다',
  'pages.cicd.app.form.enabled.tooltip':
    '비활성화하면 자동 트리거를 받지 않습니다',

  // 환경 바인딩
  'pages.cicd.appEnv.title': '환경 바인딩: {env}',
  'pages.cicd.appEnv.hint':
    "저장하면 설정이 '미적용'으로 표시됩니다: 릴리스 한 번(또는 '설정만 적용')으로 클러스터에 반영됩니다",
  'pages.cicd.appEnv.method': '배포 방식',
  'pages.cicd.appEnv.workloadKind': '워크로드 유형',
  'pages.cicd.appEnv.workloadName': '워크로드 이름',
  'pages.cicd.appEnv.workloadName.tooltip':
    '대상 클러스터에 이미 있는 워크로드. 비워 두면 애플리케이션 이름',
  'pages.cicd.appEnv.container': '컨테이너 이름',
  'pages.cicd.appEnv.sameAsApp': '애플리케이션 이름과 동일',
  'pages.cicd.appEnv.firstContainer': '첫 번째 컨테이너',
  'pages.cicd.appEnv.manifestPath': '매니페스트 디렉터리',
  'pages.cicd.appEnv.manifestPath.tooltip': `리포지토리 안의 Kubernetes 매니페스트 디렉터리. 릴리스 시 \${IMAGE} 등의 변수를 렌더링한 뒤 여러 문서를 apply합니다`,
  'pages.cicd.appEnv.chartPath': 'Chart 디렉터리',
  'pages.cicd.appEnv.chartPath.tooltip':
    '애플리케이션 코드 리포지토리 안의 Helm Chart 디렉터리(모노리포일 때는 애플리케이션 하위 디렉터리 기준). 릴리스 시 버전에 해당하는 커밋에서 이 디렉터리를 읽어 Chart 패키지로 만들고 클러스터에서 렌더링해 설치합니다. Chart.yaml이 필수이며 최대 200개 파일, 합계 2 MiB까지입니다. Helm 리포지토리와 둘 중 하나',
  'pages.cicd.appEnv.chartPath.oneOf':
    'Helm 리포지토리를 선택하거나 Chart 디렉터리를 입력하세요(둘 중 하나)',
  'pages.cicd.appEnv.chart': 'Chart 이름',
  'pages.cicd.appEnv.chartVersion': 'Chart 버전',
  'pages.cicd.appEnv.releaseName': 'Release 이름',
  'pages.cicd.appEnv.imageKey': '이미지 키',
  'pages.cicd.appEnv.imageKey.tooltip':
    'values 안의 이미지 상위 키(예: image). 릴리스 시 repository / tag를 주입합니다',
  'pages.cicd.appEnv.values': 'values 재정의',
  'pages.cicd.appEnv.values.tooltip': `YAML 텍스트이며 \${IMAGE} 등의 변수를 포함할 수 있습니다`,
  'pages.cicd.appEnv.helmRepo': 'Helm 리포지토리',
  'pages.cicd.appEnv.configure': '구성',
  'pages.cicd.appEnv.unbind': '바인딩 해제',
  'pages.cicd.appEnv.unbind.title': "'{env}' 바인딩을 해제할까요?",
  'pages.cicd.appEnv.unbind.description':
    '해제 후에는 이 환경으로 릴리스할 수 없습니다. 클러스터의 워크로드는 그대로 남습니다.',
  'pages.cicd.appEnv.unbound': '바인딩을 해제했습니다',

  // 환경 잠금 / 승인
  'pages.cicd.env.lock': '환경 잠금',
  'pages.cicd.env.unlock': '환경 잠금 해제',
  'pages.cicd.env.lock.title': "'{env}' 환경을 잠글까요?",
  'pages.cicd.env.lock.description':
    "잠금 중에는 모든 릴리스가 거부되고 잠금한 사람과 사유가 표시됩니다(통합 테스트 중 덮어쓰기 방지). 잠금과 해제에는 프로젝트에서 최소 '개발' 등급이, 프로덕션 계열 환경에는 '프로젝트 관리' 등급이 필요합니다. 해제는 잠금한 사람 또는 '프로젝트 관리' 등급만 할 수 있습니다.",
  'pages.cicd.env.lock.reason': '잠금 사유(입력 권장)',
  'pages.cicd.env.unlock.title': "'{env}' 환경 잠금을 해제할까요?",
  'pages.cicd.env.unlock.description':
    '현재 {user}이(가) 잠그고 있습니다: {reason}',
  'pages.cicd.env.locked': '잠갔습니다',
  'pages.cicd.env.unlocked': '잠금을 해제했습니다',
  'pages.cicd.env.lockedBy': '{user} 잠금: {reason}',
  'pages.cicd.env.lockedTag': '잠김',
  'pages.cicd.env.approvalRequired': '승인 필요',

  // 등록 마법사
  'pages.cicd.wizard.step.repo': '리포지토리 선택',
  'pages.cicd.wizard.step.pipeline': '빌드 파이프라인',
  'pages.cicd.wizard.step.app': '애플리케이션과 환경',
  'pages.cicd.wizard.prev': '이전',
  'pages.cicd.wizard.next': '다음',
  'pages.cicd.wizard.submit': '등록 완료',
  'pages.cicd.wizard.project.placeholder': '프로젝트 선택(개발 등급 이상 필요)',
  'pages.cicd.wizard.scm': '코드 소스',
  'pages.cicd.wizard.scm.placeholder': '코드 소스 선택',
  'pages.cicd.wizard.repo': '리포지토리',
  'pages.cicd.wizard.repo.tooltip':
    '리포지토리 경로(group/project). 키워드를 입력해 검색합니다',
  'pages.cicd.wizard.repo.placeholder': '키워드로 리포지토리 검색',
  'pages.cicd.wizard.repo.hint':
    '다음 단계에서 리포지토리 루트를 읽어 언어, Dockerfile, 기존 파이프라인 파일을 인식하고 템플릿을 추천합니다.',
  'pages.cicd.wizard.subdir': '하위 디렉터리',
  'pages.cicd.wizard.subdir.tooltip':
    '모노리포에서 애플리케이션이 있는 하위 디렉터리. 비워 두면 리포지토리 루트',
  'pages.cicd.wizard.detected.language': '인식된 언어',
  'pages.cicd.wizard.detected.unknown': '인식 안 됨',
  'pages.cicd.wizard.detected.pipelineFile': '파이프라인 파일',
  'pages.cicd.wizard.mode.template': '템플릿으로 생성',
  'pages.cicd.wizard.mode.yaml': 'YAML 직접 작성',
  'pages.cicd.wizard.mode.repo': '리포지토리의 파일 사용',
  'pages.cicd.wizard.recommended': '추천',
  'pages.cicd.wizard.pickTemplate': '템플릿을 선택하세요',
  'pages.cicd.wizard.yamlRequired': '파이프라인 정의를 입력하세요',
  'pages.cicd.wizard.repoPathRequired':
    '리포지토리 안의 파이프라인 파일 경로를 입력하세요',
  'pages.cicd.wizard.templateParams': '템플릿 파라미터',
  'pages.cicd.wizard.preview':
    '생성된 정의(등록 후 파이프라인 상세에서 수정할 수 있습니다)',
  'pages.cicd.wizard.repoPath': '리포지토리 내 파일 경로',
  'pages.cicd.wizard.repoPath.tooltip':
    '트리거마다 커밋에서 이 파일을 읽어 컴파일합니다',
  'pages.cicd.wizard.repoPath.hint':
    '정의는 코드와 함께 버전 관리됩니다: 정의를 바꾸는 것은 코드를 커밋하는 것입니다.',
  'pages.cicd.wizard.appInfo': '애플리케이션 정보',
  'pages.cicd.wizard.envBindings':
    '환경 바인딩(나중에 애플리케이션 상세에서 추가할 수 있습니다)',
  'pages.cicd.wizard.noEnvs':
    "선택한 프로젝트에 아직 환경이 없습니다: 등록 후 먼저 '관리 → 프로젝트'에서 환경을 추가한 뒤 애플리케이션 상세로 돌아와 바인딩하세요.",
  'pages.cicd.wizard.runNow': '첫 빌드를 지금 바로 트리거',
  'pages.cicd.wizard.runNow.hint':
    "기본 브랜치로 메인 빌드 파이프라인을 실행합니다. 템플릿으로 생성한 파이프라인은 빌드 성공 후 템플릿 파라미터 '自动部署到'가 지정한 환경에 자동 배포합니다(기본값은 dev라는 이름의 환경이며 애플리케이션이 바인딩되어 있어야 합니다).",
  'pages.cicd.wizard.created': '애플리케이션을 등록했습니다',
  'pages.cicd.wizard.webhookHint.title': 'webhook 수동 구성 필요',

  // 파이프라인
  'pages.cicd.pipeline.create': '파이프라인 생성',
  'pages.cicd.pipeline.search.placeholder': '이름 / 설명 검색',
  'pages.cicd.pipeline.column.group': '그룹',
  'pages.cicd.pipeline.column.tag': '태그',
  'pages.cicd.pipeline.column.recent': '최근 실행',
  'pages.cicd.pipeline.column.lastRun': '직전 실행',
  'pages.cicd.pipeline.column.owner': '담당자',
  'pages.cicd.pipeline.column.nextTime': '다음 스케줄',
  'pages.cicd.pipeline.favoriteOnly': '즐겨찾기만',
  'pages.cicd.pipeline.favorite': '즐겨찾기 추가',
  'pages.cicd.pipeline.unfavorite': '즐겨찾기 해제',
  'pages.cicd.pipeline.main': '메인 빌드',
  'pages.cicd.pipeline.releasePipeline': '릴리스 파이프라인',
  'pages.cicd.pipeline.lintError': '정의 오류',
  'pages.cicd.pipeline.neverRun': '아직 실행 안 함',
  'pages.cicd.pipeline.action.run': '실행',
  'pages.cicd.pipeline.delete.title': "'{name}' 파이프라인을 삭제할까요?",
  'pages.cicd.pipeline.delete.description':
    '끝나지 않은 실행은 취소됩니다. 실행 기록은 프로젝트 보존 기간에 따라 보존됩니다.',
  'pages.cicd.pipeline.edit.title': '파이프라인 편집: {name}',
  'pages.cicd.pipeline.editInfo': '기본 정보',
  'pages.cicd.pipeline.form.app': '애플리케이션 바인딩',
  'pages.cicd.pipeline.form.app.tooltip':
    '바인딩하면 해당 애플리케이션의 리포지토리를 코드 소스로 사용하고 빌드 결과물을 그 애플리케이션의 버전으로 등록합니다. 바인딩하지 않으면 도구 파이프라인입니다',
  'pages.cicd.pipeline.form.source': '정의 소스',
  'pages.cicd.pipeline.form.source.tooltip':
    '플랫폼 편집: 여기서 YAML을 편집합니다. 리포지토리 파일: 트리거마다 커밋에서 리포지토리의 파일을 읽습니다',
  'pages.cicd.pipeline.form.repoPath': '리포지토리 내 파일 경로',
  'pages.cicd.pipeline.form.owner.tooltip':
    '스케줄 트리거는 담당자 신분으로 실행됩니다. 비워 두면 현재 사용자',
  'pages.cicd.pipeline.form.main.tooltip':
    "애플리케이션의 메인 빌드 파이프라인입니다: 등록 마법사의 첫 빌드와 애플리케이션 상세의 '빌드 실행'이 실행하는 것이며 애플리케이션당 하나입니다. 푸시 / 태그 / 머지 리퀘스트는 메인 빌드에 국한하지 않고 애플리케이션 아래 활성화되어 규칙이 일치하는 모든 파이프라인을 트리거합니다",
  'pages.cicd.pipeline.loadFailed': '파이프라인을 불러오지 못했습니다',
  'pages.cicd.pipeline.triggers': '트리거 규칙',
  'pages.cicd.pipeline.trigger.push': '푸시 {branches}',
  'pages.cicd.pipeline.trigger.tag': '태그 {tags}',
  'pages.cicd.pipeline.trigger.mr': '머지 리퀘스트 → {targets}',
  'pages.cicd.pipeline.trigger.schedule': '스케줄 {cron} {branch}',
  'pages.cicd.pipeline.trigger.manual': '수동',
  'pages.cicd.pipeline.trigger.none': '수동 / API로만 트리거 가능',
  'pages.cicd.pipeline.stats.title': '최근 30일',
  'pages.cicd.pipeline.stats.summary':
    '{total}회, 성공률 {rate}, 중앙 소요 시간 {p50}, 평균 큐 대기 {queue}',
  'pages.cicd.pipeline.stats.brief': '{total}회 · 성공률 {rate}',
  'pages.cicd.pipeline.stats.none': '최근 30일 실행이 없습니다',
  'pages.cicd.pipeline.tab.definition': '정의',
  'pages.cicd.pipeline.tab.runs': '실행 기록',
  'pages.cicd.pipeline.graph': '구조',
  'pages.cicd.pipeline.yaml.hint':
    '캔버스와 YAML은 같은 정의입니다: 편집이 멈추면 자동 검증하며 통과해야 저장할 수 있습니다. 이미 생성된 실행에는 영향이 없습니다',
  'pages.cicd.pipeline.yaml.discard': '변경 사항 버리기',
  'pages.cicd.pipeline.saveBlocked':
    '정의에 오류가 있습니다. 검증 문제를 먼저 수정하세요',
  'pages.cicd.pipeline.stale.title':
    '파이프라인 정의가 다른 사람에 의해 갱신되었습니다',
  'pages.cicd.pipeline.stale.description':
    "현재 저장되지 않은 편집은 이전 버전을 기반으로 하고 있어 저장이 거부됩니다. 먼저 변경 사항을 백업한 뒤 '변경 사항 버리기'로 최신 정의를 불러와 다시 편집하세요.",
  'pages.cicd.pipeline.lint.issues': '문제 {n}개',
  'pages.cicd.pipeline.repoSource.hint':
    '정의는 리포지토리 파일 {path}에서 옵니다: 수정하려면 코드를 커밋하세요. 여기에 표시되는 것은 최근 실행이 컴파일한 구조입니다.',
  'pages.cicd.pipeline.token.tooltip':
    'API 트리거 토큰 활성화 / 재설정(현재 사용자를 담당자로 실행)',
  'pages.cicd.pipeline.token.enable': 'API 트리거',
  'pages.cicd.pipeline.token.reset': '토큰 재설정',
  'pages.cicd.pipeline.token.title': "'{name}' 파이프라인의 호출 토큰",
  'pages.cicd.pipeline.token.label': '호출 토큰(Bearer)',
  'pages.cicd.pipeline.token.resetWarning': '이전 토큰은 즉시 무효화되었습니다',
  'pages.cicd.pipeline.token.reset.confirm.title': '호출 토큰을 재설정할까요?',
  'pages.cicd.pipeline.token.reset.confirm.description':
    '재설정하면 이전 토큰이 즉시 무효화되어 이전 토큰을 사용하는 외부 호출이 모두 실패합니다. 새 토큰으로 교체하세요.',
  'pages.cicd.pipeline.token.usage': '호출 예시(토큰 담당자 신분으로 실행)',
  'pages.cicd.pipeline.run.title': "'{name}' 실행",
  'pages.cicd.pipeline.run.ref': '브랜치 / 태그',
  'pages.cicd.pipeline.run.ref.tooltip':
    '기본적으로 애플리케이션의 기본 브랜치가 채워집니다. 다른 브랜치나 태그로 바꿀 수 있습니다',
  'pages.cicd.pipeline.run.started': '실행을 생성했습니다',
  'pages.cicd.pipeline.editor.canvas': '캔버스',
  'pages.cicd.pipeline.editor.yaml': 'YAML',
  'pages.cicd.pipeline.editor.canvasUnavailable':
    '이 정의는 캔버스에서 편집할 수 없고 YAML로만 편집할 수 있습니다',
  'pages.cicd.pipeline.tab.revisions': '버전 이력',
  'pages.cicd.pipeline.revision.version': '버전',
  'pages.cicd.pipeline.revision.actor': '실행자',
  'pages.cicd.pipeline.revision.compare': '현재와 비교',
  'pages.cicd.pipeline.revision.restore': '이 버전으로 복원',
  'pages.cicd.pipeline.revision.restore.title':
    '버전 v{version}(으)로 복원할까요?',
  'pages.cicd.pipeline.revision.restore.description':
    '현재 저장되지 않은 변경은 대체됩니다. 복원한 뒤에도 저장해야 반영됩니다.',
  'pages.cicd.pipeline.revision.restored':
    'v{version}을(를) 불러왔습니다. 저장하면 반영됩니다',
  'pages.cicd.pipeline.revision.view.title': '버전 v{version}',
  'pages.cicd.pipeline.revision.compare.title': 'v{version} → 현재',
  'pages.cicd.pipeline.badge': '상태 배지',
  'pages.cicd.pipeline.form.badge.tooltip':
    '켜면 공개 SVG 상태 배지를 생성하며 README에 넣을 수 있습니다',
  'pages.cicd.pipeline.badge.copy': 'Markdown 복사',

  // 캔버스 편집기
  'pages.cicd.editor.settings': '트리거 및 설정',
  'pages.cicd.editor.settings.name': '파이프라인 이름(YAML)',
  'pages.cicd.editor.settings.name.tooltip':
    'YAML의 name입니다. 비워 둘 수 있습니다',
  'pages.cicd.editor.settings.timeout': '실행 타임아웃',
  'pages.cicd.editor.settings.concurrency': '동시 실행',
  'pages.cicd.editor.settings.group': '동시 실행 그룹',
  'pages.cicd.editor.settings.group.tooltip':
    '같은 그룹은 실행 하나만 유지합니다. 비워 두면 제한 없음',
  'pages.cicd.editor.settings.cancelInProgress':
    '같은 그룹의 진행 중 실행 취소',
  'pages.cicd.editor.duration.tooltip': '예: 90s, 30m, 2h. 비워 두면 기본값',
  'pages.cicd.editor.duration.invalid': '시간 형식은 90s / 30m / 2h여야 합니다',
  'pages.cicd.editor.timeout': '타임아웃',
  'pages.cicd.editor.env': '환경 변수',
  'pages.cicd.editor.trigger.push': '푸시',
  'pages.cicd.editor.trigger.branches': '브랜치',
  'pages.cicd.editor.trigger.globs.tooltip':
    '와일드카드 가능(예: main, release/*). 비워 두면 전체 일치',
  'pages.cicd.editor.trigger.paths': '경로',
  'pages.cicd.editor.trigger.ignorePaths': '제외 경로',
  'pages.cicd.editor.trigger.tag': '태그',
  'pages.cicd.editor.trigger.tags': '태그 규칙',
  'pages.cicd.editor.trigger.mr': '머지 리퀘스트',
  'pages.cicd.editor.trigger.mrBranches': '대상 브랜치',
  'pages.cicd.editor.trigger.mrDraft': '초안 포함',
  'pages.cicd.editor.trigger.schedule': '스케줄',
  'pages.cicd.editor.trigger.schedule.add': '스케줄 추가',
  'pages.cicd.editor.trigger.branch': '브랜치',
  'pages.cicd.editor.trigger.manual': '수동 트리거',
  'pages.cicd.editor.trigger.manual.tooltip':
    '화면 / API에서 수동 실행을 허용하고 입력 파라미터를 정의할 수 있습니다',
  'pages.cicd.editor.trigger.inputs': '입력 파라미터',
  'pages.cicd.editor.trigger.inputs.add': '파라미터 추가',
  'pages.cicd.editor.trigger.input.code': '파라미터 코드',
  'pages.cicd.editor.trigger.input.required': '필수',
  'pages.cicd.editor.trigger.input.default': '기본값',
  'pages.cicd.editor.trigger.input.options': '옵션',
  'pages.cicd.editor.source': '트리거',
  'pages.cicd.editor.stage.new': '새 스테이지',
  'pages.cicd.editor.stage.insert': '여기에 스테이지 삽입',
  'pages.cicd.editor.stage.moveLeft': '앞으로 이동',
  'pages.cicd.editor.stage.moveRight': '뒤로 이동',
  'pages.cicd.editor.job.new': '새 작업',
  'pages.cicd.editor.job.serial': '직렬 작업',
  'pages.cicd.editor.lane.moveUp': '위로 이동',
  'pages.cicd.editor.lane.moveDown': '아래로 이동',
  'pages.cicd.editor.job.parallel': '병렬 작업',
  'pages.cicd.editor.job.stepCount': '{n}스텝',
  'pages.cicd.editor.job.issue.noImage': '이미지를 아직 입력하지 않았습니다',
  'pages.cicd.editor.job.issue.noSteps': '스텝이 아직 없습니다',
  'pages.cicd.editor.job.issue.missing': '미입력: {fields}',
  'pages.cicd.editor.issues': '작업 {n}개가 구성되지 않았습니다',
  'pages.cicd.editor.step.section': '스텝',
  'pages.cicd.editor.step.addLink': '스텝 추가',
  'pages.cicd.editor.step.empty':
    "스텝이 없습니다. 오른쪽 위의 '스텝 추가'를 누르세요",
  'pages.cicd.editor.stage.rename': '이름 바꾸기',
  'pages.cicd.editor.stage.empty': '작업 없음',
  'pages.cicd.editor.stage.name.rule':
    '스테이지 이름은 공백과 슬래시 없이 32자 이하이며 중복될 수 없습니다',
  'pages.cicd.editor.stage.remove.title': "'{name}' 스테이지를 삭제할까요?",
  'pages.cicd.editor.stage.remove.description':
    '스테이지 안의 작업 {n}개가 함께 삭제됩니다.',
  'pages.cicd.editor.job.script': '스크립트 작업',
  'pages.cicd.editor.job.platform': '플랫폼 액션',
  'pages.cicd.editor.job.add': '{kind} 추가',
  'pages.cicd.editor.job.edit': '작업 편집: {name}',
  'pages.cicd.editor.job.remove.title': "'{name}' 작업을 삭제할까요?",
  'pages.cicd.editor.job.name.tooltip':
    '소문자로 시작하고 소문자, 숫자, 밑줄, 하이픈만',
  'pages.cicd.editor.job.name.rule':
    '소문자로 시작하고 소문자, 숫자, _와 -만, 최대 64자',
  'pages.cicd.editor.job.name.duplicate': '같은 이름의 작업이 이미 있습니다',
  'pages.cicd.editor.job.image': '이미지',
  'pages.cicd.editor.job.image.tooltip':
    '스크립트 스텝은 이 이미지에서 실행됩니다. 내장 스텝만 있을 때는 비워 둘 수 있습니다',
  'pages.cicd.editor.job.zone': '실행 존',
  'pages.cicd.editor.job.zone.tooltip':
    '이 존의 러너에만 할당합니다. 비워 두면 제한 없음',
  'pages.cicd.editor.job.labels': '러너 레이블',
  'pages.cicd.editor.job.cpu': 'CPU',
  'pages.cicd.editor.job.cpu.tooltip': '예: 2, 0.5, 500m',
  'pages.cicd.editor.job.cpu.invalid': 'CPU 형식은 2 / 0.5 / 500m여야 합니다',
  'pages.cicd.editor.job.memory': '메모리',
  'pages.cicd.editor.job.memory.tooltip': '예: 512Mi, 4Gi',
  'pages.cicd.editor.job.memory.invalid':
    '메모리 형식은 512Mi / 4Gi여야 합니다',
  'pages.cicd.editor.job.if': '실행 조건',
  'pages.cicd.editor.job.if.tooltip':
    "식. 예: event == 'push' && branch == 'main'. 비워 두면 항상 실행",
  'pages.cicd.editor.job.services': '서비스 컨테이너',
  'pages.cicd.editor.job.services.add': '서비스 추가',
  'pages.cicd.editor.step.script': '스크립트',
  'pages.cicd.editor.step.builtin': '내장 스텝',
  'pages.cicd.editor.step.add': '{kind} 추가',
  'pages.cicd.editor.step.edit': '스텝 편집: {name}',
  'pages.cicd.editor.step.name.auto': '비워 두면 스크립트 첫 줄을 사용합니다',
  'pages.cicd.editor.step.run': '스크립트',
  'pages.cicd.editor.step.shell': 'Shell',
  'pages.cicd.editor.step.image.tooltip':
    '작업 이미지를 덮어씁니다. 비워 두면 작업 이미지',
  'pages.cicd.editor.step.workingDir': '작업 디렉터리',
  'pages.cicd.editor.step.if': '실행 조건',
  'pages.cicd.editor.step.if.tooltip':
    'always()는 항상 실행. failure()는 앞 스텝이 실패했을 때, success()는 앞 스텝이 성공했을 때 실행됩니다',
  'pages.cicd.editor.step.if.default': '앞 스텝 성공 시',
  'pages.cicd.editor.step.continueOnError': '실패해도 계속',
  'pages.cicd.pipeline.editor.unavailable.syntax':
    'YAML에 구문 오류가 있습니다. 수정해야 캔버스를 사용할 수 있습니다',
  'pages.cicd.pipeline.editor.unavailable.unknownKey':
    '캔버스가 {at}을(를) 인식하지 못합니다. 이 정의는 YAML로만 편집할 수 있습니다',
  'pages.cicd.pipeline.editor.unavailable.value':
    '캔버스가 {at}의 값을 해석하지 못합니다. 이 정의는 YAML로만 편집할 수 있습니다',
  'pages.cicd.pipeline.editor.unavailable.shape':
    '캔버스가 {at}의 구조를 해석하지 못합니다. 이 정의는 YAML로만 편집할 수 있습니다',
  'pages.cicd.pipeline.editor.unavailable.cycle':
    '{at} 안의 작업 의존이 순환합니다. 수정해야 캔버스를 사용할 수 있습니다',
  'pages.cicd.editor.comments':
    'YAML의 주석은 캔버스에서 수정하면 보존되지 않습니다',
  'pages.cicd.editor.cycle.title':
    '이렇게 바꾸면 작업이 서로를 기다리게 됩니다',
  'pages.cicd.editor.cycle.description':
    '변경 후 작업의 선행 관계가 순환하여 적용되지 않았습니다. 관련 작업의 선행 작업이나 스테이지를 먼저 조정하세요.',
  'pages.cicd.editor.loose': '스테이지 없음',
  'pages.cicd.editor.loose.tooltip':
    '이 작업들은 어느 스테이지에도 속하지 않으며 순서는 각자의 선행 작업만으로 정해집니다',
  'pages.cicd.editor.job.custom': '기타 액션 / 참조 작업',
  'pages.cicd.editor.job.uses': '참조',
  'pages.cicd.editor.job.uses.tooltip':
    '플랫폼 액션은 platform/이름@버전, 리포지토리의 작업 참조는 그 경로를 씁니다',
  'pages.cicd.editor.job.stage': '스테이지',
  'pages.cicd.editor.job.stage.tooltip':
    '다른 스테이지로 옮기면 거기서 새 줄이 시작됩니다. 스테이지 없는 작업은 선행 작업만으로 순서가 정해집니다',
  'pages.cicd.editor.job.needs': '선행 작업',
  'pages.cicd.editor.job.needs.tooltip':
    '비워 두면 스테이지에서 자동으로 도출됩니다. 지정하면 선택한 작업만 기다리고 이전 스테이지의 다른 작업은 기다리지 않습니다',
  'pages.cicd.editor.job.needs.auto': '자동: {names}',
  'pages.cicd.editor.job.needs.none': '자동: 없음(가장 먼저 실행)',
  'pages.cicd.editor.job.needs.badge': '선행 작업 지정됨: {names}',
  'pages.cicd.editor.job.remove.description':
    '다음 작업의 선행에 포함되어 있어 삭제 시 함께 제거됩니다: {names}',
  'pages.cicd.editor.job.executor': '실행기',
  'pages.cicd.editor.job.executor.tooltip':
    '이 방식으로 작업을 실행하는 러너에만 할당합니다. 비워 두면 제한 없음',
  'pages.cicd.editor.job.executor.any': '제한 없음',
  'pages.cicd.editor.job.services.env': '환경 변수, 한 줄에 KEY=값',
  'pages.cicd.editor.job.services.command': '시작 명령, 한 줄에 인자 하나',
  'pages.cicd.editor.matrix': '매트릭스',
  'pages.cicd.editor.matrix.hint':
    '각 차원 값의 조합으로 여러 작업으로 전개되며, 스크립트에서 matrix.차원명으로 값을 참조합니다',
  'pages.cicd.editor.matrix.add': '차원 추가',
  'pages.cicd.editor.matrix.key': '차원 이름',
  'pages.cicd.editor.matrix.key.rule':
    '영문자 또는 밑줄로 시작하고 영문자, 숫자, 밑줄만, 최대 32자',
  'pages.cicd.editor.matrix.values': '값, Enter로 구분',
  'pages.cicd.editor.matrix.badge': '매트릭스: {dims}',
  'pages.cicd.editor.matrixExclude': '제외 조합',
  'pages.cicd.editor.matrixExclude.tooltip':
    '제외할 조합을 한 줄에 하나(예: go=1.26, os=debian). 일부 차원만 쓰면 일치하는 것이 모두 제외됩니다',
  'pages.cicd.editor.matrixInclude': '추가 조합',
  'pages.cicd.editor.matrixInclude.tooltip':
    '추가 조합을 한 줄에 하나(예: go=1.27, os=alpine)',
  'pages.cicd.editor.matrix.combo.invalid':
    '각 줄을 차원=값 형식으로 쓰고 여러 개는 쉼표로 구분하세요',
  'pages.cicd.editor.matrix.failFast': '하나 실패하면 나머지 중지',
  'pages.cicd.editor.matrix.failFast.tooltip':
    '끄면 나머지 조합을 끝까지 실행합니다',
  'pages.cicd.editor.matrix.maxParallel': '동시 실행 상한',
  'pages.cicd.editor.matrix.maxParallel.tooltip':
    '동시에 실행할 최대 수. 비워 두면 제한 없음',
  'pages.cicd.editor.step.custom': '기타 내장 스텝',
  'pages.cicd.editor.step.uses': '참조',
  'pages.cicd.editor.step.uses.tooltip':
    '내장 스텝의 이름과 버전(예: builtin/이름@1)',
  'pages.cicd.editor.with': '파라미터',
  'pages.cicd.editor.with.add': '파라미터 추가',
  'pages.cicd.editor.with.invalid':
    '파라미터 이름은 비어 있거나 중복될 수 없습니다',

  // 내장 스텝 / 플랫폼 작업
  'pages.cicd.builtin.build-image': '이미지 빌드',
  'pages.cicd.builtin.build-image.context': '빌드 컨텍스트',
  'pages.cicd.builtin.build-image.dockerfile': 'Dockerfile',
  'pages.cicd.builtin.build-image.tags': '이미지 태그',
  'pages.cicd.builtin.build-image.tags.tooltip':
    '쉼표로 구분한 여러 태그. 비워 두면 애플리케이션 이미지와 버전 사용',
  'pages.cicd.builtin.build-image.build_args': '빌드 인수',
  'pages.cicd.builtin.build-image.build_args.tooltip':
    '쉼표로 구분한 KEY=VALUE',
  'pages.cicd.builtin.build-image.push': '이미지 레지스트리로 푸시',
  'pages.cicd.builtin.cache': '캐시',
  'pages.cicd.builtin.cache.key': '캐시 키',
  'pages.cicd.builtin.cache.paths': '캐시 경로',
  'pages.cicd.builtin.cache.paths.tooltip': '한 줄에 하나',
  'pages.cicd.builtin.cache.restore_keys': '폴백 키',
  'pages.cicd.builtin.cache.restore_keys.tooltip':
    '한 줄에 접두사 하나, 최대 5개. 기본 키가 맞지 않으면 순서대로 접두사가 일치하는 최근 사용 캐시를 가져오고, 작업 성공 후에는 기본 키로 저장됩니다',
  'pages.cicd.builtin.junit-report': '테스트 보고서',
  'pages.cicd.builtin.junit-report.path': '보고서 경로',
  'pages.cicd.builtin.coverage-report': '커버리지 보고서',
  'pages.cicd.builtin.coverage-report.path': '보고서 경로',
  'pages.cicd.builtin.coverage-report.format': '형식',
  'pages.cicd.builtin.coverage-report.format.tooltip':
    'lcov / cobertura / go / percent. 비워 두면 내용으로 판별',
  'pages.cicd.builtin.trivy': '이미지 스캔',
  'pages.cicd.builtin.trivy.image': '이미지',
  'pages.cicd.builtin.trivy.image.tooltip':
    '비워 두면 이 작업이 빌드한 이미지를 스캔합니다',
  'pages.cicd.builtin.trivy.fail_on': '실패 임계값',
  'pages.cicd.builtin.upload-artifact': '아티팩트 업로드',
  'pages.cicd.builtin.upload-artifact.name': '아티팩트 이름',
  'pages.cicd.builtin.upload-artifact.name.tooltip':
    '같은 실행 안의 다른 작업이 이 이름으로 다운로드합니다. 같은 이름은 덮어쓰며 7일간 보존',
  'pages.cicd.builtin.upload-artifact.paths': '경로',
  'pages.cicd.builtin.download-artifact': '아티팩트 다운로드',
  'pages.cicd.builtin.download-artifact.name': '아티팩트 이름',
  'pages.cicd.builtin.download-artifact.name.tooltip':
    '이 실행의 선행 작업(needs)이 업로드한 것이어야 합니다',
  'pages.cicd.builtin.download-artifact.path': '압축 해제 위치',
  'pages.cicd.builtin.download-artifact.path.tooltip':
    '워크스페이스 안의 디렉터리. 비워 두면 워크스페이스 루트',
  'pages.cicd.builtin.deploy': '배포',
  'pages.cicd.builtin.deploy.environment': '환경',
  'pages.cicd.builtin.wait': '대기',
  'pages.cicd.builtin.wait.seconds': '초',
  'pages.cicd.builtin.observe': '관찰',
  'pages.cicd.builtin.observe.timeout': '타임아웃(초)',

  // 실행
  'pages.cicd.run.column.number': '번호',
  'pages.cicd.run.column.pipeline': '파이프라인',
  'pages.cicd.run.column.ref': '브랜치 / 태그',
  'pages.cicd.run.column.branch': '브랜치',
  'pages.cicd.run.column.trigger': '트리거',
  'pages.cicd.run.column.actor': '실행자',
  'pages.cicd.run.column.progress': '진행률',
  'pages.cicd.run.column.duration': '소요 시간',
  'pages.cicd.run.column.commit': '커밋',
  'pages.cicd.run.column.startTime': '시작 시각',
  'pages.cicd.run.column.finishTime': '종료 시각',
  'pages.cicd.run.column.version': '버전',
  'pages.cicd.run.column.mr': '머지 리퀘스트',
  'pages.cicd.run.mine': '내가 트리거한 것만',
  'pages.cicd.run.loadFailed': '실행을 불러오지 못했습니다',
  'pages.cicd.run.release': '릴리스',
  'pages.cicd.run.cancelling': '취소 중',
  'pages.cicd.run.action.cancel': '실행 취소',
  'pages.cicd.run.action.rerun': '재실행',
  'pages.cicd.run.action.rerunFailed': '실패한 작업만 재실행',
  'pages.cicd.run.cancel.title': '실행 #{number}을(를) 취소할까요?',
  'pages.cicd.run.cancel.description':
    '큐의 작업은 즉시 취소되고 실행 중인 작업은 러너에 종료가 통지됩니다.',
  'pages.cicd.run.cancel.requested': '취소를 요청했습니다',
  'pages.cicd.run.queuedFor': '큐 대기 {text}',
  'pages.cicd.run.queuedHint':
    '큐 대기가 깁니다: 온라인이고 레이블이 일치하는 러너가 있는지, 프로젝트 동시 실행 할당량이 가득 차지 않았는지 확인하세요.',
  'pages.cicd.run.jobs': '작업',
  'pages.cicd.run.job.title': '작업 상세',
  'pages.cicd.run.job.pick': '위의 작업 그래프에서 작업을 선택하세요',
  'pages.cicd.run.job.runner': '러너 {name}',
  'pages.cicd.run.job.externalRef': '연결된 릴리스 보기',
  'pages.cicd.run.job.outputs': '출력',
  'pages.cicd.run.job.platform':
    '플랫폼 액션 {uses}: 플랫폼이 실행하므로 컨테이너 로그가 없습니다',
  'pages.cicd.run.job.waitingExternal':
    '외부 결과를 기다리는 중입니다(배포 준비 / 변경 승인)',
  'pages.cicd.run.job.notStarted.1': '선행 작업 완료 대기 중',
  'pages.cicd.run.job.notStarted.2': '큐 대기 중, 러너 가져가기를 기다리는 중',
  'pages.cicd.run.job.notStarted.8':
    '건너뜀: 선행 작업이 성공하지 않았거나 조건이 맞지 않습니다',

  // 작업 그래프
  'pages.cicd.graph.noStage': '작업',
  'pages.cicd.graph.empty': '작업 없음',
  'pages.cicd.graph.needs': '의존: {needs}',
  'pages.cicd.graph.platform': '플랫폼 액션 {uses}',
  'pages.cicd.graph.steps': '스텝 {n}개',
  'pages.cicd.graph.attempt': '{n}번째',

  // 로그
  'pages.cicd.log.allSteps': '전체 스텝',
  'pages.cicd.log.jobLevel': '작업 단위',
  'pages.cicd.log.truncated': '로그가 상한을 초과해 잘렀습니다',
  'pages.cicd.log.empty': '로그가 없습니다',
  'pages.cicd.log.waiting': '로그 기다리는 중…',
  'pages.cicd.log.retryHint': '연결이 끊겼습니다. 재연결 중: {error}',
  'pages.cicd.log.restarted':
    '—— 작업이 다른 러너에서 재실행되었습니다. 아래는 새 출력입니다 ——',
  'pages.cicd.log.reconnect': '다시 연결',
  'pages.cicd.log.archiveFailed': '아카이브 로그를 읽지 못했습니다: {error}',
  'pages.cicd.log.retry': '재시도',
  'pages.cicd.log.state.connecting': '연결 중',
  'pages.cicd.log.state.open': '실시간',
  'pages.cicd.log.state.retrying': '재연결 중',
  'pages.cicd.log.state.ended': '종료됨',
  'pages.cicd.log.state.failed': '연결 실패',

  // 버전
  'pages.cicd.version.column.name': '버전',
  'pages.cicd.version.column.image': '이미지',
  'pages.cicd.version.column.envs': '도달한 환경',
  'pages.cicd.version.column.reports': '보고서',
  'pages.cicd.version.column.commit': '커밋',
  'pages.cicd.version.notDeployed': '미배포',
  'pages.cicd.version.tests': '테스트 {total}(실패 {failed})',
  'pages.cicd.version.coverage': '커버리지 {percent}%',
  'pages.cicd.version.vulns': '취약점 심각 {critical} / 높음 {high}',
  'pages.cicd.version.releaseTo': '{env}(으)로 릴리스',

  // 릴리스
  'pages.cicd.release.column.app': '애플리케이션',
  'pages.cicd.release.column.env': '환경',
  'pages.cicd.release.column.version': '버전',
  'pages.cicd.release.column.actor': '실행자',
  'pages.cicd.release.column.ticket': '승인 티켓',
  'pages.cicd.release.column.changes': '변경 티켓',
  'pages.cicd.release.column.run': '릴리스 실행',
  'pages.cicd.release.from': '{version}에서',
  'pages.cicd.release.loadFailed': '릴리스를 불러오지 못했습니다',
  'pages.cicd.release.openRun': '실행 보기',
  'pages.cicd.release.runJobs': '릴리스 파이프라인',
  'pages.cicd.release.action.release': '릴리스',
  'pages.cicd.release.action.rollback': '롤백',
  'pages.cicd.release.action.rollback.tooltip': '과거 버전으로 롤백합니다',
  'pages.cicd.release.action.cancel': '릴리스 취소',
  'pages.cicd.release.cancel.title': '이 릴리스를 취소할까요?',
  'pages.cicd.release.cancel.description.approval': '승인 티켓을 철회합니다.',
  'pages.cicd.release.cancel.description.running':
    '릴리스 실행을 취소합니다. 클러스터에 이미 적용된 변경은 자동으로 되돌리지 않습니다.',
  'pages.cicd.release.cancel.requested': '취소를 요청했습니다',
  'pages.cicd.release.submitted': '릴리스를 시작했습니다',
  'pages.cicd.release.submittedApproval':
    '승인을 제출했습니다. 승인 통과 후 자동으로 실행됩니다',
  'pages.cicd.release.pendingApproval.hint':
    '승인 대기 중입니다: 승인되면 자동으로 대기열에 들어가 실행됩니다. 티켓에서 진행 상황을 볼 수 있습니다.',
  'pages.cicd.release.step.approval': '승인',
  'pages.cicd.release.step.queued': '큐',
  'pages.cicd.release.step.deploy': '배포와 관찰',
  'pages.cicd.release.step.done': '완료',
  'pages.cicd.release.target.cluster': '클러스터 / 네임스페이스',
  'pages.cicd.release.target.workload': '워크로드',
  'pages.cicd.release.target.image': '이미지',
  'pages.cicd.release.target.clusterApproval': '클러스터 변경 승인 필요',
  'pages.cicd.release.modal.title': '{app} → {env}',
  'pages.cicd.release.modal.ok': '시작',
  'pages.cicd.release.modal.pickVersion': '릴리스할 버전 선택',
  'pages.cicd.release.modal.pickRelease': '롤백할 과거 릴리스 선택',
  'pages.cicd.release.modal.configOnly':
    '버전을 바꾸지 않고(현재 {version}) 최신 환경 바인딩 설정만 클러스터에 적용합니다',
  'pages.cicd.release.modal.locked': '환경이 잠겨 있어 릴리스할 수 없습니다',
  'pages.cicd.release.modal.promotionBlocked': '승격 순서를 만족하지 않습니다',
  'pages.cicd.release.modal.skipPromotion':
    '승격 검사를 건너뛰는 것을 확인합니다(감사에 기록됨)',
  'pages.cicd.release.modal.approval':
    '이 환경은 승인이 필요합니다: 시작하면 티켓({template})이 생성되고 승인 통과 후 자동으로 실행됩니다',
  'pages.cicd.release.modal.configChanged':
    '환경 바인딩 설정이 지난 릴리스와 달라 이번에 함께 반영됩니다',
  'pages.cicd.release.modal.ready':
    '미리보기가 준비되었습니다. 시작할 수 있습니다',
  'pages.cicd.release.modal.help.title': '릴리스는 어떻게 실행되나요?',
  'pages.cicd.release.modal.help.body':
    '릴리스는 릴리스 파이프라인 실행을 한 번 만듭니다: 먼저 배포하고(이미지 업데이트 / 매니페스트 적용 / Helm), 이어서 워크로드가 준비되는지 관찰합니다. 모두 내 신분으로 컨테이너 플랫폼을 거쳐 실행되며, 클러스터에서 변경 승인이 켜져 있으면 변경 티켓으로 전환됩니다.',

  // 통계
  'pages.cicd.stats.allProjects': '모든 프로젝트',
  'pages.cicd.stats.allPipelines': '모든 파이프라인',
  'pages.cicd.stats.timezone': '일별 집계({tz})',
  'pages.cicd.stats.total': '실행 횟수',
  'pages.cicd.stats.successRate': '성공률',
  'pages.cicd.stats.failed': '실패 {n} · 취소 {cancelled}',
  'pages.cicd.stats.p50': '중앙 소요 시간',
  'pages.cicd.stats.p50.tooltip':
    '성공한 실행의 시작부터 종료까지 소요 시간의 중앙값',
  'pages.cicd.stats.p95': 'P95 소요 시간',
  'pages.cicd.stats.queue': '평균 큐 대기',
  'pages.cicd.stats.queue.tooltip':
    '생성부터 첫 작업 시작까지의 평균 대기 시간. 높으면 러너가 부족하거나 할당량이 너무 작은 것입니다',
  'pages.cicd.stats.releases': '릴리스 횟수',
  'pages.cicd.stats.releaseRate': '성공률 {rate}',
  'pages.cicd.stats.trend': '일별 추이',
  'pages.cicd.stats.other': '기타',
  'pages.cicd.stats.byFailureClass': '실패 분류',
  'pages.cicd.stats.byTrigger': '트리거 소스',
  'pages.cicd.stats.topFailedJobs': '가장 자주 실패하는 작업',

  // 프로젝트
  'pages.cicd.project.create': '프로젝트 생성',
  'pages.cicd.project.edit.title': '프로젝트 편집: {name}',
  'pages.cicd.project.column.code': '식별자',
  'pages.cicd.project.column.level': '내 등급',
  'pages.cicd.project.column.apps': '애플리케이션',
  'pages.cicd.project.column.pipelines': '파이프라인',
  'pages.cicd.project.column.maxConcurrent': '동시 실행 상한',
  'pages.cicd.project.column.retentionDays': '보존 기간',
  'pages.cicd.project.days': '{n}일',
  'pages.cicd.project.manage': '관리',
  'pages.cicd.project.myLevel': '내 등급: {level}',
  'pages.cicd.project.loadFailed': '프로젝트를 불러오지 못했습니다',
  'pages.cicd.project.form.code.tooltip':
    '소문자로 시작하고 영문자, 숫자, 하이픈만, 2-32자. 생성 후 변경할 수 없습니다(네임스페이스 등 명명 규칙이 참조합니다)',
  'pages.cicd.project.form.code.rule':
    '소문자로 시작하고 소문자, 숫자, 하이픈만, 2-32자',
  'pages.cicd.project.form.maxConcurrent.tooltip':
    '동시에 실행되는 실행 수의 상한. 초과분은 대기열에서 기다립니다',
  'pages.cicd.project.form.retentionDays.tooltip':
    '실행과 릴리스 기록의 보존 일수',
  'pages.cicd.project.form.cacheEnabled': '의존성 캐시 사용',
  'pages.cicd.project.form.cacheEnabled.tooltip':
    '끄면 이 프로젝트의 작업은 빌드 캐시를 사용하지 않습니다',
  'pages.cicd.project.form.cacheQuota': '캐시 할당량(MiB)',
  'pages.cicd.project.form.cacheQuota.tooltip':
    '빌드 캐시 사용 상한. 비워 두면 서버 기본값(10240 MiB)',
  'pages.cicd.project.delete.title': "'{name}' 프로젝트를 삭제할까요?",
  'pages.cicd.project.delete.description':
    '애플리케이션이나 파이프라인, 스택이 남아 있으면 삭제할 수 없습니다.',
  'pages.cicd.project.tab.envs': '환경',
  'pages.cicd.project.tab.credentials': '프로젝트 자격 증명',
  'pages.cicd.project.tab.scope': '데이터 범위',

  // 환경 관리
  'pages.cicd.env.create': '환경 생성',
  'pages.cicd.env.edit.title': '환경 편집: {name}',
  'pages.cicd.env.column.class': '분류',
  'pages.cicd.env.column.position': '순서',
  'pages.cicd.env.form.name.tooltip':
    '소문자로 시작하고 영문자, 숫자, 하이픈만. 생성 후 변경할 수 없습니다',
  'pages.cicd.env.form.name.rule':
    '소문자로 시작하고 소문자, 숫자, 하이픈만, 최대 32자',
  'pages.cicd.env.form.class.tooltip':
    '프로덕션 계열 환경은 기본적으로 승인을 요구합니다. 승격 검사는 순서상 앞의 환경을 기준으로 합니다',
  'pages.cicd.env.form.position.tooltip':
    '승격은 순서가 작은 쪽에서 큰 쪽으로 진행됩니다: 뒤의 환경으로 릴리스하기 전에 앞의 환경에서 같은 버전의 릴리스가 성공해야 합니다',
  'pages.cicd.env.form.approval.tooltip':
    "분류 기본값은 '{default}'입니다. 덮어쓸 수 있습니다",
  'pages.cicd.env.form.approvalTemplate': '승인 티켓 템플릿',
  'pages.cicd.env.form.approvalTemplate.tooltip':
    '릴리스 시 시작자 명의로 이 템플릿의 티켓을 생성합니다. 템플릿의 필수 항목은 시스템이 대신 입력할 수 있어야 합니다',
  'pages.cicd.env.targets': '배포 대상',
  'pages.cicd.env.targets.required': '배포 대상이 최소 하나 필요합니다',
  'pages.cicd.env.target.cluster': '클러스터',
  'pages.cicd.env.target.namespace': '네임스페이스',
  'pages.cicd.env.target.namespace.hint': `네임스페이스에는 \${PROJECT}(프로젝트 식별자), \${ENV}(환경 이름), \${APP}(애플리케이션 이름) 변수를 사용할 수 있습니다`,
  'pages.cicd.env.target.add': '대상 추가',
  'pages.cicd.env.delete.title': "'{name}' 환경을 삭제할까요?",
  'pages.cicd.env.delete.description':
    '바인딩된 애플리케이션이 남아 있으면 삭제할 수 없습니다.',

  // 데이터 범위
  'pages.cicd.scope.hint':
    '데이터 범위는 역할에 기록됩니다: 역할을 골라 이 프로젝트에서의 등급(뷰어 / 개발 / 릴리스 / 프로젝트 관리)을 설정합니다. 사용자의 등급은 활성화된 모든 역할 중 가장 높은 등급입니다.',
  'pages.cicd.scope.pickRole': '역할 선택',
  'pages.cicd.scope.noAccess': '권한 없음',
  'pages.cicd.scope.empty':
    '이 역할에는 아직 어느 프로젝트의 데이터 범위도 없습니다',
  'pages.cicd.scope.loadFailed':
    '역할의 데이터 범위를 불러오지 못해 지금은 수정할 수 없습니다',
  'pages.cicd.scope.revoke.title': '이 역할의 접근을 회수할까요?',
  'pages.cicd.scope.revoke.description':
    "이 역할은 더 이상 '{project}' 프로젝트에 접근할 수 없습니다.",

  // 자격 증명
  'pages.cicd.credential.create': '자격 증명 생성',
  'pages.cicd.credential.edit.title': '자격 증명 편집: {name}',
  'pages.cicd.credential.column.name': '변수 이름',
  'pages.cicd.credential.column.kind': '유형',
  'pages.cicd.credential.column.protected': '보호됨',
  'pages.cicd.credential.global': '전역',
  'pages.cicd.credential.form.name.tooltip':
    '환경 변수 형태로 작업에 주입됩니다: 영문자 / 밑줄로 시작하고 영문자, 숫자, 밑줄만. REBORN_ / CI_로 시작하면 안 됩니다',
  'pages.cicd.credential.form.name.rule':
    '영문자 또는 밑줄로 시작하고 영문자, 숫자, 밑줄만, 최대 64자',
  'pages.cicd.credential.form.username': '사용자 이름',
  'pages.cicd.credential.form.username.tooltip':
    '<변수 이름>_USERNAME으로도 주입됩니다',
  'pages.cicd.credential.form.secret': '시크릿',
  'pages.cicd.credential.form.secret.tooltip':
    '쓰기 전용입니다. 로그에 나타나는 값은 마스킹됩니다',
  'pages.cicd.credential.form.secret.keep': '비워 두면 기존 값 유지',
  'pages.cicd.credential.form.protected.tooltip':
    '태그 또는 애플리케이션 기본 브랜치로 트리거된 실행과 모든 릴리스 실행에만 주입됩니다. 다른 브랜치와 머지 리퀘스트로 트리거된 실행에는 전달되지 않습니다. 애플리케이션에 바인딩되지 않은 파이프라인도 수동 / 스케줄 / API 트리거 시에는 주입됩니다',
  'pages.cicd.credential.delete.title': "'{name}' 자격 증명을 삭제할까요?",
  'pages.cicd.credential.delete.description':
    '참조하는 실행은 이후 이 변수를 받지 못합니다.',

  // 연동
  'pages.cicd.integration.tab.scm': '코드 소스',
  'pages.cicd.integration.tab.registry': '이미지 레지스트리',
  'pages.cicd.integration.tab.credential': '전역 자격 증명',
  'pages.cicd.integration.tab.webhook': 'webhook 배달',
  'pages.cicd.integration.tab.identity': '계정 바인딩',
  'pages.cicd.scm.create': '코드 소스 생성',
  'pages.cicd.scm.edit.title': '코드 소스 편집: {name}',
  'pages.cicd.scm.column.kind': '유형',
  'pages.cicd.scm.column.baseUrl': '인스턴스 주소',
  'pages.cicd.scm.column.token': '토큰',
  'pages.cicd.scm.column.webhookUrl': '배달 주소',
  'pages.cicd.scm.column.apps': '애플리케이션 수',
  'pages.cicd.scm.tokenSet': '설정됨',
  'pages.cicd.scm.tokenMissing': '미설정',
  'pages.cicd.scm.form.baseUrl.tooltip':
    '예: https://gitlab.example.com. GitHub은 https://github.com 또는 엔터프라이즈 버전 주소',
  'pages.cicd.scm.form.token': '액세스 토큰',
  'pages.cicd.scm.form.token.tooltip':
    '리포지토리 읽기, webhook 생성, 커밋 상태 회신에 사용됩니다. 쓰기 전용입니다',
  'pages.cicd.scm.form.webhookSecret': 'webhook 시크릿',
  'pages.cicd.scm.form.webhookSecret.tooltip':
    '코드 플랫폼이 배달할 때 쓰는 서명 키입니다. 비워 두면 플랫폼이 무작위로 생성합니다',
  'pages.cicd.scm.form.webhookSecret.auto': '비워 두면 자동 생성',
  'pages.cicd.scm.form.caCert': '자체 서명 CA(PEM)',
  'pages.cicd.scm.form.caCert.tooltip':
    '인스턴스가 자체 서명 인증서를 사용할 때 입력합니다',
  'pages.cicd.scm.form.oauthClientId': 'OAuth 애플리케이션 ID',
  'pages.cicd.scm.form.oauthClientId.tooltip':
    "코드 플랫폼에 OAuth 애플리케이션을 등록하고 콜백 주소에 아래의 '인가 콜백 주소'를 입력합니다. 설정하면 사용자는 코드 플랫폼에 로그인해 인가받아야 계정을 바인딩할 수 있고 댓글 명령은 검증된 바인딩만 인정합니다. 비워 두면 로그인 이름을 직접 입력하는 방식만 가능하며 바인딩은 미검증으로 표시됩니다.",
  'pages.cicd.scm.form.oauthClientSecret': 'OAuth 애플리케이션 시크릿',
  'pages.cicd.scm.form.oauthClientSecret.tooltip':
    '쓰기 전용입니다. 애플리케이션 ID나 인스턴스 주소를 바꿨다면 다시 입력해야 합니다.',
  'pages.cicd.scm.form.callbackUrl': '인가 콜백 주소',
  'pages.cicd.scm.form.callbackUrl.tooltip':
    '코드 플랫폼에 OAuth 애플리케이션을 등록할 때 이 주소를 입력합니다. 배포 시 구성하는 사이트 주소로 결정됩니다',
  'pages.cicd.scm.form.callbackUrl.missing':
    '사이트 주소가 설정되지 않아 인가 바인딩을 사용할 수 없습니다. 배포 관리자에게 문의하세요',
  'pages.cicd.scm.form.callbackUrl.afterSave':
    '저장 후 편집 화면에서 확인할 수 있습니다',
  'pages.cicd.scm.oauth': '인가 확인',
  'pages.cicd.identity.hint':
    '누가 어느 코드 플랫폼 계정을 바인딩했는지 표시합니다. 여기서는 바인딩 해제만 가능하고 대신 바인딩할 수는 없습니다. 해제 후에는 본인이 다시 바인딩해야 합니다.',
  'pages.cicd.identity.column.source': '코드 소스',
  'pages.cicd.identity.column.login': '코드 플랫폼 로그인 이름',
  'pages.cicd.identity.column.user': '플랫폼 사용자',
  'pages.cicd.identity.verified': '검증됨',
  'pages.cicd.identity.unverified': '미검증',
  'pages.cicd.identity.release': '바인딩 해제',
  'pages.cicd.identity.release.title':
    "'{login}'과(와) '{user}'의 바인딩을 해제할까요?",
  'pages.cicd.identity.release.description':
    '해제하면 이 사용자는 이 코드 소스의 머지 리퀘스트에서 더 이상 댓글 명령을 사용할 수 없습니다. 필요해지면 본인이 다시 바인딩해야 합니다.',
  'pages.cicd.identity.released': '바인딩을 해제했습니다',
  'pages.cicd.error.identityTaken':
    '이 코드 플랫폼 계정은 이미 다른 플랫폼 계정에 바인딩되어 있습니다. 본인이 맞다면 관리자에게 해제를 요청하세요',
  'pages.cicd.error.identityVerifyRequired':
    '이 코드 소스는 코드 플랫폼에 로그인해 인가받은 뒤에 바인딩해야 하며 로그인 이름을 직접 입력할 수 없습니다',
  'pages.cicd.error.identityAuthFailed':
    '인가 바인딩이 완료되지 않았습니다: 인가가 만료되었거나 이미 사용되었거나, 코드 플랫폼이 신원을 반환하지 않았습니다',
  'pages.cicd.error.identityNotFound':
    '이 코드 플랫폼 계정 바인딩이 존재하지 않습니다',
  'pages.cicd.scm.test': '연결 테스트',
  'pages.cicd.scm.testing': '테스트 중…',
  'pages.cicd.scm.test.ok': '연결 성공. 토큰 계정: {login}',
  'pages.cicd.scm.test.failed': '연결 실패',
  'pages.cicd.scm.delete.title': "'{name}' 코드 소스를 삭제할까요?",
  'pages.cicd.scm.delete.description':
    '참조하는 애플리케이션이 남아 있으면 삭제할 수 없습니다.',
  'pages.cicd.registry.create': '이미지 레지스트리 생성',
  'pages.cicd.registry.edit.title': '이미지 레지스트리 편집: {name}',
  'pages.cicd.registry.column.kind': '유형',
  'pages.cicd.registry.column.server': '주소',
  'pages.cicd.registry.form.server.tooltip':
    '푸시 주소 host[:port]. 예: harbor.example.com',
  'pages.cicd.registry.form.prefix': '경로 접두사',
  'pages.cicd.registry.form.prefix.tooltip':
    '예: reborn/: 이미지 참조 = 주소/접두사/이미지 경로',
  'pages.cicd.registry.form.secret': '비밀번호',
  'pages.cicd.registry.form.insecure': '안전하지 않은 연결 허용',
  'pages.cicd.registry.form.insecure.tooltip':
    'HTTP 또는 자체 서명 인증서를 사용하는 레지스트리',
  'pages.cicd.registry.anonymous': '익명',
  'pages.cicd.registry.delete.title':
    "'{name}' 이미지 레지스트리를 삭제할까요?",
  'pages.cicd.registry.delete.description':
    '참조하는 애플리케이션이 남아 있으면 삭제할 수 없습니다.',
  'pages.cicd.webhook.column.result': '결과',
  'pages.cicd.webhook.column.event': '이벤트',
  'pages.cicd.webhook.column.reason': '실행 / 사유',
  'pages.cicd.webhook.column.deliveryId': '배달 ID',
  'pages.cicd.webhook.replay': '재전송',
  'pages.cicd.webhook.replay.title': '이 배달을 재전송할까요?',
  'pages.cicd.webhook.replay.description':
    '보관된 원래 페이로드로 다시 매칭하고 트리거합니다. 이미 트리거된 실행은 취소되지 않습니다.',
  'pages.cicd.webhook.replayed': '재전송했습니다',

  // 러너
  'pages.cicd.runner.create': '러너 등록',
  'pages.cicd.runner.edit.title': '러너 편집: {name}',
  'pages.cicd.runner.column.online': '상태',
  'pages.cicd.runner.column.executor': '실행기',
  'pages.cicd.runner.column.zone': '존',
  'pages.cicd.runner.column.labels': '레이블',
  'pages.cicd.runner.column.project': '소속',
  'pages.cicd.runner.column.load': '부하',
  'pages.cicd.runner.column.load.tooltip': '실행 중 / 용량',
  'pages.cicd.runner.column.lastSeen': '최근 하트비트',
  'pages.cicd.runner.column.hostname': '호스트 이름',
  'pages.cicd.runner.column.agentVersion': '버전',
  'pages.cicd.runner.column.maintenance': '유지 관리',
  'pages.cicd.runner.online': '온라인',
  'pages.cicd.runner.offline': '오프라인',
  'pages.cicd.runner.neverSeen': '미접속',
  'pages.cicd.runner.global': '전역',
  'pages.cicd.runner.form.zone.tooltip':
    '작업의 runs_on.zone이 존을 지정하면 같은 존의 러너에만 할당됩니다',
  'pages.cicd.runner.form.zone.rule':
    '영숫자로 시작하고 영문자, 숫자, 점, 밑줄, 하이픈만, 최대 64자',
  'pages.cicd.runner.form.zone.placeholder': '예: cn-east',
  'pages.cicd.runner.form.labels.tooltip':
    '작업의 runs_on.labels를 모두 포함하는 러너에만 할당됩니다. 예: docker, arm64',
  'pages.cicd.runner.form.project.tooltip':
    '프로젝트 전용 러너는 해당 프로젝트의 작업만 가져갑니다. 비워 두면 전역',
  'pages.cicd.runner.form.enabled.tooltip':
    '비활성화하면 새 작업을 할당하지 않으며 진행 중인 작업은 정상적으로 보고됩니다',
  'pages.cicd.runner.form.maintenance.tooltip':
    '유지 관리 중: 진행 중인 작업을 마치고 새 작업을 가져가지 않습니다',
  'pages.cicd.runner.disable.title': "'{name}' 러너를 비활성화할까요?",
  'pages.cicd.runner.disable.description':
    '비활성화하면 새 작업을 할당하지 않습니다. 실행 중인 작업은 정상적으로 완료됩니다.',
  'pages.cicd.runner.resetToken': '토큰 재설정',
  'pages.cicd.runner.resetToken.title': "'{name}'의 연결 토큰을 재설정할까요?",
  'pages.cicd.runner.resetToken.description':
    '이전 토큰은 즉시 무효화됩니다. 러너는 새 토큰으로 다시 시작해야 합니다.',
  'pages.cicd.runner.delete.title': "'{name}' 러너를 삭제할까요?",
  'pages.cicd.runner.delete.description':
    "토큰은 즉시 무효화됩니다. 이 러너에서 실행 중인 작업은 리스 만료 후 '결과 알 수 없음'으로 표시됩니다.",
  'pages.cicd.runner.token.title.create': "'{name}' 러너가 등록되었습니다",
  'pages.cicd.runner.token.title.reset': "'{name}' 러너의 새 토큰",
  'pages.cicd.runner.token.label': '연결 토큰(러너 시작 시 환경 변수로 주입)',
  'pages.cicd.runner.token.warning.reset': '이전 토큰이 즉시 무효화되었습니다',
  'pages.cicd.runner.token.snippet': '러너 머신에서 실행(docker와 git 필요):',

  // 개요 / 유지 관리 모드
  'pages.cicd.overview.queued': '큐 대기 중인 작업',
  'pages.cicd.overview.oldestQueued': '최대 대기 {text}',
  'pages.cicd.overview.noQueue': '밀림 없음',
  'pages.cicd.overview.running': '실행 중인 작업',
  'pages.cicd.overview.runners': '온라인 러너',
  'pages.cicd.overview.capacity': '전체 용량 {n}',
  'pages.cicd.overview.unknown': '결과 알 수 없음',
  'pages.cicd.overview.unknown.tooltip':
    '러너와 연락이 끊기거나 리스가 만료된 작업',
  'pages.cicd.overview.runs24h': '24시간 실행',
  'pages.cicd.overview.infra24h': '24시간 플랫폼 실패',
  'pages.cicd.overview.infra24h.tooltip':
    '최근 24시간에 종료한 작업 중 인프라 계열 실패 수(이미지 가져오기 실패, 러너 단절, 클러스터 접근 불가 등). 작업 기준이며 실행 수가 아닙니다',
  'pages.cicd.overview.releases24h': '24시간 릴리스',
  'pages.cicd.overview.releaseFailed': '실패 {n}, 성공률 {rate}',
  'pages.cicd.maintenance.title': '유지 관리 모드',
  'pages.cicd.maintenance.state.on': '켜짐: 새 트리거를 받지 않습니다',
  'pages.cicd.maintenance.state.off': '꺼짐',
  'pages.cicd.maintenance.help':
    '켜면 새 트리거(수동 / webhook / 스케줄 / API)를 모두 거부하고 사유를 표시하며, 진행 중인 실행은 계속됩니다. 엔진 업그레이드나 데이터베이스 유지 관리에 사용합니다.',
  'pages.cicd.maintenance.noPermission': "'유지 관리 모드' 권한이 필요합니다",
  'pages.cicd.maintenance.confirm.title': '유지 관리 모드를 켤까요?',
  'pages.cicd.maintenance.confirm.description':
    '기간 중 새 트리거는 모두 거부되고 사유가 표시됩니다.',
  'pages.cicd.maintenance.reason': '사유(사용자에게 표시됨)',
  'pages.cicd.maintenance.on': '유지 관리 모드를 켰습니다',
  'pages.cicd.maintenance.off': '유지 관리 모드를 껐습니다',

  // 디버그 터미널(실행 상세)
  'pages.cicd.debug.action': '디버그',
  'pages.cicd.debug.title': '디버그 터미널',
  'pages.cicd.debug.close': '닫기',
  'pages.cicd.debug.hint':
    '트리거한 본인만 입장할 수 있습니다. 컨테이너에는 어떤 자격 증명도 주입되지 않습니다. 세션은 기록됩니다',
  'pages.cicd.debug.retainedUntil': '워크스페이스는 {time}까지 보존됩니다',
  'pages.cicd.debug.banner':
    '{pipeline} / {job} 디버그(워크스페이스는 {time}까지 보존)',
  'pages.cicd.debug.sessions': '디버그 세션',
  'pages.cicd.debug.sessions.empty': '아직 디버그 세션이 없습니다',
  'pages.cicd.debug.column.user': '사용자',
  'pages.cicd.debug.column.startTime': '시작',
  'pages.cicd.debug.column.duration': '길이',
  'pages.cicd.debug.column.endReason': '종료 사유',
  'pages.cicd.debug.column.traffic': '트래픽',
  'pages.cicd.debug.traffic': '↑ {up} ↓ {down}',
  'pages.cicd.debug.recordTruncated': '녹화가 잘렸습니다',
  'pages.cicd.debug.status.1': '러너 접속 대기',
  'pages.cicd.debug.status.2': '러너 접속됨',
  'pages.cicd.debug.status.3': '진행 중',
  'pages.cicd.debug.status.4': '종료됨',

  // P3 파이프라인 측: 매트릭스 작업 / 공급망 / 댓글 명령 / DORA
  'pages.cicd.matrix.progress': '{done}/{total} 성공',
  'pages.cicd.matrix.count': '매트릭스 ×{n}',
  'pages.cicd.builtin.sbom': 'SBOM 생성',
  'pages.cicd.builtin.sbom.image': '이미지',
  'pages.cicd.builtin.sbom.image.tooltip':
    '비워 두면 이 작업이 빌드한 이미지를 사용합니다(다이제스트로 참조). docker 실행기만 지원',
  'pages.cicd.builtin.sbom.artifact': '아티팩트 이름',
  'pages.cicd.builtin.sbom.artifact.tooltip':
    'SBOM은 실행 아티팩트로 저장됩니다(7일간 보존). 아카이브 안 파일 이름은 sbom.cdx.json',
  'pages.cicd.builtin.sbom.format': '형식',
  'pages.cicd.builtin.sign': '이미지 서명',
  'pages.cicd.builtin.sign.key': '서명 키 자격 증명',
  'pages.cicd.builtin.sign.key.tooltip':
    "cosign 개인 키(cosign.key 전문)를 저장한 시크릿 자격 증명 이름입니다. '보호됨' 자격 증명으로 만들고 서명은 별도 작업에서 수행하세요. docker 실행기만 지원",
  'pages.cicd.builtin.sign.key_password': '키 비밀번호 자격 증명',
  'pages.cicd.builtin.sign.key_password.tooltip':
    '개인 키 비밀번호를 저장한 자격 증명 이름. 비워 두면 빈 비밀번호',
  'pages.cicd.builtin.sign.image': '이미지',
  'pages.cicd.builtin.sign.image.tooltip':
    '비워 두면 이 작업이 빌드한 이미지를 사용합니다. 다이제스트를 확인할 수 없으면 서명을 거부합니다',
  'pages.cicd.builtin.sign.attest_sbom': 'SBOM 첨부',
  'pages.cicd.builtin.sign.attest_sbom.tooltip':
    '비워 두면 이 작업에서 앞서 같은 이미지의 SBOM을 생성했을 때 자동으로 첨부합니다. true인데 SBOM이 없으면 실패합니다',
  'pages.cicd.builtin.sign.attest_provenance': '출처 증명 첨부',
  'pages.cicd.builtin.sign.attest_provenance.tooltip':
    'SLSA Provenance v1을 attestation으로 이미지에 첨부합니다',
  'pages.cicd.builtin.sign.tlog': '투명성 로그 업로드',
  'pages.cicd.builtin.sign.tlog.tooltip':
    'Rekor에 업로드합니다. 자체 구축 환경에는 보통 없어 기본값은 꺼짐입니다',
  'pages.cicd.supplyChain.signed': '서명됨',
  'pages.cicd.supplyChain.signed.tooltip': '서명 공개 키 지문 {fingerprint}…',
  'pages.cicd.supplyChain.sbom.tooltip': 'SBOM: 구성 요소 {n}개',
  'pages.cicd.supplyChain.provenance': '출처 증명',
  'pages.cicd.supplyChain.provenance.title': '출처 증명 · {name}',
  'pages.cicd.supplyChain.statement.download': '출처 명세 다운로드',
  'pages.cicd.supplyChain.statement.hint':
    '다운로드하는 출처 명세(in-toto / SLSA Provenance v1)는 등록된 사실로 생성한 복사본이며 서명이 없습니다. 서명된 attestation은 builtin/sign이 이미지 레지스트리에 첨부하므로 위 명령으로 검증하세요.',
  'pages.cicd.supplyChain.statement.none':
    '일반 아티팩트 버전에는 출처 명세가 없습니다.',
  'pages.cicd.supplyChain.featureDisabled':
    "공급망 기능이 꺼져 있습니다. 관리자에게 '개요 → 기능 플래그'에서 켜달라고 요청하세요",
  'pages.cicd.supplyChain.section.version': '버전',
  'pages.cicd.supplyChain.section.build': '빌드',
  'pages.cicd.supplyChain.section.source': '소스 코드',
  'pages.cicd.supplyChain.section.signature': '서명',
  'pages.cicd.supplyChain.section.deployments': '배포 기록',
  'pages.cicd.supplyChain.section.verify': '검증 명령',
  'pages.cicd.supplyChain.digest': '다이제스트',
  'pages.cicd.supplyChain.build.run': '실행',
  'pages.cicd.supplyChain.build.runner': '러너',
  'pages.cicd.supplyChain.build.purged': '실행 기록이 삭제되었습니다',
  'pages.cicd.supplyChain.source.repo': '리포지토리 주소',
  'pages.cicd.supplyChain.source.protected': '보호된 참조',
  'pages.cicd.supplyChain.source.unprotected': '보호되지 않은 참조',
  'pages.cicd.supplyChain.sbom.format': '형식',
  'pages.cicd.supplyChain.sbom.components': '구성 요소 수',
  'pages.cicd.supplyChain.sbom.artifact': '아티팩트',
  'pages.cicd.supplyChain.sbom.expire': '{time} 만료',
  'pages.cicd.supplyChain.sbom.expired': '아티팩트가 정리되었습니다',
  'pages.cicd.supplyChain.sbom.viewRun': '실행 페이지에서 보기',
  'pages.cicd.supplyChain.sbom.attested': '이미지에 첨부됨',
  'pages.cicd.supplyChain.sbom.hint':
    '본문은 실행 아티팩트(sbom.cdx.json)이며 파이프라인에서 builtin/download-artifact로 가져올 수 있습니다. 이미지에 첨부된 후에는 이미지 레지스트리에서 가져올 수 있습니다',
  'pages.cicd.supplyChain.sbom.none':
    'SBOM 미생성(파이프라인에 builtin/sbom@1 추가)',
  'pages.cicd.supplyChain.sign.digest': '서명된 다이제스트',
  'pages.cicd.supplyChain.sign.match': '버전 다이제스트와 일치',
  'pages.cicd.supplyChain.sign.mismatch': '버전 다이제스트와 일치하지 않음',
  'pages.cicd.supplyChain.sign.fingerprint': '공개 키 지문',
  'pages.cicd.supplyChain.sign.credential': '서명 자격 증명',
  'pages.cicd.supplyChain.sign.signedAt': '서명 시각',
  'pages.cicd.supplyChain.sign.provenance': '출처 증명이 이미지에 첨부됨',
  'pages.cicd.supplyChain.sign.none':
    '미서명(파이프라인에 builtin/sign@1 추가)',
  'pages.cicd.supplyChain.deploy.current': '현재 실행',
  'pages.cicd.supplyChain.deploy.ticket': '승인 티켓',
  'pages.cicd.supplyChain.deploy.time': '시각',
  'pages.cicd.supplyChain.verify.signature':
    '이미지 서명 검증(공개 키 파일 cosign.pub은 직접 준비)',
  'pages.cicd.supplyChain.verify.attestation':
    '출처 증명 attestation을 검증하고 가져오기',
  'pages.cicd.supplyChain.policy.envClasses.tooltip':
    '이 환경 분류로의 릴리스(롤백 포함) 시 검사합니다. 비워 두면 전체 분류',
  'pages.cicd.supplyChain.policy.envClasses.all': '모든 환경 분류',
  'pages.cicd.supplyChain.policy.require_signature.help':
    '이미지 버전은 builtin/sign으로 서명되어 있어야 하고 서명의 다이제스트가 버전 다이제스트와 일치해야 합니다. 호스트 아티팩트 버전은 대상이 아닙니다.',
  'pages.cicd.supplyChain.policy.require_sbom.help':
    '이미지 버전은 builtin/sbom으로 SBOM이 생성되어 있어야 합니다. 호스트 아티팩트 버전은 대상이 아닙니다.',
  'pages.cicd.supplyChain.policy.keyFingerprints': '허용하는 공개 키 지문',
  'pages.cicd.supplyChain.policy.keyFingerprints.tooltip':
    '선택입니다. 비어 있지 않으면 서명 공개 키의 지문이 포함되어야 합니다(공개 키 DER의 sha256, 64자 16진수, 최대 20개). 키를 교체할 때는 먼저 새 지문을 추가하세요',
  'pages.cicd.supplyChain.policy.keyFingerprints.invalid':
    '각 지문은 64자 16진수여야 하며 최대 20개입니다',
  'pages.cicd.mrCommand.tab': '댓글 명령',
  'pages.cicd.mrCommand.result.accepted': '접수됨',
  'pages.cicd.mrCommand.result.rejected': '거부됨',
  'pages.cicd.mrCommand.result.ignored': '무시됨',
  'pages.cicd.mrCommand.column.command': '명령',
  'pages.cicd.mrCommand.column.author': '댓글 작성자',
  'pages.cicd.mrCommand.column.message': '설명',
  'pages.cicd.mrCommand.column.links': '실행 / 릴리스',
  'pages.cicd.mrCommand.unbound': '플랫폼 계정 미바인딩',
  'pages.cicd.mrCommand.arg.env': '환경',
  'pages.cicd.mrCommand.arg.app': '애플리케이션',
  'pages.cicd.mrCommand.help.title':
    '머지 리퀘스트에 댓글을 남기고 명령은 첫 줄에 씁니다(대소문자 구분 없음)',
  'pages.cicd.mrCommand.help.retest':
    '각 파이프라인의 최근 실행을 대상으로 합니다: 실패가 있으면 실패한 작업만 재실행하고 모두 성공이면 전체를 재실행합니다',
  'pages.cicd.mrCommand.help.cancel':
    '이 머지 리퀘스트의 진행 중인 실행을 모두 취소합니다',
  'pages.cicd.mrCommand.help.deploy':
    '현재 HEAD 커밋의 최근 성공 실행이 만든 버전을 환경에 릴리스합니다. 리포지토리에 여러 애플리케이션이 바인딩되어 있으면 애플리케이션 이름을 써야 합니다',
  'pages.cicd.mrCommand.help.help': '명령 설명을 답장합니다',
  'pages.cicd.mrCommand.rule.bind':
    "'개인 설정 → 계정 바인딩'의 '코드 플랫폼 계정'에서 코드 소스 로그인 이름을 바인딩한 계정만 인정됩니다. 코드 소스에 인가 확인이 설정되어 있으면 코드 플랫폼 로그인 인가로 검증된 바인딩이어야 합니다. 이메일 / 사용자 이름으로 자동 매칭된 매핑은 알림에만 쓰이며 명령을 실행할 수 없습니다.",
  'pages.cicd.mrCommand.rule.deploy':
    '/deploy는 개발 / 테스트 계열 환경만 허용되며 정상 릴리스 흐름을 따릅니다(권한, 정책, 승인, 환경 잠금이 모두 적용됩니다).',
  'pages.cicd.mrCommand.rule.fork':
    '포크 리포지토리의 머지 리퀘스트는 /deploy할 수 없으며 /retest는 현재 HEAD 커밋에서 승인된 이력이 있는 실행만 재실행합니다.',
  'pages.cicd.mrCommand.rule.webhook':
    "이전에 생성했거나 수동 구성한 webhook에는 댓글 이벤트가 선택되어 있지 않을 수 있습니다: 코드 플랫폼 리포지토리의 webhook 설정에서 직접 선택하세요(GitLab 'Comments', GitHub 'Issue comments', Gitea 'Issue Comment'와 'Pull Request Comment', Gitee '评论'). 플랫폼이 자동으로 추가하지는 않습니다.",
  'pages.cicd.runner.empty.new': '아직 등록된 실행 노드가 없습니다',
  'pages.cicd.app.empty.new': '아직 등록된 애플리케이션이 없습니다',
};
