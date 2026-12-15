/** 컨테이너 플랫폼 · 리소스 생성 / 편집 폼(워크로드, 설정, 네트워크, 스토리지, RBAC 등 마법사 문안) */
export default {
  'pages.k8s.forms.common.set': '설정됨',
  'pages.k8s.forms.common.unset': '미설정',
  'pages.k8s.forms.common.name': '이름',
  'pages.k8s.forms.common.name.required': '이름을 입력해 주세요',
  'pages.k8s.forms.common.name.maxLength': '이름은 최대 63자입니다',
  'pages.k8s.forms.common.name.maxLength253': '이름은 최대 253자입니다',
  'pages.k8s.forms.common.name.pattern':
    '이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.common.name.dnsLabel':
    '이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 소문자 또는 숫자로 시작하고 끝나야 하며 최대 63자입니다',
  'pages.k8s.forms.common.namespace': '네임스페이스',
  'pages.k8s.forms.common.namespace.required': '네임스페이스를 선택해 주세요',
  'pages.k8s.forms.common.namespace.placeholder':
    '리소스를 생성할 네임스페이스 선택',
  'pages.k8s.forms.common.labels': '레이블',
  'pages.k8s.forms.common.annotations': '어노테이션',
  'pages.k8s.forms.common.metadata': '메타데이터',
  'pages.k8s.forms.common.addMetadata': '메타데이터 추가',
  'pages.k8s.forms.common.advanced': '고급 설정',
  'pages.k8s.forms.common.current': '현재',
  'pages.k8s.forms.common.yes': '예',
  'pages.k8s.forms.common.no': '아니요',
  'pages.k8s.forms.common.type': '유형',
  'pages.k8s.forms.common.type.required': '유형을 선택해 주세요',
  'pages.k8s.forms.common.select': '선택해 주세요',
  'pages.k8s.forms.common.labelKey': '레이블 키',
  'pages.k8s.forms.common.labelValue': '레이블 값',
  'pages.k8s.forms.common.key.required': '키를 입력해 주세요',
  'pages.k8s.forms.common.key.maxLength': '키는 최대 253자입니다',
  'pages.k8s.forms.common.key.pattern':
    '키에는 문자, 숫자, 점(.), 밑줄(_), 하이픈(-)만 사용할 수 있습니다',
  'pages.k8s.forms.common.deleteLabel': '레이블 삭제',
  'pages.k8s.forms.common.deleteAnnotation': '어노테이션 삭제',
  'pages.k8s.forms.common.labelKeyFirst':
    '기존 레이블의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.common.annotationKeyFirst':
    '기존 어노테이션의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.common.username': '사용자 이름',
  'pages.k8s.forms.common.username.required': '사용자 이름을 입력해 주세요',
  'pages.k8s.forms.common.password': '비밀번호',
  'pages.k8s.forms.common.password.required': '비밀번호를 입력해 주세요',
  'pages.k8s.forms.common.accessMode': '액세스 모드',
  'pages.k8s.forms.common.accessMode.required': '액세스 모드를 선택해 주세요',
  'pages.k8s.forms.common.data': '데이터',
  'pages.k8s.forms.common.editData': '데이터 편집',
  'pages.k8s.forms.common.addData': '데이터 추가',
  'pages.k8s.forms.common.deleteData': '데이터 삭제',
  'pages.k8s.forms.common.dataKeyDuplicate': '데이터 키는 중복될 수 없습니다',
  'pages.k8s.forms.common.storage': '스토리지 설정',
  'pages.k8s.forms.common.capacity': '용량',
  'pages.k8s.forms.common.capacity.required': '용량을 입력해 주세요',
  'pages.k8s.forms.common.volumeName.required': '볼륨 이름을 입력해 주세요',
  'pages.k8s.forms.common.volumeMode.required': '볼륨 모드를 선택해 주세요',
  'pages.k8s.forms.common.storageClass': '스토리지 클래스',
  'pages.k8s.forms.common.empty': '없음',
  'pages.k8s.forms.common.hidden': '숨겨짐',
  'pages.k8s.forms.common.port.required': '포트를 입력해 주세요',
  'pages.k8s.forms.common.port.range': '포트 범위는 1-65535입니다',
  'pages.k8s.forms.common.deletePort': '포트 삭제',
  'pages.k8s.forms.common.protocol.required': '프로토콜을 선택해 주세요',
  'pages.k8s.forms.common.command': '명령',
  'pages.k8s.forms.common.container': '컨테이너',
  'pages.k8s.forms.common.user': '사용자',
  'pages.k8s.forms.common.podSelector': 'Pod 셀렉터',
  'pages.k8s.forms.common.noResources': '사용 가능한 리소스를 찾지 못했습니다',
  'pages.k8s.forms.common.editSettings': '설정 편집',
  'pages.k8s.forms.common.yaml.nameNamespaceRequired':
    'YAML에는 metadata.name과 metadata.namespace가 포함되어야 합니다',
  'pages.k8s.forms.common.yaml.nameRequired':
    'YAML에는 metadata.name이 포함되어야 합니다',
  'pages.k8s.forms.common.yaml.invalidObject':
    'YAML 형식이 올바르지 않습니다. 내용은 유효한 리소스 객체여야 합니다',
  'pages.k8s.forms.common.yaml.invalid':
    'YAML 형식이 올바르지 않거나 유효한 리소스 객체가 아닙니다. 확인한 후 다시 시도해 주세요',
  'pages.k8s.forms.common.yaml.kindMismatch': 'YAML의 kind는 {kind}여야 합니다',
  'pages.k8s.forms.common.yaml.apiVersionMismatch':
    'YAML의 apiVersion은 {apiVersion}이어야 합니다',
  'pages.k8s.forms.workload.container.delete': '컨테이너 삭제',
  'pages.k8s.forms.workload.container.delete.content':
    "컨테이너 '{name}'을(를) 삭제하시겠습니까? 이 컨테이너의 설정과 스토리지 마운트 설정도 함께 제거됩니다.",
  'pages.k8s.forms.workload.container.delete.aria': '{name} 삭제',
  'pages.k8s.forms.workload.container.new': '새 컨테이너',
  'pages.k8s.forms.workload.container.add': '컨테이너 추가',
  'pages.k8s.forms.workload.container.add.description':
    '컨테이너 설정을 사용자 지정하여 컨테이너를 생성합니다',
  'pages.k8s.forms.workload.container.edit': '컨테이너 설정 편집',
  'pages.k8s.forms.workload.container.edit.aria': '{name} 설정 편집',
  'pages.k8s.forms.workload.container.keepOne':
    '컨테이너는 최소 1개 필요합니다',
  'pages.k8s.forms.workload.container.image.line': '이미지: {image}',
  'pages.k8s.forms.workload.container.image.unset': '미입력',
  'pages.k8s.forms.workload.container.noLimit': '상한 없음',
  'pages.k8s.forms.workload.container.noResourceLimit': '리소스 상한 없음',
  'pages.k8s.forms.workload.container.replicas': 'Pod 레플리카 수',
  'pages.k8s.forms.workload.container.replicas.decrease':
    'Pod 레플리카 수 줄이기',
  'pages.k8s.forms.workload.container.replicas.increase':
    'Pod 레플리카 수 늘리기',
  'pages.k8s.forms.workload.container.replicas.required':
    '레플리카 수를 입력해 주세요',
  'pages.k8s.forms.workload.container.command.required': '명령을 입력해 주세요',
  'pages.k8s.forms.workload.container.command.placeholder': '예: /bin/sh',
  'pages.k8s.forms.workload.container.arg.delete': '인자 삭제',
  'pages.k8s.forms.workload.container.args': '인자',
  'pages.k8s.forms.workload.container.args.add': '인자 추가',
  'pages.k8s.forms.workload.container.args.placeholder': '인자를 입력해 주세요',
  'pages.k8s.forms.workload.container.args.help':
    '컨테이너 시작 명령의 인자입니다. 한 항목에 인자 하나를 입력하며 인자 내용은 그대로 전달됩니다(쉼표와 공백 포함 가능).',
  'pages.k8s.forms.workload.container.settings': '컨테이너 설정',
  'pages.k8s.forms.workload.container.settings.description':
    '컨테이너의 이미지, 이름, 유형, 컴퓨팅 리소스를 설정합니다',
  'pages.k8s.forms.workload.container.image.tooltip':
    '프라이빗 레지스트리를 사용하려면 먼저 레지스트리 Secret을 생성해야 합니다',
  'pages.k8s.forms.workload.container.image.required':
    '컨테이너 이미지를 입력해 주세요',
  'pages.k8s.forms.workload.container.image.placeholder':
    '이미지 이름 또는 경로, 예: nginx:latest',
  'pages.k8s.forms.workload.container.name': '컨테이너 이름',
  'pages.k8s.forms.workload.container.name.required':
    '컨테이너 이름을 입력해 주세요',
  'pages.k8s.forms.workload.container.name.maxLength':
    '컨테이너 이름은 최대 63자입니다',
  'pages.k8s.forms.workload.container.name.pattern':
    '컨테이너 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.workload.container.name.duplicate':
    '컨테이너 이름이 이미 존재합니다',
  'pages.k8s.forms.workload.container.name.placeholder':
    '예: container-ab12cd34',
  'pages.k8s.forms.workload.container.type': '컨테이너 유형',
  'pages.k8s.forms.workload.container.type.worker': '워크 컨테이너',
  'pages.k8s.forms.workload.container.type.required':
    '컨테이너 유형을 선택해 주세요',
  'pages.k8s.forms.workload.container.ports': '포트 설정',
  'pages.k8s.forms.workload.container.ports.description':
    '컨테이너 액세스에 사용할 포트를 설정합니다.',
  'pages.k8s.forms.workload.container.ports.protocolHint':
    'HTTP/HTTPS는 제출 시 TCP 컨테이너 포트 프로토콜로 생성됩니다.',
  'pages.k8s.forms.workload.container.ports.name.maxLength':
    '포트 이름은 최대 15자입니다',
  'pages.k8s.forms.workload.container.ports.name.pattern':
    '포트 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있습니다',
  'pages.k8s.forms.workload.container.ports.name.placeholder': '예: http-0',
  'pages.k8s.forms.workload.container.ports.containerPort': '컨테이너 포트',
  'pages.k8s.forms.workload.container.ports.containerPort.required':
    '컨테이너 포트를 입력해 주세요',
  'pages.k8s.forms.workload.container.ports.add': '포트 추가',
  'pages.k8s.forms.workload.container.required': '필수',
  'pages.k8s.forms.workload.container.protocol': '프로토콜',
  'pages.k8s.forms.workload.container.path': '경로',
  'pages.k8s.forms.workload.container.path.required': '경로를 입력해 주세요',
  'pages.k8s.forms.workload.container.http.scheme.aria': '요청 스킴',
  'pages.k8s.forms.workload.container.http.path.aria': '요청 경로',
  'pages.k8s.forms.workload.container.http.port.aria': '요청 포트',
  'pages.k8s.forms.workload.container.resources.cpuRequest': 'CPU 요청',
  'pages.k8s.forms.workload.container.resources.cpuRequest.exceedsLimit':
    'CPU 요청은 CPU 제한보다 클 수 없습니다',
  'pages.k8s.forms.workload.container.resources.cpuLimit': 'CPU 제한',
  'pages.k8s.forms.workload.container.resources.memoryRequest': '메모리 요청',
  'pages.k8s.forms.workload.container.resources.memoryRequest.exceedsLimit':
    '메모리 요청은 메모리 제한보다 클 수 없습니다',
  'pages.k8s.forms.workload.container.resources.memoryLimit': '메모리 제한',
  'pages.k8s.forms.workload.container.resources.noRequest': '요청 없음',
  'pages.k8s.forms.workload.container.pullPolicy.ifNotPresent':
    '로컬 이미지 우선 사용',
  'pages.k8s.forms.workload.container.pullPolicy.ifNotPresent.description':
    '필요한 이미지가 로컬에 있으면 로컬 이미지를 우선 사용합니다.',
  'pages.k8s.forms.workload.container.pullPolicy.always':
    '매번 이미지 가져오기',
  'pages.k8s.forms.workload.container.pullPolicy.always.description':
    'Pod 생성 및 업데이트 시 매번 새 이미지 가져오기를 시도합니다.',
  'pages.k8s.forms.workload.container.pullPolicy.never': '로컬 이미지만 사용',
  'pages.k8s.forms.workload.container.pullPolicy.never.description':
    '로컬 이미지만 사용합니다. 필요한 이미지가 로컬에 없으면 컨테이너에 문제가 발생합니다.',
  'pages.k8s.forms.workload.container.healthCheck': '헬스 체크',
  'pages.k8s.forms.workload.container.healthCheck.description':
    '프로브를 추가하여 컨테이너 상태를 주기적으로 점검합니다.',
  'pages.k8s.forms.workload.container.lifecycle': '라이프사이클 관리',
  'pages.k8s.forms.workload.container.lifecycle.description':
    '컨테이너 시작 후 또는 종료 전에 실행할 액션을 설정하여 환경 점검이나 그레이스풀 종료를 수행합니다.',
  'pages.k8s.forms.workload.container.lifecycle.postStart': '시작 후 액션',
  'pages.k8s.forms.workload.container.lifecycle.postStart.description':
    '컨테이너 시작 후 실행할 액션을 설정합니다.',
  'pages.k8s.forms.workload.container.lifecycle.preStop': '종료 전 액션',
  'pages.k8s.forms.workload.container.lifecycle.preStop.description':
    '컨테이너 종료 전 실행할 액션을 설정합니다.',
  'pages.k8s.forms.workload.container.lifecycle.command.help':
    '한 항목에 명령의 인자 하나를 입력합니다. 예: /bin/sh, -c, 실행할 스크립트.',
  'pages.k8s.forms.workload.container.lifecycle.remove': '액션 제거',
  'pages.k8s.forms.workload.container.lifecycle.add': '액션 추가',
  'pages.k8s.forms.workload.container.handler.httpGet': 'HTTP 요청',
  'pages.k8s.forms.workload.container.handler.tcpSocket': 'TCP 포트',
  'pages.k8s.forms.workload.container.startupCommand.description':
    '컨테이너 시작 시 실행할 명령을 사용자 지정합니다. 기본적으로 컨테이너 시작 시 이미지의 기본 명령이 실행됩니다.',
  'pages.k8s.forms.workload.container.startupCommand.add': '명령 추가',
  'pages.k8s.forms.workload.container.startupCommand.help':
    '컨테이너의 시작 명령입니다. 한 항목에 인자 하나를 입력합니다. 예: /bin/sh, -c.',
  'pages.k8s.forms.workload.container.env.description':
    '컨테이너에 환경 변수를 추가합니다.',
  'pages.k8s.forms.workload.container.env.source.custom': '사용자 지정',
  'pages.k8s.forms.workload.container.env.source.configMap': 'ConfigMap에서',
  'pages.k8s.forms.workload.container.env.source.secret': 'Secret에서',
  'pages.k8s.forms.workload.container.env.source.required':
    '출처를 선택해 주세요',
  'pages.k8s.forms.workload.container.env.resource': '리소스',
  'pages.k8s.forms.workload.container.env.resource.required':
    '리소스를 선택해 주세요',
  'pages.k8s.forms.workload.container.env.resourceKey': '리소스의 키',
  'pages.k8s.forms.workload.container.env.resourceKey.required':
    '리소스의 키를 선택해 주세요',
  'pages.k8s.forms.workload.container.env.key.pattern':
    '키에는 문자, 숫자, 밑줄만 사용할 수 있으며 숫자로 시작할 수 없습니다',
  'pages.k8s.forms.workload.container.env.delete': '환경 변수 삭제',
  'pages.k8s.forms.workload.container.env.add': '환경 변수 추가',
  'pages.k8s.forms.workload.container.env.helper.prefix':
    '요구 사항을 만족하는 ConfigMap이나 Secret이 없다면',
  'pages.k8s.forms.workload.container.env.helper.createConfigMap':
    'ConfigMap 생성',
  'pages.k8s.forms.workload.container.env.helper.or': '또는',
  'pages.k8s.forms.workload.container.env.helper.createSecret': 'Secret 생성',
  'pages.k8s.forms.workload.container.env.helper.suffix': '.',
  'pages.k8s.forms.workload.container.securityContext':
    '컨테이너 시큐리티 컨텍스트',
  'pages.k8s.forms.workload.container.securityContext.description':
    '컨테이너의 권한 설정을 사용자 지정합니다.',
  'pages.k8s.forms.workload.container.resizePolicy': 'Resize 정책',
  'pages.k8s.forms.workload.container.resizePolicy.description':
    'Kubernetes 1.35+에서 CPU나 메모리를 인플레이스로 조정할 때 컨테이너 재시작이 필요한지 선언합니다.',
  'pages.k8s.forms.workload.container.resizePolicy.cpu': 'CPU 조정 정책',
  'pages.k8s.forms.workload.container.resizePolicy.memory': '메모리 조정 정책',
  'pages.k8s.forms.workload.container.resizePolicy.notRequired':
    '재시작 불필요',
  'pages.k8s.forms.workload.container.resizePolicy.restartContainer':
    '컨테이너 재시작',
  'pages.k8s.forms.workload.container.resizePolicy.placeholder':
    '기본값은 재시작 불필요',
  'pages.k8s.forms.workload.container.resizePolicy.help':
    'Pod의 restartPolicy가 Never이면 컨테이너의 resizePolicy는 재시작 불필요로 유지해야 합니다.',
  'pages.k8s.forms.workload.container.syncTimezone': '호스트 시간대 동기화',
  'pages.k8s.forms.workload.container.syncTimezone.description':
    '컨테이너와 호스트의 시간대를 동기화합니다.',
  'pages.k8s.forms.workload.container.probe.liveness': 'Liveness 체크',
  'pages.k8s.forms.workload.container.probe.liveness.description':
    '컨테이너가 살아 있는지 확인합니다.',
  'pages.k8s.forms.workload.container.probe.readiness': 'Readiness 체크',
  'pages.k8s.forms.workload.container.probe.readiness.description':
    '컨테이너가 요청을 처리할 수 있는지 확인합니다.',
  'pages.k8s.forms.workload.container.probe.startup': 'Startup 체크',
  'pages.k8s.forms.workload.container.probe.startup.description':
    '컨테이너가 정상 시작되었는지 확인합니다.',
  'pages.k8s.forms.workload.container.probe.initialDelay': '초기 지연(s)',
  'pages.k8s.forms.workload.container.probe.initialDelay.min':
    '초기 지연의 최솟값은 0입니다',
  'pages.k8s.forms.workload.container.probe.initialDelay.description':
    '컨테이너 시작 후 프로브 시작 전까지의 지연 시간입니다.',
  'pages.k8s.forms.workload.container.probe.timeout': '타임아웃(s)',
  'pages.k8s.forms.workload.container.probe.timeout.min':
    '타임아웃의 최솟값은 0입니다',
  'pages.k8s.forms.workload.container.probe.timeout.description':
    '프로브의 타임아웃입니다. 프로브가 타임아웃되면 점검은 실패로 간주됩니다. 정수여야 하며 최솟값은 0입니다.',
  'pages.k8s.forms.workload.container.probe.period': '점검 간격(s)',
  'pages.k8s.forms.workload.container.probe.period.min':
    '점검 간격의 최솟값은 1입니다',
  'pages.k8s.forms.workload.container.probe.period.description':
    '점검을 수행하는 간격입니다. 정수여야 하며 최솟값은 1입니다.',
  'pages.k8s.forms.workload.container.probe.successThreshold': '성공 임계값',
  'pages.k8s.forms.workload.container.probe.successThreshold.min':
    '성공 임계값의 최솟값은 1입니다',
  'pages.k8s.forms.workload.container.probe.successThreshold.description':
    '점검 실패 후 다시 성공으로 간주되는 데 필요한 최소 연속 성공 횟수입니다. 최솟값은 1입니다. Liveness 프로브와 Startup 프로브에서는 이 값이 1이어야 합니다.',
  'pages.k8s.forms.workload.container.probe.failureThreshold': '실패 임계값',
  'pages.k8s.forms.workload.container.probe.failureThreshold.min':
    '실패 임계값의 최솟값은 1입니다',
  'pages.k8s.forms.workload.container.probe.failureThreshold.description':
    '점검 성공 후 다시 실패로 간주되는 데 필요한 최소 연속 실패 횟수입니다. 최솟값은 1입니다.',
  'pages.k8s.forms.workload.container.probe.timing.required':
    '{label}을(를) 입력해 주세요',
  'pages.k8s.forms.workload.container.probe.command.placeholder': '예: cat',
  'pages.k8s.forms.workload.container.probe.command.help':
    '한 항목에 명령의 인자 하나를 입력합니다. 예: cat, /tmp/healthy.',
  'pages.k8s.forms.workload.container.probe.remove': '프로브 제거',
  'pages.k8s.forms.workload.container.probe.add': '프로브 추가',
  'pages.k8s.forms.workload.container.security.capability.delete':
    '{label} 케이퍼빌리티 삭제',
  'pages.k8s.forms.workload.container.security.access': '액세스 제어',
  'pages.k8s.forms.workload.container.security.privileged.description':
    '호스트의 root 사용자로 컨테이너 프로세스를 실행합니다.',
  'pages.k8s.forms.workload.container.security.allowPrivilegeEscalation':
    '권한 상승 허용',
  'pages.k8s.forms.workload.container.security.allowPrivilegeEscalation.description':
    '컨테이너 프로세스가 부모 프로세스보다 많은 권한을 획득하는 것을 허용합니다. 특권 모드가 활성화되어 있으면 이 옵션도 기본적으로 활성화됩니다.',
  'pages.k8s.forms.workload.container.security.readOnlyRootFilesystem':
    '루트 디렉터리 읽기 전용',
  'pages.k8s.forms.workload.container.security.readOnlyRootFilesystem.description':
    '컨테이너 파일 시스템의 루트 디렉터리를 읽기 전용으로 설정합니다.',
  'pages.k8s.forms.workload.container.security.userGroup': '사용자와 그룹',
  'pages.k8s.forms.workload.container.security.runAsNonRoot':
    'root 이외의 사용자로만 실행',
  'pages.k8s.forms.workload.container.security.runAsNonRoot.description':
    '컨테이너를 시작하기 전에 root 사용자로 실행되는지 확인합니다. root 사용자로 실행되면 컨테이너를 시작하지 않습니다.',
  'pages.k8s.forms.workload.container.security.runAsUser.placeholder':
    '사용자 ID를 입력해 주세요',
  'pages.k8s.forms.workload.container.security.runAsUser.help':
    '컨테이너 프로세스의 진입점을 실행하는 UID입니다. 기본값은 이미지 메타데이터에 지정된 UID입니다.',
  'pages.k8s.forms.workload.container.security.group': '그룹',
  'pages.k8s.forms.workload.container.security.runAsGroup.placeholder':
    '그룹 ID를 입력해 주세요',
  'pages.k8s.forms.workload.container.security.runAsGroup.help':
    '컨테이너 프로세스의 진입점을 실행하는 GID입니다. 기본값은 컨테이너 런타임의 기본 GID입니다.',
  'pages.k8s.forms.workload.container.security.seLinux': 'SELinux 컨텍스트',
  'pages.k8s.forms.workload.container.security.seLinux.level': '레벨',
  'pages.k8s.forms.workload.container.security.seLinux.level.placeholder':
    'SELinux 레벨을 입력해 주세요',
  'pages.k8s.forms.workload.container.security.seLinux.role.placeholder':
    'SELinux 롤을 입력해 주세요',
  'pages.k8s.forms.workload.container.security.seLinux.type.placeholder':
    'SELinux 유형을 입력해 주세요',
  'pages.k8s.forms.workload.container.security.seLinux.user.placeholder':
    'SELinux 사용자를 입력해 주세요',
  'pages.k8s.forms.workload.container.security.capabilities': '케이퍼빌리티',
  'pages.k8s.forms.workload.container.security.capabilities.add.placeholder':
    '예: NET_ADMIN',
  'pages.k8s.forms.workload.container.security.capabilities.drop.placeholder':
    '예: ALL',
  'pages.k8s.forms.workload.container.security.seccomp': 'Seccomp 프로파일',
  'pages.k8s.forms.workload.container.security.seccomp.type': '프로파일 유형',
  'pages.k8s.forms.workload.container.security.seccomp.type.placeholder':
    'Seccomp 유형을 선택해 주세요',
  'pages.k8s.forms.workload.container.security.seccomp.localhost':
    '로컬 프로파일 경로',
  'pages.k8s.forms.workload.container.security.seccomp.localhost.required':
    '로컬 프로파일 경로를 입력해 주세요',
  'pages.k8s.forms.workload.container.security.seccomp.localhost.placeholder':
    '예: profiles/audit.json',
  'pages.k8s.forms.workload.container.security.seccomp.help':
    'RuntimeDefault는 컨테이너 런타임의 기본 설정을 사용합니다. Localhost는 노드에 있는 설정 파일 경로를 입력해야 합니다.',
  'pages.k8s.forms.workload.step.pod': 'Pod 설정',
  'pages.k8s.forms.workload.selectField': '{label}을(를) 선택해 주세요',
  'pages.k8s.forms.workload.listSeparator': ',',
  'pages.k8s.forms.workload.metadata.description':
    '리소스에 메타데이터를 추가합니다',
  'pages.k8s.forms.workload.check.containersRequired':
    '먼저 컨테이너를 추가하고 컨테이너 이름과 이미지를 입력해 주세요',
  'pages.k8s.forms.workload.check.workerContainerRequired':
    '워크 컨테이너를 최소 1개 추가해 주세요',
  'pages.k8s.forms.workload.check.containerNameDuplicate':
    '컨테이너 이름은 중복될 수 없습니다',
  'pages.k8s.forms.workload.check.nameNamespaceRequired':
    '먼저 이름과 네임스페이스를 입력해 주세요',
  'pages.k8s.forms.workload.yaml.invalid':
    'YAML 형식이 올바르지 않습니다. 확인한 후 다시 시도해 주세요',
  'pages.k8s.forms.workload.yaml.invalidObject':
    'YAML 내용은 유효한 리소스 객체여야 합니다',
  'pages.k8s.forms.workload.termination.title': 'Pod 그레이스풀 종료',
  'pages.k8s.forms.workload.termination.enable': 'Pod 그레이스풀 종료 사용',
  'pages.k8s.forms.workload.termination.tip':
    '컨테이너 종료 전 대기 시간을 설정합니다. 시간이 지나면 컨테이너가 강제 종료됩니다.',
  'pages.k8s.forms.workload.termination.description':
    '컨테이너 종료 전 대기 시간을 설정합니다.',
  'pages.k8s.forms.workload.termination.config': '종료 설정',
  'pages.k8s.forms.workload.termination.gracePeriod': '종료 유예 시간(s)',
  'pages.k8s.forms.workload.termination.gracePeriod.required':
    '종료 유예 시간을 입력해 주세요',
  'pages.k8s.forms.workload.podMetadata.tip':
    'Pod 레플리카에 메타데이터를 추가합니다.',
  'pages.k8s.forms.workload.node.role.controlPlane': '컨트롤 플레인 노드',
  'pages.k8s.forms.workload.node.role.worker': '워커 노드',
  'pages.k8s.forms.workload.node.status.unschedulable': '스케줄링 금지됨',
  'pages.k8s.forms.workload.node.assign': '노드 지정',
  'pages.k8s.forms.workload.node.assign.description':
    '레플리카를 특정 노드에 할당합니다.',
  'pages.k8s.forms.workload.node.select': '노드 선택',
  'pages.k8s.forms.workload.node.select.description':
    'Pod 레플리카를 특정 노드에 할당합니다. 레이블으로 노드를 선택하거나 직접 노드를 지정할 수 있습니다',
  'pages.k8s.forms.workload.node.selector.add': '노드 셀렉터 추가',
  'pages.k8s.forms.workload.node.selector.delete': '노드 셀렉터 삭제',
  'pages.k8s.forms.workload.node.selector.keyFirst':
    '기존 노드 셀렉터의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.workload.scheduling.label': 'Pod 스케줄링 규칙',
  'pages.k8s.forms.workload.scheduling.tip':
    'Pod 레플리카를 노드에 스케줄링하는 규칙을 설정합니다',
  'pages.k8s.forms.workload.scheduling.default': '기본 규칙',
  'pages.k8s.forms.workload.scheduling.default.description':
    '기본 규칙에 따라 Pod 레플리카를 노드에 스케줄링합니다.',
  'pages.k8s.forms.workload.scheduling.spread': '분산 스케줄링',
  'pages.k8s.forms.workload.scheduling.spread.description':
    '가능한 한 Pod 레플리카를 서로 다른 노드에 스케줄링합니다.',
  'pages.k8s.forms.workload.scheduling.centralized': '집중 스케줄링',
  'pages.k8s.forms.workload.scheduling.centralized.description':
    '가능한 한 Pod 레플리카를 같은 노드에 스케줄링합니다.',
  'pages.k8s.forms.workload.scheduling.custom': '사용자 지정 규칙',
  'pages.k8s.forms.workload.scheduling.custom.description':
    '사용자 지정 규칙에 따라 Pod 레플리카를 노드에 스케줄링합니다.',
  'pages.k8s.forms.workload.scheduling.type.affinity': '대상과 함께 스케줄링',
  'pages.k8s.forms.workload.scheduling.type.antiAffinity':
    '대상과 멀어지게 스케줄링',
  'pages.k8s.forms.workload.scheduling.strategy.preferred': '가능한 한 매칭',
  'pages.k8s.forms.workload.scheduling.strategy.required':
    '정책을 선택해 주세요',
  'pages.k8s.forms.workload.scheduling.strategy.must': '반드시 매칭',
  'pages.k8s.forms.workload.scheduling.target.required': '대상을 선택해 주세요',
  'pages.k8s.forms.workload.scheduling.target.empty': '대상 없음',
  'pages.k8s.forms.workload.scheduling.clearRule':
    '사용자 지정 스케줄링 규칙 비우기',
  'pages.k8s.forms.workload.podSecurity.title': 'Pod 시큐리티 컨텍스트',
  'pages.k8s.forms.workload.podSecurity.enable': 'Pod 시큐리티 컨텍스트 사용',
  'pages.k8s.forms.workload.podSecurity.tip':
    'Pod 시큐리티 컨텍스트와 컨테이너 시큐리티 컨텍스트에 모두 사용자, 그룹, SELinux 컨텍스트가 설정되어 있으면 컨테이너 시큐리티 컨텍스트의 설정이 Pod 시큐리티 컨텍스트의 설정을 덮어씁니다.',
  'pages.k8s.forms.workload.podSecurity.description':
    'Pod의 권한 설정을 사용자 지정합니다.',
  'pages.k8s.forms.workload.podSecurity.userAndGroup': '사용자와 그룹',
  'pages.k8s.forms.workload.podSecurity.runAsNonRoot':
    'root 이외의 사용자로만 실행',
  'pages.k8s.forms.workload.podSecurity.runAsNonRoot.tip':
    '컨테이너를 시작하기 전에 root 사용자로 실행되는지 확인합니다. root 사용자로 실행되면 컨테이너를 시작하지 않습니다',
  'pages.k8s.forms.workload.podSecurity.runAsUser.tip':
    '컨테이너 프로세스의 진입점을 실행하는 UID입니다. 기본값은 이미지 메타데이터에 지정된 UID입니다',
  'pages.k8s.forms.workload.podSecurity.runAsUser.placeholder':
    '사용자 ID를 입력해 주세요',
  'pages.k8s.forms.workload.podSecurity.runAsGroup': '그룹',
  'pages.k8s.forms.workload.podSecurity.runAsGroup.tip':
    '컨테이너 프로세스의 진입점을 실행하는 GID입니다. 기본값은 컨테이너 런타임의 기본 GID입니다',
  'pages.k8s.forms.workload.podSecurity.runAsGroup.placeholder':
    '그룹 ID를 입력해 주세요',
  'pages.k8s.forms.workload.podSecurity.fsGroup': '파일 시스템 그룹',
  'pages.k8s.forms.workload.podSecurity.fsGroup.tip':
    '볼륨 마운트 시 사용하는 FSGroup입니다.',
  'pages.k8s.forms.workload.podSecurity.fsGroup.placeholder':
    '파일 시스템 그룹 ID를 입력해 주세요',
  'pages.k8s.forms.workload.podSecurity.supplementalGroupsPolicy':
    '추가 그룹 정책',
  'pages.k8s.forms.workload.podSecurity.supplementalGroupsPolicy.tip':
    'Kubernetes 1.35 GA입니다. Strict는 명시적으로 선언된 그룹만 추가하여 이미지 /etc/group의 암시적 그룹이 볼륨 권한에 영향을 주지 않게 합니다.',
  'pages.k8s.forms.workload.podSecurity.supplementalGroupsPolicy.placeholder':
    '기본값 Merge',
  'pages.k8s.forms.workload.podSecurity.supplementalGroups': '추가 그룹',
  'pages.k8s.forms.workload.podSecurity.supplementalGroups.tip':
    '여러 GID는 쉼표 또는 줄바꿈으로 구분할 수 있습니다.',
  'pages.k8s.forms.workload.podSecurity.supplementalGroups.placeholder':
    '예: 3000,4000',
  'pages.k8s.forms.workload.podSecurity.seLinux': 'SELinux 컨텍스트',
  'pages.k8s.forms.workload.podSecurity.seLinux.level': '레벨',
  'pages.k8s.forms.workload.podSecurity.seLinux.level.placeholder':
    'SELinux 레벨을 입력해 주세요',
  'pages.k8s.forms.workload.podSecurity.seLinux.role.placeholder':
    'SELinux 롤을 입력해 주세요',
  'pages.k8s.forms.workload.podSecurity.seLinux.type.placeholder':
    'SELinux 유형을 입력해 주세요',
  'pages.k8s.forms.workload.podSecurity.seLinux.user.placeholder':
    'SELinux 사용자를 입력해 주세요',
  'pages.k8s.forms.workload.updateStrategy.tip':
    '워크로드가 Pod 레플리카를 업데이트할 때 사용하는 정책을 설정합니다',
  'pages.k8s.forms.workload.updateStrategy.rolling': '롤링 업데이트(권장)',
  'pages.k8s.forms.workload.updateStrategy.rolling.description':
    '새 Pod 레플리카로 이전 Pod 레플리카를 순차적으로 교체합니다. 업그레이드 중에도 트래픽은 새 Pod 레플리카와 이전 Pod 레플리카에 분산되어 서비스가 중단되지 않습니다.',
  'pages.k8s.forms.workload.updateStrategy.recreate': '일괄 업데이트',
  'pages.k8s.forms.workload.updateStrategy.recreate.description':
    '이전 Pod 레플리카를 모두 삭제한 뒤 새 Pod 레플리카를 생성합니다. 업그레이드 중에는 서비스가 중단됩니다.',
  'pages.k8s.forms.workload.updateStrategy.onDelete': 'Pod 삭제 시 업데이트',
  'pages.k8s.forms.workload.updateStrategy.onDelete.description':
    '직접 Pod 레플리카를 삭제해야 업데이트됩니다.',
  'pages.k8s.forms.workload.updateStrategy.rollingSettings':
    '롤링 업데이트 설정',
  'pages.k8s.forms.workload.updateStrategy.maxUnavailable':
    '최대 사용 불가 Pod 수',
  'pages.k8s.forms.workload.updateStrategy.maxUnavailable.extra':
    '업데이트 중 허용되는 사용 불가 Pod 레플리카의 최대 수 또는 비율입니다.',
  'pages.k8s.forms.workload.updateStrategy.maxUnavailable.required':
    '최대 사용 불가 Pod 수를 입력해 주세요',
  'pages.k8s.forms.workload.updateStrategy.intOrPercent':
    '정수 또는 백분율을 입력해 주세요. 예: 1 또는 25%',
  'pages.k8s.forms.workload.updateStrategy.maxSurge': '최대 초과 Pod 수',
  'pages.k8s.forms.workload.updateStrategy.maxSurge.tip':
    '업데이트 중 허용되는 초과 Pod 레플리카의 최대 수 또는 비율입니다',
  'pages.k8s.forms.workload.updateStrategy.maxSurge.required':
    '최대 초과 Pod 수를 입력해 주세요',
  'pages.k8s.forms.workload.updateStrategy.minReadySeconds':
    'Pod 준비 최소 실행 시간(s)',
  'pages.k8s.forms.workload.updateStrategy.minReadySeconds.extra':
    'Pod 레플리카가 준비된 것으로 간주되는 데 필요한 최소 안정 실행 시간입니다.',
  'pages.k8s.forms.workload.updateStrategy.minReadySeconds.required':
    'Pod 준비 최소 실행 시간을 입력해 주세요',
  'pages.k8s.forms.workload.updateStrategy.partition': 'Pod 레플리카 분할 순번',
  'pages.k8s.forms.workload.updateStrategy.partition.extra':
    '분할 순번을 설정하여 Pod 레플리카를 두 그룹으로 나눕니다. StatefulSet 업데이트 시 순번이 분할 순번 이상인 Pod 레플리카만 업데이트됩니다.',
  'pages.k8s.forms.workload.updateStrategy.partition.required':
    'Pod 레플리카 분할 순번을 입력해 주세요',
  'pages.k8s.forms.workload.storage.type.emptyDir': '임시 볼륨',
  'pages.k8s.forms.workload.storage.type.hostPath': 'HostPath 볼륨',
  'pages.k8s.forms.workload.storage.mountMode.readWrite': '읽기/쓰기',
  'pages.k8s.forms.workload.storage.mountMode.none': '마운트 안 함',
  'pages.k8s.forms.workload.storage.mountMode.placeholder':
    '마운트 방식을 선택해 주세요',
  'pages.k8s.forms.workload.storage.defaultStorageClass':
    '기본 스토리지 클래스',
  'pages.k8s.forms.workload.storage.subPath.invalid':
    '절대 경로 또는 상대 경로를 입력해 주세요. ..는 포함할 수 없습니다',
  'pages.k8s.forms.workload.storage.mountPath.required':
    '마운트 경로를 입력해 주세요',
  'pages.k8s.forms.workload.storage.absolutePath':
    '/로 시작하는 절대 경로를 입력해 주세요',
  'pages.k8s.forms.workload.storage.mountPath.incomplete':
    '마운트 경로 설정을 완성해 주세요',
  'pages.k8s.forms.workload.storage.volumeClaimTemplate.add.description':
    '퍼시스턴트 볼륨 클레임 템플릿을 추가하여 StatefulSet의 각 Pod에 퍼시스턴트 볼륨을 마운트합니다',
  'pages.k8s.forms.workload.storage.volumeClaimTemplate.add':
    '퍼시스턴트 볼륨 클레임 템플릿 추가',
  'pages.k8s.forms.workload.storage.volumeClaimTemplate':
    '퍼시스턴트 볼륨 클레임 템플릿',
  'pages.k8s.forms.workload.storage.volume.mount.description':
    '컨테이너에 퍼시스턴트 볼륨, 임시 볼륨 또는 HostPath 볼륨을 마운트합니다',
  'pages.k8s.forms.workload.storage.volume.mount': '볼륨 마운트',
  'pages.k8s.forms.workload.storage.config.mount.description':
    '컨테이너에 ConfigMap 또는 Secret을 마운트합니다',
  'pages.k8s.forms.workload.storage.config.mount':
    'ConfigMap 또는 Secret 마운트',
  'pages.k8s.forms.workload.storage.pvc.required':
    '퍼시스턴트 볼륨 클레임을 선택해 주세요',
  'pages.k8s.forms.workload.storage.pvc.description':
    '퍼시스턴트 볼륨 클레임으로 생성된 퍼시스턴트 볼륨을 컨테이너에 마운트합니다',
  'pages.k8s.forms.workload.storage.pvc.select': '퍼시스턴트 볼륨 클레임 선택',
  'pages.k8s.forms.workload.storage.configResource.required':
    '{label}을(를) 선택해 주세요.',
  'pages.k8s.forms.workload.storage.configResource.description':
    '{label}을(를) 컨테이너에 마운트합니다.',
  'pages.k8s.forms.workload.storage.configResource.select': '{label} 선택',
  'pages.k8s.forms.workload.storage.hostPath.info':
    'HostPath 볼륨을 사용하여 호스트 파일 시스템의 파일이나 디렉터리를 컨테이너에 마운트합니다.',
  'pages.k8s.forms.workload.storage.volumeName': '볼륨 이름',
  'pages.k8s.forms.workload.storage.volumeName.maxLength':
    '볼륨 이름은 최대 63자입니다',
  'pages.k8s.forms.workload.storage.volumeName.pattern':
    '볼륨 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.workload.storage.hostPath': '호스트 경로',
  'pages.k8s.forms.workload.storage.hostPath.required':
    '호스트 경로를 입력해 주세요',
  'pages.k8s.forms.workload.storage.sizeLimit': '용량 상한',
  'pages.k8s.forms.workload.storage.sizeLimit.required':
    '용량 상한을 입력해 주세요',
  'pages.k8s.forms.workload.storage.sizeLimit.tip':
    '현재 스토리지 볼륨의 용량 상한을 설정합니다. 기본값은 200Mi이며 최대 2Gi를 초과할 수 없습니다',
  'pages.k8s.forms.workload.storage.quantity.invalid':
    '올바른 용량을 입력해 주세요. 예: 200Mi 또는 2Gi',
  'pages.k8s.forms.workload.storage.quantity.placeholder': '예: 200Mi 또는 2Gi',
  'pages.k8s.forms.workload.storage.pvcPrefix': 'PVC 이름 접두사',
  'pages.k8s.forms.workload.storage.pvcPrefix.tip':
    '퍼시스턴트 볼륨 클레임 이름의 접두사입니다. 접두사에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 소문자 또는 숫자로 시작하고 끝나야 하며 최대 253자입니다',
  'pages.k8s.forms.workload.storage.pvcPrefix.required':
    'PVC 이름 접두사를 입력해 주세요',
  'pages.k8s.forms.workload.storage.pvcPrefix.maxLength':
    'PVC 이름 접두사는 최대 253자입니다',
  'pages.k8s.forms.workload.storage.pvcPrefix.pattern':
    'PVC 이름 접두사에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.workload.storage.storageClass.tip':
    '스토리지 클래스를 선택하여 특정 종류의 볼륨을 생성합니다',
  'pages.k8s.forms.workload.storage.storageClass.required':
    '스토리지 클래스를 선택해 주세요',
  'pages.k8s.forms.workload.storage.storageClass.empty':
    '사용 가능한 스토리지 클래스를 찾지 못했습니다',
  'pages.k8s.forms.workload.storage.accessMode.tip':
    '스토리지 클래스가 지원하는 하나 이상의 액세스 모드를 선택해 주세요',
  'pages.k8s.forms.workload.storage.volumeCapacity': '볼륨 용량',
  'pages.k8s.forms.workload.storage.volumeCapacity.required':
    '볼륨 용량을 입력해 주세요',
  'pages.k8s.forms.workload.storage.subPath.title': '서브경로 지정',
  'pages.k8s.forms.workload.storage.subPath.description':
    '컨테이너에 마운트할 볼륨의 서브경로를 지정합니다.',
  'pages.k8s.forms.workload.storage.subPath': '서브경로',
  'pages.k8s.forms.workload.storage.containersFirst':
    '먼저 컨테이너를 추가해 주세요',
  'pages.k8s.forms.workload.storage.mountPath': '마운트 경로',
  'pages.k8s.forms.workload.storage.key.required': '키를 선택해 주세요',
  'pages.k8s.forms.workload.storage.path.required': '경로를 입력해 주세요',
  'pages.k8s.forms.workload.storage.relativePath.required':
    '상대 경로를 사용해 주세요.',
  'pages.k8s.forms.workload.storage.relativePath': '상대 경로',
  'pages.k8s.forms.workload.storage.keyPath.delete': '키 매핑 삭제',
  'pages.k8s.forms.workload.storage.specificKeys': '특정 키 선택',
  'pages.k8s.forms.workload.storage.specificKeys.description':
    '컨테이너에 마운트할 특정 키를 선택합니다',
  'pages.k8s.forms.workload.storage.volumeType': '볼륨 유형',
  'pages.k8s.forms.workload.storage.volumeTypeOf': '볼륨 유형: {type}',
  'pages.k8s.forms.workload.storage.mount.readWrite': '(읽기/쓰기)',
  'pages.k8s.forms.workload.storage.mount.subPath': '· 서브경로: {subPath}',
  'pages.k8s.forms.workload.storage.delete': '스토리지 설정 삭제',
  'pages.k8s.forms.workload.storage.edit': '스토리지 설정 편집',
  'pages.k8s.forms.job.title': '잡 생성',
  'pages.k8s.forms.job.step.strategy': '정책 설정',
  'pages.k8s.forms.job.restartPolicy': '재시작 정책',
  'pages.k8s.forms.job.restartPolicy.required': '재시작 정책을 선택해 주세요',
  'pages.k8s.forms.job.restartPolicy.never': 'Pod 재생성',
  'pages.k8s.forms.job.restartPolicy.onFailure': '컨테이너 재시작',
  'pages.k8s.forms.job.backoffLimit': '최대 재시도 횟수',
  'pages.k8s.forms.job.backoffLimit.extra':
    '잡이 실패로 표시되기 전까지의 최대 재시도 횟수입니다. 기본값은 6입니다.',
  'pages.k8s.forms.job.backoffLimit.placeholder':
    '최대 재시도 횟수를 입력해 주세요',
  'pages.k8s.forms.job.completions': '완료 Pod 수',
  'pages.k8s.forms.job.completions.extra':
    '잡이 완료로 표시되는 데 필요한 정상 실행 Pod 수입니다.',
  'pages.k8s.forms.job.completions.placeholder': '완료 Pod 수를 입력해 주세요',
  'pages.k8s.forms.job.parallelism': '병렬 Pod 수',
  'pages.k8s.forms.job.parallelism.extra': '병렬로 실행되는 Pod 수입니다.',
  'pages.k8s.forms.job.parallelism.placeholder': '병렬 Pod 수를 입력해 주세요',
  'pages.k8s.forms.job.activeDeadlineSeconds': '최대 실행 시간(s)',
  'pages.k8s.forms.job.activeDeadlineSeconds.extra':
    '잡의 최대 실행 시간입니다. 최대 실행 시간에 도달하면 잡이 종료됩니다.',
  'pages.k8s.forms.job.activeDeadlineSeconds.placeholder':
    '최대 실행 시간을 입력해 주세요',
  'pages.k8s.forms.cronjob.title': 'CronJob 생성',
  'pages.k8s.forms.cronjob.project': '프로젝트',
  'pages.k8s.forms.cronjob.project.tip':
    '프로젝트는 리소스를 그룹으로 관리하고 사용자별 리소스 관리 권한을 제어하는 데 사용됩니다',
  'pages.k8s.forms.cronjob.schedule': '스케줄',
  'pages.k8s.forms.cronjob.schedule.tip':
    'CronJob의 스케줄을 설정합니다. Kubernetes는 CronJob의 시간대 설정에 따라 이 스케줄을 해석합니다',
  'pages.k8s.forms.cronjob.schedule.required':
    '스케줄을 선택하거나 입력해 주세요',
  'pages.k8s.forms.cronjob.schedule.invalid':
    '올바른 cron 표현식을 입력해 주세요. 예: */5 * * * * 또는 @hourly',
  'pages.k8s.forms.cronjob.schedule.placeholder':
    'cron 표현식을 선택하거나 입력해 주세요. 예: */5 * * * *',
  'pages.k8s.forms.cronjob.schedule.quickPick': '{label}({value})',
  'pages.k8s.forms.cronjob.schedule.everyMinute': '매분',
  'pages.k8s.forms.cronjob.schedule.every5Minutes': '5분마다',
  'pages.k8s.forms.cronjob.schedule.hourly': '매시간',
  'pages.k8s.forms.cronjob.schedule.daily': '매일',
  'pages.k8s.forms.cronjob.schedule.weekly': '매주',
  'pages.k8s.forms.cronjob.startingDeadline': '최대 시작 지연 시간(s)',
  'pages.k8s.forms.cronjob.startingDeadline.tip':
    '어떤 이유로 인해 예정대로 잡을 시작하지 못했을 때의 시작 최대 지연 시간입니다',
  'pages.k8s.forms.cronjob.startingDeadline.placeholder':
    '최대 시작 지연 시간을 입력해 주세요',
  'pages.k8s.forms.cronjob.successfulHistory': '성공 잡 보존 수',
  'pages.k8s.forms.cronjob.successfulHistory.tip':
    '보존할 수 있는 성공 잡의 수입니다. 기본값은 3입니다',
  'pages.k8s.forms.cronjob.successfulHistory.placeholder':
    '성공 잡 보존 수를 입력해 주세요',
  'pages.k8s.forms.cronjob.failedHistory': '실패 잡 보존 수',
  'pages.k8s.forms.cronjob.failedHistory.tip':
    '보존할 수 있는 실패 잡의 수입니다. 기본값은 1입니다',
  'pages.k8s.forms.cronjob.failedHistory.placeholder':
    '실패 잡 보존 수를 입력해 주세요',
  'pages.k8s.forms.cronjob.concurrency.tip':
    'CronJob이 생성한 여러 잡이 겹칠 때 시스템이 취하는 정책입니다',
  'pages.k8s.forms.cronjob.concurrency.required':
    '동시 실행 정책을 선택해 주세요',
  'pages.k8s.forms.cronjob.concurrency.allow': '동시 실행 허용',
  'pages.k8s.forms.cronjob.concurrency.forbid': '새 잡 건너뛰기',
  'pages.k8s.forms.cronjob.concurrency.replace': '이전 잡 교체',
  'pages.k8s.forms.cronjob.timeZone': '시간대',
  'pages.k8s.forms.cronjob.timeZone.tip':
    'Kubernetes CronJob의 spec.timeZone에 해당합니다. 입력하지 않으면 클러스터 컨트롤러가 기본 시간대를 사용합니다',
  'pages.k8s.forms.cronjob.timeZone.placeholder': '예: Asia/Shanghai',
  'pages.k8s.forms.shared.input.placeholder': '입력해 주세요',
  'pages.k8s.forms.shared.prevStep': '이전 단계',
  'pages.k8s.forms.shared.nextStep': '다음 단계',
  'pages.k8s.forms.shared.toggleYamlMode': 'YAML 편집 모드 전환',
  'pages.k8s.forms.shared.metadata.description':
    '리소스에 레이블과 어노테이션을 추가합니다(선택)',
  'pages.k8s.forms.editRegistry.serviceSettings': '서비스 설정 편집',
  'pages.k8s.forms.editRegistry.serviceExternalAccess': '외부 액세스 편집',
  'pages.k8s.forms.editRegistry.ingressRules': '라우팅 규칙 편집',
  'pages.k8s.forms.editRegistry.ingressAnnotations': '어노테이션 편집',
  'pages.k8s.forms.editRegistry.pvcExpand': '확장',
  'pages.k8s.forms.editRegistry.pvcClone': '복제',
  'pages.k8s.forms.editRegistry.storageClassDefault': '기본 설정 / 해제',
  'pages.k8s.forms.editRegistry.storageClassExpansion': '볼륨 확장 허용',
  'pages.k8s.forms.serviceaccount.title': '서비스 어카운트 생성',
  'pages.k8s.forms.serviceaccount.name.length': '이름 길이는 1~63자여야 합니다',
  'pages.k8s.forms.serviceaccount.name.pattern':
    '이름에는 소문자, 숫자, 하이픈만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.serviceaccount.metadata.keyRequired':
    '{title}의 키를 입력해 주세요',
  'pages.k8s.forms.serviceaccount.metadata.keyDuplicate':
    '{title}의 키는 중복될 수 없습니다',
  'pages.k8s.forms.serviceaccount.imagePullSecrets': '이미지 풀 Secret',
  'pages.k8s.forms.serviceaccount.imagePullSecrets.extra':
    'Pod가 이 서비스 어카운트를 사용하면 기본적으로 이 Secret들로 이미지를 가져옵니다. 이름을 직접 입력할 수도 있습니다.',
  'pages.k8s.forms.serviceaccount.imagePullSecrets.placeholder':
    'Secret 이름을 선택하거나 입력해 주세요',
  'pages.k8s.forms.serviceaccount.imagePullSecrets.invalid':
    '이미지 풀 Secret 이름이 올바르지 않습니다: {name}',
  'pages.k8s.forms.hpa.title': 'HPA 생성',
  'pages.k8s.forms.hpa.step.target': '스케일 대상',
  'pages.k8s.forms.hpa.step.metrics': '스케일링 메트릭',
  'pages.k8s.forms.hpa.step.behavior': '동작 정책',
  'pages.k8s.forms.hpa.metadata.description':
    'HPA 리소스에 메타데이터를 추가합니다',
  'pages.k8s.forms.hpa.error.metricLabel': '메트릭 {index}',
  'pages.k8s.forms.hpa.error.resourceName':
    '{label}: 리소스 이름을 선택해 주세요',
  'pages.k8s.forms.hpa.error.container':
    '{label}: 컨테이너 이름을 입력해 주세요',
  'pages.k8s.forms.hpa.error.metricName':
    '{label}: 메트릭 이름을 입력해 주세요',
  'pages.k8s.forms.hpa.error.describedObject':
    '{label}: 객체 API 버전, 유형, 이름을 모두 입력해 주세요',
  'pages.k8s.forms.hpa.error.averageUtilization':
    '{label}: 평균 사용률을 입력해 주세요',
  'pages.k8s.forms.hpa.error.averageValue':
    '{label}: 평균 목표값을 입력해 주세요',
  'pages.k8s.forms.hpa.error.value': '{label}: 목표값을 입력해 주세요',
  'pages.k8s.forms.hpa.error.nameNamespace':
    '이름과 네임스페이스를 입력해 주세요',
  'pages.k8s.forms.hpa.error.target': '스케일 대상을 모두 입력해 주세요',
  'pages.k8s.forms.hpa.error.policiesRequired':
    '{label}: 스케일링 정책을 최소 1개 추가해 주세요',
  'pages.k8s.forms.hpa.errorSeparator': ',',
  'pages.k8s.forms.hpa.target.pick': '워크로드 선택',
  'pages.k8s.forms.hpa.target.pick.description':
    '현재 네임스페이스에서 HPA가 레플리카 수를 관리할 워크로드를 선택합니다.',
  'pages.k8s.forms.hpa.target.repick': '다시 선택',
  'pages.k8s.forms.hpa.target.namespaceFirst':
    '먼저 네임스페이스를 선택해 주세요',
  'pages.k8s.forms.hpa.target.description':
    '현재 네임스페이스에서 워크로드를 선택해 자동으로 채우거나, scale 서브리소스를 구현하는 다른 객체를 직접 입력할 수도 있습니다.',
  'pages.k8s.forms.hpa.target.workload': '대상 워크로드',
  'pages.k8s.forms.hpa.target.hint':
    '같은 네임스페이스에서 HPA가 참조할 수 있는 워크로드를 선택합니다. 이름은 scaleTargetRef에 기록됩니다.',
  'pages.k8s.forms.hpa.targetType': '대상 유형',
  'pages.k8s.forms.hpa.targetType.required': '대상 유형을 선택해 주세요',
  'pages.k8s.forms.hpa.targetName': '대상 이름',
  'pages.k8s.forms.hpa.targetName.required': '대상 이름을 입력해 주세요',
  'pages.k8s.forms.hpa.targetApiVersion': '대상 API 버전',
  'pages.k8s.forms.hpa.targetApiVersion.required':
    '대상 API 버전을 입력해 주세요',
  'pages.k8s.forms.hpa.targetApiVersion.tooltip':
    '워크로드를 선택하면 자동으로 채워집니다. scale 서브리소스를 구현하는 다른 객체를 참조할 때는 직접 조정할 수 있습니다.',
  'pages.k8s.forms.hpa.apiVersion.placeholder': '예: apps/v1',
  'pages.k8s.forms.hpa.metricType': '메트릭 유형',
  'pages.k8s.forms.hpa.metricType.required': '메트릭 유형을 선택해 주세요',
  'pages.k8s.forms.hpa.metricType.Resource': '리소스 메트릭',
  'pages.k8s.forms.hpa.metricType.ContainerResource': '컨테이너 리소스 메트릭',
  'pages.k8s.forms.hpa.metricType.Pods': 'Pod 메트릭',
  'pages.k8s.forms.hpa.metricType.Object': '객체 메트릭',
  'pages.k8s.forms.hpa.metricType.External': '외부 메트릭',
  'pages.k8s.forms.hpa.metricType.Resource.description':
    'Pod의 CPU 또는 메모리 리소스 사용량에 따라 스케일링을 트리거합니다.',
  'pages.k8s.forms.hpa.metricType.ContainerResource.description':
    '지정한 컨테이너의 CPU 또는 메모리 리소스 사용량에 따라 스케일링을 트리거합니다.',
  'pages.k8s.forms.hpa.metricType.Pods.description':
    '각 Pod가 보고하는 사용자 지정 메트릭의 평균값에 따라 스케일링을 트리거합니다.',
  'pages.k8s.forms.hpa.metricType.Object.description':
    '지정한 Kubernetes 객체의 메트릭에 따라 스케일링을 트리거합니다.',
  'pages.k8s.forms.hpa.metricType.External.description':
    '클러스터 외부 시스템이 제공하는 메트릭에 따라 스케일링을 트리거합니다.',
  'pages.k8s.forms.hpa.metric': '메트릭',
  'pages.k8s.forms.hpa.metric.title': '메트릭 {index} · {type}',
  'pages.k8s.forms.hpa.metric.description.empty':
    '메트릭 출처를 선택한 뒤 목표값을 설정합니다.',
  'pages.k8s.forms.hpa.metric.delete': '스케일링 메트릭 삭제',
  'pages.k8s.forms.hpa.metric.add': '메트릭 추가',
  'pages.k8s.forms.hpa.metrics.description':
    '최소 1개의 메트릭을 설정합니다. 출처에 따라 resource, containerResource, pods, object 또는 external 필드로 출력됩니다.',
  'pages.k8s.forms.hpa.metrics.required':
    '스케일링 메트릭을 최소 1개 추가해 주세요',
  'pages.k8s.forms.hpa.containerName': '컨테이너 이름',
  'pages.k8s.forms.hpa.containerName.required': '컨테이너 이름을 입력해 주세요',
  'pages.k8s.forms.hpa.containerName.placeholder': '예: nginx',
  'pages.k8s.forms.hpa.resourceName': '리소스 이름',
  'pages.k8s.forms.hpa.resourceName.required': '리소스 이름을 선택해 주세요',
  'pages.k8s.forms.hpa.metricName': '메트릭 이름',
  'pages.k8s.forms.hpa.metricName.required': '메트릭 이름을 입력해 주세요',
  'pages.k8s.forms.hpa.metricName.placeholder': '예: requests_per_second',
  'pages.k8s.forms.hpa.objectApiVersion': '객체 API 버전',
  'pages.k8s.forms.hpa.objectApiVersion.required':
    '객체 API 버전을 입력해 주세요',
  'pages.k8s.forms.hpa.objectKind.required': '객체 유형을 입력해 주세요',
  'pages.k8s.forms.hpa.objectKind.placeholder': '예: Deployment',
  'pages.k8s.forms.hpa.objectName.required': '객체 이름을 입력해 주세요',
  'pages.k8s.forms.hpa.targetType.Utilization': '평균 사용률',
  'pages.k8s.forms.hpa.targetType.AverageValue': '평균값',
  'pages.k8s.forms.hpa.targetType.Value': '총량값',
  'pages.k8s.forms.hpa.targetValue.required': '목표값을 입력해 주세요',
  'pages.k8s.forms.hpa.averageUtilization.required':
    '평균 사용률을 입력해 주세요',
  'pages.k8s.forms.hpa.averageUtilization.range':
    '평균 사용률 범위는 1-100입니다',
  'pages.k8s.forms.hpa.averageValue': '평균 목표값',
  'pages.k8s.forms.hpa.averageValue.placeholder': '예: 500m / 512Mi / 100',
  'pages.k8s.forms.hpa.value': '목표값',
  'pages.k8s.forms.hpa.value.placeholder': '예: 100',
  'pages.k8s.forms.hpa.selector': '메트릭 셀렉터',
  'pages.k8s.forms.hpa.selector.description':
    '선택 설정입니다. 비워 두면 메트릭 레이블을 제한하지 않으며 metric.selector로 출력됩니다.',
  'pages.k8s.forms.hpa.selector.addLabel': '레이블 추가',
  'pages.k8s.forms.hpa.selector.deleteLabel': '메트릭 레이블 삭제',
  'pages.k8s.forms.hpa.selector.expressionKey': '표현식 키',
  'pages.k8s.forms.hpa.selector.expressionKey.required':
    '표현식 키를 입력해 주세요',
  'pages.k8s.forms.hpa.selector.operator': '연산자',
  'pages.k8s.forms.hpa.selector.operator.required': '연산자를 선택해 주세요',
  'pages.k8s.forms.hpa.selector.values.required': '매칭값을 입력해 주세요',
  'pages.k8s.forms.hpa.selector.values.placeholder':
    '여러 값은 쉼표 또는 줄바꿈으로 구분합니다',
  'pages.k8s.forms.hpa.selector.deleteExpression': '메트릭 표현식 삭제',
  'pages.k8s.forms.hpa.selector.addExpression': '표현식 추가',
  'pages.k8s.forms.hpa.replicas': '레플리카 범위',
  'pages.k8s.forms.hpa.replicas.description':
    'HPA가 조정할 수 있는 레플리카 수의 하한과 상한을 설정합니다.',
  'pages.k8s.forms.hpa.replicas.tooltip':
    'maxReplicas는 필수이며, minReplicas를 비워 두면 Kubernetes는 기본적으로 1로 처리합니다.',
  'pages.k8s.forms.hpa.minReplicas': '최소 레플리카 수',
  'pages.k8s.forms.hpa.minReplicas.min':
    '최소 레플리카 수는 1 미만일 수 없습니다',
  'pages.k8s.forms.hpa.minReplicas.aboveMax':
    '최소 레플리카 수는 최대 레플리카 수보다 클 수 없습니다',
  'pages.k8s.forms.hpa.minReplicas.placeholder':
    '최소 레플리카 수를 입력해 주세요',
  'pages.k8s.forms.hpa.maxReplicas': '최대 레플리카 수',
  'pages.k8s.forms.hpa.maxReplicas.required':
    '최대 레플리카 수를 입력해 주세요',
  'pages.k8s.forms.hpa.maxReplicas.min':
    '최대 레플리카 수는 1 미만일 수 없습니다',
  'pages.k8s.forms.hpa.maxReplicas.belowMin':
    '최대 레플리카 수는 최소 레플리카 수 미만일 수 없습니다',
  'pages.k8s.forms.hpa.behavior': '스케일링 동작',
  'pages.k8s.forms.hpa.behavior.params': '스케일링 파라미터',
  'pages.k8s.forms.hpa.behavior.selectPolicy': '정책 선택',
  'pages.k8s.forms.hpa.behavior.stabilizationWindow': '안정화 윈도우',
  'pages.k8s.forms.hpa.behavior.stabilizationWindow.range':
    '안정화 윈도우 범위는 0-3600초입니다',
  'pages.k8s.forms.hpa.behavior.seconds': '초',
  'pages.k8s.forms.hpa.behavior.tolerance': '허용 오차',
  'pages.k8s.forms.hpa.behavior.tolerance.tooltip':
    'behavior.scaleUp/scaleDown.tolerance에 기록됩니다. 예: 0.1과 같이 입력할 수 있습니다.',
  'pages.k8s.forms.hpa.behavior.tolerance.placeholder': '선택, 예: 0.1',
  'pages.k8s.forms.hpa.behavior.policies': '스케일링 정책',
  'pages.k8s.forms.hpa.scaleUp': '스케일 업 정책',
  'pages.k8s.forms.hpa.scaleUp.description':
    '레플리카 수가 늘어날 때의 정책 선택, 안정화 윈도우, 변화 속도를 제어합니다.',
  'pages.k8s.forms.hpa.scaleDown': '스케일 다운 정책',
  'pages.k8s.forms.hpa.scaleDown.description':
    '레플리카 수가 줄어들 때의 정책 선택, 안정화 윈도우, 변화 속도를 제어합니다.',
  'pages.k8s.forms.hpa.policy.percent': '백분율',
  'pages.k8s.forms.hpa.policy.type': '정책 유형',
  'pages.k8s.forms.hpa.policy.type.required': '정책 유형을 선택해 주세요',
  'pages.k8s.forms.hpa.policy.value': '정책값',
  'pages.k8s.forms.hpa.policy.value.required': '정책값을 입력해 주세요',
  'pages.k8s.forms.hpa.policy.value.min': '정책값은 1 미만일 수 없습니다',
  'pages.k8s.forms.hpa.policy.period': '주기(초)',
  'pages.k8s.forms.hpa.policy.period.required': '주기(초)를 입력해 주세요',
  'pages.k8s.forms.hpa.policy.period.range': '주기 범위는 1-1800초입니다',
  'pages.k8s.forms.hpa.policy.required':
    '스케일링 정책을 최소 1개 추가해 주세요',
  'pages.k8s.forms.hpa.policy.delete': '스케일링 정책 삭제',
  'pages.k8s.forms.hpa.policy.add': '정책 추가',
  'pages.k8s.forms.binding.title': '{kind} 생성',
  'pages.k8s.forms.binding.roleRef': '참조 롤',
  'pages.k8s.forms.binding.subjects': '서브젝트',
  'pages.k8s.forms.binding.name.tooltip':
    '이름에는 소문자, 숫자, 하이픈(-), 점(.)만 사용할 수 있습니다',
  'pages.k8s.forms.binding.name.pattern':
    '이름에는 소문자, 숫자, 하이픈(-), 점(.)만 사용할 수 있으며 하이픈이나 점으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.binding.namespace.notNeeded':
    'ClusterRoleBinding에는 네임스페이스가 필요하지 않습니다',
  'pages.k8s.forms.binding.namespaceFirst': '먼저 네임스페이스를 선택해 주세요',
  'pages.k8s.forms.binding.roleKind': '참조 롤 유형',
  'pages.k8s.forms.binding.roleKind.required': '참조 롤 유형을 선택해 주세요',
  'pages.k8s.forms.binding.roleKind.clusterOnly':
    'ClusterRoleBinding은 ClusterRole만 바인딩할 수 있습니다',
  'pages.k8s.forms.binding.roleKind.hint':
    'RoleBinding은 같은 네임스페이스의 Role 또는 클러스터 전체의 ClusterRole을 바인딩할 수 있습니다',
  'pages.k8s.forms.binding.roleName.extra':
    '생성 후에는 참조 롤을 수정할 수 없습니다. 아직 생성하지 않은 롤도 참조할 수 있습니다.',
  'pages.k8s.forms.binding.roleName.required': '참조 롤을 선택해 주세요',
  'pages.k8s.forms.binding.roleName.empty': '선택할 수 있는 롤이 없습니다',
  'pages.k8s.forms.binding.roleName.placeholder.role':
    '같은 네임스페이스의 Role을 선택해 주세요',
  'pages.k8s.forms.binding.roleName.placeholder.clusterRole':
    'ClusterRole을 선택해 주세요',
  'pages.k8s.forms.binding.subject.placeholder.serviceAccount':
    'ServiceAccount를 선택하거나 입력해 주세요',
  'pages.k8s.forms.binding.subject.placeholder.user':
    '사용자 이름, 예: reborn:<사용자ID>',
  'pages.k8s.forms.binding.subject.placeholder.group':
    '그룹 이름, 예: reborn:role:<롤ID>',
  'pages.k8s.forms.binding.subject.name.required':
    '서브젝트 이름을 입력해 주세요',
  'pages.k8s.forms.binding.subject.name.maxLength':
    '서브젝트 이름은 최대 253자입니다',
  'pages.k8s.forms.binding.subject.empty': '선택할 수 있는 서브젝트가 없습니다',
  'pages.k8s.forms.binding.subject.namespace.notNeeded':
    'User/Group에는 네임스페이스가 필요하지 않습니다',
  'pages.k8s.forms.binding.subject.hint.intro':
    'User와 Group의 이름은 직접 입력합니다. 이 플랫폼이 클러스터에 액세스할 때는 사용자',
  'pages.k8s.forms.binding.subject.hint.userPattern': 'reborn:<사용자ID>',
  'pages.k8s.forms.binding.subject.hint.roleGroup': ', 롤 그룹',
  'pages.k8s.forms.binding.subject.hint.rolePattern': 'reborn:role:<롤ID>',
  'pages.k8s.forms.binding.subject.hint.outro':
    '(으)로 가장되므로 플랫폼 사용자나 롤에 권한을 부여할 때는 이 형식으로 입력해 주세요.',
  'pages.k8s.forms.binding.subject.kind.placeholder': '서브젝트 유형',
  'pages.k8s.forms.binding.subject.delete': '서브젝트 삭제',
  'pages.k8s.forms.binding.subject.add': '서브젝트 추가',
  'pages.k8s.forms.binding.metadata.description':
    '바인딩 리소스에 레이블과 어노테이션을 추가하여 필터링, 식별, 자동 관리에 활용합니다',
  'pages.k8s.forms.binding.annotationKey': '어노테이션 키',
  'pages.k8s.forms.binding.annotationValue': '어노테이션 값',
  'pages.k8s.forms.binding.subjects.required':
    '서브젝트를 최소 1개 추가해 주세요',
  'pages.k8s.forms.binding.subjects.kindRequired':
    '서브젝트 {index}에는 유형 선택이 필요합니다',
  'pages.k8s.forms.binding.subjects.nameRequired':
    '서브젝트 {index}에는 이름 입력이 필요합니다',
  'pages.k8s.forms.binding.subjects.namespaceRequired':
    '서브젝트 {index}에는 네임스페이스 선택이 필요합니다',
  'pages.k8s.forms.binding.yaml.kind':
    'YAML의 kind는 RoleBinding 또는 ClusterRoleBinding이어야 합니다',
  'pages.k8s.forms.binding.yaml.namespaceRequired':
    'RoleBinding YAML에는 metadata.namespace가 포함되어야 합니다',
  'pages.k8s.forms.binding.yaml.namespaceForbidden':
    'ClusterRoleBinding YAML에는 metadata.namespace가 포함되면 안 됩니다',
  'pages.k8s.forms.binding.yaml.roleRefRequired':
    'YAML에는 roleRef.kind, roleRef.name, roleRef.apiGroup이 포함되어야 합니다',
  'pages.k8s.forms.binding.yaml.roleRefApiGroup':
    'YAML의 roleRef.apiGroup은 {apiGroup}이어야 합니다',
  'pages.k8s.forms.binding.yaml.clusterRoleOnly':
    'ClusterRoleBinding은 ClusterRole만 참조할 수 있습니다',
  'pages.k8s.forms.binding.yaml.roleKind':
    'RoleBinding은 Role 또는 ClusterRole만 참조할 수 있습니다',
  'pages.k8s.forms.binding.yaml.subjectsRequired':
    'YAML에는 최소 1개의 subjects 항목이 포함되어야 합니다',
  'pages.k8s.forms.binding.yaml.subjectInvalid':
    'YAML의 subjects[{index}]에는 kind와 name이 필요하며 ServiceAccount에는 namespace도 필요합니다',
  'pages.k8s.forms.role.title': '{kind} 생성',
  'pages.k8s.forms.role.rules': '권한 규칙',
  'pages.k8s.forms.role.name.tooltip':
    '이름에는 소문자, 숫자, 하이픈(-), 점(.)만 사용할 수 있습니다',
  'pages.k8s.forms.role.name.pattern':
    '이름에는 소문자, 숫자, 하이픈(-), 점(.)만 사용할 수 있으며 하이픈이나 점으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.role.namespace.notNeeded':
    'ClusterRole에는 네임스페이스가 필요하지 않습니다',
  'pages.k8s.forms.role.selector.operator': '연산자',
  'pages.k8s.forms.role.selector.deleteExpression': '매칭 표현식 삭제',
  'pages.k8s.forms.role.selector.addExpression': '매칭 표현식 추가',
  'pages.k8s.forms.role.aggregation': '어그리게이션 규칙',
  'pages.k8s.forms.role.aggregation.enable': 'ClusterRole 어그리게이션',
  'pages.k8s.forms.role.aggregation.description':
    '레이블 셀렉터로 다른 ClusterRole의 권한 규칙을 어그리게이션하며 여러 세분화된 롤을 조합하기에 적합합니다',
  'pages.k8s.forms.role.aggregation.labels': '어그리게이션 레이블 셀렉터',
  'pages.k8s.forms.role.aggregation.deleteLabel': '매칭 레이블 삭제',
  'pages.k8s.forms.role.aggregation.labelKeyFirst':
    '기존 매칭 레이블의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.role.aggregation.expressions': '어그리게이션 매칭 표현식',
  'pages.k8s.forms.role.aggregation.selectorRequired':
    '어그리게이션 규칙에 최소 1개의 레이블 셀렉터를 설정해 주세요',
  'pages.k8s.forms.role.aggregation.expressionInvalid':
    '어그리게이션 매칭 표현식 {index}에는 연산자 선택이 필요하며 In/NotIn에는 레이블 값 입력이 필요합니다',
  'pages.k8s.forms.role.metadata.description':
    '롤 리소스에 레이블과 어노테이션을 추가하여 필터링, 식별, 자동 관리에 활용합니다',
  'pages.k8s.forms.role.annotationKey': '어노테이션 키',
  'pages.k8s.forms.role.annotationValue': '어노테이션 값',
  'pages.k8s.forms.role.rule.mode.resource': '리소스 권한',
  'pages.k8s.forms.role.rule.mode.nonResource':
    '비리소스 URL(ClusterRole 전용)',
  'pages.k8s.forms.role.rule.title': '권한 규칙 {index}',
  'pages.k8s.forms.role.rule.description':
    'API 그룹, 리소스 범위, 허용할 동작을 설정합니다',
  'pages.k8s.forms.role.rule.delete': '권한 규칙 삭제',
  'pages.k8s.forms.role.rule.mode': '규칙 유형',
  'pages.k8s.forms.role.rule.mode.required': '규칙 유형을 선택해 주세요',
  'pages.k8s.forms.role.rule.nonResource.unsupported':
    '비리소스 URL 권한은 ClusterRole에만 적용됩니다. 리소스 권한으로 변경하거나 이 규칙을 삭제해 주세요.',
  'pages.k8s.forms.role.rule.nonResourceURLs': '비리소스 URL',
  'pages.k8s.forms.role.rule.nonResourceURLs.required':
    '비리소스 URL을 입력해 주세요',
  'pages.k8s.forms.role.rule.nonResourceURLs.placeholder':
    '/healthz 또는 /api/*',
  'pages.k8s.forms.role.rule.verbs': '동작',
  'pages.k8s.forms.role.rule.verbs.required': '동작을 선택해 주세요',
  'pages.k8s.forms.role.rule.apiGroups': 'API 그룹',
  'pages.k8s.forms.role.rule.apiGroups.required': 'API 그룹을 선택해 주세요',
  'pages.k8s.forms.role.rule.apiGroups.placeholder': 'core, apps 또는 *',
  'pages.k8s.forms.role.rule.resources': '리소스',
  'pages.k8s.forms.role.rule.resources.required': '리소스를 선택해 주세요',
  'pages.k8s.forms.role.rule.resources.placeholder': 'pods, deployments 또는 *',
  'pages.k8s.forms.role.rule.resourceNames': '리소스 이름 제한',
  'pages.k8s.forms.role.rule.resourceNames.tooltip':
    '비워 두면 해당 리소스 유형의 모든 객체가 매칭됩니다',
  'pages.k8s.forms.role.rule.add': '권한 규칙 추가',
  'pages.k8s.forms.role.rule.add.description':
    '새로운 API 액세스 범위와 허용 동작을 설정합니다',
  'pages.k8s.forms.role.rules.required': '권한 규칙을 최소 1개 추가해 주세요',
  'pages.k8s.forms.role.rules.verbsRequired':
    '권한 규칙 {index}에는 동작 선택이 필요합니다',
  'pages.k8s.forms.role.rules.nonResourceClusterOnly':
    '비리소스 URL 권한은 ClusterRole에만 적용됩니다',
  'pages.k8s.forms.role.rules.nonResourceURLsRequired':
    '권한 규칙 {index}에는 비리소스 URL 입력이 필요합니다',
  'pages.k8s.forms.role.rules.apiGroupsRequired':
    '권한 규칙 {index}에는 API 그룹 선택이 필요합니다',
  'pages.k8s.forms.role.rules.resourcesRequired':
    '권한 규칙 {index}에는 리소스 선택이 필요합니다',
  'pages.k8s.forms.role.yaml.kind':
    'YAML의 kind는 Role 또는 ClusterRole이어야 합니다',
  'pages.k8s.forms.role.yaml.namespaceRequired':
    'Role YAML에는 metadata.namespace가 포함되어야 합니다',
  'pages.k8s.forms.role.yaml.namespaceForbidden':
    'ClusterRole YAML에는 metadata.namespace가 포함되면 안 됩니다',
  'pages.k8s.forms.role.yaml.rulesRequired':
    'YAML에는 최소 1개의 rules가 포함되어야 합니다',
  'pages.k8s.forms.role.yaml.ruleInvalid':
    'YAML의 rules[{index}]에는 verbs가 필요하며 리소스 권한에는 apiGroups와 resources가 필요합니다. resources와 nonResourceURLs는 둘 중 하나만 설정해야 합니다(nonResourceURLs는 ClusterRole에만 적용)',
  'pages.k8s.forms.role.risk.level.critical': '치명',
  'pages.k8s.forms.role.risk.level.high': '높음',
  'pages.k8s.forms.role.risk.level.medium': '중간',
  'pages.k8s.forms.role.risk.level.none': '없음',
  'pages.k8s.forms.role.risk.reason.all':
    '모든 API 그룹, 모든 리소스, 모든 동작에 대한 권한을 보유하고 있습니다',
  'pages.k8s.forms.role.risk.reason.writeSecret': 'Secret에 쓰기 가능',
  'pages.k8s.forms.role.risk.reason.readSecret': 'Secret 읽기 가능',
  'pages.k8s.forms.role.risk.reason.writeRbac': 'RBAC 권한 리소스 수정 가능',
  'pages.k8s.forms.role.risk.reason.podAccess':
    'Pod 실행 환경 진입 또는 포워딩 가능',
  'pages.k8s.forms.role.risk.reason.impersonate': '다른 서브젝트로 가장 가능',
  'pages.k8s.forms.role.risk.reason.wildcard': '와일드카드 권한이 존재합니다',
  'pages.k8s.forms.role.risk.reason.clusterAdmin':
    'cluster-admin이 바인딩되어 있습니다',
  'pages.k8s.forms.role.risk.reason.broadGroup':
    '광범위한 시스템 그룹 {name}에 권한을 부여했습니다',
  'pages.k8s.forms.endpointslice.title': 'EndpointSlice 생성',
  'pages.k8s.forms.endpointslice.step.endpoints': '엔드포인트 설정',
  'pages.k8s.forms.endpointslice.step.ports': '포트 설정',
  'pages.k8s.forms.endpointslice.status.endpointCount': '엔드포인트 {count}개',
  'pages.k8s.forms.endpointslice.status.portCount': '포트 {count}개',
  'pages.k8s.forms.endpointslice.status.metadataCount': '메타데이터 {count}개',
  'pages.k8s.forms.endpointslice.namespace.tooltip':
    'EndpointSlice는 네임스페이스 수준 리소스입니다.',
  'pages.k8s.forms.endpointslice.serviceName': '연결 서비스',
  'pages.k8s.forms.endpointslice.serviceName.tooltip':
    'metadata.labels.kubernetes.io/service-name이 자동으로 출력됩니다. 선택한 네임스페이스의 서비스에서 선택하거나 직접 입력할 수 있습니다.',
  'pages.k8s.forms.endpointslice.serviceName.required':
    '연결 서비스를 선택하거나 입력해 주세요',
  'pages.k8s.forms.endpointslice.serviceName.maxLength':
    '서비스 이름은 최대 63자입니다',
  'pages.k8s.forms.endpointslice.serviceName.pattern':
    '서비스 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.endpointslice.serviceName.placeholder':
    '서비스 이름을 선택하거나 입력해 주세요',
  'pages.k8s.forms.endpointslice.addressType': '주소 유형',
  'pages.k8s.forms.endpointslice.addressType.tooltip':
    '엔드포인트 주소 형식과 일치해야 합니다.',
  'pages.k8s.forms.endpointslice.addressType.required':
    '주소 유형을 선택해 주세요',
  'pages.k8s.forms.endpointslice.validation.endpoints.required':
    '엔드포인트를 최소 1개 추가해 주세요',
  'pages.k8s.forms.endpointslice.validation.endpoint.addressRequired':
    '엔드포인트 {index}에는 주소를 최소 1개 입력해야 합니다',
  'pages.k8s.forms.endpointslice.validation.endpoint.addressMismatch':
    '엔드포인트 {index}의 주소 {address}이(가) 주소 유형 {addressType}과 일치하지 않습니다',
  'pages.k8s.forms.endpointslice.validation.port.nameDuplicate':
    '포트 {index}의 이름은 중복될 수 없습니다',
  'pages.k8s.forms.endpointslice.validation.port.range':
    '포트 {index}의 포트 번호는 1-65535 범위여야 합니다',
  'pages.k8s.forms.endpointslice.validation.name.invalid':
    '이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없고 최대 63자입니다',
  'pages.k8s.forms.endpointslice.validation.serviceName.invalid':
    '서비스 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없고 최대 63자입니다',
  'pages.k8s.forms.endpointslice.yaml.endpoint.notObject':
    'YAML의 endpoints[{index}]는 객체여야 합니다',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressesNotArray':
    'YAML의 endpoints[{index}].addresses는 문자열 배열이어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressesNotStrings':
    'YAML의 endpoints[{index}].addresses는 모두 비어 있지 않은 문자열이어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressesEmpty':
    'YAML의 endpoints[{index}].addresses에는 문자열 주소가 최소 1개 포함되어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.endpoint.addressMismatch':
    'YAML의 endpoints[{index}]의 주소 {address}이(가) 주소 유형 {addressType}과 일치하지 않습니다',
  'pages.k8s.forms.endpointslice.yaml.ports.notArray':
    'YAML의 ports는 배열이어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.port.notObject':
    'YAML의 ports[{index}]는 객체여야 합니다',
  'pages.k8s.forms.endpointslice.yaml.port.protocolInvalid':
    'YAML의 ports[{index}].protocol은 SCTP, TCP 또는 UDP여야 합니다',
  'pages.k8s.forms.endpointslice.yaml.port.portInvalid':
    'YAML의 ports[{index}].port는 1-65535의 정수여야 합니다',
  'pages.k8s.forms.endpointslice.yaml.port.nameNotString':
    'YAML의 ports[{index}].name은 문자열이어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.port.nameInvalid':
    'YAML의 ports[{index}].name에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 최대 15자입니다',
  'pages.k8s.forms.endpointslice.yaml.port.nameDuplicate':
    'YAML의 ports[{index}].name은 중복될 수 없습니다',
  'pages.k8s.forms.endpointslice.yaml.port.appProtocolNotString':
    'YAML의 ports[{index}].appProtocol은 문자열이어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.serviceLabelRequired':
    'YAML에는 metadata.labels.{label}이(가) 포함되어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.addressTypeInvalid':
    'YAML의 addressType은 FQDN, IPv4 또는 IPv6이어야 합니다',
  'pages.k8s.forms.endpointslice.yaml.endpointsRequired':
    'YAML의 endpoints에는 엔드포인트가 최소 1개 포함되어야 합니다',
  'pages.k8s.forms.endpointslice.example': '예: {value}',
  'pages.k8s.forms.endpointslice.condition.unset': '출력 안 함',
  'pages.k8s.forms.endpointslice.endpoints': '엔드포인트',
  'pages.k8s.forms.endpointslice.endpoints.description':
    '엔드포인트 주소를 최소 1개 입력해야 하며 형식은 주소 유형과 일치해야 합니다.',
  'pages.k8s.forms.endpointslice.endpoints.addressRequired':
    '엔드포인트 주소를 최소 1개 추가해 주세요',
  'pages.k8s.forms.endpointslice.endpoint.title': '엔드포인트 {index}',
  'pages.k8s.forms.endpointslice.endpoint.delete': '엔드포인트 삭제',
  'pages.k8s.forms.endpointslice.endpoint.addresses': '주소 설정',
  'pages.k8s.forms.endpointslice.endpoint.addresses.extra':
    '형식은 IPv4, IPv6 또는 FQDN과 일치해야 합니다.',
  'pages.k8s.forms.endpointslice.endpoint.addresses.add': '주소 추가',
  'pages.k8s.forms.endpointslice.endpoint.addresses.delete': '주소 삭제',
  'pages.k8s.forms.endpointslice.endpoint.addresses.fillFirst':
    '기존 주소를 먼저 입력해 주세요',
  'pages.k8s.forms.endpointslice.endpoint.location': '위치 정보',
  'pages.k8s.forms.endpointslice.endpoint.hostname': '호스트 이름',
  'pages.k8s.forms.endpointslice.endpoint.hostname.maxLength':
    '호스트 이름은 최대 63자입니다',
  'pages.k8s.forms.endpointslice.endpoint.nodeName': '노드 이름',
  'pages.k8s.forms.endpointslice.endpoint.nodeName.maxLength':
    '노드 이름은 최대 253자입니다',
  'pages.k8s.forms.endpointslice.endpoint.zone': '가용 영역',
  'pages.k8s.forms.endpointslice.endpoint.zone.maxLength':
    '가용 영역은 최대 63자입니다',
  'pages.k8s.forms.endpointslice.endpoint.advanced': '고급 엔드포인트 필드',
  'pages.k8s.forms.endpointslice.endpoint.advanced.description':
    '조건, 대상 참조, 트래픽 힌트.',
  'pages.k8s.forms.endpointslice.endpoint.conditions': '엔드포인트 조건',
  'pages.k8s.forms.endpointslice.endpoint.targetRef': '대상 참조',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.apiVersion': 'API 버전',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.apiVersion.maxLength':
    'API 버전은 최대 100자입니다',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.kind.maxLength':
    '유형은 최대 63자입니다',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.namespace.maxLength':
    '네임스페이스는 최대 63자입니다',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.fieldPath': '필드 경로',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.fieldPath.maxLength':
    '필드 경로는 최대 250자입니다',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.resourceVersion':
    '리소스 버전',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.resourceVersion.maxLength':
    '리소스 버전은 최대 100자입니다',
  'pages.k8s.forms.endpointslice.endpoint.targetRef.uid.maxLength':
    'UID는 최대 100자입니다',
  'pages.k8s.forms.endpointslice.endpoint.hints': '트래픽 힌트',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes': '노드 힌트',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes.add': '노드 추가',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes.delete': '노드 삭제',
  'pages.k8s.forms.endpointslice.endpoint.hints.forNodes.fillFirst':
    '기존 노드 이름을 먼저 입력해 주세요',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones': '가용 영역 힌트',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.add': '가용 영역 추가',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.delete':
    '가용 영역 삭제',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.placeholder':
    '가용 영역 이름',
  'pages.k8s.forms.endpointslice.endpoint.hints.forZones.fillFirst':
    '기존 가용 영역 이름을 먼저 입력해 주세요',
  'pages.k8s.forms.endpointslice.endpoint.add': '엔드포인트 추가',
  'pages.k8s.forms.endpointslice.port.min': '포트 번호는 1 미만일 수 없습니다',
  'pages.k8s.forms.endpointslice.port.max':
    '포트 번호는 65535를 초과할 수 없습니다',
  'pages.k8s.forms.endpointslice.ports.description':
    '포트는 선택입니다. 입력하면 ports 배열로 출력되며 포트 이름은 현재 EndpointSlice 내에서 고유해야 합니다.',
  'pages.k8s.forms.endpointslice.port.name.maxLength':
    '포트 이름은 최대 15자입니다',
  'pages.k8s.forms.endpointslice.port.name.pattern':
    '포트 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있습니다',
  'pages.k8s.forms.endpointslice.port.protocol': '프로토콜',
  'pages.k8s.forms.endpointslice.port.appProtocol': '애플리케이션 프로토콜',
  'pages.k8s.forms.endpointslice.port.appProtocol.tooltip':
    '예: http, kubernetes.io/h2c 또는 사용자 지정 접두사 프로토콜.',
  'pages.k8s.forms.endpointslice.port.appProtocol.maxLength':
    '애플리케이션 프로토콜은 최대 250자입니다',
  'pages.k8s.forms.endpointslice.port.add': '포트 추가',
  'pages.k8s.forms.endpointslice.metadata.description':
    'EndpointSlice 리소스에 사용자 지정 레이블과 어노테이션을 추가합니다.',
  'pages.k8s.forms.service.title': '서비스 생성',
  'pages.k8s.forms.service.step.settings': '서비스 설정',
  'pages.k8s.forms.service.namespace.invalid':
    '네임스페이스 이름이 올바르지 않습니다',
  'pages.k8s.forms.service.validation.ports.required':
    '포트를 최소 1개 추가해 주세요',
  'pages.k8s.forms.service.validation.port.label': '포트 {index}',
  'pages.k8s.forms.service.validation.port.servicePortRequired':
    '{label}: 서비스 포트를 입력해 주세요',
  'pages.k8s.forms.service.validation.port.servicePortRange':
    '{label}: 서비스 포트 범위는 1-65535입니다',
  'pages.k8s.forms.service.validation.port.containerPortRange':
    '{label}: 컨테이너 포트 범위는 1-65535입니다',
  'pages.k8s.forms.service.validation.port.nameRequiredMultiple':
    '{label}: 포트가 여러 개이면 포트 이름을 입력해야 합니다',
  'pages.k8s.forms.service.validation.port.nameMaxLength':
    '{label}: 포트 이름은 최대 {max}자입니다',
  'pages.k8s.forms.service.validation.port.namePattern':
    '{label}: 포트 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.service.validation.port.nameDuplicate':
    '{label}: 포트 이름 {name}이(가) 중복됩니다',
  'pages.k8s.forms.service.validation.port.servicePortDuplicate':
    '{label}: 서비스 포트 {key}이(가) 중복됩니다',
  'pages.k8s.forms.service.validation.port.nodePortRange':
    '{label}: 노드포트 범위는 {min}-{max}입니다',
  'pages.k8s.forms.service.validation.port.nodePortDuplicate':
    '{label}: 노드포트 {key}이(가) 중복됩니다',
  'pages.k8s.forms.service.validation.nameNamespaceRequired':
    '이름과 네임스페이스를 입력해 주세요',
  'pages.k8s.forms.service.validation.selectorRequired':
    '워크로드 셀렉터를 최소 1개 추가해 주세요',
  'pages.k8s.forms.service.validation.headlessExternalAccess':
    '내부 도메인 모드에서는 외부 액세스를 함께 사용할 수 없습니다',
  'pages.k8s.forms.service.example': '예: {value}',
  'pages.k8s.forms.service.required': '필수',
  'pages.k8s.forms.service.accessMode.clusterIP': '가상 IP 주소',
  'pages.k8s.forms.service.accessMode.clusterIP.description':
    '서비스에 가상 IP 주소를 할당하여 클러스터 내부에서 가상 IP 주소로 서비스에 액세스할 수 있습니다.',
  'pages.k8s.forms.service.accessMode.headless': '내부 도메인',
  'pages.k8s.forms.service.accessMode.headless.description':
    '서비스에 IP 주소를 할당하지 않으며 클러스터의 DNS 메커니즘으로 클러스터 내부에서 서비스에 액세스할 수 있습니다.',
  'pages.k8s.forms.service.port.protocol': '프로토콜',
  'pages.k8s.forms.service.port.protocol.tooltip':
    'HTTP/HTTPS 등 프로토콜은 제출 시 appProtocol에 기록되며 Kubernetes 포트 프로토콜은 TCP/UDP/SCTP로 생성됩니다.',
  'pages.k8s.forms.service.port.name.maxLength':
    '포트 이름은 최대 {max}자입니다',
  'pages.k8s.forms.service.port.name.pattern':
    '포트 이름에는 소문자, 숫자, 하이픈(-)만 사용할 수 있으며 하이픈으로 시작하거나 끝날 수 없습니다',
  'pages.k8s.forms.service.port.containerPort': '컨테이너 포트',
  'pages.k8s.forms.service.port.servicePort': '서비스 포트',
  'pages.k8s.forms.service.port.servicePort.required':
    '서비스 포트를 입력해 주세요',
  'pages.k8s.forms.service.port.add': '포트 추가',
  'pages.k8s.forms.service.internalAccess': '내부 액세스 모드',
  'pages.k8s.forms.service.internalAccess.tooltip':
    '클러스터 내부에서 서비스에 액세스할 때 사용할 주소 형태를 선택합니다',
  'pages.k8s.forms.service.workloadSelector': '워크로드 선택',
  'pages.k8s.forms.service.workloadSelector.tooltip':
    '레이블로 워크로드 묶음을 선택하면 서비스 트래픽이 매칭된 Pod로 전달됩니다',
  'pages.k8s.forms.service.workloadSelector.add': '셀렉터 추가',
  'pages.k8s.forms.service.workloadSelector.delete': '워크로드 셀렉터 삭제',
  'pages.k8s.forms.service.workloadSelector.pick': '워크로드 지정',
  'pages.k8s.forms.service.workloadSelector.keyFirst':
    '기존 워크로드 셀렉터의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.service.workloadSelector.noMatch':
    '현재 셀렉터와 매칭되는 워크로드가 없습니다.',
  'pages.k8s.forms.service.workloadSelector.noLabels':
    '이 워크로드의 레이블을 읽지 못했습니다. 셀렉터를 직접 입력해 주세요.',
  'pages.k8s.forms.service.workloadSelector.hint':
    '워크로드의 레이블을 셀렉터로 사용합니다.',
  'pages.k8s.forms.service.ports.tooltip':
    '서비스 포트와 대상 컨테이너 포트를 설정하며 포트 프로토콜은 서비스 매니페스트에 함께 기록됩니다',
  'pages.k8s.forms.service.nodePort': '노드포트',
  'pages.k8s.forms.service.nodePort.range': '노드포트 범위는 {min}-{max}입니다',
  'pages.k8s.forms.service.nodePort.duplicate':
    '노드포트 {value}이(가) 중복됩니다',
  'pages.k8s.forms.service.nodePort.ariaLabel': '서비스 포트 {port}의 노드포트',
  'pages.k8s.forms.service.nodePort.auto': '자동 할당',
  'pages.k8s.forms.service.nodePort.extra':
    '선택입니다. 범위는 {min}부터 {max}까지이며 비워 두면 클러스터가 자동으로 할당합니다.',
  'pages.k8s.forms.service.externalAccess': '외부 액세스',
  'pages.k8s.forms.service.externalAccess.description':
    '클러스터 외부에서 서비스에 액세스하는 방식을 설정합니다.',
  'pages.k8s.forms.service.externalTrafficPolicy': '외부 트래픽 정책',
  'pages.k8s.forms.service.externalTrafficPolicy.extra':
    'Local은 클라이언트 원본 IP를 유지할 수 있으며 Cluster는 클러스터 범위에서 전달합니다.',
  'pages.k8s.forms.service.placeholder.clusterDefault':
    '기본적으로 클러스터가 결정',
  'pages.k8s.forms.service.loadBalancerClass.extra':
    '어떤 종류의 로드 밸런서 구현이 이 Service를 담당할지 지정합니다.',
  'pages.k8s.forms.service.allocateNodePorts': 'NodePort 할당',
  'pages.k8s.forms.service.allocateNodePorts.checkbox':
    'LoadBalancer 서비스에 NodePort 자동 할당',
  'pages.k8s.forms.service.networking': '네트워킹',
  'pages.k8s.forms.service.networking.notice':
    'Kubernetes 1.35+ Service 네트워킹 기능',
  'pages.k8s.forms.service.networking.notice.dualStack':
    '듀얼 스택 클러스터에서는 IP Family Policy와 IP Families를 명시적으로 설정할 것을 권장합니다.',
  'pages.k8s.forms.service.networking.notice.trafficDistribution':
    'trafficDistribution은 EndpointSlice를 통해 근접 전달 선호도에 영향을 줍니다.',
  'pages.k8s.forms.service.ipFamilies.placeholder':
    'IP 프로토콜 패밀리를 선택해 주세요',
  'pages.k8s.forms.service.internalTrafficPolicy': '내부 트래픽 정책',
  'pages.k8s.forms.service.internalTrafficPolicy.extra':
    'Local은 노드 로컬 엔드포인트로만 전달하며 Cluster는 클러스터 범위에서 전달합니다.',
  'pages.k8s.forms.service.placeholder.defaultCluster': '기본 Cluster',
  'pages.k8s.forms.service.trafficDistribution': '트래픽 분포',
  'pages.k8s.forms.service.trafficDistribution.extra':
    '지원하는 클러스터에서 근접 또는 같은 노드 전달 선호도를 나타내는 데 사용합니다.',
  'pages.k8s.forms.service.placeholder.unspecified': '기본적으로 지정 안 함',
  'pages.k8s.forms.service.sessionAffinity': '세션 어피니티',
  'pages.k8s.forms.service.sessionAffinity.description':
    '지정한 시간 동안 같은 세션에서 같은 클라이언트의 요청을 모두 같은 Pod로 전달하도록 설정합니다.',
  'pages.k8s.forms.service.sessionAffinity.timeout': '최대 세션 유지 시간(s)',
  'pages.k8s.forms.service.sessionAffinity.timeout.required':
    '최대 세션 유지 시간을 입력해 주세요',
  'pages.k8s.forms.service.sessionAffinity.timeout.range':
    '값 범위는 1부터 86400까지입니다',
  'pages.k8s.forms.service.sessionAffinity.timeout.extra':
    '최대 세션 유지 시간을 설정합니다. 값 범위는 1부터 86400까지이며 기본값은 10800입니다.',
  'pages.k8s.forms.service.metadata.description':
    '서비스에 메타데이터를 추가합니다.',
  'pages.k8s.forms.pv.title': '퍼시스턴트 볼륨 생성',
  'pages.k8s.forms.pv.volumeSource': '볼륨 소스',
  'pages.k8s.forms.pv.volumeSource.required': '볼륨 소스를 선택해 주세요',
  'pages.k8s.forms.pv.source.hostPath.desc':
    '노드 로컬 경로를 사용하며 개발이나 단일 노드 환경에 적합합니다.',
  'pages.k8s.forms.pv.source.local.desc':
    '노드 로컬 디스크를 사용하며 노드 어피니티 설정이 필요합니다.',
  'pages.k8s.forms.pv.source.nfs.desc':
    'NFS 서버가 내보낸 디렉터리를 사용합니다.',
  'pages.k8s.forms.pv.source.csi.desc':
    'CSI 드라이버가 제공하는 볼륨을 사용합니다.',
  'pages.k8s.forms.pv.hostPathType.unspecified': '지정 안 함',
  'pages.k8s.forms.pv.nfs.server': '서버',
  'pages.k8s.forms.pv.nfs.server.required': 'NFS 서버를 입력해 주세요',
  'pages.k8s.forms.pv.nfs.server.placeholder': '예: 10.0.0.10',
  'pages.k8s.forms.pv.nfs.path': '내보내기 경로',
  'pages.k8s.forms.pv.nfs.path.required': 'NFS 내보내기 경로를 입력해 주세요',
  'pages.k8s.forms.pv.nfs.path.placeholder': '예: /exports/data',
  'pages.k8s.forms.pv.csi.driver': '드라이버',
  'pages.k8s.forms.pv.csi.driver.required': 'CSI 드라이버를 입력해 주세요',
  'pages.k8s.forms.pv.csi.driver.placeholder': '예: ebs.csi.aws.com',
  'pages.k8s.forms.pv.csi.volumeHandle': '볼륨 핸들',
  'pages.k8s.forms.pv.csi.volumeHandle.required': '볼륨 핸들을 입력해 주세요',
  'pages.k8s.forms.pv.csi.volumeHandle.placeholder':
    'volumeHandle을 입력해 주세요',
  'pages.k8s.forms.pv.fsType': '파일 시스템',
  'pages.k8s.forms.pv.fsType.placeholder': '예: ext4',
  'pages.k8s.forms.pv.csi.volumeAttributes': '볼륨 속성',
  'pages.k8s.forms.pv.csi.volumeAttributes.extra':
    'CSI 드라이버 요구 사항에 따라 volumeAttributes를 입력합니다.',
  'pages.k8s.forms.pv.csi.volumeAttributes.delete': '볼륨 속성 삭제',
  'pages.k8s.forms.pv.csi.volumeAttributes.keyFirst':
    '기존 속성의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.pv.local.path': '로컬 경로',
  'pages.k8s.forms.pv.local.path.required': '로컬 경로를 입력해 주세요',
  'pages.k8s.forms.pv.local.path.placeholder': '예: /mnt/disks/ssd1',
  'pages.k8s.forms.pv.nodeAffinity': '노드 어피니티',
  'pages.k8s.forms.pv.nodeAffinity.desc':
    'Local 퍼시스턴트 볼륨은 해당 디스크가 실제로 존재하는 노드로 제한되어야 합니다.',
  'pages.k8s.forms.pv.nodeAffinity.key.required': '레이블 키를 입력해 주세요',
  'pages.k8s.forms.pv.nodeAffinity.key.placeholder':
    '예: kubernetes.io/hostname',
  'pages.k8s.forms.pv.nodeAffinity.operator': '연산자',
  'pages.k8s.forms.pv.nodeAffinity.operator.required': '연산자를 선택해 주세요',
  'pages.k8s.forms.pv.nodeAffinity.selectNode': '클러스터 노드에서 선택',
  'pages.k8s.forms.pv.nodeAffinity.selectNode.extra':
    '노드를 선택하면 노드 이름이 아래 매칭값에 추가됩니다(레이블 키가 kubernetes.io/hostname일 때 적용).',
  'pages.k8s.forms.pv.nodeAffinity.selectNode.placeholder':
    '노드를 선택해 주세요',
  'pages.k8s.forms.pv.nodeAffinity.values': '매칭값',
  'pages.k8s.forms.pv.nodeAffinity.values.extra':
    'In/NotIn은 여러 값을 입력할 수 있으며 Gt/Lt는 숫자 값 1개만 지원합니다.',
  'pages.k8s.forms.pv.nodeAffinity.values.delete': '매칭값 삭제',
  'pages.k8s.forms.pv.nodeAffinity.values.placeholder':
    '매칭값을 입력해 주세요',
  'pages.k8s.forms.pv.nodeAffinity.values.first':
    '기존 매칭값을 먼저 입력해 주세요.',
  'pages.k8s.forms.pv.nodeAffinity.values.required':
    '노드 어피니티 매칭값을 입력해 주세요',
  'pages.k8s.forms.pv.nodeAffinity.values.single':
    'Gt/Lt 연산자에는 노드 어피니티 매칭값을 1개만 입력할 수 있습니다',
  'pages.k8s.forms.pv.nodeAffinity.values.numeric':
    'Gt/Lt 연산자의 매칭값은 숫자여야 합니다',
  'pages.k8s.forms.pv.hostPath': '호스트 경로',
  'pages.k8s.forms.pv.hostPath.extra':
    'HostPath는 개발이나 단일 노드 환경에 적합하며 프로덕션 환경에서는 CSI/NFS/Local을 우선 사용할 것을 권장합니다.',
  'pages.k8s.forms.pv.hostPath.required': '호스트 경로를 입력해 주세요',
  'pages.k8s.forms.pv.hostPath.placeholder': '예: /tmp/example-pv',
  'pages.k8s.forms.pv.hostPathType': '경로 유형',
  'pages.k8s.forms.pv.capacity.extra':
    '퍼시스턴트 볼륨이 외부에 선언하는 스토리지 용량을 정의합니다.',
  'pages.k8s.forms.pv.capacity.positive': '용량은 0보다 커야 합니다',
  'pages.k8s.forms.pv.capacity.unit': '용량 단위',
  'pages.k8s.forms.pv.accessModes.extra':
    '하나 이상의 액세스 모드를 선택하며 백엔드 볼륨 기능과 일치해야 합니다.',
  'pages.k8s.forms.pv.reclaimPolicy': '반환 정책',
  'pages.k8s.forms.pv.reclaimPolicy.extra':
    'PVC 삭제 후 퍼시스턴트 볼륨을 어떻게 처리할지 지정합니다.',
  'pages.k8s.forms.pv.reclaimPolicy.required': '반환 정책을 선택해 주세요',
  'pages.k8s.forms.pv.volumeMode': '볼륨 모드',
  'pages.k8s.forms.pv.storageClass.extra':
    '비워 두면 스토리지 클래스를 지정하지 않습니다.',
  'pages.k8s.forms.pv.storageClass.placeholder':
    '스토리지 클래스 이름을 입력해 주세요',
  'pages.k8s.forms.pv.mountOptions': '마운트 옵션',
  'pages.k8s.forms.pv.mountOptions.desc':
    'PV에 마운트 옵션을 추가합니다. 예: nfsvers=4.1 또는 noatime.',
  'pages.k8s.forms.pv.mountOptions.delete': '마운트 옵션 삭제',
  'pages.k8s.forms.pv.mountOptions.placeholder': '마운트 옵션을 입력해 주세요',
  'pages.k8s.forms.pv.mountOptions.first':
    '기존 마운트 옵션을 먼저 입력해 주세요.',
  'pages.k8s.forms.pv.claimRef': '사전 바인딩 클레임',
  'pages.k8s.forms.pv.claimRef.desc':
    '지정한 PVC에 사전 바인딩합니다. 보통 정적 바인딩이 꼭 필요할 때만 입력합니다.',
  'pages.k8s.forms.pv.claimRef.namespace.placeholder':
    'PVC 네임스페이스를 입력해 주세요',
  'pages.k8s.forms.pv.claimRef.name': '클레임 이름',
  'pages.k8s.forms.pv.claimRef.name.placeholder': 'PVC 이름을 입력해 주세요',
  'pages.k8s.forms.pv.claimRef.namespace.required':
    '사전 바인딩 클레임에는 네임스페이스 입력이 필요합니다',
  'pages.k8s.forms.pv.claimRef.name.required':
    '사전 바인딩 클레임에는 클레임 이름 입력이 필요합니다',
  'pages.k8s.forms.pv.metadata.desc':
    '퍼시스턴트 볼륨에 레이블과 어노테이션을 추가합니다.',
  'pages.k8s.forms.pvc.title': '퍼시스턴트 볼륨 클레임 생성',
  'pages.k8s.forms.pvc.mode': '생성 방식',
  'pages.k8s.forms.pvc.mode.required': '생성 방식을 선택해 주세요',
  'pages.k8s.forms.pvc.mode.storageClass': '스토리지 클래스로 생성',
  'pages.k8s.forms.pvc.mode.storageClass.desc':
    '기존 스토리지 클래스를 선택하여 볼륨을 생성합니다.',
  'pages.k8s.forms.pvc.mode.persistentVolume':
    '기존 퍼시스턴트 볼륨에 바인딩하여 생성',
  'pages.k8s.forms.pvc.mode.persistentVolume.desc':
    '기존 퍼시스턴트 볼륨을 선택하여 볼륨을 생성합니다.',
  'pages.k8s.forms.pvc.storageClass.default': '{name}(기본)',
  'pages.k8s.forms.pvc.storageClass.extra':
    '스토리지 클래스를 선택하여 특정 종류의 볼륨을 생성합니다.',
  'pages.k8s.forms.pvc.storageClass.required':
    '스토리지 클래스를 선택해 주세요',
  'pages.k8s.forms.pvc.storageClass.notFound':
    '사용 가능한 스토리지 클래스를 찾지 못했습니다',
  'pages.k8s.forms.pvc.storageClass.placeholder':
    '스토리지 클래스를 선택하거나 입력해 주세요',
  'pages.k8s.forms.pvc.volume.extra':
    '바인딩할 퍼시스턴트 볼륨 이름을 선택하거나 입력합니다(클레임에 아직 바인딩되지 않은 퍼시스턴트 볼륨만 표시).',
  'pages.k8s.forms.pvc.volume.notFound':
    '바인딩할 수 있는 퍼시스턴트 볼륨을 찾지 못했습니다',
  'pages.k8s.forms.pvc.volumeStorageClass': '퍼시스턴트 볼륨의 스토리지 클래스',
  'pages.k8s.forms.pvc.volumeStorageClass.extra':
    '퍼시스턴트 볼륨의 스토리지 클래스와 일치해야 하며 퍼시스턴트 볼륨에 스토리지 클래스가 없으면 비워 둡니다.',
  'pages.k8s.forms.pvc.volumeStorageClass.placeholder':
    '비워 두면 퍼시스턴트 볼륨에 스토리지 클래스가 없는 것입니다',
  'pages.k8s.forms.pvc.accessModes.extra.bind':
    '퍼시스턴트 볼륨이 지원하는 액세스 모드 범위 안에 포함되어야 합니다.',
  'pages.k8s.forms.pvc.accessModes.extra.storageClass':
    '스토리지 클래스가 지원하는 하나 이상의 액세스 모드를 선택합니다.',
  'pages.k8s.forms.pvc.volumeMode': '볼륨 모드',
  'pages.k8s.forms.pvc.volumeMode.extra':
    'Filesystem은 디렉터리 형태로 마운트되며 Block은 원시 블록 디바이스 형태로 컨테이너에 제공됩니다.',
  'pages.k8s.forms.pvc.capacity': '볼륨 용량',
  'pages.k8s.forms.pvc.capacity.extra.bind':
    '요청 용량은 바인딩된 퍼시스턴트 볼륨의 용량을 초과할 수 없습니다.',
  'pages.k8s.forms.pvc.capacity.required': '볼륨 용량을 입력해 주세요',
  'pages.k8s.forms.pvc.capacity.positive': '볼륨 용량은 0보다 커야 합니다',
  'pages.k8s.forms.pvc.capacity.unit': '용량 단위',
  'pages.k8s.forms.pvc.metadata.desc': '볼륨에 메타데이터를 추가합니다.',
  'pages.k8s.forms.storageclass.title': '스토리지 클래스 생성',
  'pages.k8s.forms.storageclass.step.settings': '스토리지 클래스 설정',
  'pages.k8s.forms.storageclass.listSeparator': ',',
  'pages.k8s.forms.storageclass.isDefault': '기본 스토리지 클래스로 설정',
  'pages.k8s.forms.storageclass.isDefault.required':
    '기본 스토리지 클래스로 설정할지 선택해 주세요',
  'pages.k8s.forms.storageclass.isDefault.extra':
    '스토리지 클래스를 지정하지 않은 퍼시스턴트 볼륨 클레임은 기본 스토리지 클래스를 사용합니다.',
  'pages.k8s.forms.storageclass.isDefault.existing':
    '클러스터에 이미 기본 스토리지 클래스 {names}이(가) 있습니다. 기본 스토리지 클래스가 여러 개 동시에 있으면 스토리지 클래스를 지정하지 않은 클레임은 가장 최근에 생성된 것을 사용합니다.',
  'pages.k8s.forms.storageclass.provisioner': '프로비저너',
  'pages.k8s.forms.storageclass.provisioner.extra':
    'CSI 드라이버 또는 볼륨 플러그인 이름을 입력합니다. 예: ebs.csi.aws.com.',
  'pages.k8s.forms.storageclass.provisioner.required':
    '프로비저너를 입력해 주세요',
  'pages.k8s.forms.storageclass.reclaimPolicy': '반환 방식',
  'pages.k8s.forms.storageclass.reclaimPolicy.required':
    '반환 방식을 선택해 주세요',
  'pages.k8s.forms.storageclass.bindingMode': '볼륨 바인딩 모드',
  'pages.k8s.forms.storageclass.bindingMode.required':
    '볼륨 바인딩 모드를 선택해 주세요',
  'pages.k8s.forms.storageclass.bindingMode.extra':
    '지연 바인딩은 Pod가 볼륨을 사용할 때 비로소 퍼시스턴트 볼륨을 생성하고 바인딩합니다.',
  'pages.k8s.forms.storageclass.bindingMode.immediate': '즉시 바인딩',
  'pages.k8s.forms.storageclass.bindingMode.waitForFirstConsumer':
    '지연 바인딩',
  'pages.k8s.forms.storageclass.expansion': '볼륨 확장',
  'pages.k8s.forms.storageclass.expansion.extra':
    '생성 후 볼륨 용량 확장을 허용할지 선택합니다.',
  'pages.k8s.forms.storageclass.expansion.required':
    '볼륨 확장 허용 여부를 선택해 주세요',
  'pages.k8s.forms.storageclass.parameters': '파라미터',
  'pages.k8s.forms.storageclass.parameters.extra':
    '프로비저너(CSI 드라이버)의 요구 사항에 따라 입력하며 파라미터는 그대로 프로비저너에 전달됩니다.',
  'pages.k8s.forms.storageclass.parameters.delete': '파라미터 삭제',
  'pages.k8s.forms.storageclass.parameters.keyFirst':
    '기존 파라미터의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.storageclass.parameters.duplicate':
    '파라미터 키는 중복될 수 없습니다',
  'pages.k8s.forms.storageclass.mountOptions': '마운트 옵션',
  'pages.k8s.forms.storageclass.mountOptions.extra':
    '이 스토리지 클래스로 동적으로 생성되는 퍼시스턴트 볼륨에는 이 마운트 옵션이 적용됩니다. 예: noatime 또는 nfsvers=4.1.',
  'pages.k8s.forms.storageclass.mountOptions.delete': '마운트 옵션 삭제',
  'pages.k8s.forms.storageclass.mountOptions.placeholder':
    '마운트 옵션을 입력해 주세요',
  'pages.k8s.forms.storageclass.mountOptions.first':
    '기존 마운트 옵션을 먼저 입력해 주세요.',
  'pages.k8s.forms.storageclass.yaml.provisionerRequired':
    'YAML에는 provisioner가 포함되어야 합니다',
  'pages.k8s.forms.edit.pvc.clone.title': '퍼시스턴트 볼륨 클레임 복제',
  'pages.k8s.forms.edit.pvc.clone.name.pattern':
    '이름에는 소문자, 숫자, 하이픈만 사용할 수 있습니다',
  'pages.k8s.forms.edit.pvc.clone.name.sameAsSource':
    '이름은 현재 퍼시스턴트 볼륨 클레임과 같을 수 없습니다',
  'pages.k8s.forms.edit.pvc.clone.help':
    '복제는 현재 PVC(용량 {capacity})를 기반으로 새 퍼시스턴트 볼륨 클레임을 생성하며 액세스 모드, 볼륨 모드, 스토리지 클래스는 유지됩니다.',
  'pages.k8s.forms.edit.pvc.expand.title': '퍼시스턴트 볼륨 클레임 확장',
  'pages.k8s.forms.edit.pvc.expand.denied':
    '스토리지 클래스 {name}에서 볼륨 확장 허용이 활성화되어 있지 않아 확장할 수 없습니다. 먼저 스토리지 클래스에서 활성화한 뒤 다시 시도해 주세요.',
  'pages.k8s.forms.edit.pvc.expand.noStorageClass':
    '이 퍼시스턴트 볼륨 클레임에는 스토리지 클래스가 지정되어 있지 않아 확장할 수 없습니다.',
  'pages.k8s.forms.edit.pvc.expand.unknown':
    '스토리지 클래스 {name}을(를) 읽을 수 없어 볼륨 확장 허용 여부를 확인할 수 없습니다. 허용되지 않는 경우 제출이 클러스터에서 거부됩니다.',
  'pages.k8s.forms.edit.pvc.expand.help':
    '현재 용량은 {capacity}입니다. 용량 늘리기만 지원되며 사용하는 스토리지 클래스가 볼륨 확장을 허용해야 합니다.',
  'pages.k8s.forms.edit.pvc.size.belowCurrent':
    '용량은 현재 용량 {current} 미만일 수 없습니다',
  'pages.k8s.forms.edit.storageclass.default.unset.title':
    '기본 스토리지 클래스 해제',
  'pages.k8s.forms.edit.storageclass.default.set.title':
    '기본 스토리지 클래스로 설정',
  'pages.k8s.forms.edit.storageclass.default.others':
    '기존 기본 스토리지 클래스: {names}. 기본 스토리지 클래스가 여러 개 동시에 있으면 스토리지 클래스를 지정하지 않은 퍼시스턴트 볼륨 클레임이 가장 최근에 생성된 것을 사용하므로 먼저 기존 기본 스토리지 클래스를 해제할 것을 권장합니다.',
  'pages.k8s.forms.edit.storageclass.default.unset.confirm':
    '스토리지 클래스 {name}의 기본 설정을 해제하시겠습니까?',
  'pages.k8s.forms.edit.storageclass.default.unset.hint':
    '해제하면 스토리지 클래스를 지정하지 않은 퍼시스턴트 볼륨 클레임은 더 이상 이를 사용하지 않습니다. 이미 생성된 클레임에는 영향을 주지 않습니다.',
  'pages.k8s.forms.edit.storageclass.default.set.confirm':
    '스토리지 클래스 {name}을(를) 기본 스토리지 클래스로 설정하시겠습니까?',
  'pages.k8s.forms.edit.storageclass.default.set.hint':
    '설정하면 스토리지 클래스를 지정하지 않은 퍼시스턴트 볼륨 클레임이 이를 사용합니다. 이미 생성된 클레임에는 영향을 주지 않습니다.',
  'pages.k8s.forms.edit.storageclass.volumeOps.title': '볼륨 작업 설정',
  'pages.k8s.forms.edit.storageclass.volumeOps.allowExpansion':
    '볼륨 확장 허용',
  'pages.k8s.forms.edit.storageclass.volumeOps.help':
    '켜면 이 스토리지 클래스를 사용하는 퍼시스턴트 볼륨 클레임을 확장할 수 있습니다(스토리지 플러그인 지원도 필요). 끄는 것은 이후의 확장 요청에만 영향을 줍니다.',
  'pages.k8s.forms.ingress.title': '인그레스 생성',
  'pages.k8s.forms.ingress.nameNamespaceRequired':
    '이름과 네임스페이스를 입력해 주세요',
  'pages.k8s.forms.ingress.rules': '라우팅 규칙',
  'pages.k8s.forms.ingress.rules.required':
    '라우팅 규칙을 최소 1개 추가해 주세요',
  'pages.k8s.forms.ingress.rewriteTarget': '재작성 경로',
  'pages.k8s.forms.ingress.rewriteTarget.required':
    '재작성 경로를 입력해 주세요',
  'pages.k8s.forms.ingress.metadata.description':
    '인그레스에 메타데이터를 추가합니다.',
  'pages.k8s.forms.ingress.host': '도메인',
  'pages.k8s.forms.ingress.host.maxLength': '도메인은 최대 253자입니다',
  'pages.k8s.forms.ingress.host.pattern':
    '도메인에는 소문자, 숫자, 하이픈(-), 점(.)만 사용할 수 있으며 *.로 시작할 수 있습니다',
  'pages.k8s.forms.ingress.host.requiredForHttps':
    'HTTPS 라우팅에는 도메인 입력이 필요합니다',
  'pages.k8s.forms.ingress.host.tooltip': '비워 두면 모든 도메인에 매칭됩니다.',
  'pages.k8s.forms.ingress.protocol': '프로토콜',
  'pages.k8s.forms.ingress.path': '경로',
  'pages.k8s.forms.ingress.rewrite.example.all': '모든 경로 매칭',
  'pages.k8s.forms.ingress.rewrite.example.apiPrefix':
    '/api로 시작하는 경로 매칭',
  'pages.k8s.forms.ingress.rewrite.example.htmlSuffix':
    '/html로 끝나는 경로 매칭',
  'pages.k8s.forms.ingress.rewrite.example.userId': '/user/:id 매칭',
  'pages.k8s.forms.ingress.rewrite.example.oldToNew': '/old를 /new로 매칭',
  'pages.k8s.forms.ingress.rewrite.tooltip.intro':
    '클라이언트 요청 경로를 재작성하는 데 사용합니다. 정적 경로(예: /new-path), 동적 경로(예: /$1, /$2 등), 조합 경로(예: /v1/$1), 정규 표현식을 지원합니다',
  'pages.k8s.forms.ingress.rewrite.tooltip.usage': '용도 예시',
  'pages.k8s.forms.ingress.rewrite.tooltip.regex': '정규 표현식',
  'pages.k8s.forms.ingress.rewrite.tooltip.note':
    '참고: 정규 표현식은 path 필드의 정규 표현식과 매칭되어야 합니다',
  'pages.k8s.forms.ingress.notice.title': 'Kubernetes 1.35+ 라우팅 권장 사항',
  'pages.k8s.forms.ingress.notice.gatewayApi':
    'Ingress 리소스는 계속 사용할 수 있습니다. 복잡한 트래픽 거버넌스 기능을 새로 구축할 때는 Gateway API 검토를 권장합니다.',
  'pages.k8s.forms.ingress.notice.tls':
    'HTTPS 라우팅에서는 TLS Secret을 명시적으로 지정할 것을 권장합니다. 백엔드 포트는 포트 번호 또는 이름 있는 포트를 지원합니다.',
  'pages.k8s.forms.ingress.ingressClass.tooltip':
    '이 Ingress를 처리할 컨트롤러 클래스를 지정합니다.',
  'pages.k8s.forms.ingress.ingressClass.placeholder': '예: nginx, alb, traefik',
  'pages.k8s.forms.ingress.tlsSecret.tooltip':
    'HTTPS 라우팅에 사용되는 TLS Secret이며 tls.crt와 tls.key가 포함되어야 합니다.',
  'pages.k8s.forms.ingress.tlsSecret.placeholder': '예: example-com-tls',
  'pages.k8s.forms.ingress.summary.separator': ',',
  'pages.k8s.forms.ingress.customBackend': '사용자 지정 백엔드',
  'pages.k8s.forms.ingress.resourceBackend': '리소스 백엔드: {kind}/{name}',
  'pages.k8s.forms.ingress.allHosts': '모든 도메인',
  'pages.k8s.forms.ingress.summary.protocol': '프로토콜: {protocol}',
  'pages.k8s.forms.ingress.summary.paths': '경로: {paths}',
  'pages.k8s.forms.ingress.summary.services': '서비스: {services}',
  'pages.k8s.forms.ingress.summary.count': '수량: {count}',
  'pages.k8s.forms.ingress.rule.add': '라우팅 규칙 추가',
  'pages.k8s.forms.ingress.rule.edit': '라우팅 규칙 편집',
  'pages.k8s.forms.ingress.rule.delete': '라우팅 규칙 삭제',
  'pages.k8s.forms.ingress.rule.addDescription':
    '라우팅 규칙을 추가하여 도메인 경로를 서비스에 매핑합니다.',
  'pages.k8s.forms.ingress.rule.incomplete': '라우팅 규칙 설정을 완성해 주세요',
  'pages.k8s.forms.ingress.rewrite': '경로 재작성',
  'pages.k8s.forms.ingress.rewrite.description':
    '정규 표현식으로 현재 라우팅 규칙의 재작성 경로를 설정합니다',
  'pages.k8s.forms.ingress.port.notFound':
    '포트 번호 또는 포트 이름을 입력해 주세요',
  'pages.k8s.forms.ingress.port.required': '포트를 선택해 주세요',
  'pages.k8s.forms.ingress.paths.required': '경로를 최소 1개 추가해 주세요',
  'pages.k8s.forms.ingress.path.required': '경로를 입력해 주세요',
  'pages.k8s.forms.ingress.path.leadingSlash': '경로는 /로 시작해야 합니다',
  'pages.k8s.forms.ingress.path.delete': '경로 삭제',
  'pages.k8s.forms.ingress.pathType': '매칭 방식',
  'pages.k8s.forms.ingress.pathType.required': '매칭 방식을 선택해 주세요',
  'pages.k8s.forms.ingress.service.required': '서비스를 선택해 주세요',
  'pages.k8s.forms.ingressclass.title': 'IngressClass 생성',
  'pages.k8s.forms.ingressclass.parameters': '파라미터 참조',
  'pages.k8s.forms.ingressclass.parameters.extra':
    '파라미터 참조는 컨트롤러에 필요한 설정 리소스를 연결하는 데 사용합니다. 사용하지 않으면 spec.parameters가 출력되지 않습니다.',
  'pages.k8s.forms.ingressclass.parameters.required':
    '파라미터 참조 사용 여부를 선택해 주세요',
  'pages.k8s.forms.ingressclass.parameters.notEnabled': '사용 안 함',
  'pages.k8s.forms.ingressclass.parameters.kindRequired':
    '파라미터 참조에는 유형 입력이 필요합니다',
  'pages.k8s.forms.ingressclass.parameters.nameRequired':
    '파라미터 참조에는 이름 입력이 필요합니다',
  'pages.k8s.forms.ingressclass.parameters.namespaceRequired':
    '네임스페이스 수준 파라미터 참조에는 네임스페이스 입력이 필요합니다',
  'pages.k8s.forms.ingressclass.labelKeyDuplicate':
    '레이블 키는 중복될 수 없습니다',
  'pages.k8s.forms.ingressclass.annotationKeyDuplicate':
    '어노테이션 키는 중복될 수 없습니다',
  'pages.k8s.forms.ingressclass.controller': '컨트롤러',
  'pages.k8s.forms.ingressclass.controller.required':
    '컨트롤러를 입력해 주세요',
  'pages.k8s.forms.ingressclass.controller.maxLength':
    '컨트롤러는 최대 250자입니다',
  'pages.k8s.forms.ingressclass.controller.extra':
    '보통 도메인 경로 형식입니다. 예: k8s.io/ingress-nginx.',
  'pages.k8s.forms.ingressclass.isDefault': '기본 IngressClass',
  'pages.k8s.forms.ingressclass.isDefault.extra':
    '설정하면 ingressclass.kubernetes.io/is-default-class 어노테이션이 출력됩니다.',
  'pages.k8s.forms.ingressclass.isDefault.required':
    '기본 클래스로 지정할지 선택해 주세요',
  'pages.k8s.forms.ingressclass.metadata.description':
    'IngressClass 리소스에 레이블과 어노테이션을 추가합니다.',
  'pages.k8s.forms.ingressclass.scope': '범위',
  'pages.k8s.forms.ingressclass.scope.cluster': '클러스터 수준',
  'pages.k8s.forms.ingressclass.scope.namespace': '네임스페이스 수준',
  'pages.k8s.forms.ingressclass.scope.required':
    '파라미터 범위를 선택해 주세요',
  'pages.k8s.forms.ingressclass.scope.placeholder': '범위를 선택해 주세요',
  'pages.k8s.forms.ingressclass.apiGroup': 'API 그룹',
  'pages.k8s.forms.ingressclass.apiGroup.extra':
    '예: k8s.example.com. 코어 API 그룹은 비워 둘 수 있습니다.',
  'pages.k8s.forms.ingressclass.apiGroup.placeholder':
    'API 그룹을 입력해 주세요',
  'pages.k8s.forms.ingressclass.parameterKind.required':
    '파라미터 리소스 유형을 입력해 주세요',
  'pages.k8s.forms.ingressclass.parameterName.required':
    '파라미터 리소스 이름을 입력해 주세요',
  'pages.k8s.forms.ingressclass.parameterNamespace.required':
    '파라미터 네임스페이스를 입력해 주세요',
  'pages.k8s.forms.ingressclass.yaml.noNamespace':
    'IngressClass는 클러스터 수준 리소스이므로 YAML에 metadata.namespace가 포함되면 안 됩니다',
  'pages.k8s.forms.ingressclass.yaml.controllerRequired':
    'YAML에는 spec.controller가 포함되어야 합니다',
  'pages.k8s.forms.ingressclass.yaml.parametersKindName':
    'YAML의 spec.parameters에는 kind와 name이 포함되어야 합니다',
  'pages.k8s.forms.ingressclass.yaml.parametersScope':
    'YAML의 spec.parameters.scope는 Cluster 또는 Namespace여야 합니다',
  'pages.k8s.forms.ingressclass.yaml.parametersNamespaceRequired':
    '네임스페이스 수준 파라미터 참조에는 namespace가 포함되어야 합니다',
  'pages.k8s.forms.ingressclass.yaml.parametersNamespaceOnlyNamespaced':
    'Namespace 범위의 파라미터 참조만 namespace를 포함할 수 있습니다',
  'pages.k8s.forms.networkpolicy.title': 'NetworkPolicy 생성',
  'pages.k8s.forms.networkpolicy.denyAll': '모두 거부',
  'pages.k8s.forms.networkpolicy.ingress': '인그레스 규칙',
  'pages.k8s.forms.networkpolicy.egress': '이그레스 규칙',
  'pages.k8s.forms.networkpolicy.source': '출발지',
  'pages.k8s.forms.networkpolicy.destination': '대상',
  'pages.k8s.forms.networkpolicy.metadata.description':
    'NetworkPolicy 리소스에 레이블과 어노테이션을 추가합니다.',
  'pages.k8s.forms.networkpolicy.policyTypes': '정책 유형',
  'pages.k8s.forms.networkpolicy.policyTypes.required':
    '정책 유형을 최소 1개 선택해 주세요',
  'pages.k8s.forms.networkpolicy.policyTypes.ingress': '인그레스 트래픽',
  'pages.k8s.forms.networkpolicy.policyTypes.egress': '이그레스 트래픽',
  'pages.k8s.forms.networkpolicy.policyTypes.description':
    'NetworkPolicy가 적용되는 트래픽 방향을 선택합니다. 선택하지 않은 방향은 해당 규칙이 출력되지 않습니다.',
  'pages.k8s.forms.networkpolicy.policyTypes.tooltip':
    'spec.policyTypes에 해당합니다.',
  'pages.k8s.forms.networkpolicy.podSelector.description':
    '비워 두면 현재 네임스페이스의 모든 Pod에 매칭됩니다.',
  'pages.k8s.forms.networkpolicy.podSelector.tooltip':
    'spec.podSelector에 해당하며 matchLabels와 matchExpressions를 사용할 수 있습니다.',
  'pages.k8s.forms.networkpolicy.podSelector.emptyHint':
    '매칭 조건이 입력되지 않았습니다. 빈 podSelector가 출력되며 정책은 이 네임스페이스의 모든 Pod에 적용됩니다.',
  'pages.k8s.forms.networkpolicy.selector.expressionKeyFirst':
    '기존 표현식의 키를 먼저 입력해 주세요.',
  'pages.k8s.forms.networkpolicy.selector.expressionKeyRequired':
    '{label}의 표현식에는 키 입력이 필요합니다',
  'pages.k8s.forms.networkpolicy.selector.expressionValuesRequired':
    '{label}의 {operator} 표현식에는 값을 최소 1개 입력해야 합니다',
  'pages.k8s.forms.networkpolicy.matchLabels': '매칭 레이블',
  'pages.k8s.forms.networkpolicy.matchLabels.description':
    'key/value로 Kubernetes 레이블을 정확히 매칭합니다.',
  'pages.k8s.forms.networkpolicy.matchLabels.delete': '매칭 레이블 삭제',
  'pages.k8s.forms.networkpolicy.matchExpressions': '매칭 표현식',
  'pages.k8s.forms.networkpolicy.matchExpressions.description':
    'In, NotIn, Exists, DoesNotExist 조건 표현식을 지원합니다.',
  'pages.k8s.forms.networkpolicy.matchExpressions.valuesPlaceholder':
    '값을 입력한 후 Enter',
  'pages.k8s.forms.networkpolicy.matchExpressions.noValues': '값 입력 불필요',
  'pages.k8s.forms.networkpolicy.matchExpressions.delete': '표현식 삭제',
  'pages.k8s.forms.networkpolicy.namespaceSelector': '네임스페이스 셀렉터',
  'pages.k8s.forms.networkpolicy.peerType.podAndNamespace':
    'Pod + 네임스페이스',
  'pages.k8s.forms.networkpolicy.peerType.ipBlock': 'IP 대역',
  'pages.k8s.forms.networkpolicy.ipBlock.cidrPlaceholder':
    'CIDR, 예: 10.0.0.0/24',
  'pages.k8s.forms.networkpolicy.ipBlock.exceptPlaceholder':
    '제외할 CIDR, 입력 후 Enter',
  'pages.k8s.forms.networkpolicy.ipBlock.cidrInvalid':
    'CIDR 형식이 올바르지 않습니다. 예: 10.0.0.0/24 또는 fd00::/64',
  'pages.k8s.forms.networkpolicy.ipBlock.exceptInvalid':
    '제외 대역 {item}은(는) 올바른 CIDR이 아닙니다',
  'pages.k8s.forms.networkpolicy.ipBlock.exceptNotSubset':
    '제외 대역 {item}은(는) {cidr}의 진부분집합이어야 합니다',
  'pages.k8s.forms.networkpolicy.port.range':
    '포트 번호는 1-65535 범위여야 합니다',
  'pages.k8s.forms.networkpolicy.port.namePattern':
    '포트 이름은 최대 15자이며 소문자, 숫자, 하이픈(-)만 사용할 수 있고 문자를 최소 1개 포함해야 합니다',
  'pages.k8s.forms.networkpolicy.port.placeholder': '포트 번호 또는 포트 이름',
  'pages.k8s.forms.networkpolicy.port.add': '포트 추가',
  'pages.k8s.forms.networkpolicy.endPort': '끝 포트',
  'pages.k8s.forms.networkpolicy.endPort.portMustBeNumber':
    '끝 포트를 설정할 때 포트는 숫자여야 합니다',
  'pages.k8s.forms.networkpolicy.endPort.range':
    '끝 포트는 1-65535 범위여야 합니다',
  'pages.k8s.forms.networkpolicy.endPort.lessThanPort':
    '끝 포트는 시작 포트 미만일 수 없습니다',
  'pages.k8s.forms.networkpolicy.endPort.hint':
    '끝 포트는 포트 범위에 사용합니다. 시작 포트가 숫자이고 끝 포트가 시작 포트 이상이어야 합니다.',
  'pages.k8s.forms.networkpolicy.peer.cidrRequired':
    '{peer} {index}의 IP 대역에는 CIDR 입력이 필요합니다',
  'pages.k8s.forms.networkpolicy.peer.cidrInvalid':
    '{peer} {index}의 CIDR {cidr} 형식이 올바르지 않습니다',
  'pages.k8s.forms.networkpolicy.peer.prefix': '{peer} {index}의 {message}',
  'pages.k8s.forms.networkpolicy.peer.podSelectorOf':
    '{peer} {index}의 Pod 셀렉터',
  'pages.k8s.forms.networkpolicy.peer.namespaceSelectorOf':
    '{peer} {index}의 네임스페이스 셀렉터',
  'pages.k8s.forms.networkpolicy.rule.prefix': '{rule} {index}: {message}',
  'pages.k8s.forms.networkpolicy.summary.peers': '{label}: {text}',
  'pages.k8s.forms.networkpolicy.summary.ports': '포트: {text}',
  'pages.k8s.forms.networkpolicy.summary.portCount': '포트 {count}개',
  'pages.k8s.forms.networkpolicy.summary.allPorts': '모든 포트',
  'pages.k8s.forms.networkpolicy.ingress.add': '인그레스 규칙 추가',
  'pages.k8s.forms.networkpolicy.ingress.addDescription':
    '대상 Pod에 접근을 허용할 출발지와 포트를 설정합니다.',
  'pages.k8s.forms.networkpolicy.ingress.description':
    '규칙에 부합하는 출발지의 대상 Pod 접근을 허용합니다',
  'pages.k8s.forms.networkpolicy.ingress.delete': '인그레스 규칙 삭제',
  'pages.k8s.forms.networkpolicy.ingress.addPeer': '출발지 추가',
  'pages.k8s.forms.networkpolicy.ingress.deletePeer': '출발지 삭제',
  'pages.k8s.forms.networkpolicy.ingress.peerCount': '출발지 {count}개',
  'pages.k8s.forms.networkpolicy.ingress.allPeers': '모든 출발지',
  'pages.k8s.forms.networkpolicy.ingress.denyAll':
    '인그레스 규칙이 추가되지 않았습니다. ingress: []가 출력되어 선택한 Pod의 모든 인그레스 트래픽이 거부됩니다.',
  'pages.k8s.forms.networkpolicy.ingress.disabled':
    '정책 유형에서 인그레스 트래픽을 선택하지 않아 생성 시 ingress 규칙이 출력되지 않습니다.',
  'pages.k8s.forms.networkpolicy.ingress.tooltip':
    'spec.ingress에 해당합니다. 규칙이 없으면 빈 배열이 출력되어 모든 인그레스 트래픽이 거부됩니다.',
  'pages.k8s.forms.networkpolicy.egress.add': '이그레스 규칙 추가',
  'pages.k8s.forms.networkpolicy.egress.addDescription':
    '대상 Pod가 접근할 수 있는 대상과 포트를 설정합니다.',
  'pages.k8s.forms.networkpolicy.egress.description':
    '대상 Pod가 규칙에 부합하는 대상에 접근하는 것을 허용합니다',
  'pages.k8s.forms.networkpolicy.egress.delete': '이그레스 규칙 삭제',
  'pages.k8s.forms.networkpolicy.egress.addPeer': '대상 추가',
  'pages.k8s.forms.networkpolicy.egress.deletePeer': '대상 삭제',
  'pages.k8s.forms.networkpolicy.egress.peerCount': '대상 {count}개',
  'pages.k8s.forms.networkpolicy.egress.allPeers': '모든 대상',
  'pages.k8s.forms.networkpolicy.egress.denyAll':
    '이그레스 규칙이 추가되지 않았습니다. egress: []가 출력되어 선택한 Pod의 모든 이그레스 트래픽이 거부됩니다.',
  'pages.k8s.forms.networkpolicy.egress.disabled':
    '정책 유형에서 이그레스 트래픽을 선택하지 않아 생성 시 egress 규칙이 출력되지 않습니다.',
  'pages.k8s.forms.networkpolicy.egress.tooltip':
    'spec.egress에 해당합니다. 규칙이 없으면 빈 배열이 출력되어 모든 이그레스 트래픽이 거부됩니다.',
  'pages.k8s.forms.secret.binaryValue': '바이너리 데이터',
  'pages.k8s.forms.secret.type.opaque': '기본',
  'pages.k8s.forms.secret.type.tls': 'TLS 정보',
  'pages.k8s.forms.secret.type.dockerconfigjson': '레지스트리 정보',
  'pages.k8s.forms.secret.type.basicAuth': '사용자 이름과 비밀번호',
  'pages.k8s.forms.secret.data.atLeastOne': '데이터를 최소 1개 추가해 주세요',
  'pages.k8s.forms.secret.metadata.keyRequired': '{title}의 키를 입력해 주세요',
  'pages.k8s.forms.secret.metadata.keyInvalid':
    "{title}의 키 '{keyName}'이(가) 올바르지 않습니다",
  'pages.k8s.forms.secret.metadata.keyDuplicate':
    '{title}의 키는 중복될 수 없습니다',
  'pages.k8s.forms.secret.certificate': '인증서',
  'pages.k8s.forms.secret.certificate.required': '인증서를 입력해 주세요',
  'pages.k8s.forms.secret.privateKey': '개인 키',
  'pages.k8s.forms.secret.privateKey.required': '개인 키를 입력해 주세요',
  'pages.k8s.forms.secret.registryAddress': '레지스트리 주소',
  'pages.k8s.forms.secret.registryAddress.required':
    '레지스트리 주소를 입력해 주세요',
  'pages.k8s.forms.secret.registryAddress.extra':
    '레지스트리 주소를 설정합니다. 예: docker.io.',
  'pages.k8s.forms.secret.registryAddress.placeholder': '예: docker.io',
  'pages.k8s.forms.secret.email': '이메일',
  'pages.k8s.forms.secret.email.placeholder': '이메일을 입력해 주세요',
  'pages.k8s.forms.secret.registry.incomplete':
    '레지스트리 주소, 사용자 이름, 비밀번호를 설정해 주세요.',
  'pages.k8s.forms.secret.dataSettings': '데이터 설정',
  'pages.k8s.forms.secret.createTitle': 'Secret 생성',
  'pages.k8s.forms.secret.metadata.description':
    'Secret 리소스에 레이블과 어노테이션을 추가합니다.',
  'pages.k8s.forms.secret.dataEditor.addDescription':
    '키-값 쌍 데이터를 추가합니다.',
  'pages.k8s.forms.secret.dataEditor.keyDuplicate': '키는 중복될 수 없습니다',
  'pages.k8s.forms.secret.dataEditor.systemKey':
    '{keyName}은(는) 시스템 생성 필드입니다',
  'pages.k8s.forms.configmap.createTitle': 'ConfigMap 생성',
  'pages.k8s.forms.configmap.metadata.description':
    'ConfigMap 리소스에 레이블과 어노테이션을 추가합니다.',
  'pages.k8s.forms.configmap.data.keyRequired': '데이터 키를 입력해 주세요',
  'pages.k8s.forms.configmap.data.keyUsedByBinary':
    '키 {keyName}은(는) 이미 바이너리 데이터에서 사용 중입니다',
  'pages.k8s.forms.configmap.yaml.dataNotObject':
    'YAML의 data는 키-값 객체여야 합니다',
  'pages.k8s.forms.configmap.yaml.dataValueNotString':
    'YAML의 data 값은 문자열이어야 합니다',
  'pages.k8s.forms.edit.secret.hiddenPlaceholder':
    '숨겨져 있습니다. 새 내용을 입력하면 교체됩니다',
  'pages.k8s.forms.edit.secret.keepHint': '비워 두면 원래 값을 유지합니다.',
  'pages.k8s.forms.edit.secret.docker.hiddenCanReveal':
    '레지스트리 정보가 숨겨져 있습니다. 평문 보기를 클릭하면 레지스트리 주소, 사용자 이름, 비밀번호를 편집할 수 있습니다. 아래에서 .dockerconfigjson 내용 전체를 교체할 수도 있습니다.',
  'pages.k8s.forms.edit.secret.docker.hiddenNoPermission':
    '레지스트리 정보가 숨겨져 있고 현재 계정에는 평문 보기 권한이 없어 레지스트리 주소, 사용자 이름, 비밀번호를 편집할 수 없습니다. 아래에서 .dockerconfigjson 내용 전체를 교체하거나 레이블과 어노테이션만 수정할 수 있습니다.',
  'pages.k8s.forms.edit.secret.docker.unparsed':
    '.dockerconfigjson에서 레지스트리 정보를 해석할 수 없어 아래에서 내용 전체를 교체하는 것만 가능합니다.',
  'pages.k8s.forms.edit.secret.docker.replaced':
    '.dockerconfigjson을 전체 교체했습니다. 레지스트리 정보는 교체한 내용을 따르며 교체를 취소하면 폼 편집으로 돌아갑니다.',
  'pages.k8s.forms.edit.secret.mask.notAllowed':
    '마스크 {mask}은(는) 사용할 수 없습니다',
  'pages.k8s.forms.edit.secret.mask.valueNotAllowed':
    '값에는 마스크 {mask}을(를) 사용할 수 없습니다',
  'pages.k8s.forms.edit.secret.mask.keyValueNotAllowed':
    '키 {keyName}의 값에는 마스크 {mask}을(를) 사용할 수 없습니다',
  'pages.k8s.forms.edit.secret.mask.fieldNotAllowed':
    '{title}에는 마스크 {mask}을(를) 사용할 수 없습니다',
  'pages.k8s.forms.edit.secret.data.renameHidden':
    '키 {sourceKey}의 값이 숨겨져 있습니다. 이름을 바꾸기 전에 새 값을 먼저 입력해 주세요',
  'pages.k8s.forms.edit.secret.typeImmutable':
    '유형은 생성 후 수정할 수 없습니다.',
  'pages.k8s.forms.edit.secret.otherData': '기타 데이터',
  'pages.k8s.forms.edit.secret.revealed':
    '평문을 표시했습니다. 수정하지 않은 데이터는 저장 시 원래 값이 유지됩니다.',
  'pages.k8s.forms.edit.secret.hiddenNoPermission':
    '기존 데이터의 값이 숨겨져 있고 현재 계정에는 평문 보기 권한이 없습니다. 새 값을 직접 입력해 교체할 수 있습니다.',
  'pages.k8s.forms.edit.secret.reveal': '평문 보기',
  'pages.k8s.forms.edit.secret.hiddenHint':
    '기존 데이터의 값이 숨겨져 있습니다. 평문 보기는 작업 감사에 기록되며 새 값을 직접 입력해 교체할 수도 있습니다.',
  'pages.k8s.forms.edit.secret.immutable':
    '이 Secret은 불변(immutable)으로 설정되어 있어 데이터를 수정할 수 없으며 레이블과 어노테이션만 편집할 수 있습니다.',
  'pages.k8s.forms.edit.secret.tag.new': '신규',
  'pages.k8s.forms.edit.secret.tag.modified': '수정됨',
  'pages.k8s.forms.edit.secret.undo': '수정 되돌리기',
  'pages.k8s.forms.edit.secret.replaceData': '데이터 교체',
  'pages.k8s.forms.edit.secret.replaceNotice':
    '현재 값은 숨겨져 있습니다. 저장하면 아래에 입력한 내용으로 원래 값을 교체합니다. 교체하지 않으려면 취소를 눌러 주세요.',
  'pages.k8s.forms.edit.secret.dataEditor.fillAbove':
    '{keyName}은(는) 위의 폼 항목에 입력해 주세요',
  'pages.k8s.forms.edit.configmap.immutable':
    '이 ConfigMap은 불변(immutable)으로 설정되어 있어 데이터를 수정할 수 없으며 레이블과 어노테이션만 편집할 수 있습니다.',
  'pages.k8s.forms.edit.configmap.binaryKeysNotice':
    '바이너리 데이터({keys})는 여기서 편집하지 않으며 저장 시 그대로 유지됩니다.',
  'pages.k8s.forms.edit.service.accessMode.description':
    '클러스터 외부에서 서비스에 액세스하는 방식을 설정합니다.',
  'pages.k8s.forms.edit.service.accessMode.none': '없음',
  'pages.k8s.forms.edit.service.lbClass.description':
    '어떤 종류의 로드 밸런서 구현이 이 Service를 담당할지 지정합니다.',
  'pages.k8s.forms.edit.service.lbClass.placeholder': '예: service.k8s.aws/nlb',
  'pages.k8s.forms.edit.service.nodePortAllocation': 'NodePort 할당',
  'pages.k8s.forms.edit.service.nodePortAllocation.description':
    'LoadBalancer가 NodePort를 자동으로 할당할지 제어합니다.',
  'pages.k8s.forms.edit.service.nodePortAllocation.checkbox':
    'LoadBalancer 서비스에 NodePort 자동 할당',
  'pages.k8s.forms.edit.service.externalTrafficPolicy': '외부 트래픽 정책',
  'pages.k8s.forms.edit.service.externalTrafficPolicy.description':
    'Local은 클라이언트 원본 IP를 유지할 수 있으며 Cluster는 클러스터 범위에서 전달합니다.',
  'pages.k8s.forms.edit.service.externalTrafficPolicy.placeholder':
    '기본적으로 클러스터가 결정',
  'pages.k8s.forms.edit.service.annotations.description':
    '어노테이션으로 로드 밸런서 관련 설정을 보완합니다.',
  'pages.k8s.forms.edit.service.externalAccessTitle': '외부 액세스 편집',
  'pages.k8s.forms.edit.service.settingsTitle': '서비스 설정 편집',
  'pages.k8s.forms.edit.ingress.annotationsTitle': '어노테이션 편집',
  'pages.k8s.forms.edit.ingress.annotations.description':
    '인그레스에 어노테이션 정보를 설정합니다.',
  'pages.k8s.forms.edit.ingress.annotations.keyRequired':
    '어노테이션 Key는 비울 수 없습니다',
  'pages.k8s.forms.edit.ingress.annotations.keyDuplicate':
    '어노테이션 Key는 중복될 수 없습니다',
  'pages.k8s.forms.edit.ingress.rulesTitle': '라우팅 규칙 편집',
  'pages.k8s.forms.edit.workload.updateStrategy.description':
    '워크로드가 Pod 레플리카를 업데이트할 때 사용하는 정책을 설정합니다.',
  'pages.k8s.forms.edit.workload.strategyType': '정책 유형',
  'pages.k8s.forms.edit.workload.containers.description':
    '컨테이너 이미지, 포트, 리소스, 고급 설정을 관리합니다.',
  'pages.k8s.forms.edit.workload.storage.description':
    'Pod에 퍼시스턴트 볼륨, 임시 볼륨, ConfigMap 또는 Secret을 마운트합니다.',
  'pages.k8s.forms.edit.workload.scheduling': 'Pod 스케줄링 규칙',
  'pages.k8s.forms.edit.workload.scheduling.description':
    'Pod 레플리카를 노드에 스케줄링하는 규칙을 설정합니다.',
  'pages.k8s.forms.edit.workload.ruleType': '규칙 유형',
  'pages.k8s.forms.edit.workload.termination': 'Pod 그레이스풀 종료',
  'pages.k8s.forms.edit.workload.termination.description':
    '컨테이너 종료 전 대기 시간을 설정하며 시간이 지나면 컨테이너가 강제 종료됩니다.',
};
