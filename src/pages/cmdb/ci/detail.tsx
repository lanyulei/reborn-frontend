/**
 * 资源详情：标题条（返回）+ 概要头（模型图标 / 名称 / 状态 / 元信息 / 操作）+
 * 顶层标签 属性 | 关联 | 拓扑 | 变更记录。
 * 属性分组与关联面板的顺序、字段/列、默认折叠由类型的详情布局（GetModelView）驱动；
 * 未配置时为缺省布局（全部字段一组 + 每个适用关系方向一个面板）。
 * 变更记录按字段级前后对比展示（DiffView）；ref 属性渲染为可点击链接。
 */
import { QuestionCircleOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, Link, useParams, useQuery, useQueryClient } from '@umijs/max';
import {
  App,
  Badge,
  Button,
  Card,
  Collapse,
  Dropdown,
  Empty,
  Space,
  Spin,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import type React from 'react';
import { Fragment, useCallback, useMemo, useRef, useState } from 'react';
import { IconBadge } from '@/components/IconPicker';
import {
  CMDB_CI_STATUS_META,
  CMDB_CI_TRANSITIONS,
  CMDB_FIELD_OWNER_META,
} from '@/features/cmdb/meta';
import { staleReasonKey } from '@/features/cmdb/stale';
import { useCmdbStyles } from '@/features/cmdb/styles';
import { CiCostSection } from '@/features/cost/CiCostSection';
import { useCiIncidentsTab } from '@/features/incident/CiIncidentsTab';
import { HostLocationSection } from '@/features/k8s/HostLocation';
import { useCiAlertsTab } from '@/features/monitor/CiAlertsTab';
import { TelemetryLink } from '@/features/telemetry/TelemetryLink';
import {
  type CIManaged,
  getCI,
  transitionCI,
  unclaimCI,
} from '@/services/cmdb/ci';
import {
  getModel,
  getModelView,
  listAllModels,
  type ViewSection,
} from '@/services/cmdb/model';
import { listRelated } from '@/services/cmdb/relation';
import type {
  CmdbCI,
  CmdbCIStatus,
  CmdbField,
  CmdbModel,
  CmdbRelationSummary,
  CmdbRelationType,
} from '@/services/cmdb/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { CIForm } from '../components/CIForm';
import { renderAttrValue } from '../components/schema';
import { TopologyPanel } from '../components/TopologyPanel';
import { HistoryPanel } from './HistoryPanel';
import { RelationPanel } from './RelationPanel';

/** 关联 Tab 内 ProTable 的紧凑留白（按用户指定的选择器与数值） */
const useRelationStyles = createStyles(({ css }) => ({
  relationTables: css`
    .ant-pro-card > .ant-pro-card-body {
      padding-inline: 8px;
      padding-block: 6px;
    }
    .ant-pro-table-list-toolbar-container {
      padding: 5px 0 12px;
    }
  `,
}));

const NO_FIELDS: CmdbField[] = [];
const NO_SUMMARIES: CmdbRelationSummary[] = [];
const NO_REL_TYPES: CmdbRelationType[] = [];
const NO_MODELS: CmdbModel[] = [];
const NO_SECTIONS: ViewSection[] = [];

/** 详情页一次整页加载的结果 */
interface CIDetailData {
  ci: CmdbCI;
  summaries: CmdbRelationSummary[];
  /** 受管于资源编排的栈时非空 */
  managed?: CIManaged;
  model: CmdbModel;
  fields: CmdbField[];
  relTypes: CmdbRelationType[];
  models: CmdbModel[];
  sections: ViewSection[];
}

const CIDetailBody: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const statusText = useEnumText(CMDB_CI_STATUS_META);
  const ownerText = useEnumText(CMDB_FIELD_OWNER_META);
  const { styles: pageStyles } = useCmdbStyles();
  const { styles: relationStyles } = useRelationStyles();
  const styles = { ...pageStyles, ...relationStyles };
  const queryClient = useQueryClient();
  const queryKey = useMemo(() => ['cmdb', 'ci-detail', id] as const, [id]);
  // 最近一次整页加载的序号：轻量刷新（refreshCI）期间又发起整页加载时，丢弃轻量刷新的结果
  const loadSeq = useRef(0);
  // 资源 + 所属模型 + 模型清单 + 详情布局合为一份；重新加载失败时保留当前展示
  const {
    data: detail,
    error,
    isFetching,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey,
    queryFn: async (): Promise<CIDetailData> => {
      loadSeq.current += 1;
      const res = await getCI(id);
      const [md, all, view] = await Promise.all([
        getModel(res.ci.modelCode),
        listAllModels(),
        getModelView(res.ci.modelCode),
      ]);
      return {
        ci: res.ci,
        summaries: res.relations,
        managed: res.managed,
        model: md.model,
        fields: md.fields,
        relTypes: md.relationTypes,
        models: all.items,
        sections: view.sections,
      };
    },
  });
  // 首次加载与失败后的重试才整页转圈；已有数据时的重新加载静默进行
  const loading = isFetching && !detail;
  const ci = detail?.ci ?? null;
  const summaries = detail?.summaries ?? NO_SUMMARIES;
  const model = detail?.model ?? null;
  const fields = detail?.fields ?? NO_FIELDS;
  const relTypes = detail?.relTypes ?? NO_REL_TYPES;
  const models = detail?.models ?? NO_MODELS;
  const sections = detail?.sections ?? NO_SECTIONS;
  const managed = !!detail?.managed;
  // 仅 404 视为资源不存在；网络 / 5xx 等可重试（已有数据时保留当前展示）
  const notFound =
    (error as { response?: { status?: number } } | null)?.response?.status ===
    404;
  const loadFailed = !!error && !notFound;
  const [editOpen, setEditOpen] = useState(false);
  // 「告警」页签由监控告警域提供：没有告警事件菜单的用户为空数组（不显示、不请求）
  const alertTabs = useCiAlertsTab(ci);
  // 「故障」页签由故障域提供：没有故障列表菜单的用户为空数组（不显示、不请求）
  const incidentTabs = useCiIncidentsTab(ci);

  // 关联增删后的轻量刷新：只重取资源与关联汇总（模型 / 字段 / 布局不会因此变化）
  const refreshCI = useCallback(async () => {
    const seq = loadSeq.current;
    try {
      const res = await getCI(id);
      if (seq !== loadSeq.current) return;
      queryClient.setQueryData<CIDetailData>(
        queryKey,
        (prev) =>
          prev && {
            ...prev,
            ci: res.ci,
            summaries: res.relations,
            managed: res.managed,
          },
      );
    } catch {
      // authRequest 已提示；保留当前展示
    }
  }, [id, queryClient, queryKey]);

  const transitionItems = useMemo(
    () =>
      ci
        ? CMDB_CI_TRANSITIONS[ci.status]
            // 由资源栈管着的资源不在这里退役：云上删掉之后云采集会把它退役
            .filter((status) => !(managed && status === 'retired'))
            .map((status) => ({
              key: status,
              label: statusText(status),
            }))
        : [],
    [ci, statusText, managed],
  );

  /** 退役前预览：cascade_retire 关系下游将被一并退役的资源（每个关系最多列 20 个） */
  const cascadePreview = async (): Promise<React.ReactNode> => {
    if (!ci) return null;
    const cascade = summaries.filter(
      (s) =>
        s.direction === 'outgoing' &&
        Number(s.count) > 0 &&
        relTypes.find((rt) => rt.code === s.relationType)?.onDelete ===
          'cascade_retire',
    );
    if (cascade.length === 0) return null;
    const groups = await Promise.all(
      cascade.map(async (s) => {
        const result = await listRelated(ci.id, {
          relationType: s.relationType,
          direction: s.direction,
          page: 1,
          pageSize: 20,
        });
        const names = result.items.map((r) => r.ci.name);
        const more = Number(s.count) - names.length;
        return t('pages.cmdb.labelValue', {
          label: s.name,
          value: `${names.join(t('pages.cmdb.diff.summary.sep'))}${more > 0 ? t('pages.cmdb.detail.transition.cascade.more', { n: more }) : ''}`,
        });
      }),
    );
    return (
      <div style={{ marginTop: 8 }}>
        <Typography.Text type="warning">
          {t('pages.cmdb.detail.transition.cascade')}
        </Typography.Text>
        <ul style={{ margin: '4px 0 0', paddingInlineStart: 20 }}>
          {groups.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </div>
    );
  };

  const onTransition = async (status: CmdbCIStatus) => {
    if (!ci) return;
    let preview: React.ReactNode = null;
    if (status === 'retired') {
      try {
        preview = await cascadePreview();
      } catch {
        // 级联预览失败不阻塞操作，但要让用户知道影响范围未能展示
        message.warning(t('pages.cmdb.detail.transition.cascade.failed'));
      }
    }
    modal.confirm({
      title: t('pages.cmdb.detail.transition'),
      content: (
        <>
          {t('pages.cmdb.detail.transition.confirm', {
            status: statusText(status),
          })}
          {preview}
        </>
      ),
      onOk: async () => {
        try {
          await transitionCI(ci.id, ci.version, status);
          message.success(t('common.msg.updated'));
        } catch {
          // authRequest 已按后端 message 提示（含乐观锁冲突）
        }
        await load();
      },
    });
  };

  if (loading) {
    return (
      <PageContainer title={false}>
        <div style={{ padding: 48, textAlign: 'center' }}>
          <Spin />
        </div>
      </PageContainer>
    );
  }
  if (notFound || !ci || !model) {
    return (
      <PageContainer title={false}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            notFound
              ? t('pages.cmdb.detail.notFound')
              : t('pages.cmdb.detail.loadFailed')
          }
        >
          {!notFound && loadFailed && (
            <Button
              onClick={() => {
                void load();
              }}
            >
              {t('pages.cmdb.detail.retry')}
            </Button>
          )}
        </Empty>
      </PageContainer>
    );
  }

  const activeFields = fields.filter((f) => !f.deprecated);
  // 主机类模型（有 hostname / ip 字段）才有「查看日志」：主机名取 hostname 属性，没有就用资源名称
  const hostLike = activeFields.some(
    (f) => f.code === 'hostname' || f.code === 'ip' || f.type === 'ip',
  );
  const hostnameAttr = ci.attrs?.hostname;
  const logHost = hostLike
    ? (typeof hostnameAttr === 'string' && hostnameAttr.trim()) || ci.name
    : undefined;
  const status = CMDB_CI_STATUS_META[ci.status];
  const fmtTime = (v?: string) =>
    v && dayjs(v).isValid() ? dayjs(v).format('YYYY-MM-DD HH:mm') : v;
  // ref 属性值是对端资源 id，渲染为可点击链接
  const renderDetailValue = (f: CmdbField, value: unknown) => {
    if (f.type === 'ref' && typeof value === 'string' && value) {
      return <a onClick={() => history.push(`/cmdb/ci/${value}`)}>{value}</a>;
    }
    return renderAttrValue(f, value, t);
  };
  // 属性行：标题后带冒号，和右侧的值区分开。字段的归属不直接展示，收在冒号左侧的问号图标里，
  // 悬停（或键盘聚焦）可见；「敏感」标签排在冒号之后
  const kv = (
    key: string,
    title: React.ReactNode,
    value: React.ReactNode,
    /** 字段归属的文案；有值时显示问号图标 */
    ownership?: string,
    badges?: React.ReactNode,
  ) => (
    <div key={key} className={styles.kvItem}>
      <span className={styles.kvLabel}>
        {title}
        {ownership && (
          <Tooltip title={ownership}>
            <QuestionCircleOutlined
              aria-label={t('pages.cmdb.field.column.owner')}
              className={styles.kvHintIcon}
              tabIndex={0}
            />
          </Tooltip>
        )}
        {':'}
        {badges && <span className={styles.kvBadges}>{badges}</span>}
      </span>
      <span className={styles.kvValue}>{value}</span>
    </div>
  );
  // 属性分组：按布局顺序取字段；布局里没有属性分组时回退为全部字段一组
  const attrSections = sections.filter((s) => s.type === 'attrs');
  const attrGroups = (
    attrSections.length
      ? attrSections
      : [{ type: 'attrs' as const, fields: activeFields.map((f) => f.code) }]
  ).map((s, i) => ({
    key: `attrs-${i}`,
    title: s.title || t('pages.cmdb.detail.section.attrs'),
    fields: (s.fields ?? [])
      .map((code) => activeFields.find((f) => f.code === code))
      .filter((f): f is CmdbField => !!f),
  }));
  // 布局未收录的字段（如新建后尚未分组）归「其他」，否则在详情里不可见
  const grouped = new Set(
    attrGroups.flatMap((g) => g.fields.map((f) => f.code)),
  );
  const ungrouped = activeFields.filter((f) => !grouped.has(f.code));
  if (ungrouped.length > 0) {
    attrGroups.push({
      key: 'attrs-other',
      title: t('pages.cmdb.modelDetail.fields.otherGroup'),
      fields: ungrouped,
    });
  }
  // 关联面板：按布局顺序匹配汇总；布局未列出的关系方向不展示（缺省布局包含全部）
  const relationPanels = sections
    .filter((s) => s.type === 'relation')
    .map((s) => ({
      section: s,
      summary: summaries.find(
        (x) => x.relationType === s.relationType && x.direction === s.direction,
      ),
    }))
    .filter(
      (p): p is { section: ViewSection; summary: CmdbRelationSummary } =>
        !!p.summary,
    );

  return (
    <PageContainer title={false}>
      <div className={styles.summaryHeader}>
        <IconBadge
          icon={model.icon}
          size={48}
          muted={ci.status === 'retired'}
        />
        <div className={styles.summaryBody}>
          <div className={styles.summaryTitle}>
            {ci.name}
            <Badge
              status={status.status?.toLowerCase() as never}
              text={statusText(ci.status)}
            />
            {ci.stale && (
              <Tooltip
                title={
                  <>
                    {t(staleReasonKey(ci))}
                    {ci.lastSyncedAt &&
                      ` · ${t('pages.cmdb.detail.lastSyncedAt')} ${fmtTime(ci.lastSyncedAt)}`}
                  </>
                }
              >
                <Tag color="warning">{t('pages.cmdb.ci.stale')}</Tag>
              </Tooltip>
            )}
          </div>
          <div className={styles.summaryMeta}>
            <span>{model.name}</span>
            {ci.env && (
              <span>
                {t('pages.cmdb.labelValue', {
                  label: t('pages.cmdb.ci.column.env'),
                  value: ci.env,
                })}
              </span>
            )}
            {ci.owner && (
              <span>
                {t('pages.cmdb.labelValue', {
                  label: t('pages.cmdb.ci.column.owner'),
                  value: ci.ownerName || ci.owner,
                })}
              </span>
            )}
            {ci.tags?.length ? (
              <span>
                {ci.tags.map((tag) => (
                  <Tag key={tag} style={{ marginInlineEnd: 4 }}>
                    {tag}
                  </Tag>
                ))}
              </span>
            ) : null}
            <span>
              {t('pages.cmdb.labelValue', {
                label: t('common.column.updateTime'),
                value: fmtTime(ci.updateTime),
              })}
            </span>
            {detail?.managed && (
              // 受管于资源编排：改名、退役、删除、解除同步都走资源栈，这里不能做。看不到所属的栈时只标「受管」
              <Tooltip title={t('pages.cmdb.detail.managed.tooltip')}>
                <span>
                  {t('pages.cmdb.detail.managed')}{' '}
                  {detail.managed.stackId ? (
                    <Link to={`/provision/stack/${detail.managed.stackId}`}>
                      {detail.managed.stackName ||
                        detail.managed.stackId.slice(0, 8)}
                    </Link>
                  ) : (
                    t('pages.cmdb.detail.managed.hidden')
                  )}
                  {detail.managed.address && ` · ${detail.managed.address}`}
                </span>
              </Tooltip>
            )}
            {logHost && <TelemetryLink signal="log" ctx={{ host: logHost }} />}
          </div>
        </div>
        <div className={styles.summaryActions}>
          {has('cmdb.ci.edit') &&
            ci.source?.startsWith('sync:') &&
            !managed && (
              <Button
                onClick={() =>
                  modal.confirm({
                    title: t('pages.cmdb.detail.unclaim.title'),
                    content: t('pages.cmdb.detail.unclaim.content'),
                    onOk: async () => {
                      try {
                        await unclaimCI(ci.id);
                      } catch {
                        return; // authRequest 已提示
                      }
                      message.success(t('common.msg.updated'));
                      void load();
                    },
                  })
                }
              >
                {t('pages.cmdb.detail.unclaim')}
              </Button>
            )}
          {has('cmdb.ci.edit') && (
            <Button onClick={() => setEditOpen(true)}>
              {t('common.action.edit')}
            </Button>
          )}
          {has('cmdb.ci.transition') && transitionItems.length > 0 && (
            <Dropdown
              menu={{
                items: transitionItems,
                onClick: ({ key }) => void onTransition(key as CmdbCIStatus),
              }}
            >
              <Button type="primary">
                {t('pages.cmdb.detail.transition')}
              </Button>
            </Dropdown>
          )}
        </div>
      </div>
      <Tabs
        items={[
          {
            key: 'attrs',
            label: t('pages.cmdb.detail.tab.attrs'),
            children: (
              <Card variant="outlined">
                <div className={styles.sectionTitle}>
                  {t('pages.cmdb.detail.section.basic')}
                </div>
                <div className={styles.kvGrid}>
                  {kv(
                    'source',
                    t('pages.cmdb.ci.column.source'),
                    ci.source === 'manual' ? (
                      t('pages.cmdb.detail.source.manual')
                    ) : (
                      <Space size={4}>
                        {ci.sourceName || ci.source}
                        {ci.sourceDeleted && (
                          <Tag color="error">
                            {t('pages.cmdb.detail.source.deleted')}
                          </Tag>
                        )}
                      </Space>
                    ),
                  )}
                  {kv(
                    'externalId',
                    t('pages.cmdb.ci.column.externalId'),
                    ci.externalId || t('common.empty'),
                  )}
                  {kv('version', t('pages.cmdb.ci.column.version'), ci.version)}
                  {kv(
                    'createTime',
                    t('common.column.createTime'),
                    fmtTime(ci.createTime),
                  )}
                  {ci.lastSyncedAt &&
                    kv(
                      'lastSyncedAt',
                      t('pages.cmdb.detail.lastSyncedAt'),
                      fmtTime(ci.lastSyncedAt),
                    )}
                </div>
                {attrGroups.map((group) => (
                  <Fragment key={group.key}>
                    <div className={styles.sectionTitle}>{group.title}</div>
                    {group.fields.length === 0 ? (
                      <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                    ) : (
                      <div className={styles.kvGrid}>
                        {group.fields.map((f) =>
                          kv(
                            f.id,
                            f.name,
                            renderDetailValue(f, ci.attrs?.[f.code]),
                            f.owner && f.owner !== 'manual'
                              ? ownerText(f.owner)
                              : undefined,
                            f.sensitive && (
                              <Tag color="volcano">
                                {t('pages.cmdb.field.column.sensitive')}
                              </Tag>
                            ),
                          ),
                        )}
                      </div>
                    )}
                  </Fragment>
                ))}
                <HostLocationSection attrs={ci.attrs} />
                <CiCostSection ciId={ci.id} />
              </Card>
            ),
          },
          {
            key: 'relations',
            label: t('pages.cmdb.detail.tab.relations'),
            children:
              relationPanels.length === 0 ? (
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={t('pages.cmdb.detail.relation.empty')}
                />
              ) : (
                <div className={styles.relationTables}>
                  <Collapse
                    size="small"
                    defaultActiveKey={relationPanels
                      .filter((p) => !p.section.collapsed)
                      .map(
                        (p) =>
                          `${p.summary.relationType}:${p.summary.direction}`,
                      )}
                    items={relationPanels.map(({ section, summary: s }) => ({
                      key: `${s.relationType}:${s.direction}`,
                      label: (
                        <Space size={4}>
                          {section.title || s.name}
                          <Badge
                            count={Number(s.count)}
                            showZero
                            color="blue"
                            overflowCount={9999}
                          />
                        </Space>
                      ),
                      children: (
                        <RelationPanel
                          ci={ci}
                          summary={s}
                          models={models}
                          columns={section.columns}
                          onChanged={() => void refreshCI()}
                        />
                      ),
                    }))}
                  />
                </div>
              ),
          },
          {
            key: 'topology',
            label: t('pages.cmdb.detail.tab.topology'),
            children: <TopologyPanel ciId={ci.id} models={models} />,
          },
          {
            key: 'history',
            label: t('pages.cmdb.detail.tab.history'),
            children: (
              <HistoryPanel ciId={ci.id} version={ci.version} fields={fields} />
            ),
          },
          ...alertTabs,
          ...incidentTabs,
        ]}
      />
      <CIForm
        open={editOpen}
        onOpenChange={setEditOpen}
        model={model}
        fields={fields}
        sections={sections}
        ci={ci}
        managed={managed}
        onSuccess={() => void load()}
      />
    </PageContainer>
  );
};

/** 按资源 id 设 key：页内跳转到另一资源时整页重建，避免沿用上一资源的表格与状态 */
const CIDetailPage: React.FC = () => {
  const id = useParams<{ id: string }>().id ?? '';
  return <CIDetailBody key={id} id={id} />;
};

export default CIDetailPage;
