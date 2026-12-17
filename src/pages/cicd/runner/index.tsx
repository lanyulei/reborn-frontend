/**
 * 交付执行节点（/cicd/runner）：登记 / 编辑 / 重置令牌 / 删除；在线状态、执行器、容量 / 运行中、标签、归属、维护开关。
 * 列表每 10 秒自动刷新（页面可见时）。令牌明文只在登记 / 重置时展示一次。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import {
  App,
  AutoComplete,
  Badge,
  Col,
  Form,
  Switch,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { EmptyGuide } from '@/components/EmptyGuide';
import { RouteTabsPage } from '@/components/RouteTabs';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatAgo, formatTime } from '@/features/cicd/format';
import { ADMIN_TABS } from '@/features/cicd/groups';
import {
  useNow,
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
  useZoneOptions,
} from '@/features/cicd/hooks';
import { CICD_LIMITS, EXECUTOR_META, ZONE_REGEX } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { TokenModal } from '@/features/cicd/TokenModal';
import {
  createCicdRunner,
  deleteCicdRunner,
  listCicdRunners,
  resetCicdRunnerToken,
  updateCicdRunner,
} from '@/services/cicd/integration';
import type { CicdRunner, CicdRunnerSpec } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useFormRules, useSubmitter, useT } from '@/utils/i18n';

const REFRESH_MS = 10_000;
const TOKEN_ENV = 'REBORN_CICD_RUNNER_TOKEN';

interface TokenInfo {
  name: string;
  token: string;
  reset?: boolean;
}

const RunnerTokenModal: React.FC<{ info: TokenInfo; onClose: () => void }> = ({
  info,
  onClose,
}) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const snippet = `export ${TOKEN_ENV}=${info.token}\nexport REBORN_CICD_RUNNER_ENGINE_URL=https://<engine>:8081\nexport REBORN_CICD_RUNNER_WORK_DIR=/var/lib/reborn-cicd\nSERVER_ROLES=runner ./cicd -conf configs`;
  return (
    <TokenModal
      title={t(
        info.reset
          ? 'pages.cicd.runner.token.title.reset'
          : 'pages.cicd.runner.token.title.create',
        { name: info.name },
      )}
      token={info.token}
      label={t('pages.cicd.runner.token.label')}
      description={
        info.reset ? t('pages.cicd.runner.token.warning.reset') : undefined
      }
      onClose={onClose}
    >
      <div className={styles.secondary}>
        {t('pages.cicd.runner.token.snippet')}
      </div>
      <Typography.Paragraph
        className={styles.codeBlock}
        copyable={{ text: snippet }}
        style={{ marginBottom: 0 }}
      >
        {snippet}
      </Typography.Paragraph>
    </TokenModal>
  );
};

const RunnerDrawer: React.FC<{
  row: CicdRunner | null;
  onClose: () => void;
  onSaved: (token?: TokenInfo) => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const zoneOptions = useZoneOptions();
  const projects = useProjectOptions();

  return (
    <DrawerForm<CicdRunnerSpec>
      title={
        row
          ? t('pages.cicd.runner.edit.title', { name: row.spec.name })
          : t('pages.cicd.runner.create')
      }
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
          ? { ...row.spec, projectId: row.spec.projectId || undefined }
          : { enabled: true, maintenance: false, labels: ['docker'] }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdRunnerSpec = {
          name: values.name.trim(),
          zone: values.zone?.trim() || undefined,
          labels: values.labels,
          projectId: values.projectId || undefined,
          enabled: values.enabled ?? true,
          maintenance: values.maintenance ?? false,
          description: values.description?.trim() || undefined,
        };
        if (row) {
          await updateCicdRunner(row.id, { spec, version: row.version });
          message.success(t('common.msg.saved'));
          onSaved();
        } else {
          const { token } = await createCicdRunner(spec);
          onSaved({ name: spec.name, token });
        }
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <Col span={12}>
        <Form.Item
          name="zone"
          label={t('pages.cicd.runner.column.zone')}
          tooltip={t('pages.cicd.runner.form.zone.tooltip')}
          rules={[
            {
              pattern: ZONE_REGEX,
              message: t('pages.cicd.runner.form.zone.rule'),
            },
          ]}
        >
          <AutoComplete
            allowClear
            options={zoneOptions}
            placeholder={t('pages.cicd.runner.form.zone.placeholder')}
          />
        </Form.Item>
      </Col>
      <ProFormSelect
        name="labels"
        label={t('pages.cicd.runner.column.labels')}
        tooltip={t('pages.cicd.runner.form.labels.tooltip')}
        colProps={HALF}
        mode="tags"
        fieldProps={{
          maxCount: CICD_LIMITS.labelsMax,
          tokenSeparators: [',', ' '],
        }}
      />
      <ProFormSelect
        name="projectId"
        label={t('pages.cicd.runner.column.project')}
        tooltip={t('pages.cicd.runner.form.project.tooltip')}
        colProps={HALF}
        options={projects.map((p) => ({ value: p.id, label: p.name }))}
        fieldProps={{ showSearch: true, optionFilterProp: 'label' }}
        placeholder={t('pages.cicd.runner.global')}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        tooltip={t('pages.cicd.runner.form.enabled.tooltip')}
        colProps={HALF}
      />
      <ProFormSwitch
        name="maintenance"
        label={t('pages.cicd.runner.column.maintenance')}
        tooltip={t('pages.cicd.runner.form.maintenance.tooltip')}
        colProps={HALF}
      />
    </DrawerForm>
  );
};

const RunnerList: React.FC = () => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const visible = usePageVisible();
  const now = useNow(visible, 5000);
  const polled = usePolledRequest();
  const projects = useProjectOptions();
  const executorText = useEnumText(EXECUTOR_META);
  // 空表引导：区分「加载完成且没有执行节点」与「还有数据/还没加载完」
  const [rowsEmpty, setRowsEmpty] = useState(false);
  const [formRow, setFormRow] = useState<CicdRunner | null | undefined>(
    undefined,
  );
  const [tokenInfo, setTokenInfo] = useState<TokenInfo>();
  const [togglingId, setTogglingId] = useState<string>();

  const reload = () => actionRef.current?.reload();

  const patch = async (record: CicdRunner, change: Partial<CicdRunnerSpec>) => {
    setTogglingId(record.id);
    try {
      await updateCicdRunner(record.id, {
        spec: { ...record.spec, ...change },
        version: record.version,
      });
      message.success(t('common.msg.updated'));
    } catch {
      // 已由请求层提示
    } finally {
      setTogglingId(undefined);
      reload();
    }
  };

  const toggleEnabled = (record: CicdRunner, enabled: boolean) => {
    if (enabled) {
      void patch(record, { enabled: true });
      return;
    }
    modal.confirm({
      autoFocusButton: 'cancel',
      title: t('pages.cicd.runner.disable.title', { name: record.spec.name }),
      content: t('pages.cicd.runner.disable.description'),
      okButtonProps: { danger: true },
      onOk: () => patch(record, { enabled: false }),
    });
  };

  const columns: ProColumns<CicdRunner>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { maxLength: CICD_LIMITS.keywordMax },
    },
    {
      title: t('pages.cicd.runner.column.project'),
      dataIndex: 'projectId',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        showSearch: true,
        optionFilterProp: 'label',
        options: projects.map((p) => ({ value: p.id, label: p.name })),
      },
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, r) => (
        <div>
          <div className={styles.cellTitle}>{r.spec.name}</div>
          {r.spec.description && (
            <div className={styles.cellSub}>{r.spec.description}</div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.runner.column.online'),
      dataIndex: 'online',
      search: false,
      width: 110,
      render: (_, r) =>
        r.online ? (
          <Badge status="success" text={t('pages.cicd.runner.online')} />
        ) : r.lastSeen ? (
          <Badge status="error" text={t('pages.cicd.runner.offline')} />
        ) : (
          <Badge status="default" text={t('pages.cicd.runner.neverSeen')} />
        ),
    },
    {
      title: t('pages.cicd.runner.column.executor'),
      dataIndex: 'executor',
      search: false,
      width: 110,
      render: (_, r) =>
        r.lastSeen && r.executor ? executorText(r.executor) : t('common.empty'),
    },
    {
      title: t('pages.cicd.runner.column.zone'),
      dataIndex: ['spec', 'zone'],
      search: false,
      width: 120,
      render: (_, r) =>
        r.spec.zone ? (
          <Tag style={{ marginInlineEnd: 0 }}>{r.spec.zone}</Tag>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.runner.column.labels'),
      dataIndex: ['spec', 'labels'],
      search: false,
      width: 180,
      render: (_, r) =>
        r.spec.labels?.length
          ? r.spec.labels.map((l) => <Tag key={l}>{l}</Tag>)
          : t('common.empty'),
    },
    {
      title: t('pages.cicd.runner.column.project'),
      dataIndex: 'projectName',
      search: false,
      width: 120,
      render: (_, r) =>
        r.projectName || (
          <span className={styles.hint}>{t('pages.cicd.runner.global')}</span>
        ),
    },
    {
      title: t('pages.cicd.runner.column.load'),
      dataIndex: 'running',
      search: false,
      width: 100,
      tooltip: t('pages.cicd.runner.column.load.tooltip'),
      renderText: (_, r) =>
        r.lastSeen
          ? `${r.running ?? 0} / ${r.capacity ?? 0}`
          : t('common.empty'),
    },
    {
      title: t('pages.cicd.runner.column.lastSeen'),
      dataIndex: 'lastSeen',
      search: false,
      width: 140,
      render: (_, r) =>
        r.lastSeen ? (
          <Tooltip title={formatTime(r.lastSeen)}>
            <span>{formatAgo(r.lastSeen, now, t)}</span>
          </Tooltip>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.runner.column.hostname'),
      dataIndex: 'hostname',
      search: false,
      width: 160,
      render: (_, r) => (
        <span className={styles.code}>{r.hostname || t('common.empty')}</span>
      ),
    },
    {
      title: t('pages.cicd.runner.column.agentVersion'),
      dataIndex: 'agentVersion',
      search: false,
      width: 110,
      render: (_, r) => (
        <span className={styles.code}>
          {r.agentVersion || t('common.empty')}
        </span>
      ),
    },
    {
      title: t('pages.cicd.runner.column.maintenance'),
      dataIndex: ['spec', 'maintenance'],
      search: false,
      width: 90,
      render: (_, r) =>
        has('cicd.runner.edit') ? (
          <Switch
            size="small"
            checked={r.spec.maintenance === true}
            loading={togglingId === r.id}
            onChange={(checked) => void patch(r, { maintenance: checked })}
          />
        ) : (
          <Badge
            status={r.spec.maintenance ? 'warning' : 'default'}
            text={t(r.spec.maintenance ? 'common.yes' : 'common.no')}
          />
        ),
    },
    {
      title: t('common.column.enabled'),
      dataIndex: ['spec', 'enabled'],
      search: false,
      width: 90,
      render: (_, r) =>
        has('cicd.runner.edit') ? (
          <Switch
            size="small"
            checked={r.spec.enabled !== false}
            loading={togglingId === r.id}
            onChange={(checked) => toggleEnabled(r, checked)}
          />
        ) : (
          <Badge
            status={r.spec.enabled !== false ? 'success' : 'default'}
            text={t(
              r.spec.enabled !== false
                ? 'enum.enabled.true'
                : 'enum.enabled.false',
            )}
          />
        ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 190,
      hideInTable:
        !has('cicd.runner.edit') &&
        !has('cicd.runner.token') &&
        !has('cicd.runner.delete'),
      render: (_, r) => {
        const actions: React.ReactNode[] = [];
        if (has('cicd.runner.edit'))
          actions.push(
            <a key="edit" onClick={() => setFormRow(r)}>
              {t('common.action.edit')}
            </a>,
          );
        if (has('cicd.runner.token')) {
          actions.push(
            <ConfirmLink
              key="token"
              danger
              title={t('pages.cicd.runner.resetToken.title', {
                name: r.spec.name,
              })}
              description={t('pages.cicd.runner.resetToken.description')}
              onConfirm={async () => {
                const { token } = await resetCicdRunnerToken(r.id);
                setTokenInfo({ name: r.spec.name, token, reset: true });
              }}
            >
              {t('pages.cicd.runner.resetToken')}
            </ConfirmLink>,
          );
        }
        if (has('cicd.runner.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.cicd.runner.delete.title', { name: r.spec.name })}
              description={t('pages.cicd.runner.delete.description')}
              onConfirm={async () => {
                await deleteCicdRunner(r.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <RouteTabsPage tabs={ADMIN_TABS}>
      <ProTable<CicdRunner>
        cardBordered
        onLoad={(rows) => setRowsEmpty(rows.length === 0)}
        locale={
          rowsEmpty
            ? {
                emptyText: (
                  <EmptyGuide
                    description={t('pages.cicd.runner.empty.new')}
                    actions={
                      has('cicd.runner.create')
                        ? [
                            {
                              text: t('pages.cicd.runner.create'),
                              onClick: () => setFormRow(null),
                            },
                          ]
                        : undefined
                    }
                  />
                ),
              }
            : undefined
        }
        headerTitle={
          has('cicd.runner.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.runner.create')}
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
        request={(p) =>
          polled(() =>
            listCicdRunners(
              {
                page: p.current,
                pageSize: p.pageSize,
                keyword: p.keyword || undefined,
                projectId: p.projectId || undefined,
              },
              { silent: true },
            ),
          )
        }
      />
      {formRow !== undefined && (
        <RunnerDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={(token) => {
            setFormRow(undefined);
            reload();
            if (token) setTokenInfo(token);
          }}
        />
      )}
      {tokenInfo && (
        <RunnerTokenModal
          info={tokenInfo}
          onClose={() => setTokenInfo(undefined)}
        />
      )}
    </RouteTabsPage>
  );
};

export default RunnerList;
