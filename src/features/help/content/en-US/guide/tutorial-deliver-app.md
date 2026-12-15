# Tutorial: deliver an app to a cluster

This tutorial walks one complete delivery: connect a Kubernetes cluster, prepare the CI/CD runner, code source and image registry, onboard a container-service application, let the pipeline build a version and release it to an environment, see the running workload in the container platform, and finally roll back once. It strings the [Container platform](k8s-overview.md) and [CI/CD](cicd-overview.md) modules together.

## Who it is for and what you end up with {#goal}

It suits platform administrators and development leads building the delivery chain for the first time. An administrator usually does the first five steps once; afterwards each application starts at step 6. When you are done you will have:

- A cluster with status "Online" and an "Online" runner.
- A delivery project and a Dev environment whose deploy target points at a namespace of this cluster.
- An onboarded application whose main build pipeline ran successfully and registered a version.
- That version released to the environment, with the matching Deployment visible in the container platform; and one rollback completed.

## Before you start {#prerequisites}

- A Kubernetes cluster, plus its administrator credentials or kubeconfig; when the platform cannot reach the cluster's API server, connect it with the Agent mode instead.
- A machine to run pipeline jobs on, with docker and git installed, able to reach the delivery engine, the code platform and the image registry, and with the runner program already in place, see [Install and start a runner](cicd-ops.md#runner-install).
- A repository on a code platform (GitLab, GitHub, Gitea or Gitee) containing a Dockerfile, whose image serves HTTP on some port when started, plus an access token that can read the repository and create webhooks.
- An image registry (generic Registry or Harbor) with its username and password. The runner must be able to push images to it, and the cluster nodes to pull from it.
- Permissions: in the container platform, "Clusters" with "Add cluster" and "Workloads"; in CI/CD, "Runners", "Integrations", "Projects", "Applications", "Pipelines", "Runs" and "Releases" with the button permissions below them, see [Permissions](cicd-overview.md#permissions). Beyond button permissions, actions inside a project also depend on the project level: whoever creates a project automatically has the "Admin" level and can complete every step of this tutorial.
- A release runs through the container platform under the initiator's identity, so whoever releases also needs the Kubernetes data scope of the target cluster and namespace, see [Data scope](k8s-overview.md#data-scope).
- The container platform data plane and the CI/CD services must be available, see [Dependencies and planes](system-config.md#components).

## Step 1: connect a cluster {#cluster}

1. Open [Clusters](/k8s/cluster) and click "Add cluster".
2. Fill the "Name": lowercase letters, digits and hyphens; it cannot be changed after creation. Fill the "Environment" with an identifier like `dev`; `prod`, `production`, `prd` and `live` count as production.
3. Under "Connection" choose the "Access mode". With "Direct" the platform can reach the API server:
   - Click "Paste kubeconfig", paste the content and click "Parse and fill in"; or fill the "API server URL", "CA certificate" and "Authentication" by hand.
   - Click "Test connection"; on success it shows the cluster version and the time taken.
4. Save. Back in the list, wait for the "Status" to become "Online".
5. Open [Namespaces](/k8s/namespaces), choose this cluster and confirm the namespace for deploying already exists; if not, click "New" to create it, for example `demo-dev`.

When the platform cannot reach the cluster, use the "Agent tunnel"; the steps are in [Agent tunnel](k8s-cluster.md#connect-agent). The fields of Direct are described in [Direct](k8s-cluster.md#connect-direct).

## Step 2: register a runner {#runner}

1. Open [Runners](/cicd/runner) and click "Register runner".
2. Fill the "Name". Leave "Zone" and "Labels" empty for now; an empty "Scope" means global.
3. After saving, a dialog shows the runner token and the start command. The token is shown in plaintext only once; save it immediately.
4. Run the start command from the dialog on the runner machine, replacing `<engine>` with a delivery engine address the runner can reach.
5. Back in the list, the row's status goes from "Never connected" to "Online".

The meaning of each environment variable, and what to check when a runner stays "Never connected", are in [Install and start a runner](cicd-ops.md#runner-install).

## Step 3: connect the code source and image registry {#integration}

1. Open [Integrations](/cicd/integration) and click "Create code source" in the "Code sources" tab.
2. Fill the "Name", choose the type, and fill the "Instance URL" (for example `https://git.example.com`) and the "Access token". Leaving the "Webhook secret" empty generates one automatically; a generated secret is never shown, so when you expect to configure the webhook by hand, fill in a secret you know.
3. After saving, click "Test connection" in the list; a success that shows the token account is enough.
4. Switch to the "Registries" tab and click "Create registry".
5. Fill the "Name", choose "Generic registry" or "Harbor" as the type, and fill the "Address" (for example `registry.example.com`, without scheme or path), the username and the "Password". HTTP or self-signed registries need "Allow insecure" turned on.

When build jobs need extra secrets (for example a token for a private dependency source), add them in the "Project credentials" tab of the project detail (global credentials are maintained by super administrators only); they are injected into jobs as environment variables, see [Credentials](cicd-app.md#credential). Details in [Integrations](cicd-app.md#integration).

## Step 4: create a project and grant access {#project}

1. Open [Projects](/cicd/project) and click "New project".
2. Fill the "Name" and the code. The code starts with a lowercase letter, contains only lowercase letters, digits and hyphens, and cannot be changed after creation, for example `demo`. Leave the rest at the defaults and save.
3. You automatically receive the "Admin" level of this project and can continue with the next step.
4. When others will use the project, click the project name to open its detail, switch to the "Data scope" tab, pick their roles and set the level: "View", "Develop", "Release" or "Admin". Onboarding an application, running pipelines and releasing to non-production environments need at least "Develop"; releasing to production environments needs "Release"; maintaining environments needs "Admin".

Others see only the projects where their roles were granted a level, see [Data scope](cicd-app.md#scope) and [What the levels allow](cicd-overview.md#levels).

## Step 5: add an environment {#env}

1. In the "Environments" tab of the project detail, click "New environment".
2. Fill the "Name", for example `dev`; it cannot be changed after creation. Choose "Dev" for the class and 1 for the "Order".
3. Under "Deploy targets" add a Kubernetes target: pick the cluster from step 1 under "Cluster" and fill `demo-dev` as the "Namespace".
4. Leave "Approval required", "Batched deployment" and "Auto rollback" at their defaults and save.

To rehearse progressive promotion, create another environment with class "Test" and order 2. Promotion follows the order upwards: before releasing to the next environment, the same version must have been released successfully in the previous one. The options are in [Environments](cicd-app.md#env).

## Step 6: onboard the application {#app}

Open [Applications](/cicd/app) and click "Onboard application"; the wizard has three steps.

1. "Select repository": pick the "Project" and the "Code source", then type keywords under "Repository" to search and select it. When the application lives in a subdirectory, fill the "Subdirectory". Click "Next"; the platform reads the repository and recommends templates.
2. "Build pipeline": choose "From template", pick the template tagged "Recommended" (with only a Dockerfile in the repository it is the Dockerfile-only build), and fill the "Template parameters": set "Trunk branch" to the repository's default branch, leave the rest at the defaults, and preview the generated definition below.
3. "Application and environments":
   - Fill the "Name"; it is also the default workload name and image name, for example `demo-web`.
   - Choose "Container service" as the "Kind" and confirm the "Default branch".
   - Pick the "Registry". With "Image path" empty it is `<project code>/<application name>`.
   - Under "Environment binding" turn on the `dev` environment, choose "Form-generated manifest" as the "Deployment method", and the platform generates the Deployment and Service.
   - Turn the "Trigger the first build now" switch off first (it is on by default) and click "Finish onboarding".
4. Back in the [Applications](/cicd/app) list, click the application name to open the detail. In the "Environments" tab, open "Configure" under "More" for `dev`, fill the "Replicas" (for example 1) and the "Service port" (the port the container listens on; when the container port differs, also fill "Container port"), fill resources and the health-check path as needed, and save.

The wizard only records the deployment method; the concrete content of the form-generated manifest must be completed in the application detail, and releasing before that fails — which is why the first build is left to the next step. When the workload already exists in the cluster and only the image should change, choose "Set image" as the deployment method instead; then the "Trigger the first build now" switch can stay on in the wizard. The differences between the methods are in [Environment binding](cicd-app.md#env-binding); the other wizard options are in [Onboard application](cicd-app.md#create-app).

> [!NOTE]
> The "webhook" column of the application list and the head of the application detail show the webhook state. When "Connected", pushing code triggers the pipeline automatically. When it shows "Pending", "Manual setup" or "Failed", add the webhook manually on the code platform using the code source's "Delivery URL" and "Webhook secret"; it triggers the same way afterwards, and the state becomes "Connected" once the platform receives the first delivery, see [Onboard application](cicd-app.md#create-app).

## Step 7: run the pipeline {#run}

1. In the head of the application detail, click "Run build" to run the main build pipeline.
2. Open [Runs](/cicd/run) and click the number of the latest run to open the run detail.
3. Watch each job's status in the "Jobs" graph; click a job to see its steps and logs.
4. After the build job succeeds, the header shows the "Version" this run produced. The "deploy" job generated by the template shows "Skipped" on manual runs — the reason is in the next step; it does not affect version registration.

With the webhook connected or manually configured, later pushes trigger automatically according to the pipeline's trigger rules. A run stuck at "Queued" is in [A run stays queued](cicd-ops.md#faq-queued); a failed job is in [How to investigate a failed job](cicd-ops.md#faq-failed).

## Step 8: release to the environment {#release}

A pipeline generated from a template carries a "deploy" job: after a run triggered by pushing to the trunk branch builds successfully, it deploys automatically to the environment named by the "Auto-deploy to" template parameter (by default the environment named `dev`). Its run condition is `event == 'push' && branch == 'main'`; the previous step was a manual run, so the job showed "Skipped". For the first time, release manually:

1. Open [Applications](/cicd/app), click the application name to open the detail, and click "Release" for `dev` in the "Environments" tab; you can also click "Release" on a version in the "Versions" tab.
2. At the top of the dialog choose "Release" as the kind and pick the version to release.
3. Review the preview: the cluster, namespace, workload and image changes of each deploy target, plus whether the environment is locked, whether the promotion order is satisfied and whether approval is required.
4. When it says "Preview ready", click "Start".
5. After starting, the release detail opens; the progress runs through "Approval", "Queued", "Deploy & observe" and "Done", with the release pipeline's job graph and logs below.

Every release can be found in [Releases](/cicd/release). Details in [Releases and rollbacks](cicd-app.md#release).

Afterwards, pushing to the trunk branch makes the "deploy" job release the new version to `dev` automatically once the build succeeds — no manual release needed; merge-request-triggered runs only run tests and neither build an image nor deploy. Automatic deployment creates the release under the application owner's identity, so the owner also needs the "Release / rollback" permission and the Kubernetes data scope of the target namespace. To stop auto-deploying, delete the "deploy" job in the "Definition" tab of this application's main build pipeline in [Pipelines](/cicd/pipeline). The syntax of run conditions is in [Expressions and built-in variables](cicd-pipeline.md#expressions).

## Step 9: view the workload in the container platform {#workload}

1. Open [Workloads](/k8s/workloads/list) and pick the cluster from step 1 and the `demo-dev` namespace above the table.
2. In the "Deployment" tab find the deployment named after the application and confirm its "Status" is healthy.
3. Click the name to open the detail: the image under "Containers" should be the version just released; "Pods" offers "Container logs" and "Terminal" on the rows; "Events" shows image pulls, scheduling and the rest.

Back in the "Environments" tab of the application detail, click "Check drift" to compare the image each environment currently releases with what the cluster actually runs; environments that disagree are marked "Drift". The rest of the detail page is in [Workload detail](k8s-workload.md#detail-workload).

## Step 10: roll back {#rollback}

The "Rollback" button appears only after an environment has been released to. To see the effect, build and release one more version first, then:

1. In the "Environments" tab of the application detail, click "Rollback" for the target environment.
2. The kind at the top of the dialog is "Rollback"; pick the historical release to roll back to.
3. Review the image changes in the preview, and click "Start" when it says "Preview ready".
4. Wait for the release progress to reach "Done", then confirm in [Workloads](/k8s/workloads/list) that the image is back to the previous version.

> [!WARNING]
> Always roll back from CI/CD. Rolling a workload back or updating its image directly in the container platform leaves the image running in the cluster out of line with the environment's current version, and "Check drift" marks it as drift.

Cancelling a running release does not undo changes already applied to the cluster; to recover, start another "Rollback" the same way. An environment can be configured to roll back automatically on release failure, see [Environments](cicd-app.md#env).

## Verify {#verify}

- The cluster is "Online" in [Clusters](/k8s/cluster), and the runner is "Online" in [Runners](/cicd/runner).
- The main build's run succeeded in [Runs](/cicd/run); the "Versions" tab of the application detail holds the version this build registered, and "Reached" includes `dev`.
- [Releases](/cicd/release) holds one successful "Release" and one "Rollback".
- The deployment's image in [Workloads](/k8s/workloads/list) matches the "current version" in the "Environments" tab of the application detail.

## When something goes wrong {#troubleshoot}

| Symptom                                             | Look at                                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| The cluster shows as unreachable                    | [The cluster shows as unreachable](k8s-cluster.md#faq-unreachable)                       |
| A run stays queued                                  | [A run stays queued](cicd-ops.md#faq-queued)                                             |
| Nothing triggers after a push                       | [Nothing triggers after a push](cicd-ops.md#faq-webhook)                                 |
| The release button is greyed out or refused         | [The release button is greyed out or the release is refused](cicd-ops.md#faq-release)    |
| The "deploy" job shows Skipped                      | [A job shows Skipped](cicd-ops.md#faq-skipped)                                           |
| The runner never connects                           | [Install and start a runner](cicd-ops.md#runner-install)                                 |
| After releasing it says it becomes a change order   | The cluster enforces change approval, see [Change approval](k8s-governance.md#approval)  |
| Clicking says no permission                         | [The button is there, but clicking it says no permission](k8s-overview.md#faq-forbidden) |
| Saving a credential reports secrets cannot be saved | [Saving a credential reports secrets cannot be saved](cicd-ops.md#faq-secret)            |

## Next steps {#next}

- Adjusting pipelines on canvas or in YAML; trigger rules, run conditions, test reports and image scanning: [Pipelines and runs](cicd-pipeline.md)
- Approvals for production, batched releases, canary and blue-green, release orders rolling out several applications together: [Projects and apps](cicd-app.md)
- Constraining runs and releases with policies; delivery statistics and DORA metrics: [Runners and operations](cicd-ops.md)
- Scaling, restarting, logs and the web terminal: [Browsing and operating resources](k8s-workload.md)
- Granting developers the data scope of clusters and namespaces: [Kubernetes data scope](system-role.md#k8s-scope)
