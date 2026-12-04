/** 采集源的运行记录抽屉。 */
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Drawer, Space, Tag, Typography } from 'antd';
import type React from 'react';
import { JsonView } from '@/components/JsonView';
import { listRuns, type SyncRun, type SyncSource } from '@/services/cmdb/sync';
import { useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { CMDB_RUN_STATUS_META } from './meta';

/** 运行记录抽屉 */
export const RunsDrawer: React.FC<{
  source: SyncSource | null;
  onClose: () => void;
}> = ({ source, onClose }) => {
  const t = useT();
  const statusEnum = useValueEnum(CMDB_RUN_STATUS_META);
  const columns: ProColumns<SyncRun>[] = [
    {
      title: t('pages.cmdb.sync.run.column.startTime'),
      dataIndex: 'startTime',
      valueType: 'dateTime',
      width: 160,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 90,
    },
    {
      title: t('pages.cmdb.sync.run.column.counts'),
      render: (_, r) => (
        <Space size={4} wrap>
          <Tag>{t('pages.cmdb.sync.run.discovered', { n: r.discovered })}</Tag>
          <Tag color="green">
            {t('pages.cmdb.sync.run.created', { n: r.created })}
          </Tag>
          <Tag color="blue">
            {t('pages.cmdb.sync.run.updated', { n: r.updated })}
          </Tag>
          <Tag color="orange">
            {t('pages.cmdb.sync.run.disappeared', { n: r.disappeared })}
          </Tag>
          <Tag color="red">
            {t('pages.cmdb.sync.run.retired', { n: r.retired })}
          </Tag>
          {r.failed > 0 && (
            <Tag color="volcano">
              {t('pages.cmdb.sync.run.failed', { n: r.failed })}
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.cmdb.sync.run.column.error'),
      dataIndex: 'error',
      ellipsis: true,
      render: (_, r) =>
        r.error ? (
          <Typography.Text type="danger" ellipsis={{ tooltip: r.error }}>
            {r.error}
          </Typography.Text>
        ) : (
          t('common.empty')
        ),
    },
  ];
  return (
    <Drawer
      title={
        source ? t('pages.cmdb.sync.run.title', { name: source.name }) : ''
      }
      size={960}
      open={!!source}
      onClose={onClose}
      destroyOnHidden
    >
      {source && (
        <ProTable<SyncRun>
          rowKey="id"
          search={false}
          options={{ reload: true, density: false, setting: false }}
          size="small"
          columns={columns}
          expandable={{
            rowExpandable: (r) => (r.errors?.length ?? 0) > 0,
            expandedRowRender: (r) => (
              <JsonView value={r.errors} maxHeight={240} />
            ),
          }}
          request={async (params) => {
            const result = await listRuns(source.id, {
              page: params.current,
              pageSize: params.pageSize,
            });
            return toTableResult(result);
          }}
        />
      )}
    </Drawer>
  );
};
