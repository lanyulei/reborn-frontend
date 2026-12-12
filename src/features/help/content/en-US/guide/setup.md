# Initial setup

This page is for the administrator of a fresh installation: follow the order below to prepare what each module needs before it can be used. The first three steps apply to every deployment; choose the rest by the modules you plan to use.

| Step                                                | What to do                                                       | When                                            |
| --------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| [Change the initial password](#admin-password)      | Replace the public initial password                              | Always                                          |
| [Check system status](#status)                      | Confirm services and optional features are ready                 | Always                                          |
| [Create departments and users](#users)              | Create departments and users, bind roles, grant data scope       | Always                                          |
| [Enable a notification channel](#notify)            | Create a channel and add it to each module's notification route  | To receive any notification                     |
| [Add a monitoring data source](#monitor-datasource) | Connect a metrics data source, create rule groups and grant them | To use Monitoring                               |
| [Add a Kubernetes cluster](#k8s-cluster)            | Connect a cluster, grant cluster and namespace data scope        | To use Kubernetes or CI/CD                      |
| [Add resources](#cmdb)                              | Sync or enter resources, grant resource data scope               | To use the CMDB or Job Center                   |
| [Create an on-call schedule](#oncall)               | Create an on-call group and a schedule                           | For alerts and incidents to find who is on duty |
| [Prepare runners](#runners)                         | Register and deploy runners for Job Center and CI/CD             | To use Job Center or CI/CD                      |
| [Enable tickets and workflows](#ticket)             | Set department leaders, enable ticket templates                  | To use tickets and approvals                    |
| [Basic incident configuration](#incident)           | Default schedule, trigger rules                                  | To use Incidents                                |
| [Enable AI features](#ai)                           | Configure the chat model, prepare an account for agents          | To use the assistant or agents                  |
| [System title and footer](#branding)                | Use your own name and logo                                       | As needed                                       |

## Change the administrator initial password {#admin-password}

An installation comes with one super administrator account, `admin`. Its initial password is written in the installation guide and is public, so change it before anything else.

1. Sign in with `admin` and the initial password.
2. Open "Security settings" in [Account Settings](/account/settings?tab=security) and change the password.
3. After the change you are returned to the sign-in page; sign in again with the new password.

When the deployment forces a change of the initial password, you are taken straight to "Security settings" after sign-in and cannot use anything else until the password is changed, see [Change password](system-identity.md#change-password).

## Check system status {#status}

Open [System Status](/system/status). The page is read-only and has three cards from top to bottom:

| Card                      | What to look at                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| "Versions"                | The state in the top right corner should be "Up to date"                                                         |
| "Dependencies and planes" | For the components behind the modules you will use, "State" should be "Available"                                |
| "Optional features"       | Whether the chat model, knowledge vector search and knowledge reranking are enabled; they may stay off if unused |

When a state is not normal, the "Details" column gives the reason; how to handle each is in [Reasons in the details column](system-config.md#status-reasons). It is normal for the Job Center runner and the CI/CD runner to show "Not configured" at this point; deal with them in [Prepare runners](#runners).

## Create departments and users {#users}

1. Create departments in [Departments](/system/dept) and set "Leaders" for each. The built-in approval workflows look for the leader of the initiator's department; when a department has no leader the approval is blocked, see [Create and edit departments](system-user.md#edit-dept).
2. Create users in [Users](/system/user) and choose their departments, see [Create a user](system-user.md#create-user).
3. Bind roles to users, see [Bind roles](system-user.md#bind-role). Roles are managed in [Roles](/system/role).

Four preset roles with permissions arranged by job are provided. You can bind them as they are, or edit or delete them. They are not bound to any user automatically:

| Role                | Permissions included                                                                                                                                                                     |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Read-only viewer    | Pages of resources, monitoring, jobs, delivery, Kubernetes, incidents, on-call and knowledge; view only                                                                                  |
| Operations engineer | Every action in resources, monitoring, jobs, Kubernetes, incidents, on-call, notification configuration and knowledge; CI/CD read-only; no users, roles, system configuration or plugins |
| Developer           | Every action in CI/CD, Kubernetes change order requests, knowledge; Kubernetes, monitoring, resources, incidents and jobs read-only                                                      |
| On-call responder   | Incident response and postmortems, alert handling and noise reduction, the on-call calendar, running job templates, knowledge; the rest read-only                                        |

There is also a default role tagged "Built-in" that is bound to every user automatically. It suits permissions everyone should have, see [Preset and built-in roles](system-role.md#preset).

To connect your company account system (OIDC, LDAP, Feishu, DingTalk, WeCom), configure it in [Sign-in Methods](/system/identity), see [Sign-in methods and account security](system-identity.md).

### Grant data scope {#data-scope}

A role only decides which pages open and which buttons appear. The modules below also need a data scope; without it the page opens but the list is empty or the action is refused. Preset roles carry no data scope.

| Module     | Where to grant it                                                                        | See                                               |
| ---------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------- |
| CMDB       | The "Data scope" tab of [Models](/cmdb/model): visible models and environments per role  | [Data scope](cmdb-model.md#scopes)                |
| Kubernetes | The "Kubernetes scope" tab of the role permission page: levels per cluster and namespace | [Kubernetes data scope](system-role.md#k8s-scope) |
| Monitoring | Right-click a rule group in [Alert Rules](/monitor/rule) and choose "Role access"        | [Rule groups and access](monitor-rule.md#groups)  |
| CI/CD      | The "Data scope" tab of the project detail: levels per role                              | [Data scope](cicd-app.md#scope)                   |
| Knowledge  | The space permissions of each space                                                      | [Space permissions](knowledge-doc.md#acl)         |

Super administrators are not subject to these limits.

## Enable a notification channel and test it {#notify}

Every module sends its notifications through Notifications. For a notification to go out there must be an enabled channel, and a route that matches the event type and has this channel among its "Target channels".

1. Create and enable a channel in [Channels](/notify/channel), see [Create a channel](notify-channel.md#create-channel).
2. In [Routes](/notify/rule/route), add the channel to the "Target channels" of the routes of the modules you use. Routes are built in at installation for Monitoring, On-call, Incidents, Workflow, Tickets, CI/CD, Job Center, Kubernetes and others, but a fresh installation has no channel, so their "Target channels" are empty and nothing is delivered. Open "Edit" on each and add the channel.
3. Create a route whose "Event pattern" is `notify.test` with this channel as its target, for testing.
4. Wait about 10 seconds for the configuration to take effect, go back to [Channels](/notify/channel), click "Test" on the channel's row and confirm the message arrives, see [Test a channel](notify-channel.md#test).

> [!NOTE]
> For an email channel the recipient address comes from the email in the user's profile. Fill in the email when creating users; otherwise no email is produced for notifications sent to individuals.

The events each module produces are listed in [Built-in event types](notify-overview.md#event-types). The complete steps are in the tutorial [Your first alert](tutorial-first-alert.md).

## Add a monitoring data source {#monitor-datasource}

1. Add a Prometheus-compatible data source in [Datasource Management](/monitor/datasource) and use "Test connection". Alert rules and metric queries depend on a data source; Monitoring does not collect metrics itself, see [Add a data source](monitor-rule.md#datasource).
2. Create a top-level rule group in [Alert Rules](/monitor/rule). Only a super administrator can create top-level groups.
3. Right-click the group, choose "Role access", and grant "Read only" or "Manage" to the roles that view or maintain rules. This step is also limited to super administrators, see [Rule groups and access](monitor-rule.md#groups).

## Add a Kubernetes cluster {#k8s-cluster}

1. Click "Add cluster" in [Clusters](/k8s/cluster). Use "Direct" when the platform can reach the cluster's API server, and "Agent tunnel" when it cannot, see [Connect a cluster](k8s-cluster.md#connect).
2. Wait for the cluster's status to become "Online".
3. Grant the data scope of this cluster and its namespaces to the roles that need it, see [Kubernetes data scope](system-role.md#k8s-scope).

## Add resources {#cmdb}

Models for hosts, network devices, cloud resources, components, domains and certificates are built in and can usually be used as they are. When they are not enough, create models in [Models](/cmdb/model), see [Create a model](cmdb-model.md#create-model).

There are three ways to enter resources:

- Add a sync source in [Sync](/cmdb/sync) to sync automatically from a cloud account or a virtualisation platform, see [Create a sync source](cmdb-sync.md#create-source).
- Import a file in [Instances](/cmdb/ci), see [Import](cmdb-ci.md#import).
- Create them one by one in [Instances](/cmdb/ci), see [Create and edit](cmdb-ci.md#create).

Afterwards remember to give roles a resource data scope, see [Grant data scope](#data-scope). Job Center target hosts are picked from here too.

## Create an on-call schedule {#oncall}

1. Create a group in [Groups](/oncall/group), open the group and add members on the "Members" tab.
2. Create a schedule on the "Schedules" tab, see [Create a schedule](oncall-schedule.md#schedule).
3. Confirm in [Calendar](/oncall/calendar) that "On call now" shows someone.

Once a schedule exists, alert rule recipients, escalation policies, incident commanders and workflow assignees can all reference it, see [Where schedules are used](oncall-overview.md#usage). For shift reminders and other on-call notifications to go out, the route whose event pattern is `oncall.*` needs a usable channel.

## Prepare runners {#runners}

Job Center and CI/CD both run their work on runners. The runner program is not installed with the platform and has to be deployed separately on a suitable machine. The two modules register their runners separately and cannot share them.

| Module     | Where to register       | Without an online runner           | See                                                      |
| ---------- | ----------------------- | ---------------------------------- | -------------------------------------------------------- |
| Job Center | [Runners](/job/runner)  | Submitted executions stay "Queued" | [Deploy a runner](job-manage.md#runner-deploy)           |
| CI/CD      | [Runners](/cicd/runner) | Runs stay "Queued"                 | [Install and start a runner](cicd-ops.md#runner-install) |

Job Center also needs an SSH account for the target hosts in [Credentials](/job/credential); the full preparation is in [First use](job-overview.md#getting-started). CI/CD also needs a code source, an image registry and a project, see [From zero to the first deployment](cicd-overview.md#first-deploy).

## Enable tickets and workflows {#ticket}

A set of approval workflows and ticket templates is built in. The workflows are already published and enabled and carry the "Built-in" tag; they can be edited and disabled but not deleted.

1. In [Workflow Settings](/workflow/config), confirm the "Working Calendar" matches your working hours. Deadlines and SLAs counted in working time use it, see [Working calendar](workflow-ops.md#calendar).
2. Confirm each department has "Leaders". A built-in workflow that cannot find an approver blocks the workflow instead of passing it automatically, see [Built-in workflows](workflow-overview.md#builtin).
3. Open [Ticket Templates](/ticket/catalog). Of the built-in templates only 「通用审批申请」 and 「值班调整申请」 are enabled by default; the others are disabled. Choose the "Handler Department" in the template, or limit the roles that can be requested in its role field, and then enable it, see [Edit a template](ticket-admin.md#edit).
4. Grant the "Ticket List" page and the "Submit ticket" permission to the requesters' roles. On a fresh installation the default role already has both, so a newly created user can submit tickets right after sign-in.

To design your own workflow and template, see the tutorial [Launch a ticket service](tutorial-service-request.md). "Create ticket" on alerts and incidents, Kubernetes change approval and CI/CD release approval also use ticket templates; what they require of a template is in [Templates used by other modules](ticket-admin.md#system-use).

## Basic incident configuration {#incident}

1. Under "General" in [Settings](/incident/setting), choose the "Default schedule". When neither the trigger rule nor the business has a schedule, the incident commander is taken from it.
2. Under "Severity policy" on the same page, adjust the response time and postmortem deadline of each severity to your team's agreement, see [Incident settings](incident-config.md#setting).
3. To open incidents from alerts automatically, create a rule in [Trigger Rules](/incident/rule), see [Create a rule](incident-config.md#rule-create).
4. Confirm that the route in [Routes](/notify/rule/route) whose event pattern is `incident.*` has a usable channel.

The complete steps are in the tutorial [From alert to postmortem](tutorial-alert-to-incident.md).

## Enable AI features {#ai}

1. The chat model is set in the deployment configuration; there is no page for it. Afterwards confirm in "Optional features" of [System Status](/system/status) that "Chat model (assistant, AI summaries, agents)" is enabled. The configuration keys are in the [Configuration reference](../ops/configuration.md) under Operations.
2. Grant the "Assistant" page permission to the roles that should use it. What the assistant can look up and do depends on the user's own permissions.
3. For autonomous agents, first prepare a non-administrator machine account in [Users](/system/user) with only the minimal roles the task needs, see [Machine account rules](ai-agent.md#account). The preset agents are disabled by default and do not run until enabled.

Knowledge vector search and reranking are also set in the deployment configuration; without them search uses full text only, see [Search and index](knowledge-overview.md#index).

## System title and footer {#branding}

The system title, logo and footer text are changed in [System Config](/system/config), see [System configuration](system-config.md#config).

## Next steps {#next}

- Where each module is and how they work together: [Product overview](overview.md)
- Follow along step by step: [Your first alert](tutorial-first-alert.md), [From alert to postmortem](tutorial-alert-to-incident.md), [Launch a ticket service](tutorial-service-request.md), [Deliver an app to a cluster](tutorial-deliver-app.md)
- Still cannot see or send something after setup: [FAQ](faq.md)
