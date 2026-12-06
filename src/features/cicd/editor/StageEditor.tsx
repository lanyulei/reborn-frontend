/**
 * 阶段模型画布：阶段列 → 作业卡 → 步骤行。增删改排阶段 / 作业 / 步骤，表单在右侧抽屉里；
 * 每次改动序列化成 YAML 交给父组件（父组件负责校验并刷新 preview），preview 变化时再从编译结果推导模型
 * （序列化结果相同即视为回声，不覆盖本地模型，空阶段等 YAML 之外的编辑状态得以保留）。
 */
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  LeftOutlined,
  PlusOutlined,
  RightOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { App, Button, Dropdown, Tag, Typography } from 'antd';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import type { PipelineSpecJson } from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { BUILTIN_STEPS, findBuiltin, PLATFORM_JOBS } from '../builtins';
import { JobDrawer } from './JobDrawer';
import {
  type EditorJob,
  type EditorModel,
  type EditorSettings,
  type EditorStage,
  type EditorStep,
  fromSpec,
  jobNames,
  newId,
  STAGE_NAME_REGEX,
  uniqueName,
} from './model';
import { SettingsPanel } from './SettingsPanel';
import { StepDrawer } from './StepDrawer';
import { useEditorStyles } from './style';
import { toYaml } from './yaml';

type Editing =
  | { kind: 'job'; stageId: string; job?: EditorJob; uses?: string }
  | {
      kind: 'step';
      stageId: string;
      jobId: string;
      step?: EditorStep;
      uses?: string;
    };

const move = <T,>(list: T[], from: number, to: number): T[] => {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

const EMPTY: EditorModel = { stages: [] };

export const StageEditor: React.FC<{
  preview?: PipelineSpecJson;
  readOnly?: boolean;
  onYamlChange: (yaml: string) => void;
}> = ({ preview, readOnly, onYamlChange }) => {
  const t = useT();
  const { modal } = App.useApp();
  const { styles, cx } = useEditorStyles();
  const [model, setModel] = useState<EditorModel>(
    () => fromSpec(preview) ?? EMPTY,
  );
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState<Editing>();
  const modelRef = useRef(model);
  modelRef.current = model;

  // preview 变化：序列化结果与本地一致即为本地改动的回声，否则按编译结果重建
  useEffect(() => {
    const derived = fromSpec(preview);
    if (!derived) return;
    if (toYaml(derived, false) === toYaml(modelRef.current, false)) return;
    setModel(derived);
    setVersion((v) => v + 1);
  }, [preview]);

  const update = (next: EditorModel) => {
    setModel(next);
    onYamlChange(toYaml(next));
  };
  const updateStages = (stages: EditorStage[]) => update({ ...model, stages });
  const updateJob = (
    stageId: string,
    jobId: string,
    patch: (j: EditorJob) => EditorJob,
  ) =>
    updateStages(
      model.stages.map((s) =>
        s.id === stageId
          ? { ...s, jobs: s.jobs.map((j) => (j.id === jobId ? patch(j) : j)) }
          : s,
      ),
    );
  const updateSettings = (settings: EditorSettings) =>
    update({ ...settings, stages: model.stages });

  const addStage = () =>
    updateStages([
      ...model.stages,
      {
        id: newId(),
        name: uniqueName(
          'stage',
          model.stages.map((s) => s.name),
        ),
        jobs: [],
      },
    ]);
  const renameStage = (stage: EditorStage, name: string) => {
    const next = name.trim();
    if (next === stage.name) return;
    if (
      !STAGE_NAME_REGEX.test(next) ||
      model.stages.some((s) => s.id !== stage.id && s.name === next)
    ) {
      modal.warning({ title: t('pages.cicd.editor.stage.name.rule') });
      return;
    }
    updateStages(
      model.stages.map((s) => (s.id === stage.id ? { ...s, name: next } : s)),
    );
  };
  const removeStage = (stage: EditorStage) =>
    modal.confirm({
      title: t('pages.cicd.editor.stage.remove.title', { name: stage.name }),
      content:
        stage.jobs.length > 0
          ? t('pages.cicd.editor.stage.remove.description', {
              n: stage.jobs.length,
            })
          : undefined,
      okButtonProps: { danger: true },
      onOk: () => updateStages(model.stages.filter((s) => s.id !== stage.id)),
    });
  const removeJob = (stage: EditorStage, job: EditorJob) =>
    modal.confirm({
      title: t('pages.cicd.editor.job.remove.title', { name: job.name }),
      okButtonProps: { danger: true },
      onOk: () =>
        updateStages(
          model.stages.map((s) =>
            s.id === stage.id
              ? { ...s, jobs: s.jobs.filter((j) => j.id !== job.id) }
              : s,
          ),
        ),
    });
  const removeStep = (stage: EditorStage, job: EditorJob, step: EditorStep) =>
    modal.confirm({
      title: t('pages.cicd.editor.step.remove.title', {
        name: step.name ?? '',
      }),
      okButtonProps: { danger: true },
      onOk: () =>
        updateJob(stage.id, job.id, (j) => ({
          ...j,
          steps: (j.steps ?? []).filter((s) => s.id !== step.id),
        })),
    });

  const submitJob = (job: EditorJob) => {
    if (editing?.kind !== 'job') return;
    const { stageId } = editing;
    updateStages(
      model.stages.map((s) =>
        s.id !== stageId
          ? s
          : {
              ...s,
              jobs: s.jobs.some((j) => j.id === job.id)
                ? s.jobs.map((j) => (j.id === job.id ? job : j))
                : [...s.jobs, job],
            },
      ),
    );
    setEditing(undefined);
  };
  const submitStep = (step: EditorStep) => {
    if (editing?.kind !== 'step') return;
    updateJob(editing.stageId, editing.jobId, (j) => {
      const steps = j.steps ?? [];
      return {
        ...j,
        steps: steps.some((s) => s.id === step.id)
          ? steps.map((s) => (s.id === step.id ? step : s))
          : [...steps, step],
      };
    });
    setEditing(undefined);
  };

  const stepLabel = (step: EditorStep) =>
    step.name ||
    (step.uses
      ? t(findBuiltin(step.uses)?.labelId ?? 'pages.cicd.editor.step.builtin')
      : (step.run ?? '').split('\n')[0]);

  const tools = (buttons: React.ReactNode) =>
    readOnly ? null : <span className={styles.tools}>{buttons}</span>;
  const iconButton = (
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
    <div>
      <SettingsPanel
        value={model}
        version={version}
        disabled={readOnly}
        onChange={updateSettings}
      />
      <div className={styles.canvas}>
        {model.stages.map((stage, si) => (
          <div key={stage.id} className={styles.stage}>
            <div className={styles.stageHead}>
              <Typography.Text
                ellipsis
                editable={
                  readOnly
                    ? false
                    : {
                        icon: <EditOutlined />,
                        tooltip: t('pages.cicd.editor.stage.rename'),
                        onChange: (name) => renameStage(stage, name),
                      }
                }
              >
                {stage.name}
              </Typography.Text>
              {tools(
                <>
                  {iconButton(
                    <LeftOutlined />,
                    () => updateStages(move(model.stages, si, si - 1)),
                    si === 0,
                  )}
                  {iconButton(
                    <RightOutlined />,
                    () => updateStages(move(model.stages, si, si + 1)),
                    si === model.stages.length - 1,
                  )}
                  {iconButton(
                    <DeleteOutlined />,
                    () => removeStage(stage),
                    false,
                    true,
                  )}
                </>,
              )}
            </div>
            {stage.jobs.length === 0 && (
              <div className={styles.stageEmpty}>
                {t('pages.cicd.editor.stage.empty')}
              </div>
            )}
            {stage.jobs.map((job, ji) => {
              const platform = Boolean(job.uses);
              return (
                <div key={job.id} className={styles.job}>
                  <div
                    className={styles.jobHead}
                    onClick={() =>
                      setEditing({ kind: 'job', stageId: stage.id, job })
                    }
                  >
                    <span className={cx(styles.jobName, styles.mono)}>
                      {job.name}
                    </span>
                    {platform && (
                      <Tag color="purple" style={{ marginInlineEnd: 0 }}>
                        {t(
                          findBuiltin(job.uses)?.labelId ??
                            'pages.cicd.editor.job.platform',
                        )}
                      </Tag>
                    )}
                    {tools(
                      <>
                        {iconButton(
                          <UpOutlined />,
                          () =>
                            updateStages(
                              model.stages.map((s) =>
                                s.id === stage.id
                                  ? { ...s, jobs: move(s.jobs, ji, ji - 1) }
                                  : s,
                              ),
                            ),
                          ji === 0,
                        )}
                        {iconButton(
                          <DownOutlined />,
                          () =>
                            updateStages(
                              model.stages.map((s) =>
                                s.id === stage.id
                                  ? { ...s, jobs: move(s.jobs, ji, ji + 1) }
                                  : s,
                              ),
                            ),
                          ji === stage.jobs.length - 1,
                        )}
                        {iconButton(
                          <DeleteOutlined />,
                          () => removeJob(stage, job),
                          false,
                          true,
                        )}
                      </>,
                    )}
                  </div>
                  <div className={cx(styles.jobMeta, styles.mono)}>
                    {platform
                      ? Object.entries(job.with ?? {})
                          .map(([k, v]) => `${k}=${v}`)
                          .join(' ') || job.uses
                      : job.image}
                  </div>
                  {!platform && (
                    <div className={styles.steps}>
                      {(job.steps ?? []).map((step, ki) => (
                        <div
                          key={step.id}
                          className={styles.step}
                          onClick={() =>
                            setEditing({
                              kind: 'step',
                              stageId: stage.id,
                              jobId: job.id,
                              step,
                            })
                          }
                        >
                          <span className={styles.stepName}>
                            {stepLabel(step)}
                          </span>
                          {step.uses && (
                            <span className={styles.stepUses}>
                              {step.uses.replace(/^builtin\/|@\d+$/g, '')}
                            </span>
                          )}
                          {tools(
                            <>
                              {iconButton(
                                <UpOutlined />,
                                () =>
                                  updateJob(stage.id, job.id, (j) => ({
                                    ...j,
                                    steps: move(j.steps ?? [], ki, ki - 1),
                                  })),
                                ki === 0,
                              )}
                              {iconButton(
                                <DownOutlined />,
                                () =>
                                  updateJob(stage.id, job.id, (j) => ({
                                    ...j,
                                    steps: move(j.steps ?? [], ki, ki + 1),
                                  })),
                                ki === (job.steps?.length ?? 0) - 1,
                              )}
                              {iconButton(
                                <DeleteOutlined />,
                                () => removeStep(stage, job, step),
                                false,
                                true,
                              )}
                            </>,
                          )}
                        </div>
                      ))}
                      {!readOnly && (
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
                            ],
                            onClick: ({ key }) =>
                              setEditing({
                                kind: 'step',
                                stageId: stage.id,
                                jobId: job.id,
                                uses: key === 'script' ? undefined : key,
                              }),
                          }}
                        >
                          <Button
                            type="link"
                            size="small"
                            icon={<PlusOutlined />}
                          >
                            {t('pages.cicd.editor.step.addButton')}
                          </Button>
                        </Dropdown>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {!readOnly && (
              <Dropdown
                trigger={['click']}
                menu={{
                  items: [
                    {
                      key: 'script',
                      label: t('pages.cicd.editor.job.script'),
                    },
                    { type: 'divider' },
                    ...PLATFORM_JOBS.filter((m) => m.offered).map((m) => ({
                      key: m.uses,
                      label: t(m.labelId),
                    })),
                  ],
                  onClick: ({ key }) =>
                    setEditing({
                      kind: 'job',
                      stageId: stage.id,
                      uses: key === 'script' ? undefined : key,
                    }),
                }}
              >
                <Button type="dashed" block icon={<PlusOutlined />}>
                  {t('pages.cicd.editor.job.addButton')}
                </Button>
              </Dropdown>
            )}
          </div>
        ))}
        {!readOnly && (
          <Button
            type="dashed"
            className={styles.addStage}
            icon={<PlusOutlined />}
            onClick={addStage}
          >
            {t('pages.cicd.editor.stage.add')}
          </Button>
        )}
      </div>

      {editing?.kind === 'job' && (
        <JobDrawer
          job={editing.job}
          uses={editing.uses}
          taken={jobNames(model).filter((n) => n !== editing.job?.name)}
          onClose={() => setEditing(undefined)}
          onSubmit={submitJob}
        />
      )}
      {editing?.kind === 'step' && (
        <StepDrawer
          step={editing.step}
          uses={editing.uses}
          onClose={() => setEditing(undefined)}
          onSubmit={submitStep}
        />
      )}
    </div>
  );
};
