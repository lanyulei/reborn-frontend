/**
 * 模板表单的字段编辑器（表单受控，值为字段定义列表）：表格展示全部字段，可新增（末尾或某行
 * 下方）、编辑、复制、删除、拖动把手或上移 / 下移排序、按名称 / 字段码搜索，并可预览提单人
 * 看到的表单；单个字段在弹窗里编辑（表单项来自公共字段库）。字段被所绑定流程引用（表单权限、
 * 分支条件、处理人规则）或被别的字段当作显示条件时，编辑与删除前给出提醒；同名分组被隔开时
 * 给出提醒并可一键归拢，分组可整组改名。
 */
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  EyeOutlined,
  HolderOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import {
  ModalForm,
  ProForm,
  ProFormDependency,
  ProFormSelect,
} from '@ant-design/pro-components';
import {
  Alert,
  App,
  Button,
  Flex,
  Form,
  Input,
  Modal,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useMemo, useState } from 'react';
import {
  type FieldControl,
  FieldFormItems,
  groupFields,
  SchemaFormItems,
  schemaInitialValues,
} from '@/components/SchemaForm';
import { DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import {
  FIELD_TYPE_META,
  FIELD_TYPE_META_ALL,
  FIELD_TYPE_ORDER,
  FILE_FIELD_MAX,
  formColSpan,
  PREVIEW_FIELD_RENDERERS,
  REF_LIMIT_MAX,
  REF_MODELS_MAX,
  REF_SCOPE_DEFAULT,
  REF_SCOPED_SOURCES,
  REF_SOURCE_META,
  renderFormGroup,
} from '@/features/ticket/meta';
import type {
  FormColumns,
  TicketFormField,
  TicketRefScope,
  TicketRefSource,
} from '@/services/ticket/typings';
import {
  inputPlaceholder,
  useEnumText,
  useFormRules,
  useOptions,
  useT,
} from '@/utils/i18n';
import {
  CODE_MAX,
  CODE_PATTERN,
  controlValues,
  DATA_PATH,
  DESCRIPTION_MAX,
  ENUM_MAX,
  FIELD_MAX,
  type FieldValues,
  GROUP_MAX,
  NAME_MAX,
  PATTERN_MAX,
  REF_SCOPE_META,
  REF_SCOPES,
  RESERVED_CODE,
  SEARCH_THRESHOLD,
  sanitize,
  TICKET_MULTIPLE_TYPES,
  toField,
  toValues,
  valueLabel,
} from './fieldValues';
import { useFieldSources } from './useFieldSources';
import { useFieldUsage } from './useFieldUsage';

export { useFieldSources } from './useFieldSources';

/** 拖动排序时的落点指示线：落在目标行的上沿或下沿 */
const useStyles = createStyles(({ token, css }) => ({
  dropBefore: css`
    & > td {
      box-shadow: inset 0 2px 0 ${token.colorPrimary};
    }
  `,
  dropAfter: css`
    & > td {
      box-shadow: inset 0 -2px 0 ${token.colorPrimary};
    }
  `,
}));

export const FieldsEditor: React.FC<{
  value?: TicketFormField[];
  onChange?: (value: TicketFormField[]) => void;
  /** 所编辑的模板 ID（新建时没有）：用于识别流程里按模板配置的字段权限 */
  templateId?: string;
}> = ({ value, onChange, templateId }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useStyles();
  const typeText = useEnumText(FIELD_TYPE_META);
  const form = Form.useFormInstance();
  const columns = Form.useWatch('formColumns', form) as FormColumns | undefined;
  const workflowKey = Form.useWatch('workflowKey', form) as string | undefined;
  const usage = useFieldUsage(workflowKey, templateId);
  const rules = useFormRules();
  const {
    sources: refSources,
    models: refModels,
    roles: refRoles,
  } = useFieldSources();
  const refSourceOptions = useOptions(REF_SOURCE_META, refSources);
  const refScopeOptions = useOptions(REF_SCOPE_META, REF_SCOPES);
  const refModelOptions = useMemo(
    () =>
      refModels.map((m) => ({
        value: m.value,
        label: `${m.label}（${m.value}）`,
      })),
    [refModels],
  );
  const refRoleOptions = useMemo(
    () =>
      refRoles.map((r) => ({
        value: r.value,
        label: r.description ? `${r.label}（${r.description}）` : r.label,
      })),
    [refRoles],
  );
  /**
   * 字段弹窗：index = 正在编辑的字段下标（新增时没有）；at = 新字段插入的位置。
   * undefined = 弹窗关闭
   */
  const [editing, setEditing] = useState<{ index?: number; at: number }>();
  const [previewing, setPreviewing] = useState(false);
  /** 正在拖动的行与拖到的行（字段下标） */
  const [dragging, setDragging] = useState<number>();
  const [over, setOver] = useState<number>();
  const [keyword, setKeyword] = useState('');
  /** 正在改名的分组：from 原名，to 输入中的新名 */
  const [renaming, setRenaming] = useState<{ from: string; to: string }>();
  const fields = useMemo(() => value ?? [], [value]);

  const search = keyword.trim().toLowerCase();
  const shown = search
    ? fields.filter(
        (f) =>
          f.name.toLowerCase().includes(search) ||
          f.code.toLowerCase().includes(search),
      )
    : fields;
  // 搜索时表格只是全部字段的一部分：不排序，免得落点与看到的不一致
  const sortable = !search;

  const commit = (next: TicketFormField[]) => {
    const result = sanitize(next);
    onChange?.(result.fields);
    if (result.dropped > 0) {
      message.info(
        t('pages.ticket.field.condition.dropped', { n: result.dropped }),
      );
    }
  };

  /** 附件字段是否已到个数上限（except：正在编辑的那个不算） */
  const fileFieldsFull = (except?: number) =>
    fields.filter((f, i) => f.type === 'file' && i !== except).length >=
    FILE_FIELD_MAX;

  const moveTo = (from: number, to: number) => {
    if (from === to || to < 0 || to >= fields.length) return;
    const next = [...fields];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    commit(next);
  };

  const endDrag = () => {
    setDragging(undefined);
    setOver(undefined);
  };

  const duplicate = (index: number) => {
    const source = fields[index];
    if (source.type === 'file' && fileFieldsFull()) {
      message.warning(
        t('pages.ticket.field.file.tooMany', { max: FILE_FIELD_MAX }),
      );
      return;
    }
    const taken = new Set(fields.map((f) => f.code));
    // 字段码加后缀并保证唯一、不超长
    let code = '';
    for (let n = 1; !code || taken.has(code); n += 1) {
      const suffix = n === 1 ? '_copy' : `_copy${n}`;
      code = `${source.code.slice(0, CODE_MAX - suffix.length)}${suffix}`;
    }
    const copy: TicketFormField = {
      ...source,
      code,
      name: t('pages.ticket.field.copy.name', {
        name: source.name.slice(0, NAME_MAX - 8),
      }),
    };
    commit([...fields.slice(0, index + 1), copy, ...fields.slice(index + 1)]);
  };

  /** 新字段的缺省字段码：field_N，取第一个没被占用的 */
  const nextCode = () => {
    const taken = new Set(fields.map((f) => f.code));
    let n = fields.length + 1;
    while (taken.has(`field_${n}`)) n += 1;
    return `field_${n}`;
  };

  /** 引用提醒的文字；没有被引用返回 undefined */
  const usageText = (code?: string) => {
    const nodes = code ? usage.get(code) : undefined;
    return nodes?.length
      ? t('pages.ticket.field.usage', {
          nodes: nodes.join(t('pages.ticket.separator')),
        })
      : undefined;
  };

  /** 以这个字段为显示条件的字段：删除它时这些条件会一并去掉，删除前说明 */
  const dependentsText = (code: string) => {
    const names = fields
      .filter((f) => f.showWhen?.field === code)
      .map((f) => f.name);
    return names.length
      ? t('pages.ticket.field.delete.dependents', {
          names: names.join(t('pages.ticket.separator')),
        })
      : undefined;
  };

  // 同名分组被别的字段隔开：表单里会出现多个同名标题
  const splitGroups: string[] = [];
  const seenGroups = new Set<string>();
  for (const segment of groupFields(fields)) {
    if (!segment.title) continue;
    if (seenGroups.has(segment.title)) {
      if (!splitGroups.includes(segment.title)) splitGroups.push(segment.title);
    }
    seenGroups.add(segment.title);
  }

  /** 把同组的字段挪到一起（跟在该组第一个字段后面，组内顺序不变） */
  const regroup = () => {
    const next: TicketFormField[] = [];
    const done = new Set<string>();
    for (const field of fields) {
      if (!field.group) next.push(field);
      else if (!done.has(field.group)) {
        done.add(field.group);
        next.push(...fields.filter((f) => f.group === field.group));
      }
    }
    commit(next);
  };

  const renameGroup = () => {
    if (!renaming) return;
    const to = renaming.to.trim() || undefined;
    commit(
      fields.map((f) => (f.group === renaming.from ? { ...f, group: to } : f)),
    );
    setRenaming(undefined);
  };

  // 可作为显示条件控制字段的是排在它前面的（新字段按插入位置算）
  const earlier = editing ? fields.slice(0, editing.index ?? editing.at) : [];
  const controls: FieldControl[] = earlier.flatMap((f) => {
    const values = controlValues(f);
    if (!values?.length) return [];
    return [
      {
        code: f.code,
        name: f.name,
        options: values.map((v) => ({ value: v, label: valueLabel(f, v, t) })),
      },
    ];
  });
  const groupNames = [
    ...new Set(fields.map((f) => f.group ?? '').filter(Boolean)),
  ];
  const editingField =
    editing?.index !== undefined ? fields[editing.index] : undefined;
  const editingUsage = usageText(editingField?.code);
  // 附件字段到上限后，类型下拉里不再提供「附件」
  const typesFull = fileFieldsFull(editing?.index);
  const types = useMemo(
    () =>
      typesFull
        ? FIELD_TYPE_ORDER.filter((x) => x !== 'file')
        : FIELD_TYPE_ORDER,
    [typesFull],
  );
  const colSpan = formColSpan(columns);
  const full = fields.length >= FIELD_MAX;

  return (
    <>
      {(fields.length > SEARCH_THRESHOLD || keyword) && (
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder={t('pages.ticket.field.search')}
          style={{ marginBottom: 8 }}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      )}
      <Table<TicketFormField>
        size="small"
        rowKey="code"
        pagination={false}
        dataSource={shown}
        locale={{
          emptyText: t(
            search
              ? 'pages.ticket.field.search.empty'
              : 'pages.ticket.field.empty',
          ),
        }}
        // 拖动把手排序，落点用指示线标出；键盘用户用上移 / 下移
        onRow={(record) => {
          const index = fields.indexOf(record);
          return {
            className:
              dragging !== undefined && over === index && dragging !== index
                ? dragging > index
                  ? styles.dropBefore
                  : styles.dropAfter
                : undefined,
            style: { opacity: dragging === index ? 0.4 : undefined },
            onDragOver: (e) => {
              if (dragging === undefined) return;
              e.preventDefault();
              setOver(index);
            },
            onDrop: (e) => {
              e.preventDefault();
              if (dragging !== undefined) moveTo(dragging, index);
              endDrag();
            },
          };
        }}
        columns={[
          {
            key: 'drag',
            width: 28,
            render: (_, record) =>
              sortable && (
                <span
                  draggable
                  style={{ cursor: 'grab' }}
                  title={t('pages.ticket.field.drag')}
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move';
                    // 部分浏览器要求带数据才开始拖动
                    e.dataTransfer.setData('text/plain', record.code);
                    // 拖的是把手，跟手显示的是整行
                    const row = e.currentTarget.closest('tr');
                    if (row) e.dataTransfer.setDragImage(row, 0, 0);
                    setDragging(fields.indexOf(record));
                  }}
                  onDragEnd={endDrag}
                >
                  <HolderOutlined aria-hidden="true" />
                </span>
              ),
          },
          {
            title: t('component.schemaForm.field.name'),
            dataIndex: 'name',
            ellipsis: true,
            render: (_, record) => {
              const when = record.showWhen;
              const control = when
                ? fields.find((f) => f.code === when.field)
                : undefined;
              const hasDefault =
                record.defaultValue !== undefined &&
                record.defaultValue !== null;
              return (
                <>
                  {record.name}
                  {record.required && (
                    <Typography.Text type="danger"> *</Typography.Text>
                  )}
                  {record.group && (
                    <>
                      <Typography.Text type="secondary"> · </Typography.Text>
                      <Typography.Link
                        title={t('pages.ticket.field.group.rename')}
                        onClick={() =>
                          setRenaming({
                            from: record.group ?? '',
                            to: record.group ?? '',
                          })
                        }
                      >
                        {record.group}
                      </Typography.Link>
                    </>
                  )}
                  {when && (
                    <Tooltip
                      title={t('pages.ticket.field.tag.condition.tip', {
                        field: control?.name ?? when.field,
                        values: when.values
                          .map((v) => valueLabel(control, v, t))
                          .join(t('pages.ticket.separator')),
                      })}
                    >
                      <Tag style={{ marginInlineStart: 8 }}>
                        {t('pages.ticket.field.tag.condition')}
                      </Tag>
                    </Tooltip>
                  )}
                  {hasDefault && (
                    <Tooltip
                      title={t('pages.ticket.field.tag.default.tip', {
                        value: valueLabel(record, record.defaultValue, t),
                      })}
                    >
                      <Tag style={{ marginInlineStart: when ? 0 : 8 }}>
                        {t('pages.ticket.field.tag.default')}
                      </Tag>
                    </Tooltip>
                  )}
                </>
              );
            },
          },
          {
            title: t('component.schemaForm.field.code'),
            dataIndex: 'code',
            ellipsis: true,
            render: (_, record) => (
              <Typography.Text code>{record.code}</Typography.Text>
            ),
          },
          {
            title: t('component.schemaForm.field.type'),
            dataIndex: 'type',
            width: 120,
            render: (_, record) => (
              <Tag>
                {typeText(record.type)}
                {record.multiple &&
                  t(
                    record.type === 'file'
                      ? 'pages.ticket.field.multiple.suffix.file'
                      : 'pages.ticket.field.multiple.suffix',
                  )}
              </Tag>
            ),
          },
          {
            title: t('common.column.action'),
            width: 236,
            render: (_, record) => {
              const index = fields.indexOf(record);
              return (
                <Space size={8}>
                  <Button
                    type="text"
                    size="small"
                    icon={<ArrowUpOutlined />}
                    aria-label={t('pages.ticket.field.moveUp')}
                    disabled={!sortable || index === 0}
                    onClick={() => moveTo(index, index - 1)}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<ArrowDownOutlined />}
                    aria-label={t('pages.ticket.field.moveDown')}
                    disabled={!sortable || index === fields.length - 1}
                    onClick={() => moveTo(index, index + 1)}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<PlusOutlined />}
                    title={t('pages.ticket.field.insertBelow')}
                    aria-label={t('pages.ticket.field.insertBelow')}
                    disabled={full}
                    onClick={() => setEditing({ at: index + 1 })}
                  />
                  <a onClick={() => setEditing({ index, at: index })}>
                    {t('common.action.edit')}
                  </a>
                  {!full && (
                    <a onClick={() => duplicate(index)}>
                      {t('common.action.copy')}
                    </a>
                  )}
                  <DeleteConfirmLink
                    title={t('pages.ticket.field.delete.title')}
                    description={[
                      t('pages.ticket.field.delete.description', {
                        name: record.name,
                      }),
                      dependentsText(record.code),
                      usageText(record.code),
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onConfirm={() =>
                      commit(fields.filter((_f, i) => i !== index))
                    }
                  />
                </Space>
              );
            },
          },
        ]}
      />
      {splitGroups.length > 0 && (
        <Alert
          type="warning"
          showIcon
          style={{ marginTop: 12 }}
          title={t('pages.ticket.field.group.split', {
            names: splitGroups.join(t('pages.ticket.separator')),
          })}
          action={
            <Button size="small" onClick={regroup}>
              {t('pages.ticket.field.group.merge')}
            </Button>
          }
        />
      )}
      <Flex gap={8} style={{ marginTop: 12 }}>
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          style={{ flex: 1 }}
          disabled={full}
          onClick={() => setEditing({ at: fields.length })}
        >
          {t('pages.ticket.field.add')}
        </Button>
        <Button
          icon={<EyeOutlined />}
          disabled={fields.length === 0}
          onClick={() => setPreviewing(true)}
        >
          {t('pages.ticket.field.preview')}
        </Button>
      </Flex>

      {editing && (
        <ModalForm<FieldValues>
          title={t(
            editingField ? 'pages.ticket.field.edit' : 'pages.ticket.field.add',
          )}
          width={640}
          grid
          rowProps={{ gutter: 16 }}
          open
          onOpenChange={(open) => {
            if (!open) setEditing(undefined);
          }}
          modalProps={{ destroyOnHidden: true }}
          initialValues={
            editingField
              ? toValues(editingField)
              : { type: 'string', code: nextCode() }
          }
          submitter={{
            searchConfig: {
              submitText: t('common.action.confirm'),
              resetText: t('common.action.cancel'),
            },
          }}
          onFinish={async (values) => {
            const field = toField(values);
            if (!editingField) {
              commit([
                ...fields.slice(0, editing.at),
                field,
                ...fields.slice(editing.at),
              ]);
              return true;
            }
            // 改了字段码：受它控制的字段的显示条件跟着改
            const renamed = editingField.code !== field.code;
            commit(
              fields.map((f, i) => {
                if (i === editing.index) return field;
                return renamed && f.showWhen?.field === editingField.code
                  ? { ...f, showWhen: { ...f.showWhen, field: field.code } }
                  : f;
              }),
            );
            return true;
          }}
        >
          {editingUsage && (
            <Alert
              type="warning"
              showIcon
              style={{ width: '100%', marginBottom: 16 }}
              title={editingUsage}
            />
          )}
          <FieldFormItems
            types={types}
            code={{
              pattern: CODE_PATTERN,
              patternMessage: t('pages.ticket.field.code.pattern'),
              tooltip: t('pages.ticket.field.code.tooltip'),
              validate: (code) => {
                if (code === RESERVED_CODE) {
                  return t('pages.ticket.field.code.reserved');
                }
                return fields.some(
                  (f, i) => i !== editing.index && f.code === code,
                )
                  ? t('pages.ticket.field.code.duplicate')
                  : undefined;
              },
            }}
            nameMax={NAME_MAX}
            descriptionMax={DESCRIPTION_MAX}
            enumMode="pairs"
            enumMax={ENUM_MAX}
            patternMax={PATTERN_MAX}
            advanced
            groupNames={groupNames}
            controls={controls}
            typeMeta={FIELD_TYPE_META_ALL}
            multipleTypes={TICKET_MULTIPLE_TYPES}
            refItems={
              <>
                <ProFormSelect
                  name="source"
                  colProps={HALF}
                  label={t('pages.ticket.field.source')}
                  tooltip={t('pages.ticket.field.source.tooltip')}
                  options={refSourceOptions}
                  allowClear={false}
                  rules={[rules.select(t('pages.ticket.field.source'))]}
                />
                <ProFormDependency name={['source', 'refScope']}>
                  {({
                    source,
                    refScope,
                  }: {
                    source?: TicketRefSource;
                    refScope?: TicketRefScope;
                  }) => {
                    // 角色：可以圈定能选哪些角色（配了自动绑定角色的模板启用时必须圈定）
                    if (source === 'role') {
                      return (
                        <ProFormSelect
                          name="refItems"
                          colProps={FULL}
                          label={t('pages.ticket.field.refItems')}
                          tooltip={t('pages.ticket.field.refItems.tooltip')}
                          mode="multiple"
                          options={refRoleOptions}
                          fieldProps={{
                            maxCount: REF_LIMIT_MAX,
                            optionFilterProp: 'label',
                          }}
                        />
                      );
                    }
                    if (!source || !REF_SCOPED_SOURCES.includes(source)) {
                      return null;
                    }
                    // 可选全部资源时必须限定资源类型（不把全部资源的名称都给提单人看）
                    const scope = refScope ?? REF_SCOPE_DEFAULT[source];
                    const modelsRequired = source === 'ci' && scope === 'all';
                    return (
                      <>
                        <ProFormSelect
                          name="refScope"
                          colProps={HALF}
                          label={t('pages.ticket.field.refScope')}
                          tooltip={t('pages.ticket.field.refScope.tooltip')}
                          options={refScopeOptions}
                          allowClear={false}
                          placeholder={t(
                            REF_SCOPE_META[REF_SCOPE_DEFAULT[source]].textId,
                          )}
                        />
                        {source === 'ci' && (
                          <ProFormSelect
                            name="refModels"
                            colProps={FULL}
                            label={t('pages.ticket.field.refModels')}
                            tooltip={t('pages.ticket.field.refModels.tooltip')}
                            mode="multiple"
                            options={refModelOptions}
                            fieldProps={{
                              maxCount: REF_MODELS_MAX,
                              optionFilterProp: 'label',
                            }}
                            rules={
                              modelsRequired
                                ? [
                                    rules.select(
                                      t('pages.ticket.field.refModels'),
                                    ),
                                  ]
                                : []
                            }
                          />
                        )}
                      </>
                    );
                  }}
                </ProFormDependency>
              </>
            }
          />
        </ModalForm>
      )}

      {/* 分组改名：该分组下的全部字段一起改；留空 = 取消分组 */}
      <Modal
        title={t('pages.ticket.field.group.rename')}
        open={!!renaming}
        onOk={renameGroup}
        onCancel={() => setRenaming(undefined)}
        destroyOnHidden
      >
        <Typography.Paragraph type="secondary">
          {t('pages.ticket.field.group.rename.tip')}
        </Typography.Paragraph>
        <Input
          placeholder={inputPlaceholder()}
          autoFocus
          allowClear
          maxLength={GROUP_MAX}
          value={renaming?.to}
          onChange={(e) =>
            setRenaming((r) => (r ? { ...r, to: e.target.value } : r))
          }
          onPressEnter={(e) => {
            // 弹窗在模板表单里：回车只确认改名，不提交外层表单
            e.preventDefault();
            renameGroup();
          }}
        />
      </Modal>

      {/* 预览：提单人看到的表单（只看样子，不提交） */}
      <Modal
        title={t('pages.ticket.field.preview')}
        width={columns === 2 ? 760 : 560}
        open={previewing}
        onCancel={() => setPreviewing(false)}
        footer={null}
        destroyOnHidden
      >
        <ProForm
          grid
          rowProps={{ gutter: 16 }}
          colProps={{ span: colSpan }}
          submitter={false}
          initialValues={{ data: schemaInitialValues(fields) }}
        >
          <SchemaFormItems
            fields={fields}
            namePath={DATA_PATH}
            renderers={PREVIEW_FIELD_RENDERERS}
            customColSpan={colSpan}
            renderGroup={renderFormGroup}
          />
        </ProForm>
      </Modal>
    </>
  );
};

export default FieldsEditor;
