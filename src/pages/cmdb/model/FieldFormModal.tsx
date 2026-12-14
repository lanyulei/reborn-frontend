/**
 * 字段新建 / 编辑抽屉（供模型详情页复用）：通用的配置项来自公共字段库，这里只补 CMDB 专有的
 * 分组、排序、归属与列表展示 / 索引 / 敏感开关、「允许多选」与缺省值，并负责保存。
 * 编码与数据类型创建后不可改（历史数据可解释）。
 * 多选枚举（multi_enum）在表单里是「下拉选项」加「允许多选」开关：保存时换算成类型值，编辑时换算回来。
 * 分组（详情布局分区）不入字段接口，保存后经 onSuccess 交由页面落位布局。
 */
import {
  DrawerForm,
  ProFormDateTimePicker,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { App, Form } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useEffect, useRef } from 'react';
import { FieldFormItems, type FieldType } from '@/components/SchemaForm';
import { HALF } from '@/constants/layout';
import {
  CMDB_FIELD_FORM_TYPES,
  CMDB_FIELD_OWNER_META,
  CMDB_FIELD_OWNER_ORDER,
} from '@/features/cmdb/meta';
import { createField, listAllModels, updateField } from '@/services/cmdb/model';
import type {
  CmdbField,
  CmdbFieldOwner,
  CmdbFieldType,
} from '@/services/cmdb/typings';
import { useOptions, useSubmitter, useT } from '@/utils/i18n';

/** 与后端校验一致 */
const CODE_PATTERN = /^[a-z][a-z0-9_]{0,63}$/;
const DESCRIPTION_MAX = 256;
const ENUM_MAX = 100;

interface FieldFormValues {
  code: string;
  name: string;
  /** 表单里的类型是公共字段库的类型；多选枚举 = 'enum' + multiple */
  type: FieldType;
  multiple?: boolean;
  required?: boolean;
  enumPairs?: { value: string; label?: string }[];
  refModel?: string;
  pattern?: string;
  min?: number;
  max?: number;
  minLen?: number;
  maxLen?: number;
  /** 缺省值的表单值：是 / 否类型为 'true' / 'false'，多选为列表，其余随类型 */
  defaultValue?: unknown;
  owner?: CmdbFieldOwner;
  listVisible?: boolean;
  indexed?: boolean;
  sensitive?: boolean;
  sort?: number;
  description?: string;
  /** 所属分组（详情布局分区下标，-1 = 其他/未入组） */
  group?: number;
}

/** 表单里的类型 + 多选开关 → 字段类型 */
const toFieldType = (type: FieldType, multiple?: boolean): CmdbFieldType =>
  type === 'enum' && multiple ? 'multi_enum' : (type as CmdbFieldType);

/** 字段类型 → 表单里的类型与多选开关 */
const fromFieldType = (
  type: CmdbFieldType,
): { type: FieldType; multiple: boolean } =>
  type === 'multi_enum'
    ? { type: 'enum', multiple: true }
    : { type, multiple: false };

/**
 * 缺省值的表单值 → 接口值：按最终类型换算；类型切换后残留的、形状不对的值当作没填
 * （json / 引用资源不支持缺省值）。
 */
const toDefault = (type: CmdbFieldType, raw: unknown): unknown => {
  if (raw === undefined || raw === null || raw === '') return undefined;
  switch (type) {
    case 'string':
    case 'ip':
    case 'enum':
      return typeof raw === 'string' ? raw : undefined;
    case 'int':
    case 'float':
      return typeof raw === 'number' ? raw : undefined;
    case 'bool':
      return raw === 'true' ? true : raw === 'false' ? false : undefined;
    case 'multi_enum':
      return Array.isArray(raw) && raw.length > 0 ? raw.map(String) : undefined;
    case 'datetime':
      return typeof raw === 'string' && dayjs(raw).isValid()
        ? dayjs(raw).toISOString()
        : undefined;
    default:
      return undefined;
  }
};

/** 接口值 → 缺省值的表单值 */
const fromDefault = (field: CmdbField): unknown => {
  const raw = field.rule?.default;
  if (raw === undefined || raw === null) return undefined;
  if (field.type === 'bool') return raw ? 'true' : 'false';
  return raw;
};

const toParams = (values: FieldFormValues) => {
  const type = toFieldType(values.type, values.multiple);
  const isEnum = type === 'enum' || type === 'multi_enum';
  return {
    code: values.code,
    name: values.name,
    type,
    required: values.required ?? false,
    enumValues: isEnum
      ? (values.enumPairs ?? []).map((p) => p.value.trim())
      : undefined,
    enumLabels: isEnum
      ? Object.fromEntries(
          (values.enumPairs ?? []).flatMap((p) => {
            const label = p.label?.trim();
            return label ? [[p.value.trim(), label] as const] : [];
          }),
        )
      : undefined,
    refModel: type === 'ref' ? values.refModel : undefined,
    rule: {
      pattern: values.pattern || undefined,
      min: values.min,
      max: values.max,
      minLen: values.minLen,
      maxLen: values.maxLen,
      default: toDefault(type, values.defaultValue),
    },
    owner: values.owner,
    listVisible: values.listVisible ?? false,
    indexed: values.indexed ?? false,
    sensitive: values.sensitive ?? false,
    sort: values.sort ?? 0,
    description: values.description ?? '',
  };
};

/**
 * 缺省值输入：随类型（与多选开关、可选项、取值范围）变化；类型或多选开关变了就清掉旧值，
 * 免得整数框里留着上一种类型的文本。json / 引用资源没有缺省值。
 */
const DefaultValueItem: React.FC = () => {
  const t = useT();
  const form = Form.useFormInstance();
  const type = Form.useWatch('type', form) as FieldType | undefined;
  const multiple = Form.useWatch('multiple', form) as boolean | undefined;
  const shape = type ? `${type}:${multiple ? 'multi' : 'single'}` : undefined;
  // 表单刚挂载时 useWatch 还没有值：第一次拿到类型不算切换（编辑时不能把已有的缺省值清掉）
  const prevShape = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!shape) return;
    if (prevShape.current !== undefined && prevShape.current !== shape) {
      form.setFieldValue('defaultValue', undefined);
    }
    prevShape.current = shape;
  }, [shape, form]);

  return (
    <ProFormDependency name={['type', 'multiple', 'enumPairs', 'min', 'max']}>
      {({
        type: current,
        multiple: multi,
        enumPairs,
        min,
        max,
      }: {
        type?: FieldType;
        multiple?: boolean;
        enumPairs?: { value?: string; label?: string }[];
        min?: number;
        max?: number;
      }) => {
        if (!current || current === 'json' || current === 'ref') return null;
        const common = {
          name: 'defaultValue',
          colProps: HALF,
          label: t('pages.cmdb.field.form.defaultValue'),
          tooltip: t('pages.cmdb.field.form.defaultValue.tooltip'),
        };
        if (current === 'enum') {
          const options = (enumPairs ?? [])
            .filter((p) => p?.value?.trim())
            .map((p) => ({
              value: (p.value ?? '').trim(),
              label: p.label?.trim() || (p.value ?? '').trim(),
            }));
          const known = new Set(options.map((o) => o.value));
          return (
            <ProFormSelect
              {...common}
              mode={multi ? 'multiple' : undefined}
              options={options}
              rules={[
                {
                  // 可选项改了之后，旧的缺省值可能已不在里面
                  validator: (_: unknown, value?: string | string[]) =>
                    (Array.isArray(value) ? value : value ? [value] : []).every(
                      (v) => known.has(v),
                    )
                      ? Promise.resolve()
                      : Promise.reject(
                          new Error(
                            t(
                              'pages.cmdb.field.form.defaultValue.notInOptions',
                            ),
                          ),
                        ),
                },
              ]}
            />
          );
        }
        if (current === 'int' || current === 'float') {
          return (
            <ProFormDigit
              {...common}
              min={min ?? Number.MIN_SAFE_INTEGER}
              max={max}
              fieldProps={{ precision: current === 'int' ? 0 : undefined }}
            />
          );
        }
        if (current === 'bool') {
          return (
            <ProFormSelect
              {...common}
              options={(['true', 'false'] as const).map((value) => ({
                value,
                label: t(`component.schemaForm.field.bool.${value}`),
              }))}
            />
          );
        }
        if (current === 'datetime') {
          return <ProFormDateTimePicker {...common} />;
        }
        return <ProFormText {...common} />;
      }}
    </ProFormDependency>
  );
};

export const FieldFormModal: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  modelCode: string;
  /** 编辑目标；缺省新建 */
  field?: CmdbField;
  /** 可选分组（详情布局 attrs 分区）；空数组时不展示分组选择 */
  groupOptions?: { label: string; value: number }[];
  /** 初始分组（分区下标，-1 = 其他）：新建为预设分组，编辑为字段当前所在分组 */
  initialGroup?: number;
  onSuccess: (code: string, group: number) => void;
}> = ({
  open,
  onOpenChange,
  modelCode,
  field,
  groupOptions = [],
  initialGroup,
  onSuccess,
}) => {
  const t = useT();
  const { message } = App.useApp();
  const submitter = useSubmitter();
  const ownerOptions = useOptions(
    CMDB_FIELD_OWNER_META,
    CMDB_FIELD_OWNER_ORDER,
  );
  const editing = !!field;

  /** CMDB 专有的配置项：字段分组、排序、归属；下拉选项的「允许多选」（与类型一样创建后不可改） */
  const afterType = (
    <>
      {groupOptions.length > 0 && (
        <ProFormSelect
          name="group"
          colProps={HALF}
          label={t('pages.cmdb.field.form.group')}
          options={[
            ...groupOptions,
            {
              label: t('pages.cmdb.modelDetail.fields.otherGroup'),
              value: -1,
            },
          ]}
          allowClear={false}
        />
      )}
      <ProFormDigit
        name="sort"
        colProps={HALF}
        label={t('pages.cmdb.field.column.sort')}
      />
      <ProFormSelect
        name="owner"
        colProps={HALF}
        label={t('pages.cmdb.field.column.owner')}
        options={ownerOptions}
        allowClear={false}
      />
      <ProFormDependency name={['type']}>
        {({ type }: { type?: FieldType }) =>
          type === 'enum' ? (
            <ProFormSwitch
              name="multiple"
              colProps={HALF}
              label={t('pages.cmdb.field.form.multiple')}
              tooltip={t('pages.cmdb.field.form.multiple.tooltip')}
              disabled={editing}
            />
          ) : null
        }
      </ProFormDependency>
    </>
  );
  /** 缺省值，以及 CMDB 专有的开关：列表展示、索引、敏感 */
  const switches = (
    <>
      <DefaultValueItem />
      <ProFormSwitch
        name="listVisible"
        colProps={HALF}
        label={t('pages.cmdb.field.column.listVisible')}
      />
      <ProFormSwitch
        name="indexed"
        colProps={HALF}
        label={t('pages.cmdb.field.column.indexed')}
        tooltip={t('pages.cmdb.field.form.indexed.tooltip')}
      />
      <ProFormSwitch
        name="sensitive"
        colProps={HALF}
        label={t('pages.cmdb.field.column.sensitive')}
        tooltip={t('pages.cmdb.field.form.sensitive.tooltip')}
      />
    </>
  );

  return (
    <DrawerForm<FieldFormValues>
      key={
        field
          ? `edit-field-${field.id}`
          : `create-field-${modelCode}-g${initialGroup ?? -1}`
      }
      title={
        field
          ? t('pages.cmdb.field.edit.title', { name: field.name })
          : t('pages.cmdb.field.create.title')
      }
      grid
      rowProps={{ gutter: 16 }}
      open={open}
      onOpenChange={onOpenChange}
      drawerProps={{ destroyOnHidden: true }}
      width={560}
      initialValues={
        field
          ? {
              code: field.code,
              name: field.name,
              ...fromFieldType(field.type),
              required: field.required,
              enumPairs: (field.enumValues ?? []).map((v) => ({
                value: v,
                label: field.enumLabels?.[v],
              })),
              refModel: field.refModel,
              pattern: field.rule?.pattern,
              min: field.rule?.min,
              max: field.rule?.max,
              minLen: field.rule?.minLen,
              maxLen: field.rule?.maxLen,
              defaultValue: fromDefault(field),
              owner: field.owner,
              listVisible: field.listVisible,
              indexed: field.indexed,
              sensitive: field.sensitive,
              sort: field.sort,
              description: field.description,
              group: initialGroup ?? -1,
            }
          : {
              type: 'string',
              owner: 'manual',
              sort: 0,
              listVisible: true,
              group: initialGroup ?? -1,
            }
      }
      submitter={editing ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const group = values.group ?? -1;
        if (field) {
          // 类型与多选开关以字段现状为准（创建后不可改）
          const {
            code: _code,
            type: _type,
            refModel: _ref,
            ...rest
          } = toParams({ ...values, ...fromFieldType(field.type) });
          await updateField(modelCode, field.id, rest);
          message.success(t('common.msg.saved'));
          void onSuccess(field.code, group);
          return true;
        }
        await createField(modelCode, toParams(values));
        message.success(t('common.msg.created'));
        void onSuccess(values.code, group);
        return true;
      }}
    >
      <FieldFormItems
        types={CMDB_FIELD_FORM_TYPES}
        // 编码与数据类型创建后不可改（历史数据可解释）
        lockIdentity={editing}
        code={{
          pattern: CODE_PATTERN,
          patternMessage: t('pages.cmdb.field.form.code.pattern'),
        }}
        descriptionMax={DESCRIPTION_MAX}
        enumMode="pairs"
        enumMax={ENUM_MAX}
        minLen
        requiredPlacement="switches"
        afterType={afterType}
        switches={switches}
        refOptions={async () => {
          const result = await listAllModels();
          return result.items.map((m) => ({
            label: `${m.name} (${m.code})`,
            value: m.code,
          }));
        }}
      />
    </DrawerForm>
  );
};
