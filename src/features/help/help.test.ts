import routes from '@root/config/routes';
import { describe, expect, it } from 'vitest';
import access from '@/access';
import zhCN from '@/locales/zh-CN';
import { HELP_FALLBACK_LOCALE, HELP_LOADERS } from './content';
import { HELP_DOCS, HELP_SECTIONS, helpSectionOf } from './manifest';
import {
  HELP_ASSETS_DIR,
  prepareDoc,
  resolveHelpImage,
  resolveHelpLink,
} from './markdown';

declare global {
  interface ImportMeta {
    /** 只列出匹配的文件，不加载内容 */
    glob(pattern: string[]): Record<string, unknown>;
  }
}

/**
 * 帮助文档的一致性：目录、正文文件、加载表、标题文案几处要对得上；正文里的链接与锚点要能解析。
 * 正文用 import.meta.glob 读原文（ImportMeta.glob 的类型声明在 src/architecture.test.ts）。
 */
const CONTENT = '/src/features/help/content/';
const files = import.meta.glob<string>(['/src/features/help/content/**/*.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** public/help-assets 下有哪些文件：只要文件名（不加载内容） */
const assets = new Set(
  Object.keys(import.meta.glob(['/public/help-assets/**/*'])).map((path) =>
    path.replace('/public/', '/'),
  ),
);

const messages = zhCN as Record<string, string>;
const slugs = HELP_DOCS.map((doc) => doc.slug);
const locales = Object.keys(HELP_LOADERS);
const slugsOf = (locale: string) =>
  Object.keys(files)
    .filter((path) => path.startsWith(`${CONTENT}${locale}/`))
    .map((path) => path.slice(`${CONTENT}${locale}/`.length, -'.md'.length))
    .sort();
/** 某语言下的正文；没有这一篇时取简体中文版（与页面的回退一致） */
const sourceOf = (locale: string, slug: string) =>
  files[`${CONTENT}${locale}/${slug}.md`] ??
  files[`${CONTENT}${HELP_FALLBACK_LOCALE}/${slug}.md`];
/** 可以被链接的锚点：一级标题是文档标题，随语言不同，不拿来做锚点 */
const anchorsOf = (locale: string, slug: string) =>
  prepareDoc(sourceOf(locale, slug))
    .headings.filter((h) => h.level > 1)
    .map((h) => h.id);

type RouteNode = { path?: string; routes?: RouteNode[] };
const routePaths = new Set<string>();
const collect = (nodes: RouteNode[]) => {
  for (const node of nodes) {
    if (node.path) routePaths.add(node.path);
    if (node.routes) collect(node.routes);
  }
};
collect(routes as RouteNode[]);

describe('help docs', () => {
  it('keeps manifest, files, loaders and titles in sync', () => {
    expect(slugsOf(HELP_FALLBACK_LOCALE)).toEqual([...slugs].sort());
    for (const locale of locales) {
      expect(Object.keys(HELP_LOADERS[locale]).sort(), locale).toEqual(
        slugsOf(locale),
      );
      for (const slug of slugsOf(locale)) expect(slugs, locale).toContain(slug);
    }
    const sections = HELP_SECTIONS.map((section) => section.key);
    for (const slug of slugs) {
      expect(messages[`help.doc.${slug}`], slug).toBeTruthy();
    }
    for (const doc of HELP_DOCS) {
      expect(messages[`help.group.${doc.group}`], doc.slug).toBeTruthy();
      expect(sections, doc.slug).toContain(helpSectionOf(doc.slug));
    }
    const accessKeys = Object.keys(access(undefined));
    for (const section of HELP_SECTIONS) {
      expect(messages[`help.section.${section.key}`]).toBeTruthy();
      expect(messages[`help.section.${section.key}.desc`]).toBeTruthy();
      if (section.access) expect(accessKeys).toContain(section.access);
    }
  });

  it('maps only to existing product routes', () => {
    for (const doc of HELP_DOCS) {
      for (const path of doc.routes ?? []) {
        expect(routePaths.has(path), `${doc.slug} -> ${path}`).toBe(true);
      }
    }
  });

  it('has no broken link or anchor', () => {
    for (const locale of locales) {
      for (const slug of slugsOf(locale)) {
        const at = `${locale}/${slug}`;
        for (const match of sourceOf(locale, slug).matchAll(
          /(?<!!)\[[^\]]*\]\(([^)\s]+)\)/g,
        )) {
          const link = resolveHelpLink(slug, match[1]);
          const where = `${at} -> ${match[1]}`;
          expect(link.kind, where).not.toBe('text');
          if (link.kind === 'anchor') {
            expect(anchorsOf(locale, slug), where).toContain(link.id);
          } else if (link.kind === 'doc') {
            expect(slugs, where).toContain(link.slug);
            if (link.hash) {
              expect(anchorsOf(locale, link.slug), where).toContain(
                link.hash.slice(1),
              );
            }
          } else if (link.kind === 'app') {
            const path = link.to.split(/[?#]/)[0];
            expect(routePaths.has(path), where).toBe(true);
          }
        }
      }
    }
  });

  it('references only existing images', () => {
    for (const [path, source] of Object.entries(files)) {
      for (const match of source.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) {
        const url = resolveHelpImage('/', match[1]);
        const where = `${path} -> ${match[1]}`;
        expect(url, where).toBeTruthy();
        if (url?.startsWith(`/${HELP_ASSETS_DIR}/`)) {
          expect(assets.has(decodeURI(url)), where).toBe(true);
        }
      }
    }
  });

  it('uses the same anchors in every language', () => {
    for (const locale of locales) {
      for (const slug of slugsOf(locale)) {
        expect(anchorsOf(locale, slug), `${locale}/${slug}`).toEqual(
          anchorsOf(HELP_FALLBACK_LOCALE, slug),
        );
      }
    }
  });
});
