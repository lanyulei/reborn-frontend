import agent from './zh-CN/agent';
import auditEvent from './zh-CN/auditEvent';
import cicd from './zh-CN/cicd';
import cicdInsight from './zh-CN/cicdInsight';
import cicdPolicy from './zh-CN/cicdPolicy';
import cicdRollout from './zh-CN/cicdRollout';
import cicdTrain from './zh-CN/cicdTrain';
import cmdb from './zh-CN/cmdb';
import common from './zh-CN/common';
import component from './zh-CN/component';
import cost from './zh-CN/cost';
import enumMessages from './zh-CN/enum';
import errors from './zh-CN/errors';
import help from './zh-CN/help';
import home from './zh-CN/home';
import incident from './zh-CN/incident';
import job from './zh-CN/job';
import k8s from './zh-CN/k8s';
import k8sApps from './zh-CN/k8sApps';
import k8sChange from './zh-CN/k8sChange';
import k8sDetail from './zh-CN/k8sDetail';
import k8sForms from './zh-CN/k8sForms';
import k8sGov from './zh-CN/k8sGov';
import knowledge from './zh-CN/knowledge';
import menu from './zh-CN/menu';
import monitor from './zh-CN/monitor';
import network from './zh-CN/network';
import notify from './zh-CN/notify';
import oncall from './zh-CN/oncall';
import operationLog from './zh-CN/operationLog';
import operations from './zh-CN/operations';
import pages from './zh-CN/pages';
import plugin from './zh-CN/plugin';
import provision from './zh-CN/provision';
import search from './zh-CN/search';
import status from './zh-CN/status';
import system from './zh-CN/system';
import telemetry from './zh-CN/telemetry';
import ticket from './zh-CN/ticket';
import workflow from './zh-CN/workflow';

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
