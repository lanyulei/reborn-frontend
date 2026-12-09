/**
 * 新建 / 编辑发布单抽屉：选项目与环境 → 标题 / 说明 / 批间暂停 → 多行条目（应用、版本（按应用加载）、批号）。
 * 新建成功后进入发布单详情；编辑只允许草稿（整体替换条目）。
 */
import { PlusOutlined } from '@ant-design/icons';
import {
  DrawerForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { history, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Col,
  Flex,
  Form,
  InputNumber,
  Select,
  Typography,
} from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { shortSha } from '@/features/cicd/format';
import { useEnvironments, useProjectOptions } from '@/features/cicd/hooks';
import { EnvClassTag } from '@/features/cicd/tags';
import {
  listCicdApplications,
  listCicdVersions,
} from '@/services/cicd/application';
import {
  createCicdReleaseTrain,
  updateCicdReleaseTrain,
} from '@/services/cicd/train';
import type {
  CicdReleaseTrain,
  CicdReleaseTrainSpec,
} from '@/services/cicd/typingsTrain';
import {
  inputPlaceholder,
  useFormRules,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { randomUUID } from '@/utils/uuid';

/** 发布单条目上限（与 proto 一致） */
const ITEMS_MAX = 50;
const BATCH_MAX = 50;

interface ItemValue {
  appId?: string;
  versionId?: string;
  batch?: number;
}

interface Values {
  projectId: string;
  envId: string;
  title: string;
  description?: string;
  pauseBetween?: boolean;
  items: ItemValue[];
}

/** 某应用的版本下拉（按应用加载，换应用重新加载） */
const VersionSelect: React.FC<{
  appId?: string;
  value?: string;
  onChange?: (value?: string) => void;
  placeholder: string;
}> = ({ appId, value, onChange, placeholder }) => {
  const versions = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'train-drawer', 'versions', appId ?? ''],
    queryFn: async () =>
      (
        await listCicdVersions(
          appId ?? '',
          { page: 1, pageSize: 50 },
          { silent: true },
        )
      ).items ?? [],
    enabled: Boolean(appId),
  });
  return (
    <Select
      showSearch={{ optionFilterProp: 'label' }}
      placeholder={placeholder}
      disabled={!appId}
      loading={versions.isLoading}
      value={value}
      onChange={onChange}
      options={(versions.data ?? []).map((v) => ({
        value: v.id,
        label: `${v.name}${v.commitSha ? ` · ${shortSha(v.commitSha)}` : ''}${v.envs?.length ? ` · ${v.envs.join(', ')}` : ''}`,
      }))}
    />
  );
};

export const TrainDrawer: React.FC<{
  /** 编辑的草稿；null = 新建 */
  row: CicdReleaseTrain | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const projects = useProjectOptions();
  const [form] = Form.useForm<Values>();
  const projectId = Form.useWatch('projectId', form);
  const envs = useEnvironments(projectId);
  const apps = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'train-drawer', 'apps', projectId ?? ''],
    queryFn: async () =>
      (
        await listCicdApplications(
          { projectId, page: 1, pageSize: 100 },
          { silent: true },
        )
      ).items ?? [],
    enabled: Boolean(projectId),
  });

  const initial: Partial<Values> = row
    ? {
        projectId: row.projectId,
        envId: row.spec.envId,
        title: row.spec.title,
        description: row.spec.description,
        pauseBetween: row.spec.pauseBetween,
        items: row.spec.items.map((it) => ({
          appId: it.appId,
          versionId: it.versionId,
          batch: it.batch || 1,
        })),
      }
    : {
        // 只能看到一个项目时直接选中
        projectId: projects.length === 1 ? projects[0].id : undefined,
        pauseBetween: false,
        items: [{ batch: 1 }],
      };

  return (
    <DrawerForm<Values>
      form={form}
      title={
        row
          ? t('pages.cicd.train.edit.title', { title: row.spec.title })
          : t('pages.cicd.train.create')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={initial}
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdReleaseTrainSpec = {
          envId: values.envId,
          title: values.title.trim(),
          description: values.description?.trim() || undefined,
          pauseBetween: values.pauseBetween || undefined,
          items: values.items.map((it) => ({
            appId: it.appId ?? '',
            versionId: it.versionId ?? '',
            batch: it.batch ?? 1,
          })),
        };
        if (row) {
          await updateCicdReleaseTrain(row.id, spec);
          message.success(t('common.msg.saved'));
          onSaved();
          return true;
        }
        const { train } = await createCicdReleaseTrain({
          spec,
          requestId: randomUUID(),
        });
        message.success(t('common.msg.created'));
        onSaved();
        history.push(`/cicd/release-train/${train.id}`);
        return true;
      }}
    >
      <Col span={24}>
        <Alert
          type="info"
          showIcon
          title={t('pages.cicd.train.form.hint')}
          style={{ marginBottom: 16 }}
        />
      </Col>
      <ProFormSelect
        name="projectId"
        label={t('pages.cicd.common.project')}
        colProps={HALF}
        disabled={Boolean(row)}
        options={projects.map((p) => ({ value: p.id, label: p.name }))}
        fieldProps={{
          showSearch: true,
          optionFilterProp: 'label',
          onChange: () =>
            form.setFieldsValue({ envId: undefined, items: [{ batch: 1 }] }),
        }}
        rules={[rules.select(t('pages.cicd.common.project'))]}
      />
      <ProFormSelect
        name="envId"
        label={t('pages.cicd.release.column.env')}
        colProps={HALF}
        disabled={Boolean(row) || !projectId}
        options={envs.map((e) => ({
          value: e.id,
          label: (
            <Flex gap={6} align="center">
              {e.spec.name}
              <EnvClassTag envClass={e.spec.class} />
            </Flex>
          ),
        }))}
        rules={[rules.select(t('pages.cicd.release.column.env'))]}
      />
      <ProFormText
        name="title"
        label={t('pages.cicd.train.column.title')}
        colProps={FULL}
        rules={[
          rules.required(t('pages.cicd.train.column.title')),
          rules.max(128),
        ]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{ rows: 2, maxLength: 1024, showCount: true }}
      />
      <ProFormSwitch
        name="pauseBetween"
        label={t('pages.cicd.train.form.pauseBetween')}
        tooltip={t('pages.cicd.train.form.pauseBetween.tooltip')}
        colProps={HALF}
      />
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.train.items')}</SectionTitle>
        <Form.List
          name="items"
          rules={[
            {
              validator: (_, v: ItemValue[] | undefined) => {
                if (!v?.length)
                  return Promise.reject(
                    new Error(t('pages.cicd.train.items.required')),
                  );
                const ids = v.map((it) => it.appId).filter(Boolean);
                return new Set(ids).size === ids.length
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(t('pages.cicd.train.items.duplicateApp')),
                    );
              },
            },
          ]}
        >
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map((field) => (
                <Flex
                  key={field.key}
                  gap={8}
                  align="flex-start"
                  style={{ marginBottom: 8 }}
                >
                  <Form.Item
                    name={[field.name, 'appId']}
                    rules={[rules.select(t('pages.cicd.release.column.app'))]}
                    style={{ flex: 1, marginBottom: 0 }}
                  >
                    <Select
                      showSearch={{ optionFilterProp: 'label' }}
                      placeholder={t('pages.cicd.release.column.app')}
                      disabled={!projectId}
                      loading={apps.isLoading}
                      options={(apps.data ?? []).map((a) => ({
                        value: a.id,
                        label: a.spec.name,
                      }))}
                      onChange={() =>
                        form.setFieldValue(
                          ['items', field.name, 'versionId'],
                          undefined,
                        )
                      }
                    />
                  </Form.Item>
                  <Form.Item
                    noStyle
                    shouldUpdate={(a: Values, b: Values) =>
                      a.items?.[field.name]?.appId !==
                      b.items?.[field.name]?.appId
                    }
                  >
                    {({ getFieldValue }) => (
                      <Form.Item
                        name={[field.name, 'versionId']}
                        rules={[
                          rules.select(t('pages.cicd.release.column.version')),
                        ]}
                        style={{ flex: 1, marginBottom: 0 }}
                      >
                        <VersionSelect
                          appId={getFieldValue(['items', field.name, 'appId'])}
                          placeholder={t('pages.cicd.release.column.version')}
                        />
                      </Form.Item>
                    )}
                  </Form.Item>
                  <Form.Item
                    name={[field.name, 'batch']}
                    rules={[rules.required(t('pages.cicd.train.column.batch'))]}
                    style={{ width: 110, marginBottom: 0 }}
                  >
                    <InputNumber
                      placeholder={inputPlaceholder()}
                      min={1}
                      max={BATCH_MAX}
                      precision={0}
                      style={{ width: '100%' }}
                      prefix={t('pages.cicd.train.batchPrefix')}
                    />
                  </Form.Item>
                  <Button
                    type="text"
                    danger
                    disabled={fields.length <= 1}
                    onClick={() => remove(field.name)}
                  >
                    {t('common.action.delete')}
                  </Button>
                </Flex>
              ))}
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                disabled={fields.length >= ITEMS_MAX}
                onClick={() => add({ batch: 1 })}
              >
                {t('pages.cicd.train.items.add')}
              </Button>
              <Form.ErrorList errors={errors} />
              <div style={{ marginTop: 8 }}>
                <Typography.Text type="secondary">
                  {t('pages.cicd.train.items.hint')}
                </Typography.Text>
              </div>
            </>
          )}
        </Form.List>
      </Col>
    </DrawerForm>
  );
};
