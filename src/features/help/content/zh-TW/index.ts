import type { HelpLoaders } from '../index';

const loaders: HelpLoaders = {
  'guide/welcome': () => import('./guide/welcome.md'),
  'guide/overview': () => import('./guide/overview.md'),
  'guide/setup': () => import('./guide/setup.md'),
};

export default loaders;
