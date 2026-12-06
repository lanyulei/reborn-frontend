/**
 * 作业表单抽屉：执行节点作业（名称、镜像、步骤、运行位置、资源、环境变量、服务容器、超时、条件）
 * 或平台作业（platform/deploy、platform/wait 等的 with 表单）。确定后回传作业，由画布写入模型。
 * 步骤在抽屉里增删改排（步骤表单是另一个抽屉），与其它字段一起在「保存」时生效。
 */
import {
  DeleteOutlined,
  DownOutlined,
  PlusOutlined,
  UpOutlined,
} from '@ant-design/icons';
import {
  DrawerForm,
  ProFormDependency,
  ProFormDigit,
  ProFormGroup,
  ProFormList,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Button, Col, Dropdown } from 'antd';
import type React from 'react';
import { useState } from 'react';
import {
  type KeyValue,
  kvToRecord,
  recordToKv,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { BUILTIN_STEPS, findBuiltin } from '../builtins';
import { CICD_LIMITS, ZONE_REGEX } from '../meta';
import {
  type EditorJob,
  type EditorMatrix,
  type EditorService,
  type EditorStep,
  EXECUTORS,
  formatCpu,
  formatDurationSpec,
  formatMemory,
  JOB_NAME_REGEX,
  newId,
  parseCpu,
  parseDurationSpec,
  parseMemory,
} from './model';
import {
  BuiltinFields,
  EnvField,
  GenericUsesFields,
  StepDrawer,
  useDurationRule,
  withFromForm,
} from './StepDrawer';
import { useEditorStyles } from './style';

interface Values {
  name: string;
  image?: string;
  zone?: string;
  labels?: string[];
  cpu?: string;
  memory?: string;
  env?: KeyValue[];
  services?: {
    name: string;
    image: string;
    envText?: string;
    commandText?: string;
  }[];
  timeout?: string;
  if?: string;
  with?: Record<string, string | number | boolean | undefined>;
  /** 所在阶段的 id；'' = 不分阶段 */
  stage?: string;
  needs?: string[];
  executor?: string;
  usesText?: string;
  withKv?: KeyValue[];
  matrixDims?: { key?: string; values?: string[] }[];
  matrixInclude?: string;
  matrixExclude?: string;
  failFast?: boolean;
  maxParallel?: number;
}

const MATRIX_KEY_REGEX = /^[A-Za-z_][A-Za-z0-9_]{0,31}$/;

/** 键值 ↔ 每行一条 KEY=value（服务容器的环境变量） */
const recordToLines = (rec: Record<string, string> | undefined): string =>
  Object.entries(rec ?? {})
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');
const linesToRecord = (
  text: string | undefined,
): Record<string, string> | undefined => {
  const out: Record<string, string> = {};
  for (const line of (text ?? '').split('\n')) {
    const at = line.indexOf('=');
    const key = (at < 0 ? line : line.slice(0, at)).trim();
    if (key) out[key] = at < 0 ? '' : line.slice(at + 1);
  }
  return Object.keys(out).length > 0 ? out : undefined;
};
const linesToList = (text: string | undefined): string[] | undefined => {
  const out = (text ?? '').split('\n').filter((line) => line.trim() !== '');
  return out.length > 0 ? out : undefined;
};

/** 矩阵的 include / exclude ↔ 每行一个组合：go=1.26, os=debian */
const combosToText = (list: Record<string, string>[] | undefined): string =>
  (list ?? [])
    .map((c) =>
      Object.entries(c)
        .map(([k, v]) => `${k}=${v}`)
        .join(', '),
    )
    .join('\n');
/** 非法返回 null */
const textToCombos = (
  text: string | undefined,
): Record<string, string>[] | null => {
  const out: Record<string, string>[] = [];
  for (const line of (text ?? '').split('\n')) {
    if (!line.trim()) continue;
    const combo: Record<string, string> = {};
    for (const part of line.split(',')) {
      const at = part.indexOf('=');
      const key = at < 0 ? '' : part.slice(0, at).trim();
      const value = at < 0 ? '' : part.slice(at + 1).trim();
      if (!MATRIX_KEY_REGEX.test(key) || !value || key in combo) return null;
      combo[key] = value;
    }
    out.push(combo);
  }
  return out;
};

export const JobDrawer: React.FC<{
  /** 编辑已有作业；缺省为新建 */
  job?: EditorJob;
  /** 新建平台作业时的 uses */
  uses?: string;
  /** 新建一个要自己填 uses 的作业（其它平台动作 / 引用仓库里的作业） */
  custom?: boolean;
  /** 其它作业的名字（查重） */
  taken: string[];
  /** 可选的阶段（最后一项是「不分阶段」）；在新建的阶段里加作业时不给，不显示这一项 */
  stageOptions?: { value: string; label: string }[];
  /** 当前所在阶段的 id；'' = 不分阶段 */
  stageId?: string;
  /** 可以选作前置的作业名（已排除自己和依赖自己的） */
  needsOptions: string[];
  /** 不指定前置作业时，放在该阶段会自动依赖哪些作业 */
  autoNeeds: (stageId: string) => string[];
  onClose: () => void;
  /** stage 为所选阶段的 id（'' = 不分阶段）；没有阶段选项时为 undefined */
  onSubmit: (job: EditorJob, stage?: string) => void;
  /** 删除这个作业（仅编辑已有作业时出现在抽屉标题栏） */
  onRemove?: () => void;
}> = ({
  job,
  uses,
  custom,
  taken,
  stageOptions,
  stageId,
  needsOptions,
  autoNeeds,
  onClose,
  onSubmit,
  onRemove,
}) => {
  const t = useT();
  const { styles } = useEditorStyles();
  const [steps, setSteps] = useState<EditorStep[]>(() => job?.steps ?? []);
  const [stepEditing, setStepEditing] = useState<{
    step?: EditorStep;
    uses?: string;
    custom?: boolean;
  }>();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const durationRule = useDurationRule();
  const meta = findBuiltin(job?.uses ?? uses);
  // uses 不在已知列表里（或新建时选了「其它」）：通用表单，原样保存
  const generic = !meta && Boolean(custom || job?.uses);
  const initialInclude = combosToText(job?.strategy?.include);
  const initialExclude = combosToText(job?.strategy?.exclude);
  const initial: Values = {
    stage: stageId,
    needs: job?.needs,
    executor: job?.runs_on?.executor,
    usesText: job?.uses,
    withKv: recordToKv(job?.with),
    matrixDims: job?.strategy?.dims ?? [],
    matrixInclude: initialInclude,
    matrixExclude: initialExclude,
    failFast: job?.strategy?.fail_fast !== false,
    maxParallel: job?.strategy?.max_parallel,
    name: job?.name ?? '',
    image: job?.image,
    zone: job?.runs_on?.zone,
    labels: job?.runs_on?.labels,
    cpu: formatCpu(job?.cpu_millis),
    memory: formatMemory(job?.memory_mib),
    env: recordToKv(job?.env),
    services: (job?.services ?? []).map((s) => ({
      name: s.name,
      image: s.image,
      envText: recordToLines(s.env),
      commandText: (s.command ?? []).join('\n'),
    })),
    timeout: formatDurationSpec(job?.timeout_s),
    if: job?.if,
    with: meta
      ? Object.fromEntries(
          meta.fields.map((f) => {
            const raw = job?.with?.[f.key] ?? f.default;
            return [
              f.key,
              f.type === 'number'
                ? raw === undefined || raw === ''
                  ? undefined
                  : Number(raw)
                : f.type === 'bool'
                  ? raw !== undefined && raw !== 'false'
                  : raw,
            ];
          }),
        )
      : undefined,
  };
  const title = job
    ? t('pages.cicd.editor.job.edit', { name: job.name })
    : t('pages.cicd.editor.job.add', {
        kind: meta
          ? t(meta.labelId)
          : generic
            ? t('pages.cicd.editor.job.platform')
            : t('pages.cicd.editor.job.script'),
      });

  const stepLabel = (step: EditorStep) =>
    step.name ||
    (step.uses
      ? t(findBuiltin(step.uses)?.labelId ?? 'pages.cicd.editor.step.builtin')
      : (step.run ?? '').split('\n')[0]);
  const moveStep = (from: number, to: number) => {
    if (to < 0 || to >= steps.length) return;
    const next = [...steps];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    setSteps(next);
  };
  const stepTool = (
    icon: React.ReactNode,
    onClick: () => void,
    disabled = false,
    danger = false,
  ) => (
    <Button
      type="text"
      size="small"
      icon={icon}
      disabled={disabled}
      danger={danger}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    />
  );

  return (
    <>
      <DrawerForm<Values>
        title={title}
        width={560}
        grid
        rowProps={{ gutter: 16 }}
        open
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
        drawerProps={{
          destroyOnHidden: true,
          extra: job && onRemove && (
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={onRemove}
            >
              {t('common.action.delete')}
            </Button>
          ),
        }}
        initialValues={initial}
        submitter={submitter.save}
        onFinish={async (values) => {
          // 文本没动过的 include / exclude 沿用原值（取值里带逗号、等号的组合文本表达不了）
          const include =
            values.matrixInclude === initialInclude
              ? job?.strategy?.include
              : (textToCombos(values.matrixInclude) ?? undefined);
          const exclude =
            values.matrixExclude === initialExclude
              ? job?.strategy?.exclude
              : (textToCombos(values.matrixExclude) ?? undefined);
          const dims = (values.matrixDims ?? [])
            .filter((d) => d?.key?.trim() && d.values?.length)
            .map((d) => ({
              key: (d.key ?? '').trim(),
              values: d.values ?? [],
            }));
          const strategy: EditorMatrix | undefined =
            dims.length > 0 || include?.length
              ? {
                  dims,
                  include: include?.length ? include : undefined,
                  exclude: exclude?.length ? exclude : undefined,
                  fail_fast: values.failFast === false ? false : undefined,
                  max_parallel: values.maxParallel || undefined,
                }
              : undefined;
          const base = {
            id: job?.id ?? newId(),
            name: values.name.trim(),
            needs: values.needs?.length ? values.needs : undefined,
            if: values.if?.trim() || undefined,
            timeout_s: parseDurationSpec(values.timeout) || undefined,
            strategy,
          };
          const stage = stageOptions ? (values.stage ?? '') : undefined;
          if (meta) {
            onSubmit(
              {
                ...base,
                uses: meta.uses,
                with: withFromForm(meta, values.with, job?.with),
              },
              stage,
            );
            return true;
          }
          if (generic) {
            onSubmit(
              {
                ...base,
                uses: values.usesText?.trim(),
                with: values.withKv?.length
                  ? kvToRecord(values.withKv)
                  : undefined,
              },
              stage,
            );
            return true;
          }
          // 服务容器的环境变量 / 启动命令按行编辑；文本没动过的沿用原值（值里带换行的文本表达不了）
          const previous = new Map(
            (job?.services ?? []).map((s) => [s.name, s]),
          );
          const serviceOf = (v: {
            name: string;
            image: string;
            envText?: string;
            commandText?: string;
          }): EditorService => {
            const old = previous.get(v.name.trim());
            return {
              name: v.name.trim(),
              image: v.image.trim(),
              env:
                old && (v.envText ?? '') === recordToLines(old.env)
                  ? old.env
                  : linesToRecord(v.envText),
              command:
                old && (v.commandText ?? '') === (old.command ?? []).join('\n')
                  ? old.command
                  : linesToList(v.commandText),
            };
          };
          const zone = values.zone?.trim() || undefined;
          const labels = values.labels?.length ? values.labels : undefined;
          const executor = values.executor || undefined;
          onSubmit(
            {
              ...base,
              image: values.image?.trim() || undefined,
              runs_on:
                zone || labels || executor
                  ? { zone, labels, executor }
                  : undefined,
              cpu_millis: parseCpu(values.cpu) || undefined,
              memory_mib: parseMemory(values.memory) || undefined,
              env: values.env?.length ? kvToRecord(values.env) : undefined,
              services: values.services?.length
                ? values.services.map(serviceOf)
                : undefined,
              steps,
            },
            stage,
          );
          return true;
        }}
      >
        <ProFormText
          name="name"
          label={t('pages.cicd.common.name')}
          tooltip={t('pages.cicd.editor.job.name.tooltip')}
          colProps={FULL}
          rules={[
            rules.required(t('pages.cicd.common.name')),
            {
              pattern: JOB_NAME_REGEX,
              message: t('pages.cicd.editor.job.name.rule'),
            },
            {
              validator: (_: unknown, v: string | undefined) =>
                v && taken.includes(v.trim())
                  ? Promise.reject(
                      new Error(t('pages.cicd.editor.job.name.duplicate')),
                    )
                  : Promise.resolve(),
            },
          ]}
          fieldProps={{ maxLength: 64 }}
        />
        {stageOptions && (
          <ProFormSelect
            name="stage"
            label={t('pages.cicd.editor.job.stage')}
            tooltip={t('pages.cicd.editor.job.stage.tooltip')}
            colProps={HALF}
            allowClear={false}
            options={stageOptions}
          />
        )}
        <ProFormDependency name={['stage']}>
          {({ stage }) => {
            const auto = autoNeeds(stageOptions ? (stage ?? '') : '');
            return (
              <ProFormSelect
                name="needs"
                label={t('pages.cicd.editor.job.needs')}
                tooltip={t('pages.cicd.editor.job.needs.tooltip')}
                colProps={stageOptions ? HALF : FULL}
                mode="multiple"
                options={needsOptions.map((n) => ({ value: n, label: n }))}
                placeholder={
                  auto.length > 0
                    ? t('pages.cicd.editor.job.needs.auto', {
                        names: auto.join('、'),
                      })
                    : t('pages.cicd.editor.job.needs.none')
                }
              />
            );
          }}
        </ProFormDependency>
        {meta ? (
          <BuiltinFields meta={meta} />
        ) : generic ? (
          <GenericUsesFields
            label={t('pages.cicd.editor.job.uses')}
            placeholder="platform/approval@1"
            tooltip={t('pages.cicd.editor.job.uses.tooltip')}
          />
        ) : (
          <>
            <ProFormText
              name="image"
              label={t('pages.cicd.editor.job.image')}
              colProps={FULL}
              tooltip={t('pages.cicd.editor.job.image.tooltip')}
              // 与后端一致：只有存在没有自带镜像的脚本步骤时才必填（内置步骤自带运行环境）
              rules={
                steps.some((st) => !st.uses && !st.image)
                  ? [rules.required(t('pages.cicd.editor.job.image'))]
                  : []
              }
              placeholder="golang:1.26"
              fieldProps={{ maxLength: 512 }}
            />
            <Col span={24}>
              <div className={styles.sectionHead}>
                <SectionTitle>
                  {t('pages.cicd.editor.step.section')}
                </SectionTitle>
                <Dropdown
                  trigger={['click']}
                  menu={{
                    items: [
                      {
                        key: 'script',
                        label: t('pages.cicd.editor.step.script'),
                      },
                      { type: 'divider' },
                      ...BUILTIN_STEPS.map((m) => ({
                        key: m.uses,
                        label: t(m.labelId),
                      })),
                      { type: 'divider' },
                      {
                        key: 'custom',
                        label: t('pages.cicd.editor.step.custom'),
                      },
                    ],
                    onClick: ({ key }) =>
                      setStepEditing(
                        key === 'custom'
                          ? { custom: true }
                          : { uses: key === 'script' ? undefined : key },
                      ),
                  }}
                >
                  <Button type="link" size="small" icon={<PlusOutlined />}>
                    {t('pages.cicd.editor.step.addLink')}
                  </Button>
                </Dropdown>
              </div>
              <div className={styles.stepList}>
                {steps.length === 0 && (
                  <div className={styles.stepEmpty}>
                    {t('pages.cicd.editor.step.empty')}
                  </div>
                )}
                {steps.map((step, i) => (
                  <div
                    key={step.id}
                    className={styles.step}
                    onClick={() => setStepEditing({ step })}
                  >
                    <span className={styles.stepIndex}>{i + 1}</span>
                    <span className={styles.stepName}>{stepLabel(step)}</span>
                    {step.uses && (
                      <span className={styles.stepUses}>
                        {step.uses.replace(/^builtin\/|@\d+$/g, '')}
                      </span>
                    )}
                    <span>
                      {stepTool(
                        <UpOutlined />,
                        () => moveStep(i, i - 1),
                        i === 0,
                      )}
                      {stepTool(
                        <DownOutlined />,
                        () => moveStep(i, i + 1),
                        i === steps.length - 1,
                      )}
                      {stepTool(
                        <DeleteOutlined />,
                        () => setSteps(steps.filter((s) => s.id !== step.id)),
                        false,
                        true,
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </Col>
            <ProFormText
              name="zone"
              label={t('pages.cicd.editor.job.zone')}
              tooltip={t('pages.cicd.editor.job.zone.tooltip')}
              colProps={HALF}
              rules={[
                {
                  pattern: ZONE_REGEX,
                  message: t('pages.cicd.runner.form.zone.rule'),
                },
              ]}
              fieldProps={{ maxLength: 64 }}
            />
            <ProFormSelect
              name="labels"
              label={t('pages.cicd.editor.job.labels')}
              colProps={HALF}
              mode="tags"
              fieldProps={{
                maxCount: CICD_LIMITS.labelsMax,
                tokenSeparators: [',', ' '],
              }}
            />
            <ProFormSelect
              name="executor"
              label={t('pages.cicd.editor.job.executor')}
              tooltip={t('pages.cicd.editor.job.executor.tooltip')}
              colProps={HALF}
              placeholder={t('pages.cicd.editor.job.executor.any')}
              options={EXECUTORS.map((e) => ({ value: e, label: e }))}
            />
            <Col span={12} />
            <ProFormText
              name="cpu"
              label={t('pages.cicd.editor.job.cpu')}
              tooltip={t('pages.cicd.editor.job.cpu.tooltip')}
              colProps={HALF}
              placeholder="2 / 500m"
              rules={[
                {
                  validator: (_: unknown, v: string | undefined) =>
                    parseCpu(v) === undefined
                      ? Promise.reject(
                          new Error(t('pages.cicd.editor.job.cpu.invalid')),
                        )
                      : Promise.resolve(),
                },
              ]}
            />
            <ProFormText
              name="memory"
              label={t('pages.cicd.editor.job.memory')}
              tooltip={t('pages.cicd.editor.job.memory.tooltip')}
              colProps={HALF}
              placeholder="4Gi / 512Mi"
              rules={[
                {
                  validator: (_: unknown, v: string | undefined) =>
                    parseMemory(v) === undefined
                      ? Promise.reject(
                          new Error(t('pages.cicd.editor.job.memory.invalid')),
                        )
                      : Promise.resolve(),
                },
              ]}
            />
          </>
        )}
        <ProFormText
          name="timeout"
          label={t('pages.cicd.editor.timeout')}
          tooltip={t('pages.cicd.editor.duration.tooltip')}
          colProps={HALF}
          placeholder="1h"
          rules={[durationRule]}
        />
        <ProFormText
          name="if"
          label={t('pages.cicd.editor.job.if')}
          tooltip={t('pages.cicd.editor.job.if.tooltip')}
          colProps={HALF}
          placeholder="event == 'push' && branch == 'main'"
          fieldProps={{ maxLength: 512 }}
        />
        <Col span={24}>
          <SectionTitle style={{ marginTop: 4 }}>
            {t('pages.cicd.editor.matrix')}
          </SectionTitle>
          <div className={styles.sectionHint}>
            {t('pages.cicd.editor.matrix.hint')}
          </div>
          <ProFormList
            name="matrixDims"
            max={5}
            creatorButtonProps={{
              creatorButtonText: t('pages.cicd.editor.matrix.add'),
            }}
            copyIconProps={false}
          >
            <ProFormGroup>
              <ProFormText
                name="key"
                placeholder={t('pages.cicd.editor.matrix.key')}
                colProps={{ span: 8 }}
                rules={[
                  rules.required(t('pages.cicd.editor.matrix.key')),
                  {
                    pattern: MATRIX_KEY_REGEX,
                    message: t('pages.cicd.editor.matrix.key.rule'),
                  },
                ]}
              />
              <ProFormSelect
                name="values"
                mode="tags"
                placeholder={t('pages.cicd.editor.matrix.values')}
                colProps={{ span: 16 }}
                rules={[rules.required(t('pages.cicd.editor.matrix.values'))]}
                fieldProps={{ tokenSeparators: [','], maxTagTextLength: 64 }}
              />
            </ProFormGroup>
          </ProFormList>
        </Col>
        <ProFormDependency name={['matrixDims', 'matrixInclude']}>
          {({ matrixDims, matrixInclude }) =>
            (matrixDims ?? []).length > 0 || matrixInclude ? (
              <>
                {(['matrixExclude', 'matrixInclude'] as const).map((name) => (
                  <ProFormTextArea
                    key={name}
                    name={name}
                    label={t(`pages.cicd.editor.${name}`)}
                    tooltip={t(`pages.cicd.editor.${name}.tooltip`)}
                    colProps={FULL}
                    placeholder="go=1.26, os=debian"
                    fieldProps={{ rows: 2, className: styles.mono }}
                    rules={[
                      {
                        validator: (_: unknown, v: string | undefined) =>
                          textToCombos(v) === null
                            ? Promise.reject(
                                new Error(
                                  t('pages.cicd.editor.matrix.combo.invalid'),
                                ),
                              )
                            : Promise.resolve(),
                      },
                    ]}
                  />
                ))}
                <ProFormSwitch
                  name="failFast"
                  label={t('pages.cicd.editor.matrix.failFast')}
                  tooltip={t('pages.cicd.editor.matrix.failFast.tooltip')}
                  colProps={HALF}
                />
                <ProFormDigit
                  name="maxParallel"
                  label={t('pages.cicd.editor.matrix.maxParallel')}
                  tooltip={t('pages.cicd.editor.matrix.maxParallel.tooltip')}
                  colProps={HALF}
                  min={0}
                  max={64}
                  fieldProps={{ precision: 0 }}
                />
              </>
            ) : null
          }
        </ProFormDependency>
        {!meta && !generic && (
          <>
            <EnvField name="env" />
            <Col span={24}>
              <SectionTitle style={{ marginTop: 4 }}>
                {t('pages.cicd.editor.job.services')}
              </SectionTitle>
              <ProFormList
                name="services"
                creatorButtonProps={{
                  creatorButtonText: t('pages.cicd.editor.job.services.add'),
                }}
                copyIconProps={false}
              >
                <ProFormGroup>
                  <ProFormText
                    name="name"
                    placeholder={t('pages.cicd.common.name')}
                    colProps={{ span: 8 }}
                    rules={[
                      rules.required(t('pages.cicd.common.name')),
                      {
                        pattern: JOB_NAME_REGEX,
                        message: t('pages.cicd.editor.job.name.rule'),
                      },
                    ]}
                  />
                  <ProFormText
                    name="image"
                    placeholder={t('pages.cicd.editor.job.image')}
                    colProps={{ span: 16 }}
                    rules={[rules.required(t('pages.cicd.editor.job.image'))]}
                  />
                  <ProFormTextArea
                    name="envText"
                    placeholder={t('pages.cicd.editor.job.services.env')}
                    colProps={{ span: 12 }}
                    fieldProps={{
                      rows: 1,
                      autoSize: { minRows: 1, maxRows: 6 },
                    }}
                  />
                  <ProFormTextArea
                    name="commandText"
                    placeholder={t('pages.cicd.editor.job.services.command')}
                    colProps={{ span: 12 }}
                    fieldProps={{
                      rows: 1,
                      autoSize: { minRows: 1, maxRows: 6 },
                    }}
                  />
                </ProFormGroup>
              </ProFormList>
            </Col>
          </>
        )}
      </DrawerForm>
      {stepEditing && (
        <StepDrawer
          step={stepEditing.step}
          uses={stepEditing.uses}
          custom={stepEditing.custom}
          onClose={() => setStepEditing(undefined)}
          onSubmit={(step) => {
            setSteps(
              steps.some((s) => s.id === step.id)
                ? steps.map((s) => (s.id === step.id ? step : s))
                : [...steps, step],
            );
            setStepEditing(undefined);
          }}
        />
      )}
    </>
  );
};
