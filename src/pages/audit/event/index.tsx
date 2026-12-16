import type { ProColumns, ProFormInstance } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useSearchParams } from '@umijs/max';
import { Descriptions, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { JsonView } from '@/components/JsonView';
import { ExportButton } from '@/components/TableActions';
import { OperationLogLink } from '@/features/system/OperationLogLink';
import {
  type AuditEvent,
  type AuditModule,
  listAuditEvents,
  listAuditModules,
} from '@/services/audit/event';
import { REQUEST_ID_PARAM } from '@/services/system/operationLog';
import { useCsvExport } from '@/utils/csv';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { timeRangeColumn, toTableResult } from '@/utils/table';

/**
 * 变更记录：各模块配置变更的统一留痕（append-only 只读，无写操作）。
 * 模块、对象类型、动作的名称都取自服务端的模块清单——新模块接入后这里不用改；清单里没有的编码原样显示。
 * 地址带 ?requestId= 时按请求 ID 定位（从操作日志跳过来）。
 */

const AuditEventList: React.FC = () => {
  const t = useT();
  const [searchParams] = useSearchParams();
  const initialRequestId = searchParams.get(REQUEST_ID_PARAM)?.trim();
  const formRef = useRef<ProFormInstance>(undefined);
  const [modules, setModules] = useState<AuditModule[]>([]);
  /** 搜索表单里当前选的模块：对象类型、动作两个筛选项跟着它变 */
  const [moduleCode, setModuleCode] = useState<string>();

  useEffect(() => {
    let alive = true;
    // 清单取不到时页面照常可用：筛选项为空，表格里显示编码
    listAuditModules()
      .then((res) => alive && setModules(res.items ?? []))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  const moduleMap = useMemo(
    () => new Map(modules.map((m) => [m.code, m])),
    [modules],
  );
  const moduleName = (code: string) => moduleMap.get(code)?.name || code;
  const objectName = (module: string, type: string) =>
    moduleMap.get(module)?.objects?.find((o) => o.type === type)?.name || type;
  const actionName = (module: string, code: string) =>
    moduleMap.get(module)?.actions?.find((a) => a.code === code)?.name || code;
  const selected = moduleCode ? moduleMap.get(moduleCode) : undefined;

  /** 导出当前筛选条件下的全部记录为 CSV（列与列表一致，另加对象标识 / 所属范围 / 请求 ID） */
  const { exporting, exportCsv } = useCsvExport<AuditEvent>({
    filename: 'audit-events',
    headers: [
      t('pages.audit.event.column.time'),
      t('pages.audit.event.column.module'),
      t('pages.audit.event.column.objectType'),
      t('pages.audit.event.column.object'),
      t('pages.audit.event.column.action'),
      t('pages.audit.event.column.summary'),
      t('pages.audit.event.column.operator'),
      t('pages.audit.event.column.ip'),
      t('pages.audit.event.column.objectId'),
      t('pages.audit.event.detail.scope'),
      t('pages.audit.event.column.requestId'),
    ],
    toRow: (r) => [
      formatTime(r.createTime),
      moduleName(r.module),
      objectName(r.module, r.objectType),
      r.objectName || r.objectId || '',
      actionName(r.module, r.action),
      r.summary || '',
      r.operatorName || t('pages.audit.event.system'),
      r.clientIp || '',
      r.objectId || '',
      r.scope || '',
      r.requestId || '',
    ],
    // 筛选在点击时从表单读取；时间范围按 timeRangeColumn 的 transform 口径转 RFC3339
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const range = values.timeRange as [string, string] | undefined;
      return listAuditEvents({
        module: values.module || undefined,
        objectType: values.objectType || undefined,
        action: values.action || undefined,
        objectId: values.objectId?.trim() || undefined,
        operator: values.operator?.trim() || undefined,
        keyword: values.keyword?.trim() || undefined,
        requestId: values.requestId?.trim() || undefined,
        startTime: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
        endTime: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
        page,
        pageSize,
      });
    },
  });

  const columns: ProColumns<AuditEvent>[] = [
    timeRangeColumn<AuditEvent>(t, { start: 'startTime', end: 'endTime' }),
    {
      title: t('pages.audit.event.column.time'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      minWidth: 170,
    },
    {
      title: t('pages.audit.event.column.module'),
      dataIndex: 'module',
      minWidth: 110,
      valueType: 'select',
      fieldProps: {
        options: modules.map((m) => ({ value: m.code, label: m.name })),
      },
      render: (_, r) => moduleName(r.module),
    },
    {
      title: t('pages.audit.event.column.objectType'),
      dataIndex: 'objectType',
      minWidth: 110,
      valueType: 'select',
      fieldProps: {
        disabled: !selected,
        placeholder: selected
          ? undefined
          : t('pages.audit.event.selectModuleFirst'),
        options: (selected?.objects ?? []).map((o) => ({
          value: o.type,
          label: o.name,
        })),
      },
      render: (_, r) => objectName(r.module, r.objectType),
    },
    {
      title: t('pages.audit.event.column.object'),
      dataIndex: 'keyword',
      minWidth: 180,
      fieldProps: {
        placeholder: t('pages.audit.event.keyword.placeholder'),
        maxLength: 128,
      },
      render: (_, r) => {
        const text = r.objectName || r.objectId;
        return text ? (
          <Typography.Text
            ellipsis={{ tooltip: text }}
            style={{ maxWidth: 260 }}
          >
            {text}
          </Typography.Text>
        ) : (
          t('common.dash')
        );
      },
    },
    {
      title: t('pages.audit.event.column.action'),
      dataIndex: 'action',
      minWidth: 110,
      valueType: 'select',
      fieldProps: {
        disabled: !selected,
        placeholder: selected
          ? undefined
          : t('pages.audit.event.selectModuleFirst'),
        options: (selected?.actions ?? []).map((a) => ({
          value: a.code,
          label: a.name,
        })),
      },
      render: (_, r) => <Tag>{actionName(r.module, r.action)}</Tag>,
    },
    {
      title: t('pages.audit.event.column.summary'),
      dataIndex: 'summary',
      search: false,
      // 吸收剩余宽度并省略（自动布局做省略的标准写法）
      width: '100%',
      onCell: () => ({ style: { maxWidth: 0, minWidth: 200 } }),
      render: (_, r) =>
        r.summary ? (
          <Typography.Text ellipsis={{ tooltip: r.summary }}>
            {r.summary}
          </Typography.Text>
        ) : (
          t('common.dash')
        ),
    },
    {
      title: t('pages.audit.event.column.operator'),
      dataIndex: 'operator',
      minWidth: 110,
      fieldProps: {
        placeholder: t('pages.audit.event.column.operator'),
        maxLength: 64,
      },
      render: (_, r) => r.operatorName || t('pages.audit.event.system'),
    },
    {
      title: t('pages.audit.event.column.ip'),
      dataIndex: 'clientIp',
      search: false,
      minWidth: 120,
      render: (_, r) => r.clientIp || t('common.dash'),
    },
    {
      title: t('pages.audit.event.column.objectId'),
      dataIndex: 'objectId',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.audit.event.objectId.placeholder'),
        maxLength: 255,
      },
    },
    {
      title: t('pages.audit.event.column.requestId'),
      dataIndex: 'requestId',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.audit.event.requestId.placeholder'),
        maxLength: 64,
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<AuditEvent>
        columnEmptyText={t('common.empty')}
        cardBordered
        headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
        rowKey="id"
        tableLayout="auto"
        scroll={{ x: true }}
        search={{ labelWidth: 'auto' }}
        formRef={formRef}
        form={{
          initialValues: { requestId: initialRequestId || undefined },
          onValuesChange: (changed: Record<string, unknown>) => {
            if (!('module' in changed)) return;
            // 对象类型、动作的编码只在模块内有意义：换模块时清掉
            setModuleCode((changed.module as string) || undefined);
            formRef.current?.setFieldsValue({
              objectType: undefined,
              action: undefined,
            });
          },
        }}
        onReset={() => setModuleCode(undefined)}
        columns={columns}
        expandable={{
          expandedRowRender: (r) => (
            <Descriptions size="small" column={2}>
              <Descriptions.Item label={t('pages.audit.event.column.objectId')}>
                {r.objectId ? (
                  <Typography.Text copyable>{r.objectId}</Typography.Text>
                ) : (
                  t('common.dash')
                )}
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.audit.event.detail.scope')}>
                {r.scope || t('common.dash')}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.audit.event.column.requestId')}
                span={2}
              >
                {r.requestId ? (
                  <>
                    <Typography.Text copyable>{r.requestId}</Typography.Text>
                    <span style={{ marginInlineStart: 12 }}>
                      <OperationLogLink requestId={r.requestId} />
                    </span>
                  </>
                ) : (
                  t('common.dash')
                )}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.audit.event.detail.content')}
                span={2}
              >
                {r.detail && Object.keys(r.detail).length > 0 ? (
                  r.detail._truncated ? (
                    t('pages.audit.event.detail.truncated')
                  ) : (
                    <JsonView value={r.detail} maxHeight={360} />
                  )
                ) : (
                  t('common.dash')
                )}
              </Descriptions.Item>
            </Descriptions>
          ),
        }}
        request={async (params) => {
          const result = await listAuditEvents({
            page: params.current,
            pageSize: params.pageSize,
            module: params.module || undefined,
            objectType: params.objectType || undefined,
            action: params.action || undefined,
            objectId: params.objectId?.trim() || undefined,
            operator: params.operator?.trim() || undefined,
            keyword: params.keyword?.trim() || undefined,
            requestId: params.requestId?.trim() || undefined,
            startTime: params.startTime,
            endTime: params.endTime,
          });
          return toTableResult(result);
        }}
      />
    </PageContainer>
  );
};

export default AuditEventList;
