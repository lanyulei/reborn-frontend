/**
 * 查询审计（只读）：谁在什么时候查了哪个数据源、查了什么、结果如何。成功、失败、被拒绝的查询都记；
 * 展开一行看查询条件。时间范围必选（审计表按月分区，不带时间范围的查询会扫全部分区）。
 */
import type { ProColumns, ProFormInstance } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { App, Descriptions, Space, Tag, Typography } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type React from 'react';
import { useMemo, useRef } from 'react';
import { JsonView } from '@/components/JsonView';
import { ExportButton } from '@/components/TableActions';
import { useTelemetryDatasourceNames } from '@/features/telemetry/hooks';
import {
  AUDIT_MAX_WINDOW_DAYS,
  AUDIT_OP_META,
  AUDIT_OPS,
  AUDIT_STATUS_META,
  QUERY_SIGNAL_ORDER,
  SIGNAL_META,
} from '@/features/telemetry/meta';
import { listQueryAudits } from '@/services/telemetry/audit';
import { telemetryReasonText } from '@/services/telemetry/request';
import type {
  QueryAudit,
  QueryAuditStatus,
  TelemetryQuerySignal,
} from '@/services/telemetry/typings';
import { useCsvExport } from '@/utils/csv';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { parseBoolParam, timeRangeColumn, toTableResult } from '@/utils/table';

const DATE_TIME = 'YYYY-MM-DD HH:mm:ss';
const formatTime = (value?: string) =>
  value ? dayjs(value).format(DATE_TIME) : undefined;

/**
 * 时间范围至多 AUDIT_MAX_WINDOW_DAYS 天（服务端同样拒绝）：选定一端后，另一端只能落在它前后这个跨度之内；
 * 未来的日期也没有审计。
 */
const disabledAuditDate = (current: Dayjs, info: { from?: Dayjs }) => {
  if (current.isAfter(dayjs().endOf('day'))) return true;
  if (!info.from) return false;
  return (
    Math.abs(current.startOf('day').diff(info.from.startOf('day'), 'day')) >=
    AUDIT_MAX_WINDOW_DAYS
  );
};

const AuditList: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const statusEnum = useValueEnum(AUDIT_STATUS_META);
  const statusText = useEnumText(AUDIT_STATUS_META);
  const signalText = useEnumText(SIGNAL_META);
  const opText = useEnumText(AUDIT_OP_META);
  const formRef = useRef<ProFormInstance>(undefined);
  const { exporting, exportCsv } = useCsvExport<QueryAudit>({
    filename: 'telemetry-query-audits',
    headers: [
      t('pages.telemetry.audit.column.time'),
      t('pages.telemetry.audit.column.user'),
      t('pages.telemetry.audit.column.datasource'),
      t('pages.telemetry.audit.column.op'),
      t('pages.telemetry.audit.column.status'),
      t('pages.telemetry.audit.column.reason'),
      t('pages.telemetry.audit.column.rows'),
      t('pages.telemetry.audit.column.dropped'),
      t('pages.telemetry.audit.column.duration'),
      t('pages.telemetry.audit.column.clientIp'),
      t('pages.telemetry.audit.column.id'),
    ],
    toRow: (r) => [
      formatTime(r.time),
      r.username || '',
      r.datasourceName || '',
      [
        r.op ? opText(r.op) : '',
        r.native ? t('pages.telemetry.audit.tag.native') : '',
        r.export ? t('pages.telemetry.audit.tag.export') : '',
        r.unmask ? t('pages.telemetry.audit.tag.unmask') : '',
      ]
        .filter(Boolean)
        .join(' '),
      r.status != null ? statusText(r.status) : '',
      r.reason ? (telemetryReasonText(r.reason, undefined) ?? r.reason) : '',
      r.rows ?? 0,
      r.dropped ?? 0,
      r.durationMs ?? 0,
      r.clientIp || '',
      r.id,
    ],
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const range = values.timeRange as [string, string] | undefined;
      // 时间范围必选（与搜索表单同一规则）：没有范围不导出
      if (!(range?.[0] && range[1])) {
        message.warning(t('pages.telemetry.audit.timeRange.required'));
        return { items: [], total: '0' };
      }
      return listQueryAudits({
        page,
        pageSize,
        startTime: dayjs(range[0]).toISOString(),
        endTime: dayjs(range[1]).toISOString(),
        keyword: values.keyword || undefined,
        datasourceId: values.datasourceId || undefined,
        op: values.op || undefined,
        signal: values.signal
          ? (Number(values.signal) as TelemetryQuerySignal)
          : undefined,
        status: values.status
          ? (Number(values.status) as QueryAuditStatus)
          : undefined,
        export: parseBoolParam(values.export),
        native: parseBoolParam(values.native),
        unmask: parseBoolParam(values.unmask),
      });
    },
  });
  const { options: datasourceOptions } = useTelemetryDatasourceNames();
  const signalEnum = useMemo(
    () =>
      Object.fromEntries(
        QUERY_SIGNAL_ORDER.map((signal) => [
          signal,
          { text: t(SIGNAL_META[signal].textId) },
        ]),
      ),
    [t],
  );
  const opOptions = useMemo(
    () => AUDIT_OPS.map((op) => ({ value: op, label: opText(op) })),
    [opText],
  );
  const yesEnum = useMemo(
    () => ({ true: { text: t('pages.telemetry.common.yes') } }),
    [t],
  );
  // 缺省看最近一天
  const defaultRange = useMemo(() => [dayjs().subtract(1, 'day'), dayjs()], []);
  const timeRange = timeRangeColumn<QueryAudit>(t, {
    start: 'startTime',
    end: 'endTime',
  });

  const columns: ProColumns<QueryAudit>[] = [
    {
      ...timeRange,
      initialValue: defaultRange,
      tooltip: t('pages.telemetry.audit.timeRange.max', {
        days: AUDIT_MAX_WINDOW_DAYS,
      }),
      fieldProps: { ...timeRange.fieldProps, disabledDate: disabledAuditDate },
      formItemProps: {
        rules: [
          {
            required: true,
            message: t('pages.telemetry.audit.timeRange.required'),
          },
          {
            // 与服务端同一上限：超过的范围在提交前就提示，不发请求
            validator: (_: unknown, value?: [Dayjs?, Dayjs?]) =>
              value?.[0] &&
              value[1] &&
              value[1].diff(value[0], 'day', true) > AUDIT_MAX_WINDOW_DAYS
                ? Promise.reject(
                    new Error(
                      t('pages.telemetry.audit.timeRange.max', {
                        days: AUDIT_MAX_WINDOW_DAYS,
                      }),
                    ),
                  )
                : Promise.resolve(),
          },
        ],
      },
    },
    {
      title: t('pages.telemetry.audit.column.time'),
      dataIndex: 'time',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('pages.telemetry.audit.column.user'),
      dataIndex: 'keyword',
      fieldProps: {
        placeholder: t('pages.telemetry.audit.search.user'),
        maxLength: 64,
      },
      render: (_, record) => record.username || t('common.empty'),
    },
    {
      title: t('pages.telemetry.audit.column.datasource'),
      dataIndex: 'datasourceId',
      valueType: 'select',
      fieldProps: { options: datasourceOptions, showSearch: true },
      render: (_, record) => record.datasourceName || t('common.empty'),
    },
    {
      title: t('pages.telemetry.audit.column.signal'),
      dataIndex: 'signal',
      valueEnum: signalEnum,
      hideInTable: true,
    },
    {
      title: t('pages.telemetry.audit.column.op'),
      dataIndex: 'op',
      valueType: 'select',
      fieldProps: { options: opOptions, showSearch: true },
      render: (_, record) => (
        <Space size={4}>
          {record.op ? opText(record.op) : t('common.empty')}
          {record.native && <Tag>{t('pages.telemetry.audit.tag.native')}</Tag>}
          {record.export && (
            <Tag color="blue">{t('pages.telemetry.audit.tag.export')}</Tag>
          )}
          {record.unmask && (
            <Tag color="red">{t('pages.telemetry.audit.tag.unmask')}</Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.telemetry.audit.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 90,
    },
    {
      title: t('pages.telemetry.audit.column.reason'),
      dataIndex: 'reason',
      search: false,
      ellipsis: true,
      width: 220,
      renderText: (reason?: string) =>
        reason ? (telemetryReasonText(reason, undefined) ?? reason) : undefined,
    },
    {
      title: t('pages.telemetry.audit.column.rows'),
      dataIndex: 'rows',
      search: false,
      width: 90,
      renderText: (value?: number) => value ?? 0,
    },
    {
      title: t('pages.telemetry.audit.column.dropped'),
      dataIndex: 'dropped',
      search: false,
      width: 110,
      tooltip: t('pages.telemetry.audit.column.dropped.tooltip'),
      renderText: (value?: number) => value ?? 0,
    },
    {
      title: t('pages.telemetry.audit.column.duration'),
      dataIndex: 'durationMs',
      search: false,
      width: 110,
      renderText: (value?: number) => value ?? 0,
    },
    {
      title: t('pages.telemetry.audit.column.clientIp'),
      dataIndex: 'clientIp',
      search: false,
      width: 140,
    },
    {
      title: t('pages.telemetry.audit.filter.export'),
      dataIndex: 'export',
      valueEnum: yesEnum,
      hideInTable: true,
    },
    {
      title: t('pages.telemetry.audit.filter.native'),
      dataIndex: 'native',
      valueEnum: yesEnum,
      hideInTable: true,
    },
    {
      title: t('pages.telemetry.audit.filter.unmask'),
      dataIndex: 'unmask',
      valueEnum: yesEnum,
      hideInTable: true,
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<QueryAudit>
        cardBordered
        rowKey="id"
        headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
        formRef={formRef}
        // 时间范围必选：搜索表单的校验规则要生效
        form={{ ignoreRules: false }}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        expandable={{
          expandedRowRender: (record) => (
            <>
              <Descriptions
                size="small"
                column={{ xs: 1, md: 2, xl: 4 }}
                style={{ marginBottom: 8 }}
                items={[
                  {
                    key: 'signal',
                    label: t('pages.telemetry.audit.column.signal'),
                    children: record.signal
                      ? signalText(record.signal)
                      : t('common.empty'),
                  },
                  {
                    key: 'range',
                    label: t('pages.telemetry.audit.column.queryRange'),
                    children:
                      record.fromTime || record.toTime
                        ? `${formatTime(record.fromTime) ?? ''} ~ ${formatTime(record.toTime) ?? ''}`
                        : t('common.empty'),
                  },
                  {
                    key: 'reason',
                    label: t('pages.telemetry.audit.column.reasonCode'),
                    children: record.reason || t('common.empty'),
                  },
                  {
                    key: 'id',
                    label: t('pages.telemetry.audit.column.id'),
                    children: (
                      <Typography.Text copyable>{record.id}</Typography.Text>
                    ),
                  },
                ]}
              />
              <JsonView
                value={record.query}
                maxHeight={320}
                emptyText={t('pages.telemetry.audit.query.empty')}
              />
            </>
          ),
        }}
        request={async (params) => {
          const result = await listQueryAudits({
            page: params.current,
            pageSize: params.pageSize,
            startTime: params.startTime,
            endTime: params.endTime,
            keyword: params.keyword || undefined,
            datasourceId: params.datasourceId || undefined,
            op: params.op || undefined,
            signal: params.signal
              ? (Number(params.signal) as TelemetryQuerySignal)
              : undefined,
            status: params.status
              ? (Number(params.status) as QueryAuditStatus)
              : undefined,
            export: parseBoolParam(params.export),
            native: parseBoolParam(params.native),
            unmask: parseBoolParam(params.unmask),
          });
          return toTableResult(result);
        }}
      />
    </PageContainer>
  );
};

export default AuditList;
