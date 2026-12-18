/**
 * 修改配置：换模板版本、改变量、改跨栈引用，保存成一个新的修订。修订只是输入的快照，
 * 不动云上资源；勾选「保存后生成变更计划」会接着出一份计划，审批通过后才执行。
 */
import {
  DrawerForm,
  ProFormCheckbox,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { App, Col, Form } from 'antd';
import type React from 'react';
import { useEffect } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { submitProvisionPlan } from '@/services/provision/run';
import {
  saveProvisionRevision,
  setProvisionReferences,
} from '@/services/provision/stack';
import type {
  ProvisionReference,
  ProvisionStackDetail,
  ProvisionTemplateVersion,
} from '@/services/provision/typings';
import { useFormRules, useT } from '@/utils/i18n';
import {
  useProvisionTemplates,
  useVersionOptionLabel,
} from '../components/hooks';
import { PROVISION_LIMITS } from '../components/meta';
import { ReferencesField } from '../components/ReferencesField';
import { validateStatusOf } from '../components/templateMeta';
import { VariableFields } from '../components/VariableFields';
import {
  buildVariables,
  initialVarValues,
  type VarValues,
} from '../components/variables';

interface RevisionFormValues {
  templateVersionId: string;
  vars?: VarValues;
  references?: ProvisionReference[];
  note?: string;
  planNow?: boolean;
}

const sameRefs = (a: ProvisionReference[], b: ProvisionReference[]) => {
  const key = (list: ProvisionReference[]) =>
    list
      .map((r) => `${r.variable}|${r.sourceStackId}|${r.output}`)
      .sort()
      .join('\n');
  return key(a) === key(b);
};

export const RevisionDrawer: React.FC<{
  detail: ProvisionStackDetail;
  versions: ProvisionTemplateVersion[];
  /** 已登记引用的栈名（回显用） */
  knownStacks?: { value: string; label: string }[];
  /** 栈现在能不能生成计划（状态允许且没有在途的运行 / 计划）：决定「保存后生成变更计划」的缺省值 */
  canPlanNow?: boolean;
  onClose: () => void;
  onSaved: () => void;
}> = ({
  detail,
  versions,
  knownStacks,
  canPlanNow = true,
  onClose,
  onSaved,
}) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const [form] = Form.useForm<RevisionFormValues>();
  const versionLabel = useVersionOptionLabel();
  // 跨栈引用只能上层引用下层：按本栈模板的分层限制可引用的栈
  const templates = useProvisionTemplates();
  const fromLayer =
    templates.find((tpl) => tpl.id === detail.stack.templateId)?.spec.layer ??
    '';
  const { stack, latestRevision } = detail;
  const currentRefs = detail.references ?? [];
  const versionId = Form.useWatch('templateVersionId', form);
  const version = versions.find((v) => v.id === versionId);
  const baseVersionId = latestRevision?.templateVersionId;

  // 换了版本：已填的取值保留，新版本多出来的变量补上缺省值
  useEffect(() => {
    if (!version || version.id === baseVersionId) return;
    const defaults = initialVarValues(version.variables ?? []);
    form.setFieldValue('vars', {
      ...defaults,
      ...(form.getFieldValue('vars') as VarValues | undefined),
    });
  }, [version, baseVersionId, form]);

  return (
    <DrawerForm<RevisionFormValues>
      form={form}
      title={t('pages.provision.revision.edit.title', { name: stack.name })}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      colProps={{ span: 12 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={{
        templateVersionId: baseVersionId,
        vars: initialVarValues(
          versions.find((v) => v.id === baseVersionId)?.variables ?? [],
          latestRevision,
        ),
        references: currentRefs,
        planNow: canPlanNow,
      }}
      submitter={{
        searchConfig: { submitText: t('common.action.save') },
      }}
      onFinish={async (values) => {
        const variables = version?.variables ?? [];
        const references = values.references ?? [];
        const referenced = new Set(references.map((r) => r.variable));
        const { plain, secret } = buildVariables(
          variables.filter((v) => !referenced.has(v.name)),
          values.vars,
          latestRevision?.variables,
        );
        // 填了任何一个敏感变量，之前保存过的就都要重填（平台解不开已保存的取值）
        const saved = latestRevision?.sensitiveNames ?? [];
        const missing = saved.filter((name) => !(name in secret));
        if (Object.keys(secret).length > 0 && missing.length > 0) {
          message.error(
            t('pages.provision.revision.secretsIncomplete', {
              names: missing.join(', '),
            }),
          );
          return false;
        }
        try {
          if (!sameRefs(references, currentRefs)) {
            await setProvisionReferences(stack.id, references);
          }
          const { revision } = await saveProvisionRevision(stack.id, {
            templateVersionId: values.templateVersionId,
            variables: plain,
            ...(Object.keys(secret).length > 0
              ? { variablesSecret: secret }
              : {}),
            note: values.note?.trim() ?? '',
          });
          message.success(
            t('pages.provision.revision.saved', { seq: revision.seq }),
          );
          if (values.planNow) {
            try {
              const { run } = await submitProvisionPlan(stack.id, revision.id);
              history.push(`/provision/run/${run.id}`);
              return true;
            } catch {
              // 修订已保存，计划没发出去（请求层已提示）：留在详情页再发起
            }
          }
          onSaved();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormSelect
        name="templateVersionId"
        label={t('pages.provision.stack.templateVersion')}
        tooltip={t('pages.provision.revision.version.tooltip')}
        allowClear={false}
        options={versions.map((v) => ({
          value: v.id,
          label: versionLabel(v),
        }))}
        extra={
          version &&
          version.id !== baseVersionId &&
          validateStatusOf(version) !== 'passed'
            ? t('pages.provision.template.validate.notPassedHint')
            : undefined
        }
        rules={[rules.select(t('pages.provision.stack.templateVersion'))]}
      />
      <ProFormText
        name="note"
        label={t('pages.provision.revision.note')}
        rules={[rules.max(PROVISION_LIMITS.noteMax)]}
      />
      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.apply.section.variables')}
        </SectionTitle>
      </Col>
      <VariableFields
        variables={version?.variables}
        editing
        savedSecrets={latestRevision?.sensitiveNames}
        live={{ versionId: version?.id, stackId: stack.id }}
      />
      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.apply.section.references')}
        </SectionTitle>
        <div style={{ marginBottom: 16 }}>
          <ReferencesField
            variables={version?.variables}
            knownStacks={knownStacks}
            fromLayer={fromLayer}
          />
        </div>
      </Col>
      <ProFormCheckbox name="planNow" colProps={{ span: 24 }}>
        {t('pages.provision.revision.planNow')}
      </ProFormCheckbox>
    </DrawerForm>
  );
};
