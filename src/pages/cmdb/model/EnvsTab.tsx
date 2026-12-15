/**
 * 环境字典：资源 / 采集源 / 容器集群「环境」字段的候选项，按顺序列出并统计使用数。
 * 严格模式（core 配置 cmdb.env_strict）下资源与采集源只能从启用项里选；缺省只作候选。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  ModalForm,
  ProFormDigit,
  ProFormText,
  ProTable,
} from '@ant-design/pro-components';
import { useQueryClient } from '@umijs/max';
import { App, Button, Popconfirm, Switch, Tag } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  createEnv,
  deleteEnv,
  listEnvs,
  updateEnv,
} from '@/services/cmdb/insight';
import type { CmdbEnv } from '@/services/cmdb/typings';
import { usePermissions } from '@/services/system/permissions';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { ENV_MAX_LEN } from '../components/EnvSelect';

const count = (v?: string) => Number(v ?? 0);

export const EnvsTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const has = usePermissions();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const queryClient = useQueryClient();
  const actionRef = useRef<ActionType>(null);
  const [strict, setStrict] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<CmdbEnv | null>(null);
  const canCreate = has('cmdb.model.create');
  const canEdit = has('cmdb.model.edit');
  const canDelete = has('cmdb.model.delete');

  const refresh = () => {
    // 表单里的候选项按字典缓存，字典改动后一并失效
    queryClient.invalidateQueries({ queryKey: ['cmdb', 'envs'] });
    actionRef.current?.reload();
  };

  const toggleEnabled = async (row: CmdbEnv, enabled: boolean) => {
    await updateEnv(row.code, { enabled });
    message.success(t('common.msg.saved'));
    refresh();
  };

  const inUse = (row: CmdbEnv) =>
    count(row.ciCount) + count(row.sourceCount) + count(row.clusterCount) > 0;

  const columns: ProColumns<CmdbEnv>[] = [
    {
      title: t('pages.cmdb.env.column.code'),
      dataIndex: 'code',
      render: (_, r) => <Tag>{r.code}</Tag>,
    },
    { title: t('pages.cmdb.env.column.name'), dataIndex: 'name' },
    {
      title: t('pages.cmdb.env.column.sort'),
      dataIndex: 'sort',
      width: 90,
    },
    {
      title: t('common.column.enabled'),
      dataIndex: 'enabled',
      width: 90,
      render: (_, r) => (
        <Switch
          size="small"
          checked={r.enabled}
          disabled={!canEdit}
          onChange={(v) => toggleEnabled(r, v)}
        />
      ),
    },
    {
      title: t('pages.cmdb.env.column.usage'),
      dataIndex: 'ciCount',
      render: (_, r) =>
        t('pages.cmdb.env.usage', {
          cis: count(r.ciCount),
          sources: count(r.sourceCount),
          clusters: count(r.clusterCount),
        }),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 120,
      hideInTable: !canEdit && !canDelete,
      render: (_, r) => [
        canEdit && (
          <a key="edit" onClick={() => setEditRow(r)}>
            {t('common.action.edit')}
          </a>
        ),
        canDelete && (
          <Popconfirm
            key="delete"
            title={t('pages.cmdb.env.delete.confirm', { code: r.code })}
            disabled={inUse(r)}
            onConfirm={async () => {
              await deleteEnv(r.code);
              message.success(t('common.msg.deleted'));
              refresh();
            }}
          >
            <a
              style={inUse(r) ? { color: 'rgba(0,0,0,.25)' } : undefined}
              title={inUse(r) ? t('pages.cmdb.env.delete.inUse') : undefined}
            >
              {t('common.action.delete')}
            </a>
          </Popconfirm>
        ),
      ],
    },
  ];

  return (
    <>
      <ProTable<CmdbEnv>
        headerTitle={
          <HintIcon>
            {strict
              ? t('pages.cmdb.env.notice.strict')
              : t('pages.cmdb.env.notice.loose')}
          </HintIcon>
        }
        columnEmptyText={t('common.empty')}
        cardBordered
        rowKey="code"
        actionRef={actionRef}
        search={false}
        options={false}
        pagination={false}
        columns={columns}
        scroll={{ x: 'max-content' }}
        request={async () => {
          const result = await listEnvs();
          setStrict(!!result.strict);
          return { data: result.items, success: true };
        }}
        toolBarRender={() =>
          canCreate
            ? [
                <Button
                  key="create"
                  type="primary"
                  onClick={() => setCreateOpen(true)}
                >
                  {t('pages.cmdb.env.create.title')}
                </Button>,
              ]
            : []
        }
      />
      <ModalForm<{ code: string; name: string; sort?: number }>
        key="create-env"
        title={t('pages.cmdb.env.create.title')}
        width={480}
        open={createOpen}
        onOpenChange={setCreateOpen}
        modalProps={{ destroyOnHidden: true }}
        submitter={submitter.create}
        onFinish={async (values) => {
          await createEnv({
            code: values.code.trim(),
            name: values.name.trim(),
            sort: values.sort,
          });
          message.success(t('common.msg.created'));
          refresh();
          return true;
        }}
      >
        <ProFormText
          name="code"
          label={t('pages.cmdb.env.column.code')}
          tooltip={t('pages.cmdb.env.form.code.hint')}
          rules={[
            rules.required(t('pages.cmdb.env.column.code')),
            rules.max(ENV_MAX_LEN),
            {
              pattern: /^\S+$/,
              message: t('pages.cmdb.env.form.code.pattern'),
            },
          ]}
        />
        <ProFormText
          name="name"
          label={t('pages.cmdb.env.column.name')}
          rules={[
            rules.required(t('pages.cmdb.env.column.name')),
            rules.max(64),
          ]}
        />
        <ProFormDigit
          name="sort"
          label={t('pages.cmdb.env.column.sort')}
          tooltip={t('pages.cmdb.env.form.sort.hint')}
          min={0}
          max={100000}
          fieldProps={{ precision: 0 }}
        />
      </ModalForm>
      {editRow && (
        <ModalForm<{ name: string; sort?: number }>
          key={`edit-env-${editRow.code}`}
          title={t('pages.cmdb.env.edit.title', { code: editRow.code })}
          width={480}
          open={!!editRow}
          onOpenChange={(v) => !v && setEditRow(null)}
          modalProps={{ destroyOnHidden: true }}
          submitter={submitter.save}
          initialValues={{ name: editRow.name, sort: editRow.sort }}
          onFinish={async (values) => {
            await updateEnv(editRow.code, {
              name: values.name.trim(),
              sort: values.sort,
            });
            message.success(t('common.msg.saved'));
            setEditRow(null);
            refresh();
            return true;
          }}
        >
          <ProFormText
            name="name"
            label={t('pages.cmdb.env.column.name')}
            rules={[
              rules.required(t('pages.cmdb.env.column.name')),
              rules.max(64),
            ]}
          />
          <ProFormDigit
            name="sort"
            label={t('pages.cmdb.env.column.sort')}
            min={0}
            max={100000}
            fieldProps={{ precision: 0 }}
          />
        </ModalForm>
      )}
    </>
  );
};
