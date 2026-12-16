/**
 * 申请资源：选模板与版本、云账号与地域，填变量，新建一个资源栈。
 * 建栈只是登记，不动云上资源；勾选「创建后生成变更计划」会接着出一份计划，审批通过后才真正创建。
 */
import { PageContainer } from '@ant-design/pro-components';
import { history, useModel, useQuery } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Checkbox,
  Col,
  Flex,
  Form,
  Input,
  Row,
  Select,
  Switch,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { UserSelect } from '@/components/UserSelect';
import { submitProvisionPlan } from '@/services/provision/run';
import { createProvisionStack } from '@/services/provision/stack';
import { listProvisionTemplateVersions } from '@/services/provision/template';
import {
  PROVISION_TIERS,
  type ProvisionReference,
  type ProvisionTemplateVersion,
  type ProvisionTier,
} from '@/services/provision/typings';
import { useFormRules, useOptions, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  fetchProvisionUsers,
  useProvisionAccounts,
  useProvisionTemplates,
} from '../components/hooks';
import { PROVISION_LIMITS, REGION_REGEX, TIER_META } from '../components/meta';
import { ReferencesField } from '../components/ReferencesField';
import { VariableFields } from '../components/VariableFields';
import {
  buildVariables,
  initialVarValues,
  type VarValues,
} from '../components/variables';

interface ApplyFormValues {
  name: string;
  description?: string;
  templateId: string;
  templateVersionId: string;
  accountId: string;
  region: string;
  env?: string;
  production?: boolean;
  tier: ProvisionTier;
  ownerUser: string;
  destroyProtect?: boolean;
  vars?: VarValues;
  references?: ProvisionReference[];
  note?: string;
  planNow?: boolean;
}

const NO_VERSIONS: ProvisionTemplateVersion[] = [];

const ProvisionApplyPage: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const [form] = Form.useForm<ApplyFormValues>();
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser;
  const templates = useProvisionTemplates();
  const accounts = useProvisionAccounts();
  const tierOptions = useOptions(TIER_META, PROVISION_TIERS);
  const [submitting, setSubmitting] = useState(false);

  const templateId = Form.useWatch('templateId', form);
  const versionId = Form.useWatch('templateVersionId', form);
  const production = Form.useWatch('production', form);

  const { data: versions = NO_VERSIONS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-versions', templateId],
    enabled: Boolean(templateId),
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionTemplateVersions(
          templateId ?? '',
          { page, pageSize },
          { silent: true },
        ),
      ).catch(() => NO_VERSIONS),
  });
  const version = versions.find((v) => v.id === versionId);

  // 换了模板：缺省选最新的版本
  useEffect(() => {
    if (!templateId) return;
    if (
      !versions.some((v) => v.id === form.getFieldValue('templateVersionId'))
    ) {
      form.setFieldValue('templateVersionId', versions[0]?.id);
    }
  }, [templateId, versions, form]);

  // 生产环境的栈「禁止销毁」恒为打开
  useEffect(() => {
    if (production) form.setFieldValue('destroyProtect', true);
  }, [production, form]);

  // 换了版本：变量回到这个版本的缺省值
  useEffect(() => {
    form.setFieldValue(
      'vars',
      version ? initialVarValues(version.variables ?? []) : {},
    );
    form.setFieldValue('references', []);
  }, [version, form]);

  const templateOptions = useMemo(
    () =>
      templates
        .filter((tpl) => tpl.spec.enabled)
        .map((tpl) => ({
          value: tpl.id,
          label: tpl.spec.name,
          title: tpl.spec.description,
        })),
    [templates],
  );
  const accountOptions = useMemo(
    () =>
      accounts.map((a) => ({
        value: a.id,
        label: `${a.spec.name}（${a.spec.provider}）`,
        // 与派发前的复核一致：生产环境的栈要求账号允许生产，或写凭据可撤销
        disabled:
          production && !a.spec.allowProduction && !a.spec.writeFenceable,
      })),
    [accounts, production],
  );

  const submit = async (values: ApplyFormValues) => {
    const variables = version?.variables ?? [];
    const referenced = new Set(
      (values.references ?? []).map((r) => r.variable),
    );
    const { plain, secret } = buildVariables(
      variables.filter((v) => !referenced.has(v.name)),
      values.vars,
    );
    setSubmitting(true);
    try {
      const { stack } = await createProvisionStack({
        name: values.name.trim(),
        description: values.description?.trim() ?? '',
        templateId: values.templateId,
        templateVersionId: values.templateVersionId,
        accountId: values.accountId,
        region: values.region.trim(),
        env: values.env?.trim() ?? '',
        production: values.production ?? false,
        tier: values.tier,
        ownerUser: values.ownerUser,
        destroyProtect: values.production
          ? true
          : (values.destroyProtect ?? false),
        variables: plain,
        variablesSecret: secret,
        references: values.references ?? [],
        note: values.note?.trim() ?? '',
      });
      message.success(t('pages.provision.apply.created'));
      if (values.planNow) {
        try {
          const { run } = await submitProvisionPlan(stack.id);
          history.push(`/provision/run/${run.id}`);
          return;
        } catch {
          // 栈已建好，计划没发出去（请求层已提示）：进详情页再发起
        }
      }
      history.push(`/provision/stack/${stack.id}`);
    } catch {
      // 失败由请求层提示
    } finally {
      setSubmitting(false);
    }
  };

  const label = (id: string) => t(`pages.provision.${id}`);

  return (
    <PageContainer title={false}>
      <Card variant="outlined">
        <Form<ApplyFormValues>
          form={form}
          layout="vertical"
          style={{ maxWidth: 960 }}
          initialValues={{
            tier: 'standard',
            ownerUser: me?.id,
            destroyProtect: true,
            planNow: true,
          }}
          onFinish={(values) => void submit(values)}
        >
          <SectionTitle style={{ marginTop: 0 }}>
            {label('apply.section.template')}
          </SectionTitle>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="templateId"
                label={label('stack.column.template')}
                rules={[rules.select(label('stack.column.template'))]}
              >
                <Select
                  showSearch={{ optionFilterProp: 'label' }}
                  options={templateOptions}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="templateVersionId"
                label={label('stack.templateVersion')}
                rules={[rules.select(label('stack.templateVersion'))]}
              >
                <Select
                  disabled={!templateId}
                  notFoundContent={label('apply.noVersion')}
                  options={versions.map((v) => ({
                    value: v.id,
                    label: v.note ? `${v.label} · ${v.note}` : v.label,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <SectionTitle>{label('apply.section.basic')}</SectionTitle>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label={label('common.name')}
                tooltip={label('apply.name.tooltip')}
                rules={[
                  rules.required(label('common.name')),
                  rules.max(PROVISION_LIMITS.nameMax),
                ]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="ownerUser"
                label={label('stack.column.owner')}
                rules={[rules.select(label('stack.column.owner'))]}
              >
                <UserSelect
                  fetchUsers={fetchProvisionUsers}
                  knownUsers={
                    me ? [{ id: me.id, label: me.nickname || me.username }] : []
                  }
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="production"
                label={label('stack.production')}
                tooltip={label('apply.production.tooltip')}
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="destroyProtect"
                label={label('stack.column.destroyProtect')}
                tooltip={label('stack.destroyProtect.tooltip')}
                valuePropName="checked"
              >
                <Switch disabled={production} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="tier"
                label={label('stack.tier')}
                tooltip={label('stack.tier.tooltip')}
              >
                <Select options={tierOptions} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="accountId"
                label={label('stack.column.account')}
                tooltip={label('apply.account.tooltip')}
                rules={[rules.select(label('stack.column.account'))]}
              >
                <Select
                  showSearch={{ optionFilterProp: 'label' }}
                  options={accountOptions}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="region"
                label={label('stack.column.region')}
                tooltip={label('apply.region.tooltip')}
                rules={[
                  rules.required(label('stack.column.region')),
                  {
                    pattern: REGION_REGEX,
                    message: label('apply.region.rule'),
                  },
                ]}
              >
                <Input placeholder="cn-hangzhou" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="env"
                label={label('stack.column.env')}
                rules={[rules.max(PROVISION_LIMITS.envMax)]}
              >
                <Input placeholder="prod / staging / dev" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="description"
                label={label('common.description')}
                rules={[rules.max(PROVISION_LIMITS.descriptionMax)]}
              >
                <Input.TextArea rows={2} />
              </Form.Item>
            </Col>
          </Row>

          {version && (
            <>
              <SectionTitle>{label('apply.section.variables')}</SectionTitle>
              <Row gutter={16}>
                <VariableFields variables={version.variables} />
              </Row>
              <SectionTitle>{label('apply.section.references')}</SectionTitle>
              <div style={{ marginBottom: 16 }}>
                <ReferencesField variables={version.variables} />
              </div>
            </>
          )}

          <Form.Item
            name="note"
            label={label('revision.note')}
            rules={[rules.max(PROVISION_LIMITS.noteMax)]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="planNow" valuePropName="checked">
            <Checkbox>{label('apply.planNow')}</Checkbox>
          </Form.Item>
          <Flex gap={8}>
            <Button type="primary" htmlType="submit" loading={submitting}>
              {label('apply.submit')}
            </Button>
            <Button onClick={() => history.push('/provision/stack')}>
              {t('common.action.cancel')}
            </Button>
          </Flex>
        </Form>
      </Card>
    </PageContainer>
  );
};

export default ProvisionApplyPage;
