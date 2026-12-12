/**
 * 日志 / 链路数据源：登记 Elasticsearch（含 OpenSearch）、Loki、ClickHouse、Jaeger、Tempo 的查询地址，
 * 或只做跳转的外链型数据源。列表展示数据面探活的健康状态与最近失败原因；表单内可对尚未保存的配置
 * 「测试连接」。凭据只写不读。仍被范围规则 / 关联规则 / 保存的查询引用时不可删除。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useQueryClient } from '@umijs/max';
import { App, Badge, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  TELEMETRY_DATASOURCE_OPTIONS_QUERY_KEY,
  TELEMETRY_DATASOURCES_QUERY_KEY,
  TELEMETRY_STATUS_QUERY_KEY,
} from '@/features/telemetry/hooks';
import {
  HEALTH_BADGE,
  HEALTH_STATUS_META,
  KIND_META,
  SIGNAL_META,
  TELEMETRY_LIMITS,
} from '@/features/telemetry/meta';
import { TelemetryUnavailableAlert } from '@/features/telemetry/UnavailableAlert';
import { usePermissions } from '@/services/system/permissions';
import {
  deleteTelemetryDatasource,
  getTelemetryDatasource,
  listTelemetryDatasources,
  testTelemetryDatasource,
  updateTelemetryDatasource,
} from '@/services/telemetry/datasource';
import {
  getErrorReason,
  getTelemetryErrorMessage,
} from '@/services/telemetry/request';
import type {
  TelemetryDatasource,
  TelemetryKind,
  TelemetrySignal,
} from '@/services/telemetry/typings';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { parseBoolParam, toTableResult } from '@/utils/table';
import { ToggleLink } from '../components/toggle';
import { useTelemetryStyles } from '../style';
import { DatasourceDrawer } from './DatasourceDrawer';

const DatasourceList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const queryClient = useQueryClient();
  const { message, modal } = App.useApp();
  const { styles } = useTelemetryStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const kindEnum = useValueEnum(KIND_META);
  const signalEnum = useValueEnum(SIGNAL_META);
  const kindText = useEnumText(KIND_META);
  const signalText = useEnumText(SIGNAL_META);
  const healthText = useEnumText(HEALTH_STATUS_META);

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<
    TelemetryDatasource | null | undefined
  >(undefined);
  const [testingId, setTestingId] = useState<string>();

  // 表格刷新 + 共享缓存失效：数据源选项、配置页的数据源下拉、模块状态（有没有可查的数据源）
  const reload = () => {
    actionRef.current?.reload();
    for (const queryKey of [
      TELEMETRY_DATASOURCE_OPTIONS_QUERY_KEY,
      TELEMETRY_DATASOURCES_QUERY_KEY,
      TELEMETRY_STATUS_QUERY_KEY,
    ]) {
      void queryClient.invalidateQueries({ queryKey });
    }
  };
  const canUpdate = has('telemetry.datasource.update');
  const hasAnyAction =
    canUpdate ||
    has('telemetry.datasource.delete') ||
    has('telemetry.datasource.test');

  const runTest = async (record: TelemetryDatasource) => {
    setTestingId(record.id);
    try {
      const result = await testTelemetryDatasource(record.id);
      if (result.ok) {
        message.success(
          t('pages.telemetry.datasource.test.ok', {
            ms: result.latencyMs ?? 0,
          }),
        );
      } else {
        modal.error({
          title: t('pages.telemetry.datasource.test.failed', {
            ms: result.latencyMs ?? 0,
          }),
          content: result.error,
        });
      }
      // 测试结果会写入健康状态
      reload();
    } catch {
      // 已由请求层提示
    } finally {
      setTestingId(undefined);
    }
  };

  /** 启停：没有独立接口，整组回传 spec 只改 enabled（凭据不带 = 沿用，请求头值是掩码 = 沿用） */
  const toggle = async (record: TelemetryDatasource, enabled: boolean) => {
    // 以详情为准（完整的 spec 与最新版本号），不拿列表行里可能过期的内容回传
    const { datasource } = await getTelemetryDatasource(record.id);
    await updateTelemetryDatasource(record.id, {
      spec: { ...datasource.spec, enabled },
      version: datasource.version ?? 1,
    });
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: TelemetryDatasource) => {
    try {
      await deleteTelemetryDatasource(record.id);
    } catch (error) {
      // 仍被引用：单独弹窗说清原因（后端返回被谁引用），而不是一闪而过的提示
      if (getErrorReason(error) === 'TELEMETRY_DATASOURCE_IN_USE') {
        modal.error({
          title: t('pages.telemetry.datasource.delete.inUse.title'),
          content: (
            <>
              <div>{getTelemetryErrorMessage(error)}</div>
              <div>{t('pages.telemetry.datasource.delete.inUse.hint')}</div>
            </>
          ),
        });
      } else {
        message.error(getTelemetryErrorMessage(error));
      }
      return;
    }
    message.success(t('common.msg.deleted'));
    reload();
  };

  const columns: ProColumns<TelemetryDatasource>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.telemetry.datasource.search.placeholder'),
        maxLength: TELEMETRY_LIMITS.nameMax,
      },
    },
    {
      title: t('pages.telemetry.datasource.column.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, record) => (
        <span title={record.spec.description || undefined}>
          {record.spec.name}
        </span>
      ),
    },
    {
      title: t('pages.telemetry.datasource.column.kind'),
      dataIndex: 'kind',
      valueEnum: kindEnum,
      width: 150,
      render: (_, record) => kindText(record.spec.kind),
    },
    {
      title: t('pages.telemetry.datasource.column.signal'),
      dataIndex: 'signal',
      valueEnum: signalEnum,
      width: 90,
      render: (_, record) =>
        signalText(record.signal ?? KIND_META[record.spec.kind]?.signal ?? 1),
    },
    {
      title: t('pages.telemetry.datasource.column.env'),
      dataIndex: ['spec', 'env'],
      search: false,
      width: 100,
      render: (_, record) =>
        record.spec.env ? <Tag>{record.spec.env}</Tag> : t('common.empty'),
    },
    {
      title: t('pages.telemetry.datasource.column.url'),
      dataIndex: ['spec', 'connection', 'url'],
      search: false,
      render: (_, record) => {
        const url = record.spec.connection?.url;
        return url ? (
          <div className={styles.clamp} title={url}>
            {url}
          </div>
        ) : (
          t('common.empty')
        );
      },
    },
    {
      title: t('pages.telemetry.datasource.column.health'),
      dataIndex: 'healthStatus',
      search: false,
      width: 220,
      render: (_, record) => {
        // 外链型不经数据面查询，没有健康状态
        if (record.spec.kind === 'link') return t('common.empty');
        const status = record.healthStatus ?? 0;
        return (
          <div>
            <Badge status={HEALTH_BADGE[status]} text={healthText(status)} />
            {status === 2 && record.healthError && (
              <Tooltip title={record.healthError}>
                <div className={styles.clamp}>{record.healthError}</div>
              </Tooltip>
            )}
          </div>
        );
      },
    },
    {
      title: t('pages.telemetry.datasource.column.healthTime'),
      dataIndex: 'healthTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 220,
      hideInTable: !hasAnyAction,
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (canUpdate) {
          actions.push(
            <a key="edit" onClick={() => setFormRow(record)}>
              {t('common.action.edit')}
            </a>,
          );
        }
        if (has('telemetry.datasource.test') && record.spec.kind !== 'link') {
          actions.push(
            testingId === record.id ? (
              <span key="test">{t('pages.telemetry.datasource.testing')}</span>
            ) : (
              <a key="test" onClick={() => void runTest(record)}>
                {t('pages.telemetry.datasource.test')}
              </a>
            ),
          );
        }
        if (canUpdate) {
          actions.push(
            <ToggleLink
              key="toggle"
              enabled={record.spec.enabled ?? false}
              disableTitle={t('pages.telemetry.datasource.disable.title', {
                name: record.spec.name,
              })}
              disableDescription={t(
                'pages.telemetry.datasource.disable.description',
              )}
              onToggle={(enabled) => toggle(record, enabled)}
            />,
          );
        }
        if (has('telemetry.datasource.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.telemetry.datasource.delete.title', {
                name: record.spec.name,
              })}
              description={t('pages.telemetry.datasource.delete.description')}
              onConfirm={() => remove(record)}
            />,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <TelemetryUnavailableAlert />
      <ProTable<TelemetryDatasource>
        cardBordered
        headerTitle={
          has('telemetry.datasource.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.telemetry.datasource.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) => {
          const result = await listTelemetryDatasources({
            page: params.current,
            pageSize: params.pageSize,
            keyword: params.keyword || undefined,
            kind: (params.kind || undefined) as TelemetryKind | undefined,
            signal: params.signal
              ? (Number(params.signal) as TelemetrySignal)
              : undefined,
            enabled: parseBoolParam(params.enabled),
          });
          return toTableResult(result);
        }}
      />
      {formRow !== undefined && (
        <DatasourceDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default DatasourceList;
