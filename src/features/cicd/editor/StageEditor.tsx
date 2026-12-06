/**
 * 流水线画布：横向流程。首列是触发方式，其后每列一个阶段，列内每行一条泳道：泳道之间并行（用括线连起来），
 * 泳道内的作业从左到右串行。有不属于任何阶段的作业时多出一列「不分阶段」，末尾一列用来新建阶段。
 * 作业的表单（含步骤、前置作业、矩阵）在右侧抽屉里；阶段之间的「+」在该位置插入阶段。
 *
 * 模型由 YAML 文本解析得到（./parse.ts），每次改动整份序列化回 YAML 交给父组件。父组件传回来的 yaml
 * 与自己刚发出的一致即为回声，不重新解析；否则（切到 YAML 页签改过、放弃修改、保存后重载）按文本重建。
 */
import {
  AppstoreOutlined,
  BranchesOutlined,
  CloseOutlined,
  CodeOutlined,
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  ExclamationCircleFilled,
  LeftOutlined,
  PlusCircleFilled,
  PlusOutlined,
  RightOutlined,
  RocketOutlined,
  ThunderboltOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { App, Button, Dropdown, Tooltip, Typography } from 'antd';
import type React from 'react';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useT } from '@/utils/i18n';
import { findBuiltin, PLATFORM_JOBS } from '../builtins';
import { JobDrawer } from './JobDrawer';
import {
  allJobs,
  dependents,
  type EditorJob,
  type EditorModel,
  type EditorSettings,
  type EditorStage,
  effectiveNeeds,
  hasCycle,
  jobNames,
  newId,
  STAGE_NAME_REGEX,
  stageJobs,
  uniqueName,
} from './model';
import { fromYaml } from './parse';
import { SettingsPanel, useTriggerLabels } from './SettingsPanel';
import { useEditorStyles } from './style';
import { toYaml } from './yaml';

/**
 * 正在编辑的作业：已有作业；或新作业的落点——insertAt 处新建阶段、stageId 的新泳道（并行）、
 * 或 stageId 第 lane 条泳道的第 at 个位置（串行）。stageId 为 '' 表示不分阶段。
 */
interface Editing {
  stageId?: string;
  insertAt?: number;
  lane?: number;
  at?: number;
  job?: EditorJob;
  uses?: string;
  /** 新建一个自己填 uses 的作业 */
  custom?: boolean;
}
type Target = Pick<Editing, 'stageId' | 'insertAt' | 'lane' | 'at'>;

const LOOSE = '';

const move = <T,>(list: T[], from: number, to: number): T[] => {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

const sameSet = (a: string[] | undefined, b: string[]): boolean =>
  (a?.length ?? 0) === b.length && b.every((n) => a?.includes(n));

/** 对每个作业做一次变换（阶段内与不分阶段的都算） */
const mapJobs = (
  model: EditorModel,
  fn: (job: EditorJob) => EditorJob,
): EditorModel => ({
  ...model,
  stages: model.stages.map((s) => ({
    ...s,
    lanes: s.lanes.map((lane) => lane.map(fn)),
  })),
  loose: model.loose.map(fn),
});

/** 把这些作业名从其它作业的前置里拿掉（拿空了就回到自动推导） */
const dropNeeds = (model: EditorModel, names: string[]): EditorModel =>
  mapJobs(model, (job) => {
    if (!job.needs?.some((n) => names.includes(n))) return job;
    const needs = job.needs.filter((n) => !names.includes(n));
    return { ...job, needs: needs.length > 0 ? needs : undefined };
  });

/** 拿掉一个作业：串在它后面的自动接到它前面那个；泳道空了就去掉 */
const withoutJob = (model: EditorModel, id: string): EditorModel => ({
  ...model,
  stages: model.stages.map((s) => ({
    ...s,
    lanes: s.lanes
      .map((lane) => lane.filter((j) => j.id !== id))
      .filter((lane) => lane.length > 0),
  })),
  loose: model.loose.filter((j) => j.id !== id),
});

/** 放在这个阶段、又不指定前置时，会自动依赖哪些作业（上一个有作业的阶段的全部作业） */
const stageAutoNeeds = (model: EditorModel, index: number): string[] => {
  for (let i = index - 1; i >= 0; i -= 1) {
    const names = stageJobs(model.stages[i]).map((j) => j.name);
    if (names.length > 0) return names;
  }
  return [];
};

const EMPTY: EditorModel = { stages: [], loose: [] };

export const StageEditor: React.FC<{
  /** 流水线 YAML（须是 fromYaml 能解析的，父组件据此决定画布是否可用） */
  yaml: string;
  readOnly?: boolean;
  onYamlChange: (yaml: string) => void;
}> = ({ yaml, readOnly, onYamlChange }) => {
  const t = useT();
  const { modal } = App.useApp();
  const { styles, cx } = useEditorStyles();
  const [parsed, setParsed] = useState(() => fromYaml(yaml));
  const [model, setModel] = useState<EditorModel>(() => parsed.model ?? EMPTY);
  const [editing, setEditing] = useState<Editing>();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hovered, setHovered] = useState<string>();
  const triggers = useTriggerLabels(model);
  // 自己最近一次发出（或据以建模）的 YAML：父组件传回同样的文本时是回声，不重建
  const emitted = useRef(yaml);

  useEffect(() => {
    if (yaml === emitted.current) return;
    emitted.current = yaml;
    const next = fromYaml(yaml);
    if (!next.model) return;
    setParsed(next);
    setModel(next.model);
    setEditing(undefined);
  }, [yaml]);

  const needsOf = useMemo(() => effectiveNeeds(model), [model]);
  const hoveredDeps = hovered ? needsOf.get(hovered) : undefined;

  /**
   * 提交一次改动。成环的改动不接受（给出提示，返回 false）。
   * canonical：结构性改动后按生成的 YAML 重新解析一遍，让模型与「保存后再打开」看到的一致
   * （比如指定的前置恰好等于自动推导的，就归回自动）。
   */
  const update = (next: EditorModel, canonical = false): boolean => {
    if (hasCycle(next)) {
      modal.warning({
        title: t('pages.cicd.editor.cycle.title'),
        content: t('pages.cicd.editor.cycle.description'),
      });
      return false;
    }
    const text = toYaml(next);
    const again = canonical ? fromYaml(text).model : undefined;
    emitted.current = text;
    setModel(again ?? next);
    onYamlChange(text);
    return true;
  };
  const updateStages = (stages: EditorStage[]) => update({ ...model, stages });
  const updateSettings = (settings: EditorSettings) =>
    update({ ...settings, stages: model.stages, loose: model.loose });

  const stageName = (stages = model.stages) =>
    uniqueName(
      'stage',
      stages.map((s) => s.name),
    );
  const insertStage = (at: number) => {
    const stages = [...model.stages];
    stages.splice(at, 0, { id: newId(), name: stageName(), lanes: [] });
    updateStages(stages);
  };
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
        stage.lanes.length > 0
          ? t('pages.cicd.editor.stage.remove.description', {
              n: stageJobs(stage).length,
            })
          : undefined,
      okButtonProps: { danger: true },
      onOk: () => {
        update(
          dropNeeds(
            {
              ...model,
              stages: model.stages.filter((s) => s.id !== stage.id),
            },
            stageJobs(stage).map((j) => j.name),
          ),
          true,
        );
      },
    });
  const removeJob = (job: EditorJob) => {
    // 只提示明确把它选作前置的作业；按阶段 / 泳道自动接上的会自动改接，不用提示
    const used = allJobs(model)
      .filter((j) => j.needs?.includes(job.name))
      .map((j) => j.name);
    modal.confirm({
      title: t('pages.cicd.editor.job.remove.title', { name: job.name }),
      content:
        used.length > 0
          ? t('pages.cicd.editor.job.remove.description', {
              names: used.join('、'),
            })
          : undefined,
      okButtonProps: { danger: true },
      onOk: () => {
        update(dropNeeds(withoutJob(model, job.id), [job.name]), true);
        setEditing((e) => (e?.job?.id === job.id ? undefined : e));
      },
    });
  };
  const moveLane = (stage: EditorStage, from: number, to: number) =>
    updateStages(
      model.stages.map((s) =>
        s.id === stage.id ? { ...s, lanes: move(s.lanes, from, to) } : s,
      ),
    );

  /**
   * 保存抽屉里的作业。toStage 是表单里选的阶段（'' = 不分阶段；没有阶段选项时为 undefined）。
   *   - 改名：其它作业的前置跟着改；
   *   - 换阶段：从原处拿走，在目标阶段另起一条泳道（或放进不分阶段）；
   *   - 泳道中间的作业指定了别的前置：从这里把泳道断开，它带着后面的作业另起一条泳道；
   *   - 新作业：按落点插入；指定了前置的不接在泳道里，另起一条。
   */
  const submitJob = (input: EditorJob, toStage?: string) => {
    if (!editing) return;
    const { insertAt, lane, at } = editing;
    const from = editing.stageId;
    const old = editing.job;
    let next = model;
    if (old && old.name !== input.name)
      next = mapJobs(next, (j) =>
        j.needs?.includes(old.name)
          ? {
              ...j,
              needs: j.needs.map((n) => (n === old.name ? input.name : n)),
            }
          : j,
      );
    const target = insertAt !== undefined ? undefined : (toStage ?? from);
    const place = (job: EditorJob): EditorModel => {
      // 新建阶段
      if (target === undefined) {
        const stages = [...next.stages];
        stages.splice(insertAt ?? stages.length, 0, {
          id: newId(),
          name: stageName(next.stages),
          lanes: [[job]],
        });
        return { ...next, stages };
      }
      if (target === LOOSE) {
        if (old && from === LOOSE)
          return {
            ...next,
            loose: next.loose.map((j) => (j.id === job.id ? job : j)),
          };
        next = withoutJob(next, job.id);
        return { ...next, loose: [...next.loose, job] };
      }
      const patch = (fn: (lanes: EditorJob[][]) => EditorJob[][]) => ({
        ...next,
        stages: next.stages.map((s) =>
          s.id === target ? { ...s, lanes: fn(s.lanes) } : s,
        ),
      });
      // 换了阶段，或并行新增：另起一条泳道
      if (target !== from || (!old && lane === undefined)) {
        next = withoutJob(next, job.id);
        return patch((lanes) => [...lanes, [job]]);
      }
      if (old)
        return patch((lanes) =>
          lanes.flatMap((l) => {
            const i = l.findIndex((j) => j.id === job.id);
            if (i < 0) return [l];
            if (i === 0) return [[job, ...l.slice(1)]];
            // 泳道里排在后面的：前置就是前一个，不必写；指定了别的就从这里断开
            if (!job.needs || sameSet(job.needs, [l[i - 1].name]))
              return [
                [
                  ...l.slice(0, i),
                  { ...job, needs: undefined },
                  ...l.slice(i + 1),
                ],
              ];
            return [l.slice(0, i), [job, ...l.slice(i + 1)]];
          }),
        );
      // 串行新增
      return patch((lanes) => {
        const l = lanes[lane ?? 0];
        const i = Math.min(at ?? l.length, l.length);
        if (i > 0 && job.needs && !sameSet(job.needs, [l[i - 1].name]))
          return [...lanes, [job]];
        const row = [...l];
        row.splice(i, 0, { ...job, needs: i > 0 ? undefined : job.needs });
        return lanes.map((x, k) => (k === lane ? row : x));
      });
    };
    if (update(place(input), true)) setEditing(undefined);
  };

  /** 抽屉里「前置作业」留空时的提示：放在该阶段会自动依赖谁 */
  const autoNeeds = (stageId: string): string[] => {
    if (!editing) return [];
    if (editing.insertAt !== undefined)
      return stageAutoNeeds(model, editing.insertAt);
    if (stageId === LOOSE) return [];
    const index = model.stages.findIndex((s) => s.id === stageId);
    if (index < 0) return [];
    if (stageId === editing.stageId) {
      // 泳道里排在后面的（已有的或正要串行加的）：依赖前一个
      for (const l of model.stages[index].lanes) {
        const i = l.findIndex((j) => j.id === editing.job?.id);
        if (i > 0) return [l[i - 1].name];
      }
      if (!editing.job && editing.lane !== undefined) {
        const l = model.stages[index].lanes[editing.lane];
        const i = Math.min(editing.at ?? l.length, l.length);
        if (i > 0) return [l[i - 1].name];
      }
    }
    return stageAutoNeeds(model, index);
  };
  const stageOptions = [
    ...model.stages.map((s) => ({ value: s.id, label: s.name })),
    { value: LOOSE, label: t('pages.cicd.editor.loose') },
  ];
  const needsOptions = (): string[] => {
    const self = editing?.job?.name;
    if (!self) return jobNames(model);
    const after = dependents(model, self);
    return jobNames(model).filter((n) => n !== self && !after.has(n));
  };

  /** 作业还缺什么（画布上标红并在悬停时说明）；齐全返回 undefined */
  const jobIssue = (job: EditorJob): string | undefined => {
    if (job.uses) {
      if (!findBuiltin(job.uses)) return undefined;
      const missing = (findBuiltin(job.uses)?.fields ?? [])
        .filter(
          (f) => f.required && f.default === undefined && !job.with?.[f.key],
        )
        .map((f) => t(f.labelId));
      return missing.length > 0
        ? t('pages.cicd.editor.job.issue.missing', {
            fields: missing.join(' / '),
          })
        : undefined;
    }
    if (!job.steps?.length) return t('pages.cicd.editor.job.issue.noSteps');
    // 内置步骤自带运行环境；只有脚本步骤需要镜像（步骤自己的或作业的）
    if (!job.image && job.steps.some((s) => !s.uses && !s.image))
      return t('pages.cicd.editor.job.issue.noImage');
    return undefined;
  };
  const issueCount = allJobs(model).filter((j) => jobIssue(j)).length;

  /** 「添加作业」的下拉：脚本作业或平台动作 */
  const addJobMenu = (target: Target) => ({
    items: [
      { key: 'script', label: t('pages.cicd.editor.job.script') },
      { type: 'divider' as const },
      ...PLATFORM_JOBS.filter((m) => m.offered).map((m) => ({
        key: m.uses,
        label: t(m.labelId),
      })),
      { type: 'divider' as const },
      { key: 'custom', label: t('pages.cicd.editor.job.custom') },
    ],
    onClick: ({ key }: { key: string }) =>
      setEditing(
        key === 'custom'
          ? { ...target, custom: true }
          : { ...target, uses: key === 'script' ? undefined : key },
      ),
  });
  const addNode = (label: string, target: Target) => (
    <Dropdown trigger={['click']} menu={addJobMenu(target)}>
      <span className={cx(styles.node, styles.nodeAdd)}>
        <PlusCircleFilled />
        {label}
      </span>
    </Dropdown>
  );

  /** 泳道里的串行位：在第 at 个位置接一个作业 */
  const serialButton = (target: Target, end = false) => (
    <Dropdown trigger={['click']} menu={addJobMenu(target)}>
      <button
        type="button"
        title={t('pages.cicd.editor.job.serial')}
        className={cx(styles.serial, end && styles.serialEnd)}
      >
        <PlusOutlined />
      </button>
    </Dropdown>
  );

  const iconButton = (
    icon: React.ReactNode,
    onClick: () => void,
    disabled = false,
    danger = false,
    title?: string,
  ) => (
    <Button
      type="text"
      size="small"
      icon={icon}
      title={title}
      disabled={disabled}
      danger={danger}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    />
  );

  /** 作业节点。follower：泳道里排在后面的（前置就是前一个，不另外标） */
  const jobNode = (job: EditorJob, stageId: string, follower = false) => {
    const meta = findBuiltin(job.uses);
    const issue = readOnly ? undefined : jobIssue(job);
    const kindLabel = job.uses
      ? meta
        ? t(meta.labelId)
        : job.uses
      : t('pages.cicd.editor.job.script');
    const dims = job.strategy?.dims.map((d) => d.key) ?? [];
    return (
      <span className={styles.nodeWrap}>
        <span
          className={cx(
            styles.node,
            hoveredDeps?.includes(job.name) && styles.nodeDep,
            editing?.job?.id === job.id && styles.nodeActive,
            issue && styles.nodeError,
          )}
          onClick={() => setEditing({ stageId, job })}
          onMouseEnter={() => setHovered(job.name)}
          onMouseLeave={() => setHovered(undefined)}
        >
          <Tooltip title={kindLabel}>
            <span className={styles.nodeIcon}>
              {job.uses ? <RocketOutlined /> : <CodeOutlined />}
            </span>
          </Tooltip>
          <span className={styles.nodeName} title={job.name}>
            {job.name}
          </span>
          <span className={cx(styles.nodeMeta, styles.nodeKind)}>
            {job.uses
              ? kindLabel
              : t('pages.cicd.editor.job.stepCount', {
                  n: job.steps?.length ?? 0,
                })}
          </span>
          {!follower && job.needs?.length ? (
            <Tooltip
              title={t('pages.cicd.editor.job.needs.badge', {
                names: job.needs.join('、'),
              })}
            >
              <BranchesOutlined className={styles.nodeBadge} />
            </Tooltip>
          ) : null}
          {job.strategy && (
            <Tooltip
              title={t('pages.cicd.editor.matrix.badge', {
                dims: dims.join(' × ') || 'include',
              })}
            >
              <AppstoreOutlined className={styles.nodeBadge} />
            </Tooltip>
          )}
          {issue && (
            <Tooltip title={issue}>
              <ExclamationCircleFilled className={styles.nodeIssue} />
            </Tooltip>
          )}
        </span>
        {!readOnly && (
          <button
            type="button"
            title={t('common.action.delete')}
            className={styles.nodeRemove}
            onClick={() => removeJob(job)}
          >
            <CloseOutlined />
          </button>
        )}
      </span>
    );
  };

  return (
    <div>
      <SettingsPanel
        value={model}
        disabled={readOnly}
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        onChange={updateSettings}
      />
      {!readOnly && (issueCount > 0 || parsed.hasComments) && (
        <div className={styles.canvasHead}>
          {parsed.hasComments && (
            <span className={styles.canvasNote}>
              {t('pages.cicd.editor.comments')}
            </span>
          )}
          {issueCount > 0 && (
            <span>
              <ExclamationCircleFilled />{' '}
              {t('pages.cicd.editor.issues', { n: issueCount })}
            </span>
          )}
        </div>
      )}
      <div className={styles.canvas}>
        <div className={cx(styles.stage, styles.stageSource)}>
          <div className={styles.stageHead}>
            {t('pages.cicd.editor.source')}
          </div>
          <div className={styles.rows}>
            <div className={cx(styles.row, styles.rowPlain)}>
              <span
                className={cx(styles.node, settingsOpen && styles.nodeActive)}
                onClick={() => setSettingsOpen(!settingsOpen)}
              >
                <ThunderboltOutlined />
                <span className={styles.nodeName}>
                  {triggers.join(' / ') ||
                    t('pages.cicd.pipeline.trigger.none')}
                </span>
              </span>
            </div>
          </div>
        </div>
        {model.stages.map((stage, si) => (
          <div key={stage.id} className={styles.stage}>
            {!readOnly && (
              <Tooltip title={t('pages.cicd.editor.stage.insert')}>
                <button
                  type="button"
                  className={styles.insert}
                  onClick={() => insertStage(si)}
                >
                  <PlusOutlined />
                </button>
              </Tooltip>
            )}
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
              {!readOnly && (
                <span className={styles.stageTools}>
                  {iconButton(
                    <LeftOutlined />,
                    () => updateStages(move(model.stages, si, si - 1)),
                    si === 0,
                    false,
                    t('pages.cicd.editor.stage.moveLeft'),
                  )}
                  {iconButton(
                    <RightOutlined />,
                    () => updateStages(move(model.stages, si, si + 1)),
                    si === model.stages.length - 1,
                    false,
                    t('pages.cicd.editor.stage.moveRight'),
                  )}
                  {iconButton(
                    <DeleteOutlined />,
                    () => removeStage(stage),
                    false,
                    true,
                    t('common.action.delete'),
                  )}
                </span>
              )}
            </div>
            <div className={styles.rows}>
              {stage.lanes.map((lane, li) => (
                <div key={lane[0].id} className={styles.row}>
                  {lane.map((job, ji) => (
                    <Fragment key={job.id}>
                      {ji > 0 &&
                        !readOnly &&
                        serialButton({ stageId: stage.id, lane: li, at: ji })}
                      {jobNode(job, stage.id, ji > 0)}
                    </Fragment>
                  ))}
                  {!readOnly &&
                    serialButton(
                      { stageId: stage.id, lane: li, at: lane.length },
                      true,
                    )}
                  {!readOnly && stage.lanes.length > 1 && (
                    <span className={styles.rowTools}>
                      {iconButton(
                        <UpOutlined />,
                        () => moveLane(stage, li, li - 1),
                        li === 0,
                        false,
                        t('pages.cicd.editor.lane.moveUp'),
                      )}
                      {iconButton(
                        <DownOutlined />,
                        () => moveLane(stage, li, li + 1),
                        li === stage.lanes.length - 1,
                        false,
                        t('pages.cicd.editor.lane.moveDown'),
                      )}
                    </span>
                  )}
                </div>
              ))}
              {readOnly && stage.lanes.length === 0 && (
                <div className={cx(styles.row, styles.rowPlain)}>
                  <span className={cx(styles.node, styles.nodeStatic)}>
                    <span className={styles.nodeMeta}>
                      {t('pages.cicd.editor.stage.empty')}
                    </span>
                  </span>
                </div>
              )}
              {!readOnly && (
                <div
                  className={cx(
                    styles.row,
                    stage.lanes.length > 0 &&
                      cx(styles.rowParallel, 'cicd-row-add'),
                  )}
                >
                  {addNode(
                    t(
                      stage.lanes.length > 0
                        ? 'pages.cicd.editor.job.parallel'
                        : 'pages.cicd.editor.job.new',
                    ),
                    { stageId: stage.id },
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {model.loose.length > 0 && (
          <div className={styles.stage}>
            <div className={styles.stageHead}>
              <Tooltip title={t('pages.cicd.editor.loose.tooltip')}>
                <span>{t('pages.cicd.editor.loose')}</span>
              </Tooltip>
            </div>
            <div className={styles.rows}>
              {model.loose.map((job) => (
                <div key={job.id} className={cx(styles.row, styles.rowLoose)}>
                  {jobNode(job, LOOSE)}
                </div>
              ))}
              {!readOnly && (
                <div
                  className={cx(
                    styles.row,
                    styles.rowLoose,
                    styles.rowParallel,
                  )}
                >
                  {addNode(t('pages.cicd.editor.job.new'), { stageId: LOOSE })}
                </div>
              )}
            </div>
          </div>
        )}
        {!readOnly && (
          <div className={cx(styles.stage, styles.stageGhost)}>
            <div className={styles.stageHead}>
              {t('pages.cicd.editor.stage.new')}
            </div>
            <div className={styles.rows}>
              <div className={cx(styles.row, styles.rowEnd)}>
                {addNode(t('pages.cicd.editor.job.new'), {
                  insertAt: model.stages.length,
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {editing && (
        <JobDrawer
          key={editing.job?.id ?? 'new'}
          job={editing.job}
          uses={editing.uses}
          custom={editing.custom}
          taken={jobNames(model).filter((n) => n !== editing.job?.name)}
          stageOptions={
            editing.insertAt !== undefined ? undefined : stageOptions
          }
          stageId={editing.stageId}
          needsOptions={needsOptions()}
          autoNeeds={autoNeeds}
          onClose={() => setEditing(undefined)}
          onSubmit={submitJob}
          onRemove={
            readOnly || !editing.job
              ? undefined
              : () => editing.job && removeJob(editing.job)
          }
        />
      )}
    </div>
  );
};
