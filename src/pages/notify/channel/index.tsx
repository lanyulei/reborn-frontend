import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ModalForm,
  PageContainer,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { Link, useAccess, useModel } from '@umijs/max';
import { Alert, App, Col, Modal, Tag, Typography } from 'antd';
import React, { useRef, useState } from 'react';
import { EmptyGuide } from '@/components/EmptyGuide';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import {
  ENABLED_META,
  NOTIFY_CHANNEL_TYPE_META,
  NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S,
} from '@/constants';
import { FULL, HALF } from '@/constants/layout';
import {
  createChannel,
  deleteChannel,
  getChannel,
  listChannels,
  sendTestEvent,
  updateChannel,
} from '@/services/notify/channel';
import { useBizScope } from '@/services/notify/hooks';
import {
  getErrorReason,
  getNotifyErrorMessage,
  NOTIFY_MANUAL_SEND_COOLDOWN_S,
} from '@/services/notify/request';
import type {
  NotifyChannel,
  NotifyChannelType,
} from '@/services/notify/typings';
import { usePermissions } from '@/services/system/permissions';
import {
  useEnumText,
  useFormRules,
  useSubmitter,
  useT,
  useValueEnum,
} from '@/utils/i18n';
import { parseBoolParam, toTableResult, updateTimeColumn } from '@/utils/table';
import {
  BizIdFormField,
  BizIdReadonlyField,
  useBizIdColumn,
} from '../components/bizScope';
import { ChannelConfigFields } from './ChannelConfigFields';
import {
  buildChannelConfig,
  buildRateLimit,
  buildSignSecret,
  type ChannelFormValues,
  headersMapToList,
  isVoiceChannel,
  telecomConfigToForm,
} from './helpers';

/** 两列栅格：半行 / 整行 */

/** 测试事件表单值（可选项均有缺省值；载荷为 JSON 文本，提交时解析） */
interface TestEventFormValues {
  eventType?: string;
  title?: string;
  recipients?: string[];
  payloadText?: string;
}

/**
 * 通知渠道：一行渠道 = 一个可独立发送/限流/启停的端点实例。
 * type 创建后不可改（换适配器须新建）；secret 只写不读（编辑留空=保留，填写=轮换）；
 * 编辑回显经 getChannel 拉取（不含 secret）；测试事件走生产同链路，结果异步跟踪。
 * biz 范围：受限用户仅能在角色授予的业务内查询/创建。
 * 新建/编辑字段较多（≥8）→ 抽屉 + 两列栅格；测试事件 4 字段 → 模态框。
 */
const ChannelList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const has = usePermissions();
  const scope = useBizScope();
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const enabledEnum = useValueEnum(ENABLED_META);
  const channelTypeEnum = useValueEnum(NOTIFY_CHANNEL_TYPE_META);
  const channelTypeText = useEnumText(NOTIFY_CHANNEL_TYPE_META);
  const bizIdColumn = useBizIdColumn<NotifyChannel>(scope);
  // 路由级权限：测试事件结果是否可下钻到「投递追踪 / 发送任务」
  const access = useAccess();
  // 测试事件的「指定收件人」只接受操作者本人等少数取值，本人作为候选项给出
  const currentUser = useModel('@@initialState').initialState?.currentUser;

  const [createOpen, setCreateOpen] = useState(false);
  // 空表引导：区分「加载完成且没有渠道」与「还有数据/还没加载完」
  const [rowsEmpty, setRowsEmpty] = useState(false);
  const [editRow, setEditRow] = useState<NotifyChannel | null>(null);
  const [testRow, setTestRow] = useState<NotifyChannel | null>(null);
  // 已落库的测试事件 ID（异步投递结果经事件/任务/明细页跟踪）
  const [testEventId, setTestEventId] = useState<string | null>(null);
  // 编辑态拉到的渠道详情（短信 / 语音表单要用：原 AccessKey ID、回调令牌是否已配置、回调路径）
  const [editDetail, setEditDetail] = useState<NotifyChannel | null>(null);
  // 语音渠道刚保存的完整回调地址（路径 + 令牌）：令牌只写不读，这是唯一一次能看到完整地址的机会
  const [callbackAddress, setCallbackAddress] = useState<string | null>(null);

  const reload = () => actionRef.current?.reload();

  // 任一操作权限都没有时，整个「操作」列不展示
  const hasAnyAction =
    has('notify.channel.edit') ||
    has('notify.channel.delete') ||
    has('notify.channel.test');

  const nameRules = [
    rules.required(t('pages.notify.channel.column.name')),
    rules.max(128),
  ];

  const columns: ProColumns<NotifyChannel>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.notify.channel.column.name') },
    },
    bizIdColumn,
    {
      title: t('pages.notify.channel.column.name'),
      dataIndex: 'name',
      copyable: true,
      ellipsis: true,
      // 名称搜索由「关键字」字段覆盖（后端 keyword 模糊匹配渠道名）
      search: false,
    },
    {
      title: t('pages.notify.channel.column.type'),
      dataIndex: 'type',
      valueEnum: channelTypeEnum,
      width: 150,
      render: (_, record) => (
        <Tag color={NOTIFY_CHANNEL_TYPE_META[record.type].color}>
          {channelTypeText(record.type)}
        </Tag>
      ),
    },
    {
      title: t('pages.notify.channel.column.config'),
      dataIndex: 'config',
      search: false,
      ellipsis: true,
      width: 240,
      render: (_, record) => {
        if (record.email) return `${record.email.host}:${record.email.port}`;
        if (record.webhook) return record.webhook.url;
        if (record.robot) {
          const count = record.robot.atMobiles?.length ?? 0;
          return count > 0
            ? t('pages.notify.channel.config.atMobiles', { count })
            : t('common.empty');
        }
        // 插件渠道：摘要给出由哪个插件发送（配置结构由插件自己定义，这里不展开）
        if (record.plugin) return record.plugin.plugin;
        // 短信 / 语音：供应商 + 模板编号
        if (record.telecom) {
          return `${t(`enum.telecomProvider.${record.telecom.provider}`)} · ${record.telecom.templateCode}`;
        }
        return t('common.empty');
      },
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      width: 90,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    updateTimeColumn(t),
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 140,
      hideInTable: !hasAnyAction,
      render: (_, record) => {
        // 元素权限显隐：无对应权限码的操作不渲染
        const actions: React.ReactNode[] = [];
        if (has('notify.channel.edit')) {
          actions.push(
            <a
              key="edit"
              onClick={() => {
                setEditRow(record);
              }}
            >
              {t('common.action.edit')}
            </a>,
          );
        }
        if (has('notify.channel.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.notify.channel.delete.title')}
              description={t('pages.notify.channel.delete.description')}
              onConfirm={async () => {
                await deleteChannel(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        // 测试事件：停用实例被路由跳过，测试无意义，仅启用渠道展示
        if (has('notify.channel.test') && record.enabled) {
          actions.push(
            <a
              key="test"
              onClick={() => {
                setTestRow(record);
              }}
            >
              {t('pages.notify.channel.action.test')}
            </a>,
          );
        }
        return actions;
      },
    },
  ];

  /** 限流两项（新建/编辑共用，同行） */
  const rateLimitFields = (
    <>
      <ProFormDigit
        name="qps"
        label={t('pages.notify.channel.form.qps')}
        colProps={HALF}
        placeholder={t('pages.notify.common.zeroUnlimited')}
        min={0}
        fieldProps={{ precision: 0 }}
      />
      <ProFormDigit
        name="burst"
        label={t('pages.notify.channel.form.burst')}
        colProps={HALF}
        placeholder={t('pages.notify.common.zeroUnlimited')}
        min={0}
        fieldProps={{ precision: 0 }}
      />
      <ProFormDigit
        name="perMinute"
        label={t('pages.notify.channel.form.perMinute')}
        colProps={HALF}
        tooltip={t('pages.notify.channel.form.perMinute.tooltip')}
        placeholder={t('pages.notify.channel.form.perMinute.placeholder')}
        min={0}
        fieldProps={{ precision: 0 }}
      />
    </>
  );

  return (
    <>
      <PageContainer title={false}>
        <ProTable<NotifyChannel>
          columnEmptyText={t('common.empty')}
          cardBordered
          onLoad={(rows) => setRowsEmpty(rows.length === 0)}
          locale={
            rowsEmpty
              ? {
                  emptyText: (
                    <EmptyGuide
                      description={t('pages.notify.channel.empty.new')}
                      actions={
                        has('notify.channel.create')
                          ? [
                              {
                                text: t('pages.notify.channel.create.title'),
                                onClick: () => setCreateOpen(true),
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
            has('notify.channel.create') && (
              <CreateButton
                onClick={() => {
                  setCreateOpen(true);
                }}
              >
                {t('pages.notify.channel.create.title')}
              </CreateButton>
            )
          }
          rowKey="id"
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          scroll={{ x: 'max-content' }}
          request={async (params) => {
            const result = await listChannels({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword || undefined,
              bizId: params.bizId || undefined,
              type: params.type as NotifyChannelType | undefined,
              enabled: parseBoolParam(params.enabled),
            });
            return toTableResult(result);
          }}
        />
      </PageContainer>

      {/* 新建渠道（抽屉）：type 决定配置分支，创建后不可改；biz 创建后不可改。
          栅格：名称 + 业务 / 类型 + 启用 / 类型配置分支 / 凭据 + 签名密钥 / QPS + 突发 */}
      <DrawerForm<ChannelFormValues>
        key="create-channel"
        title={t('pages.notify.channel.create.title')}
        width={720}
        grid
        rowProps={{ gutter: 16 }}
        open={createOpen}
        onOpenChange={setCreateOpen}
        drawerProps={{ destroyOnHidden: true }}
        initialValues={{
          enabled: true,
          bizId: scope.restricted ? scope.defaultBizId : undefined,
        }}
        submitter={submitter.create}
        onFinish={async (values) => {
          const { channel } = await createChannel({
            bizId: values.bizId || undefined,
            name: values.name,
            type: values.type,
            ...buildChannelConfig(values),
            ...buildRateLimit(values),
            enabled: values.enabled ?? true,
            secret: values.secret || undefined,
            ...buildSignSecret(values, false),
          });
          message.success(t('common.msg.created'));
          if (channel?.callbackPath && values.signSecret) {
            setCallbackAddress(`${channel.callbackPath}/${values.signSecret}`);
          }
          reload();
          return true;
        }}
      >
        <ProFormText
          name="name"
          label={t('pages.notify.channel.column.name')}
          colProps={HALF}
          placeholder={t('pages.notify.channel.form.name.placeholder')}
          rules={nameRules}
        />
        <BizIdFormField scope={scope} colProps={HALF} />
        <ProFormSelect
          name="type"
          label={t('pages.notify.channel.form.type')}
          colProps={HALF}
          tooltip={t('pages.notify.channel.form.type.tooltip')}
          valueEnum={channelTypeEnum}
          placeholder={t('common.validation.select', {
            label: t('pages.notify.channel.form.type'),
          })}
          rules={[rules.select(t('pages.notify.channel.form.type'))]}
        />
        <ProFormSwitch
          name="enabled"
          label={t('common.column.enabled')}
          colProps={HALF}
        />
        {/* 选择类型后渲染对应配置分支与凭据项 */}
        <ProFormDependency name={['type']}>
          {({ type }) => (type ? <ChannelConfigFields type={type} /> : null)}
        </ProFormDependency>
        {rateLimitFields}
      </DrawerForm>

      {/* 编辑渠道（抽屉）：type/biz 不可改；secret 留空=保留旧密文，填写=轮换；打开时拉取详情 */}
      {editRow && (
        <DrawerForm<ChannelFormValues>
          key={`edit-channel-${editRow.id}`}
          title={t('pages.notify.channel.edit.title', { name: editRow.name })}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) {
              setEditRow(null);
              setEditDetail(null);
            }
          }}
          drawerProps={{ destroyOnHidden: true }}
          params={{ id: editRow.id }}
          request={async ({ id }) => {
            const { channel } = await getChannel(id);
            setEditDetail(channel);
            // name/type 必有（type 不可改），其余按类型补齐，构成完整表单值
            const values: ChannelFormValues = {
              name: channel.name,
              type: channel.type,
              enabled: channel.enabled,
            };
            if (channel.email) {
              values.host = channel.email.host;
              values.port = channel.email.port;
              values.username = channel.email.username;
              values.fromAddr = channel.email.fromAddr;
              values.starttls = channel.email.starttls;
            }
            if (channel.webhook) {
              values.url = channel.webhook.url;
              values.headers = headersMapToList(channel.webhook.headers);
              // 历史行可能无超时值（缺省补齐前落库），回显时兜底缺省
              values.timeoutS =
                channel.webhook.timeoutS || NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S;
            }
            if (channel.robot) {
              values.atMobiles = channel.robot.atMobiles ?? [];
              values.cardUrl = channel.robot.cardUrl;
              values.cardButton = channel.robot.cardButton;
            }
            if (channel.plugin) {
              values.pluginName = channel.plugin.plugin;
              values.pluginConfigText = JSON.stringify(
                channel.plugin.config ?? {},
                null,
                2,
              );
            }
            if (channel.telecom) {
              Object.assign(values, telecomConfigToForm(channel.telecom));
            }
            if (channel.rateLimit) {
              values.qps = Number(channel.rateLimit.qps);
              values.burst = Number(channel.rateLimit.burst);
              values.perMinute = Number(channel.rateLimit.perMinute ?? 0);
            }
            return values;
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateChannel(editRow.id, {
              name: values.name,
              ...buildChannelConfig(values),
              ...buildRateLimit(values),
              enabled: values.enabled ?? true,
              // 不传 = 保留旧密文，传新值 = 轮换
              ...(values.secret ? { secret: values.secret } : {}),
              ...buildSignSecret(values, true),
            });
            message.success(t('common.msg.saved'));
            if (
              editDetail?.callbackPath &&
              values.signSecret &&
              !values.clearSignSecret
            ) {
              setCallbackAddress(
                `${editDetail.callbackPath}/${values.signSecret}`,
              );
            }
            reload();
            return true;
          }}
        >
          <ProFormText
            name="name"
            label={t('pages.notify.channel.column.name')}
            colProps={HALF}
            rules={nameRules}
          />
          <BizIdReadonlyField bizId={editRow.bizId} colProps={HALF} />
          <ProFormSelect
            name="type"
            label={t('pages.notify.channel.form.type')}
            colProps={HALF}
            disabled
            tooltip={t('pages.notify.channel.form.type.readonlyTooltip')}
            valueEnum={channelTypeEnum}
          />
          <ProFormSwitch
            name="enabled"
            label={t('common.column.enabled')}
            colProps={HALF}
          />
          <ProFormDependency name={['type']}>
            {({ type }) =>
              // 详情到了再渲染：短信 / 语音的校验依赖已落库的值
              type ? (
                <ChannelConfigFields type={type} editing channel={editDetail} />
              ) : null
            }
          </ProFormDependency>
          {rateLimitFields}
        </DrawerForm>
      )}

      {/* 发送测试事件（模态框，4 字段）：走与生产事件完全相同的链路（路由 → 模板 → 发送），投递结果异步跟踪 */}
      {testRow && (
        <ModalForm<TestEventFormValues>
          key={`test-channel-${testRow.id}`}
          title={t('pages.notify.channel.test.title', { name: testRow.name })}
          width={640}
          grid
          rowProps={{ gutter: 16 }}
          open={!!testRow}
          onOpenChange={(open) => {
            if (!open) setTestRow(null);
          }}
          modalProps={{ destroyOnHidden: true }}
          initialValues={{
            eventType: 'notify.test',
            title: t('pages.notify.channel.test.defaultTitle'),
          }}
          submitter={{
            searchConfig: {
              submitText: t('pages.notify.channel.test.submit'),
              resetText: t('common.action.cancel'),
            },
          }}
          onFinish={async (values) => {
            try {
              const { event } = await sendTestEvent(testRow.id, {
                eventType: values.eventType || undefined,
                title: values.title || undefined,
                recipients: values.recipients?.length
                  ? values.recipients
                  : undefined,
                payload: values.payloadText
                  ? (JSON.parse(values.payloadText) as Record<string, unknown>)
                  : undefined,
              });
              message.success(t('pages.notify.channel.test.created'));
              setTestEventId(event.id);
              return true;
            } catch (error) {
              // 后端对不允许的收件人只返回笼统的「配置不合法」：其余入参表单已校验过，带了收件人时
              // 直接说明收件人的规则；冷却等其它错误按错误码给出说明
              message.error(
                getErrorReason(error) === 'NOTIFY_CHANNEL_CONFIG_INVALID' &&
                  values.recipients?.length
                  ? t('pages.notify.channel.test.recipients.rejected')
                  : getNotifyErrorMessage(error),
              );
              return false;
            }
          }}
        >
          <Col span={24}>
            <Typography.Paragraph type="secondary">
              {t('pages.notify.channel.test.hint', {
                seconds: NOTIFY_MANUAL_SEND_COOLDOWN_S,
              })}
            </Typography.Paragraph>
          </Col>
          <ProFormText
            name="eventType"
            label={t('pages.notify.channel.test.eventType')}
            colProps={HALF}
            tooltip={t('pages.notify.channel.test.eventType.tooltip')}
            rules={[
              {
                pattern: /^[a-z0-9][a-z0-9._-]{0,127}$/,
                message: t('pages.notify.channel.test.eventType.rule'),
              },
            ]}
          />
          <ProFormText
            name="title"
            label={t('pages.notify.channel.test.eventTitle')}
            colProps={HALF}
            rules={[rules.max(255)]}
          />
          {/* 短信 / 语音：后端只发给操作者本人，不给收件人输入；这类测试会产生真实的短信 / 通话 */}
          {NOTIFY_CHANNEL_TYPE_META[testRow.type].kind === 'telecom' ? (
            <Col span={24} style={{ marginBottom: 24 }}>
              <Alert
                type="warning"
                showIcon
                title={t(
                  isVoiceChannel(testRow.type)
                    ? 'pages.notify.channel.test.telecom.voice'
                    : 'pages.notify.channel.test.telecom.sms',
                )}
                description={
                  currentUser?.phone
                    ? undefined
                    : t('pages.notify.channel.test.telecom.noPhone')
                }
              />
            </Col>
          ) : (
            <ProFormSelect
              name="recipients"
              label={t('pages.notify.channel.test.recipients')}
              colProps={FULL}
              tooltip={t('pages.notify.channel.test.recipients.tooltip')}
              // 候选项只列得出本人与机器人 / 插件渠道的 $bot；路由里的固定收件人需手动输入
              options={[
                ...(currentUser
                  ? [
                      {
                        value: currentUser.id,
                        label: t('pages.notify.channel.test.recipients.self', {
                          name: currentUser.nickname || currentUser.username,
                        }),
                      },
                    ]
                  : []),
                ...(['robot', 'plugin'].includes(
                  NOTIFY_CHANNEL_TYPE_META[testRow.type].kind,
                )
                  ? [
                      {
                        value: '$bot',
                        label: t('pages.notify.channel.test.recipients.bot'),
                      },
                    ]
                  : []),
              ]}
              fieldProps={{
                mode: 'tags',
                tokenSeparators: [',', ' '],
                placeholder: t(
                  'pages.notify.channel.test.recipients.placeholder',
                ),
              }}
              rules={[
                {
                  validator: (_, value?: string[]) => {
                    const list = value ?? [];
                    if (list.length > 20) {
                      return Promise.reject(
                        new Error(
                          t('pages.notify.channel.test.recipients.max'),
                        ),
                      );
                    }
                    if (list.some((item) => !item || item.length > 255)) {
                      return Promise.reject(
                        new Error(t('pages.notify.common.recipientLength')),
                      );
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            />
          )}
          <ProFormTextArea
            name="payloadText"
            label={t('pages.notify.channel.test.payload')}
            colProps={FULL}
            tooltip={t('pages.notify.channel.test.payload.tooltip')}
            fieldProps={{
              rows: 3,
              placeholder: '{"key": "value"}',
            }}
            rules={[
              {
                validator: (_: unknown, value?: string) => {
                  if (!value) return Promise.resolve();
                  try {
                    const parsed = JSON.parse(value);
                    if (
                      typeof parsed !== 'object' ||
                      parsed === null ||
                      Array.isArray(parsed)
                    ) {
                      return Promise.reject(
                        new Error(
                          t('pages.notify.channel.test.payload.object'),
                        ),
                      );
                    }
                    return Promise.resolve();
                  } catch {
                    return Promise.reject(
                      new Error(t('pages.notify.channel.test.payload.invalid')),
                    );
                  }
                },
              },
            ]}
          />
        </ModalForm>
      )}

      {/* 语音渠道刚保存的完整回调地址：令牌只写不读，关掉之后只能看到路径 */}
      <Modal
        title={t('pages.notify.channel.telecom.callback.savedTitle')}
        open={!!callbackAddress}
        onOk={() => {
          setCallbackAddress(null);
        }}
        onCancel={() => {
          setCallbackAddress(null);
        }}
        cancelButtonProps={{ style: { display: 'none' } }}
        destroyOnHidden
      >
        <Typography.Paragraph
          code
          copyable={{ text: callbackAddress ?? '' }}
          style={{ wordBreak: 'break-all' }}
        >
          {callbackAddress}
        </Typography.Paragraph>
        <Typography.Paragraph type="secondary">
          {t('pages.notify.channel.telecom.callback.savedDesc')}
        </Typography.Paragraph>
        <Typography.Paragraph type="secondary">
          {t('pages.notify.channel.telecom.callback.desc')}
        </Typography.Paragraph>
      </Modal>

      {/* 测试事件创建结果：事件 ID 是异步链路的跟踪线索，可直接下钻到投递追踪 */}
      <Modal
        title={t('pages.notify.channel.test.created')}
        open={!!testEventId}
        onOk={() => {
          setTestEventId(null);
        }}
        onCancel={() => {
          setTestEventId(null);
        }}
        cancelButtonProps={{ style: { display: 'none' } }}
      >
        <Typography.Paragraph type="secondary">
          {t('pages.notify.channel.test.result.desc')}
        </Typography.Paragraph>
        <Typography.Paragraph copyable={{ text: testEventId ?? '' }}>
          {access.canNotifyDispatch ? (
            <Link
              to={`/notify/trace/dispatch?eventId=${testEventId}`}
              onClick={() => {
                setTestEventId(null);
              }}
            >
              {testEventId}
            </Link>
          ) : (
            testEventId
          )}
        </Typography.Paragraph>
      </Modal>
    </>
  );
};

export default ChannelList;
