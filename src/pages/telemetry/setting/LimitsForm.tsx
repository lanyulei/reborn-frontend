/** 限额：模块级的查询与审计设置（单行，保存带乐观锁版本）。数据源各自的限额在数据源表单里。 */
import { ProForm, ProFormDigit } from '@ant-design/pro-components';
import { useQuery, useQueryClient } from '@umijs/max';
import { Alert, App, Button, Card, Spin } from 'antd';
import type React from 'react';
import { HALF } from '@/constants/layout';
import { TELEMETRY_STATUS_QUERY_KEY } from '@/features/telemetry/hooks';
import { usePermissions } from '@/services/system/permissions';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import {
  getTelemetrySettings,
  updateTelemetrySettings,
} from '@/services/telemetry/setting';
import type { TelemetrySettings } from '@/services/telemetry/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const SETTINGS_QUERY_KEY = ['telemetry', 'setting'] as const;

/** 各项的范围与缺省值（与后端校验一致） */
const FIELDS: {
  name: keyof TelemetrySettings;
  min: number;
  max: number;
  fallback: number;
}[] = [
  { name: 'defaultRangeMinutes', min: 1, max: 10080, fallback: 15 },
  { name: 'queryTimeoutSeconds', min: 1, max: 30, fallback: 30 },
  { name: 'userConcurrency', min: 1, max: 20, fallback: 3 },
  { name: 'exportMaxRows', min: 1000, max: 1000000, fallback: 50000 },
  { name: 'tailMaxMinutes', min: 1, max: 240, fallback: 30 },
  { name: 'auditRetentionDays', min: 7, max: 3650, fallback: 180 },
];

export const LimitsForm: React.FC = () => {
  const t = useT();
  const has = usePermissions();
  const rules = useFormRules();
  const { message } = App.useApp();
  const queryClient = useQueryClient();
  const {
    data: result,
    error: failure,
    isFetching: loading,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: SETTINGS_QUERY_KEY,
    queryFn: () => getTelemetrySettings(),
  });
  const editable = has('telemetry.setting.limits');

  if (loading && !result) return <Spin />;
  // 加载失败不渲染可编辑的空表单，避免把缺省值当设置保存
  if (!result) {
    return (
      <Alert
        type="error"
        showIcon
        title={t('pages.telemetry.setting.limits.loadFailed')}
        description={failure ? getTelemetryErrorMessage(failure) : undefined}
        action={
          <Button size="small" loading={loading} onClick={() => void load()}>
            {t('common.action.retry')}
          </Button>
        }
      />
    );
  }
  const settings = result.settings ?? {};

  return (
    <Card variant="outlined" title={t('pages.telemetry.setting.tab.limits')}>
      <ProForm<TelemetrySettings>
        key={result.version}
        grid
        rowProps={{ gutter: 16 }}
        disabled={!editable}
        initialValues={Object.fromEntries(
          FIELDS.map((field) => [
            field.name,
            settings[field.name] || field.fallback,
          ]),
        )}
        submitter={
          editable
            ? {
                searchConfig: { submitText: t('common.action.save') },
                resetButtonProps: { style: { display: 'none' } },
              }
            : false
        }
        onFinish={async (values) => {
          const saved = await updateTelemetrySettings({
            settings: values,
            version: result.version ?? 1,
          });
          // 保存接口返回的最新设置（含新版本号）直接换上
          queryClient.setQueryData(SETTINGS_QUERY_KEY, { ...result, ...saved });
          // 检索页用到的几项（缺省范围、导出上限、追踪时长）随模块状态下发
          void queryClient.invalidateQueries({
            queryKey: TELEMETRY_STATUS_QUERY_KEY,
          });
          message.success(t('common.msg.saved'));
        }}
      >
        {FIELDS.map((field) => (
          <ProFormDigit
            key={field.name}
            name={field.name}
            label={t(`pages.telemetry.setting.limits.${field.name}`)}
            extra={t(`pages.telemetry.setting.limits.${field.name}.hint`, {
              min: field.min,
              max: field.max,
              fallback: field.fallback,
            })}
            colProps={HALF}
            min={field.min}
            max={field.max}
            fieldProps={{ precision: 0 }}
            rules={[
              rules.required(t(`pages.telemetry.setting.limits.${field.name}`)),
            ]}
          />
        ))}
      </ProForm>
    </Card>
  );
};
