/**
 * 策略详情（/cicd/policy/:id）：头部（名称、类型、范围、模式、30 天命中数）+ 规则参数 + 命中记录 / 豁免两个页签；
 * 可编辑策略、新增 / 撤销豁免。
 */
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useParams, useQuery, useSearchParams } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Descriptions,
  Flex,
  Result,
  Skeleton,
  Space,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { ConfirmLink } from '@/components/TableActions';
import { formatTime, num } from '@/features/cicd/format';
import { HIT_RESULT_META, POLICY_KIND_META } from '@/features/cicd/policyMeta';
import {
  HitResultTag,
  PolicyModeTag,
  PolicyScopeText,
} from '@/features/cicd/policyTags';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  getCicdPolicy,
  listCicdPolicyExemptions,
  listCicdPolicyHits,
  revokeCicdPolicyExemption,
} from '@/services/cicd/policy';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import type {
  CicdPolicy,
  CicdPolicyExemption,
  CicdPolicyHit,
  PolicyHitResult,
  PolicyParams,
} from '@/services/cicd/typingsPolicy';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { parseBoolParam, toTableResult } from '@/utils/table';
import { ExemptionModal } from './ExemptionModal';
import { PolicyDrawer } from './PolicyDrawer';

/** 规则参数的通用展示：标量 / 字符串数组直接显示，其余以 JSON 代码块显示 */
const ParamsView: React.FC<{ params?: PolicyParams }> = ({ params }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const entries = Object.entries(params ?? {});
  if (entries.length === 0)
    return <span className={styles.hint}>{t('common.empty')}</span>;
  return (
    <Descriptions size="small" column={{ xs: 1, md: 2 }}>
      {entries.map(([key, value]) => {
        let content: React.ReactNode;
        if (Array.isArray(value) && value.every((v) => typeof v !== 'object')) {
          content = (
            <Space size={4} wrap>
              {value.map((v) => (
                <Tag key={String(v)} className={styles.code}>
                  {String(v)}
                </Tag>
              ))}
            </Space>
          );
        } else if (value !== null && typeof value === 'object') {
          content = (
            <pre className={styles.codeBlock}>
              {JSON.stringify(value, null, 2)}
            </pre>
          );
        } else if (typeof value === 'boolean') {
          content = t(value ? 'pages.cicd.common.yes' : 'pages.cicd.common.no');
        } else {
          content = <span className={styles.code}>{String(value)}</span>;
        }
        return (
          <Descriptions.Item
            key={key}
            label={<span className={styles.code}>{key}</span>}
          >
            {content}
          </Descriptions.Item>
        );
      })}
    </Descriptions>
  );
};

const HitsTable: React.FC<{ policyId: string }> = ({ policyId }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const resultEnum = useValueEnum(HIT_RESULT_META);
  const columns: ProColumns<CicdPolicyHit>[] = [
    {
      title: t('pages.cicd.policy.hit.column.result'),
      dataIndex: 'result',
      valueType: 'select',
      valueEnum: resultEnum,
      width: 100,
      render: (_, r) => <HitResultTag result={r.result} />,
    },
    {
      title: t('pages.cicd.policy.hit.column.target'),
      dataIndex: 'projectName',
      search: false,
      render: (_, r) => (
        <div>
          <div>
            {r.projectName}
            {r.appName ? ` / ${r.appName}` : ''}
          </div>
          {r.pipelineName && (
            <div className={styles.cellSub}>{r.pipelineName}</div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.policy.hit.column.message'),
      dataIndex: 'message',
      search: false,
      ellipsis: true,
    },
    {
      title: t('pages.cicd.policy.hit.column.where'),
      dataIndex: 'runId',
      search: false,
      width: 120,
      render: (_, r) =>
        r.runId ? (
          <Link to={`/cicd/run/${r.runId}`}>
            {t('pages.cicd.policy.hit.run')}
          </Link>
        ) : r.releaseId ? (
          <Link to={`/cicd/release/${r.releaseId}`}>
            {t('pages.cicd.policy.hit.release')}
          </Link>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.policy.hit.column.actor'),
      dataIndex: 'actorName',
      search: false,
      width: 120,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
  ];
  return (
    <ProTable<CicdPolicyHit>
      rowKey="id"
      search={{ labelWidth: 'auto' }}
      options={false}
      size="small"
      columns={columns}
      columnEmptyText={t('common.empty')}
      scroll={{ x: 'max-content' }}
      request={async (p) =>
        toTableResult(
          await listCicdPolicyHits(
            policyId,
            {
              page: p.current,
              pageSize: p.pageSize,
              result: (p.result as PolicyHitResult) || undefined,
            },
            { silent: true },
          ),
        )
      }
    />
  );
};

const ExemptionsTable: React.FC<{
  policy: CicdPolicy;
  onChanged: () => void;
}> = ({ policy, onChanged }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const [creating, setCreating] = useState(false);
  const canExempt = has('cicd.policy.exempt');

  const columns: ProColumns<CicdPolicyExemption>[] = [
    {
      title: t('pages.cicd.exemption.column.active'),
      dataIndex: 'activeOnly',
      valueType: 'select',
      valueEnum: {
        true: { text: t('pages.cicd.exemption.activeOnly') },
      },
      hideInTable: true,
    },
    {
      title: t('pages.cicd.exemption.column.scope'),
      dataIndex: 'projectName',
      search: false,
      render: (_, r) => (
        <div>
          <div>
            {r.projectName || t('pages.cicd.exemption.scope.allProjects')}
            {r.appName ? ` / ${r.appName}` : ''}
          </div>
          {r.pipelineName && (
            <div className={styles.cellSub}>{r.pipelineName}</div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.exemption.form.reason'),
      dataIndex: ['spec', 'reason'],
      search: false,
      ellipsis: true,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'active',
      search: false,
      width: 100,
      render: (_, r) =>
        r.revoked ? (
          <Tag>{t('pages.cicd.exemption.status.revoked')}</Tag>
        ) : r.active ? (
          <Tag color="success">{t('pages.cicd.exemption.status.active')}</Tag>
        ) : (
          <Tag>{t('pages.cicd.exemption.status.expired')}</Tag>
        ),
    },
    {
      title: t('pages.cicd.exemption.form.expireTime'),
      dataIndex: ['spec', 'expireTime'],
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.spec.expireTime),
    },
    {
      title: t('pages.cicd.exemption.column.creator'),
      dataIndex: 'createUserName',
      search: false,
      width: 160,
      render: (_, r) => (
        <div>
          <div>{r.createUserName || t('common.empty')}</div>
          <div className={styles.cellSub}>{formatTime(r.createTime)}</div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.exemption.column.revoker'),
      dataIndex: 'revokeUserName',
      search: false,
      width: 160,
      render: (_, r) =>
        r.revoked ? (
          <div>
            <div>{r.revokeUserName || t('common.empty')}</div>
            <div className={styles.cellSub}>{formatTime(r.revokeTime)}</div>
          </div>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 90,
      render: (_, r) =>
        canExempt && r.active ? (
          <ConfirmLink
            danger
            title={t('pages.cicd.exemption.revoke.title')}
            description={t('pages.cicd.exemption.revoke.description')}
            onConfirm={async () => {
              await revokeCicdPolicyExemption(r.id);
              message.success(t('pages.cicd.exemption.revoked'));
              actionRef.current?.reload();
              onChanged();
            }}
          >
            {t('pages.cicd.exemption.revoke')}
          </ConfirmLink>
        ) : null,
    },
  ];

  return (
    <>
      <ProTable<CicdPolicyExemption>
        rowKey="id"
        actionRef={actionRef}
        headerTitle={
          canExempt && (
            <Button icon={<PlusOutlined />} onClick={() => setCreating(true)}>
              {t('pages.cicd.exemption.create')}
            </Button>
          )
        }
        search={{ labelWidth: 'auto' }}
        options={false}
        size="small"
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (p) =>
          toTableResult(
            await listCicdPolicyExemptions(
              {
                page: p.current,
                pageSize: p.pageSize,
                policyId: policy.id,
                activeOnly: parseBoolParam(p.activeOnly),
              },
              { silent: true },
            ),
          )
        }
      />
      {creating && (
        <ExemptionModal
          policy={policy}
          onClose={() => setCreating(false)}
          onSaved={() => {
            setCreating(false);
            actionRef.current?.reload();
            onChanged();
          }}
        />
      )}
    </>
  );
};

const PolicyDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const kindText = useEnumText(POLICY_KIND_META);
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'hits';
  const [editing, setEditing] = useState(false);

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'policy', id],
    queryFn: () => getCicdPolicy(id, { silent: true }),
  });
  const data = useLastDefined(query.data);
  const policy = data?.policy;

  if (!policy) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.policy.loadFailed')}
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

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div style={{ minWidth: 0 }}>
            <Space align="center" wrap>
              <Typography.Title level={4} className={styles.headTitle}>
                {policy.spec.name}
              </Typography.Title>
              <Tag>{kindText(policy.spec.kind)}</Tag>
              <PolicyModeTag mode={policy.spec.mode} />
              {policy.spec.enabled === false && (
                <Tag>{t('enum.enabled.false')}</Tag>
              )}
            </Space>
            {policy.spec.description && (
              <div className={styles.secondary} style={{ marginTop: 8 }}>
                {policy.spec.description}
              </div>
            )}
          </div>
          <Space>
            {has('cicd.policy.edit') && (
              <Button icon={<EditOutlined />} onClick={() => setEditing(true)}>
                {t('common.action.edit')}
              </Button>
            )}
          </Space>
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.policy.column.scope')}>
            <PolicyScopeText
              spec={policy.spec}
              projectName={policy.projectName}
            />
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.policy.column.hits30d')}>
            <span className={styles.tabular}>
              {t('pages.cicd.policy.column.hits30d.value', {
                blocked: num(policy.blocked30d),
                audited: num(policy.audited30d),
                exempted: num(policy.exempted30d),
              })}
            </span>
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.policy.column.activeExemptions')}
          >
            {policy.activeExemptions ?? 0}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.updateTime')}>
            {formatTime(policy.updateTime)}
            {policy.updateUserName ? ` · ${policy.updateUserName}` : ''}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card
        variant="outlined"
        title={t('pages.cicd.policy.form.params')}
        style={{ marginTop: 16 }}
      >
        <ParamsView params={policy.spec.params} />
      </Card>

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        styles={{ body: { paddingTop: 0 } }}
      >
        <Tabs
          activeKey={tab}
          onChange={(key) => {
            const next = new URLSearchParams(params);
            if (key === 'hits') next.delete('tab');
            else next.set('tab', key);
            setParams(next, { replace: true });
          }}
          items={[
            {
              key: 'hits',
              label: t('pages.cicd.policy.tab.hits'),
              children: <HitsTable policyId={id} />,
            },
            {
              key: 'exemptions',
              label: t('pages.cicd.policy.tab.exemptions'),
              children: (
                <ExemptionsTable
                  policy={policy}
                  onChanged={() => void query.refetch()}
                />
              ),
            },
          ]}
        />
      </Card>

      {editing && (
        <PolicyDrawer
          row={policy}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};

const PolicyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <PolicyDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default PolicyDetail;
