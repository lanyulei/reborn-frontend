/**
 * 查询栏：数据源、时间范围、查询模式（过滤构造器 / 原生查询）、查询按钮，以及右侧的工具
 * （实时追踪、显示原文、保存的查询、复制链接、导出）。输入只改草稿；换数据源 / 时间范围、点查询、回车才提交。
 */
import {
  LinkOutlined,
  PlayCircleOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { Alert, Button, Input, Segmented, Select, Space, Switch } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import type { TelemetryDatasourceOptionsState } from '@/features/telemetry/hooks';
import type { LogQueryBase, TelemetryKind } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import type { LogQueryController } from '../hooks/useLogQueryState';
import type { FieldItem } from '../lib/fields';
import { FILTER_LIMITS } from '../lib/filters';
import type { LogQueryMode } from '../lib/queryState';
import type { ResolvedLogQuery } from '../lib/request';
import { splitHours } from '../lib/timeRange';
import { useLogPageStyles } from '../style';
import { FilterBuilder } from './FilterBuilder';
import { TimeRangePicker } from './TimeRangePicker';

const useStyles = createStyles(({ token, css }) => ({
  bar: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
  `,
  top: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXS}px ${token.marginSM}px;
    align-items: center;
    justify-content: space-between;
  `,
  datasource: css`
    width: 260px;
  `,
  toggle: css`
    display: inline-flex;
    gap: ${token.marginXS}px;
    align-items: center;
    color: ${token.colorTextSecondary};
    cursor: pointer;
  `,
}));

/** 原生查询的语法示例（查询语言本身的文本，不翻译） */
const NATIVE_EXAMPLE: Partial<Record<TelemetryKind, string>> = {
  elasticsearch: 'level:error AND message:"connection timeout"',
  loki: '{namespace="prod", app="api"} |= "timeout"',
  clickhouse: "SeverityText = 'ERROR' AND Body LIKE '%timeout%'",
};

/** 原生查询的一行语法提示：这类数据源用什么语法 + 一个例子 */
export const NativeSyntaxHint: React.FC<{ kind?: TelemetryKind }> = ({
  kind,
}) => {
  const { styles } = useLogPageStyles();
  const t = useT();
  const example = kind ? NATIVE_EXAMPLE[kind] : undefined;
  if (!kind || !example) return null;
  return (
    <span className={styles.hint}>
      {t(`pages.telemetry.log.native.hint.${kind}`)}{' '}
      <code className={styles.code}>{example}</code>
    </span>
  );
};

export interface QueryBarProps {
  controller: Pick<LogQueryController, 'draft' | 'setDraft' | 'commit'>;
  resolved: ResolvedLogQuery;
  datasources: TelemetryDatasourceOptionsState;
  defaultRangeMinutes?: number;
  fieldItems: readonly FieldItem[];
  /** 取值补全的统计范围；数据源不支持统计取值时为 undefined */
  suggestBase: LogQueryBase | undefined;
  /** 检索请求在途 */
  loading: boolean;
  onCancel: () => void;
  /** 实时追踪：数据源不支持时为 undefined */
  tail?: { on: boolean; onChange: (on: boolean) => void };
  /** 显示原文：没有权限时为 undefined */
  unmask?: { on: boolean; onChange: (on: boolean) => void };
  onShare: () => void;
  /** 保存的查询、导出等按钮 */
  extra?: React.ReactNode;
}

export const QueryBar: React.FC<QueryBarProps> = ({
  controller,
  resolved,
  datasources,
  defaultRangeMinutes,
  fieldItems,
  suggestBase,
  loading,
  onCancel,
  tail,
  unmask,
  onShare,
  extra,
}) => {
  const { styles } = useStyles();
  const { styles: pageStyles } = useLogPageStyles();
  const t = useT();
  const { draft, setDraft, commit } = controller;
  const { datasource, nativeAvailable } = resolved;
  // 草稿里选的模式；这个数据源或这个用户用不了原生查询时退回过滤构造器
  const mode: LogQueryMode =
    draft.mode === 'native' && nativeAvailable ? 'native' : 'builder';
  const submit = () => commit();
  const maxRangeHours = datasource?.limits?.maxRangeHours;
  const limit = maxRangeHours ? splitHours(maxRangeHours) : undefined;

  return (
    <div className={styles.bar}>
      <div className={styles.top}>
        <Space wrap>
          <Select<string>
            className={styles.datasource}
            showSearch={{ optionFilterProp: 'label' }}
            loading={!datasources.loaded}
            status={resolved.datasourceMissing ? 'error' : undefined}
            value={datasource?.id}
            options={datasources.options}
            placeholder={t('pages.telemetry.log.datasource.placeholder')}
            onChange={(datasourceId) => commit({ datasourceId })}
          />
          <TimeRangePicker
            value={resolved.range}
            defaultMinutes={defaultRangeMinutes}
            maxRangeHours={maxRangeHours}
            invalid={resolved.rangeTooLarge}
            onChange={(range) => commit({ range })}
          />
          {nativeAvailable && (
            <Segmented<LogQueryMode>
              value={mode}
              options={[
                {
                  value: 'builder',
                  label: t('pages.telemetry.log.mode.builder'),
                },
                {
                  value: 'native',
                  label: t('pages.telemetry.log.mode.native'),
                },
              ]}
              onChange={(next) => setDraft({ mode: next })}
            />
          )}
          <Button
            type="primary"
            icon={<PlayCircleOutlined />}
            disabled={!datasource}
            onClick={submit}
          >
            {t('pages.telemetry.log.run')}
          </Button>
          {loading && (
            <Button icon={<StopOutlined />} onClick={onCancel}>
              {t('common.action.cancel')}
            </Button>
          )}
        </Space>
        <Space wrap>
          {tail && (
            // biome-ignore lint/a11y/noLabelWithoutControl: 开关就在标签里
            <label className={styles.toggle}>
              <Switch size="small" checked={tail.on} onChange={tail.onChange} />
              {t('pages.telemetry.log.tail.switch')}
            </label>
          )}
          {unmask && (
            // biome-ignore lint/a11y/noLabelWithoutControl: 开关就在标签里
            <label className={styles.toggle}>
              <Switch
                size="small"
                checked={unmask.on}
                onChange={unmask.onChange}
              />
              {t('pages.telemetry.log.unmask.switch')}
            </label>
          )}
          {extra}
          <Button
            icon={<LinkOutlined />}
            disabled={!datasource}
            onClick={onShare}
          >
            {t('pages.telemetry.log.share')}
          </Button>
        </Space>
      </div>

      {mode === 'native' ? (
        <div>
          <Input.TextArea
            autoSize={{ minRows: 1, maxRows: 6 }}
            value={draft.native}
            maxLength={FILTER_LIMITS.nativeBytes}
            placeholder={t('pages.telemetry.log.native.placeholder')}
            onChange={(event) => setDraft({ native: event.target.value })}
            onPressEnter={(event) => {
              // 回车提交，Shift + 回车换行
              if (event.shiftKey) return;
              event.preventDefault();
              submit();
            }}
          />
          <NativeSyntaxHint kind={datasource?.kind} />
        </div>
      ) : (
        <FilterBuilder
          filters={draft.filters}
          keyword={draft.keyword}
          fieldItems={fieldItems}
          suggestBase={suggestBase}
          disabled={!datasource}
          onFiltersChange={(filters) => setDraft({ filters })}
          onKeywordChange={(keyword) => setDraft({ keyword })}
          onSubmit={submit}
        />
      )}

      {resolved.rangeTooLarge && limit && (
        <div className={pageStyles.problem}>
          {t(`pages.telemetry.log.range.tooLarge.${limit.unit}`, {
            count: limit.value,
          })}
        </div>
      )}
      {unmask?.on && (
        <Alert
          type="warning"
          showIcon
          title={t('pages.telemetry.log.unmask.active')}
        />
      )}
    </div>
  );
};
