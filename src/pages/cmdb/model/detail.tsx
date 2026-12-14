/**
 * 模型详情：标题条（返回）+ 概要头（图标 / 名称 / 元信息栅格 / 操作）+
 * 四个标签：模型字段（按详情布局分组的字段卡片）| 模型关联（表格）| 唯一校验 | 详情布局。
 */
import { DownloadOutlined, PlusOutlined } from '@ant-design/icons';
import {
  ModalForm,
  PageContainer,
  ProFormText,
  ProTable,
} from '@ant-design/pro-components';
import { history, useAccess, useParams } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Collapse,
  Dropdown,
  Empty,
  Space,
  Spin,
  Tabs,
  Tag,
} from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { IconBadge } from '@/components/IconPicker';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import {
  CMDB_ANY_MODEL,
  CMDB_CARDINALITY_META,
  CMDB_FIELD_TYPE_META,
  CMDB_ON_DELETE_META,
} from '@/features/cmdb/meta';
import { useCmdbStyles } from '@/features/cmdb/styles';
import {
  deleteModel,
  deprecateField,
  exportSchema,
  updateModel,
  updateModelView,
  type ViewSection,
} from '@/services/cmdb/model';
import type { CmdbField, CmdbRelationType } from '@/services/cmdb/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { CIForm } from '../components/CIForm';
import { FieldTypeIcon, UiIcon } from '../components/icons';
import { useCatalog } from '../components/useCatalog';
import { useStyles } from './detailStyles';
import { FieldFormModal } from './FieldFormModal';
import { ModelFormModal } from './ModelFormModal';
import { downloadSchemaBundle } from './schemaBundle';
import { UniqueRules } from './UniqueRules';
import { type ModelDetailData, useModelDetail } from './useModelDetail';
import { ViewEditor } from './ViewEditor';

interface FieldGroup {
  key: string;
  title: string;
  fields: CmdbField[];
  /** 详情布局中的真实下标；-1 = 未入组字段聚合的「其他」 */
  sectionIndex: number;
}

const ModelDetailPage: React.FC = () => {
  const { code } = useParams<{ code: string }>();
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const access = useAccess();
  const typeText = useEnumText(CMDB_FIELD_TYPE_META);
  const cardinalityText = useEnumText(CMDB_CARDINALITY_META);
  const onDeleteText = useEnumText(CMDB_ON_DELETE_META);
  const { styles: pageStyles } = useCmdbStyles();
  const { styles, cx } = useStyles();
  const { groups } = useCatalog();

  const [editOpen, setEditOpen] = useState(false);
  const [groupCreateOpen, setGroupCreateOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [renameGroup, setRenameGroup] = useState<{
    index: number;
    title: string;
  } | null>(null);
  const [fieldModal, setFieldModal] = useState<{
    open: boolean;
    field: CmdbField | null;
    /** 新建预设 / 编辑当前所在的分组（分区下标，-1 = 其他） */
    group: number;
  }>({ open: false, field: null, group: -1 });

  const {
    queryClient,
    queryKey,
    loading,
    loadError,
    model,
    fields,
    relationTypes,
    uniqueRules,
    sections,
    modelNames,
    patchDetail,
    setModel,
    setSections,
    load,
  } = useModelDetail(code);

  const groupName =
    groups.find((g) => g.code === model?.category)?.name ?? model?.category;

  // 字段按详情布局的属性分组展示；未入组字段归“其他”
  const fieldGroups = useMemo<FieldGroup[]>(() => {
    const attrsSections = sections
      .map((s, i) => ({ section: s, index: i }))
      .filter((x) => x.section.type === 'attrs');
    const grouped = attrsSections.map(({ section: s, index }, i) => ({
      key: `group-${i}`,
      title: s.title || t('pages.cmdb.modelDetail.fields.defaultGroup'),
      fields: (s.fields ?? [])
        .map((fc) => fields.find((f) => f.code === fc))
        .filter((f): f is CmdbField => !!f),
      sectionIndex: index,
    }));
    const inAny = new Set(attrsSections.flatMap((x) => x.section.fields ?? []));
    const rest = fields.filter((f) => !inAny.has(f.code));
    if (rest.length > 0) {
      grouped.push({
        key: 'group-other',
        title: t('pages.cmdb.modelDetail.fields.otherGroup'),
        fields: rest,
        sectionIndex: -1,
      });
    }
    return grouped;
  }, [sections, fields, t]);

  /** 字段分组下拉（详情布局 attrs 分区）；无布局管理权限时不展示 */
  const fieldGroupOptions = useMemo(
    () =>
      has('cmdb.model.view')
        ? fieldGroups
            .filter((g) => g.sectionIndex >= 0)
            .map((g) => ({ label: g.title, value: g.sectionIndex }))
        : [],
    [fieldGroups, has],
  );

  // 字段的唯一标记：出现在单字段规则里 →「唯一」（它自身不可重复）；只出现在联合规则里 →「联合唯一」
  const uniqueMark = useMemo(() => {
    const mark = new Map<string, 'single' | 'composite'>();
    for (const r of uniqueRules) {
      for (const c of r.fieldCodes) {
        if (r.fieldCodes.length === 1) mark.set(c, 'single');
        else if (!mark.has(c)) mark.set(c, 'composite');
      }
    }
    return mark;
  }, [uniqueRules]);

  // 与本模型相关的关联类型（含通配）
  const myRelations = useMemo(
    () =>
      relationTypes.filter(
        (r) =>
          r.srcModel === CMDB_ANY_MODEL ||
          r.dstModel === CMDB_ANY_MODEL ||
          r.srcModel === code ||
          r.dstModel === code,
      ),
    [relationTypes, code],
  );
  const modelName = (c: string) =>
    c === CMDB_ANY_MODEL
      ? t('pages.cmdb.relationType.form.anyModel')
      : (modelNames[c] ?? c);

  const onToggleStatus = async () => {
    if (!model) return;
    const { model: saved } = await updateModel(model.code, {
      status: model.status === 1 ? 2 : 1,
    });
    message.success(t('common.msg.updated'));
    setModel(saved);
  };

  const onAddGroup = async (title: string) => {
    if (!code) return;
    const next: ViewSection[] = [
      ...sections,
      { type: 'attrs', title, fields: [] },
    ];
    const { sections: saved } = await updateModelView(code, next);
    setSections(saved);
    message.success(t('common.msg.created'));
  };

  /** 字段保存后按所选分组落位布局：移出原分区并加入目标分区（-1 = 其他） */
  const onFieldSaved = async (fieldCode: string, group: number) => {
    if (!code) return;
    const fresh = (await load()) ?? [];
    // 布局尚未配置且没有指定分组：缺省布局本就包含新字段，不落库。
    // 否则会把「去掉该字段的缺省布局」持久化下来，等于替用户悄悄配置了布局
    // 详情布局是否已被显式配置过（false = 后端返回的是缺省布局：全部字段一组）；取刚加载到的值
    const configured =
      queryClient.getQueryData<ModelDetailData>(queryKey)?.configured ?? false;
    if (!configured && group === -1) return;
    const next = fresh.map((s, i) => {
      if (s.type !== 'attrs') return s;
      const inIt = (s.fields ?? []).includes(fieldCode);
      if (i === group) {
        return inIt ? s : { ...s, fields: [...(s.fields ?? []), fieldCode] };
      }
      return inIt
        ? { ...s, fields: (s.fields ?? []).filter((c) => c !== fieldCode) }
        : s;
    });
    if (JSON.stringify(next) === JSON.stringify(fresh)) return;
    // 落位要写详情布局：无布局权限时跳过（字段本身已保存，归入「其他」）
    if (!has('cmdb.model.view')) return;
    const { sections: saved } = await updateModelView(code, next);
    patchDetail({ sections: saved, configured: true });
  };

  /** 删除字段分组：仅移除布局分组，组内字段自动归入「其他」 */
  const onDeleteGroup = (g: FieldGroup) => {
    modal.confirm({
      title: t('pages.cmdb.modelDetail.fields.group.delete.title'),
      content:
        g.fields.length > 0
          ? t('pages.cmdb.modelDetail.fields.group.delete.contentFields', {
              name: g.title,
              n: g.fields.length,
            })
          : t('pages.cmdb.modelDetail.fields.group.delete.content', {
              name: g.title,
            }),
      okButtonProps: { danger: true },
      onOk: async () => {
        if (!code) return;
        const next = sections.filter((_, i) => i !== g.sectionIndex);
        const { sections: saved } = await updateModelView(code, next);
        setSections(saved);
        message.success(t('common.msg.deleted'));
      },
    });
  };

  if (loading) {
    return (
      <div style={{ padding: 96, textAlign: 'center' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!model) {
    return (
      <Card variant="outlined">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t(
            loadError
              ? 'pages.cmdb.modelDetail.loadFailed'
              : 'pages.cmdb.modelDetail.notFound',
          )}
        >
          <Button type="primary" onClick={() => history.push('/cmdb/model')}>
            {t('pages.cmdb.modelDetail.backToList')}
          </Button>
        </Empty>
      </Card>
    );
  }

  const canField = has('cmdb.model.field');
  const canView = has('cmdb.model.view');

  return (
    <PageContainer title={false}>
      <div className={cx(pageStyles.summaryHeader, styles.summaryHeader)}>
        <IconBadge icon={model.icon} size={56} muted={model.status === 2} />
        <div className={pageStyles.summaryBody}>
          <span className={pageStyles.summaryTitle}>
            {model.name}
            {model.builtin && (
              <Tag color="gold">{t('pages.cmdb.model.tag.builtin')}</Tag>
            )}
            {model.status === 2 && <Tag>{t('common.status.disabled')}</Tag>}
          </span>
          <span className={pageStyles.summaryMeta}>
            {model.description && <span>{model.description}</span>}
          </span>
        </div>
        <div className={styles.metaGrid}>
          <span className={styles.metaLabel}>
            {t('pages.cmdb.model.column.category')}
          </span>
          <span className={styles.metaLabel}>
            {t('pages.cmdb.model.column.ciCount')}
          </span>
          <span className={styles.metaValue}>{groupName}</span>
          <span className={styles.metaValue}>
            {access.canCmdbCI ? (
              <a onClick={() => history.push(`/cmdb/ci?model=${model.code}`)}>
                {model.ciCount ?? 0}
              </a>
            ) : (
              (model.ciCount ?? 0)
            )}
          </span>
        </div>
        {/* 概要操作：编辑（白）/ 停用（黄）/ 删除（红）；启用非破坏性，回白色 */}
        <Space className={pageStyles.summaryActions}>
          {has('cmdb.model.edit') && (
            <>
              <Button onClick={() => setEditOpen(true)}>
                {t('common.action.edit')}
              </Button>
              <Button
                onClick={() => {
                  // 停用需二次确认；启用直接执行
                  if (model.status === 1) {
                    modal.confirm({
                      okButtonProps: { danger: true },
                      title: t('pages.cmdb.model.disableConfirm.title'),
                      content: t('pages.cmdb.model.disableConfirm.description'),
                      onOk: () => onToggleStatus(),
                    });
                    return;
                  }
                  void onToggleStatus();
                }}
              >
                {model.status === 1
                  ? t('pages.cmdb.model.action.disable')
                  : t('pages.cmdb.model.action.enable')}
              </Button>
            </>
          )}
          {has('cmdb.model.delete') && !model.builtin && (
            <Button
              color="danger"
              variant="outlined"
              onClick={() => {
                // 删除需二次确认（与停用一致的对话框格式）
                modal.confirm({
                  okButtonProps: { danger: true },
                  title: t('pages.cmdb.model.delete.title'),
                  content: t('pages.cmdb.model.delete.description'),
                  onOk: async () => {
                    await deleteModel(model.code);
                    message.success(t('common.msg.deleted'));
                    history.push('/cmdb/model');
                  },
                });
              }}
            >
              {t('common.action.delete')}
            </Button>
          )}
          {has('cmdb.model.export') && (
            <Button
              icon={<DownloadOutlined />}
              onClick={async () => {
                // 只导出当前模型：分组随模型带出，关系类型只带两端都是本模型（或通配）的
                const { bundle } = await exportSchema([model.code]);
                downloadSchemaBundle(bundle, model.code);
                message.success(
                  t('pages.cmdb.model.schema.export.done', { count: 1 }),
                );
              }}
            >
              {t('pages.cmdb.model.schema.export')}
            </Button>
          )}
        </Space>
      </div>

      <Tabs
        defaultActiveKey="fields"
        items={[
          {
            key: 'fields',
            label: t('pages.cmdb.modelDetail.tab.fields'),
            children: (
              <>
                <div
                  className={cx(pageStyles.toolbar, pageStyles.toolbarTight)}
                >
                  {canField && (
                    <CreateButton
                      onClick={() =>
                        setFieldModal({ open: true, field: null, group: -1 })
                      }
                    >
                      {t('pages.cmdb.modelDetail.fields.add')}
                    </CreateButton>
                  )}
                  {canView && (
                    <Button onClick={() => setGroupCreateOpen(true)}>
                      {t('pages.cmdb.modelDetail.fields.addGroup')}
                    </Button>
                  )}
                  <Button onClick={() => setPreviewOpen(true)}>
                    {t('pages.cmdb.modelDetail.fields.preview')}
                  </Button>
                </div>
                {fieldGroups.length === 0 ? (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={t('pages.cmdb.modelDetail.fields.empty')}
                    style={{ padding: 48 }}
                  />
                ) : (
                  <Collapse
                    ghost
                    size="small"
                    // 与模型管理一致：折叠头 8px 0、内容区 6px 0 6px 4px（行内样式，直接生效）
                    styles={{
                      header: { padding: '8px 0 2px' },
                      body: { padding: '6px 0 6px 4px' },
                    }}
                    defaultActiveKey={fieldGroups.map((g) => g.key)}
                    items={fieldGroups.map((g) => ({
                      key: g.key,
                      label: (
                        <Space size={8} align="center">
                          <span className={pageStyles.groupTitle}>
                            {g.title}
                          </span>
                          <span className={pageStyles.groupCount}>
                            ( {g.fields.length} )
                          </span>
                          {canView && g.sectionIndex >= 0 && (
                            <Dropdown
                              trigger={['click']}
                              menu={{
                                items: [
                                  {
                                    key: 'rename',
                                    label: t('pages.cmdb.model.group.rename'),
                                  },
                                  {
                                    key: 'delete',
                                    label: t('common.action.delete'),
                                    danger: true,
                                  },
                                ],
                                onClick: ({ key }) => {
                                  if (key === 'rename')
                                    setRenameGroup({
                                      index: g.sectionIndex,
                                      title: g.title,
                                    });
                                  if (key === 'delete') onDeleteGroup(g);
                                },
                              }}
                            >
                              <button
                                type="button"
                                className={pageStyles.groupMenuIcon}
                                aria-label={t('pages.cmdb.model.group.manage')}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <UiIcon name="more" />
                              </button>
                            </Dropdown>
                          )}
                        </Space>
                      ),
                      children:
                        g.fields.length === 0 ? (
                          // 与模型管理空分组一致：网格位内放「新建字段」文本链接，预设该分组
                          <div className={pageStyles.cardGrid}>
                            <div className={pageStyles.emptyGroup}>
                              {canField ? (
                                <a
                                  className={pageStyles.emptyGroupLink}
                                  onClick={() =>
                                    setFieldModal({
                                      open: true,
                                      field: null,
                                      group: g.sectionIndex,
                                    })
                                  }
                                >
                                  <PlusOutlined />
                                  {t('pages.cmdb.modelDetail.fields.add')}
                                </a>
                              ) : (
                                t('pages.cmdb.modelDetail.fields.groupEmpty')
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className={pageStyles.cardGrid}>
                            {g.fields.map((f) => (
                              <div
                                key={f.id}
                                className={cx(
                                  styles.fieldCard,
                                  f.deprecated && styles.fieldCardMuted,
                                )}
                              >
                                <FieldTypeIcon type={f.type} />
                                <div className={styles.fieldBody}>
                                  <span className={styles.fieldName}>
                                    {f.name}
                                    {f.required && (
                                      <span className={styles.requiredMark}>
                                        {' '}
                                        *
                                      </span>
                                    )}
                                  </span>
                                  <span className={pageStyles.modelCardCode}>
                                    {f.code} · {typeText(f.type)}
                                    {f.type === 'ref' && f.refModel
                                      ? ` → ${modelName(f.refModel)}`
                                      : ''}
                                  </span>
                                </div>
                                <div className={styles.fieldMarks}>
                                  {uniqueMark.has(f.code) && (
                                    <span className={styles.fieldMark}>
                                      {t(
                                        uniqueMark.get(f.code) === 'single'
                                          ? 'pages.cmdb.field.column.unique'
                                          : 'pages.cmdb.uniqueRule.kind.composite',
                                      )}
                                    </span>
                                  )}
                                  {f.owner === 'sync' && (
                                    <span
                                      className={cx(
                                        styles.fieldMark,
                                        styles.fieldMarkMuted,
                                      )}
                                    >
                                      {t(
                                        'pages.cmdb.modelDetail.fields.syncReadonly',
                                      )}
                                    </span>
                                  )}
                                  {f.deprecated && (
                                    <span
                                      className={cx(
                                        styles.fieldMark,
                                        styles.fieldMarkMuted,
                                      )}
                                    >
                                      {t('pages.cmdb.field.tag.deprecated')}
                                    </span>
                                  )}
                                </div>
                                {canField && !f.deprecated && (
                                  <div
                                    className={cx(
                                      styles.fieldActions,
                                      'cmdb-field-actions',
                                    )}
                                  >
                                    <a
                                      onClick={() =>
                                        setFieldModal({
                                          open: true,
                                          field: f,
                                          group:
                                            fieldGroups.find((g) =>
                                              g.fields.some(
                                                (x) => x.id === f.id,
                                              ),
                                            )?.sectionIndex ?? -1,
                                        })
                                      }
                                    >
                                      {t('common.action.edit')}
                                    </a>
                                    <DeleteConfirmLink
                                      title={t(
                                        'pages.cmdb.field.deprecate.title',
                                      )}
                                      description={t(
                                        'pages.cmdb.field.deprecate.description',
                                      )}
                                      onConfirm={async () => {
                                        await deprecateField(model.code, f.id);
                                        message.success(
                                          t('common.msg.updated'),
                                        );
                                        await load();
                                      }}
                                    >
                                      {t('pages.cmdb.field.deprecate.action')}
                                    </DeleteConfirmLink>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ),
                    }))}
                  />
                )}
              </>
            ),
          },
          {
            key: 'relations',
            label: t('pages.cmdb.modelDetail.tab.relations'),
            children: (
              <ProTable<CmdbRelationType>
                columnEmptyText={t('common.empty')}
                cardBordered
                rowKey="code"
                search={false}
                options={false}
                pagination={false}
                dataSource={myRelations}
                columns={[
                  {
                    title: t('pages.cmdb.relationType.column.code'),
                    dataIndex: 'code',
                    copyable: true,
                  },
                  {
                    title: t('pages.cmdb.relationType.column.name'),
                    dataIndex: 'name',
                  },
                  {
                    title: t('pages.cmdb.relationType.column.srcModel'),
                    dataIndex: 'srcModel',
                    render: (_, r) => modelName(r.srcModel),
                  },
                  {
                    title: t('pages.cmdb.relationType.column.forwardName'),
                    dataIndex: 'forwardName',
                  },
                  {
                    title: t('pages.cmdb.relationType.column.dstModel'),
                    dataIndex: 'dstModel',
                    render: (_, r) => modelName(r.dstModel),
                  },
                  {
                    title: t('pages.cmdb.relationType.column.backwardName'),
                    dataIndex: 'backwardName',
                  },
                  {
                    title: t('pages.cmdb.relationType.column.cardinality'),
                    dataIndex: 'cardinality',
                    render: (_, r) => (
                      <Tag>{cardinalityText(r.cardinality)}</Tag>
                    ),
                  },
                  {
                    title: t('pages.cmdb.relationType.column.onDelete'),
                    dataIndex: 'onDelete',
                    render: (_, r) => onDeleteText(r.onDelete),
                  },
                  {
                    title: t('pages.cmdb.relationType.column.relationCount'),
                    dataIndex: 'relationCount',
                  },
                ]}
              />
            ),
          },
          {
            key: 'unique',
            label: t('pages.cmdb.modelDetail.tab.unique'),
            children: (
              <UniqueRules
                modelCode={model.code}
                fields={fields}
                rules={uniqueRules}
                onChanged={() => void load()}
              />
            ),
          },
          {
            key: 'layout',
            label: t('pages.cmdb.modelDetail.tab.layout'),
            children: (
              <ViewEditor
                model={model}
                fields={fields}
                relationTypes={relationTypes}
                sectionsKey={JSON.stringify(sections)}
                onChanged={() => void load()}
              />
            ),
          },
        ]}
      />

      <ModelFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        groups={groups}
        model={model}
        onSuccess={(saved) => setModel(saved)}
      />
      <ModalForm<{ title: string }>
        key="create-field-group"
        title={t('pages.cmdb.modelDetail.fields.addGroup')}
        width={480}
        open={groupCreateOpen}
        onOpenChange={setGroupCreateOpen}
        modalProps={{ destroyOnHidden: true }}
        onFinish={async (values) => {
          await onAddGroup(
            values.title.trim() ||
              t('pages.cmdb.modelDetail.fields.defaultGroup'),
          );
          return true;
        }}
      >
        <ProFormText
          name="title"
          label={t('pages.cmdb.view.section.title')}
          rules={[{ required: true }, { max: 64 }]}
        />
      </ModalForm>
      {renameGroup && (
        <ModalForm<{ title: string }>
          key={`rename-field-group-${renameGroup.index}`}
          title={t('pages.cmdb.model.group.rename')}
          width={480}
          open={!!renameGroup}
          onOpenChange={(open) => {
            if (!open) setRenameGroup(null);
          }}
          modalProps={{ destroyOnHidden: true }}
          initialValues={{ title: renameGroup.title }}
          onFinish={async (values) => {
            if (!code) return false;
            const next = sections.map((sec, i) =>
              i === renameGroup.index ? { ...sec, title: values.title } : sec,
            );
            const { sections: saved } = await updateModelView(code, next);
            setSections(saved);
            message.success(t('common.msg.saved'));
            return true;
          }}
        >
          <ProFormText
            name="title"
            label={t('pages.cmdb.view.section.title')}
            rules={[{ required: true }, { max: 64 }]}
          />
        </ModalForm>
      )}
      {/* 表单预览：与资源新建同一个表单（平铺属性），只校验、不发请求 */}
      <CIForm
        preview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        model={model}
        fields={fields}
      />
      <FieldFormModal
        open={fieldModal.open}
        onOpenChange={(open) => setFieldModal((s) => ({ ...s, open }))}
        modelCode={model.code}
        field={fieldModal.field ?? undefined}
        groupOptions={fieldGroupOptions}
        initialGroup={fieldModal.group}
        onSuccess={onFieldSaved}
      />
    </PageContainer>
  );
};

export default ModelDetailPage;
