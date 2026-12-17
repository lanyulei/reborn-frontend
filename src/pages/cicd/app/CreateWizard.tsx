/**
 * 接入应用向导（三步）：仓库 → 流水线 → 应用与环境。
 * 第一步选代码源并搜索仓库，识别语言与已有的流水线文件；第二步按推荐模板填参数并预览 YAML
 * （或直接写 YAML / 用仓库文件）；第三步填应用信息、绑定环境的部署方式，可勾选立即触发首次构建。
 */
import { LeftOutlined, RightOutlined, RobotOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  AutoComplete,
  Button,
  Card,
  Col,
  Descriptions,
  Drawer,
  Flex,
  Form,
  Input,
  InputNumber,
  Radio,
  Row,
  Select,
  Space,
  Steps,
  Switch,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { YamlEditor } from '@/components/YamlEditor';
import { GeneratePipelineModal } from '@/features/cicd/GeneratePipelineModal';
import {
  useEnvironments,
  useProjectOptions,
  useRegistries,
  useScmSources,
  useTemplates,
} from '@/features/cicd/hooks';
import {
  APP_KIND_META,
  APP_KIND_ORDER,
  APP_NAME_REGEX,
  CICD_LIMITS,
  DEPLOY_METHOD_META,
  DEPLOY_METHOD_ORDER,
  WORKLOAD_KINDS,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag } from '@/features/cicd/tags';
import {
  createCicdApplication,
  detectCicdRepo,
} from '@/services/cicd/application';
import { searchCicdRepos } from '@/services/cicd/integration';
import { renderCicdTemplate } from '@/services/cicd/pipeline';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type {
  AppEnvBinding,
  AppKind,
  CicdApplication,
  CicdDetection,
  CicdRepo,
  CicdTemplate,
  DeployMethod,
} from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import {
  inputPlaceholder,
  selectPlaceholder,
  useFormRules,
  useOptions,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

type PipelineMode = 'template' | 'yaml' | 'repo';

interface RepoValues {
  projectId: string;
  scmSourceId: string;
  repo: string;
  subdir?: string;
}

interface AppValues {
  name: string;
  kind: AppKind;
  defaultBranch: string;
  registryId?: string;
  imageRepo?: string;
  description?: string;
  runNow: boolean;
}

interface EnvBindingDraft {
  envId: string;
  enabled: boolean;
  method: DeployMethod;
  workloadKind: (typeof WORKLOAD_KINDS)[number];
  workloadName?: string;
  container?: string;
  manifestPath?: string;
  chartPath?: string;
  releaseName?: string;
}

/** 模板在列表里的标识：有版本的用引用 <key>@<version>，内置的用 key */
const templateId = (tp: CicdTemplate): string => tp.ref || tp.key;

/** 模板参数的表单项（按类型渲染） */
const TemplateParams: React.FC<{
  template: CicdTemplate;
  values: Record<string, string>;
  onChange: (values: Record<string, string>) => void;
}> = ({ template, values, onChange }) => {
  const set = (code: string, value: string) =>
    onChange({ ...values, [code]: value });
  return (
    <Row gutter={16}>
      {(template.params ?? []).map((p) => (
        <Col key={p.code} span={p.type === 'text' ? 24 : 12}>
          <Form.Item
            label={p.name}
            required={p.required}
            tooltip={p.description}
            style={{ marginBottom: 12 }}
          >
            {p.type === 'bool' ? (
              <Switch
                checked={(values[p.code] ?? p.default) === 'true'}
                onChange={(v) => set(p.code, v ? 'true' : 'false')}
              />
            ) : p.type === 'enum' ? (
              <Select
                placeholder={selectPlaceholder()}
                value={values[p.code] ?? p.default}
                options={(p.options ?? []).map((o) => ({ value: o, label: o }))}
                onChange={(v) => set(p.code, v)}
              />
            ) : p.type === 'int' ? (
              <InputNumber
                placeholder={inputPlaceholder()}
                style={{ width: '100%' }}
                value={values[p.code] ?? p.default}
                onChange={(v) => set(p.code, v == null ? '' : String(v))}
              />
            ) : p.type === 'text' ? (
              <Input.TextArea
                placeholder={inputPlaceholder()}
                rows={3}
                value={values[p.code] ?? p.default ?? ''}
                onChange={(e) => set(p.code, e.target.value)}
              />
            ) : (
              <Input
                placeholder={inputPlaceholder()}
                value={values[p.code] ?? p.default ?? ''}
                onChange={(e) => set(p.code, e.target.value)}
              />
            )}
          </Form.Item>
        </Col>
      ))}
    </Row>
  );
};

export const CreateWizard: React.FC<{
  onClose: () => void;
  onCreated: (app: CicdApplication) => void;
  /** 预选项目 */
  projectId?: string;
}> = ({ onClose, onCreated, projectId }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const rules = useFormRules();
  const { styles, cx } = useCicdStyles();
  const projects = useProjectOptions();
  const scmSources = useScmSources();
  const registries = useRegistries();
  const has = usePermissions();
  const kindOptions = useOptions(APP_KIND_META, APP_KIND_ORDER);
  // GitOps（6）要填配置仓库等一组字段：创建后在环境绑定里配置
  const methodOptions = useOptions(
    DEPLOY_METHOD_META,
    DEPLOY_METHOD_ORDER,
  ).filter((o) => o.value !== 6);

  const [step, setStep] = useState(0);
  const [repoForm] = Form.useForm<RepoValues>();
  const [appForm] = Form.useForm<AppValues>();
  const selectedProject = Form.useWatch('projectId', repoForm) ?? projectId;
  const selectedScm = Form.useWatch('scmSourceId', repoForm);
  const envs = useEnvironments(selectedProject);
  // 模板按项目取：灰度中的版本只对灰度项目可见
  const templates = useTemplates(selectedProject);

  // 仓库搜索关键字（undefined = 还没聚焦过，不搜）
  const [repoKeyword, setRepoKeyword] = useState<string>();
  const [detection, setDetection] = useState<CicdDetection>();
  const [detecting, setDetecting] = useState(false);
  const [repoValues, setRepoValues] = useState<RepoValues>();

  const [mode, setMode] = useState<PipelineMode>('template');
  const [templateKey, setTemplateKey] = useState<string>();
  const [templateParams, setTemplateParams] = useState<Record<string, string>>(
    {},
  );
  const [yaml, setYaml] = useState('');
  const [repoPath, setRepoPath] = useState('.reborn/pipeline.yaml');
  const [generating, setGenerating] = useState(false);

  const [bindings, setBindings] = useState<EnvBindingDraft[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const usable = useMemo(
    () => templates.filter((tp) => !tp.release),
    [templates],
  );
  const template = usable.find((tp) => templateId(tp) === templateKey);
  /** 按识别出的模板 key 选中对应模板，没有就取第一个 */
  const pickTemplate = (key?: string) => {
    const tp = usable.find((x) => x.key === key) ?? usable[0];
    return tp ? templateId(tp) : undefined;
  };

  // 环境列表加载后初始化绑定草稿（全部勾选 dev / test 类，默认更新镜像方式）
  useEffect(() => {
    setBindings(
      envs.map((env) => ({
        envId: env.id,
        enabled: env.spec.class === 'dev' || env.spec.class === 'test',
        method: 1,
        workloadKind: 'Deployment',
      })),
    );
  }, [envs]);

  // 模板或参数变化即重新渲染预览：参数输入停顿 300ms 再发请求，渲染期间保留上一次的预览；失败在预览处提示
  const [debouncedParams, setDebouncedParams] = useState(templateParams);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedParams(templateParams), 300);
    return () => clearTimeout(timer);
  }, [templateParams]);
  const renderParams = useMemo(() => {
    const params: Record<string, string> = {};
    for (const p of template?.params ?? []) {
      params[p.code] = debouncedParams[p.code] ?? p.default ?? '';
    }
    return params;
  }, [template, debouncedParams]);
  const templateCode = template ? templateId(template) : '';
  const renderQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'wizard', 'render', templateCode, renderParams],
    queryFn: async () =>
      (
        await renderCicdTemplate(templateCode, renderParams, {
          silent: true,
        })
      ).yaml ?? '',
    enabled: mode === 'template' && Boolean(template),
    placeholderData: (previous) => previous,
  });
  const rendered = renderQuery.data ?? '';
  const renderError = renderQuery.isError
    ? getCicdErrorMessage(renderQuery.error)
    : undefined;

  // 仓库搜索会打到上游 SCM：输入停顿 300ms 再搜；关键字与代码源都在 queryKey 里，过期响应不会覆盖新结果
  const [debouncedKeyword, setDebouncedKeyword] = useState(repoKeyword);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedKeyword(repoKeyword), 300);
    return () => clearTimeout(timer);
  }, [repoKeyword]);
  const repoQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'wizard', 'repos', selectedScm ?? '', debouncedKeyword],
    queryFn: async (): Promise<CicdRepo[]> => {
      try {
        const { items } = await searchCicdRepos(
          selectedScm ?? '',
          debouncedKeyword ?? '',
          { silent: true },
        );
        return items ?? [];
      } catch {
        return [];
      }
    },
    enabled: Boolean(selectedScm) && debouncedKeyword !== undefined,
    // 同一代码源换关键字期间保留上一次的结果；换了代码源不带旧结果
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[3] === (selectedScm ?? '') ? previous : undefined,
  });
  const repoOptions = repoQuery.data ?? [];
  const searching = repoQuery.isFetching;

  const nextFromRepo = async () => {
    let values: RepoValues;
    try {
      values = await repoForm.validateFields();
    } catch {
      // 错误已显示在表单项上
      return;
    }
    setDetecting(true);
    try {
      const det = await detectCicdRepo({
        scmSourceId: values.scmSourceId,
        repo: values.repo.trim(),
        subdir: values.subdir?.trim() || undefined,
      });
      setDetection(det);
      if (det.pipelinePath) {
        setMode('repo');
        setRepoPath(det.pipelinePath);
      } else {
        setMode('template');
        setTemplateKey(pickTemplate(det.template));
      }
      const repoName = values.repo.split('/').pop() ?? '';
      appForm.setFieldsValue({
        name: repoName
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, '-')
          .slice(0, 63),
        defaultBranch: det.defaultBranch || 'main',
        kind: det.hasDockerfile ? 1 : 2,
        runNow: true,
      });
    } catch (error) {
      // 识别失败不阻断：仍可手动选模板
      setDetection({ language: 'unknown' });
      message.warning(getCicdErrorMessage(error));
      setMode('template');
      setTemplateKey(pickTemplate());
      const repoName = values.repo.split('/').pop() ?? '';
      appForm.setFieldsValue({
        name: repoName
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, '-')
          .slice(0, 63),
        defaultBranch: 'main',
        kind: 1,
        runNow: true,
      });
    } finally {
      setDetecting(false);
    }
    setRepoValues(values);
    setStep(1);
  };

  const nextFromPipeline = () => {
    if (mode === 'template' && !template) {
      message.warning(t('pages.cicd.wizard.pickTemplate'));
      return;
    }
    if (mode === 'yaml' && !yaml.trim()) {
      message.warning(t('pages.cicd.wizard.yamlRequired'));
      return;
    }
    if (mode === 'repo' && !repoPath.trim()) {
      message.warning(t('pages.cicd.wizard.repoPathRequired'));
      return;
    }
    setStep(2);
  };

  const toBinding = (b: EnvBindingDraft): AppEnvBinding => ({
    envId: b.envId,
    spec: {
      method: b.method,
      config:
        b.method === 1
          ? {
              workload: {
                kind: b.workloadKind,
                name: b.workloadName?.trim() || undefined,
                container: b.container?.trim() || undefined,
              },
            }
          : b.method === 2
            ? { manifestPath: b.manifestPath?.trim() || 'deploy' }
            : {
                helm: {
                  chartPath: b.chartPath?.trim() || 'chart',
                  releaseName: b.releaseName?.trim() || undefined,
                },
              },
    },
  });

  const submit = async () => {
    let values: AppValues;
    try {
      values = await appForm.validateFields();
    } catch {
      // 错误已显示在表单项上
      return;
    }
    if (!repoValues) return;
    setSubmitting(true);
    try {
      const params: Record<string, string> = {};
      if (mode === 'template' && template) {
        for (const p of template.params ?? []) {
          params[p.code] = templateParams[p.code] ?? p.default ?? '';
        }
      }
      const res = await createCicdApplication({
        spec: {
          projectId: repoValues.projectId,
          name: values.name.trim(),
          kind: values.kind,
          scmSourceId: repoValues.scmSourceId,
          repo: repoValues.repo.trim(),
          defaultBranch: values.defaultBranch.trim(),
          subdir: repoValues.subdir?.trim() || undefined,
          registryId: values.registryId || undefined,
          imageRepo: values.imageRepo?.trim() || undefined,
          description: values.description?.trim() || undefined,
          enabled: true,
        },
        template:
          mode === 'template' && template ? templateId(template) : undefined,
        templateParams: mode === 'template' ? params : undefined,
        pipelineYaml: mode === 'yaml' ? yaml : undefined,
        repoPipelinePath: mode === 'repo' ? repoPath.trim() : undefined,
        envs: bindings.filter((b) => b.enabled).map(toBinding),
        runNow: values.runNow,
      });
      if (res.webhookHint) {
        modal.info({
          title: t('pages.cicd.wizard.webhookHint.title'),
          content: (
            <Typography.Paragraph style={{ whiteSpace: 'pre-wrap' }}>
              {res.webhookHint}
            </Typography.Paragraph>
          ),
          width: 560,
        });
      }
      message.success(t('pages.cicd.wizard.created'));
      onCreated(res.app);
    } catch {
      // 已由请求层提示
    } finally {
      setSubmitting(false);
    }
  };

  const updateBinding = (envId: string, patch: Partial<EnvBindingDraft>) =>
    setBindings((prev) =>
      prev.map((b) => (b.envId === envId ? { ...b, ...patch } : b)),
    );

  return (
    <Drawer
      open
      size={880}
      title={t('pages.cicd.app.create')}
      onClose={onClose}
      destroyOnHidden
      footer={
        <Space style={{ display: 'flex', justifyContent: 'flex-end' }}>
          {step > 0 && (
            <Button icon={<LeftOutlined />} onClick={() => setStep(step - 1)}>
              {t('pages.cicd.wizard.prev')}
            </Button>
          )}
          {step === 0 && (
            <Button type="primary" loading={detecting} onClick={nextFromRepo}>
              {t('pages.cicd.wizard.next')} <RightOutlined />
            </Button>
          )}
          {step === 1 && (
            <Button type="primary" onClick={nextFromPipeline}>
              {t('pages.cicd.wizard.next')} <RightOutlined />
            </Button>
          )}
          {step === 2 && (
            <Button type="primary" loading={submitting} onClick={submit}>
              {t('pages.cicd.wizard.submit')}
            </Button>
          )}
        </Space>
      }
    >
      <Steps
        current={step}
        size="small"
        style={{ marginBottom: 24 }}
        items={[
          { title: t('pages.cicd.wizard.step.repo') },
          { title: t('pages.cicd.wizard.step.pipeline') },
          { title: t('pages.cicd.wizard.step.app') },
        ]}
      />

      <div style={{ display: step === 0 ? 'block' : 'none' }}>
        <Form<RepoValues>
          form={repoForm}
          layout="vertical"
          initialValues={{ projectId }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="projectId"
                label={t('pages.cicd.common.project')}
                rules={[rules.select(t('pages.cicd.common.project'))]}
              >
                <Select
                  showSearch={{ optionFilterProp: 'label' }}
                  options={projects
                    .filter((p) => (p.level ?? 0) >= 2)
                    .map((p) => ({ value: p.id, label: p.name }))}
                  placeholder={t('pages.cicd.wizard.project.placeholder')}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scmSourceId"
                label={t('pages.cicd.wizard.scm')}
                rules={[rules.select(t('pages.cicd.wizard.scm'))]}
              >
                <Select
                  options={scmSources
                    .filter((s) => s.spec.enabled !== false)
                    .map((s) => ({ value: s.id, label: s.spec.name }))}
                  placeholder={t('pages.cicd.wizard.scm.placeholder')}
                  onChange={() => {
                    repoForm.setFieldValue('repo', '');
                    setRepoKeyword(undefined);
                    setDebouncedKeyword(undefined);
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={16}>
              <Form.Item
                name="repo"
                label={t('pages.cicd.wizard.repo')}
                tooltip={t('pages.cicd.wizard.repo.tooltip')}
                rules={[
                  rules.required(t('pages.cicd.wizard.repo')),
                  rules.lengthRange(3, 255),
                ]}
              >
                <AutoComplete
                  disabled={!selectedScm}
                  placeholder={t('pages.cicd.wizard.repo.placeholder')}
                  options={repoOptions.map((r) => ({
                    value: r.path,
                    label: (
                      <div>
                        <div>{r.path}</div>
                        {r.description && (
                          <div className={styles.cellSub}>{r.description}</div>
                        )}
                      </div>
                    ),
                  }))}
                  showSearch={{
                    onSearch: setRepoKeyword,
                    filterOption: false,
                  }}
                  onFocus={() => setRepoKeyword((k) => k ?? '')}
                  notFoundContent={
                    searching ? t('pages.cicd.common.loading') : undefined
                  }
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="subdir"
                label={t('pages.cicd.wizard.subdir')}
                tooltip={t('pages.cicd.wizard.subdir.tooltip')}
              >
                <Input placeholder="services/api" maxLength={255} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
        <div className={styles.hint} style={{ marginTop: 4 }}>
          {t('pages.cicd.wizard.repo.hint')}
        </div>
      </div>

      <div style={{ display: step === 1 ? 'block' : 'none' }}>
        {detection && (
          <Descriptions size="small" column={3} style={{ marginBottom: 16 }}>
            <Descriptions.Item label={t('pages.cicd.wizard.detected.language')}>
              {detection.language && detection.language !== 'unknown'
                ? detection.language
                : t('pages.cicd.wizard.detected.unknown')}
            </Descriptions.Item>
            <Descriptions.Item label="Dockerfile">
              {detection.hasDockerfile
                ? t('pages.cicd.common.yes')
                : t('pages.cicd.common.no')}
            </Descriptions.Item>
            <Descriptions.Item
              label={t('pages.cicd.wizard.detected.pipelineFile')}
            >
              {detection.pipelinePath ? (
                <span className={styles.code}>{detection.pipelinePath}</span>
              ) : (
                t('pages.cicd.common.no')
              )}
            </Descriptions.Item>
          </Descriptions>
        )}
        <Radio.Group
          value={mode}
          onChange={(e) => setMode(e.target.value as PipelineMode)}
          options={[
            { value: 'template', label: t('pages.cicd.wizard.mode.template') },
            { value: 'yaml', label: t('pages.cicd.wizard.mode.yaml') },
            { value: 'repo', label: t('pages.cicd.wizard.mode.repo') },
          ]}
          optionType="button"
          style={{ marginBottom: 16 }}
        />
        {mode === 'template' && (
          <>
            <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
              {usable.map((tp) => (
                <Col key={templateId(tp)} xs={12} md={8}>
                  <Card
                    size="small"
                    className={cx(
                      styles.templateCard,
                      templateKey === templateId(tp) &&
                        styles.templateCardActive,
                    )}
                    onClick={() => {
                      setTemplateKey(templateId(tp));
                      setTemplateParams({});
                    }}
                  >
                    <Space size={6} style={{ marginBottom: 4 }}>
                      <span className={styles.cellTitle}>{tp.name}</span>
                      {(tp.version ?? 0) > 0 && (
                        <span className={styles.cellSub}>v{tp.version}</span>
                      )}
                      {tp.status === 'canary' && (
                        <Tag color="warning" style={{ marginInlineEnd: 0 }}>
                          {t('pages.cicd.template.canary')}
                        </Tag>
                      )}
                      {detection?.template === tp.key && (
                        <Tag color="blue" style={{ marginInlineEnd: 0 }}>
                          {t('pages.cicd.wizard.recommended')}
                        </Tag>
                      )}
                    </Space>
                    <div className={styles.cellSub}>{tp.description}</div>
                  </Card>
                </Col>
              ))}
            </Row>
            {template && (template.params?.length ?? 0) > 0 && (
              <>
                <SectionTitle>
                  {t('pages.cicd.wizard.templateParams')}
                </SectionTitle>
                <TemplateParams
                  template={template}
                  values={templateParams}
                  onChange={setTemplateParams}
                />
              </>
            )}
            <SectionTitle>{t('pages.cicd.wizard.preview')}</SectionTitle>
            {renderError && (
              <Alert
                type="error"
                showIcon
                style={{ marginBottom: 12 }}
                title={renderError}
              />
            )}
            <YamlEditor value={rendered} readOnly height={320} />
          </>
        )}
        {mode === 'yaml' && (
          <>
            {has('cicd.pipeline.generate') && (
              <Flex justify="flex-end" style={{ marginBottom: 8 }}>
                <Button
                  icon={<RobotOutlined />}
                  disabled={!selectedProject}
                  onClick={() => setGenerating(true)}
                >
                  {t('pages.cicd.assist.generate')}
                </Button>
              </Flex>
            )}
            <YamlEditor value={yaml} onChange={setYaml} height={420} />
          </>
        )}
        {mode === 'repo' && (
          <Form layout="vertical">
            <Form.Item
              label={t('pages.cicd.wizard.repoPath')}
              tooltip={t('pages.cicd.wizard.repoPath.tooltip')}
              required
            >
              <Input
                placeholder={inputPlaceholder()}
                value={repoPath}
                onChange={(e) => setRepoPath(e.target.value)}
                maxLength={255}
              />
            </Form.Item>
            <div className={styles.hint} style={{ marginTop: 4 }}>
              {t('pages.cicd.wizard.repoPath.hint')}
            </div>
          </Form>
        )}
      </div>

      <div style={{ display: step === 2 ? 'block' : 'none' }}>
        <Form<AppValues>
          form={appForm}
          layout="vertical"
          initialValues={{ kind: 1, runNow: true }}
        >
          <SectionTitle>{t('pages.cicd.wizard.appInfo')}</SectionTitle>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label={t('pages.cicd.common.name')}
                tooltip={t('pages.cicd.app.form.name.tooltip')}
                rules={[
                  rules.required(t('pages.cicd.common.name')),
                  {
                    pattern: APP_NAME_REGEX,
                    message: t('pages.cicd.app.form.name.rule'),
                  },
                ]}
              >
                <Input
                  placeholder={inputPlaceholder()}
                  maxLength={CICD_LIMITS.nameMax}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="kind"
                label={t('pages.cicd.app.column.kind')}
                rules={[rules.select(t('pages.cicd.app.column.kind'))]}
              >
                <Select
                  placeholder={selectPlaceholder()}
                  options={kindOptions}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="defaultBranch"
                label={t('pages.cicd.app.form.defaultBranch')}
                rules={[rules.required(t('pages.cicd.app.form.defaultBranch'))]}
              >
                <Input placeholder={inputPlaceholder()} maxLength={128} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="registryId"
                label={t('pages.cicd.app.form.registry')}
                tooltip={t('pages.cicd.app.form.registry.tooltip')}
              >
                <Select
                  placeholder={selectPlaceholder()}
                  allowClear
                  options={registries
                    .filter((r) => r.spec.enabled !== false)
                    .map((r) => ({
                      value: r.id,
                      label: `${r.spec.name}（${r.spec.server}）`,
                    }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="imageRepo"
                label={t('pages.cicd.app.form.imageRepo')}
                tooltip={t('pages.cicd.app.form.imageRepo.tooltip')}
              >
                <Input placeholder="<project>/<app>" maxLength={255} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="description"
                label={t('pages.cicd.common.description')}
              >
                <Input
                  placeholder={inputPlaceholder()}
                  maxLength={CICD_LIMITS.descMax}
                />
              </Form.Item>
            </Col>
          </Row>
          <SectionTitle>{t('pages.cicd.wizard.envBindings')}</SectionTitle>
          {envs.length === 0 ? (
            <Alert
              type="warning"
              showIcon
              title={t('pages.cicd.wizard.noEnvs')}
              style={{ marginBottom: 16 }}
            />
          ) : (
            bindings.map((b) => {
              const env = envs.find((e) => e.id === b.envId);
              if (!env) return null;
              return (
                <Card key={b.envId} size="small" style={{ marginBottom: 12 }}>
                  <Space style={{ marginBottom: b.enabled ? 12 : 0 }}>
                    <Switch
                      size="small"
                      checked={b.enabled}
                      onChange={(v) => updateBinding(b.envId, { enabled: v })}
                    />
                    <span className={styles.cellTitle}>{env.spec.name}</span>
                    <EnvClassTag envClass={env.spec.class} />
                    <span className={styles.cellSub}>
                      {(env.spec.targets ?? [])
                        .map(
                          (tg) =>
                            `${tg.clusterName ?? tg.clusterId} / ${tg.namespace}`,
                        )
                        .join('，')}
                    </span>
                  </Space>
                  {b.enabled && (
                    <Row gutter={12}>
                      <Col span={8}>
                        <Form.Item
                          label={t('pages.cicd.appEnv.method')}
                          style={{ marginBottom: 0 }}
                        >
                          <Select
                            placeholder={selectPlaceholder()}
                            value={b.method}
                            options={methodOptions}
                            onChange={(v) =>
                              updateBinding(b.envId, { method: v })
                            }
                          />
                        </Form.Item>
                      </Col>
                      {b.method === 1 && (
                        <>
                          <Col span={6}>
                            <Form.Item
                              label={t('pages.cicd.appEnv.workloadKind')}
                              style={{ marginBottom: 0 }}
                            >
                              <Select
                                placeholder={selectPlaceholder()}
                                value={b.workloadKind}
                                options={WORKLOAD_KINDS.map((k) => ({
                                  value: k,
                                  label: k,
                                }))}
                                onChange={(v) =>
                                  updateBinding(b.envId, { workloadKind: v })
                                }
                              />
                            </Form.Item>
                          </Col>
                          <Col span={5}>
                            <Form.Item
                              label={t('pages.cicd.appEnv.workloadName')}
                              tooltip={t(
                                'pages.cicd.appEnv.workloadName.tooltip',
                              )}
                              style={{ marginBottom: 0 }}
                            >
                              <Input
                                value={b.workloadName}
                                onChange={(e) =>
                                  updateBinding(b.envId, {
                                    workloadName: e.target.value,
                                  })
                                }
                                placeholder={t('pages.cicd.appEnv.sameAsApp')}
                              />
                            </Form.Item>
                          </Col>
                          <Col span={5}>
                            <Form.Item
                              label={t('pages.cicd.appEnv.container')}
                              style={{ marginBottom: 0 }}
                            >
                              <Input
                                value={b.container}
                                onChange={(e) =>
                                  updateBinding(b.envId, {
                                    container: e.target.value,
                                  })
                                }
                                placeholder={t(
                                  'pages.cicd.appEnv.firstContainer',
                                )}
                              />
                            </Form.Item>
                          </Col>
                        </>
                      )}
                      {b.method === 2 && (
                        <Col span={16}>
                          <Form.Item
                            label={t('pages.cicd.appEnv.manifestPath')}
                            tooltip={t(
                              'pages.cicd.appEnv.manifestPath.tooltip',
                            )}
                            style={{ marginBottom: 0 }}
                          >
                            <Input
                              value={b.manifestPath}
                              onChange={(e) =>
                                updateBinding(b.envId, {
                                  manifestPath: e.target.value,
                                })
                              }
                              placeholder="deploy/"
                            />
                          </Form.Item>
                        </Col>
                      )}
                      {b.method === 3 && (
                        <>
                          <Col span={8}>
                            <Form.Item
                              label={t('pages.cicd.appEnv.chartPath')}
                              style={{ marginBottom: 0 }}
                            >
                              <Input
                                value={b.chartPath}
                                onChange={(e) =>
                                  updateBinding(b.envId, {
                                    chartPath: e.target.value,
                                  })
                                }
                                placeholder="chart/"
                              />
                            </Form.Item>
                          </Col>
                          <Col span={8}>
                            <Form.Item
                              label={t('pages.cicd.appEnv.releaseName')}
                              style={{ marginBottom: 0 }}
                            >
                              <Input
                                value={b.releaseName}
                                onChange={(e) =>
                                  updateBinding(b.envId, {
                                    releaseName: e.target.value,
                                  })
                                }
                                placeholder={t('pages.cicd.appEnv.sameAsApp')}
                              />
                            </Form.Item>
                          </Col>
                        </>
                      )}
                    </Row>
                  )}
                </Card>
              );
            })
          )}
          <Form.Item
            name="runNow"
            valuePropName="checked"
            style={{ marginBottom: 0 }}
          >
            <Switch
              checkedChildren={t('pages.cicd.wizard.runNow')}
              unCheckedChildren={t('pages.cicd.wizard.runNow')}
            />
          </Form.Item>
          <div className={styles.hint} style={{ marginTop: 4 }}>
            {t('pages.cicd.wizard.runNow.hint')}
          </div>
        </Form>
      </div>
      {generating && selectedProject && (
        <GeneratePipelineModal
          projectId={selectedProject}
          language={detection?.language}
          onClose={() => setGenerating(false)}
          onApply={(value) => {
            setYaml(value);
            setGenerating(false);
            message.success(t('pages.cicd.assist.generate.applied'));
          }}
        />
      )}
    </Drawer>
  );
};
