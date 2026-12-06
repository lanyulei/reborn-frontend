/**
 * 交付项目（/cicd/project）：项目列表（名称 / 标识 / 应用数 / 流水线数 / 配额 / 保留期），新建 / 编辑 / 删除；
 * 环境与数据范围在项目详情里管理。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProFormDependency,
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { App, Tag } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { RouteTabsPage } from '@/components/RouteTabs';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatTime } from '@/features/cicd/format';
import { ADMIN_TABS } from '@/features/cicd/groups';
import {
  CICD_LIMITS,
  PROJECT_CODE_REGEX,
  SCOPE_LEVEL_META,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  createCicdProject,
  deleteCicdProject,
  listCicdProjects,
  updateCicdProject,
} from '@/services/cicd/project';
import type { CicdProject, CicdProjectSpec } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';

/** 项目表单值：规格 + 缓存开关（关闭提交 cacheQuotaMib = -1） */
type ProjectValues = CicdProjectSpec & { cacheEnabled: boolean };

export const ProjectDrawer: React.FC<{
  row: CicdProject | null;
  onClose: () => void;
  onSaved: (project: CicdProject) => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  // 缓存配额：服务端 0 = 已关闭（关闭提交 -1）；开启且留空提交 0 = 服务端缺省（10240 MiB）
  const savedQuota = row?.spec.cacheQuotaMib ?? 0;
  return (
    <DrawerForm<ProjectValues>
      title={
        row
          ? t('pages.cicd.project.edit.title', { name: row.spec.name })
          : t('pages.cicd.project.create')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? {
              ...row.spec,
              cacheEnabled: savedQuota > 0,
              cacheQuotaMib: savedQuota > 0 ? savedQuota : undefined,
            }
          : {
              maxConcurrent: 10,
              retentionDays: 180,
              retentionDaysMr: 30,
              cacheEnabled: true,
              cacheQuotaMib: undefined,
            }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdProjectSpec = {
          name: values.name.trim(),
          code: (row?.spec.code ?? values.code).trim(),
          description: values.description?.trim() || undefined,
          maxConcurrent: values.maxConcurrent,
          retentionDays: values.retentionDays,
          retentionDaysMr: values.retentionDaysMr,
          cacheQuotaMib: values.cacheEnabled ? (values.cacheQuotaMib ?? 0) : -1,
        };
        const result = row
          ? await updateCicdProject(row.id, { spec, version: row.version })
          : await createCicdProject(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved(result.project);
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <ProFormText
        name="code"
        label={t('pages.cicd.project.column.code')}
        tooltip={t('pages.cicd.project.form.code.tooltip')}
        colProps={HALF}
        disabled={Boolean(row)}
        rules={
          row
            ? undefined
            : [
                rules.required(t('pages.cicd.project.column.code')),
                {
                  pattern: PROJECT_CODE_REGEX,
                  message: t('pages.cicd.project.form.code.rule'),
                },
              ]
        }
      />
      <ProFormDigit
        name="maxConcurrent"
        label={t('pages.cicd.project.column.maxConcurrent')}
        tooltip={t('pages.cicd.project.form.maxConcurrent.tooltip')}
        colProps={HALF}
        min={1}
        max={500}
        fieldProps={{ precision: 0 }}
      />
      <ProFormDigit
        name="retentionDays"
        label={t('pages.cicd.project.column.retentionDays')}
        tooltip={t('pages.cicd.project.form.retentionDays.tooltip')}
        colProps={HALF}
        min={1}
        max={3650}
        fieldProps={{ precision: 0 }}
      />
      <ProFormDigit
        name="retentionDaysMr"
        label={t('pages.cicd.project.form.retentionDaysMr')}
        tooltip={t('pages.cicd.project.form.retentionDaysMr.tooltip')}
        colProps={HALF}
        min={1}
        max={3650}
        placeholder="30"
        fieldProps={{ precision: 0 }}
      />
      <ProFormSwitch
        name="cacheEnabled"
        label={t('pages.cicd.project.form.cacheEnabled')}
        tooltip={t('pages.cicd.project.form.cacheEnabled.tooltip')}
        colProps={HALF}
      />
      <ProFormDependency name={['cacheEnabled']}>
        {({ cacheEnabled }) =>
          cacheEnabled ? (
            <ProFormDigit
              name="cacheQuotaMib"
              label={t('pages.cicd.project.form.cacheQuota')}
              tooltip={t('pages.cicd.project.form.cacheQuota.tooltip')}
              colProps={HALF}
              min={1}
              max={1048576}
              placeholder="10240"
              fieldProps={{ precision: 0 }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
    </DrawerForm>
  );
};

const ProjectList: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const levelText = useEnumText(SCOPE_LEVEL_META);
  const [formRow, setFormRow] = useState<CicdProject | null | undefined>(
    undefined,
  );
  const reload = () => actionRef.current?.reload();

  const columns: ProColumns<CicdProject>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { maxLength: CICD_LIMITS.keywordMax },
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, record) => (
        <div>
          <Link to={`/cicd/project/${record.id}`} className={styles.cellTitle}>
            {record.spec.name}
          </Link>
          <div className={styles.cellSub}>
            <span className={styles.code}>{record.spec.code}</span>
            {record.spec.description ? ` · ${record.spec.description}` : ''}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.project.column.level'),
      dataIndex: 'level',
      search: false,
      width: 110,
      render: (_, r) =>
        r.level ? <Tag>{levelText(r.level)}</Tag> : t('common.empty'),
    },
    {
      title: t('pages.cicd.project.column.apps'),
      dataIndex: 'appCount',
      search: false,
      width: 90,
      render: (_, r) => r.appCount ?? 0,
    },
    {
      title: t('pages.cicd.project.column.pipelines'),
      dataIndex: 'pipelineCount',
      search: false,
      width: 90,
      render: (_, r) => r.pipelineCount ?? 0,
    },
    {
      title: t('pages.cicd.project.column.maxConcurrent'),
      dataIndex: ['spec', 'maxConcurrent'],
      search: false,
      width: 100,
      render: (_, r) => r.spec.maxConcurrent || 10,
    },
    {
      title: t('pages.cicd.project.column.retentionDays'),
      dataIndex: ['spec', 'retentionDays'],
      search: false,
      width: 100,
      render: (_, r) =>
        t('pages.cicd.project.days', { n: r.spec.retentionDays || 180 }),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 160,
      render: (_, record) => {
        const actions: React.ReactNode[] = [
          <Link key="view" to={`/cicd/project/${record.id}`}>
            {t('pages.cicd.project.manage')}
          </Link>,
        ];
        if (has('cicd.project.edit') && (record.level ?? 0) >= 4) {
          actions.push(
            <a key="edit" onClick={() => setFormRow(record)}>
              {t('common.action.edit')}
            </a>,
          );
        }
        if (has('cicd.project.delete') && (record.level ?? 0) >= 4) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.cicd.project.delete.title', {
                name: record.spec.name,
              })}
              description={t('pages.cicd.project.delete.description')}
              onConfirm={async () => {
                await deleteCicdProject(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <RouteTabsPage tabs={ADMIN_TABS}>
      <ProTable<CicdProject>
        cardBordered
        headerTitle={
          has('cicd.project.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.project.create')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (p) =>
          toTableResult(
            await listCicdProjects({
              page: p.current,
              pageSize: p.pageSize,
              keyword: p.keyword || undefined,
            }),
          )
        }
      />
      {formRow !== undefined && (
        <ProjectDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={() => {
            setFormRow(undefined);
            reload();
          }}
        />
      )}
    </RouteTabsPage>
  );
};

export default ProjectList;
