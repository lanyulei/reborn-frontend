/** 配置面板：定时 / 自动任务 / 子流程节点的配置表单 */
import { Alert, Form, Input, Radio, Select } from 'antd';
import type React from 'react';
import { inputPlaceholder, useT } from '@/utils/i18n';
import {
  DurationInput,
  FieldInput,
  type FlowConfigDeps,
  NAME_MAX,
} from './configShared';
import {
  SIGNAL_PATTERN,
  type StepNode,
  TIMER_MODES,
  type TimerMode,
} from './model';

/** 定时 / 自动任务 / 子流程节点的配置 */
export const WaitForm: React.FC<{
  node: StepNode;
  deps: FlowConfigDeps;
  update: (fn: (node: StepNode) => void) => void;
}> = ({ node, deps, update }) => {
  const t = useT();
  const name = (
    <Form.Item label={t('component.flow.field.name')} required>
      <Input
        placeholder={inputPlaceholder()}
        value={node.name}
        maxLength={NAME_MAX}
        showCount
        onChange={(e) =>
          update((n) => {
            n.name = e.target.value;
          })
        }
      />
    </Form.Item>
  );
  if (node.kind === 'timer') {
    const timer = node.timer ?? { mode: 'delay' as const };
    const signal = timer.signal ?? '';
    return (
      <Form layout="vertical">
        {name}
        <Form.Item label={t('component.flow.field.timerMode')} required>
          <Radio.Group
            value={timer.mode}
            options={TIMER_MODES.map((mode) => ({
              value: mode,
              label: t(`component.flow.timer.${mode}`),
            }))}
            onChange={(e) =>
              update((n) => {
                const mode = e.target.value as TimerMode;
                n.timer = {
                  ...timer,
                  mode,
                  duration:
                    mode === 'delay'
                      ? (timer.duration ?? { value: 1, unit: 'hour' })
                      : timer.duration,
                };
              })
            }
          />
        </Form.Item>
        {timer.mode === 'delay' && (
          <Form.Item label={t('component.flow.field.duration')} required>
            <DurationInput
              value={timer.duration ?? { value: 1, unit: 'hour' }}
              onChange={(duration) =>
                update((n) => {
                  n.timer = { ...timer, duration };
                })
              }
            />
          </Form.Item>
        )}
        {timer.mode === 'until' && (
          <Form.Item
            label={t('component.flow.field.untilField')}
            required
            extra={t('component.flow.field.untilField.extra')}
          >
            <FieldInput
              value={timer.field}
              fields={deps.fields}
              placeholder={t('component.flow.rule.field.placeholder')}
              onChange={(field) =>
                update((n) => {
                  n.timer = { ...timer, field };
                })
              }
            />
          </Form.Item>
        )}
        {timer.mode === 'signal' && (
          <Form.Item
            label={t('component.flow.field.signal')}
            required
            validateStatus={
              signal && !SIGNAL_PATTERN.test(signal) ? 'error' : undefined
            }
            help={
              signal && !SIGNAL_PATTERN.test(signal)
                ? t('component.flow.field.signal.pattern')
                : undefined
            }
            extra={t('component.flow.field.signal.extra')}
          >
            <Input
              value={signal}
              maxLength={64}
              placeholder="payment.confirmed"
              onChange={(e) =>
                update((n) => {
                  n.timer = { ...timer, signal: e.target.value.trim() };
                })
              }
            />
          </Form.Item>
        )}
      </Form>
    );
  }
  if (node.kind === 'service') {
    const id = node.service?.webhookId ?? '';
    const hooks = deps.webhooks ?? [];
    const current = hooks.find((h) => h.id === id);
    return (
      <Form layout="vertical">
        {name}
        <Form.Item
          label={t('component.flow.field.webhook')}
          required
          extra={t('component.flow.field.webhook.extra')}
        >
          <Select
            value={id || undefined}
            placeholder={t('component.flow.field.webhook.placeholder')}
            showSearch={{ optionFilterProp: 'label' }}
            options={[
              ...hooks.map((h) => ({
                value: h.id,
                label: h.enabled
                  ? h.name
                  : t('component.flow.field.webhook.disabled', {
                      name: h.name,
                    }),
              })),
              // 已选的端点不在列表里（被删除 / 无权查看）：仍列出以便看清并改掉
              ...(id && !current
                ? [{ value: id, label: node.service?.label || id }]
                : []),
            ]}
            onChange={(webhookId: string) =>
              update((n) => {
                n.service = {
                  webhookId,
                  label: hooks.find((h) => h.id === webhookId)?.name,
                };
              })
            }
          />
        </Form.Item>
        {id && deps.webhooks && !current?.enabled && (
          <Alert
            type="warning"
            showIcon
            title={t(
              current
                ? 'component.flow.field.webhook.warn.disabled'
                : 'component.flow.field.webhook.warn.missing',
            )}
          />
        )}
      </Form>
    );
  }
  const key = node.subProcess?.definitionKey ?? '';
  const definitions = deps.definitions ?? [];
  return (
    <Form layout="vertical">
      {name}
      <Form.Item
        label={t('component.flow.field.subProcess')}
        required
        extra={t('component.flow.field.subProcess.extra')}
      >
        <Select
          value={key || undefined}
          placeholder={t('component.flow.field.subProcess.placeholder')}
          showSearch={{ optionFilterProp: 'label' }}
          options={[
            ...definitions.map((d) => ({ value: d.key, label: d.name })),
            ...(key && !definitions.some((d) => d.key === key)
              ? [{ value: key, label: node.subProcess?.label || key }]
              : []),
          ]}
          onChange={(definitionKey: string) =>
            update((n) => {
              n.subProcess = {
                definitionKey,
                label: definitions.find((d) => d.key === definitionKey)?.name,
              };
            })
          }
        />
      </Form.Item>
    </Form>
  );
};
