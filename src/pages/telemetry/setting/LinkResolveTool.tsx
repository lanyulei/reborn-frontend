/**
 * 关联规则的「试算」：输入上下文键值，按当前规则解析会落到哪个数据源、换算出哪些过滤条件
 * （调 link:resolve，与其它模块跳转时走的是同一个接口）。结果按当前登录用户的数据范围计算。
 */
import { Alert, Button, Card, Descriptions, Input, Segmented, Tag } from 'antd';
import type React from 'react';
import { useState } from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import {
  CTX_KEY_REGEX,
  KIND_META,
  QUERY_SIGNAL_ORDER,
  SIGNAL_META,
  TELEMETRY_LIMITS,
  TRACE_ID_REGEX,
} from '@/features/telemetry/meta';
import { resolveTelemetryLink } from '@/services/telemetry/link';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import type {
  ResolveTelemetryLinkResult,
  TelemetryQuerySignal,
} from '@/services/telemetry/typings';
import { useEnumText, useOptions, useT } from '@/utils/i18n';
import { useTelemetryStyles } from '../style';

const INITIAL_CONTEXT: KeyValue[] = [
  { key: 'cluster', value: '' },
  { key: 'namespace', value: '' },
];

export const LinkResolveTool: React.FC<{
  /** 数据源 ID → 名称（结果里只有 ID） */
  datasourceNames: Map<string, string>;
}> = ({ datasourceNames }) => {
  const t = useT();
  const { styles } = useTelemetryStyles();
  const signalOptions = useOptions(SIGNAL_META, QUERY_SIGNAL_ORDER);
  const kindText = useEnumText(KIND_META);
  const [signal, setSignal] = useState<TelemetryQuerySignal>(1);
  const [context, setContext] = useState<KeyValue[]>(INITIAL_CONTEXT);
  const [traceId, setTraceId] = useState('');
  const [running, setRunning] = useState(false);
  const [problem, setProblem] = useState<string>();
  const [result, setResult] = useState<ResolveTelemetryLinkResult>();

  const run = async () => {
    // 值留空的行不参与（等同于上下文里没有这个键）
    const rows = context.filter((row) => row.value.trim() !== '');
    if (
      !validateKeyValues(rows, {
        keyPattern: CTX_KEY_REGEX,
        keyMax: 32,
        valueMax: TELEMETRY_LIMITS.scopeValueLen,
      })
    ) {
      setProblem(t('pages.telemetry.link.resolve.contextRule'));
      return;
    }
    if (traceId && !TRACE_ID_REGEX.test(traceId)) {
      setProblem(t('pages.telemetry.link.resolve.traceIdRule'));
      return;
    }
    setProblem(undefined);
    setRunning(true);
    try {
      const now = Date.now();
      setResult(
        await resolveTelemetryLink(
          {
            signal,
            context: kvToRecord(rows),
            // 外链模板的 {from} {to}：按最近 15 分钟试算
            fromMs: now - 15 * 60_000,
            toMs: now,
            ...(signal === 2 && traceId ? { traceId } : {}),
          },
          { silent: true },
        ),
      );
    } catch (error) {
      setResult(undefined);
      setProblem(getTelemetryErrorMessage(error));
    } finally {
      setRunning(false);
    }
  };

  return (
    <Card
      variant="outlined"
      title={t('pages.telemetry.link.resolve.title')}
      style={{ marginTop: 16 }}
    >
      <div className={styles.hint} style={{ marginBottom: 12 }}>
        {t('pages.telemetry.link.resolve.hint')}
      </div>
      <div className={styles.toolbar}>
        <Segmented<TelemetryQuerySignal>
          value={signal}
          options={signalOptions}
          onChange={(value) => {
            setSignal(value);
            setResult(undefined);
          }}
        />
        {signal === 2 && (
          <Input
            style={{ width: 320 }}
            value={traceId}
            maxLength={64}
            placeholder={t('pages.telemetry.link.resolve.traceId')}
            onChange={(e) => setTraceId(e.target.value.trim())}
          />
        )}
      </div>
      <KeyValueEditor
        value={context}
        onChange={setContext}
        max={TELEMETRY_LIMITS.linkContextMax}
        keyPlaceholder={t('pages.telemetry.link.resolve.key')}
        valuePlaceholder={t('pages.telemetry.link.resolve.value')}
        addText={t('pages.telemetry.link.resolve.add')}
      />
      <Button
        type="primary"
        loading={running}
        style={{ marginTop: 12 }}
        onClick={() => void run()}
      >
        {t('pages.telemetry.link.resolve.run')}
      </Button>
      {problem && (
        <Alert
          type="error"
          showIcon
          style={{ marginTop: 12 }}
          title={problem}
        />
      )}
      {result && !result.matched && (
        <Alert
          type="warning"
          showIcon
          style={{ marginTop: 12 }}
          title={t('pages.telemetry.link.resolve.unmatched')}
          description={t('pages.telemetry.link.resolve.unmatched.hint')}
        />
      )}
      {result?.matched && (
        <Descriptions
          size="small"
          column={1}
          style={{ marginTop: 12 }}
          items={[
            {
              key: 'datasource',
              label: t('pages.telemetry.link.column.datasource'),
              children: (
                <>
                  {(result.datasourceId &&
                    datasourceNames.get(result.datasourceId)) ||
                    result.datasourceId}
                  {result.kind && (
                    <Tag style={{ marginInlineStart: 8 }}>
                      {kindText(result.kind)}
                    </Tag>
                  )}
                </>
              ),
            },
            result.kind === 'link'
              ? {
                  key: 'url',
                  label: t('pages.telemetry.link.resolve.externalUrl'),
                  children: (
                    <span className={styles.code}>
                      {result.externalUrl || t('common.empty')}
                    </span>
                  ),
                }
              : {
                  key: 'filters',
                  label: t('pages.telemetry.link.resolve.filters'),
                  children: result.filters?.length
                    ? result.filters.map((filter) => (
                        <Tag key={filter.field}>
                          {filter.field} = {(filter.values ?? []).join(', ')}
                        </Tag>
                      ))
                    : t('pages.telemetry.link.resolve.noFilters'),
                },
          ]}
        />
      )}
    </Card>
  );
};
