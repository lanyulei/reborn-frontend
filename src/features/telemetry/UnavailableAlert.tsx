/**
 * 日志链路服务（数据面）未部署或不可用时，配置类页面顶部的提示。菜单只看权限（与其它模块一致），数据源、
 * 访问范围、规则这些配置页不依赖数据面、照常可用；检索、测试连接等要经过数据面的操作这时会失败，所以
 * 在页面顶部先说明原因。状态还没取到或服务可用时不渲染。
 */
import { Alert } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useTelemetryStatus } from './hooks';

const useStyles = createStyles(({ token, css }) => ({
  alert: css`
    margin-bottom: ${token.margin}px;
  `,
}));

export const TelemetryUnavailableAlert: React.FC = () => {
  const t = useT();
  const { styles } = useStyles();
  const { available, loaded } = useTelemetryStatus();
  if (!loaded || available) return null;
  return (
    <Alert
      className={styles.alert}
      type="warning"
      showIcon
      title={t('pages.telemetry.unavailable.title')}
      description={t('pages.telemetry.unavailable.desc')}
    />
  );
};
