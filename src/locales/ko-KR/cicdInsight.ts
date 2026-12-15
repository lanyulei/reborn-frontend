/** CI/CD P2: 개요 지표 / 프로브 / 기능 플래그 / 드리프트 / AI / 아티팩트 / 변경 표시 */
export default {
  // P2:cicdInsight keys
  'permission.cicd.overview.features': '기능 플래그',
  'permission.cicd.pipeline.generate': 'AI 파이프라인 생성',
  'permission.cicd.run.explain': 'AI 실패 분석',
  'permission.cicd.run.debug': '디버그 터미널',

  'pages.cicd.error.featureDisabled': '이 기능은 관리자가 껐습니다',
  'pages.cicd.error.aiUnavailable': 'AI 어시스턴트를 현재 사용할 수 없습니다',
  'pages.cicd.error.debugUnavailable':
    '디버그 터미널을 현재 사용할 수 없습니다: 작업이 실패하지 않았거나, 워크스페이스가 만료되었거나, 러너가 오프라인입니다',

  // 개요: 새 지표
  'pages.cicd.overview.queueWait': '큐 대기(1시간)',
  'pages.cicd.overview.queueWait.tooltip':
    '최근 1시간에 시작한 작업의 큐 진입부터 시작까지 평균 대기 시간',
  'pages.cicd.overview.queueWait.p95': 'P95 {text}',
  'pages.cicd.overview.infraRate24h': '24시간 플랫폼 실패율',
  'pages.cicd.overview.infraRate24h.tooltip':
    '최근 24시간에 종료한 작업 중 인프라 계열 실패 비율. 작업 기준이며 실행 수가 아닙니다',
  'pages.cicd.overview.releaseRate7d': '7일 릴리스 성공률',
  'pages.cicd.overview.releaseRate7d.tooltip':
    '최근 7일간 종료한 릴리스 중 성공 비율',
  'pages.cicd.overview.capacityUsed': '용량 사용',
  'pages.cicd.overview.capacityUsed.tooltip':
    '실행 중인 작업 수 / 러너 전체 용량',
  'pages.cicd.overview.policyBlocks24h': '24시간 정책 차단',
  'pages.cicd.overview.policyBlocks24h.tooltip':
    '최근 24시간 동안 정책이 차단한 횟수',

  // 프로브
  'pages.cicd.probe.title': '플랫폼 프로브',
  'pages.cicd.probe.help':
    '애플리케이션에 바인딩된 아주 작은 파이프라인 한 개를 골라 일정 간격으로 담당자 신분으로 자동 실행하고, 사용자보다 먼저 플랫폼 문제를 발견합니다. 결과는 여기에 표시됩니다.',
  'pages.cicd.probe.enabled': '프로브 사용',
  'pages.cicd.probe.pipeline': '프로브 파이프라인',
  'pages.cicd.probe.pipeline.placeholder':
    '파이프라인 검색(사용 중, 애플리케이션 바인딩됨, 릴리스 파이프라인 아님)',
  'pages.cicd.probe.interval': '실행 간격(분)',
  'pages.cicd.probe.lastRun': '최근 실행',
  'pages.cicd.probe.noRun': '아직 실행 안 함',
  'pages.cicd.probe.successRate24h': '24시간 성공률',
  'pages.cicd.probe.saved': '프로브 설정을 저장했습니다',
  'pages.cicd.probe.featureOff':
    '프로브 기능이 꺼져 있어 설정이 적용되지 않습니다',

  // 기능 플래그
  'pages.cicd.features.title': '기능 플래그',
  'pages.cicd.features.help':
    '끈 기능은 진입점을 숨기고 관련 작업을 거부하며 기존 데이터는 보존됩니다. 다시 켜면 복구됩니다.',
  'pages.cicd.features.key.kubernetes_executor': 'Kubernetes 실행기',
  'pages.cicd.features.key.policy': '정책 거버넌스',
  'pages.cicd.features.key.debug_terminal': '디버그 터미널',
  'pages.cicd.features.key.form_manifest': '폼 생성 매니페스트',
  'pages.cicd.features.key.release_train': '릴리스 트레인',
  'pages.cicd.features.key.ai': 'AI 어시스턴트',
  'pages.cicd.features.key.probe': '플랫폼 프로브',
  'pages.cicd.features.confirm.title': "'{name}'을(를) 끌까요?",
  'pages.cicd.features.confirm.description':
    '끄면 관련 진입점이 숨겨지고 해당 기능을 사용하는 작업이 거부됩니다.',
  'pages.cicd.features.saved': '기능 플래그를 업데이트했습니다',
  'pages.cicd.features.noPermission': "'기능 플래그' 권한이 필요합니다",

  // 파이프라인 템플릿 참조 / 업그레이드
  'pages.cicd.pipeline.template': '템플릿',
  'pages.cicd.pipeline.template.upgrade.available':
    '템플릿 {ref}에 새 릴리스 버전이 있어 최신으로 업그레이드할 수 있습니다.',
  'pages.cicd.pipeline.template.upgrade.action': '템플릿 업그레이드',
  'pages.cicd.pipeline.template.upgrade.confirm.title':
    '템플릿 최신 버전으로 업그레이드할까요?',
  'pages.cicd.pipeline.template.upgrade.confirm.description':
    "저장된 템플릿 파라미터로 다시 렌더링해 현재 정의를 덮어씁니다. 이전 정의는 '버전 이력'에서 확인하고 복원할 수 있습니다.",
  'pages.cicd.pipeline.template.upgraded':
    '템플릿 최신 버전으로 업그레이드했습니다',
  'pages.cicd.template.canary': '카나리아',

  // AI: 파이프라인 생성
  'pages.cicd.assist.generate': '어시스턴트에게 생성 요청',
  'pages.cicd.assist.generate.title': '어시스턴트에게 파이프라인 생성 요청',
  'pages.cicd.assist.generate.hint':
    '원하는 파이프라인을 설명합니다(무엇을 하는지, 어떻게 테스트하는지, 어떻게 빌드하는지, 어디에 배포하는지). 어시스턴트가 YAML을 생성하고 컴파일 검증을 통과하면 사용자가 채택을 확인합니다. 자격 증명과 변수 값은 전송되지 않습니다.',
  'pages.cicd.assist.generate.description': '요구 사항 설명',
  'pages.cicd.assist.generate.description.placeholder':
    '예: Go 서비스. 먼저 단위 테스트를 실행한 뒤 이미지를 빌드해 레지스트리로 푸시하고, 성공하면 dev 환경에 배포',
  'pages.cicd.assist.generate.language': '주 언어',
  'pages.cicd.assist.generate.deployEnv': '배포 환경',
  'pages.cicd.assist.generate.run': '생성',
  'pages.cicd.assist.generate.regenerate': '다시 생성',
  'pages.cicd.assist.generate.apply': '채택',
  'pages.cicd.assist.generate.notes': '어시스턴트 설명',
  'pages.cicd.assist.generate.lintOk': '컴파일 검증을 통과했습니다',
  'pages.cicd.assist.generate.lintIssues':
    '컴파일 검증을 통과하지 못했습니다(문제 {n}개). 채택 후 수정하세요',
  'pages.cicd.assist.generate.applied': '정의에 반영했습니다',
  'pages.cicd.assist.generate.drawerHint':
    '어시스턴트가 생성한 정의로 파이프라인을 생성합니다',
  'pages.cicd.assist.generate.projectRequired': '먼저 프로젝트를 선택하세요',

  // AI: 실패 분석
  'pages.cicd.assist.explain': '어시스턴트에게 분석 요청',
  'pages.cicd.assist.explain.title': '실패 분석 #{number}',
  'pages.cicd.assist.explain.loading':
    '실패한 작업의 스텝과 로그 끝부분을 읽고 있습니다…',
  'pages.cicd.assist.explain.conclusion': '결론',
  'pages.cicd.assist.explain.causes': '가능한 원인',
  'pages.cicd.assist.explain.fixes': '수정 제안',
  'pages.cicd.assist.explain.links': '관련 링크',
  'pages.cicd.assist.explain.retry': '다시 분석',
  'pages.cicd.assist.category.user': '코드 / 테스트',
  'pages.cicd.assist.category.config': '정의 / 설정',
  'pages.cicd.assist.category.policy': '정책 차단',
  'pages.cicd.assist.category.infra': '플랫폼 문제',
  'pages.cicd.assist.category.waiting': '대기 중',

  // 드리프트
  'pages.cicd.drift.tag': '드리프트',
  'pages.cicd.drift.expected': '기대 이미지',
  'pages.cicd.drift.actual': '실제 이미지',
  'pages.cicd.drift.checkedAt': '점검 시각',
  'pages.cicd.drift.unknown': '가져올 수 없습니다',
  'pages.cicd.drift.check': '드리프트 점검',
  'pages.cicd.drift.check.tooltip':
    '각 환경에 현재 릴리스된 이미지와 클러스터에서 실제로 실행 중인 이미지를 비교합니다(백그라운드에서도 10분마다 자동 스캔)',
  'pages.cicd.drift.checked':
    '환경 {n}개를 점검했고 {drifted}개에 드리프트가 있습니다',

  // 실행 아티팩트
  'pages.cicd.run.artifacts': '아티팩트',
  'pages.cicd.run.artifacts.hint':
    'upload-artifact 스텝에서 생성됩니다. 아카이브는 엔진이 관리하며 만료 시 자동으로 정리되고, 여기에는 메타데이터만 표시됩니다.',
  'pages.cicd.run.artifact.name': '이름',
  'pages.cicd.run.artifact.job': '작업',
  'pages.cicd.run.artifact.size': '크기',
  'pages.cicd.run.artifact.entries': '항목 수',
  'pages.cicd.run.artifact.expire': '만료 시각',

  // 모니터링: 변경 표시
  'pages.monitor.alert.changeMark.release': '릴리스',
  'pages.monitor.alert.changeMark.rollback': '롤백',
  'pages.monitor.alert.changeMark.view': '보기',

  // P3 파이프라인 측: 매트릭스 작업 / 공급망 / 댓글 명령 / DORA
  'pages.cicd.features.key.matrix': '매트릭스 작업',
  'pages.cicd.features.desc.matrix':
    '끄면 매트릭스 작업(strategy.matrix)을 포함한 파이프라인은 실행 생성 시 거부됩니다',
  'pages.cicd.features.key.supply_chain': '공급망',
  'pages.cicd.features.desc.supply_chain':
    'SBOM, 이미지 서명과 버전의 출처 증명',
  'pages.cicd.features.key.progressive_delivery': '카나리아 / 블루-그린 배포',
  'pages.cicd.features.desc.progressive_delivery':
    'Argo Rollouts 기반 카나리아와 블루-그린 배포',
  'pages.cicd.features.key.gitops': 'GitOps 배포',
  'pages.cicd.features.desc.gitops':
    '새 이미지를 설정 리포지토리에 커밋하면 Argo CD / Flux가 동기화합니다',
  'pages.cicd.features.key.auto_rollback': '자동 롤백',
  'pages.cicd.features.desc.auto_rollback':
    '릴리스 실패 또는 관찰 창 안에 새 알림이 생기면 자동으로 롤백합니다',
  'pages.cicd.features.key.mr_command': '댓글 명령',
  'pages.cicd.features.desc.mr_command':
    '머지 리퀘스트에 /retest, /cancel, /deploy 댓글 작성',
  'pages.cicd.features.key.dora': 'DORA 지표',
  'pages.cicd.features.desc.dora':
    '배포 빈도, 변경 리드 타임, 변경 실패율, 서비스 복구 시간',
  'pages.cicd.dora.tab.runs': '실행 통계',
  'pages.cicd.dora.tab.dora': 'DORA 지표',
  'pages.cicd.dora.allApps': '모든 애플리케이션',
  'pages.cicd.dora.featureDisabled':
    "DORA 지표 기능이 꺼져 있습니다. 관리자에게 '개요 → 기능 플래그'에서 켜달라고 요청하세요",
  'pages.cicd.dora.tier.elite': '엘리트',
  'pages.cicd.dora.tier.high': '높음',
  'pages.cicd.dora.tier.medium': '중간',
  'pages.cicd.dora.tier.low': '낮음',
  'pages.cicd.dora.tier.none': '데이터 부족',
  'pages.cicd.dora.previous': '이전 기간 {value}',
  'pages.cicd.dora.previous.none': '이전 기간 데이터 없음',
  'pages.cicd.dora.better': '개선',
  'pages.cicd.dora.worse': '악화',
  'pages.cicd.dora.frequency': '배포 빈도',
  'pages.cicd.dora.frequency.tooltip':
    '성공한 배포 릴리스 수 ÷ 일수(롤백과 구성만 변경한 릴리스 제외)',
  'pages.cicd.dora.perDay': '일 {n}회',
  'pages.cicd.dora.deployments': '총 {n}회 배포',
  'pages.cicd.dora.leadTime': '변경 리드 타임',
  'pages.cicd.dora.leadTime.tooltip': '커밋 → 릴리스 성공까지의 중앙값(P50)',
  'pages.cicd.dora.failureRate': '변경 실패율',
  'pages.cicd.dora.failureRate.tooltip':
    '(실패 + 성공 후 24시간 내 롤백) ÷ (성공 + 실패)',
  'pages.cicd.dora.failureCounts': '실패 {failed} · 롤백 {rolledBack}',
  'pages.cicd.dora.restore': '서비스 복구 시간',
  'pages.cicd.dora.restore.tooltip':
    '실패 / 롤백된 배포 종료 → 같은 애플리케이션 같은 환경에서 다음 릴리스 성공 종료까지의 중앙값(P50)',
  'pages.cicd.dora.note.approx':
    '{n}건의 릴리스에 커밋 시각이 없어 버전 생성 시각으로 근사합니다.',
  'pages.cicd.dora.note.unrestored':
    '{n}건의 실패는 이후 성공 릴리스가 아직 없어 복구 시간에 포함하지 않았습니다.',
  'pages.cicd.dora.trend.deployments': '배포와 실패',
  'pages.cicd.dora.trend.leadTime': '변경 리드 타임(P50)',
  'pages.cicd.dora.bucket.day': '일별',
  'pages.cicd.dora.bucket.week': '주별',
  'pages.cicd.dora.series.deployments': '배포',
  'pages.cicd.dora.series.failures': '실패 / 롤백',
  'pages.cicd.dora.byApp': '애플리케이션 순위(배포 수 상위 20)',
};
