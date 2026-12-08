/**
 * 渐进式发布（Argo Rollouts）的共享展示件：策略 / 阶段标签、步骤文案。发布详情、发布列表、发布预览共用。
 */
import { Tag } from 'antd';
import type React from 'react';
import type { CicdRolloutStep } from '@/services/cicd/typingsRollout';
import { type Translate, useT } from '@/utils/i18n';
import { formatDuration, num } from './format';

/** 阶段 → 标签颜色；不在表里的取值原样显示 */
const ROLLOUT_PHASE_COLOR: Record<string, string> = {
  progressing: 'processing',
  paused: 'warning',
  healthy: 'success',
  degraded: 'error',
};

const STRATEGIES = new Set(['canary', 'bluegreen']);

/** Rollout 阶段标签（进行中 / 已暂停 / 健康 / 异常） */
export const RolloutPhaseTag: React.FC<{ phase?: string }> = ({ phase }) => {
  const t = useT();
  if (!phase) return null;
  const color = ROLLOUT_PHASE_COLOR[phase];
  return (
    <Tag color={color ?? 'default'} style={{ marginInlineEnd: 0 }}>
      {color ? t(`pages.cicd.rollout.phase.${phase}`) : phase}
    </Tag>
  );
};

/** 策略文案（灰度 / 蓝绿） */
export const rolloutStrategyText = (t: Translate, strategy?: string): string =>
  strategy && STRATEGIES.has(strategy)
    ? t(`pages.cicd.rollout.strategy.${strategy}`)
    : (strategy ?? '');

/** 策略标签 */
export const RolloutStrategyTag: React.FC<{ strategy?: string }> = ({
  strategy,
}) => {
  const t = useT();
  if (!strategy) return null;
  return (
    <Tag color="purple" style={{ marginInlineEnd: 0 }}>
      {rolloutStrategyText(t, strategy)}
    </Tag>
  );
};

/** 一个步骤的文案：流量 N% / 暂停 Ns / 等待人工推进 / 分析 / 其它 */
export const rolloutStepText = (
  t: Translate,
  step: CicdRolloutStep,
): string => {
  switch (step.kind) {
    case 'setWeight':
      return t('pages.cicd.rollout.step.setWeight', { n: step.weight ?? 0 });
    case 'pause': {
      const seconds = num(step.pauseSeconds);
      return seconds > 0
        ? t('pages.cicd.rollout.step.pause', {
            text: formatDuration(seconds, t),
          })
        : t('pages.cicd.rollout.step.pauseManual');
    }
    case 'analysis':
      return t('pages.cicd.rollout.step.analysis');
    default:
      return t('pages.cicd.rollout.step.other');
  }
};
