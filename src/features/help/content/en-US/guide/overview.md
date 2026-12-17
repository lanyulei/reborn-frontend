# Product overview

This page is for first-time users: how the interface is organised, what each module does and where it is, and how data moves between modules. Details are in each module's own overview.

## Interface layout {#layout}

| Where                | What                                                                                                                                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Left of the top bar  | [Home](/home) and five groups: "Infrastructure", "Operations", "Services", "AI", "Platform"                                                                                                                    |
| Sidebar              | The modules and pages of the current group                                                                                                                                                                     |
| Right of the top bar | Global search (magnifier icon, Ctrl/⌘ K; find pages by name or pinyin), assistant (robot icon), help (question mark icon), language switch (globe icon) and the avatar menu, see [Other entry points](#others) |

- Selecting a group opens the first module in it that you can see: the module's entry page when it has one, otherwise its first page.
- Menus follow your permissions. A module with no page you may open is hidden, and a group with no visible module is hidden.
- Groups only arrange the menu; they are not a unit of permission. Permissions are granted per page and per button, see [Permissions and data scope](#permissions).

## Home {#home}

[Home](/home) is the landing page after sign-in and shows only data about you. Each block is tied to one page's permission and is hidden without it.

| Block                        | Content                                                                                                                                                                                                            | Page permission required    |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| Figures at the top           | "Awaiting me", "My open tickets"                                                                                                                                                                                   | "Ticket List"               |
| Figures at the top           | "My incidents", counting only incidents in progress                                                                                                                                                                | "Incident List"             |
| Figures at the top           | "Resources I can see", counted within your resource data scope                                                                                                                                                     | "Instances"                 |
| "Shortcuts"                  | Submit Ticket, Ticket List, Resource search, Alerts, Incident List, Calendar, Quick Run, Workbench, Search (knowledge), Assistant, each shown only with its permission; Help and Account Settings are always shown | The permission of each page |
| "Awaiting my action"         | Ticket tasks waiting for you, the latest 5                                                                                                                                                                         | "Ticket List"               |
| "Tickets I submitted"        | Tickets you submitted and their status, the latest 5                                                                                                                                                               | "Ticket List"               |
| "My on-call shifts"          | Which of the seven days of this week you have a shift, and your next 5 shifts within 30 days; a shift in progress is marked "On duty"                                                                              | "Calendar"                  |
| "Incidents I am involved in" | In-progress incidents you take part in, up to 5                                                                                                                                                                    | "Incident List"             |

Click a figure, a row, or "View all" in the corner of a card to open the matching page. When one block cannot load its data, only that block is empty; the others are unaffected.

## Infrastructure {#delivery}

| Module             | What it does                                                                                                                                                                       | Pages in the sidebar                                                                                                                                                          | Documentation                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [CMDB](/cmdb)      | Records hosts, network devices, cloud resources and other resources and their relations; can sync from cloud accounts and virtualisation platforms                                 | Search, Instances, Models, Model Relations, Sync, Statistics                                                                                                                  | [CMDB overview](cmdb-overview.md)      |
| [Kubernetes](/k8s) | Connects multiple Kubernetes clusters, shows and operates their resources, installs apps with Helm, manages change approval and access credentials                                 | Clusters, Nodes, Namespaces, Workloads, Network, Configuration, Storage, Access control, Custom resources, Resource Browser, Apps, Events & Inspection, Changes & Credentials | [Kubernetes overview](k8s-overview.md) |
| [CI/CD](/cicd)     | Links commit, build, version and release to each environment into one chain; pipelines run on runners you register                                                                 | Workbench, Applications, Pipelines, Runs, Releases, Statistics, Integrations, Administration                                                                                  | [CI/CD overview](cicd-overview.md)     |
| [Job Center](/job) | Runs commands and scripts, distributes files, or runs Playbooks from job templates on a batch of hosts; supports schedules and triggers                                            | Quick Run, Jobs, Schedules & Triggers, Resources, Security Policy, Executions, Statistics                                                                                     | [Job Center overview](job-overview.md) |
| [Cost](/cost)      | Pulls cloud bills into the platform, shows cost by service, region, project and department, allocates resource cost to departments, and notifies when a monthly budget is exceeded | Overview, Resource Cost, Budgets, Allocation Rules, Billing Accounts                                                                                                          | [Cost management](cost-overview.md)    |

## Operations {#observe}

| Module                 | What it does                                                                                                                                           | Pages in the sidebar                                                                                  | Documentation                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [Monitoring](/monitor) | Queries the metrics data sources you already have on a schedule, raises alert events and notifies people. It does not collect metrics                  | Alerts, Alert Rules, Noise Reduction, Notification Policies, Metrics, Insights, Datasource Management | [Monitoring overview](monitor-overview.md) |
| [Incidents](/incident) | Keeps related alerts, the people involved, response actions and the postmortem in one incident, and moves it through its states to resolved and closed | Incident List, Postmortem Board, Incident Stats, Incident Settings                                    | [Incidents overview](incident-overview.md) |
| [On-call](/oncall)     | Puts people into on-call groups and rotates primary and backup duty every day, so other modules can ask who to reach right now                         | Calendar, Groups                                                                                      | [On-call overview](oncall-overview.md)     |

## Services {#service}

| Module                  | What it does                                                                                                                                | Pages in the sidebar                                                     | Documentation                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------- |
| [Tickets](/ticket)      | Handles service requests: the requester fills in a template, and the ticket moves between handlers along the workflow bound to the template | Submit Ticket, Ticket List, All Tickets, Ticket Stats, Ticket Templates  | [Tickets overview](ticket-overview.md)      |
| [Workflow](/workflow)   | Designs and manages approval workflows. It is the administration side; personal tasks are handled in [Ticket List](/ticket/mine)            | Workflow Design, Workflow Monitor, Workflow Settings                     | [Workflow overview](workflow-overview.md)   |
| [Knowledge](/knowledge) | Keeps runbooks, standards, troubleshooting notes and postmortems in Markdown, organised and authorised by space, and searchable             | Knowledge Home, Search, Spaces, Import, Knowledge Admin, Knowledge Stats | [Knowledge overview](knowledge-overview.md) |

## AI {#ai}

| Module                  | What it does                                                                                                                                                    | Pages in the sidebar                                                        | Documentation                          |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| [Agents](/agent)        | Agents defined by an administrator run on their own on a schedule or on alerts, incidents and tickets; by default write operations wait for a person's decision | Agent definitions, Runs, Skills, MCP servers, Memory review, Agent insights | [AI overview](ai-overview.md)          |
| [Assistant](/assistant) | Looks up data, performs operations and answers as you, and asks you to confirm before changing data. The robot icon in the top bar opens the same assistant     | A single page                                                               | [Using the assistant](ai-assistant.md) |

AI features work only after a model service is configured at deployment, see [Prerequisites](ai-overview.md#prerequisites).

## Platform {#platform}

| Module                           | What it does                                                                                                                            | Pages in the sidebar                                                                                   | Documentation                                                      |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| [Notifications](/notify/channel) | The single outlet for messages: modules only produce events, and this module decides whether to send, through which channel and to whom | Channels, Rules, Subscriptions, Sources, Delivery Trace                                                | [Notifications overview](notify-overview.md)                       |
| [Audit](/audit)                  | Collects the audit records of every module; read-only                                                                                   | Operation Log, Login Logs, Change Records, Resource Changes, Container Operations, Log & Trace Queries | [Audit](system-config.md#audit)                                    |
| [System](/system/user)           | Users, departments, roles and permissions, sign-in methods, system status, plugins and system configuration                             | Users, Departments, Roles, Sign-in Methods, System Status, Plugins, System Config                      | The four pages starting at [Users and departments](system-user.md) |

Notifications and System have no entry page of their own; the links above open "Channels" and "Users". Without permission for those two pages, use the sidebar to open a page you may access.

## How modules work together {#data-flow}

Each module owns one part, and data moves between them. The most common paths are below; the right-hand column of each row says where to configure or look.

### From alert to postmortem {#flow-alert}

| Step | What happens                                                                                                                                                                            | See                                                        |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1    | Monitoring queries the data source by rule; once the anomaly lasts for the "Pending duration", an alert event is raised                                                                 | [What an alert goes through](monitor-overview.md#pipeline) |
| 2    | The alert notifies the rule's recipients. When a recipient is an on-call schedule, whoever is on duty at send time is used; unclaimed alerts keep notifying along the escalation policy | [Who is notified](monitor-notify.md#who)                   |
| 3    | The notification is handed to Notifications: routes decide which channels, templates decide the content                                                                                 | [How a notification is sent](notify-overview.md#flow)      |
| 4    | The alert becomes an incident: automatically when it matches an incident trigger rule and reaches the threshold, or by "Promote to incident" or "Link to incident" in the alert detail  | [Incident source](incident-overview.md#source)             |
| 5    | The incident commander is taken from an on-call schedule: the trigger rule's "Commander schedule", then the business's schedule, then the "Default schedule" in the incident settings   | [Where schedules are used](oncall-overview.md#usage)       |
| 6    | During response, the incident detail shows linked alerts, affected resources and "Recent changes", and playbooks run jobs or workflows                                                  | [Handling incidents](incident-handle.md#detail)            |
| 7    | After recovery a postmortem is written; an action item can be tracked with "Create ticket" and completes when that ticket ends                                                          | [Postmortem](incident-handle.md#postmortem)                |

"Recent changes" in the incident detail collects records from Job Center, workflows, Kubernetes, CI/CD and resource changes within the time window, to judge whether a change caused the incident.

Alert rules can also configure event actions: "Auto ticket", "Start workflow" and "AI summary", see [Event actions](monitor-rule.md#advanced-actions). A Job Center trigger can run a job when an alert fires, see [Alert](job-manage.md#trigger-alert).

### All approvals go through workflows {#flow-approval}

Workflows published in the Workflow module are the approval engine of the whole system. Other modules use them through tickets or directly:

| Scenario                                             | How it goes                                                                                                   | See                                                           |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Tickets                                              | Each ticket template is bound to one workflow, and a submitted ticket follows it                              | [Prepare the workflow](ticket-admin.md#workflow)              |
| Kubernetes change approval and self-service requests | A ticket is submitted and approved by the template's workflow; the result is written back to the change order | [Change approval](k8s-governance.md#approval)                 |
| CI/CD release approval                               | An environment that requires approval creates an approval ticket on release                                   | [Environments](cicd-app.md#env)                               |
| Job Center executions that require approval          | Started with the "Approval workflow" chosen in the "Global policy" of the security policy                     | [Executions that need approval](job-run.md#approval)          |
| "Create ticket" on alerts and incidents              | A ticket is submitted on your behalf with the chosen ticket template                                          | [Templates used by other modules](ticket-admin.md#system-use) |

A workflow's assignee rules can take whoever is currently on duty in an on-call schedule, see [Where workflows are used](workflow-overview.md#usage).

### From code to cluster {#flow-delivery}

1. A CI/CD pipeline builds the code on a runner and produces a version.
2. On release, the version is applied to the cluster through the Kubernetes module, following the environment's deploy target (cluster and namespace). The person releasing needs the Kubernetes data scope for the target cluster and namespace.
3. When the cluster has change approval turned on, the change first becomes a change order and runs only after approval.
4. The running workload is viewed and operated in the Kubernetes module.

The full steps are in the tutorial [Deliver an app to a cluster](tutorial-deliver-app.md).

### Resources are the shared base {#flow-cmdb}

Resources recorded in the CMDB are referenced by several modules. Which resources you can pick depends on your resource data scope:

| Module     | How it uses resources                                                                     | See                                                  |
| ---------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Job Center | Target hosts are picked from a resource type; hosts outside your scope are not executed   | [Choose target hosts](job-run.md#target)             |
| Monitoring | A rule can link alerts to resources and add resource information to the event             | [Link resources (CMDB)](monitor-rule.md#advanced-ci) |
| Incidents  | The impact of an incident lists the affected resources                                    | [Handling incidents](incident-handle.md#detail)      |
| Tickets    | A template can require linked resources on submission, and forms can hold resource fields | [Linked resources](ticket-admin.md#ci-link)          |
| Kubernetes | The node detail shows the matching host resource                                          | [Nodes](k8s-cluster.md#node)                         |

In the other direction, the resource detail shows alert and incident tabs when you have the permissions, see [Alerts and incidents](cmdb-ci.md#alerts-incidents).

### Notifications, knowledge and audit {#flow-common}

- Notifications: Monitoring, On-call, Incidents, Workflow, Tickets, CI/CD, Job Center, Kubernetes, Agents and Knowledge all deliver through Notifications. Without a matching route, or when the route has no usable channel, nothing is sent, see [Built-in event types](notify-overview.md#event-types).
- Knowledge: documents can be linked to resources, alert rules, incident playbooks, tickets and other objects. "Related knowledge" in the alert detail and the incident detail lists the related documents, see [Linked objects](knowledge-overview.md#link).
- AI: the assistant and agents can only do what the account they use is already allowed to do. Agents can be triggered by a schedule, alerts, incidents and tickets, see [Configure triggers](ai-agent.md#trigger).
- Audit: operations that change data are recorded in the [Operation Log](/audit/operation-log); the before and after of configuration changes across modules are in [Change Records](/audit/event); resource change details and Kubernetes operations have their own audit pages, see [Audit](system-config.md#audit).

## Permissions and data scope {#permissions}

What you can do is decided by two layers, both configured on roles:

- Page and button permissions: which menus you see and which action buttons a page has. Granting a page without any of its actions makes it read-only. See [Grant permissions to a role](system-role.md#grant).
- Data scope: which part of the data you can see and operate within a page. The unit differs by module:

| Module        | Unit of data scope                | See                                                   |
| ------------- | --------------------------------- | ----------------------------------------------------- |
| CMDB          | Models and environments           | [Data scope](cmdb-model.md#scopes)                    |
| Kubernetes    | Levels on clusters and namespaces | [Data scope](k8s-overview.md#data-scope)              |
| Monitoring    | Rule groups                       | [Rule groups and access](monitor-rule.md#groups)      |
| CI/CD         | Levels on projects                | [Data scope](cicd-app.md#scope)                       |
| Knowledge     | Spaces                            | [Space permissions](knowledge-overview.md#perm-space) |
| Notifications | Business                          | [Business scope](notify-overview.md#biz-scope)        |

Super administrators are not limited by roles. When a page opens but its list is empty or a button does nothing, the data scope is usually missing, see the [FAQ](faq.md#permission).

## Other entry points {#others}

- Assistant: the robot icon on the right of the top bar, available on every page; it requires the "Assistant" page permission, see [Where to open it](ai-assistant.md#entry).
- Help: the question mark icon on the right of the top bar opens the document for the current page; "Help" is also in the avatar menu, see [About this help](welcome.md).
- Language switch: the globe icon on the right of the top bar, with 简体中文, 繁體中文 and English.
- [Account Settings](/account/settings): in the avatar menu, for your profile and password and for binding external accounts, see [Account settings](system-identity.md#account).
- Sign out: in the avatar menu, after a confirmation.

On a fresh installation, continue with [Initial setup](setup.md). To follow along step by step, start with the tutorial [Your first alert](tutorial-first-alert.md).
