/**
 * 日志链路服务（数据面）未部署或不可用时，检索页结果区的说明：一个标题加一句介绍，样式同普通的空状态。
 * 只用在离了数据面就用不了的页面（日志检索、链路检索）；数据源、访问范围、规则这些配置页不依赖数据面，
 * 不显示它——要经过数据面的个别操作（如测试连接）失败时由接口的错误提示说明。
 */
import { Empty } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useT } from '@/utils/i18n';

const useStyles = createStyles(({ token, css }) => ({
  wrap: css`
    padding: ${token.paddingXL}px 0;
  `,
  title: css`
    color: ${token.colorText};
  `,
  desc: css`
    margin-top: ${token.marginXXS}px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
}));

export const TelemetryUnavailable: React.FC = () => {
  const t = useT();
  const { styles } = useStyles();
  return (
    <Empty
      className={styles.wrap}
      image={Empty.PRESENTED_IMAGE_SIMPLE}
      description={
        <>
          <div className={styles.title}>
            {t('pages.telemetry.unavailable.title')}
          </div>
          <div className={styles.desc}>
            {t('pages.telemetry.unavailable.desc')}
          </div>
        </>
      }
    />
  );
};
