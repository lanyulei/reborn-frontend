/**
 * 「触发与设置」抽屉：流水线名称、触发规则（推送 / 标签 / 合并请求 / 定时 / 手动参数）、并发、变量、超时。
 * 由画布首列的「触发」节点打开，与作业抽屉同样的交互：保存时才写回模型，取消 / 关闭不改动。
 */
import {
  DrawerForm,
  ProForm,
  ProFormDependency,
  ProFormList,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { Col, Form } from 'antd';
import type React from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import type { ManualInputJson } from '@/services/cicd/typings';
import { useSubmitter, useT } from '@/utils/i18n';
import { CICD_LIMITS, VAR_NAME_REGEX } from '../meta';
import {
  type EditorSettings,
  formatDurationSpec,
  parseDurationSpec,
} from './model';
import { useDurationRule } from './StepDrawer';

interface Values {
  name?: string;
  pushOn: boolean;
  pushBranches?: string[];
  pushPaths?: string[];
  pushIgnore?: string[];
  tagOn: boolean;
  tagTags?: string[];
  mrOn: boolean;
  mrBranches?: string[];
  mrDraft: boolean;
  schedule: { cron?: string; tz?: string; branch?: string }[];
  manualOn: boolean;
  inputs: ManualInputJson[];
  group?: string;
  cancel: boolean;
  variables: KeyValue[];
  timeout?: string;
}

const INPUT_TYPES = ['string', 'text', 'int', 'bool', 'enum'];

const toValues = (s: EditorSettings): Values => ({
  name: s.name,
  pushOn: Boolean(s.on?.push),
  pushBranches: s.on?.push?.branches,
  pushPaths: s.on?.push?.paths,
  pushIgnore: s.on?.push?.ignore_paths,
  tagOn: Boolean(s.on?.tag),
  tagTags: s.on?.tag?.tags,
  mrOn: Boolean(s.on?.merge_request),
  mrBranches: s.on?.merge_request?.branches ?? s.on?.merge_request?.targets,
  mrDraft: s.on?.merge_request?.draft ?? false,
  schedule: s.on?.schedule ?? [],
  manualOn: Boolean(s.on?.manual),
  inputs: (s.on?.manual?.inputs ?? []).map((i) => ({
    ...i,
    type: i.type || 'string',
  })),
  group: s.concurrency?.group,
  cancel: s.concurrency?.cancel_in_progress ?? false,
  variables: recordToKv(s.variables),
  timeout: formatDurationSpec(s.timeout_s),
});

const fromValues = (v: Values): EditorSettings => ({
  name: v.name?.trim() || undefined,
  on: {
    push: v.pushOn
      ? {
          branches: v.pushBranches,
          paths: v.pushPaths,
          ignore_paths: v.pushIgnore,
        }
      : undefined,
    tag: v.tagOn ? { tags: v.tagTags } : undefined,
    merge_request: v.mrOn
      ? { branches: v.mrBranches, draft: v.mrDraft || undefined }
      : undefined,
    schedule: (v.schedule ?? [])
      .filter((s) => s?.cron?.trim())
      .map((s) => ({
        cron: s.cron?.trim() ?? '',
        tz: s.tz?.trim() || undefined,
        branch: s.branch?.trim() || undefined,
      })),
    manual: v.manualOn
      ? {
          inputs: (v.inputs ?? [])
            .filter((i) => i?.code?.trim())
            .map((i) => ({
              ...i,
              code: i.code.trim(),
              options: i.type === 'enum' ? i.options : undefined,
            })),
        }
      : undefined,
  },
  concurrency: v.group?.trim()
    ? { group: v.group.trim(), cancel_in_progress: v.cancel || undefined }
    : undefined,
  variables: v.variables?.length ? kvToRecord(v.variables) : undefined,
  timeout_s: parseDurationSpec(v.timeout) || undefined,
});

export const SettingsPanel: React.FC<{
  value: EditorSettings;
  disabled?: boolean;
  /** 是否打开（由画布的「触发」节点控制） */
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (settings: EditorSettings) => void;
}> = ({ value, disabled, open, onOpenChange, onChange }) => {
  const t = useT();
  const durationRule = useDurationRule();
  const submitter = useSubmitter();
  const tags = {
    mode: 'tags' as const,
    fieldProps: { tokenSeparators: [','] },
  };
  return (
    <DrawerForm<Values>
      title={t('pages.cicd.editor.settings')}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open={open}
      onOpenChange={onOpenChange}
      drawerProps={{ destroyOnHidden: true }}
      disabled={disabled}
      submitter={disabled ? false : submitter.save}
      initialValues={toValues(value)}
      onFinish={async (values) => {
        onChange(fromValues(values));
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.editor.settings.name')}
        tooltip={t('pages.cicd.editor.settings.name.tooltip')}
        colProps={HALF}
        fieldProps={{ maxLength: 64 }}
      />
      <ProFormText
        name="timeout"
        label={t('pages.cicd.editor.settings.timeout')}
        tooltip={t('pages.cicd.editor.duration.tooltip')}
        colProps={HALF}
        placeholder="2h"
        rules={[durationRule]}
      />

      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.cicd.pipeline.triggers')}
        </SectionTitle>
      </Col>
      <ProFormSwitch
        name="pushOn"
        label={t('pages.cicd.editor.trigger.push')}
        colProps={HALF}
      />
      <ProFormDependency name={['pushOn']}>
        {({ pushOn }) =>
          pushOn ? (
            <>
              <ProFormSelect
                name="pushBranches"
                label={t('pages.cicd.editor.trigger.branches')}
                tooltip={t('pages.cicd.editor.trigger.globs.tooltip')}
                colProps={HALF}
                {...tags}
              />
              <ProFormSelect
                name="pushPaths"
                label={t('pages.cicd.editor.trigger.paths')}
                colProps={HALF}
                {...tags}
              />
              <ProFormSelect
                name="pushIgnore"
                label={t('pages.cicd.editor.trigger.ignorePaths')}
                colProps={HALF}
                {...tags}
              />
            </>
          ) : null
        }
      </ProFormDependency>
      <ProFormSwitch
        name="tagOn"
        label={t('pages.cicd.editor.trigger.tag')}
        colProps={HALF}
      />
      <ProFormDependency name={['tagOn']}>
        {({ tagOn }) =>
          tagOn ? (
            <ProFormSelect
              name="tagTags"
              label={t('pages.cicd.editor.trigger.tags')}
              tooltip={t('pages.cicd.editor.trigger.globs.tooltip')}
              colProps={HALF}
              {...tags}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormSwitch
        name="mrOn"
        label={t('pages.cicd.editor.trigger.mr')}
        colProps={HALF}
      />
      <ProFormDependency name={['mrOn']}>
        {({ mrOn }) =>
          mrOn ? (
            <>
              <ProFormSelect
                name="mrBranches"
                label={t('pages.cicd.editor.trigger.mrBranches')}
                colProps={HALF}
                {...tags}
              />
              <ProFormSwitch
                name="mrDraft"
                label={t('pages.cicd.editor.trigger.mrDraft')}
                colProps={HALF}
              />
            </>
          ) : null
        }
      </ProFormDependency>
      <ProFormList
        name="schedule"
        label={t('pages.cicd.editor.trigger.schedule')}
        colProps={FULL}
        max={10}
        creatorButtonProps={{
          creatorButtonText: t('pages.cicd.editor.trigger.schedule.add'),
        }}
        copyIconProps={false}
      >
        <ProFormText
          name="cron"
          placeholder="0 2 * * *"
          width="sm"
          rules={[{ required: true, message: 'cron' }]}
        />
        <ProFormText name="tz" placeholder="Asia/Shanghai" width="sm" />
        <ProFormText
          name="branch"
          placeholder={t('pages.cicd.editor.trigger.branch')}
          width="sm"
        />
      </ProFormList>
      <ProFormSwitch
        name="manualOn"
        label={t('pages.cicd.editor.trigger.manual')}
        tooltip={t('pages.cicd.editor.trigger.manual.tooltip')}
        colProps={FULL}
      />
      <ProFormDependency name={['manualOn']}>
        {({ manualOn }) =>
          manualOn ? (
            <ProFormList
              name="inputs"
              label={t('pages.cicd.editor.trigger.inputs')}
              colProps={FULL}
              max={20}
              creatorButtonProps={{
                creatorButtonText: t('pages.cicd.editor.trigger.inputs.add'),
              }}
              copyIconProps={false}
              creatorRecord={{ type: 'string' }}
            >
              <ProForm.Group>
                <ProFormText
                  name="code"
                  placeholder={t('pages.cicd.editor.trigger.input.code')}
                  width="xs"
                  rules={[
                    {
                      required: true,
                      pattern: VAR_NAME_REGEX,
                      message: t('pages.cicd.editor.trigger.input.code'),
                    },
                  ]}
                />
                <ProFormText
                  name="name"
                  placeholder={t('pages.cicd.common.name')}
                  width="xs"
                />
                <ProFormSelect
                  name="type"
                  width="xs"
                  allowClear={false}
                  options={INPUT_TYPES.map((v) => ({ value: v, label: v }))}
                />
                <ProFormSwitch
                  name="required"
                  label={t('pages.cicd.editor.trigger.input.required')}
                />
                <ProFormText
                  name="default"
                  placeholder={t('pages.cicd.editor.trigger.input.default')}
                  width="xs"
                />
                <ProFormDependency name={['type']}>
                  {({ type }) =>
                    type === 'enum' ? (
                      <ProFormSelect
                        name="options"
                        placeholder={t(
                          'pages.cicd.editor.trigger.input.options',
                        )}
                        width="sm"
                        {...tags}
                      />
                    ) : null
                  }
                </ProFormDependency>
              </ProForm.Group>
            </ProFormList>
          ) : null
        }
      </ProFormDependency>

      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.cicd.editor.settings.concurrency')}
        </SectionTitle>
      </Col>
      <ProFormText
        name="group"
        label={t('pages.cicd.editor.settings.group')}
        tooltip={t('pages.cicd.editor.settings.group.tooltip')}
        colProps={HALF}
        placeholder="${PIPELINE}-${REF}"
        fieldProps={{ maxLength: 128 }}
      />
      <ProFormSwitch
        name="cancel"
        label={t('pages.cicd.editor.settings.cancelInProgress')}
        colProps={HALF}
      />

      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.cicd.common.variables')}
        </SectionTitle>
        <Form.Item
          name="variables"
          rules={[
            {
              validator: (_, rows: KeyValue[] | undefined) =>
                validateKeyValues(rows, {
                  keyPattern: VAR_NAME_REGEX,
                  keyMax: 128,
                  valueMax: 4096,
                })
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(t('pages.cicd.variables.invalid')),
                    ),
            },
          ]}
        >
          <KeyValueEditor
            max={CICD_LIMITS.variablesMax}
            keyPlaceholder="KEY"
            valuePlaceholder="value"
            addText={t('pages.cicd.variables.add')}
          />
        </Form.Item>
      </Col>
    </DrawerForm>
  );
};

/** 已开启的触发方式（推送 / 标签 / 合并请求 / 定时 / 手动）的文案 */
export const useTriggerLabels = (value: EditorSettings): string[] => {
  const t = useT();
  const triggers: string[] = [];
  if (value.on?.push) triggers.push(t('pages.cicd.editor.trigger.push'));
  if (value.on?.tag) triggers.push(t('pages.cicd.editor.trigger.tag'));
  if (value.on?.merge_request) triggers.push(t('pages.cicd.editor.trigger.mr'));
  if (value.on?.schedule?.length)
    triggers.push(t('pages.cicd.editor.trigger.schedule'));
  if (value.on?.manual) triggers.push(t('pages.cicd.editor.trigger.manual'));
  return triggers;
};
