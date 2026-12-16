/** 资源栈详情的只读页签：资源、当前配置、输出、修订、状态版本。 */
import { ProTable } from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import { Descriptions, Empty, Spin, Table, Tag } from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import {
  getProvisionStackOutputs,
  listProvisionRevisions,
  listProvisionStackResources,
  listProvisionStateVersions,
} from '@/services/provision/stack';
import type {
  ProvisionOutput,
  ProvisionRevision,
  ProvisionStackDetail,
  ProvisionStackResource,
  ProvisionStateVersion,
  ProvisionTemplateVersion,
} from '@/services/provision/typings';
import { formatBytes } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import { useUserText } from '../components/hooks';
import { useProvisionStyles } from '../components/styles';
import { Code } from '../components/tags';
import { formVariables, literalText } from '../components/variables';

/** 栈当前状态里的资源；可勾选后申请销毁许可 */
export const ResourcesTab: React.FC<{
  stackId: string;
  /** 给了就显示勾选框与「申请销毁许可」 */
  onPermit?: (addresses: string[]) => void;
  permitText?: string;
}> = ({ stackId, onPermit, permitText }) => {
  const t = useT();
  return (
    <ProTable<ProvisionStackResource>
      ghost
      rowKey="address"
      options={false}
      search={{ labelWidth: 'auto', filterType: 'light' }}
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
          title: t('common.column.updateTime'),
          dataIndex: 'updateTime',
          valueType: 'dateTime',
          search: false,
          width: 170,
        },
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
        column={3}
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

/** 状态版本：每次写状态留一份，只展示元数据（状态内容不出平台） */
export const StateVersionsTab: React.FC<{ stackId: string }> = ({
  stackId,
}) => {
  const t = useT();
  return (
    <ProTable<ProvisionStateVersion>
      ghost
      rowKey="id"
      options={false}
      search={false}
      columnEmptyText={t('common.empty')}
      columns={[
        {
          title: t('pages.provision.state.serial'),
          dataIndex: 'serial',
          width: 100,
        },
        {
          title: t('pages.provision.state.resourceCount'),
          dataIndex: 'resourceCount',
          align: 'right',
          width: 90,
        },
        {
          title: t('pages.provision.state.size'),
          align: 'right',
          width: 100,
          renderText: (_, row) => formatBytes(row.size ?? 0),
        },
        {
          title: t('pages.provision.state.sha256'),
          render: (_, row) => <Code>{row.sha256?.slice(0, 16)}</Code>,
        },
        {
          title: t('pages.provision.state.source'),
          render: (_, row) =>
            row.runId ? (
              <Link to={`/provision/run/${row.runId}`}>
                {row.runId.slice(0, 8)}
              </Link>
            ) : (
              t('pages.provision.state.adopted')
            ),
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
          await listProvisionStateVersions(stackId, {
            page: params.current,
            pageSize: params.pageSize,
          }),
        )
      }
    />
  );
};
