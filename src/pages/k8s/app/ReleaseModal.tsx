// Release 安装 / 升级弹窗：选仓库与 Chart、填 values、预检后提交
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  AutoComplete,
  Button,
  Flex,
  Form,
  Input,
  Modal,
  Select,
  Tabs,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { NAME_REGEX } from '@/features/k8s/meta';
import {
  getHelmChart,
  type HelmApplyBody,
  type HelmChartSummary,
  type HelmPreview,
  type HelmReleaseDetail,
  type HelmRepoOption,
  installHelmRelease,
  listHelmCharts,
  listHelmRepoOptions,
  previewHelmRelease,
  upgradeHelmRelease,
} from '@/services/k8s/helm';
import { getK8sErrorMessage, isChangeSubmitted } from '@/services/k8s/request';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { ApprovalNotice } from '../components/approval';
import { YamlDiff, YamlEditor } from '../components/YamlEditor';

/** 已打码的 values 条目（与后端的 MaskedValue 一致）：原样提交表示「保持现值」，由数据面还原 */
const MASKED_VALUE = /:\s*["']?\*{6}["']?\s*$/m;

const NO_REPOS: HelmRepoOption[] = [];
const NO_CHARTS: HelmChartSummary[] = [];

const RELEASE_NAME =
  /^[a-z0-9]([-a-z0-9]*[a-z0-9])?(\.[a-z0-9]([-a-z0-9]*[a-z0-9])?)*$/;

// ---------------------------------------------------------------------------
// 安装 / 升级
// ---------------------------------------------------------------------------

interface ApplyForm {
  namespace: string;
  name: string;
  repoId: string;
  chart: string;
  version: string;
}

export const ReleaseModal: React.FC<{
  clusterId: string;
  namespace?: string;
  namespaces: string[];
  /** 升级的 Release；不传 = 安装 */
  current?: HelmReleaseDetail;
  onClose: () => void;
  onDone: () => void;
}> = ({ clusterId, namespace, namespaces, current, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  const upgrade = !!current;
  const [form] = Form.useForm<ApplyForm>();
  const [values, setValues] = useState(current?.values ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [preview, setPreview] = useState<{
    body: HelmApplyBody;
    result: HelmPreview;
  }>();
  const repoId = Form.useWatch('repoId', form);
  const chart = Form.useWatch('chart', form);
  const version = Form.useWatch('version', form);
  const { data: repos = NO_REPOS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'app', 'releaseForm', 'repoOptions'],
    queryFn: async () => (await listHelmRepoOptions()).items ?? [],
  });
  const repo = repos.find((r) => r.id === repoId);
  const oci = repo?.type === 2;

  // 仓库变化：HTTP 仓库拉目录；OCI 仓库没有目录，等用户输入 Chart 名
  const catalog = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'app', 'releaseForm', 'charts', repoId],
    queryFn: async () => (await listHelmCharts(repoId, {})).items ?? [],
    enabled: !!repoId && !oci,
  });
  // OCI 仓库：按用户输入的 Chart 名查到的版本（换仓库时清空）
  const [ociCharts, setOciCharts] = useState<HelmChartSummary[]>(NO_CHARTS);
  const [ociLoading, setOciLoading] = useState(false);
  const charts = oci ? ociCharts : (catalog.data ?? NO_CHARTS);
  const chartsLoading = oci ? ociLoading : catalog.isFetching;

  const loadOciTags = async () => {
    const name = (form.getFieldValue('chart') ?? '').trim();
    if (!repoId || !name) return;
    setOciLoading(true);
    try {
      const res = await listHelmCharts(repoId, { chart: name });
      setOciCharts(res.items ?? []);
    } catch {
      setOciCharts(NO_CHARTS);
    } finally {
      setOciLoading(false);
    }
  };

  const versions = useMemo(
    () => charts.find((c) => c.name === chart)?.versions ?? [],
    [charts, chart],
  );

  // 升级：Release 不记录来源仓库，仓库须由用户选择；选定的仓库里有当前 Chart 的当前版本时预选该版本
  const currentChart = current?.release.chart;
  const currentVersion = current?.release.chartVersion;
  useEffect(() => {
    if (!currentVersion || chart !== currentChart) return;
    if (form.getFieldValue('version')) return;
    if (versions.some((v) => v.version === currentVersion)) {
      form.setFieldsValue({ version: currentVersion });
    }
  }, [versions, chart, currentChart, currentVersion, form]);

  // 选定版本：取缺省 values 供参考；安装时若还没填过 values 则预填
  const { data: defaults = '' } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'app',
      'releaseForm',
      'chartDefaults',
      repoId,
      chart,
      version,
    ],
    queryFn: async () =>
      (await getHelmChart(repoId, chart, version, { silent: true })).values ??
      '',
    enabled: !!repoId && !!chart && !!version,
  });

  const doPreview = async () => {
    let v: ApplyForm;
    try {
      v = await form.validateFields();
    } catch {
      return;
    }
    const body: HelmApplyBody = {
      namespace: current?.release.namespace ?? v.namespace,
      name: current?.release.name ?? v.name.trim(),
      repoId: v.repoId,
      chart: v.chart.trim(),
      version: v.version,
      values,
    };
    setBusy(true);
    setError(undefined);
    try {
      const result = await previewHelmRelease(clusterId, { ...body, upgrade });
      setPreview({ body, result });
    } catch (err) {
      setError(getK8sErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const apply = async () => {
    if (!preview) return;
    setBusy(true);
    setError(undefined);
    try {
      const res = upgrade
        ? await upgradeHelmRelease(clusterId, preview.body)
        : await installHelmRelease(clusterId, preview.body);
      if (res.pending) message.info(t('pages.k8s.app.pending'));
      else message.success(t('common.msg.updated'));
      onDone();
      onClose();
    } catch (err) {
      if (isChangeSubmitted(err)) {
        onClose();
        return;
      }
      setError(getK8sErrorMessage(err));
      onDone();
    } finally {
      setBusy(false);
    }
  };

  const result = preview?.result;
  return (
    <Modal
      open
      width={1080}
      title={
        upgrade
          ? t('pages.k8s.app.upgrade.title', {
              name: current?.release.name ?? '',
            })
          : t('pages.k8s.app.install')
      }
      destroyOnHidden
      mask={{ closable: false }}
      onCancel={onClose}
      footer={
        <Flex justify="end" gap={8}>
          <Button onClick={onClose}>{t('common.action.cancel')}</Button>
          {preview ? (
            <>
              <Button disabled={busy} onClick={() => setPreview(undefined)}>
                {t('pages.k8s.change.back')}
              </Button>
              <Button
                type="primary"
                loading={busy}
                onClick={() => void apply()}
              >
                {t('pages.k8s.change.apply')}
              </Button>
            </>
          ) : (
            <Button
              type="primary"
              loading={busy}
              onClick={() => void doPreview()}
            >
              {t('pages.k8s.change.preview')}
            </Button>
          )}
        </Flex>
      }
    >
      <ApprovalNotice />
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 12 }}
          title={error}
        />
      )}
      {result && (
        <Tabs
          size="small"
          items={[
            ...(upgrade
              ? [
                  {
                    key: 'values',
                    label: t('pages.k8s.app.diff.values'),
                    children:
                      (result.currentValues ?? '') === result.values ? (
                        <Alert
                          type="info"
                          showIcon
                          title={t('pages.k8s.change.noChange')}
                        />
                      ) : (
                        <YamlDiff
                          before={result.currentValues ?? ''}
                          after={result.values}
                        />
                      ),
                  },
                ]
              : []),
            {
              key: 'manifest',
              label: t(
                upgrade
                  ? 'pages.k8s.app.diff.manifest'
                  : 'pages.k8s.app.manifest',
              ),
              children: upgrade ? (
                (result.currentManifest ?? '') === result.manifest ? (
                  <Alert
                    type="info"
                    showIcon
                    title={t('pages.k8s.change.noChange')}
                  />
                ) : (
                  <YamlDiff
                    before={result.currentManifest ?? ''}
                    after={result.manifest}
                  />
                )
              ) : (
                <YamlEditor value={result.manifest} readOnly />
              ),
            },
          ]}
        />
      )}
      <div style={{ display: preview ? 'none' : undefined }}>
        <Form
          form={form}
          layout="vertical"
          disabled={busy}
          initialValues={{
            namespace: current?.release.namespace ?? namespace,
            name: current?.release.name,
            chart: current?.release.chart,
          }}
        >
          <Flex gap={16}>
            <Form.Item
              name="namespace"
              label={t('pages.k8s.column.namespace')}
              style={{ flex: 1 }}
              rules={[
                {
                  required: true,
                  pattern: NAME_REGEX,
                  message: t('pages.k8s.namespace.name.required'),
                },
              ]}
            >
              <AutoComplete
                placeholder={inputPlaceholder()}
                disabled={upgrade}
                options={namespaces.map((value) => ({ value }))}
              />
            </Form.Item>
            <Form.Item
              name="name"
              label={t('pages.k8s.app.release')}
              style={{ flex: 1 }}
              rules={[
                {
                  required: true,
                  max: 53,
                  pattern: RELEASE_NAME,
                  message: t('pages.k8s.app.name.rule'),
                },
              ]}
            >
              <Input
                placeholder={inputPlaceholder()}
                disabled={upgrade}
                maxLength={53}
              />
            </Form.Item>
          </Flex>
          <Flex gap={16}>
            <Form.Item
              name="repoId"
              label={t('pages.k8s.app.repo')}
              style={{ flex: 1 }}
              rules={[{ required: true }]}
            >
              <Select
                placeholder={selectPlaceholder()}
                showSearch={{ optionFilterProp: 'label' }}
                options={repos.map((r) => ({
                  value: r.id,
                  label: `${r.name}（${r.type === 2 ? 'OCI' : 'HTTP'}）`,
                }))}
                onChange={() => {
                  setOciCharts(NO_CHARTS);
                  form.setFieldsValue({ version: undefined });
                }}
              />
            </Form.Item>
            <Form.Item
              name="chart"
              label="Chart"
              style={{ flex: 1 }}
              rules={[{ required: true, whitespace: true, max: 254 }]}
              extra={oci ? t('pages.k8s.app.chart.oci') : undefined}
            >
              {oci ? (
                <Input.Search
                  placeholder={inputPlaceholder()}
                  enterButton={t('pages.k8s.app.chart.tags')}
                  loading={chartsLoading}
                  onSearch={() => void loadOciTags()}
                />
              ) : (
                <Select
                  placeholder={selectPlaceholder()}
                  showSearch
                  loading={chartsLoading}
                  options={charts.map((c) => ({ value: c.name }))}
                  onChange={() => form.setFieldsValue({ version: undefined })}
                />
              )}
            </Form.Item>
            <Form.Item
              name="version"
              label={t('pages.k8s.app.version')}
              style={{ width: 240 }}
              rules={[{ required: true }]}
            >
              <Select
                placeholder={selectPlaceholder()}
                showSearch
                options={versions.map((v) => ({
                  value: v.version,
                  label: `${v.version}${v.appVersion ? `（app ${v.appVersion}）` : ''}${v.deprecated ? ' · deprecated' : ''}`,
                }))}
              />
            </Form.Item>
          </Flex>
        </Form>
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: 8 }}
        >
          <Typography.Text type="secondary">values</Typography.Text>
          <Flex gap={8}>
            {current && (
              <Button
                size="small"
                onClick={() => setValues(current.values ?? '')}
              >
                {t('pages.k8s.app.values.current')}
              </Button>
            )}
            <Button
              size="small"
              disabled={!defaults}
              onClick={() => setValues(defaults)}
            >
              {t('pages.k8s.app.values.defaults')}
            </Button>
            <Button size="small" onClick={() => setValues('')}>
              {t('pages.k8s.app.values.clear')}
            </Button>
          </Flex>
        </Flex>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 8 }}>
          {t('pages.k8s.app.values.hint')}
        </Typography.Paragraph>
        {MASKED_VALUE.test(values) && (
          <Alert
            type="info"
            showIcon
            style={{ marginBottom: 8 }}
            title={t('pages.k8s.app.values.masked')}
          />
        )}
        <YamlEditor value={values} onChange={setValues} height={320} />
      </div>
    </Modal>
  );
};
