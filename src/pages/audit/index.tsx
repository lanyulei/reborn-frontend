/**
 * 审计中心的入口与旧地址：
 * - /audit 落到第一个有权限的审计页面；
 * - 审计页面原先的地址（/system/operation-log、/system/login-log、/cmdb/audit、/k8s/audit、/telemetry/audit）
 *   跳到审计中心下的新地址，查询参数原样带上——旧书签、旧链接照常可用。
 */
import { Navigate, useLocation } from '@umijs/max';
import type React from 'react';
import { AccessLanding, type Landing } from '@/components/RouteTabs';

const LANDINGS: Landing[] = [
  ['canSystemOperationLog', '/audit/operation-log'],
  ['canSystemLoginLog', '/audit/login-log'],
  ['canAuditEvent', '/audit/event'],
  ['canCmdbAudit', '/audit/cmdb'],
  ['canK8sAudit', '/audit/k8s'],
  ['canTelemetryAudit', '/audit/telemetry'],
];

/** 旧地址 → 新地址 */
const LEGACY: Record<string, string> = {
  '/system/operation-log': '/audit/operation-log',
  '/system/login-log': '/audit/login-log',
  '/cmdb/audit': '/audit/cmdb',
  '/k8s/audit': '/audit/k8s',
  '/telemetry/audit': '/audit/telemetry',
};

const AuditEntry: React.FC = () => {
  const { pathname, search, hash } = useLocation();
  const target = LEGACY[pathname.replace(/\/$/, '')];
  if (target) return <Navigate to={`${target}${search}${hash}`} replace />;
  return <AccessLanding landings={LANDINGS} />;
};

export default AuditEntry;
