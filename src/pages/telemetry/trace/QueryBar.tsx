/**
 * 查询栏：数据源、时间范围、服务 / 操作、耗时范围、状态、标签、条数上限，以及「按 TraceID 打开」。
 * 这里改的是草稿，点「查询」才写进地址栏并发起检索；地址栏变了（前进后退、粘贴地址）草稿随之重置。
 */
import { SearchOutlined } from '@ant-design/icons';
import {
  App,
  Button,
  Card,
  Input,
  InputNumber,
  Segmented,
  Select,
  Space,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import type { TelemetryDatasourceOptionsState } from '@/features/telemetry/hooks';
import { TRACE_ID_REGEX } from '@/features/telemetry/meta';
import { useT } from '@/utils/i18n';
import {
  maxRangeMinutes,
  requiresService,
  useTraceOperations,
  useTraceServices,
} from './hooks';
import { DURATION_UNITS, type DurationUnit, durationToMs } from './lib/nano';
import {
  type DurationInput,
  encodeTraceQuery,
  formatTag,
  LIMIT_OPTIONS,
  MAX_TAGS,
  parseTags,
  type TraceQueryState,
} from './lib/urlState';
import { useTraceStyles } from './style';
import { TimeRange } from './TimeRange';

const UNIT_LABEL: Record<DurationUnit, string> = { us: 'µs', ms: 'ms', s: 's' };

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => {
  const { styles } = useTraceStyles();
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      {children}
    </div>
  );
};

/** 耗时条件：数值 + 单位 */
const DurationField: React.FC<{
  value?: DurationInput;
  placeholder: string;
  onChange: (next?: DurationInput) => void;
}> = ({ value, placeholder, onChange }) => {
  const unit = value?.unit ?? 'ms';
  return (
    <Space.Compact>
      <InputNumber
        style={{ width: 96 }}
        min={0}
        controls={false}
        placeholder={placeholder}
        value={value?.value || null}
        onChange={(next) =>
          onChange(
            typeof next === 'number' && next > 0
              ? { value: next, unit }
              : undefined,
          )
        }
      />
      <Select<DurationUnit>
        style={{ width: 68 }}
        value={unit}
        options={DURATION_UNITS.map((item) => ({
          value: item,
          label: UNIT_LABEL[item],
        }))}
        // 没填数值时单位不单独进地址：选了单位先记在草稿里，等填上数值
        onChange={(next) => onChange({ value: value?.value ?? 0, unit: next })}
      />
    </Space.Compact>
  );
};

/** 下拉选项：列表里没有当前值时补上（地址里带来的、或超出 500 个上限没列出的） */
const withCurrent = (names: readonly string[], current?: string) =>
  (current && !names.includes(current) ? [current, ...names] : names).map(
    (name) => ({ value: name, label: name }),
  );

export const QueryBar: React.FC<{
  /** 地址栏里生效的条件 */
  value: TraceQueryState;
  datasources: TelemetryDatasourceOptionsState;
  defaultRangeMinutes: number;
  /** 页面在显示检索视图（详情打开时不取服务列表） */
  active: boolean;
  searching: boolean;
  onSubmit: (next: TraceQueryState) => void;
  onOpenTrace: (traceId: string) => void;
}> = ({
  value,
  datasources,
  defaultRangeMinutes,
  active,
  searching,
  onSubmit,
  onOpenTrace,
}) => {
  const t = useT();
  const { styles } = useTraceStyles();
  const { message } = App.useApp();

  const valueKey = encodeTraceQuery(value).toString();
  const [seenKey, setSeenKey] = useState(valueKey);
  const [draft, setDraft] = useState(value);
  if (seenKey !== valueKey) {
    setSeenKey(valueKey);
    setDraft(value);
  }
  const [traceIdInput, setTraceIdInput] = useState('');
  const patch = (next: Partial<TraceQueryState>) =>
    setDraft((prev) => ({ ...prev, ...next }));

  const datasource = draft.datasourceId
    ? datasources.byId.get(draft.datasourceId)
    : undefined;
  const capabilities = datasource?.capabilities;
  const needService = requiresService(datasource);
  const { services, loading: servicesLoading } = useTraceServices(
    active ? datasource : undefined,
    draft.range,
    defaultRangeMinutes,
  );
  const { operations, loading: operationsLoading } = useTraceOperations(
    active ? datasource : undefined,
    draft.service,
  );

  const submit = () => {
    const min = draft.minDuration?.value ? draft.minDuration : undefined;
    const max = draft.maxDuration?.value ? draft.maxDuration : undefined;
    const minMs = durationToMs(min?.value, min?.unit ?? 'ms', 'floor');
    const maxMs = durationToMs(max?.value, max?.unit ?? 'ms', 'ceil');
    if (minMs !== undefined && maxMs !== undefined && maxMs < minMs) {
      message.warning(t('pages.telemetry.trace.query.durationOrder'));
      return;
    }
    onSubmit({
      ...draft,
      minDuration: min,
      maxDuration: max,
      service: draft.service?.trim() || undefined,
      operation: draft.operation?.trim() || undefined,
      traceId: undefined,
    });
  };

  const traceIdText = traceIdInput.trim();
  const traceIdInvalid =
    traceIdText !== '' && !TRACE_ID_REGEX.test(traceIdText);
  const openTrace = () => {
    if (traceIdText && !traceIdInvalid) onOpenTrace(traceIdText);
  };

  return (
    <Card variant="outlined">
      <div className={styles.queryBar}>
        <Field label={t('pages.telemetry.trace.query.datasource')}>
          <Select
            style={{ width: 240 }}
            showSearch={{ optionFilterProp: 'label' }}
            loading={!datasources.loaded}
            value={draft.datasourceId}
            placeholder={t(
              'pages.telemetry.trace.query.datasource.placeholder',
            )}
            options={datasources.options.map((option) => ({
              value: option.value,
              label: `${option.label} · ${option.kindText}`,
            }))}
            onChange={(next: string) =>
              // 服务与操作是数据源里的名字，换数据源后不再适用
              patch({
                datasourceId: next,
                service: undefined,
                operation: undefined,
              })
            }
          />
        </Field>
        <Field label={t('pages.telemetry.trace.query.range')}>
          <TimeRange
            value={draft.range}
            defaultMinutes={defaultRangeMinutes}
            maxMinutes={maxRangeMinutes(datasource)}
            onChange={(range) => patch({ range })}
          />
        </Field>
        <Field
          label={t(
            needService
              ? 'pages.telemetry.trace.query.service.required'
              : 'pages.telemetry.trace.query.service',
          )}
        >
          {capabilities && capabilities.services !== true ? (
            <Input
              style={{ width: 200 }}
              allowClear
              maxLength={255}
              value={draft.service ?? ''}
              placeholder={t('pages.telemetry.trace.query.service.input')}
              onChange={(event) =>
                patch({
                  service: event.target.value || undefined,
                  operation: undefined,
                })
              }
            />
          ) : (
            <Select
              style={{ width: 200 }}
              allowClear
              showSearch
              loading={servicesLoading}
              disabled={!datasource}
              status={needService && !draft.service ? 'warning' : undefined}
              value={draft.service}
              placeholder={t(
                needService
                  ? 'pages.telemetry.trace.query.service.pick'
                  : 'pages.telemetry.trace.query.any',
              )}
              options={withCurrent(services, draft.service)}
              onChange={(next?: string) =>
                patch({ service: next, operation: undefined })
              }
            />
          )}
        </Field>
        <Field label={t('pages.telemetry.trace.query.operation')}>
          {capabilities && capabilities.operations !== true ? (
            <Input
              style={{ width: 220 }}
              allowClear
              maxLength={1024}
              value={draft.operation ?? ''}
              placeholder={t('pages.telemetry.trace.query.any')}
              onChange={(event) =>
                patch({ operation: event.target.value || undefined })
              }
            />
          ) : (
            <Select
              style={{ width: 220 }}
              allowClear
              showSearch
              loading={operationsLoading}
              disabled={!draft.service}
              value={draft.operation}
              placeholder={t(
                draft.service
                  ? 'pages.telemetry.trace.query.any'
                  : 'pages.telemetry.trace.query.operation.needService',
              )}
              options={withCurrent(operations, draft.operation)}
              onChange={(next?: string) => patch({ operation: next })}
            />
          )}
        </Field>
        <Field label={t('pages.telemetry.trace.query.duration')}>
          <Space size={4}>
            <DurationField
              value={draft.minDuration}
              placeholder={t('pages.telemetry.trace.query.duration.min')}
              onChange={(minDuration) => patch({ minDuration })}
            />
            <span className={styles.hint}>–</span>
            <DurationField
              value={draft.maxDuration}
              placeholder={t('pages.telemetry.trace.query.duration.max')}
              onChange={(maxDuration) => patch({ maxDuration })}
            />
          </Space>
        </Field>
        <Field label={t('pages.telemetry.trace.query.status')}>
          <Segmented<'all' | 'error'>
            value={draft.errorsOnly ? 'error' : 'all'}
            options={[
              {
                value: 'all',
                label: t('pages.telemetry.trace.query.status.all'),
              },
              {
                value: 'error',
                label: t('pages.telemetry.trace.query.status.error'),
              },
            ]}
            onChange={(next) => patch({ errorsOnly: next === 'error' })}
          />
        </Field>
        <Field label={t('pages.telemetry.trace.query.tags')}>
          <Select
            mode="tags"
            style={{ width: 320 }}
            open={false}
            suffix={null}
            maxCount={MAX_TAGS}
            disabled={capabilities ? capabilities.tags !== true : false}
            value={draft.tags.map(formatTag)}
            placeholder={t('pages.telemetry.trace.query.tags.placeholder')}
            onChange={(tokens: string[]) => {
              const tags = parseTags(tokens);
              // 同键覆盖不算丢弃：只在出现不合法的写法时提示
              if (tokens.some((token) => parseTags([token]).length === 0))
                message.warning(t('pages.telemetry.trace.query.tags.invalid'));
              patch({ tags });
            }}
          />
        </Field>
        <Field label={t('pages.telemetry.trace.query.limit')}>
          <Select<number>
            style={{ width: 88 }}
            value={draft.limit}
            options={[...new Set([...LIMIT_OPTIONS, draft.limit])]
              .sort((a, b) => a - b)
              .map((item) => ({ value: item, label: String(item) }))}
            onChange={(limit) => patch({ limit })}
          />
        </Field>
        <Space>
          <Button
            type="primary"
            icon={<SearchOutlined />}
            loading={searching}
            disabled={!datasource}
            onClick={submit}
          >
            {t('pages.telemetry.trace.query.search')}
          </Button>
          <Button
            onClick={() =>
              onSubmit({
                datasourceId: draft.datasourceId,
                range: { kind: 'preset' },
                errorsOnly: false,
                tags: [],
                limit: LIMIT_OPTIONS[0],
              })
            }
          >
            {t('pages.telemetry.trace.query.reset')}
          </Button>
        </Space>
      </div>
      <div className={styles.openById}>
        <span className={styles.fieldLabel}>
          {t('pages.telemetry.trace.query.openById')}
        </span>
        <Space.Compact>
          <Input
            style={{ width: 340 }}
            allowClear
            maxLength={64}
            status={traceIdInvalid ? 'error' : undefined}
            value={traceIdInput}
            placeholder={t('pages.telemetry.trace.query.openById.placeholder')}
            onChange={(event) => setTraceIdInput(event.target.value)}
            onPressEnter={openTrace}
          />
          <Button disabled={!traceIdText || traceIdInvalid} onClick={openTrace}>
            {t('pages.telemetry.trace.query.openById.open')}
          </Button>
        </Space.Compact>
        {traceIdInvalid && (
          <span className={styles.hint}>
            {t('pages.telemetry.trace.query.openById.invalid')}
          </span>
        )}
      </div>
    </Card>
  );
};
