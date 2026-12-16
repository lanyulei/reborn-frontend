/** ページ横断の共通文言：操作 / ステータス / 共通カラム / ヒント / バリデーション */
export default {
  'common.action.create': '新規作成',
  'common.action.edit': '編集',
  'common.action.delete': '削除',
  'common.action.remove': '除去',
  'common.action.more': 'その他',
  'common.action.save': '保存',
  'common.action.cancel': 'キャンセル',
  'common.action.confirm': 'OK',
  'common.action.submitCreate': '作成',
  'common.action.view': '表示',
  'common.action.back': '戻る',
  'common.action.retry': '再試行',
  'common.action.copy': 'コピー',
  'common.action.copied': 'コピーしました',
  'common.action.copyJson': 'JSON をコピー',

  'common.status.enabled': '有効',
  'common.status.disabled': '無効',

  'common.empty': '—',
  'common.dash': '-',
  'common.optional': '任意',
  'common.placeholder.input': '入力してください',
  'common.placeholder.select': '選択してください',

  'common.column.keyword': '検索項目',
  'common.column.status': 'ステータス',
  'common.column.action': '操作',
  'common.column.createTime': '作成日時',
  'common.column.updateTime': '更新日時',
  'common.column.timeRange': '期間',
  'common.timeRange.preset.day1': '過去1日',
  'common.timeRange.preset.day3': '過去3日',
  'common.timeRange.preset.day7': '過去7日',
  'common.timeRange.preset.day15': '過去15日',
  'common.timeRange.preset.day30': '過去30日',
  'common.timeRange.preset.day90': '過去90日',
  'common.timeRange.preset.month6': '過去半年',
  'common.timeRange.preset.year1': '過去1年',
  'common.column.enabled': '有効',

  'common.export.csv': 'CSV エクスポート',
  'common.export.done': '{n} 件の記録をエクスポートしました',
  'common.export.tooMany':
    '条件に一致する記録が {n} 件を超えています。絞り込んでからエクスポートしてください',
  'common.msg.created': '作成しました',
  'common.msg.saved': '保存しました',
  'common.msg.deleted': '削除しました',
  'common.msg.updated': '更新しました',

  'common.validation.required': '{label}を入力してください',
  'common.validation.select': '{label}を選択してください',
  'common.validation.maxLength': '最大 {max} 文字',
  'common.validation.lengthRange': '{min}-{max} 文字',
  'common.validation.passwordLength': '長さ {min}-{max} 文字',
  'common.validation.maxChars': '最大 {max} 文字',
  'common.validation.email': 'メールアドレスの形式が正しくありません',
  // 有未保存的修改时离开页面的确认
  'common.leave.title': '未保存の変更を破棄',
  'common.leave.content':
    '未保存の変更があります。このまま離れると失われます。離れますか？',
  // 整份保存时发现内容已被他人修改（编辑基线过期）
  'common.conflict.title': '他のユーザーによる変更',
  'common.conflict.content':
    '編集中に他のユーザーがこの内容を保存しました。最新の内容を読み込む（未保存の変更は破棄）か、編集中の内容で相手の変更を上書きできます。',
  'common.conflict.reload': '最新を読み込む（自分の変更を破棄）',
  'common.conflict.overwrite': '上書き保存',
  'common.conflict.overwrite.title': '他のユーザーの変更を上書き',
  'common.conflict.overwrite.content':
    '相手が保存した内容は編集中の内容で置き換えられ、元に戻せません。上書きしますか？',
};
