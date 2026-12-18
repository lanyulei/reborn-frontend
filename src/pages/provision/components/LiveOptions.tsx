/**
 * 变量的实时候选项输入：候选项由执行引擎用云账号的只读凭据从云上查（可用区、规格、镜像、专有网络、子网、安全组）。
 * 文本变量是可手工输入的下拉，列表变量是可手工输入的多选。候选项只是帮助填写：加载中、查不到、查询出错
 * （平台没有配置执行引擎的内部接口等）时都可以直接手工填写。
 * 同一组参数的结果在这次表单会话里只查一次（session 进查询键），输入时在前端筛选，不逐键请求。
 */
import { useQuery } from '@umijs/max';
import { AutoComplete, Select } from 'antd';
import type React from 'react';
import { useEffect, useMemo, useRef } from 'react';
import {
  getErrorReason,
  getProvisionErrorMessage,
} from '@/services/provision/request';
import { listProvisionVariableOptions } from '@/services/provision/template';
import type {
  ProvisionOptionItem,
  ProvisionVariable,
} from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { REGION_REGEX } from './meta';
import { useProvisionStyles } from './styles';
import { TEMPLATE_FORM_LIMITS } from './templateMeta';

/** 查询候选项要用到的表单上下文：改已有的栈给 stackId（后端以栈的云账号与地域为准），新建栈给其余几项 */
export interface LiveOptionsContext {
  versionId?: string;
  accountId?: string;
  region?: string;
  stackId?: string;
  projectId?: string;
  production?: boolean;
}

interface OptionsResult {
  items: ProvisionOptionItem[];
  /** 查询失败：unavailable = 平台没有配置执行引擎的内部接口；其余是失败原因 */
  failed?: string;
}

const UNAVAILABLE = 'unavailable';
const NO_ITEMS: ProvisionOptionItem[] = [];

export const LiveOptionsInput: React.FC<{
  value?: string | string[];
  onChange?: (value?: string | string[]) => void;
  variable: ProvisionVariable;
  /** 列表变量：多选 */
  multiple?: boolean;
  disabled?: boolean;
  context?: LiveOptionsContext;
  /** 表单会话的标识：同一会话里同一组参数只查一次 */
  session: string;
  /** 候选项依赖的变量（子网依赖专有网络、规格依赖可用区）：显示名与此刻的取值（JSON 字面量） */
  dep?: { label: string; literal?: string };
}> = ({
  value,
  onChange,
  variable,
  multiple,
  disabled,
  context,
  session,
  dep,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const { versionId, stackId, projectId, production } = context ?? {};
  // 给了栈：后端以栈的云账号与地域为准，这两项不参与查询
  const accountId = stackId ? undefined : context?.accountId;
  const region = stackId ? undefined : context?.region?.trim();
  const targetReady =
    Boolean(stackId) || (Boolean(accountId) && REGION_REGEX.test(region ?? ''));
  const depLiteral = dep?.literal;
  const depMissing = Boolean(dep) && depLiteral === undefined;
  const param = variable.optionsSource?.param;
  const enabled = Boolean(versionId) && targetReady && !depMissing && !disabled;

  const { data, isFetching } = useQuery({
    queryKey: [
      'provision',
      'variable-options',
      session,
      versionId,
      variable.name,
      stackId ?? '',
      accountId ?? '',
      region ?? '',
      projectId ?? '',
      Boolean(production),
      depLiteral ?? '',
    ],
    enabled,
    // 会话内缓存：同一组参数不重复查；离开表单一阵后丢弃
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: 5 * 60 * 1000,
    networkMode: 'always',
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    queryFn: async (): Promise<OptionsResult> => {
      try {
        const { items } = await listProvisionVariableOptions(
          versionId ?? '',
          {
            variable: variable.name,
            accountId,
            region,
            stackId,
            projectId: stackId ? undefined : projectId,
            production: stackId ? undefined : production,
            values:
              param && depLiteral !== undefined
                ? { [param]: depLiteral }
                : undefined,
          },
          { silent: true },
        );
        return { items: items ?? NO_ITEMS };
      } catch (error) {
        return {
          items: NO_ITEMS,
          failed:
            getErrorReason(error) === 'PROVISION_PLANE_UNAVAILABLE'
              ? UNAVAILABLE
              : getProvisionErrorMessage(error),
        };
      }
    },
  });

  // 依赖的变量换了取值：已选的候选项不再适用，清空后按新的取值重查（第一次有取值不算换）
  const previousDep = useRef(depLiteral);
  useEffect(() => {
    if (
      previousDep.current !== undefined &&
      previousDep.current !== depLiteral
    ) {
      onChange?.(undefined);
    }
    previousDep.current = depLiteral;
  }, [depLiteral, onChange]);

  const items = enabled ? (data?.items ?? NO_ITEMS) : NO_ITEMS;
  const options = useMemo(
    () =>
      items.map((item) => {
        const name = item.label && item.label !== item.value ? item.label : '';
        return {
          value: item.value,
          search: [item.value, item.label, item.detail]
            .filter(Boolean)
            .join(' ')
            .toLowerCase(),
          label: (
            <span>
              {name ? `${name} (${item.value})` : item.value}
              {item.detail && (
                <span className={styles.hint}> · {item.detail}</span>
              )}
            </span>
          ),
        };
      }),
    [items, styles.hint],
  );
  const filterOption = (input: string, option?: Record<string, unknown>) =>
    String(option?.search ?? '').includes(input.trim().toLowerCase());

  let hint = '';
  if (disabled) hint = '';
  else if (!targetReady) hint = t('pages.provision.options.needTarget');
  else if (depMissing) {
    hint = t('pages.provision.options.needDep', { name: dep?.label ?? '' });
  } else if (!enabled) hint = t('pages.provision.options.unavailable');
  else if (isFetching) hint = t('pages.provision.options.loading');
  else if (data?.failed === UNAVAILABLE) {
    hint = t('pages.provision.options.unavailable');
  } else if (data?.failed) {
    hint = t('pages.provision.options.failed', { reason: data.failed });
  } else if (items.length === 0) hint = t('pages.provision.options.empty');
  else if (items.length >= TEMPLATE_FORM_LIMITS.optionItems) {
    hint = t('pages.provision.options.truncated', {
      n: TEMPLATE_FORM_LIMITS.optionItems,
    });
  }

  // 云账号（与地域）没选：先选了才知道去哪查，这时不让填
  const blocked = Boolean(disabled) || !targetReady;
  return (
    <>
      {multiple ? (
        <Select<string[]>
          mode="tags"
          allowClear
          disabled={blocked}
          loading={isFetching}
          value={Array.isArray(value) ? value : []}
          onChange={(next) => onChange?.(next)}
          options={options}
          showSearch={{ filterOption }}
          tokenSeparators={[',']}
          placeholder={t('pages.provision.options.placeholder')}
        />
      ) : (
        <AutoComplete<string>
          allowClear
          disabled={blocked}
          value={typeof value === 'string' ? value : undefined}
          onChange={(next) => onChange?.(next || undefined)}
          options={options}
          showSearch={{ filterOption }}
          placeholder={t('pages.provision.options.placeholder')}
        />
      )}
      {hint && <div className={styles.hint}>{hint}</div>}
    </>
  );
};
