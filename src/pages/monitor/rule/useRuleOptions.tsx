/**
 * 规则表单里第二、三期配置项的候选：工单模板 / 流程 / CMDB 模型、环境、可关联属性 / AI 是否可用
 * （rule-option），以及某个规则分组能引用的升级策略（escalation-option）。这两个接口随规则的
 * 新建 / 编辑权限开放——只读查看时不请求，已选项靠规则详情返回的显示名回显。
 */
import { useQuery } from '@umijs/max';
import { Alert, Button } from 'antd';
import type React from 'react';
import { useCallback, useMemo, useRef } from 'react';
import { listEscalationOptions } from '@/services/monitor/escalation';
import { listRuleOptions } from '@/services/monitor/rule';
import type {
  EscalationOption,
  MonitorRuleOptions,
  NamedRef,
} from '@/services/monitor/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface LoadState {
  failed: boolean;
  loading: boolean;
  retry: () => void;
}

const NO_RULE_OPTIONS: MonitorRuleOptions = {};

/** 规则配置候选项；enabled=false 时不请求。loaded：已成功取到（据此才能断言「AI 不可用」） */
export const useRuleOptions = (enabled: boolean) => {
  // 重试失败时上一次成功取到的候选仍在（data 保留），所以 loaded 一旦为真就不会退回
  const {
    data,
    isError: failed,
    isFetching: loading,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['monitor', 'rule', 'options'],
    enabled,
    queryFn: () => listRuleOptions(),
  });
  // enabled=false 时不请求（refetch 本身不看 enabled）
  const retry = useCallback(() => {
    if (enabled) void refetch();
  }, [enabled, refetch]);
  return useMemo(
    () => ({
      data: data ?? NO_RULE_OPTIONS,
      loaded: data !== undefined,
      failed,
      loading,
      retry,
    }),
    [data, failed, loading, retry],
  );
};

export type RuleOptionsState = ReturnType<typeof useRuleOptions>;

interface EscalationOptionsResult {
  groupId?: string;
  items: EscalationOption[];
  failed: boolean;
}
const NO_ESCALATIONS: EscalationOption[] = [];
const NO_ESCALATION_OPTIONS: EscalationOptionsResult = {
  items: NO_ESCALATIONS,
  failed: false,
};

/**
 * 某个规则分组内的规则可引用的升级策略；分组变了重新取。groupId：结果对应的分组——请求还没
 * 回来（或失败）时与当前分组不一致，调用方据此判断「候选是不是当前分组的」。
 */
export const useEscalationOptions = (
  groupId: string | undefined,
  enabled: boolean,
) => {
  const active = enabled && !!groupId;
  // 结果要跨分组延续：换分组、新结果回来之前，仍是上一次的结果与失败标记（调用方靠 groupId
  // 判断候选是不是当前分组的）；失败只置失败标记，不丢上一次成功的候选。所以失败不抛给
  // react-query，而是在上一次展示的结果上记一笔——latest 即当前展示的那份
  const latest = useRef<EscalationOptionsResult>(NO_ESCALATION_OPTIONS);
  const {
    data: result = NO_ESCALATION_OPTIONS,
    isFetching: loading,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['monitor', 'rule', 'escalation-options', groupId],
    enabled: active,
    placeholderData: (previous) => previous,
    queryFn: async (): Promise<EscalationOptionsResult> => {
      try {
        const response = await listEscalationOptions(groupId as string);
        return { groupId, items: response.items ?? [], failed: false };
      } catch {
        return { ...latest.current, failed: true };
      }
    },
  });
  latest.current = result;
  // 不满足请求条件时不请求（refetch 本身不看 enabled）
  const retry = useCallback(() => {
    if (active) void refetch();
  }, [active, refetch]);
  return useMemo(
    () => ({
      groupId: result.groupId,
      // 换了分组、新结果还没回来时不拿上一个分组的候选充数
      items: result.groupId === groupId ? result.items : NO_ESCALATIONS,
      failed: result.failed,
      loading,
      retry,
    }),
    [result, groupId, loading, retry],
  );
};

/** 候选加载失败的提示，带「重试」（同通知对象候选的 TargetsFailedAlert，文案由调用方给） */
export const CandidatesFailedAlert: React.FC<{
  state: LoadState;
  title: string;
}> = ({ state, title }) => {
  const t = useT();
  if (!state.failed) return null;
  return (
    <Alert
      type="warning"
      showIcon
      title={title}
      action={
        <Button size="small" loading={state.loading} onClick={state.retry}>
          {t('pages.monitor.retry')}
        </Button>
      }
      style={{ marginBottom: 16 }}
    />
  );
};

/** 详情返回的单个引用（可能为 null）→ withRefOptions / refsToKnown 接受的列表 */
export const refList = (ref?: NamedRef | null): NamedRef[] =>
  ref?.id ? [ref] : [];

/** 字符串的 UTF-8 字节数（后端按字节限长的字段用） */
export const byteLength = (text: string): number =>
  new TextEncoder().encode(text).length;
