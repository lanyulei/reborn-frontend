/** 온콜 관리: 메뉴 / 요소 권한 / 온콜 캘린더 / 그룹 / 온콜 일정 / 공개 주소 */
export default {
  // 메뉴 / 요소 권한
  'menu.oncall': '온콜 관리',
  'menu.oncall.calendar': '온콜 캘린더',
  'menu.oncall.group': '온콜 그룹',
  'menu.oncall.group-detail': '그룹 상세',
  'permission.oncall.calendar.override': '대체 / 대체 철회',
  'permission.oncall.calendar.share': '내 공개 주소 관리',
  'permission.oncall.group.create': '그룹 생성',
  'permission.oncall.group.edit': '그룹 편집',
  'permission.oncall.group.delete': '그룹 삭제',
  'permission.oncall.group.member': '그룹 구성원 관리',
  'permission.oncall.group.schedule': '온콜 일정 관리',
  'permission.oncall.group.share': '공개 주소 관리',

  // 열거형
  'enum.oncall.memberRole.1': '관리자',
  'enum.oncall.memberRole.2': '구성원',
  'enum.oncall.rotationUnit.1': '일',
  'enum.oncall.rotationUnit.2': '주',
  'enum.oncall.shiftRole.1': '주담당',
  'enum.oncall.shiftRole.2': '예비담당',
  'enum.oncall.shiftRoleShort.1': '주',
  'enum.oncall.shiftRoleShort.2': '예',
  'enum.oncall.shiftSource.1': '자동 배정',
  'enum.oncall.shiftSource.2': '대체',
  'enum.oncall.issueType.1': '당직자 없음',
  'enum.oncall.issueType.2': '당직자 사용 불가',
  'enum.oncall.issueType.3': '주담당과 예비담당이 같은 사람',
  'enum.oncall.issueType.4': '일정 간 당직 중복',
  'enum.oncall.issueType.5': '연속 당직 과다',
  'enum.oncall.scopeType.1': '그룹',
  'enum.oncall.scopeType.2': '온콜 일정',
  'enum.oncall.scopeType.3': '개인',
  'enum.oncall.changeAction.group.create': '그룹 생성',
  'enum.oncall.changeAction.group.update': '그룹 편집',
  'enum.oncall.changeAction.member.add': '구성원 추가',
  'enum.oncall.changeAction.member.update': '구성원 역할 변경',
  'enum.oncall.changeAction.member.remove': '구성원 제거',
  'enum.oncall.changeAction.schedule.create': '온콜 일정 생성',
  'enum.oncall.changeAction.schedule.update': '온콜 일정 편집',
  'enum.oncall.changeAction.schedule.status': '온콜 일정 활성화·비활성화',
  'enum.oncall.changeAction.schedule.delete': '온콜 일정 삭제',
  'enum.oncall.changeAction.schedule.notify': '수동 알림 발송',
  'enum.oncall.changeAction.shift.override': '대체',
  'enum.oncall.changeAction.shift.revoke': '대체 철회',
  'enum.oncall.changeAction.share.create': '공개 주소 생성',
  'enum.oncall.changeAction.share.reset': '공개 주소 재설정',
  'enum.oncall.changeAction.share.delete': '공개 주소 무효화',

  // 공통
  'pages.oncall.needManager': '그룹 관리자 권한이 필요합니다',
  'pages.oncall.issue.summary': '이 범위에 배정 이상이 {count}건 있습니다',
  'pages.oncall.issue.more':
    '추가로 {count}건의 이상이 있습니다. 캘린더에서 빨간색으로 표시된 날짜를 확인하세요',
  'pages.oncall.issue.other': "'{name}'과(와) 충돌",
  'pages.oncall.issue.otherMany': "'{name}' 등 {count}개 일정과 충돌",

  // 온콜 캘린더
  'pages.oncall.calendar.assign.noSchedule':
    '현재 필터 조건에 온콜 일정이 없습니다. 먼저 온콜 그룹에서 일정을 생성하세요',
  'pages.oncall.calendar.assign.noPermission':
    '일정이 속한 그룹의 관리자가 아니어서 당직을 배정할 수 없습니다',
  'pages.oncall.calendar.assign.disabled':
    '일정이 비활성화되어 있습니다. 활성화한 뒤 배정할 수 있습니다',
  'pages.oncall.calendar.assign.outOfRange':
    '이 날짜는 배정 범위를 벗어납니다. 현재 최대 {time}까지 배정되어 있습니다',
  'pages.oncall.override.assign.primary': '주담당자',
  'pages.oncall.override.assign.backup': '예비담당자',
  'pages.oncall.override.assign.same':
    '주담당과 예비담당은 같은 사람일 수 없습니다',
  'pages.oncall.override.assign.done': '당직을 배정했습니다',
  'pages.oncall.override.assign.range': '당직 날짜',
  'pages.oncall.override.assign.remark': '메모',
  'pages.oncall.override.assign.title': '임시 당직 배정',
  'pages.oncall.calendar.today': '이번 달',
  'pages.oncall.calendar.prevMonth': '지난달',
  'pages.oncall.calendar.nextMonth': '다음 달',
  'pages.oncall.calendar.overrideOf': '대체, 원래 당직자: {name}',
  'pages.oncall.calendar.legend.issue': '배정 이상',
  'pages.oncall.calendar.issueTitle':
    '이 날짜에 배정 이상이 {count}건 있습니다',
  'pages.oncall.duty.title': '현재 당직',
  'pages.oncall.duty.nobody': '당직자 없음',
  'pages.oncall.duty.nextHandover': '다음 인계',
  'pages.oncall.duty.noHandover': '이후 교대가 없습니다',
  'pages.oncall.filter.group': '온콜 그룹 선택',
  'pages.oncall.filter.schedule': '온콜 일정 선택',
  'pages.oncall.filter.user': '전체 인원',
  'pages.oncall.filter.mine': '내 당직',
  'pages.oncall.filter.rangeLimit': '시간 범위는 {days}일을 넘을 수 없습니다',
  'pages.oncall.view.month': '월 보기',
  'pages.oncall.view.list': '목록',

  // 교대와 대체
  'pages.oncall.shift.title': '교대 상세',
  'pages.oncall.shift.close': '닫기',
  'pages.oncall.shift.column.time': '당직 시간',
  'pages.oncall.shift.column.schedule': '온콜 일정',
  'pages.oncall.shift.column.role': '역할',
  'pages.oncall.shift.column.user': '당직자',
  'pages.oncall.shift.column.source': '출처',
  'pages.oncall.shift.column.origin': '원래 당직자',
  'pages.oncall.shift.column.remark': '대체 사유',
  'pages.oncall.notifyStatus.title': '온콜 알림을 현재 보낼 수 없습니다',
  'pages.oncall.notifyStatus.kind.1': '교대 시작 알림, 대체 변경, 배정 이상:',
  'pages.oncall.notifyStatus.kind.2': '데일리 다이제스트:',
  'pages.oncall.notifyStatus.noChannel':
    "알림 라우팅 '{name}'에 사용 가능한 채널이 연결되어 있지 않습니다",
  'pages.oncall.notifyStatus.noRoute': '일치하는 알림 라우팅이 없습니다',
  'pages.oncall.notifyStatus.configure': '설정하러 가기',
  'pages.oncall.notify.title': '온콜 알림 발송',
  'pages.oncall.notify.titleOf': '온콜 알림 발송 - {name}',
  'pages.oncall.notify.kind': '알림 유형',
  'pages.oncall.notify.kind.remind': '교대 시작 알림',
  'pages.oncall.notify.kind.digest': '데일리 다이제스트',
  'pages.oncall.notify.target': '교대',
  'pages.oncall.notify.target.current': '현재 교대',
  'pages.oncall.notify.target.next': '다음 교대',
  'pages.oncall.notify.recipients': '받는 사람',
  'pages.oncall.notify.recipients.none':
    '이 교대에 알림을 보낼 당직자가 없습니다',
  'pages.oncall.notify.recipients.digest':
    '알림 라우팅이 결정합니다(보통 그룹 봇). 내용은 오늘의 주담당·예비담당입니다',
  'pages.oncall.notify.hint':
    '정식 알림으로, 자동 알림과 같은 알림 라우팅과 채널을 사용합니다. 같은 유형의 알림은 수동으로는 매분 1회만 보낼 수 있으며 이후 자동 알림에는 영향을 주지 않습니다.',
  'pages.oncall.notify.disabled': '일정이 비활성화되어 알림을 보낼 수 없습니다',
  'pages.oncall.notify.send': '발송',
  'pages.oncall.notify.confirm.title': '이 온콜 알림을 보내시겠습니까?',
  'pages.oncall.notify.confirm.remind':
    '{names}에게 교대 시작 알림을 보냅니다.',
  'pages.oncall.notify.confirm.digest':
    '오늘의 당직 다이제스트를 알림 라우팅으로 보냅니다(보통 그룹으로 전달됩니다).',
  'pages.oncall.notify.sent':
    '알림을 제출했습니다. 전달 결과는 다음과 같습니다',
  'pages.oncall.notify.result.waiting': '알림 서비스의 처리를 기다리는 중…',
  'pages.oncall.notify.result.stuck':
    "알림 서비스가 아직 처리하지 않습니다. 알림 서비스가 정상 동작 중인지 확인하세요. 나중에 '알림 관리 → 전달 추적'에서 확인할 수 있습니다",
  'pages.oncall.notify.result.silenced':
    '사일런스 규칙으로 억제되어 발송되지 않았습니다',
  'pages.oncall.notify.result.noRoute':
    "일치하는 알림 라우팅이 없거나 라우팅에 사용 가능한 채널이 연결되어 있지 않습니다. '알림 관리 → 알림 규칙 → 알림 라우팅'에서 설정하세요",
  'pages.oncall.notify.result.noDelivery':
    '알림 라우팅과 일치했지만 발송 작업이 만들어지지 않았습니다. 수신자에게 사용 가능한 수신 주소가 없을 수 있습니다(예: 이메일 미설정)',
  'pages.oncall.notify.delivery.1': '발송 대기',
  'pages.oncall.notify.delivery.2': '발송 중',
  'pages.oncall.notify.delivery.3': '발송됨',
  'pages.oncall.notify.delivery.4': '실패 후 재시도 중',
  'pages.oncall.notify.delivery.5': '발송 실패',
  'pages.oncall.override.title': '대체',
  'pages.oncall.override.titleOf': '대체 - {name}',
  'pages.oncall.override.pickSchedule':
    '먼저 필터에서 온콜 일정을 하나 선택하세요',
  'pages.oncall.override.form.user': '대체자',
  'pages.oncall.override.form.user.tooltip':
    '그룹 안의 사용 가능한 구성원만 선택할 수 있습니다',
  'pages.oncall.override.form.range': '대체 날짜',
  'pages.oncall.override.form.range.hint':
    '날 단위 대체입니다. 매일 {time}에 인계({timezone}). 선택한 날짜는 양쪽 끝을 포함합니다',
  'pages.oncall.override.samePerson':
    '주담당과 예비담당은 같은 사람일 수 없습니다: 이 사람은 {date}에 이미 {role}입니다',
  'pages.oncall.override.msg.created': '대체를 저장했습니다',
  'pages.oncall.override.revoke': '대체 철회',
  'pages.oncall.override.revoke.title': '이 대체를 철회하시겠습니까?',
  'pages.oncall.override.revoke.description':
    '철회하면 이 기간은 자동 배정 결과로 돌아갑니다',
  'pages.oncall.override.msg.revoked': '대체를 철회했습니다',

  // 온콜 그룹
  'pages.oncall.group.search.placeholder': '그룹 이름',
  'pages.oncall.group.search.mine': '범위',
  'pages.oncall.group.search.mine.only': '내가 속한 그룹만',
  'pages.oncall.group.column.name': '그룹 이름',
  'pages.oncall.group.column.description': '설명',
  'pages.oncall.group.column.memberCount': '구성원 수',
  'pages.oncall.group.column.scheduleCount': '일정 수',
  'pages.oncall.group.column.myRole': '내 역할',
  'pages.oncall.group.create.title': '그룹 생성',
  'pages.oncall.group.edit.title': '그룹 편집 - {name}',
  'pages.oncall.group.delete.title': '이 그룹을 삭제하시겠습니까?',
  'pages.oncall.group.delete.description':
    '일정이 남아 있는 그룹은 삭제할 수 없습니다. 삭제하면 구성원 관계도 함께 지워집니다',
  'pages.oncall.group.notFound': '그룹이 존재하지 않거나 삭제되었습니다',
  'pages.oncall.group.backToList': '그룹 목록으로 돌아가기',
  'pages.oncall.group.meta.members': '구성원 {count}명',
  'pages.oncall.group.meta.schedules': '일정 {count}개',
  'pages.oncall.group.calendar.confirm.title':
    '온콜 캘린더로 이동하시겠습니까?',
  'pages.oncall.group.calendar.confirm.description':
    '현재 그룹 상세 페이지를 벗어나 온콜 캘린더로 이동합니다.',
  'pages.oncall.group.action.calendar': '캘린더 보기',
  'pages.oncall.group.tab.members': '구성원',
  'pages.oncall.group.tab.schedules': '온콜 일정',
  'pages.oncall.group.tab.share': '공개 주소',
  'pages.oncall.group.tab.logs': '변경 기록',

  // 그룹 구성원
  'pages.oncall.member.column.name': '이름',
  'pages.oncall.member.column.username': '로그인 이름',
  'pages.oncall.member.column.role': '역할',
  'pages.oncall.member.column.inRotation': '로테이션',
  'pages.oncall.member.column.joinTime': '참여 시각',
  'pages.oncall.member.inRotation': '로테이션 중',
  'pages.oncall.member.unavailable': '사용 불가',
  'pages.oncall.member.unavailable.tooltip':
    '이 사용자는 비활성화되었거나 퇴사하여 더 이상 당직을 할 수 없습니다. 소속 일정의 로테이션 명단을 조정하세요',
  'pages.oncall.member.add.title': '구성원 추가',
  'pages.oncall.member.add.users': '사용자',
  'pages.oncall.member.add.users.tooltip':
    '사용 가능한 시스템 사용자 중에서 선택합니다. 로그인 이름이나 닉네임으로 검색할 수 있습니다',
  'pages.oncall.member.add.placeholder': '로그인 이름 또는 닉네임으로 검색',
  'pages.oncall.member.add.joined': '이미 그룹에 있음',
  'pages.oncall.member.msg.added': '구성원 {count}명을 추가했습니다',
  'pages.oncall.member.action.promote': '관리자로 지정',
  'pages.oncall.member.action.demote': '구성원으로 지정',
  'pages.oncall.member.action.remove': '제거',
  'pages.oncall.member.role.title':
    '{name}을(를) {role}(으)로 변경하시겠습니까?',
  'pages.oncall.member.remove.title': '{name}을(를) 그룹에서 제거하시겠습니까?',
  'pages.oncall.member.remove.description':
    '일정 로테이션 명단에 남아 있는 구성원은 먼저 일정에서 제거해야 합니다. 그룹에는 관리자를 1명 이상 남겨야 합니다',
  'pages.oncall.member.msg.removed': '그룹에서 제거했습니다',

  // 온콜 일정
  'pages.oncall.schedule.column.name': '일정 이름',
  'pages.oncall.schedule.column.rotation': '로테이션 주기',
  'pages.oncall.schedule.column.timezone': '시간대',
  'pages.oncall.schedule.column.members': '로테이션 인원',
  'pages.oncall.schedule.column.backup': '예비담당',
  'pages.oncall.schedule.column.generatedUntil': '배정 기한',
  'pages.oncall.schedule.rotation.every': '{interval} {unit}마다',
  'pages.oncall.schedule.unavailableCount': '사용 불가 {count}명',
  'pages.oncall.schedule.backup.on': '켜짐',
  'pages.oncall.schedule.backup.off': '꺼짐',
  'pages.oncall.schedule.action.calendar': '캘린더',
  'pages.oncall.schedule.action.preview': '미리보기',
  'pages.oncall.schedule.edit.title': '온콜 일정 편집',
  'pages.oncall.schedule.preview.hint':
    '현재 설정으로 계산하며 기존 대체는 포함하지 않습니다. 시각은 브라우저 시간대({timezone}) 기준으로 표시됩니다',
  'pages.oncall.schedule.action.enable': '활성화',
  'pages.oncall.schedule.action.disable': '비활성화',
  'pages.oncall.schedule.create.title': '온콜 일정 생성',
  'pages.oncall.schedule.disable.title': '이 온콜 일정을 비활성화하시겠습니까?',
  'pages.oncall.schedule.disable.description':
    '비활성화하면 진행 중인 교대가 즉시 끝나고 아직 시작하지 않은 교대는 모두 지워집니다. 다시 활성화하면 설정에 따라 다시 배정됩니다',
  'pages.oncall.schedule.delete.title': '이 온콜 일정을 삭제하시겠습니까?',
  'pages.oncall.schedule.delete.description':
    '교대도 함께 지워지며 이 일정의 공개 주소도 함께 무효화됩니다',
  'pages.oncall.schedule.msg.saved':
    '저장했습니다. 시작하지 않은 교대를 다시 배정했습니다',
  'pages.oncall.schedule.form.saveHint':
    '저장하면 아직 시작하지 않은 자동 교대를 모두 즉시 다시 배정합니다. 진행 중인 교대, 지난 교대, 대체에는 영향을 주지 않습니다.',
  'pages.oncall.schedule.form.reanchored':
    '로테이션 명단이나 주기가 변경되어 로테이션을 다시 시작합니다. 첫 인계 시각에는 현재 교대의 종료 시각이, 시작자에는 현재 주담당이 새 명단에서의 다음 순서가 미리 채워져 있습니다. 필요에 따라 조정하세요.',
  'pages.oncall.schedule.form.name.placeholder': '예: 프로덕션 환경 당직',
  'pages.oncall.schedule.form.description': '설명',
  'pages.oncall.schedule.form.timezone.tooltip':
    '인계 시각과 데일리 다이제스트 시각은 이 시간대의 현지 시간으로 계산되며, 서머타임 전환에도 인계 시각이 어긋나지 않습니다',
  'pages.oncall.schedule.form.rotation.every': '주기',
  'pages.oncall.schedule.form.rotation.tooltip':
    '사람이 교체되는 간격입니다. 일 단위 1-30, 주 단위 1-4',
  'pages.oncall.schedule.form.anchorTime': '첫 인계 시각',
  'pages.oncall.schedule.form.anchorTime.tooltip':
    '온콜 일정의 시간대로 입력합니다. 이후 매주기 같은 시각에 인계하며, 시작자는 이 시점부터 당직에 들어갑니다. 당직은 날을 최소 단위로 하며, 이 시각이 매일의 인계 시각입니다',
  'pages.oncall.schedule.form.members': '로테이션 명단',
  'pages.oncall.schedule.form.members.tooltip':
    '그룹 구성원 중에서 선택합니다. 명단 순서가 곧 로테이션 순서입니다. 예비담당을 켜면 예비담당은 주담당의 다음 순서입니다',
  'pages.oncall.schedule.form.members.add': '명단 끝에 구성원 추가',
  'pages.oncall.schedule.form.members.full': '명단은 최대 {max}명입니다',
  'pages.oncall.schedule.form.members.none': '추가할 그룹 구성원이 없습니다',
  'pages.oncall.schedule.form.members.empty':
    '아직 구성원을 추가하지 않았습니다',
  'pages.oncall.schedule.form.members.required': '구성원을 1명 이상 추가하세요',
  'pages.oncall.schedule.form.members.up': '위로',
  'pages.oncall.schedule.form.members.down': '아래로',
  'pages.oncall.schedule.form.members.remove': '명단에서 제거',
  'pages.oncall.schedule.form.startUser': '시작자',
  'pages.oncall.schedule.form.startUser.tooltip':
    '첫 인계 시각부터 당직에 들어가는 구성원입니다. 이후 명단 순서대로 로테이션합니다',
  'pages.oncall.schedule.form.startUser.placeholder': '기본값은 명단의 첫 번째',
  'pages.oncall.schedule.form.backup.needTwo':
    '주담당과 예비담당은 같은 사람일 수 없습니다. 예비담당을 켜려면 로테이션 명단이 2명 이상 필요합니다',
  'pages.oncall.schedule.form.backup.tooltip':
    '켜면 각 교대에 예비담당이 1명 더 배정됩니다(주담당의 명단상 다음 순서)',
  'pages.oncall.schedule.form.horizonDays': '미리 배정할 날수',
  'pages.oncall.schedule.form.horizonDays.tooltip':
    '향후 며칠 분의 교대를 미리 생성할지(7-180). 시스템이 매일 자동으로 채웁니다',
  'pages.oncall.schedule.form.days': '일',
  'pages.oncall.schedule.form.remind': '교대 시작 알림',
  'pages.oncall.schedule.form.remind.tooltip':
    '교대 시작 전에 당직자에게 알립니다. 미리 알림 시점은 최대 {max}개입니다',
  'pages.oncall.schedule.form.remind.placeholder': '알림 안 함',
  'pages.oncall.schedule.form.digestTime': '데일리 다이제스트 시각',
  'pages.oncall.schedule.form.digestTime.tooltip':
    "매일 이 시각(일정 시간대)에 '오늘의 당직자' 이벤트 oncall.daily.digest 를 발행합니다. 알림 관리에서 그룹 봇 채널로 가는 라우팅을 설정해야 합니다. 비워 두면 발행하지 않습니다",
  'pages.oncall.schedule.form.digestTime.placeholder': '다이제스트 안 함',
  'pages.oncall.schedule.remind.atStart': '인계 시각',
  'pages.oncall.schedule.remind.minutes': '{count}분 전',
  'pages.oncall.schedule.remind.hours': '{count}시간 전',
  'pages.oncall.schedule.remind.days': '{count}일 전',
  'pages.oncall.schedule.preview.title': '배정 미리보기',
  'pages.oncall.schedule.preview.days': '{days}일',
  'pages.oncall.schedule.preview.empty': '배정된 교대가 없습니다',
  'pages.oncall.schedule.preview.failed': '미리보기 실패',
  'pages.oncall.schedule.preview.noIssue':
    '미리보기 범위에 배정 이상이 없습니다',

  // 공개 주소
  'pages.oncall.share.mine': '내 공개 주소',
  'pages.oncall.share.mine.hint':
    '개인 범위 주소에는 자신의 교대만 포함됩니다.',
  'pages.oncall.share.scope.group': '그룹 전체',
  'pages.oncall.share.scope.schedule': '일정: {name}',
  'pages.oncall.share.column.name': '이름',
  'pages.oncall.share.column.showPhone': '전화번호 표시',
  'pages.oncall.share.column.expireTime': '유효 기간',
  'pages.oncall.share.column.lastAccessTime': '최근 액세스',
  'pages.oncall.share.column.creator': '생성자',
  'pages.oncall.share.showPhone.on': '표시',
  'pages.oncall.share.showPhone.off': '미표시',
  'pages.oncall.share.neverExpire': '무기한',
  'pages.oncall.share.expired': '만료됨',
  'pages.oncall.share.create.title': '공개 주소 생성',
  'pages.oncall.share.form.name.placeholder': '예: 비즈니스팀용 당직 캘린더',
  'pages.oncall.share.form.showPhone.tooltip':
    '켜면 주소를 가진 누구나 당직자의 전화번호를 볼 수 있습니다. 신중하게 켜세요',
  'pages.oncall.share.form.expireTime.tooltip':
    '비워 두면 무기한입니다. 기한이 지나면 주소는 자동으로 무효화됩니다',
  'pages.oncall.share.form.expireTime.past':
    '유효 기간은 현재 시각보다 이후여야 합니다',
  'pages.oncall.share.action.view': '주소 보기',
  'pages.oncall.share.action.reset': '재설정',
  'pages.oncall.share.action.revoke': '무효화',
  'pages.oncall.share.reset.title': '이 주소를 재설정하시겠습니까?',
  'pages.oncall.share.reset.description':
    '이전 주소는 즉시 무효화됩니다. 새 주소를 사용자에게 다시 보내야 합니다.',
  'pages.oncall.share.delete.title': '이 주소를 무효화하시겠습니까?',
  'pages.oncall.share.delete.description':
    '무효화하면 주소는 즉시 사용할 수 없게 되고 복원할 수 없습니다',
  'pages.oncall.share.msg.revoked': '무효화했습니다',
  'pages.oncall.share.token.title': '공개 주소 - {name}',
  'pages.oncall.share.token.web': '웹 링크(비로그인 읽기 전용 캘린더)',
  'pages.oncall.share.token.hint':
    '주소를 가진 사람은 로그인 없이 당직 캘린더를 볼 수 있습니다. 필요한 사람에게만 보내세요. 유출된 경우 재설정하세요.',

  // 변경 기록
  'pages.oncall.log.column.time': '시각',
  'pages.oncall.log.column.operator': '작업자',
  'pages.oncall.log.column.action': '작업',
  'pages.oncall.log.column.summary': '내용',

  // 공개 캘린더 페이지(비로그인)
  'pages.oncall.public.title': '온콜 캘린더',
  'pages.oncall.public.noDescription': '설명 없음',
  'pages.oncall.public.readonly': '읽기 전용',
  'pages.oncall.public.timezone':
    '이 페이지의 시각은 브라우저 시간대({timezone}) 기준으로 표시됩니다',
  'pages.oncall.public.invalid.title': '주소를 사용할 수 없음',
  'pages.oncall.public.invalid.description':
    '이 공개 주소는 존재하지 않거나 만료·무효화되었습니다. 공유한 사람에게 새 주소를 요청하세요.',
  'pages.oncall.public.error.title':
    '불러오지 못했습니다. 잠시 후 다시 시도하세요',
  'pages.oncall.public.error.retry': '다시 불러오기',
  'pages.oncall.calendar.empty.noGroup':
    '온콜 그룹이 없습니다. 먼저 그룹과 당직표를 만드세요',
  'pages.oncall.group.empty.new': '아직 그룹이 없습니다',
};
