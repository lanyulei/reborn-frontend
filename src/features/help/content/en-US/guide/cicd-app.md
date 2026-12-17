# Projects and apps

This page covers how to prepare projects, environments and integration settings, how to onboard an application and configure how it deploys to each environment, and how to release, roll back and use release trains. For concepts and the overall flow see the [CI/CD overview](cicd-overview.md); what each level allows is in [What the levels allow](cicd-overview.md#levels).

## Integrations {#integration}

[Integrations](/cicd/integration) maintains the shared connection settings, split by tabs into "Code sources", "Registries", "Global credentials", "Webhook deliveries", "Comment commands" and "Account bindings".

| Tab                | View                                                            | Create, edit, delete and other actions                     |
| ------------------ | --------------------------------------------------------------- | ---------------------------------------------------------- |
| Code sources       | Any user with the "Integrations" menu                           | "Manage code sources"; "Test connection" also needs it     |
| Registries         | Any user with the "Integrations" menu                           | "Manage registries"                                        |
| Global credentials | Any user with the "Integrations" menu                           | "Manage global credentials", and super administrators only |
| Webhook deliveries | Requires the "Webhook deliveries" permission                    | "Replay" also requires the "Webhook deliveries" permission |
| Comment commands   | Requires the "Webhook deliveries" permission                    | Read only                                                  |
| Account bindings   | Requires the "Manage code platform account bindings" permission | "Unbind"; the tab is hidden without it                     |

Without the "Webhook deliveries" permission the "Webhook deliveries" and "Comment commands" tabs still show, but loading the list reports missing permission.

Code sources and registries each have an "Enabled" switch, on by default. Disabled code sources and registries do not appear among the options of the onboarding wizard; other effects of disabling a code source are in [Connect a code source](#scm).

### Connect a code source {#scm}

Before starting, have the code platform's URL and an access token ready. The token must be able to read the repositories you will connect, create webhooks on them, write commit statuses and comment on merge requests; with read-only permission applications can still be connected, but the webhook has to be configured by hand.

1. On the "Code sources" tab click "New code source".
2. Fill the "Name" (required, globally unique, at most 64 characters) and pick a kind: GitLab, GitHub, Gitea or Gitee. The kind cannot be changed after creation.
3. Fill the "Instance URL" (required), e.g. `https://git.example.com`; for GitHub use `https://github.com` or the enterprise URL.
4. Fill the "Access token" (required at creation). Write-only after saving; leave empty when editing to keep the current value; it must be re-entered when the protocol, host or port of the instance URL changes.
5. Leaving the "Webhook secret" empty generates one automatically. An automatically generated secret is never shown; when you expect to configure the webhook by hand, fill in a secret you know here.
6. Fill "Self-signed CA (PEM)" when the instance uses a self-signed certificate.
7. To have users verify ownership of their code platform account by signing in on the code platform when binding (comment commands accept verified bindings only), fill the "OAuth app ID" and "OAuth app secret", see "Authorized binding" below; left empty, users can only type a login by hand and the binding is marked "Unverified".
8. After saving, click "Test connection" in the list; "Connected; token account: …" means it works.

The "Delivery URL" in the list is the address this code source receives webhooks on; fill it in when configuring a webhook by hand. The "Token" column shows "Configured" or "Not configured"; "Applications" is the number of applications referencing it. A code source with the "Authorized binding" marker next to its name has an OAuth app configured; one with the "Disabled" marker is disabled.

After a code source is disabled (turn "Enabled" off when editing): webhook deliveries it receives are recorded as "Skipped" with the reason "Code source disabled", triggering nothing; its delivery records cannot be "Replayed"; it can no longer be picked in the onboarding wizard. Applications already connected are not deleted.

Authorized binding of accounts:

1. Register an OAuth app on the code platform (GitLab "Applications", GitHub "OAuth Apps", Gitea "应用", Gitee "第三方应用") with the "Authorization callback URL" shown when editing the code source — it must match exactly. Only permission to read the current user's information is needed: check `read_user` on GitLab, `read:user` on Gitea, `user_info` on Gitee; GitHub needs nothing extra.
2. Fill the app ID and secret into the code source and save. The secret is write-only; leave empty when editing to keep the current value; it must be re-entered when the app ID or the instance URL changes.
3. Afterwards users click "Authorize and bind" for that code source in account settings, are redirected to the code platform to sign in and authorize, return automatically, and the binding is marked "Verified"; bindings typed earlier are marked "Unverified" and comment commands no longer accept them — the user clicks "Re-authorize".
4. The "Authorization callback URL" derives from the site URL configured at deployment; when it shows that the site URL is not configured, authorized binding is unavailable, account settings shows no "Authorize and bind" entry, and you should contact the deployment administrator.

The "Account bindings" tab lists every user's code platform account bindings: code source, "Code platform login", "Platform user", status ("Verified" or "Unverified") and update time, filterable by code source and login. When someone bound another person's login to their own account, or an account must be released after an employee leaves, click "Unbind" on that record and confirm; the person then binds it again themselves. Only unbinding is possible here, never binding on someone's behalf.

Common errors:

- "The code platform is unreachable or the token is invalid": check that the instance URL is reachable from the platform and whether the token expired.
- Saving reports the instance URL is not allowed by the outbound policy: the URL points at an intranet or local address; the deployment administrator must allow it in the outbound policy.
- "Code source name already exists": pick another name.
- "Code sources referenced by applications cannot be deleted": delete or move the applications referencing it first; the list's "Applications" is the reference count.

### Connect an image registry {#registry}

1. On the "Registries" tab click "New registry".
2. Fill the "Name" (required, at most 64 characters) and pick the kind, "Generic registry" or "Harbor"; the default is "Harbor".
3. Fill the "Address" (required), a host[:port] such as `registry.example.com`, without protocol or path.
4. Fill the "Path prefix" as needed, e.g. `reborn/`. The full image reference is "address / path prefix / image path".
5. Fill the username and "Password"; leaving both empty means anonymous access, and the list's "Username" column shows "Anonymous". The password is write-only; leave empty when editing to keep the current value; it must be re-entered when the address changes or "Allow insecure" is turned on.
6. Registries on HTTP or with self-signed certificates need "Allow insecure" turned on.

Runners push images with this account; cluster nodes pull images with the cluster's own pull credentials, which must be prepared separately. A registry still referenced by applications cannot be deleted — "Applications still reference this registry".

### Webhook deliveries {#webhook-delivery}

The "Webhook deliveries" tab lists every webhook the code platforms delivered to the platform, for tracing "pushed code but nothing triggered". Both viewing and "Replay" require the "Webhook deliveries" permission. Records are kept for 7 days.

Filter by "Code source", "Repository" and "Result". Each row shows:

| Column        | Description                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Result        | "Triggered", "Skipped" or "Failed"                                                                                     |
| Code source   | The code source that received this delivery                                                                            |
| Event         | The code platform's event type                                                                                         |
| Repository    | Repository path, with the branch or tag below                                                                          |
| Runs / reason | When triggered, the run it produced (click to open its detail); when skipped or failed, why                            |
| Delivery ID   | This delivery's identifier, first 16 characters shown; GitLab, GitHub and Gitea use the code platform's own identifier |

Common skip reasons are "Code source disabled", the application being disabled, changes falling outside the application's subdirectory, and branch or path not matching the pipeline's trigger rules.

Click "Replay" and confirm, and the platform re-matches and triggers with the stored original payload; the result is recorded as a new delivery. Runs already triggered are not undone. A disabled code source cannot be replayed. Troubleshooting steps are in [Nothing triggers after a push](cicd-ops.md#faq-webhook).

The "Comment commands" tab holds the received comment commands under merge requests, see [Comment commands](cicd-pipeline.md#mr-command).

## Projects {#project}

Projects are maintained in [Projects](/cicd/project) (the first tab under "Administration").

The project list shows only the projects you have a level on and can be searched by keyword. Each row shows name and code, "My level", application count, pipeline count, "Concurrency" and "Retention".

To create a project:

1. Click "Create project" (requires the "Create project" permission).
2. Fill the "Name" (at most 64 characters) and "Code". The code starts with a lowercase letter, lowercase letters, digits and hyphens only, 2 to 32 characters, unchangeable after creation; environment namespaces can reference it as `${PROJECT}`, and an empty image path defaults from it too.
3. Adjust the options in the table below as needed.
4. After saving, click the project name or "Manage" to open the project detail. Whoever created the project automatically gets the "Admin" level on it.

| Option                      | Meaning                                                  | Range and default                          |
| --------------------------- | -------------------------------------------------------- | ------------------------------------------ |
| Concurrency                 | Simultaneously running runs; the excess queues           | 1 to 500, default 10                       |
| Retention                   | Days run and release records are kept                    | 1 to 3650, default 180                     |
| Merge request run retention | Separate retention days for merge-request-triggered runs | 1 to 3650, default 30                      |
| Dependency cache            | When off, jobs of this project no longer use build cache | Switch, on by default                      |
| Cache quota (MiB)           | Build cache size cap; excess evicted by last use         | 1 to 1048576, empty = server default 10240 |

The project detail header shows your level ("My level: …"), application count, pipeline count, concurrency and retention, followed by three tabs: "Environments", "Project credentials" and "Data scope". Editing and deleting the project, maintaining environments, and the last two tabs require the matching button permissions ("Edit project", "Delete project", "Manage environments", "Project credentials", "Data scope") plus the "Admin" level on the project; with a lower level the list hides those actions and the last two tabs do not appear.

Common errors:

- "The project name or code already exists": pick another name or code.
- "The project still has applications, pipelines or stacks and cannot be deleted": delete the applications and pipelines under it first, or edit the stacks so that they belong to another project or to none.

### Environments {#env}

On the "Environments" tab of the project detail click "New environment" (requires the "Manage environments" permission and the "Admin" level):

1. Fill the "Name": starts with a lowercase letter, lowercase letters, digits and hyphens only, at most 32 characters, unchangeable after creation. Deploy actions in pipelines and comment commands reference the environment by this name.
2. Pick the "Class" (default "Dev") and "Order" (0 to 100, default after the existing environments). The environment list sorts by order. Promotion goes in ascending order: before a version can be released to an environment, the same version must have been successfully released to the nearest preceding environment the application is bound to; environments the application is not bound to are skipped, and the first environment the application is bound to is not checked.
3. "Approval required": on by default for production-class environments, off for the other classes, overridable. When on, an "Approval ticket template" must be selected or the environment cannot be saved; at release time the ticket is created in the initiator's name and the release runs once approved. The template's required fields must be fillable by the system. Approval rules are in [Release approval](#release-approval).
4. Add targets under "Deployment targets", at least one, at most 10:
   - A Kubernetes target picks a "Cluster" and fills a "Namespace". The namespace may contain lowercase letters, digits and hyphens only, and may use the `${PROJECT}` (project code), `${ENV}` (environment name) and `${APP}` (application name) variables; a newly added target defaults to `${PROJECT}-${ENV}`.
   - A host target picks a "Job template" and fills the parameter mapping (parameter name → value, at most 50 entries); values may use `${IMAGE}` `${VERSION}` `${APP}` `${ENV}` `${PROJECT}` `${ARTIFACT}` `${ARTIFACT_SHA256}`. Job templates are maintained in [Job templates](job-manage.md#template).
   - All targets of one environment must be of the same kind — Kubernetes and host targets cannot be mixed; the same cluster plus namespace, or the same job template, cannot be added twice.
5. With several deployment targets you can configure "Batched release": "Targets per batch" 0 to 10 — 0 means no batching, and a number not less than the total target count is treated as no batching; with "Pause between batches" on, each batch waits for someone to click "Continue next batch", otherwise the batches proceed automatically one after another.
6. Optionally set "Auto rollback": "Off", "On release failure" or "On release failure or alert"; the last also fills "Alert watch window (s)", 60 to 7200, default 600. See [Automatic rollback](#auto-rollback).
7. Optionally add environment "Variables"; they can be referenced in manifests, values and parameter mappings at release time, see [Variables](#variables).

Each row of the environment list shows name and class, "Order", "Deployment targets" (with a "N per batch" marker when batched) and "Approval required" (showing the approval ticket template's name when on). A locked environment carries the "Locked" marker; one with auto rollback configured carries "Auto rollback on failure" or "Auto rollback on failure / alert". When editing, the name cannot change but everything else can; changes apply to releases started afterwards.

Common errors:

- "The environment name already exists": environment names are unique within a project.
- Told an approval ticket template must be selected: "Approval required" was turned on without picking a template. To skip approval on a production environment, turn "Approval required" off.
- "Environments with bound applications cannot be deleted": remove the binding in each application's detail first.

The environment list also offers "Lock environment" and "Unlock environment" (requires the "Lock / unlock environment" permission). The actions column there shows only for the "Admin" level with the "Manage environments" permission; others lock from the application detail — rules in [Lock an environment](#lock).

### Credentials {#credential}

Credentials are injected into jobs as environment variables. Click "New credential" on the matching tab and fill the fields below.

| Kind                | Maintained in                                       | Who can create, edit, delete                                                          | Injection scope       |
| ------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------- |
| Global credentials  | the "Global credentials" tab of Integrations        | super administrators with the "Manage global credentials" permission                  | jobs of every project |
| Project credentials | the "Project credentials" tab of the project detail | holders of the "Project credentials" permission with the "Admin" level on the project | jobs of this project  |

- "Variable name": starts with a letter or underscore, letters, digits and underscores only, at most 64 characters, and cannot start with `REBORN_` or `CI_`.
- "Type": "Single secret" or "Username + password". The latter requires a username, which is also injected as `<VARIABLE>_USERNAME`.
- "Secret": required at creation, write-only; leave empty when editing to keep the current value; values appearing in logs are masked.
- "Protected": when on, injected only into runs triggered by tags or the application's default branch, and into all release runs; runs triggered by other branches and merge requests do not receive it. Pipelines without an application also receive it when triggered manually, by schedule or by API.

Those who can open the "Global credentials" tab and have a level on at least one project can see the names of global credentials; project credential names are visible to the project's "View" level. A credential's owner (global or a project) cannot change after creation. After a credential is deleted, runs referencing it no longer receive the variable. When saving reports "The server has no master key configured; secrets cannot be saved", see [FAQ](cicd-ops.md#faq-secret).

### Data scope {#scope}

The data scope decides which roles can see the project and what they can do in it. It is stored on roles and set on the "Data scope" tab of the project detail (requires the "Data scope" permission and the "Admin" level):

1. Under "Select a role" pick a role. The selector on the right shows its current level on this project, "No access" when it has none; the table below lists the role's level on each project — only projects where you are "Admin".
2. Pick the level: "View", "Develop", "Release" or "Admin"; the choice saves immediately.
3. To withdraw access, clear the level; after confirming "Revoke access for this role?" the role can no longer access the project.

Only the selected role's level on this project changes here, not its level on other projects. A user's level is the highest of all their enabled roles; super administrators are not subject to the data scope. What each level allows is in [What the levels allow](cicd-overview.md#levels).

## Variables {#variables}

Variables are key-values without secrets. Variable names follow the same rules as credentials (no `REBORN_` or `CI_` prefix), at most 100 per place, values at most 4096 characters. On saving, a variable whose name looks like a credential (containing password, secret, token, api_key, etc.) with a random-looking value, or whose value is a token or private key in a known format, is rejected with a prompt to use a [credential](#credential) instead.

At build time (a pipeline run) the variables merge in the order below, later ones overriding earlier ones:

1. The application's "Variables" (maintained when editing the application).
2. The pipeline's "Variables" (maintained in the pipeline's "Settings").
3. `variables` in the definition (the "Variables" under "Triggers & settings" on the canvas).
4. The platform's built-in variables such as `BRANCH`, `COMMIT`, `VERSION`, `IMAGE`, which cannot be overridden, see [Expressions and built-in variables](cicd-pipeline.md#expressions).

These variables enter jobs as environment variables and can also be referenced in the definition as `${NAME}`.

At release time (deploying to an environment) the available variables merge in the order below, later ones overriding earlier ones:

1. Platform-provided `IMAGE` (the full image reference of this release), `VERSION` (version name), `APP`, `ENV`, `PROJECT`, `NAMESPACE` (the current target's namespace).
2. The environment's "Variables" (maintained when editing the environment).
3. The environment binding's "Variables" (maintained in the environment binding).

They can be used in the files of a manifest directory, the Helm "Values override", the "Container environment variables" of a form-generated manifest, and the parameter mapping of host targets, written as `${NAME}`.

## Onboard application {#create-app}

Click "Onboard application" in [Applications](/cicd/app) (requires the "Onboard application" permission and at least the "Develop" level on the target project). Beforehand you need: a connected code source, the target project, and an image registry when images must be pushed. The wizard has three steps.

Step 1, "Repository":

1. Pick the "Project" and "Code source". Only projects where you have at least "Develop" are listed; only enabled code sources are listed.
2. Under "Repository", type a keyword to search and select the repository, or enter a repository path of the form `group/project` directly.
3. When the application lives in a subdirectory of the repository, fill the "Subdirectory"; empty means the repository root.

After clicking "Next", the platform reads the repository root, detects the language, whether there is a Dockerfile and existing pipeline files, and recommends templates. A failed detection does not interrupt the wizard; a template can still be picked by hand.

Step 2, "Build pipeline" shows the detection result at the top ("Detected language", Dockerfile, "Pipeline file"). When the repository already has a pipeline file, "Use file from repository" is selected by default; otherwise "Generate from template" is. Pick one of the three ways:

- "Generate from template": pick a template (those tagged "Recommended" follow the detection result), fill the "Template parameters", and preview the generated definition below. Built-in templates cover Go services, Java (Maven), Node services, frontend static sites, Python services and Dockerfile-only builds.
- "Write YAML directly": write the definition in the editor, see [Pipeline definition](cicd-pipeline.md#definition). With the "AI pipeline generation" permission you can click "Generate with AI".
- "Use file from repository": fill the "File path in repository", default `.reborn/pipeline.yaml`. The definition is versioned with the code and read at the triggering commit on every trigger.

Common parameters of the built-in templates:

| Template parameter | Default      | Meaning                                                                                             |
| ------------------ | ------------ | --------------------------------------------------------------------------------------------------- |
| Trunk branch       | `main`       | Pushing to this branch triggers the build                                                           |
| Run tests          | `true`       | Whether to run the test job first (absent from the Dockerfile-only template)                        |
| Dockerfile path    | `Dockerfile` | Relative to the application directory                                                               |
| Image tag          | `${VERSION}` | Tag of the pushed image; defaults to the version name (the tag name, or "branch-date-short commit") |
| Auto-deploy to     | `dev`        | Environment to auto-deploy to; empty means no deploy job is generated                               |

> [!NOTE]
> The run condition of the "deploy" job generated by built-in templates is `event == 'push' && branch == 'main'` (the branch is the trunk branch parameter above): only runs triggered by pushing to the trunk branch deploy automatically after a successful build; on manual runs and tag- and merge-request-triggered runs the job shows "Skipped". Merge-request-triggered runs only run tests and build no image. See [Expressions and built-in variables](cicd-pipeline.md#expressions).

Step 3, "Application & environments":

1. Fill the "Name", defaulting to the repository name. It is also the default workload name and image name: starts with a lowercase letter, lowercase letters, digits and hyphens only, at most 64 characters, unique within the project.
2. Pick the "Kind" and "Default branch". The kind is preselected from the detection result: "Container service" when there is a Dockerfile, otherwise "Static site"; the default branch comes from the repository's default branch.
3. Pick the "Registry"; picking none means build without push. The "Image path" excludes the registry address and tag, and defaults to `<project code>/<application name>` when empty.
4. Under "Environment binding", turn on the environments to deploy to and pick the "Deployment method". Dev- and test-class environments are on by default, with the deployment method defaulting to "Set image". The wizard offers "Set image", "Manifest directory", "Helm", "Form-generated manifest" and "Host (job template)"; GitOps is configured after onboarding. This step can be skipped and completed in the application detail later. When the project has no environments yet, you are prompted to add them first.
5. "Trigger the first build now" is on by default; after clicking "Finish", one main build runs immediately on the default branch.

After onboarding you land in the application detail. The person who onboarded becomes the application's owner, and the generated pipeline is the application's "main build" pipeline, named after the application.

The wizard only records the deployment method and a few fields; after onboarding, complete the configuration under [environment binding](#env-binding) in the application detail:

| Method picked in the wizard | Fillable in the wizard                          | To complete after onboarding                                                                   |
| --------------------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Set image                   | Workload type, workload name, container name    | Nothing                                                                                        |
| Manifest directory          | Manifest directory, empty = `deploy`            | Nothing                                                                                        |
| Helm                        | Chart directory (empty = `chart`), Release name | Needed when using a Chart from a Helm repository, the image key, or a values override          |
| Form-generated manifest     | None                                            | Every form item — replicas, ports, etc. — must be filled and saved, or the first release fails |
| Host (job template)         | None                                            | Open the settings and save once                                                                |

At onboarding the platform creates a webhook on the code platform automatically. The "Webhook" column of the application list and the header of the application detail show its state:

| State        | Meaning                                                                          | What to do                                                                                |
| ------------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Connected    | Created automatically, or a delivery from a manually configured webhook received | Nothing to do                                                                             |
| Pending      | Not yet created automatically                                                    | Configure by hand                                                                         |
| Manual setup | The token lacks permission to create it automatically                            | Configure by hand; the wizard ends with a "webhook needs manual setup" notice and the URL |
| Failed       | Automatic creation failed                                                        | Configure by hand                                                                         |

Manual configuration: add one webhook in the webhook settings of the repository on the code platform, with the code source's "Delivery URL" as the URL and the code source's "Webhook secret" as the secret, and the push, tag, merge request and comment events checked. It triggers right after; the state turns "Connected" once the platform receives the first delivery.

Common errors:

- "The application name already exists in the project": pick another name.
- The wizard fails while creating the pipeline or triggering the first build: the application itself is already created and not rolled back — find it in the application list and continue there instead of onboarding again.
- "The pipeline definition is invalid": go back to step 2 and fix the definition.

## Application list and detail {#app-detail}

[Applications](/cicd/app) is a table listing the applications of the projects you have a level on, filterable by keyword (name, repository, description) and project, or with "Owned by me" on. Each row shows the name (project and kind below), repository (code source, default branch and subdirectory below), owner, webhook state, "Last build" and whether it is enabled. Click the application name or "View" to open the detail.

The detail header shows the kind, project, webhook state, repository, owner, registry and last build, with three actions on the right:

- "Run build": runs the main build pipeline on the default branch and jumps to that run. Requires the "Run pipeline" permission and the "Develop" level.
- "Edit": see editing below.
- "Delete" under "More": see deleting below.

Below are five tabs:

- "Environments": one column per environment of the project, ordered by environment order, see [Environments tab](#app-envs).
- "Versions": versions registered by builds. Each row is the version name (with "Signed" and SBOM markers), branch or tag and commit, the run that built it, the image, the environments "Deployed to" ("Not deployed" when never released) and "Reports" (test and failed counts, coverage, critical and high vulnerability counts). You can "Release" to an environment from here, or view the [Provenance](#provenance).
- "Pipelines": this application's pipelines, with the "Main build" marker on the main build.
- "Runs" and "Releases": this application's runs and releases; click to open their details.

### Environments tab {#app-envs}

One column per environment. An unbound environment shows "No deployment binding yet" and "Bind"; a bound one shows:

| Content             | Description                                                                                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Current version"   | Version, initiator and time of the last successful release; "Never released" when there is none                                                                         |
| Release in progress | When an unfinished release exists, its status and version; click to open the release detail                                                                             |
| "Deployment method" | The bound deployment method; "Config pending" means the binding changed and has not been applied to the cluster; "Approval required" means releases need approval first |
| "Deployment target" | The environment's cluster and namespace                                                                                                                                 |
| Lock marker         | The environment is locked; hover for the locker and reason                                                                                                              |
| "Drift"             | The image actually running in the cluster differs from the current version; hover for "Expected image", "Actual image" and "Checked at"                                 |

At the bottom of each column are "Release" and "Roll back" ("Roll back" only after the environment has been released), and under "More": "Settings", "Lock environment" or "Unlock environment", and "Unbind".

Drift detection: once any environment has been released, "Check drift" appears in the top right of the tab; clicking it compares the image currently released to each environment with what the cluster actually runs, and reports how many environments were checked and how many drifted. The background also checks automatically every 10 minutes; when an environment goes from no drift to drift, the application owner is notified. Reading the cluster uses the application owner's identity; on failure the previous verdict is kept, with the reason in the hover. The GitOps method does no drift detection.

### Edit and delete an application {#app-edit}

Editing an application requires the "Edit application / env bindings" permission plus at least the "Develop" level on the project, or that you are the application's owner. Project, code source and repository cannot change after creation; the other fields:

| Field           | Description                                                                                                                                               |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name            | Same rules as onboarding, unique within the project                                                                                                       |
| Kind            | "Container service", "Static site", "Host application" or "Artifact only"; the difference is in [Host applications and artifact-only apps](#host-app)     |
| Default branch  | Required. "Run build" and the first build use it; protected credentials are injected only into runs it and tags trigger                                   |
| Subdirectory    | The application's subdirectory in the repository; empty means the repository root. When set, pushes with no change inside it do not trigger               |
| Owner           | Automatically triggered runs and auto-deployments execute as the owner; permissions and data scope are checked against them. Empty = the current operator |
| Registry        | Built images are pushed here; picking none means build without push                                                                                       |
| Image path      | Excludes the registry address and tag; empty = `<project code>/<application name>`                                                                        |
| "CMDB resource" | Related CMDB resource ID, optional. Incident change correlation finds this application's releases by it                                                   |
| Description     | At most 255 characters                                                                                                                                    |
| Enabled         | When off, automatic triggers are no longer accepted and webhook deliveries are recorded as skipped                                                        |
| Variables       | Variables injected into jobs at build time, see [Variables](#variables)                                                                                   |

The owner must be an enabled user with the "Run pipeline" permission, otherwise saving is refused. The owner must also have at least the "Develop" level on the project: saving does not check this, but with a lower level automatic triggers are skipped and the webhook delivery's reason is "The owner lacks permission to run pipelines in the project". When two people edit at once, whoever saves later is told "The record was modified by someone else, refresh and retry".

Deleting an application (requires the "Delete application" permission and the "Develop" level) also deletes its pipelines and environment bindings and cancels unfinished runs and releases; workloads in the cluster are left as they are, and run and release records are kept for the retention period. The webhook on the code platform is not deleted — remove it there manually when no longer needed.

### Provenance {#provenance}

Click "Provenance" on a version in the "Versions" tab and the drawer lists where this version came from:

- "Version", "Build", "Source": the image digest, the run and runner that built it, the repository URL and commit, and whether the built reference is a "Protected ref".
- "Signature": whether signed, whether the signature's digest matches the version digest, the public key fingerprint, the signing credential and the signing time. Without a signature you are told to add `builtin/sign@1` to the pipeline.
- SBOM: format, component count and the matching run artifact. Artifacts are kept for 7 days; afterwards it shows the artifact was already cleaned up.
- "Deployments": which environments this version has been released to.
- "Verification commands": cosign commands to verify the image signature and provenance; bring your own public key file.

"Download statement" produces a copy generated from recorded facts, without a signature; the signed provenance is attached to the image in the registry by the signing step. The "Signed" and SBOM markers next to the version name come from the same data. How to produce them in a pipeline is in [Supply chain: SBOM and image signing](cicd-pipeline.md#supply-chain). When the "Supply chain" feature flag is off, this page says the feature is off.

### Environment binding {#env-binding}

Click "Bind" on an environment column, or "Settings" under "More" (requires the "Edit application / env bindings" permission and at least the "Develop" level on the project, or that you are the application's owner), and pick the "Deployment method":

| Deployment method              | Description                                                                                                                                                                                        |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Set image                      | Updates the image of an existing workload in the cluster. Pick the "Workload type", fill "Workload name" and "Container name"; empty defaults to the application name and the first container      |
| Manifest directory             | Fill the "Manifest directory" in the repository; at release the `${IMAGE}` and other variables are rendered and applied to the cluster                                                             |
| Helm                           | Pick a "Helm repository" and fill "Chart name" and "Chart version", or fill the in-repository "Chart directory" — one of the two; then "Release name", "Image key" and "Values override"           |
| Form-generated manifest        | Fill replicas, ports, resources, health check path and environment variables; the platform generates the Deployment and Service. Optional "Release strategy": rolling update, canary or blue-green |
| Host (job template)            | Only for host applications with host targets on the environment; the release executes the job template of the environment's host targets                                                           |
| GitOps (commit to config repo) | At release the image is committed to the config repository and synced by Argo CD or Flux in the cluster; the platform never writes to the cluster directly                                         |

Fields of each method:

- Set image: the workload type can be Deployment, StatefulSet, DaemonSet, CronJob or Rollout. The workload must already exist in the target namespace; the platform does not create it.
- Manifest directory: the directory lives in the application's code repository; at release its files are read at the commit matching the version.
- Helm: picking a "Helm repository" makes "Chart name" required and "Chart version" optional; filling a "Chart directory" disables the first three fields. Helm repositories are registered in the container platform, see [Prepare a Helm repository](k8s-app.md#repo). The "Chart directory" is a directory of the application's code repository, must contain Chart.yaml, at most 200 files and 2 MiB in total. The "Image key" is the parent key of the image in values (e.g. `image`); repository and tag are injected under it at release. An empty "Release name" defaults to the application name. The first release installs; later ones upgrade.
- Form-generated manifest:

| Form item                       | Required | Range and default                                                                        |
| ------------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| Replicas                        | Yes      | 1 to 50, default 1                                                                       |
| Service type                    | No       | ClusterIP or NodePort, default ClusterIP                                                 |
| Service port                    | Yes      | 1 to 65535, default 80                                                                   |
| Container port                  | No       | Empty = the Service port                                                                 |
| CPU, memory                     | No       | e.g. `500m`, `256Mi`; requests equal limits; empty = unlimited                           |
| Health check path               | No       | HTTP path for the readiness and liveness probes; empty adds no probe                     |
| Container environment variables | No       | Values may contain `${IMAGE}` `${VERSION}` `${APP}` `${ENV}` `${PROJECT}` `${NAMESPACE}` |

The generated workload and Service are both named after the application, labeled `app=<application name>`.

Things to note:

- Saving only changes the configuration in the platform, never the cluster. When the environment has been released before, the changed binding is marked "Config pending" and reaches the cluster only through a release or a "Config only" release; a rollback does not carry the new configuration — it uses the configuration as it was at the release being rolled back to.
- Canary, blue-green and the Rollout workload type require Argo Rollouts installed in the target cluster, otherwise "Argo Rollouts is not installed in the target cluster".
- When the GitOps config repo is not the application's own code repository, saving requires the "Bind external config repo" permission.
- After "Unbind", the environment can no longer be released to; workloads in the cluster are left as they are.
- The binding's "Variables" apply only to releases of this environment, overriding the environment's same-named variables, see [Variables](#variables).

### Canary and blue-green {#rollout}

Canary and blue-green build on Argo Rollouts and come in two usages:

- Deployment method "Form-generated manifest" with "Release strategy" set to canary or blue-green; the platform generates a Rollout instead of a Deployment.
- Deployment method "Set image" with the workload type Rollout. The strategy and steps then live on the Rollout object already in the cluster; the platform only updates the image and offers promote and abort in the release detail.

Preconditions: Argo Rollouts is installed in the target cluster and the "Canary / blue-green" feature flag is not off.

Canary configuration:

1. Under "Canary steps" click "Add step"; each step is "Set traffic" (1 to 100) or "Pause" (0 to 86400 seconds). A pause of 0 waits for manual promotion. At most 20 steps.
2. Left empty, the default steps apply: 20% → wait for manual promotion → 50% → pause 60 seconds → 100%.

Canary scales replicas proportionally without traffic routing: 20% traffic means roughly 20% of the replicas run the new version; with few replicas the ratio is approximate.

Blue-green configuration:

- "Auto promotion": switches traffic automatically once the new version is ready; when off, it waits for someone to promote.
- "Preview Service": another Service pointing at the new version, named "application name-preview", for verification before the switch.

Blue-green switches after the whole new version is ready; the old version keeps serving until then.

Once the release starts, a "Canary progress" card appears in the release detail showing each target's stage, current step, ready replicas and new-version traffic. When it pauses at a step waiting for manual promotion the initiator is notified, and the card offers (after 24 hours with no promotion the platform aborts automatically and the release fails):

- "Promote": move to the next step.
- "Promote fully": skip the remaining steps; the new version takes all traffic at once.
- "Abort": every target returns to the stable version and the release fails.

These three actions require the "Promote canary / blue-green" or "Abort canary / blue-green" permission plus the level to release to that environment. When the target cluster has change approval on, the action turns into a change request that takes effect once executed. "The release cannot be promoted or aborted right now" means the release is not waiting for a promotion.

> [!WARNING]
> When an existing application switches between Deployment and Rollout, the old object is not deleted automatically — clean it up in the container platform by hand, otherwise two sets of replicas exist at once.

### GitOps deploy {#gitops}

Under the GitOps method, a release commits the image to the config repository, which Argo CD or Flux in the cluster syncs; the platform never writes to the cluster directly.

Preconditions:

- The environment has at least one Kubernetes target, otherwise the option shows "The environment has no K8s targets".
- The code source of the config repository is connected, its access token can write to the repository, and it can push straight to the target branch.
- The target branch and the files to modify already exist.
- The "GitOps deploy" feature flag is not off.
- When the config repository is not the application's own code repository, you need the "Bind external config repo" permission (super administrators excepted), otherwise saving reports "The config repo is not the app's own repository. Saving needs an administrator or the 'Bind external config repo' permission". The reason: commits use the code source's token, not your personal identity.

After setting "Deployment method" to "GitOps (commit to config repo)" in the environment binding, fill in:

1. "Config repo code source": may differ from the application's own code source.
2. "Config repository" and "Target branch", both required.
3. "Update method", one of three:

| Update method      | Fields to fill                                                                                                                                                                                                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kustomize (images) | "File path" (the kustomization file); "Image name" is the `images[].name` to match, defaulting to the registry address, appended when nothing matches; "Pin by" Auto (digest when available), Digest or Tag                                                                                  |
| YAML path          | "File path"; "Field path" is the dot path to a scalar, sequences by index, e.g. `spec.template.spec.containers.0.image`, and must already exist; "Value written" is the full image reference, tag only or digest only; for multi-document files, "Document index" picks the document, from 0 |
| Helm values        | "File path" (the values file); "Write method" is "Image map key" (e.g. `image`, writing repository and tag under it) or "Tag key" (a single key holding only the tag, e.g. `app.image.tag`)                                                                                                  |

4. The "File path" may use `${ENV}` `${APP}` `${NAMESPACE}` `${PROJECT}` `${VERSION}`. When several targets of one environment expand to the same file, only one commit is made.
5. The "Commit message" is optional, at most 500 characters, may contain release variables; empty uses the default message (application, version, environment and release ID). The releaser's display name is recorded in the Released-by trailer of the commit message.
6. "Wait for sync": when on, also pick the "Workload type" (Deployment, StatefulSet or DaemonSet) and fill the "Workload name"; after the commit, the release succeeds only once the workloads on every target of the environment run the new image and are ready. When off, a successful commit means a successful release.

The release preview lists every file to modify and the change. A file already at the target content is marked "No change" and produces no commit in this release; a file or field path that cannot be read is marked "Cannot preview" — fix the configuration first. After the release finishes, "Config repo commits" in the release detail lists the commits produced.

A rollback is likewise one more commit to the config repository. No drift detection is done in this method.

### Host applications and artifact-only apps {#host-app}

Applications of the kind "Host application" are not deployed to a cluster; the built artifact is handed to a job template of the Job Center. The whole chain:

1. Have the pipeline register an artifact version. When the run builds no image but a successful job outputs `ARTIFACT` (the artifact name, starting with a letter or digit, letters, digits, dots, underscores and hyphens only, at most 64 characters) and `ARTIFACT_SHA256` (the artifact's sha256, 64 lowercase hex characters), the platform registers it as a version. The current version's "Upload artifact" step does not write these two outputs automatically — write them yourself in a script step, as in the example below.
2. Set the environment's deployment target to a host target: pick the "Job template" and fill the parameter mapping, passing `${ARTIFACT}` (artifact name), `${ARTIFACT_SHA256}` (the artifact's sha256), `${VERSION}` and so on to the template's parameters. The host list and execution script are defined in the job template.
3. Set the application's deployment method for that environment to "Host (job template)". Selectable only for host applications with host targets on the environment; otherwise the option reads "Host applications with host targets on the environment only".
4. At release the platform submits one job per host target of the environment and waits; a successful job means a successful release. The job is submitted as the initiator, who therefore needs permission to execute that job template.

```yaml
jobs:
  package:
    stage: package
    image: alpine:3.20
    steps:
      - name: Package
        run: tar -czf app.tgz dist/
      - name: Register artifact
        run: |
          echo "ARTIFACT=app.tgz" >> "$REBORN_OUTPUT"
          echo "ARTIFACT_SHA256=$(sha256sum app.tgz | cut -d' ' -f1)" >> "$REBORN_OUTPUT"
```

Things to note:

- Artifacts produced by "Upload artifact" are kept in the platform for 7 days only, at most 1 GiB each, and the platform does not deliver them to hosts for the job template. To keep them long term or fetch them on a host, push the output to your own artifact repository in the pipeline and pass its address to the template through the parameter mapping.
- Host targets have no namespace. Alert-triggered auto rollback can only attribute alerts to the application through the `app=<application name>` label.
- The "Host (job template)" deployment method is open only to applications of the kind "Host application"; "Artifact only" applications can build and register versions but cannot deploy this way.

A "Static site" deploys exactly like a "Container service": the image is built and deployed to the cluster the same way.

### Lock an environment {#lock}

When you do not want an environment overwritten during joint debugging, lock it. The lock sits on the environment and applies to every application in the project.

- Lock: click "Lock environment" under "More" on the environment column of the application detail; the reason is optional (recommended, at most 255 characters). Requires the "Lock / unlock environment" permission and at least the "Develop" level on the project; production-class environments require the "Admin" level.
- While locked: releases, rollbacks, config-only releases and release train submissions to this environment are all refused, showing the locker and reason; auto rollback does not start either. Releases already in progress before the lock are unaffected.
- Unlock: click "Unlock environment" and confirm. Only the locker or an "Admin"-level user can unlock.
- With an insufficient level, "Lock environment" and "Unlock environment" are greyed out; hover shows the level required. An environment locked by someone else cannot be locked again.

## Releases and rollbacks {#release}

Releasing requires the "Release / rollback" permission and at least the "Develop" level on the project; releasing to production-class environments requires at least "Release". On an environment above your level the "Release" and "Roll back" buttons are greyed out — hover shows the level required, and the environment is not listed under "Release" in the "Versions" tab either. The buttons are likewise grey when the environment is locked or a release is already in progress.

Before releasing, confirm:

- The application is bound to this environment and the binding's configuration is complete.
- There is a releasable version (a run succeeded and registered a version).
- You have the container platform data scope of the target cluster and namespace, see [Data scope](k8s-overview.md#data-scope). Deployment executes as you through the container platform.

Steps:

1. On the "Environments" tab of the application detail, click "Release" on the target environment; or click "Release" on a version in the "Versions" tab.
2. Pick the type at the top of the dialog; the last two require the environment to have been released before:

   | Type          | What to pick                                                                                 | Which configuration                                              |
   | ------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
   | "Release"     | The version to release (the most recent 50 listed)                                           | The current environment binding and settings                     |
   | "Rollback"    | The past release to roll back to, the most recent 20 successful ones (excluding the current) | The configuration at that release, without later binding changes |
   | "Config only" | Nothing to pick; the version stays the current one                                           | The current environment binding and settings                     |

3. Review the preview: cluster, namespace, workload and image change of every deployment target. The preview also tells whether the environment is locked, whether the promotion order is satisfied, whether approval is required, whether the target cluster shows "Cluster requires change approval", and "The environment binding configuration differs from the last release and is applied as well".
4. Once it says "Preview ready", click "Start". A locked environment, a failed preview or an unsatisfied promotion order (without the skip box checked) prevents starting.

After starting you land in the release detail; the progress runs "Approval" (only when the environment requires it), "Queued", "Deploy & observe", "Done". The release is actually executed by the project's "release pipeline", deploying as the initiator through the container platform — "Release pipeline" under the detail shows the job graph and logs. When the cluster has change approval on, the release turns into a change request, openable as "Change requests" in the detail, see [Change approval](k8s-governance.md#approval). The detail also links "Approval ticket", "Release run", "Config repo commits" and "Release train"; a failed release shows the reason.

An application can have only one release in progress per environment at a time (pending approval counts); starting another reports "A release is already in progress for this application and environment".

### Release statuses {#release-status}

| Status           | Meaning                                                                                                             | Becomes                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Pending approval | The approval ticket is created, waiting for approval                                                                | Approved → "Running"; rejected or the flow terminated → "Rejected"; withdrawn → "Cancelled" |
| Queued           | Started, waiting to execute                                                                                         | "Running"                                                                                   |
| Running          | The release pipeline is deploying and watching readiness, or paused between batches or waiting for manual promotion | "Succeeded", "Failed" or "Cancelled"                                                        |
| Succeeded        | Deployment finished; this release becomes the environment's "Current version"                                       | Final                                                                                       |
| Failed           | The release run failed, or a canary was aborted                                                                     | Final; with auto rollback on, a rollback may follow                                         |
| Rejected         | The approval was rejected or terminated, nobody actually approved, or the approved release was blocked by a policy  | Final                                                                                       |
| Cancelled        | Cancelled by someone, or the approval ticket was withdrawn                                                          | Final                                                                                       |

A release in a final state can no longer be operated on; to release again, start a new one.

### Release approval {#release-approval}

When the environment has "Approval required" on, starting a release creates a ticket in the initiator's name from the environment's "Approval ticket template"; the release waits in "Pending approval", and "Approval ticket" in the detail opens to show the progress.

- Once approved the release starts automatically; nothing more to do.
- The initiator cannot approve their own release; when nobody other than the initiator actually approved in the flow (for example an approval node was skipped automatically or auto-agreed on timeout), the release is recorded as "Rejected".
- At approval time release windows, freeze periods and other policies are re-evaluated; a blocked release is recorded as "Rejected" with the hit policy as the reason.
- The environment's configuration is not re-read during approval: the release uses the configuration from when it started.
- A policy can exempt rollbacks from approval, see [Delivery policies](cicd-ops.md#policy).
- Releases inside a release train are not approved individually; the whole train is approved once.

The promotion check applies to the "Release" type only; rollbacks and config-only releases are not checked. When the promotion order is not satisfied, the preview shows "Promotion order not satisfied" and the missing environments; only holders of the "Data scope" permission see "I confirm skipping the promotion check (audited)" — checking it allows starting, while everyone else must release to the previous environment first.

### Cancel, continue and promote {#release-actions}

These actions can also appear in the release detail. Besides the button permissions they require the level to release to that environment; cancel and continue-next-batch do not require a level from the release's initiator:

- "Cancel release" (requires the "Cancel release" permission): shows while the release is unfinished. When pending approval it withdraws the ticket; when queued or running it cancels the release run.
- "Continue next batch" (requires the "Resume batched release" permission): with "Pause between batches" on for the environment, each completed batch stops the release and notifies the initiator; the detail says "Current batch finished; waiting for confirmation to deploy the next batch of targets", and after confirmation the same image is applied to the next batch of targets. The wait between batches never times out and continues on its own.
- "Promote", "Promote fully" and "Abort" in the "Canary progress" card (require the "Promote canary / blue-green" and "Abort canary / blue-green" permissions): see [Canary and blue-green](#rollout).

> [!WARNING]
> Cancelling a running release does not revert changes already applied to the cluster; to recover, start a "Rollback" again. The exception is a canary or blue-green release halfway through: on cancellation the platform aborts it as best it can, returning every target to the stable version.

Common refusal reasons are in [The release button is greyed out or the release is refused](cicd-ops.md#faq-release).

### Release records {#release-list}

The "Releases" tab of [Releases](/cicd/release) lists every release in the projects you have a level on, newest first, filterable by project, status (multi-select) and time range. Each row shows application and type, environment, version ("from …" below is the environment's version before the release), status (canary and blue-green releases add a stage marker), trigger, initiator, creation time and end time. Releases inside a release train carry a "Train · batch N" marker that opens the train. Click the application name to open the release detail.

Releases whose trigger is "Manual" were started by a person on a page. Releases started by a deploy action in a pipeline keep that run's trigger, with the application owner as initiator; releases started by a comment command have the trigger "Merge request" and the initiator is the platform account bound to the commenter.

### Automatic rollback {#auto-rollback}

When the environment has auto rollback configured, the platform starts a rollback as the original releaser in the two cases below, returning to the most recent successful release before it:

- The "Release" or "Config only" failed, and at least one target had been written. Failures that touched no target, rejections and cancellations by a person do not roll back.
- With "On release failure or alert" selected: within the watch window after a successful release, an alert that was newly triggered after the release, is critical or fatal, and can be attributed to this application. Attribution is by the alert's labels: `namespace` equals a release target's namespace with the workload label equal to the workload name, or an `app=<application name>` label.

An automatically started rollback follows the normal rollback flow and is still subject to levels, policies, approval and environment locks; when approval is required it waits in pending approval. When refused it is not retried; the reason is recorded on the original release and the original releaser and application owner are notified.

No automatic rollback happens for: the rollback release itself, releases inside a release train, canaries aborted by a person, no earlier successful release, a newer successful release in the environment since, a locked environment, the platform in maintenance mode, or the "Auto rollback" feature flag off.

The release detail shows "This release was rolled back automatically." or "This release is an automatic rollback of another release." with a link to the other side; during the watch window it shows "Watching alerts".

## Release trains {#train}

A release train bundles the releases of several applications to one environment into a single preview and a single approval, executed batch by batch. It lives in the "Release trains" tab of [Releases](/cicd/release).

Permissions needed:

- Every action on the page (create, edit, preview, submit, continue, cancel, roll back) requires the "Manage release trains" permission.
- Creating and editing also require the "Release / rollback" permission and the level to release to the target environment ("Develop" for non-production, "Release" for production).
- Submit, continue, cancel, roll back: the train's initiator can always act; others need the level to release to the target environment.
- When the "Release trains" feature flag is off, the tab and its entry are hidden.

The "Release trains" tab lists trains filterable by project and status (multi-select), or showing only yours. Each row shows the title, environment, status, "Batches" (which of how many), initiator, approval ticket and times.

Create and submit:

1. Click "New release train", pick the "Project" and "Environment", and fill the "Title" (required, at most 128 characters) and a description (at most 1024 characters). Project and environment cannot change after saving.
2. Under "Release items" click "Add application" and pick an application, a version and a batch number (1 to 50, default 1) for each item. An application can appear only once and must already be bound to the environment; at least one and at most 50 items.
3. Turn on "Pause between batches" when each batch needs confirmation.
4. After saving you return to the list with the train in "Draft". Click the title to open the train detail, click "Preview" to check each item's targets and image changes, then "Submit". Only drafts can be edited, previewed and submitted.

The preview reuses the single-application release preview item by item; a problematic item (for example an unsatisfied promotion order or a policy block) shows its reason on that item. When the environment requires approval you are told one ticket is created for the whole train; a locked environment shows the locker and reason.

After submission:

- With approval required, exactly one approval ticket is created for the whole train and the status is "Pending approval"; it starts automatically once approved. Otherwise batch 1 starts at once. The initiator cannot approve their own train. A locked environment cannot be submitted.
- Each item is a release started under the train initiator's identity and is not approved individually, but promotion order, policies, environment locks and the other rules apply as usual. There is no way to skip the promotion check inside a train; refused items are recorded as failed.
- Items of one batch run in parallel; batches run one after another. When an item in a batch fails, the other still-running releases of the batch are cancelled, later batches do not run, and the train ends "Failed".
- With "Pause between batches" on, each finished batch turns the status to "Paused between batches" and notifies the initiator; click "Continue next batch" to move on.

The train detail lists items by batch; each item shows the application, version, the release's status and errors — click "View release" to open the release detail.

### Release train statuses {#train-status}

| Status                 | Meaning                                                              | Actions available                             | Becomes                                                                                     |
| ---------------------- | -------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Draft                  | Saved, not yet submitted                                             | Edit, "Preview", "Submit"                     | "Pending approval" or "Running"                                                             |
| Pending approval       | The approval ticket is created                                       | "Cancel release train" (withdraw the ticket)  | Approved → "Running"; rejected or the flow terminated → "Rejected"; withdrawn → "Cancelled" |
| Running                | Executing batch by batch                                             | "Cancel release train"                        | "Paused between batches", "Succeeded", "Failed" or "Cancelled"                              |
| Paused between batches | A batch finished, waiting for confirmation                           | "Continue next batch", "Cancel release train" | "Running" or "Cancelled"                                                                    |
| Succeeded              | Every item of every batch released successfully                      | "Roll back"                                   | Final                                                                                       |
| Failed                 | An item failed and later batches did not run                         | "Roll back"                                   | Final                                                                                       |
| Cancelled              | Cancelled, or the approval ticket was withdrawn                      | None                                          | Final                                                                                       |
| Rejected               | The approval was rejected or terminated, or nobody actually approved | None                                          | Final                                                                                       |

"Cancel release train" cancels in-progress releases as best it can; completed items are not rolled back automatically.

"Roll back" creates rollback releases one by one for the successfully released items, in descending batch order, back to each application's release before this train, started under the identity of whoever clicked "Roll back", each going through the release flow (approval included). When an application had no successful release before, or the rollback is refused, no rollback release is created for that item and the reason is listed in the result.

Releases inside a release train carry the "Train · batch N" marker in the release records and never trigger automatic rollback.
