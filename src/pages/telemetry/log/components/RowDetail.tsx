/**
 * 展开一行后的详情：完整正文（很长时先折叠）与全部字段。字段值上有「加入过滤」「排除」「复制」；
 * 标准字段 trace_id 的值可点击跳到链路检索；整行可「查看上下文」「复制」。
 */
import {
  CopyOutlined,
  MinusCircleOutlined,
  PlusCircleOutlined,
  ProfileOutlined,
} from '@ant-design/icons';
import { Link } from '@umijs/max';
import { App, Button } from 'antd';
import type React from 'react';
import { memo, useMemo, useState } from 'react';
import { traceLinkPath } from '@/features/telemetry/link';
import type { LogRow } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { rowFields, rowTraceId, tsNsToIso } from '../lib/rows';
import { Highlight } from './Highlight';
import { useRowStyles } from './rowStyle';

/** 正文超过多少字符先折叠 */
const FOLD_CHARS = 1500;

export interface RowDetailActions {
  /** 字段值能否加入过滤 / 排除（过滤构造器模式下才行） */
  filterable: boolean;
  /** 数据源是否支持查看上下文 */
  contextable: boolean;
  /** 当前用户能否进入链路检索（能才把链路 ID 渲染成链接） */
  traceLinked: boolean;
  /** 是否在详情里显示正文（原始文本视图里正文已经在行上完整显示） */
  showMessage?: boolean;
  onFilter: (
    field: string,
    value: string,
    action: 'include' | 'exclude',
  ) => void;
  onContext: (row: LogRow) => void;
}

export const RowDetail: React.FC<
  RowDetailActions & { row: LogRow; keyword?: string }
> = memo(
  ({
    row,
    keyword,
    filterable,
    contextable,
    traceLinked,
    showMessage = true,
    onFilter,
    onContext,
  }) => {
    const { styles } = useRowStyles();
    const { message: toast } = App.useApp();
    const t = useT();
    const [unfolded, setUnfolded] = useState(false);
    const fields = useMemo(() => rowFields(row), [row]);
    const traceId = rowTraceId(row);
    const message = row.message ?? '';
    const folded = message.length > FOLD_CHARS && !unfolded;

    const copy = (text: string) => {
      navigator.clipboard.writeText(text).then(
        () => toast.success(t('common.action.copied')),
        () => toast.error(t('pages.telemetry.log.copyFailed')),
      );
    };
    const copyRow = () =>
      copy(
        JSON.stringify(
          {
            time: tsNsToIso(row.tsNs),
            level: row.level ?? '',
            message,
            std: row.std ?? {},
            fields: row.fields ?? {},
          },
          null,
          2,
        ),
      );

    return (
      <div className={styles.detail}>
        <div className={styles.detailActions}>
          {contextable && row.contextKey && (
            <Button
              size="small"
              icon={<ProfileOutlined />}
              onClick={() => onContext(row)}
            >
              {t('pages.telemetry.log.row.context')}
            </Button>
          )}
          <Button size="small" icon={<CopyOutlined />} onClick={copyRow}>
            {t('pages.telemetry.log.row.copy')}
          </Button>
          {traceId && traceLinked && (
            <Link className={styles.detailLink} to={traceLinkPath(traceId)}>
              {t('pages.telemetry.log.row.trace')}
            </Link>
          )}
        </div>
        {showMessage && message && (
          <>
            <pre className={styles.detailMessage}>
              <Highlight
                text={folded ? message.slice(0, FOLD_CHARS) : message}
                keyword={keyword}
                markClassName={styles.mark}
              />
              {folded && '…'}
            </pre>
            {message.length > FOLD_CHARS && (
              <div className={styles.fold}>
                <a onClick={() => setUnfolded((value) => !value)}>
                  {unfolded
                    ? t('pages.telemetry.log.row.fold')
                    : t('pages.telemetry.log.row.unfold', {
                        count: message.length,
                      })}
                </a>
              </div>
            )}
          </>
        )}
        {fields.map((field) => (
          <div
            key={`${field.std ? 's' : 'f'}:${field.key}`}
            className={styles.field}
          >
            <span className={styles.fieldKey} title={field.key}>
              {field.key}
              {field.std && (
                <span className={styles.fieldStd}>
                  {t('pages.telemetry.log.field.std')}
                </span>
              )}
            </span>
            <span className={styles.fieldValue}>
              {field.std &&
              field.key === 'trace_id' &&
              traceId &&
              traceLinked ? (
                <Link to={traceLinkPath(traceId)}>{field.value}</Link>
              ) : (
                field.value
              )}
            </span>
            <span className={`${styles.fieldActions} log-field-actions`}>
              {filterable && field.filterable && (
                <>
                  <Button
                    type="text"
                    size="small"
                    icon={<PlusCircleOutlined />}
                    title={t('pages.telemetry.log.field.include')}
                    aria-label={t('pages.telemetry.log.field.include')}
                    onClick={() => onFilter(field.key, field.value, 'include')}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<MinusCircleOutlined />}
                    title={t('pages.telemetry.log.field.exclude')}
                    aria-label={t('pages.telemetry.log.field.exclude')}
                    onClick={() => onFilter(field.key, field.value, 'exclude')}
                  />
                </>
              )}
              <Button
                type="text"
                size="small"
                icon={<CopyOutlined />}
                title={t('common.action.copy')}
                aria-label={t('common.action.copy')}
                onClick={() => copy(field.value)}
              />
            </span>
          </div>
        ))}
      </div>
    );
  },
);
