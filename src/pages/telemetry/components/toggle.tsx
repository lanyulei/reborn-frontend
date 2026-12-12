/** 列表操作列里的「启用 / 停用」：停用要二次确认（危险色），启用直接执行。 */
import type React from 'react';
import { ConfirmLink } from '@/components/TableActions';
import { useT } from '@/utils/i18n';

export const ToggleLink: React.FC<{
  enabled: boolean;
  /** 停用确认弹窗的标题与说明 */
  disableTitle: string;
  disableDescription?: string;
  /** 切换到给定状态；失败由请求层提示 */
  onToggle: (enabled: boolean) => Promise<void>;
}> = ({ enabled, disableTitle, disableDescription, onToggle }) => {
  const t = useT();
  return enabled ? (
    <ConfirmLink
      danger
      title={disableTitle}
      description={disableDescription}
      onConfirm={() => onToggle(false)}
    >
      {t('pages.telemetry.action.disable')}
    </ConfirmLink>
  ) : (
    <a onClick={() => void onToggle(true).catch(() => undefined)}>
      {t('pages.telemetry.action.enable')}
    </a>
  );
};
