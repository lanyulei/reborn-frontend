/**
 * 镜像仓库页签：登记 / 编辑 / 删除；口令只写不读。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）。
 */
import type { ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Space, Tag } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatTime } from '@/features/cicd/format';
import {
  CICD_LIMITS,
  REGISTRY_KIND_META,
  REGISTRY_KIND_ORDER,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  createCicdRegistry,
  deleteCicdRegistry,
  listCicdRegistries,
  updateCicdRegistry,
} from '@/services/cicd/integration';
import type { CicdRegistry, CicdRegistrySpec } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

// ---------------------------------------------------------------------------
// 镜像仓库
// ---------------------------------------------------------------------------

const RegistryDrawer: React.FC<{
  row: CicdRegistry | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const kindOptions = useOptions(REGISTRY_KIND_META, REGISTRY_KIND_ORDER);
  return (
    <DrawerForm<CicdRegistrySpec>
      title={
        row
          ? t('pages.cicd.registry.edit.title', { name: row.spec.name })
          : t('pages.cicd.registry.create')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? { ...row.spec, secret: undefined }
          : { kind: 2, enabled: true, insecure: false }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdRegistrySpec = {
          name: values.name.trim(),
          kind: values.kind,
          server: values.server.trim(),
          prefix: values.prefix?.trim() || undefined,
          username: values.username?.trim() || undefined,
          secret: values.secret || undefined,
          insecure: values.insecure ?? false,
          enabled: values.enabled ?? true,
          description: values.description?.trim() || undefined,
        };
        if (row)
          await updateCicdRegistry(row.id, { spec, version: row.version });
        else await createCicdRegistry(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.cicd.registry.column.kind')}
        colProps={HALF}
        options={kindOptions}
        allowClear={false}
      />
      <ProFormText
        name="server"
        label={t('pages.cicd.registry.column.server')}
        tooltip={t('pages.cicd.registry.form.server.tooltip')}
        colProps={HALF}
        rules={[rules.required(t('pages.cicd.registry.column.server'))]}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormText
        name="prefix"
        label={t('pages.cicd.registry.form.prefix')}
        tooltip={t('pages.cicd.registry.form.prefix.tooltip')}
        colProps={HALF}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormText
        name="username"
        label={t('pages.cicd.credential.form.username')}
        colProps={HALF}
        fieldProps={{ maxLength: 128 }}
      />
      <ProFormText.Password
        name="secret"
        label={t('pages.cicd.registry.form.secret')}
        colProps={HALF}
        placeholder={
          row?.hasSecret
            ? t('pages.cicd.credential.form.secret.keep')
            : undefined
        }
        fieldProps={{ autoComplete: 'new-password', maxLength: 4096 }}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="insecure"
        label={t('pages.cicd.registry.form.insecure')}
        tooltip={t('pages.cicd.registry.form.insecure.tooltip')}
        colProps={HALF}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
    </DrawerForm>
  );
};

export const RegistryTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const kindText = useEnumText(REGISTRY_KIND_META);
  const [formRow, setFormRow] = useState<CicdRegistry | null | undefined>(
    undefined,
  );
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'registries'],
    queryFn: async () =>
      (await listCicdRegistries(undefined, { silent: true })).items ?? [],
  });
  const canManage = has('cicd.integration.registry');

  const columns: ProColumns<CicdRegistry>[] = [
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      render: (_, r) => (
        <div>
          <Space size={6}>
            <span className={styles.cellTitle}>{r.spec.name}</span>
            <Tag>{kindText(r.spec.kind)}</Tag>
            {r.spec.insecure && (
              <Tag color="warning">
                {t('pages.cicd.registry.form.insecure')}
              </Tag>
            )}
            {r.spec.enabled === false && <Tag>{t('enum.enabled.false')}</Tag>}
          </Space>
          <div className={styles.cellSub}>{r.spec.description}</div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.registry.column.server'),
      dataIndex: ['spec', 'server'],
      render: (_, r) => (
        <span className={styles.code}>
          {r.spec.server}
          {r.spec.prefix ? `/${r.spec.prefix}` : ''}
        </span>
      ),
    },
    {
      title: t('pages.cicd.credential.form.username'),
      dataIndex: ['spec', 'username'],
      width: 140,
      render: (_, r) => r.spec.username || t('pages.cicd.registry.anonymous'),
    },
    {
      title: t('pages.cicd.scm.column.apps'),
      dataIndex: 'appCount',
      width: 80,
      render: (_, r) => r.appCount ?? 0,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, r) => formatTime(r.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 120,
      hideInTable: !canManage,
      render: (_, r) => [
        <a key="edit" onClick={() => setFormRow(r)}>
          {t('common.action.edit')}
        </a>,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cicd.registry.delete.title', { name: r.spec.name })}
          description={t('pages.cicd.registry.delete.description')}
          onConfirm={async () => {
            await deleteCicdRegistry(r.id);
            message.success(t('common.msg.deleted'));
            void query.refetch();
          }}
        />,
      ],
    },
  ];

  return (
    <>
      <ProTable<CicdRegistry>
        cardBordered
        rowKey="id"
        search={false}
        options={{ reload: () => void query.refetch() }}
        pagination={false}
        loading={query.isFetching}
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.registry.create')}
            </CreateButton>
          )
        }
        dataSource={query.data ?? []}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
      />
      {formRow !== undefined && (
        <RegistryDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={() => {
            setFormRow(undefined);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};
