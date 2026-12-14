/**
 * 成本报告：按周或按月把一段时间的成本汇总发给指定的人。列表显示每个计划的周期、范围、币种、收件人数、最近发出的
 * 周期与下一次预计的发送日。报告计划是全局的管理视图：内容不按查看者的部门范围裁剪。至多 50 个，不分页。
 * 「立即发送」把最近一个已结束的周期现在发一遍，不影响例行发送。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { App, Tag, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  COST_REPORT_PERIOD_META,
  COST_REPORT_SCOPE_META,
} from '@/features/cost/meta';
import {
  deleteCostReportPlan,
  listCostReportPlans,
  sendCostReportPlan,
  updateCostReportPlan,
} from '@/services/cost/digest';
import type { CostReportPlan } from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { ToggleLink } from '../components/ToggleLink';
import { useCostStyles } from '../style';
import { PlanDrawer } from './PlanDrawer';

const CostDigestPage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const periodText = useEnumText(COST_REPORT_PERIOD_META);
  const scopeText = useEnumText(COST_REPORT_SCOPE_META);
  const canManage = has('cost.digest.manage');

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<CostReportPlan | null | undefined>(
    undefined,
  );
  const reload = () => actionRef.current?.reload();

  const toggle = async (record: CostReportPlan, enabled: boolean) => {
    await updateCostReportPlan(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: CostReportPlan) => {
    await deleteCostReportPlan(record.id);
    message.success(t('common.msg.deleted'));
    reload();
  };

  const send = async (record: CostReportPlan) => {
    const result = await sendCostReportPlan(record.id);
    message.success(
      t('pages.cost.digest.send.done', { period: result.periodText ?? '' }),
    );
    reload();
  };

  const columns: ProColumns<CostReportPlan>[] = [
    {
      title: t('pages.cost.budget.column.name'),
      dataIndex: ['spec', 'name'],
      render: (_, record) => (
        <div>
          {record.spec.name}
          {record.spec.description && (
            <div className={styles.sub} title={record.spec.description}>
              {record.spec.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cost.digest.column.period'),
      dataIndex: ['spec', 'period'],
      width: 90,
      render: (_, record) => periodText(record.spec.period),
    },
    {
      title: t('pages.cost.budget.column.scope'),
      dataIndex: ['spec', 'scopeKind'],
      render: (_, record) => {
        if (record.spec.scopeKind === 1) return scopeText(1);
        return (
          <>
            {scopeText(record.spec.scopeKind)}
            {' · '}
            {record.scopeName || (
              <Typography.Text type="secondary">
                {t('pages.cost.budget.scopeDeleted')}
              </Typography.Text>
            )}
          </>
        );
      },
    },
    {
      title: t('pages.cost.currency'),
      dataIndex: ['spec', 'currency'],
      width: 80,
    },
    {
      title: t('pages.cost.digest.column.recipients'),
      dataIndex: ['spec', 'recipientIds'],
      tooltip: t('pages.cost.digest.column.recipients.tooltip'),
      render: (_, record) => {
        const count = record.spec.recipientIds?.length ?? 0;
        return count > 0 ? (
          t('pages.cost.digest.recipients.count', { count })
        ) : (
          <Tag>{t('pages.cost.digest.recipients.route')}</Tag>
        );
      },
    },
    {
      title: t('pages.cost.digest.column.lastPeriod'),
      dataIndex: 'lastPeriod',
      render: (_, record) =>
        record.lastPeriod ? (
          <div>
            {record.lastPeriod}
            <div className={styles.sub}>{formatTime(record.lastSendTime)}</div>
          </div>
        ) : (
          <Typography.Text type="secondary">
            {t('pages.cost.digest.neverSent')}
          </Typography.Text>
        ),
    },
    {
      title: t('pages.cost.digest.column.next'),
      dataIndex: 'nextSendDay',
      tooltip: t('pages.cost.digest.column.next.tooltip'),
      render: (_, record) =>
        record.spec.enabled ? (
          <div>
            {record.nextSendDay}
            {record.nextPeriod && (
              <div className={styles.sub}>
                {t('pages.cost.digest.next.period', {
                  period: record.nextPeriod,
                })}
              </div>
            )}
          </div>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 220,
      hideInTable: !canManage,
      render: (_, record) => [
        <a key="edit" onClick={() => setFormRow(record)}>
          {t('common.action.edit')}
        </a>,
        <ConfirmLink
          key="send"
          title={t('pages.cost.digest.send.title', { name: record.spec.name })}
          description={t('pages.cost.digest.send.description')}
          onConfirm={() => send(record)}
        >
          {t('pages.cost.digest.action.send')}
        </ConfirmLink>,
        <ToggleLink
          key="toggle"
          enabled={record.spec.enabled ?? false}
          disableTitle={t('pages.cost.digest.disable.title')}
          disableDescription={t('pages.cost.digest.disable.description')}
          onToggle={(enabled) => toggle(record, enabled)}
        />,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cost.digest.delete.title')}
          description={t('pages.cost.digest.delete.description')}
          onConfirm={() => remove(record)}
        />,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CostReportPlan>
        cardBordered
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cost.digest.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={false}
        pagination={{ defaultPageSize: 20 }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async () => {
          const result = await listCostReportPlans();
          return { data: result.items ?? [], success: true };
        }}
      />
      {formRow !== undefined && (
        <PlanDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default CostDigestPage;
