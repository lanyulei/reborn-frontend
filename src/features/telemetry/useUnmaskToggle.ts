/**
 * 「显示原文」（查看未脱敏内容）开关：打开前弹确认，关闭不用确认。日志检索与链路详情共用，
 * 权限码与确认框文案由各页面给。
 */
import { App } from 'antd';
import { useState } from 'react';
import {
  type ElementPermissionCode,
  usePermissions,
} from '@/services/system/permissions';

export const useUnmaskToggle = (
  permissionCode: ElementPermissionCode,
  messages: { title: string; content: string; okText: string },
) => {
  const { modal } = App.useApp();
  const has = usePermissions();
  const canUnmask = has(permissionCode);
  const [on, setOn] = useState(false);
  const toggle = (next: boolean) => {
    if (!next) {
      setOn(false);
      return;
    }
    modal.confirm({ ...messages, onOk: () => setOn(true) });
  };
  return {
    /** 当前用户有没有这个权限；没有时不显示开关 */
    canUnmask,
    /** 开关的状态 */
    on,
    /** 请求里是否真的带 unmask（开关开着且有权限） */
    unmask: on && canUnmask,
    toggle,
  };
};
