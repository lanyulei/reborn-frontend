/**
 * 云账号：执行器访问云用的凭据（只读凭据 + 写凭据，写凭据可改用临时凭据）、是否允许生产环境的栈使用、
 * 同时进行的运行数上限。页面顶部是全局开关：暂停派发与声明数据恢复。凭据只写不读。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { App, Popover, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import {
  deleteProvisionAccount,
  listProvisionAccounts,
} from '@/services/provision/account';
import type { ProvisionAccount } from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { toTableResult, updateTimeColumn } from '@/utils/table';
import { useProvisionControl } from '../components/hooks';
import { useProvisionStyles } from '../components/styles';
import { AccountDrawer } from './AccountDrawer';
import { AuditProgress } from './AuditProgress';
import { ControlCard } from './ControlCard';
import { useVerifyAccount } from './verify';

const ProvisionAccountPage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const t = useT();
  const { control, runners, refetch } = useProvisionControl();
  const verify = useVerifyAccount();
  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<ProvisionAccount | null | undefined>(
    undefined,
  );
  const reload = () => actionRef.current?.reload();
  const yesNo = (value?: boolean) =>
    t(value ? 'pages.provision.common.yes' : 'pages.provision.common.no');

  const columns: ProColumns<ProvisionAccount>[] = [
    {
      title: t('pages.provision.common.name'),
      dataIndex: 'keyword',
      fieldProps: { placeholder: t('pages.provision.account.keyword') },
      render: (_, record) => (
        <div>
          {record.spec.name}
          {record.spec.description && (
            <div className={styles.sub} title={record.spec.description}>
              {record.spec.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.provision.account.column.provider'),
      dataIndex: ['spec', 'provider'],
      search: false,
      render: (_, record) => <Tag>{record.spec.provider}</Tag>,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'paused',
      search: false,
      width: 120,
      render: (_, record) =>
        record.spec.paused ? (
          <Tooltip title={record.spec.pauseReason}>
            <Tag color="error">{t('pages.provision.account.paused')}</Tag>
          </Tooltip>
        ) : (
          <Tag color="success">{t('pages.provision.account.active')}</Tag>
        ),
    },
    {
      title: t('pages.provision.account.form.allowProduction'),
      dataIndex: 'allowProduction',
      search: false,
      width: 130,
      renderText: (_, record) => yesNo(record.spec.allowProduction),
    },
    {
      title: t('pages.provision.account.column.credential'),
      dataIndex: 'credential',
      search: false,
      width: 110,
      tooltip: t('pages.provision.account.column.credential.tooltip'),
      // 配置了临时凭据签发 = 引擎用长期密钥换取短期凭据，长期密钥不出引擎
      render: (_, record) =>
        record.spec.writeSts ? (
          <Tag color="success">
            {t('pages.provision.account.credential.temporary')}
          </Tag>
        ) : (
          <Tag>{t('pages.provision.account.credential.longTerm')}</Tag>
        ),
    },
    {
      title: t('pages.provision.account.column.audit'),
      dataIndex: 'audit',
      search: false,
      width: 110,
      tooltip: t('pages.provision.account.column.audit.tooltip'),
      // 点开看各地域读到了哪里、最近一次拉取有没有出错
      render: (_, record) =>
        record.spec.auditEnabled ? (
          <Popover
            trigger="click"
            destroyOnHidden
            title={t('pages.provision.account.audit.progress')}
            content={<AuditProgress accountId={record.id} />}
          >
            <a>{t('pages.provision.account.audit.on')}</a>
          </Popover>
        ) : (
          t('pages.provision.account.audit.off')
        ),
    },
    {
      title: t('pages.provision.account.form.maxConcurrency'),
      dataIndex: 'maxConcurrency',
      search: false,
      align: 'right',
      width: 110,
      renderText: (_, record) => record.spec.maxConcurrency || 3,
    },
    updateTimeColumn(t, 170),
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 190,
      render: (_, record) => [
        has('provision.account.update') && (
          <a key="edit" onClick={() => setFormRow(record)}>
            {t('common.action.edit')}
          </a>
        ),
        has('provision.account.verify') && (
          <a
            key="verify"
            onClick={() => verify({ id: record.id, name: record.spec.name })}
          >
            {t('pages.provision.account.verify.action')}
          </a>
        ),
        has('provision.account.delete') && (
          <DeleteConfirmLink
            key="delete"
            title={t('pages.provision.account.delete.title', {
              name: record.spec.name,
            })}
            description={t('pages.provision.account.delete.description')}
            onConfirm={async () => {
              await deleteProvisionAccount(record.id);
              message.success(t('common.msg.deleted'));
              reload();
            }}
          />
        ),
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ControlCard control={control} runners={runners} onChanged={refetch} />
      <ProTable<ProvisionAccount>
        cardBordered
        headerTitle={
          has('provision.account.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.provision.account.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listProvisionAccounts({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword?.trim() || undefined,
            }),
          )
        }
      />
      {formRow !== undefined && (
        <AccountDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={(saved) => {
            reload();
            if (saved.verify && has('provision.account.verify')) {
              void verify(saved, true);
            }
          }}
        />
      )}
    </PageContainer>
  );
};

export default ProvisionAccountPage;
