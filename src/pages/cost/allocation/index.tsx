/**
 * 分摊规则：决定账单里的每个资源归到哪个部门。规则按优先级（数字小的先匹配）逐条比对，第一条命中的生效；
 * 都不命中的是「未分摊」。规则增删改后后台自动把存量资源重算一遍，期间这里显示「正在应用」。至多 200 条，不分页。
 */
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { Alert, App, Space, Tag, Typography } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  COST_ALLOC_FIELD_META,
  COST_ALLOC_OP_META,
  COST_ALLOC_SHARE_MODE_META,
} from '@/features/cost/meta';
import {
  deleteCostAllocRule,
  listCostAllocRules,
  updateCostAllocRule,
} from '@/services/cost/allocation';
import type {
  CostAllocCondition,
  CostAllocRule,
  CostAllocRuleList,
} from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatNumber, formatTime } from '@/utils/format';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useCostAccounts } from '../components/hooks';
import { ToggleLink } from '../components/ToggleLink';
import { useCostStyles } from '../style';
import { PeriodsCard } from './PeriodsCard';
import { RuleDrawer } from './RuleDrawer';
import { UnallocatedCard } from './UnallocatedCard';

/** 规则正在应用时隔这么久刷新一次（毫秒） */
const APPLYING_POLL_MS = 5000;
/** 一个条件在列表里至多显示这么多个取值 */
const MAX_VALUE_TAGS = 5;
const NO_RULES: CostAllocRule[] = [];

const CostAllocationPage: React.FC = () => {
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const fieldText = useEnumText(COST_ALLOC_FIELD_META);
  const opText = useEnumText(COST_ALLOC_OP_META);
  const shareModeText = useEnumText(COST_ALLOC_SHARE_MODE_META);
  const canManage = has('cost.allocation.manage');
  // 未分摊分析只对持「查看全部成本」的人有意义（未分摊的部分不属于任何部门范围）
  const canViewAll = has('cost.overview.view_all');
  // 条件里的账单账号存的是 ID：有维护权限时取账号列表，用来显示名称与在表单里选择
  const accounts = useCostAccounts(canManage);
  const accountOptions = useMemo(
    () =>
      accounts.map((account) => ({
        value: account.id,
        label: account.spec.name,
      })),
    [accounts],
  );
  const accountNames = useMemo(
    () => new Map(accounts.map((account) => [account.id, account.spec.name])),
    [accounts],
  );

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<CostAllocRule | null | undefined>(
    undefined,
  );
  // 新建时预填的条件（来自未分摊分析）
  const [preset, setPreset] = useState<CostAllocCondition[]>();
  const openCreate = (conditions?: CostAllocCondition[]) => {
    setPreset(conditions);
    setFormRow(null);
  };

  // 失败时保留上一次的列表（请求层已提示）
  const {
    data: loaded,
    isFetching,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'alloc-rules'],
    queryFn: (): Promise<CostAllocRuleList> => listCostAllocRules(),
    refetchInterval: (query) =>
      query.state.data?.applying ? APPLYING_POLL_MS : false,
  });
  const data = useLastDefined(loaded);
  const reload = () => void refetch();

  const toggle = async (record: CostAllocRule, enabled: boolean) => {
    await updateCostAllocRule(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: CostAllocRule) => {
    await deleteCostAllocRule(record.id);
    message.success(t('common.msg.deleted'));
    reload();
  };

  const conditionTags = (cond: CostAllocCondition, index: number) => {
    const values = cond.values ?? [];
    return (
      <div key={index} className={styles.condRow}>
        <span className={styles.condLabel}>
          {fieldText(cond.field)}
          {cond.field === 'tag' && cond.key ? ` ${cond.key}` : ''}{' '}
          {opText(cond.op)}
        </span>
        {values.slice(0, MAX_VALUE_TAGS).map((value) => (
          <Tag key={value}>
            {cond.field === 'account'
              ? (accountNames.get(value) ?? value)
              : value}
          </Tag>
        ))}
        {values.length > MAX_VALUE_TAGS && (
          <Tag title={values.slice(MAX_VALUE_TAGS).join(', ')}>
            +{values.length - MAX_VALUE_TAGS}
          </Tag>
        )}
      </div>
    );
  };

  const columns: ProColumns<CostAllocRule>[] = [
    {
      title: t('pages.cost.alloc.column.priority'),
      dataIndex: ['spec', 'priority'],
      width: 90,
    },
    {
      title: t('pages.cost.alloc.column.name'),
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
      title: t('pages.cost.alloc.column.conditions'),
      dataIndex: ['spec', 'conditions'],
      render: (_, record) => (record.spec.conditions ?? []).map(conditionTags),
    },
    {
      title: t('pages.cost.alloc.column.dept'),
      dataIndex: 'deptName',
      render: (_, record) => {
        const mode = record.spec.shareMode ?? 0;
        if (mode === 0) {
          return (
            record.deptName || (
              <Typography.Text type="secondary">
                {t('pages.cost.alloc.deptDeleted')}
              </Typography.Text>
            )
          );
        }
        // 共享规则：列出各部门；固定比例带百分比，按比例只标方式
        const shares = record.spec.shares ?? [];
        const total = shares.reduce(
          (sum, share) => sum + (share.weight ?? 0),
          0,
        );
        return (
          <div>
            <Tag>{shareModeText(mode)}</Tag>
            {shares.map((share) => (
              <Tag key={share.deptId}>
                {share.deptName || t('pages.cost.alloc.deptDeleted')}
                {mode === 1 && total > 0
                  ? ` ${(((share.weight ?? 0) / total) * 100).toFixed(1)}%`
                  : ''}
              </Tag>
            ))}
          </div>
        );
      },
    },
    {
      title: t('pages.cost.alloc.column.resourceCount'),
      dataIndex: 'resourceCount',
      align: 'right',
      tooltip: t('pages.cost.alloc.column.resourceCount.tooltip'),
      renderText: (_, record) => formatNumber(record.resourceCount ?? 0),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      valueType: 'dateTime',
      width: 170,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 160,
      hideInTable: !canManage,
      render: (_, record) => [
        <a key="edit" onClick={() => setFormRow(record)}>
          {t('common.action.edit')}
        </a>,
        <ToggleLink
          key="toggle"
          enabled={record.spec.enabled ?? false}
          disableTitle={t('pages.cost.alloc.disable.title')}
          disableDescription={t('pages.cost.alloc.changeNote')}
          onToggle={(enabled) => toggle(record, enabled)}
        />,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cost.alloc.delete.title')}
          description={t('pages.cost.alloc.changeNote')}
          onConfirm={() => remove(record)}
        />,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      {data?.applying && (
        <Alert
          className={styles.notice}
          type="warning"
          showIcon
          title={t('pages.cost.alloc.applying')}
        />
      )}
      <ProTable<CostAllocRule>
        cardBordered
        headerTitle={
          <Space size={12}>
            {canManage && (
              <CreateButton onClick={() => openCreate()}>
                {t('pages.cost.alloc.create.title')}
              </CreateButton>
            )}
            <HintIcon title={t('pages.cost.alloc.intro.title')}>
              <ul>
                <li>{t('pages.cost.alloc.intro.match')}</li>
                <li>{t('pages.cost.alloc.intro.apply')}</li>
              </ul>
            </HintIcon>
            {/* 当前状态（未归属资源数、上次应用时间）是数据不是说明，留在外面一眼可见 */}
            <span className={styles.hint} style={{ fontWeight: 400 }}>
              {t('pages.cost.alloc.intro.state', {
                unallocated: formatNumber(data?.unallocatedResources ?? 0),
                time: formatTime(data?.appliedTime) || t('common.empty'),
              })}
            </span>
          </Space>
        }
        rowKey="id"
        search={false}
        pagination={false}
        loading={isFetching && !data}
        options={{ reload }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        dataSource={data?.items ?? NO_RULES}
        style={{ marginBottom: 16 }}
      />
      {canViewAll && (
        <div style={{ marginBottom: 16 }}>
          <UnallocatedCard
            canManage={canManage}
            appliedTime={data?.appliedTime}
            onCreateRule={openCreate}
          />
        </div>
      )}
      <PeriodsCard onChanged={reload} />
      {formRow !== undefined && (
        <RuleDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          preset={preset}
          accountOptions={accountOptions}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default CostAllocationPage;
