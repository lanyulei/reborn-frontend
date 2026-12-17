import agent from './ja-JP/agent';
import auditEvent from './ja-JP/auditEvent';
import cicd from './ja-JP/cicd';
import cicdInsight from './ja-JP/cicdInsight';
import cicdPolicy from './ja-JP/cicdPolicy';
import cicdRollout from './ja-JP/cicdRollout';
import cicdTrain from './ja-JP/cicdTrain';
import cmdb from './ja-JP/cmdb';
import common from './ja-JP/common';
import component from './ja-JP/component';
import cost from './ja-JP/cost';
import enumMessages from './ja-JP/enum';
import errors from './ja-JP/errors';
import help from './ja-JP/help';
import home from './ja-JP/home';
import incident from './ja-JP/incident';
import job from './ja-JP/job';
import k8s from './ja-JP/k8s';
import k8sApps from './ja-JP/k8sApps';
import k8sChange from './ja-JP/k8sChange';
import k8sDetail from './ja-JP/k8sDetail';
import k8sForms from './ja-JP/k8sForms';
import k8sGov from './ja-JP/k8sGov';
import knowledge from './ja-JP/knowledge';
import menu from './ja-JP/menu';
import monitor from './ja-JP/monitor';
import network from './ja-JP/network';
import notify from './ja-JP/notify';
import oncall from './ja-JP/oncall';
import operationLog from './ja-JP/operationLog';
import operations from './ja-JP/operations';
import pages from './ja-JP/pages';
import plugin from './ja-JP/plugin';
import provision from './ja-JP/provision';
import search from './ja-JP/search';
import status from './ja-JP/status';
import system from './ja-JP/system';
import telemetry from './ja-JP/telemetry';
import ticket from './ja-JP/ticket';
import workflow from './ja-JP/workflow';

export default {
  ...pages,
  ...menu,
  ...network,
  ...search,
  ...component,
  ...common,
  ...enumMessages,
  ...errors,
  ...help,
  ...home,
  ...system,
  ...operationLog,
  ...auditEvent,
  ...operations,
  ...status,
  ...plugin,
  ...provision,
  ...agent,
  ...notify,
  ...cmdb,
  ...cicd,
  ...cicdPolicy,
  ...cicdTrain,
  ...cicdRollout,
  ...cicdInsight,
  ...oncall,
  ...monitor,
  ...telemetry,
  ...cost,
  ...job,
  ...k8s,
  ...k8sApps,
  ...k8sChange,
  ...k8sGov,
  ...k8sDetail,
  ...k8sForms,
  ...knowledge,
  ...incident,
  ...ticket,
  ...workflow,
};
