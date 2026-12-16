import type { ProColumns, ProFormInstance } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useAccess, useSearchParams } from '@umijs/max';
import { Badge, Descriptions, Typography } from 'antd';
import dayjs from 'dayjs';
import React, { useRef } from 'react';
import { JsonView } from '@/components/JsonView';
import { ExportButton } from '@/components/TableActions';
import {
  changeDetailTarget,
  isOperationLogId,
  listOperationLogs,
  type OperationLog,
} from '@/services/system/operationLog';
import { useCsvExport } from '@/utils/csv';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { operationTitle } from '@/utils/operationTitle';
import { parseBoolParam, timeRangeColumn, toTableResult } from '@/utils/table';

/** 模块筛选：接口 proto full method 的前缀（/包名.v1.） */
const MODULES = [
  'system',
  'cmdb',
  'k8s',
  'monitor',
  'incident',
  'oncall',
  'job',
  'cicd',
  'ticket',
  'workflow',
  'notify',
  'knowledge',
  'agent',
  'assistant',
  'plugin',
  'file',
] as const;

/** 请求参数是服务端存的 JSON 文本：能解析就按结构展示，解析不了（被截断）原样给出 */
const parseRequest = (text?: string): unknown => {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

/**
 * 操作日志：接口写操作审计的查询页（append-only 只读，无写操作）。
 * 所有会改数据的接口调用——成功、被拒绝、失败——都由服务端自动记录；凭据字段在服务端已打码。
 * 地址带 ?id= 时按日志 ID 定位（从资源变更审计、容器操作审计跳过来）。
 */
const OperationLogList: React.FC = () => {
  const t = useT();
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') ?? undefined;
  const access = useAccess();
  const formRef = useRef<ProFormInstance>(undefined);
  const { exporting, exportCsv } = useCsvExport<OperationLog>({
    filename: 'operation-logs',
    headers: [
      t('pages.system.operationLog.column.time'),
      t('pages.system.operationLog.column.username'),
      t('pages.system.operationLog.column.operation'),
      t('pages.system.operationLog.detail.operation'),
      t('pages.system.operationLog.column.target'),
      t('pages.system.operationLog.column.result'),
      t('pages.system.operationLog.detail.code'),
      t('pages.system.operationLog.detail.reason'),
      t('pages.system.operationLog.column.ip'),
      t('pages.system.operationLog.column.latency'),
      t('pages.system.operationLog.column.id'),
    ],
    toRow: (r) => [
      formatTime(r.createTime),
      r.username || t('pages.system.operationLog.anonymous'),
      operationTitle(r.operation, r.title),
      r.operation,
      r.target,
      r.status
        ? t('pages.system.operationLog.result.failed')
        : t('pages.system.operationLog.result.success'),
      r.code || '',
      r.reason || '',
      r.ip,
      r.latencyMs ?? 0,
      r.id,
    ],
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const id = (values.id as string | undefined)?.trim();
      // 与表格同一规则：日志 ID 不是 UUID 就不发请求（查不到）
      if (id && !isOperationLogId(id)) return { items: [], total: '0' };
      const range = values.timeRange as [string, string] | undefined;
      return listOperationLogs({
        id: id || undefined,
        username: values.username?.trim() || undefined,
        operation: values.module ? `/${values.module}.v1.` : undefined,
        target: values.target?.trim() || undefined,
        failed: parseBoolParam(values.failed),
        startTime: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
        endTime: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
        page,
        pageSize,
      });
    },
  });
  /** 这条日志对应的变更明细页（资源变更审计 / 容器操作审计）；没有明细页或没有那一页的权限时为空 */
  const changeDetail = (r: OperationLog) => {
    const target = changeDetailTarget(r);
    if (!target) return undefined;
    const allowed = {
      cmdb: access.canCmdbAudit,
      k8s: access.canK8sAudit,
      event: access.canAuditEvent,
    }[target.kind];
    return allowed ? target : undefined;
  };

  const columns: ProColumns<OperationLog>[] = [
    timeRangeColumn<OperationLog>(t, { start: 'startTime', end: 'endTime' }),
    {
      title: t('pages.system.operationLog.column.time'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      minWidth: 170,
    },
    {
      title: t('pages.system.operationLog.column.username'),
      dataIndex: 'username',
      minWidth: 110,
      fieldProps: {
        placeholder: t('pages.system.operationLog.column.username'),
        maxLength: 64,
      },
      render: (_, r) => r.username || t('pages.system.operationLog.anonymous'),
    },
    {
      title: t('pages.system.operationLog.column.module'),
      dataIndex: 'module',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        options: MODULES.map((m) => ({
          value: m,
          label: t(`pages.system.operationLog.module.${m}`),
        })),
      },
    },
    {
      title: t('pages.system.operationLog.column.operation'),
      dataIndex: 'title',
      search: false,
      minWidth: 180,
      render: (_, r) => operationTitle(r.operation, r.title),
    },
    {
      title: t('pages.system.operationLog.column.target'),
      dataIndex: 'target',
      // 吸收剩余宽度并省略（自动布局做省略的标准写法）
      width: '100%',
      onCell: () => ({ style: { maxWidth: 0 } }),
      fieldProps: {
        placeholder: t('pages.system.operationLog.target.placeholder'),
        maxLength: 128,
      },
      render: (_, r) =>
        r.target ? (
          <Typography.Text ellipsis={{ tooltip: r.target }} copyable>
            {r.target}
          </Typography.Text>
        ) : (
          t('common.dash')
        ),
    },
    {
      title: t('pages.system.operationLog.column.result'),
      dataIndex: 'failed',
      minWidth: 110,
      valueType: 'select',
      valueEnum: {
        false: { text: t('pages.system.operationLog.result.success') },
        true: { text: t('pages.system.operationLog.result.failed') },
      },
      render: (_, r) =>
        r.status ? (
          <Badge
            status="error"
            text={t('pages.system.operationLog.result.failedCode', {
              code: r.status,
            })}
          />
        ) : (
          <Badge
            status="success"
            text={t('pages.system.operationLog.result.success')}
          />
        ),
    },
    {
      title: t('pages.system.operationLog.column.ip'),
      dataIndex: 'ip',
      search: false,
      minWidth: 120,
      render: (_, r) => r.ip || t('common.dash'),
    },
    {
      title: t('pages.system.operationLog.column.latency'),
      dataIndex: 'latencyMs',
      search: false,
      minWidth: 90,
      render: (_, r) => `${r.latencyMs ?? 0} ms`,
    },
    {
      title: t('pages.system.operationLog.column.id'),
      dataIndex: 'id',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.system.operationLog.id.placeholder'),
        maxLength: 36,
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<OperationLog>
        columnEmptyText={t('common.empty')}
        cardBordered
        headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
        rowKey="id"
        formRef={formRef}
        tableLayout="auto"
        scroll={{ x: true }}
        search={{ labelWidth: 'auto' }}
        form={{ initialValues: { id: initialId } }}
        columns={columns}
        expandable={{
          expandedRowRender: (r) => (
            <Descriptions size="small" column={2}>
              <Descriptions.Item
                label={t('pages.system.operationLog.detail.operation')}
                span={2}
              >
                <Typography.Text copyable>{r.operation}</Typography.Text>
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.system.operationLog.detail.code')}
              >
                {r.code || t('common.dash')}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.system.operationLog.detail.reason')}
              >
                {r.reason || t('common.dash')}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.system.operationLog.column.id')}
              >
                <Typography.Text copyable>{r.id}</Typography.Text>
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.system.operationLog.detail.conversation')}
              >
                {r.conversationId || t('common.dash')}
              </Descriptions.Item>
              {changeDetail(r) && (
                <Descriptions.Item
                  label={t('pages.system.operationLog.detail.change')}
                  span={2}
                >
                  <Link to={changeDetail(r)?.path ?? ''}>
                    {t(
                      `pages.system.operationLog.detail.change.${changeDetail(r)?.kind}`,
                    )}
                  </Link>
                </Descriptions.Item>
              )}
              <Descriptions.Item
                label={t('pages.system.operationLog.detail.request')}
                span={2}
              >
                <JsonView value={parseRequest(r.request)} maxHeight={320} />
              </Descriptions.Item>
            </Descriptions>
          ),
        }}
        request={async (params) => {
          const id = (params.id as string | undefined)?.trim();
          // 日志 ID 必须是 UUID（服务端会拒绝别的值）：填了别的就是查不到，不发请求
          if (id && !isOperationLogId(id)) {
            return { data: [], total: 0, success: true };
          }
          const result = await listOperationLogs({
            page: params.current,
            pageSize: params.pageSize,
            id: id || undefined,
            username: params.username?.trim() || undefined,
            operation: params.module ? `/${params.module}.v1.` : undefined,
            target: params.target?.trim() || undefined,
            failed: parseBoolParam(params.failed),
            startTime: params.startTime,
            endTime: params.endTime,
          });
          return toTableResult(result);
        }}
      />
    </PageContainer>
  );
};

export default OperationLogList;
