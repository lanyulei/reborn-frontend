import { describe, expect, it } from 'vitest';

declare global {
  interface ImportMeta {
    glob<T>(
      pattern: string[],
      options: { query: string; import: string; eager: true },
    ): Record<string, T>;
  }
}

/**
 * 分层约束（见 CLAUDE.md「Layering」）：
 * - 页面模块之间不互相引用：要给别的模块用的东西放 src/features/<领域>/；
 * - features / components 不反向依赖 pages。
 */
const sources = import.meta.glob<string>(
  [
    '/src/pages/**/*.{ts,tsx}',
    '/src/features/**/*.{ts,tsx}',
    '/src/components/**/*.{ts,tsx}',
  ],
  { query: '?raw', import: 'default', eager: true },
);

const IMPORT = /(?:from\s*|import\s*\(\s*|import\s+)['"]([^'"\n]+)['"]/g;

/** 把 import 路径解析为以 /src 开头的绝对路径；第三方包返回 undefined */
const resolve = (file: string, spec: string) => {
  if (spec.startsWith('@/')) return `/src/${spec.slice(2)}`;
  if (!spec.startsWith('.')) return undefined;
  const parts = file.split('/').slice(0, -1);
  for (const part of spec.split('/')) {
    if (part === '..') parts.pop();
    else if (part !== '.') parts.push(part);
  }
  return parts.join('/');
};

/** /src/pages/<module>/... → module；页面根目录下的单文件不属于任何模块 */
const pageModule = (path: string) => {
  const [, , top, name, ...rest] = path.split('/');
  return top === 'pages' && rest.length > 0 ? name : undefined;
};

const violations = (
  broken: (file: string, target: string) => boolean,
): string[] => {
  const found: string[] = [];
  for (const [file, code] of Object.entries(sources)) {
    for (const match of code.matchAll(IMPORT)) {
      const target = resolve(file, match[1]);
      if (target && broken(file, target)) found.push(`${file} -> ${match[1]}`);
    }
  }
  return found;
};

describe('architecture', () => {
  it('page modules should not import each other', () => {
    expect(
      violations((file, target) => {
        const from = pageModule(file);
        const to = pageModule(target);
        return !!from && !!to && from !== to;
      }),
    ).toEqual([]);
  });

  it('features and components should not import pages', () => {
    expect(
      violations(
        (file, target) =>
          !file.startsWith('/src/pages/') && target.startsWith('/src/pages/'),
      ),
    ).toEqual([]);
  });
});
