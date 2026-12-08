import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Alert, Descriptions, Drawer, Spin, Tag } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { CMDB_ACTION_META, CMDB_CI_STATUS_META } from '@/features/cmdb/meta';
import { getCIAt, listCIHistory } from '@/services/cmdb/ci';
import type { CmdbCI, CmdbField, CmdbHistory } from '@/services/cmdb/typings';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { HistoryDiff, isRelationAction } from '../components/HistoryDiff';
import { renderAttrValue } from '../components/schema';
import { useSourceText } from '../components/useSourceText';
import { useUserNames } from '../components/useUserNames';

export const HistoryPanel: React.FC<{
  ciId: string;
  version: string;
  fields: CmdbField[];
}> = ({ ciId, version, fields }) => {
  const t = useT();
  const actionEnum = useValueEnum(CMDB_ACTION_META);
  const userNames = useUserNames();
  const sourceText = useSourceText();
  const statusText = useEnumText(CMDB_CI_STATUS_META);
  // 时间点回溯：查看某条变更发生后那一刻的资源状态
  const [stateAt, setStateAt] = useState<{
    time: string;
    loading: boolean;
    ci?: CmdbCI;
    deleted?: boolean;
  } | null>(null);
  const openStateAt = (time: string) => {
    setStateAt({ time, loading: true });
    getCIAt(ciId, time)
      .then((res) =>
        setStateAt((cur) =>
          cur?.time === time
            ? { time, loading: false, ci: res.ci, deleted: res.deleted }
            : cur,
        ),
      )
      // authRequest 已提示；关闭抽屉
      .catch(() => setStateAt((cur) => (cur?.time === time ? null : cur)));
  };
  const columns: ProColumns<CmdbHistory>[] = [
    {
      title: t('pages.cmdb.detail.history.column.time'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      width: 170,
    },
    {
      title: t('pages.cmdb.detail.history.column.action'),
      dataIndex: 'action',
      valueEnum: actionEnum,
      width: 100,
    },
    {
      title: t('pages.cmdb.detail.history.column.operator'),
      dataIndex: 'operator',
      width: 220,
      ellipsis: true,
      copyable: true,
      renderText: (val) => userNames[val ?? ''] || val,
    },
    {
      title: t('pages.cmdb.detail.history.column.source'),
      dataIndex: 'source',
      width: 100,
      renderText: (val) => sourceText(val),
    },
    {
      title: t('pages.cmdb.detail.history.column.diff'),
      dataIndex: 'diff',
      render: (_, r) => (
        <HistoryDiff summary action={r.action} diff={r.diff} fields={fields} />
      ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 90,
      render: (_, r) =>
        r.createTime ? (
          <a onClick={() => openStateAt(r.createTime as string)}>
            {t('pages.cmdb.detail.history.stateAt')}
          </a>
        ) : null,
    },
  ];
  return (
    <>
      {/* 与用户管理页的表格保持一致：默认密度 + 工具栏（刷新 / 密度 / 列设置）；
          历史列无可筛选项，不渲染查询表单 */}
      <ProTable<CmdbHistory>
        columnEmptyText={t('common.empty')}
        cardBordered
        key={version}
        rowKey="id"
        search={false}
        columns={columns}
        expandable={{
          rowExpandable: (r) => !isRelationAction(r.action),
          expandedRowRender: (r) => (
            <HistoryDiff action={r.action} diff={r.diff} fields={fields} />
          ),
        }}
        request={async (params) => {
          const result = await listCIHistory(ciId, {
            page: params.current,
            pageSize: params.pageSize,
          });
          return toTableResult(result);
        }}
      />
      <Drawer
        title={t('pages.cmdb.detail.history.stateAt.title', {
          time: stateAt ? new Date(stateAt.time).toLocaleString() : '',
        })}
        size={640}
        open={!!stateAt}
        onClose={() => setStateAt(null)}
        destroyOnHidden
      >
        {stateAt?.loading && <Spin />}
        {stateAt?.ci && (
          <>
            <Alert
              type={stateAt.deleted ? 'warning' : 'info'}
              showIcon
              title={t(
                stateAt.deleted
                  ? 'pages.cmdb.detail.history.stateAt.deleted'
                  : 'pages.cmdb.detail.history.stateAt.tip',
              )}
              style={{ marginBottom: 16 }}
            />
            <Descriptions
              column={1}
              size="small"
              bordered
              items={[
                {
                  key: 'name',
                  label: t('pages.cmdb.ci.column.name'),
                  children: stateAt.ci.name,
                },
                {
                  key: 'status',
                  label: t('common.column.status'),
                  children: statusText(stateAt.ci.status),
                },
                {
                  key: 'env',
                  label: t('pages.cmdb.ci.column.env'),
                  children: stateAt.ci.env || t('common.empty'),
                },
                {
                  key: 'tags',
                  label: t('pages.cmdb.ci.column.tags'),
                  children: stateAt.ci.tags?.length
                    ? stateAt.ci.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)
                    : t('common.empty'),
                },
                ...fields
                  .filter((f) => !f.deprecated)
                  .map((f) => ({
                    key: `attr-${f.code}`,
                    label: f.name,
                    children: renderAttrValue(
                      f,
                      stateAt.ci?.attrs?.[f.code],
                      t,
                    ),
                  })),
              ]}
            />
          </>
        )}
      </Drawer>
    </>
  );
};
