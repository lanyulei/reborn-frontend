/**
 * 从各域的变更记录（资源变更审计、容器操作审计）跳到对应的那一行操作日志。
 *
 * 界面 / 接口发起的写操作，变更记录里的 requestId 就是那次调用在操作日志里的日志 ID。没有 requestId、
 * 不是日志 ID 的形状（客户端自带的请求 ID、后台同步产生的变更）或当前用户没有「操作日志」权限时，
 * 什么都不渲染。
 */
import { Link, useAccess } from '@umijs/max';
import type React from 'react';
import {
  isOperationLogId,
  operationLogPath,
} from '@/services/system/operationLog';
import { useT } from '@/utils/i18n';

/** 这条变更记录能不能跳到操作日志（有权限且 requestId 是日志 ID 的形状） */
export const useOperationLogLinkable = () => {
  const access = useAccess();
  return (requestId?: string): requestId is string =>
    !!access.canSystemOperationLog && isOperationLogId(requestId);
};

export const OperationLogLink: React.FC<{ requestId?: string }> = ({
  requestId,
}) => {
  const t = useT();
  const linkable = useOperationLogLinkable();
  if (!linkable(requestId)) return null;
  return (
    <Link to={operationLogPath(requestId)}>
      {t('pages.system.operationLog.link')}
    </Link>
  );
};
