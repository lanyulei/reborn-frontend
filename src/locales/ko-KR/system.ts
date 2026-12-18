/** 시스템 도메인 페이지 문안(사용자 / 역할 / 권한 / 설정 / 로그인 로그 / 개인 설정 / 헤더 위젯) */
export default {
  // 사용자 관리
  'pages.system.user.create.title': '사용자 생성',
  'pages.system.user.edit.title': '사용자 편집: {name}',
  'pages.system.user.search.placeholder':
    '사용자 이름 / 닉네임 / 이메일 / 전화번호',
  'pages.system.user.column.username': '사용자 이름',
  'pages.system.user.column.nickname': '닉네임',
  'pages.system.user.column.email': '이메일',
  'pages.system.user.column.phone': '전화번호',
  'pages.system.user.column.gender': '성별',
  'pages.system.user.column.isAdmin': '관리자',
  'pages.system.user.tag.superAdmin': '최고 관리자',
  'pages.system.user.tag.normal': '일반 사용자',
  'pages.system.user.tag.machine': '머신 계정',
  'pages.system.user.action.resetPassword': '비밀번호 재설정',
  'pages.system.user.action.bindRoles': '역할 할당',
  'pages.system.user.action.changeStatus': '상태 변경',
  'pages.system.user.action.more': '더보기',
  'pages.system.user.statusChange.title': '사용자 상태 변경',
  'pages.system.user.statusChange.content':
    "'{name}'의 상태를 '{status}'(으)로 변경할까요?",
  'pages.system.user.statusChange.success': '상태를 변경했습니다',
  'pages.system.user.statusChange.hint':
    '비활성화 · 일시 정지 · 퇴사의 효과는 같습니다: 해당 계정은 로그인할 수 없고 로그인된 세션도 즉시 만료됩니다. 차이는 기록되는 사유뿐입니다.',
  'pages.system.user.action.selfBlocked':
    '자기 자신의 계정에는 이 작업을 실행할 수 없습니다',
  'pages.system.user.action.adminOnly':
    '최고 관리자의 계정은 최고 관리자만 관리할 수 있습니다',
  'pages.system.user.form.isAdmin.adminOnly':
    '최고 관리자 권한의 부여와 회수는 최고 관리자만 할 수 있습니다',
  'pages.system.user.form.isAdmin.self':
    '자기 자신의 최고 관리자 신분은 변경할 수 없습니다',
  'pages.system.user.form.isAdmin.revokeHint':
    '끄면 해당 사용자의 로그인이 만료되어 다시 로그인해야 합니다',
  'pages.system.user.reset.hint':
    '재설정하면 해당 사용자의 로그인이 만료되며 새 비밀번호로 다시 로그인해야 합니다',
  'pages.system.user.reset.denied':
    '이 사용자의 비밀번호를 재설정할 수 없습니다: 내가 갖지 않은 역할을 보유 중이거나 최고 관리자입니다',
  'pages.system.user.roles.ceilingHint':
    '부여할 수 있는 것은 내가 보유한 역할뿐이며 그 외 역할은 선택할 수 없습니다. 상대가 이미 바인딩한 역할은 유지하거나 해제할 수 있습니다',
  'pages.system.user.delete.title': '사용자 삭제',
  'pages.system.user.delete.content':
    '삭제하면 이 사용자의 역할 할당도 모두 함께 해제됩니다. 삭제할까요?',
  'pages.system.user.form.username.rule': '3-64자 영문자/숫자/밑줄/하이픈',
  'pages.system.user.form.phone.rule': '5-20자리 숫자, + 포함 가능',
  'pages.system.user.form.password': '비밀번호',
  'pages.system.user.form.password.placeholder': '8-64자',
  'pages.system.user.form.newPassword': '새 비밀번호',
  'pages.system.user.form.confirmPassword': '비밀번호 확인',
  'pages.system.user.form.confirmPassword.placeholder': '비밀번호를 다시 입력',
  'pages.system.user.form.confirmPassword.required':
    '비밀번호를 다시 입력해 주세요',
  'pages.system.user.form.confirmPassword.mismatch':
    '두 비밀번호가 일치하지 않습니다',
  'pages.system.user.reset.title': '비밀번호 재설정: {name}',
  'pages.system.user.reset.submit': '재설정',
  'pages.system.user.reset.success': '비밀번호를 재설정했습니다',
  'pages.system.user.roles.title': '역할 할당: {name}',
  'pages.system.user.roles.label': '할당된 역할',
  'pages.system.user.roles.placeholder': '역할 선택(최대 100개)',
  'pages.system.user.roles.option': '{name}({code})',
  'pages.system.user.roles.optionBuiltin': '{name}({code}) · 기본 제공',
  'pages.system.user.roles.success': '역할 할당을 저장했습니다',
  'pages.system.user.roles.builtinHint':
    '기본 제공 역할은 기본으로 할당되며 해제할 수 없습니다',
  'pages.system.user.column.depts': '소속 부서',
  'pages.system.user.search.dept': '부서 선택(하위 부서 포함)',
  'pages.system.user.form.depts.tooltip':
    '여러 부서를 선택할 수 있으며, 여러 개 선택할 때는 그중 하나를 주 부서로 지정해야 합니다',
  'pages.system.user.form.depts.placeholder': '부서 선택(최대 20개)',
  'pages.system.user.form.primaryDept': '주 부서',
  'pages.system.user.form.primaryDept.tooltip':
    '워크플로를 시작할 때 기본으로 주 부서가 시작 부서가 됩니다',
  'pages.system.user.form.primaryDept.placeholder':
    '선택하지 않으면 첫 번째 부서를 사용합니다',

  // 부서 관리
  'pages.system.dept.create.title': '부서 생성',
  'pages.system.dept.edit.title': '부서 편집: {name}',
  'pages.system.dept.search.placeholder': '부서명 / 코드',
  'pages.system.dept.column.name': '부서명',
  'pages.system.dept.column.code': '부서 코드',
  'pages.system.dept.column.leaders': '담당자',
  'pages.system.dept.column.memberCount': '멤버 수',
  'pages.system.dept.column.sort': '정렬',
  'pages.system.dept.leader.inactive':
    '이 사용자는 사용할 수 없는 상태여서 워크플로에서 건너뜁니다',
  'pages.system.dept.action.addChild': '하위 부서 추가',
  'pages.system.dept.action.members': '멤버',
  'pages.system.dept.delete.title': '부서 삭제',
  'pages.system.dept.delete.description':
    "'{name}' 부서를 삭제할까요? 하위 부서나 멤버가 있으면 삭제할 수 없습니다.",
  'pages.system.dept.form.parent': '상위 부서',
  'pages.system.dept.form.parent.tooltip':
    '상위 부서를 변경하면 하위 부서도 모두 함께 이동합니다',
  'pages.system.dept.form.parent.placeholder':
    '선택하지 않으면 루트 부서가 됩니다',
  'pages.system.dept.form.code.placeholder':
    '2-64자 영문자/숫자/밑줄/하이픈, 선택',
  'pages.system.dept.form.code.pattern': '2-64자 영문자/숫자/밑줄/하이픈',
  'pages.system.dept.form.leaders.tooltip':
    '여러 명을 설정할 수 있으며 선택한 순서대로 나열됩니다. 담당자는 이 부서의 멤버일 필요는 없습니다',
  'pages.system.dept.form.leaders.placeholder':
    '담당자를 검색해 선택(최대 20명)',
  'pages.system.dept.form.sort.tooltip':
    '같은 계층의 부서는 이 값이 작은 순서대로 나열됩니다',
  'pages.system.dept.form.description': '설명',
  'pages.system.dept.member.title': '부서 멤버: {name}',
  'pages.system.dept.member.includeSub': '하위 부서 포함',
  'pages.system.dept.member.add': '멤버 추가',
  'pages.system.dept.member.add.title': '멤버 추가: {name}',
  'pages.system.dept.member.add.users': '사용자',
  'pages.system.dept.member.add.tooltip':
    '이미 부서에 있는 사용자는 건너뜁니다. 사용자에게 주 부서가 없으면 이 부서가 주 부서가 됩니다',
  'pages.system.dept.member.add.placeholder':
    '사용자를 검색해 선택(한 번에 최대 100명)',
  'pages.system.dept.member.added': '멤버를 추가했습니다',
  'pages.system.dept.member.remove': '제거',
  'pages.system.dept.member.remove.title': '부서에서 제거',
  'pages.system.dept.member.remove.description':
    "'{user}'을(를) 부서 '{dept}'에서 제거할까요?",
  'pages.system.dept.member.removed': '부서에서 제거했습니다',

  // 역할 관리
  'pages.system.role.create.title': '역할 생성',
  'pages.system.role.edit.title': '역할 편집: {name}',
  'pages.system.role.search.placeholder': '역할 이름 / 코드',
  'pages.system.role.column.name': '역할 이름',
  'pages.system.role.column.code': '역할 코드',
  'pages.system.role.action.permission': '권한',
  'pages.system.role.delete.title': '역할 삭제',
  'pages.system.role.delete.description':
    '이 역할에 할당된 모든 사용자의 할당도 함께 해제됩니다. 삭제할까요?',
  'pages.system.role.form.code.placeholder':
    '2-64자 소문자/숫자/밑줄, 생성 후 변경 불가',
  'pages.system.role.form.code.pattern': '2-64자 소문자/숫자/밑줄',
  'pages.system.role.form.code.tooltip': '코드는 생성 후 변경할 수 없습니다',
  'pages.system.role.bizScope.label': '알림 업무 범위',
  'pages.system.role.bizScope.tooltip':
    '이 역할이 관리할 수 있는 알림 업무(biz)를 제한합니다. 비워 두면 무제한입니다. 여러 역할은 합집합으로 계산되며, 무제한 역할이 하나라도 있으면 무제한입니다',
  'pages.system.role.bizScope.placeholder':
    'biz 식별자를 입력하고 Enter, 비워 두면 무제한',
  'pages.system.role.bizScope.max': '최대 64개',
  'pages.system.role.bizScope.duplicate': '항목은 중복될 수 없습니다',
  'pages.system.role.bizScope.pattern': '1-64자 소문자/숫자/밑줄/하이픈',
  'pages.system.role.bizScope.unlimited': '무제한',
  'pages.system.role.tag.builtin': '기본 제공',

  // 개인 설정
  'pages.account.avatar.upload': '아바타 업로드',
  'pages.account.avatar.hint': 'PNG / JPEG / WebP, 1MB 이하',
  'pages.account.avatar.type': 'PNG / JPEG / WebP 이미지만 지원합니다',
  'pages.account.avatar.size': '이미지는 1MB를 초과할 수 없습니다',
  'pages.account.avatar.success': '아바타를 업데이트했습니다',
  'pages.account.base.success': '기본 정보를 업데이트했습니다',
  'pages.account.base.submit': '기본 정보 업데이트',
  'pages.account.base.nickname.required': '닉네임을 입력해 주세요!',
  'pages.account.base.email.invalid': '이메일 형식이 올바르지 않습니다!',
  'pages.account.security.modify': '변경',
  'pages.account.security.password.title': '계정 비밀번호',
  'pages.account.security.password.desc':
    '비밀번호를 주기적으로 변경하면 계정을 안전하게 지킬 수 있습니다',
  'pages.account.security.phone.title': '보안 전화번호',
  'pages.account.security.phone.bound': '바인딩된 전화번호: {phone}',
  'pages.account.security.phone.unbound':
    '바인딩된 전화번호가 없습니다. 기본 설정에서 입력할 수 있습니다',
  'pages.account.security.email.title': '보조 이메일',
  'pages.account.security.email.bound': '바인딩된 이메일: {email}',
  'pages.account.security.email.unbound':
    '바인딩된 이메일이 없습니다. 기본 설정에서 입력할 수 있습니다',
  'pages.account.security.changePassword.title': '비밀번호 변경',
  'pages.account.security.changePassword.submit': '변경 확인',
  'pages.account.security.changePassword.success': '비밀번호를 변경했습니다',
  'pages.account.security.changePassword.oldPassword': '현재 비밀번호',
  'pages.account.security.changePassword.oldPassword.placeholder':
    '현재 비밀번호를 입력해 주세요',
  'pages.account.security.changePassword.oldInvalid':
    '현재 비밀번호가 올바르지 않습니다',
  'pages.account.menu.base': '기본 설정',
  'pages.account.menu.security': '보안 설정',
  'pages.account.menu.binding': '계정 바인딩',
  'pages.account.binding.empty': '활성화된 로그인 방식이 아직 없습니다',
  'pages.account.binding.column.name': '로그인 방식',
  'pages.account.binding.column.displayName': '외부 계정',
  'pages.account.binding.column.bindTime': '바인딩 시각',
  'pages.account.binding.column.lastLoginTime': '최근 로그인',
  'pages.account.binding.bound': '바인딩됨',
  'pages.account.binding.unbound': '바인딩 안 됨',
  'pages.account.binding.action.bind': '바인딩',
  'pages.account.binding.action.unbind': '바인딩 해제',
  'pages.account.binding.unbind.title': "'{name}'의 바인딩을 해제할까요?",
  'pages.account.binding.unbind.description':
    '해제하면 이 외부 계정으로는 이 시스템에 로그인할 수 없습니다.',
  'pages.account.binding.unbind.success': '바인딩을 해제했습니다',
  'pages.account.binding.ldap.title': '{name} 계정 바인딩',
  'pages.account.binding.ldap.username': 'LDAP 사용자 이름',
  'pages.account.binding.ldap.password': 'LDAP 비밀번호',
  'pages.account.binding.ldap.invalid':
    'LDAP 사용자 이름 또는 비밀번호가 올바르지 않습니다',
  'pages.account.binding.code.title': '코드 플랫폼 계정',
  'pages.account.binding.code.hint':
    "각 코드 소스(GitLab, Gitee 등)의 로그인 이름을 바인딩해야 병합 요청에서 댓글 명령(/retest, /cancel, /deploy)을 사용할 수 있습니다. 명령은 사용자의 플랫폼 계정 권한으로 판정됩니다. 코드 소스에 인가 확인이 설정되어 있으면 '인가 후 바인딩'을 눌러 코드 플랫폼에 로그인해 인가하면 계정이 본인 것임을 증명할 수 있습니다.",
  'pages.account.binding.code.column.source': '코드 소스',
  'pages.account.binding.code.column.login': '로그인 이름',
  'pages.account.binding.code.auto': '자동 매칭, 알림 전용',
  'pages.account.binding.code.verified': '검증됨',
  'pages.account.binding.code.unverified': '미검증',
  'pages.account.binding.code.unverified.tooltip':
    "직접 입력한 로그인 이름은 코드 플랫폼에서 검증되지 않았습니다. 이 코드 소스에 인가 확인이 설정되어 있으면 댓글 명령은 검증된 바인딩만 인정하므로 다시 '인가 후 바인딩'을 해야 합니다.",
  'pages.account.binding.code.action.change': '변경',
  'pages.account.binding.code.action.authorize': '인가 후 바인딩',
  'pages.account.binding.code.action.reauthorize': '다시 인가',
  'pages.account.binding.code.verifyRequired':
    "이 코드 소스는 코드 플랫폼에 로그인해 인가한 뒤에 바인딩해야 합니다. '인가 후 바인딩'을 눌러 주세요",
  'pages.account.binding.code.authFailed':
    '인가 바인딩이 완료되지 않았습니다: 인가가 만료되었거나 이미 사용되었거나, 코드 플랫폼이 신원을 반환하지 않았습니다. 다시 시도해 주세요',
  'pages.account.binding.code.authDenied':
    '코드 플랫폼에서 인가를 취소하여 바인딩되지 않았습니다',
  'pages.account.binding.code.authMismatch':
    "이 인가는 이 페이지에서 시작된 것이 아니라서 바인딩되지 않았습니다. 다시 '인가 후 바인딩'을 눌러 주세요",
  'pages.account.binding.code.modal.title': "'{name}'의 로그인 이름 바인딩",
  'pages.account.binding.code.modal.extra':
    '이 코드 플랫폼의 로그인 이름(사용자 이름)을 입력하세요. 이메일이나 표시명이 아니며 대소문자는 코드 플랫폼과 동일해야 합니다. 바인딩할 수 있는 것은 본인 계정뿐입니다.',
  'pages.account.binding.code.login.invalid':
    '로그인 이름에 공백 문자를 포함할 수 없습니다',
  'pages.account.binding.code.taken':
    '이 로그인 이름은 이미 다른 플랫폼 계정에 바인딩되어 있습니다. 본인의 로그인 이름인지 확인해 주세요. 본인 것임이 분명하면 관리자에게 문의해 주세요',
  'pages.account.binding.code.unbind.title':
    "'{name}'의 로그인 이름 바인딩을 해제할까요?",
  'pages.account.binding.code.unbind.description':
    '해제하면 이 코드 소스의 병합 요청에서 더 이상 댓글 명령을 사용할 수 없습니다.',

  // 로그인 방식(외부 로그인 신원 소스)
  'pages.system.identity.action.create': '로그인 방식 생성',
  'pages.system.identity.create.title': '로그인 방식 생성',
  'pages.system.identity.create.success': '생성되었습니다',
  'pages.system.identity.form.enabled.tooltip':
    '끄면 비활성 상태로 저장되어 로그인 페이지에 표시되지 않습니다. 나중에 목록에서 활성화하세요',
  'pages.system.identity.edit.title': '로그인 방식 편집: {name}',
  'pages.system.identity.type.oidc': 'OIDC',
  'pages.system.identity.type.ldap': 'LDAP',
  'pages.system.identity.type.feishu': 'Feishu',
  'pages.system.identity.type.dingtalk': 'DingTalk',
  'pages.system.identity.type.wecom': 'WeCom',
  'pages.system.identity.yes': '예',
  'pages.system.identity.no': '아니요',
  'pages.system.identity.column.name': '이름',
  'pages.system.identity.column.code': '코드',
  'pages.system.identity.column.type': '유형',
  'pages.system.identity.column.autoCreate': '자동 생성',
  'pages.system.identity.column.matchEmail': '이메일로 연결',
  'pages.system.identity.column.identityCount': '바인딩된 계정',
  'pages.system.identity.disable.title':
    "'{name}' 로그인 방식을 비활성화할까요?",
  'pages.system.identity.disable.description':
    '비활성화하면 로그인 페이지에 표시되지 않고 이 방식으로 로그인할 수 없습니다. 기존 바인딩은 유지됩니다.',
  'pages.system.identity.delete.title': "'{name}' 로그인 방식을 삭제할까요?",
  'pages.system.identity.delete.description':
    '{count}개 계정이 바인딩되어 있으며 삭제하면 이 바인딩도 함께 해제됩니다. 이 방식으로만 로그인하던 사용자는 관리자가 비밀번호를 재설정해야 합니다.',
  'pages.system.identity.section.config': '연결 설정',
  'pages.system.identity.form.code.tooltip':
    '코드는 생성 후 변경할 수 없습니다',
  'pages.system.identity.form.code.pattern':
    '2-32자, 소문자로 시작, 소문자/숫자/밑줄/하이픈만 사용',
  'pages.system.identity.form.name.tooltip':
    '로그인 페이지의 버튼이나 로그인 방식 이름으로 표시됩니다',
  'pages.system.identity.form.sort': '정렬',
  'pages.system.identity.form.sort.tooltip':
    '로그인 페이지에서의 순서, 값이 작은 것이 앞에 옵니다',
  'pages.system.identity.form.autoCreate.hint':
    '외부 계정이 사용자에게 바인딩되지 않았을 때 사용자를 자동 생성합니다: 기본 역할을 부여하며 사용 가능한 비밀번호는 없습니다',
  'pages.system.identity.form.matchEmail.hint':
    '바인딩되지 않았을 때 검증된 이메일로 기존 사용자와 연결합니다. 최고 관리자에는 적용되지 않습니다',
  'pages.system.identity.form.secret.keep':
    '설정됨, 비워 두면 변경하지 않습니다',
  'pages.system.identity.form.issuer.pattern':
    'https:// 로 시작하는 주소여야 합니다',
  'pages.system.identity.form.usernameClaim': '사용자 이름 클레임',
  'pages.system.identity.form.dingtalkCorpId.hint':
    '해당 조직의 멤버만 로그인을 허용합니다',
  'pages.system.identity.form.ldapUrl': '서버 주소',
  'pages.system.identity.form.ldapUrl.pattern':
    'ldap:// 또는 ldaps:// 로 시작하는 주소여야 합니다',
  'pages.system.identity.form.ldapStartTls.hint':
    'ldap:// 로 연결한 뒤 TLS로 업그레이드합니다',
  'pages.system.identity.form.ldapSkipVerify': '인증서 검증 건너뛰기',
  'pages.system.identity.form.ldapSkipVerify.hint':
    '자체 서명 인증서를 쓰는 사내망 전용입니다: 인증서를 검증하지 않으면 서버가 사칭될 수 있어 비밀번호 유출 위험이 있습니다',
  'pages.system.identity.form.ldapBindDn': '바인딩 DN',
  'pages.system.identity.form.ldapBindPassword': '바인딩 비밀번호',
  'pages.system.identity.form.ldapBaseDn': 'Base DN',
  'pages.system.identity.form.ldapUserFilter': '사용자 필터',
  'pages.system.identity.form.ldapUserFilter.pattern':
    '플레이스홀더 {username}을(를) 포함해야 합니다',
  'pages.system.identity.form.ldapUsernameAttr': '사용자 이름 속성',
  'pages.system.identity.form.ldapNameAttr': '이름 속성',
  'pages.system.identity.form.ldapEmailAttr': '이메일 속성',
  'pages.system.identity.form.callback': '콜백 주소',
  'pages.system.identity.form.callback.hint.oidc':
    'ID 공급자에서 리다이렉트 URI(Redirect URI)로 등록하세요',
  'pages.system.identity.form.callback.hint.feishu':
    "Feishu 오픈 플랫폼 해당 앱의 '보안 설정 → 리다이렉트 URL(安全设置 → 重定向 URL)'에 추가하세요",
  'pages.system.identity.form.callback.hint.dingtalk':
    "DingTalk 오픈 플랫폼 해당 앱의 '로그인과 공유 → 콜백 도메인(登录与分享 → 回调域名)'에 추가하세요",
  'pages.system.identity.form.callback.hint.wecom':
    "WeCom 해당 앱의 'WeCom 인가 로그인(企业微信授权登录)'에서 이 도메인을 신뢰 도메인(可信域名)으로 설정하고, 이 시스템 서버의 송신 IP를 '기업 신뢰 IP(企业可信IP)'에 추가하세요",

  // 로그인 로그
  'pages.system.loginLog.column.result': '로그인 결과',
  'pages.system.loginLog.column.ip': 'IP 주소',
  'pages.system.loginLog.column.loginTime': '로그인 시각',

  // 역할 권한
  'pages.system.permission.tab.elements': '페이지 요소',
  'pages.system.permission.tab.apis': 'API 권한',
  'pages.system.permission.desc.elements':
    '이 페이지에서 허용할 조작에 체크하세요. 모두 체크하지 않으면 읽기 전용 접근입니다.',
  'pages.system.permission.desc.apis':
    '체크하면 그대로 권한이 부여됩니다. 메뉴/요소에 자동으로 연동되는 API는 잠기며, 해당 체크를 해제하면 풀립니다.',
  'pages.system.permission.tip.noApis': '이 요소에 바인딩된 API가 없습니다',
  'pages.system.permission.tip.apis': '이 요소에 연결된 API:',
  'pages.system.permission.tip.apiPath': 'API 경로: {path}',
  'pages.system.permission.tip.apiMethod': 'API 메서드: {method}',
  'pages.system.permission.origin.menuDefault': '페이지 기본값',
  'pages.system.permission.origin.menuDefaultOf': '페이지 기본값·{name}',
  'pages.system.permission.save.title': '권한 저장',
  'pages.system.permission.save.content':
    '현재 체크 내용으로 이 역할의 권한을 전부 덮어씁니다. 저장할까요?',
  'pages.system.permission.saved': '권한을 저장했습니다',
  'pages.system.permission.readonly':
    '현재 역할은 기본 제공 역할이며 권한을 수정할 수 있는 것은 최고 관리자뿐입니다. 아래 내용은 조회만 가능합니다.',
  'pages.system.permission.loadFailed': '권한을 불러오지 못했습니다',
  'pages.system.permission.retry': '재시도',
  'pages.system.permission.extra':
    '기타 권한(현재 프런트엔드에 없으며 저장 시 그대로 유지):',

  // 시스템 설정
  'pages.system.config.readonly':
    "현재 역할은 '시스템 설정 편집' 권한이 없어 아래 내용은 조회만 가능합니다.",
  'pages.system.config.submit': '설정 저장',
  'pages.system.config.saved': '시스템 설정을 저장했습니다',
  'pages.system.config.title.label': '시스템 제목',
  'pages.system.config.title.placeholder':
    '헤더, 브라우저 탭, 로그인 페이지에 표시됩니다. 비워 두면 기본 제목을 사용합니다',
  'pages.system.config.subTitle.label': '시스템 부제목',
  'pages.system.config.subTitle.placeholder':
    '제목 옆에 표시되는 보조 문구. 비워 두면 표시하지 않습니다',
  'pages.system.config.logo.label': '시스템 로고',
  'pages.system.config.logo.mode.url': '이미지 URL',
  'pages.system.config.logo.mode.upload': '로컬 업로드',
  'pages.system.config.logo.preview': '로고 미리보기',
  'pages.system.config.logo.urlPlaceholder':
    'https://example.com/logo.svg. 비워 두면 기본 로고를 사용합니다',
  'pages.system.config.logo.uploadButton': '로컬 이미지 업로드',
  'pages.system.config.logo.hint':
    'PNG/JPEG/SVG/WebP/ICO, 2MB 이하. 업로드 후 설정을 저장하면 반영됩니다',
  'pages.system.config.logo.unsupported':
    '지원하지 않는 이미지 형식 {type}입니다. PNG/JPEG/SVG/WebP/ICO만 지원합니다',
  'pages.system.config.logo.unknownType': '(알 수 없음)',
  'pages.system.config.logo.tooLarge': '이미지 크기는 2MB를 초과할 수 없습니다',
  'pages.system.config.logo.uploaded':
    '로고를 업로드했습니다. 설정을 저장하면 반영됩니다',
  'pages.system.config.logo.uploadFailed':
    '업로드에 실패했습니다. 다시 시도해 주세요',
  'pages.system.config.footer.label': '푸터 문구',
  'pages.system.config.footer.placeholder':
    '페이지 하단에 표시되는 저작권/설명 문구. 비워 두면 기본값을 사용합니다',

  // 헤더 / AI 어시스턴트
  'component.avatar.settings': '계정 설정',
  'component.avatar.logout': '로그아웃',
  'component.avatar.logout.confirm': '현재 로그인을 종료할까요?',
  'component.chat.title': 'AI 어시스턴트',
  'component.chat.newConversationPlain': '새 대화',
  'component.chat.create': '새 대화 시작',
  'component.chat.group.today': '오늘',
  'component.chat.group.yesterday': '어제',
  'component.chat.group.earlier': '더 이전',
  'component.chat.placeholder':
    '무엇이든 물어보거나 어시스턴트에게 작업을 실행해 보세요…',
  'component.chat.thinking': '사고 과정',
  'component.chat.steps': '작업 단계',
  'component.chat.steps.summary': '도구 {count}개 호출',
  'component.chat.steps.failed': '{count}개 실패',
  'component.chat.steps.running': '실행 중: {name}({index} 단계)',
  'component.chat.pendingNotice':
    '확인을 기다리는 작업이 있습니다. 새 메시지를 보내면 자동으로 취소됩니다.',
  'component.chat.confirm.title':
    '이 작업은 데이터를 변경합니다. 확인 후 실행해 주세요',
  'component.chat.confirm.approve': '실행 확인',
  'component.chat.confirm.reject': '거부',
  'component.chat.step.input': '매개변수',
  'component.chat.confirm.intent': '실행 설명',
  'component.chat.plan': '계획 목록',
  'component.chat.feedback.up': '도움이 됨',
  'component.chat.feedback.down': '도움이 안 됨',
  'component.chat.exportEval': '평가 케이스 내보내기',
  'component.chat.exportEval.source': '어시스턴트 대화',
  'component.chat.step.output': '결과',
  'component.chat.step.pending': '확인 대기',
  'component.chat.step.approved': '실행 중',
  'component.chat.step.rejected': '거부됨',
  'component.chat.step.denied': '권한 없음',
  'component.chat.step.succeeded': '완료',
  'component.chat.step.failed': '실패',
  'component.chat.step.cancelled': '취소됨',
  'component.chat.error.disabled':
    'AI 어시스턴트의 모델 서비스가 설정되지 않았습니다. 관리자에게 문의해 주세요.',
  'component.chat.error.unavailable':
    'AI 서비스가 배포되지 않았거나 일시적으로 사용할 수 없습니다. 관리자에게 문의해 주세요.',
  'component.chat.error.busy':
    '이 대화가 응답 중입니다. 잠시 후 다시 시도해 주세요.',
  'component.chat.error.notPending':
    '이 작업은 이미 처리되어 다시 확인할 필요가 없습니다.',
  'component.chat.error.generic':
    '어시스턴트 요청이 실패했습니다. 다시 시도해 주세요.',
  'component.chat.error.loadFailed': '대화를 불러오지 못했습니다',
  'component.chat.deleteConfirm': '이 대화를 삭제할까요?',
  'component.chat.stopped': '중지됨',
  'component.chat.prompt.recent': '최근 질문',
  'component.chat.prompt.alert': '지금 발생 중인 알림은? 심각도별로 요약해 줘',
  'component.chat.prompt.ticket': '내가 처리해야 할 티켓은 뭐가 있지?',
  'component.chat.prompt.k8s': '각 K8s 클러스터의 노드와 워크로드는 정상인가?',
  'component.chat.prompt.incident': '최근 닫히지 않은 인시던트는? 진행 상황은?',
  'component.chat.prompt.knowledge':
    '지식베이스에서 자주 발생하는 장애의 처리 매뉴얼을 찾아 줘',
  'component.chat.prompt.cmdb': 'CMDB의 각 모델별 리소스 수를 집계해 줘',
  'component.chat.greeting.night': '밤이 깊었네요, {name}',
  'component.chat.greeting.morning': '좋은 아침이에요, {name}',
  'component.chat.greeting.noon': '안녕하세요, {name}',
  'component.chat.greeting.afternoon': '안녕하세요, {name}',
  'component.chat.greeting.evening': '좋은 저녁이에요, {name}',
  'component.chat.intro':
    '알림 확인, 티켓, 클러스터 점검, 지식베이스 검색 모두 저에게 바로 물어보세요. 데이터를 변경하는 작업은 먼저 확인을 받습니다.',
  'component.chat.inputHint': 'Enter 전송 · Shift + Enter 줄바꿈 · ↑ 지난 질문',
  'component.chat.disclaimer':
    '내용은 AI가 생성했으며 중요한 작업 전에 확인해 주세요',
  'component.chat.prompt.alert.label': '알림 현황',
  'component.chat.prompt.ticket.label': '내 티켓',
  'component.chat.prompt.k8s.label': '클러스터 점검',
  'component.chat.prompt.incident.label': '인시던트 추적',
  'component.chat.prompt.knowledge.label': '지식 검색',
  'component.chat.prompt.cmdb.label': '리소스 점검',
  'component.chat.reedit': '다시 편집',
  'component.chat.copyFailed':
    '복사에 실패했습니다. 텍스트를 직접 선택해 복사해 주세요',
  'component.chat.scrollBottom': '맨 아래로',

  // 요청 오류(requestErrorConfig / request.ts)
  'app.request.httpFailed': '요청 실패(HTTP {status})',
  'app.request.retry': '요청이 실패했습니다. 다시 시도해 주세요',
  'app.request.tooFrequent': '요청이 너무 잦습니다. 잠시 후 다시 시도해 주세요',
  'app.profile.loadFailed':
    '로그인 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요',
  'app.profile.retry': '다시 불러오기',
  'app.request.noResponse': '서버가 응답하지 않습니다. 다시 시도해 주세요',
  'app.request.error': '요청 오류입니다. 다시 시도해 주세요',
  // 도메인 오류 코드 문안 + 백엔드 구체 사유 연결(domainRequest / k8s request)
  'app.request.withDetail': '{text}: {detail}',
  'app.mfaEnrollmentRequired':
    '이 계정은 다단계 인증 활성화가 요구됩니다. 먼저 보안 설정에서 활성화한 뒤에 다른 기능을 계속 사용할 수 있습니다',
  'pages.system.user.column.mfa': '다단계 인증',
  'pages.system.user.mfa.on': '활성화',
  'pages.system.user.mfa.off': '비활성화',
  'pages.system.user.action.resetMfa': '다단계 인증 재설정',
  'pages.system.user.resetMfa.title': '{name}의 다단계 인증을 재설정할까요?',
  'pages.system.user.resetMfa.content':
    '이 사용자의 일회용 비밀번호, 등록된 모든 패스키와 복구 코드를 삭제하고 모든 세션에서 로그아웃합니다. 이후 이 사용자는 다단계 인증을 다시 켤 때까지 비밀번호만으로 로그인할 수 있습니다. 먼저 상대의 신원을 확인해 주세요.',
  'pages.system.user.resetMfa.success': '다단계 인증을 재설정했습니다',
  'pages.login.mfa.title': '다단계 인증',
  'pages.login.mfa.totp.hint':
    '인증 앱에 표시된 6자리 인증 코드를 입력해 주세요',
  'pages.login.mfa.recovery.hint':
    '사용하지 않은 복구 코드를 하나 입력해 주세요. 각 복구 코드는 한 번만 사용할 수 있습니다',
  'pages.login.mfa.passkey.hint':
    '등록된 패스키 또는 보안 키로 인증을 완료해 주세요',
  'pages.login.mfa.recovery.placeholder': '복구 코드, 예: abcd-efgh-ijkl-mnop',
  'pages.login.mfa.verify': '인증',
  'pages.login.mfa.usePasskey': '패스키 사용',
  'pages.login.mfa.useRecovery': '복구 코드 사용',
  'pages.login.mfa.useTotp': '인증 코드 사용',
  'pages.login.mfa.backToPasskey': '패스키 인증으로 돌아가기',
  'pages.login.mfa.restart': '로그인으로 돌아가기',
  'pages.login.mfa.expired':
    '인증 시간이 초과되었거나 시도 횟수가 너무 많습니다. 다시 로그인해 주세요',
  'pages.login.mfa.invalid':
    '인증에 통과하지 못했습니다: 코드가 올바르지 않거나, 만료되었거나, 방금 사용했습니다. 다시 시도해 주세요',
  'pages.login.mfa.recoveryLow':
    "복구 코드가 {count}개 남았습니다. 최대한 빨리 '계정 설정 → 보안 설정'에서 다시 생성해 주세요",
  'pages.mfa.title': '다단계 인증',
  'pages.mfa.status.on': '활성화',
  'pages.mfa.status.off': '비활성화',
  'pages.mfa.desc':
    '켜면 로그인 시 비밀번호(또는 제3자 로그인) 외에 한 가지 인증 수단을 더 통과해야 해서 계정이 더 안전합니다.',
  'pages.mfa.totp.title': '일회용 비밀번호',
  'pages.mfa.totp.on': '활성화됨, 활성화 시각 {time}',
  'pages.mfa.totp.off':
    '인증 앱(예: Google Authenticator, Microsoft Authenticator)으로 6자리 인증 코드를 생성합니다',
  'pages.mfa.totp.unavailable':
    '서버에 자격 증명 암호화 마스터 키가 설정되지 않아 현재 일회용 비밀번호를 바인딩할 수 없습니다. 관리자에게 문의해 주세요',
  'pages.mfa.totp.enabled': '일회용 비밀번호를 켰습니다',
  'pages.mfa.totp.remove.title': '일회용 비밀번호를 제거할까요?',
  'pages.mfa.totp.enroll.title': '일회용 비밀번호 바인딩',
  'pages.mfa.totp.enroll.scan': '인증 앱으로 아래 QR 코드를 스캔하세요',
  'pages.mfa.totp.enroll.manual': '스캔할 수 없을 때는 이 키를 직접 입력하세요',
  'pages.mfa.totp.enroll.code':
    '그다음 앱에 표시된 6자리 인증 코드를 입력해 바인딩을 완료하세요',
  'pages.mfa.passkey.title': '패스키',
  'pages.mfa.passkey.count': '{count}개 등록됨',
  'pages.mfa.passkey.off':
    '기기의 지문, 얼굴 인식, 시스템 비밀번호 또는 하드웨어 보안 키로 인증하며 인증 코드 입력이 필요 없습니다',
  'pages.mfa.passkey.unavailable':
    '서버에 패스키가 설정되지 않았습니다. 관리자에게 문의해 주세요',
  'pages.mfa.passkey.unsupported':
    '현재 브라우저나 접속 방식은 패스키를 지원하지 않습니다(최신 브라우저와 https 접속 필요)',
  'pages.mfa.passkey.limit': '패스키는 최대 {max}개까지 등록할 수 있습니다',
  'pages.mfa.passkey.cancelled':
    '패스키 인증이 취소되었거나 시간이 초과되었습니다',
  'pages.mfa.passkey.failed':
    '패스키를 사용할 수 없습니다. 다른 인증 수단을 사용해 주세요',
  'pages.mfa.passkey.duplicate': '이 패스키는 이미 등록되어 있습니다',
  'pages.mfa.passkey.added': '패스키를 등록했습니다',
  'pages.mfa.passkey.remove.title': "'{name}' 패스키를 제거할까요?",
  'pages.mfa.passkey.item.used': '{created}에 등록, 최근 사용 {used}',
  'pages.mfa.passkey.item.unused': '{created}에 등록, 아직 사용하지 않음',
  'pages.mfa.passkey.add.title': '패스키 등록',
  'pages.mfa.passkey.add.desc':
    '구분하기 쉬운 이름을 정하고, 확정 후 브라우저 안내에 따라 등록을 완료하세요.',
  'pages.mfa.passkey.add.placeholder': '예: 사무용 컴퓨터, YubiKey',
  'pages.mfa.passkey.add.submit': '다음',
  'pages.mfa.recovery.title': '복구 코드',
  'pages.mfa.recovery.left':
    '인증 앱이나 키가 없을 때 로그인에 사용하며 각각 한 번만 쓸 수 있습니다. {count}개 남음',
  'pages.mfa.recovery.regenerate.title': '복구 코드를 다시 생성할까요?',
  'pages.mfa.recovery.regenerate.content':
    '기존 복구 코드는 모두 무효가 됩니다.',
  'pages.mfa.recovery.show.title': '복구 코드 저장',
  'pages.mfa.recovery.show.desc':
    '이 복구 코드는 한 번만 표시됩니다. 안전한 곳(비밀번호 관리자 등)에 보관하세요. 인증 앱이나 키를 잃었을 때 이것이 스스로 계정을 되찾는 유일한 수단입니다.',
  'pages.mfa.recovery.show.done': '완료',
  'pages.mfa.recovery.show.copy': '복사',
  'pages.mfa.recovery.show.copied': '복사되었습니다',
  'pages.mfa.recovery.show.copyFailed':
    '복사에 실패했습니다. 직접 적어 두거나 다운로드해 주세요',
  'pages.mfa.recovery.show.download': '다운로드',
  'pages.mfa.recovery.show.saved': '이 복구 코드를 저장했습니다',
  'pages.mfa.remove.content':
    '제거하면 로그인 시 이 수단으로 인증할 수 없습니다.',
  'pages.mfa.remove.last':
    '마지막 인증 수단입니다: 제거하면 다단계 인증도 함께 꺼지고 복구 코드도 무효가 되며, 로그인에는 비밀번호만 필요하게 됩니다.',
  'pages.mfa.removed': '제거되었습니다',
  'pages.mfa.action.enable': '활성화',
  'pages.mfa.action.remove': '제거',
  'pages.mfa.action.add': '추가',
  'pages.mfa.action.regenerate': '다시 생성',
  'pages.mfa.verify.title': '신원 인증',
  'pages.mfa.verify.desc':
    '다단계 인증 설정을 변경하기 전에 기존 인증 수단으로 한 번 인증해 주세요. 10분 동안은 다시 인증할 필요가 없습니다. 복구 코드로 인증하면 그 코드는 소모됩니다.',
  'pages.mfa.verify.placeholder': '6자리 인증 코드 또는 복구 코드',
};
