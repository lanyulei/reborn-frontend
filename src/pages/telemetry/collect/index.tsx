/**
 * 采集接入：选接入方式（OpenTelemetry Operator 自动注入 / eBPF）与参数，生成可以直接拿去用的清单
 * （只生成文本，不访问集群，也不会替你安装）；下方的接入状态列出各服务有无日志、有无链路。
 */
import {
  PageContainer,
  ProForm,
  ProFormCheckbox,
  ProFormDependency,
  ProFormDigit,
  ProFormText,
} from '@ant-design/pro-components';
import { Alert, Card, Col, Form, Radio, Space } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import {
  COLLECT_LANGUAGES,
  COLLECT_MODE_META,
  COLLECT_MODE_ORDER,
} from '@/features/telemetry/meta';
import { usePermissions } from '@/services/system/permissions';
import { renderCollectManifest } from '@/services/telemetry/collect';
import type {
  CollectMode,
  RenderCollectManifestParams,
  RenderCollectManifestResult,
} from '@/services/telemetry/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { useTelemetryStyles } from '../style';
import { Coverage } from './Coverage';
import { ManifestFiles } from './ManifestFiles';

const QUARTER = { span: 6 } as const;
const NAMESPACE_REGEX = /^[a-z0-9]([-a-z0-9]{0,61}[a-z0-9])?$/;
const CLUSTER_REGEX = /^[A-Za-z0-9]([-A-Za-z0-9_.]{0,61}[A-Za-z0-9])?$/;
const ENDPOINT_REGEX = /^[^\s]*$/;
const REMOTE_WRITE_REGEX = /^https?:\/\/[^\s]+$/;
const CPU_REGEX = /^([0-9]+m?|[0-9]+\.[0-9]+)$/;
const MEMORY_REGEX = /^[0-9]+(Ki|Mi|Gi|K|M|G)?$/;

/** 始终展示的注意事项（文案键）；后端随清单返回的提示并在后面 */
const STATIC_NOTES = ['restart_required', 'overhead', 'verify_non_prod'];
/** 有译文的提示键；后端返回了别的键时原样显示 */
const KNOWN_NOTES = new Set([
  ...STATIC_NOTES,
  'notify_developers',
  'operator_required',
  'cert_manager_required',
  'privileged',
  'kernel_version',
  'sampling',
  'logs_disabled',
]);

const INITIAL_VALUES: RenderCollectManifestParams = {
  mode: 'otel_operator',
  namespace: 'observability',
  samplingRatio: 0.1,
  languages: ['java'],
};

const CollectPage: React.FC = () => {
  const t = useT();
  const has = usePermissions();
  const rules = useFormRules();
  const { styles } = useTelemetryStyles();
  const [result, setResult] = useState<RenderCollectManifestResult>();
  const canRender = has('telemetry.collect.render');

  const notes = [
    ...STATIC_NOTES,
    ...(result?.notes ?? []).filter((note) => !STATIC_NOTES.includes(note)),
  ];
  const resource = (
    name: 'cpuRequest' | 'cpuLimit' | 'memoryRequest' | 'memoryLimit',
  ) => (
    <ProFormText
      name={['resources', name]}
      label={t(`pages.telemetry.collect.form.${name}`)}
      colProps={QUARTER}
      placeholder={t('pages.telemetry.collect.form.resources.default')}
      rules={[
        {
          pattern: name.startsWith('cpu') ? CPU_REGEX : MEMORY_REGEX,
          message: t(
            name.startsWith('cpu')
              ? 'pages.telemetry.collect.form.cpu.rule'
              : 'pages.telemetry.collect.form.memory.rule',
          ),
        },
      ]}
    />
  );

  return (
    <PageContainer title={false}>
      <Card
        variant="outlined"
        title={
          <Space size={8}>
            {t('pages.telemetry.collect.title')}
            <HintIcon title={t('pages.telemetry.collect.notes.title')}>
              <ul>
                {notes.map((note) => (
                  <li key={note}>
                    {KNOWN_NOTES.has(note)
                      ? t(`pages.telemetry.collect.note.${note}`)
                      : note}
                  </li>
                ))}
              </ul>
            </HintIcon>
          </Space>
        }
      >
        <ProForm<RenderCollectManifestParams>
          grid
          rowProps={{ gutter: 16 }}
          disabled={!canRender}
          initialValues={INITIAL_VALUES}
          submitter={
            canRender
              ? {
                  searchConfig: {
                    submitText: t('pages.telemetry.collect.render'),
                  },
                  resetButtonProps: { style: { display: 'none' } },
                }
              : false
          }
          onFinish={async (values) => {
            const isOperator = values.mode === 'otel_operator';
            const resources = Object.fromEntries(
              Object.entries(values.resources ?? {}).filter(([, v]) => v),
            );
            try {
              setResult(
                await renderCollectManifest({
                  mode: values.mode,
                  namespace: values.namespace,
                  tracesEndpoint: values.tracesEndpoint?.trim() ?? '',
                  logsEndpoint: values.logsEndpoint?.trim() ?? '',
                  metricsRemoteWrite: values.metricsRemoteWrite?.trim() ?? '',
                  samplingRatio: values.samplingRatio,
                  languages: isOperator ? (values.languages ?? []) : [],
                  ...(Object.keys(resources).length > 0 ? { resources } : {}),
                  clusterName: values.clusterName?.trim() ?? '',
                }),
              );
            } catch {
              // 已由请求层提示
            }
          }}
        >
          <ProFormDependency name={['mode']}>
            {({ mode }: { mode?: CollectMode }) => (
              <Col span={24}>
                {/* 原生 Form.Item：表单项底边距收小（Pro 字段不把 style 透传给 Form.Item），
                    让接入方式的说明紧跟选项，而不是隔着默认 24px 像独立一行 */}
                <Form.Item
                  name="mode"
                  label={t('pages.telemetry.collect.form.mode')}
                  style={{ marginBottom: 8 }}
                  rules={[rules.select(t('pages.telemetry.collect.form.mode'))]}
                >
                  <Radio.Group
                    options={COLLECT_MODE_ORDER.map((m) => ({
                      value: m,
                      label: t(COLLECT_MODE_META[m].textId),
                    }))}
                  />
                </Form.Item>
                <div className={styles.hint} style={{ marginBottom: 16 }}>
                  {t(
                    `pages.telemetry.collect.mode.${mode ?? 'otel_operator'}.desc`,
                  )}
                </div>
              </Col>
            )}
          </ProFormDependency>
          <ProFormText
            name="namespace"
            label={t('pages.telemetry.collect.form.namespace')}
            tooltip={t('pages.telemetry.collect.form.namespace.tooltip')}
            colProps={HALF}
            rules={[
              rules.required(t('pages.telemetry.collect.form.namespace')),
              {
                pattern: NAMESPACE_REGEX,
                message: t('pages.telemetry.collect.form.namespace.rule'),
              },
            ]}
          />
          <ProFormText
            name="clusterName"
            label={t('pages.telemetry.collect.form.clusterName')}
            tooltip={t('pages.telemetry.collect.form.clusterName.tooltip')}
            colProps={HALF}
            rules={[
              {
                pattern: CLUSTER_REGEX,
                message: t('pages.telemetry.collect.form.clusterName.rule'),
              },
            ]}
          />
          <ProFormText
            name="tracesEndpoint"
            label={t('pages.telemetry.collect.form.tracesEndpoint')}
            tooltip={t('pages.telemetry.collect.form.endpoint.tooltip')}
            placeholder="http://tempo.observability:4318"
            colProps={HALF}
            rules={[
              rules.required(t('pages.telemetry.collect.form.tracesEndpoint')),
              rules.max(512),
              {
                pattern: ENDPOINT_REGEX,
                message: t('pages.telemetry.collect.form.endpoint.rule'),
              },
            ]}
          />
          <ProFormText
            name="logsEndpoint"
            label={t('pages.telemetry.collect.form.logsEndpoint')}
            tooltip={t('pages.telemetry.collect.form.logsEndpoint.tooltip')}
            placeholder="http://loki.observability:3100/otlp"
            colProps={HALF}
            rules={[
              rules.max(512),
              {
                pattern: ENDPOINT_REGEX,
                message: t('pages.telemetry.collect.form.endpoint.rule'),
              },
            ]}
          />
          <ProFormText
            name="metricsRemoteWrite"
            label={t('pages.telemetry.collect.form.metricsRemoteWrite')}
            tooltip={t(
              'pages.telemetry.collect.form.metricsRemoteWrite.tooltip',
            )}
            placeholder="http://vm.observability:8428/api/v1/write"
            colProps={HALF}
            rules={[
              rules.max(512),
              {
                pattern: REMOTE_WRITE_REGEX,
                message: t(
                  'pages.telemetry.collect.form.metricsRemoteWrite.rule',
                ),
              },
            ]}
          />
          <ProFormDigit
            name="samplingRatio"
            label={t('pages.telemetry.collect.form.samplingRatio')}
            tooltip={t('pages.telemetry.collect.form.samplingRatio.tooltip')}
            colProps={HALF}
            min={0}
            max={1}
            fieldProps={{ step: 0.05, precision: 2 }}
          />
          <ProFormDependency name={['mode']}>
            {({ mode }: { mode?: CollectMode }) =>
              mode === 'otel_operator' && (
                <ProFormCheckbox.Group
                  name="languages"
                  label={t('pages.telemetry.collect.form.languages')}
                  tooltip={t('pages.telemetry.collect.form.languages.tooltip')}
                  colProps={FULL}
                  options={COLLECT_LANGUAGES.map((language) => ({
                    value: language,
                    label: t(`pages.telemetry.collect.language.${language}`),
                  }))}
                />
              )
            }
          </ProFormDependency>
          <Col span={24}>
            <SectionTitle style={{ margin: '8px 0 12px' }}>
              {t('pages.telemetry.collect.form.resources')}
            </SectionTitle>
          </Col>
          {resource('cpuRequest')}
          {resource('cpuLimit')}
          {resource('memoryRequest')}
          {resource('memoryLimit')}
        </ProForm>
        {result && (
          <>
            <SectionTitle>{t('pages.telemetry.collect.result')}</SectionTitle>
            {result.files?.length ? (
              <ManifestFiles files={result.files} />
            ) : (
              <Alert
                type="info"
                showIcon
                title={t('pages.telemetry.collect.result.empty')}
              />
            )}
          </>
        )}
      </Card>
      <Coverage />
    </PageContainer>
  );
};

export default CollectPage;
