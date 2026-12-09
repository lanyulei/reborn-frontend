/**
 * 帮助文档正文：Markdown 渲染（XMarkdown，自带 DOMPurify 净化），外加标题锚点、链接分流、
 * 提示块、代码高亮与复制、图片路径。content 是 prepareDoc 处理过的正文（每个标题都带 `{#id}`）。
 */
import { CheckOutlined, CopyOutlined } from '@ant-design/icons';
import type { ComponentProps, XMarkdownProps } from '@ant-design/x-markdown';
import XMarkdown from '@ant-design/x-markdown';
import { Link, useAppData } from '@umijs/max';
import { App, Button } from 'antd';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useT } from '@/utils/i18n';
import { highlightCode } from './highlight';
import { resolveHelpImage, resolveHelpLink } from './markdown';
import { useHelpStyles } from './style';

const CALLOUT_KINDS = ['tip', 'note', 'warning'] as const;

/**
 * - 标题末尾的 `{#id}` 变成标题元素的 id（id 只含文字、数字与 `_.-`，见 markdown.ts）；
 *   二级及以下的标题后面带一个指向自己的「#」。
 * - 以 `[!TIP]` / `[!NOTE]` / `[!WARNING]` 开头的引用块变成提示块。
 */
const MARKED_CONFIG: NonNullable<XMarkdownProps['config']> = {
  renderer: {
    heading({ tokens, depth }) {
      const html = this.parser.parseInline(tokens);
      const match = /\s*\{#([^}"]+)\}$/.exec(html);
      if (!match) return false;
      const anchor =
        depth > 1
          ? `<a class="help-anchor" href="#${match[1]}" aria-label="#">#</a>`
          : '';
      return `<h${depth} id="${match[1]}">${html.slice(0, match.index)}${anchor}</h${depth}>\n`;
    },
    blockquote({ tokens }) {
      const body = this.parser.parse(tokens);
      const match = /^<p>\[!(TIP|NOTE|WARNING)\]\s*/.exec(body);
      if (!match) return false;
      const rest = `<p>${body.slice(match[0].length)}`.replace(
        /^<p><\/p>\s*/,
        '',
      );
      return `<blockquote class="help-callout-${match[1].toLowerCase()}">${rest}</blockquote>\n`;
    },
  },
};

/** 链接：本篇锚点、别的帮助文档、产品页面走站内跳转；外链新开标签页；认不出的写法只显示文字 */
const DocLink: React.FC<ComponentProps<{ slug?: string; href?: string }>> = ({
  slug = '',
  href = '',
  className,
  children,
}) => {
  const link = resolveHelpLink(slug, href);
  switch (link.kind) {
    case 'anchor':
      return (
        <a href={`#${link.id}`} className={className}>
          {children}
        </a>
      );
    case 'doc':
      return <Link to={`/help/${link.slug}${link.hash}`}>{children}</Link>;
    case 'app':
      return <Link to={link.to}>{children}</Link>;
    case 'external':
      return (
        <a href={link.href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    default:
      return <span>{children}</span>;
  }
};

/** 代码块外壳：顶上一条显示语言（取自里面 code 节点的 data-lang）与复制按钮 */
const CodeBlock: React.FC<ComponentProps> = ({ domNode, children }) => {
  const { styles } = useHelpStyles();
  const t = useT();
  const { message } = App.useApp();
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const child = (
    domNode as { children?: { attribs?: Record<string, string> }[] }
  ).children?.[0];
  const lang = child?.attribs?.['data-lang']?.trim().split(/\s+/)[0] ?? '';

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? '');
      setCopied(true);
    } catch {
      message.error(t('component.chat.copyFailed'));
    }
  };
  return (
    <div className={styles.code}>
      <div className={styles.codeHead}>
        <span>{lang}</span>
        <Button
          type="text"
          size="small"
          icon={copied ? <CheckOutlined /> : <CopyOutlined />}
          className="help-code-copy"
          aria-label={t(copied ? 'common.action.copied' : 'common.action.copy')}
          onClick={() => void copy()}
        />
      </div>
      <pre ref={ref}>{children}</pre>
    </div>
  );
};

/** 引用块；带 help-callout-<类型> 类名的是提示块 */
const Quote: React.FC<ComponentProps> = ({ className, children }) => {
  const { styles, cx } = useHelpStyles();
  const t = useT();
  const kind = CALLOUT_KINDS.find((k) => className === `help-callout-${k}`);
  if (!kind) return <blockquote>{children}</blockquote>;
  return (
    <div className={cx(styles.callout, styles[kind])}>
      <div className={cx(styles.calloutTitle, 'help-callout-title')}>
        {t(`help.callout.${kind}`)}
      </div>
      {children}
    </div>
  );
};

/** 节点里的纯文本（代码块的内容） */
const textOf = (node: React.ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return '';
};

/** 代码：围栏代码块按语言高亮（不认识的语言原样显示），行内代码不处理 */
const Code: React.FC<ComponentProps> = ({ block, lang, children }) => {
  const html = block ? highlightCode(textOf(children), lang) : undefined;
  if (html === undefined) return <code>{children}</code>;
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: highlight.js 的输出只含它自己加的 span，代码文本已转义
    <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} />
  );
};

/** 图片：相对路径指向 public/help-assets 下的文件；点击在新标签页看原图 */
const DocImage: React.FC<
  ComponentProps<{ base?: string; src?: string; alt?: string; title?: string }>
> = ({ base = '/', src = '', alt = '', title }) => {
  const url = resolveHelpImage(base, src);
  if (!url) return <span>{alt}</span>;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      <img src={url} alt={alt} title={title} loading="lazy" />
    </a>
  );
};

const COMPONENTS: NonNullable<XMarkdownProps['components']> = {
  a: DocLink,
  pre: CodeBlock,
  code: Code,
  img: DocImage,
  blockquote: Quote,
};

export const HelpDoc: React.FC<{
  slug: string;
  content: string;
  /** 地址里的锚点（带 #）：正文出来后滚到那里；没有锚点时回到页面顶部 */
  hash: string;
}> = ({ slug, content, hash }) => {
  const { styles } = useHelpStyles();
  // 站点的 publicPath：运行时上下文里有，只是类型声明没带出来
  const { publicPath = '/' } = useAppData() as { publicPath?: string };
  const componentsProps = useMemo(
    () => ({ a: { slug }, img: { base: publicPath } }),
    [slug, publicPath],
  );

  // content 也是依赖：换了一篇、正文出来之后要重新定位
  useEffect(() => {
    const id = decodeURIComponent(hash.replace(/^#/, ''));
    if (id) document.getElementById(id)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }, [content, hash]);

  return (
    <div className={styles.markdown}>
      <XMarkdown
        config={MARKED_CONFIG}
        // 排版全部用自己的样式（style.ts 的 markdown）：内置缺省样式的优先级更高，会盖掉它
        disableDefaultStyles
        components={COMPONENTS}
        componentsProps={componentsProps}
      >
        {content}
      </XMarkdown>
    </div>
  );
};
