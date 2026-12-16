/**
 * 发布模板版本：一组 OpenTofu 文件 + 表单变量的定义 + 允许的 provider。版本一经发布不可修改；
 * 缺省带出上一个版本的内容，在它的基础上改。后端会做静态检查（文件名、变量、provider、禁用的写法），
 * 不通过时原样提示原因。
 */
import {
  DeleteOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  DrawerForm,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  App,
  Button,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Select,
  Spin,
} from 'antd';
import type React from 'react';
import { useRef } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import {
  createProvisionTemplateVersion,
  getProvisionTemplateVersion,
} from '@/services/provision/template';
import type {
  ProvisionTemplate,
  ProvisionTemplateVersion,
  ProvisionVariable,
  ProvisionVariableType,
} from '@/services/provision/typings';
import { PROVISION_VARIABLE_TYPES } from '@/services/provision/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  PLATFORM_VARIABLES,
  PROVISION_LIMITS,
  VARIABLE_NAME_REGEX,
  VARIABLE_TYPE_META,
  VERSION_LABEL_REGEX,
} from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { literalText } from '../components/variables';

interface FileRow {
  path: string;
  content: string;
}

interface VariableRow {
  name: string;
  type: ProvisionVariableType;
  label?: string;
  help?: string;
  flags?: ('required' | 'sensitive' | 'immutable')[];
  /** 缺省值：文本直接写，数字 / 开关 / 列表 / 映射按 JSON 写 */
  defaultText?: string;
  /** 候选项：一行一个，「显示名=取值」或只写取值 */
  optionsText?: string;
}

interface VersionFormValues {
  label: string;
  note?: string;
  files: FileRow[];
  variables?: VariableRow[];
  providers: string[];
  protectedTypes?: string[];
}

const PROVIDER_REGEX = /^[a-z0-9.-]+\/[a-z0-9-]+\/[a-z0-9-]+$/;
const TYPE_REGEX = /^[a-z][a-z0-9_]{1,127}$/;
const FILE_MAX = 200;
const INITIAL_MAIN = `variable "platform_tags" {
  type = map(string)
}

variable "platform_region" {
  type = string
}
`;

/** 表单里写的文本 → JSON 字面量 */
const toLiteral = (type: ProvisionVariableType, text: string): string =>
  type === 'string' ? JSON.stringify(text) : text.trim();

const fromLiteral = (type: ProvisionVariableType, literal?: string): string =>
  type === 'string' ? literalText(literal) : (literal ?? '');

const toRows = (version?: ProvisionTemplateVersion): VersionFormValues => ({
  label: '',
  files: version
    ? Object.entries(version.files ?? {})
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([path, content]) => ({ path, content }))
    : [{ path: 'main.tf', content: INITIAL_MAIN }],
  variables: (version?.variables ?? []).map((v) => ({
    name: v.name,
    type: v.type,
    label: v.label,
    help: v.help,
    flags: (['required', 'sensitive', 'immutable'] as const).filter(
      (flag) => v[flag],
    ),
    defaultText: fromLiteral(v.type, v.defaultValue),
    optionsText: (v.options ?? [])
      .map((o) => {
        const value = fromLiteral(v.type, o.value);
        return o.label && o.label !== value ? `${o.label}=${value}` : value;
      })
      .join('\n'),
  })),
  providers: version?.providers ?? [],
  protectedTypes: version?.protectedTypes ?? [],
});

const toVariables = (rows?: VariableRow[]): ProvisionVariable[] =>
  (rows ?? []).map((row) => ({
    name: row.name.trim(),
    type: row.type,
    label: row.label?.trim() ?? '',
    help: row.help?.trim() ?? '',
    required: row.flags?.includes('required') ?? false,
    sensitive: row.flags?.includes('sensitive') ?? false,
    immutable: row.flags?.includes('immutable') ?? false,
    defaultValue: row.defaultText?.trim()
      ? toLiteral(row.type, row.defaultText)
      : '',
    options: (row.optionsText ?? '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const at = line.indexOf('=');
        const label = at > 0 ? line.slice(0, at).trim() : '';
        const value = at > 0 ? line.slice(at + 1).trim() : line;
        return { label, value: toLiteral(row.type, value) };
      }),
  }));

export const VersionForm: React.FC<{
  template: ProvisionTemplate;
  /** 上一个版本：带出它的内容作为起点 */
  baseId?: string;
  onClose: () => void;
  onSaved: () => void;
}> = ({ template, baseId, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const { styles } = useProvisionStyles();
  const typeOptions = useOptions(VARIABLE_TYPE_META, PROVISION_VARIABLE_TYPES);
  const fileInput = useRef<HTMLInputElement>(null);
  const [form] = Form.useForm<VersionFormValues>();

  const { data: base, isLoading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-version', baseId],
    enabled: Boolean(baseId),
    queryFn: () =>
      getProvisionTemplateVersion(baseId ?? '')
        .then((result) => result.version)
        .catch(() => undefined),
  });

  const addLocalFiles = async (list: FileList | null) => {
    if (!list?.length) return;
    const added = await Promise.all(
      [...list].map(async (file) => ({
        path: file.name,
        content: await file.text(),
      })),
    );
    const current =
      (form.getFieldValue('files') as FileRow[] | undefined) ?? [];
    const names = new Set(added.map((file) => file.path));
    form.setFieldValue(
      'files',
      [...current.filter((file) => !names.has(file.path)), ...added].slice(
        0,
        FILE_MAX,
      ),
    );
  };

  const tagRule = (pattern: RegExp, messageId: string) => ({
    validator: async (_: unknown, value?: string[]) => {
      if ((value ?? []).every((item) => pattern.test(item))) return;
      throw new Error(t(messageId));
    },
  });

  return (
    <DrawerForm<VersionFormValues>
      // 上一个版本的内容回来之后重建表单，初始值才会生效
      key={base?.id ?? 'blank'}
      form={form}
      title={t('pages.provision.template.version.create.title', {
        name: template.spec.name,
      })}
      width={960}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={toRows(base)}
      submitter={{
        searchConfig: {
          submitText: t('pages.provision.template.version.publish'),
          resetText: submitter.save.searchConfig.resetText,
        },
      }}
      onFinish={async (values) => {
        try {
          await createProvisionTemplateVersion(template.id, {
            label: values.label.trim(),
            note: values.note?.trim() ?? '',
            files: Object.fromEntries(
              values.files.map((file) => [
                file.path.trim(),
                file.content ?? '',
              ]),
            ),
            variables: toVariables(values.variables),
            providers: values.providers,
            protectedTypes: values.protectedTypes ?? [],
          });
          message.success(t('pages.provision.template.version.published'));
          onSaved();
          return true;
        } catch {
          return false;
        }
      }}
    >
      {isLoading && (
        <Col span={24}>
          <Spin />
        </Col>
      )}
      <ProFormText
        name="label"
        label={t('pages.provision.template.version.label')}
        tooltip={t('pages.provision.template.version.label.tooltip')}
        colProps={HALF}
        placeholder="1.0.0"
        rules={[
          rules.required(t('pages.provision.template.version.label')),
          {
            pattern: VERSION_LABEL_REGEX,
            message: t('pages.provision.template.version.label.rule'),
          },
        ]}
      />
      <ProFormText
        name="note"
        label={t('pages.provision.template.version.note')}
        colProps={HALF}
        rules={[rules.max(PROVISION_LIMITS.noteMax)]}
      />
      <ProFormSelect
        name="providers"
        label={t('pages.provision.template.version.providers')}
        tooltip={t('pages.provision.template.version.providers.tooltip')}
        colProps={FULL}
        mode="tags"
        placeholder="registry.opentofu.org/hashicorp/random"
        fieldProps={{ maxCount: 20, open: false, suffixIcon: null }}
        rules={[
          {
            required: true,
            type: 'array',
            message: t('common.validation.required', {
              label: t('pages.provision.template.version.providers'),
            }),
          },
          tagRule(
            PROVIDER_REGEX,
            'pages.provision.template.version.providers.rule',
          ),
        ]}
      />
      <ProFormSelect
        name="protectedTypes"
        label={t('pages.provision.template.version.protectedTypes')}
        tooltip={t('pages.provision.template.version.protectedTypes.tooltip')}
        colProps={FULL}
        mode="tags"
        fieldProps={{ maxCount: 100, open: false, suffixIcon: null }}
        rules={[
          tagRule(
            TYPE_REGEX,
            'pages.provision.template.version.protectedTypes.rule',
          ),
        ]}
      />

      <Col span={24}>
        <SectionTitle>
          {t('pages.provision.template.version.files')}
        </SectionTitle>
        <div className={styles.hint} style={{ marginBottom: 12 }}>
          {t('pages.provision.template.version.files.hint')}
        </div>
        <Form.List
          name="files"
          rules={[
            {
              validator: async (_, value?: FileRow[]) => {
                const paths = (value ?? []).map((file) => file?.path?.trim());
                if (paths.length === 0) {
                  throw new Error(
                    t('pages.provision.template.version.files.required'),
                  );
                }
                if (new Set(paths).size !== paths.length) {
                  throw new Error(
                    t('pages.provision.template.version.files.duplicate'),
                  );
                }
              },
            },
          ]}
        >
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map((field) => (
                <div key={field.key} className={styles.itemCard}>
                  <div className={styles.row}>
                    <Form.Item
                      name={[field.name, 'path']}
                      style={{ flex: 1, marginBottom: 0 }}
                      rules={[
                        rules.required(
                          t('pages.provision.template.version.files.path'),
                        ),
                        rules.max(255),
                      ]}
                    >
                      <Input
                        className={styles.codeInput}
                        placeholder={t(
                          'pages.provision.template.version.files.path',
                        )}
                      />
                    </Form.Item>
                    <Button
                      type="text"
                      icon={<DeleteOutlined />}
                      aria-label={t('common.action.remove')}
                      onClick={() => remove(field.name)}
                    />
                  </div>
                  <Form.Item name={[field.name, 'content']}>
                    <Input.TextArea
                      className={styles.codeInput}
                      autoSize={{ minRows: 4, maxRows: 24 }}
                      spellCheck={false}
                    />
                  </Form.Item>
                </div>
              ))}
              <Form.ErrorList errors={errors} />
              <Row gutter={8} style={{ marginBottom: 16 }}>
                <Col>
                  <Button
                    icon={<PlusOutlined />}
                    disabled={fields.length >= FILE_MAX}
                    onClick={() => add({ path: '', content: '' })}
                  >
                    {t('pages.provision.template.version.files.add')}
                  </Button>
                </Col>
                <Col>
                  <Button
                    icon={<UploadOutlined />}
                    onClick={() => fileInput.current?.click()}
                  >
                    {t('pages.provision.template.version.files.upload')}
                  </Button>
                  <input
                    ref={fileInput}
                    type="file"
                    multiple
                    hidden
                    accept=".tf,.tftpl,.tpl,.json,.hcl"
                    onChange={(e) => {
                      void addLocalFiles(e.target.files);
                      e.target.value = '';
                    }}
                  />
                </Col>
              </Row>
            </>
          )}
        </Form.List>
      </Col>

      <Col span={24}>
        <SectionTitle>
          {t('pages.provision.template.version.variables')}
        </SectionTitle>
        <div className={styles.hint} style={{ marginBottom: 12 }}>
          {t('pages.provision.template.version.variables.hint', {
            names: PLATFORM_VARIABLES.join(' / '),
          })}
        </div>
        <Form.List name="variables">
          {(fields, { add, remove }) => (
            <>
              {fields.map((field) => (
                <div key={field.key} className={styles.itemCard}>
                  <Row gutter={12}>
                    <Col span={7}>
                      <Form.Item
                        name={[field.name, 'name']}
                        label={t('pages.provision.variable.name')}
                        rules={[
                          rules.required(t('pages.provision.variable.name')),
                          {
                            pattern: VARIABLE_NAME_REGEX,
                            message: t('pages.provision.variable.name.rule'),
                          },
                          {
                            validator: async (_, value?: string) => {
                              if (
                                (
                                  PLATFORM_VARIABLES as readonly string[]
                                ).includes(value ?? '')
                              ) {
                                throw new Error(
                                  t('pages.provision.variable.name.reserved'),
                                );
                              }
                            },
                          },
                        ]}
                      >
                        <Input className={styles.codeInput} />
                      </Form.Item>
                    </Col>
                    <Col span={5}>
                      <Form.Item
                        name={[field.name, 'type']}
                        label={t('pages.provision.variable.type')}
                        rules={[
                          rules.select(t('pages.provision.variable.type')),
                        ]}
                      >
                        <Select options={typeOptions} />
                      </Form.Item>
                    </Col>
                    <Col span={10}>
                      <Form.Item
                        name={[field.name, 'label']}
                        label={t('pages.provision.variable.label')}
                        rules={[rules.max(128)]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                    <Col span={2} style={{ textAlign: 'end' }}>
                      <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        aria-label={t('common.action.remove')}
                        onClick={() => remove(field.name)}
                      />
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'defaultText']}
                        label={t('pages.provision.variable.default')}
                        tooltip={t('pages.provision.variable.default.tooltip')}
                        rules={[rules.max(8192)]}
                      >
                        <Input.TextArea
                          className={styles.codeInput}
                          autoSize={{ minRows: 1, maxRows: 6 }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'optionsText']}
                        label={t('pages.provision.variable.options')}
                        tooltip={t('pages.provision.variable.options.tooltip')}
                      >
                        <Input.TextArea
                          className={styles.codeInput}
                          autoSize={{ minRows: 1, maxRows: 6 }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'help']}
                        label={t('pages.provision.variable.help')}
                        rules={[rules.max(1024)]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'flags']}
                        label=" "
                        colon={false}
                      >
                        <Checkbox.Group
                          options={[
                            {
                              value: 'required',
                              label: t(
                                'pages.provision.variable.flag.required',
                              ),
                            },
                            {
                              value: 'sensitive',
                              label: t(
                                'pages.provision.variable.flag.sensitive',
                              ),
                            },
                            {
                              value: 'immutable',
                              label: t(
                                'pages.provision.variable.flag.immutable',
                              ),
                            },
                          ]}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </div>
              ))}
              <Button
                icon={<PlusOutlined />}
                disabled={fields.length >= PROVISION_LIMITS.variables}
                style={{ marginBottom: 16 }}
                onClick={() => add({ name: '', type: 'string', flags: [] })}
              >
                {t('pages.provision.template.version.variables.add')}
              </Button>
            </>
          )}
        </Form.List>
      </Col>
    </DrawerForm>
  );
};
