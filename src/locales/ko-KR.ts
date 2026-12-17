import agent from './ko-KR/agent';
import auditEvent from './ko-KR/auditEvent';
import cicd from './ko-KR/cicd';
import cicdInsight from './ko-KR/cicdInsight';
import cicdPolicy from './ko-KR/cicdPolicy';
import cicdRollout from './ko-KR/cicdRollout';
import cicdTrain from './ko-KR/cicdTrain';
import cmdb from './ko-KR/cmdb';
import common from './ko-KR/common';
import component from './ko-KR/component';
import cost from './ko-KR/cost';
import enumMessages from './ko-KR/enum';
import errors from './ko-KR/errors';
import help from './ko-KR/help';
import home from './ko-KR/home';
import incident from './ko-KR/incident';
import job from './ko-KR/job';
import k8s from './ko-KR/k8s';
import k8sApps from './ko-KR/k8sApps';
import k8sChange from './ko-KR/k8sChange';
import k8sDetail from './ko-KR/k8sDetail';
import k8sForms from './ko-KR/k8sForms';
import k8sGov from './ko-KR/k8sGov';
import knowledge from './ko-KR/knowledge';
import menu from './ko-KR/menu';
import monitor from './ko-KR/monitor';
import network from './ko-KR/network';
import notify from './ko-KR/notify';
import oncall from './ko-KR/oncall';
import operationLog from './ko-KR/operationLog';
import operations from './ko-KR/operations';
import pages from './ko-KR/pages';
import plugin from './ko-KR/plugin';
import provision from './ko-KR/provision';
import search from './ko-KR/search';
import status from './ko-KR/status';
import system from './ko-KR/system';
import telemetry from './ko-KR/telemetry';
import ticket from './ko-KR/ticket';
import workflow from './ko-KR/workflow';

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
