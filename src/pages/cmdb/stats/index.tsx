/**
 * 运营统计：四张统计卡 + 按模型 / 状态 / 环境 / 来源的分布 + 近 N 天变更趋势。
 * 概览接口为增强能力（旧后端 / 未授权角色可能 404 / 403）：失败时降级为用模型目录
 * 与关联类型拼出的基础统计（模型数 / 资源数 / 关联数 / 按模型分布）并给出提示，
 * 不影响其他页面；两边都取不到时给出原因与重试。天数范围 7 / 30 / 90，放在地址栏（days）。
 */
import {
  ModalForm,
  PageContainer,
  ProFormSelect,
} from '@ant-design/pro-components';
import { history, useQuery } from '@umijs/max';
import {
  Alert,
  Button,
  Card,
  Col,
  Row,
  Segmented,
  Table,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { BarList } from '@/components/Charts';
import { StatBlock, useStatBlock } from '@/components/Stats/StatBlock';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import { CMDB_CI_STATUS_META } from '@/features/cmdb/meta';
import { getOverview, getQuality } from '@/services/cmdb/insight';
import { listAllModels, listRelationTypes } from '@/services/cmdb/model';
import type {
  CmdbCIStatus,
  CmdbOverview,
  CmdbQualityIssue,
  CmdbQualityRow,
  CmdbUnregisteredTarget,
} from '@/services/cmdb/typings';
import { getErrorMessage } from '@/services/system/request';
import { formatTime } from '@/utils/format';
import { useEnumText, useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useDaysParam } from '@/utils/urlState';
import { TrendChart, type TrendPoint } from '../components/charts';

/** 数据质量各问题列：问题类别 → 计数字段 */
const QUALITY_ISSUES: {
  issue: CmdbQualityIssue;
  field: 'missingRequired' | 'noOwner' | 'orphan' | 'stale' | 'outdated';
}[] = [
  { issue: 'missing_required', field: 'missingRequired' },
  { issue: 'no_owner', field: 'noOwner' },
  { issue: 'orphan', field: 'orphan' },
  { issue: 'stale', field: 'stale' },
  { issue: 'outdated', field: 'outdated' },
];

const DAY_OPTIONS = [7, 30, 90] as const;

/**
 * 概览数据；概览接口不可用（旧后端 / 未授权）时用模型目录与关联类型拼出基础统计
 * （failed = true），两边都取不到则抛出概览接口的错误（页面给出原因与重试）。
 */
const loadOverview = async (
  days: number,
): Promise<{ data: Partial<CmdbOverview>; failed: boolean }> => {
  try {
    return { data: await getOverview(days), failed: false };
  } catch (error) {
    try {
      const [modelsRes, relRes] = await Promise.all([
        listAllModels(),
        listRelationTypes(),
      ]);
      const sum = (list: (string | undefined)[]) =>
        String(list.reduce((n, v) => n + Number(v ?? 0), 0));
      return {
        data: {
          modelCount: String(modelsRes.items.length),
          ciCount: sum(modelsRes.items.map((m) => m.ciCount)),
          relationCount: sum(relRes.items.map((r) => r.relationCount)),
          byModel: modelsRes.items
            .map((m) => ({
              key: m.code,
              name: m.name,
              count: m.ciCount ?? '0',
            }))
            .sort((a, b) => Number(b.count) - Number(a.count)),
        },
        failed: true,
      };
    } catch {
      throw error;
    }
  }
};

/** 趋势点：逐日动作计数聚合为 {date, byAction} */
const toTrendPoints = (
  trend: CmdbOverview['trend'] | undefined,
): TrendPoint[] => {
  const byDate = new Map<string, Record<string, number>>();
  for (const p of trend ?? []) {
    const actions = byDate.get(p.date) ?? {};
    actions[p.action] = (actions[p.action] ?? 0) + Number(p.count);
    byDate.set(p.date, actions);
  }
  return [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, byAction]) => ({ date, byAction }));
};

/**
 * 「未登记的监控对象」的「新建资源」：先选资源类型，再带着取值跳到资源实例页打开新建抽屉
 * （?create=1&value=<取值>&attr=<属性>；按名称核对的只预填名称）。
 */
const RegisterModal: React.FC<{
  target: CmdbUnregisteredTarget | null;
  onClose: () => void;
}> = ({ target, onClose }) => {
  const t = useT();
  const rules = useFormRules();
  const { data: models = [] } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cmdb', 'models', 'all'],
    queryFn: async () => (await listAllModels()).items,
    enabled: !!target,
  });
  // 优先列出带有核对属性（如 ip）字段的类型，没有的放后面；按名称核对时全部列出
  const attr = target && !target.byName ? target.attr || 'ip' : '';
  const options = models
    .filter((m) => m.status === 1)
    .map((m) => ({
      value: m.code,
      label: m.name,
    }));
  return (
    <ModalForm<{ model: string }>
      title={t('pages.cmdb.unregistered.register.title', {
        value: target?.value ?? '',
      })}
      width={420}
      open={!!target}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      onFinish={async ({ model }) => {
        if (!target) return true;
        const params = new URLSearchParams({
          model,
          create: '1',
          value: target.value,
        });
        if (attr) params.set('attr', attr);
        history.push(`/cmdb/ci?${params.toString()}`);
        return true;
      }}
    >
      <ProFormSelect
        name="model"
        label={t('pages.cmdb.ci.column.model')}
        tooltip={
          attr
            ? t('pages.cmdb.unregistered.register.tooltip.attr', { attr })
            : t('pages.cmdb.unregistered.register.tooltip.name')
        }
        options={options}
        showSearch
        rules={[rules.select(t('pages.cmdb.ci.column.model'))]}
      />
    </ModalForm>
  );
};

const StatsPage: React.FC = () => {
  const t = useT();
  const { styles } = useStatsStyles();
  const [registering, setRegistering] = useState<CmdbUnregisteredTarget | null>(
    null,
  );
  const statusText = useEnumText(CMDB_CI_STATUS_META);
  const [days, setDays] = useDaysParam(DAY_OPTIONS, 30);
  // 概览：换统计区间期间保留上一份数据只转圈；failed = 降级（只有模型数 / 资源数 / 关联数 / 按模型分布）
  const overview = useStatBlock(
    ['cmdb', 'stats', 'overview', days],
    () => loadOverview(days),
    getErrorMessage,
  );
  // 数据质量：独立加载（接口不可用 / 未授权时整块不展示）
  const { data: quality = null } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cmdb', 'stats', 'quality'],
    queryFn: async () => {
      try {
        const res = await getQuality();
        return {
          items: res.items ?? [],
          outdatedDays: res.outdatedDays ?? 180,
          unregistered: res.unregistered ?? [],
          unregisteredDays: res.unregisteredDays ?? 7,
        };
      } catch {
        return null;
      }
    },
  });

  type Data = Partial<CmdbOverview>;
  const barItems = (
    data: Data,
    dim: 'byModel' | 'byStatus' | 'byEnv' | 'bySource',
  ) =>
    (data[dim] ?? []).map((c) => ({
      key: c.key,
      label:
        dim === 'byStatus'
          ? statusText(c.key as CmdbCIStatus)
          : dim === 'byEnv'
            ? c.key || t('pages.cmdb.stats.envEmpty')
            : dim === 'bySource'
              ? c.key === 'manual'
                ? t('pages.cmdb.detail.source.manual')
                : c.name || c.key
              : c.name || c.key,
      count: Number(c.count),
    }));

  const statCards = (data: Data) => (
    <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
      <StatTile
        label={t('pages.cmdb.stats.modelCount')}
        value={Number(data.modelCount ?? 0).toLocaleString()}
      />
      <StatTile
        label={t('pages.cmdb.stats.ciCount')}
        value={Number(data.ciCount ?? 0).toLocaleString()}
      />
      <StatTile
        label={t('pages.cmdb.stats.relationCount')}
        value={Number(data.relationCount ?? 0).toLocaleString()}
      />
      {data.changeCount !== undefined && (
        <StatTile
          label={t('pages.cmdb.stats.changeCount', {
            days: data.days ?? days,
          })}
          value={Number(data.changeCount).toLocaleString()}
        />
      )}
    </div>
  );

  // 内容面板：默认内边距卡片 + 带分割线的卡片标题（同行等高，由 Row 拉伸）
  const panel = (
    title: string,
    children: React.ReactNode,
    extra?: React.ReactNode,
  ) => (
    <Card
      variant="outlined"
      title={title}
      extra={extra}
      style={{ height: '100%' }}
    >
      {children}
    </Card>
  );

  return (
    <PageContainer title={false}>
      {!overview.data?.failed && (
        <div className={styles.toolbar}>
          <Segmented
            value={days}
            onChange={setDays}
            options={DAY_OPTIONS.map((value) => ({
              value,
              label: t('component.stats.days', { n: value }),
            }))}
          />
        </div>
      )}
      <StatBlock bare state={overview}>
        {({ data, failed }) =>
          failed ? (
            <>
              <Alert
                type="warning"
                showIcon
                title={t('pages.cmdb.stats.partial')}
                style={{ marginBottom: 16 }}
              />
              {statCards(data)}
              {panel(
                t('pages.cmdb.stats.byModel'),
                <BarList items={barItems(data, 'byModel')} />,
              )}
            </>
          ) : (
            <>
              {statCards(data)}
              <Row gutter={[16, 16]}>
                <Col xs={24} lg={12}>
                  {panel(
                    t('pages.cmdb.stats.byModel'),
                    <BarList items={barItems(data, 'byModel')} />,
                  )}
                </Col>
                <Col xs={24} lg={12}>
                  {panel(
                    t('pages.cmdb.stats.byStatus'),
                    <BarList items={barItems(data, 'byStatus')} />,
                  )}
                </Col>
                <Col xs={24} lg={12}>
                  {panel(
                    t('pages.cmdb.stats.byEnv'),
                    <BarList items={barItems(data, 'byEnv')} />,
                  )}
                </Col>
                <Col xs={24} lg={12}>
                  {panel(
                    t('pages.cmdb.stats.bySource'),
                    <BarList items={barItems(data, 'bySource')} />,
                  )}
                </Col>
              </Row>
              {quality && quality.items.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  {panel(
                    t('pages.cmdb.quality.title'),
                    <Table<CmdbQualityRow>
                      rowKey="modelCode"
                      size="small"
                      pagination={false}
                      dataSource={quality.items}
                      columns={[
                        {
                          title: t('pages.cmdb.ci.column.model'),
                          dataIndex: 'modelName',
                          render: (_, r) => r.modelName || r.modelCode,
                        },
                        {
                          title: t('pages.cmdb.quality.total'),
                          dataIndex: 'total',
                          align: 'right',
                          width: 110,
                          render: (_, r) =>
                            Number(r.total ?? 0).toLocaleString(),
                        },
                        ...QUALITY_ISSUES.map(({ issue, field }) => ({
                          title:
                            issue === 'outdated'
                              ? t('pages.cmdb.quality.issue.outdated', {
                                  days: quality.outdatedDays,
                                })
                              : t(`pages.cmdb.quality.issue.${issue}`),
                          align: 'right' as const,
                          width: 130,
                          render: (_: unknown, r: CmdbQualityRow) => {
                            const n = Number(r[field] ?? 0);
                            // 有问题的数字可点：跳到该模型的资源列表并带上问题筛选
                            return n > 0 ? (
                              <a
                                onClick={() =>
                                  history.push(
                                    `/cmdb/ci?model=${r.modelCode}&issue=${issue}`,
                                  )
                                }
                              >
                                {n.toLocaleString()}
                              </a>
                            ) : (
                              <Typography.Text type="secondary">
                                0
                              </Typography.Text>
                            );
                          },
                        })),
                      ]}
                    />,
                    <Typography.Text type="secondary">
                      {t('pages.cmdb.quality.tip')}
                    </Typography.Text>,
                  )}
                </div>
              )}
              {quality && quality.unregistered.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  {panel(
                    t('pages.cmdb.unregistered.title'),
                    <Table<CmdbUnregisteredTarget>
                      rowKey={(r) => `${r.attr ?? 'name'}:${r.value}`}
                      size="small"
                      pagination={
                        quality.unregistered.length > 10
                          ? { pageSize: 10, showSizeChanger: false }
                          : false
                      }
                      dataSource={quality.unregistered}
                      columns={[
                        {
                          title: t('pages.cmdb.unregistered.value'),
                          dataIndex: 'value',
                          render: (_, r) => (
                            <Typography.Text copyable>
                              {r.value}
                            </Typography.Text>
                          ),
                        },
                        {
                          title: t('pages.cmdb.unregistered.label'),
                          dataIndex: 'label',
                          width: 120,
                          render: (_, r) => (
                            <Typography.Text type="secondary">
                              {r.label}
                            </Typography.Text>
                          ),
                        },
                        {
                          title: t('pages.cmdb.unregistered.alerts'),
                          dataIndex: 'alerts',
                          align: 'right',
                          width: 90,
                          render: (_, r) =>
                            Number(r.alerts ?? 0).toLocaleString(),
                        },
                        {
                          title: t('pages.cmdb.unregistered.rules'),
                          dataIndex: 'ruleNames',
                          ellipsis: true,
                          render: (_, r) => (r.ruleNames ?? []).join('、'),
                        },
                        {
                          title: t('pages.cmdb.unregistered.lastTime'),
                          dataIndex: 'lastTime',
                          width: 170,
                          render: (_, r) => formatTime(r.lastTime),
                        },
                        {
                          title: t('common.column.action'),
                          key: 'action',
                          width: 100,
                          render: (_, r) => (
                            <Button
                              type="link"
                              size="small"
                              onClick={() => setRegistering(r)}
                            >
                              {t('pages.cmdb.unregistered.register')}
                            </Button>
                          ),
                        },
                      ]}
                    />,
                    <Typography.Text type="secondary">
                      {t('pages.cmdb.unregistered.tip', {
                        days: quality.unregisteredDays,
                      })}
                    </Typography.Text>,
                  )}
                </div>
              )}
              <div style={{ marginTop: 16 }}>
                {panel(
                  t('pages.cmdb.stats.trend'),
                  <TrendChart
                    points={toTrendPoints(data.trend)}
                    height={260}
                    title={t('pages.cmdb.stats.trend')}
                  />,
                )}
              </div>
            </>
          )
        }
      </StatBlock>
      <RegisterModal
        target={registering}
        onClose={() => setRegistering(null)}
      />
    </PageContainer>
  );
};

export default StatsPage;
