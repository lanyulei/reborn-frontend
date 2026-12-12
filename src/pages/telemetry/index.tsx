/**
 * /telemetry 落地：按权限跳到第一个可访问的子页（同 /monitor 的落地方式）。
 */
import type React from 'react';
import { AccessLanding, type Landing } from '@/components/RouteTabs';

const LANDINGS: Landing[] = [
  ['canTelemetryLog', '/telemetry/log'],
  ['canTelemetryTrace', '/telemetry/trace'],
  ['canTelemetryDatasource', '/telemetry/datasource'],
  ['canTelemetryCollect', '/telemetry/collect'],
  ['canTelemetryScope', '/telemetry/scope'],
  ['canTelemetryAudit', '/telemetry/audit'],
  ['canTelemetrySetting', '/telemetry/setting'],
];

const TelemetryIndex: React.FC = () => <AccessLanding landings={LANDINGS} />;

export default TelemetryIndex;
