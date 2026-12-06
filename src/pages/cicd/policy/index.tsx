/**
 * 交付策略（/cicd/policy，管理端）：近 7 天拦截 / 提示 / 豁免统计与趋势 + 策略列表（规则类型 / 范围 / 模式 /
 * 启用筛选；30 天命中数），新建 / 编辑 / 删除 / 试运行切换。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import { Alert, App, Card, Tag } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { DailyBars } from '@/components/Charts/DailyBars';
import { RouteTabsPage } from '@/components/RouteTabs';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { formatTime, num } from '@/features/cicd/format';
import { ADMIN_TABS } from '@/features/cicd/groups';
import { CICD_LIMITS } from '@/features/cicd/meta';
import {
  POLICY_KIND_META,
  POLICY_SCOPE_META,
} from '@/features/cicd/policyMeta';
import { PolicyModeTag, PolicyScopeText } from '@/features/cicd/policyTags';
import { useCicdStyles } from '@/features/cicd/styles';
import { StatTile } from '@/features/monitor/stats/StatTile';
import { useStatsStyles } from '@/features/monitor/stats/styles';
import {
  deleteCicdPolicy,
  getCicdPolicyStats,
  listCicdPolicies,
  updateCicdPolicy,
} from '@/services/cicd/policy';
import type {
  CicdPolicy,
  PolicyKind,
  PolicyScope,
} from '@/services/cicd/typingsPolicy';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { parseBoolParam, toTableResult } from '@/utils/table';
import { PolicyDrawer } from './PolicyDrawer';

const TREND_DAYS = 7;

/** 顶部统计：期间合计 + 按天趋势；功能开关关闭时提示 */
const PolicyStats: React.FC<{ reloadKey: number }> = ({ reloadKey }) => {
  const t = useT();
  const { styles } = useStatsStyles();
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'policy-stats', TREND_DAYS, reloadKey],
    queryFn: () => getCicdPolicyStats({ days: TREND_DAYS }, { silent: true }),
  });
  const stats = useLastDefined(query.data);
  if (!stats) return null;
  const trend = (stats.trend ?? []).map((p) => ({
    day: p.day,
    blocked: num(p.blocked),
    audited: num(p.audited),
    exempted: num(p.exempted),
  }));
  return (
    <>
      {stats.featureEnabled === false && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.cicd.policy.featureDisabled')}
          description={t('pages.cicd.policy.featureDisabled.description')}
        />
      )}
      <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
        <StatTile
          label={t('pages.cicd.policy.stats.blocked')}
          value={num(stats.blocked)}
          tone={num(stats.blocked) > 0 ? 'error' : undefined}
          tooltip={t('pages.cicd.policy.stats.period', { n: TREND_DAYS })}
        />
        <StatTile
          label={t('pages.cicd.policy.stats.audited')}
          value={num(stats.audited)}
          tone={num(stats.audited) > 0 ? 'warning' : undefined}
          tooltip={t('pages.cicd.policy.stats.period', { n: TREND_DAYS })}
        />
        <StatTile
          label={t('pages.cicd.policy.stats.exempted')}
          value={num(stats.exempted)}
          tooltip={t('pages.cicd.policy.stats.period', { n: TREND_DAYS })}
        />
        <StatTile
          label={t('pages.cicd.policy.stats.activeExemptions')}
          value={stats.activeExemptions ?? 0}
        />
      </div>
      <Card
        variant="outlined"
        title={t('pages.cicd.policy.stats.trend')}
        style={{ marginBottom: 16 }}
      >
        <DailyBars
          points={trend}
          titleKey="pages.cicd.policy.stats.trend"
          barWidth={{ ratio: 0.6, max: 24 }}
          barGap={2}
          height={200}
          series={[
            {
              key: 'blocked',
              labelKey: 'enum.cicd.hitResult.blocked',
              color: 'colorError',
            },
            {
              key: 'audited',
              labelKey: 'enum.cicd.hitResult.audited',
              color: 'colorPrimary',
            },
            {
              key: 'exempted',
              labelKey: 'enum.cicd.hitResult.exempted',
              color: 'colorPrimaryBorder',
            },
          ]}
        />
      </Card>
    </>
  );
};

const PolicyList: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const kindText = useEnumText(POLICY_KIND_META);
  const kindEnum = useValueEnum(POLICY_KIND_META);
  const scopeEnum = useValueEnum(POLICY_SCOPE_META);
  const [formRow, setFormRow] = useState<CicdPolicy | null | undefined>(
    undefined,
  );
  const [statsKey, setStatsKey] = useState(0);
  const reload = () => {
    actionRef.current?.reload();
    setStatsKey((k) => k + 1);
  };
  const canEdit = has('cicd.policy.edit');

  const toggleMode = async (record: CicdPolicy) => {
    const mode = record.spec.mode === 'audit' ? 'enforce' : 'audit';
    await updateCicdPolicy(record.id, {
      spec: { ...record.spec, mode },
      version: record.version,
    });
    message.success(t('common.msg.saved'));
    reload();
  };

  const columns: ProColumns<CicdPolicy>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { maxLength: CICD_LIMITS.keywordMax },
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, r) => (
        <div>
          <Link to={`/cicd/policy/${r.id}`} className={styles.cellTitle}>
            {r.spec.name}
          </Link>
          {r.spec.description && (
            <div className={styles.cellSub}>{r.spec.description}</div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.policy.column.kind'),
      dataIndex: 'kind',
      valueType: 'select',
      valueEnum: kindEnum,
      width: 130,
      render: (_, r) => <Tag>{kindText(r.spec.kind)}</Tag>,
    },
    {
      title: t('pages.cicd.policy.column.scope'),
      dataIndex: 'scope',
      valueType: 'select',
      valueEnum: scopeEnum,
      width: 140,
      render: (_, r) => (
        <PolicyScopeText spec={r.spec} projectName={r.projectName} />
      ),
    },
    {
      title: t('pages.cicd.policy.column.mode'),
      dataIndex: ['spec', 'mode'],
      search: false,
      width: 100,
      render: (_, r) => <PolicyModeTag mode={r.spec.mode} />,
    },
    {
      title: t('common.column.enabled'),
      dataIndex: 'enabled',
      valueType: 'select',
      valueEnum: {
        true: { text: t('enum.enabled.true'), status: 'Success' },
        false: { text: t('enum.enabled.false'), status: 'Default' },
      },
      width: 90,
      render: (_, r) =>
        r.spec.enabled === false ? (
          <Tag>{t('enum.enabled.false')}</Tag>
        ) : (
          <Tag color="success">{t('enum.enabled.true')}</Tag>
        ),
    },
    {
      title: t('pages.cicd.policy.column.hits30d'),
      dataIndex: 'blocked30d',
      search: false,
      width: 200,
      render: (_, r) => (
        <span className={styles.tabular}>
          {t('pages.cicd.policy.column.hits30d.value', {
            blocked: num(r.blocked30d),
            audited: num(r.audited30d),
            exempted: num(r.exempted30d),
          })}
        </span>
      ),
    },
    {
      title: t('pages.cicd.policy.column.activeExemptions'),
      dataIndex: 'activeExemptions',
      search: false,
      width: 90,
      render: (_, r) => r.activeExemptions ?? 0,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 200,
      render: (_, record) => {
        const actions: React.ReactNode[] = [
          <Link key="view" to={`/cicd/policy/${record.id}`}>
            {t('common.action.view')}
          </Link>,
        ];
        if (canEdit) {
          actions.push(
            <a key="edit" onClick={() => setFormRow(record)}>
              {t('common.action.edit')}
            </a>,
            <ConfirmLink
              key="mode"
              title={t(
                record.spec.mode === 'audit'
                  ? 'pages.cicd.policy.toggle.enforce.title'
                  : 'pages.cicd.policy.toggle.audit.title',
                { name: record.spec.name },
              )}
              description={t(
                record.spec.mode === 'audit'
                  ? 'pages.cicd.policy.toggle.enforce.description'
                  : 'pages.cicd.policy.toggle.audit.description',
              )}
              onConfirm={() => toggleMode(record)}
            >
              {t(
                record.spec.mode === 'audit'
                  ? 'pages.cicd.policy.toggle.enforce'
                  : 'pages.cicd.policy.toggle.audit',
              )}
            </ConfirmLink>,
            <DeleteConfirmLink
              key="delete"
              title={t('pages.cicd.policy.delete.title', {
                name: record.spec.name,
              })}
              description={t('pages.cicd.policy.delete.description')}
              onConfirm={async () => {
                await deleteCicdPolicy(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <RouteTabsPage tabs={ADMIN_TABS}>
      <PolicyStats reloadKey={statsKey} />
      <ProTable<CicdPolicy>
        cardBordered
        headerTitle={
          canEdit && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.policy.create')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (p) =>
          toTableResult(
            await listCicdPolicies({
              page: p.current,
              pageSize: p.pageSize,
              keyword: p.keyword || undefined,
              kind: (p.kind as PolicyKind) || undefined,
              scope: (p.scope as PolicyScope) || undefined,
              enabled: parseBoolParam(p.enabled),
            }),
          )
        }
      />
      {formRow !== undefined && (
        <PolicyDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={() => {
            setFormRow(undefined);
            reload();
          }}
        />
      )}
    </RouteTabsPage>
  );
};

export default PolicyList;
