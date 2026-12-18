/** CMDB: 메뉴 / 요소 권한 / 리소스 모델 / 리소스 / 관계 / 이력 */
export default {
  'menu.cmdb': '리소스 관리',
  'menu.cmdb.search': '통합 검색',
  'menu.cmdb.ci': '리소스 인스턴스',
  'menu.cmdb.ci-detail': '리소스 상세',
  'menu.cmdb.model': '모델 관리',
  'permission.cmdb.model.create': '모델 생성',
  'permission.cmdb.model.edit': '모델 편집',
  'permission.cmdb.model.delete': '모델 삭제',
  'permission.cmdb.model.field': '필드 관리',
  'permission.cmdb.model.relation_type': '관계 유형 관리',
  'permission.cmdb.ci.create': '리소스 생성',
  'permission.cmdb.ci.edit': '리소스 편집',
  'permission.cmdb.ci.transition': '리소스 상태 변경',
  'permission.cmdb.ci.delete': '리소스 삭제',
  'permission.cmdb.ci.purge': '리소스 완전 삭제',
  'permission.cmdb.ci.link': '리소스 관계 관리',

  'enum.cmdb.category.compute': '컴퓨팅',
  'enum.cmdb.category.network': '네트워크',
  'enum.cmdb.category.storage': '스토리지',
  'enum.cmdb.category.cloud': '클라우드 리소스',
  'enum.cmdb.category.component': '부품',
  'enum.cmdb.category.other': '기타',
  'enum.cmdb.modelStatus.1': '활성화',
  'enum.cmdb.modelStatus.2': '비활성화',
  'enum.cmdb.fieldOwner.manual': '수동 관리',
  'enum.cmdb.fieldOwner.sync': '동기화(읽기 전용)',
  'enum.cmdb.fieldOwner.both': '동기화(덮어쓰기 가능)',
  'enum.cmdb.fieldType.multi_enum': '다중 선택',
  'enum.cmdb.cardinality.one_to_one': '일대일',
  'enum.cmdb.cardinality.one_to_many': '일대다',
  'enum.cmdb.cardinality.many_to_many': '다대다',
  'enum.cmdb.onDelete.restrict': '퇴역 금지',
  'enum.cmdb.onDelete.cascade_retire': '연쇄 퇴역',
  'enum.cmdb.ciStatus.planning': '계획 중',
  'enum.cmdb.ciStatus.active': '사용 중',
  'enum.cmdb.ciStatus.maintenance': '유지보수 중',
  'enum.cmdb.ciStatus.retired': '퇴역됨',
  'enum.cmdb.action.create': '생성',
  'enum.cmdb.action.update': '수정',
  'enum.cmdb.action.transition': '상태 변경',
  'enum.cmdb.action.delete': '삭제',
  'enum.cmdb.action.restore': '복원',
  'enum.cmdb.action.purge': '완전 삭제',
  'enum.cmdb.action.link': '관계 설정',
  'enum.cmdb.action.unlink': '관계 해제',
  'enum.cmdb.schemaTarget.group': '그룹',
  'enum.cmdb.schemaTarget.model': '모델',
  'enum.cmdb.schemaTarget.field': '필드',
  'enum.cmdb.schemaTarget.relation_type': '관계 유형',
  'enum.cmdb.schemaTarget.unique_rule': '고유 규칙',

  'pages.cmdb.model.tab.models': '모델',
  'pages.cmdb.model.tab.relationTypes': '관계 유형',
  'pages.cmdb.model.create.title': '모델 생성',
  'pages.cmdb.model.edit.title': '모델 편집: {name}',
  'pages.cmdb.model.search.placeholder': '모델 코드 / 이름',
  'pages.cmdb.model.column.code': '모델 코드',
  'pages.cmdb.model.column.name': '모델 이름',
  'pages.cmdb.model.column.category': '분류',
  'pages.cmdb.model.column.ciCount': '리소스 수',
  'pages.cmdb.model.column.description': '설명',
  'pages.cmdb.model.column.icon': '아이콘',
  'pages.cmdb.model.form.code.placeholder':
    '첫 글자는 소문자 영문자, 영숫자와 밑줄, 2-64자',
  'pages.cmdb.model.form.code.pattern':
    '소문자 영문자로 시작하고 소문자 영문자, 숫자, 밑줄만 사용 가능, 2-64자',
  'pages.cmdb.model.form.icon.placeholder': 'antd 아이콘 이름(예: hdd, cloud)',
  'pages.cmdb.model.tag.builtin': '기본 제공',
  'pages.cmdb.model.tag.custom': '사용자 정의',
  'pages.cmdb.model.action.fields': '필드',
  'pages.cmdb.model.action.disable': '비활성화',
  'pages.cmdb.model.action.enable': '활성화',
  'pages.cmdb.model.delete.title': '모델 삭제',
  'pages.cmdb.model.disableConfirm.title': '모델 비활성화',
  'pages.cmdb.model.disableConfirm.description':
    '비활성화하면 이 유형의 리소스 인스턴스를 새로 만들 수 없습니다. 비활성화하시겠습니까?',
  'pages.cmdb.model.delete.description':
    '리소스가 남아 있거나 관계 유형에서 참조 중인 유형은 삭제할 수 없습니다. 삭제하시겠습니까?',

  'pages.cmdb.field.drawer.title': '필드 설계: {name}',
  'pages.cmdb.field.create.title': '필드 추가',
  'pages.cmdb.field.edit.title': '필드 편집: {name}',
  'pages.cmdb.field.column.unique': '고유',
  'pages.cmdb.field.column.owner': '소속',
  'pages.cmdb.field.column.listVisible': '목록 표시',
  'pages.cmdb.field.column.sort': '정렬',
  'pages.cmdb.field.column.rule': '규칙',
  'pages.cmdb.field.form.code.pattern':
    '소문자 영문자로 시작하고 소문자 영문자, 숫자, 밑줄만 사용 가능, 1-64자',
  'pages.cmdb.field.form.group': '필드 그룹',
  'pages.cmdb.field.form.multiple': '다중 선택 허용',
  'pages.cmdb.field.form.multiple.tooltip':
    '켜면 여러 옵션을 동시에 선택할 수 있으며 다중 선택 유형으로 저장됩니다. 생성 후에는 변경할 수 없습니다',
  'pages.cmdb.field.form.defaultValue': '기본값',
  'pages.cmdb.field.form.defaultValue.tooltip':
    '새 리소스를 만들 때 이 필드를 입력하지 않으면 이 값을 사용합니다. 생성 시에만 적용되며 기존 리소스는 변경되지 않습니다',
  'pages.cmdb.field.form.defaultValue.notInOptions':
    '기본값은 옵션에 있는 실제 값이어야 합니다',
  'pages.cmdb.field.tag.deprecated': '지원 중단',
  'pages.cmdb.field.deprecate.title': '필드 지원 중단',
  'pages.cmdb.field.deprecate.description':
    '지원 중단하면 표시와 검증을 하지 않으며 기존 데이터는 유지됩니다. 지원 중단하시겠습니까?',
  'pages.cmdb.field.deprecate.action': '지원 중단',

  'pages.cmdb.relationType.create.title': '관계 유형 생성',
  'pages.cmdb.relationType.edit.title': '관계 유형 편집: {name}',
  'pages.cmdb.relationType.column.code': '관계 코드',
  'pages.cmdb.relationType.column.name': '관계 이름',
  'pages.cmdb.relationType.column.forwardName': '정방향 이름',
  'pages.cmdb.relationType.column.backwardName': '역방향 이름',
  'pages.cmdb.relationType.column.srcModel': '소스 유형',
  'pages.cmdb.relationType.column.dstModel': '대상 유형',
  'pages.cmdb.relationType.column.cardinality': '카디널리티',
  'pages.cmdb.relationType.column.onDelete': '퇴역 정책',
  'pages.cmdb.relationType.column.relationCount': '관계 수',
  'pages.cmdb.relationType.form.forwardName.tooltip':
    "소스 리소스 상세 페이지에 표시되는 패널 이름. 예: '설치된 부품'",
  'pages.cmdb.relationType.form.backwardName.tooltip':
    "대상 리소스 상세 페이지에 표시되는 패널 이름. 예: '설치 위치'",
  'pages.cmdb.relationType.form.anyModel': '모든 유형',
  'pages.cmdb.relationType.form.cardinality.tooltip':
    '일대다: 하나의 소스가 여러 대상과 관계를 맺을 수 있고 각 대상은 하나의 소스에만 속합니다',
  'pages.cmdb.relationType.delete.title': '관계 유형 삭제',
  'pages.cmdb.relationType.delete.description':
    '관계 인스턴스가 남아 있는 유형은 삭제할 수 없습니다. 삭제하시겠습니까?',

  'pages.cmdb.ci.models.title': '모델',
  'pages.cmdb.ci.models.empty': '먼저 모델 관리에서 모델을 생성해 주세요',
  'pages.cmdb.ci.create.title': '{model} 생성',
  'pages.cmdb.ci.preview.title': '폼 미리보기 · {model}',
  'pages.cmdb.ci.preview.validate': '폼 검증',
  'pages.cmdb.ci.preview.close': '닫기',
  'pages.cmdb.ci.preview.passed':
    '검증을 통과했습니다. 미리보기에서는 데이터를 저장하지 않습니다',
  'pages.cmdb.ci.preview.hint':
    '{model} 생성 폼입니다. 입력해 보고 검증할 수 있습니다. 데이터는 저장되지 않으며 담당자와 참조 필드에는 후보가 없습니다.',
  'pages.cmdb.ci.edit.title': '리소스 편집: {name}',
  'pages.cmdb.ci.search.placeholder': '이름 / 외부 식별자',
  'pages.cmdb.ci.column.name': '이름',
  'pages.cmdb.ci.column.model': '유형',
  'pages.cmdb.ci.column.env': '환경',
  'pages.cmdb.ci.column.owner': '담당자',
  'pages.cmdb.ci.column.tags': '태그',
  'pages.cmdb.ci.column.source': '소스',
  'pages.cmdb.ci.column.externalId': '외부 식별자',
  'pages.cmdb.ci.column.version': '버전',
  'pages.cmdb.ci.form.tags.placeholder': '입력 후 Enter로 태그 추가',
  'pages.cmdb.ci.form.attrs': '속성',
  'pages.cmdb.ci.form.ref.placeholder': '이름을 입력해 검색',
  'pages.cmdb.ci.delete.title': '리소스 삭제',
  'pages.cmdb.ci.delete.description':
    '관계가 남아 있는 리소스는 삭제할 수 없으므로 먼저 관계를 해제해 주세요. 삭제된 리소스는 휴지통으로 이동합니다. 삭제하시겠습니까?',
  'pages.cmdb.ci.stale': '오래됨',
  'pages.cmdb.ci.conflict':
    '이 리소스는 다른 사람이 수정했습니다. 새로 고친 후 다시 시도해 주세요',

  'pages.cmdb.detail.tab.relations': '관계',
  'pages.cmdb.detail.tab.history': '변경 이력',
  'pages.cmdb.detail.section.basic': '기본 정보',
  'pages.cmdb.detail.section.attrs': '속성',
  'pages.cmdb.detail.transition': '상태 변경',
  'pages.cmdb.detail.transition.confirm':
    "상태를 '{status}'(으)로 변경하시겠습니까? 퇴역 시 관계 정책에 따라 연쇄 처리됩니다.",
  'pages.cmdb.detail.relation.link': '기존 리소스 관계 설정',
  'pages.cmdb.detail.relation.createAndLink': '생성 후 관계 설정',
  'pages.cmdb.detail.relation.unlink': '해제',
  'pages.cmdb.detail.relation.unlink.title': "'{name}'과(와)의 관계 해제",
  'pages.cmdb.detail.relation.unlink.confirm':
    '관계만 해제하며 리소스는 삭제하지 않습니다. 해제하시겠습니까?',
  'pages.cmdb.detail.relation.move': '이동',
  'pages.cmdb.detail.relation.move.title': '관계 이동: {name}',
  'pages.cmdb.detail.relation.move.target': '이동 대상',
  'pages.cmdb.detail.relation.link.title': '기존 리소스 관계 설정: {panel}',
  'pages.cmdb.detail.relation.link.model': '모델',
  'pages.cmdb.detail.relation.link.targets': '대상 리소스',
  'pages.cmdb.detail.relation.link.targets.placeholder':
    '이름을 입력해 검색, 여러 개 선택 가능',
  'pages.cmdb.detail.relation.linked': '{count}개 관계 설정됨',
  'pages.cmdb.detail.relation.empty': '관계된 리소스가 없습니다',
  'pages.cmdb.detail.relation.targetModel': '상대 유형',
  'pages.cmdb.detail.history.column.action': '동작',
  'pages.cmdb.detail.history.column.operator': '실행자',
  'pages.cmdb.detail.history.column.source': '소스',
  'pages.cmdb.detail.history.column.diff': '변경 내용',
  'pages.cmdb.detail.history.column.time': '시각',
  'pages.cmdb.detail.notFound': '리소스가 존재하지 않거나 삭제되었습니다',
  'pages.cmdb.detail.loadFailed': '로드에 실패했습니다. 다시 시도해 주세요',
  'pages.cmdb.detail.retry': '재시도',

  'permission.cmdb.ci.import': '리소스 가져오기',
  'permission.cmdb.ci.export': '리소스 내보내기',
  'pages.cmdb.import.title': '{model} 가져오기',
  'pages.cmdb.import.action': '가져오기',
  'pages.cmdb.export.action': '내보내기',
  'pages.cmdb.import.upload': 'CSV / JSON 파일 선택',
  'pages.cmdb.import.hint':
    'CSV 첫 행은 헤더입니다(name 필수. 관계 열은 rel:<관계 유형>:<방향>[:<상대 유형>]이고 셀에는 상대 이름을 세미콜론으로 구분해 여러 개 지정. 이름 자체에 세미콜론이 있으면 rel1: 열을 사용하고 한 셀에 이름 하나). 또는 내보내기 형식의 JSON 파일. 먼저 시험 실행으로 미리 본 후 가져오기를 확정해 주세요.',
  'pages.cmdb.import.parseError': '{row}행 분석 실패: {message}',
  'pages.cmdb.import.empty': '파일에 데이터 행이 없습니다',
  'pages.cmdb.import.preview':
    '시험 실행 결과: 생성 {created}, 수정 {updated}, 변경 없음 {skipped}, 오류 {failed}',
  'pages.cmdb.import.result':
    '가져오기 완료: 생성 {created}, 수정 {updated}, 변경 없음 {skipped}, 실패 {failed}',
  'pages.cmdb.import.relationFailed':
    '; 이 중 {n}행은 리소스가 기록되었지만 관계가 생성되지 않았습니다',
  'pages.cmdb.import.confirm': '가져오기 확정',
  'pages.cmdb.import.column.row': '행',
  'pages.cmdb.import.column.name': '이름',
  'pages.cmdb.import.column.action': '동작',
  'pages.cmdb.import.column.message': '설명',
  'enum.cmdb.importAction.create': '생성',
  'enum.cmdb.importAction.update': '수정',
  'enum.cmdb.importAction.skip': '변경 없음',
  'enum.cmdb.importAction.error': '오류',

  'permission.cmdb.model.view': '상세 레이아웃 설정',
  'permission.cmdb.model.scope': '데이터 범위 설정',
  'permission.cmdb.model.export': '모델 정의 내보내기',
  'permission.cmdb.model.import': '모델 정의 가져오기',
  'pages.cmdb.model.action.view': '레이아웃',
  'pages.cmdb.model.tab.scopes': '데이터 범위',
  'pages.cmdb.model.tab.envs': '환경',
  'pages.cmdb.env.create.title': '환경 추가',
  'pages.cmdb.env.edit.title': '환경 편집: {code}',
  'pages.cmdb.env.column.code': '환경 코드',
  'pages.cmdb.env.column.name': '이름',
  'pages.cmdb.env.column.sort': '순서',
  'pages.cmdb.env.column.usage': '사용 현황',
  'pages.cmdb.env.usage':
    '리소스 {cis} · 수집 소스 {sources} · 컨테이너 클러스터 {clusters}',
  'pages.cmdb.env.form.code.hint':
    "리소스, 수집 소스, 컨테이너 클러스터의 '환경' 필드 값입니다. 그대로 일치하며 대소문자를 구분하고 생성 후에는 수정할 수 없습니다",
  'pages.cmdb.env.form.code.pattern': '공백 문자를 포함할 수 없습니다',
  'pages.cmdb.env.form.sort.hint':
    '후보는 순서 오름차순으로 표시되며 기본값은 500입니다',
  'pages.cmdb.env.delete.confirm': '환경 {code}을(를) 삭제하시겠습니까?',
  'pages.cmdb.env.delete.inUse':
    '리소스, 수집 소스, 컨테이너 클러스터에서 아직 사용 중이므로 삭제할 수 없습니다',
  'pages.cmdb.env.notice.loose':
    "여기서 관리하는 환경은 리소스, 수집 소스, 컨테이너 클러스터의 '환경' 필드 후보로 제공되며, 현재는 자유 입력이 허용됩니다. 사전의 값에서만 선택하게 하려면 core 설정에서 cmdb.env_strict를 켜세요.",
  'pages.cmdb.env.notice.strict':
    '엄격 모드가 켜져 있습니다(cmdb.env_strict): 리소스와 수집 소스의 환경은 여기에 있는 활성 항목에서만 선택할 수 있으며 컨테이너 클러스터는 제한되지 않습니다.',
  'pages.cmdb.env.input.hint':
    "후보는 모델 관리의 '환경' 탭에서 오며 직접 입력할 수도 있습니다",
  'pages.cmdb.env.input.strict':
    '엄격 모드: 환경 사전의 활성 항목에서만 선택 가능',
  'pages.cmdb.env.input.placeholder': '환경 코드를 선택하거나 입력',
  'pages.cmdb.view.drawer.title': '상세 레이아웃: {name}',
  'pages.cmdb.view.default':
    '현재는 기본 레이아웃입니다(모든 필드가 한 그룹, 적용되는 각 관계가 하나의 패널).',
  'pages.cmdb.view.section.attrs': '속성 그룹',
  'pages.cmdb.view.section.relation': '관계 패널',
  'pages.cmdb.view.section.title': '제목',
  'pages.cmdb.view.section.fields': '필드',
  'pages.cmdb.view.section.relation.type': '관계(방향)',
  'pages.cmdb.view.section.columns': '표시 열',
  'pages.cmdb.view.section.columns.placeholder':
    '비워 두면 상대 유형의 목록 표시 필드를 사용합니다',
  'pages.cmdb.view.section.collapsed': '기본적으로 접힘',
  'pages.cmdb.view.add.attrs': '속성 그룹 추가',
  'pages.cmdb.view.add.relation': '관계 패널 추가',
  'pages.cmdb.view.attrs.hint':
    "리소스 상세의 '속성' 탭과 생성 / 편집 폼에 해당합니다",
  'pages.cmdb.view.relation.hint': "리소스 상세의 '관계' 탭에 해당합니다",
  'pages.cmdb.view.attrs.empty':
    '속성 그룹을 추가하지 않으면 모든 필드가 한 그룹으로 표시됩니다',
  'pages.cmdb.view.relation.empty':
    '관계 패널을 추가하지 않으면 리소스 상세에 관계가 표시되지 않습니다',
  'pages.cmdb.view.reset': '기본값으로 되돌리기',
  'pages.cmdb.view.empty': '최소한 하나의 블록은 남겨야 합니다',
  'pages.cmdb.scope.column.role': '역할',
  'pages.cmdb.scope.column.models': '표시 가능한 모델',
  'pages.cmdb.scope.column.envs': '표시 가능한 환경',
  'pages.cmdb.scope.unlimited': '제한 없음',
  'pages.cmdb.scope.unset': '미설정(표시 안 됨)',
  'pages.cmdb.scope.revoke': '범위 회수',
  'pages.cmdb.scope.revoke.confirm':
    '회수하면 이 역할만 가진 사용자는 리소스를 볼 수 없습니다. 계속하시겠습니까?',
  'pages.cmdb.scope.revoked': '회수됨',
  'pages.cmdb.scope.edit.title': '데이터 범위: {name}',
  'pages.cmdb.scope.form.models': '표시 가능한 모델',
  'pages.cmdb.scope.form.models.hint':
    "비워 두면 제한 없음(역할에 리소스를 전혀 보이지 않게 하려면 '범위 회수' 사용). 이 역할의 사용자는 선택한 유형의 리소스만 보고 조작할 수 있습니다",
  'pages.cmdb.scope.form.envs': '표시 가능한 환경',
  'pages.cmdb.scope.form.envs.hint':
    '비워 두면 제한 없음. 입력 후 Enter로 추가(예: prod, test)',
  'pages.cmdb.scope.notice':
    "데이터 범위는 API 권한 외의 두 번째 관문입니다. 리소스는 사용자의 활성화된 역할 중 하나의 '모델 × 환경' 범위 안에 있어야 보입니다. 범위가 설정되지 않은 역할은 표시 범위에 기여하지 않으며, 슈퍼 관리자는 항상 제한 없음입니다.",

  'menu.cmdb.sync': '리소스 동기화',
  'permission.cmdb.sync.create': '수집 소스 생성',
  'permission.cmdb.sync.edit': '수집 소스 편집',
  'permission.cmdb.sync.delete': '수집 소스 삭제',
  'permission.cmdb.sync.trigger': '동기화 트리거',
  'enum.cmdb.provider.aliyun': '알리바바 클라우드',
  'enum.cmdb.provider.vmware': 'VMware vCenter',
  'enum.cmdb.runStatus.never': '미실행',
  'enum.cmdb.runStatus.running': '실행 중',
  'enum.cmdb.runStatus.succeeded': '성공',
  'enum.cmdb.runStatus.failed': '실패',
  'pages.cmdb.sync.search.placeholder': '이름으로 검색',
  'pages.cmdb.sync.column.name': '수집 소스',
  'pages.cmdb.sync.column.provider': '제공자',
  'pages.cmdb.sync.column.target': '연결 대상',
  'pages.cmdb.sync.column.schedule': '주기 / 유예',
  'pages.cmdb.sync.column.lastStatus': '최근 상태',
  'pages.cmdb.sync.column.lastRunTime': '최근 실행',
  'pages.cmdb.sync.column.nextRunTime': '다음 예정',
  'pages.cmdb.sync.schedule': '{interval}분마다 / 유예 {grace}시간',
  'pages.cmdb.sync.disabled': '비활성화됨',
  'pages.cmdb.sync.activeTask': '작업이 대기 중이거나 실행 중입니다',
  'pages.cmdb.sync.action.runs': '실행 기록',
  'pages.cmdb.sync.action.trigger': '지금 동기화',
  'pages.cmdb.sync.triggered': '동기화 대기열에 추가되었습니다',
  'pages.cmdb.sync.create.title': '수집 소스 생성',
  'pages.cmdb.sync.edit.title': '수집 소스 편집: {name}',
  'pages.cmdb.sync.delete.title': '수집 소스 삭제',
  'pages.cmdb.sync.delete.description':
    '삭제하면 더 이상 동기화되지 않습니다. 동기화된 리소스는 유지되며, 연속 몇 회의 동기화 주기(기본 3회)동안 동기화되지 않으면 오래됨으로 표시됩니다. 삭제하시겠습니까?',
  'pages.cmdb.sync.form.regionId': '리전',
  'pages.cmdb.sync.form.regions.tooltip':
    '선택하거나 직접 입력할 수 있으며 여러 리전을 지원합니다. 여러 리전을 순서대로 수집하며, 어느 하나의 리전이라도 실패하면 이번 실행은 실패이고 아무 것도 변경하지 않습니다. 어떤 리전에서 한 대도 수집되지 않았는데 플랫폼에 해당 리소스가 남아 있다면, 이번에는 리소스가 사라진 것으로 판정하지 않습니다. 더 이상 특정 리전을 수집하지 않으려면 여기에서 제거하세요',
  'pages.cmdb.sync.form.regions.rule':
    '리전 식별자는 소문자 영문자, 숫자, 하이픈만 가능합니다(예: cn-hangzhou). 64자를 넘을 수 없습니다',
  'pages.cmdb.sync.form.resources': '수집 리소스',
  'pages.cmdb.sync.form.resources.tooltip':
    '플랫폼의 리소스 유형 기준으로 선택하며 괄호 안은 해당 벤더의 제품입니다. 각 유형에는 해당 제품의 읽기 전용 권한이 필요합니다. 한 유형이라도 수집에 실패하면 이번 실행은 실패이고 아무 것도 변경하지 않습니다. 어떤 유형의 선택을 해제한 뒤에는 이미 수집된 해당 유형의 리소스는 그대로 유지되며, 갱신되지도 사라진 것으로 판정되지도 않습니다',
  'pages.cmdb.sync.resource.cloud_host': '云主机',
  'pages.cmdb.sync.resource.cloud_database': '云数据库',
  'pages.cmdb.sync.resource.cloud_disk': '云硬盘',
  'pages.cmdb.sync.resource.cloud_vpc': '专有网络',
  'pages.cmdb.sync.resource.cloud_subnet': '子网',
  'pages.cmdb.sync.resource.cloud_eip': '弹性公网 IP',
  'pages.cmdb.sync.resource.cloud_security_group': '安全组',
  'pages.cmdb.sync.resource.separator': ', ',
  'pages.cmdb.sync.form.endpoint': '엔드포인트',
  'pages.cmdb.sync.form.endpoint.tooltip':
    '비워 두면 벤더의 공용 엔드포인트를 사용합니다(각 제품, 각 리전이 각자의 엔드포인트 사용). 사내 환경이나 프록시 환경에서는 전체 URL을 입력하면 모든 리전, 모든 리소스 유형의 요청이 해당 주소로 전송됩니다',
  'pages.cmdb.sync.form.accessKeySecret': 'AccessKey Secret',
  'pages.cmdb.sync.form.vcenterUrl': 'vCenter 주소',
  'pages.cmdb.sync.form.username': '사용자 이름',
  'pages.cmdb.sync.form.password': '비밀번호',
  'pages.cmdb.sync.form.insecure': '인증서 검증 건너뛰기',
  'pages.cmdb.sync.form.insecure.tooltip':
    '자체 서명 인증서 환경에서 켭니다. 운영 환경에서는 신뢰할 수 있는 인증서 설정을 권장합니다',
  'pages.cmdb.sync.form.credential.editPlaceholder':
    '비워 두면 기존 자격 증명 유지',
  'pages.cmdb.sync.form.env': '환경',
  'pages.cmdb.sync.form.env.tooltip':
    '새로 동기화되는 리소스에 기록되는 환경 코드입니다(예: prod / test)',
  'pages.cmdb.sync.form.interval': '동기화 주기(분)',
  'pages.cmdb.sync.form.grace': '소실 유예 기간(시간)',
  'pages.cmdb.sync.form.grace.tooltip':
    '소스에서 사라진 리소스는 유예 기간이 지나야 자동으로 퇴역합니다. 0 = 즉시 퇴역',
  'pages.cmdb.sync.run.title': '실행 기록: {name}',
  'pages.cmdb.sync.run.statusFilter': '상태별 필터',
  'pages.cmdb.sync.run.column.startTime': '시작 시각',
  'pages.cmdb.sync.run.column.counts': '대조 결과',
  'pages.cmdb.sync.run.column.error': '오류',
  'pages.cmdb.sync.run.discovered': '발견 {n}',
  'pages.cmdb.sync.run.created': '생성 {n}',
  'pages.cmdb.sync.run.updated': '수정 {n}',
  'pages.cmdb.sync.run.disappeared': '소실 {n}',
  'pages.cmdb.sync.run.retired': '퇴역 {n}',
  'pages.cmdb.sync.run.failed': '실패 {n}',

  'pages.cmdb.detail.tab.topology': '토폴로지',
  'pages.cmdb.topology.title': '리소스 토폴로지',
  'pages.cmdb.topology.depth': '전개 계층 수',
  'pages.cmdb.topology.flow.all': '전체',
  'pages.cmdb.topology.flow.upstream': '상류',
  'pages.cmdb.topology.flow.downstream': '하류',
  'pages.cmdb.export.withRelations': '{format}(관계 포함)',
  'pages.cmdb.topology.summary': '{nodes}개 노드 · {edges}개 관계',
  'pages.cmdb.topology.truncated':
    '노드 수가 한도에 도달해 관계의 일부만 표시합니다. 계층 수를 줄이거나 관계 패널에서 확인해 주세요.',
  'pages.cmdb.topology.empty': '관계된 리소스가 없습니다',
  'pages.cmdb.topology.zoomIn': '확대',
  'pages.cmdb.topology.zoomOut': '축소',
  'pages.cmdb.topology.fit': '캔버스에 맞추기',
  'pages.cmdb.topology.hint':
    '휠로 확대 · 드래그로 이동 · 마우스를 올려 확인 · 노드 클릭으로 이동',
  'pages.cmdb.topology.tooltip.model': '모델',
  'pages.cmdb.topology.tooltip.status': '상태',
  'pages.cmdb.topology.tooltip.env': '환경',
  'pages.cmdb.topology.tooltip.layer': '계층',
  'pages.cmdb.topology.tooltip.view': '클릭해 상세 보기',
  'pages.cmdb.modelGraph.summary': '{models}개 모델 · {relations}종 관계',
  'pages.cmdb.modelGraph.search.placeholder': '모델 검색',
  'pages.cmdb.modelGraph.tooltip.code': '코드',
  'pages.cmdb.modelGraph.tooltip.group': '그룹',
  'pages.cmdb.modelGraph.tooltip.instances': '인스턴스 수',
  'pages.cmdb.modelGraph.tooltip.type': '유형',
  'pages.cmdb.modelGraph.tooltip.disabled': '비활성화',
  'pages.cmdb.modelGraph.tooltip.cardinality': '카디널리티',
  'pages.cmdb.modelGraph.tooltip.view': '클릭해 모델 보기',
  'pages.cmdb.modelGraph.unlinked': '관계가 없는 모델',
  'pages.cmdb.search.action': '통합 검색',
  'pages.cmdb.search.title': '통합 검색',
  'pages.cmdb.search.button': '검색',
  'pages.cmdb.search.placeholder':
    '이름 / IP / 시리얼 번호 / 태그 / 외부 식별자…',
  'pages.cmdb.search.hint':
    '키워드를 입력하면 모든 모델에서 이름, 외부 식별자, 태그를 검색합니다. 키워드가 3자 이상이면 속성 값도 검색합니다(민감 필드 제외)',
  'pages.cmdb.search.result': "'{q}' 검색 결과 {n}건(최대 50건)",
  'pages.cmdb.search.empty': '일치하는 리소스가 없습니다',
  'pages.cmdb.search.column.matched': '매칭 필드',

  'permission.cmdb.sync.webhook': '콜백 토큰 관리',
  'enum.cmdb.provider.tencent': '텐센트 클라우드',
  'enum.cmdb.provider.aws': 'AWS',
  'enum.cmdb.provider.huawei': '화웨이 클라우드',
  'enum.cmdb.provider.baidu': '바이두 AI 클라우드',
  'enum.cmdb.provider.volcengine': 'Volcengine',
  'enum.cmdb.provider.ksyun': '킹소프트 클라우드',
  'enum.cmdb.provider.ctyun': '차이나텔레콤 클라우드',
  'enum.cmdb.provider.ecloud': '차이나모바일 클라우드',
  'pages.cmdb.sync.form.regions.poolTooltip':
    '리전에는 리소스 풀 ID를 입력합니다. 해당 클라우드 벤더 콘솔의 리소스 풀(리전) 목록에서 확인할 수 있으며 여러 개를 입력할 수 있습니다.',
  'pages.cmdb.sync.form.endpoint.singleRegion':
    '바이두 AI 클라우드는 사용자 지정 엔드포인트 사용 시 리전을 하나만 설정할 수 있습니다',
  'pages.cmdb.sync.form.regions.cloudRule':
    '리전은 영문자, 숫자, 하이픈으로만 구성되어야 하며 64자를 넘을 수 없습니다',
  'pages.cmdb.field.column.indexed': '인덱스',
  'pages.cmdb.field.column.sensitive': '민감',
  'pages.cmdb.field.form.indexed.tooltip':
    '이 속성에 식 인덱스를 만들어 이 필드의 등값 필터 속도를 높입니다(자주 필터링하는 필드에 활성화)',
  'pages.cmdb.field.form.sensitive.tooltip':
    '민감 속성은 목록, 상세, 이력, 내보내기에서 항상 ******로 표시됩니다. 편집 시 비워 두거나 ******를 그대로 두면 원래 값을 덮어쓰지 않습니다',
  'pages.cmdb.ci.filter.relation': '관계',
  'pages.cmdb.ci.filter.relation.placeholder': '관계 방향 선택',
  'pages.cmdb.ci.filter.relMode': '관계 조건',
  'pages.cmdb.ci.filter.relMode.any': '관계 있음',
  'pages.cmdb.ci.filter.relMode.none': '관계 없음',
  'pages.cmdb.ci.filter.relMode.target': '지정한 리소스와 관계',
  'pages.cmdb.ci.filter.relTarget': '상대 리소스',
  'pages.cmdb.ci.filter.relTarget.placeholder': '이름으로 검색',
  'pages.cmdb.ci.batchLink.action': '관계 설정…',
  'pages.cmdb.ci.batchLink.title': '일괄 관계 설정({n}개 선택)',
  'pages.cmdb.detail.transition.cascade': '다음 관계 리소스도 함께 퇴역됩니다:',
  'pages.cmdb.detail.transition.cascade.more': ' 등(추가 {n}개)',
  'pages.cmdb.detail.source.manual': '수동 입력',
  'pages.cmdb.detail.source.assistant': 'AI 어시스턴트',
  'pages.cmdb.detail.source.sync': '동기화 · {name}',
  'pages.cmdb.detail.source.deleted': '수집 소스가 삭제되었습니다',
  'pages.cmdb.detail.lastSyncedAt': '마지막 동기화',
  'pages.cmdb.sync.action.webhook': '콜백',
  'pages.cmdb.sync.webhook.title': '콜백 트리거: {name}',
  'pages.cmdb.sync.webhook.hint':
    '클라우드 벤더 이벤트(EventBridge / 클라우드 모니터링 / vCenter 알림)가 이 데이터 플레인 경로로 콜백하면 즉시 동기화가 한 번 트리거됩니다. 요청 헤더에 토큰을 담아야 하며, 같은 소스에서는 60초 내 최대 1회 트리거됩니다.',
  'pages.cmdb.sync.webhook.path': '콜백 경로',
  'enum.cmdb.provider.push': '푸시',
  'pages.cmdb.sync.form.pushModels': '수신할 리소스 유형',
  'enum.cmdb.provider.container': '컨테이너 플랫폼',
  'pages.cmdb.sync.form.containerClusters': '클러스터',
  'pages.cmdb.sync.form.containerClusters.tooltip':
    '이 클러스터들의 클러스터 정보와 노드만 동기화합니다. 비워 두면 컨테이너 관리에 등록된 모든 활성 클러스터를 동기화합니다',
  'pages.cmdb.sync.form.containerClusters.placeholder':
    '활성화된 모든 클러스터',
  'pages.cmdb.sync.form.container.hint':
    "데이터는 이 플랫폼의 '컨테이너 관리'에서 오므로 자격 증명이 필요 없습니다. 매 동기화 주기마다 클러스터 등록 정보와 각 클러스터의 노드 목록을 리소스 관리(容器集群 / 容器节点)에 기록합니다. 컨테이너 관리에서 클러스터가 비활성화되거나 삭제되면 해당 클러스터와 노드는 소실로 처리됩니다.",
  'pages.cmdb.sync.target.container.all':
    '컨테이너 관리: 활성화된 모든 클러스터',
  'pages.cmdb.sync.target.container.some': '컨테이너 관리: 클러스터 {count}개',
  'pages.cmdb.sync.form.pushModels.tooltip':
    "푸시되는 스냅샷에는 이 유형의 리소스만 나타날 수 있습니다. 등록했는데 푸시되지 않은 유형은 '이번에 한 건도 없음'으로 처리되어 기존 리소스가 사라진 것으로 판정하지 않습니다",
  'pages.cmdb.sync.form.push.hint':
    "푸시형 수집 소스에는 자격 증명이 없습니다. 저장 후 '더보기 › 콜백'에서 토큰을 활성화하면 외부 시스템이 전체 스냅샷을 푸시 경로로 POST할 때마다 동기화가 한 번 트리거됩니다. '동기화 주기'는 리소스가 오래됐는지 판단하는 용도(연속 몇 회의 주기 동안 푸시되지 않았으면 오래됨으로 볼지, 기본 3회)로만 사용됩니다.",
  'pages.cmdb.sync.target.push': '푸시: {models}',
  'pages.cmdb.sync.nextRun.push': '푸시 시 동기화',
  'pages.cmdb.sync.webhook.hint.push':
    '외부 시스템이 스냅샷(JSON, {"resources": [...]}, 증분 병합을 뜻하는 "mode": "merge" 지정 가능)을 이 경로로 POST하면 동기화가 한 번 트리거됩니다. 요청 헤더에 토큰을 담아야 하며 전체 스냅샷은 같은 소스에서 10초 내 최대 1회, 스냅샷 하나당 최대 20000건의 리소스입니다. 형식은 도움말 문서를 참고하세요.',
  'pages.cmdb.sync.webhook.pushPath': '푸시 경로',
  'pages.cmdb.sync.webhook.header': '토큰 요청 헤더',
  'pages.cmdb.sync.webhook.token': '토큰',
  'pages.cmdb.sync.webhook.token.hidden': '설정됨(조회 불가, 교체 가능)',
  'pages.cmdb.sync.webhook.token.none': '활성화되지 않음',
  'pages.cmdb.sync.webhook.token.once':
    '토큰은 이번 한 번만 표시됩니다. 즉시 복사해 보관하세요. 닫으면 다시 볼 수 없습니다.',
  'pages.cmdb.sync.webhook.enable': '콜백 활성화',
  'pages.cmdb.sync.webhook.rotate': '토큰 교체',
  'pages.cmdb.sync.webhook.rotate.confirm':
    '교체하면 기존 토큰이 즉시 무효화되므로 벤더 측 설정을 업데이트해야 합니다. 교체하시겠습니까?',
  'pages.cmdb.sync.webhook.rotated': '토큰이 생성되었습니다',
  'pages.cmdb.sync.webhook.disable': '콜백 비활성화',
  'pages.cmdb.sync.webhook.disable.confirm':
    '비활성화하면 이 경로는 404를 반환합니다. 정기 및 수동 동기화에는 영향이 없습니다. 비활성화하시겠습니까?',
  'pages.cmdb.sync.form.secretKey': 'SecretKey',
  'pages.cmdb.sync.form.fieldMap': '필드 매핑',
  'pages.cmdb.sync.form.fieldMap.tooltip':
    '한 줄에 하나씩: 수집기 출력 키=모델 필드 코드. 이 수집 소스가 수집하는 모든 리소스 유형에 적용됩니다. 특정 유형에만 적용하려면 앞에 리소스 유형 코드를 붙입니다(예: cloud_database.instance_type=spec). 두 방식이 모두 있으면 유형이 붙은 것이 우선되며, 모델에 없는 필드는 버려집니다',
  'pages.cmdb.audit.column.timeRange': '발생 시각',
  'pages.cmdb.audit.keyword.placeholder': '리소스 이름',
  // 菜单（模型关系 / 模型详情）
  'menu.cmdb.topology': '모델 관계',
  'menu.cmdb.model-detail': '모델 상세',
  'menu.cmdb.stats': '운영 통계',
  // 模型分组
  'pages.cmdb.model.group.create.title': '그룹 생성',
  'pages.cmdb.model.group.rename': '그룹 이름 변경',
  'pages.cmdb.model.group.name': '그룹 이름',
  'pages.cmdb.model.group.code': '그룹 코드',
  'pages.cmdb.model.group.manage': '그룹 관리',
  'pages.cmdb.model.group.delete.title': '그룹 삭제',
  'pages.cmdb.model.group.delete.description':
    "그룹 '{name}'을(를) 삭제하시겠습니까? 기본 제공 그룹이거나 그룹에 모델이 남아 있으면 삭제할 수 없습니다.",
  // 模型列表
  'pages.cmdb.model.filter.all': '전체',
  'pages.cmdb.model.empty': '일치하는 모델이 없습니다',
  'pages.cmdb.model.tip':
    '모델은 한 종류의 리소스의 데이터 구조를 정의합니다. 새로 관리할 장치나 서비스가 있으면 먼저 모델을 만들고 필드를 정의한 뒤 다른 모델과의 관계를 설정하세요.',
  'pages.cmdb.model.form.icon.tooltip':
    '리소스 인스턴스와 모델 관계 그래프에 표시되는 아이콘입니다',
  // 模型定义导出 / 导入
  'pages.cmdb.model.schema.export': '정의 내보내기',
  'pages.cmdb.model.schema.export.done': '{count}개 모델의 정의를 내보냈습니다',
  'pages.cmdb.model.schema.import': '정의 가져오기',
  'pages.cmdb.model.schema.import.title': '모델 정의 가져오기',
  'pages.cmdb.model.schema.import.hint':
    "'정의 내보내기'로 만든 JSON 파일을 선택하세요. 코드로 현재 환경과 대조합니다. 없으면 생성, 있으면 수정 가능한 속성만 갱신하고, 필드 유형, 참조 모델, 관계 양쪽 끝이 다르면 충돌로 기록하고 건너뜁니다. 삭제나 지원 중단은 하지 않습니다. 먼저 변경 계획을 보여 주며 확인 후에 기록합니다.",
  'pages.cmdb.model.schema.import.upload': 'JSON 파일 선택',
  'pages.cmdb.model.schema.import.confirm': '가져오기 확정',
  'pages.cmdb.model.schema.import.preview':
    '변경 계획: 생성 {created}, 수정 {updated}, 변경 없음 {unchanged}, 충돌 {conflicts}, 건너뜀 {skipped}. 충돌과 건너뛴 항목은 기록되지 않으며 나머지 항목에는 영향을 주지 않습니다.',
  'pages.cmdb.model.schema.import.nothing':
    '기록할 변경이 없습니다: 변경 없음 {unchanged}, 충돌 {conflicts}, 건너뜀 {skipped}.',
  'pages.cmdb.model.schema.import.done':
    '가져오기 완료: 생성 {created}, 수정 {updated}, 변경 없음 {unchanged}, 충돌 {conflicts}, 건너뜀 {skipped}.',
  'pages.cmdb.model.schema.import.failed':
    "가져오기가 중단되었습니다: 오류 이전 항목은 적용되었고('기록됨'으로 표시) 이후 항목은 실행되지 않았습니다. 원인을 수정하고 다시 가져오면 이어서 진행할 수 있습니다.",
  'pages.cmdb.model.schema.readError': '파일 읽기 실패',
  'pages.cmdb.model.schema.parseError':
    '유효한 모델 정의 패키지가 아닙니다: {reason}',
  'pages.cmdb.model.schema.column.target': '객체',
  'pages.cmdb.model.schema.column.model': '모델',
  'pages.cmdb.model.schema.column.code': '코드',
  'pages.cmdb.model.schema.column.kind': '변경',
  'pages.cmdb.model.schema.column.applied': '실행',
  'pages.cmdb.model.schema.column.changed': '변경된 속성',
  'pages.cmdb.model.schema.column.reason': '설명',
  'pages.cmdb.model.schema.applied': '기록됨',
  'pages.cmdb.model.schema.notApplied': '미실행',
  'enum.cmdb.schemaTarget.view': '상세 레이아웃',
  'enum.cmdb.schemaChange.create': '생성',
  'enum.cmdb.schemaChange.update': '수정',
  'enum.cmdb.schemaChange.unchanged': '변경 없음',
  'enum.cmdb.schemaChange.conflict': '충돌',
  'enum.cmdb.schemaChange.skipped': '건너뜀',
  // 模型详情
  'pages.cmdb.modelDetail.notFound': '모델이 존재하지 않거나 삭제되었습니다',
  'pages.cmdb.modelDetail.backToList': '모델 관리로 돌아가기',
  'pages.cmdb.modelDetail.tab.fields': '모델 필드',
  'pages.cmdb.modelDetail.tab.relations': '모델 관계',
  'pages.cmdb.modelDetail.tab.unique': '고유 검증',
  'pages.cmdb.modelDetail.tab.layout': '상세 레이아웃',
  'pages.cmdb.modelDetail.fields.add': '필드 생성',
  'pages.cmdb.modelDetail.fields.addGroup': '그룹 생성',
  'pages.cmdb.modelDetail.fields.preview': '폼 미리보기',
  'pages.cmdb.modelDetail.fields.defaultGroup': '기본 그룹',
  'pages.cmdb.modelDetail.fields.otherGroup': '기타',
  'pages.cmdb.modelDetail.fields.empty': '필드가 없습니다',
  'pages.cmdb.modelDetail.fields.groupEmpty':
    "이 그룹에는 필드가 없습니다. '상세 레이아웃'에서 조정할 수 있습니다",
  'pages.cmdb.modelDetail.fields.group.delete.title': '그룹 삭제',
  'pages.cmdb.modelDetail.fields.group.delete.content':
    "그룹 '{name}'을(를) 삭제하시겠습니까?",
  'pages.cmdb.modelDetail.fields.group.delete.contentFields':
    "'{name}'의 필드 {n}개가 '기타'로 이동합니다. 삭제하시겠습니까?",
  'pages.cmdb.modelDetail.fields.syncReadonly': '동기화 읽기 전용',
  'pages.cmdb.uniqueRule.explain':
    '규칙 내 필드 값은 중복될 수 없습니다. 필드 하나면 단일 필드 고유, 여러 개면 복합 고유입니다. 필드가 비어 있는 리소스는 제한되지 않습니다.',
  'pages.cmdb.uniqueRule.empty': '고유 규칙이 없습니다',
  'pages.cmdb.uniqueRule.create.title': '고유 규칙 생성',
  'pages.cmdb.uniqueRule.edit.title': '고유 규칙 편집: {name}',
  'pages.cmdb.uniqueRule.form.name': '규칙 이름',
  'pages.cmdb.uniqueRule.form.name.placeholder':
    '예: 관리 IP, 데이터센터 + 랙 위치',
  'pages.cmdb.uniqueRule.form.fields': '필드',
  'pages.cmdb.uniqueRule.form.fields.extra':
    '하나를 선택하면 단일 필드 고유, 여러 개를 선택하면 복합 고유이며 최대 {max}개입니다. 지원 중단 필드, 민감 필드, 실수 / 불리언 / JSON 유형은 선택할 수 없습니다.',
  'pages.cmdb.uniqueRule.kind.single': '단일 필드 고유',
  'pages.cmdb.uniqueRule.kind.composite': '복합 고유',
  'pages.cmdb.uniqueRule.check.ok':
    '기존 리소스 중 이 필드 조합에서 값이 중복되는 것은 없습니다. 저장할 수 있습니다.',
  'pages.cmdb.uniqueRule.check.conflict':
    '기존 리소스 중 {count}그룹이 이 필드 조합에서 값이 중복되어 처리 후에 저장할 수 있습니다:',
  'pages.cmdb.uniqueRule.check.failed':
    '중복 사전 검사를 완료하지 못했습니다. 저장은 가능하며 중복이 있으면 거부됩니다.',
  'pages.cmdb.uniqueRule.delete.confirm':
    "고유 규칙 '{name}'을(를) 삭제하시겠습니까?",
  'pages.cmdb.uniqueRule.delete.description':
    '삭제하면 이 필드 조합은 더 이상 중복을 검증하지 않습니다.',
  'pages.cmdb.uniqueRule.limit': '모델당 최대 {max}개의 고유 규칙',
  // 模型关系图
  'pages.cmdb.topology.allModels': '전체 모델',
  'pages.cmdb.topology.groups': '모델 그룹',
  // 收藏分组（资源实例左栏）
  'pages.cmdb.overview.favorites': '즐겨찾기',
  // 资源实例列表
  'pages.cmdb.ci.models.search': '모델 검색',
  'pages.cmdb.ci.batch.delete': '일괄 삭제',
  'pages.cmdb.ci.batch.delete.title': '리소스 {n}개 일괄 삭제',
  'pages.cmdb.ci.batch.delete.description':
    '관계가 남아 있는 리소스는 삭제되지 않으므로 먼저 관계를 해제해 주세요. 삭제된 리소스는 휴지통으로 이동합니다',
  'pages.cmdb.ci.batch.transition': '일괄 상태 변경',
  'pages.cmdb.ci.batch.done': '성공 {ok}개, 실패 {failed}개',
  'pages.cmdb.ci.form.owner.placeholder': '사용자 검색 후 선택',
  'pages.cmdb.ci.batch.edit': '일괄 편집',
  'pages.cmdb.ci.batch.edit.title': '리소스 {n}개 일괄 편집',
  'pages.cmdb.ci.batch.edit.tip':
    '입력한 항목만 수정되며 비워 둔 항목은 유지됩니다.',
  'pages.cmdb.ci.batch.edit.empty': '최소한 하나의 항목을 입력해 주세요',
  'pages.cmdb.ci.batch.edit.clearOwner': '담당자 비우기',
  'pages.cmdb.ci.batch.notProcessed':
    '처리되지 않음: 요청이 실패했습니다. 다시 시도해 주세요',
  'pages.cmdb.ci.batch.edit.addTags': '태그 추가',
  'pages.cmdb.ci.batch.edit.removeTags': '태그 제거',
  'pages.cmdb.ci.recycle.action': '휴지통',
  'pages.cmdb.ci.recycle.back': '목록으로 돌아가기',
  'pages.cmdb.ci.recycle.tip': '삭제된 리소스이며 복원할 수 있습니다',
  'pages.cmdb.ci.recycle.deleteTime': '삭제 시각',
  'pages.cmdb.ci.recycle.restore': '복원',
  'pages.cmdb.ci.recycle.restore.confirm':
    "리소스 '{name}'을(를) 복원하시겠습니까?",
  'pages.cmdb.ci.recycle.restored': '복원되었습니다',
  'pages.cmdb.ci.recycle.purge': '완전 삭제',
  'pages.cmdb.ci.recycle.purge.title':
    "리소스 '{name}'을(를) 완전 삭제하시겠습니까?",
  'pages.cmdb.ci.recycle.purge.batchTitle': '리소스 {n}개 완전 삭제',
  'pages.cmdb.ci.recycle.purge.description':
    '완전 삭제하면 복원할 수 없으며 이 리소스의 이전 변경 기록도 더 이상 표시되지 않습니다.',
  // 实例详情
  'pages.cmdb.detail.tab.attrs': '속성',
  'pages.cmdb.detail.backToList': '목록으로 돌아가기',
  'pages.cmdb.detail.history.link': "'{target}'과(와) 관계 설정",
  'pages.cmdb.detail.history.unlink': "'{target}'과(와)의 관계 해제",
  // diff 字段级对比
  'pages.cmdb.diff.field': '필드',
  'pages.cmdb.diff.before': '변경 전',
  'pages.cmdb.diff.after': '변경 후',
  'pages.cmdb.diff.summary.sep': ', ',
  'pages.cmdb.diff.summary.more': '등 {n}건',
  // 运营统计
  'pages.cmdb.stats.trend.total': '합계',
  // 变更审计（双标签）
  'pages.cmdb.audit.tab.instances': '인스턴스 변경',
  'pages.cmdb.audit.tab.schema': '모델 변경',
  'pages.cmdb.audit.column.targetType': '객체 유형',
  'pages.cmdb.audit.column.target': '변경 대상',
  // 运营统计
  'pages.cmdb.stats.partial':
    '통계 API를 사용할 수 없습니다(구버전 백엔드 또는 권한 없음). 현재는 모델 카탈로그에서 집계한 기본 통계만 표시합니다.',
  'pages.cmdb.stats.modelCount': '모델 수',
  'pages.cmdb.stats.ciCount': '리소스 수',
  'pages.cmdb.stats.relationCount': '관계 수',
  'pages.cmdb.stats.changeCount': '최근 {days}일 변경',
  'pages.cmdb.stats.byModel': '모델별',
  'pages.cmdb.stats.byStatus': '상태별',
  'pages.cmdb.stats.byEnv': '환경별',
  'pages.cmdb.stats.bySource': '소스별',
  'pages.cmdb.stats.trend': '변경 추이',
  'pages.cmdb.sync.conflict.capped':
    '충돌이 너무 많아 목록이 완전하지 않습니다(모델당 최대 2000건). 이는 보통 고유 규칙이나 수집 설정에 문제가 있다는 뜻이므로, 하나씩 처리하기보다 원인을 먼저 확인하세요.',
  'pages.cmdb.detail.unclaim': '동기화 관리 해제',
  'pages.cmdb.detail.unclaim.title': '동기화 관리 해제',
  'pages.cmdb.detail.unclaim.content':
    "리소스가 다시 수동 관리로 바뀝니다. 동기화는 더 이상 갱신하지 않으며, 수집 소스에 나타나지 않아도 자동으로 퇴역하지 않습니다. 동기화로 만들어진 관계는 유지되며 수동 관계로 전환됩니다. 수집 소스에 이 장치가 아직 있으면 다음 동기화에서 새 리소스로 취급됩니다(이름이 겹치면 동기화 충돌 목록에 들어갑니다). 참고: 관계 유형에 설정된 '연쇄 퇴역'은 동기화 관리 여부와 관계없이 모든 리소스에 적용됩니다.",
  'pages.cmdb.ci.views.action': '뷰',
  'pages.cmdb.ci.views.save': '현재 필터를 뷰로 저장',
  'pages.cmdb.ci.views.name': '뷰 이름',
  'pages.cmdb.ci.views.delete.title': "뷰 '{name}'을(를) 삭제하시겠습니까?",
  'pages.cmdb.ci.views.unavailable':
    '뷰 서비스를 일시적으로 사용할 수 없습니다. 잠시 후 다시 시도해 주세요',
  'pages.cmdb.ci.views.tip': '계정에 저장되며 같은 이름이면 덮어씁니다',
  'pages.cmdb.ci.views.empty': '현재 필터 조건이 없습니다',
  'pages.cmdb.ci.views.limit': '모델당 최대 {max}개의 뷰를 저장할 수 있습니다',
  'pages.cmdb.detail.history.stateAt': '당시 상태',
  'pages.cmdb.detail.history.stateAt.title': '{time}의 리소스 상태',
  'pages.cmdb.detail.history.stateAt.tip':
    '변경 이력에서 거슬러 올라간 기본 정보와 속성입니다. 관계는 포함되지 않습니다.',
  'pages.cmdb.detail.history.stateAt.deleted':
    '해당 시점에 리소스는 삭제된 상태였습니다(이후 복원됨).',
  'pages.cmdb.sync.conflict.claim': '인수',
  'pages.cmdb.sync.conflict.claim.title': "'{name}' 인수",
  'pages.cmdb.sync.conflict.claim.tip':
    '이 수집 데이터의 저장 위치로 기존 수동 관리 리소스 하나를 선택합니다. 해당 리소스는 이 수집 소스의 동기화 관리로 바뀌며 이후 동기화는 직접 갱신합니다. 같은 장치를 수동으로 입력했고 동기화로도 발견된 경우에 사용합니다.',
  'pages.cmdb.sync.conflict.claim.target': '기존 리소스',
  'pages.cmdb.sync.conflict.claim.warning':
    '인수는 되돌릴 수 없습니다. 동기화가 이 리소스의 이름과 동기화 필드를 덮어쓰며, 수집 소스에 더 이상 나타나지 않으면 유예 기간 후 자동으로 퇴역합니다.',
  'pages.cmdb.sync.conflict.claimed':
    '인수되었습니다. 다음 동기화부터 적용됩니다',
  'pages.cmdb.quality.title': '데이터 품질',
  'pages.cmdb.quality.tip':
    "삭제·퇴역되지 않은 등록된 리소스만 집계하며, '동기화 오래됨'은 오래됨으로 표시된 뒤 180일 동안은 '미갱신'에 중복으로 계수되지 않습니다. 숫자를 클릭하면 해당 리소스를 볼 수 있습니다",
  'pages.cmdb.quality.total': '등록된 리소스',
  'pages.cmdb.quality.issue.missing_required': '필수 항목 누락',
  'pages.cmdb.quality.issue.no_owner': '담당자 없음',
  'pages.cmdb.quality.issue.orphan': '관계 없음',
  'pages.cmdb.quality.issue.stale': '동기화 오래됨',
  'pages.cmdb.quality.issue.outdated': '{days}일 미갱신',
  'pages.cmdb.quality.issue.outdated.unknown': '장기 미갱신',
  'pages.cmdb.unregistered.title': '미등록 모니터링 대상',
  'pages.cmdb.unregistered.tip':
    '최근 {days}일 동안 알림을 발생했지만 알림 레이블로 리소스를 찾을 수 없는 대상입니다(최대 200개). 등록하면 다음 새로 고침에서 자동으로 사라집니다',
  'pages.cmdb.unregistered.value': '주소 / 이름',
  'pages.cmdb.unregistered.label': '소스 레이블',
  'pages.cmdb.unregistered.alerts': '알림 수',
  'pages.cmdb.unregistered.rules': '관련 규칙',
  'pages.cmdb.unregistered.lastTime': '최근 알림',
  'pages.cmdb.unregistered.register': '리소스 생성',
  'pages.cmdb.unregistered.register.title': '{value} 등록',
  'pages.cmdb.unregistered.register.tooltip.attr':
    "리소스 유형을 선택하면 생성 폼이 열리고 이 값이 이름과 '{attr}' 속성에 미리 채워집니다. 유형에 이 속성이 없으면 이름만 미리 채워집니다",
  'pages.cmdb.unregistered.register.tooltip.name':
    '리소스 유형을 선택하면 생성 폼이 열리고 이 값이 이름에 미리 채워집니다',
  'pages.cmdb.ci.issue.tip': "'{issue}'인 등록된 리소스만 표시하고 있습니다",
  'pages.cmdb.ci.sourceFilter.staleOf':
    "수집 소스 '{source}'에서 동기화된 오래된 리소스만 표시하고 있습니다. 왼쪽 모델을 전환하면 다른 유형을 볼 수 있으며, 이 안내를 닫으면 전체가 다시 표시됩니다",
  'pages.cmdb.ci.sourceFilter.stale':
    '오래된 리소스만 표시하고 있습니다. 왼쪽 모델을 전환하면 다른 유형을 볼 수 있으며, 이 안내를 닫으면 전체가 다시 표시됩니다',
  'pages.cmdb.ci.sourceFilter.of':
    "소스가 '{source}'인 리소스만 표시하고 있습니다. 왼쪽 모델을 전환하면 다른 유형을 볼 수 있으며, 이 안내를 닫으면 전체가 다시 표시됩니다",
  'pages.cmdb.ci.stale.reason.deleted':
    '수집 소스가 삭제되어 더 이상 동기화되지 않습니다',
  'pages.cmdb.ci.stale.reason.disabled': '수집 소스가 비활성화되었습니다',
  'pages.cmdb.ci.stale.reason.failed': '수집 소스의 최근 동기화가 실패했습니다',
  'pages.cmdb.ci.stale.reason.missed':
    '연속 몇 회의 동기화 주기 동안 동기화되지 않았습니다',
  'pages.cmdb.sync.column.staleCount': '오래된 리소스',
  'pages.cmdb.sync.staleCount.tip':
    '연속 몇 회의 동기화 주기 동안 동기화되지 않은 리소스 수입니다. 클릭하면 볼 수 있습니다',
  'pages.cmdb.sync.action.conflicts': '동기화 충돌',
  'pages.cmdb.sync.conflict.title': '동기화 충돌: {name}',
  'pages.cmdb.sync.conflict.tip':
    '최근 동기화에서 이름 또는 고유 규칙 충돌으로 기록하지 못한 수집 데이터입니다. 충돌하는 리소스를 처리하면 다음 동기화에서 자동으로 기록되어 여기서 사라집니다.',
  'pages.cmdb.sync.conflict.column.externalId': '외부 식별자',
  'pages.cmdb.sync.conflict.column.reason': '원인',
  'pages.cmdb.sync.conflict.column.firstSeen': '최초 발생',
  'pages.cmdb.stats.envEmpty': '환경 미입력',
  // 资源同步
  'pages.cmdb.sync.intro':
    '수집과 대조는 별도의 데이터 플레인 프로세스가 실행하며, 이 페이지에서는 수집 소스 설정을 관리하고 동기화를 수동으로 트리거해 실행 결과를 확인합니다. 자격 증명은 쓰기 전용입니다.',
  'pages.cmdb.labelValue': '{label}: {value}',
  'pages.cmdb.ci.option.label': '{name}({model})',
  'pages.cmdb.detail.transition.cascade.failed':
    '관계 리소스 영향 범위를 불러오지 못했습니다. 신중하게 작업해 주세요',
  'pages.cmdb.modelDetail.loadFailed': '모델 상세를 불러오지 못했습니다',
  'pages.cmdb.sync.form.pluginConfig': '플러그인 설정',
  'pages.cmdb.sync.form.pluginConfig.tooltip':
    'JSON 객체이며 구조는 해당 수집기 플러그인이 정의합니다(플러그인 설명 참고). 여기에 자격 증명을 쓰지 말고 아래 입력란에 입력하세요.',
  'pages.cmdb.sync.form.pluginConfig.rule':
    'JSON 객체(중괄호로 묶은 키-값 쌍)여야 하며 배열이나 다른 타입은 불가능합니다',
  'pages.cmdb.sync.form.pluginConfig.tooLarge':
    '설정은 64KB를 넘을 수 없습니다',
  'pages.cmdb.sync.form.pluginCredential': '자격 증명',
  'pages.cmdb.sync.form.pluginCredential.tooltip':
    '그대로 플러그인에 전달됩니다(형식은 플러그인 설명 참고). 암호화해 저장되며 어떤 API에서도 반환되지 않습니다.',
  'pages.cmdb.sync.provider.pluginDisabled': '(비활성화)',
  'pages.cmdb.detail.managed': '관리 스택',
  'pages.cmdb.detail.managed.tooltip':
    '이 리소스는 리소스 오케스트레이션 스택이 관리합니다. 이름과 동기화로 기록되는 필드는 스택의 선언을 따릅니다. 폐기, 삭제, 동기화 관리 해제는 스택에서 진행하세요.',
  'pages.cmdb.detail.managed.hidden': '관리 대상(이 스택을 볼 권한이 없음)',
  'pages.cmdb.form.managed.name':
    '이 리소스는 리소스 스택이 관리하며, 이름은 스택의 선언을 따르므로 여기서 변경할 수 없습니다.',
};
