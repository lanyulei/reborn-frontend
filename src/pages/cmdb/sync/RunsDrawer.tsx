/** 采集源的运行记录抽屉。 */
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Drawer, Select, Space, Tag, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { JsonView } from '@/components/JsonView';
import {
  type CmdbRunStatus,
  listRuns,
  type SyncRun,
  type SyncSource,
} from '@/services/cmdb/sync';
import { useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { CMDB_RUN_STATUS_META } from './meta';
import { useSyncStyles } from './style';

/** 运行记录的状态：没有「从未运行」，那是采集源自己的状态 */
type RunStatus = Exclude<CmdbRunStatus, 'never'>;
const RUN_STATUSES: RunStatus[] = ['running', 'succeeded', 'failed'];

/** 运行记录抽屉 */
export const RunsDrawer: React.FC<{
  source: SyncSource | null;
  onClose: () => void;
}> = ({ source, onClose }) => {
  const t = useT();
  const { styles } = useSyncStyles();
  const statusEnum = useValueEnum(CMDB_RUN_STATUS_META);
  // 抽屉内容随关闭销毁（destroyOnHidden），但本组件不卸载：关闭时把筛选清掉，下次打开从「全部」开始
  const [status, setStatus] = useState<RunStatus>();
  const handleClose = () => {
    setStatus(undefined);
    onClose();
  };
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
      onClose={handleClose}
      destroyOnHidden
    >
      {source && (
        <ProTable<SyncRun>
          columnEmptyText={t('common.empty')}
          className={styles.drawerTable}
          rowKey="id"
          search={false}
          // 缺省小号；用 defaultSize 而不是 size，工具栏的密度切换才能生效
          defaultSize="small"
          ghost
          columns={columns}
          // 筛选变化时回到第一页重新查询
          params={{ status }}
          // 放在工具栏左侧（标题位）；标题位自带加粗，筛选框要显式还原成常规字重
          headerTitle={
            <Select<RunStatus>
              allowClear
              style={{ width: 160, fontWeight: 'normal' }}
              placeholder={t('pages.cmdb.sync.run.statusFilter')}
              value={status}
              onChange={setStatus}
              options={RUN_STATUSES.map((s) => ({
                value: s,
                label: t(CMDB_RUN_STATUS_META[s].textId),
              }))}
            />
          }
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
              status: params.status,
            });
            return toTableResult(result);
          }}
        />
      )}
    </Drawer>
  );
};
