/**
 * 文档正文的加载表：每篇一个懒加载分块（`*.md` 由 config/md-raw-loader.cjs 转成字符串模块）。
 * 加载函数逐篇显式列出，不靠打包器解析带变量的 import()。
 */
import enUS from './en-US';
import jaJP from './ja-JP';
import koKR from './ko-KR';
import zhCN from './zh-CN';
import zhTW from './zh-TW';

export type HelpLoaders = Record<string, () => Promise<{ default: string }>>;

/** 正文最全的语言：别的语言缺某一篇时显示它 */
export const HELP_FALLBACK_LOCALE = 'zh-CN';

export const HELP_LOADERS: Record<string, HelpLoaders> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'en-US': enUS,
  'ja-JP': jaJP,
  'ko-KR': koKR,
};

export interface LoadedHelpDoc {
  source: string;
  /** 当前语言没有这一篇，source 是简体中文版 */
  fallback: boolean;
}

export const loadHelpDoc = async (
  locale: string,
  slug: string,
): Promise<LoadedHelpDoc> => {
  const own = HELP_LOADERS[locale]?.[slug];
  const loader = own ?? HELP_LOADERS[HELP_FALLBACK_LOCALE][slug];
  if (!loader) throw new Error(`help doc not found: ${slug}`);
  return { source: (await loader()).default, fallback: !own };
};
