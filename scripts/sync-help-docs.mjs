#!/usr/bin/env node
/**
 * 把 deploy/docs 里装好之后才读的运维文档同步进内置帮助文档（src/features/help/content/zh-CN/ops）。
 * 源文件留在 deploy/docs，和 deploy/ 下的脚本一起维护；这里的副本单独成文件，
 * 让帮助中心的内容目录自洽、链接改写后的结果可以直接审阅。
 *
 *   node scripts/sync-help-docs.mjs          同步
 *   node scripts/sync-help-docs.mjs --check  只检查，副本与源文件不一致时以非零状态退出
 *
 * 找不到 deploy/docs 时什么都不做。
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = join(root, 'deploy', 'docs');
const targetDir = join(root, 'src/features/help/content/zh-CN/ops');

/** 安装、架构等文档不进帮助中心（装之前或开发时才读），所以只同步这几篇 */
const FILES = ['configuration.md', 'upgrade.md', 'backup-restore.md'];

/** 指向没同步进来的文档的链接改成文字说明，其余链接（同步范围内的互相引用、锚点、外链）不动 */
const rewriteLinks = (text) =>
  text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label, href) => {
    if (/^(#|[a-z][a-z0-9+.-]*:|\/)/i.test(href)) return whole;
    const path = href.split('#')[0];
    if (FILES.includes(path)) return whole;
    const location = posix.normalize(posix.join('deploy/docs', path));
    return `${label}（见安装包内的 \`${location}\`）`;
  });

const render = (name) =>
  `<!-- 同步自 deploy/docs/${name}，不要直接修改：改源文件后运行 node scripts/sync-help-docs.mjs -->\n\n${rewriteLinks(
    readFileSync(join(sourceDir, name), 'utf8'),
  )}`;

if (!existsSync(sourceDir)) {
  console.log('sync-help-docs: 没有找到 deploy/docs，跳过');
  process.exit(0);
}

const check = process.argv.includes('--check');
const stale = [];
for (const name of FILES) {
  const target = join(targetDir, name);
  const next = render(name);
  if (existsSync(target) && readFileSync(target, 'utf8') === next) continue;
  stale.push(name);
  if (!check) writeFileSync(target, next);
}

if (check && stale.length > 0) {
  console.error(
    `sync-help-docs: 帮助文档里的副本与 deploy/docs 不一致：${stale.join('、')}\n运行 node scripts/sync-help-docs.mjs 后提交。`,
  );
  process.exit(1);
}
console.log(
  stale.length > 0
    ? `sync-help-docs: 已同步 ${stale.join('、')}`
    : 'sync-help-docs: 已是最新',
);
