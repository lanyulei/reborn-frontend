/**
 * 数据源表单的分节：连接、类型专属项、字段映射（可选预设一键填充）、数据范围方式、限额、外链模板。
 * 各分节都渲染在 DrawerForm 的栅格里（表单项自带 colProps，分节标题占整行）。
 */
import {
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import type { FormInstance } from 'antd';
import { Alert, App, Col, Form, Select } from 'antd';
import type React from 'react';
import {
  isKept,
  type KeyValue,
  KeyValueEditor,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { mappingPresetsOf } from '@/features/telemetry/mappingPresets';
import {
  AUTH_TYPE_META,
  AUTH_TYPE_ORDER,
  FIELD_NAME_REGEX,
  KIND_META,
  STD_FIELD_META,
  STD_FIELDS,
  TELEMETRY_LIMITS,
} from '@/features/telemetry/meta';
import type {
  TelemetryDatasource,
  TelemetryKind,
  TelemetryMapping,
  TelemetryStdField,
} from '@/services/telemetry/typings';
import { useFormRules, useOptions, useT } from '@/utils/i18n';
import { useTelemetryStyles } from '../style';
import {
  FORBIDDEN_HEADERS,
  HEADER_NAME_REGEX,
  headerValueProblem,
  isLiteralPrivateHost,
  originOf,
  URL_REGEX,
  urlProblem,
} from './form';

const THIRD = { span: 8 } as const;
const IDENT_REGEX = /^[A-Za-z_][A-Za-z0-9_]*$/;
const TENANT_REGEX = /^[A-Za-z0-9_.|-]*$/;
const INDEX_REGEX = /^[A-Za-z0-9_.*,:<>{}+-]+$/;

/** 各类型的地址示例（输入框占位，不是文案） */
const URL_EXAMPLES: Partial<Record<TelemetryKind, string>> = {
  elasticsearch: 'http://elasticsearch:9200',
  loki: 'http://loki:3100',
  clickhouse: 'http://clickhouse:8123',
  jaeger: 'http://jaeger-query:16686',
  tempo: 'http://tempo:3200',
};
/** 外链模板的示例（输入框占位，不是文案） */
const LINK_EXAMPLES = {
  logUrlTemplate:
    'https://logs.example.com/search?from={from}&to={to}&namespace={ctx.namespace}&pod={ctx.pod}',
  traceUrlTemplate: 'https://traces.example.com/trace/{traceId}',
} as const;

/** 标准字段键 → TelemetryMapping 的属性名（只有 trace_id 不同） */
const mappingProp = (field: TelemetryStdField): keyof TelemetryMapping =>
  field === 'trace_id' ? 'traceId' : field;

/** 各类型要填的标准字段：Loki 的时间与正文是日志行本身；链路只用资源属性 */
const mappingFieldsOf = (kind: TelemetryKind): TelemetryStdField[] => {
  if (KIND_META[kind].signal === 2) {
    return ['cluster', 'namespace', 'pod', 'host'];
  }
  if (kind === 'loki') {
    return STD_FIELDS.filter(
      (field) => field !== 'time' && field !== 'message',
    );
  }
  return [...STD_FIELDS];
};

/** 分节标题（占整行）；hint 是标题下的一句说明 */
const Section: React.FC<{ title: string; hint?: React.ReactNode }> = ({
  title,
  hint,
}) => {
  const { styles } = useTelemetryStyles();
  return (
    <Col span={24}>
      <SectionTitle style={{ margin: '8px 0 12px' }}>{title}</SectionTitle>
      {hint && (
        <div className={styles.hint} style={{ marginBottom: 12 }}>
          {hint}
        </div>
      )}
    </Col>
  );
};

/** 连接：地址、超时、认证、请求头、TLS。凭据只写不读——已保存过且认证方式与地址都未变时可留空沿用 */
export const ConnectionSection: React.FC<{
  kind: TelemetryKind;
  /** 编辑时详情接口返回的数据源；新建为 null */
  saved: TelemetryDatasource | null;
}> = ({ kind, saved }) => {
  const t = useT();
  const rules = useFormRules();
  const authOptions = useOptions(AUTH_TYPE_META, AUTH_TYPE_ORDER);
  const savedOrigin = originOf(saved?.spec.connection?.url);
  // 已保存的凭据 / 请求头值只能发往原来的地址：协议、主机或端口变了就须重新填写（后端同样拒绝）
  const addressChanged = (url?: string) =>
    !!saved && originOf(url) !== savedOrigin;

  return (
    <>
      <Section title={t('pages.telemetry.datasource.section.connection')} />
      <Col span={24}>
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.telemetry.datasource.readonlyAccount')}
        />
      </Col>
      <ProFormText
        name="url"
        label={t('pages.telemetry.datasource.form.url')}
        colProps={FULL}
        placeholder={URL_EXAMPLES[kind]}
        extra={t('pages.telemetry.datasource.form.url.hint')}
        rules={[
          rules.required(t('pages.telemetry.datasource.form.url')),
          rules.max(TELEMETRY_LIMITS.urlMax),
          {
            pattern: URL_REGEX,
            message: t('pages.telemetry.datasource.form.url.rule'),
          },
          {
            // 与后端同一口径：不带用户名密码、查询参数与 # 片段
            validator: (_: unknown, value?: string) => {
              const problem = urlProblem(value);
              return problem
                ? Promise.reject(new Error(t(problem)))
                : Promise.resolve();
            },
          },
        ]}
      />
      <ProFormDependency name={['url']}>
        {({ url }) =>
          isLiteralPrivateHost(url) ? (
            <Col span={24}>
              <Alert
                type="warning"
                showIcon
                style={{ marginBottom: 16 }}
                title={t('pages.telemetry.datasource.form.url.privateHost')}
              />
            </Col>
          ) : null
        }
      </ProFormDependency>
      <ProFormSelect
        name="authType"
        label={t('pages.telemetry.datasource.form.authType')}
        colProps={HALF}
        options={authOptions}
        allowClear={false}
        extra={
          kind === 'clickhouse'
            ? t('pages.telemetry.datasource.form.authType.clickhouse')
            : undefined
        }
        rules={[rules.select(t('pages.telemetry.datasource.form.authType'))]}
      />
      <ProFormDigit
        name="timeoutMs"
        label={t('pages.telemetry.datasource.form.timeout')}
        colProps={HALF}
        min={TELEMETRY_LIMITS.timeoutMs.min}
        max={TELEMETRY_LIMITS.timeoutMs.max}
        fieldProps={{ precision: 0, step: 1000 }}
        rules={[rules.required(t('pages.telemetry.datasource.form.timeout'))]}
      />
      <ProFormDependency name={['authType', 'url']}>
        {({ authType, url }) => {
          const hasSaved =
            !!saved?.hasSecret && saved.spec.connection?.authType === authType;
          const keep = hasSaved && !addressChanged(url);
          return (
            <>
              {authType === 2 && (
                <ProFormText
                  name="username"
                  label={t('pages.telemetry.datasource.form.username')}
                  colProps={HALF}
                  rules={[
                    rules.required(
                      t('pages.telemetry.datasource.form.username'),
                    ),
                    rules.max(TELEMETRY_LIMITS.usernameMax),
                  ]}
                />
              )}
              {authType !== 1 && (
                <ProFormText.Password
                  name="secret"
                  label={t(
                    authType === 2
                      ? 'pages.telemetry.datasource.form.password'
                      : 'pages.telemetry.datasource.form.token',
                  )}
                  colProps={HALF}
                  placeholder={
                    keep
                      ? t('pages.telemetry.datasource.form.secret.kept')
                      : undefined
                  }
                  fieldProps={{ autoComplete: 'new-password' }}
                  rules={[
                    rules.max(TELEMETRY_LIMITS.secretMax),
                    {
                      required: !keep,
                      message: t(
                        hasSaved
                          ? 'pages.telemetry.datasource.form.secret.addressChanged'
                          : 'pages.telemetry.datasource.form.secret.required',
                      ),
                    },
                  ]}
                />
              )}
            </>
          );
        }}
      </ProFormDependency>
      <Col span={24}>
        <Form.Item
          name="headers"
          label={t('pages.telemetry.datasource.form.headers')}
          tooltip={t('pages.telemetry.datasource.form.headers.tooltip')}
          dependencies={['url']}
          rules={[
            {
              validator: (_: unknown, value?: KeyValue[]) =>
                validateKeyValues(value, {
                  keyPattern: HEADER_NAME_REGEX,
                  keyMax: TELEMETRY_LIMITS.headerKeyMax,
                  valueMax: TELEMETRY_LIMITS.headerValueMax,
                  caseInsensitiveKeys: true,
                }) &&
                !(value ?? []).some((row) =>
                  FORBIDDEN_HEADERS.has(row.key.trim().toLowerCase()),
                )
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(
                        t('pages.telemetry.datasource.form.headers.rule'),
                      ),
                    ),
            },
            {
              validator: (_: unknown, value?: KeyValue[]) => {
                const problem = headerValueProblem(value);
                return problem
                  ? Promise.reject(new Error(t(problem)))
                  : Promise.resolve();
              },
            },
            ({ getFieldValue }) => ({
              validator: (_: unknown, value?: KeyValue[]) =>
                addressChanged(getFieldValue('url')) &&
                (value ?? []).some(isKept)
                  ? Promise.reject(
                      new Error(
                        t(
                          'pages.telemetry.datasource.form.headers.addressChanged',
                        ),
                      ),
                    )
                  : Promise.resolve(),
            }),
          ]}
        >
          <KeyValueEditor
            max={TELEMETRY_LIMITS.headerMax}
            keyPlaceholder={t('pages.telemetry.datasource.form.headers.key')}
            valuePlaceholder={t(
              'pages.telemetry.datasource.form.headers.value',
            )}
            keptPlaceholder={t('pages.telemetry.datasource.form.headers.kept')}
            addText={t('pages.telemetry.datasource.form.headers.add')}
          />
        </Form.Item>
      </Col>
      <ProFormSwitch
        name="tlsSkipVerify"
        label={t('pages.telemetry.datasource.form.tlsSkipVerify')}
        tooltip={t('pages.telemetry.datasource.form.tlsSkipVerify.tooltip')}
        colProps={FULL}
      />
    </>
  );
};

/** 各类型专属项（Jaeger 没有） */
export const KindSection: React.FC<{ kind: TelemetryKind }> = ({ kind }) => {
  const t = useT();
  const rules = useFormRules();
  if (kind === 'jaeger' || kind === 'link') return null;
  const title = t('pages.telemetry.datasource.section.kind', {
    kind: t(KIND_META[kind].textId),
  });
  const identRule = {
    pattern: IDENT_REGEX,
    message: t('pages.telemetry.datasource.form.ident.rule'),
  };
  const tenant = (name: 'loki' | 'tempo') => (
    <ProFormText
      name={[name, 'tenant']}
      label={t('pages.telemetry.datasource.form.tenant')}
      tooltip={t('pages.telemetry.datasource.form.tenant.tooltip')}
      colProps={HALF}
      rules={[
        rules.max(TELEMETRY_LIMITS.tenantMax),
        {
          pattern: TENANT_REGEX,
          message: t('pages.telemetry.datasource.form.tenant.rule'),
        },
      ]}
    />
  );

  return (
    <>
      <Section title={title} />
      {kind === 'elasticsearch' && (
        <>
          <ProFormText
            name={['es', 'index']}
            label={t('pages.telemetry.datasource.form.es.index')}
            placeholder="logs-*"
            tooltip={t('pages.telemetry.datasource.form.es.index.tooltip')}
            colProps={HALF}
            rules={[
              rules.required(t('pages.telemetry.datasource.form.es.index')),
              rules.max(TELEMETRY_LIMITS.indexMax),
              {
                pattern: INDEX_REGEX,
                message: t('pages.telemetry.datasource.form.es.index.rule'),
              },
            ]}
          />
          <ProFormSelect
            name={['es', 'flavor']}
            label={t('pages.telemetry.datasource.form.es.flavor')}
            colProps={HALF}
            allowClear={false}
            initialValue="elasticsearch"
            options={[
              { value: 'elasticsearch', label: 'Elasticsearch' },
              { value: 'opensearch', label: 'OpenSearch' },
            ]}
          />
        </>
      )}
      {kind === 'loki' && (
        <>
          <ProFormSelect
            name={['loki', 'parser']}
            label={t('pages.telemetry.datasource.form.loki.parser')}
            tooltip={t('pages.telemetry.datasource.form.loki.parser.tooltip')}
            colProps={HALF}
            allowClear={false}
            initialValue="none"
            options={[
              {
                value: 'none',
                label: t('pages.telemetry.datasource.form.loki.parser.none'),
              },
              { value: 'json', label: 'json' },
              { value: 'logfmt', label: 'logfmt' },
            ]}
          />
          {tenant('loki')}
        </>
      )}
      {kind === 'clickhouse' && (
        <>
          <ProFormText
            name={['clickhouse', 'database']}
            label={t('pages.telemetry.datasource.form.ch.database')}
            colProps={HALF}
            rules={[
              rules.required(t('pages.telemetry.datasource.form.ch.database')),
              rules.max(TELEMETRY_LIMITS.identMax),
              identRule,
            ]}
          />
          <ProFormText
            name={['clickhouse', 'table']}
            label={t('pages.telemetry.datasource.form.ch.table')}
            placeholder="otel_logs"
            colProps={HALF}
            rules={[
              rules.required(t('pages.telemetry.datasource.form.ch.table')),
              rules.max(TELEMETRY_LIMITS.identMax),
              identRule,
            ]}
          />
          <ProFormSelect
            name={['clickhouse', 'schema']}
            label={t('pages.telemetry.datasource.form.ch.schema')}
            tooltip={t('pages.telemetry.datasource.form.ch.schema.tooltip')}
            colProps={THIRD}
            allowClear={false}
            initialValue="otel"
            options={[
              {
                value: 'otel',
                label: t('pages.telemetry.datasource.form.ch.schema.otel'),
              },
              {
                value: 'custom',
                label: t('pages.telemetry.datasource.form.ch.schema.custom'),
              },
            ]}
          />
          <ProFormText
            name={['clickhouse', 'attrsColumn']}
            label={t('pages.telemetry.datasource.form.ch.attrsColumn')}
            tooltip={t('pages.telemetry.datasource.form.ch.mapColumn.tooltip')}
            placeholder="LogAttributes"
            colProps={THIRD}
            rules={[rules.max(TELEMETRY_LIMITS.identMax), identRule]}
          />
          <ProFormText
            name={['clickhouse', 'resourceColumn']}
            label={t('pages.telemetry.datasource.form.ch.resourceColumn')}
            tooltip={t('pages.telemetry.datasource.form.ch.mapColumn.tooltip')}
            placeholder="ResourceAttributes"
            colProps={THIRD}
            rules={[rules.max(TELEMETRY_LIMITS.identMax), identRule]}
          />
        </>
      )}
      {kind === 'tempo' && tenant('tempo')}
    </>
  );
};

/** 字段映射：标准字段 → 后端字段名；可选一个采集器预设一键填充 */
export const MappingSection: React.FC<{ kind: TelemetryKind }> = ({ kind }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useTelemetryStyles();
  const form = Form.useFormInstance();
  const fields = mappingFieldsOf(kind);
  const presets = mappingPresetsOf(kind);
  const isTrace = KIND_META[kind].signal === 2;

  const applyPreset = (key: string) => {
    const preset = presets.find((item) => item.key === key);
    const mapping = preset?.mappings[kind];
    if (!preset || !mapping) return;
    // 预设里没有的字段清空：填充后的映射就是预设本身，不混着上一次的内容
    form.setFieldsValue({
      mapping: Object.fromEntries(
        fields.map((field) => {
          const prop = mappingProp(field);
          return [prop, mapping[prop] ?? ''];
        }),
      ),
    });
    message.success(
      t('pages.telemetry.mapping.preset.applied', { name: t(preset.textId) }),
    );
  };

  return (
    <>
      <Section
        title={t('pages.telemetry.datasource.section.mapping')}
        hint={t(
          isTrace
            ? 'pages.telemetry.mapping.hint.trace'
            : 'pages.telemetry.mapping.hint.log',
        )}
      />
      {presets.length > 0 && (
        <Col span={24}>
          <div className={styles.toolbar}>
            <Select
              style={{ width: 240 }}
              // 当作「动作」用：选中即填充，不保留选中值
              value={null}
              placeholder={t('pages.telemetry.mapping.preset.placeholder')}
              options={presets.map((preset) => ({
                value: preset.key,
                label: t(preset.textId),
              }))}
              onChange={(key: string | null) => {
                if (key) applyPreset(key);
              }}
            />
            <span className={styles.hint}>
              {t('pages.telemetry.mapping.preset.hint')}
            </span>
          </div>
        </Col>
      )}
      {fields.map((field) => (
        <ProFormText
          key={field}
          name={['mapping', mappingProp(field)]}
          label={t(STD_FIELD_META[field].textId)}
          colProps={THIRD}
          placeholder={t('pages.telemetry.mapping.unmapped')}
          rules={[
            {
              pattern: FIELD_NAME_REGEX,
              message: t('pages.telemetry.mapping.rule'),
            },
          ]}
        />
      ))}
    </>
  );
};

/** 数据范围方式：是否并入容器平台的范围、数据源是否只装一个集群的数据 */
export const ScopeSection: React.FC = () => {
  const t = useT();
  const rules = useFormRules();
  return (
    <>
      <Section
        title={t('pages.telemetry.datasource.section.scope')}
        hint={t('pages.telemetry.datasource.section.scope.hint')}
      />
      <ProFormSwitch
        name="k8sScope"
        label={t('pages.telemetry.datasource.form.k8sScope')}
        tooltip={t('pages.telemetry.datasource.form.k8sScope.tooltip')}
        colProps={HALF}
        dependencies={[
          'k8sCluster',
          ['mapping', 'namespace'],
          ['mapping', 'cluster'],
        ]}
        rules={[
          ({ getFieldValue }) => ({
            // 并入容器平台范围要能按命名空间（以及集群）过滤：对应的标准字段必须有映射
            validator: (_: unknown, value?: boolean) => {
              if (!value) return Promise.resolve();
              if (!getFieldValue(['mapping', 'namespace'])) {
                return Promise.reject(
                  new Error(
                    t('pages.telemetry.datasource.form.k8sScope.needNamespace'),
                  ),
                );
              }
              if (
                !getFieldValue('k8sCluster') &&
                !getFieldValue(['mapping', 'cluster'])
              ) {
                return Promise.reject(
                  new Error(
                    t('pages.telemetry.datasource.form.k8sScope.needCluster'),
                  ),
                );
              }
              return Promise.resolve();
            },
          }),
        ]}
      />
      <ProFormText
        name="k8sCluster"
        label={t('pages.telemetry.datasource.form.k8sCluster')}
        tooltip={t('pages.telemetry.datasource.form.k8sCluster.tooltip')}
        colProps={HALF}
        rules={[rules.max(TELEMETRY_LIMITS.clusterMax)]}
      />
    </>
  );
};

/** 查询限额：留空取缺省值（占位里写着） */
export const LimitsSection: React.FC<{ kind: TelemetryKind }> = ({ kind }) => {
  const t = useT();
  const isLog = KIND_META[kind].signal === 1;
  const digit = (
    name: 'maxRangeHours' | 'pageSize' | 'maxRows' | 'concurrency',
  ) => (
    <ProFormDigit
      key={name}
      name={['limits', name]}
      label={t(`pages.telemetry.datasource.form.limits.${name}`)}
      tooltip={t(`pages.telemetry.datasource.form.limits.${name}.tooltip`)}
      colProps={HALF}
      min={1}
      max={TELEMETRY_LIMITS[name].max}
      placeholder={t('pages.telemetry.datasource.form.limits.default', {
        value: TELEMETRY_LIMITS[name].fallback,
      })}
      fieldProps={{ precision: 0 }}
    />
  );
  return (
    <>
      <Section
        title={t('pages.telemetry.datasource.section.limits')}
        hint={t('pages.telemetry.datasource.section.limits.hint')}
      />
      {digit('maxRangeHours')}
      {digit('concurrency')}
      {isLog && digit('pageSize')}
      {isLog && digit('maxRows')}
    </>
  );
};

const LINK_PLACEHOLDERS = ['{from}', '{to}', '{ctx.<key>}', '{traceId}'];

/** 外链型：只有两个跳转地址模板 */
export const LinkSection: React.FC = () => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useTelemetryStyles();
  const template = (name: 'logUrlTemplate' | 'traceUrlTemplate') => (
    <ProFormTextArea
      name={['link', name]}
      label={t(`pages.telemetry.datasource.form.link.${name}`)}
      colProps={FULL}
      placeholder={LINK_EXAMPLES[name]}
      fieldProps={{ autoSize: { minRows: 2, maxRows: 5 } }}
      dependencies={[
        [
          'link',
          name === 'logUrlTemplate' ? 'traceUrlTemplate' : 'logUrlTemplate',
        ],
      ]}
      rules={[
        rules.max(TELEMETRY_LIMITS.urlTemplateMax),
        {
          pattern: URL_REGEX,
          message: t('pages.telemetry.datasource.form.url.rule'),
        },
        ({ getFieldValue }: Pick<FormInstance, 'getFieldValue'>) => ({
          // 两个模板至少填一个，否则这个数据源什么也跳不了
          validator: (_: unknown, value?: string) =>
            value?.trim() ||
            getFieldValue([
              'link',
              name === 'logUrlTemplate' ? 'traceUrlTemplate' : 'logUrlTemplate',
            ])?.trim()
              ? Promise.resolve()
              : Promise.reject(
                  new Error(t('pages.telemetry.datasource.form.link.required')),
                ),
        }),
      ]}
    />
  );
  return (
    <>
      <Section
        title={t('pages.telemetry.datasource.section.link')}
        hint={
          <>
            {t('pages.telemetry.datasource.form.link.hint')}{' '}
            {LINK_PLACEHOLDERS.map((placeholder) => (
              <span key={placeholder}>
                <span className={styles.code}>{placeholder}</span>{' '}
              </span>
            ))}
            {t('pages.telemetry.datasource.form.link.hint.tail')}
          </>
        }
      />
      {template('logUrlTemplate')}
      {template('traceUrlTemplate')}
    </>
  );
};
