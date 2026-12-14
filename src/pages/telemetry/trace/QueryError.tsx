/**
 * 查询失败 / 无法查询时在结果区的呈现：按状态码归类成几种说明（没有数据范围、链路不存在、超时、繁忙、
 * 后端不可达、需要先选服务……），不弹全局提示。可重试的给「重试」按钮。
 */
import { Button, Result } from 'antd';
import type React from 'react';
import { getErrorStatus } from '@/services/system/domainRequest';
import {
  getErrorReason,
  getTelemetryErrorMessage,
} from '@/services/telemetry/request';
import { useT } from '@/utils/i18n';
import { classifyQueryError, type QueryErrorKind } from './lib/errors';

const STATUS: Record<QueryErrorKind, 'info' | 'warning' | 'error'> = {
  needService: 'info',
  forbidden: 'warning',
  notFound: 'info',
  invalid: 'warning',
  timeout: 'warning',
  busy: 'warning',
  unreachable: 'error',
  unavailable: 'error',
  audit: 'warning',
  other: 'error',
};
/** 重试没有意义的几种：条件本身要改，或要找管理员 */
const NO_RETRY: readonly QueryErrorKind[] = [
  'needService',
  'forbidden',
  'invalid',
];

export const QueryNotice: React.FC<{
  kind: QueryErrorKind;
  /** 后端给出的具体原因（本地化后的） */
  detail?: string;
  /** 详情页的 404 有专门的说明 */
  scope: 'search' | 'detail';
  onRetry?: () => void;
  extra?: React.ReactNode;
}> = ({ kind, detail, scope, onRetry, extra }) => {
  const t = useT();
  const titleKey =
    kind === 'notFound' && scope === 'detail' ? 'traceNotFound' : kind;
  // 这几种的说明文字已经讲清楚了；其余把后端的具体原因带上
  const fixed = kind === 'needService' || titleKey === 'traceNotFound';
  return (
    <Result
      status={STATUS[kind]}
      title={t(`pages.telemetry.trace.error.${titleKey}.title`)}
      subTitle={
        fixed
          ? t(`pages.telemetry.trace.error.${titleKey}.desc`)
          : (detail ?? t(`pages.telemetry.trace.error.${titleKey}.desc`))
      }
      extra={
        <>
          {onRetry && !NO_RETRY.includes(kind) && (
            <Button onClick={onRetry}>
              {t('pages.telemetry.trace.error.retry')}
            </Button>
          )}
          {extra}
        </>
      }
    />
  );
};

export const QueryError: React.FC<{
  error: unknown;
  scope: 'search' | 'detail';
  /** 这次查询在 Jaeger 类数据源上、且没有选择服务 */
  jaegerWithoutService?: boolean;
  onRetry?: () => void;
}> = ({ error, scope, jaegerWithoutService, onRetry }) => (
  <QueryNotice
    kind={classifyQueryError(
      getErrorStatus(error),
      getErrorReason(error),
      jaegerWithoutService,
    )}
    detail={getTelemetryErrorMessage(error)}
    scope={scope}
    onRetry={onRetry}
  />
);
