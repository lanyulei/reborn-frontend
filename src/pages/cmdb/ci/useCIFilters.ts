import type { ProColumns } from '@ant-design/pro-components';
import type React from 'react';
import { useMemo } from 'react';
import { CMDB_ANY_MODEL } from '@/features/cmdb/meta';
import type {
  CmdbCI,
  CmdbCIStatus,
  CmdbDirection,
  CmdbField,
  CmdbRelationType,
} from '@/services/cmdb/typings';

/**
 * 可做筛选的字段类型：标量按 attrs ->> code 文本等值比较；多选枚举选一个选项，匹配含该选项的资源
 * （后端按 jsonb 数组任一匹配）
 */
const FILTERABLE_TYPES = [
  'string',
  'ip',
  'enum',
  'multi_enum',
  'int',
  'float',
  'bool',
];

export function useCIFilters(
  fields: CmdbField[],
  relTypes: CmdbRelationType[],
  activeCode: string | undefined,
) {
  // 适用于当前类型的关系方向：值 = 类型:方向，标签 = 正向/反向名称
  const relationOptions = useMemo(
    () =>
      relTypes.flatMap((rt) => {
        const out: { label: string; value: string; target: string }[] = [];
        if (rt.srcModel === CMDB_ANY_MODEL || rt.srcModel === activeCode) {
          out.push({
            label: rt.forwardName,
            value: `${rt.code}:outgoing`,
            target: rt.dstModel,
          });
        }
        if (rt.dstModel === CMDB_ANY_MODEL || rt.dstModel === activeCode) {
          out.push({
            label: rt.backwardName,
            value: `${rt.code}:incoming`,
            target: rt.srcModel,
          });
        }
        return out;
      }),
    [relTypes, activeCode],
  );
  const relationValueEnum = useMemo(
    () =>
      Object.fromEntries(
        relationOptions.map((o) => [o.value, { text: o.label }]),
      ),
    [relationOptions],
  );
  const splitRelation = (value?: string) => {
    if (!value) return undefined;
    const [relType, relDirection] = value.split(':');
    return { relType, relDirection: relDirection as CmdbDirection };
  };

  // 搜索表单值 → 列表 / 导出共用的筛选条件（属性等值 attr_<code> → attrs.<code>；关联条件）
  const buildFilters = (params: Record<string, unknown>) => {
    const rel = splitRelation(params.relation as string | undefined);
    const mode = (params.relMode as string | undefined) ?? 'any';
    const attrs: Record<string, unknown> = {};
    for (const f of fields) {
      const value = params[`attr_${f.code}`];
      if (value !== undefined && value !== null && value !== '') {
        attrs[f.code] = value;
      }
    }
    return {
      keyword: (params.keyword as string) || undefined,
      status: (params.status as CmdbCIStatus) || undefined,
      env: (params.env as string) || undefined,
      tag: (params.tag as string) || undefined,
      owner: (params.owner as string) || undefined,
      attrs: Object.keys(attrs).length > 0 ? attrs : undefined,
      ...(rel
        ? {
            relType: rel.relType,
            relDirection: rel.relDirection,
            relNone: mode === 'none' || undefined,
            relTargetId:
              mode === 'target'
                ? (params.relTargetId as string | undefined) || undefined
                : undefined,
          }
        : {}),
    };
  };

  // 属性等值筛选列（按字段类型选择控件；提交时收集为 attrs）
  const attrFilterColumns = useMemo<ProColumns<CmdbCI>[]>(
    () =>
      fields
        .filter((f) => !f.deprecated && FILTERABLE_TYPES.includes(f.type))
        .map((f) => ({
          title: f.name,
          dataIndex: `attr_${f.code}`,
          hideInTable: true,
          ...(f.type === 'enum' || f.type === 'multi_enum'
            ? {
                valueType: 'select' as const,
                valueEnum: Object.fromEntries(
                  (f.enumValues ?? []).map((v) => [
                    v,
                    { text: f.enumLabels?.[v] ?? v },
                  ]),
                ),
              }
            : {}),
          ...(f.type === 'bool'
            ? {
                valueType: 'select' as const,
                valueEnum: {
                  true: { text: 'true' },
                  false: { text: 'false' },
                },
              }
            : {}),
        })),
    [fields],
  );

  return {
    relationOptions,
    relationValueEnum,
    splitRelation,
    buildFilters,
    attrFilterColumns,
  };
}
