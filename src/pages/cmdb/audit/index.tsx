/**
 * 变更审计：实例变更（跨资源检索，字段级 diff，模型显示名称）
 * | 模型变更（分组 / 模型 / 字段 / 关系类型的结构变更，ListSchemaAudit）。
 * 表格行只出变更字段摘要，完整的字段级前后对比在展开行里。
 * 实例 diff 按行所属模型懒取字段定义（页内缓存），驱动字段名与取值渲染。
 */
import type { ProColumns, ProFormInstance } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, useAccess, useQuery, useSearchParams } from '@umijs/max';
import { App } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useId, useRef, useState } from 'react';
import { ExportButton } from '@/components/TableActions';
import {
  CMDB_ACTION_META,
  CMDB_SCHEMA_ACTION_META,
  CMDB_SCHEMA_TARGET_META,
  CMDB_SCHEMA_TARGET_ORDER,
} from '@/features/cmdb/meta';
import {
  OperationLogLink,
  useOperationLogLinkable,
} from '@/features/system/OperationLogLink';
import { listHistory } from '@/services/cmdb/ci';
import { listSchemaAudit } from '@/services/cmdb/insight';
import { getModel, listAllModels } from '@/services/cmdb/model';
import type {
  CmdbField,
  CmdbHistory,
  CmdbSchemaAudit,
  CmdbSchemaTargetType,
} from '@/services/cmdb/typings';
import { requestLinkInitialValues } from '@/services/system/operationLog';
import { useCsvExport } from '@/utils/csv';
import { formatTime } from '@/utils/format';
import { useEnumText, useOptions, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  TIME_RANGE_COL_SIZE,
  TIME_RANGE_PICKER_STYLE,
  timeRangePresets,
  toTableResult,
} from '@/utils/table';
import { useEnumParam } from '@/utils/urlState';
import { DiffSummary, DiffView } from '../components/DiffView';
import { HistoryDiff, isRelationAction } from '../components/HistoryDiff';
import { useSourceText } from '../components/useSourceText';
import { useUserNames } from '../components/useUserNames';

const NO_NAMES: Record<string, string> = {};

/** 模型 code → 名称 / 字段定义的页内缓存（实例 diff 渲染用） */
const useModelMeta = () => {
  // 两个页签各取各的（键里带实例 id），互不共用结果
  const instanceId = useId();
  const { data: names = NO_NAMES } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cmdb', 'audit', 'model-names', instanceId],
    queryFn: async () => {
      const result = await listAllModels();
      return Object.fromEntries(result.items.map((m) => [m.code, m.name]));
    },
  });
  const fieldsRef = useRef<Map<string, CmdbField[] | null>>(new Map());
  const [fieldsVersion, setFieldsVersion] = useState(0);

  /** 确保给定模型的字段定义已缓存（ProTable request 内调用；失败置 null 防反复重试） */
  const ensureFields = async (codes: string[]) => {
    const missing = codes.filter((code) => !fieldsRef.current.has(code));
    if (missing.length === 0) return;
    await Promise.all(
      missing.map((code) =>
        // 历史行所属模型可能已删除：静默降级为无字段定义（diff 按原键展示）
        getModel(code, { silent: true })
          .then((d) => fieldsRef.current.set(code, d.fields))
          .catch(() => fieldsRef.current.set(code, null)),
      ),
    );
    setFieldsVersion((v) => v + 1);
  };
  const fieldsOf = (code?: string) =>
    (code ? fieldsRef.current.get(code) : undefined) ?? [];
  return { names, ensureFields, fieldsOf, fieldsVersion };
};

const InstanceAuditTab: React.FC = () => {
  const t = useT();
  const actionEnum = useValueEnum(CMDB_ACTION_META);
  const actionText = useEnumText(CMDB_ACTION_META);
  const userNames = useUserNames();
  const sourceText = useSourceText();
  const { names, ensureFields, fieldsOf, fieldsVersion } = useModelMeta();
  const { message } = App.useApp();
  const [searchParams] = useSearchParams();
  const formRef = useRef<ProFormInstance>(undefined);
  const { exporting, exportCsv } = useCsvExport<CmdbHistory>({
    filename: 'cmdb-instance-audit',
    headers: [
      t('pages.cmdb.detail.history.column.time'),
      t('pages.cmdb.ci.column.name'),
      t('pages.cmdb.ci.column.model'),
      t('pages.cmdb.detail.history.column.action'),
      t('pages.cmdb.detail.history.column.operator'),
      t('pages.cmdb.detail.history.column.source'),
      t('pages.system.operationLog.requestId'),
    ],
    toRow: (r) => [
      formatTime(r.createTime),
      r.ciName || r.ciId,
      names[r.modelCode ?? ''] ?? r.modelCode ?? '',
      actionText(r.action),
      userNames[r.operator ?? ''] || r.operator,
      sourceText(r.source),
      r.requestId || '',
    ],
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const range = values.timeRange as [string, string] | undefined;
      const requestId = (values.requestId as string | undefined)?.trim();
      // 与表格同一规则：按请求 ID 查必须圈定时间
      if (requestId && !(range?.[0] && range[1])) {
        message.warning(t('pages.system.operationLog.requestId.needRange'));
        return { items: [], total: '0' };
      }
      return listHistory({
        requestId: requestId || undefined,
        page,
        pageSize,
        modelCode: values.modelCode || undefined,
        action: (values.action as CmdbHistory['action']) || undefined,
        operator: values.operator || undefined,
        keyword: values.ciName || undefined,
        from: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
        to: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
      });
    },
  });
  // 从操作日志跳过来：地址上带请求 ID 与那次调用的时间，作为搜索表单的初始值
  const linkInitial = requestLinkInitialValues(searchParams);
  const { canSystemOperationLog: canOperationLog } = useAccess();
  const linkable = useOperationLogLinkable();

  const columns: ProColumns<CmdbHistory>[] = [
    {
      title: t('pages.cmdb.detail.history.column.time'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      width: 170,
      search: false,
    },
    {
      title: t('pages.cmdb.audit.column.timeRange'),
      dataIndex: 'timeRange',
      valueType: 'dateTimeRange',
      hideInTable: true,
      colSize: TIME_RANGE_COL_SIZE,
      fieldProps: {
        presets: timeRangePresets(t),
        style: TIME_RANGE_PICKER_STYLE,
      },
    },
    {
      title: t('pages.cmdb.ci.column.name'),
      dataIndex: 'ciName',
      ellipsis: true,
      render: (_, r) =>
        // 已彻底删除的资源没有详情页可去
        r.action === 'purge' ? (
          r.ciName || r.ciId
        ) : (
          <a onClick={() => history.push(`/cmdb/ci/${r.ciId}`)}>
            {r.ciName || r.ciId}
          </a>
        ),
      fieldProps: { placeholder: t('pages.cmdb.audit.keyword.placeholder') },
    },
    {
      title: t('pages.cmdb.ci.column.model'),
      dataIndex: 'modelCode',
      width: 140,
      valueType: 'select',
      request: async () => {
        const result = await listAllModels();
        return result.items.map((m) => ({ label: m.name, value: m.code }));
      },
      render: (_, r) => names[r.modelCode ?? ''] ?? r.modelCode ?? '—',
    },
    {
      title: t('pages.cmdb.detail.history.column.action'),
      dataIndex: 'action',
      valueEnum: actionEnum,
      width: 100,
    },
    {
      title: t('pages.cmdb.detail.history.column.operator'),
      dataIndex: 'operator',
      width: 160,
      ellipsis: true,
      copyable: true,
      renderText: (val) => userNames[val ?? ''] || val,
    },
    {
      title: t('pages.cmdb.detail.history.column.source'),
      dataIndex: 'source',
      width: 120,
      search: false,
      ellipsis: true,
      renderText: (val) => sourceText(val),
    },
    {
      title: t('pages.system.operationLog.requestId'),
      dataIndex: 'requestId',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.system.operationLog.requestId.placeholder'),
        maxLength: 64,
      },
    },
    // 界面 / 接口发起的变更：跳到那次调用的操作日志。只给有「操作日志」权限的人加这一列
    ...(canOperationLog
      ? [
          {
            title: t('pages.system.operationLog.link'),
            dataIndex: 'requestId',
            search: false,
            width: 90,
            // 只有人工（界面 / 接口）变更对得上操作日志：采集同步写的变更，请求 ID 是同步任务的标识
            render: (_: unknown, r: CmdbHistory) =>
              (!r.source || r.source === 'manual') && linkable(r.requestId) ? (
                <OperationLogLink requestId={r.requestId} />
              ) : (
                t('common.dash')
              ),
          },
        ]
      : []),
    {
      title: t('pages.cmdb.detail.history.column.diff'),
      dataIndex: 'diff',
      search: false,
      render: (_, r) => (
        <HistoryDiff
          key={fieldsVersion}
          summary
          gap={5}
          action={r.action}
          diff={r.diff}
          fields={fieldsOf(r.modelCode)}
        />
      ),
    },
  ];
  return (
    <ProTable<CmdbHistory>
      cardBordered
      rowKey="id"
      headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
      formRef={formRef}
      search={{ labelWidth: 'auto' }}
      form={{ initialValues: linkInitial }}
      columns={columns}
      expandable={{
        rowExpandable: (r) => !isRelationAction(r.action),
        expandedRowRender: (r) => (
          <HistoryDiff
            key={fieldsVersion}
            action={r.action}
            diff={r.diff}
            fields={fieldsOf(r.modelCode)}
          />
        ),
      }}
      request={async (params) => {
        const range = params.timeRange as [string, string] | undefined;
        const requestId = (params.requestId as string | undefined)?.trim();
        // 变更历史按请求 ID 查必须圈定时间（服务端没有这一列的索引，会拒绝不带时间的查询）
        if (requestId && !(range?.[0] && range[1])) {
          message.warning(t('pages.system.operationLog.requestId.needRange'));
          return { data: [], total: 0, success: true };
        }
        const result = await listHistory({
          requestId: requestId || undefined,
          page: params.current,
          pageSize: params.pageSize,
          modelCode: params.modelCode || undefined,
          action: (params.action as CmdbHistory['action']) || undefined,
          operator: params.operator || undefined,
          keyword: params.ciName || undefined,
          from: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
          to: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
        });
        await ensureFields(
          [...new Set(result.items.map((i) => i.modelCode ?? ''))].filter(
            Boolean,
          ),
        );
        return toTableResult(result);
      }}
    />
  );
};

const SchemaAuditTab: React.FC = () => {
  const t = useT();
  const actionEnum = useValueEnum(CMDB_SCHEMA_ACTION_META);
  const actionText = useEnumText(CMDB_SCHEMA_ACTION_META);
  const targetText = useEnumText(CMDB_SCHEMA_TARGET_META);
  const userNames = useUserNames();
  const [searchParams] = useSearchParams();
  const formRef = useRef<ProFormInstance>(undefined);
  const { exporting, exportCsv } = useCsvExport<CmdbSchemaAudit>({
    filename: 'cmdb-schema-audit',
    headers: [
      t('pages.cmdb.detail.history.column.time'),
      t('pages.cmdb.audit.column.targetType'),
      t('pages.cmdb.audit.column.target'),
      t('pages.cmdb.ci.column.model'),
      t('pages.cmdb.detail.history.column.action'),
      t('pages.cmdb.detail.history.column.operator'),
      t('pages.system.operationLog.requestId'),
    ],
    toRow: (r) => [
      formatTime(r.createTime),
      targetText(r.targetType),
      r.targetName
        ? r.targetType === 'unique_rule'
          ? r.targetName
          : `${r.targetName} (${r.targetCode})`
        : r.targetCode,
      r.modelCode ? (names[r.modelCode] ?? r.modelCode) : '',
      actionText(r.action),
      userNames[r.operator ?? ''] || r.operator,
      r.requestId || '',
    ],
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const range = values.timeRange as [string, string] | undefined;
      return listSchemaAudit({
        requestId:
          (values.requestId as string | undefined)?.trim() || undefined,
        page,
        pageSize,
        targetType: (values.targetType as CmdbSchemaTargetType) || undefined,
        modelCode: values.modelCode || undefined,
        action: (values.action as 'create' | 'update' | 'delete') || undefined,
        operator: values.operator || undefined,
        keyword: values.keyword || undefined,
        from: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
        to: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
      });
    },
  });
  const linkInitial = requestLinkInitialValues(searchParams);
  const { canSystemOperationLog: canOperationLog } = useAccess();
  const linkable = useOperationLogLinkable();
  const targetOptions = useOptions(
    CMDB_SCHEMA_TARGET_META,
    CMDB_SCHEMA_TARGET_ORDER,
  );
  const { names } = useModelMeta();

  const columns: ProColumns<CmdbSchemaAudit>[] = [
    {
      title: t('pages.cmdb.detail.history.column.time'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      width: 170,
      search: false,
    },
    {
      title: t('pages.cmdb.audit.column.timeRange'),
      dataIndex: 'timeRange',
      valueType: 'dateTimeRange',
      hideInTable: true,
      colSize: TIME_RANGE_COL_SIZE,
      fieldProps: {
        presets: timeRangePresets(t),
        style: TIME_RANGE_PICKER_STYLE,
      },
    },
    {
      title: t('pages.cmdb.audit.column.targetType'),
      dataIndex: 'targetType',
      valueType: 'select',
      fieldProps: { options: targetOptions },
      width: 110,
      render: (_, r) => targetText(r.targetType),
    },
    {
      title: t('pages.cmdb.audit.column.target'),
      dataIndex: 'keyword',
      ellipsis: true,
      render: (_, r) =>
        // 唯一规则的对象编码是规则 ID（无阅读价值），只显示名称
        r.targetName
          ? r.targetType === 'unique_rule'
            ? r.targetName
            : `${r.targetName} (${r.targetCode})`
          : r.targetCode,
      fieldProps: { placeholder: t('pages.cmdb.audit.keyword.placeholder') },
    },
    {
      title: t('pages.cmdb.ci.column.model'),
      dataIndex: 'modelCode',
      width: 140,
      valueType: 'select',
      request: async () => {
        const result = await listAllModels();
        return result.items.map((m) => ({ label: m.name, value: m.code }));
      },
      render: (_, r) =>
        r.modelCode ? (names[r.modelCode] ?? r.modelCode) : '—',
    },
    {
      title: t('pages.cmdb.detail.history.column.action'),
      dataIndex: 'action',
      valueEnum: actionEnum,
      width: 90,
    },
    {
      title: t('pages.cmdb.detail.history.column.operator'),
      dataIndex: 'operator',
      width: 160,
      ellipsis: true,
      copyable: true,
      renderText: (val) => userNames[val ?? ''] || val,
    },
    {
      title: t('pages.system.operationLog.requestId'),
      dataIndex: 'requestId',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.system.operationLog.requestId.placeholder'),
        maxLength: 64,
      },
    },
    // 界面 / 接口发起的变更：跳到那次调用的操作日志。只给有「操作日志」权限的人加这一列
    ...(canOperationLog
      ? [
          {
            title: t('pages.system.operationLog.link'),
            dataIndex: 'requestId',
            search: false,
            width: 90,
            render: (_: unknown, r: { requestId?: string }) =>
              linkable(r.requestId) ? (
                <OperationLogLink requestId={r.requestId} />
              ) : (
                t('common.dash')
              ),
          },
        ]
      : []),
    {
      title: t('pages.cmdb.detail.history.column.diff'),
      dataIndex: 'diff',
      search: false,
      render: (_, r) => {
        const d = r.diff ?? {};
        const before = (d.before ?? undefined) as
          | Record<string, unknown>
          | undefined;
        const after = (d.after ?? undefined) as
          | Record<string, unknown>
          | undefined;
        return <DiffSummary before={before} after={after} />;
      },
    },
  ];
  return (
    <ProTable<CmdbSchemaAudit>
      cardBordered
      rowKey="id"
      headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
      formRef={formRef}
      search={{ labelWidth: 'auto' }}
      form={{ initialValues: linkInitial }}
      columns={columns}
      expandable={{
        expandedRowRender: (r) => (
          <DiffView
            before={r.diff?.before as Record<string, unknown> | undefined}
            after={r.diff?.after as Record<string, unknown> | undefined}
          />
        ),
      }}
      request={async (params) => {
        const range = params.timeRange as [string, string] | undefined;
        const result = await listSchemaAudit({
          requestId:
            (params.requestId as string | undefined)?.trim() || undefined,
          page: params.current,
          pageSize: params.pageSize,
          targetType: (params.targetType as CmdbSchemaTargetType) || undefined,
          modelCode: params.modelCode || undefined,
          action:
            (params.action as 'create' | 'update' | 'delete') || undefined,
          operator: params.operator || undefined,
          keyword: params.keyword || undefined,
          from: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
          to: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
        });
        return toTableResult(result);
      }}
    />
  );
};

const TABS = ['instances', 'schema'] as const;
type TabKey = (typeof TABS)[number];

const AuditPage: React.FC = () => {
  const t = useT();
  // 页签记在地址里（?tab=）：从操作日志带 tab=schema 跳过来直接落在「模型变更」，刷新 / 分享也还原
  const [tab, setTab] = useEnumParam<TabKey>('tab', TABS, 'instances');
  return (
    <PageContainer
      title={false}
      tabList={[
        { key: 'instances', tab: t('pages.cmdb.audit.tab.instances') },
        { key: 'schema', tab: t('pages.cmdb.audit.tab.schema') },
      ]}
      tabActiveKey={tab}
      onTabChange={(key) => setTab(key as TabKey)}
    >
      {tab === 'schema' ? <SchemaAuditTab /> : <InstanceAuditTab />}
    </PageContainer>
  );
};

export default AuditPage;
