/** 资源编排页面共用的小部件：状态徽标、变更计数、动作标签、代码文本。 */
import { Badge, Tag, Tooltip, Typography } from 'antd';
import type React from 'react';
import type {
  ProvisionChangeAction,
  ProvisionCounts,
} from '@/services/provision/typings';
import { type EnumMeta, useT } from '@/utils/i18n';
import { ACTION_META } from './meta';
import { useProvisionStyles } from './styles';

const BADGE = {
  Success: 'success',
  Error: 'error',
  Default: 'default',
  Processing: 'processing',
  Warning: 'warning',
} as const;

/** 状态徽标；表里没有的值（后端新增了状态、前端还没跟上）原样显示 */
export const EnumBadge = <K extends string>({
  meta,
  value,
}: {
  meta: EnumMeta<K>;
  value?: K;
}): React.ReactElement | null => {
  const t = useT();
  if (!value) return null;
  const item = (meta as Partial<EnumMeta<K>>)[value];
  return (
    <Badge
      status={BADGE[item?.status ?? 'Default']}
      text={item ? t(item.textId) : value}
    />
  );
};

export const ActionTag: React.FC<{ action: ProvisionChangeAction }> = ({
  action,
}) => {
  const t = useT();
  const meta = ACTION_META[action];
  return (
    <Tag color={meta?.color} style={{ marginInlineEnd: 0 }}>
      {meta ? t(meta.textId) : action}
    </Tag>
  );
};

/** 变更计数：新增 / 修改 / 替换 / 销毁，为 0 的置灰 */
export const Counts: React.FC<{ counts?: ProvisionCounts }> = ({ counts }) => {
  const t = useT();
  const { styles, cx } = useProvisionStyles();
  // 只改地址（move）不改云上资源，不在计数里
  const items: [Exclude<ProvisionChangeAction, 'move'>, string, number][] = [
    ['create', '+', counts?.create ?? 0],
    ['update', '~', counts?.update ?? 0],
    ['replace', '±', counts?.replace ?? 0],
    ['delete', '-', counts?.delete ?? 0],
  ];
  return (
    <span className={styles.counts}>
      {items.map(([action, sign, n]) => (
        <Tooltip key={action} title={t(ACTION_META[action].textId)}>
          <span className={cx(n > 0 ? styles[action] : styles.zero)}>
            {sign}
            {n}
          </span>
        </Tooltip>
      ))}
    </span>
  );
};

/** 资源地址、标识等代码类文本 */
export const Code: React.FC<{
  children?: string;
  copyable?: boolean;
}> = ({ children, copyable }) => {
  const { styles } = useProvisionStyles();
  if (!children) return null;
  return (
    <Typography.Text
      className={styles.code}
      copyable={copyable ? { text: children } : undefined}
    >
      {children}
    </Typography.Text>
  );
};
