/** 페이지 공통 문안: 작업 / 상태 / 공통 컬럼 / 안내 / 검증 */
export default {
  'common.action.create': '신규 생성',
  'common.action.edit': '편집',
  'common.action.delete': '삭제',
  'common.action.remove': '제거',
  'common.action.more': '더보기',
  'common.action.save': '저장',
  'common.action.cancel': '취소',
  'common.action.confirm': '확인',
  'common.action.submitCreate': '생성',
  'common.action.view': '보기',
  'common.action.back': '뒤로',
  'common.action.retry': '재시도',
  'common.action.copy': '복사',
  'common.action.copied': '복사되었습니다',
  'common.action.copyJson': 'JSON 복사',

  'common.status.enabled': '활성화',
  'common.status.disabled': '비활성화',

  'common.empty': '—',
  'common.dash': '-',
  'common.optional': '선택',
  'common.placeholder.input': '입력해 주세요',
  'common.placeholder.select': '선택해 주세요',

  'common.column.keyword': '검색 항목',
  'common.column.status': '상태',
  'common.column.action': '작업',
  'common.column.createTime': '생성일시',
  'common.column.updateTime': '수정일시',
  'common.column.timeRange': '기간',
  'common.timeRange.preset.day1': '최근 1일',
  'common.timeRange.preset.day3': '최근 3일',
  'common.timeRange.preset.day7': '최근 7일',
  'common.timeRange.preset.day15': '최근 15일',
  'common.timeRange.preset.day30': '최근 30일',
  'common.timeRange.preset.day90': '최근 90일',
  'common.timeRange.preset.month6': '최근 6개월',
  'common.timeRange.preset.year1': '최근 1년',
  'common.column.enabled': '활성화',

  'common.export.csv': 'CSV 내보내기',
  'common.export.done': '{n}건의 기록을 내보냈습니다',
  'common.export.tooMany':
    '조건에 맞는 기록이 {n}건을 초과합니다. 범위를 좁힌 후 내보내세요',
  'common.msg.created': '생성되었습니다',
  'common.msg.saved': '저장되었습니다',
  'common.msg.deleted': '삭제되었습니다',
  'common.msg.updated': '수정되었습니다',

  'common.validation.required': '{label}을(를) 입력해 주세요',
  'common.validation.select': '{label}을(를) 선택해 주세요',
  'common.validation.maxLength': '최대 {max}자',
  'common.validation.lengthRange': '{min}-{max}자',
  'common.validation.passwordLength': '길이 {min}-{max}자',
  'common.validation.maxChars': '최대 {max}자',
  'common.validation.email': '이메일 형식이 올바르지 않습니다',
  // 有未保存的修改时离开页面的确认
  'common.leave.title': '저장하지 않은 변경 사항 버리기',
  'common.leave.content':
    '저장하지 않은 변경 사항이 있으며, 벗어나면 사라집니다. 벗어나시겠습니까?',
  // 整份保存时发现内容已被他人修改（编辑基线过期）
  'common.conflict.title': '다른 사람이 수정한 내용',
  'common.conflict.content':
    '편집하는 동안 다른 사람이 이 내용을 저장했습니다. 최신 내용을 불러오거나(저장하지 않은 변경 사항은 버림) 편집 중인 내용으로 상대방의 변경을 덮어쓸 수 있습니다.',
  'common.conflict.reload': '최신 불러오기(내 변경 사항 버리기)',
  'common.conflict.overwrite': '덮어써 저장',
  'common.conflict.overwrite.title': '다른 사람의 변경 덮어쓰기',
  'common.conflict.overwrite.content':
    '방금 상대방이 저장한 내용이 편집 중인 내용으로 바뀌며 되돌릴 수 없습니다. 덮어쓰시겠습니까?',
};
