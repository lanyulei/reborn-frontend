/** 通知渠道表单：按渠道类型切换的配置 + 凭据字段组（含插件渠道字段） */
import {
  ProForm,
  ProFormDigit,
  ProFormList,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import type React from 'react';
import {
  NOTIFY_CHANNEL_TYPE_META,
  NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S,
} from '@/constants';
import { FULL, HALF } from '@/constants/layout';
import { listChannelPlugins } from '@/services/notify/channel';
import type {
  NotifyChannel,
  NotifyChannelType,
} from '@/services/notify/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { PLUGIN_CONFIG_MAX_BYTES, parsePluginChannelConfig } from './helpers';
import { TelecomChannelFields } from './TelecomChannelFields';

/** 不能写进 Webhook 附加请求头的凭据类键名（小写比较；后端 biz/notify sensitiveHeaderKeys） */
const SENSITIVE_HEADER_KEYS = new Set([
  'authorization',
  'proxy-authorization',
  'cookie',
  'x-api-key',
  'x-auth-token',
  'api-key',
]);

/**
 * 插件渠道的字段：选插件（创建后不可改）+ 插件自己定义的配置（JSON 对象）。
 * 可选的插件来自「插件管理」里登记在通知渠道分组下的；取不到清单时下拉为空，其它类型的渠道不受影响。
 */
const PluginChannelFields: React.FC<{ editing?: boolean }> = ({ editing }) => {
  const t = useT();
  const rules = useFormRules();
  const { data } = useQuery({
    queryKey: ['notify', 'channel', 'plugins'],
    queryFn: listChannelPlugins,
    retry: false,
  });
  const options = (data?.items ?? []).map((item) => {
    const label = item.title ? `${item.title}（${item.name}）` : item.name;
    return {
      value: item.name,
      label: item.enabled
        ? label
        : `${label}${t('pages.notify.channel.form.plugin.disabled')}`,
      disabled: !item.enabled,
    };
  });
  return (
    <>
      <ProFormSelect
        name="pluginName"
        label={t('pages.notify.channel.form.plugin')}
        colProps={HALF}
        tooltip={t('pages.notify.channel.form.plugin.tooltip')}
        options={options}
        disabled={editing}
        allowClear={false}
        rules={[rules.select(t('pages.notify.channel.form.plugin'))]}
      />
      <ProFormTextArea
        name="pluginConfigText"
        label={t('pages.notify.channel.form.pluginConfig')}
        colProps={FULL}
        tooltip={t('pages.notify.channel.form.pluginConfig.tooltip')}
        placeholder={'{\n  "url": "https://hooks.example.com/..."\n}'}
        fieldProps={{ rows: 6, style: { fontFamily: 'monospace' } }}
        rules={[
          {
            validator: (_: unknown, value?: string) => {
              if (new Blob([value ?? '']).size > PLUGIN_CONFIG_MAX_BYTES) {
                return Promise.reject(
                  new Error(
                    t('pages.notify.channel.form.pluginConfig.tooLarge'),
                  ),
                );
              }
              return parsePluginChannelConfig(value)
                ? Promise.resolve()
                : Promise.reject(
                    new Error(t('pages.notify.channel.form.pluginConfig.rule')),
                  );
            },
          },
        ]}
      />
    </>
  );
};

/**
 * 类型化配置 + 凭据表单字段组（新建/编辑共用，两列栅格）：
 * 按 meta.kind 切换 email / webhook / robot / plugin / telecom 分支，凭据标签与必填语义随类型变化；
 * editing 模式下凭据可选（留空=保留旧密文，填写=轮换）。channel 是编辑态已落库的渠道
 * （短信 / 语音用它判断 AccessKey ID 有没有改、回调令牌是否已配置）。
 */
export const ChannelConfigFields: React.FC<{
  type: NotifyChannelType;
  editing?: boolean;
  channel?: NotifyChannel | null;
}> = ({ type, editing, channel }) => {
  const t = useT();
  const rules = useFormRules();
  const meta = NOTIFY_CHANNEL_TYPE_META[type];
  const telecom = meta.kind === 'telecom';
  const secretLabel = t(meta.secretLabelId);
  const secretField = (
    <ProFormText.Password
      name="secret"
      label={secretLabel}
      colProps={HALF}
      tooltip={
        editing && meta.kind === 'email'
          ? t('pages.notify.channel.form.secret.emailEditTooltip')
          : undefined
      }
      placeholder={
        editing
          ? t('pages.notify.channel.form.secret.editPlaceholder')
          : t(meta.secretPlaceholderId)
      }
      // 这是新凭据而不是登录密码，不让浏览器自动填充
      fieldProps={{ autoComplete: 'new-password' }}
      dependencies={telecom ? ['tcAccessKeyId'] : undefined}
      rules={[
        {
          required: !editing && meta.secretRequired,
          message: t('common.validation.required', { label: secretLabel }),
        },
        rules.lengthRange(1, 512),
        // 短信 / 语音：换了 AccessKey ID 而不换密钥，旧密钥对不上新标识，后端会拒绝
        ...(telecom && editing
          ? [
              ({
                getFieldValue,
              }: {
                getFieldValue: (name: string) => unknown;
              }) => ({
                validator: (_: unknown, value?: string) => {
                  const current = String(
                    getFieldValue('tcAccessKeyId') ?? '',
                  ).trim();
                  const saved = channel?.telecom?.accessKeyId;
                  return !value && saved !== undefined && current !== saved
                    ? Promise.reject(
                        new Error(
                          t('pages.notify.channel.telecom.secret.rekey'),
                        ),
                      )
                    : Promise.resolve();
                },
              }),
            ]
          : []),
      ]}
    />
  );
  return (
    <>
      {meta.kind === 'email' && (
        <>
          <ProFormText
            name="host"
            label={t('pages.notify.channel.form.host')}
            colProps={HALF}
            placeholder={t('pages.notify.channel.form.host.placeholder')}
            rules={[
              rules.required(t('pages.notify.channel.form.host')),
              rules.max(253),
            ]}
          />
          <ProFormDigit
            name="port"
            label={t('pages.notify.channel.form.port')}
            colProps={HALF}
            placeholder="25 / 465 / 587"
            min={1}
            max={65535}
            fieldProps={{ precision: 0 }}
            rules={[rules.required(t('pages.notify.channel.form.port'))]}
          />
          <ProFormText
            name="username"
            label={t('pages.notify.channel.form.username')}
            colProps={HALF}
            placeholder={t('common.optional')}
            rules={[rules.max(64)]}
          />
          <ProFormText
            name="fromAddr"
            label={t('pages.notify.channel.form.fromAddr')}
            colProps={HALF}
            placeholder="noreply@example.com"
            rules={[
              rules.required(t('pages.notify.channel.form.fromAddr')),
              rules.email(),
            ]}
          />
          <ProFormSwitch name="starttls" label="STARTTLS" colProps={HALF} />
        </>
      )}
      {meta.kind === 'webhook' && (
        <>
          <ProFormText
            name="url"
            label={t('pages.notify.channel.form.url')}
            colProps={FULL}
            placeholder="https://…"
            rules={[
              rules.required(t('pages.notify.channel.form.url')),
              rules.max(2048),
              {
                pattern: /^https:\/\//,
                message: t('pages.notify.channel.form.url.https'),
              },
            ]}
          />
          <ProFormList
            name="headers"
            label={t('pages.notify.channel.form.headers')}
            colProps={FULL}
            tooltip={t('pages.notify.channel.form.headers.tooltip')}
            max={16}
            creatorButtonProps={{
              creatorButtonText: t('pages.notify.channel.form.headers.add'),
            }}
          >
            <ProForm.Group colProps={FULL} rowProps={{ gutter: 16 }}>
              <ProFormText
                name="headerKey"
                colProps={HALF}
                label={t('pages.notify.channel.form.headers.key')}
                rules={[
                  rules.required(t('pages.notify.channel.form.headers.key')),
                  rules.max(128),
                  {
                    validator: (_: unknown, value?: string) =>
                      SENSITIVE_HEADER_KEYS.has(
                        (value ?? '').trim().toLowerCase(),
                      )
                        ? Promise.reject(
                            new Error(
                              t(
                                'pages.notify.channel.form.headers.key.sensitive',
                              ),
                            ),
                          )
                        : Promise.resolve(),
                  },
                ]}
              />
              {/* 请求头常放令牌：密文输入、后端只写不回显；编辑时留空 = 保留原值 */}
              <ProFormText.Password
                name="headerValue"
                colProps={HALF}
                label={t('pages.notify.channel.form.headers.value')}
                placeholder={
                  editing
                    ? t(
                        'pages.notify.channel.form.headers.value.editPlaceholder',
                      )
                    : undefined
                }
                // 防止浏览器把保存的站点登录密码自动填进来：填进来后保存，渠道凭据就被换成了登录密码
                fieldProps={{ autoComplete: 'new-password' }}
                // 新建时取值必填；编辑时已有请求头留空 = 保留原值
                rules={[
                  ...(editing
                    ? []
                    : [
                        rules.required(
                          t('pages.notify.channel.form.headers.value'),
                        ),
                      ]),
                  rules.max(512),
                ]}
              />
            </ProForm.Group>
          </ProFormList>
          <ProFormDigit
            name="timeoutS"
            label={t('pages.notify.channel.form.timeout')}
            colProps={HALF}
            tooltip={t('pages.notify.channel.form.timeout.tooltip')}
            initialValue={NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S}
            min={1}
            max={10}
            fieldProps={{ precision: 0 }}
            rules={[
              {
                required: true,
                message: t('pages.notify.channel.form.timeout.required'),
              },
            ]}
          />
        </>
      )}
      {meta.kind === 'robot' && (
        <>
          <ProFormSelect
            name="atMobiles"
            label={t('pages.notify.channel.form.atMobiles')}
            colProps={FULL}
            tooltip={t('pages.notify.channel.form.atMobiles.tooltip')}
            fieldProps={{
              mode: 'tags',
              open: false,
              tokenSeparators: [',', ' '],
              placeholder: t('pages.notify.channel.form.atMobiles.placeholder'),
            }}
            rules={[
              {
                validator: (_, value?: string[]) => {
                  const list = value ?? [];
                  if (list.length > 20) {
                    return Promise.reject(
                      new Error(t('pages.notify.channel.form.atMobiles.max')),
                    );
                  }
                  if (
                    list.some((item) => item.length < 5 || item.length > 32)
                  ) {
                    return Promise.reject(
                      new Error(
                        t('pages.notify.channel.form.atMobiles.length'),
                      ),
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          />
          <ProFormText
            name="cardUrl"
            label={t('pages.notify.channel.form.cardUrl')}
            colProps={HALF}
            tooltip={t('pages.notify.channel.form.cardUrl.tooltip')}
            placeholder="https://"
            rules={[
              rules.max(2048),
              {
                pattern: /^https:\/\//,
                message: t('pages.notify.channel.form.cardUrl.rule'),
              },
            ]}
          />
          <ProFormText
            name="cardButton"
            label={t('pages.notify.channel.form.cardButton')}
            colProps={HALF}
            dependencies={['cardUrl']}
            placeholder={t('pages.notify.channel.form.cardButton.placeholder')}
            rules={[
              rules.max(32),
              ({ getFieldValue }) => ({
                validator: (_, value?: string) =>
                  value?.trim() && !getFieldValue('cardUrl')?.trim()
                    ? Promise.reject(
                        new Error(
                          t('pages.notify.channel.form.cardButton.needUrl'),
                        ),
                      )
                    : Promise.resolve(),
              }),
            ]}
          />
        </>
      )}
      {meta.kind === 'plugin' && <PluginChannelFields editing={editing} />}
      {telecom ? (
        <TelecomChannelFields
          type={type}
          editing={editing}
          channel={channel}
          secretField={secretField}
        />
      ) : (
        secretField
      )}
      {/* 机器人签名密钥（钉钉加签 / 飞书签名校验）：可选、只写不读；语音渠道的回调令牌在其字段组里单独渲染 */}
      {meta.signSecretSupported && !telecom && (
        <>
          <ProFormText.Password
            name="signSecret"
            label={t('pages.notify.channel.form.signSecret')}
            colProps={HALF}
            tooltip={t('pages.notify.channel.form.signSecret.tooltip')}
            placeholder={
              editing
                ? t('pages.notify.channel.form.signSecret.editPlaceholder')
                : t('pages.notify.channel.form.signSecret.placeholder')
            }
            fieldProps={{ autoComplete: 'new-password' }}
            rules={[rules.max(512)]}
          />
          {editing && (
            <ProFormSwitch
              name="clearSignSecret"
              label={t('pages.notify.channel.form.clearSignSecret')}
              colProps={HALF}
              tooltip={t('pages.notify.channel.form.clearSignSecret.tooltip')}
            />
          )}
        </>
      )}
    </>
  );
};
