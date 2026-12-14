/**
 * 导出当前条件的结果：选格式（NDJSON / CSV）后开始，显示进度，可随时取消；取完在浏览器里生成文件并下载。
 * 导出进行中按 Esc、点遮罩不会关闭弹窗；点「取消导出」或右上角的关闭要先确认，免得误触丢掉进度。
 */
import { DownloadOutlined } from '@ant-design/icons';
import { Alert, App, Button, Modal, Progress, Radio, Space } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useState } from 'react';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import type { LogQueryBase } from '@/services/telemetry/typings';
import { formatNumber } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { useLogExport } from '../hooks/useLogExport';
import type { ExportFormat } from '../lib/exportFormat';

const useStyles = createStyles(({ token, css }) => ({
  hint: css`
    margin: ${token.marginSM}px 0;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  progress: css`
    margin-top: ${token.margin}px;
  `,
}));

export const ExportButton: React.FC<{
  /** 当前的检索条件；不能查时为 undefined */
  base: LogQueryBase | undefined;
  unmask: boolean;
  datasourceName: string;
  /** 这次导出的行数上限（设置里的导出上限与数据源的最多可取行数取小） */
  maxRows: number;
}> = ({ base, unmask, datasourceName, maxRows }) => {
  const { styles } = useStyles();
  const t = useT();
  const { modal } = App.useApp();
  const [open, setOpen] = useState(false);
  const [format, setFormat] = useState<ExportFormat>('ndjson');
  const { state, start, cancel, reset } = useLogExport();
  const running = state.phase === 'running';

  const close = () => {
    cancel();
    reset();
    setOpen(false);
  };
  // 进行中的导出要先确认再中止；没在进行时直接关
  const requestClose = () => {
    if (!running) {
      close();
      return;
    }
    modal.confirm({
      title: t('pages.telemetry.log.export.cancelConfirm.title'),
      content: t('pages.telemetry.log.export.cancelConfirm.description', {
        count: formatNumber(state.rows),
      }),
      okText: t('pages.telemetry.log.export.cancel'),
      okButtonProps: { danger: true },
      cancelText: t('pages.telemetry.log.export.cancelConfirm.keep'),
      onOk: close,
    });
  };

  return (
    <>
      <Button
        icon={<DownloadOutlined />}
        disabled={!base}
        onClick={() => setOpen(true)}
      >
        {t('pages.telemetry.log.export.button')}
      </Button>
      <Modal
        title={t('pages.telemetry.log.export.title')}
        width={480}
        open={open}
        destroyOnHidden
        keyboard={!running}
        mask={{ closable: !running }}
        onCancel={requestClose}
        footer={
          <Space>
            <Button onClick={requestClose}>
              {running
                ? t('pages.telemetry.log.export.cancel')
                : t('common.action.cancel')}
            </Button>
            {state.phase !== 'done' && (
              <Button
                type="primary"
                loading={running}
                disabled={!base}
                onClick={() =>
                  base &&
                  void start({ base, unmask, format, maxRows, datasourceName })
                }
              >
                {t(
                  state.phase === 'failed' || state.phase === 'cancelled'
                    ? 'pages.telemetry.log.export.restart'
                    : 'pages.telemetry.log.export.start',
                )}
              </Button>
            )}
          </Space>
        }
      >
        <Radio.Group
          value={format}
          disabled={running}
          options={[
            { value: 'ndjson', label: t('pages.telemetry.log.export.ndjson') },
            { value: 'csv', label: t('pages.telemetry.log.export.csv') },
          ]}
          onChange={(event) => setFormat(event.target.value)}
        />
        <div className={styles.hint}>
          {t('pages.telemetry.log.export.hint', {
            max: formatNumber(maxRows),
          })}
          {unmask && ` ${t('pages.telemetry.log.export.unmask')}`}
        </div>
        {state.phase !== 'idle' && (
          <div className={styles.progress}>
            <Progress
              percent={
                state.phase === 'done'
                  ? 100
                  : Math.min(
                      99,
                      Math.round((state.rows / Math.max(1, state.max)) * 100),
                    )
              }
              status={
                state.phase === 'failed'
                  ? 'exception'
                  : state.phase === 'done'
                    ? 'success'
                    : running
                      ? 'active'
                      : 'normal'
              }
              format={() => formatNumber(state.rows)}
            />
            {running && state.retry && (
              <div className={styles.hint}>
                {t('pages.telemetry.log.export.retrying', {
                  n: state.retry.page,
                  attempt: state.retry.attempt,
                  max: state.retry.max,
                })}
              </div>
            )}
            {state.phase === 'done' && (
              <Alert
                type={state.capped ? 'warning' : 'success'}
                showIcon
                title={t(
                  state.capped
                    ? 'pages.telemetry.log.export.capped'
                    : 'pages.telemetry.log.export.done',
                  { count: formatNumber(state.rows) },
                )}
              />
            )}
            {state.phase === 'cancelled' && (
              <Alert
                type="info"
                showIcon
                title={t('pages.telemetry.log.export.cancelled')}
              />
            )}
            {state.phase === 'failed' && (
              <Alert
                type="error"
                showIcon
                title={t('pages.telemetry.log.export.failed')}
                description={getTelemetryErrorMessage(state.error)}
              />
            )}
          </div>
        )}
      </Modal>
    </>
  );
};
