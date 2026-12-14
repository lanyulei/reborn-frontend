/**
 * 关联规则：其它模块的页面带着上下文跳到日志 / 链路检索时，由它决定落到哪个数据源、上下文的键对应数据源的
 * 哪个字段。按优先级从大到小匹配，第一条命中的生效；匹配条件为空的是兜底规则。下方附「试算」。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { App, Tag, Typography } from 'antd';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import { useTelemetryDatasourceNames } from '@/features/telemetry/hooks';
import { KIND_META, SIGNAL_META } from '@/features/telemetry/meta';
import { usePermissions } from '@/services/system/permissions';
import {
  deleteLinkRule,
  listLinkRules,
  updateLinkRule,
} from '@/services/telemetry/link';
import type { LinkRule } from '@/services/telemetry/typings';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { ConditionTags } from '../components/ConditionTags';
import { ToggleLink } from '../components/toggle';
import { LinkResolveTool } from './LinkResolveTool';
import { LinkRuleDrawer } from './LinkRuleDrawer';

export const LinkRules: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const signalText = useEnumText(SIGNAL_META);
  const kindText = useEnumText(KIND_META);
  const { options: datasourceOptions } = useTelemetryDatasourceNames();
  const datasourceNames = useMemo(
    () => new Map(datasourceOptions.map((item) => [item.value, item.label])),
    [datasourceOptions],
  );
  const canManage = has('telemetry.setting.link');

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<LinkRule | null | undefined>(
    undefined,
  );
  const reload = () => actionRef.current?.reload();

  const toggle = async (record: LinkRule, enabled: boolean) => {
    await updateLinkRule(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: LinkRule) => {
    await deleteLinkRule(record.id);
    message.success(t('common.msg.deleted'));
    reload();
  };

  const columns: ProColumns<LinkRule>[] = [
    {
      title: t('pages.telemetry.link.column.name'),
      dataIndex: ['spec', 'name'],
    },
    {
      title: t('pages.telemetry.link.column.signal'),
      dataIndex: ['spec', 'signal'],
      width: 90,
      render: (_, record) => signalText(record.spec.signal),
    },
    {
      title: t('pages.telemetry.link.column.priority'),
      dataIndex: ['spec', 'priority'],
      width: 90,
      renderText: (value?: number) => value ?? 0,
    },
    {
      title: t('pages.telemetry.link.column.match'),
      dataIndex: ['spec', 'match'],
      render: (_, record) => {
        const match = record.spec.match ?? [];
        if (match.length === 0) {
          return <Tag>{t('pages.telemetry.link.fallback')}</Tag>;
        }
        return (
          <ConditionTags
            conditions={match.map((item) => ({
              label: item.key,
              values: item.values ?? [],
            }))}
          />
        );
      },
    },
    {
      title: t('pages.telemetry.link.column.datasource'),
      dataIndex: 'datasourceName',
      render: (_, record) =>
        record.datasourceName ? (
          <>
            {record.datasourceName}
            {record.datasourceKind && (
              <Tag style={{ marginInlineStart: 8 }}>
                {kindText(record.datasourceKind)}
              </Tag>
            )}
          </>
        ) : (
          <Typography.Text type="secondary">
            {t('pages.telemetry.link.datasourceDeleted')}
          </Typography.Text>
        ),
    },
    {
      title: t('pages.telemetry.link.column.fieldMap'),
      dataIndex: ['spec', 'fieldMap'],
      render: (_, record) => {
        const entries = Object.entries(record.spec.fieldMap ?? {});
        if (entries.length === 0)
          return t('pages.telemetry.link.fieldMap.same');
        return entries.map(([key, field]) => (
          <Tag key={key}>
            {key} → {field}
          </Tag>
        ));
      },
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
          disableTitle={t('pages.telemetry.link.disable.title', {
            name: record.spec.name,
          })}
          disableDescription={t('pages.telemetry.link.disable.description')}
          onToggle={(enabled) => toggle(record, enabled)}
        />,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.telemetry.link.delete.title', {
            name: record.spec.name,
          })}
          description={t('pages.telemetry.link.delete.description')}
          onConfirm={() => remove(record)}
        />,
      ],
    },
  ];

  return (
    <>
      <ProTable<LinkRule>
        cardBordered
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.telemetry.link.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={false}
        pagination={false}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async () => {
          const data = await listLinkRules();
          return { data, success: true, total: data.length };
        }}
      />
      <LinkResolveTool datasourceNames={datasourceNames} />
      {formRow !== undefined && (
        <LinkRuleDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          datasourceOptions={datasourceOptions}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
    </>
  );
};
