/**
 * 访问范围：给角色划定它在日志 / 链路数据源上能查到哪些数据。一条规则 = 一组「标准字段 IN 取值」条件的合取；
 * 用户的有效范围 = 其全部启用角色的规则的并集（系统管理员不受限）；没有任何规则的角色查不到数据。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useQuery, useQueryClient } from '@umijs/max';
import { Alert, App, Tag, Typography } from 'antd';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  TELEMETRY_DATASOURCE_OPTIONS_QUERY_KEY,
  TELEMETRY_STATUS_QUERY_KEY,
  useAllTelemetryDatasources,
} from '@/features/telemetry/hooks';
import { STD_FIELD_META } from '@/features/telemetry/meta';
import { TelemetryUnavailableAlert } from '@/features/telemetry/UnavailableAlert';
import { usePermissions } from '@/services/system/permissions';
import { listRoles } from '@/services/system/role';
import {
  deleteScopeRule,
  listScopeRules,
  updateScopeRule,
} from '@/services/telemetry/scope';
import type { ScopeRule } from '@/services/telemetry/typings';
import { useT, useValueEnum } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { parseBoolParam, toTableResult } from '@/utils/table';
import { ConditionTags } from '../components/ConditionTags';
import { ToggleLink } from '../components/toggle';
import { useTelemetryStyles } from '../style';
import { ScopeRuleDrawer } from './ScopeRuleDrawer';

type Option = { value: string; label: string };
const NO_ROLES: Option[] = [];

/** 角色候选（范围规则的角色下拉与筛选）：30 秒内复用；失败按空列表处理 */
const useRoleOptions = () => {
  const { data } = useQuery({
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 30_000,
    queryKey: ['telemetry', 'role-options'],
    queryFn: async (): Promise<Option[]> => {
      try {
        const roles = await fetchAllPages((page, pageSize) =>
          listRoles({ page, pageSize }, { silent: true }),
        );
        return roles.map((role) => ({
          value: role.id,
          label: role.name,
        }));
      } catch {
        return NO_ROLES;
      }
    },
  });
  return data ?? NO_ROLES;
};

const ScopeRuleList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { styles } = useTelemetryStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const roleOptions = useRoleOptions();
  const { options: allDatasources } = useAllTelemetryDatasources();
  // 外链型数据源不经查询，范围规则对它没有意义
  const datasourceOptions = useMemo(
    () =>
      allDatasources
        .filter((option) => option.kind !== 'link')
        .map(({ value, label }) => ({ value, label })),
    [allDatasources],
  );
  const canManage = has('telemetry.scope.manage');

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<ScopeRule | null | undefined>(
    undefined,
  );

  // 范围变了，谁能看到哪些数据源也跟着变：让数据源选项与模块状态的共享缓存失效
  const reload = () => {
    actionRef.current?.reload();
    for (const queryKey of [
      TELEMETRY_DATASOURCE_OPTIONS_QUERY_KEY,
      TELEMETRY_STATUS_QUERY_KEY,
    ]) {
      void queryClient.invalidateQueries({ queryKey });
    }
  };

  const toggle = async (record: ScopeRule, enabled: boolean) => {
    await updateScopeRule(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: ScopeRule) => {
    await deleteScopeRule(record.id);
    message.success(t('common.msg.deleted'));
    reload();
  };

  const columns: ProColumns<ScopeRule>[] = [
    {
      title: t('pages.telemetry.scope.column.role'),
      dataIndex: 'roleId',
      valueType: 'select',
      fieldProps: { options: roleOptions, showSearch: true },
      render: (_, record) =>
        record.roleName || (
          <Typography.Text type="secondary">
            {t('pages.telemetry.scope.roleDeleted')}
          </Typography.Text>
        ),
    },
    {
      title: t('pages.telemetry.scope.column.datasource'),
      dataIndex: 'datasourceId',
      valueType: 'select',
      fieldProps: { options: datasourceOptions, showSearch: true },
      render: (_, record) => {
        if (!record.spec.datasourceId) {
          return <Tag>{t('pages.telemetry.scope.allDatasources')}</Tag>;
        }
        return (
          record.datasourceName || (
            <Typography.Text type="secondary">
              {t('pages.telemetry.scope.datasourceDeleted')}
            </Typography.Text>
          )
        );
      },
    },
    {
      title: t('pages.telemetry.scope.column.conditions'),
      dataIndex: ['spec', 'conditions'],
      search: false,
      render: (_, record) => {
        const conditions = record.spec.conditions ?? [];
        if (conditions.length === 0) {
          return (
            <Tag color="warning">{t('pages.telemetry.scope.unrestricted')}</Tag>
          );
        }
        return (
          <ConditionTags
            conditions={conditions.map((cond) => ({
              label: t(STD_FIELD_META[cond.field]?.textId ?? cond.field),
              values: cond.values ?? [],
            }))}
          />
        );
      },
    },
    {
      title: t('pages.telemetry.common.description'),
      dataIndex: ['spec', 'description'],
      search: false,
      ellipsis: true,
      width: 200,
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
      width: 160,
      hideInTable: !canManage,
      render: (_, record) => [
        <a key="edit" onClick={() => setFormRow(record)}>
          {t('common.action.edit')}
        </a>,
        <ToggleLink
          key="toggle"
          enabled={record.spec.enabled ?? false}
          disableTitle={t('pages.telemetry.scope.disable.title')}
          disableDescription={t('pages.telemetry.scope.disable.description')}
          onToggle={(enabled) => toggle(record, enabled)}
        />,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.telemetry.scope.delete.title')}
          description={t('pages.telemetry.scope.delete.description')}
          onConfirm={() => remove(record)}
        />,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <TelemetryUnavailableAlert />
      <Alert
        className={styles.intro}
        type="info"
        showIcon
        title={t('pages.telemetry.scope.intro.title')}
        description={
          <ul>
            <li>{t('pages.telemetry.scope.intro.none')}</li>
            <li>{t('pages.telemetry.scope.intro.union')}</li>
            <li>{t('pages.telemetry.scope.intro.k8s')}</li>
          </ul>
        }
      />
      <ProTable<ScopeRule>
        cardBordered
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.telemetry.scope.create.title')}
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
          const result = await listScopeRules({
            page: params.current,
            pageSize: params.pageSize,
            roleId: params.roleId || undefined,
            datasourceId: params.datasourceId || undefined,
            enabled: parseBoolParam(params.enabled),
          });
          return toTableResult(result);
        }}
      />
      {formRow !== undefined && (
        <ScopeRuleDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          roleOptions={roleOptions}
          datasourceOptions={datasourceOptions}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default ScopeRuleList;
