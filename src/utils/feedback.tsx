/**
 * React 之外（请求层）用的全局提示。实例取自 antd 的 <App>，跟随主题与 ConfigProvider——
 * 静态的 `message.error` 读不到这些上下文。
 */
import { App } from 'antd';
import type React from 'react';
import { useEffect } from 'react';

type MessageApi = ReturnType<typeof App.useApp>['message'];

let api: MessageApi | undefined;
/** <App> 挂载前（首屏的初始化请求）发出的提示：先记下，挂载后补发 */
const pending: string[] = [];

/** 以文案为 key：并发的多个请求同时失败、给出同一句提示时合并成一条，而不是叠出一排 */
const show = (instance: MessageApi, content: string) =>
  instance.error({ content, key: content });

export const message = {
  error(content: string) {
    if (api) show(api, content);
    else if (!pending.includes(content)) pending.push(content);
  },
  /**
   * 带附加内容（如跳转链接）的提示：key 取纯文案，与 error(同一文案) 合并成一条。
   * <App> 还没挂载时退回纯文案。
   */
  errorWith(text: string, content: React.ReactNode) {
    if (api) api.error({ content, key: text });
    else message.error(text);
  },
};

/** 挂在 <App> 之内（见 src/app.tsx 的 innerProvider），把提示实例交给上面的 message */
export const MessageHolder: React.FC = () => {
  const { message: instance } = App.useApp();
  useEffect(() => {
    api = instance;
    for (const content of pending.splice(0)) show(instance, content);
  }, [instance]);
  return null;
};
