/**
 * 资源栈：一个栈 = 一份模板 + 一组变量 + 一份状态，对应一组一起创建、变更、销毁的云资源。
 * 列表只读；任何改动进详情页发起，先出计划、审批后执行。
 */
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, Link, useAccess } from '@umijs/max';
import { Alert, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import { CreateButton } from '@/components/TableActions';
import { listProvisionStacks } from '@/services/provision/stack';
import {
  PROVISION_STACK_STATUSES,
  type ProvisionStack,
  type ProvisionStackStatus,
} from '@/services/provision/typings';
import { useOptions, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import {
  useProvisionAccounts,
  useProvisionControl,
  useProvisionTemplates,
  useUserText,
} from '../components/hooks';
import { isStackBusy, STACK_STATUS_META } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { EnumBadge } from '../components/tags';

const ProvisionStackPage: React.FC = () => {
  const t = useT();
  const access = useAccess();
  const { styles } = useProvisionStyles();
  const userText = useUserText();
  const accounts = useProvisionAccounts();
  const templates = useProvisionTemplates();
  const { control } = useProvisionControl();
  const statusOptions = useOptions(STACK_STATUS_META, PROVISION_STACK_STATUSES);
  const accountOptions = useMemo(
    () => accounts.map((a) => ({ value: a.id, label: a.spec.name })),
    [accounts],
  );
  const templateOptions = useMemo(
    () => templates.map((tpl) => ({ value: tpl.id, label: tpl.spec.name })),
    [templates],
  );

  const columns: ProColumns<ProvisionStack>[] = [
    {
      title: t('pages.provision.common.name'),
      dataIndex: 'keyword',
      fieldProps: { placeholder: t('pages.provision.stack.keyword') },
      render: (_, record) => (
        <div>
          <Link to={`/provision/stack/${record.id}`}>{record.name}</Link>
          {record.production && (
            <Tag color="error" style={{ marginInlineStart: 8 }}>
              {t('pages.provision.stack.production')}
            </Tag>
          )}
          {record.description && (
            <div className={styles.sub} title={record.description}>
              {record.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: { options: statusOptions },
      width: 150,
      render: (_, record) => (
        <>
          <EnumBadge meta={STACK_STATUS_META} value={record.status} />
          {isStackBusy(record) && (
            <Tag color="processing" style={{ marginInlineStart: 8 }}>
              {t('pages.provision.stack.busy')}
            </Tag>
          )}
        </>
      ),
    },
    {
      title: t('pages.provision.stack.column.template'),
      dataIndex: 'templateId',
      valueType: 'select',
      fieldProps: { options: templateOptions, showSearch: true },
      renderText: (_, record) => record.templateName,
    },
    {
      title: t('pages.provision.stack.column.account'),
      dataIndex: 'accountId',
      valueType: 'select',
      fieldProps: { options: accountOptions, showSearch: true },
      renderText: (_, record) => record.accountName,
    },
    {
      title: t('pages.provision.stack.column.region'),
      dataIndex: 'region',
      search: false,
    },
    {
      title: t('pages.provision.stack.column.env'),
      dataIndex: 'env',
      search: false,
    },
    {
      title: t('pages.provision.stack.column.resources'),
      dataIndex: 'resourceCount',
      search: false,
      align: 'right',
      width: 90,
    },
    {
      title: t('pages.provision.stack.column.destroyProtect'),
      dataIndex: 'destroyProtect',
      search: false,
      width: 110,
      render: (_, record) =>
        record.destroyProtect ? (
          <Tooltip title={t('pages.provision.stack.destroyProtect.tooltip')}>
            <Tag color="success">{t('pages.provision.stack.protected')}</Tag>
          </Tooltip>
        ) : (
          <Tag>{t('pages.provision.stack.unprotected')}</Tag>
        ),
    },
    {
      title: t('pages.provision.stack.column.owner'),
      dataIndex: 'ownerUser',
      search: false,
      width: 140,
      renderText: (_, record) => userText(record.ownerUser),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
  ];

  return (
    <PageContainer title={false}>
      {control?.paused && (
        <Alert
          className={styles.notice}
          type="warning"
          showIcon
          title={t('pages.provision.control.pausedNotice', {
            reason: control.pauseReason ?? '',
          })}
        />
      )}
      <ProTable<ProvisionStack>
        cardBordered
        headerTitle={
          access.canProvisionApply && (
            <CreateButton onClick={() => history.push('/provision/apply')}>
              {t('menu.provision.apply')}
            </CreateButton>
          )
        }
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listProvisionStacks({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword?.trim() || undefined,
              status: (params.status as ProvisionStackStatus) || undefined,
              templateId: params.templateId || undefined,
              accountId: params.accountId || undefined,
            }),
          )
        }
      />
    </PageContainer>
  );
};

export default ProvisionStackPage;
