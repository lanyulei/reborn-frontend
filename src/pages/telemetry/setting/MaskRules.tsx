/**
 * 脱敏规则：数据面在返回结果前对日志正文、字段值与 span 属性应用。内置规则在前，只能启停；
 * 自定义规则按创建顺序应用，至多 50 条。变更后至多 30 秒在数据面生效。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { App, Space, Tag } from 'antd';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import { useTelemetryDatasourceNames } from '@/features/telemetry/hooks';
import { MASK_MODE_META } from '@/features/telemetry/meta';
import { usePermissions } from '@/services/system/permissions';
import {
  deleteMaskRule,
  listMaskRules,
  updateMaskRule,
} from '@/services/telemetry/mask';
import type { MaskRule } from '@/services/telemetry/typings';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { ToggleLink } from '../components/toggle';
import { useTelemetryStyles } from '../style';
import { MaskRuleDrawer } from './MaskRuleDrawer';

export const MaskRules: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const { styles } = useTelemetryStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const modeText = useEnumText(MASK_MODE_META);
  const { options: allDatasources } = useTelemetryDatasourceNames();
  // 外链型数据源不经数据面，脱敏对它没有意义
  const datasourceOptions = useMemo(
    () =>
      allDatasources
        .filter((option) => option.kind !== 'link')
        .map(({ value, label }) => ({ value, label })),
    [allDatasources],
  );
  const datasourceNames = useMemo(
    () => new Map(allDatasources.map((item) => [item.value, item.label])),
    [allDatasources],
  );
  const canManage = has('telemetry.setting.mask');

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<MaskRule | null | undefined>(
    undefined,
  );
  const reload = () => actionRef.current?.reload();

  const toggle = async (record: MaskRule, enabled: boolean) => {
    await updateMaskRule(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: MaskRule) => {
    await deleteMaskRule(record.id);
    message.success(t('common.msg.deleted'));
    reload();
  };

  const columns: ProColumns<MaskRule>[] = [
    {
      title: t('pages.telemetry.mask.column.name'),
      dataIndex: ['spec', 'name'],
      render: (_, record) => (
        <Space size={8}>
          {record.spec.name}
          {record.builtin && <Tag>{t('pages.telemetry.mask.builtin')}</Tag>}
        </Space>
      ),
    },
    {
      title: t('pages.telemetry.mask.column.pattern'),
      dataIndex: ['spec', 'pattern'],
      render: (_, record) => (
        <div className={styles.clamp} title={record.spec.pattern}>
          <span className={styles.code}>{record.spec.pattern}</span>
        </div>
      ),
    },
    {
      title: t('pages.telemetry.mask.column.mode'),
      dataIndex: ['spec', 'mode'],
      render: (_, record) =>
        record.spec.mode === 2
          ? t('pages.telemetry.mask.mode.keep', {
              head: record.spec.keepHead ?? 0,
              tail: record.spec.keepTail ?? 0,
            })
          : modeText(record.spec.mode),
    },
    {
      title: t('pages.telemetry.mask.column.datasources'),
      dataIndex: ['spec', 'datasourceIds'],
      render: (_, record) => {
        const ids = record.spec.datasourceIds ?? [];
        if (ids.length === 0) return t('pages.telemetry.mask.allDatasources');
        return ids.map((id) => (
          <Tag key={id}>{datasourceNames.get(id) ?? id}</Tag>
        ));
      },
    },
    {
      title: t('pages.telemetry.mask.column.fields'),
      dataIndex: ['spec', 'fields'],
      render: (_, record) => {
        const fields = record.spec.fields ?? [];
        if (fields.length === 0) return t('pages.telemetry.mask.allFields');
        return fields.map((field) => <Tag key={field}>{field}</Tag>);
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
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 160,
      hideInTable: !canManage,
      render: (_, record) => [
        // 内置规则只能启停
        !record.builtin && (
          <a key="edit" onClick={() => setFormRow(record)}>
            {t('common.action.edit')}
          </a>
        ),
        <ToggleLink
          key="toggle"
          enabled={record.spec.enabled ?? false}
          disableTitle={t('pages.telemetry.mask.disable.title', {
            name: record.spec.name,
          })}
          disableDescription={t('pages.telemetry.mask.disable.description')}
          onToggle={(enabled) => toggle(record, enabled)}
        />,
        !record.builtin && (
          <DeleteConfirmLink
            key="delete"
            title={t('pages.telemetry.mask.delete.title', {
              name: record.spec.name,
            })}
            description={t('pages.telemetry.mask.delete.description')}
            onConfirm={() => remove(record)}
          />
        ),
      ],
    },
  ];

  return (
    <>
      <ProTable<MaskRule>
        cardBordered
        headerTitle={
          <Space size={12}>
            {canManage && (
              <CreateButton onClick={() => setFormRow(null)}>
                {t('pages.telemetry.mask.create.title')}
              </CreateButton>
            )}
            <HintIcon>{t('pages.telemetry.mask.intro')}</HintIcon>
          </Space>
        }
        rowKey="id"
        actionRef={actionRef}
        search={false}
        pagination={false}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async () => {
          const data = await listMaskRules();
          return { data, success: true, total: data.length };
        }}
      />
      {formRow !== undefined && (
        <MaskRuleDrawer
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
