/**
 * 步骤表单抽屉：用户脚本（run / shell / image / env / 条件 / 目录 / 超时 / 失败继续）
 * 或内置步骤（按 builtins.ts 的结构渲染 with 表单）。确定后回传一条步骤，由画布写入模型。
 */
import {
  DrawerForm,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Col, Form } from 'antd';
import type React from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { type BuiltinField, type BuiltinMeta, findBuiltin } from '../builtins';
import { CICD_LIMITS, VAR_NAME_REGEX } from '../meta';
import {
  type EditorStep,
  formatDurationSpec,
  newId,
  parseDurationSpec,
  STEP_IF_OPTIONS,
} from './model';
import { useEditorStyles } from './style';

interface Values {
  name?: string;
  run?: string;
  shell?: string;
  image?: string;
  env?: KeyValue[];
  if?: string;
  working_dir?: string;
  timeout?: string;
  continue_on_error?: boolean;
  with?: Record<string, string | number | boolean | undefined>;
}

/** with 的值一律以文本存入 YAML；表单里布尔 / 数字按类型展示 */
const withToForm = (
  meta: BuiltinMeta,
  rec: Record<string, string> | undefined,
): Values['with'] =>
  Object.fromEntries(
    meta.fields.map((f) => {
      const raw = rec?.[f.key] ?? f.default;
      if (f.type === 'bool')
        return [f.key, raw !== undefined && raw !== 'false'];
      if (f.type === 'number')
        return [
          f.key,
          raw === undefined || raw === '' ? undefined : Number(raw),
        ];
      return [f.key, raw];
    }),
  );

export const withFromForm = (
  meta: BuiltinMeta,
  values: Values['with'],
): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const f of meta.fields) {
    const v = values?.[f.key];
    if (v === undefined || v === null || v === '') continue;
    const text = typeof v === 'boolean' ? String(v) : String(v);
    // 等于缺省值的不写出
    if (f.default !== undefined && text === f.default) continue;
    out[f.key] = text;
  }
  return out;
};

/** 内置步骤 / 平台作业共用的 with 字段 */
export const BuiltinFields: React.FC<{ meta: BuiltinMeta }> = ({ meta }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useEditorStyles();
  const render = (f: BuiltinField) => {
    const label = t(f.labelId);
    const common = {
      key: f.key,
      name: ['with', f.key],
      label,
      tooltip: f.tooltipId ? t(f.tooltipId) : undefined,
      rules: f.required ? [rules.required(label)] : undefined,
    };
    switch (f.type) {
      case 'textarea':
        return (
          <ProFormTextArea
            {...common}
            colProps={FULL}
            placeholder={f.placeholder}
            fieldProps={{ rows: 3, className: styles.mono }}
          />
        );
      case 'number':
        return (
          <ProFormDigit
            {...common}
            colProps={HALF}
            min={0}
            fieldProps={{ precision: 0 }}
          />
        );
      case 'bool':
        return <ProFormSwitch {...common} colProps={HALF} />;
      case 'enum':
        return (
          <ProFormSelect
            {...common}
            colProps={HALF}
            options={(f.options ?? []).map((o) => ({ value: o, label: o }))}
            allowClear={!f.required}
          />
        );
      default:
        return (
          <ProFormText
            {...common}
            colProps={FULL}
            placeholder={f.placeholder ?? f.default}
            fieldProps={{ maxLength: 512 }}
          />
        );
    }
  };
  return <>{meta.fields.map(render)}</>;
};

export const EnvField: React.FC<{ name: string }> = ({ name }) => {
  const t = useT();
  return (
    <Col span={24}>
      <SectionTitle style={{ marginTop: 4 }}>
        {t('pages.cicd.editor.env')}
      </SectionTitle>
      <Form.Item
        name={name}
        rules={[
          {
            validator: (_, rows: KeyValue[] | undefined) =>
              validateKeyValues(rows, {
                keyPattern: VAR_NAME_REGEX,
                keyMax: 128,
                valueMax: 4096,
              })
                ? Promise.resolve()
                : Promise.reject(new Error(t('pages.cicd.variables.invalid'))),
          },
        ]}
      >
        <KeyValueEditor
          max={CICD_LIMITS.variablesMax}
          keyPlaceholder="KEY"
          valuePlaceholder="value"
          addText={t('pages.cicd.variables.add')}
        />
      </Form.Item>
    </Col>
  );
};

export const useDurationRule = () => {
  const t = useT();
  return {
    validator: (_: unknown, v: string | undefined) =>
      parseDurationSpec(v) === undefined
        ? Promise.reject(new Error(t('pages.cicd.editor.duration.invalid')))
        : Promise.resolve(),
  };
};

export const StepDrawer: React.FC<{
  /** 编辑已有步骤；缺省为新建 */
  step?: EditorStep;
  /** 新建内置步骤时的 uses；脚本步骤为空 */
  uses?: string;
  onClose: () => void;
  onSubmit: (step: EditorStep) => void;
}> = ({ step, uses, onClose, onSubmit }) => {
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const { styles } = useEditorStyles();
  const durationRule = useDurationRule();
  const meta = findBuiltin(step?.uses ?? uses);
  const initial: Values = {
    name: step?.name,
    run: step?.run,
    shell: step?.shell,
    image: step?.image,
    env: recordToKv(step?.env),
    if: step?.if ?? '',
    working_dir: step?.working_dir,
    timeout: formatDurationSpec(step?.timeout_s),
    continue_on_error: step?.continue_on_error ?? false,
    with: meta ? withToForm(meta, step?.with) : undefined,
  };
  const title = step
    ? t('pages.cicd.editor.step.edit', { name: step.name ?? '' })
    : meta
      ? t('pages.cicd.editor.step.add', { kind: t(meta.labelId) })
      : t('pages.cicd.editor.step.add', {
          kind: t('pages.cicd.editor.step.script'),
        });

  return (
    <DrawerForm<Values>
      title={title}
      width={480}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={initial}
      submitter={submitter.save}
      onFinish={async (values) => {
        const common = {
          id: step?.id ?? newId(),
          name: values.name?.trim() || undefined,
          env: values.env?.length ? kvToRecord(values.env) : undefined,
          if: values.if || undefined,
          timeout_s: parseDurationSpec(values.timeout) || undefined,
          continue_on_error: values.continue_on_error || undefined,
        };
        onSubmit(
          meta
            ? {
                ...common,
                uses: meta.uses,
                with: withFromForm(meta, values.with),
              }
            : {
                ...common,
                run: values.run,
                shell: values.shell?.trim() || undefined,
                image: values.image?.trim() || undefined,
                working_dir: values.working_dir?.trim() || undefined,
              },
        );
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={FULL}
        placeholder={
          meta ? t(meta.labelId) : t('pages.cicd.editor.step.name.auto')
        }
        fieldProps={{ maxLength: 128 }}
      />
      {meta ? (
        <BuiltinFields meta={meta} />
      ) : (
        <>
          <ProFormTextArea
            name="run"
            label={t('pages.cicd.editor.step.run')}
            colProps={FULL}
            rules={[rules.required(t('pages.cicd.editor.step.run'))]}
            fieldProps={{
              rows: 8,
              className: styles.mono,
              spellCheck: false,
            }}
          />
          <ProFormText
            name="shell"
            label={t('pages.cicd.editor.step.shell')}
            colProps={HALF}
            placeholder="sh"
            fieldProps={{ maxLength: 64 }}
          />
          <ProFormText
            name="image"
            label={t('pages.cicd.editor.job.image')}
            tooltip={t('pages.cicd.editor.step.image.tooltip')}
            colProps={HALF}
            fieldProps={{ maxLength: 512 }}
          />
          <ProFormText
            name="working_dir"
            label={t('pages.cicd.editor.step.workingDir')}
            colProps={FULL}
            fieldProps={{ maxLength: 255 }}
          />
        </>
      )}
      <ProFormSelect
        name="if"
        label={t('pages.cicd.editor.step.if')}
        tooltip={t('pages.cicd.editor.step.if.tooltip')}
        colProps={HALF}
        allowClear={false}
        options={STEP_IF_OPTIONS.map((v) => ({
          value: v,
          label: v || t('pages.cicd.editor.step.if.default'),
        }))}
      />
      <ProFormText
        name="timeout"
        label={t('pages.cicd.editor.timeout')}
        tooltip={t('pages.cicd.editor.duration.tooltip')}
        colProps={HALF}
        placeholder="10m"
        rules={[durationRule]}
      />
      <ProFormSwitch
        name="continue_on_error"
        label={t('pages.cicd.editor.step.continueOnError')}
        colProps={HALF}
      />
      {!meta && <EnvField name="env" />}
    </DrawerForm>
  );
};
