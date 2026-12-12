/**
 * 从别的页面跳转进来之后的提示：命中外链型数据源（给出打开外部地址的按钮）、没有命中关联规则、解析失败。
 * 外部地址只在用户点击时以 noopener noreferrer 新窗口打开（地址已在解析时限定为 http / https）。
 */
import { ExportOutlined } from '@ant-design/icons';
import { Alert, Button } from 'antd';
import type React from 'react';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import { useT } from '@/utils/i18n';
import type { LinkNotice } from '../hooks/useLinkResolve';

export const LinkNoticeBar: React.FC<{
  notice?: LinkNotice;
  onClose: () => void;
}> = ({ notice, onClose }) => {
  const t = useT();
  if (!notice) return null;
  if (notice.kind === 'external') {
    const { url } = notice;
    return (
      <Alert
        type={url ? 'info' : 'warning'}
        showIcon
        closable={{ onClose }}
        title={t('pages.telemetry.log.link.external.title')}
        description={t(
          url
            ? 'pages.telemetry.log.link.external.hint'
            : 'pages.telemetry.log.link.external.invalid',
        )}
        action={
          url ? (
            <Button
              size="small"
              type="primary"
              icon={<ExportOutlined />}
              onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}
            >
              {t('pages.telemetry.log.link.external.open')}
            </Button>
          ) : undefined
        }
      />
    );
  }
  if (notice.kind === 'failed') {
    return (
      <Alert
        type="warning"
        showIcon
        closable={{ onClose }}
        title={t('pages.telemetry.log.link.failed.title')}
        description={getTelemetryErrorMessage(notice.error)}
      />
    );
  }
  return (
    <Alert
      type="info"
      showIcon
      closable={{ onClose }}
      title={t('pages.telemetry.log.link.noRule.title')}
      description={t('pages.telemetry.log.link.noRule.hint')}
    />
  );
};
