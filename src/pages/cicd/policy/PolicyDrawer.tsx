/**
 * 策略新建 / 编辑抽屉：基本信息（名称、规则类型、作用范围、模式、启用）+ 按规则类型渲染的参数表单；
 * 参数以 JSON 对象提交（proto 为 google.protobuf.Struct）。类型与范围创建后不可改。
 */
import {
  DrawerForm,
  ProForm,
  ProFormDateTimePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormList,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App, Col, Form } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { useProjectOptions } from '@/features/cicd/hooks';
import {
  CICD_LIMITS,
  ENV_CLASS_META,
  ENV_CLASS_ORDER,
} from '@/features/cicd/meta';
import {
  POLICY_KIND_META,
  POLICY_KIND_ORDER,
  POLICY_MODE_META,
  POLICY_MODE_ORDER,
  POLICY_SCOPE_META,
  POLICY_SCOPE_ORDER,
  WEEK_DAYS,
} from '@/features/cicd/policyMeta';
import { useCicdStyles } from '@/features/cicd/styles';
import { createCicdPolicy, updateCicdPolicy } from '@/services/cicd/policy';
import type { EnvClass } from '@/services/cicd/typings';
import type {
  CicdPolicy,
  CicdPolicySpec,
  PolicyKind,
  PolicyMode,
  PolicyParams,
  PolicyScope,
  ReleaseFreezeItem,
  ReleaseWindowItem,
} from '@/services/cicd/typingsPolicy';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;
const LOCAL_FORMAT = 'YYYY-MM-DD HH:mm';

interface FormValues {
  name: string;
  kind: PolicyKind;
  scope: PolicyScope;
  projectId?: string;
  envClass?: EnvClass;
  mode: PolicyMode;
  enabled: boolean;
  description?: string;
  // required_step
  stepMode?: 'uses' | 'run';
  stepUses?: string;
  stepWith?: KeyValue[];
  stepRun?: string;
  stepImage?: string;
  stepName?: string;
  stepPosition?: 'first' | 'last';
  // image_allowlist：一行一个前缀
  prefixes?: string;
  // quality_gate
  maxFailedTests?: number;
  minCoverage?: number;
  maxCritical?: number;
  maxHigh?: number;
  // source_restriction / release_window / auto_deploy_scope
  protectedBranches?: string[];
  allowTags?: boolean;
  envClasses?: EnvClass[];
  // release_window
  tz?: string;
  windows?: { days?: number[]; start?: string; end?: string }[];
  freeze?: { from?: string; to?: string; reason?: string }[];
  // rollback_approval
  skipApproval?: boolean;
  // require_signature：签名公钥指纹白名单（sha256 十六进制）
  keyFingerprints?: string[];
}

const FINGERPRINT_REGEX = /^[0-9a-f]{64}$/;
const FINGERPRINTS_MAX = 20;

const asStringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.map(String) : [];
const asNumber = (value: unknown): number | undefined =>
  typeof value === 'number' ? value : undefined;
const asString = (value: unknown): string | undefined =>
  typeof value === 'string' ? value : undefined;
const toLocal = (iso?: string): string | undefined =>
  iso && dayjs(iso).isValid() ? dayjs(iso).format(LOCAL_FORMAT) : undefined;

/** 已保存的 params → 表单字段 */
const fromParams = (
  kind: PolicyKind,
  params: PolicyParams = {},
): Partial<FormValues> => {
  switch (kind) {
    case 'required_step':
      return {
        stepMode: params.run && !params.uses ? 'run' : 'uses',
        stepUses: asString(params.uses),
        stepWith: recordToKv(
          Object.fromEntries(
            Object.entries(
              (params.with as Record<string, unknown> | undefined) ?? {},
            ).map(([k, v]) => [
              k,
              typeof v === 'string' ? v : JSON.stringify(v),
            ]),
          ),
        ),
        stepRun: asString(params.run),
        stepImage: asString(params.image),
        stepName: asString(params.name),
        stepPosition: params.position === 'last' ? 'last' : 'first',
      };
    case 'image_allowlist':
      return { prefixes: asStringArray(params.prefixes).join('\n') };
    case 'quality_gate':
      return {
        maxFailedTests: asNumber(params.max_failed_tests),
        minCoverage: asNumber(params.min_coverage),
        maxCritical: asNumber(params.max_critical),
        maxHigh: asNumber(params.max_high),
      };
    case 'source_restriction':
      return {
        protectedBranches: asStringArray(params.protected_branches),
        allowTags: params.allow_tags !== false,
        envClasses: asStringArray(params.env_classes) as EnvClass[],
      };
    case 'release_window':
      return {
        tz: asString(params.tz) ?? 'Asia/Shanghai',
        windows: (
          (params.windows as ReleaseWindowItem[] | undefined) ?? []
        ).map((w) => ({ days: w.days ?? [], start: w.start, end: w.end })),
        freeze: ((params.freeze as ReleaseFreezeItem[] | undefined) ?? []).map(
          (f) => ({
            from: toLocal(f.from),
            to: toLocal(f.to),
            reason: f.reason,
          }),
        ),
        envClasses: asStringArray(params.env_classes) as EnvClass[],
      };
    case 'auto_deploy_scope':
      return { envClasses: asStringArray(params.env_classes) as EnvClass[] };
    case 'rollback_approval':
      return { skipApproval: params.skip_approval === true };
    case 'require_signature':
      return {
        envClasses: asStringArray(params.env_classes) as EnvClass[],
        keyFingerprints: asStringArray(params.key_fingerprints),
      };
    case 'require_sbom':
      return { envClasses: asStringArray(params.env_classes) as EnvClass[] };
  }
};

/** 表单字段 → params（按 proto 服务说明的结构；留空的项不提交） */
const toParams = (values: FormValues): PolicyParams => {
  switch (values.kind) {
    case 'required_step': {
      const params: PolicyParams = {};
      if (values.stepMode === 'run') {
        params.run = values.stepRun?.trim();
        if (values.stepImage?.trim()) params.image = values.stepImage.trim();
      } else {
        params.uses = values.stepUses?.trim();
        const withMap = kvToRecord(
          (values.stepWith ?? []).filter((row) => row.key.trim()),
        );
        if (Object.keys(withMap).length > 0) params.with = withMap;
      }
      if (values.stepName?.trim()) params.name = values.stepName.trim();
      params.position = values.stepPosition ?? 'first';
      return params;
    }
    case 'image_allowlist':
      return {
        prefixes: (values.prefixes ?? '')
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
      };
    case 'quality_gate': {
      const params: PolicyParams = {};
      if (values.maxFailedTests !== undefined && values.maxFailedTests !== null)
        params.max_failed_tests = values.maxFailedTests;
      if (values.minCoverage !== undefined && values.minCoverage !== null)
        params.min_coverage = values.minCoverage;
      if (values.maxCritical !== undefined && values.maxCritical !== null)
        params.max_critical = values.maxCritical;
      if (values.maxHigh !== undefined && values.maxHigh !== null)
        params.max_high = values.maxHigh;
      return params;
    }
    case 'source_restriction':
      return {
        protected_branches: values.protectedBranches ?? [],
        allow_tags: values.allowTags ?? true,
        env_classes: values.envClasses?.length ? values.envClasses : ['prod'],
      };
    case 'release_window':
      return {
        tz: values.tz?.trim() || 'Asia/Shanghai',
        windows: (values.windows ?? []).map((w) => ({
          days: w.days ?? [],
          start: w.start,
          end: w.end,
        })),
        freeze: (values.freeze ?? []).map((f) => ({
          from: dayjs(f.from).toISOString(),
          to: dayjs(f.to).toISOString(),
          reason: f.reason?.trim() || undefined,
        })),
        env_classes: values.envClasses?.length ? values.envClasses : ['prod'],
      };
    case 'auto_deploy_scope':
      return { env_classes: values.envClasses ?? [] };
    case 'rollback_approval':
      return { skip_approval: values.skipApproval === true };
    // env_classes 留空 = 全部环境类别（与来源限制的「缺省生产」不同）
    case 'require_signature': {
      const params: PolicyParams = { env_classes: values.envClasses ?? [] };
      const fingerprints = (values.keyFingerprints ?? []).map((f) =>
        f.trim().toLowerCase(),
      );
      if (fingerprints.length > 0) params.key_fingerprints = fingerprints;
      return params;
    }
    case 'require_sbom':
      return { env_classes: values.envClasses ?? [] };
  }
};

/** 规则参数表单（按 kind） */
const ParamsFields: React.FC<{ kind: PolicyKind }> = ({ kind }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useCicdStyles();
  const envClassOptions = useOptions(ENV_CLASS_META, ENV_CLASS_ORDER);
  const dayOptions = WEEK_DAYS.map((d) => ({
    value: d,
    label: t(`pages.cicd.policy.weekday.${d}`),
  }));
  const hint = (id: string) => <div className={styles.hint}>{t(id)}</div>;

  switch (kind) {
    case 'required_step':
      return (
        <>
          <ProFormRadio.Group
            name="stepMode"
            label={t('pages.cicd.policy.params.step.mode')}
            colProps={FULL}
            radioType="button"
            options={[
              {
                value: 'uses',
                label: t('pages.cicd.policy.params.step.mode.uses'),
              },
              {
                value: 'run',
                label: t('pages.cicd.policy.params.step.mode.run'),
              },
            ]}
          />
          <ProFormDependency name={['stepMode']}>
            {({ stepMode }) =>
              stepMode === 'run' ? (
                <>
                  <ProFormTextArea
                    name="stepRun"
                    label={t('pages.cicd.policy.params.step.run')}
                    colProps={FULL}
                    rules={[
                      rules.required(t('pages.cicd.policy.params.step.run')),
                    ]}
                    fieldProps={{ rows: 3, className: styles.code }}
                  />
                  <ProFormText
                    name="stepImage"
                    label={t('pages.cicd.policy.params.step.image')}
                    colProps={HALF}
                    placeholder="alpine:3"
                  />
                </>
              ) : (
                <>
                  <ProFormText
                    name="stepUses"
                    label={t('pages.cicd.policy.params.step.uses')}
                    tooltip={t('pages.cicd.policy.params.step.uses.tooltip')}
                    colProps={HALF}
                    placeholder="builtin/trivy@1"
                    rules={[
                      rules.required(t('pages.cicd.policy.params.step.uses')),
                    ]}
                  />
                  <Col span={24}>
                    <Form.Item
                      name="stepWith"
                      label={t('pages.cicd.policy.params.step.with')}
                    >
                      <KeyValueEditor
                        max={20}
                        addText={t('pages.cicd.policy.params.step.with.add')}
                      />
                    </Form.Item>
                  </Col>
                </>
              )
            }
          </ProFormDependency>
          <ProFormText
            name="stepName"
            label={t('pages.cicd.policy.params.step.name')}
            colProps={HALF}
            rules={[rules.max(CICD_LIMITS.nameMax)]}
          />
          <ProFormSelect
            name="stepPosition"
            label={t('pages.cicd.policy.params.step.position')}
            tooltip={t('pages.cicd.policy.params.step.position.tooltip')}
            colProps={HALF}
            allowClear={false}
            options={[
              {
                value: 'first',
                label: t('pages.cicd.policy.params.step.position.first'),
              },
              {
                value: 'last',
                label: t('pages.cicd.policy.params.step.position.last'),
              },
            ]}
          />
        </>
      );
    case 'image_allowlist':
      return (
        <ProFormTextArea
          name="prefixes"
          label={t('pages.cicd.policy.params.prefixes')}
          tooltip={t('pages.cicd.policy.params.prefixes.tooltip')}
          colProps={FULL}
          placeholder={'registry.example.com/\ndocker.io/library/'}
          rules={[rules.required(t('pages.cicd.policy.params.prefixes'))]}
          fieldProps={{ rows: 5, className: styles.code }}
        />
      );
    case 'quality_gate':
      return (
        <>
          <Col span={24}>{hint('pages.cicd.policy.params.gate.hint')}</Col>
          <ProFormDigit
            name="maxFailedTests"
            label={t('pages.cicd.policy.params.gate.maxFailedTests')}
            colProps={HALF}
            min={0}
            fieldProps={{ precision: 0 }}
          />
          <ProFormDigit
            name="minCoverage"
            label={t('pages.cicd.policy.params.gate.minCoverage')}
            colProps={HALF}
            min={0}
            max={100}
            fieldProps={{ precision: 0, suffix: '%' }}
          />
          <ProFormDigit
            name="maxCritical"
            label={t('pages.cicd.policy.params.gate.maxCritical')}
            colProps={HALF}
            min={0}
            fieldProps={{ precision: 0 }}
          />
          <ProFormDigit
            name="maxHigh"
            label={t('pages.cicd.policy.params.gate.maxHigh')}
            colProps={HALF}
            min={0}
            fieldProps={{ precision: 0 }}
          />
        </>
      );
    case 'source_restriction':
      return (
        <>
          <ProFormSelect
            name="protectedBranches"
            label={t('pages.cicd.policy.params.protectedBranches')}
            tooltip={t('pages.cicd.policy.params.protectedBranches.tooltip')}
            colProps={FULL}
            mode="tags"
            placeholder="main, release/*"
            fieldProps={{ tokenSeparators: [',', ' '] }}
            rules={[
              rules.required(t('pages.cicd.policy.params.protectedBranches')),
            ]}
          />
          <ProFormSwitch
            name="allowTags"
            label={t('pages.cicd.policy.params.allowTags')}
            tooltip={t('pages.cicd.policy.params.allowTags.tooltip')}
            colProps={HALF}
          />
          <ProFormSelect
            name="envClasses"
            label={t('pages.cicd.policy.params.envClasses')}
            tooltip={t('pages.cicd.policy.params.envClasses.prodDefault')}
            colProps={HALF}
            mode="multiple"
            options={envClassOptions}
          />
        </>
      );
    case 'release_window':
      return (
        <>
          <ProFormText
            name="tz"
            label={t('pages.cicd.policy.params.tz')}
            colProps={HALF}
            placeholder="Asia/Shanghai"
          />
          <ProFormSelect
            name="envClasses"
            label={t('pages.cicd.policy.params.envClasses')}
            tooltip={t('pages.cicd.policy.params.envClasses.prodDefault')}
            colProps={HALF}
            mode="multiple"
            options={envClassOptions}
          />
          <ProFormList
            name="windows"
            label={t('pages.cicd.policy.params.windows')}
            tooltip={t('pages.cicd.policy.params.windows.tooltip')}
            colProps={FULL}
            max={7}
            creatorButtonProps={{
              creatorButtonText: t('pages.cicd.policy.params.windows.add'),
            }}
          >
            <ProForm.Group colProps={FULL} rowProps={{ gutter: 16 }}>
              <ProFormSelect
                name="days"
                label={t('pages.cicd.policy.params.windows.days')}
                colProps={{ span: 12 }}
                mode="multiple"
                options={dayOptions}
                rules={[
                  rules.select(t('pages.cicd.policy.params.windows.days')),
                ]}
              />
              <ProFormText
                name="start"
                label={t('pages.cicd.policy.params.windows.start')}
                colProps={{ span: 6 }}
                placeholder="09:00"
                rules={[
                  rules.required(t('pages.cicd.policy.params.windows.start')),
                  {
                    pattern: TIME_REGEX,
                    message: t('pages.cicd.policy.params.time.rule'),
                  },
                ]}
              />
              <ProFormText
                name="end"
                label={t('pages.cicd.policy.params.windows.end')}
                colProps={{ span: 6 }}
                placeholder="18:00"
                rules={[
                  rules.required(t('pages.cicd.policy.params.windows.end')),
                  {
                    pattern: TIME_REGEX,
                    message: t('pages.cicd.policy.params.time.rule'),
                  },
                ]}
              />
            </ProForm.Group>
          </ProFormList>
          <ProFormList
            name="freeze"
            label={t('pages.cicd.policy.params.freeze')}
            tooltip={t('pages.cicd.policy.params.freeze.tooltip')}
            colProps={FULL}
            max={20}
            creatorButtonProps={{
              creatorButtonText: t('pages.cicd.policy.params.freeze.add'),
            }}
          >
            <ProForm.Group colProps={FULL} rowProps={{ gutter: 16 }}>
              <ProFormDateTimePicker
                name="from"
                label={t('pages.cicd.policy.params.freeze.from')}
                colProps={{ span: 8 }}
                fieldProps={{ format: LOCAL_FORMAT, style: { width: '100%' } }}
                rules={[
                  rules.required(t('pages.cicd.policy.params.freeze.from')),
                ]}
              />
              <ProFormDateTimePicker
                name="to"
                label={t('pages.cicd.policy.params.freeze.to')}
                colProps={{ span: 8 }}
                fieldProps={{ format: LOCAL_FORMAT, style: { width: '100%' } }}
                rules={[
                  rules.required(t('pages.cicd.policy.params.freeze.to')),
                ]}
              />
              <ProFormText
                name="reason"
                label={t('pages.cicd.policy.params.freeze.reason')}
                colProps={{ span: 8 }}
                rules={[rules.max(CICD_LIMITS.descMax)]}
              />
            </ProForm.Group>
          </ProFormList>
        </>
      );
    case 'auto_deploy_scope':
      return (
        <ProFormSelect
          name="envClasses"
          label={t('pages.cicd.policy.params.envClasses')}
          tooltip={t('pages.cicd.policy.params.autoDeploy.tooltip')}
          colProps={FULL}
          mode="multiple"
          options={envClassOptions}
          rules={[rules.select(t('pages.cicd.policy.params.envClasses'))]}
        />
      );
    case 'rollback_approval':
      return (
        <ProFormSwitch
          name="skipApproval"
          label={t('pages.cicd.policy.params.skipApproval')}
          tooltip={t('pages.cicd.policy.params.skipApproval.tooltip')}
          colProps={FULL}
        />
      );
    case 'require_signature':
    case 'require_sbom':
      return (
        <>
          <ProFormSelect
            name="envClasses"
            label={t('pages.cicd.policy.params.envClasses')}
            tooltip={t('pages.cicd.supplyChain.policy.envClasses.tooltip')}
            colProps={FULL}
            mode="multiple"
            placeholder={t('pages.cicd.supplyChain.policy.envClasses.all')}
            options={envClassOptions}
            extra={t(`pages.cicd.supplyChain.policy.${kind}.help`)}
          />
          {kind === 'require_signature' && (
            <ProFormSelect
              name="keyFingerprints"
              label={t('pages.cicd.supplyChain.policy.keyFingerprints')}
              tooltip={t(
                'pages.cicd.supplyChain.policy.keyFingerprints.tooltip',
              )}
              colProps={FULL}
              mode="tags"
              fieldProps={{
                maxCount: FINGERPRINTS_MAX,
                tokenSeparators: [',', ' ', '\n'],
                className: styles.code,
              }}
              rules={[
                {
                  validator: (_, value: string[] | undefined) =>
                    (value ?? []).length <= FINGERPRINTS_MAX &&
                    (value ?? []).every((f) =>
                      FINGERPRINT_REGEX.test(f.trim().toLowerCase()),
                    )
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error(
                            t(
                              'pages.cicd.supplyChain.policy.keyFingerprints.invalid',
                            ),
                          ),
                        ),
                },
              ]}
            />
          )}
        </>
      );
  }
};

export const PolicyDrawer: React.FC<{
  row: CicdPolicy | null;
  onClose: () => void;
  onSaved: (policy: CicdPolicy) => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const projects = useProjectOptions();
  const kindOptions = useOptions(POLICY_KIND_META, POLICY_KIND_ORDER);
  const scopeOptions = useOptions(POLICY_SCOPE_META, POLICY_SCOPE_ORDER);
  const modeOptions = useOptions(POLICY_MODE_META, POLICY_MODE_ORDER);
  const envClassOptions = useOptions(ENV_CLASS_META, ENV_CLASS_ORDER);

  const initialValues: Partial<FormValues> = row
    ? {
        name: row.spec.name,
        kind: row.spec.kind,
        scope: row.spec.scope,
        projectId: row.spec.projectId,
        envClass: row.spec.envClass,
        mode: row.spec.mode,
        enabled: row.spec.enabled !== false,
        description: row.spec.description,
        ...fromParams(row.spec.kind, row.spec.params),
      }
    : {
        kind: 'required_step',
        scope: 'global',
        mode: 'audit',
        enabled: true,
        stepMode: 'uses',
        stepPosition: 'first',
        allowTags: true,
        tz: 'Asia/Shanghai',
      };

  return (
    <DrawerForm<FormValues>
      title={
        row
          ? t('pages.cicd.policy.edit.title', { name: row.spec.name })
          : t('pages.cicd.policy.create')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={initialValues}
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const kind = row?.spec.kind ?? values.kind;
        const scope = row?.spec.scope ?? values.scope;
        const spec: CicdPolicySpec = {
          name: values.name.trim(),
          kind,
          scope,
          projectId:
            scope === 'project'
              ? (row?.spec.projectId ?? values.projectId)
              : undefined,
          envClass:
            scope === 'env_class'
              ? (row?.spec.envClass ?? values.envClass)
              : undefined,
          params: toParams({ ...values, kind }),
          mode: values.mode,
          enabled: values.enabled,
          description: values.description?.trim() || undefined,
        };
        const result = row
          ? await updateCicdPolicy(row.id, { spec, version: row.version })
          : await createCicdPolicy(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved(result.policy);
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.cicd.policy.column.kind')}
        colProps={HALF}
        disabled={Boolean(row)}
        allowClear={false}
        options={kindOptions}
        rules={[rules.select(t('pages.cicd.policy.column.kind'))]}
      />
      <ProFormSelect
        name="scope"
        label={t('pages.cicd.policy.column.scope')}
        tooltip={t('pages.cicd.policy.form.scope.tooltip')}
        colProps={HALF}
        disabled={Boolean(row)}
        allowClear={false}
        options={scopeOptions}
      />
      <ProFormDependency name={['scope']}>
        {({ scope }) =>
          scope === 'project' ? (
            <ProFormSelect
              name="projectId"
              label={t('pages.cicd.common.project')}
              colProps={HALF}
              disabled={Boolean(row)}
              showSearch
              options={projects.map((p) => ({
                value: p.id,
                label: `${p.name} (${p.code})`,
              }))}
              rules={[rules.select(t('pages.cicd.common.project'))]}
            />
          ) : scope === 'env_class' ? (
            <ProFormSelect
              name="envClass"
              label={t('pages.cicd.policy.column.envClass')}
              colProps={HALF}
              disabled={Boolean(row)}
              options={envClassOptions}
              rules={[rules.select(t('pages.cicd.policy.column.envClass'))]}
            />
          ) : (
            <Col span={12} />
          )
        }
      </ProFormDependency>
      <ProFormRadio.Group
        name="mode"
        label={t('pages.cicd.policy.column.mode')}
        tooltip={t('pages.cicd.policy.form.mode.tooltip')}
        colProps={HALF}
        radioType="button"
        options={modeOptions}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.policy.form.params')}</SectionTitle>
      </Col>
      <ProFormDependency name={['kind']}>
        {({ kind }) => (
          <ParamsFields kind={(kind as PolicyKind) ?? 'required_step'} />
        )}
      </ProFormDependency>
    </DrawerForm>
  );
};
