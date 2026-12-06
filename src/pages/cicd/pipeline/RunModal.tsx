/**
 * 手动运行弹窗：选分支 / 标签（绑定了应用时从代码源取分支列表），填写定义里声明的输入；提交后跳到运行详情。
 */
import {
  ModalForm,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { history, useQuery } from '@umijs/max';
import { App, AutoComplete, Col, Form } from 'antd';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import { listCicdRepoBranches } from '@/services/cicd/integration';
import { runCicdPipeline } from '@/services/cicd/pipeline';
import type { CicdApplication, CicdPipeline } from '@/services/cicd/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { randomUUID } from '@/utils/uuid';

interface Values {
  ref?: string;
  inputs?: Record<string, unknown>;
}

export const RunModal: React.FC<{
  pipeline: CicdPipeline;
  /** 绑定的应用（有则能列分支）；列表页不传，详情页传 */
  app?: Pick<CicdApplication, 'spec'>;
  onClose: () => void;
}> = ({ pipeline, app, onClose }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const inputs = pipeline.specJson?.on?.manual?.inputs ?? [];

  // 分支列表只是补全候选，取不到就不给候选
  const scmSourceId = app?.spec.scmSourceId ?? '';
  const repo = app?.spec.repo ?? '';
  const branchesQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'run-modal', 'branches', scmSourceId, repo],
    queryFn: async () => {
      try {
        const res = await listCicdRepoBranches(
          scmSourceId,
          { repo },
          { silent: true },
        );
        return res.branches ?? [];
      } catch {
        return [];
      }
    },
    enabled: Boolean(scmSourceId && repo),
  });
  const branches = branchesQuery.data ?? [];

  return (
    <ModalForm<Values>
      title={t('pages.cicd.pipeline.run.title', { name: pipeline.spec.name })}
      width={560}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      initialValues={{
        ref: app?.spec.defaultBranch,
        inputs: Object.fromEntries(
          inputs.map((i) => [
            i.code,
            i.type === 'bool'
              ? i.default === 'true'
              : i.type === 'int'
                ? i.default
                  ? Number(i.default)
                  : undefined
                : i.default,
          ]),
        ),
      }}
      grid
      rowProps={{ gutter: 16 }}
      submitter={{
        searchConfig: {
          submitText: t('pages.cicd.pipeline.action.run'),
          resetText: t('common.action.cancel'),
        },
      }}
      onFinish={async (values) => {
        const { runId } = await runCicdPipeline(pipeline.id, {
          ref: values.ref?.trim() || undefined,
          inputs: values.inputs,
          requestId: randomUUID(),
        });
        message.success(t('pages.cicd.pipeline.run.started'));
        onClose();
        history.push(`/cicd/run/${runId}`);
        return true;
      }}
    >
      {pipeline.spec.appId && (
        <Col span={24}>
          <Form.Item
            name="ref"
            label={t('pages.cicd.pipeline.run.ref')}
            tooltip={t('pages.cicd.pipeline.run.ref.tooltip')}
            rules={[rules.required(t('pages.cicd.pipeline.run.ref'))]}
          >
            <AutoComplete
              options={branches.map((b) => ({ value: b }))}
              showSearch={{
                filterOption: (input, option) =>
                  String(option?.value ?? '')
                    .toLowerCase()
                    .includes(input.toLowerCase()),
              }}
              placeholder="main"
            />
          </Form.Item>
        </Col>
      )}
      {inputs.map((input) => {
        const name = ['inputs', input.code];
        const label = input.name || input.code;
        const required = input.required ? [rules.required(label)] : undefined;
        switch (input.type) {
          case 'bool':
            return (
              <ProFormSwitch
                key={input.code}
                name={name}
                label={label}
                colProps={HALF}
              />
            );
          case 'int':
            return (
              <ProFormDigit
                key={input.code}
                name={name}
                label={label}
                colProps={HALF}
                rules={required}
              />
            );
          case 'enum':
            return (
              <ProFormSelect
                key={input.code}
                name={name}
                label={label}
                colProps={HALF}
                options={(input.options ?? []).map((o) => ({
                  value: o,
                  label: o,
                }))}
                rules={required}
              />
            );
          case 'text':
            return (
              <ProFormTextArea
                key={input.code}
                name={name}
                label={label}
                colProps={FULL}
                fieldProps={{ rows: 3 }}
                rules={required}
              />
            );
          default:
            return (
              <ProFormText
                key={input.code}
                name={name}
                label={label}
                colProps={HALF}
                rules={required}
              />
            );
        }
      })}
    </ModalForm>
  );
};
