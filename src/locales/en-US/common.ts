/** Shared wording: actions / status / common columns / messages / validation */
export default {
  'common.action.create': 'Create',
  'common.action.edit': 'Edit',
  'common.action.delete': 'Delete',
  'common.action.remove': 'Remove',
  'common.action.more': 'More',
  'common.action.save': 'Save',
  'common.action.cancel': 'Cancel',
  'common.action.confirm': 'OK',
  'common.action.submitCreate': 'Create',
  'common.action.view': 'View',
  'common.action.back': 'Back',
  'common.action.retry': 'Retry',
  'common.action.copy': 'Copy',
  'common.action.copied': 'Copied',
  'common.action.copyJson': 'Copy JSON',

  'common.status.enabled': 'Enabled',
  'common.status.disabled': 'Disabled',

  'common.empty': '—',
  'common.dash': '-',
  'common.optional': 'Optional',
  'common.placeholder.input': 'Please enter',
  'common.placeholder.select': 'Please select',

  'common.column.keyword': 'Search',
  'common.column.status': 'Status',
  'common.column.action': 'Actions',
  'common.column.createTime': 'Created at',
  'common.column.updateTime': 'Updated at',
  'common.column.timeRange': 'Time range',
  'common.timeRange.preset.day1': 'Last day',
  'common.timeRange.preset.day3': 'Last 3 days',
  'common.timeRange.preset.day7': 'Last 7 days',
  'common.timeRange.preset.day15': 'Last 15 days',
  'common.timeRange.preset.day30': 'Last 30 days',
  'common.timeRange.preset.day90': 'Last 90 days',
  'common.timeRange.preset.month6': 'Last 6 months',
  'common.timeRange.preset.year1': 'Last year',
  'common.column.enabled': 'Enabled',

  'common.export.csv': 'Export CSV',
  'common.export.done': 'Exported {n} records',
  'common.export.tooMany':
    'More than {n} records match the filters; narrow them down first',
  'common.msg.created': 'Created successfully',
  'common.msg.saved': 'Saved successfully',
  'common.msg.deleted': 'Deleted successfully',
  'common.msg.updated': 'Updated successfully',

  'common.validation.required': 'Please enter {label}',
  'common.validation.select': 'Please select {label}',
  'common.validation.maxLength': 'At most {max} characters',
  'common.validation.lengthRange': '{min}-{max} characters',
  'common.validation.passwordLength': '{min}-{max} characters long',
  'common.validation.maxChars': 'At most {max} characters',
  'common.validation.email': 'Invalid email address',
  // 有未保存的修改时离开页面的确认
  'common.leave.title': 'Discard Unsaved Changes',
  'common.leave.content':
    'You have unsaved changes that will be lost. Leave anyway?',
  // 整份保存时发现内容已被他人修改（编辑基线过期）
  'common.conflict.title': 'Changed by Someone Else',
  'common.conflict.content':
    'Someone saved this content while you were editing. Load the latest version (discarding your unsaved changes), or overwrite their changes with what you are editing.',
  'common.conflict.reload': 'Load latest (discard mine)',
  'common.conflict.overwrite': 'Overwrite',
  'common.conflict.overwrite.title': 'Overwrite Their Changes',
  'common.conflict.overwrite.content':
    'What they just saved will be replaced by your version and cannot be recovered. Overwrite?',
};
