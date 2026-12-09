/**
 * 模板版本详情（/cicd/template/:id）：头部（标识@版本、状态、使用数、自测结果、灰度项目、备注）+ 定义（YAML）/
 * 参数表 / 与其它版本比较 三个页签；草稿可编辑并保存，可自测、发布（灰度 / 全量）、撤回。
 */
import {
  CloudUploadOutlined,
  ExperimentOutlined,
  RollbackOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import {
  ModalForm,
  PageContainer,
  ProFormDependency,
  ProFormSelect,
  ProFormTextArea,
} from '@ant-design/pro-components';
import {
  history,
  Link,
  useParams,
  useQuery,
  useSearchParams,
} from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Col,
  Descriptions,
  Flex,
  Form,
  Input,
  Result,
  Row,
  Select,
  Skeleton,
  Space,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { YamlDiff, YamlEditor } from '@/components/YamlEditor';
import { FULL } from '@/constants/layout';
import { formatTime, num } from '@/features/cicd/format';
import { useProjectOptions } from '@/features/cicd/hooks';
import { CICD_LIMITS } from '@/features/cicd/meta';
import { TEMPLATE_LANGUAGES } from '@/features/cicd/policyMeta';
import { TemplateStatusTag } from '@/features/cicd/policyTags';
import { useCicdStyles } from '@/features/cicd/styles';
import { RunStatusTag } from '@/features/cicd/tags';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import {
  diffCicdTemplateVersion,
  getCicdTemplateVersion,
  listCicdTemplateVersions,
  publishCicdTemplateVersion,
  selfTestCicdTemplateVersion,
  updateCicdTemplateVersion,
  withdrawCicdTemplateVersion,
} from '@/services/cicd/template';
import type { CicdTemplateVersion } from '@/services/cicd/typingsPolicy';
import { usePermissions } from '@/services/system/permissions';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { fromRows, type ParamRow, ParamsEditor, toRows } from './ParamsEditor';

/** 发布弹窗：选灰度项目 → canary；不选 → released（替换同 key 当前的 released 版本） */
const PublishModal: React.FC<{
  version: CicdTemplateVersion;
  onClose: () => void;
  onDone: () => void;
}> = ({ version, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  const projects = useProjectOptions();
  return (
    <ModalForm<{ canaryProjectIds?: string[]; note?: string }>
      title={t('pages.cicd.tplver.publish.title', {
        ref: `${version.key}@${version.version ?? 0}`,
      })}
      width={560}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      grid
      rowProps={{ gutter: 16 }}
      initialValues={{ canaryProjectIds: version.canaryProjectIds ?? [] }}
      submitter={{
        searchConfig: {
          submitText: t('pages.cicd.tplver.action.publish'),
          resetText: t('common.action.cancel'),
        },
      }}
      onFinish={async (values) => {
        await publishCicdTemplateVersion(version.id, {
          canaryProjectIds: values.canaryProjectIds ?? [],
          note: values.note?.trim() || undefined,
        });
        message.success(
          t(
            values.canaryProjectIds?.length
              ? 'pages.cicd.tplver.publish.canaryDone'
              : 'pages.cicd.tplver.publish.releasedDone',
          ),
        );
        onDone();
        return true;
      }}
    >
      <ProFormSelect
        name="canaryProjectIds"
        label={t('pages.cicd.tplver.publish.canary')}
        tooltip={t('pages.cicd.tplver.publish.canary.tooltip')}
        colProps={FULL}
        mode="multiple"
        showSearch
        options={projects.map((p) => ({
          value: p.id,
          label: `${p.name} (${p.code})`,
        }))}
      />
      <ProFormDependency name={['canaryProjectIds']}>
        {({ canaryProjectIds }) => (
          <Col span={24}>
            <Alert
              type={canaryProjectIds?.length ? 'info' : 'warning'}
              showIcon
              style={{ marginBottom: 24 }}
              title={t(
                canaryProjectIds?.length
                  ? 'pages.cicd.tplver.publish.canary.hint'
                  : 'pages.cicd.tplver.publish.released.hint',
              )}
            />
          </Col>
        )}
      </ProFormDependency>
      <ProFormTextArea
        name="note"
        label={t('pages.cicd.tplver.form.note')}
        colProps={FULL}
        fieldProps={{ rows: 2, maxLength: 512, showCount: true }}
      />
    </ModalForm>
  );
};

/** 与另一版本比较：against 为版本 ID / builtin / 空（同 key 当前 released，没有则内置）；差异行还原成前后两份文本交给 YamlDiff */
const DiffTab: React.FC<{ version: CicdTemplateVersion }> = ({ version }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const [against, setAgainst] = useState<string>('');
  const siblingsQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'template-version', version.id, 'siblings', version.key],
    queryFn: async () =>
      (
        (await listCicdTemplateVersions({ key: version.key }, { silent: true }))
          .items ?? []
      ).filter((v) => v.id && v.id !== version.id),
  });
  const diffQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'template-version', version.id, 'diff', against],
    queryFn: () => diffCicdTemplateVersion(version.id, against || undefined),
  });
  const diff = useLastDefined(diffQuery.data);
  const [before, after] = useMemo(() => {
    const lines = diff?.lines ?? [];
    return [
      lines
        .filter((l) => l.op !== '+')
        .map((l) => l.text ?? '')
        .join('\n'),
      lines
        .filter((l) => l.op !== '-')
        .map((l) => l.text ?? '')
        .join('\n'),
    ];
  }, [diff]);

  return (
    <>
      <Flex gap={12} align="center" wrap style={{ marginBottom: 12 }}>
        <span>{t('pages.cicd.tplver.diff.against')}</span>
        <Select
          placeholder={selectPlaceholder()}
          style={{ width: 280 }}
          value={against}
          onChange={setAgainst}
          options={[
            { value: '', label: t('pages.cicd.tplver.diff.against.default') },
            {
              value: 'builtin',
              label: t('pages.cicd.tplver.diff.against.builtin'),
            },
            ...(siblingsQuery.data ?? []).map((v) => ({
              value: v.id,
              label: `${v.key}@${v.version ?? 0}${v.status ? ` · ${v.status}` : ''}`,
            })),
          ]}
        />
        {diff && (
          <span className={styles.hint}>
            {t('pages.cicd.tplver.diff.summary', {
              label: diff.againstLabel ?? '',
              added: diff.added ?? 0,
              removed: diff.removed ?? 0,
            })}
          </span>
        )}
      </Flex>
      {diffQuery.isError ? (
        <Alert
          type="error"
          showIcon
          title={getCicdErrorMessage(diffQuery.error)}
        />
      ) : !diff ? (
        <Skeleton active paragraph={{ rows: 8 }} />
      ) : (
        <YamlDiff before={before} after={after} maxHeight={600} />
      )}
    </>
  );
};

const TemplateVersionDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const projects = useProjectOptions();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'yaml';
  const [yaml, setYaml] = useState('');
  const [rows, setRows] = useState<ParamRow[]>([]);
  const [meta, setMeta] = useState({
    name: '',
    description: '',
    languages: [] as string[],
    note: '',
  });
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'template-version', id],
    queryFn: () => getCicdTemplateVersion(id, { silent: true }),
    structuralSharing: false,
  });
  const data = useLastDefined(query.data);
  const version = data?.version;

  // 每次加载以服务端内容重置草稿
  useEffect(() => {
    if (!query.data) return;
    const v = query.data.version;
    setYaml(v.yaml ?? '');
    setRows(toRows(v.params));
    setMeta({
      name: v.name ?? '',
      description: v.description ?? '',
      languages: v.languages ?? [],
      note: v.note ?? '',
    });
    setDirty(false);
  }, [query.data]);

  if (!version) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.tplver.loadFailed')}
          subTitle={getCicdErrorMessage(query.error)}
          extra={
            <Button onClick={() => void query.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      );
    }
    return <Skeleton active paragraph={{ rows: 8 }} />;
  }

  const canEdit = has('cicd.template.edit');
  const isDraft = version.status === 'draft';
  const editable = canEdit && isDraft;
  const ref = `${version.key}@${version.version ?? 0}`;
  const touch = () => setDirty(true);

  const save = async () => {
    if (!meta.name.trim()) {
      message.error(
        t('common.validation.required', { label: t('pages.cicd.common.name') }),
      );
      return;
    }
    setSaving(true);
    try {
      await updateCicdTemplateVersion(id, {
        name: meta.name.trim(),
        description: meta.description.trim() || undefined,
        languages: meta.languages,
        params: fromRows(rows),
        yaml,
        note: meta.note.trim() || undefined,
      });
      message.success(t('common.msg.saved'));
      void query.refetch();
    } catch {
      // 已由请求层提示
    } finally {
      setSaving(false);
    }
  };

  const selfTest = async () => {
    setTesting(true);
    try {
      const res = await selfTestCicdTemplateVersion(id);
      message.success(t('pages.cicd.tplver.selfTest.started'));
      void query.refetch();
      if (res.runId) history.push(`/cicd/run/${res.runId}`);
    } catch {
      // 已由请求层提示
    } finally {
      setTesting(false);
    }
  };

  const confirmWithdraw = () => {
    let note = '';
    modal.confirm({
      title: t('pages.cicd.tplver.withdraw.title', { ref }),
      content: (
        <div>
          <Typography.Paragraph type="secondary">
            {t('pages.cicd.tplver.withdraw.description')}
          </Typography.Paragraph>
          <Input
            placeholder={t('pages.cicd.tplver.withdraw.reason')}
            maxLength={512}
            onChange={(e) => {
              note = e.target.value;
            }}
          />
        </div>
      ),
      okButtonProps: { danger: true },
      onOk: async () => {
        await withdrawCicdTemplateVersion(id, note.trim() || undefined);
        message.success(t('pages.cicd.tplver.withdraw.done'));
        void query.refetch();
      },
    });
  };

  const canaryNames = (version.canaryProjectIds ?? []).map(
    (pid) => projects.find((p) => p.id === pid)?.name ?? pid,
  );

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Space align="center" wrap>
              <Typography.Title level={4} className={styles.headTitle}>
                {version.name}
              </Typography.Title>
              <Tag className={styles.code}>{ref}</Tag>
              <TemplateStatusTag
                status={version.status}
                version={version.version}
              />
              {version.release && (
                <Tag color="magenta">
                  {t('pages.cicd.pipeline.releasePipeline')}
                </Tag>
              )}
            </Space>
            {version.description && (
              <div className={styles.secondary}>{version.description}</div>
            )}
          </div>
          <Space wrap>
            {editable && (
              <Button
                type="primary"
                icon={<SaveOutlined />}
                disabled={!dirty}
                loading={saving}
                onClick={() => void save()}
              >
                {t('common.action.save')}
              </Button>
            )}
            {editable && (
              <Button
                icon={<ExperimentOutlined />}
                disabled={dirty}
                loading={testing}
                onClick={() => void selfTest()}
              >
                {t('pages.cicd.tplver.action.selfTest')}
              </Button>
            )}
            {canEdit && (isDraft || version.status === 'canary') && (
              <Button
                icon={<CloudUploadOutlined />}
                disabled={dirty}
                onClick={() => setPublishing(true)}
              >
                {t('pages.cicd.tplver.action.publish')}
              </Button>
            )}
            {canEdit &&
              (version.status === 'canary' ||
                version.status === 'released') && (
                <Button
                  danger
                  icon={<RollbackOutlined />}
                  onClick={confirmWithdraw}
                >
                  {t('pages.cicd.tplver.action.withdraw')}
                </Button>
              )}
          </Space>
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.tplver.column.usage')}>
            {num(version.usageCount)}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.tplver.column.selfTest')}>
            {version.selfTestStatus ? (
              <Space size={8}>
                <RunStatusTag status={version.selfTestStatus} />
                {version.selfTestRunId && (
                  <Link to={`/cicd/run/${version.selfTestRunId}`}>
                    {t('pages.cicd.tplver.selfTest.run')}
                  </Link>
                )}
              </Space>
            ) : (
              t('pages.cicd.tplver.selfTest.none')
            )}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.tplver.column.languages')}>
            {version.languages?.length
              ? version.languages.join(', ')
              : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.tplver.column.canary')}>
            {canaryNames.length ? canaryNames.join(', ') : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.tplver.form.note')} span={2}>
            {version.note || t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.createTime')}>
            {formatTime(version.createTime)}
            {version.createUserName ? ` · ${version.createUserName}` : ''}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.updateTime')}>
            {formatTime(version.updateTime)}
            {version.updateUserName ? ` · ${version.updateUserName}` : ''}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {editable && (
        <Card
          variant="outlined"
          title={t('pages.cicd.tplver.section.info')}
          style={{ marginTop: 16 }}
        >
          <Form layout="vertical">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label={t('pages.cicd.common.name')} required>
                  <Input
                    placeholder={inputPlaceholder()}
                    value={meta.name}
                    maxLength={CICD_LIMITS.nameMax}
                    onChange={(e) => {
                      setMeta({ ...meta, name: e.target.value });
                      touch();
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('pages.cicd.tplver.column.languages')}>
                  <Select
                    placeholder={selectPlaceholder()}
                    mode="multiple"
                    value={meta.languages}
                    options={TEMPLATE_LANGUAGES.map((lang) => ({
                      value: lang,
                      label: lang,
                    }))}
                    onChange={(languages) => {
                      setMeta({ ...meta, languages });
                      touch();
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('pages.cicd.common.description')}>
                  <Input
                    placeholder={inputPlaceholder()}
                    value={meta.description}
                    maxLength={CICD_LIMITS.descMax}
                    onChange={(e) => {
                      setMeta({ ...meta, description: e.target.value });
                      touch();
                    }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label={t('pages.cicd.tplver.form.note')}>
                  <Input
                    placeholder={inputPlaceholder()}
                    value={meta.note}
                    maxLength={512}
                    onChange={(e) => {
                      setMeta({ ...meta, note: e.target.value });
                      touch();
                    }}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Card>
      )}

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        styles={{ body: { paddingTop: 0 } }}
      >
        <Tabs
          activeKey={tab}
          onChange={(key) => {
            const next = new URLSearchParams(params);
            if (key === 'yaml') next.delete('tab');
            else next.set('tab', key);
            setParams(next, { replace: true });
          }}
          items={[
            {
              key: 'yaml',
              label: t('pages.cicd.tplver.tab.yaml'),
              children: (
                <>
                  <div className={styles.hint} style={{ marginBottom: 8 }}>
                    {t(
                      editable
                        ? 'pages.cicd.tplver.yaml.hint'
                        : 'pages.cicd.tplver.yaml.readonly',
                    )}
                  </div>
                  <YamlEditor
                    value={yaml}
                    readOnly={!editable}
                    onChange={
                      editable
                        ? (value) => {
                            setYaml(value);
                            touch();
                          }
                        : undefined
                    }
                    height={520}
                  />
                </>
              ),
            },
            {
              key: 'params',
              label: t('pages.cicd.tplver.tab.params'),
              children: (
                <ParamsEditor
                  value={rows}
                  readOnly={!editable}
                  onChange={(next) => {
                    setRows(next);
                    touch();
                  }}
                />
              ),
            },
            {
              key: 'diff',
              label: t('pages.cicd.tplver.tab.diff'),
              children: <DiffTab version={version} />,
            },
          ]}
        />
      </Card>

      {publishing && (
        <PublishModal
          version={version}
          onClose={() => setPublishing(false)}
          onDone={() => {
            setPublishing(false);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};

const TemplateVersionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <TemplateVersionDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default TemplateVersionDetail;
