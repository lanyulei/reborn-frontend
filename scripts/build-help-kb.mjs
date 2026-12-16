#!/usr/bin/env node
/**
 * 把内置帮助文档导出成知识库能同步的静态文件（public/help-kb，随站点一起发布）：
 *
 *   help-kb/manifest.json            清单：每种语言下每篇文档的标识、标题、原文所在语言、原文 sha256
 *   help-kb/<语言>/<文档集>/<名>.md   Markdown 原文
 *
 * 后端的后台循环 knowledge-help-sync 定时读清单，按 sha256 与知识库里已有的文档对账，只取改过的原文
 *（见帮助文档「知识库概览 · 内置帮助文档」与配置项 knowledge.help_sync）。某种语言缺一篇译本时，清单里
 * 那一条指向中文原文，与帮助页的回退口径一致。只导出登录即可见的文档集，见 publicSections。
 *
 * 产物不入库（.gitignore），由 dev / build 脚本在启动前生成。清单与原文和帮助文档本身一样是公开的静态文件。
 */
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(root, 'src/features/help/content');
const outDir = join(root, 'public/help-kb');
/** 源语言：文档清单以它为准，其他语言缺译时回退到它（同 src/features/help/content/index.ts） */
const SOURCE_LOCALE = 'zh-CN';
/** 后端认得的清单格式版本 */
const MANIFEST_VERSION = 1;
/** 标识的每一段只有小写字母、数字、连字符（后端按同一规则校验，不合规整份清单会被拒收） */
const SEGMENT = /^[a-z0-9][a-z0-9-]*$/;

const fail = (message) => {
  console.error(`build-help-kb: ${message}`);
  process.exit(1);
};

/**
 * 能导出的文档集：帮助页清单（manifest.ts 的 HELP_SECTIONS）里登录即可见的那些。带 access 的文档集
 *（如只给管理员看的运维管理）不导出——知识库里的帮助空间所有登录用户可读，导出就等于放开。
 * 清单读不出来，或目录里有清单没声明的文档集，一律不导出（宁缺毋滥）。
 */
const publicSections = () => {
  const source = readFileSync(
    join(root, 'src/features/help/manifest.ts'),
    'utf8',
  );
  const block = /HELP_SECTIONS[^=]*=\s*\[([\s\S]*?)\n\];/.exec(source)?.[1];
  const entries = [...(block ?? '').matchAll(/\{([^{}]*)\}/g)].map(
    (match) => match[1],
  );
  const sections = entries
    .filter((entry) => !/\baccess\s*:/.test(entry))
    .map((entry) => /\bkey\s*:\s*'([^']+)'/.exec(entry)?.[1]);
  if (sections.length === 0 || sections.some((key) => !key)) {
    fail('读不出 manifest.ts 里的 HELP_SECTIONS');
  }
  return new Set(sections);
};
const sections = publicSections();

/** 某语言目录下能导出的文档标识（<文档集>/<名>） */
const slugsOf = (locale) => {
  const dir = join(contentDir, locale);
  return readdirSync(dir)
    .filter(
      (section) =>
        sections.has(section) && statSync(join(dir, section)).isDirectory(),
    )
    .flatMap((section) =>
      readdirSync(join(dir, section))
        .filter((file) => file.endsWith('.md'))
        .map((file) => `${section}/${file.slice(0, -'.md'.length)}`),
    )
    .sort();
};

/** 标题取正文里第一个一级标题（去掉显式锚点与行内标记），围栏代码块里的不算 */
const titleOf = (source, slug) => {
  let fence;
  for (const line of source.split('\n')) {
    const mark = /^\s{0,3}(```|~~~)/.exec(line)?.[1];
    if (mark) {
      if (!fence) fence = mark;
      else if (fence === mark) fence = undefined;
      continue;
    }
    if (fence) continue;
    const heading = /^#\s+(.+?)\s*$/.exec(line);
    if (!heading) continue;
    const title = heading[1]
      .replace(/\s*\{#[^}]+\}$/, '')
      .replace(/[`*]/g, '')
      .trim();
    if (title) return title;
  }
  return fail(`${slug} 没有一级标题`);
};

if (!existsSync(join(contentDir, SOURCE_LOCALE))) {
  fail(`找不到 ${SOURCE_LOCALE} 的帮助文档目录`);
}
const locales = readdirSync(contentDir)
  .filter((name) => statSync(join(contentDir, name)).isDirectory())
  .sort();
const slugs = slugsOf(SOURCE_LOCALE);
if (slugs.length === 0) fail('没有任何帮助文档');
for (const slug of slugs) {
  if (!slug.split('/').every((part) => SEGMENT.test(part))) {
    fail(`文档标识 ${slug} 只能由小写字母、数字、连字符组成`);
  }
}

rmSync(outDir, { recursive: true, force: true });
const docs = [];
/** 原文只写一次：别的语言回退过来时复用同一个文件 */
const written = new Map();
for (const locale of locales) {
  const own = new Set(slugsOf(locale));
  for (const slug of slugs) {
    const sourceLocale = own.has(slug) ? locale : SOURCE_LOCALE;
    const key = `${sourceLocale}/${slug}`;
    if (!written.has(key)) {
      const source = readFileSync(join(contentDir, `${key}.md`));
      const target = join(outDir, `${key}.md`);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, source);
      written.set(key, {
        title: titleOf(source.toString('utf8'), key),
        sha256: createHash('sha256').update(source).digest('hex'),
      });
    }
    docs.push({ locale, slug, sourceLocale, ...written.get(key) });
  }
}
writeFileSync(
  join(outDir, 'manifest.json'),
  `${JSON.stringify({ version: MANIFEST_VERSION, docs })}\n`,
);
console.log(
  `build-help-kb: ${locales.length} 种语言 × ${slugs.length} 篇，原文 ${written.size} 个`,
);
