/**
 * 帮助文档的纯文本处理：标题锚点、文档内链接的解析、全文搜索。不依赖 React，测试直接用。
 *
 * 锚点：标题可以写成 `## 批量导入 {#batch-import}` 显式指定锚点（三种语言共用同一个深链，
 * 改标题文字也不会让链接失效）；没写的按标题文字生成。prepareDoc 把每个标题都补成显式写法，
 * 渲染时（HelpDoc）再把 `{#id}` 变成标题元素的 id。
 */

export interface HelpHeading {
  level: number;
  id: string;
  /** 去掉行内标记后的标题文字（给目录与搜索结果用） */
  text: string;
}

const HEADING = /^(#{1,6})\s+(.+?)\s*$/;
const EXPLICIT_ID = /\s*\{#([\p{L}\p{N}_.-]+)\}$/u;
const FENCE = /^\s{0,3}(```|~~~)/;

/** 标题文字 → 锚点：保留文字与数字，其余连成一个短横线 */
export const slugify = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_]+/gu, '-')
    .replace(/^-+|-+$/g, '') || 'section';

/** 去掉行内标记：`代码`、**强调**、[链接文字](地址) */
const plainText = (text: string): string =>
  text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .trim();

/**
 * 逐行扫描正文（跳过围栏代码块），对每个标题回调，返回值替换该行；其余行原样保留。
 * 返回值为 undefined 时不改这一行。
 */
const mapHeadings = (
  source: string,
  onHeading: (level: number, text: string) => string | undefined,
  onLine?: (line: string) => void,
): string => {
  let fence: string | undefined;
  return source
    .split('\n')
    .map((line) => {
      const mark = FENCE.exec(line)?.[1];
      if (mark) {
        if (!fence) fence = mark;
        else if (fence === mark) fence = undefined;
        return line;
      }
      if (fence) return line;
      const heading = HEADING.exec(line);
      if (!heading) {
        onLine?.(line);
        return line;
      }
      // 行尾的闭合井号（`## 标题 ##`）不属于标题文字
      const text = heading[2].replace(/\s+#+$/, '');
      return onHeading(heading[1].length, text) ?? line;
    })
    .join('\n');
};

/** 给每个标题补上显式锚点，并返回标题列表 */
export const prepareDoc = (
  source: string,
): { content: string; headings: HelpHeading[] } => {
  const headings: HelpHeading[] = [];
  const used = new Set<string>();
  const content = mapHeadings(source, (level, raw) => {
    const explicit = EXPLICIT_ID.exec(raw)?.[1];
    const title = raw.replace(EXPLICIT_ID, '');
    const text = plainText(title);
    const base = explicit ?? slugify(text);
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    headings.push({ level, id, text });
    return `${'#'.repeat(level)} ${title} {#${id}}`;
  });
  return { content, headings };
};

/**
 * 知识库检索命中帮助文档时的标题路径（`文档标题 > 小节 {#id} > …`，各级标题原样带着锚点标记）
 * → 去掉标记后的展示文字，以及命中所在小节在帮助页上的锚点（只命中文档开头时没有锚点）。
 */
export const helpHeadingPath = (
  path: string,
): { text: string; anchor?: string } => {
  const parts = path.split(' > ').filter(Boolean);
  const last = parts.length > 1 ? parts[parts.length - 1] : undefined;
  return {
    text: parts.map((part) => part.replace(EXPLICIT_ID, '')).join(' > '),
    anchor:
      last &&
      (EXPLICIT_ID.exec(last)?.[1] ??
        slugify(plainText(last.replace(EXPLICIT_ID, '')))),
  };
};

export type HelpLink =
  /** 本篇内的锚点 */
  | { kind: 'anchor'; id: string }
  /** 另一篇帮助文档 */
  | { kind: 'doc'; slug: string; hash: string }
  /** 产品内的页面 */
  | { kind: 'app'; to: string }
  | { kind: 'external'; href: string }
  /** 认不出来的写法：按普通文字显示 */
  | { kind: 'text' };

/** 解析正文里的链接地址；slug 是当前文档，用来解析相对路径 */
export const resolveHelpLink = (slug: string, href: string): HelpLink => {
  if (href.startsWith('#')) return { kind: 'anchor', id: href.slice(1) };
  if (/^(https?:)?\/\//i.test(href) || /^mailto:/i.test(href)) {
    return { kind: 'external', href };
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return { kind: 'text' };
  if (href.startsWith('/')) return { kind: 'app', to: href };
  const [path, hash = ''] = href.split('#');
  if (!path.endsWith('.md')) return { kind: 'text' };
  const parts = slug.split('/').slice(0, -1);
  for (const part of path.slice(0, -3).split('/')) {
    if (part === '..') parts.pop();
    else if (part !== '.' && part !== '') parts.push(part);
  }
  return {
    kind: 'doc',
    slug: parts.join('/'),
    hash: hash ? `#${hash}` : '',
  };
};

/** 帮助文档的图片目录：public/help-assets（构建后在站点根目录下） */
export const HELP_ASSETS_DIR = 'help-assets';

/**
 * 正文里的图片地址 → 实际地址。相对路径是相对 public/help-assets 的（不能用 `..` 跳出去），
 * 例如 `![资源列表](cmdb/ci-list.png)`；http(s) 地址原样使用；其余写法不显示图片。
 * base 是站点的 publicPath。
 */
export const resolveHelpImage = (
  base: string,
  src: string,
): string | undefined => {
  if (/^https?:\/\//i.test(src)) return src;
  if (!src || /^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('/')) {
    return undefined;
  }
  const parts = src.split(/[?#]/)[0].split('/');
  if (parts.some((part) => part === '..' || part === '')) return undefined;
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}${HELP_ASSETS_DIR}/${parts.map(encodeURIComponent).join('/')}`;
};

export interface HelpSearchHit {
  slug: string;
  /** 命中所在小节的锚点；在文档开头（第一个标题之前）命中时为空 */
  id: string;
  /** 命中所在小节的标题 */
  heading: string;
  /** 命中的那一行 */
  snippet: string;
}

const MAX_HITS = 20;
const SNIPPET_LENGTH = 80;

/**
 * 全文搜索：逐行做不区分大小写的包含匹配，同一篇的同一小节只给一条结果。
 * docs 的 content 是 prepareDoc 处理过的正文（标题都带显式锚点）。
 */
export const searchHelpDocs = (
  docs: { slug: string; content: string }[],
  keyword: string,
): HelpSearchHit[] => {
  const needle = keyword.trim().toLowerCase();
  if (!needle) return [];
  const hits: HelpSearchHit[] = [];
  for (const doc of docs) {
    let id = '';
    let heading = '';
    let matched = false;
    const check = (line: string) => {
      if (matched || hits.length >= MAX_HITS) return;
      const text = plainText(line.replace(/^[\s>|#-]+/, ''));
      // 提示块的标记行（`> [!TIP]`）不是正文
      if (/^\[![A-Z]+\]$/.test(text)) return;
      const at = text.toLowerCase().indexOf(needle);
      if (at < 0) return;
      matched = true;
      const from = Math.max(0, at - 20);
      hits.push({
        slug: doc.slug,
        id,
        heading,
        snippet:
          (from > 0 ? '…' : '') + text.slice(from, from + SNIPPET_LENGTH),
      });
    };
    mapHeadings(
      doc.content,
      (_level, raw) => {
        id = EXPLICIT_ID.exec(raw)?.[1] ?? '';
        heading = plainText(raw.replace(EXPLICIT_ID, ''));
        matched = false;
        check(heading);
        return undefined;
      },
      check,
    );
    if (hits.length >= MAX_HITS) break;
  }
  return hits;
};
