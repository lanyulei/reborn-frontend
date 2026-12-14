/**
 * 报表筛选条（成本概览用）：账号 / 产品 / 地域 / 项目 / 部门 / 只看未分摊。各项之间是「且」，同一项内是「或」。
 * 只能看部门范围的人（restricted）没有账号筛选与未分摊筛选；「只看未分摊」与部门筛选互斥。
 */
import { Checkbox, Select } from 'antd';
import type React from 'react';
import type { CostFilter, CostFilterOptions } from '@/services/cost/typings';
import { useT } from '@/utils/i18n';

export type CostFilterValue = Pick<
  CostFilter,
  | 'accountIds'
  | 'serviceCodes'
  | 'regions'
  | 'projects'
  | 'deptIds'
  | 'unallocated'
>;

/** 每项至多选这么多个（后端上限） */
const MAX_PICK = 50;

type ListKey = Exclude<keyof CostFilterValue, 'unallocated'>;

export const FilterBar: React.FC<{
  value: CostFilterValue;
  onChange: (value: CostFilterValue) => void;
  options: CostFilterOptions;
  restricted: boolean;
}> = ({ value, onChange, options, restricted }) => {
  const t = useT();
  const unspecified = t('pages.cost.key.unspecified');
  const named = (items?: { key: string; name?: string }[]) =>
    (items ?? []).map((item) => ({
      value: item.key,
      label: item.name || item.key,
    }));
  const plain = (items?: string[]) =>
    (items ?? []).map((item) => ({ value: item, label: item || unspecified }));

  const picker = (
    key: ListKey,
    placeholder: string,
    items: { value: string; label: string }[],
    disabled?: boolean,
  ) => (
    <Select
      mode="multiple"
      allowClear
      showSearch={{ optionFilterProp: 'label' }}
      maxCount={MAX_PICK}
      maxTagCount="responsive"
      style={{ width: 180 }}
      placeholder={placeholder}
      options={items}
      disabled={disabled}
      value={value[key] ?? []}
      onChange={(next: string[]) =>
        onChange({ ...value, [key]: next.length ? next : undefined })
      }
    />
  );

  return (
    <>
      {!restricted &&
        picker(
          'accountIds',
          t('pages.cost.dim.account'),
          named(options.accounts),
        )}
      {picker(
        'serviceCodes',
        t('pages.cost.dim.service'),
        named(options.services),
      )}
      {picker('regions', t('pages.cost.dim.region'), plain(options.regions))}
      {picker('projects', t('pages.cost.dim.project'), plain(options.projects))}
      {picker(
        'deptIds',
        t('pages.cost.dim.dept'),
        named(options.depts),
        value.unallocated,
      )}
      {!restricted && (
        <Checkbox
          checked={value.unallocated ?? false}
          onChange={(e) =>
            onChange({
              ...value,
              unallocated: e.target.checked || undefined,
              // 与部门筛选互斥
              ...(e.target.checked ? { deptIds: undefined } : {}),
            })
          }
        >
          {t('pages.cost.filter.unallocated')}
        </Checkbox>
      )}
    </>
  );
};

export default FilterBar;
