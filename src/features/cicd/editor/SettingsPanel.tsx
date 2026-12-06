/**
 * 「触发与设置」面板：流水线名称、触发规则（推送 / 标签 / 合并请求 / 定时 / 手动参数）、并发、变量、超时。
 * 表单即改即生效（onValuesChange → 模型 → YAML）；外部重新推导模型时按 key 重建表单。
 */
import {
  ProForm,
  ProFormDependency,
  ProFormList,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { Col, Collapse, Form } from 'antd';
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
import { useT } from '@/utils/i18n';
import { CICD_LIMITS, VAR_NAME_REGEX } from '../meta';
import { useCicdStyles } from '../styles';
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

const SettingsForm: React.FC<{
  value: EditorSettings;
  disabled?: boolean;
  onChange: (settings: EditorSettings) => void;
}> = ({ value, disabled, onChange }) => {
  const t = useT();
  const durationRule = useDurationRule();
  const tags = {
    mode: 'tags' as const,
    fieldProps: { tokenSeparators: [','] },
  };
  return (
    <ProForm<Values>
      grid
      rowProps={{ gutter: 16 }}
      submitter={false}
      disabled={disabled}
      initialValues={toValues(value)}
      onValuesChange={(_, all) => onChange(fromValues(all))}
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
    </ProForm>
  );
};

export const SettingsPanel: React.FC<{
  value: EditorSettings;
  /** 外部重新推导模型时递增：重建表单 */
  version: number;
  disabled?: boolean;
  onChange: (settings: EditorSettings) => void;
}> = ({ value, version, disabled, onChange }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const triggers: string[] = [];
  if (value.on?.push) triggers.push(t('pages.cicd.editor.trigger.push'));
  if (value.on?.tag) triggers.push(t('pages.cicd.editor.trigger.tag'));
  if (value.on?.merge_request) triggers.push(t('pages.cicd.editor.trigger.mr'));
  if (value.on?.schedule?.length)
    triggers.push(t('pages.cicd.editor.trigger.schedule'));
  if (value.on?.manual) triggers.push(t('pages.cicd.editor.trigger.manual'));
  return (
    <Collapse
      size="small"
      style={{ marginBottom: 12 }}
      items={[
        {
          key: 'settings',
          label: (
            <span>
              {t('pages.cicd.editor.settings')}
              <span className={styles.hint} style={{ marginInlineStart: 8 }}>
                {triggers.join(' / ') || t('pages.cicd.pipeline.trigger.none')}
              </span>
            </span>
          ),
          children: (
            <SettingsForm
              key={version}
              value={value}
              disabled={disabled}
              onChange={onChange}
            />
          ),
        },
      ]}
    />
  );
};
