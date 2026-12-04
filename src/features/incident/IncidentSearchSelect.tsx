import { useQuery } from '@umijs/max';
import { Select } from 'antd';
import type React from 'react';
import { useEffect, useId, useState } from 'react';
import { searchIncidents } from '@/services/incident/incident';
import type { SimilarIncident } from '@/services/incident/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const NO_ITEMS: SimilarIncident[] = [];

/** 故障检索选择器（合并目标 / 关联到故障共用） */
export const IncidentSearchSelect: React.FC<{
  value?: string;
  onChange?: (v?: string) => void;
  excludeId?: string;
  placeholder?: string;
}> = ({ value, onChange, excludeId, placeholder }) => {
  const t = useT();
  const instance = useId();
  const [keyword, setKeyword] = useState('');
  // 输入停顿 300ms 后才检索（首次也是挂载 300ms 后）：search 为空表示还没到检索的时候
  const [search, setSearch] = useState<{
    keyword: string;
    excludeId?: string;
  }>();
  useEffect(() => {
    const timer = setTimeout(() => setSearch({ keyword, excludeId }), 300);
    return () => clearTimeout(timer);
  }, [keyword, excludeId]);
  const { data, isFetching: loading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['incident', 'search-select', instance, search],
    enabled: !!search,
    // 失败按没有候选处理（作为这次查询的结果，下一次检索期间沿用的也是它）
    queryFn: async () => {
      try {
        const { items: hits } = await searchIncidents(
          search?.keyword || '*',
          search?.excludeId,
          20,
        );
        return hits ?? NO_ITEMS;
      } catch {
        return NO_ITEMS;
      }
    },
    // 换关键字时先保留上一批候选，取到后再替换
    placeholderData: (previous) => previous,
  });
  const items = data ?? NO_ITEMS;
  return (
    <Select
      showSearch={{ filterOption: false, onSearch: setKeyword }}
      allowClear
      value={value}
      loading={loading}
      placeholder={placeholder ?? t('pages.incident.field.incidentPlaceholder')}
      onChange={(v) => onChange?.(v)}
      options={items.map((it) => ({
        value: it.id,
        label: `${it.number ?? ''} ${it.title ?? ''}`.trim(),
      }))}
    />
  );
};
