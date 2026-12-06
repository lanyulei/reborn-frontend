/**
 * 新增豁免弹窗：限定项目 / 应用 / 流水线（可选，逐级联动），原因 ≥ 4 字，到期时间 ≤ 90 天。
 */
import {
  ModalForm,
  ProFormDateTimePicker,
  ProFormDependency,
  ProFormSelect,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import { useProjectOptions } from '@/features/cicd/hooks';
import { EXEMPTION_LIMITS } from '@/features/cicd/policyMeta';
import { useCicdStyles } from '@/features/cicd/styles';
import { listCicdApplications } from '@/services/cicd/application';
import { listCicdPipelines } from '@/services/cicd/pipeline';
import { createCicdPolicyExemption } from '@/services/cicd/policy';
import type { CicdPolicy } from '@/services/cicd/typingsPolicy';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface Values {
  projectId?: string;
  appId?: string;
  pipelineId?: string;
  reason: string;
  expireTime: string;
}

/** 某项目下的应用 / 流水线选项（projectId 为空不请求；失败静默为空） */
const ScopedSelects: React.FC<{ projectId?: string }> = ({ projectId }) => {
  const t = useT();
  const appsQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'exemption', 'apps', projectId ?? ''],
    queryFn: async () => {
      try {
        return (
          (
            await listCicdApplications(
              { page: 1, pageSize: 100, projectId },
              { silent: true },
            )
          ).items ?? []
        );
      } catch {
        return [];
      }
    },
    enabled: Boolean(projectId),
  });
  const pipelinesQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'exemption', 'pipelines', projectId ?? ''],
    queryFn: async () => {
      try {
        return (
          (
            await listCicdPipelines(
              { page: 1, pageSize: 100, projectId },
              { silent: true },
            )
          ).items ?? []
        );
      } catch {
        return [];
      }
    },
    enabled: Boolean(projectId),
  });
  return (
    <>
      <ProFormSelect
        name="appId"
        label={t('pages.cicd.exemption.form.app')}
        colProps={HALF}
        disabled={!projectId}
        showSearch
        allowClear
        options={(appsQuery.data ?? []).map((a) => ({
          value: a.id,
          label: a.spec.name,
        }))}
      />
      <ProFormSelect
        name="pipelineId"
        label={t('pages.cicd.exemption.form.pipeline')}
        colProps={HALF}
        disabled={!projectId}
        showSearch
        allowClear
        options={(pipelinesQuery.data ?? []).map((p) => ({
          value: p.id,
          label: p.spec.name,
        }))}
      />
    </>
  );
};

export const ExemptionModal: React.FC<{
  policy: CicdPolicy;
  onClose: () => void;
  onSaved: () => void;
}> = ({ policy, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const { styles } = useCicdStyles();
  const projects = useProjectOptions();
  const maxDate = dayjs().add(EXEMPTION_LIMITS.maxDays, 'day').endOf('day');
  const projectOptions =
    policy.spec.scope === 'project'
      ? projects.filter((p) => p.id === policy.spec.projectId)
      : projects;

  return (
    <ModalForm<Values>
      title={t('pages.cicd.exemption.create.title', {
        name: policy.spec.name,
      })}
      width={640}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      grid
      rowProps={{ gutter: 16 }}
      initialValues={{
        projectId:
          policy.spec.scope === 'project' ? policy.spec.projectId : undefined,
        expireTime: dayjs().add(7, 'day').format('YYYY-MM-DD HH:mm'),
      }}
      submitter={{
        searchConfig: {
          submitText: t('common.action.submitCreate'),
          resetText: t('common.action.cancel'),
        },
      }}
      onFinish={async (values) => {
        await createCicdPolicyExemption({
          policyId: policy.id,
          projectId: values.projectId || undefined,
          appId: values.appId || undefined,
          pipelineId: values.pipelineId || undefined,
          reason: values.reason.trim(),
          expireTime: dayjs(values.expireTime).toISOString(),
        });
        message.success(t('common.msg.created'));
        onSaved();
        return true;
      }}
    >
      <ProFormSelect
        name="projectId"
        label={t('pages.cicd.common.project')}
        tooltip={t('pages.cicd.exemption.form.project.tooltip')}
        colProps={FULL}
        showSearch
        allowClear
        disabled={policy.spec.scope === 'project'}
        options={projectOptions.map((p) => ({
          value: p.id,
          label: `${p.name} (${p.code})`,
        }))}
      />
      <ProFormDependency name={['projectId']}>
        {({ projectId }) => <ScopedSelects projectId={projectId} />}
      </ProFormDependency>
      <ProFormTextArea
        name="reason"
        label={t('pages.cicd.exemption.form.reason')}
        colProps={FULL}
        rules={[
          rules.required(t('pages.cicd.exemption.form.reason')),
          rules.lengthRange(
            EXEMPTION_LIMITS.reasonMin,
            EXEMPTION_LIMITS.reasonMax,
          ),
        ]}
        fieldProps={{
          rows: 3,
          maxLength: EXEMPTION_LIMITS.reasonMax,
          showCount: true,
        }}
      />
      <ProFormDateTimePicker
        name="expireTime"
        label={t('pages.cicd.exemption.form.expireTime')}
        tooltip={t('pages.cicd.exemption.form.expireTime.tooltip', {
          n: EXEMPTION_LIMITS.maxDays,
        })}
        colProps={HALF}
        rules={[rules.required(t('pages.cicd.exemption.form.expireTime'))]}
        fieldProps={{
          format: 'YYYY-MM-DD HH:mm',
          style: { width: '100%' },
          disabledDate: (d) => d.isBefore(dayjs(), 'day') || d.isAfter(maxDate),
        }}
      />
      <div className={styles.hint} style={{ paddingInline: 8 }}>
        {t('pages.cicd.exemption.form.hint')}
      </div>
    </ModalForm>
  );
};
