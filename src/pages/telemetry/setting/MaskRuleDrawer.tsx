/**
 * 脱敏规则表单抽屉（新建 / 编辑自定义规则）：正则 + 替换方式 + 作用的数据源与字段。
 * 抽屉里可以用一段样例文本预览脱敏结果（不保存，结果与数据面一致）。内置规则不走这里，只能在列表里启停。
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
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App, Button, Col, Input } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import {
  FIELD_NAME_REGEX,
  MASK_MODE_META,
  MASK_MODE_ORDER,
  TELEMETRY_LIMITS,
} from '@/features/telemetry/meta';
import {
  createMaskRule,
  testMaskRule,
  updateMaskRule,
} from '@/services/telemetry/mask';
import type {
  MaskMode,
  MaskRule,
  MaskRuleSpec,
  TestMaskRuleResult,
} from '@/services/telemetry/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import { useTelemetryStyles } from '../style';

interface MaskRuleFormValues {
  name: string;
  pattern: string;
  mode: MaskMode;
  keepHead?: number;
  keepTail?: number;
  datasourceIds?: string[];
  fields?: string[];
  enabled?: boolean;
}

const buildSpec = (values: MaskRuleFormValues): MaskRuleSpec => ({
  name: values.name.trim(),
  pattern: values.pattern,
  mode: values.mode,
  keepHead: values.mode === 2 ? (values.keepHead ?? 0) : 0,
  keepTail: values.mode === 2 ? (values.keepTail ?? 0) : 0,
  datasourceIds: values.datasourceIds ?? [],
  fields: values.fields ?? [],
  enabled: values.enabled ?? false,
});

export const MaskRuleDrawer: React.FC<{
  row: MaskRule | null;
  datasourceOptions: { value: string; label: string }[];
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, datasourceOptions, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useTelemetryStyles();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const modeOptions = useOptions(MASK_MODE_META, MASK_MODE_ORDER);
  const formRef = useRef<ProFormInstance<MaskRuleFormValues> | undefined>(
    undefined,
  );
  const [sample, setSample] = useState('');
  const [previewing, setPreviewing] = useState(false);
  const [preview, setPreview] = useState<TestMaskRuleResult>();

  const runPreview = async () => {
    const form = formRef.current;
    if (!form) return;
    const valid = await form
      .validateFields(['pattern', 'mode', 'keepHead', 'keepTail'])
      .then(
        () => true,
        () => false,
      );
    if (!valid) return;
    const values = form.getFieldsValue();
    setPreviewing(true);
    try {
      setPreview(
        await testMaskRule({
          pattern: values.pattern,
          mode: values.mode,
          keepHead: values.mode === 2 ? (values.keepHead ?? 0) : 0,
          keepTail: values.mode === 2 ? (values.keepTail ?? 0) : 0,
          sample,
        }),
      );
    } catch {
      // 正则不合法等已由请求层提示
      setPreview(undefined);
    } finally {
      setPreviewing(false);
    }
  };

  return (
    <DrawerForm<MaskRuleFormValues>
      title={
        row
          ? t('pages.telemetry.mask.edit.title', { name: row.spec.name })
          : t('pages.telemetry.mask.create.title')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      formRef={formRef}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? {
              name: row.spec.name,
              pattern: row.spec.pattern,
              mode: row.spec.mode,
              keepHead: row.spec.keepHead ?? 0,
              keepTail: row.spec.keepTail ?? 0,
              datasourceIds: row.spec.datasourceIds ?? [],
              fields: row.spec.fields ?? [],
              enabled: row.spec.enabled ?? false,
            }
          : { mode: 1, keepHead: 3, keepTail: 4, enabled: true }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateMaskRule(row.id, spec, row.version);
          message.success(t('common.msg.saved'));
        } else {
          await createMaskRule(spec);
          message.success(t('common.msg.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.telemetry.mask.column.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.telemetry.mask.column.name')),
          rules.max(TELEMETRY_LIMITS.nameMax),
        ]}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
      <ProFormTextArea
        name="pattern"
        label={t('pages.telemetry.mask.column.pattern')}
        tooltip={t('pages.telemetry.mask.form.pattern.tooltip')}
        colProps={FULL}
        placeholder={'\\b1[3-9]\\d{9}\\b'}
        fieldProps={{ autoSize: { minRows: 1, maxRows: 4 } }}
        rules={[
          rules.required(t('pages.telemetry.mask.column.pattern')),
          rules.max(TELEMETRY_LIMITS.maskPatternMax),
        ]}
      />
      <ProFormRadio.Group
        name="mode"
        label={t('pages.telemetry.mask.column.mode')}
        colProps={FULL}
        options={modeOptions}
        rules={[rules.select(t('pages.telemetry.mask.column.mode'))]}
      />
      <ProFormDependency name={['mode']}>
        {({ mode }: { mode?: MaskMode }) =>
          mode === 2 && (
            <>
              <ProFormDigit
                name="keepHead"
                label={t('pages.telemetry.mask.form.keepHead')}
                colProps={HALF}
                min={0}
                max={TELEMETRY_LIMITS.maskKeepMax}
                fieldProps={{ precision: 0 }}
              />
              <ProFormDigit
                name="keepTail"
                label={t('pages.telemetry.mask.form.keepTail')}
                colProps={HALF}
                min={0}
                max={TELEMETRY_LIMITS.maskKeepMax}
                fieldProps={{ precision: 0 }}
              />
            </>
          )
        }
      </ProFormDependency>
      <ProFormSelect
        name="datasourceIds"
        label={t('pages.telemetry.mask.column.datasources')}
        colProps={FULL}
        mode="multiple"
        showSearch
        placeholder={t('pages.telemetry.mask.allDatasources')}
        options={datasourceOptions}
        rules={[
          {
            type: 'array',
            max: TELEMETRY_LIMITS.maskDatasourceMax,
            message: t('pages.telemetry.mask.form.datasources.rule', {
              max: TELEMETRY_LIMITS.maskDatasourceMax,
            }),
          },
        ]}
      />
      <ProFormSelect
        name="fields"
        label={t('pages.telemetry.mask.column.fields')}
        tooltip={t('pages.telemetry.mask.form.fields.tooltip')}
        colProps={FULL}
        mode="tags"
        placeholder={t('pages.telemetry.mask.allFields')}
        fieldProps={{
          open: false,
          suffix: null,
          tokenSeparators: [',', '，', ' '],
        }}
        rules={[
          {
            validator: (_: unknown, value?: string[]) =>
              (value ?? []).length <= TELEMETRY_LIMITS.maskFieldMax &&
              (value ?? []).every((field) => FIELD_NAME_REGEX.test(field))
                ? Promise.resolve()
                : Promise.reject(
                    new Error(
                      t('pages.telemetry.mask.form.fields.rule', {
                        max: TELEMETRY_LIMITS.maskFieldMax,
                      }),
                    ),
                  ),
          },
        ]}
      />
      <Col span={24}>
        <SectionTitle style={{ margin: '8px 0 12px' }}>
          {t('pages.telemetry.mask.preview.title')}
        </SectionTitle>
        <Input.TextArea
          value={sample}
          maxLength={TELEMETRY_LIMITS.maskSampleMax}
          autoSize={{ minRows: 3, maxRows: 8 }}
          placeholder={t('pages.telemetry.mask.preview.placeholder')}
          onChange={(e) => {
            setSample(e.target.value);
            setPreview(undefined);
          }}
        />
        <div className={styles.toolbar} style={{ marginTop: 12 }}>
          <Button
            loading={previewing}
            disabled={!sample}
            onClick={() => void runPreview()}
          >
            {t('pages.telemetry.mask.preview.run')}
          </Button>
          {preview && (
            <span className={styles.hint}>
              {t('pages.telemetry.mask.preview.matches', {
                count: preview.matches ?? 0,
              })}
            </span>
          )}
        </div>
        {preview && <pre className={styles.preview}>{preview.masked}</pre>}
      </Col>
    </DrawerForm>
  );
};

export default MaskRuleDrawer;
