/** 资源栈详情的只读页签：资源、当前配置、引用关系、输出、修订（状态版本在 StateTab.tsx）。 */
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import {
  Col,
  Descriptions,
  Empty,
  Row,
  Segmented,
  Space,
  Spin,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import {
  getProvisionStackOutputs,
  listProvisionRevisions,
  listProvisionStackResources,
} from '@/services/provision/stack';
import type {
  ProvisionOutput,
  ProvisionReference,
  ProvisionReferenceTo,
  ProvisionRevision,
  ProvisionStackDetail,
  ProvisionStackResource,
  ProvisionTemplateVersion,
} from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult, updateTimeColumn } from '@/utils/table';
import { useUserText } from '../components/hooks';
import { useProvisionStyles } from '../components/styles';
import { Code } from '../components/tags';
import { formVariables, literalText } from '../components/variables';
import { ResourceGraph } from './ResourceGraph';

/** 依赖关系图一页取多少、最多取几页：资源再多也只画前面这些（图上会说明） */
const GRAPH_PAGE_SIZE = 100;
const GRAPH_MAX_PAGES = 5;

/** 取依赖关系图用的资源：逐页取到取完或到上限 */
async function loadGraphResources(
  stackId: string,
): Promise<{ items: ProvisionStackResource[]; total: number }> {
  const items: ProvisionStackResource[] = [];
  let total = 0;
  for (let page = 1; page <= GRAPH_MAX_PAGES; page += 1) {
    const res = await listProvisionStackResources(stackId, {
      page,
      pageSize: GRAPH_PAGE_SIZE,
    });
    items.push(...(res.items ?? []));
    total = Number(res.total ?? items.length);
    if ((res.items ?? []).length < GRAPH_PAGE_SIZE || items.length >= total) {
      break;
    }
  }
  return { items, total: Math.max(total, items.length) };
}

const ResourceGraphView: React.FC<{ stackId: string }> = ({ stackId }) => {
  const t = useT();
  const { styles, cx } = useProvisionStyles();
  const { data, isLoading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'stack-resource-graph', stackId],
    queryFn: () => loadGraphResources(stackId),
  });
  if (isLoading || !data) return <Spin />;
  return (
    <>
      {data.total > data.items.length && (
        <div className={cx(styles.hint, styles.notice)}>
          {t('pages.provision.resource.graph.truncated', {
            shown: data.items.length,
            total: data.total,
          })}
        </div>
      )}
      <ResourceGraph resources={data.items} />
    </>
  );
};

/** 栈当前状态里的资源；可勾选后申请销毁许可 */
export const ResourcesTab: React.FC<{
  stackId: string;
  /** 给了就显示勾选框与「申请销毁许可」 */
  onPermit?: (addresses: string[]) => void;
  permitText?: string;
  /** 给了就在每行显示「移出」：把这个资源移出状态而不销毁 */
  onForget?: (address: string) => void;
  /** 此刻不能登记移出的原因（已是当前语言的文案）；给了「移出」置灰并提示 */
  forgetBlocker?: string;
}> = ({ stackId, onPermit, permitText, onForget, forgetBlocker }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const [view, setView] = useState<'list' | 'graph'>('list');
  const switcher = (
    <Segmented
      value={view}
      onChange={(v) => setView(v as 'list' | 'graph')}
      options={[
        { value: 'list', label: t('pages.provision.resource.view.list') },
        { value: 'graph', label: t('pages.provision.resource.view.graph') },
      ]}
    />
  );
  if (view === 'graph') {
    return (
      <div>
        <div className={styles.notice}>{switcher}</div>
        <ResourceGraphView stackId={stackId} />
      </div>
    );
  }
  return (
    <ProTable<ProvisionStackResource>
      ghost
      size="small"
      className={styles.tabTable}
      rowKey="address"
      options={false}
      search={{ labelWidth: 'auto', filterType: 'light' }}
      headerTitle={switcher}
      columnEmptyText={t('common.empty')}
      rowSelection={onPermit ? {} : false}
      tableAlertOptionRender={({ selectedRowKeys, onCleanSelected }) => (
        <a
          onClick={() => {
            onPermit?.(selectedRowKeys.map(String));
            onCleanSelected();
          }}
        >
          {permitText}
        </a>
      )}
      columns={[
        {
          title: t('pages.provision.resource.address'),
          dataIndex: 'keyword',
          fieldProps: { placeholder: t('pages.provision.resource.keyword') },
          render: (_, row) => <Code>{row.address}</Code>,
        },
        {
          title: t('pages.provision.resource.type'),
          dataIndex: 'type',
          search: false,
        },
        {
          title: t('pages.provision.resource.externalId'),
          dataIndex: 'externalId',
          search: false,
          render: (_, row) =>
            row.externalId ? (
              <Code copyable>{row.externalId}</Code>
            ) : (
              t('common.empty')
            ),
        },
        {
          title: t('pages.provision.resource.cmdb'),
          search: false,
          width: 130,
          render: (_, row) => {
            if (row.cmdbCiId) {
              return (
                <Link to={`/cmdb/ci/${row.cmdbCiId}`}>
                  {t('pages.provision.resource.cmdb.view')}
                </Link>
              );
            }
            // 没有云上标识的资源（随机数、本地文件之类）本来就不登记
            if (!row.externalId) return t('common.empty');
            return (
              <Tooltip
                title={t('pages.provision.resource.cmdb.missing.tooltip')}
              >
                <Tag>{t('pages.provision.resource.cmdb.missing')}</Tag>
              </Tooltip>
            );
          },
        },
        updateTimeColumn(t, 170),
        ...(onForget
          ? [
              {
                title: t('common.column.action'),
                valueType: 'option',
                width: 90,
                render: (_, row) => (
                  <Tooltip title={forgetBlocker}>
                    <Typography.Link
                      disabled={Boolean(forgetBlocker)}
                      onClick={() => onForget(row.address)}
                    >
                      {t('pages.provision.stateOp.forget.action')}
                    </Typography.Link>
                  </Tooltip>
                ),
              } satisfies ProColumns<ProvisionStackResource>,
            ]
          : []),
      ]}
      request={async (params) =>
        toTableResult(
          await listProvisionStackResources(stackId, {
            page: params.current,
            pageSize: params.pageSize,
            keyword: params.keyword?.trim() || undefined,
          }),
        )
      }
    />
  );
};

/** 最新修订里的取值与跨栈引用 */
export const ConfigTab: React.FC<{
  detail: ProvisionStackDetail;
  versions: ProvisionTemplateVersion[];
  stackNames: Record<string, string>;
}> = ({ detail, versions, stackNames }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const revision = detail.latestRevision;
  if (!revision) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  const version = versions.find((v) => v.id === revision.templateVersionId);
  const defined = formVariables(version?.variables);
  const labels = Object.fromEntries(defined.map((v) => [v.name, v.label]));
  const names = [
    ...new Set([
      ...defined.map((v) => v.name),
      ...Object.keys(revision.variables ?? {}),
      ...(revision.sensitiveNames ?? []),
    ]),
  ];
  const secrets = new Set(revision.sensitiveNames ?? []);
  const refs = Object.fromEntries(
    (detail.references ?? []).map((r) => [r.variable, r]),
  );
  return (
    <div>
      <Descriptions
        size="small"
        column={{ xs: 1, md: 2, xl: 4 }}
        items={[
          {
            key: 'seq',
            label: t('pages.provision.revision.seq'),
            children: `#${revision.seq}`,
          },
          {
            key: 'version',
            label: t('pages.provision.stack.templateVersion'),
            children: version?.label ?? revision.templateVersionId.slice(0, 8),
          },
          {
            key: 'note',
            label: t('pages.provision.revision.note'),
            children: revision.note || t('common.empty'),
          },
        ]}
      />
      {detail.stack.currentRevisionId &&
        detail.stack.currentRevisionId !== revision.id && (
          <div className={styles.hint} style={{ marginBottom: 8 }}>
            {t('pages.provision.revision.notApplied')}
          </div>
        )}
      <SectionTitle>
        {t('pages.provision.apply.section.variables')}
      </SectionTitle>
      <Table
        size="small"
        rowKey="name"
        pagination={false}
        dataSource={names.map((name) => ({ name }))}
        locale={{ emptyText: t('pages.provision.variable.none') }}
        columns={[
          {
            title: t('pages.provision.variable.name'),
            width: 280,
            render: (_, row) => (
              <>
                {labels[row.name] && <div>{labels[row.name]}</div>}
                <Code>{row.name}</Code>
              </>
            ),
          },
          {
            title: t('pages.provision.variable.value'),
            render: (_, row) => {
              const ref = refs[row.name];
              if (ref) {
                return (
                  <>
                    <Tag>{t('pages.provision.reference.from')}</Tag>
                    <Link to={`/provision/stack/${ref.sourceStackId}`}>
                      {stackNames[ref.sourceStackId] ??
                        ref.sourceStackId.slice(0, 8)}
                    </Link>
                    {' · '}
                    <Code>{ref.output}</Code>
                  </>
                );
              }
              if (secrets.has(row.name)) {
                return (
                  <span className={styles.hint}>
                    {t('pages.provision.variable.secretSaved')}
                  </span>
                );
              }
              const literal = revision.variables?.[row.name];
              return literal === undefined ? (
                <span className={styles.hint}>
                  {t('pages.provision.variable.unset')}
                </span>
              ) : (
                <span className={styles.attrValue}>{literalText(literal)}</span>
              );
            },
          },
        ]}
      />
    </div>
  );
};

/** 栈的输出值；敏感输出不返回取值 */
export const OutputsTab: React.FC<{ stackId: string }> = ({ stackId }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const { data, isLoading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'outputs', stackId],
    queryFn: () => getProvisionStackOutputs(stackId).catch(() => undefined),
  });
  if (isLoading) return <Spin />;
  return (
    <Table<ProvisionOutput>
      size="small"
      rowKey="name"
      pagination={false}
      dataSource={data?.outputs ?? []}
      locale={{ emptyText: t('pages.provision.output.none') }}
      columns={[
        {
          title: t('pages.provision.output.name'),
          width: 280,
          render: (_, row) => <Code copyable>{row.name}</Code>,
        },
        {
          title: t('pages.provision.variable.value'),
          render: (_, row) =>
            row.sensitive ? (
              <span className={styles.hint}>
                {t('pages.provision.output.sensitive')}
              </span>
            ) : (
              <span className={styles.attrValue}>{literalText(row.value)}</span>
            ),
        },
      ]}
    />
  );
};

/** 修订历史 */
export const RevisionsTab: React.FC<{
  stackId: string;
  currentRevisionId?: string;
  versions: ProvisionTemplateVersion[];
}> = ({ stackId, currentRevisionId, versions }) => {
  const t = useT();
  const userText = useUserText();
  return (
    <ProTable<ProvisionRevision>
      ghost
      size="small"
      rowKey="id"
      options={false}
      search={false}
      columnEmptyText={t('common.empty')}
      columns={[
        {
          title: t('pages.provision.revision.seq'),
          width: 140,
          render: (_, row) => (
            <>
              #{row.seq}
              {row.id === currentRevisionId && (
                <Tag color="success" style={{ marginInlineStart: 8 }}>
                  {t('pages.provision.revision.current')}
                </Tag>
              )}
            </>
          ),
        },
        {
          title: t('pages.provision.stack.templateVersion'),
          width: 160,
          render: (_, row) => (
            <>
              {versions.find((v) => v.id === row.templateVersionId)?.label ??
                row.templateVersionId.slice(0, 8)}
              {row.upgrade && (
                <Tag style={{ marginInlineStart: 8 }}>
                  {t('pages.provision.revision.upgrade')}
                </Tag>
              )}
            </>
          ),
        },
        { title: t('pages.provision.revision.note'), dataIndex: 'note' },
        {
          title: t('pages.provision.common.creator'),
          width: 140,
          renderText: (_, row) => userText(row.createUser),
        },
        {
          title: t('common.column.createTime'),
          dataIndex: 'createTime',
          valueType: 'dateTime',
          width: 170,
        },
      ]}
      request={async (params) =>
        toTableResult(
          await listProvisionRevisions(stackId, {
            page: params.current,
            pageSize: params.pageSize,
          }),
        )
      }
    />
  );
};

type RefRow = {
  key: string;
  stackId: string;
  stackName: string;
  /** 上层栈里取值的变量名 */
  upperVariable: string;
  /** 下层栈被引用的输出名 */
  output: string;
  /** 取值与下层栈当前的输出不一致（输入已过期）；只有本栈是上层时有 */
  stale?: boolean;
  /** 不符合引用方向：规则强制之前登记的，可以原样保留，改动后须符合 */
  misplaced?: boolean;
};

/**
 * 引用关系：上层栈（引用了本栈的输出）| 本栈 | 下层栈（本栈引用了它们的输出）。
 * 引用登记在平台，输出值由平台从下层栈的状态里取出注入上层栈；下层输出变了，上层标为「输入已过期」。
 */
export const ReferencesTab: React.FC<{
  stackName: string;
  references: ProvisionReference[];
  referencedBy: ProvisionReferenceTo[];
  /** 已变化的变量名（取值与下层栈当前的输出不一致） */
  staleReferences?: string[];
  /** 不符合引用方向的变量名 */
  misplaced?: string[];
  stackNames: Record<string, string>;
}> = ({
  stackName,
  references,
  referencedBy,
  staleReferences,
  misplaced,
  stackNames,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const stale = new Set(staleReferences ?? []);
  const misplacedSet = new Set(misplaced ?? []);
  const upperRows: RefRow[] = referencedBy.map((r, i) => ({
    key: `${r.stackId}:${r.variable}:${r.output}:${i}`,
    stackId: r.stackId,
    stackName: r.stackName ?? stackNames[r.stackId] ?? r.stackId.slice(0, 8),
    upperVariable: r.variable,
    output: r.output,
  }));
  const lowerRows: RefRow[] = references.map((r, i) => ({
    key: `${r.sourceStackId}:${r.variable}:${r.output}:${i}`,
    stackId: r.sourceStackId,
    stackName: stackNames[r.sourceStackId] ?? r.sourceStackId.slice(0, 8),
    upperVariable: r.variable,
    output: r.output,
    stale: stale.has(r.variable),
    misplaced: misplacedSet.has(r.variable),
  }));
  /** upper 为真：第一列是上层栈（引用了本栈的输出）；为假：第一列是下层栈，并标出取值已变化的引用 */
  const side = (upper: boolean, rows: RefRow[]) => (
    <div>
      <div className={styles.hint} style={{ marginBottom: 8 }}>
        {t(
          upper
            ? 'pages.provision.reference.upperTitle'
            : 'pages.provision.reference.lowerTitle',
        )}
      </div>
      <Table<RefRow>
        size="small"
        rowKey="key"
        pagination={false}
        dataSource={rows}
        locale={{
          emptyText: t(
            upper
              ? 'pages.provision.reference.upperEmpty'
              : 'pages.provision.reference.lowerEmpty',
          ),
        }}
        columns={[
          {
            title: t(
              upper
                ? 'pages.provision.reference.upper'
                : 'pages.provision.reference.lower',
            ),
            render: (_, row) => (
              <Link to={`/provision/stack/${row.stackId}`}>
                {row.stackName}
              </Link>
            ),
          },
          {
            title: t('pages.provision.reference.variable'),
            render: (_, row) => (
              <Space size={4}>
                <Code>{row.upperVariable}</Code>
                {row.stale && (
                  <Tag color="warning">
                    {t('pages.provision.reference.stale')}
                  </Tag>
                )}
                {row.misplaced && (
                  <Tooltip title={t('pages.provision.reference.misplaced.tip')}>
                    <Tag color="warning">
                      {t('pages.provision.reference.misplaced')}
                    </Tag>
                  </Tooltip>
                )}
              </Space>
            ),
          },
          {
            title: t('pages.provision.reference.output'),
            render: (_, row) => <Code>{row.output}</Code>,
          },
        ]}
      />
    </div>
  );
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} xl={9}>
        {side(true, upperRows)}
      </Col>
      <Col xs={24} xl={6}>
        <div className={styles.refSelf}>
          <div>{stackName}</div>
          <span className={styles.hint}>
            {t('pages.provision.reference.upperCount', { n: upperRows.length })}
          </span>
          <span className={styles.hint}>
            {t('pages.provision.reference.lowerCount', { n: lowerRows.length })}
          </span>
        </div>
      </Col>
      <Col xs={24} xl={9}>
        {side(false, lowerRows)}
      </Col>
    </Row>
  );
};
