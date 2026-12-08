import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Alert, App, Typography } from 'antd';
import React, { useRef } from 'react';
import { ConfirmLink, DeleteConfirmLink } from '@/components/TableActions';
import {
  deleteMemory,
  listMemories,
  reviewMemory,
} from '@/services/agent/memory';
import type {
  AgentMemory,
  MemoryScope,
  MemoryStatus,
} from '@/services/agent/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { MEMORY_SCOPE_META, MEMORY_STATUS_META } from '../meta';

/** 助手记忆：按作用域存的长期事实；自主运行写入的待复核，这里批准 / 驳回 / 删除。 */
const MemoryList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const has = usePermissions();
  const t = useT();
  const scopeEnum = useValueEnum(MEMORY_SCOPE_META);
  const statusEnum = useValueEnum(MEMORY_STATUS_META);
  const reload = () => actionRef.current?.reload();

  const columns: ProColumns<AgentMemory>[] = [
    {
      title: t('pages.agent.memory.column.scope'),
      dataIndex: 'scope',
      valueEnum: scopeEnum,
      width: 100,
    },
    {
      title: t('pages.agent.memory.column.scopeKey'),
      dataIndex: 'scopeKey',
      copyable: true,
      ellipsis: true,
      width: 220,
      fieldProps: { placeholder: t('pages.agent.memory.search.scopeKey') },
    },
    {
      title: t('pages.agent.memory.column.content'),
      dataIndex: 'content',
      search: false,
      render: (_, record) => (
        <Typography.Paragraph
          style={{ whiteSpace: 'pre-wrap', marginBottom: 0 }}
        >
          {record.content}
        </Typography.Paragraph>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 100,
      initialValue: 'pending',
    },
    {
      title: t('pages.agent.memory.column.source'),
      dataIndex: 'sourceUserName',
      search: false,
      width: 120,
      render: (_, record) => record.sourceUserName || t('common.empty'),
    },
    {
      title: t('pages.agent.memory.column.reviewer'),
      dataIndex: 'reviewedByName',
      search: false,
      width: 120,
      render: (_, record) => record.reviewedByName || t('common.empty'),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 180,
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (has('agent.memory.review') && record.status === 'pending') {
          actions.push(
            <a
              key="approve"
              onClick={() => {
                reviewMemory(record.id, true)
                  .then(() =>
                    message.success(t('pages.agent.memory.approve.success')),
                  )
                  .catch(() => {
                    // 请求层已提示
                  })
                  .finally(reload);
              }}
            >
              {t('pages.agent.memory.action.approve')}
            </a>,
            <ConfirmLink
              key="reject"
              danger
              title={t('pages.agent.memory.reject.title')}
              onConfirm={async () => {
                await reviewMemory(record.id, false);
                message.success(t('pages.agent.memory.reject.success'));
                reload();
              }}
            >
              {t('pages.agent.memory.action.reject')}
            </ConfirmLink>,
          );
        }
        if (has('agent.memory.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.agent.memory.delete.title')}
              onConfirm={async () => {
                await deleteMemory(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            >
              {t('common.action.delete')}
            </DeleteConfirmLink>,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.agent.memory.intro')}
      />
      <ProTable<AgentMemory>
        columnEmptyText={t('common.empty')}
        cardBordered
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        scroll={{ x: 'max-content' }}
        request={async (params) => {
          const result = await listMemories({
            page: params.current,
            pageSize: params.pageSize,
            scope: (params.scope as MemoryScope | undefined) || undefined,
            scopeKey: (params.scopeKey as string | undefined) || undefined,
            status: (params.status as MemoryStatus | undefined) || undefined,
          });
          return toTableResult(result);
        }}
      />
    </PageContainer>
  );
};

export default MemoryList;
