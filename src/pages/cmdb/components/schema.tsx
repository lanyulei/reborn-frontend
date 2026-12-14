/**
 * CMDB 资源属性的渲染：字段定义 → 表格列（useAttrColumns）与表单项（AttrFormItems）。
 * 通用的字段渲染与取值转换在 @/components/SchemaForm（与工单表单等共用）；
 * 此处只保留 CMDB 专有的部分：「引用」字段搜索对端资源、同步来源维护的字段只读，
 * 以及 CMDB 字段到公共字段定义的换算（多选枚举 = 下拉选项 + 多选；缺省值取自规则）。
 */
import type { ProColumns } from '@ant-design/pro-components';
import { ProFormSelect } from '@ant-design/pro-components';
import type React from 'react';
import { useCallback, useMemo } from 'react';
import {
  formToValues,
  renderSchemaValue,
  type SchemaFieldRenderer,
  SchemaFormItems,
  schemaDefaults,
  useSchemaColumns,
  valuesToForm,
} from '@/components/SchemaForm';
import { listCIs } from '@/services/cmdb/ci';
import type { CmdbCI, CmdbField } from '@/services/cmdb/typings';
import { type Translate, useT } from '@/utils/i18n';

/** 属性取值在资源记录 / 表单值里的键 */
const ATTRS = 'attrs';
const ATTRS_PATH = [ATTRS] as const;

const ciAttrs = (ci: CmdbCI) => ci.attrs;

/** CMDB 字段换算成公共字段定义后的形状：类型是公共字段库的类型，多选枚举带 multiple */
export type CmdbSchemaField = Omit<CmdbField, 'type'> & {
  type: string;
  multiple?: boolean;
  defaultValue?: unknown;
};

/**
 * CMDB 字段 → 公共字段定义：多选枚举（multi_enum）就是「下拉选项 + 允许多选」，取值为枚举值列表；
 * 规则里的缺省值作为新建表单的初始值。
 */
export const toSchemaField = (f: CmdbField): CmdbSchemaField => ({
  ...f,
  type: f.type === 'multi_enum' ? 'enum' : f.type,
  multiple: f.type === 'multi_enum' || undefined,
  defaultValue: f.rule?.default,
});

const toSchemaFields = (fields: CmdbField[] | undefined): CmdbSchemaField[] =>
  (fields ?? []).map(toSchemaField);

/** 单元格展示：按类型格式化属性值 */
export const renderAttrValue = (
  field: CmdbField,
  value: unknown,
  t: Translate,
): React.ReactNode => renderSchemaValue(toSchemaField(field), value, t);

/** 列表列：listVisible 且未废弃的字段，列 key 为 attrs.<code> */
export const useAttrColumns = <T extends CmdbCI>(
  fields: CmdbField[] | undefined,
): ProColumns<T>[] =>
  useSchemaColumns<T>(
    useMemo(() => toSchemaFields(fields), [fields]),
    ATTRS,
    ciAttrs,
  );

/** 资源属性 → 表单值（json 字段序列化为文本） */
export const attrsToForm = (
  fields: CmdbField[],
  attrs: Record<string, unknown> | undefined,
): Record<string, unknown> => valuesToForm(toSchemaFields(fields), attrs);

/**
 * 表单值 → 属性：空值转 null（后端按键合并，null 清空）；json 文本解析；
 * datetime 转 RFC3339。
 */
export const formToAttrs = (
  fields: CmdbField[],
  values: Record<string, unknown> | undefined,
): Record<string, unknown> => formToValues(toSchemaFields(fields), values);

/** 新建资源表单的属性初始值：字段规则里的缺省值（已废弃的字段不算） */
export const attrDefaults = (fields: CmdbField[]): Record<string, unknown> =>
  schemaDefaults(toSchemaFields(fields.filter((f) => !f.deprecated)));

/** 表单项：name 统一为 ['attrs', code]，按字段类型选择控件 */
export const AttrFormItems: React.FC<{
  fields: CmdbField[];
  /** 编辑由采集源维护的资源时，同步只读字段禁用（人工资源没有同步来写，可人工维护） */
  syncManaged?: boolean;
  /** 「引用」字段不搜索对端资源（表单预览：不发任何请求） */
  offline?: boolean;
}> = ({ fields, syncManaged, offline }) => {
  const t = useT();
  const schemaFields = useMemo(() => toSchemaFields(fields), [fields]);
  const isDisabled = useCallback(
    (f: CmdbSchemaField) => syncManaged && f.owner === 'sync',
    [syncManaged],
  );
  // 「引用」字段：在对端资源类型内按名称搜索
  const renderRef = useCallback<SchemaFieldRenderer<CmdbSchemaField>>(
    (f, common) => (
      <ProFormSelect
        {...common}
        showSearch
        debounceTime={300}
        placeholder={t('pages.cmdb.ci.form.ref.placeholder')}
        fieldProps={{ filterOption: false }}
        request={async ({ keyWords }) => {
          if (offline) return [];
          const result = await listCIs({
            page: 1,
            pageSize: 20,
            modelCode: f.refModel,
            keyword: keyWords || undefined,
          });
          return result.items.map((ci) => ({
            label: ci.name,
            value: ci.id,
          }));
        }}
      />
    ),
    [t, offline],
  );
  return (
    <SchemaFormItems
      fields={schemaFields}
      namePath={ATTRS_PATH}
      isDisabled={isDisabled}
      renderers={{ ref: renderRef }}
    />
  );
};
