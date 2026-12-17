export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        name: 'login',
        path: '/user/login',
        component: './user/login',
      },
      {
        // 三方登录回调页：身份源授权后浏览器回到这里（免登录）
        path: '/user/login/callback',
        component: './user/login/callback',
      },
    ],
  },
  {
    path: '/home',
    name: 'home',
    icon: 'home',
    component: './home',
  },
  {
    // 帮助文档：不进菜单，入口是顶栏的帮助图标与头像菜单；登录即可访问（文档集的可见范围在页面内判断）
    path: '/help',
    name: 'help',
    hideInMenu: true,
    component: './help',
  },
  {
    // 某一篇文档：/help/<文档集>/<文件名>（见 src/features/help/manifest.ts）
    path: '/help/:section/:page',
    name: 'help',
    hideInMenu: true,
    component: './help',
  },
  {
    // CMDB：资源模型（元数据）与资源管理；详情页隐藏于菜单
    path: '/cmdb',
    name: 'cmdb',
    icon: 'database',
    access: 'canCmdb',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/cmdb/index.tsx）
        path: '/cmdb',
        component: './cmdb',
        hideInMenu: true,
      },
      {
        // 全局搜索：默认落地；独立页面，跨模型检索资源（关键字进 URL ?q=）
        path: '/cmdb/search',
        name: 'search',
        component: './cmdb/search',
        access: 'canCmdbCI',
      },
      {
        path: '/cmdb/ci',
        name: 'ci',
        component: './cmdb/ci',
        access: 'canCmdbCI',
      },
      {
        path: '/cmdb/ci/:id',
        name: 'ci-detail',
        hideInMenu: true,
        component: './cmdb/ci/detail',
        access: 'canCmdbCI',
      },
      {
        path: '/cmdb/topology',
        name: 'topology',
        component: './cmdb/topology',
        access: 'canCmdbModel',
      },
      {
        path: '/cmdb/model',
        name: 'model',
        component: './cmdb/model',
        access: 'canCmdbModel',
      },
      {
        path: '/cmdb/model/:code',
        name: 'model-detail',
        hideInMenu: true,
        component: './cmdb/model/detail',
        access: 'canCmdbModel',
      },
      {
        path: '/cmdb/sync',
        name: 'sync',
        component: './cmdb/sync',
        access: 'canCmdbSync',
      },
      {
        // 运营统计：概览接口按数据范围统计，读权限即可见
        path: '/cmdb/stats',
        name: 'stats',
        component: './cmdb/stats',
        access: 'canCmdbStats',
      },
    ],
  },
  {
    // 资源编排：用模板声明云上资源，变更先出计划、审批后执行（OpenTofu）。
    // 「变更记录」是菜单分组：变更计划 / 执行记录 / 未采纳的状态，页头用路由页签切换
    path: '/provision',
    name: 'provision',
    icon: 'deploymentUnit',
    access: 'canProvision',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/provision/index.tsx）
        path: '/provision',
        hideInMenu: true,
        component: './provision',
      },
      {
        path: '/provision/stack',
        name: 'stack',
        component: './provision/stack',
        access: 'canProvisionStack',
      },
      {
        path: '/provision/stack/:id',
        name: 'stack-detail',
        hideInMenu: true,
        parentKeys: ['/provision/stack'],
        component: './provision/stack/detail',
        access: 'canProvisionStack',
      },
      {
        // 申请资源：选模板、填变量，新建一个栈（只登记，不动云上资源）。
        // 动作型入口不进菜单（全站约定：菜单放对象、按钮放动作）：入口是资源栈列表的「新建」按钮
        path: '/provision/apply',
        name: 'apply',
        hideInMenu: true,
        component: './provision/apply',
        access: 'canProvisionApply',
      },
      {
        path: '/provision/change',
        name: 'change',
        component: './provision/group',
        access: 'canProvisionPlan',
      },
      {
        path: '/provision/plan',
        name: 'plan',
        hideInMenu: true,
        parentKeys: ['/provision/change'],
        component: './provision/plan',
        access: 'canProvisionPlan',
      },
      {
        // 不单设 access：从资源栈页也能点进来（沿用上级的 canProvision），能看到什么由接口权限判定
        path: '/provision/plan/:id',
        name: 'plan-detail',
        hideInMenu: true,
        parentKeys: ['/provision/change'],
        component: './provision/plan/detail',
      },
      {
        path: '/provision/run',
        name: 'run',
        hideInMenu: true,
        parentKeys: ['/provision/change'],
        component: './provision/run',
        access: 'canProvisionPlan',
      },
      {
        path: '/provision/run/:id',
        name: 'run-detail',
        hideInMenu: true,
        parentKeys: ['/provision/change'],
        component: './provision/run/detail',
      },
      {
        path: '/provision/pending-state',
        name: 'pending-state',
        hideInMenu: true,
        parentKeys: ['/provision/change'],
        component: './provision/pendingState',
        access: 'canProvisionPlan',
      },
      {
        path: '/provision/permit',
        name: 'permit',
        component: './provision/permit',
        access: 'canProvisionPermit',
      },
      {
        path: '/provision/template',
        name: 'template',
        component: './provision/template',
        access: 'canProvisionTemplate',
      },
      {
        path: '/provision/account',
        name: 'account',
        component: './provision/account',
        access: 'canProvisionAccount',
      },
      {
        path: '/provision/runner',
        name: 'runner',
        component: './provision/runner',
        access: 'canProvisionRunner',
      },
    ],
  },
  {
    // 工单：提交工单（模板卡片）、工单列表（待办 / 已办 / 我提交的）、全部工单（管理视图）、工单统计、工单模板（分类与模板）
    path: '/ticket',
    name: 'ticket',
    icon: 'solution',
    access: 'canTicket',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/ticket/index.tsx）
        path: '/ticket',
        component: './ticket',
        hideInMenu: true,
      },
      {
        path: '/ticket/create',
        name: 'create',
        component: './ticket/create',
        access: 'canTicketCreate',
      },
      {
        // 填写并提交某张模板的工单；不进菜单
        path: '/ticket/create/:templateId',
        name: 'create-form',
        hideInMenu: true,
        component: './ticket/create/form',
        access: 'canTicketCreate',
      },
      {
        // 工单详情（查看 / 处理）；不进菜单，可直接用链接打开
        path: '/ticket/detail/:id',
        name: 'detail',
        hideInMenu: true,
        component: './ticket/detail',
        access: 'canTicketDetail',
      },
      {
        path: '/ticket/mine',
        name: 'mine',
        component: './ticket/mine',
        access: 'canTicketMine',
      },
      {
        path: '/ticket/all',
        name: 'all',
        component: './ticket/all',
        access: 'canTicketAll',
      },
      {
        path: '/ticket/stats',
        name: 'stats',
        component: './ticket/stats',
        access: 'canTicketStats',
      },
      {
        path: '/ticket/catalog',
        name: 'catalog',
        component: './ticket/catalog',
        access: 'canTicketCatalog',
      },
    ],
  },
  {
    // 容器平台：总览 / 集群列表 / 节点 / 命名空间 / 工作负载 / 网络 / 配置 / 存储 / 访问控制 / CRD /
    // 资源浏览器 / 应用 / 事件巡检 / 安全审计。每类资源一个菜单页，集群与命名空间的选择写在 URL 查询参数里。
    // 「事件巡检」「安全审计」是菜单分组：入口路由落到第一个有权限的页面，分组内的页面仍是平级路由
    // （URL 不变，hideInMenu + parentKeys 指回入口），页头用路由页签切换（见 src/components/RouteTabs）
    path: '/k8s',
    name: 'k8s',
    icon: 'cluster',
    access: 'canK8s',
    // 布局只承载终端面板的宿主：终端会话在各子页之间跳转时保持连接
    component: './k8s/layout',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/k8s/index.tsx）
        path: '/k8s',
        hideInMenu: true,
        component: './k8s',
      },
      {
        // 集群列表：接入 / 连通性 / Agent
        path: '/k8s/cluster',
        name: 'cluster',
        component: './k8s/cluster',
        access: 'canK8sCluster',
      },
      {
        path: '/k8s/node',
        name: 'node',
        component: './k8s/node',
        access: 'canK8sCluster',
      },
      {
        path: '/k8s/namespaces',
        name: 'namespaces',
        component: './k8s/namespaces',
        access: 'canK8sCluster',
      },
      {
        // 工作负载：Deployment·StatefulSet·DaemonSet / Job / CronJob / Pod / Service / Ingress / HPA
        path: '/k8s/workloads',
        name: 'workloads',
        access: 'canK8sWorkloads',
        routes: [
          {
            path: '/k8s/workloads',
            redirect: '/k8s/workloads/list',
          },
          {
            path: '/k8s/workloads/list',
            name: 'list',
            component: './k8s/workloads/list',
            access: 'canK8sWorkload',
          },
          {
            path: '/k8s/workloads/jobs',
            name: 'jobs',
            component: './k8s/workloads/jobs',
            access: 'canK8sWorkload',
          },
          {
            path: '/k8s/workloads/cron-jobs',
            name: 'cronJobs',
            component: './k8s/workloads/cron-jobs',
            access: 'canK8sWorkload',
          },
          {
            path: '/k8s/workloads/pods',
            name: 'pods',
            component: './k8s/workloads/pods',
            access: 'canK8sWorkload',
          },
          {
            path: '/k8s/workloads/services',
            name: 'services',
            component: './k8s/workloads/services',
            access: 'canK8sConfig',
          },
          {
            path: '/k8s/workloads/ingresses',
            name: 'ingresses',
            component: './k8s/workloads/ingresses',
            access: 'canK8sConfig',
          },
          {
            path: '/k8s/workloads/horizontal-pod-autoscalers',
            name: 'hpa',
            component: './k8s/workloads/horizontal-pod-autoscalers',
            access: 'canK8sResource',
          },
        ],
      },
      {
        // 网络：NetworkPolicy / IngressClass / EndpointSlice（增删改归资源浏览器的元素权限）
        path: '/k8s/network',
        name: 'network',
        access: 'canK8sResource',
        routes: [
          {
            path: '/k8s/network',
            redirect: '/k8s/network/network-policies',
          },
          {
            path: '/k8s/network/network-policies',
            name: 'networkPolicies',
            component: './k8s/network/network-policies',
            access: 'canK8sResource',
          },
          {
            path: '/k8s/network/ingress-classes',
            name: 'ingressClasses',
            component: './k8s/network/ingress-classes',
            access: 'canK8sResource',
          },
          {
            path: '/k8s/network/endpoint-slices',
            name: 'endpointSlices',
            component: './k8s/network/endpoint-slices',
            access: 'canK8sResource',
          },
        ],
      },
      {
        // 配置：Secret / ConfigMap / ServiceAccount
        path: '/k8s/config',
        name: 'config',
        access: 'canK8sConfigGroup',
        routes: [
          {
            // 入口：落到保密字典；旧链接 /k8s/config?tab=… 按页签跳到对应的新页面
            path: '/k8s/config',
            hideInMenu: true,
            component: './k8s/legacy',
          },
          {
            path: '/k8s/config/secrets',
            name: 'secrets',
            component: './k8s/config/secrets',
            access: 'canK8sConfig',
          },
          {
            path: '/k8s/config/config-maps',
            name: 'configMaps',
            component: './k8s/config/config-maps',
            access: 'canK8sConfig',
          },
          {
            path: '/k8s/config/service-accounts',
            name: 'serviceAccounts',
            component: './k8s/config/service-accounts',
            access: 'canK8sResource',
          },
        ],
      },
      {
        // 存储：PVC / PV / StorageClass
        path: '/k8s/storage',
        name: 'storage',
        access: 'canK8sConfig',
        routes: [
          {
            path: '/k8s/storage',
            redirect: '/k8s/storage/persistent-volume-claims',
          },
          {
            path: '/k8s/storage/persistent-volume-claims',
            name: 'pvc',
            component: './k8s/storage/persistent-volume-claims',
            access: 'canK8sConfig',
          },
          {
            path: '/k8s/storage/persistent-volumes',
            name: 'pv',
            component: './k8s/storage/persistent-volumes',
            access: 'canK8sConfig',
          },
          {
            path: '/k8s/storage/storage-classes',
            name: 'storageClasses',
            component: './k8s/storage/storage-classes',
            access: 'canK8sConfig',
          },
        ],
      },
      {
        // 访问控制：集群内的 Role / ClusterRole 与其绑定（平台自身的授权在「系统管理 / 角色」）
        path: '/k8s/access-control',
        name: 'accessControl',
        access: 'canK8sResource',
        routes: [
          {
            path: '/k8s/access-control',
            redirect: '/k8s/access-control/roles',
          },
          {
            path: '/k8s/access-control/roles',
            name: 'roles',
            component: './k8s/access-control/roles',
            access: 'canK8sResource',
          },
          {
            path: '/k8s/access-control/bindings',
            name: 'bindings',
            component: './k8s/access-control/bindings',
            access: 'canK8sResource',
          },
        ],
      },
      {
        path: '/k8s/custom-resource-definitions',
        name: 'crd',
        component: './k8s/custom-resource-definitions',
        access: 'canK8sResource',
      },
      {
        // 资源浏览器：集群的全部资源类型（含 CRD 的实例）
        path: '/k8s/resource',
        name: 'resource',
        component: './k8s/resource',
        access: 'canK8sResource',
      },
      {
        // 应用：Helm Release 与 Helm 仓库
        path: '/k8s/app',
        name: 'app',
        component: './k8s/app',
        access: 'canK8sApp',
      },
      {
        // 资源详情（整页）：任意资源类型共用；能否看到具体对象由集群按数据范围判定
        path: '/k8s/detail/:group/:version/:resource/:namespace/:name',
        name: 'detail',
        hideInMenu: true,
        component: './k8s/detail',
      },
      {
        // 旧地址兼容：原「工作负载」「网络与配置」页签容器，按 ?tab= 跳到对应的新页面
        path: '/k8s/workload',
        hideInMenu: true,
        component: './k8s/legacy',
      },
      {
        // 事件巡检：事件 / 巡检
        path: '/k8s/ops',
        name: 'ops',
        component: './k8s/group',
        access: 'canK8sOps',
      },
      {
        // 事件：跨集群的 Warning 事件检索
        path: '/k8s/event',
        name: 'event',
        hideInMenu: true,
        parentKeys: ['/k8s/ops'],
        component: './k8s/event',
        access: 'canK8sEvent',
      },
      {
        // 巡检：每个集群的定时 / 手动巡检记录与发现项
        path: '/k8s/inspection',
        name: 'inspection',
        hideInMenu: true,
        parentKeys: ['/k8s/ops'],
        component: './k8s/inspection',
        access: 'canK8sInspection',
      },
      {
        // 变更与凭证：变更单 / 访问凭证（操作审计与终端会话在「审计中心」）
        path: '/k8s/security',
        name: 'security',
        component: './k8s/group',
        access: 'canK8sSecurity',
      },
      {
        // 变更单：需审批的集群上的写操作与自助申请（命名空间 / 权限），经工单审批后由系统执行
        path: '/k8s/change',
        name: 'change',
        hideInMenu: true,
        parentKeys: ['/k8s/security'],
        component: './k8s/change',
        access: 'canK8sChange',
      },
      {
        // 访问凭证：限时 kubeconfig 的签发与吊销
        path: '/k8s/kubeconfig',
        name: 'kubeconfig',
        hideInMenu: true,
        parentKeys: ['/k8s/security'],
        component: './k8s/kubeconfig',
        access: 'canK8sKubeconfig',
      },
    ],
  },
  {
    // 告警事件详情：通知里的「查看详情」指向这里。放在 /monitor 之外，不受 canMonitor 约束——事件的
    // 通知对象即使没有任何监控告警菜单也能打开（仍走主布局、仍需登录）；能否看到这一条由接口判定
    // （数据范围内，或是该事件的通知对象）。parentKeys 让有菜单的用户仍高亮「监控告警 / 告警事件」
    path: '/monitor/alert/:id',
    name: 'monitor.alert-detail',
    hideInMenu: true,
    parentKeys: ['/monitor', '/monitor/alert'],
    component: './monitor/alert/detail',
  },
  {
    // 监控告警：告警事件 / 告警规则 / 降噪规则 / 通知策略 / 指标数据 / 运行分析（后三个是菜单分组，
    // 做法同容器平台）；数据源管理是独立页面，放在菜单最下面
    path: '/monitor',
    name: 'monitor',
    icon: 'alert',
    access: 'canMonitor',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/monitor/index.tsx）
        path: '/monitor',
        hideInMenu: true,
        component: './monitor',
      },
      {
        path: '/monitor/alert',
        name: 'alert',
        component: './monitor/alert',
        access: 'canMonitorAlert',
      },
      {
        path: '/monitor/rule',
        name: 'rule',
        component: './monitor/rule',
        access: 'canMonitorRule',
      },
      {
        // 降噪规则：屏蔽规则 / 抑制规则两个页签（Tab 容器，直达 /monitor/mute 落到第一个页签）
        path: '/monitor/mute',
        name: 'mute',
        component: './monitor/mute',
        access: 'canMonitorMute',
        routes: [
          {
            path: '/monitor/mute/silence',
            name: 'silence',
            hideInMenu: true,
            component: './monitor/mute/list',
            access: 'canMonitorMute',
          },
          {
            path: '/monitor/mute/inhibit',
            name: 'inhibit',
            hideInMenu: true,
            component: './monitor/inhibit',
            access: 'canMonitorMute',
          },
        ],
      },
      {
        // 通知策略：告警订阅 / 升级策略
        path: '/monitor/notice',
        name: 'notice',
        component: './monitor/group',
        access: 'canMonitorNotice',
      },
      {
        path: '/monitor/subscription',
        name: 'subscription',
        hideInMenu: true,
        parentKeys: ['/monitor/notice'],
        component: './monitor/subscription',
        access: 'canMonitorSubscription',
      },
      {
        path: '/monitor/escalation',
        name: 'escalation',
        hideInMenu: true,
        parentKeys: ['/monitor/notice'],
        component: './monitor/escalation',
        access: 'canMonitorEscalation',
      },
      {
        // 指标数据：即时查询 / 记录规则
        path: '/monitor/metric',
        name: 'metric',
        component: './monitor/group',
        access: 'canMonitorMetric',
      },
      {
        path: '/monitor/explore',
        name: 'explore',
        hideInMenu: true,
        parentKeys: ['/monitor/metric'],
        component: './monitor/explore',
        access: 'canMonitorExplore',
      },
      {
        path: '/monitor/record',
        name: 'record',
        hideInMenu: true,
        parentKeys: ['/monitor/metric'],
        component: './monitor/record',
        access: 'canMonitorRecord',
      },
      {
        // 运行分析：告警统计 / 引擎状态
        path: '/monitor/insight',
        name: 'insight',
        component: './monitor/group',
        access: 'canMonitorInsight',
      },
      {
        path: '/monitor/stats',
        name: 'stats',
        hideInMenu: true,
        parentKeys: ['/monitor/insight'],
        component: './monitor/stats',
        access: 'canMonitorStats',
      },
      {
        path: '/monitor/engine',
        name: 'engine',
        hideInMenu: true,
        parentKeys: ['/monitor/insight'],
        component: './monitor/engine',
        access: 'canMonitorEngine',
      },
      {
        // 数据源管理：从「指标数据」分组拆出来的独立页面，固定放监控菜单最下面
        path: '/monitor/datasource',
        name: 'datasource',
        component: './monitor/datasource',
        access: 'canMonitorDatasource',
      },
    ],
  },
  {
    // 日志与链路追踪：日志检索 / 链路检索 / 数据源 / 采集接入 / 访问范围 / 查询审计 / 设置
    // （设置页内有关联规则 / 脱敏规则 / 限额三个页签，?tab= 切换）。数据面未部署时整个模块不可见（见 src/access.ts）
    path: '/telemetry',
    name: 'telemetry',
    icon: 'fileSearch',
    access: 'canTelemetry',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/telemetry/index.tsx）
        path: '/telemetry',
        hideInMenu: true,
        component: './telemetry',
      },
      {
        path: '/telemetry/log',
        name: 'log',
        component: './telemetry/log',
        access: 'canTelemetryLog',
      },
      {
        // ?traceId= 打开链路详情
        path: '/telemetry/trace',
        name: 'trace',
        component: './telemetry/trace',
        access: 'canTelemetryTrace',
      },
      {
        path: '/telemetry/datasource',
        name: 'datasource',
        component: './telemetry/datasource',
        access: 'canTelemetryDatasource',
      },
      {
        path: '/telemetry/collect',
        name: 'collect',
        component: './telemetry/collect',
        access: 'canTelemetryCollect',
      },
      {
        path: '/telemetry/scope',
        name: 'scope',
        component: './telemetry/scope',
        access: 'canTelemetryScope',
      },
      {
        path: '/telemetry/setting',
        name: 'setting',
        component: './telemetry/setting',
        access: 'canTelemetrySetting',
      },
    ],
  },
  {
    // 成本管理：成本概览 / 资源成本 / 费用异常 / 到期与闲置 / 成本预算 / 成本报告 / 分摊规则 / 账单账号。
    // 账单由 core 后台按天拉取或由文件导入
    path: '/cost',
    name: 'cost',
    icon: 'accountBook',
    access: 'canCost',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/cost/index.tsx）
        path: '/cost',
        hideInMenu: true,
        component: './cost',
      },
      {
        path: '/cost/overview',
        name: 'overview',
        component: './cost/overview',
        access: 'canCostOverview',
      },
      {
        path: '/cost/resource',
        name: 'resource',
        component: './cost/resource',
        access: 'canCostResource',
      },
      {
        path: '/cost/anomaly',
        name: 'anomaly',
        component: './cost/anomaly',
        access: 'canCostAnomaly',
      },
      {
        path: '/cost/advisor',
        name: 'advisor',
        component: './cost/advisor',
        access: 'canCostAdvisor',
      },
      {
        path: '/cost/budget',
        name: 'budget',
        component: './cost/budget',
        access: 'canCostBudget',
      },
      {
        path: '/cost/digest',
        name: 'digest',
        component: './cost/digest',
        access: 'canCostDigest',
      },
      {
        path: '/cost/allocation',
        name: 'allocation',
        component: './cost/allocation',
        access: 'canCostAllocation',
      },
      {
        path: '/cost/account',
        name: 'account',
        component: './cost/account',
        access: 'canCostAccount',
      },
    ],
  },
  {
    // 作业中心：快速执行 / 作业管理 / 定时触发 / 资源配置 / 安全策略 / 执行记录 / 执行统计
    // （作业管理 / 定时触发 / 资源配置是菜单分组，做法同容器平台）；执行详情隐藏于菜单
    path: '/job',
    name: 'job',
    icon: 'code',
    access: 'canJob',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/job/index.tsx）
        path: '/job',
        hideInMenu: true,
        component: './job',
      },
      {
        path: '/job/adhoc',
        name: 'adhoc',
        component: './job/adhoc',
        access: 'canJobAdhoc',
      },
      {
        // 作业管理：作业模板 / 脚本库
        path: '/job/library',
        name: 'library',
        component: './job/group',
        access: 'canJobLibrary',
      },
      {
        path: '/job/template',
        name: 'template',
        hideInMenu: true,
        parentKeys: ['/job/library'],
        component: './job/template',
        access: 'canJobTemplate',
      },
      {
        path: '/job/script',
        name: 'script',
        hideInMenu: true,
        parentKeys: ['/job/library'],
        component: './job/script',
        access: 'canJobScript',
      },
      {
        // 定时触发：定时作业 / 触发器
        path: '/job/automation',
        name: 'automation',
        component: './job/group',
        access: 'canJobAutomation',
      },
      {
        path: '/job/schedule',
        name: 'schedule',
        hideInMenu: true,
        parentKeys: ['/job/automation'],
        component: './job/schedule',
        access: 'canJobSchedule',
      },
      {
        path: '/job/trigger',
        name: 'trigger',
        hideInMenu: true,
        parentKeys: ['/job/automation'],
        component: './job/trigger',
        access: 'canJobTrigger',
      },
      {
        // 资源配置：项目 / 凭据 / 执行节点
        path: '/job/resource',
        name: 'resource',
        component: './job/group',
        access: 'canJobResource',
      },
      {
        path: '/job/project',
        name: 'project',
        hideInMenu: true,
        parentKeys: ['/job/resource'],
        component: './job/project',
        access: 'canJobProject',
      },
      {
        path: '/job/credential',
        name: 'credential',
        hideInMenu: true,
        parentKeys: ['/job/resource'],
        component: './job/credential',
        access: 'canJobCredential',
      },
      {
        path: '/job/runner',
        name: 'runner',
        hideInMenu: true,
        parentKeys: ['/job/resource'],
        component: './job/runner',
        access: 'canJobRunner',
      },
      {
        path: '/job/policy',
        name: 'policy',
        component: './job/policy',
        access: 'canJobPolicy',
      },
      {
        // 执行记录：作业执行列表（原与执行统计同属「执行记录」分组的页签，现拆为独立页面）
        path: '/job/history',
        name: 'history',
        component: './job/execution',
        access: 'canJobExecution',
      },
      {
        // 旧地址兼容：原「执行记录」页签的路径，跳到拆分后的页面
        path: '/job/execution',
        redirect: '/job/history',
        // 旧链接带着筛选条件（?groupId= / ?triggerRef= / ?templateId=），跳转时原样带上
        keepQuery: true,
      },
      {
        // 提交执行后跳到这里。不单设 access：有任一作业中心菜单即可打开（沿用上级的 canJob），
        // 能看到什么由接口权限判定（「执行作业」按钮权限带有查看执行详情 / 主机 / 日志的接口）
        path: '/job/execution/:id',
        name: 'execution-detail',
        hideInMenu: true,
        parentKeys: ['/job/history'],
        component: './job/execution/detail',
      },
      {
        // 执行统计：从「执行记录」分组拆出的独立页面
        path: '/job/stats',
        name: 'stats',
        component: './job/stats',
        access: 'canJobStats',
      },
    ],
  },
  {
    // 持续交付：工作台 / 应用 / 流水线 / 运行记录 / 发布记录 / 交付统计 / 交付集成 / 交付管理（项目 / 执行节点 / 总览等，菜单分组）；
    // 应用 / 流水线 / 运行 / 发布 / 项目详情隐藏于菜单
    path: '/cicd',
    name: 'cicd',
    icon: 'rocket',
    access: 'canCicd',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/cicd/index.tsx）
        path: '/cicd',
        hideInMenu: true,
        component: './cicd',
      },
      {
        path: '/cicd/workbench',
        name: 'workbench',
        component: './cicd/workbench',
        access: 'canCicdWorkbench',
      },
      {
        path: '/cicd/app',
        name: 'app',
        component: './cicd/app',
        access: 'canCicdApp',
      },
      {
        path: '/cicd/app/:id',
        name: 'app-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/app'],
        component: './cicd/app/detail',
        access: 'canCicdApp',
      },
      {
        path: '/cicd/pipeline',
        name: 'pipeline',
        component: './cicd/pipeline',
        access: 'canCicdPipeline',
      },
      {
        path: '/cicd/pipeline/:id',
        name: 'pipeline-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/pipeline'],
        component: './cicd/pipeline/detail',
        access: 'canCicdPipeline',
      },
      {
        path: '/cicd/run',
        name: 'run',
        component: './cicd/run',
        access: 'canCicdRun',
      },
      {
        // 运行详情：有任一持续交付菜单即可打开（沿用上级的 canCicd），能看到什么由接口权限判定
        path: '/cicd/run/:id',
        name: 'run-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/run'],
        component: './cicd/run/detail',
      },
      {
        path: '/cicd/release',
        name: 'release',
        component: './cicd/release',
        access: 'canCicdRelease',
      },
      {
        path: '/cicd/release/:id',
        name: 'release-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/release'],
        component: './cicd/release/detail',
      },
      {
        path: '/cicd/stats',
        name: 'stats',
        component: './cicd/stats',
        access: 'canCicdStats',
      },
      {
        // 交付集成：独立菜单项（代码源 / 镜像仓库 / 全局凭据 / webhook 投递）
        path: '/cicd/integration',
        name: 'integration',
        component: './cicd/integration',
        access: 'canCicdIntegration',
      },
      {
        // 交付管理：项目 / 执行节点 / 总览 / 策略 / 模板（菜单分组，页头页签切换）
        path: '/cicd/admin',
        name: 'admin',
        component: './cicd/group',
        access: 'canCicdAdmin',
      },
      {
        path: '/cicd/project',
        name: 'project',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/project',
        access: 'canCicdProject',
      },
      {
        path: '/cicd/project/:id',
        name: 'project-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/project/detail',
        access: 'canCicdProject',
      },
      {
        path: '/cicd/runner',
        name: 'runner',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/runner',
        access: 'canCicdRunner',
      },
      {
        path: '/cicd/overview',
        name: 'overview',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/overview',
        access: 'canCicdOverview',
      },
      {
        path: '/cicd/policy',
        name: 'policy',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/policy',
        access: 'canCicdPolicy',
      },
      {
        path: '/cicd/policy/:id',
        name: 'policy-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/policy/detail',
        access: 'canCicdPolicy',
      },
      {
        path: '/cicd/template',
        name: 'template',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/template',
        access: 'canCicdTemplate',
      },
      {
        path: '/cicd/template/:id',
        name: 'template-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/admin'],
        component: './cicd/template/detail',
        access: 'canCicdTemplate',
      },
      {
        // 派生合并请求放行：流水线权限下的隐藏页；详情由通知 / 工作台链接直达（沿用上级的 canCicd）
        path: '/cicd/fork-request',
        name: 'fork-request',
        hideInMenu: true,
        parentKeys: ['/cicd/pipeline'],
        component: './cicd/fork',
        access: 'canCicdPipeline',
      },
      {
        path: '/cicd/fork-request/:id',
        name: 'fork-request-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/pipeline'],
        component: './cicd/fork/detail',
      },
      // P2:policy routes（策略 / 派生放行 / 模板管理）
      {
        // 发布单详情：列表是发布记录页的「发布单」页签（/cicd/release?tab=train）；后端通知链接指向这里
        path: '/cicd/release-train/:id',
        name: 'release-train-detail',
        hideInMenu: true,
        parentKeys: ['/cicd/release'],
        component: './cicd/train/detail',
        access: 'canCicdRelease',
      },
      // P2:train routes（发布单）
      // P2:insight routes（总览扩展等）
    ],
  },
  {
    // 故障管理：故障列表（活跃 / 我参与 / 全部 / 候选）、复盘看板、故障统计、故障配置（触发规则 / 预案 /
    // 业务字典 / 接入与 Webhook / 设置，页头页签切换）；详情页隐藏于菜单
    path: '/incident',
    name: 'incident',
    icon: 'fire',
    access: 'canIncident',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/incident/index.tsx）
        path: '/incident',
        hideInMenu: true,
        component: './incident',
      },
      {
        path: '/incident/list',
        name: 'list',
        component: './incident/list',
        access: 'canIncidentList',
      },
      {
        // 故障详情：通知里的「查看详情」指向这里
        path: '/incident/detail/:id',
        name: 'detail',
        hideInMenu: true,
        parentKeys: ['/incident/list'],
        component: './incident/detail',
        access: 'canIncidentList',
      },
      {
        path: '/incident/review',
        name: 'review',
        component: './incident/review',
        access: 'canIncidentReview',
      },
      {
        path: '/incident/stats',
        name: 'stats',
        component: './incident/stats',
        access: 'canIncidentStats',
      },
      {
        // 故障配置分组入口：落到第一个有权限的页签
        path: '/incident/config',
        name: 'config',
        component: './incident/config',
        access: 'canIncidentConfig',
      },
      {
        path: '/incident/rule',
        name: 'rule',
        hideInMenu: true,
        parentKeys: ['/incident/config'],
        component: './incident/rule',
        access: 'canIncidentRule',
      },
      {
        path: '/incident/playbook',
        name: 'playbook',
        hideInMenu: true,
        parentKeys: ['/incident/config'],
        component: './incident/playbook',
        access: 'canIncidentPlaybook',
      },
      {
        path: '/incident/business',
        name: 'business',
        hideInMenu: true,
        parentKeys: ['/incident/config'],
        component: './incident/business',
        access: 'canIncidentBusiness',
      },
      {
        path: '/incident/source',
        name: 'source',
        hideInMenu: true,
        parentKeys: ['/incident/config'],
        component: './incident/source',
        access: 'canIncidentSource',
      },
      {
        path: '/incident/setting',
        name: 'setting',
        hideInMenu: true,
        parentKeys: ['/incident/config'],
        component: './incident/setting',
        access: 'canIncidentSetting',
      },
      {
        // 旧地址兼容：早先通知 / Webhook / 工单里发出的详情链接是 /incident/<id>，跳到详情页。
        // 静态路径（list / review / config……）优先于 :id 匹配，不会被它挡住
        path: '/incident/:id',
        redirect: '/incident/detail/:id',
      },
    ],
  },
  {
    // 知识库：首页（检索入口 + 概览）、检索结果、知识空间与文档、导入任务、管理；文档详情 / 编辑隐藏于菜单
    path: '/knowledge',
    name: 'knowledge',
    icon: 'book',
    access: 'canKnowledge',
    routes: [
      {
        path: '/knowledge',
        redirect: '/knowledge/home',
      },
      {
        path: '/knowledge/home',
        name: 'home',
        component: './knowledge',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/search',
        name: 'search',
        component: './knowledge/search',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/space',
        name: 'space',
        component: './knowledge/space',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/space/:id',
        name: 'space-detail',
        hideInMenu: true,
        component: './knowledge/space/detail',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/doc/new',
        name: 'doc-new',
        hideInMenu: true,
        component: './knowledge/doc/edit',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/doc/:id',
        name: 'doc',
        hideInMenu: true,
        component: './knowledge/doc/detail',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/doc/:id/edit',
        name: 'doc-edit',
        hideInMenu: true,
        component: './knowledge/doc/edit',
        access: 'canKnowledge',
      },
      {
        path: '/knowledge/ingest',
        name: 'ingest',
        component: './knowledge/ingest',
        access: 'canKnowledgeWrite',
      },
      {
        path: '/knowledge/admin',
        name: 'admin',
        component: './knowledge/admin',
        access: 'canKnowledgeAdmin',
      },
      {
        // 知识统计：全量计数 + 时间范围内的检索 / 反馈与知识缺口（数据来自 admin 接口）
        path: '/knowledge/stats',
        name: 'stats',
        component: './knowledge/stats',
        access: 'canKnowledgeAdmin',
      },
    ],
  },
  {
    // 值班管理：值班日历 / 值班分组；分组详情与值班表配置隐藏于菜单
    path: '/oncall',
    name: 'oncall',
    icon: 'schedule',
    access: 'canOncall',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/oncall/index.tsx）
        path: '/oncall',
        component: './oncall',
        hideInMenu: true,
      },
      {
        path: '/oncall/calendar',
        name: 'calendar',
        component: './oncall/calendar',
        access: 'canOncallCalendar',
      },
      {
        path: '/oncall/group',
        name: 'group',
        component: './oncall/group',
        access: 'canOncallGroup',
      },
      {
        path: '/oncall/group/:id',
        name: 'group-detail',
        hideInMenu: true,
        component: './oncall/group/detail',
        access: 'canOncallGroup',
      },
    ],
  },
  {
    // 流程中心（管理端）：流程设计、流程监控、流程配置；设计器与流程详情页隐藏于菜单。
    // 个人待办在工单系统的工单列表里处理
    path: '/workflow',
    name: 'workflow',
    icon: 'apartment',
    access: 'canWorkflow',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/workflow/index.tsx）
        path: '/workflow',
        component: './workflow',
        hideInMenu: true,
      },
      {
        path: '/workflow/definition',
        name: 'definition',
        component: './workflow/definition',
        access: 'canWorkflowDefinition',
      },
      {
        path: '/workflow/definition/:id',
        name: 'definition-design',
        hideInMenu: true,
        component: './workflow/definition/design',
        access: 'canWorkflowDefinition',
      },
      {
        path: '/workflow/instance',
        name: 'instance',
        component: './workflow/instance',
        access: 'canWorkflowInstance',
      },
      {
        // 流程详情（查看 / 处理）；不进菜单，可直接用链接打开
        path: '/workflow/instance/:id',
        name: 'instance-detail',
        hideInMenu: true,
        component: './workflow/instance/detail',
        access: 'canWorkflow',
      },
      {
        // 流程配置：工作日历、自动任务可调用的 Webhook 端点
        path: '/workflow/config',
        name: 'config',
        component: './workflow/config',
        access: 'canWorkflowConfig',
      },
    ],
  },
  {
    path: '/account',
    name: 'account',
    hideInMenu: true,
    routes: [
      {
        path: '/account',
        redirect: '/account/settings',
      },
      {
        path: '/account/settings',
        name: 'settings',
        component: './account/settings',
      },
    ],
  },
  {
    // 通知管理：按工作流聚合为 5 个入口——渠道 / 规则（路由|静默|模板）/ 订阅 /
    // 生产者 / 投递追踪（事件|任务|明细|死信）。Tab 容器为父路由组件，子路由
    // hideInMenu 且各自保留页面级 access；后端 10 个菜单权限码不变
    path: '/notify',
    name: 'notify',
    icon: 'bell',
    routes: [
      {
        path: '/notify/channel',
        name: 'channel',
        component: './notify/channel',
        access: 'canNotifyChannel',
      },
      {
        path: '/notify/rule',
        name: 'rule',
        component: './notify/rule',
        access: 'canNotifyRule',
        routes: [
          {
            path: '/notify/rule/route',
            name: 'route',
            hideInMenu: true,
            component: './notify/route',
            access: 'canNotifyRoute',
          },
          {
            path: '/notify/rule/silence',
            name: 'silence',
            hideInMenu: true,
            component: './notify/silence',
            access: 'canNotifySilence',
          },
          {
            path: '/notify/rule/template',
            name: 'template',
            hideInMenu: true,
            component: './notify/template',
            access: 'canNotifyTemplate',
          },
        ],
      },
      {
        path: '/notify/subscription',
        name: 'subscription',
        component: './notify/subscription',
        access: 'canNotifySubscription',
      },
      {
        path: '/notify/producer',
        name: 'producer',
        component: './notify/producer',
        access: 'canNotifyProducer',
      },
      {
        // 运行面排障检索（只读 + 死信重放），置于配置面之后
        path: '/notify/trace',
        name: 'trace',
        component: './notify/trace',
        access: 'canNotifyTrace',
        routes: [
          {
            path: '/notify/trace/event',
            name: 'event',
            hideInMenu: true,
            component: './notify/event',
            access: 'canNotifyEvent',
          },
          {
            path: '/notify/trace/dispatch',
            name: 'dispatch',
            hideInMenu: true,
            component: './notify/dispatch',
            access: 'canNotifyDispatch',
          },
          {
            path: '/notify/trace/delivery-log',
            name: 'delivery-log',
            hideInMenu: true,
            component: './notify/delivery-log',
            access: 'canNotifyDeliveryLog',
          },
          {
            path: '/notify/trace/dlq',
            name: 'dlq',
            hideInMenu: true,
            component: './notify/dlq',
            access: 'canNotifyDlq',
          },
        ],
      },
    ],
  },
  {
    // 智能体：Agent 定义（含触发器）、运行记录（写操作裁决）、技能、MCP 服务、记忆复核；置于智能助手之上
    path: '/agent',
    name: 'agent',
    icon: 'experiment',
    access: 'canAgent',
    routes: [
      {
        // 按权限落到第一个可访问的子页（见 src/pages/agent/index.tsx）
        path: '/agent',
        hideInMenu: true,
        component: './agent',
      },
      {
        path: '/agent/definition',
        name: 'definition',
        component: './agent/definition',
        access: 'canAgentDefinition',
      },
      {
        path: '/agent/run',
        name: 'run',
        component: './agent/run',
        access: 'canAgentRun',
      },
      {
        path: '/agent/skill',
        name: 'skill',
        component: './agent/skill',
        access: 'canAgentSkill',
      },
      {
        path: '/agent/mcp',
        name: 'mcp',
        component: './agent/mcp',
        access: 'canAgentMcp',
      },
      {
        path: '/agent/memory',
        name: 'memory',
        component: './agent/memory',
        access: 'canAgentMemory',
      },
      {
        path: '/agent/insight',
        name: 'insight',
        component: './agent/insight',
        access: 'canAgentInsight',
      },
    ],
  },
  {
    // 智能助手整页：与右下角悬浮弹窗同一 ChatPanel；置于系统管理之上
    path: '/assistant',
    name: 'assistant',
    icon: 'robot',
    component: './assistant',
    access: 'canAssistant',
  },
  {
    // 审计中心：各模块审计页面的唯一入口（操作日志 / 登录日志 / 变更记录 / 资源变更审计 / 容器操作审计 /
    // 日志链路查询审计）。页面组件大多仍在各自模块的目录里，只是路由与菜单归到这里
    path: '/audit',
    name: 'audit',
    icon: 'audit',
    access: 'canAudit',
    routes: [
      {
        // 按权限落到第一个可访问的页面（见 src/pages/audit）
        path: '/audit',
        hideInMenu: true,
        component: './audit',
      },
      {
        // 操作日志：接口写操作审计的查询页（append-only 只读）
        path: '/audit/operation-log',
        name: 'operation-log',
        component: './system/operation-log',
        access: 'canSystemOperationLog',
      },
      {
        // 登录日志：审计查询（append-only 只读）
        path: '/audit/login-log',
        name: 'login-log',
        component: './system/login-log',
        access: 'canSystemLoginLog',
      },
      {
        // 变更记录：各模块配置变更的统一留痕（用户 / 角色 / 授权、插件、值班、代码源身份等；新模块接入后自动出现）
        path: '/audit/event',
        name: 'event',
        component: './audit/event',
        access: 'canAuditEvent',
      },
      {
        // 资源变更审计：实例变更 / 模型变更
        path: '/audit/cmdb',
        name: 'cmdb',
        component: './cmdb/audit',
        access: 'canCmdbAudit',
      },
      {
        // 容器操作审计：变更记录 / 终端会话
        path: '/audit/k8s',
        name: 'k8s',
        component: './k8s/audit',
        access: 'canK8sAudit',
      },
      {
        // 日志链路查询审计：谁查了哪个数据源、查了什么
        path: '/audit/telemetry',
        name: 'telemetry',
        component: './telemetry/audit',
        access: 'canTelemetryAudit',
      },
    ],
  },
  // 审计页面原先的地址：跳到审计中心下的新地址（带上查询参数），旧书签与旧链接照常可用。
  // 平级路由、不设权限——目标页面自己判权限
  { path: '/telemetry/audit', component: './audit' },
  { path: '/system/operation-log', component: './audit' },
  { path: '/system/login-log', component: './audit' },
  { path: '/cmdb/audit', component: './audit' },
  { path: '/k8s/audit', component: './audit' },
  {
    path: '/system',
    name: 'system',
    icon: 'setting',
    routes: [
      {
        path: '/system/user',
        name: 'user',
        component: './system/user',
        access: 'canSystemUser',
      },
      {
        // 部门管理：组织架构树（负责人可多人）；用户所属部门在用户管理中维护
        path: '/system/dept',
        name: 'dept',
        component: './system/dept',
        access: 'canSystemDept',
      },
      {
        path: '/system/role',
        name: 'role',
        component: './system/role',
        access: 'canSystemRole',
      },
      {
        path: '/system/role/:id/permission',
        hideInMenu: true,
        component: './system/role/permission',
        access: 'canSystemRole',
      },
      {
        // 登录方式：三方登录身份源（OIDC / LDAP / 飞书 / 钉钉 / 企业微信）
        path: '/system/identity',
        name: 'identity',
        component: './system/identity',
        access: 'canSystemIdentity',
      },
      {
        // 系统状态：依赖与数据面是否就绪、可选能力、与数据库结构版本（只读）
        path: '/system/status',
        name: 'status',
        component: './system/status',
        access: 'canSystemStatus',
      },
      {
        // 插件管理：登记插件包（按分组由通知管道 / 资源管理数据面加载），查看各实例上的实际状态
        path: '/system/plugin',
        name: 'plugin',
        component: './system/plugin',
        access: 'canSystemPlugin',
      },
      {
        // 系统配置：全局配置（标题/子标题/logo/页脚），置于菜单最下
        path: '/system/config',
        name: 'config',
        component: './system/config',
        access: 'canSystemConfig',
      },
    ],
  },
  {
    // 公共值班日历：免登录只读（令牌即凭据），不走主布局与登录态
    path: '/public/oncall/:token',
    layout: false,
    component: './public/oncall',
  },
  {
    // 故障匿名状态页：凭分享令牌只读公告与状态（免登录、无主布局）
    path: '/public/incident/:token',
    layout: false,
    component: './public/incident',
  },
  {
    path: '/',
    redirect: '/home',
  },
  {
    component: './exception/404',
    layout: false,
    path: './*',
  },
];
