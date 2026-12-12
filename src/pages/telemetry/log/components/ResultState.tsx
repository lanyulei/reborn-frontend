/**
 * 结果区的各种状态：模块不可用、没有可用的数据源、地址里的数据源不可用、时间跨度超限，以及查询失败
 * （没有数据范围、语法错误、超时、繁忙、数据源不可达等）。错误显示在结果区，不弹全局提示。
 */
import { history, useAccess } from '@umijs/max';
import { Button, Result, Space, Typography } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import { useT } from '@/utils/i18n';
import { type LogErrorKind, logErrorKind } from '../lib/errors';

const useStyles = createStyles(({ token, css }) => ({
  wrap: css`
    padding: ${token.paddingLG}px 0;
  `,
  detail: css`
    display: block;
    max-width: 720px;
    margin: ${token.marginXS}px auto 0;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    white-space: pre-wrap;
    word-break: break-word;
  `,
}));

type ResultStatus = 'info' | 'warning' | 'error' | '403';

const ERROR_STATUS: Record<LogErrorKind, ResultStatus> = {
  unavailable: 'warning',
  scope: '403',
  scopeComplex: 'warning',
  forbidden: '403',
  invalid: 'error',
  range: 'warning',
  timeout: 'warning',
  busy: 'info',
  unreachable: 'error',
  datasource: 'warning',
  network: 'error',
  unknown: 'error',
};

/** 重试可能有用的错误：给出「重试」按钮 */
const RETRYABLE: readonly LogErrorKind[] = [
  'timeout',
  'busy',
  'unreachable',
  'network',
  'unknown',
  'unavailable',
];

/** 不是查询失败、但同样查不了的情形 */
export type LogBlockReason =
  /** 日志链路服务未部署 */
  | 'moduleUnavailable'
  /** 没有可用的日志数据源 */
  | 'noDatasource'
  /** 地址里的数据源不存在、已停用或无权查询 */
  | 'datasourceMissing'
  /** 时间跨度超过数据源的上限 */
  | 'rangeTooLarge';

/** 查询失败的呈现：标题与处理建议按错误种类给，后端给的具体说明附在下面 */
export const LogErrorState: React.FC<{
  error: unknown;
  onRetry?: () => void;
  /** 语法提示（原生查询的语法错误时附上） */
  syntaxHint?: React.ReactNode;
}> = ({ error, onRetry, syntaxHint }) => {
  const { styles } = useStyles();
  const t = useT();
  const kind = logErrorKind(error);
  const detail = getTelemetryErrorMessage(error);
  return (
    <div className={styles.wrap}>
      <Result
        status={ERROR_STATUS[kind]}
        title={t(`pages.telemetry.log.error.${kind}.title`)}
        subTitle={
          <>
            <div>{t(`pages.telemetry.log.error.${kind}.hint`)}</div>
            {kind === 'invalid' && syntaxHint && <div>{syntaxHint}</div>}
            {detail && (
              <Typography.Text type="secondary" className={styles.detail}>
                {detail}
              </Typography.Text>
            )}
          </>
        }
        extra={
          onRetry && RETRYABLE.includes(kind) ? (
            <Button onClick={onRetry}>{t('common.action.retry')}</Button>
          ) : undefined
        }
      />
    </div>
  );
};

/** 查不了的情形的呈现；没有数据源时按权限给出去配置的入口 */
export const LogBlockState: React.FC<{
  reason: LogBlockReason;
  /** 时间跨度上限的说明（rangeTooLarge 时） */
  rangeLimit?: string;
}> = ({ reason, rangeLimit }) => {
  const { styles } = useStyles();
  const t = useT();
  const access = useAccess() as Record<string, unknown>;
  const links =
    reason === 'noDatasource' ? (
      <Space>
        {access.canTelemetryDatasource === true && (
          <Button
            type="primary"
            onClick={() => history.push('/telemetry/datasource')}
          >
            {t('pages.telemetry.log.block.toDatasource')}
          </Button>
        )}
        {access.canTelemetryScope === true && (
          <Button onClick={() => history.push('/telemetry/scope')}>
            {t('pages.telemetry.log.block.toScope')}
          </Button>
        )}
      </Space>
    ) : undefined;
  return (
    <div className={styles.wrap}>
      <Result
        status={reason === 'moduleUnavailable' ? 'warning' : 'info'}
        title={t(`pages.telemetry.log.block.${reason}.title`)}
        subTitle={t(`pages.telemetry.log.block.${reason}.hint`, {
          limit: rangeLimit ?? '',
        })}
        extra={links}
      />
    </div>
  );
};
