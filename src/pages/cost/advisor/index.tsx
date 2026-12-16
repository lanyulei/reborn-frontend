/**
 * 到期与闲置：平台每小时扫描 CMDB 里的云上资源，列出包年包月即将到期（含已过期）的，以及连续闲置满观察天数的
 * （未挂载的云硬盘、未绑定的弹性公网 IP、已停机的云主机、监控里 CPU 长期很低的云主机），附账单里这个资源近 30 天的费用。
 * 数据范围由后端判定：没有「查看全部成本」的人只看到归属在本人部门名下的资源（restricted）。
 * 忽略 / 取消忽略、修改设置各有按钮权限。
 */
import { SettingOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { Link, useAccess } from '@umijs/max';
import { Alert, App, Button, Segmented, Space, Tag, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  StatBlock,
  StatFailures,
  useStatBlock,
} from '@/components/Stats/StatBlock';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import { formatAmount } from '@/features/cost/format';
import {
  COST_ADVISOR_MODEL_TEXT,
  COST_CHARGE_TYPE_TEXT,
  COST_FINDING_KIND_META,
  COST_IDLE_KINDS,
  COST_LIMITS,
} from '@/features/cost/meta';
import {
  CMDB_BUILTIN_PROVIDERS,
  isBuiltinProvider,
} from '@/services/cmdb/sync';
import {
  getCostAdvisorSetting,
  getCostFindingSummary,
  ignoreCostFinding,
  listCostFindings,
  restoreCostFinding,
} from '@/services/cost/advisor';
import { getCostErrorMessage } from '@/services/cost/request';
import type {
  CostAdvisorSetting,
  CostFinding,
  CostFindingCategory,
  CostFindingStatus,
  CostIdleKind,
} from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useOptions, useT } from '@/utils/i18n';
import { useCostStyles } from '../style';
import { SettingDrawer } from './SettingDrawer';

/** 到期时间在这么多天之内的用醒目颜色（与汇总里「7 天内到期」同一口径） */
const SOON_DAYS = 7;
/** 云厂商筛选项：CMDB 云采集的内置提供方，去掉不是云的虚拟化平台 */
const CLOUD_PROVIDERS = CMDB_BUILTIN_PROVIDERS.filter(
  (provider) => provider !== 'vmware',
);

const CostAdvisorPage: React.FC = () => {
  const t = useT();
  const access = useAccess();
  const has = usePermissions();
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const { styles: stats } = useStatsStyles();
  const actionRef = useRef<ActionType>(null);
  const kindText = useEnumText(COST_FINDING_KIND_META);
  const idleKindOptions = useOptions(COST_FINDING_KIND_META, COST_IDLE_KINDS);
  const canManage = has('cost.advisor.manage');
  const canSetting = has('cost.advisor.setting');

  const [category, setCategory] = useState<CostFindingCategory>(1);
  const [status, setStatus] = useState<CostFindingStatus>(1);
  const [ignoring, setIgnoring] = useState<CostFinding>();
  // 设置抽屉：点击入口时现读一份（保存要带回它的版本号）
  const [setting, setSetting] = useState<CostAdvisorSetting>();
  const [settingLoading, setSettingLoading] = useState(false);

  const summary = useStatBlock(
    ['cost', 'finding-summary'],
    () => getCostFindingSummary({ silent: true }),
    getCostErrorMessage,
  );
  const reload = () => {
    actionRef.current?.reload();
    summary.reload();
  };

  const openSetting = async () => {
    setSettingLoading(true);
    try {
      const result = await getCostAdvisorSetting();
      setSetting(result.setting ?? {});
    } catch {
      // 失败由请求层提示
    } finally {
      setSettingLoading(false);
    }
  };

  const restore = async (record: CostFinding) => {
    await restoreCostFinding(record.id);
    message.success(t('pages.cost.advisor.restore.done'));
    reload();
  };

  /** 云厂商标识 → 名称：沿用 CMDB 云采集的名称，不认识的（采集器插件名等）显示原文 */
  const providerText = (provider?: string) =>
    provider && isBuiltinProvider(provider)
      ? t(`enum.cmdb.provider.${provider}`)
      : provider;
  const mapped = (table: Record<string, string>, value?: string) =>
    value && table[value] ? t(table[value]) : value;

  const expiry = (record: CostFinding) => {
    const days = record.daysLeft ?? 0;
    const text =
      days < 0
        ? t('pages.cost.advisor.expired', { days: -days })
        : days === 0
          ? t('pages.cost.advisor.expireToday')
          : t('pages.cost.advisor.daysLeft', { days });
    return (
      <div>
        {formatTime(record.expireTime) || t('common.empty')}
        <div>
          <Typography.Text
            type={
              days < 0 ? 'danger' : days <= SOON_DAYS ? 'warning' : 'secondary'
            }
          >
            {text}
          </Typography.Text>
        </div>
      </div>
    );
  };

  const expiring = category === 1;
  const ignored = status === 2;

  const columns: ProColumns<CostFinding>[] = [
    {
      title: t('pages.cost.advisor.column.name'),
      dataIndex: 'keyword',
      fieldProps: {
        placeholder: t('pages.cost.advisor.keyword'),
        maxLength: COST_LIMITS.findingKeywordMax,
      },
      render: (_, record) => {
        const name = record.ciName || record.externalId || record.ciId;
        return record.ciId && access.canCmdbCI ? (
          <Link
            to={`/cmdb/ci/${record.ciId}`}
            title={t('pages.cost.resource.toCi')}
          >
            {name}
          </Link>
        ) : (
          name
        );
      },
    },
    {
      title: t('pages.cost.advisor.column.type'),
      dataIndex: 'kind',
      valueType: 'select',
      // 只有闲置页签按类型筛选；到期页签显示资源模型
      search: expiring ? false : undefined,
      fieldProps: { options: idleKindOptions },
      render: (_, record) =>
        expiring
          ? mapped(COST_ADVISOR_MODEL_TEXT, record.modelCode)
          : record.kind && kindText(record.kind),
    },
    {
      title: t('pages.cost.account.column.provider'),
      dataIndex: 'provider',
      valueType: 'select',
      fieldProps: {
        options: CLOUD_PROVIDERS.map((value) => ({
          value,
          label: t(`enum.cmdb.provider.${value}`),
        })),
      },
      render: (_, record) => providerText(record.provider),
    },
    {
      title: t('pages.cost.dim.region'),
      dataIndex: 'region',
      search: false,
    },
    {
      title: t('pages.cost.advisor.column.externalId'),
      dataIndex: 'externalId',
      search: false,
      render: (_, record) =>
        record.externalId && (
          <span className={styles.code}>{record.externalId}</span>
        ),
    },
    {
      title: t('pages.cost.advisor.column.state'),
      dataIndex: 'state',
      search: false,
      tooltip: t('pages.cost.advisor.column.state.tooltip'),
    },
    {
      title: t('pages.cost.advisor.column.chargeType'),
      dataIndex: 'chargeType',
      search: false,
      render: (_, record) => mapped(COST_CHARGE_TYPE_TEXT, record.chargeType),
    },
    {
      title: t('pages.cost.advisor.column.expireTime'),
      dataIndex: 'expireTime',
      search: false,
      hideInTable: !expiring,
      render: (_, record) => expiry(record),
    },
    {
      title: t('pages.cost.advisor.column.idleDays'),
      dataIndex: 'idleDays',
      search: false,
      hideInTable: expiring,
      tooltip: t('pages.cost.advisor.column.idleDays.tooltip'),
      render: (_, record) => (
        <span title={formatTime(record.firstSeenTime)}>
          {t('pages.cost.advisor.days', { days: record.idleDays ?? 0 })}
        </span>
      ),
    },
    {
      title: t('pages.cost.advisor.column.util'),
      dataIndex: 'utilPercent',
      search: false,
      align: 'right',
      hideInTable: expiring,
      tooltip: t('pages.cost.advisor.column.util.tooltip'),
      render: (_, record) =>
        record.utilPercent !== undefined &&
        record.utilPercent !== '' &&
        `${record.utilPercent}%`,
    },
    {
      title: t('pages.cost.advisor.column.monthlyCost'),
      dataIndex: 'monthlyCost',
      search: false,
      align: 'right',
      tooltip: t('pages.cost.advisor.column.monthlyCost.tooltip'),
      render: (_, record) =>
        record.hasCost && (
          <span className={styles.amount}>
            {record.currency} {formatAmount(record.monthlyCost)}
          </span>
        ),
    },
    {
      title: t('pages.cost.resource.column.dept'),
      dataIndex: 'deptName',
      search: false,
      render: (_, record) => {
        if (record.deptId) return record.deptName || record.deptId;
        // 账单里有这个资源、但没有分摊规则命中
        return (
          record.hasCost && (
            <Tag color="warning">{t('pages.cost.key.unallocated')}</Tag>
          )
        );
      },
    },
    {
      title: t('pages.cost.advisor.column.owner'),
      dataIndex: 'owner',
      search: false,
    },
    {
      title: t('pages.cost.advisor.column.ignoreReason'),
      dataIndex: 'ignoreReason',
      search: false,
      hideInTable: !ignored,
      render: (_, record) =>
        record.ignoreReason && (
          <div className={styles.sub} title={record.ignoreReason}>
            {record.ignoreReason}
          </div>
        ),
    },
    {
      title: t('pages.cost.advisor.column.ignoreTime'),
      dataIndex: 'ignoreTime',
      search: false,
      hideInTable: !ignored,
      renderText: (_, record) => formatTime(record.ignoreTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 100,
      hideInTable: !canManage,
      render: (_, record) =>
        record.status === 2 ? (
          <a onClick={() => void restore(record).catch(() => undefined)}>
            {t('pages.cost.advisor.action.restore')}
          </a>
        ) : (
          <a onClick={() => setIgnoring(record)}>
            {t('pages.cost.advisor.action.ignore')}
          </a>
        ),
    },
  ];

  const count = (value?: string) => Number(value ?? 0);

  return (
    <PageContainer title={false}>
      {summary.data?.restricted && (
        <Alert
          className={styles.notice}
          type="info"
          showIcon
          title={t('pages.cost.advisor.restricted')}
        />
      )}
      <div className={styles.toolbar}>
        <span className={styles.hint}>
          {summary.data?.lastScanTime
            ? t('pages.cost.advisor.lastScan', {
                time: formatTime(summary.data.lastScanTime),
              })
            : t('pages.cost.advisor.neverScanned')}
        </span>
      </div>
      <StatFailures className={styles.notice} states={[summary]} />
      <StatBlock bare quiet state={summary}>
        {(data) => {
          const kinds = new Map(
            (data.idleKinds ?? []).map((item) => [item.kind, item.count]),
          );
          return (
            <div className={stats.tileGrid}>
              <StatTile
                label={t('pages.cost.advisor.summary.expiring')}
                tooltip={t('pages.cost.advisor.summary.expiring.tooltip')}
                value={count(data.expiring)}
                tone={
                  count(data.expired) > 0
                    ? 'error'
                    : count(data.expiringSoon) > 0
                      ? 'warning'
                      : undefined
                }
              >
                {t('pages.cost.advisor.summary.expiring.extra', {
                  soon: count(data.expiringSoon),
                  expired: count(data.expired),
                })}
              </StatTile>
              <StatTile
                wide
                label={t('pages.cost.advisor.summary.idle')}
                value={count(data.idle)}
              >
                {COST_IDLE_KINDS.map(
                  (kind: CostIdleKind) =>
                    `${kindText(kind)} ${count(kinds.get(kind))}`,
                ).join(' · ')}
              </StatTile>
              <StatTile
                label={t('pages.cost.advisor.summary.idleCost')}
                tooltip={t('pages.cost.advisor.summary.idleCost.tooltip')}
                value={
                  data.currency
                    ? `${data.currency} ${formatAmount(data.idleCost)}`
                    : t('common.empty')
                }
              />
              <StatTile
                label={t('pages.cost.advisor.summary.observing')}
                tooltip={t('pages.cost.advisor.summary.observing.tooltip')}
                value={count(data.observing)}
              />
            </div>
          );
        }}
      </StatBlock>

      {/* 工具栏带页签（toolbar.menu）时 headerTitle 不渲染：筛选与设置放在表格卡片上方左侧一行 */}
      <Space style={{ marginTop: 16 }}>
        <Segmented
          key="status"
          value={status}
          options={[
            { value: 1, label: t('pages.cost.advisor.status.open') },
            { value: 2, label: t('pages.cost.advisor.status.ignored') },
          ]}
          onChange={(value) => setStatus(value as CostFindingStatus)}
        />
        {canSetting && (
          <Button
            key="setting"
            icon={<SettingOutlined />}
            loading={settingLoading}
            onClick={() => void openSetting()}
          >
            {t('pages.cost.advisor.setting.title')}
          </Button>
        )}
      </Space>
      <ProTable<CostFinding>
        style={{ marginTop: 8 }}
        cardBordered
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        params={{ category, status }}
        toolbar={{
          menu: {
            type: 'tab',
            activeKey: String(category),
            items: [
              { key: '1', label: t('pages.cost.advisor.tab.expiring') },
              { key: '2', label: t('pages.cost.advisor.tab.idle') },
            ],
            onChange: (key) =>
              setCategory(Number(key) === 2 ? 2 : (1 as CostFindingCategory)),
          },
        }}
        request={async (params) => {
          const result = await listCostFindings({
            category,
            status,
            // 类型筛选只对闲置页签有意义（切回到期页签时表单里可能还留着）
            kind:
              category === 2
                ? (Number(params.kind) as CostIdleKind) || undefined
                : undefined,
            keyword: params.keyword?.trim() || undefined,
            provider: params.provider || undefined,
            page: params.current ?? 1,
            pageSize: params.pageSize ?? 20,
          });
          return {
            data: result.items ?? [],
            total: Number(result.total ?? 0),
            success: true,
          };
        }}
      />

      {ignoring && (
        <ModalForm<{ reason?: string }>
          title={t('pages.cost.advisor.ignore.title', {
            name: ignoring.ciName || ignoring.externalId || '',
          })}
          width={480}
          open
          onOpenChange={(open) => {
            if (!open) setIgnoring(undefined);
          }}
          modalProps={{ destroyOnHidden: true }}
          onFinish={async (values) => {
            await ignoreCostFinding(ignoring.id, values.reason?.trim() ?? '');
            message.success(t('pages.cost.advisor.ignore.done'));
            reload();
            return true;
          }}
        >
          <div className={styles.hint} style={{ marginBottom: 16 }}>
            {t('pages.cost.advisor.ignore.description')}
          </div>
          <ProFormTextArea
            name="reason"
            label={t('pages.cost.advisor.column.ignoreReason')}
            placeholder={t('pages.cost.advisor.ignore.placeholder')}
            fieldProps={{
              rows: 3,
              maxLength: COST_LIMITS.ignoreReasonMax,
              showCount: true,
            }}
          />
        </ModalForm>
      )}
      {setting && (
        <SettingDrawer
          setting={setting}
          onClose={() => setSetting(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default CostAdvisorPage;
