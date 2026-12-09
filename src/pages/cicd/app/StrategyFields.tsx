/**
 * 环境绑定抽屉 · 表单清单方式的渐进式发布策略：滚动 / 灰度（步骤列表）/ 蓝绿（自动切流、预览 Service）。
 * 选了灰度或蓝绿，发布时生成的是 Argo Rollouts 的 Rollout 而不是 Deployment。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
} from '@ant-design/pro-components';
import { Alert, Button, Col, Form, InputNumber, Select } from 'antd';
import type React from 'react';
import { HALF } from '@/constants/layout';
import { useCicdStyles } from '@/features/cicd/styles';
import type {
  DeployStrategy,
  DeployStrategyStep,
} from '@/services/cicd/typingsRollout';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';

/** 灰度步骤至多 20 步（与后端校验一致） */
const STEPS_MAX = 20;

/** 表单里的一步：设置流量（%）或暂停（秒，0 = 等待人工推进） */
export interface StepRow {
  kind: 'weight' | 'pause';
  value: number | null;
}

/** 表单里的策略取值（rolling 对应后端的空串） */
export type StrategyKindValue = 'rolling' | 'canary' | 'bluegreen';

export interface StrategyValues {
  strategyKind?: StrategyKindValue;
  strategySteps?: StepRow[];
  autoPromotion?: boolean;
  previewService?: boolean;
}

export const strategyToValues = (
  strategy?: DeployStrategy,
): StrategyValues => ({
  strategyKind: strategy?.kind || 'rolling',
  strategySteps: (strategy?.steps ?? []).map((s) =>
    s.setWeight !== undefined
      ? { kind: 'weight', value: s.setWeight }
      : { kind: 'pause', value: s.pauseSeconds ?? 0 },
  ),
  autoPromotion: strategy?.autoPromotion,
  previewService: strategy?.previewService,
});

export const valuesToStrategy = (
  values: StrategyValues,
): DeployStrategy | undefined => {
  if (values.strategyKind === 'canary') {
    return {
      kind: 'canary',
      steps: (values.strategySteps ?? []).map(
        (row): DeployStrategyStep =>
          row.kind === 'weight'
            ? { setWeight: row.value ?? 0 }
            : { pauseSeconds: row.value ?? 0 },
      ),
    };
  }
  if (values.strategyKind === 'bluegreen') {
    return {
      kind: 'bluegreen',
      autoPromotion: values.autoPromotion || undefined,
      previewService: values.previewService || undefined,
    };
  }
  return undefined;
};

/** 每步都填了值：流量 1-100，暂停 0-86400 秒 */
const validSteps = (rows?: StepRow[]): boolean =>
  (rows ?? []).every(
    (row) =>
      row.value !== null &&
      Number.isInteger(row.value) &&
      (row.kind === 'weight'
        ? row.value >= 1 && row.value <= 100
        : row.value >= 0 && row.value <= 86400),
  );

/** 灰度步骤列表（受控组件） */
const StepsEditor: React.FC<{
  value?: StepRow[];
  onChange?: (value: StepRow[]) => void;
}> = ({ value, onChange }) => {
  const t = useT();
  const rows = value ?? [];
  const update = (index: number, patch: Partial<StepRow>) =>
    onChange?.(
      rows.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );
  return (
    <div>
      {rows.map((row, index) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: 行无稳定标识，按位置编辑
          key={index}
          className="flex items-center gap-2 mb-2"
        >
          <Select
            placeholder={selectPlaceholder()}
            style={{ width: 140 }}
            value={row.kind}
            onChange={(kind) =>
              update(index, { kind, value: kind === 'weight' ? 20 : 0 })
            }
            options={[
              {
                value: 'weight',
                label: t('pages.cicd.rollout.form.step.weight'),
              },
              {
                value: 'pause',
                label: t('pages.cicd.rollout.form.step.pause'),
              },
            ]}
          />
          <InputNumber
            placeholder={inputPlaceholder()}
            style={{ width: 160 }}
            value={row.value}
            min={row.kind === 'weight' ? 1 : 0}
            max={row.kind === 'weight' ? 100 : 86400}
            precision={0}
            suffix={
              row.kind === 'weight'
                ? '%'
                : t('pages.cicd.rollout.form.step.seconds')
            }
            onChange={(v) =>
              update(index, { value: typeof v === 'number' ? v : null })
            }
          />
          <Button
            type="text"
            icon={<DeleteOutlined />}
            aria-label={t('common.action.remove')}
            onClick={() => onChange?.(rows.filter((_, i) => i !== index))}
          />
        </div>
      ))}
      <Button
        type="dashed"
        block
        icon={<PlusOutlined />}
        disabled={rows.length >= STEPS_MAX}
        onClick={() =>
          onChange?.([
            ...rows,
            // 流量与暂停交替着加，省一次切换
            rows[rows.length - 1]?.kind === 'weight'
              ? { kind: 'pause', value: 0 }
              : { kind: 'weight', value: 20 },
          ])
        }
      >
        {t('pages.cicd.rollout.form.step.add')}
      </Button>
    </div>
  );
};

/** 策略表单项（放在 grid 的 DrawerForm 里） */
export const StrategyFields: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  return (
    <>
      <ProFormSelect
        name="strategyKind"
        label={t('pages.cicd.rollout.form.strategy')}
        colProps={HALF}
        allowClear={false}
        options={[
          { value: 'rolling', label: t('pages.cicd.rollout.strategy.rolling') },
          { value: 'canary', label: t('pages.cicd.rollout.strategy.canary') },
          {
            value: 'bluegreen',
            label: t('pages.cicd.rollout.strategy.bluegreen'),
          },
        ]}
      />
      <ProFormDependency name={['strategyKind']}>
        {({ strategyKind }) => {
          if (strategyKind !== 'canary' && strategyKind !== 'bluegreen')
            return null;
          return (
            <>
              <Col span={24}>
                <Alert
                  type="info"
                  showIcon
                  title={t(`pages.cicd.rollout.form.hint.${strategyKind}`)}
                  description={t('pages.cicd.rollout.form.hint.common')}
                  style={{ marginBottom: 16 }}
                />
              </Col>
              {strategyKind === 'canary' ? (
                <Col span={24}>
                  <Form.Item
                    name="strategySteps"
                    label={t('pages.cicd.rollout.form.steps')}
                    extra={
                      <span className={styles.hint}>
                        {t('pages.cicd.rollout.form.steps.hint')}
                      </span>
                    }
                    rules={[
                      {
                        validator: (_, rows: StepRow[] | undefined) =>
                          validSteps(rows)
                            ? Promise.resolve()
                            : Promise.reject(
                                new Error(
                                  t('pages.cicd.rollout.form.steps.invalid'),
                                ),
                              ),
                      },
                    ]}
                  >
                    <StepsEditor />
                  </Form.Item>
                </Col>
              ) : (
                <>
                  <ProFormSwitch
                    name="autoPromotion"
                    label={t('pages.cicd.rollout.form.autoPromotion')}
                    tooltip={t('pages.cicd.rollout.form.autoPromotion.tooltip')}
                    colProps={HALF}
                  />
                  <ProFormSwitch
                    name="previewService"
                    label={t('pages.cicd.rollout.form.previewService')}
                    tooltip={t(
                      'pages.cicd.rollout.form.previewService.tooltip',
                    )}
                    colProps={HALF}
                  />
                </>
              )}
            </>
          );
        }}
      </ProFormDependency>
    </>
  );
};
