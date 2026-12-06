/**
 * 应用环境的漂移：泳道上的「漂移」标签（悬停看期望 / 实际镜像与检测时间）与「检测漂移」按钮
 * （CheckCicdAppDrift，对全部已发布环境立即检测，结果写回绑定后由父组件刷新）。
 */
import { SyncOutlined } from '@ant-design/icons';
import { App, Button, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { formatTime } from '@/features/cicd/format';
import { useCicdStyles } from '@/features/cicd/styles';
import { checkCicdAppDrift } from '@/services/cicd/drift';
import type { CicdDrift } from '@/services/cicd/typingsInsight';
import { useT } from '@/utils/i18n';

export const DriftTag: React.FC<{ drift?: CicdDrift }> = ({ drift }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  if (!drift?.drifted) return null;
  const image = (value?: string) =>
    !value || value === 'unknown' ? t('pages.cicd.drift.unknown') : value;
  return (
    <Tooltip
      title={
        <div>
          <div>
            {t('pages.cicd.drift.expected')}：
            <span className={styles.code}>{image(drift.expectedImage)}</span>
          </div>
          <div>
            {t('pages.cicd.drift.actual')}：
            <span className={styles.code}>{image(drift.actualImage)}</span>
          </div>
          <div>
            {t('pages.cicd.drift.checkedAt')}：{formatTime(drift.checkedTime)}
          </div>
          {drift.message && <div>{drift.message}</div>}
        </div>
      }
    >
      <Tag color="warning" style={{ marginInlineEnd: 0 }}>
        {t('pages.cicd.drift.tag')}
      </Tag>
    </Tooltip>
  );
};

export const DriftCheckButton: React.FC<{
  appId: string;
  onChecked: () => void;
}> = ({ appId, onChecked }) => {
  const t = useT();
  const { message } = App.useApp();
  const [checking, setChecking] = useState(false);
  const check = async () => {
    setChecking(true);
    try {
      const { items = [] } = await checkCicdAppDrift(appId);
      message.success(
        t('pages.cicd.drift.checked', {
          n: items.length,
          drifted: items.filter((item) => item.drift?.drifted).length,
        }),
      );
      onChecked();
    } catch {
      // 已由请求层提示
    } finally {
      setChecking(false);
    }
  };
  return (
    <Tooltip title={t('pages.cicd.drift.check.tooltip')}>
      <Button
        size="small"
        icon={<SyncOutlined />}
        loading={checking}
        onClick={() => void check()}
      >
        {t('pages.cicd.drift.check')}
      </Button>
    </Tooltip>
  );
};
