/**
 * 数据面返回的中文文字 → 当前语言：资源列表的列名（内置资源的列由数据面定义，标题是中文）、
 * 工作负载 / 任务的状态文字、「是 / 否」这类单元格。集群自己给出的英文原文（Running 等）见 ./statusText。
 * 判断逻辑（如「是否默认存储类」）仍按数据面的原文比较，这里只管显示。
 */
import { getIntl } from '@umijs/max';

const HAN = /[\u4e00-\u9fff]/;

const TEXT_IDS: Record<string, string> = {
  已停止: 'pages.k8s.serverText.stopped',
  更新中: 'pages.k8s.serverText.updating',
  运行中: 'pages.k8s.serverText.running',
  不可用: 'pages.k8s.serverText.unavailable',
  部分就绪: 'pages.k8s.serverText.partial',
  已暂停: 'pages.k8s.serverText.paused',
  发布失败: 'pages.k8s.serverText.rolloutFailed',
  创建失败: 'pages.k8s.serverText.createFailed',
  已完成: 'pages.k8s.serverText.completed',
  失败: 'pages.k8s.serverText.failed',
  重试中: 'pages.k8s.serverText.retrying',
  等待中: 'pages.k8s.serverText.waiting',
  已启用: 'pages.k8s.serverText.enabled',
  是: 'pages.k8s.serverText.yes',
  否: 'pages.k8s.serverText.no',
};

/** 数据面给出的状态 / 单元格文字的展示文案；不认识的原样返回 */
export const serverText = (text: string): string => {
  const id = TEXT_IDS[text];
  return id ? (getIntl().formatMessage({ id }) as string) : text;
};

/** 是否是这里能翻译的数据面文字（翻译前后不必再提示原文） */
export const isServerText = (text?: string): boolean =>
  !!text && text in TEXT_IDS;

/**
 * 列标题：数据面定义的列（标题是中文）按列键取当前语言的文案；
 * 自定义资源的列标题来自集群（英文原文），原样显示。
 */
export const columnTitle = (key: string, title: string): string => {
  if (!HAN.test(title)) return title;
  const id = `pages.k8s.col.${key}`;
  const intl = getIntl();
  return intl.messages[id] ? (intl.formatMessage({ id }) as string) : title;
};
