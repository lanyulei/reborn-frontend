/**
 * 修改模板版本的估价规则：对计划里的资源按「资源地址前缀 + 某个属性的取值」查月费用。价格由模板的维护者填写，
 * 会变，所以不必为它发新版本。删掉全部规则后保存 = 取消估价。
 * 金额在接口里就是十进制字符串（至多两位小数），这里原样提交，不经过浮点数。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { DrawerForm, ProFormText } from '@ant-design/pro-components';
import { App, Button, Col, Form, Input, Row } from 'antd';
import type React from 'react';
import { saveProvisionTemplatePricing } from '@/services/provision/template';
import type {
  ProvisionPriceItem,
  ProvisionTemplateVersion,
} from '@/services/provision/typings';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { useProvisionStyles } from '../components/styles';
import {
  CURRENCY_REGEX,
  MONEY_REGEX,
  TEMPLATE_FORM_LIMITS,
} from '../components/templateMeta';

interface PriceRow {
  resource: string;
  label?: string;
  attribute?: string;
  /** 不分取值时的月费用 */
  monthly?: string;
  /** 按取值定价：一行一个，「取值=月费用」 */
  pricesText?: string;
}

interface PricingFormValues {
  currency: string;
  items?: PriceRow[];
}

/** 「取值=月费用」的各行 → 取值到金额；有写错的行返回 undefined */
const parsePrices = (text?: string): Record<string, string> | undefined => {
  const prices: Record<string, string> = {};
  for (const line of (text ?? '').split('\n')) {
    if (!line.trim()) continue;
    // 取值里可能有等号：以最后一个等号分开
    const at = line.lastIndexOf('=');
    const key = at > 0 ? line.slice(0, at).trim() : '';
    const amount = at > 0 ? line.slice(at + 1).trim() : '';
    if (!key || !MONEY_REGEX.test(amount) || key in prices) return undefined;
    prices[key] = amount;
  }
  return prices;
};

const toRows = (items?: ProvisionPriceItem[]): PriceRow[] =>
  (items ?? []).map((item) => ({
    resource: item.resource,
    label: item.label,
    attribute: item.attribute,
    monthly: item.monthly,
    pricesText: Object.entries(item.prices ?? {})
      .map(([value, amount]) => `${value}=${amount}`)
      .join('\n'),
  }));

const toItems = (rows?: PriceRow[]): ProvisionPriceItem[] =>
  (rows ?? []).map((row) => {
    const attribute = row.attribute?.trim() ?? '';
    return {
      resource: row.resource.trim(),
      label: row.label?.trim() ?? '',
      attribute,
      ...(attribute
        ? { prices: parsePrices(row.pricesText) ?? {} }
        : { monthly: row.monthly?.trim() ?? '' }),
    };
  });

export const PricingForm: React.FC<{
  version: ProvisionTemplateVersion;
  onClose: () => void;
  onSaved: () => void;
}> = ({ version, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const { styles } = useProvisionStyles();
  const label = (id: string) => t(`pages.provision.pricing.${id}`);

  return (
    <DrawerForm<PricingFormValues>
      title={t('pages.provision.pricing.edit.title', { label: version.label })}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      colProps={{ span: 12 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={{
        currency: version.pricing?.currency || 'CNY',
        items: toRows(version.pricing?.items),
      }}
      submitter={submitter.save}
      onFinish={async (values) => {
        const items = toItems(values.items);
        try {
          await saveProvisionTemplatePricing(
            version.id,
            items.length > 0
              ? { currency: values.currency.trim(), items }
              : undefined,
          );
          message.success(
            items.length > 0 ? t('common.msg.saved') : label('cleared'),
          );
          onSaved();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormText
        name="currency"
        label={label('currency')}
        tooltip={label('currency.tooltip')}
        rules={[
          rules.required(label('currency')),
          { pattern: CURRENCY_REGEX, message: label('currency.rule') },
        ]}
      />
      <Col span={24}>
        <div className={styles.hint} style={{ marginBottom: 12 }}>
          {label('edit.hint')}
        </div>
        <Form.List
          name="items"
          rules={[
            {
              validator: async (_, value?: PriceRow[]) => {
                const keys = (value ?? []).map(
                  (row) =>
                    `${(row?.resource ?? '').trim().replace(/\.$/, '')}\n${row?.attribute?.trim() ?? ''}`,
                );
                if (new Set(keys).size !== keys.length) {
                  throw new Error(label('duplicate'));
                }
              },
            },
          ]}
        >
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map((field) => (
                <div key={field.key} className={styles.itemCard}>
                  <Row gutter={12}>
                    <Col span={11}>
                      <Form.Item
                        name={[field.name, 'resource']}
                        label={label('resource')}
                        tooltip={label('resource.tooltip')}
                        rules={[
                          rules.required(label('resource')),
                          rules.max(255),
                        ]}
                      >
                        <Input
                          className={styles.codeInput}
                          placeholder="alicloud_instance."
                        />
                      </Form.Item>
                    </Col>
                    <Col span={11}>
                      <Form.Item
                        name={[field.name, 'label']}
                        label={label('label')}
                        rules={[rules.max(64)]}
                      >
                        <Input />
                      </Form.Item>
                    </Col>
                    <Col span={2} style={{ textAlign: 'end' }}>
                      <Button
                        type="text"
                        icon={<DeleteOutlined />}
                        aria-label={t('common.action.remove')}
                        onClick={() => remove(field.name)}
                      />
                    </Col>
                    <Col span={11}>
                      <Form.Item
                        name={[field.name, 'attribute']}
                        label={label('attribute')}
                        tooltip={label('attribute.tooltip')}
                        rules={[rules.max(128)]}
                      >
                        <Input
                          className={styles.codeInput}
                          placeholder="instance_type"
                        />
                      </Form.Item>
                    </Col>
                    <Form.Item
                      noStyle
                      shouldUpdate={(prev, next) =>
                        prev.items?.[field.name]?.attribute !==
                        next.items?.[field.name]?.attribute
                      }
                    >
                      {({ getFieldValue }) =>
                        (
                          getFieldValue(['items', field.name, 'attribute']) ??
                          ''
                        ).trim() ? (
                          <Col span={24}>
                            <Form.Item
                              name={[field.name, 'pricesText']}
                              label={label('prices')}
                              tooltip={label('prices.tooltip')}
                              rules={[
                                {
                                  validator: async (
                                    _: unknown,
                                    value?: string,
                                  ) => {
                                    const prices = parsePrices(value);
                                    const n = Object.keys(prices ?? {}).length;
                                    if (
                                      !prices ||
                                      n === 0 ||
                                      n > TEMPLATE_FORM_LIMITS.priceEntries
                                    ) {
                                      throw new Error(label('prices.rule'));
                                    }
                                  },
                                },
                              ]}
                            >
                              <Input.TextArea
                                className={styles.codeInput}
                                autoSize={{ minRows: 2, maxRows: 10 }}
                                placeholder={'ecs.g7.large=320.50'}
                              />
                            </Form.Item>
                          </Col>
                        ) : (
                          <Col span={11}>
                            <Form.Item
                              name={[field.name, 'monthly']}
                              label={label('monthly')}
                              rules={[
                                rules.required(label('monthly')),
                                {
                                  pattern: MONEY_REGEX,
                                  message: label('money.rule'),
                                },
                              ]}
                            >
                              <Input placeholder="320.50" />
                            </Form.Item>
                          </Col>
                        )
                      }
                    </Form.Item>
                  </Row>
                </div>
              ))}
              <Form.ErrorList errors={errors} />
              <Button
                icon={<PlusOutlined />}
                disabled={fields.length >= TEMPLATE_FORM_LIMITS.priceItems}
                style={{ marginBottom: 16 }}
                onClick={() => add({ resource: '' })}
              >
                {label('add')}
              </Button>
            </>
          )}
        </Form.List>
      </Col>
    </DrawerForm>
  );
};
