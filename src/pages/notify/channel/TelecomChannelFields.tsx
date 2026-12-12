/** 通知渠道表单：短信 / 语音渠道的字段组（供应商、模板变量、限额；语音另有外呼与回调令牌） */
import {
  ProForm,
  ProFormDependency,
  ProFormDigit,
  ProFormList,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { Alert, Button, Col, Form, Typography } from 'antd';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import type {
  NotifyChannel,
  NotifyChannelType,
} from '@/services/notify/typings';
import { useFormRules, useT } from '@/utils/i18n';
import {
  generateCallbackToken,
  isVoiceChannel,
  TELECOM_CALLBACK_TOKEN_REGEX,
  TELECOM_MAX_PARAM_LEN,
  TELECOM_MAX_PARAMS,
  TELECOM_SOURCE_KINDS,
  type TelecomParamRow,
} from './helpers';

/** 供应商凭据标识、模板编号的写法（后端 telecomIDPattern） */
const TELECOM_ID_REGEX = /^[A-Za-z0-9_.-]{1,64}$/;
const TELECOM_REGION_REGEX = /^[a-z0-9-]{1,32}$/;
const TELECOM_COUNTRY_CODE_REGEX = /^[1-9][0-9]{0,3}$/;
const TELECOM_PARAM_NAME_REGEX = /^[A-Za-z_][A-Za-z0-9_]{0,31}$/;
/** 载荷字段的点分路径，至多 8 段 */
const TELECOM_PAYLOAD_PATH_REGEX = /^[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+){0,7}$/;
/** 主叫显示号码：数字，可带 + */
const TELECOM_SHOW_NUMBER_REGEX = /^\+?[0-9]{3,31}$/;

/** 模板变量一行在 24 栅格里的占位：变量名 / 来源 / 来源内容 / 最大长度 */
const PARAM_NAME_COL = { span: 6 };
const PARAM_KIND_COL = { span: 6 };
const PARAM_VALUE_COL = { span: 8 };
const PARAM_LEN_COL = { span: 4 };

/** 开了按键认领或未接重拨：这两项都靠供应商回调，必须有回调令牌 */
const needsCallback = (ackKey?: string, redial?: number) =>
  Boolean(ackKey) || (redial ?? 0) > 0;

/**
 * 短信 / 语音渠道字段。
 * - 供应商创建后不可改；不属于当前供应商 / 类型的项不渲染也不提交。
 * - 数值类限额留空 = 交后端补缺省值（占位里写明缺省值）。
 * - 语音的回调令牌走 signSecret（只写不读）：完整回调地址只在刚生成 / 刚输入时给出，
 *   保存后只剩路径。
 * channel 为编辑态已落库的渠道（取 hasSignSecret / callbackPath）；secretField 是外层统一的供应商密钥输入。
 */
export const TelecomChannelFields: React.FC<{
  type: NotifyChannelType;
  editing?: boolean;
  channel?: NotifyChannel | null;
  secretField: React.ReactNode;
}> = ({ type, editing, channel, secretField }) => {
  const t = useT();
  const rules = useFormRules();
  const form = Form.useFormInstance();
  const voice = isVoiceChannel(type);
  const hasToken = Boolean(editing && channel?.hasSignSecret);
  const callbackPath = channel?.callbackPath;
  const sourceOptions = TELECOM_SOURCE_KINDS.map((kind) => ({
    value: kind,
    label: t(`pages.notify.channel.telecom.source.${kind}`),
  }));
  const tokenLabel = t('pages.notify.channel.telecom.token');

  return (
    <>
      <ProFormSelect
        name="tcProvider"
        label={t('pages.notify.channel.telecom.provider')}
        colProps={HALF}
        tooltip={t('pages.notify.channel.telecom.provider.tooltip')}
        disabled={editing}
        allowClear={false}
        options={[
          { value: 'aliyun', label: t('enum.telecomProvider.aliyun') },
          { value: 'tencent', label: t('enum.telecomProvider.tencent') },
        ]}
        rules={[rules.select(t('pages.notify.channel.telecom.provider'))]}
      />
      <ProFormDependency name={['tcProvider']}>
        {({ tcProvider }) => {
          if (!tcProvider) return null;
          const tencent = tcProvider === 'tencent';
          const keyLabel = tencent ? 'SecretId' : 'AccessKey ID';
          const regionLabel = t('pages.notify.channel.telecom.region');
          const appIdLabel = t('pages.notify.channel.telecom.appId');
          const signNameLabel = t('pages.notify.channel.telecom.signName');
          const templateLabel = t('pages.notify.channel.telecom.templateCode');
          return (
            <>
              <ProFormText
                name="tcAccessKeyId"
                label={keyLabel}
                colProps={HALF}
                tooltip={
                  editing
                    ? t('pages.notify.channel.telecom.accessKeyId.editTooltip')
                    : undefined
                }
                fieldProps={{ autoComplete: 'off' }}
                rules={[
                  rules.required(keyLabel),
                  {
                    pattern: TELECOM_ID_REGEX,
                    message: t('pages.notify.channel.telecom.id.rule'),
                  },
                ]}
              />
              {secretField}
              <ProFormText
                name="tcRegion"
                label={regionLabel}
                colProps={HALF}
                tooltip={t('pages.notify.channel.telecom.region.tooltip')}
                placeholder={
                  tencent
                    ? 'ap-guangzhou'
                    : t('pages.notify.channel.telecom.region.aliyunPlaceholder')
                }
                rules={[
                  ...(tencent ? [rules.required(regionLabel)] : []),
                  {
                    pattern: TELECOM_REGION_REGEX,
                    message: t('pages.notify.channel.telecom.region.rule'),
                  },
                ]}
              />
              {tencent && (
                <ProFormText
                  name="tcAppId"
                  label={appIdLabel}
                  colProps={HALF}
                  tooltip={t('pages.notify.channel.telecom.appId.tooltip')}
                  rules={[
                    rules.required(appIdLabel),
                    {
                      pattern: TELECOM_ID_REGEX,
                      message: t('pages.notify.channel.telecom.id.rule'),
                    },
                  ]}
                />
              )}
              {!voice && (
                <ProFormText
                  name="tcSignName"
                  label={signNameLabel}
                  colProps={HALF}
                  tooltip={t('pages.notify.channel.telecom.signName.tooltip')}
                  rules={[rules.required(signNameLabel), rules.max(32)]}
                />
              )}
              <ProFormText
                name="tcTemplateCode"
                label={templateLabel}
                colProps={HALF}
                tooltip={t('pages.notify.channel.telecom.templateCode.tooltip')}
                placeholder={
                  tencent
                    ? t(
                        'pages.notify.channel.telecom.templateCode.tencentPlaceholder',
                      )
                    : voice
                      ? 'TTS_…'
                      : 'SMS_…'
                }
                rules={[
                  rules.required(templateLabel),
                  {
                    pattern: TELECOM_ID_REGEX,
                    message: t('pages.notify.channel.telecom.id.rule'),
                  },
                ]}
              />
              <ProFormText
                name="tcCountryCode"
                label={t('pages.notify.channel.telecom.countryCode')}
                colProps={HALF}
                tooltip={t(
                  voice && !tencent
                    ? 'pages.notify.channel.telecom.countryCode.aliyunVoiceTooltip'
                    : 'pages.notify.channel.telecom.countryCode.tooltip',
                )}
                placeholder="86"
                rules={[
                  {
                    pattern: TELECOM_COUNTRY_CODE_REGEX,
                    message: t('pages.notify.channel.telecom.countryCode.rule'),
                  },
                ]}
              />
              <ProFormList
                name="tcParams"
                label={t('pages.notify.channel.telecom.params')}
                colProps={FULL}
                tooltip={t(
                  tencent
                    ? 'pages.notify.channel.telecom.params.tencentTooltip'
                    : 'pages.notify.channel.telecom.params.aliyunTooltip',
                )}
                max={TELECOM_MAX_PARAMS}
                arrowSort
                copyIconProps={false}
                creatorRecord={{ sourceKind: 'title' }}
                creatorButtonProps={{
                  creatorButtonText: t(
                    'pages.notify.channel.telecom.params.add',
                  ),
                }}
              >
                <ProForm.Group colProps={FULL} rowProps={{ gutter: 8 }}>
                  <ProFormText
                    name="name"
                    colProps={PARAM_NAME_COL}
                    placeholder={t('pages.notify.channel.telecom.params.name')}
                    rules={[
                      rules.required(
                        t('pages.notify.channel.telecom.params.name'),
                      ),
                      {
                        pattern: TELECOM_PARAM_NAME_REGEX,
                        message: t(
                          'pages.notify.channel.telecom.params.name.rule',
                        ),
                      },
                      {
                        // 变量名不能重复（阿里云按名字传值）
                        validator: (_: unknown, value?: string) => {
                          const rows: TelecomParamRow[] =
                            form.getFieldValue('tcParams') ?? [];
                          return value &&
                            rows.filter((row) => row?.name === value).length > 1
                            ? Promise.reject(
                                new Error(
                                  t(
                                    'pages.notify.channel.telecom.params.name.duplicate',
                                  ),
                                ),
                              )
                            : Promise.resolve();
                        },
                      },
                    ]}
                  />
                  <ProFormSelect
                    name="sourceKind"
                    colProps={PARAM_KIND_COL}
                    allowClear={false}
                    options={sourceOptions}
                    placeholder={t(
                      'pages.notify.channel.telecom.params.source',
                    )}
                    rules={[
                      rules.select(
                        t('pages.notify.channel.telecom.params.source'),
                      ),
                    ]}
                  />
                  <ProFormDependency name={['sourceKind']}>
                    {({ sourceKind }) => {
                      if (sourceKind === 'payload') {
                        return (
                          <ProFormText
                            name="sourceValue"
                            colProps={PARAM_VALUE_COL}
                            placeholder={t(
                              'pages.notify.channel.telecom.params.payload.placeholder',
                            )}
                            rules={[
                              {
                                required: true,
                                pattern: TELECOM_PAYLOAD_PATH_REGEX,
                                message: t(
                                  'pages.notify.channel.telecom.params.payload.rule',
                                ),
                              },
                              rules.max(150),
                            ]}
                          />
                        );
                      }
                      if (sourceKind === 'const') {
                        return (
                          <ProFormText
                            name="sourceValue"
                            colProps={PARAM_VALUE_COL}
                            placeholder={t(
                              'pages.notify.channel.telecom.params.const.placeholder',
                            )}
                            rules={[
                              rules.required(
                                t('pages.notify.channel.telecom.source.const'),
                              ),
                              rules.max(150),
                            ]}
                          />
                        );
                      }
                      return <Col {...PARAM_VALUE_COL} />;
                    }}
                  </ProFormDependency>
                  <ProFormDigit
                    name="maxLen"
                    colProps={PARAM_LEN_COL}
                    placeholder={t(
                      'pages.notify.channel.telecom.params.maxLen',
                    )}
                    min={0}
                    max={TELECOM_MAX_PARAM_LEN}
                    fieldProps={{ precision: 0 }}
                  />
                </ProForm.Group>
              </ProFormList>
              <ProFormDigit
                name="tcDailyLimit"
                label={t('pages.notify.channel.telecom.dailyLimit')}
                colProps={HALF}
                tooltip={t('pages.notify.channel.telecom.dailyLimit.tooltip')}
                placeholder={t(
                  'pages.notify.channel.telecom.dailyLimit.placeholder',
                )}
                min={0}
                max={1000000}
                fieldProps={{ precision: 0 }}
              />
              <ProFormDigit
                name="tcRecipientIntervalS"
                label={t('pages.notify.channel.telecom.recipientInterval')}
                colProps={HALF}
                tooltip={t(
                  'pages.notify.channel.telecom.recipientInterval.tooltip',
                )}
                placeholder={t(
                  voice
                    ? 'pages.notify.channel.telecom.recipientInterval.voicePlaceholder'
                    : 'pages.notify.channel.telecom.recipientInterval.smsPlaceholder',
                )}
                min={0}
                max={3600}
                fieldProps={{ precision: 0 }}
              />
              <ProFormDigit
                name="tcRecipientHourlyLimit"
                label={t('pages.notify.channel.telecom.recipientHourly')}
                colProps={HALF}
                tooltip={t(
                  'pages.notify.channel.telecom.recipientHourly.tooltip',
                )}
                placeholder={t(
                  voice
                    ? 'pages.notify.channel.telecom.recipientHourly.voicePlaceholder'
                    : 'pages.notify.channel.telecom.recipientHourly.smsPlaceholder',
                )}
                min={0}
                max={1000}
                fieldProps={{ precision: 0 }}
              />
              {voice && !tencent && (
                <ProFormText
                  name="tcShowNumber"
                  label={t('pages.notify.channel.telecom.showNumber')}
                  colProps={HALF}
                  tooltip={t('pages.notify.channel.telecom.showNumber.tooltip')}
                  placeholder={t(
                    'pages.notify.channel.telecom.showNumber.placeholder',
                  )}
                  rules={[
                    {
                      pattern: TELECOM_SHOW_NUMBER_REGEX,
                      message: t(
                        'pages.notify.channel.telecom.showNumber.rule',
                      ),
                    },
                  ]}
                />
              )}
            </>
          );
        }}
      </ProFormDependency>
      {voice && (
        <>
          <ProFormDigit
            name="tcPlayTimes"
            label={t('pages.notify.channel.telecom.playTimes')}
            colProps={HALF}
            placeholder={t(
              'pages.notify.channel.telecom.playTimes.placeholder',
            )}
            min={1}
            max={3}
            fieldProps={{ precision: 0 }}
          />
          <ProFormText
            name="tcAckKey"
            label={t('pages.notify.channel.telecom.ackKey')}
            colProps={HALF}
            tooltip={t('pages.notify.channel.telecom.ackKey.tooltip')}
            placeholder={t('pages.notify.channel.telecom.ackKey.placeholder')}
            fieldProps={{ maxLength: 1 }}
            rules={[
              {
                pattern: /^[0-9]$/,
                message: t('pages.notify.channel.telecom.ackKey.rule'),
              },
            ]}
          />
          <ProFormDigit
            name="tcRedial"
            label={t('pages.notify.channel.telecom.redial')}
            colProps={HALF}
            tooltip={t('pages.notify.channel.telecom.redial.tooltip')}
            placeholder={t('pages.notify.channel.telecom.redial.placeholder')}
            min={0}
            max={3}
            fieldProps={{ precision: 0 }}
          />
          <ProFormDependency name={['tcRedial']}>
            {({ tcRedial }) =>
              (tcRedial ?? 0) > 0 ? (
                <ProFormDigit
                  name="tcRedialIntervalS"
                  label={t('pages.notify.channel.telecom.redialInterval')}
                  colProps={HALF}
                  placeholder={t(
                    'pages.notify.channel.telecom.redialInterval.placeholder',
                  )}
                  min={30}
                  max={600}
                  fieldProps={{ precision: 0 }}
                />
              ) : null
            }
          </ProFormDependency>
          {/* 回调令牌：供应商回调入口唯一的凭据，只写不读 */}
          <ProFormText.Password
            name="signSecret"
            label={tokenLabel}
            colProps={HALF}
            tooltip={t('pages.notify.channel.telecom.token.tooltip')}
            placeholder={t(
              hasToken
                ? 'pages.notify.channel.telecom.token.editPlaceholder'
                : 'pages.notify.channel.telecom.token.placeholder',
            )}
            fieldProps={{ autoComplete: 'new-password' }}
            dependencies={['tcAckKey', 'tcRedial', 'clearSignSecret']}
            addonAfter={
              <Button
                onClick={() => {
                  form.setFieldValue('signSecret', generateCallbackToken());
                  void form.validateFields(['signSecret']);
                }}
              >
                {t('pages.notify.channel.telecom.token.generate')}
              </Button>
            }
            rules={[
              {
                pattern: TELECOM_CALLBACK_TOKEN_REGEX,
                message: t('pages.notify.channel.telecom.token.rule'),
              },
              ({ getFieldValue }) => ({
                validator: (_, value?: string) =>
                  !value &&
                  needsCallback(
                    getFieldValue('tcAckKey'),
                    getFieldValue('tcRedial'),
                  ) &&
                  (!hasToken || getFieldValue('clearSignSecret'))
                    ? Promise.reject(
                        new Error(
                          t('pages.notify.channel.telecom.token.required'),
                        ),
                      )
                    : Promise.resolve(),
              }),
            ]}
          />
          {hasToken && (
            <ProFormSwitch
              name="clearSignSecret"
              label={t('pages.notify.channel.telecom.token.clear')}
              colProps={HALF}
              tooltip={t('pages.notify.channel.telecom.token.clear.tooltip')}
            />
          )}
          <ProFormDependency name={['signSecret', 'clearSignSecret']}>
            {({ signSecret, clearSignSecret }) => {
              const typed =
                !clearSignSecret &&
                TELECOM_CALLBACK_TOKEN_REGEX.test(signSecret ?? '')
                  ? (signSecret as string)
                  : '';
              let address: React.ReactNode;
              if (!callbackPath) {
                // 新建：路径里带渠道 ID，保存后才有
                address = t(
                  'pages.notify.channel.telecom.callback.afterCreate',
                );
              } else if (typed) {
                address = (
                  <Typography.Text
                    code
                    copyable={{ text: `${callbackPath}/${typed}` }}
                    style={{ wordBreak: 'break-all' }}
                  >
                    {`${callbackPath}/${typed}`}
                  </Typography.Text>
                );
              } else if (hasToken && !clearSignSecret) {
                address = (
                  <>
                    <Typography.Text code style={{ wordBreak: 'break-all' }}>
                      {`${callbackPath}/`}
                      {t('pages.notify.channel.telecom.callback.tokenMark')}
                    </Typography.Text>
                    <div>
                      {t('pages.notify.channel.telecom.callback.tokenHidden')}
                    </div>
                  </>
                );
              } else {
                address = (
                  <>
                    <Typography.Text code style={{ wordBreak: 'break-all' }}>
                      {`${callbackPath}/`}
                      {t('pages.notify.channel.telecom.callback.tokenMark')}
                    </Typography.Text>
                    <div>
                      {t('pages.notify.channel.telecom.callback.noToken')}
                    </div>
                  </>
                );
              }
              return (
                <Col span={24} style={{ marginBottom: 24 }}>
                  <Alert
                    type="info"
                    showIcon
                    title={t('pages.notify.channel.telecom.callback.title')}
                    description={
                      <>
                        <div>{address}</div>
                        <div>
                          {t('pages.notify.channel.telecom.callback.desc')}
                        </div>
                      </>
                    }
                  />
                </Col>
              );
            }}
          </ProFormDependency>
        </>
      )}
    </>
  );
};
