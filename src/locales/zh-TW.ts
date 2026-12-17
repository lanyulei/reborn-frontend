import agent from './zh-TW/agent';
import auditEvent from './zh-TW/auditEvent';
import cicd from './zh-TW/cicd';
import cicdInsight from './zh-TW/cicdInsight';
import cicdPolicy from './zh-TW/cicdPolicy';
import cicdRollout from './zh-TW/cicdRollout';
import cicdTrain from './zh-TW/cicdTrain';
import cmdb from './zh-TW/cmdb';
import common from './zh-TW/common';
import component from './zh-TW/component';
import cost from './zh-TW/cost';
import enumMessages from './zh-TW/enum';
import errors from './zh-TW/errors';
import help from './zh-TW/help';
import home from './zh-TW/home';
import incident from './zh-TW/incident';
import job from './zh-TW/job';
import k8s from './zh-TW/k8s';
import k8sApps from './zh-TW/k8sApps';
import k8sChange from './zh-TW/k8sChange';
import k8sDetail from './zh-TW/k8sDetail';
import k8sForms from './zh-TW/k8sForms';
import k8sGov from './zh-TW/k8sGov';
import knowledge from './zh-TW/knowledge';
import menu from './zh-TW/menu';
import monitor from './zh-TW/monitor';
import network from './zh-TW/network';
import notify from './zh-TW/notify';
import oncall from './zh-TW/oncall';
import operationLog from './zh-TW/operationLog';
import operations from './zh-TW/operations';
import pages from './zh-TW/pages';
import plugin from './zh-TW/plugin';
import provision from './zh-TW/provision';
import search from './zh-TW/search';
import status from './zh-TW/status';
import system from './zh-TW/system';
import telemetry from './zh-TW/telemetry';
import ticket from './zh-TW/ticket';
import workflow from './zh-TW/workflow';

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
