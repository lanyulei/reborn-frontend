/**
 * 资源模板：一组 OpenTofu 文件加表单变量的定义，按分层归类（网络 / 数据 / 计算 / 其它）。
 * 模板本身只有名称、分层、服务目录里的分类、可申请的角色、说明与启停；内容在版本里，版本一经发布不可修改。
 * 平台内置的模板不能改名、不能删除。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Tag } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  createProvisionTemplate,
  deleteProvisionTemplate,
  listProvisionTemplates,
  updateProvisionTemplate,
} from '@/services/provision/template';
import {
  PROVISION_LAYERS,
  PROVISION_TEMPLATE_CATEGORIES,
  type ProvisionLayer,
  type ProvisionTemplate,
  type ProvisionTemplateCategory,
  type ProvisionTemplateSpec,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { listRoles } from '@/services/system/role';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
  useValueEnum,
} from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult, updateTimeColumn } from '@/utils/table';
import { LAYER_META, PROVISION_LIMITS } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import {
  CATEGORY_META,
  TEMPLATE_FORM_LIMITS,
} from '../components/templateMeta';
import { VersionsDrawer } from './VersionsDrawer';

const TemplateDrawer: React.FC<{
  row: ProvisionTemplate | null;
  onClose: () => void;
  onSaved: (created?: ProvisionTemplate) => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const layerOptions = useOptions(LAYER_META, PROVISION_LAYERS);
  const categoryOptions = useOptions(
    CATEGORY_META,
    PROVISION_TEMPLATE_CATEGORIES,
  );
  // 角色候选：没有「角色管理」查看权限时拿不到名单，已选的角色按 ID 回显
  const { data: roleOptions } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template', 'roles'],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listRoles({ page, pageSize }, { silent: true }),
      )
        .then((roles) =>
          roles.map((role) => ({ value: role.id, label: role.name })),
        )
        .catch(() => []),
  });
  return (
    <DrawerForm<ProvisionTemplateSpec>
      title={t(
        row
          ? 'pages.provision.template.edit.title'
          : 'pages.provision.template.create.title',
      )}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      colProps={{ span: 12 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? {
              ...row.spec,
              layer: row.spec.layer || 'other',
              enabled: row.spec.enabled ?? false,
              category: row.spec.category || undefined,
              applyRoles: row.spec.applyRoles ?? [],
            }
          : { layer: 'other', enabled: true }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: ProvisionTemplateSpec = {
          name: values.name.trim(),
          layer: values.layer,
          description: values.description?.trim() ?? '',
          enabled: values.enabled ?? false,
          category: values.category ?? '',
          applyRoles: values.applyRoles ?? [],
        };
        try {
          if (row) {
            await updateProvisionTemplate(row.id, spec, row.version);
            message.success(t('common.msg.saved'));
            onSaved();
          } else {
            const { template } = await createProvisionTemplate(spec);
            message.success(t('pages.provision.template.created'));
            onSaved(template);
          }
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.provision.common.name')}
        // 平台内置的模板不能改名
        disabled={row?.builtin}
        rules={[
          rules.required(t('pages.provision.common.name')),
          rules.max(PROVISION_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="layer"
        label={t('pages.provision.template.column.layer')}
        tooltip={t('pages.provision.template.form.layer.tooltip')}
        allowClear={false}
        options={layerOptions}
      />
      <ProFormSelect
        name="category"
        label={t('pages.provision.template.column.category')}
        tooltip={t('pages.provision.template.form.category.tooltip')}
        placeholder={t('pages.provision.template.category.none')}
        options={categoryOptions}
      />
      <ProFormSelect
        name="applyRoles"
        label={t('pages.provision.template.form.applyRoles')}
        tooltip={t('pages.provision.template.form.applyRoles.tooltip')}
        placeholder={t('pages.provision.template.applyRoles.all')}
        mode="multiple"
        options={roleOptions ?? []}
        fieldProps={{
          maxCount: TEMPLATE_FORM_LIMITS.applyRoles,
          optionFilterProp: 'label',
        }}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.provision.common.description')}
        colProps={{ span: 24 }}
        fieldProps={{
          rows: 2,
          maxLength: PROVISION_LIMITS.descriptionMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        tooltip={t('pages.provision.template.form.enabled.tooltip')}
        colProps={{ span: 24 }}
      />
    </DrawerForm>
  );
};

const ProvisionTemplatePage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const layerText = useEnumText(LAYER_META);
  const layerOptions = useOptions(LAYER_META, PROVISION_LAYERS);
  const categoryText = useEnumText(CATEGORY_META);
  const categoryOptions = useOptions(
    CATEGORY_META,
    PROVISION_TEMPLATE_CATEGORIES,
  );
  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<ProvisionTemplate | null | undefined>(
    undefined,
  );
  const [versionsOf, setVersionsOf] = useState<ProvisionTemplate>();
  const reload = () => actionRef.current?.reload();

  const setEnabled = async (record: ProvisionTemplate, enabled: boolean) => {
    await updateProvisionTemplate(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const columns: ProColumns<ProvisionTemplate>[] = [
    {
      title: t('pages.provision.common.name'),
      dataIndex: 'keyword',
      fieldProps: { placeholder: t('pages.provision.template.keyword') },
      render: (_, record) => (
        <div>
          <a onClick={() => setVersionsOf(record)}>{record.spec.name}</a>
          {record.builtin && (
            <Tag style={{ marginInlineStart: 8 }}>
              {t('pages.provision.template.builtin')}
            </Tag>
          )}
          {record.spec.description && (
            <div className={styles.sub} title={record.spec.description}>
              {record.spec.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.provision.template.column.layer'),
      dataIndex: 'layer',
      valueType: 'select',
      fieldProps: { options: layerOptions },
      width: 120,
      render: (_, record) =>
        record.spec.layer ? (
          <Tag>{layerText(record.spec.layer)}</Tag>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.provision.template.column.category'),
      dataIndex: 'category',
      valueType: 'select',
      fieldProps: { options: categoryOptions },
      width: 110,
      render: (_, record) =>
        record.spec.category
          ? categoryText(record.spec.category)
          : t('common.empty'),
    },
    {
      title: t('pages.provision.template.column.applyRoles'),
      dataIndex: 'applyRoles',
      search: false,
      width: 120,
      render: (_, record) =>
        record.spec.applyRoles?.length
          ? t('pages.provision.template.applyRoles.limited', {
              n: record.spec.applyRoles.length,
            })
          : t('pages.provision.template.applyRoles.all'),
    },
    {
      title: t('pages.provision.template.column.latest'),
      dataIndex: 'latestLabel',
      search: false,
      width: 140,
      render: (_, record) =>
        record.latestLabel ? (
          <>
            <Tag color="blue">{record.latestLabel}</Tag>
            <div className={styles.sub}>
              {t('pages.provision.template.versionCount', {
                n: record.versionCount ?? 0,
              })}
            </div>
          </>
        ) : (
          t('pages.provision.template.version.none')
        ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      search: false,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('pages.provision.template.filter.enabledOnly'),
      dataIndex: 'enabledOnly',
      valueType: 'switch',
      hideInTable: true,
    },
    updateTimeColumn(t, 170),
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 240,
      render: (_, record) => {
        const links: React.ReactNode[] = [
          <a key="versions" onClick={() => setVersionsOf(record)}>
            {t('pages.provision.template.action.versions')}
          </a>,
        ];
        if (has('provision.template.update')) {
          links.push(
            <a key="edit" onClick={() => setFormRow(record)}>
              {t('common.action.edit')}
            </a>,
            record.spec.enabled ? (
              <ConfirmLink
                key="disable"
                danger
                title={t('pages.provision.template.disable.title', {
                  name: record.spec.name,
                })}
                description={t('pages.provision.template.disable.description')}
                onConfirm={() => setEnabled(record, false)}
              >
                {t('pages.provision.action.disable')}
              </ConfirmLink>
            ) : (
              <a
                key="enable"
                onClick={() =>
                  void setEnabled(record, true).catch(() => undefined)
                }
              >
                {t('pages.provision.action.enable')}
              </a>
            ),
          );
        }
        // 平台内置的模板不能删除
        if (has('provision.template.delete') && !record.builtin) {
          links.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.provision.template.delete.title', {
                name: record.spec.name,
              })}
              description={t('pages.provision.template.delete.description')}
              onConfirm={async () => {
                await deleteProvisionTemplate(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return links;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<ProvisionTemplate>
        cardBordered
        headerTitle={
          has('provision.template.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.provision.template.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listProvisionTemplates({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword?.trim() || undefined,
              layer: (params.layer as ProvisionLayer) || undefined,
              category:
                (params.category as ProvisionTemplateCategory) || undefined,
              enabledOnly: params.enabledOnly ? true : undefined,
            }),
          )
        }
      />
      {formRow !== undefined && (
        <TemplateDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={(created) => {
            reload();
            // 新建的模板还没有版本：直接打开版本抽屉，接着发布第一个版本
            if (created) setVersionsOf(created);
          }}
        />
      )}
      {versionsOf && (
        <VersionsDrawer
          key={versionsOf.id}
          template={versionsOf}
          onClose={() => setVersionsOf(undefined)}
        />
      )}
    </PageContainer>
  );
};

export default ProvisionTemplatePage;
