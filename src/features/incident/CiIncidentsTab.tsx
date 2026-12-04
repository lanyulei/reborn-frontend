/**
 * CMDB 资源详情页的「故障」页签（由故障域提供，资源详情页只引入并放置）：影响该资源的故障，取自故障列表接口
 * 按 ciId 过滤。没有故障列表菜单的用户不出现这个页签，也不发请求；页签内容首次切到时才挂载。
 */
import { Link, useAccess, useQuery } from '@umijs/max';
import { Alert, Button, Table } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { listIncidents } from '@/services/incident/incident';
import { getIncidentErrorMessage } from '@/services/incident/request';
import type { Incident } from '@/services/incident/typings';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { incidentPath } from './meta';
import { RefName, SeverityTag, StatusBadge } from './tags';

const PAGE_SIZE = 10;
type CiIncidents = { items: Incident[]; total: number; error?: string };
const NO_DATA: CiIncidents = { items: [], total: 0 };

export const CiIncidentsPanel: React.FC<{ ciId: string }> = ({ ciId }) => {
  const t = useT();
  const [page, setPage] = useState(1);
  // 换页 / 重试期间沿用上一次的结果；失败时清空，错误提示一直留到下一次成功
  const {
    data = NO_DATA,
    isFetching: loading,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['incident', 'ci-tab', ciId, page],
    queryFn: async (): Promise<CiIncidents> => {
      try {
        const res = await listIncidents(
          { ciId, page, pageSize: PAGE_SIZE },
          { silent: true },
        );
        return { items: res.items ?? [], total: Number(res.total ?? 0) };
      } catch (e) {
        return {
          items: [],
          total: 0,
          error: getIncidentErrorMessage(e, t('pages.incident.ciTab.failed')),
        };
      }
    },
    placeholderData: (previous) => previous,
  });
  const error = data.error;

  return (
    <div>
      {error && (
        <Alert
          type="error"
          showIcon
          title={error}
          action={
            <Button size="small" loading={loading} onClick={() => void load()}>
              {t('pages.incident.retry')}
            </Button>
          }
          style={{ marginBottom: 12 }}
        />
      )}
      <Table<Incident>
        rowKey="id"
        size="small"
        loading={loading}
        dataSource={data.items}
        pagination={{
          current: page,
          pageSize: PAGE_SIZE,
          total: data.total,
          onChange: setPage,
          hideOnSinglePage: true,
        }}
        locale={{ emptyText: t('pages.incident.ciTab.empty') }}
        columns={[
          {
            title: t('pages.incident.field.severity'),
            dataIndex: 'severity',
            width: 90,
            render: (_, r) => <SeverityTag severity={r.severity} />,
          },
          {
            title: t('pages.incident.field.number'),
            dataIndex: 'number',
            width: 170,
            render: (_, r) => <Link to={incidentPath(r.id)}>{r.number}</Link>,
          },
          {
            title: t('pages.incident.field.title'),
            dataIndex: 'title',
            ellipsis: true,
            render: (_, r) => <Link to={incidentPath(r.id)}>{r.title}</Link>,
          },
          {
            title: t('common.column.status'),
            dataIndex: 'status',
            width: 100,
            render: (_, r) => <StatusBadge status={r.status} />,
          },
          {
            title: t('pages.incident.field.commander'),
            dataIndex: 'commander',
            width: 110,
            ellipsis: true,
            render: (_, r) => <RefName ref={r.commander} />,
          },
          {
            title: t('pages.incident.field.openTime'),
            dataIndex: 'openTime',
            width: 160,
            render: (_, r) => formatTime(r.openTime),
          },
        ]}
      />
    </div>
  );
};

/** 用法：`const incidentTabs = useCiIncidentsTab(ci)`，再把 `...incidentTabs` 放进 Tabs 的 items。 */
export const useCiIncidentsTab = (
  ci?: { id: string } | null,
): { key: string; label: string; children: React.ReactNode }[] => {
  const t = useT();
  const access = useAccess();
  const enabled = Boolean(access.canIncidentList);
  const id = ci?.id;
  return useMemo(
    () =>
      enabled && id
        ? [
            {
              key: 'incidents',
              label: t('pages.incident.ciTab.title'),
              children: <CiIncidentsPanel ciId={id} />,
            },
          ]
        : [],
    [enabled, id, t],
  );
};
