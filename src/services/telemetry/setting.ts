/** TelemetrySettingService 模块设置（单行，乐观锁）与可用状态。 */
import { authRequest } from '@/services/system/request';
import { telemetryRequest } from './request';
import type {
  TelemetrySettings,
  TelemetrySettingsResult,
  TelemetryStatus,
} from './typings';

/** GetTelemetrySettings 查看模块设置 */
export async function getTelemetrySettings(): Promise<TelemetrySettingsResult> {
  return telemetryRequest<TelemetrySettingsResult>(
    '/api/v1/telemetry/setting',
    { method: 'GET', silent: true },
  );
}

/** UpdateTelemetrySettings 修改模块设置（整体替换）；version 不一致 409 TELEMETRY_VERSION_CONFLICT */
export async function updateTelemetrySettings(body: {
  settings: TelemetrySettings;
  version: number;
}): Promise<{ settings?: TelemetrySettings; version?: number }> {
  return telemetryRequest<{ settings?: TelemetrySettings; version?: number }>(
    '/api/v1/telemetry/setting',
    { method: 'PUT', data: body },
  );
}

/**
 * GetTelemetryStatus 模块可用状态（任何登录用户可调）。恒静默：失败由调用方按「不可用」处理，不提示
 * （见 @/features/telemetry/hooks）。它只是决定入口显隐的探测，令牌失效时也不由它跳登录页
 * （启动期与 /me 并行，跳转交给 /me 那一路，避免双重跳转）。
 */
export async function getTelemetryStatus(): Promise<TelemetryStatus> {
  return authRequest<TelemetryStatus>('/api/v1/telemetry/status', {
    method: 'GET',
    silent: true,
    redirectOnInvalid: false,
  });
}
