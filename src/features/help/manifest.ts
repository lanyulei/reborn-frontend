/**
 * 帮助文档目录。文档正文是 content/<语言>/<slug>.md，随前端构建；这里只登记有哪些文档。
 *
 * 新增一篇：写 content/zh-CN/<slug>.md → 在 content/zh-CN/index.ts 登记加载函数 → 在这里加一行 →
 * 三个语言包的 help.ts 里加标题 `help.doc.<slug>`（新的分组另加 `help.group.<group>`）。另两种语言的正文可以后补：缺的那篇显示简体中文版。
 * help.test.ts 会检查这几处是否对得上。
 */

/** 帮助文档的地址前缀 */
export const HELP_PATH = '/help';

/** 文档集；access 是 src/access.ts 里的权限键，缺省 = 登录即可见 */
export const HELP_SECTIONS: { key: string; access?: string }[] = [
  { key: 'guide' },
  // 运维管理只给管理员看。这只是界面上不显示：正文打在前端包里，所以文档里不能写真实的密钥与地址
  { key: 'ops', access: 'canAdmin' },
  { key: 'dev' },
];

export interface HelpEntry {
  /** `<文档集>/<文件名>`，也是地址 /help/<slug> */
  slug: string;
  /** 在这些产品页面上点顶栏的帮助图标时直接打开这一篇（路由 path，见 config/routes.ts） */
  routes?: string[];
  /** 目录里的分组（标题是语言包的 `help.group.<group>`）；相邻的同组文档排在一个分组标题下 */
  group: string;
}

/** 顺序即目录里的显示顺序；每个文档集的第一篇是它的首页 */
export const HELP_DOCS: HelpEntry[] = [
  { slug: 'guide/welcome', group: 'basics' },
  { slug: 'guide/overview', group: 'basics', routes: ['/home'] },
  { slug: 'guide/setup', group: 'basics' },
  { slug: 'guide/faq', group: 'basics' },
  { slug: 'guide/tutorial-first-alert', group: 'tutorial' },
  { slug: 'guide/tutorial-alert-to-incident', group: 'tutorial' },
  { slug: 'guide/tutorial-service-request', group: 'tutorial' },
  { slug: 'guide/tutorial-deliver-app', group: 'tutorial' },
  {
    slug: 'guide/cmdb-overview',
    group: 'cmdb',
    routes: ['/cmdb', '/cmdb/search', '/cmdb/stats', '/audit/cmdb'],
  },
  {
    slug: 'guide/cmdb-ci',
    group: 'cmdb',
    routes: ['/cmdb/ci', '/cmdb/ci/:id'],
  },
  {
    slug: 'guide/cmdb-model',
    group: 'cmdb',
    routes: ['/cmdb/model', '/cmdb/model/:code', '/cmdb/topology'],
  },
  { slug: 'guide/cmdb-sync', group: 'cmdb', routes: ['/cmdb/sync'] },
  {
    slug: 'guide/provision-overview',
    group: 'provision',
    routes: ['/provision'],
  },
  {
    slug: 'guide/provision-stack',
    group: 'provision',
    routes: ['/provision/stack', '/provision/stack/:id', '/provision/apply'],
  },
  {
    slug: 'guide/provision-change',
    group: 'provision',
    routes: [
      '/provision/change',
      '/provision/plan',
      '/provision/plan/:id',
      '/provision/run',
      '/provision/run/:id',
      '/provision/pending-state',
      '/provision/permit',
    ],
  },
  {
    slug: 'guide/provision-admin',
    group: 'provision',
    routes: ['/provision/template', '/provision/account', '/provision/runner'],
  },
  { slug: 'guide/k8s-overview', group: 'k8s', routes: ['/k8s'] },
  {
    slug: 'guide/k8s-cluster',
    group: 'k8s',
    routes: ['/k8s/cluster', '/k8s/node', '/k8s/namespaces'],
  },
  {
    slug: 'guide/k8s-workload',
    group: 'k8s',
    routes: [
      '/k8s/workloads',
      '/k8s/workloads/list',
      '/k8s/workloads/jobs',
      '/k8s/workloads/cron-jobs',
      '/k8s/workloads/pods',
      '/k8s/workloads/services',
      '/k8s/workloads/ingresses',
      '/k8s/workloads/horizontal-pod-autoscalers',
      '/k8s/network',
      '/k8s/network/network-policies',
      '/k8s/network/ingress-classes',
      '/k8s/network/endpoint-slices',
      '/k8s/config',
      '/k8s/config/secrets',
      '/k8s/config/config-maps',
      '/k8s/config/service-accounts',
      '/k8s/storage',
      '/k8s/storage/persistent-volume-claims',
      '/k8s/storage/persistent-volumes',
      '/k8s/storage/storage-classes',
      '/k8s/access-control',
      '/k8s/access-control/roles',
      '/k8s/access-control/bindings',
      '/k8s/custom-resource-definitions',
      '/k8s/resource',
      '/k8s/detail/:group/:version/:resource/:namespace/:name',
    ],
  },
  { slug: 'guide/k8s-app', group: 'k8s', routes: ['/k8s/app'] },
  {
    slug: 'guide/k8s-governance',
    group: 'k8s',
    routes: [
      '/k8s/ops',
      '/k8s/event',
      '/k8s/inspection',
      '/k8s/security',
      '/k8s/change',
      '/k8s/kubeconfig',
      '/audit/k8s',
    ],
  },
  { slug: 'guide/cicd-overview', group: 'cicd', routes: ['/cicd/workbench'] },
  {
    slug: 'guide/cicd-app',
    group: 'cicd',
    routes: [
      '/cicd/app',
      '/cicd/app/:id',
      '/cicd/release',
      '/cicd/release/:id',
      '/cicd/release-train/:id',
      '/cicd/integration',
      '/cicd/project',
      '/cicd/project/:id',
    ],
  },
  {
    slug: 'guide/cicd-pipeline',
    group: 'cicd',
    routes: [
      '/cicd/pipeline',
      '/cicd/pipeline/:id',
      '/cicd/run',
      '/cicd/run/:id',
      '/cicd/template',
      '/cicd/template/:id',
      '/cicd/fork-request',
      '/cicd/fork-request/:id',
    ],
  },
  {
    slug: 'guide/cicd-ops',
    group: 'cicd',
    routes: [
      '/cicd/runner',
      '/cicd/overview',
      '/cicd/stats',
      '/cicd/policy',
      '/cicd/policy/:id',
    ],
  },
  { slug: 'guide/job-overview', group: 'job', routes: ['/job', '/job/stats'] },
  {
    slug: 'guide/job-run',
    group: 'job',
    routes: ['/job/adhoc', '/job/history', '/job/execution/:id'],
  },
  {
    slug: 'guide/job-manage',
    group: 'job',
    routes: [
      '/job/library',
      '/job/template',
      '/job/script',
      '/job/automation',
      '/job/schedule',
      '/job/trigger',
      '/job/resource',
      '/job/project',
      '/job/credential',
      '/job/runner',
      '/job/policy',
    ],
  },
  {
    slug: 'guide/cost-overview',
    group: 'cost',
    routes: [
      '/cost',
      '/cost/overview',
      '/cost/resource',
      '/cost/anomaly',
      '/cost/advisor',
      '/cost/budget',
      '/cost/digest',
      '/cost/allocation',
      '/cost/account',
    ],
  },
  {
    slug: 'guide/monitor-overview',
    group: 'monitor',
    routes: ['/monitor', '/monitor/stats', '/monitor/engine'],
  },
  {
    slug: 'guide/monitor-rule',
    group: 'monitor',
    routes: [
      '/monitor/datasource',
      '/monitor/rule',
      '/monitor/explore',
      '/monitor/record',
    ],
  },
  {
    slug: 'guide/monitor-alert',
    group: 'monitor',
    routes: [
      '/monitor/alert',
      '/monitor/alert/:id',
      '/monitor/mute/silence',
      '/monitor/mute/inhibit',
    ],
  },
  {
    slug: 'guide/monitor-notify',
    group: 'monitor',
    routes: ['/monitor/subscription', '/monitor/escalation'],
  },
  {
    slug: 'guide/telemetry-overview',
    group: 'telemetry',
    routes: ['/telemetry'],
  },
  {
    slug: 'guide/telemetry-log',
    group: 'telemetry',
    routes: ['/telemetry/log'],
  },
  {
    slug: 'guide/telemetry-trace',
    group: 'telemetry',
    routes: ['/telemetry/trace'],
  },
  {
    slug: 'guide/telemetry-config',
    group: 'telemetry',
    routes: ['/telemetry/datasource', '/telemetry/scope', '/telemetry/setting'],
  },
  {
    slug: 'guide/telemetry-collect',
    group: 'telemetry',
    routes: ['/telemetry/collect'],
  },
  { slug: 'guide/incident-overview', group: 'incident', routes: ['/incident'] },
  {
    slug: 'guide/incident-handle',
    group: 'incident',
    routes: [
      '/incident/list',
      '/incident/detail/:id',
      '/incident/review',
      '/incident/stats',
    ],
  },
  {
    slug: 'guide/incident-config',
    group: 'incident',
    routes: [
      '/incident/config',
      '/incident/rule',
      '/incident/playbook',
      '/incident/business',
      '/incident/source',
      '/incident/setting',
    ],
  },
  { slug: 'guide/oncall-overview', group: 'oncall', routes: ['/oncall'] },
  {
    slug: 'guide/oncall-schedule',
    group: 'oncall',
    routes: ['/oncall/calendar', '/oncall/group', '/oncall/group/:id'],
  },
  { slug: 'guide/ticket-overview', group: 'ticket', routes: ['/ticket'] },
  {
    slug: 'guide/ticket-submit',
    group: 'ticket',
    routes: [
      '/ticket/create',
      '/ticket/create/:templateId',
      '/ticket/detail/:id',
      '/ticket/mine',
    ],
  },
  {
    slug: 'guide/ticket-admin',
    group: 'ticket',
    routes: ['/ticket/all', '/ticket/stats', '/ticket/catalog'],
  },
  { slug: 'guide/workflow-overview', group: 'workflow', routes: ['/workflow'] },
  {
    slug: 'guide/workflow-design',
    group: 'workflow',
    routes: ['/workflow/definition', '/workflow/definition/:id'],
  },
  {
    slug: 'guide/workflow-ops',
    group: 'workflow',
    routes: [
      '/workflow/instance',
      '/workflow/instance/:id',
      '/workflow/config',
    ],
  },
  {
    slug: 'guide/knowledge-overview',
    group: 'knowledge',
    routes: ['/knowledge/home'],
  },
  {
    slug: 'guide/knowledge-doc',
    group: 'knowledge',
    routes: [
      '/knowledge/search',
      '/knowledge/space',
      '/knowledge/space/:id',
      '/knowledge/doc/new',
      '/knowledge/doc/:id',
      '/knowledge/doc/:id/edit',
      '/knowledge/ingest',
      '/knowledge/admin',
      '/knowledge/stats',
    ],
  },
  { slug: 'guide/ai-overview', group: 'ai', routes: ['/agent'] },
  { slug: 'guide/ai-assistant', group: 'ai', routes: ['/assistant'] },
  {
    slug: 'guide/ai-agent',
    group: 'ai',
    routes: ['/agent/definition', '/agent/run'],
  },
  {
    slug: 'guide/ai-capability',
    group: 'ai',
    routes: ['/agent/skill', '/agent/mcp', '/agent/memory', '/agent/insight'],
  },
  {
    slug: 'guide/notify-overview',
    group: 'notify',
    routes: ['/notify/producer'],
  },
  {
    slug: 'guide/notify-channel',
    group: 'notify',
    routes: ['/notify/channel', '/notify/rule/template'],
  },
  { slug: 'guide/notify-telecom', group: 'notify' },
  {
    slug: 'guide/notify-rule',
    group: 'notify',
    routes: [
      '/notify/rule',
      '/notify/rule/route',
      '/notify/rule/silence',
      '/notify/subscription',
      '/notify/trace',
      '/notify/trace/event',
      '/notify/trace/dispatch',
      '/notify/trace/delivery-log',
      '/notify/trace/dlq',
    ],
  },
  {
    slug: 'guide/system-user',
    group: 'system',
    routes: ['/system/user', '/system/dept'],
  },
  {
    slug: 'guide/system-role',
    group: 'system',
    routes: ['/system/role', '/system/role/:id/permission'],
  },
  {
    slug: 'guide/system-identity',
    group: 'system',
    routes: ['/system/identity', '/account/settings'],
  },
  {
    slug: 'guide/system-config',
    group: 'system',
    routes: [
      '/system/config',
      '/system/status',
      '/audit/operation-log',
      '/audit/login-log',
      '/audit/event',
      '/audit/telemetry',
    ],
  },
  // 以下三篇由 scripts/sync-help-docs.mjs 从 deploy/docs 同步
  { slug: 'ops/configuration', group: 'maintain' },
  { slug: 'ops/upgrade', group: 'maintain' },
  { slug: 'ops/backup-restore', group: 'maintain' },
  { slug: 'dev/plugin-overview', group: 'plugin-start' },
  { slug: 'dev/plugin-quickstart', group: 'plugin-start' },
  { slug: 'dev/plugin-notify', group: 'plugin-contract' },
  { slug: 'dev/plugin-cmdb', group: 'plugin-contract' },
  { slug: 'dev/plugin-protocol', group: 'plugin-contract' },
  { slug: 'dev/plugin-publish', group: 'plugin-ops' },
  {
    slug: 'dev/plugin-manage',
    group: 'plugin-ops',
    routes: ['/system/plugin'],
  },
  { slug: 'dev/plugin-troubleshooting', group: 'plugin-ops' },
];

export const helpSectionOf = (slug: string): string => slug.split('/')[0];

/** 当前用户能看到的文档；access 是 useAccess() 的结果 */
export const visibleHelpDocs = (
  access: Record<string, unknown>,
): HelpEntry[] => {
  const allowed = new Set(
    HELP_SECTIONS.filter(
      (section) => !section.access || access[section.access] === true,
    ).map((section) => section.key),
  );
  return HELP_DOCS.filter((doc) => allowed.has(helpSectionOf(doc.slug)));
};
