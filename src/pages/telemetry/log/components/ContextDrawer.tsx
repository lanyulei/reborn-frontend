/**
 * 「查看上下文」抽屉：同一来源里目标行前后的日志，按时间正序，目标行高亮；可继续向前 / 向后加载。
 * 行数有限（每次至多 50 行），直接渲染，不做窗口化。
 */
import { Alert, Button, Drawer, Empty, Spin } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import type { LogRow } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { CONTEXT_STEP, useLogContext } from '../hooks/useLogContext';
import { formatTsNs, levelTone } from '../lib/rows';
import { toneBarClass, toneTextClass } from './LogRowItem';
import { LogErrorState } from './ResultState';
import { useRowStyles } from './rowStyle';

const useStyles = createStyles(({ token, css }) => ({
  body: css`
    display: flex;
    flex-direction: column;
    height: 100%;
  `,
  list: css`
    flex: 1;
    min-height: 0;
    overflow: auto;
    overflow-anchor: none;
    border: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
  `,
  more: css`
    display: flex;
    justify-content: center;
    padding: ${token.paddingXS}px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  notice: css`
    margin-bottom: ${token.marginSM}px;
  `,
}));

const ContextBody: React.FC<{
  datasourceId: string;
  anchor: LogRow;
  unmask: boolean;
}> = ({ datasourceId, anchor, unmask }) => {
  const { styles } = useStyles();
  const { styles: rowStyles, cx } = useRowStyles();
  const t = useT();
  const context = useLogContext(datasourceId, anchor, unmask);
  const { rows } = context;

  const listRef = useRef<HTMLDivElement | null>(null);
  const anchorRef = useRef<HTMLDivElement | null>(null);

  // 首次加载完：把目标行滚到中间
  const loaded = rows.length > 0;
  useEffect(() => {
    if (loaded) anchorRef.current?.scrollIntoView({ block: 'center' });
  }, [loaded]);

  // 向前加载后：前面插入了行，保持原来看到的内容不动
  const before = useRef({ firstId: '', height: 0 });
  const firstId = rows[0]?.id ?? '';
  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const prev = before.current;
    if (prev.firstId && firstId && prev.firstId !== firstId) {
      el.scrollTop += el.scrollHeight - prev.height;
    }
    before.current = { firstId, height: el.scrollHeight };
  });

  if (context.error !== undefined)
    return <LogErrorState error={context.error} />;
  if (context.loading)
    return (
      <div className={styles.more}>
        <Spin />
      </div>
    );
  if (rows.length === 0)
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={t('pages.telemetry.log.context.empty')}
      />
    );

  return (
    <div className={styles.body}>
      {context.moreError !== undefined && (
        <Alert
          className={styles.notice}
          type="error"
          showIcon
          title={getTelemetryErrorMessage(context.moreError)}
        />
      )}
      {context.dropped > 0 && (
        <Alert
          className={styles.notice}
          type="warning"
          showIcon
          title={t('pages.telemetry.log.result.dropped', {
            count: context.dropped,
          })}
          description={t('pages.telemetry.log.result.dropped.hint')}
        />
      )}
      <div ref={listRef} className={styles.list}>
        <div className={styles.more}>
          {context.hasPrevious ? (
            <Button
              size="small"
              loading={context.loadingPrevious}
              onClick={context.loadPrevious}
            >
              {t('pages.telemetry.log.context.earlier', {
                count: CONTEXT_STEP,
              })}
            </Button>
          ) : (
            t('pages.telemetry.log.context.noEarlier')
          )}
        </div>
        {rows.map((row) => {
          const tone = levelTone(row.level);
          const isAnchor = row.id === anchor.id;
          return (
            <div
              key={row.id}
              ref={isAnchor ? anchorRef : undefined}
              className={cx(rowStyles.row, isAnchor && rowStyles.rowAnchor)}
            >
              <div
                className={cx(
                  rowStyles.line,
                  rowStyles.lineRaw,
                  rowStyles.lineStatic,
                )}
              >
                <span
                  className={cx(rowStyles.bar, toneBarClass(rowStyles, tone))}
                />
                <span className={rowStyles.time}>{formatTsNs(row.tsNs)}</span>
                <span
                  className={cx(
                    rowStyles.level,
                    toneTextClass(rowStyles, tone),
                  )}
                >
                  {row.level || '-'}
                </span>
                <span className={rowStyles.messageRaw}>{row.message}</span>
              </div>
            </div>
          );
        })}
        <div className={styles.more}>
          {context.hasNext ? (
            <Button
              size="small"
              loading={context.loadingNext}
              onClick={context.loadNext}
            >
              {t('pages.telemetry.log.context.later', { count: CONTEXT_STEP })}
            </Button>
          ) : (
            t('pages.telemetry.log.context.noLater')
          )}
        </div>
      </div>
    </div>
  );
};

export const ContextDrawer: React.FC<{
  datasourceId?: string;
  /** 目标行；undefined = 关闭 */
  anchor?: LogRow;
  unmask: boolean;
  onClose: () => void;
}> = ({ datasourceId, anchor, unmask, onClose }) => {
  const t = useT();
  return (
    <Drawer
      title={t('pages.telemetry.log.context.title')}
      size={960}
      open={!!anchor}
      destroyOnHidden
      onClose={onClose}
    >
      {anchor && datasourceId && (
        <ContextBody
          key={anchor.id}
          datasourceId={datasourceId}
          anchor={anchor}
          unmask={unmask}
        />
      )}
    </Drawer>
  );
};
