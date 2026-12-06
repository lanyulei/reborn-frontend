/** 发布单共享的小展示件：发布单状态标签、条目状态标签（0 = 待执行，其余同发布状态）。 */
import { PauseCircleOutlined, SyncOutlined } from '@ant-design/icons';
import { Tag } from 'antd';
import type React from 'react';
import type {
  TrainItemStatus,
  TrainStatus,
} from '@/services/cicd/typingsTrain';
import { useT } from '@/utils/i18n';
import { TRAIN_STATUS_META } from './meta';
import { ReleaseStatusTag } from './tags';

/** 发布单状态标签 */
export const TrainStatusTag: React.FC<{ status?: TrainStatus }> = ({
  status,
}) => {
  const t = useT();
  const meta = status ? TRAIN_STATUS_META[status] : undefined;
  if (!status || !meta) return t('common.empty');
  return (
    <Tag
      color={meta.color}
      icon={
        status === 3 ? (
          <SyncOutlined spin />
        ) : status === 4 ? (
          <PauseCircleOutlined />
        ) : undefined
      }
      style={{ marginInlineEnd: 0 }}
    >
      {t(meta.textId)}
    </Tag>
  );
};

/** 发布单条目状态标签：未开始显示「待执行」，其余沿用发布状态标签 */
export const TrainItemStatusTag: React.FC<{ status?: TrainItemStatus }> = ({
  status,
}) => {
  const t = useT();
  if (!status) {
    return (
      <Tag style={{ marginInlineEnd: 0 }}>
        {t('pages.cicd.train.item.pending')}
      </Tag>
    );
  }
  return <ReleaseStatusTag status={status} />;
};
