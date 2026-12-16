/**
 * 执行节点：实际运行 OpenTofu 的进程，用接入令牌主动连接编排引擎领取任务。
 * 令牌明文只在登记 / 重置时展示一次。列表每 10 秒自动刷新（页面可见时）。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { App, Badge, Tag, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import { FULL, HALF } from '@/constants/layout';
import {
  createProvisionRunner,
  deleteProvisionRunner,
  listProvisionRunners,
  resetProvisionRunnerToken,
  updateProvisionRunner,
} from '@/services/provision/runner';
import type {
  ProvisionRunner,
  ProvisionRunnerSpec,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useFormRules, useSubmitter, useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { usePageVisible } from '@/utils/usePageVisible';
import { TokenModal } from '../components/dialogs';
import { PROVISION_LIMITS } from '../components/meta';
import { useProvisionStyles } from '../components/styles';

const REFRESH_MS = 10_000;
/** 节点读取接入令牌的环境变量名 */
const TOKEN_ENV = 'REBORN_PROVISION_RUNNER_TOKEN';

interface TokenInfo {
  name: string;
  token: string;
  reset?: boolean;
}

const RunnerDrawer: React.FC<{
  row: ProvisionRunner | null;
  onClose: () => void;
  onSaved: (token?: TokenInfo) => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  return (
    <DrawerForm<ProvisionRunnerSpec>
      title={t(
        row
          ? 'pages.provision.runner.edit.title'
          : 'pages.provision.runner.create.title',
      )}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? { ...row.spec, enabled: row.spec.enabled ?? false }
          : { enabled: true }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: ProvisionRunnerSpec = {
          name: values.name.trim(),
          enabled: values.enabled ?? false,
          description: values.description?.trim() ?? '',
        };
        try {
          if (row) {
            await updateProvisionRunner(row.id, spec, row.version);
            message.success(t('common.msg.saved'));
            onSaved();
          } else {
            const { token } = await createProvisionRunner(spec);
            onSaved({ name: spec.name, token });
          }
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.provision.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.provision.common.name')),
          rules.max(PROVISION_LIMITS.nameMax),
        ]}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        tooltip={t('pages.provision.runner.form.enabled.tooltip')}
        colProps={HALF}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.provision.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: PROVISION_LIMITS.descriptionMax,
          showCount: true,
        }}
      />
    </DrawerForm>
  );
};

const ProvisionRunnerPage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const t = useT();
  const visible = usePageVisible();
  const enabledEnum = useValueEnum(ENABLED_META);
  // undefined = 抽屉关闭；null = 登记；对象 = 编辑
  const [formRow, setFormRow] = useState<ProvisionRunner | null | undefined>(
    undefined,
  );
  const [tokenInfo, setTokenInfo] = useState<TokenInfo>();
  const reload = () => actionRef.current?.reload();

  const setEnabled = async (record: ProvisionRunner, enabled: boolean) => {
    await updateProvisionRunner(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const columns: ProColumns<ProvisionRunner>[] = [
    {
      title: t('pages.provision.common.name'),
      dataIndex: 'keyword',
      fieldProps: { placeholder: t('pages.provision.runner.keyword') },
      render: (_, record) => (
        <div>
          {record.spec.name}
          {record.spec.description && (
            <div className={styles.sub} title={record.spec.description}>
              {record.spec.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.provision.runner.column.online'),
      dataIndex: 'online',
      search: false,
      width: 120,
      render: (_, record) => (
        <>
          <Badge
            status={record.online ? 'success' : 'default'}
            text={t(
              record.online
                ? 'pages.provision.runner.online'
                : 'pages.provision.runner.offline',
            )}
          />
          {record.draining && (
            <Tag color="warning" style={{ marginInlineStart: 8 }}>
              {t('pages.provision.runner.draining')}
            </Tag>
          )}
        </>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      search: false,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('pages.provision.runner.column.load'),
      dataIndex: 'running',
      search: false,
      width: 100,
      tooltip: t('pages.provision.runner.column.load.tooltip'),
      renderText: (_, record) =>
        `${record.running ?? 0} / ${record.capacity ?? 0}`,
    },
    {
      title: t('pages.provision.runner.column.hostname'),
      dataIndex: 'hostname',
      search: false,
    },
    {
      title: t('pages.provision.runner.column.version'),
      dataIndex: 'agentVersion',
      search: false,
    },
    {
      title: t('pages.provision.runner.column.lastSeen'),
      dataIndex: 'lastSeen',
      search: false,
      width: 170,
      renderText: (_, record) => formatTime(record.lastSeen),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 220,
      render: (_, record) => {
        const links: React.ReactNode[] = [];
        if (has('provision.runner.update')) {
          links.push(
            <a key="edit" onClick={() => setFormRow(record)}>
              {t('common.action.edit')}
            </a>,
            record.spec.enabled ? (
              <ConfirmLink
                key="disable"
                danger
                title={t('pages.provision.runner.disable.title', {
                  name: record.spec.name,
                })}
                description={t('pages.provision.runner.disable.description')}
                onConfirm={() => setEnabled(record, false)}
              >
                {t('pages.provision.action.disable')}
              </ConfirmLink>
            ) : (
              <a
                key="enable"
                onClick={() =>
                  void setEnabled(record, true).catch(() => undefined)
                }
              >
                {t('pages.provision.action.enable')}
              </a>
            ),
          );
        }
        if (has('provision.runner.token')) {
          links.push(
            <ConfirmLink
              key="token"
              danger
              title={t('pages.provision.runner.reset.title', {
                name: record.spec.name,
              })}
              description={t('pages.provision.runner.reset.description')}
              onConfirm={async () => {
                const { token } = await resetProvisionRunnerToken(record.id);
                setTokenInfo({ name: record.spec.name, token, reset: true });
              }}
            >
              {t('pages.provision.runner.action.reset')}
            </ConfirmLink>,
          );
        }
        if (has('provision.runner.delete')) {
          links.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.provision.runner.delete.title', {
                name: record.spec.name,
              })}
              description={t('pages.provision.runner.delete.description')}
              onConfirm={async () => {
                await deleteProvisionRunner(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return links;
      },
    },
  ];

  const snippet = tokenInfo ? `export ${TOKEN_ENV}=${tokenInfo.token}` : '';

  return (
    <PageContainer title={false}>
      <ProTable<ProvisionRunner>
        cardBordered
        headerTitle={
          has('provision.runner.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.provision.runner.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        polling={visible ? REFRESH_MS : undefined}
        request={async (params) =>
          toTableResult(
            await listProvisionRunners({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword?.trim() || undefined,
            }),
          )
        }
      />
      {formRow !== undefined && (
        <RunnerDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={(info) => {
            if (info) setTokenInfo(info);
            reload();
          }}
        />
      )}
      {tokenInfo && (
        <TokenModal
          title={t(
            tokenInfo.reset
              ? 'pages.provision.runner.token.title.reset'
              : 'pages.provision.runner.token.title.create',
            { name: tokenInfo.name },
          )}
          token={tokenInfo.token}
          description={
            tokenInfo.reset
              ? t('pages.provision.runner.token.warning.reset')
              : undefined
          }
          onClose={() => setTokenInfo(undefined)}
        >
          <div className={styles.hint}>
            {t('pages.provision.runner.token.snippet', { env: TOKEN_ENV })}
          </div>
          <Typography.Paragraph
            className={styles.codeBlock}
            copyable={{ text: snippet }}
            style={{ marginBottom: 0 }}
          >
            {snippet}
          </Typography.Paragraph>
        </TokenModal>
      )}
    </PageContainer>
  );
};

export default ProvisionRunnerPage;
