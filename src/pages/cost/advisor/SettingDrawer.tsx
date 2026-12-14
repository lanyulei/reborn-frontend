/**
 * 到期与闲置的设置抽屉：到期提前天数、闲置观察天数、启用的类型、每日提醒与提醒对象，以及低利用率云主机的识别
 * （监控数据源、阈值、观察天数、表达式、主机标签）。全局一份，整体替换，保存带回读到的版本号（别人先改过时
 * 后端返回冲突，请求层提示刷新后重试）。
 * 提醒对象留空 = 交给通知路由「到期与闲置提醒」决定。启用「低利用率的云主机」必须选监控数据源。
 */
import {
  DrawerForm,
  ProFormCheckbox,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Col, Divider, Form } from 'antd';
import type React from 'react';
import { type UserOption, UserSelect } from '@/components/UserSelect';
import { FULL, HALF } from '@/constants/layout';
import {
  COST_FINDING_KIND_LOW_UTIL,
  COST_FINDING_KIND_META,
  COST_FINDING_KINDS,
  COST_LIMITS,
  COST_UTIL_DEFAULT_EXPR,
} from '@/features/cost/meta';
import { updateCostAdvisorSetting } from '@/services/cost/advisor';
import type {
  CostAdvisorSetting,
  CostFindingKind,
} from '@/services/cost/typings';
import { listDatasourceOptions } from '@/services/monitor/datasource';
import { useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { fetchCostUsers } from '../components/hooks';

interface SettingFormValues {
  expireDays?: string[];
  idleDays?: number;
  kinds?: CostFindingKind[];
  notify?: boolean;
  notifyUserIds?: string[];
  utilDatasourceId?: string;
  utilCpuPercent?: number;
  utilDays?: number;
  utilExpr?: string;
  utilLabel?: string;
}

const NO_USERS: UserOption[] = [];
const NO_DATASOURCES: { value: string; label: string }[] = [];

export const SettingDrawer: React.FC<{
  /** 打开抽屉前读到的设置 */
  setting: CostAdvisorSetting;
  onClose: () => void;
  onSaved: () => void;
}> = ({ setting, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const submitter = useSubmitter();
  const [form] = Form.useForm<SettingFormValues>();
  const kindOptions = useOptions(COST_FINDING_KIND_META, COST_FINDING_KINDS);
  const kinds = Form.useWatch('kinds', form);
  const lowUtilOn = (kinds ?? []).includes(COST_FINDING_KIND_LOW_UTIL);
  // 接口只给提醒对象的 ID：先取一批候选用来回显名字（不在这一批里的显示 ID）
  const { data: knownUsers = NO_USERS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'advisor-user-candidates'],
    queryFn: () => fetchCostUsers('').catch(() => NO_USERS),
    enabled: (setting.notifyUserIds?.length ?? 0) > 0,
  });
  // 监控数据源下拉：取不到（没有监控数据源的查看权限）时仍能保留已选的 ID
  const { data: datasources = NO_DATASOURCES } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'advisor-datasources'],
    queryFn: () =>
      listDatasourceOptions(true)
        .then((res) =>
          (res.items ?? []).map((item) => ({
            value: item.id,
            label: item.name,
          })),
        )
        .catch(() => NO_DATASOURCES),
  });
  const datasourceOptions =
    setting.utilDatasourceId &&
    !datasources.some((item) => item.value === setting.utilDatasourceId)
      ? [
          { value: setting.utilDatasourceId, label: setting.utilDatasourceId },
          ...datasources,
        ]
      : datasources;

  return (
    <DrawerForm<SettingFormValues>
      title={t('pages.cost.advisor.setting.title')}
      form={form}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={{
        expireDays: (setting.expireDays ?? []).map(String),
        idleDays: setting.idleDays ?? 0,
        kinds: setting.kinds ?? [],
        notify: setting.notify ?? false,
        notifyUserIds: setting.notifyUserIds ?? [],
        utilDatasourceId: setting.utilDatasourceId || undefined,
        utilCpuPercent: setting.utilCpuPercent || 10,
        utilDays: setting.utilDays || 7,
        utilExpr: setting.utilExpr ?? '',
        utilLabel: setting.utilLabel || 'instance',
      }}
      submitter={submitter.save}
      onFinish={async (values) => {
        await updateCostAdvisorSetting({
          expireDays: (values.expireDays ?? [])
            .map(Number)
            .sort((a, b) => b - a),
          idleDays: values.idleDays ?? 0,
          kinds: values.kinds ?? [],
          notify: values.notify ?? false,
          notifyUserIds: values.notifyUserIds ?? [],
          utilDatasourceId: values.utilDatasourceId ?? '',
          utilCpuPercent: values.utilCpuPercent ?? 10,
          utilDays: values.utilDays ?? 7,
          utilExpr: values.utilExpr?.trim() ?? '',
          utilLabel: values.utilLabel?.trim() || 'instance',
          version: setting.version ?? '0',
        });
        message.success(t('common.msg.saved'));
        onSaved();
        return true;
      }}
    >
      <ProFormCheckbox.Group
        name="kinds"
        label={t('pages.cost.advisor.setting.kinds')}
        colProps={FULL}
        tooltip={t('pages.cost.advisor.setting.kinds.tooltip')}
        options={kindOptions}
      />
      <ProFormSelect
        name="expireDays"
        label={t('pages.cost.advisor.setting.expireDays')}
        colProps={HALF}
        mode="tags"
        tooltip={t('pages.cost.advisor.setting.expireDays.tooltip')}
        placeholder={t('pages.cost.advisor.setting.expireDays.placeholder')}
        fieldProps={{
          open: false,
          suffix: null,
          tokenSeparators: [',', '，', ' '],
          maxCount: COST_LIMITS.advisorExpireDays,
        }}
        rules={[
          {
            validator: (_: unknown, value?: string[]) => {
              const list = value ?? [];
              const valid =
                list.length >= 1 &&
                list.length <= COST_LIMITS.advisorExpireDays &&
                list.every(
                  (item) =>
                    /^\d+$/.test(item) &&
                    Number(item) >= 1 &&
                    Number(item) <= COST_LIMITS.advisorDaysMax,
                ) &&
                // "7" 与 "07" 是同一档
                new Set(list.map(Number)).size === list.length;
              return valid
                ? Promise.resolve()
                : Promise.reject(
                    new Error(
                      t('pages.cost.advisor.setting.expireDays.rule', {
                        count: COST_LIMITS.advisorExpireDays,
                        max: COST_LIMITS.advisorDaysMax,
                      }),
                    ),
                  );
            },
          },
        ]}
      />
      <ProFormDigit
        name="idleDays"
        label={t('pages.cost.advisor.setting.idleDays')}
        colProps={HALF}
        tooltip={t('pages.cost.advisor.setting.idleDays.tooltip')}
        min={0}
        max={COST_LIMITS.advisorDaysMax}
        fieldProps={{ precision: 0 }}
        rules={[
          {
            required: true,
            message: t('pages.cost.advisor.setting.idleDays.rule', {
              max: COST_LIMITS.advisorDaysMax,
            }),
          },
        ]}
      />
      <ProFormSwitch
        name="notify"
        label={t('pages.cost.advisor.setting.notify')}
        colProps={FULL}
        tooltip={t('pages.cost.advisor.setting.notify.tooltip')}
      />
      <Col span={24}>
        <Form.Item
          name="notifyUserIds"
          label={t('pages.cost.advisor.setting.notifyUsers')}
          tooltip={t('pages.cost.advisor.setting.notifyUsers.tooltip')}
        >
          <UserSelect
            // 候选回来后重建一次：已选项的名字才会从 ID 换成显示名
            key={knownUsers.length}
            multiple
            maxCount={COST_LIMITS.advisorNotifyUsers}
            fetchUsers={fetchCostUsers}
            knownUsers={knownUsers}
            placeholder={t('pages.cost.budget.form.notifyUsers.placeholder')}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Divider titlePlacement="start" plain>
          {t('pages.cost.advisor.setting.util.title')}
        </Divider>
      </Col>
      <ProFormSelect
        name="utilDatasourceId"
        label={t('pages.cost.advisor.setting.util.datasource')}
        colProps={HALF}
        tooltip={t('pages.cost.advisor.setting.util.datasource.tooltip')}
        placeholder={t(
          'pages.cost.advisor.setting.util.datasource.placeholder',
        )}
        options={datasourceOptions}
        fieldProps={{ allowClear: true, showSearch: true }}
        dependencies={['kinds']}
        rules={[
          {
            validator: (_: unknown, value?: string) =>
              lowUtilOn && !value
                ? Promise.reject(
                    new Error(
                      t('pages.cost.advisor.setting.util.datasource.rule'),
                    ),
                  )
                : Promise.resolve(),
          },
        ]}
      />
      <ProFormDigit
        name="utilCpuPercent"
        label={t('pages.cost.advisor.setting.util.percent')}
        colProps={{ span: 6 }}
        tooltip={t('pages.cost.advisor.setting.util.percent.tooltip')}
        min={1}
        max={COST_LIMITS.utilPercentMax}
        fieldProps={{ precision: 0, suffix: '%' }}
        rules={[{ required: true }]}
      />
      <ProFormDigit
        name="utilDays"
        label={t('pages.cost.advisor.setting.util.days')}
        colProps={{ span: 6 }}
        tooltip={t('pages.cost.advisor.setting.util.days.tooltip')}
        min={1}
        max={COST_LIMITS.utilDaysMax}
        fieldProps={{ precision: 0 }}
        rules={[{ required: true }]}
      />
      <ProFormTextArea
        name="utilExpr"
        label={t('pages.cost.advisor.setting.util.expr')}
        colProps={FULL}
        tooltip={t('pages.cost.advisor.setting.util.expr.tooltip')}
        placeholder={COST_UTIL_DEFAULT_EXPR}
        fieldProps={{ rows: 2, maxLength: COST_LIMITS.utilExprMax }}
      />
      <ProFormText
        name="utilLabel"
        label={t('pages.cost.advisor.setting.util.label')}
        colProps={HALF}
        tooltip={t('pages.cost.advisor.setting.util.label.tooltip')}
        fieldProps={{ maxLength: COST_LIMITS.utilLabelMax }}
        rules={[
          {
            pattern: /^([A-Za-z_][A-Za-z0-9_]*)?$/,
            message: t('pages.cost.advisor.setting.util.label.rule'),
          },
        ]}
      />
    </DrawerForm>
  );
};

export default SettingDrawer;
