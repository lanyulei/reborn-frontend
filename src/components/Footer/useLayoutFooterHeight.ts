import { useLayoutEffect, useState } from 'react';

/**
 * 布局页脚实测高度（无页脚 = 0），供铺满视口的整页扣除：面板高度 = 视口 - 顶栏 - 页脚。
 * 页脚文案来自系统配置、可能换行，用 ResizeObserver 跟随；页脚也可能在运行时被隐藏 /
 * 显示（布局设置），它是 ProLayout 内容容器的直接子节点，监听该容器的子节点增删即可。
 */
export const useLayoutFooterHeight = () => {
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    let footer: HTMLElement | null = null;
    const resize = new ResizeObserver(() =>
      setHeight(footer?.getBoundingClientRect().height ?? 0),
    );
    const sync = () => {
      const next = document.querySelector<HTMLElement>('[data-layout-footer]');
      if (next === footer) return;
      if (footer) resize.unobserve(footer);
      footer = next;
      if (footer) resize.observe(footer);
      setHeight(footer?.getBoundingClientRect().height ?? 0);
    };
    sync();
    const container = document.querySelector('.ant-pro-layout-container');
    const mutation = new MutationObserver(sync);
    if (container) mutation.observe(container, { childList: true });
    return () => {
      mutation.disconnect();
      resize.disconnect();
    };
  }, []);
  return height;
};
