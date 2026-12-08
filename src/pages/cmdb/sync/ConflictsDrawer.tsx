/** 采集源的同步冲突抽屉（含认领弹窗）。 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ModalForm, ProForm, ProTable } from '@ant-design/pro-components';
import { Alert, App, Drawer, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  claimConflict,
  listConflicts,
  type SyncConflict,
  type SyncSource,
} from '@/services/cmdb/sync';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { CISelect } from '../components/CISelect';
import { useSyncStyles } from './style';

/** 同步冲突抽屉：该采集源当前仍未能写入的采集行与原因 */
export const ConflictsDrawer: React.FC<{
  source: SyncSource | null;
  onClose: () => void;
}> = ({ source, onClose }) => {
  const t = useT();
  const { styles } = useSyncStyles();
  const { message } = App.useApp();
  const has = usePermissions();
  const tableRef = useRef<ActionType>(null);
  const [claimRow, setClaimRow] = useState<SyncConflict | null>(null);
  // 清单不完整（某个模型的冲突数达到留存上限）
  const [capped, setCapped] = useState(false);
  const columns: ProColumns<SyncConflict>[] = [
    {
      title: t('pages.cmdb.ci.column.model'),
      dataIndex: 'modelName',
      width: 120,
      render: (_, r) => r.modelName || r.modelCode,
    },
    {
      title: t('pages.cmdb.ci.column.name'),
      dataIndex: 'name',
      width: 180,
      ellipsis: true,
    },
    {
      title: t('pages.cmdb.sync.conflict.column.externalId'),
      dataIndex: 'externalId',
      width: 180,
      ellipsis: true,
      copyable: true,
    },
    {
      title: t('pages.cmdb.sync.conflict.column.reason'),
      dataIndex: 'reason',
      ellipsis: true,
    },
    {
      title: t('pages.cmdb.sync.conflict.column.firstSeen'),
      dataIndex: 'firstSeen',
      valueType: 'dateTime',
      width: 160,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 80,
      // 认领会改写资源：除采集源权限外还须有编辑资源权限（与后端一致）
      hideInTable: !has('cmdb.sync.edit') || !has('cmdb.ci.edit'),
      render: (_, r) => (
        <a onClick={() => setClaimRow(r)}>
          {t('pages.cmdb.sync.conflict.claim')}
        </a>
      ),
    },
  ];
  return (
    <Drawer
      title={
        source ? t('pages.cmdb.sync.conflict.title', { name: source.name }) : ''
      }
      size={960}
      open={!!source}
      onClose={onClose}
      destroyOnHidden
    >
      {source && (
        <>
          <Typography.Paragraph type="secondary">
            {t('pages.cmdb.sync.conflict.tip')}
          </Typography.Paragraph>
          {capped && (
            <Alert
              type="warning"
              showIcon
              title={t('pages.cmdb.sync.conflict.capped')}
              style={{ marginBottom: 16 }}
            />
          )}
          <ProTable<SyncConflict>
            columnEmptyText={t('common.empty')}
            className={styles.drawerTable}
            actionRef={tableRef}
            rowKey={(r) => `${r.modelCode}/${r.externalId}`}
            search={false}
            // 缺省小号；用 defaultSize 而不是 size，工具栏的密度切换才能生效
            defaultSize="small"
            ghost
            columns={columns}
            request={async (params) => {
              const result = await listConflicts(source.id, {
                page: params.current,
                pageSize: params.pageSize,
              });
              setCapped(!!result.capped);
              return {
                data: result.items ?? [],
                total: Number(result.total ?? 0),
                success: true,
              };
            }}
          />
          {/* 认领：选一条同类型的已有资源，绑定为这条采集数据的落点 */}
          <ModalForm<{ ciId: string }>
            key={claimRow ? `${claimRow.modelCode}/${claimRow.externalId}` : ''}
            title={t('pages.cmdb.sync.conflict.claim.title', {
              name: claimRow?.name ?? '',
            })}
            width={520}
            open={!!claimRow}
            onOpenChange={(open) => {
              if (!open) setClaimRow(null);
            }}
            modalProps={{ destroyOnHidden: true }}
            onFinish={async ({ ciId }) => {
              if (!claimRow) return false;
              try {
                await claimConflict(source.id, {
                  modelCode: claimRow.modelCode,
                  externalId: claimRow.externalId,
                  ciId,
                });
              } catch {
                return false; // authRequest 已提示
              }
              message.success(t('pages.cmdb.sync.conflict.claimed'));
              tableRef.current?.reload();
              return true;
            }}
          >
            <Typography.Paragraph type="secondary">
              {t('pages.cmdb.sync.conflict.claim.tip')}
            </Typography.Paragraph>
            <Alert
              type="warning"
              showIcon
              title={t('pages.cmdb.sync.conflict.claim.warning')}
              style={{ marginBottom: 16 }}
            />
            <ProForm.Item
              name="ciId"
              label={t('pages.cmdb.sync.conflict.claim.target')}
              rules={[{ required: true }]}
            >
              <CISelect
                modelCode={claimRow?.modelCode}
                placeholder={t('pages.cmdb.ci.filter.relTarget.placeholder')}
              />
            </ProForm.Item>
          </ModalForm>
        </>
      )}
    </Drawer>
  );
};
