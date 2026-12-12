/**
 * 关联规则表单抽屉（新建 / 编辑）：匹配条件（上下文键 IN 取值，全部满足才命中；不加 = 兜底规则）、
 * 优先级、命中后用的数据源、上下文键到数据源字段的对应。
 */
import type { ProFormInstance } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProFormDependency,
  ProFormDigit,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { App, Col, Form } from 'antd';
import type React from 'react';
import { useRef } from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { FULL, HALF } from '@/constants/layout';
import {
  CTX_KEY_REGEX,
  FIELD_NAME_REGEX,
  QUERY_SIGNAL_ORDER,
  SIGNAL_META,
  TELEMETRY_LIMITS,
} from '@/features/telemetry/meta';
import { createLinkRule, updateLinkRule } from '@/services/telemetry/link';
import type {
  LinkRule,
  LinkRuleSpec,
  TelemetryKind,
  TelemetryQuerySignal,
  TelemetrySignal,
} from '@/services/telemetry/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import {
  type Condition,
  ConditionsEditor,
  conditionsProblem,
} from '../components/ConditionsEditor';

interface LinkRuleFormValues {
  name: string;
  signal: TelemetryQuerySignal;
  priority?: number;
  datasourceId: string;
  match?: Condition[];
  fieldMap?: KeyValue[];
  enabled?: boolean;
}

export interface LinkDatasourceOption {
  value: string;
  label: string;
  signal?: TelemetrySignal;
  kind: TelemetryKind;
}

const PROBLEM_TEXT: Record<
  NonNullable<ReturnType<typeof conditionsProblem>>,
  string
> = {
  key: 'pages.telemetry.link.form.match.rule.key',
  duplicate: 'pages.telemetry.link.form.match.rule.duplicate',
  empty: 'pages.telemetry.link.form.match.rule.empty',
  tooMany: 'pages.telemetry.link.form.match.rule.tooMany',
  tooLong: 'pages.telemetry.link.form.match.rule.tooLong',
};

const buildSpec = (values: LinkRuleFormValues): LinkRuleSpec => ({
  name: values.name.trim(),
  signal: values.signal,
  priority: values.priority ?? 0,
  match: (values.match ?? []).map((row) => ({
    key: row.key.trim(),
    values: row.values,
  })),
  datasourceId: values.datasourceId,
  fieldMap: kvToRecord(
    (values.fieldMap ?? []).map((row) => ({
      key: row.key,
      value: (row.value ?? '').trim(),
    })),
  ),
  enabled: values.enabled ?? false,
});

export const LinkRuleDrawer: React.FC<{
  row: LinkRule | null;
  datasourceOptions: LinkDatasourceOption[];
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, datasourceOptions, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const signalOptions = useOptions(SIGNAL_META, QUERY_SIGNAL_ORDER);
  const formRef = useRef<ProFormInstance<LinkRuleFormValues> | undefined>(
    undefined,
  );

  return (
    <DrawerForm<LinkRuleFormValues>
      title={
        row
          ? t('pages.telemetry.link.edit.title', { name: row.spec.name })
          : t('pages.telemetry.link.create.title')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      formRef={formRef}
      onValuesChange={(changed: Partial<LinkRuleFormValues>) => {
        if (!changed.signal) return;
        // 换了信号类型：已选的数据源不再适用就清掉（外链型两种信号都能用）
        const form = formRef.current;
        const selected = datasourceOptions.find(
          (option) => option.value === form?.getFieldValue('datasourceId'),
        );
        if (selected?.kind !== 'link' && selected?.signal !== changed.signal) {
          form?.setFieldsValue({ datasourceId: undefined });
        }
      }}
      initialValues={
        row
          ? {
              name: row.spec.name,
              signal: row.spec.signal,
              priority: row.spec.priority ?? 0,
              datasourceId: row.spec.datasourceId,
              match: (row.spec.match ?? []).map((item) => ({
                key: item.key,
                values: item.values ?? [],
              })),
              fieldMap: recordToKv(row.spec.fieldMap),
              enabled: row.spec.enabled ?? false,
            }
          : { signal: 1, priority: 0, enabled: true, match: [], fieldMap: [] }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateLinkRule(row.id, spec, row.version);
          message.success(t('common.msg.saved'));
        } else {
          await createLinkRule(spec);
          message.success(t('common.msg.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.telemetry.link.column.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.telemetry.link.column.name')),
          rules.max(TELEMETRY_LIMITS.nameMax),
        ]}
      />
      <ProFormDigit
        name="priority"
        label={t('pages.telemetry.link.column.priority')}
        tooltip={t('pages.telemetry.link.form.priority.tooltip')}
        colProps={HALF}
        min={0}
        max={TELEMETRY_LIMITS.linkPriorityMax}
        fieldProps={{ precision: 0 }}
        rules={[rules.required(t('pages.telemetry.link.column.priority'))]}
      />
      <ProFormRadio.Group
        name="signal"
        label={t('pages.telemetry.link.column.signal')}
        colProps={HALF}
        options={signalOptions}
        rules={[rules.select(t('pages.telemetry.link.column.signal'))]}
      />
      <ProFormDependency name={['signal']}>
        {({ signal }: { signal?: TelemetryQuerySignal }) => (
          <ProFormSelect
            name="datasourceId"
            label={t('pages.telemetry.link.column.datasource')}
            tooltip={t('pages.telemetry.link.form.datasource.tooltip')}
            colProps={HALF}
            showSearch
            // 信号类型一致的数据源，或外链型数据源
            options={datasourceOptions
              .filter(
                (option) => option.signal === signal || option.kind === 'link',
              )
              .map(({ value, label }) => ({ value, label }))}
            rules={[rules.select(t('pages.telemetry.link.column.datasource'))]}
          />
        )}
      </ProFormDependency>
      <Col span={24}>
        <Form.Item
          name="match"
          label={t('pages.telemetry.link.column.match')}
          tooltip={t('pages.telemetry.link.form.match.tooltip')}
          rules={[
            {
              validator: (_: unknown, value?: Condition[]) => {
                const problem = conditionsProblem(value, {
                  keyPattern: CTX_KEY_REGEX,
                  valueMax: TELEMETRY_LIMITS.linkMatchValueMax,
                  valueLen: TELEMETRY_LIMITS.scopeValueLen,
                });
                return problem
                  ? Promise.reject(new Error(t(PROBLEM_TEXT[problem])))
                  : Promise.resolve();
              },
            },
          ]}
        >
          <ConditionsEditor
            max={TELEMETRY_LIMITS.linkMatchMax}
            keyPlaceholder={t('pages.telemetry.link.form.match.key')}
            valuesPlaceholder={t('pages.telemetry.link.form.match.values')}
            addText={t('pages.telemetry.link.form.match.add')}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          name="fieldMap"
          label={t('pages.telemetry.link.column.fieldMap')}
          tooltip={t('pages.telemetry.link.form.fieldMap.tooltip')}
          rules={[
            {
              validator: (_: unknown, value?: KeyValue[]) =>
                validateKeyValues(
                  (value ?? []).map((row) => ({
                    key: row.key,
                    value: row.value ?? '',
                  })),
                  {
                    keyPattern: CTX_KEY_REGEX,
                    keyMax: 32,
                    valueMax: 128,
                    valueRequired: true,
                  },
                ) &&
                (value ?? []).every((row) =>
                  FIELD_NAME_REGEX.test((row.value ?? '').trim()),
                )
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(t('pages.telemetry.link.form.fieldMap.rule')),
                    ),
            },
          ]}
        >
          <KeyValueEditor
            max={TELEMETRY_LIMITS.linkFieldMapMax}
            keyPlaceholder={t('pages.telemetry.link.form.fieldMap.key')}
            valuePlaceholder={t('pages.telemetry.link.form.fieldMap.value')}
            addText={t('pages.telemetry.link.form.fieldMap.add')}
          />
        </Form.Item>
      </Col>
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={FULL}
      />
    </DrawerForm>
  );
};

export default LinkRuleDrawer;
