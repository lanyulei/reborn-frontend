/**
 * 凭据表（全局凭据 / 项目凭据共用）：变量名、类型、受保护、说明；新建 / 编辑 / 删除。密文只写不读。
 */

import type { ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Tag } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatTime } from '@/features/cicd/format';
import {
  CICD_LIMITS,
  CREDENTIAL_KIND_META,
  CREDENTIAL_KIND_ORDER,
  VAR_NAME_REGEX,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  createCicdCredential,
  deleteCicdCredential,
  listCicdCredentials,
  updateCicdCredential,
} from '@/services/cicd/integration';
import type {
  CicdCredential,
  CicdCredentialSpec,
  CredentialKind,
} from '@/services/cicd/typings';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface Values {
  name: string;
  kind: CredentialKind;
  username?: string;
  secret?: string;
  protected?: boolean;
  description?: string;
}

const CredentialDrawer: React.FC<{
  projectId?: string;
  row: CicdCredential | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ projectId, row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const kindOptions = useOptions(CREDENTIAL_KIND_META, CREDENTIAL_KIND_ORDER);
  return (
    <DrawerForm<Values>
      title={
        row
          ? t('pages.cicd.credential.edit.title', { name: row.spec.name })
          : t('pages.cicd.credential.create')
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
          ? {
              name: row.spec.name,
              kind: row.spec.kind,
              username: row.spec.username,
              protected: row.spec.protected,
              description: row.spec.description,
            }
          : { kind: 1, protected: false }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdCredentialSpec = {
          projectId: projectId || undefined,
          name: values.name.trim(),
          kind: values.kind,
          username: values.kind === 2 ? values.username?.trim() : undefined,
          secret: values.secret ? values.secret : undefined,
          protected: values.protected ?? false,
          description: values.description?.trim() || undefined,
        };
        if (row)
          await updateCicdCredential(row.id, { spec, version: row.version });
        else await createCicdCredential(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.credential.column.name')}
        tooltip={t('pages.cicd.credential.form.name.tooltip')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.credential.column.name')),
          {
            pattern: VAR_NAME_REGEX,
            message: t('pages.cicd.credential.form.name.rule'),
          },
        ]}
        fieldProps={{ maxLength: 64 }}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.cicd.credential.column.kind')}
        colProps={HALF}
        options={kindOptions}
        allowClear={false}
      />
      <ProFormDependency name={['kind']}>
        {({ kind }) =>
          kind === 2 ? (
            <ProFormText
              name="username"
              label={t('pages.cicd.credential.form.username')}
              tooltip={t('pages.cicd.credential.form.username.tooltip')}
              colProps={HALF}
              rules={[rules.required(t('pages.cicd.credential.form.username'))]}
              fieldProps={{ maxLength: 128 }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormText.Password
        name="secret"
        label={t('pages.cicd.credential.form.secret')}
        tooltip={t('pages.cicd.credential.form.secret.tooltip')}
        colProps={FULL}
        placeholder={
          row ? t('pages.cicd.credential.form.secret.keep') : undefined
        }
        rules={
          row
            ? undefined
            : [rules.required(t('pages.cicd.credential.form.secret'))]
        }
        fieldProps={{ autoComplete: 'new-password', maxLength: 65536 }}
      />
      <ProFormSwitch
        name="protected"
        label={t('pages.cicd.credential.column.protected')}
        tooltip={t('pages.cicd.credential.form.protected.tooltip')}
        colProps={HALF}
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
    </DrawerForm>
  );
};

export const CredentialTable: React.FC<{
  projectId?: string;
  canManage?: boolean;
  /** 作为整页的主列表（交付集成页）：卡片边框、常规行高、带工具栏，与别的列表页一致；缺省是嵌在详情页里的紧凑表格 */
  page?: boolean;
}> = ({ projectId, canManage = true, page = false }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const kindText = useEnumText(CREDENTIAL_KIND_META);
  const [formRow, setFormRow] = useState<CicdCredential | null | undefined>(
    undefined,
  );
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'credentials', projectId ?? ''],
    queryFn: async () =>
      (
        await listCicdCredentials(
          { projectId: projectId || undefined },
          { silent: true },
        )
      ).items ?? [],
  });

  const columns: ProColumns<CicdCredential>[] = [
    {
      title: t('pages.cicd.credential.column.name'),
      dataIndex: ['spec', 'name'],
      render: (_, c) => (
        <div>
          <span className={styles.code}>{c.spec.name}</span>
          {c.spec.description && (
            <div className={styles.cellSub}>{c.spec.description}</div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.credential.column.kind'),
      dataIndex: ['spec', 'kind'],
      width: 140,
      render: (_, c) => kindText(c.spec.kind),
    },
    {
      title: t('pages.cicd.credential.form.username'),
      dataIndex: ['spec', 'username'],
      width: 160,
      render: (_, c) => c.spec.username || t('common.empty'),
    },
    {
      title: t('pages.cicd.credential.column.protected'),
      dataIndex: ['spec', 'protected'],
      width: 100,
      render: (_, c) =>
        c.spec.protected ? (
          <Tag color="gold">{t('pages.cicd.common.yes')}</Tag>
        ) : (
          <Tag>{t('pages.cicd.common.no')}</Tag>
        ),
    },
    ...(projectId
      ? []
      : [
          {
            title: t('pages.cicd.common.project'),
            dataIndex: 'projectName',
            width: 140,
            render: (_: unknown, c: CicdCredential) =>
              c.projectName || t('pages.cicd.credential.global'),
          } as ProColumns<CicdCredential>,
        ]),
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, c) =>
        `${formatTime(c.updateTime)}${c.updateUserName ? ` · ${c.updateUserName}` : ''}`,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 120,
      hideInTable: !canManage,
      render: (_, c) => [
        <a key="edit" onClick={() => setFormRow(c)}>
          {t('common.action.edit')}
        </a>,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cicd.credential.delete.title', { name: c.spec.name })}
          description={t('pages.cicd.credential.delete.description')}
          onConfirm={async () => {
            await deleteCicdCredential(c.id);
            message.success(t('common.msg.deleted'));
            void query.refetch();
          }}
        />,
      ],
    },
  ];

  return (
    <>
      <ProTable<CicdCredential>
        rowKey="id"
        search={false}
        cardBordered={page}
        ghost={!page}
        options={page ? { reload: () => void query.refetch() } : false}
        pagination={false}
        size={page ? undefined : 'small'}
        loading={page ? query.isFetching : query.isLoading}
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.credential.create')}
            </CreateButton>
          )
        }
        dataSource={query.data ?? []}
        columns={columns}
        columnEmptyText={t('common.empty')}
      />
      {formRow !== undefined && (
        <CredentialDrawer
          key={formRow?.id ?? 'create'}
          projectId={projectId}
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
