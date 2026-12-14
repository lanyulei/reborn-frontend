/**
 * 费用异常的设置抽屉：是否检测、检测的维度、基线天数、阈值百分比、最低差额、提醒与提醒对象。全局一份，整体替换，
 * 保存带回读到的版本号（别人先改过时后端返回冲突，请求层提示刷新后重试）。
 * 提醒对象留空 = 交给通知路由「费用异常提醒」决定。
 */
import {
  DrawerForm,
  ProFormCheckbox,
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Col, Form } from 'antd';
import type React from 'react';
import { type UserOption, UserSelect } from '@/components/UserSelect';
import { FULL, HALF } from '@/constants/layout';
import {
  COST_ANOMALY_DIM_META,
  COST_ANOMALY_DIMS,
  COST_LIMITS,
} from '@/features/cost/meta';
import { updateCostAnomalySetting } from '@/services/cost/anomaly';
import type {
  CostAnomalyDim,
  CostAnomalySetting,
} from '@/services/cost/typings';
import { useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { fetchCostUsers } from '../components/hooks';

interface SettingFormValues {
  enabled?: boolean;
  dims?: CostAnomalyDim[];
  baselineDays?: number;
  thresholdPercent?: number;
  minAmount?: string;
  notify?: boolean;
  notifyUserIds?: string[];
}

const AMOUNT_PATTERN = /^\d{1,12}(\.\d{1,6})?$/;
const NO_USERS: UserOption[] = [];

export const SettingDrawer: React.FC<{
  /** 打开抽屉前读到的设置 */
  setting: CostAnomalySetting;
  onClose: () => void;
  onSaved: () => void;
}> = ({ setting, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const submitter = useSubmitter();
  const dimOptions = useOptions(COST_ANOMALY_DIM_META, COST_ANOMALY_DIMS);
  // 接口只给提醒对象的 ID：先取一批候选用来回显名字（不在这一批里的显示 ID）
  const { data: knownUsers = NO_USERS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'anomaly-user-candidates'],
    queryFn: () => fetchCostUsers('').catch(() => NO_USERS),
    enabled: (setting.notifyUserIds?.length ?? 0) > 0,
  });

  return (
    <DrawerForm<SettingFormValues>
      title={t('pages.cost.anomaly.setting.title')}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={{
        enabled: setting.enabled ?? false,
        dims: setting.dims ?? [],
        baselineDays: setting.baselineDays ?? COST_LIMITS.anomalyBaselineMin,
        thresholdPercent:
          setting.thresholdPercent ?? COST_LIMITS.anomalyThresholdMin,
        minAmount: setting.minAmount ?? '0',
        notify: setting.notify ?? false,
        notifyUserIds: setting.notifyUserIds ?? [],
      }}
      submitter={submitter.save}
      onFinish={async (values) => {
        await updateCostAnomalySetting({
          enabled: values.enabled ?? false,
          dims: values.dims ?? [],
          baselineDays: values.baselineDays ?? COST_LIMITS.anomalyBaselineMin,
          thresholdPercent:
            values.thresholdPercent ?? COST_LIMITS.anomalyThresholdMin,
          minAmount: (values.minAmount ?? '0').trim(),
          notify: values.notify ?? false,
          notifyUserIds: values.notifyUserIds ?? [],
          version: setting.version ?? '0',
        });
        message.success(t('common.msg.saved'));
        onSaved();
        return true;
      }}
    >
      <ProFormSwitch
        name="enabled"
        label={t('pages.cost.anomaly.setting.enabled')}
        colProps={FULL}
        tooltip={t('pages.cost.anomaly.setting.enabled.tooltip')}
      />
      <ProFormCheckbox.Group
        name="dims"
        label={t('pages.cost.anomaly.setting.dims')}
        colProps={FULL}
        tooltip={t('pages.cost.anomaly.setting.dims.tooltip')}
        options={dimOptions}
      />
      <ProFormDigit
        name="baselineDays"
        label={t('pages.cost.anomaly.setting.baselineDays')}
        colProps={HALF}
        tooltip={t('pages.cost.anomaly.setting.baselineDays.tooltip')}
        min={COST_LIMITS.anomalyBaselineMin}
        max={COST_LIMITS.anomalyBaselineMax}
        fieldProps={{ precision: 0 }}
        rules={[
          {
            required: true,
            message: t('pages.cost.anomaly.setting.range.rule', {
              min: COST_LIMITS.anomalyBaselineMin,
              max: COST_LIMITS.anomalyBaselineMax,
            }),
          },
        ]}
      />
      <ProFormDigit
        name="thresholdPercent"
        label={t('pages.cost.anomaly.setting.thresholdPercent')}
        colProps={HALF}
        tooltip={t('pages.cost.anomaly.setting.thresholdPercent.tooltip')}
        min={COST_LIMITS.anomalyThresholdMin}
        max={COST_LIMITS.anomalyThresholdMax}
        fieldProps={{ precision: 0, suffix: '%' }}
        rules={[
          {
            required: true,
            message: t('pages.cost.anomaly.setting.range.rule', {
              min: COST_LIMITS.anomalyThresholdMin,
              max: COST_LIMITS.anomalyThresholdMax,
            }),
          },
        ]}
      />
      <ProFormText
        name="minAmount"
        label={t('pages.cost.anomaly.setting.minAmount')}
        colProps={HALF}
        tooltip={t('pages.cost.anomaly.setting.minAmount.tooltip')}
        rules={[
          {
            validator: (_: unknown, value?: string) =>
              AMOUNT_PATTERN.test((value ?? '').trim())
                ? Promise.resolve()
                : Promise.reject(
                    new Error(t('pages.cost.anomaly.setting.minAmount.rule')),
                  ),
          },
        ]}
      />
      <ProFormSwitch
        name="notify"
        label={t('pages.cost.anomaly.setting.notify')}
        colProps={HALF}
        tooltip={t('pages.cost.anomaly.setting.notify.tooltip')}
      />
      <Col span={24}>
        <Form.Item
          name="notifyUserIds"
          label={t('pages.cost.advisor.setting.notifyUsers')}
          tooltip={t('pages.cost.anomaly.setting.notifyUsers.tooltip')}
        >
          <UserSelect
            // 候选回来后重建一次：已选项的名字才会从 ID 换成显示名
            key={knownUsers.length}
            multiple
            maxCount={COST_LIMITS.anomalyNotifyUsers}
            fetchUsers={fetchCostUsers}
            knownUsers={knownUsers}
            placeholder={t('pages.cost.budget.form.notifyUsers.placeholder')}
          />
        </Form.Item>
      </Col>
    </DrawerForm>
  );
};

export default SettingDrawer;
