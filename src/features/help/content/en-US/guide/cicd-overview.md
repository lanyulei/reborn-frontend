# CI/CD overview

CI/CD chains "commit code → build → produce a version → release to each environment" into one flow: pipelines run on runners you register yourself, and the built versions are then released environment by environment in order. This page introduces the basic concepts, where each feature lives, what permissions it needs, and the steps from zero to a first successful deployment.

## Concepts {#concepts}

- Project: the unit applications, pipelines, environments and credentials belong to, and the unit of authorization. Each project has a concurrency limit and a record retention period.
- Environment: a deployment stage under a project, in the classes "Dev", "Test", "Staging" and "Production". An environment configures its deployment targets (cluster and namespace, or hosts) and its "Order", which decides the promotion route of versions.
- Application: the deliverable unit of one code repository (or a subdirectory of one), of type "Container service", "Static site", "Host application" or "Artifact only". An application has one "environment binding" per environment, saying how it is deployed.
- Pipeline: a definition of stages, jobs and steps. A pipeline bound to an application uses that application's repository as its code source; an unbound one is a utility pipeline. Every application has one "main build" pipeline; every project also has one "release pipeline", created automatically the first time a release is started in the project.
- Run: one execution of a pipeline, triggered by a push, tag, merge request, schedule, manual action, API or upstream pipeline; a release also produces a run of the release pipeline.
- Version: the artifact registered after a run of an application-bound pipeline succeeds and builds an image (or uploads an artifact) — usually an image — carrying the commit, tests, coverage and vulnerability scan information.
- Release: the act of deploying a version to an environment; the types are "Release", "Rollback" and "Config only". An environment can require a release to pass ticket approval first.
- Release train: bundles the releases of several applications to one environment into a single preview and a single approval, executed batch by batch.
- Runner: the machine that actually executes jobs, registered and connected by an administrator; executors come in two kinds, "Docker" and "Kubernetes".
- Code sources, image registries, credentials: the connections the platform needs to reach code platforms, push images and inject secrets into jobs.
- Level: a role's data scope on a project, from low to high "View", "Develop", "Release" and "Admin", see [What the levels allow](#levels).

## Where everything lives {#entries}

CI/CD lives in the "Infrastructure" group of the top navigation; the left menu in order:

- [Workbench](/cicd/workbench): a personal home page, see [Workbench](#workbench).
- [Applications](/cicd/app): onboard applications, bind environments, release and roll back, see [Projects and apps](cicd-app.md).
- [Pipelines](/cicd/pipeline): maintain pipeline definitions and run them manually, see [Pipelines and runs](cicd-pipeline.md).
- [Runs](/cicd/run): every run, with the job graph and logs, see [Viewing runs](cicd-pipeline.md#run-detail).
- [Releases](/cicd/release): every release, plus the "Release trains" tab, see [Release records](cicd-app.md#release-list) and [Release trains](cicd-app.md#train).
- [Statistics](/cicd/stats): run statistics and DORA metrics, see [Delivery statistics](cicd-ops.md#stats).
- [Integrations](/cicd/integration): code sources, image registries, global credentials, webhook deliveries, comment commands and account bindings, see [Integrations](cicd-app.md#integration).
- [Administration](/cicd/admin): the admin side, switching between "Projects", "Runners", "Overview", "Policies" and "Template versions" with tabs in the header, see [Runners and operations](cicd-ops.md).

[Fork approvals](/cicd/fork-request) has no menu entry; enter it from "Needs my attention" on the workbench, a link in a notification, or the address above. The "Pipelines" menu is required, see [Merge requests from forks](cicd-pipeline.md#fork).

## Permissions {#permissions}

What you can do is decided by two layers, and both must be satisfied. Super administrators are subject to neither.

The first layer is menu and button permissions, checked on roles. One item per menu, and each action under a menu has its own button permission; the commonly used ones:

| Menu              | Button permissions                                                                                                                                             |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Applications      | "Onboard application", "Edit application / env bindings", "Delete application", "Release / rollback", "Lock / unlock environment", "Bind external config repo" |
| Pipelines         | "Create pipeline", "Edit pipeline", "Delete pipeline", "Run pipeline", "API trigger token", "AI pipeline generation", "Approve / reject fork merge requests"   |
| Runs              | "Cancel run", "Rerun", "AI failure explanation", "Debug terminal"                                                                                              |
| Releases          | "Cancel release", "Manage release trains", "Resume batched release", "Promote canary / blue-green", "Abort canary / blue-green"                                |
| Projects          | "Create project", "Edit project", "Delete project", "Manage environments", "Project credentials", "Data scope"                                                 |
| Integrations      | "Manage code sources", "Manage registries", "Manage global credentials", "Webhook deliveries", "Manage code platform account bindings"                         |
| Runners           | "Register runner", "Edit runner", "Reset runner token", "Delete runner"                                                                                        |
| Overview          | "Maintenance mode / probe", "Feature flags"                                                                                                                    |
| Policies          | "Create / edit / delete policies", "Grant / revoke exemptions"                                                                                                 |
| Template versions | "Manage template versions"                                                                                                                                     |

The second layer is the project data scope. You only see the projects your roles have been granted a level on, and the applications, pipelines, runs and releases inside them. Levels are recorded on roles; a user's level is the highest of all their enabled roles, set on the "Data scope" tab of the project detail, see [Data scope](cicd-app.md#scope). Whoever creates a project automatically gets the "Admin" level on it.

Run details and release details open with any CI/CD menu at all; what you see inside is still decided by the data scope.

### What the levels allow {#levels}

The table below lists what each level unlocks inside a project; a higher level includes everything a lower one allows. Each item still requires the matching button permission.

| Level   | Unlocked actions                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| View    | View the applications, pipelines, runs, releases, versions and provenance in the project; view the names of project credentials; cancel your own runs and releases you started, and continue the next batch of a batched release you started; submit, continue, cancel and roll back release trains you started; an application's owner can edit the applications they own and their environment bindings                                                           |
| Develop | Onboard applications, edit and delete applications, configure and remove environment bindings; create, edit, delete and run pipelines, enable and reset API trigger tokens, let the assistant generate pipelines; rerun runs, cancel others' runs; approve or reject fork merge requests; release and roll back to non-production environments, and cancel, continue, promote and abort releases to those environments; lock and unlock non-production environments |
| Release | Release and roll back to production environments, and cancel, continue, promote and abort releases to production environments; create and operate release trains targeting production environments                                                                                                                                                                                                                                                                  |
| Admin   | Edit and delete projects; create, edit and delete environments; maintain project credentials; set the data scope; lock and unlock production environments and unlock environments locked by others; maintain policies scoped to this project, and grant and revoke exemptions for it                                                                                                                                                                                |

Stacks attached to the project follow this table for their data scope too: View can see them, Develop can create stacks and change non-production stacks, Release can change production stacks. A project cannot be deleted while stacks belong to it. The provisioning button permissions are granted separately, see [Provisioning Overview](provision-overview.md#permission).

Only super administrators can:

- Create, edit and delete global credentials (a non-super-administrator with the "Manage global credentials" permission is told they lack permission when saving).
- Create exemptions not limited to a project.

Skipping the promotion check does not look at levels; it requires the initiator to have the "Data scope" permission, see [Releases and rollbacks](cicd-app.md#release).

## Workbench {#workbench}

The [Workbench](/cicd/workbench) gathers what concerns you and refreshes automatically every 30 seconds while the page is open.

| Block                | Content                                                                                                                                                                                                           | Entry                                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| "Needs my attention" | See the list below; click a title to open the matching detail                                                                                                                                                     | None                                                                                               |
| "My applications"    | Applications you own, as cards: application name, project and repository, the status of the last build, "Production" (the current version in production-class environments). Click a card to open the application | "All applications"; "Onboard application" when you own none                                        |
| "Favorite pipelines" | Pipelines you starred in the pipeline list and their recent runs. Requires the "Pipelines" menu                                                                                                                   | "All pipelines"                                                                                    |
| "My recent releases" | Your 10 most recent releases; click the application name to open the release detail                                                                                                                               | "Release trains" (requires the "Releases" menu; hidden when the release train feature flag is off) |

"Needs my attention" holds four kinds of items, at most 20 of each:

- Releases pending approval: every release in "Pending approval" in projects you have a level on, not only yours.
- Failed runs: runs you triggered that failed within the last 24 hours.
- Batched releases waiting for confirmation: releases you started that are paused between batches; open the detail and click "Continue next batch".
- Fork merge requests pending approval: merge requests from forked repositories waiting for approval in projects you have a level on.

Two more markers can appear on application cards: "Config pending" means an environment binding was changed and has not been applied to the cluster yet; when the webhook state is not "Connected", the state is shown — how to handle it is in [Onboard application](cicd-app.md#create-app).

While CI/CD is in maintenance mode, the top of the workbench shows a notice and the reason an administrator filled in; no new triggers are accepted during that time (manual, webhook, schedule, API), and runs already in progress continue normally, see [Maintenance mode](cicd-ops.md#maintenance).

## Notifications {#notifications}

CI/CD produces notification events at the moments below, delivered through the routes and channels of [Notifications](notify-overview.md); when nothing arrives, check per [Troubleshooting deliveries](notify-rule.md#trace).

| Event                         | When                                                                                      | Who is notified                                 |
| ----------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `cicd.run.failed`             | A run failed (not notified when cancelled by the triggerer)                               | Triggerer and committer                         |
| `cicd.release.finished`       | A release finished                                                                        | Initiator                                       |
| `cicd.batch.waiting`          | A batch of a batched release or release train finished, waiting for confirmation          | Initiator                                       |
| `cicd.rollout.paused`         | A canary or blue-green release paused at a step waiting for manual promotion              | Initiator                                       |
| `cicd.release.auto_rollback`  | A rollback was started automatically, or a rollback that should have happened was refused | The original releaser and the application owner |
| `cicd.fork.pending`           | A merge request from a fork is waiting for approval                                       | Application owner                               |
| `cicd.train.pending_approval` | A release train is waiting for approval                                                   | Initiator                                       |
| `cicd.train.finished`         | A release train finished                                                                  | Initiator                                       |
| `cicd.drift.detected`         | The environment's image was detected to differ from what the cluster actually runs        | Application owner                               |

Approval of releases and release trains goes through tickets; approvers are notified by the ticket workflow. In addition, the platform writes run results back as commit statuses on the code platform; after a merge-request-triggered run finishes, a summary comment is left under the merge request (status, failed cases, coverage, vulnerability counts and a run link), and later runs of the same pipeline update the same comment. Both use the code source's access token, and their failure does not affect the run itself.

## From zero to the first deployment {#first-deploy}

The first four steps are usually done once by an administrator; afterwards each application only needs the steps from the fifth on. A step-by-step walkthrough is in the tutorial [Deliver an app to a cluster](tutorial-deliver-app.md).

1. Register a runner. Click "Register runner" in [Runners](/cicd/runner), start it on the runner machine with the command from the dialog, and the row in the list turns "Online". See [Runners](cicd-ops.md#runner).
2. Connect a code source and an image registry. In [Integrations](/cicd/integration), create a code source on the "Code sources" tab and use "Test connection", and create an image registry on the "Image registries" tab. See [Integrations](cicd-app.md#integration).
3. Create a project. Click "Create project" in [Projects](/cicd/project). You automatically get the "Admin" level; for others to use the project, open the project detail and grant their roles a level on the "Data scope" tab. See [Projects](cicd-app.md#project).
4. Add environments. Click "New environment" on the "Environments" tab of the project detail; create at least one dev-class environment with its deployment targets filled in. See [Environments](cicd-app.md#env).
5. Onboard an application. Click "Onboard application" in [Applications](/cicd/app), pick the repository in the wizard, generate the build pipeline, fill in the application's information and bind environments. The detailed deployment settings are completed in the application detail after onboarding, see [Onboard application](cicd-app.md#create-app).
6. Watch the build. Click "Run build" in the application detail (or keep "Trigger the first build now" on in the wizard), open the run in [Runs](/cicd/run), confirm every job succeeded and the header shows a "Version".
7. Release. On the "Environments" tab of the application detail, click "Release" on the target environment, pick a version and start it; afterwards release level by level to the later environments in environment order. See [Releases and rollbacks](cicd-app.md#release).

> [!NOTE]
> Pipelines generated by built-in templates carry a "deploy" job: when a run triggered by pushing to the trunk branch builds successfully, it deploys automatically to the environment named by the "Auto-deploy to" template parameter. Manual runs do not deploy automatically — the job shows "Skipped"; release manually per step 7. Later pushes to the trunk branch deploy automatically. See [Expressions and built-in variables](cicd-pipeline.md#expressions).

> [!NOTE]
> When a run stays "Queued", first check whether there is an online runner matching the zone and labels, and whether the project's concurrency limit is full, see [FAQ](cicd-ops.md#faq-queued).

## What to read next {#next}

- [Projects and apps](cicd-app.md): integrations, projects, environments, credentials, variables, onboarding applications, environment bindings, releases and rollbacks, release trains.
- [Pipelines and runs](cicd-pipeline.md): pipeline definitions, expressions and variables, triggers, run details and logs, template versions.
- [Runners and operations](cicd-ops.md): installing and configuring runners, the delivery overview, delivery policies, delivery statistics and the FAQ.
