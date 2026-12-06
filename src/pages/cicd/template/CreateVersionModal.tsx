/**
 * 新建模板版本弹窗：来源三选一——内置模板（key）/ 已有版本（复制内容）/ 平台定义的流水线（另存为模板）；
 * 版本号由服务端取该 key 现有最大版本 + 1。创建后跳到版本详情继续编辑。
 */
import {
  ModalForm,
  ProFormDependency,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { history, useQuery } from '@umijs/max';
import { App } from 'antd';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import { useTemplates } from '@/features/cicd/hooks';
import { CICD_LIMITS } from '@/features/cicd/meta';
import { TEMPLATE_KEY_REGEX } from '@/features/cicd/policyMeta';
import { listCicdPipelines } from '@/services/cicd/pipeline';
import { createCicdTemplateVersion } from '@/services/cicd/template';
import type { CicdTemplateVersion } from '@/services/cicd/typingsPolicy';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

type Source = 'builtin' | 'version' | 'pipeline';

interface Values {
  source: Source;
  key?: string;
  fromVersionId?: string;
  fromPipelineId?: string;
  name?: string;
  description?: string;
  note?: string;
}

export const CreateVersionModal: React.FC<{
  versions: CicdTemplateVersion[];
  onClose: () => void;
  onCreated: () => void;
}> = ({ versions, onClose, onCreated }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const templates = useTemplates();
  const pipelinesQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'template-version', 'pipelines'],
    queryFn: async () => {
      try {
        return (
          (
            await listCicdPipelines(
              { page: 1, pageSize: 100 },
              { silent: true },
            )
          ).items ?? []
        ).filter((p) => p.spec.source !== 2);
      } catch {
        return [];
      }
    },
  });

  return (
    <ModalForm<Values>
      title={t('pages.cicd.tplver.create')}
      width={640}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      grid
      rowProps={{ gutter: 16 }}
      initialValues={{ source: 'builtin' }}
      submitter={{
        searchConfig: {
          submitText: t('common.action.submitCreate'),
          resetText: t('common.action.cancel'),
        },
      }}
      onFinish={async (values) => {
        const result = await createCicdTemplateVersion({
          key: values.source === 'version' ? undefined : values.key?.trim(),
          fromVersionId:
            values.source === 'version' ? values.fromVersionId : undefined,
          fromPipelineId:
            values.source === 'pipeline' ? values.fromPipelineId : undefined,
          name: values.name?.trim() || undefined,
          description: values.description?.trim() || undefined,
          note: values.note?.trim() || undefined,
        });
        message.success(t('common.msg.created'));
        onCreated();
        history.push(`/cicd/template/${result.version.id}`);
        return true;
      }}
    >
      <ProFormRadio.Group
        name="source"
        label={t('pages.cicd.tplver.form.source')}
        colProps={FULL}
        radioType="button"
        options={[
          {
            value: 'builtin',
            label: t('pages.cicd.tplver.form.source.builtin'),
          },
          {
            value: 'version',
            label: t('pages.cicd.tplver.form.source.version'),
          },
          {
            value: 'pipeline',
            label: t('pages.cicd.tplver.form.source.pipeline'),
          },
        ]}
      />
      <ProFormDependency name={['source']}>
        {({ source }) =>
          source === 'version' ? (
            <ProFormSelect
              name="fromVersionId"
              label={t('pages.cicd.tplver.form.fromVersion')}
              colProps={FULL}
              showSearch
              options={versions
                .filter((v) => v.id)
                .map((v) => ({
                  value: v.id,
                  label: `${v.name ?? v.key} · ${v.key}@${v.version ?? 0}`,
                }))}
              rules={[rules.select(t('pages.cicd.tplver.form.fromVersion'))]}
            />
          ) : source === 'pipeline' ? (
            <>
              <ProFormSelect
                name="fromPipelineId"
                label={t('pages.cicd.tplver.form.fromPipeline')}
                tooltip={t('pages.cicd.tplver.form.fromPipeline.tooltip')}
                colProps={HALF}
                showSearch
                options={(pipelinesQuery.data ?? []).map((p) => ({
                  value: p.id,
                  label: `${p.spec.name}${p.projectName ? ` (${p.projectName})` : ''}`,
                }))}
                rules={[rules.select(t('pages.cicd.tplver.form.fromPipeline'))]}
              />
              <ProFormText
                name="key"
                label={t('pages.cicd.tplver.form.key')}
                tooltip={t('pages.cicd.tplver.form.key.tooltip')}
                colProps={HALF}
                rules={[
                  rules.required(t('pages.cicd.tplver.form.key')),
                  {
                    pattern: TEMPLATE_KEY_REGEX,
                    message: t('pages.cicd.tplver.form.key.rule'),
                  },
                ]}
              />
            </>
          ) : (
            <ProFormSelect
              name="key"
              label={t('pages.cicd.tplver.form.builtinKey')}
              colProps={FULL}
              showSearch
              options={templates.map((tpl) => ({
                value: tpl.key,
                label: `${tpl.name} (${tpl.key})`,
              }))}
              rules={[rules.select(t('pages.cicd.tplver.form.builtinKey'))]}
            />
          )
        }
      </ProFormDependency>
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        tooltip={t('pages.cicd.tplver.form.name.tooltip')}
        colProps={FULL}
        rules={[rules.max(CICD_LIMITS.nameMax)]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormTextArea
        name="note"
        label={t('pages.cicd.tplver.form.note')}
        colProps={FULL}
        fieldProps={{ rows: 2, maxLength: 512, showCount: true }}
      />
    </ModalForm>
  );
};
