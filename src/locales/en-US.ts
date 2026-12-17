import agent from './en-US/agent';
import auditEvent from './en-US/auditEvent';
import cicd from './en-US/cicd';
import cicdInsight from './en-US/cicdInsight';
import cicdPolicy from './en-US/cicdPolicy';
import cicdRollout from './en-US/cicdRollout';
import cicdTrain from './en-US/cicdTrain';
import cmdb from './en-US/cmdb';
import common from './en-US/common';
import component from './en-US/component';
import cost from './en-US/cost';
import enumMessages from './en-US/enum';
import errors from './en-US/errors';
import help from './en-US/help';
import home from './en-US/home';
import incident from './en-US/incident';
import job from './en-US/job';
import k8s from './en-US/k8s';
import k8sApps from './en-US/k8sApps';
import k8sChange from './en-US/k8sChange';
import k8sDetail from './en-US/k8sDetail';
import k8sForms from './en-US/k8sForms';
import k8sGov from './en-US/k8sGov';
import knowledge from './en-US/knowledge';
import menu from './en-US/menu';
import monitor from './en-US/monitor';
import network from './en-US/network';
import notify from './en-US/notify';
import oncall from './en-US/oncall';
import operationLog from './en-US/operationLog';
import operations from './en-US/operations';
import pages from './en-US/pages';
import plugin from './en-US/plugin';
import provision from './en-US/provision';
import search from './en-US/search';
import status from './en-US/status';
import system from './en-US/system';
import telemetry from './en-US/telemetry';
import ticket from './en-US/ticket';
import workflow from './en-US/workflow';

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
