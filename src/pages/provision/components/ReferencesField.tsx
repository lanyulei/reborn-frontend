/**
 * 跨栈引用（申请资源、修改配置共用），字段挂在表单的 references 下：本栈的一个变量取自另一个栈的一个输出。
 * 被引用的变量不在上面的变量表单里再填；敏感变量与敏感输出不能引用。
 * 只能上层引用下层（网络基础层 < 数据层 < 计算层，「其它」层不限制）：按本栈模板的分层过滤可引用的栈；
 * 输出名从被引用栈当前的输出里选（没有「查看输出值」权限、或栈还没有输出时可以手填）。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { ProFormSelect } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { AutoComplete, Button, Form, Select } from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import {
  getProvisionStackOutputs,
  listProvisionStacks,
} from '@/services/provision/stack';
import type {
  ProvisionLayer,
  ProvisionOutput,
  ProvisionVariable,
} from '@/services/provision/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useProvisionTemplates } from './hooks';
import { canReference, LAYER_RANK, PROVISION_LIMITS } from './meta';
import { useProvisionStyles } from './styles';
import { formVariables } from './variables';

const NO_OUTPUTS: ProvisionOutput[] = [];

/** 被引用栈当前的输出名（敏感的标出来且不可选）；没有查看输出值的权限时取不到，留空即可手填 */
const OutputField: React.FC<{ sourceStackId?: string }> = ({
  sourceStackId,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const { data: outputs = NO_OUTPUTS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'reference-outputs', sourceStackId],
    enabled: Boolean(sourceStackId),
    queryFn: () =>
      getProvisionStackOutputs(sourceStackId ?? '', { silent: true })
        .then((result) => result.outputs ?? NO_OUTPUTS)
        .catch(() => NO_OUTPUTS),
  });
  return (
    <AutoComplete
      className={styles.codeInput}
      options={outputs.map((output) => ({
        value: output.name,
        // 敏感输出不能引用：留在选项里让人知道有它，但不能选
        disabled: output.sensitive,
        label: output.sensitive
          ? t('pages.provision.reference.sensitiveOutput', {
              name: output.name,
            })
          : output.name,
      }))}
      showSearch={{
        filterOption: (input, option) =>
          String(option?.value ?? '')
            .toLowerCase()
            .includes(input.toLowerCase()),
      }}
    />
  );
};

export const ReferencesField: React.FC<{
  variables?: ProvisionVariable[];
  /** 已登记引用的栈名（回显用）：栈 ID → 名称 */
  knownStacks?: { value: string; label: string }[];
  /** 本栈模板的分层：据此限制能引用哪些栈（只能上层引用下层）；「其它」层或不传 = 不限制 */
  fromLayer?: ProvisionLayer | '';
}> = ({ variables, knownStacks, fromLayer }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const form = Form.useFormInstance<{
    references?: { sourceStackId?: string }[];
  }>();
  // 每行选中的被引用栈：输出名下拉要按它去取
  const references = Form.useWatch('references', form);
  const templates = useProvisionTemplates();
  const layerOf = useMemo(
    () =>
      new Map(templates.map((tpl) => [tpl.id, tpl.spec.layer ?? ''] as const)),
    [templates],
  );
  const options = useMemo(
    () =>
      formVariables(variables)
        .filter((v) => !v.sensitive)
        .map((v) => ({
          value: v.name,
          label: v.label ? `${v.label} (${v.name})` : v.name,
        })),
    [variables],
  );
  // 可引用的栈：按名称搜索；分层上不能引用的栈留在选项里并注明原因（后端同样会拒绝）
  const stackOptions = async ({
    keyWords,
  }: {
    keyWords?: string;
  }): Promise<{ label: string; value: string; disabled?: boolean }[]> => {
    try {
      const { items } = await listProvisionStacks(
        { page: 1, pageSize: 50, keyword: keyWords?.trim() || undefined },
        { silent: true },
      );
      const found = (items ?? [])
        .filter((stack) => stack.status !== 'destroyed')
        .map((stack) => {
          const allowed = canReference(
            fromLayer ?? '',
            layerOf.get(stack.templateId) ?? '',
          );
          return {
            value: stack.id,
            label: allowed
              ? stack.name
              : t('pages.provision.reference.stackNotAllowed', {
                  name: stack.name,
                }),
            disabled: !allowed,
          };
        });
      // 已登记的引用可能不在这一页结果里：没有搜索词时补上，否则下拉里只剩一串 ID
      if (keyWords?.trim()) return found;
      const seen = new Set(found.map((option) => option.value));
      return [
        ...found,
        ...(knownStacks ?? []).filter((option) => !seen.has(option.value)),
      ];
    } catch {
      return knownStacks ?? [];
    }
  };

  // 分层受限的模板（网络 / 数据 / 计算）才需要说明引用方向；「其它」层不限制
  const layered = (LAYER_RANK[fromLayer ?? ''] ?? 0) > 0;

  return (
    <Form.List name="references">
      {(fields, { add, remove }) => (
        <>
          {layered && (
            <div className={styles.hint} style={{ marginBottom: 8 }}>
              {t('pages.provision.reference.rule')}
            </div>
          )}
          {fields.map((field) => (
            <div key={field.key} className={styles.row}>
              <Form.Item
                name={[field.name, 'variable']}
                style={{ flex: 1, marginBottom: 0 }}
                rules={[rules.select(t('pages.provision.reference.variable'))]}
              >
                <Select
                  options={options}
                  placeholder={t('pages.provision.reference.variable')}
                />
              </Form.Item>
              <ProFormSelect
                name={[field.name, 'sourceStackId']}
                noStyle
                showSearch
                request={stackOptions}
                placeholder={t('pages.provision.reference.stack')}
                formItemProps={{ style: { flex: 1, marginBottom: 0 } }}
                rules={[rules.select(t('pages.provision.reference.stack'))]}
              />
              <Form.Item
                name={[field.name, 'output']}
                style={{ flex: 1, marginBottom: 0 }}
                tooltip={t('pages.provision.reference.output.tip')}
                rules={[
                  rules.required(t('pages.provision.reference.output')),
                  rules.max(128),
                ]}
              >
                <OutputField
                  sourceStackId={references?.[field.name]?.sourceStackId}
                />
              </Form.Item>
              <Button
                type="text"
                icon={<DeleteOutlined />}
                aria-label={t('common.action.remove')}
                onClick={() => remove(field.name)}
              />
            </div>
          ))}
          <Button
            icon={<PlusOutlined />}
            disabled={fields.length >= PROVISION_LIMITS.references}
            onClick={() => add({})}
          >
            {t('pages.provision.reference.add')}
          </Button>
        </>
      )}
    </Form.List>
  );
};
