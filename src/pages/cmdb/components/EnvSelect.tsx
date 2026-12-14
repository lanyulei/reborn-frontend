/**
 * 环境输入：候选项来自环境字典（模型管理「环境」页签）。
 * 非严格模式下允许自由输入（AutoComplete）；严格模式（core 配置 cmdb.env_strict）只能从启用项里选。
 * 字典接口不可用（无权限 / 旧角色）时退化为自由输入。
 */
import { ProForm } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { AutoComplete, Select } from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import { listEnvs, listTagSuggestions } from '@/services/cmdb/insight';
import type { CmdbEnv } from '@/services/cmdb/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 与 proto 一致：环境标识最长 32 字符 */
export const ENV_MAX_LEN = 32;

export interface EnvDictionary {
  /** 启用的环境（按顺序）；接口不可用时为空 */
  items: CmdbEnv[];
  /** 严格模式：只能从启用项里选 */
  strict: boolean;
  /** 字典接口可用 */
  available: boolean;
}

/** 环境字典（只取启用项；全局缓存，字典页保存后由调用方失效） */
export function useEnvDictionary(): EnvDictionary {
  const { data } = useQuery({
    queryKey: ['cmdb', 'envs', 'enabled'],
    queryFn: async () => {
      try {
        const r = await listEnvs({ enabledOnly: true });
        return { items: r.items ?? [], strict: !!r.strict, available: true };
      } catch {
        return { items: [] as CmdbEnv[], strict: false, available: false };
      }
    },
    ...PAGE_QUERY_OPTIONS,
  });
  return data ?? { items: [], strict: false, available: false };
}

export const envOptionLabel = (e: CmdbEnv) =>
  e.name && e.name !== e.code ? `${e.name} (${e.code})` : e.code;

/** 单个环境（资源 / 采集源表单） */
export const EnvFormItem: React.FC<{
  name?: string;
  label?: string;
  tooltip?: string;
  placeholder?: string;
  /** 透传 ProForm.Item 的栅格 */
  colProps?: { span?: number };
  allowClear?: boolean;
}> = ({ name = 'env', label, tooltip, placeholder, colProps, allowClear }) => {
  const t = useT();
  const rules = useFormRules();
  const dict = useEnvDictionary();
  const options = useMemo(
    () =>
      dict.items.map((e) => ({
        value: e.code,
        label: envOptionLabel(e),
      })),
    [dict.items],
  );
  const strict = dict.available && dict.strict;
  return (
    <ProForm.Item
      name={name}
      label={label ?? t('pages.cmdb.ci.column.env')}
      tooltip={
        tooltip ??
        (strict
          ? t('pages.cmdb.env.input.strict')
          : t('pages.cmdb.env.input.hint'))
      }
      colProps={colProps}
      rules={[rules.max(ENV_MAX_LEN)]}
    >
      {strict ? (
        <Select
          options={options}
          allowClear={allowClear ?? true}
          showSearch
          optionFilterProp="label"
          placeholder={placeholder ?? t('pages.cmdb.env.input.placeholder')}
        />
      ) : (
        <AutoComplete
          options={options}
          allowClear={allowClear ?? true}
          placeholder={placeholder ?? t('pages.cmdb.env.input.placeholder')}
          filterOption={(input, option) =>
            String(option?.value ?? '')
              .toLowerCase()
              .includes(input.toLowerCase()) ||
            String(option?.label ?? '')
              .toLowerCase()
              .includes(input.toLowerCase())
          }
        />
      )}
    </ProForm.Item>
  );
};

/** 多个环境（数据范围）：字典项作候选，也允许输入字典之外的标识 */
export const EnvMultiSelect: React.FC<{
  value?: string[];
  onChange?: (v: string[]) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder }) => {
  const dict = useEnvDictionary();
  const options = useMemo(
    () =>
      dict.items.map((e) => ({
        value: e.code,
        label: envOptionLabel(e),
      })),
    [dict.items],
  );
  return (
    <Select
      mode="tags"
      value={value}
      onChange={onChange}
      options={options}
      tokenSeparators={[',', ' ']}
      placeholder={placeholder}
      style={{ width: '100%' }}
    />
  );
};

/** 某个模型的标签候选（按使用次数降序）；接口不可用时为空 */
export function useTagSuggestions(modelCode?: string): string[] {
  const { data } = useQuery({
    queryKey: ['cmdb', 'tag-suggestions', modelCode ?? ''],
    queryFn: async () => {
      try {
        return (await listTagSuggestions({ modelCode })).tags ?? [];
      } catch {
        return [] as string[];
      }
    },
    ...PAGE_QUERY_OPTIONS,
  });
  return data ?? [];
}
