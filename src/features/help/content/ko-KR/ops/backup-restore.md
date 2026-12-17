<!-- zh-CN 판에서 번역(원본은 deploy/docs/backup-restore.md에서 동기화); 소스 변경 후 번역도 함께 갱신하세요 -->

# 백업과 복구

compose 배포는 `scripts/compose-backup.sh` / `compose-restore.sh`를, 바이너리 배포는 `scripts/binary-backup.sh` / `binary-restore.sh`를 씁니다. 경로는 모두 `deploy/` 기준입니다.
관련 문서: 설치(설치 패키지 내의 `deploy/docs/install.md` 참고), [업그레이드](upgrade.md), [설정 참조](configuration.md).

> [!WARNING]
> 이 네 스크립트는 아직 실제로 실행해 본 적이 없습니다. 이것에 의존하기 전에 5절에 따라 복구 훈련을 한 번 진행하세요.

Helm 배포에는 대응하는 백업 스크립트가 없습니다. 6절을 참고하세요.

## 1. 백업할 것 {#what-to-backup}

세 가지는 어느 하나도 빠질 수 없습니다:

| 내용                  | 위치                                                                                                                       | 잃어버렸을 때 결과 |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| 데이터베이스 `reborn` | PostgreSQL                                                                                                                 | 전체 업무 데이터   |
| 업로드 디렉터리       | core의 `uploads`(compose에서는 데이터 볼륨, 바이너리에서는 `/var/lib/reborn/core/uploads`). 시스템 로고, 아바타, 첨부 파일 | 업로드된 파일      |
| 키 파일               | compose: `compose/.env`. 바이너리: `/etc/reborn/` 디렉터리 전체. Helm: Secret                                              | 아래 참고          |

키 파일 안의 각 키는 무게가 다릅니다:

- `REBORN_NOTIFY_MASTER_KEY`(자격 증명 암호화 마스터 키)는 대체할 수 없습니다. 알림 채널, 클라우드 계정, 클러스터 토큰, 작업 자격 증명, 코드 플랫폼 자격 증명 등을 모두 이 키로 AES-256-GCM 암호화해 데이터베이스에 저장하므로,
  이 키가 없으면 암호문을 풀 수 없어 화면에서 자격 증명을 하나씩 다시 입력하는 방법뿐입니다. 이 키의 지문은 데이터베이스의 `system_key_check` 테이블에도 등록되어 있어 각 서비스가 시작 시 대조하고, 일치하지 않으면 곧바로 시작에 실패합니다.
- `REBORN_K8S_INTERNAL_KEY`, `REBORN_AI_INTERNAL_KEY`, `REBORN_CICD_INTERNAL_KEY`, 그리고 로그 및 트레이스 데이터 플레인을 켰을 때의 `REBORN_TELEMETRY_INTERNAL_KEY`는 서비스 사이의 서명 키입니다. 데이터베이스에 저장되는 데이터를 암호화하지는 않지만 마찬가지로 지문으로 대조합니다. 값을 바꾸면 서비스가 시작을 거부합니다.
  정말 잃어버렸을 때의 수습 방법은 있습니다. 해당 서비스를 멈추고 `system_key_check`에서 대응하는 행(`name`은 각각 `k8s_internal`, `ai_internal`, `cicd_internal`, `telemetry_internal`)을 삭제한 뒤, 새 키로 core를 먼저 시작합니다(core가 다시 등록합니다).
- `REBORN_SECURITY_JWT_SECRET`는 잃어버려도 새로 바꿀 수 있으며, 대가는 전체 사용자가 다시 로그인하는 것입니다.
- `POSTGRES_PASSWORD`(compose)와 각 `NATS_PASSWORD_*`: 완전히 새로운 환경에 복구할 때는 백업의 값으로 초기화하면 되고, 기존 데이터 볼륨에서 값을 바꿔도 데이터베이스에 이미 있는 비밀번호는 바뀌지 않습니다.

그러므로 데이터베이스 백업은 그 시점의 키 파일과 함께 보관해야 합니다. 데이터베이스만 있고 마스터 키가 없는 백업은 불완전합니다.

## 2. 백업 {#backup}

compose(서비스를 멈추지 않아도 됩니다. postgres 컨테이너가 실행 중이고 건강해야 하며, 로컬에 core 이미지가 있어야 합니다. 스크립트가 그것으로 임시 컨테이너를 띄워 업로드 디렉터리를 묶습니다):

```bash
scripts/compose-backup.sh                 # compose/backups/<프로젝트 이름>-<YYYYmmdd-HHMMSS>/로 출력
scripts/compose-backup.sh /data/backups   # 출력 루트 디렉터리 지정
```

바이너리(root로 실행. 로컬에 `pg_dump` / `pg_dumpall` / `pg_restore`가 있고 버전이 서버보다 낮지 않아야 함):

```bash
sudo scripts/binary-backup.sh                 # /var/backups/reborn/<YYYYmmdd-HHMMSS>/로 출력
sudo scripts/binary-backup.sh /data/backups
```

백업 디렉터리의 내용:

| 파일             | 내용                                                                                                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reborn.dump`    | `pg_dump` 커스텀 형식. 데이터베이스 `reborn`의 전체 내용                                                                                                                                                      |
| `roles.sql`      | 클러스터 수준 역할 정의. 비밀번호 미포함(마이그레이션이 만든 NOLOGIN 그룹 역할은 데이터베이스 수준 백업에 없음). 연결 계정이 슈퍼 사용자가 아니면 내보내기가 실패할 수 있으며, 스크립트는 건너뛰고 경고합니다 |
| `uploads.tar.gz` | core의 로컬 업로드 디렉터리. 바이너리 배포에서 `/var/lib/reborn/core/uploads`가 없으면 이 파일은 없습니다                                                                                                     |
| `env.backup`     | compose: 현재 `.env` 파일. 바이너리: `/etc/reborn` 디렉터리 전체. 권한 600 / 700. `BACKUP_INCLUDE_ENV=0`이면 복사하지 않습니다                                                                                |

백업 디렉터리는 소유자만 읽고 쓸 수 있는 권한으로 생성됩니다. 스크립트는 마지막에 `pg_restore -l`로 내보낸 아카이브를 읽을 수 있는지 검증하며, 읽을 수 없으면 오류를 냅니다. 데이터베이스 내보내기가 비어 있어도 마찬가지로 오류입니다.

백업되지 않는 것:

- NATS JetStream 안의 전송 중인 이벤트.
- Prometheus 데이터(선택적 자가 모니터링).
- 지속적 배포 엔진의 의존성 캐시와 산출물(다시 만들 수 있음).
- S3 호환 객체 스토리지에 보관된 업로드 파일(업로드 드라이버를 `s3`로 바꾼 뒤의 파일은 `uploads`에 없으며, 객체 스토리지 자체의 수단으로 보호합니다).
- 이미지, 설치 패키지, 소스 코드. 복구할 때는 다시 빌드하거나 가져오거나 해당 버전의 설치 패키지를 구할 수 있어야 합니다.

`env.backup`는 평문 키입니다. 백업 디렉터리는 키와 같은 등급으로 보관하세요(암호화, 접근 제한, 원격 보관).
키와 데이터를 같은 곳에 두고 싶지 않으면 `BACKUP_INCLUDE_ENV=0`을 쓰되, 키 파일을 따로 안전하게 보관하고 이 데이터베이스 백업과 대응될 수 있어야 합니다.

## 3. 백업 계획 권장 {#schedule}

- 매일 한 번, 업무가 한가한 시간대에. 업그레이드 전에는 수동으로 한 번 더 합니다.
- 스크립트는 옛 백업을 정리하지 않으므로 몇 세대를 남길지, 어떻게 정리할지는 스스로 정해야 합니다.
- 백업은 이 머신을 벗어나게 하세요. 같은 디스크 위의 백업은 디스크 고장을 막지 못합니다.
- 정기적으로 복구 훈련을 하세요. 복구해 본 적 없는 백업은 의미가 없습니다.

cron 예시(경로는 실제 경로로 바꾸세요. compose는 실행 사용자가 docker 권한을, 바이너리는 root여야 함):

```
0 3 * * * /srv/reborn/deploy/scripts/compose-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
0 3 * * * /opt/reborn/current/deploy/scripts/binary-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
```

## 4. 복구 {#restore}

```bash
scripts/compose-restore.sh <백업 디렉터리>          # 대화형 확인, yes를 입력하면 계속
scripts/compose-restore.sh <백업 디렉터리> --yes    # 묻지 않음
sudo scripts/binary-restore.sh <백업 디렉터리> [--yes]
```

> [!WARNING]
> 복구는 현재 데이터베이스와 업로드 디렉터리를 덮어씁니다. 기존 데이터가 모두 사라지며 되돌릴 수 없습니다.

전제:

|               | compose                                                         | 바이너리                                       |
| ------------- | --------------------------------------------------------------- | ---------------------------------------------- |
| 실행 계정     | docker 권한이 있는 사용자                                       | root                                           |
| 환경          | `compose/.env`가 존재함(또는 `REBORN_ENV_FILE`이 가리키는 파일) | `install.sh binary`로 설치되어 있음            |
| 도구          | Docker Engine ≥ 23.0, compose 플러그인 ≥ 2.20                   | 로컬에 `psql`, `pg_restore`(postgresql-client) |
| 백업 디렉터리 | 비어 있지 않은 `reborn.dump`가 있을 것                          | 왼쪽과 동일                                    |

스크립트의 단계:

1. 키를 대조합니다(아래 참고). 일치하지 않으면 중단하며, 이때는 아무것도 건드리지 않았습니다.
2. 확인을 요청하며 `yes`를 입력해야 계속합니다. `--yes`를 붙이면 묻지 않습니다.
3. 애플리케이션 서비스를 멈춥니다(compose는 postgres, nats를 남기고 실행을 보장하고, 바이너리는 활성화된 `reborn@` 서비스를 모두 멈춥니다).
4. 기존 연결을 끊고 데이터베이스 `reborn`을 삭제하고 다시 만듭니다(바이너리는 연결 문자열의 데이터베이스 이름을 사용).
5. 역할을 복구합니다. `roles.sql`에 이미 있는 역할은 건너뛰고 슈퍼 사용자 `postgres`는 건드리지 않습니다. `roles.sql`이 없으면 이 단계를 건너뜁니다.
6. 데이터를 복구합니다. 하나라도 실패하면 즉시 중단합니다.
7. 업로드 디렉터리를 복구합니다. 기존 업로드 디렉터리를 비우고 압축을 풉니다. 백업에 `uploads.tar.gz`가 없으면 이 단계를 건너뛰고 기존 업로드 디렉터리는 그대로 둡니다.
8. 데이터베이스를 현재 프로그램 버전으로 마이그레이션합니다(백업이 더 옛 버전 것일 수 있습니다).
9. 서비스를 시작하고 건강해질 때까지 기다립니다(core가 먼저).

4단계부터 중간에 실패하면 데이터베이스는 불완전한 상태이고 서비스는 멈춰 있습니다. 원인을 고친 뒤 스크립트를 다시 실행하면 되며, 스크립트는 매번 데이터베이스 재생성부터 시작합니다.

반드시 백업할 때의 그 키 파일을 사용해야 합니다. 백업 디렉터리에 `env.backup`이 있으면 스크립트는 먼저 `REBORN_NOTIFY_MASTER_KEY`, `REBORN_K8S_INTERNAL_KEY`,
`REBORN_AI_INTERNAL_KEY` 세 키를 대조하고(바이너리가 대조하는 것은 `env.backup/reborn.env`입니다) 현재 것과 일치하지 않으면 중단합니다. `env.backup`이 없으면 경고만 하며, 키가 맞지 않으면 서비스가 시작에 실패합니다.
`REBORN_CICD_INTERNAL_KEY`, `REBORN_TELEMETRY_INTERNAL_KEY`, `REBORN_SECURITY_JWT_SECRET`는 스크립트가 대조하지 않으므로 백업 때의 값을 쓰고 있는지 직접 확인하세요.

완전히 새로운 호스트로 복구:

```bash
# compose
cp <백업 디렉터리>/env.backup compose/.env && chmod 600 compose/.env
RESTORE_BUILD=1 scripts/compose-restore.sh <백업 디렉터리>     # 로컬에 아직 이미지가 없을 때 먼저 준비: 기본은 가져오기, 로컬에 두 벌의 소스가 있으면 빌드

# 바이너리: 먼저 같은 버전 이상의 프로그램을 설치하고(--db는 접속되는 아무 값이나 가능), 백업의 /etc/reborn을 되돌립니다
sudo ./install.sh binary --package <설치 패키지> --db '<연결 문자열>'
sudo rm -rf /etc/reborn && sudo cp -a <백업 디렉터리>/env.backup /etc/reborn
sudo scripts/binary-restore.sh <백업 디렉터리>
```

바이너리를 새 호스트로 복구할 때 두 가지를 더 주의하세요:

- 되돌려 놓은 `reborn.env` 안은 원래 호스트의 데이터베이스 연결 문자열(`REBORN_DATA_DATABASE_SOURCE`)이며, 복구 스크립트가 이것으로 접속합니다. 새 환경의 데이터베이스 주소나 계정이 다르면 먼저 이 줄을 고치고 복구 스크립트를 실행하세요.
- 백업 스크립트는 `env.backup`의 권한을 소유자만 읽을 수 있게 조였습니다. 이 머신에서 `reborn-nats.service`로 NATS를 돌릴 때 `reborn` 사용자가 `/etc/reborn/nats.conf`를 읽으므로, 되돌린 뒤 설치 때의 소유 그룹과 권한을 회복하세요: `sudo chown root:reborn /etc/reborn && sudo chmod 750 /etc/reborn && sudo chmod 644 /etc/reborn/nats.conf`.

주의:

- 백업이 현재 프로그램보다 최신 버전일 때는 옛 버전 프로그램에 복구하지 마세요. 먼저 프로그램을 백업 때와 같거나 그 이상 버전으로 올리세요.
- 복구는 NATS를 다루지 않습니다. 전송 중인 이벤트는 백업에 없습니다.
- 복구되는 것은 백업 순간의 상태이며, 이후에 생긴 데이터는 없어집니다.
- 바이너리 복구는 `reborn.env`의 계정으로 접속합니다. 데이터베이스 재생성에는 `CREATEDB` 권한이 필요하며, 없으면 먼저 수동으로 `DROP DATABASE` / `CREATE DATABASE`를 하고 스크립트를 실행하세요.

### 리소스 오케스트레이션을 쓰는 경우: 복구 후 데이터 복구 선언 {#provision-recovery}

리소스 오케스트레이션은 OpenTofu 상태 파일을 데이터베이스에 보관합니다. 복구된 상태는 백업 시점의 것이며, 그 뒤에 실행된 변경은 기록되어 있지 않습니다. 그대로 변경을 계속하면 플랫폼이 이미 있는 리소스를 다시 만들거나, 알지 못하는 리소스를 남는 것으로 처리할 수 있습니다. 따라서 복구 후에는 아래 순서대로 진행합니다.

1. 복구 전에 리소스 오케스트레이션 실행 노드와 실행 엔진을 멈추고, 실행 중인 것이 없는지 확인합니다.
2. 데이터베이스를 복구하고 core와 실행 엔진을 시작합니다. 실행 노드는 아직 시작하지 않거나, 시작하기 전에 화면의 '리소스 오케스트레이션 → 클라우드 계정'에서 디스패치를 먼저 일시 중지합니다.
3. 같은 페이지의 '전역 스위치'에서 '데이터 복구 선언'을 클릭하고 `RECOVER`를 입력해 확인합니다. 실행되지 않은 모든 변경 계획과 삭제 허가가 즉시 무효가 됩니다.
4. 실행 노드를 시작하고 디스패치를 재개한 뒤, 같은 페이지에서 '일관성 확인 실행'을 클릭합니다. 복구 선언 이후 아직 대조하지 않았거나 '대조 필요' 상태인 각 스택에 읽기 전용 대조가 한 번씩 제출되므로 스택을 하나씩 열 필요가 없습니다. 한 번에 최대 200개까지 제출되며, 스택이 더 많으면 이 묶음이 끝난 뒤 다시 실행합니다. 대조가 끝나기 전까지 이 스택들은 새 변경 계획을 만들 수 없습니다.
5. 대조가 일치한 스택은 정상으로 돌아옵니다. 드리프트가 발견되면 백업 이후 그 스택이 변경되었다는 뜻입니다. 클라우드 공급업체 콘솔에서 실제 상태를 확인한 뒤 도움말 문서 '스택과 리소스 신청'의 드리프트 처리 방법대로 처리합니다.

데이터 복구 선언은 되돌릴 수 없습니다. 데이터베이스를 복구하지 않은 상태에서도 사용하지 마세요.

## 5. 복구 훈련 {#drill}

목적은 백업이 실제로 로그인되고 자격 증명을 쓸 수 있는 시스템을 복원하는지 확인하는 것입니다. 격리된 다른 호스트에서 하는 것을 권장하며, 절차는 앞 절의 '완전히 새로운 호스트로 복구'와 같습니다.

compose는 같은 호스트에서도 훈련할 수 있습니다. 다른 프로젝트 이름과 다른 env 파일을 쓰면 데이터 볼륨이 프로젝트 이름으로 격리되어 운영 환경 데이터에 닿지 않습니다:

```bash
cp <백업 디렉터리>/env.backup /tmp/reborn-drill.env && chmod 600 /tmp/reborn-drill.env
# /tmp/reborn-drill.env 편집: REBORN_HTTP_PORT를 빈 포트(예: 18080)로 변경
REBORN_PROJECT=reborn-drill REBORN_ENV_FILE=/tmp/reborn-drill.env scripts/compose-restore.sh <백업 디렉터리> --yes
```

훈련 때 주의할 점: 복구되는 것은 실제로 돌아가는 시스템이라는 것입니다. 운영 환경의 알림 채널, 경보 규칙, 수집 소스, 정기 작업, 파이프라인, 자격 증명을 가지고 있어 시작하면 백그라운드 루프가 평소처럼 돌아가며,
실제 채널로 알림을 보내고 실제 대상에 작업을 실행할 수 있습니다. 외부 네트워크와 끊긴 환경에서 하거나, 검증 후 즉시 멈추세요.

검증 체크리스트:

1. 백업할 때의 계정으로 로그인할 수 있는지.
2. '시스템 관리 → 시스템 상태'에서 '의존성 및 데이터 플레인'의 배포된 컴포넌트가 '사용 가능', '버전 정보'가 '최신'으로 표시되는지.
3. 자격 증명이 있는 설정(알림 채널, 클라우드 계정, 클러스터 등)을 하나 열어 테스트 기능으로 자격 증명이 풀리는지 확인.
4. 아무 첨부 파일이나 아바타를 열어 업로드 파일이 복구되었는지 확인.

훈련 환경 정리(훈련 프로젝트의 데이터 볼륨을 삭제합니다):

```bash
docker compose -p reborn-drill --env-file /tmp/reborn-drill.env -f compose/docker-compose.yml down -v
rm /tmp/reborn-drill.env
```

## 6. Helm 배포 {#helm}

스크립트가 없으므로 세 가지를 각각 처리합니다:

- 데이터베이스: 외부 PostgreSQL은 자체 백업을 사용합니다. Chart에 포함된 단일 노드 PostgreSQL은 `kubectl -n reborn exec <postgres pod> -- pg_dump -U postgres -Fc reborn > reborn.dump`를 씁니다.
- 업로드 디렉터리: core의 PVC(`core.uploads`) 또는 S3로 전환한 뒤라면 객체 스토리지가 책임집니다. `helm uninstall`는 기본적으로 이 PVC를 남깁니다(`core.uploads.keep`).
- 키: `kubectl -n reborn get secret reborn -o yaml > reborn-secret.backup.yaml`. `helm uninstall`는 이 Secret을 삭제하지 않지만(`secret.keep`) 네임스페이스를 삭제하면 지워집니다. `existingSecret`으로 직접 Secret을 제공한다면 그 하나를 백업하세요.

복구: 먼저 같은 Secret(`kubectl apply -f reborn-secret.backup.yaml`)으로 Chart를 설치하고, 복제본을 0으로 줄이거나 데이터 플레인을 멈춘 뒤 `pg_restore`로 데이터베이스를 되돌리고, 마지막에 `helm upgrade`로 pre-upgrade 마이그레이션이 데이터베이스를 현재 버전으로 올리게 합니다.

> [!NOTE]
> 以上 절차는 스크립트의 내용을 근거로 작성한 것이며, 스크립트 자체는 아직 실제로 실행해 본 적이 없습니다. 첫 훈련에서 문제를 만나면 스크립트의 실제 동작을 기준으로 삼고 이 문서의 수정을 피드백해 주세요.
