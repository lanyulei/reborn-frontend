/**
 * 空态引导：列表页没有数据时告诉用户第一步做什么，而不是只留一句「暂无数据」。
 * 两类用法：缺依赖（描述 + 前往依赖页的链接，如监控规则 → 数据源）、
 * 本页可直接新建（描述 + 触发新建的按钮，如通知渠道）。
 * 按钮的权限门控由调用方负责——各页知道自己用的权限码；通过 onLoad / loaded 标志
 * 确保「数据已加载且为空」才展示，加载中与加载失败都不引导。
 */

import { Link } from '@umijs/max';
import { Button, Empty, Space } from 'antd';
import type React from 'react';

export interface EmptyGuideAction {
  /** 站内跳转（缺依赖时前往依赖页）；与 onClick 二选一 */
  to?: string;
  /** 点击回调（打开本页的新建）；与 to 二选一 */
  onClick?: () => void;
  text: string;
}

export const EmptyGuide: React.FC<{
  description: React.ReactNode;
  actions?: EmptyGuideAction[];
}> = ({ description, actions }) => (
  <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={description}>
    {actions && actions.length > 0 && (
      <Space wrap>
        {actions.map((action) =>
          action.to ? (
            <Link key={action.to} to={action.to}>
              <Button type="primary">{action.text}</Button>
            </Link>
          ) : (
            <Button
              key={action.text /* 同一空态不会出现同名动作，文本可作 key */}
              type="primary"
              onClick={action.onClick}
            >
              {action.text}
            </Button>
          ),
        )}
      </Space>
    )}
  </Empty>
);
