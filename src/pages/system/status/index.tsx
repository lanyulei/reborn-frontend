/**
 * 系统状态（只读）：数据库结构版本、各依赖与数据面是否就绪、可选能力是否已配置，以及上手清单。
 * 状态与原因是后端给的固定码，按语言包显示；后端新增了前端还不认识的码时原样显示。
 * 只在进入页面时取一次，之后手动刷新（后端每次都现查各依赖，不做自动轮询）；
 * 刷新失败时保留上一次的结果并给出重试。
 */
import { ReloadOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { useIntl, useQuery } from '@umijs/max';
import {
  Alert,
  Button,
  Card,
  Descriptions,
  Flex,
  Spin,
  Table,
  Tag,
} from 'antd';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import type React from 'react';
import {
  countOnboardingDone,
  OnboardingChecklist,
} from '@/features/system/OnboardingChecklist';
import { getErrorMessage } from '@/services/system/request';
import type { SystemComponent, SystemFeature } from '@/services/system/status';
import { getSystemStatusOverview } from '@/services/system/status';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

/** 状态码 → 标签颜色；不认识的状态用缺省色 */
const STATE_COLORS: Record<string, string> = {
  ok: 'success',
  enabled: 'success',
  down: 'error',
  dirty: 'error',
  behind: 'warning',
  ahead: 'warning',
  unknown: 'warning',
};

/** 需要管理员处理的结构版本结论 → 提示的级别 */
const SCHEMA_ALERT: Record<string, 'error' | 'warning'> = {
  behind: 'warning',
  dirty: 'error',
  ahead: 'warning',
  unknown: 'warning',
};

const useStyles = createStyles(({ token, css }) => ({
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
}));

const SystemStatusPage: React.FC = () => {
  const t = useT();
  const intl = useIntl();
  const { styles } = useStyles();
  const {
    data,
    error: failure,
    isError,
    isFetching: loading,
    dataUpdatedAt,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['system', 'status', 'overview'],
    // 失败由页面自己展示（带重试），不再弹一次全局提示
    queryFn: () => getSystemStatusOverview({ silent: true }),
  });
  const status = useLastDefined(data);

  /** 固定码 → 文案；语言包里没有的码原样显示 */
  const label = (prefix: string, code?: string): string => {
    if (!code) return t('common.dash');
    const id = `${prefix}.${code}`;
    return id in intl.messages ? t(id) : code;
  };
  const stateTag = (prefix: string, state?: string) => (
    <Tag color={state ? STATE_COLORS[state] : undefined} style={{ margin: 0 }}>
      {label(prefix, state)}
    </Tag>
  );

  const schema = status?.schema;
  const schemaAlert = schema ? SCHEMA_ALERT[schema.state] : undefined;
  const onboarding = status?.onboarding ?? [];

  return (
    <PageContainer title={false}>
      <Flex
        justify="flex-end"
        align="center"
        gap={12}
        style={{ marginBottom: 16 }}
      >
        {dataUpdatedAt > 0 && (
          <span className={styles.hint}>
            {t('pages.system.status.loadedAt', {
              time: dayjs(dataUpdatedAt).format('HH:mm:ss'),
            })}
          </span>
        )}
        <Button
          icon={<ReloadOutlined />}
          loading={loading}
          onClick={() => void load()}
        >
          {t('pages.system.status.refresh')}
        </Button>
      </Flex>

      {isError && (
        <Alert
          type="error"
          showIcon
          title={t('pages.system.status.loadFailed')}
          description={getErrorMessage(failure)}
          action={
            <Button size="small" loading={loading} onClick={() => void load()}>
              {t('pages.system.status.retry')}
            </Button>
          }
          style={{ marginBottom: 16 }}
        />
      )}

      {!status ? (
        loading && (
          <div className="py-24 text-center">
            <Spin />
          </div>
        )
      ) : (
        <Flex vertical gap={16}>
          {schema && (
            <Card
              variant="outlined"
              title={t('pages.system.status.schema.title')}
              extra={stateTag('enum.system.status.schema', schema.state)}
            >
              {schemaAlert && (
                <Alert
                  type={schemaAlert}
                  showIcon
                  title={t(`pages.system.status.schema.hint.${schema.state}`)}
                  style={{ marginBottom: 16 }}
                />
              )}
              <Descriptions
                size="small"
                column={{ xs: 1, sm: 3 }}
                items={[
                  {
                    key: 'db',
                    label: t('pages.system.status.schema.dbVersion'),
                    children: schema.dbVersion ?? t('common.dash'),
                  },
                  {
                    key: 'binary',
                    label: t('pages.system.status.schema.binaryVersion'),
                    children: schema.binaryVersion ?? t('common.dash'),
                  },
                  {
                    key: 'pending',
                    label: t('pages.system.status.schema.pending'),
                    children: schema.pending ?? 0,
                  },
                ]}
              />
            </Card>
          )}

          {onboarding.length > 0 && (
            <Card
              variant="outlined"
              title={t('pages.system.status.onboarding.title')}
              extra={
                <span className={styles.hint}>
                  {t('pages.system.status.onboarding.progress', {
                    done: countOnboardingDone(onboarding),
                    total: onboarding.length,
                  })}
                </span>
              }
            >
              <OnboardingChecklist items={onboarding} />
            </Card>
          )}

          <Card
            variant="outlined"
            title={t('pages.system.status.components.title')}
          >
            <Table<SystemComponent>
              size="small"
              rowKey="name"
              pagination={false}
              dataSource={status.components ?? []}
              columns={[
                {
                  title: t('pages.system.status.column.component'),
                  dataIndex: 'name',
                  width: '34%',
                  render: (_, row) =>
                    label('enum.system.status.component', row.name),
                },
                {
                  title: t('pages.system.status.column.state'),
                  dataIndex: 'state',
                  width: 140,
                  render: (_, row) =>
                    stateTag('enum.system.status.componentState', row.state),
                },
                {
                  title: t('pages.system.status.column.reason'),
                  dataIndex: 'reason',
                  render: (_, row) =>
                    label('enum.system.status.reason', row.reason),
                },
              ]}
            />
          </Card>

          <Card
            variant="outlined"
            title={t('pages.system.status.features.title')}
          >
            <Table<SystemFeature>
              size="small"
              rowKey="name"
              pagination={false}
              dataSource={status.features ?? []}
              columns={[
                {
                  title: t('pages.system.status.column.feature'),
                  dataIndex: 'name',
                  width: '34%',
                  render: (_, row) =>
                    label('enum.system.status.feature', row.name),
                },
                {
                  title: t('pages.system.status.column.state'),
                  dataIndex: 'state',
                  width: 140,
                  render: (_, row) =>
                    stateTag('enum.system.status.featureState', row.state),
                },
                {
                  title: t('pages.system.status.column.reason'),
                  dataIndex: 'reason',
                  render: (_, row) =>
                    label('enum.system.status.reason', row.reason),
                },
              ]}
            />
          </Card>
        </Flex>
      )}
    </PageContainer>
  );
};

export default SystemStatusPage;
