/**
 * 作业表单抽屉：执行节点作业（名称、镜像、运行位置、资源、环境变量、服务容器、超时、条件）
 * 或平台作业（platform/deploy、platform/wait 等的 with 表单）。确定后回传作业，由画布写入模型。
 */
import {
  DrawerForm,
  ProFormList,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { Col } from 'antd';
import type React from 'react';
import {
  type KeyValue,
  kvToRecord,
  recordToKv,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { findBuiltin } from '../builtins';
import { CICD_LIMITS, ZONE_REGEX } from '../meta';
import {
  type EditorJob,
  formatCpu,
  formatDurationSpec,
  formatMemory,
  JOB_NAME_REGEX,
  newId,
  parseCpu,
  parseDurationSpec,
  parseMemory,
} from './model';
import {
  BuiltinFields,
  EnvField,
  useDurationRule,
  withFromForm,
} from './StepDrawer';

interface Values {
  name: string;
  image?: string;
  zone?: string;
  labels?: string[];
  cpu?: string;
  memory?: string;
  env?: KeyValue[];
  services?: { name: string; image: string }[];
  timeout?: string;
  if?: string;
  with?: Record<string, string | number | boolean | undefined>;
}

export const JobDrawer: React.FC<{
  /** 编辑已有作业；缺省为新建 */
  job?: EditorJob;
  /** 新建平台作业时的 uses */
  uses?: string;
  /** 其它作业的名字（查重） */
  taken: string[];
  onClose: () => void;
  onSubmit: (job: EditorJob) => void;
}> = ({ job, uses, taken, onClose, onSubmit }) => {
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const durationRule = useDurationRule();
  const meta = findBuiltin(job?.uses ?? uses);
  const initial: Values = {
    name: job?.name ?? '',
    image: job?.image,
    zone: job?.runs_on?.zone,
    labels: job?.runs_on?.labels,
    cpu: formatCpu(job?.cpu_millis),
    memory: formatMemory(job?.memory_mib),
    env: recordToKv(job?.env),
    services: (job?.services ?? []).map((s) => ({
      name: s.name,
      image: s.image,
    })),
    timeout: formatDurationSpec(job?.timeout_s),
    if: job?.if,
    with: meta
      ? Object.fromEntries(
          meta.fields.map((f) => {
            const raw = job?.with?.[f.key] ?? f.default;
            return [
              f.key,
              f.type === 'number'
                ? raw === undefined || raw === ''
                  ? undefined
                  : Number(raw)
                : f.type === 'bool'
                  ? raw !== undefined && raw !== 'false'
                  : raw,
            ];
          }),
        )
      : undefined,
  };
  const title = job
    ? t('pages.cicd.editor.job.edit', { name: job.name })
    : t('pages.cicd.editor.job.add', {
        kind: meta ? t(meta.labelId) : t('pages.cicd.editor.job.script'),
      });

  return (
    <DrawerForm<Values>
      title={title}
      width={480}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={initial}
      submitter={submitter.save}
      onFinish={async (values) => {
        const base = {
          id: job?.id ?? newId(),
          name: values.name.trim(),
          if: values.if?.trim() || undefined,
          timeout_s: parseDurationSpec(values.timeout) || undefined,
        };
        if (meta) {
          onSubmit({
            ...base,
            uses: meta.uses,
            with: withFromForm(meta, values.with),
          });
          return true;
        }
        // 服务容器只在表单里改名字与镜像；env / command 沿用原值
        const previous = new Map((job?.services ?? []).map((s) => [s.name, s]));
        const zone = values.zone?.trim() || undefined;
        const labels = values.labels?.length ? values.labels : undefined;
        onSubmit({
          ...base,
          image: values.image?.trim() || undefined,
          runs_on: zone || labels ? { zone, labels } : undefined,
          cpu_millis: parseCpu(values.cpu) || undefined,
          memory_mib: parseMemory(values.memory) || undefined,
          env: values.env?.length ? kvToRecord(values.env) : undefined,
          services: values.services?.length
            ? values.services.map((s) => ({
                ...previous.get(s.name),
                name: s.name.trim(),
                image: s.image.trim(),
              }))
            : undefined,
          steps: job?.steps ?? [],
        });
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        tooltip={t('pages.cicd.editor.job.name.tooltip')}
        colProps={FULL}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          {
            pattern: JOB_NAME_REGEX,
            message: t('pages.cicd.editor.job.name.rule'),
          },
          {
            validator: (_, v: string | undefined) =>
              v && taken.includes(v.trim())
                ? Promise.reject(
                    new Error(t('pages.cicd.editor.job.name.duplicate')),
                  )
                : Promise.resolve(),
          },
        ]}
        fieldProps={{ maxLength: 64 }}
      />
      {meta ? (
        <BuiltinFields meta={meta} />
      ) : (
        <>
          <ProFormText
            name="image"
            label={t('pages.cicd.editor.job.image')}
            colProps={FULL}
            rules={[rules.required(t('pages.cicd.editor.job.image'))]}
            placeholder="golang:1.26"
            fieldProps={{ maxLength: 512 }}
          />
          <ProFormText
            name="zone"
            label={t('pages.cicd.editor.job.zone')}
            tooltip={t('pages.cicd.editor.job.zone.tooltip')}
            colProps={HALF}
            rules={[
              {
                pattern: ZONE_REGEX,
                message: t('pages.cicd.runner.form.zone.rule'),
              },
            ]}
            fieldProps={{ maxLength: 64 }}
          />
          <ProFormSelect
            name="labels"
            label={t('pages.cicd.editor.job.labels')}
            colProps={HALF}
            mode="tags"
            fieldProps={{
              maxCount: CICD_LIMITS.labelsMax,
              tokenSeparators: [',', ' '],
            }}
          />
          <ProFormText
            name="cpu"
            label={t('pages.cicd.editor.job.cpu')}
            tooltip={t('pages.cicd.editor.job.cpu.tooltip')}
            colProps={HALF}
            placeholder="2 / 500m"
            rules={[
              {
                validator: (_, v: string | undefined) =>
                  parseCpu(v) === undefined
                    ? Promise.reject(
                        new Error(t('pages.cicd.editor.job.cpu.invalid')),
                      )
                    : Promise.resolve(),
              },
            ]}
          />
          <ProFormText
            name="memory"
            label={t('pages.cicd.editor.job.memory')}
            tooltip={t('pages.cicd.editor.job.memory.tooltip')}
            colProps={HALF}
            placeholder="4Gi / 512Mi"
            rules={[
              {
                validator: (_, v: string | undefined) =>
                  parseMemory(v) === undefined
                    ? Promise.reject(
                        new Error(t('pages.cicd.editor.job.memory.invalid')),
                      )
                    : Promise.resolve(),
              },
            ]}
          />
        </>
      )}
      <ProFormText
        name="timeout"
        label={t('pages.cicd.editor.timeout')}
        tooltip={t('pages.cicd.editor.duration.tooltip')}
        colProps={HALF}
        placeholder="1h"
        rules={[durationRule]}
      />
      <ProFormText
        name="if"
        label={t('pages.cicd.editor.job.if')}
        tooltip={t('pages.cicd.editor.job.if.tooltip')}
        colProps={HALF}
        placeholder="event == 'push' && branch == 'main'"
        fieldProps={{ maxLength: 512 }}
      />
      {!meta && (
        <>
          <EnvField name="env" />
          <Col span={24}>
            <SectionTitle style={{ marginTop: 4 }}>
              {t('pages.cicd.editor.job.services')}
            </SectionTitle>
            <ProFormList
              name="services"
              creatorButtonProps={{
                creatorButtonText: t('pages.cicd.editor.job.services.add'),
              }}
              copyIconProps={false}
            >
              <ProFormText
                name="name"
                placeholder={t('pages.cicd.common.name')}
                width="xs"
                rules={[
                  rules.required(t('pages.cicd.common.name')),
                  {
                    pattern: JOB_NAME_REGEX,
                    message: t('pages.cicd.editor.job.name.rule'),
                  },
                ]}
              />
              <ProFormText
                name="image"
                placeholder={t('pages.cicd.editor.job.image')}
                width="md"
                rules={[rules.required(t('pages.cicd.editor.job.image'))]}
              />
            </ProFormList>
          </Col>
        </>
      )}
    </DrawerForm>
  );
};
