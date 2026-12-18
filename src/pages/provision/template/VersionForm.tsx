/**
 * 发布模板版本：一组 OpenTofu 文件 + 表单变量的定义 + 允许的 provider。版本一经发布不可修改；
 * 缺省带出上一个版本的内容，在它的基础上改。后端会做静态检查（文件名、变量、provider、禁用的写法），
 * 不通过时把原因（哪个文件、哪条规则）完整留在通知里。变量除了类型、缺省值、可选值，还可以定分组、取值规则、
 * 显隐联动与实时候选项来源（见 VariableExtraFields）。发布后平台会用执行器校验这一版；估价规则沿用上一个版本的。
 */
import {
  DeleteOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  DrawerForm,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  App,
  Button,
  Checkbox,
  Col,
  Flex,
  Form,
  Input,
  Row,
  Select,
  Spin,
  Tabs,
} from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { getProvisionErrorMessage } from '@/services/provision/request';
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
import { TemplateWarningList } from '../components/TemplateWarnings';
import { literalText } from '../components/variables';
import { HclEditor } from './HclEditor';
import {
  fromVariableExtra,
  showIfCycle,
  toVariableExtra,
  VariableExtraFields,
  type VariableRow,
} from './VariableExtraFields';

interface FileRow {
  path: string;
  content: string;
}

interface VersionFormValues {
  label: string;
  note?: string;
  files: FileRow[];
  variables?: VariableRow[];
  providers: string[];
  protectedTypes?: string[];
  /** 运行时限（分钟）；留空 = 平台缺省 */
  runTimeoutMinutes?: number;
}

const PROVIDER_REGEX = /^[a-z0-9.-]+\/[a-z0-9-]+\/[a-z0-9-]+$/;
const TYPE_REGEX = /^[a-z][a-z0-9_]{1,127}$/;
const FILE_MAX = 200;
/** 模板文件合计的字节上限（与后端一致） */
const FILES_MAX_BYTES = 1 << 20;
const encoder = new TextEncoder();
const filesBytes = (files: FileRow[]): number =>
  files.reduce(
    (sum, file) => sum + encoder.encode(file?.content ?? '').length,
    0,
  );
const INITIAL_MAIN = `variable "platform_tags" {
  type = map(string)
}

variable "platform_region" {
  type = string
}
`;

/** 起始样例：新版本从空白开始时可整体填入，把「从空白写」变成「改样例」 */
const STARTERS: {
  labelId: string;
  files: FileRow[];
  providers?: string[];
}[] = [
  {
    labelId: 'pages.provision.template.version.starter.minimal',
    files: [{ path: 'main.tf', content: INITIAL_MAIN }],
  },
  {
    labelId: 'pages.provision.template.version.starter.ecs',
    files: [
      {
        path: 'main.tf',
        content: `# Starter: Alibaba Cloud - an instance with a VPC and a security group (edit as needed)
terraform {
  required_providers {
    alicloud = {
      source = "registry.opentofu.org/aliyun/alicloud"
    }
  }
}

variable "platform_tags" {
  type        = map(string)
  description = "Tags injected by the platform (reborn_stack is the stack ID); put them on every taggable resource"
}

variable "platform_region" {
  type        = string
  description = "Region of the stack"
}

variable "instance_type" {
  type        = string
  description = "Instance type"
  default     = "ecs.e-c1m1.large"
}

provider "alicloud" {
  region = var.platform_region
}

resource "alicloud_vpc" "this" {
  vpc_name   = "reborn-vpc"
  cidr_block = "10.0.0.0/16"
  tags       = var.platform_tags
}

resource "alicloud_security_group" "this" {
  name   = "reborn-sg"
  vpc_id = alicloud_vpc.this.id
  tags   = var.platform_tags
}

resource "alicloud_instance" "this" {
  security_groups = [alicloud_security_group.this.id]
  instance_type   = var.instance_type
  image_id        = "debian_12_x64_20G_alibase_20240819.vhd"
  instance_name   = "reborn-vm"
  tags            = var.platform_tags
}
`,
      },
    ],
    providers: ['registry.opentofu.org/aliyun/alicloud'],
  },
];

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
    ...fromVariableExtra(v),
  })),
  providers: version?.providers ?? [],
  protectedTypes: version?.protectedTypes ?? [],
  runTimeoutMinutes: version?.runTimeoutS
    ? Math.round(version.runTimeoutS / 60)
    : undefined,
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
    ...toVariableExtra(row, rows ?? []),
  }));

export const VersionForm: React.FC<{
  template: ProvisionTemplate;
  /** 上一个版本：带出它的内容作为起点 */
  baseId?: string;
  onClose: () => void;
  onSaved: () => void;
}> = ({ template, baseId, onClose, onSaved }) => {
  const t = useT();
  const { message, modal, notification } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const { styles } = useProvisionStyles();
  const typeOptions = useOptions(VARIABLE_TYPE_META, PROVISION_VARIABLE_TYPES);
  const fileInput = useRef<HTMLInputElement>(null);
  const [form] = Form.useForm<VersionFormValues>();
  /** 页签式文件编辑：当前激活的文件下标 */
  const [activeFile, setActiveFile] = useState(0);
  const [starter, setStarter] = useState<number>();
  const filesValue = Form.useWatch('files', form) ?? [];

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
    const next = [...current.filter((file) => !names.has(file.path)), ...added];
    // 超过上限就整批不加，并说明原因：悄悄丢掉后面的文件，发布出去的模板会缺东西
    if (next.length > FILE_MAX) {
      message.error(
        t('pages.provision.template.version.files.tooMany', { max: FILE_MAX }),
      );
      return;
    }
    if (filesBytes(next) > FILES_MAX_BYTES) {
      message.error(t('pages.provision.template.version.files.tooLarge'));
      return;
    }
    form.setFieldValue('files', next);
  };

  /** 把选中的起始样例整体填入（覆盖现有文件；与初始默认一致时不确认） */
  const applyStarter = () => {
    const item = starter !== undefined ? STARTERS[starter] : undefined;
    if (!item) return;
    const current = form.getFieldValue('files') as FileRow[] | undefined;
    const run = () => {
      form.setFieldsValue({
        files: item.files,
        providers: [
          ...new Set([
            ...(form.getFieldValue('providers') ?? []),
            ...(item.providers ?? []),
          ]),
        ],
      });
      setActiveFile(0);
      message.info(t('pages.provision.template.version.starter.applied'));
    };
    if (
      current?.length === 1 &&
      current[0]?.path === 'main.tf' &&
      current[0]?.content === INITIAL_MAIN
    ) {
      run();
      return;
    }
    modal.confirm({
      title: t('pages.provision.template.version.starter.overwrite'),
      okButtonProps: { danger: true },
      onOk: run,
    });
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
      colProps={{ span: 12 }}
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
        if (filesBytes(values.files) > FILES_MAX_BYTES) {
          message.error(t('pages.provision.template.version.files.tooLarge'));
          return false;
        }
        try {
          const { warnings } = await createProvisionTemplateVersion(
            template.id,
            {
              // 估价规则沿用上一个版本的：发布后可以在版本详情里单独修改
              pricing: base?.pricing?.items?.length ? base.pricing : undefined,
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
              runTimeoutS: values.runTimeoutMinutes
                ? Math.round(values.runTimeoutMinutes * 60)
                : 0,
            },
            { silent: true },
          );
          message.success(t('pages.provision.template.version.published'));
          onSaved();
          // 提醒不阻断发布：发布后留在通知里，之后在版本列表里也看得到
          if (warnings?.length) {
            notification.warning({
              message: t('pages.provision.template.warning.published', {
                n: warnings.length,
              }),
              description: <TemplateWarningList warnings={warnings} />,
              duration: 15,
            });
          }
          return true;
        } catch (error) {
          // 检查不通过的原因带文件名与具体规则，一闪而过的提示看不全：留在通知里，由用户自己关
          notification.error({
            message: t('pages.provision.template.version.publishFailed'),
            description: (
              <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {getProvisionErrorMessage(error)}
              </div>
            ),
            duration: 0,
          });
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
        rules={[rules.max(PROVISION_LIMITS.noteMax)]}
      />
      <ProFormSelect
        name="providers"
        label={t('pages.provision.template.version.providers')}
        tooltip={t('pages.provision.template.version.providers.tooltip')}
        colProps={{ span: 24 }}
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
        colProps={{ span: 24 }}
        mode="tags"
        fieldProps={{ maxCount: 100, open: false, suffixIcon: null }}
        rules={[
          tagRule(
            TYPE_REGEX,
            'pages.provision.template.version.protectedTypes.rule',
          ),
        ]}
      />

      <ProFormDigit
        name="runTimeoutMinutes"
        label={t('pages.provision.template.version.runTimeout')}
        tooltip={t('pages.provision.template.version.runTimeout.tooltip')}
        placeholder={t('pages.provision.template.version.runTimeout.default')}
        min={1}
        max={1440}
        fieldProps={{
          precision: 0,
          suffix: t('pages.provision.template.version.runTimeout.unit'),
        }}
      />

      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.template.version.files')}
        </SectionTitle>
        <div className={styles.hint} style={{ marginBottom: 12 }}>
          {t('pages.provision.template.version.files.hint')}{' '}
          {t('pages.provision.template.version.files.strict')}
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
                // 页签式编辑只挂载当前页签的字段：空路径在列表级一并拦下，提示走底部错误列表
                if (paths.some((path) => !path)) {
                  throw new Error(
                    t('common.validation.required', {
                      label: t('pages.provision.template.version.files.path'),
                    }),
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
              <Tabs
                type="card"
                activeKey={String(
                  Math.min(activeFile, Math.max(fields.length - 1, 0)),
                )}
                onChange={(key) => setActiveFile(Number(key))}
                items={fields.map((field) => ({
                  key: String(field.name),
                  label: (
                    <span className={styles.code}>
                      {filesValue[field.name]?.path?.trim() ||
                        t('pages.provision.template.version.files.untitled')}
                    </span>
                  ),
                  children: (
                    <>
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
                          danger
                          icon={<DeleteOutlined />}
                          aria-label={t('common.action.remove')}
                          disabled={fields.length <= 1}
                          onClick={() => remove(field.name)}
                        />
                      </div>
                      <Form.Item name={[field.name, 'content']}>
                        <HclEditor />
                      </Form.Item>
                    </>
                  ),
                }))}
              />
              <Form.ErrorList errors={errors} />
              <Row gutter={8} style={{ marginBottom: 16 }}>
                <Col>
                  <Button
                    icon={<PlusOutlined />}
                    disabled={fields.length >= FILE_MAX}
                    onClick={() => {
                      add({ path: '', content: '' });
                      setActiveFile(fields.length);
                    }}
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
                {!base && (
                  <Col flex="auto">
                    <Flex gap={8} justify="end" align="center">
                      <Select
                        style={{ width: 260 }}
                        placeholder={t(
                          'pages.provision.template.version.starter',
                        )}
                        value={starter}
                        onChange={setStarter}
                        options={STARTERS.map((item, i) => ({
                          value: i,
                          label: t(item.labelId),
                        }))}
                      />
                      <Button
                        disabled={starter === undefined}
                        onClick={() => void applyStarter()}
                      >
                        {t('pages.provision.template.version.starter.apply')}
                      </Button>
                    </Flex>
                  </Col>
                )}
              </Row>
            </>
          )}
        </Form.List>
      </Col>

      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.template.version.variables')}
        </SectionTitle>
        <div className={styles.hint} style={{ marginBottom: 12 }}>
          {t('pages.provision.template.version.variables.hint', {
            names: PLATFORM_VARIABLES.join(' / '),
          })}
        </div>
        <Form.List
          name="variables"
          rules={[
            {
              validator: async (_, value?: VariableRow[]) => {
                const name = showIfCycle(value ?? []);
                if (name) {
                  throw new Error(
                    t('pages.provision.variable.showIf.cycle', { name }),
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
                    <VariableExtraFields index={field.name} />
                  </Row>
                </div>
              ))}
              <Form.ErrorList errors={errors} />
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
