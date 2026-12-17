/**
 * @see https://umijs.org/docs/max/access#access
 * 菜单/路由级权限：菜单码由 /api/v1/me 的 menus 下发（启用角色并集），
 * isAdmin 用户直接放行全部菜单；权限码目录见 services/system/permissions.ts。
 * */
import type { MenuPermissionCode } from '@/services/system/permissions';
import type { SystemUser } from '@/services/system/typings';

export default function access(
  initialState:
    | {
        currentUser?: SystemUser;
        menus?: string[];
        elements?: string[];
      }
    | undefined,
) {
  const { currentUser, menus, elements } = initialState ?? {};
  const isAdmin = currentUser?.isAdmin === true;
  const has = (code: MenuPermissionCode) =>
    isAdmin || (menus ?? []).includes(code);
  // cmdb 运营统计：实例或审计任一权限即可见（复用现有权限码，不新增）
  const canCmdbStats = has('cmdb.ci') || has('audit.cmdb');
  // 通知模块 Tab 容器页：任一子页可见即可进入容器（Tab 级再按子页权限过滤）
  const canNotifyRule =
    has('notify.route') || has('notify.silence') || has('notify.template');
  const canNotifyTrace =
    has('notify.event') ||
    has('notify.dispatch') ||
    has('notify.delivery_log') ||
    has('notify.dlq');
  return {
    canAdmin: isAdmin,
    canAssistant: has('assistant'),
    canAgentSkill: has('agent.skill'),
    canAgentMcp: has('agent.mcp'),
    canAgentDefinition: has('agent.agent'),
    canAgentRun: has('agent.run'),
    canAgentMemory: has('agent.memory'),
    canAgentInsight: has('agent.insight'),
    canAgent:
      has('agent.skill') ||
      has('agent.mcp') ||
      has('agent.agent') ||
      has('agent.run') ||
      has('agent.memory') ||
      has('agent.insight'),
    canKnowledge: has('knowledge') || has('knowledge.admin'),
    canKnowledgeAdmin: has('knowledge.admin'),
    // 导入任务的列表 / 新建 / 重试都要「编写文档」
    canKnowledgeWrite: isAdmin || (elements ?? []).includes('knowledge.write'),
    canIncidentList: has('incident.list'),
    canIncidentReview: has('incident.review'),
    canIncidentStats: has('incident.stats'),
    canIncidentRule: has('incident.rule'),
    canIncidentPlaybook: has('incident.playbook'),
    canIncidentBusiness: has('incident.business'),
    canIncidentSource: has('incident.source'),
    canIncidentSetting: has('incident.setting'),
    // 故障配置分组入口：组内任一页面可见即可进入（页签再按各页权限过滤）
    canIncidentConfig:
      has('incident.rule') ||
      has('incident.playbook') ||
      has('incident.business') ||
      has('incident.source') ||
      has('incident.setting'),
    canIncident:
      has('incident.list') ||
      has('incident.review') ||
      has('incident.stats') ||
      has('incident.rule') ||
      has('incident.playbook') ||
      has('incident.business') ||
      has('incident.source') ||
      has('incident.setting'),
    canCmdbModel: has('cmdb.model'),
    canCmdbCI: has('cmdb.ci'),
    canCmdbSync: has('cmdb.sync'),
    canCmdbAudit: has('audit.cmdb'),
    canCmdbStats,
    canCmdb:
      has('cmdb.model') ||
      has('cmdb.ci') ||
      has('cmdb.sync') ||
      has('audit.cmdb'),
    canWorkflowDefinition: has('workflow.definition'),
    canWorkflowInstance: has('workflow.instance'),
    canWorkflowConfig: has('workflow.config'),
    canWorkflow:
      has('workflow.definition') ||
      has('workflow.instance') ||
      has('workflow.config'),
    canTicketMine: has('ticket.mine'),
    // 提交工单页与工单列表里的「提交工单」按钮同一权限（元素码，不新增菜单码）
    canTicketCreate: isAdmin || (elements ?? []).includes('ticket.mine.create'),
    canTicketAll: has('ticket.all'),
    canTicketCatalog: has('ticket.catalog'),
    canTicketStats: has('ticket.stats'),
    // 工单详情页：后端 GetTicket 只随「工单列表」或「全部工单」授权，只有统计 / 模板权限的人打不开
    canTicketDetail: has('ticket.mine') || has('ticket.all'),
    canTicket:
      has('ticket.mine') ||
      has('ticket.all') ||
      has('ticket.stats') ||
      has('ticket.catalog'),
    canSystemUser: has('system.user'),
    canSystemDept: has('system.dept'),
    canSystemRole: has('system.role'),
    canSystemIdentity: has('system.identity'),
    canSystemLoginLog: has('audit.login_log'),
    canSystemOperationLog: has('audit.operation_log'),
    canSystemStatus: has('system.status'),
    // 审计中心菜单分组：组内任一页面可见即显示
    canAudit:
      has('audit.operation_log') ||
      has('audit.login_log') ||
      has('audit.event') ||
      has('audit.cmdb') ||
      has('audit.k8s') ||
      has('audit.telemetry'),
    // 变更记录：各模块配置变更的统一留痕
    canAuditEvent: has('audit.event'),
    canSystemPlugin: has('system.plugin'),
    canSystemConfig: has('system.config'),
    canNotifyChannel: has('notify.channel'),
    canNotifyTemplate: has('notify.template'),
    canNotifyRoute: has('notify.route'),
    canNotifySilence: has('notify.silence'),
    canNotifySubscription: has('notify.subscription'),
    canNotifyProducer: has('notify.producer'),
    canNotifyEvent: has('notify.event'),
    canNotifyDispatch: has('notify.dispatch'),
    canNotifyDeliveryLog: has('notify.delivery_log'),
    canNotifyDlq: has('notify.dlq'),
    canNotifyRule,
    canNotifyTrace,
    canOncallCalendar: has('oncall.calendar'),
    canOncallGroup: has('oncall.group'),
    canOncall: has('oncall.calendar') || has('oncall.group'),
    canMonitorAlert: has('monitor.alert'),
    canMonitorRule: has('monitor.rule'),
    canMonitorMute: has('monitor.mute'),
    canMonitorSubscription: has('monitor.subscription'),
    canMonitorEscalation: has('monitor.escalation'),
    canMonitorRecord: has('monitor.record'),
    canMonitorDatasource: has('monitor.datasource'),
    canMonitorExplore: has('monitor.explore'),
    canMonitorStats: has('monitor.stats'),
    canMonitorEngine: has('monitor.engine'),
    // 菜单分组入口：分组内任一页面可见即可进入（页签再按各页权限过滤）
    canMonitorNotice: has('monitor.subscription') || has('monitor.escalation'),
    canMonitorMetric: has('monitor.explore') || has('monitor.record'),
    canMonitorInsight: has('monitor.stats') || has('monitor.engine'),
    canMonitor:
      has('monitor.alert') ||
      has('monitor.rule') ||
      has('monitor.mute') ||
      has('monitor.subscription') ||
      has('monitor.escalation') ||
      has('monitor.record') ||
      has('monitor.datasource') ||
      has('monitor.explore') ||
      has('monitor.stats') ||
      has('monitor.engine'),
    canTelemetryLog: has('telemetry.log'),
    canTelemetryTrace: has('telemetry.trace'),
    canTelemetryDatasource: has('telemetry.datasource'),
    canTelemetryCollect: has('telemetry.collect'),
    canTelemetryScope: has('telemetry.scope'),
    // 查询审计的页面与菜单在审计中心（/audit/telemetry）
    canTelemetryAudit: has('audit.telemetry'),
    canTelemetrySetting: has('telemetry.setting'),
    canTelemetry:
      has('telemetry.log') ||
      has('telemetry.trace') ||
      has('telemetry.datasource') ||
      has('telemetry.collect') ||
      has('telemetry.scope') ||
      has('telemetry.setting'),
    canCostOverview: has('cost.overview'),
    canCostResource: has('cost.resource'),
    canCostAnomaly: has('cost.anomaly'),
    canCostAdvisor: has('cost.advisor'),
    canCostBudget: has('cost.budget'),
    canCostDigest: has('cost.digest'),
    canCostAllocation: has('cost.allocation'),
    canCostAccount: has('cost.account'),
    canCost:
      has('cost.overview') ||
      has('cost.resource') ||
      has('cost.anomaly') ||
      has('cost.advisor') ||
      has('cost.budget') ||
      has('cost.digest') ||
      has('cost.allocation') ||
      has('cost.account'),
    canProvisionStack: has('provision.stack'),
    // 申请资源是「资源栈」页上的「新建」按钮权限：控制按钮与 /provision/apply 页面本身（不进菜单）
    canProvisionApply:
      isAdmin || (elements ?? []).includes('provision.stack.create'),
    canProvisionPlan: has('provision.plan'),
    canProvisionPermit: has('provision.permit'),
    canProvisionTemplate: has('provision.template'),
    canProvisionAccount: has('provision.account'),
    canProvisionRunner: has('provision.runner'),
    canProvision:
      has('provision.stack') ||
      has('provision.plan') ||
      has('provision.permit') ||
      has('provision.template') ||
      has('provision.account') ||
      has('provision.runner'),
    canJobTemplate: has('job.template'),
    canJobExecution: has('job.execution'),
    canJobProject: has('job.project'),
    canJobCredential: has('job.credential'),
    canJobRunner: has('job.runner'),
    canJobAdhoc: has('job.adhoc'),
    canJobScript: has('job.script'),
    canJobSchedule: has('job.schedule'),
    canJobTrigger: has('job.trigger'),
    canJobPolicy: has('job.policy'),
    canJobStats: has('job.stats'),
    canJobLibrary: has('job.template') || has('job.script'),
    canJobAutomation: has('job.schedule') || has('job.trigger'),
    canJobResource:
      has('job.project') || has('job.credential') || has('job.runner'),
    canJob:
      has('job.template') ||
      has('job.execution') ||
      has('job.project') ||
      has('job.credential') ||
      has('job.runner') ||
      has('job.adhoc') ||
      has('job.script') ||
      has('job.schedule') ||
      has('job.trigger') ||
      has('job.policy') ||
      has('job.stats'),
    canCicdWorkbench: has('cicd.workbench'),
    canCicdApp: has('cicd.app'),
    canCicdPipeline: has('cicd.pipeline'),
    canCicdRun: has('cicd.run'),
    canCicdRelease: has('cicd.release'),
    canCicdStats: has('cicd.stats'),
    canCicdProject: has('cicd.project'),
    canCicdIntegration: has('cicd.integration'),
    canCicdRunner: has('cicd.runner'),
    canCicdOverview: has('cicd.overview'),
    canCicdPolicy: has('cicd.policy'),
    canCicdTemplate: has('cicd.template'),
    // P2:policy access
    // P2:train access
    // P2:insight access
    // 交付管理分组入口：组内任一页面可见即可进入（页签再按各页权限过滤）
    canCicdAdmin:
      has('cicd.project') ||
      has('cicd.runner') ||
      has('cicd.policy') ||
      has('cicd.template') ||
      has('cicd.overview'),
    canCicd:
      has('cicd.workbench') ||
      has('cicd.app') ||
      has('cicd.pipeline') ||
      has('cicd.run') ||
      has('cicd.release') ||
      has('cicd.stats') ||
      has('cicd.project') ||
      has('cicd.integration') ||
      has('cicd.runner') ||
      has('cicd.policy') ||
      has('cicd.template') ||
      has('cicd.overview'),
    canK8sCluster: has('k8s.cluster'),
    canK8sWorkload: has('k8s.workload'),
    canK8sConfig: has('k8s.config'),
    canK8sResource: has('k8s.resource'),
    canK8sApp: has('k8s.app'),
    canK8sAudit: has('audit.k8s'),
    canK8sChange: has('k8s.change'),
    canK8sEvent: has('k8s.event'),
    canK8sInspection: has('k8s.inspection'),
    canK8sKubeconfig: has('k8s.kubeconfig'),
    // 菜单分组的可见性：组内任一页面可见即显示
    canK8sWorkloads:
      has('k8s.workload') || has('k8s.config') || has('k8s.resource'),
    canK8sConfigGroup: has('k8s.config') || has('k8s.resource'),
    canK8sOps: has('k8s.event') || has('k8s.inspection'),
    canK8sSecurity: has('k8s.change') || has('k8s.kubeconfig'),
    canK8s:
      has('k8s.cluster') ||
      has('k8s.workload') ||
      has('k8s.config') ||
      has('k8s.resource') ||
      has('k8s.app') ||
      has('k8s.event') ||
      has('k8s.inspection') ||
      has('k8s.kubeconfig') ||
      has('k8s.change'),
  };
}
