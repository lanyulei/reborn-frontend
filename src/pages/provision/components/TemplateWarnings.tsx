/** 模板版本的提醒列表：发布之后与查看某个版本时共用（提醒不阻断登记，是否修改由模板作者决定）。 */
import type React from 'react';
import type { ProvisionTemplateWarning } from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { TEMPLATE_WARNING_META } from './meta';
import { Code } from './tags';

const warningKey = (warning: ProvisionTemplateWarning) =>
  [warning.code, warning.address, warning.detail, warning.file].join(':');

export const TemplateWarningList: React.FC<{
  warnings: ProvisionTemplateWarning[];
}> = ({ warnings }) => {
  const t = useT();
  // 同一个资源可能被提醒两次（两个删除保护属性），也可能内容完全重复：重复的只列一次
  const seen = new Set<string>();
  const unique = warnings.filter((warning) => {
    const key = warningKey(warning);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return (
    <ul style={{ margin: 0, paddingInlineStart: 18 }}>
      {unique.map((warning) => (
        <li key={warningKey(warning)}>
          {warning.address && <Code>{warning.address}</Code>}{' '}
          {TEMPLATE_WARNING_META[warning.code]
            ? t(TEMPLATE_WARNING_META[warning.code].textId)
            : warning.code}
          {warning.detail && ` (${warning.detail})`}
          {warning.file && (
            <span className="ant-typography-secondary"> · {warning.file}</span>
          )}
        </li>
      ))}
    </ul>
  );
};
