/**
 * 作业图：按阶段分列、列内按定义顺序排作业卡；每张卡显示状态、耗时与步骤进度条。
 * 既用于流水线编辑器的结构预览（没有运行状态，只看定义），也用于运行详情（带状态，可点选作业）。
 */
import { Tag, Tooltip } from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import type {
  CicdJob,
  JobSpecJson,
  PipelineSpecJson,
} from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { formatDuration, secondsBetween } from './format';
import { useCicdStyles } from './styles';
import { JobStatusTag, useJobStatusColor } from './tags';

interface Column {
  key: string;
  title: string;
  jobs: JobSpecJson[];
}

/** 一列里的一项：普通作业，或同一个矩阵作业（matrix_of 相同）展开出的全部组合 */
interface Item {
  matrixOf?: string;
  jobs: JobSpecJson[];
}

const groupMatrix = (
  jobs: JobSpecJson[],
  byName: Map<string, CicdJob>,
): Item[] => {
  const items: Item[] = [];
  const groups = new Map<string, Item>();
  for (const job of jobs) {
    const of = job.matrix_of || byName.get(job.name)?.matrixOf;
    if (!of) {
      items.push({ jobs: [job] });
      continue;
    }
    let group = groups.get(of);
    if (!group) {
      group = { matrixOf: of, jobs: [] };
      groups.set(of, group);
      items.push(group);
    }
    group.jobs.push(job);
  }
  return items;
};

/** 没有阶段名的作业按 needs 的深度分层 */
const layoutColumns = (jobs: JobSpecJson[], noStage: string): Column[] => {
  const byName = new Map(jobs.map((job) => [job.name, job]));
  const depth = new Map<string, number>();
  const visit = (job: JobSpecJson, seen: Set<string>): number => {
    const cached = depth.get(job.name);
    if (cached !== undefined) return cached;
    if (seen.has(job.name)) return 0;
    seen.add(job.name);
    let d = 0;
    for (const need of job.needs ?? []) {
      const dep = byName.get(need);
      if (dep) d = Math.max(d, visit(dep, seen) + 1);
    }
    depth.set(job.name, d);
    return d;
  };
  for (const job of jobs) visit(job, new Set());
  const columns = new Map<string, Column>();
  const order: string[] = [];
  for (const job of jobs) {
    const key = job.stage ? `s:${job.stage}` : `d:${depth.get(job.name) ?? 0}`;
    let column = columns.get(key);
    if (!column) {
      column = { key, title: job.stage || noStage, jobs: [] };
      columns.set(key, column);
      order.push(key);
    }
    column.jobs.push(job);
  }
  // 阶段列在前、保持定义顺序；按深度分的列在后、按深度排（比较器对任意两列都有确定结果）
  const rank = (key: string) => (key.startsWith('s:') ? 0 : 1);
  return order
    .map((key) => columns.get(key) as Column)
    .sort((a, b) => {
      const ra = rank(a.key);
      const rb = rank(b.key);
      if (ra !== rb) return ra - rb;
      if (ra === 1) return Number(a.key.slice(2)) - Number(b.key.slice(2));
      return order.indexOf(a.key) - order.indexOf(b.key);
    });
};

export const PipelineGraph: React.FC<{
  spec?: PipelineSpecJson;
  /** 运行态的作业（按名字匹配）；没有即只画定义 */
  jobs?: CicdJob[];
  selected?: string;
  onSelect?: (job: CicdJob | undefined, spec: JobSpecJson) => void;
  now?: number;
}> = ({ spec, jobs, selected, onSelect, now = Date.now() }) => {
  const t = useT();
  const { styles, cx } = useCicdStyles();
  const color = useJobStatusColor();
  const byName = useMemo(
    () => new Map((jobs ?? []).map((job) => [job.name, job])),
    [jobs],
  );
  const columns = useMemo(
    () => layoutColumns(spec?.jobs ?? [], t('pages.cicd.graph.noStage')),
    [spec, t],
  );
  if (columns.length === 0) {
    return <div className={styles.hint}>{t('pages.cicd.graph.empty')}</div>;
  }
  const card = (jobSpec: JobSpecJson, inMatrix = false) => {
    const job = byName.get(jobSpec.name);
    const duration = job
      ? secondsBetween(job.startTime, job.finishTime, now)
      : undefined;
    const platform = (jobSpec.kind ?? 1) === 2;
    return (
      <Tooltip
        key={jobSpec.name}
        title={
          jobSpec.needs?.length
            ? t('pages.cicd.graph.needs', {
                needs: jobSpec.needs.join(', '),
              })
            : undefined
        }
      >
        <div
          className={cx(
            styles.jobCard,
            selected === jobSpec.name && styles.jobCardActive,
          )}
          onClick={() => onSelect?.(job, jobSpec)}
        >
          <div className={styles.jobCardHead}>
            {inMatrix ? (
              <span className={styles.matrixTags} title={jobSpec.name}>
                {Object.entries(jobSpec.matrix ?? job?.matrix ?? {}).map(
                  ([k, v]) => (
                    <Tooltip key={k} title={k}>
                      <Tag>{v}</Tag>
                    </Tooltip>
                  ),
                )}
              </span>
            ) : (
              <span className={styles.jobName}>{jobSpec.name}</span>
            )}
            {job && <JobStatusTag status={job.status} />}
          </div>
          <div className={styles.jobMeta}>
            {platform
              ? t('pages.cicd.graph.platform', {
                  uses: jobSpec.uses ?? '',
                })
              : t('pages.cicd.graph.steps', {
                  n: jobSpec.steps?.length ?? 0,
                })}
            {duration !== undefined && job?.startTime
              ? ` · ${formatDuration(duration, t)}`
              : ''}
            {job && (job.attempt ?? 1) > 1
              ? ` · ${t('pages.cicd.graph.attempt', { n: job.attempt })}`
              : ''}
          </div>
          {!platform && (jobSpec.steps?.length ?? 0) > 0 && (
            <div className={styles.jobSteps}>
              {(jobSpec.steps ?? []).map((_, index) => {
                const st = job?.steps?.[index];
                const stepColor =
                  st?.status === 2
                    ? color(5)
                    : st?.status === 3
                      ? color(6)
                      : st?.status === 1
                        ? color(3)
                        : undefined;
                return (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: 步骤按序号定位
                    key={index}
                    className={styles.jobStep}
                    style={stepColor ? { background: stepColor } : undefined}
                  />
                );
              })}
            </div>
          )}
        </div>
      </Tooltip>
    );
  };
  return (
    <div className={styles.graph}>
      {columns.map((column) => (
        <div key={column.key} className={styles.stage}>
          <div className={styles.stageTitle}>{column.title}</div>
          {groupMatrix(column.jobs, byName).map((item) => {
            if (!item.matrixOf) return card(item.jobs[0]);
            const states = item.jobs.map((j) => byName.get(j.name));
            const succeeded = states.filter((j) => j?.status === 5).length;
            return (
              <div key={`m:${item.matrixOf}`} className={styles.matrixGroup}>
                <div className={styles.matrixHead}>
                  <span className={styles.jobName} title={item.matrixOf}>
                    {item.matrixOf}
                  </span>
                  <span className={styles.jobMeta}>
                    {jobs
                      ? t('pages.cicd.matrix.progress', {
                          done: succeeded,
                          total: item.jobs.length,
                        })
                      : t('pages.cicd.matrix.count', { n: item.jobs.length })}
                  </span>
                </div>
                {item.jobs.map((j) => card(j, true))}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
