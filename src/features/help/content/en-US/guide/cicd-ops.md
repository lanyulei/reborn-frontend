# Runners and operations

This page is for CI/CD administrators: how to install, register and maintain runners; how to use the overview to watch platform health, toggle features and enter maintenance mode; how to constrain runs and releases with delivery policies; and how to read the statistics. It ends with the FAQ. For concepts and the overall flow see the [CI/CD overview](cicd-overview.md).

The pages on this document live under [Administration](/cicd/admin) as tabs. Runners, the overview, template versions, and policies scoped globally or by environment class only need button permissions, not a project level; project-scoped policies and exemptions additionally require the "Admin" level on the project, see [What the levels allow](cicd-overview.md#levels).

## Runners {#runner}

Script jobs of pipelines run on runners. Runners are maintained in [Runners](/cicd/runner). A runner connects to the delivery engine on its own to claim jobs; the engine never connects back. Runners do not touch the database and store no credentials.

There are two executors:

| Executor   | How jobs run                                                      | What the host needs                                                        | Limits                                                                                                                                   |
| ---------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Docker     | One container per step, shared workspace, private network per job | docker (or podman) and git                                                 | None                                                                                                                                     |
| Kubernetes | The runner program runs in the cluster, one Pod per job           | An in-cluster ServiceAccount with the permissions below; docker not needed | Builtin steps support code checkout only; failed jobs keep no workspace and there is no debug terminal; step images must carry `/bin/sh` |

A job that does not specify an "Executor" but uses a builtin step other than checkout is automatically restricted to Docker runners, so both kinds can coexist; only jobs that explicitly set the "Executor" to Kubernetes fail on those steps.

### Register a runner {#runner-create}

1. Click "Register runner" (requires the "Register runner" permission).
2. Fill the "Name" (at most 64 characters, unique among runners), and as needed:
   - "Zone": jobs that specify a "Zone" are dispatched only to runners in the same zone, e.g. `cn-east`. Starts with a letter or digit; letters, digits, dots, underscores and hyphens only; at most 64 characters.
   - "Labels": a job is dispatched only when every "Runner labels" it requires is present in the runner's labels, e.g. `docker`, `arm64`. At most 20, starting with a lowercase letter or digit; lowercase letters, digits, dots, underscores and hyphens only.
   - "Scope": a runner with a project selected claims only that project's jobs; empty means "Global".
3. After saving, a dialog shows the runner token and the start command. The token is shown in plaintext only once; save it immediately.
4. Start the runner program on the host following [Install and start a runner](#runner-install).

The start command in the dialog is the manual form:

```bash
export REBORN_CICD_RUNNER_TOKEN=<runner token>
export REBORN_CICD_RUNNER_ENGINE_URL=https://<engine>:8081
export REBORN_CICD_RUNNER_WORK_DIR=/var/lib/reborn-cicd
SERVER_ROLES=runner ./cicd -conf configs
```

Replace `<engine>` with the delivery engine address the runner can reach. After startup the row in the list changes from "Never connected" to "Online"; the "Executor", "Hostname", "Version" and capacity are reported by the runner.

### Install and start a runner {#runner-install}

The runner and the delivery engine are the same program, `cicd`; `SERVER_ROLES` picks the role: `engine` for the engine, `runner` for a runner. The program and its `configs` directory ship in the platform's installation package. There are two ways to install: the install script as a systemd service (recommended), or manual startup with environment variables.

Before you start:

- The delivery engine is running and the runner host can reach the engine's node protocol port (8081 by default).
- Docker executor: the host has docker (or podman) and git, and the user running the runner can use docker.
- The host can reach the code platforms and the image registries.
- Prepare a working directory whose path contains no spaces, quotes, backslashes, colons or commas.

To install with the install script (root and systemd required), run in the unpacked package directory:

```bash
export REBORN_AGENT_TOKEN='<runner token>'
deploy/install.sh agent cicd-runner --engine-url https://<engine>:8081
```

The token can also be passed with `--token`; using the environment variable keeps it out of the command history. The script:

- Installs the program and configuration under `/opt/reborn/agents/cicd-runner/` and writes the environment variables into `/etc/reborn/cicd-runner.env`.
- Registers and starts the systemd service `reborn-cicd-runner` running as the `reborn` user; adds that user to the docker group when the machine has one.
- Defaults the working directory to `/var/lib/reborn/cicd-runner`, with the health check listening on `127.0.0.1:8082`, which does not clash with an engine on the same machine.

| Option         | Meaning                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------- |
| `--engine-url` | Required, the engine's node protocol address                                                |
| `--token`      | The runner token; defaults to the environment variable `REBORN_AGENT_TOKEN`                 |
| `--work-dir`   | Working directory, default `/var/lib/reborn/cicd-runner`                                    |
| `--version`    | Download and install a specific package version. The runner version must match the platform |
| `--package`    | Use a local package (directory or archive); default is the package the script lives in      |

After installation check the status with `systemctl status reborn-cicd-runner` and the logs with `journalctl -u reborn-cicd-runner -f`. To change the configuration, edit the environment file or `/opt/reborn/agents/cicd-runner/configs/config.yaml`, then `systemctl restart reborn-cicd-runner`.

> [!NOTE]
> The script's `--ca-file` has no effect on runners. When the engine uses a self-signed certificate, set `runner.ca_file` in the runner's `configs/config.yaml`.

For manual startup the runner is configured with environment variables:

| Environment variable                | Required | Meaning                                                                                    |
| ----------------------------------- | -------- | ------------------------------------------------------------------------------------------ |
| `REBORN_CICD_RUNNER_TOKEN`          | Yes      | The runner token from registration                                                         |
| `REBORN_CICD_RUNNER_ENGINE_URL`     | Yes      | The engine's node protocol address, starting with `http://` or `https://`                  |
| `REBORN_CICD_RUNNER_WORK_DIR`       | Yes      | Working directory holding the job workspaces; one directory serves one runner process only |
| `REBORN_CICD_RUNNER_EXECUTOR`       | No       | `docker` (default) or `kubernetes`                                                         |
| `REBORN_CICD_RUNNER_K8S_NAMESPACE`  | No       | Namespace for job Pods of the Kubernetes executor; empty = the runner's own namespace      |
| `REBORN_CICD_RUNNER_K8S_KUBECONFIG` | No       | kubeconfig for the Kubernetes executor; empty = in-cluster identity                        |
| `REBORN_SERVER_HTTP_ADDR`           | No       | Health-check listen address of the runner, default `0.0.0.0:8080`                          |

With the environment set, start it by running the last line from the dialog in the program's directory. When the runner and the engine share a machine, the two health-check ports clash — give the runner another port with `REBORN_SERVER_HTTP_ADDR`, otherwise the process started second fails to start. The engine-side environment variables are in the [Configuration reference](../ops/configuration.md).

After startup, check:

1. The row in [Runners](/cicd/runner) turns "Online", with "Executor", "Hostname" and "Version" filled.
2. Run a pipeline with a single script step and confirm the job was claimed by this runner (the job card shows the runner name).

Common errors:

- Stuck at "Never connected": check that the engine address is reachable from the runner and that the token is complete (of the form `<runner ID>.<secret>`). When the engine uses a self-signed certificate, point the runner at the CA file (`runner.ca_file`).
- Exits at startup reporting the port is in use: an engine or another runner is on the same machine — change `REBORN_SERVER_HTTP_ADDR`.
- Jobs fail at checkout or image pull: the runner cannot reach the code platform or the registry. Checkout uses an isolated git environment and does not read the host's git configuration, proxies or credential helpers.

### Runner configuration keys {#runner-config}

The remaining options live in the `runner` section of the runner's `configs/config.yaml`; restart the runner to apply:

| Key                      | Default       | Meaning                                                                                  |
| ------------------------ | ------------- | ---------------------------------------------------------------------------------------- |
| `capacity`               | 2             | Concurrently executing jobs, the capacity behind "Load" in the list                      |
| `labels`                 | `[docker]`    | Labels the runner brings; with none written, the executor name is used                   |
| `ca_file`                | empty         | CA file for verifying the engine certificate                                             |
| `insecure_skip_verify`   | false         | Skip engine certificate verification; testing only                                       |
| `poll_interval`          | 2s            | Polling interval for claiming jobs                                                       |
| `heartbeat_interval`     | 10s           | Heartbeat interval                                                                       |
| `cancel_grace`           | 30s           | Grace period given to a step on cancel or timeout                                        |
| `drain_timeout`          | 600s          | Longest wait for in-flight jobs when the runner stops                                    |
| `default_image`          | `alpine:3.20` | Image used when a job sets none                                                          |
| `allow_privileged_build` | true          | Whether build-image steps are allowed                                                    |
| `network_mode`           | `bridge`      | Network of step containers, `bridge` or `host`                                           |
| `pull_policy`            | `always`      | `always` pulls every time; `if-not-present` keeps a local copy, good for offline runners |
| `debug_retention`        | 3600s         | How long failed jobs' workspaces are kept for the debug terminal; 0 disables             |
| `executor`               | `docker`      | The executor                                                                             |
| `docker`                 | `docker`      | Path of the docker executable; change this for podman                                    |
| `git`                    | `git`         | Path of the git executable                                                               |

With `pull_policy` `always`, when the registry is temporarily unavailable but the image exists locally, the runner warns and proceeds with the local copy.

When a runner is lost for more than 60 seconds (the engine's job lease), its jobs are marked "Unknown". Jobs that failed because the image could not be pulled or the executor broke, with no step started yet, are retried once automatically on another runner.

### Kubernetes executor {#runner-k8s}

The runner program runs in the cluster as a Deployment with `REBORN_CICD_RUNNER_EXECUTOR` set to `kubernetes`; each job creates one Pod, deleted when the job ends. The runner's own ServiceAccount needs these permissions in the job namespace:

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: reborn-cicd-runner
  namespace: <job namespace>
rules:
  - apiGroups: [""]
    resources: [pods]
    verbs: [create, get, list, delete]
  - apiGroups: [""]
    resources: [pods/exec, pods/log]
    verbs: [create, get]
  - apiGroups: [""]
    resources: [secrets]
    verbs: [create, list, delete]
```

The `runner.kubernetes` section of `configs/config.yaml`:

| Key                  | Default             | Meaning                                                          |
| -------------------- | ------------------- | ---------------------------------------------------------------- |
| `namespace`          | empty               | Namespace for job Pods; empty = the runner's own namespace       |
| `kubeconfig`         | empty               | Empty = in-cluster identity                                      |
| `service_account`    | empty               | ServiceAccount used by job Pods; may carry no permissions at all |
| `image_pull_secrets` | empty               | Image pull credentials fixed for job Pods                        |
| `node_selector`      | empty               | Node selector for job Pods                                       |
| `git_image`          | `alpine/git:2.47.2` | Image used for code checkout                                     |
| `helper_image`       | `busybox:1.37`      | Image of the helper container                                    |

Things to note:

- Build image, cache, test report, coverage report, image scan, generate SBOM, sign image, upload artifact and download artifact cannot run on this executor. Jobs using them without an "Executor" set are dispatched to Docker runners automatically; setting the "Executor" to Kubernetes explicitly makes those steps fail — switch to container steps instead (e.g. build with a kaniko or buildkit image inside a step), or set the job's "Executor" back to Docker.
- A step timeout ends the whole Pod; later steps fail outright. Service containers have no health check — steps must wait for services themselves, and service names must be valid hostnames.
- `network_mode` and `allow_privileged_build` have no effect on this executor.
- When the "Kubernetes executor" feature flag is off, jobs that specify the "Executor" as Kubernetes are rejected.

### Day-to-day maintenance {#runner-maintain}

The list refreshes every 10 seconds and can be filtered by "Search" and "Scope". "Enabled" and "Maintenance" can be toggled right in the list (requires the "Edit runner" permission).

| Column                            | Meaning                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| "Status"                          | "Never connected": registered but never connected; "Online": heartbeat within 45 seconds; "Offline": no heartbeat for over 45 seconds |
| "Executor", "Hostname", "Version" | Executor, host machine and program version reported by the runner                                                                     |
| "Zone", "Labels", "Scope"         | Dispatch conditions filled at registration; "Scope" "Global" means available to every project                                         |
| "Load"                            | Running jobs / capacity                                                                                                               |
| "Last heartbeat"                  | Time of the last heartbeat; runners heartbeat every 10 seconds by default                                                             |
| "Maintenance", "Enabled"          | Two switches, see below                                                                                                               |

- Maintenance: with "Maintenance" on, the runner finishes its current jobs and claims no new ones. Use it before upgrading or restarting a runner.
- Disable: turning "Enabled" off asks for one confirmation. No new jobs are dispatched; running jobs finish normally.
- Edit: name, zone, labels, scope and description can be changed. Capacity and executor come from the runner's own configuration and are not edited on the page.
- "Reset token" (requires the "Reset runner token" permission): the old token is invalid immediately; the runner must be restarted with the new one.
- Delete (requires the "Delete runner" permission): the token is invalid immediately.

Steps to upgrade or restart a runner: turn on "Maintenance", wait for "Load" to reach zero, stop the runner process, replace the program, start it, confirm "Online", then turn "Maintenance" off. On the stop signal the runner waits for in-flight jobs to finish, at most `drain_timeout`.

> [!WARNING]
> When a runner is deleted, jobs executing on it are not taken over and are later marked "Unknown". Turn on "Maintenance" first and delete once the load is zero.

## Delivery overview {#overview}

[Overview](/cicd/overview) shows the platform's current condition and refreshes every 10 seconds.

| Metric                                    | Meaning                                                                                                                                                         |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Queued jobs                               | Jobs waiting for a runner, with how long the oldest has waited                                                                                                  |
| Running jobs, capacity in use             | Jobs executing and their share of total runner capacity                                                                                                         |
| Runners online                            | Online runners and total capacity                                                                                                                               |
| Queue wait (1h)                           | Average and P95 wait from queue to start for jobs started in the last hour                                                                                      |
| Unknown                                   | Jobs whose result could not be confirmed after a runner was lost                                                                                                |
| Runs (24h), infra failure rate (24h)      | Runs in the last 24 hours, and the share of jobs finished in the last 24 hours that failed for infrastructure reasons (image pull failures, lost runners, etc.) |
| Infra failures (24h)                      | Count of infrastructure-class failures among jobs finished in the last 24 hours, per job, not per run                                                           |
| Releases (24h), release success rate (7d) | Number of releases and their success ratio                                                                                                                      |
| Policy blocks (24h)                       | Times a delivery policy blocked an action in the last 24 hours                                                                                                  |

When the queue keeps growing while capacity in use is near full, runners are insufficient — add runners or raise their `capacity`.

### Maintenance mode {#maintenance}

Turn on maintenance mode before upgrading the delivery engine or maintaining the database:

1. Turn on the switch in the "Maintenance mode" card (requires the "Maintenance mode / probe" permission).
2. Fill "Reason (shown to users)" in the confirmation dialog and confirm.
3. Turn the switch off when maintenance ends; turning it off needs no confirmation.

While it is on:

- New triggers are rejected — manual, webhook, schedule and API triggers all fail with "CI/CD is in maintenance mode; new triggers are rejected".
- Runs in progress continue normally.
- Nothing rolls back automatically.
- The [Workbench](/cicd/workbench) and the top of the overview show the maintenance notice and your reason.

### Feature flags {#features}

The "Feature flags" card (requires the "Feature flags" permission; otherwise it says 'Requires the "Feature flags" permission') toggles features one by one; all are on by default. Turning one off asks for one confirmation; turning on does not. A disabled feature hides its entries and refuses related actions; existing data is kept and restored by enabling it again. When users see "This feature has been turned off by an administrator", check here.

| Flag                     | When off                                                                     |
| ------------------------ | ---------------------------------------------------------------------------- |
| Kubernetes executor      | Jobs that specify the "Executor" as Kubernetes are rejected                  |
| Policy governance        | No policy blocks or records anything                                         |
| Debug terminal           | "Debug" no longer appears in run details                                     |
| Form-generated manifests | The "Form-generated manifest" deployment method is unavailable               |
| Release trains           | The "Release trains" tab and its entry are hidden                            |
| AI assistant             | "Generate with AI" and "Analyze with AI" are unavailable                     |
| Platform probe           | The probe stops running; settings are kept                                   |
| Matrix jobs              | Pipelines with matrix jobs are rejected when a run is created                |
| Supply chain             | Generate SBOM, sign image and provenance are unavailable                     |
| Canary / blue-green      | Canary and blue-green release strategies are unavailable                     |
| GitOps deploy            | The "GitOps (commit to config repo)" deployment method is unavailable        |
| Auto rollback            | Auto rollback configured on environments no longer fires                     |
| Comment commands         | Comments on merge requests are still received but commands are not processed |
| DORA metrics             | The "DORA metrics" tab of Statistics is unavailable                          |

### Platform probe {#probe}

The probe automatically runs a tiny pipeline at a fixed interval to catch platform problems before users do. The "Self-test" of template versions also runs on the application the probe pipeline is bound to, so using template self-tests requires the probe first, see [Template versions](cicd-pipeline.md#template).

1. Prepare an enabled pipeline with very few steps, bound to an application, that is not the release pipeline.
2. In the "Platform probe" card (changes require the "Maintenance mode / probe" permission) turn on "Enable probe" and search for and select it under "Probe pipeline".
3. Fill "Interval (minutes)", range 5 to 1440, and save.

The probe runs as the pipeline's owner, who must keep the "Run pipeline" permission and the "Develop" level on the project, otherwise the probe cannot run. The right side of the card shows the status of the "Last run" and the "24h success rate". When the "Platform probe" feature flag is off, the card says "The probe feature is turned off; settings will not take effect".

## Delivery policies {#policy}

[Policies](/cicd/policy) constrain runs and releases with rules. The top of the page shows the counts and trend of blocks, audits and exemptions over the last 7 days; the list shows each policy's "Hits (30d)" and "Active exemptions".

Permissions:

- Policies scoped "Global" or to an "Environment class": the "Create / edit / delete policies" permission.
- Policies scoped to a "Project": that permission plus the "Admin" level on the selected project.
- Exemptions: the "Grant / revoke exemptions" permission and the "Admin" level on the chosen project; exemptions not limited to a project can only be created by super administrators.

| Rule type                       | Effect                                                                                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Required step                   | Injects a step into pipelines that cannot be removed; a builtin step or a custom command                                                          |
| Image allowlist                 | Images of jobs, steps and service containers must match an allowed prefix                                                                         |
| Quality gate                    | Checks failed test count, coverage, critical and high vulnerability counts; failing means no version is registered and the run cannot be released |
| Source restriction              | Only versions built from protected branches (optionally tags) may be released to the given classes of environment                                 |
| Release window                  | Releases are allowed only inside time windows; freeze periods always reject                                                                       |
| Auto-deploy scope               | Restricts which classes of environment the deploy action in a pipeline may automatically deploy to                                                |
| Rollback approval               | Sets whether rollbacks skip approval                                                                                                              |
| Require signature, Require SBOM | When releasing to the given classes of environment, the image must be signed or have an SBOM generated                                            |

The list can be filtered by "Search", "Rule type", "Scope" and "Mode", with columns for name, "Rule type", "Scope", "Mode", "Enabled", "Hits (30d)" (blocks, audits, exemptions), "Active exemptions" and updated time.

To create a policy:

1. Click "New policy" and fill the name.
2. Pick the "Rule type".
3. Pick the "Scope": "Global", "Project" or "Environment class"; the latter two also need the concrete project or class.
4. Pick the "Mode", fill the "Rule parameters" and save.

The "Rule type", the "Scope" and the selected project or environment class cannot be changed after creation — delete and recreate to switch. Name, description, "Mode", "Enabled" and "Rule parameters" can be edited any time.

There are two modes:

- "Audit only": records hits without blocking. Start a new policy in this mode to observe its impact.
- "Enforce": runs or releases that violate the rule are blocked.

After observing for a while, click "Switch to enforce" in the list to make it take effect; you can "Switch to audit" at any time, after which hits are recorded but nothing is blocked. Both actions ask for one confirmation. A policy with "Enabled" off takes no part in checks at all. A deleted policy stops applying; hit records are kept for audit.

When several policies apply, the narrower scope can only tighten, never loosen: quality gates take the strictest threshold of each, required steps take the union, and rollback-approval skipping applies only when every applicable policy enables it. Required steps and image allowlists do not apply to runs of the release pipeline.

### Parameters of each rule {#policy-rules}

| Rule type          | Rule parameters                                                                                                                                                                                                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Required step      | "Step source": "Built-in step" (fill the reference, e.g. `builtin/trivy@1`, with optional "Step inputs") or "Custom command" (fill "Command" and "Image"); "Step name"; "Position": "First (after checkout)" or "Last"                                                                      |
| Image allowlist    | "Allowed image prefixes", one per line, 1 to 50; an image passes when it starts with any of them                                                                                                                                                                                            |
| Quality gate       | "Max failed tests", "Min coverage" (0 to 100), "Max critical vulnerabilities", "Max high vulnerabilities"; only filled fields are checked, at least one required                                                                                                                            |
| Source restriction | "Protected branches" with wildcards, 1 to 50; "Allow tag builds"; "Environment classes" empty covers production classes only                                                                                                                                                                |
| Release window     | "Time zone" default Asia/Shanghai; "Release windows", each picking "Days" and filling "Start" and "End" (format HH:mm, an end earlier than the start crosses midnight); "Freeze periods", each with "Start", "End" and "Reason"; "Environment classes" empty covers production classes only |
| Auto-deploy scope  | The environment classes `platform/deploy@1` may automatically deploy to; at least one required                                                                                                                                                                                              |
| Rollback approval  | "Skip approval for rollback": when on, rollbacks on environments that require approval no longer create an approval ticket                                                                                                                                                                  |
| Require signature  | "Environment classes", empty means all classes; "Allowed key fingerprints" optional, when non-empty the signing key fingerprint must be listed (sha256 of the public key DER, 64 hex characters, at most 20)                                                                                |
| Require SBOM       | "Environment classes", empty means all classes                                                                                                                                                                                                                                              |

Things to note:

- Once injected, a required step's name carries the `[policy]` prefix and the pipeline's editors cannot remove it. Every combination of a matrix job gets one. At most 20 "Step inputs".
- For release windows, filling no window at all means no time restriction and only freeze periods apply; a window's start and end cannot be equal.
- When a quality gate sets a threshold but the run produced no matching report, the gate counts as failed. To use it the pipeline needs a test report, coverage report or image scan step.
- When rotating signing keys, add the new public key's fingerprint to "Allowed key fingerprints" first, then swap the credential. Fingerprint algorithm:

```bash
openssl pkey -pubin -in cosign.pub -outform DER | sha256sum
```

### Hit records and exemptions {#policy-exemption}

Click a policy's name to open its detail. The "Hits" tab lists each hit's "Result" (blocked, audited or exempted), "Project / app", "Message", "Occurred in" (which run or release) and "Actor".

When an individual project temporarily cannot satisfy a rule, click "New exemption" on the "Exemptions" tab:

1. Pick the project, optionally narrowing with "Limit to application" or "Limit to pipeline". Picking no project exempts "All projects"; only super administrators may do that.
2. Fill the "Reason", 4 to 512 characters.
3. Pick "Expires at"; the default is 7 days out, 90 days at most.

While an exemption is active, runs and releases hitting the policy pass as usual and the hit is recorded as "Exempted". Exemptions expire automatically and can be "Revoked" early; after revocation the policy constrains it again immediately. The list has an "Active only" filter.

When the "Policy governance" feature flag is off, the page says "Policy feature is disabled": no policy blocks or records anything.

## Delivery statistics {#stats}

[Statistics](/cicd/stats) has two tabs and only counts the projects in your data scope.

"Runs" offers the last 7, 14, 30 or 90 days (30 by default) and filters by project and pipeline (pick a project before a pipeline):

- "Runs", "Success rate", "Median duration", "P95 duration", "Releases".
- "Average queue": the average wait from creation to the first job starting; high values mean too few runners or too small a project concurrency limit.
- "Daily trend", "Failure classes", "Triggers" and "Most failing jobs". Failure classes are "Code", "Configuration", "Policy", "Infrastructure"; many infrastructure failures point at runners and clusters first.

"DORA metrics" covers production-class environments of the last 30 days by default, filterable by project, application and environment class, with time ranges of 7, 30, 90, 180 or 365 days:

| Metric                | How it is computed                                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Deployment frequency  | Successful deployment releases divided by days, excluding rollbacks and config-only releases                                                |
| Lead time for changes | Median from commit to successful release                                                                                                    |
| Change failure rate   | Failed releases plus releases rolled back within 24 hours of success, over the total of succeeded and failed                                |
| Time to restore       | Median from the end of a failed or rolled-back deployment to the end of the next successful release of the same application and environment |

Each metric gets a tier and is compared with the previous equal-length period, marked "better" or "worse". Tier boundaries:

| Metric                | "Elite"        | "High"          | "Medium"         | "Low"  |
| --------------------- | -------------- | --------------- | ---------------- | ------ |
| Deployment frequency  | At least daily | At least weekly | At least monthly | Less   |
| Lead time for changes | Under 1 day    | Under 1 week    | Under 30 days    | Longer |
| Change failure rate   | At most 5%     | At most 10%     | At most 15%      | Higher |
| Time to restore       | Under 1 hour   | Under 1 day     | Under 1 week     | Longer |

When a period has no computable data, "Not enough data" is shown.

Below are the trends of "Deployments and failures" and "Lead time for changes (P50)" (daily for ranges up to 90 days, weekly beyond) and the "top applications" ranked by deployments. Two cases get an on-page note: releases missing a commit time approximate the lead time with the version creation time; failures with no successful release since are not counted in time to restore.

When the "DORA metrics" feature flag is off, this tab is unavailable.

## FAQ {#faq}

### A run stays queued {#faq-queued}

When the run detail reports a long queue time, check in order:

1. Whether [Runners](/cicd/runner) has an "Online", enabled runner not in maintenance.
2. Whether any runner matches the job's "Zone", "Runner labels" and "Executor". The runner's labels must include every label the job requires.
3. Whether the runner's "Scope" belongs to another project.
4. Whether the runner's "Load" is full.
5. Whether the project's "Concurrency" limit is full. Once the limit is reached new runs queue; manual runs then show "The project reached its concurrency limit; new runs are queued".

### Nothing triggers after a push {#faq-webhook}

1. Check the application's webhook state. When it shows "Pending", "Manual setup" or "Failed", configure the webhook manually on the code platform using the code source's "Delivery URL"; the state turns "Connected" after the platform receives the first delivery. The delivery URL must be reachable from the code platform — it derives from the site URL configured at deployment; contact the deployment administrator when it is wrong.
2. Open the "Webhook deliveries" tab of [Integrations](/cicd/integration) (requires the "Webhook deliveries" permission) and find the delivery. With a result of "Skipped" or "Failed", the "Runs / reason" column explains why, see the table below. A delivery missing from the list means the code platform never delivered it — check the delivery log in the webhook settings there.
3. After fixing, click "Replay" on the row to re-match and trigger with the stored original payload. Delivery records are kept for 7 days.
4. Confirm the application and the pipeline are both enabled and CI/CD is not in maintenance mode.
5. Automatic triggers run as the application owner. When the owner is disabled or loses the "Run pipeline" permission or the "Develop" level on the project, the trigger is refused.

Common skip reasons:

| Reason                                                         | What to do                                                               |
| -------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Branch or tag mismatch                                         | Check against the branch or tag patterns of the pipeline's trigger rules |
| Changed-path mismatch, or all changes under ignored paths      | Check the paths and ignored paths of the trigger rules                   |
| Target branch mismatch, or draft merge requests not triggering | Check the merge request trigger rules                                    |
| Commit message contains [skip ci]                              | The message has `[skip ci]` or `[ci skip]` — skipped on purpose          |
| Branch / tag deleted                                           | Pushes deleting a branch or tag do not trigger                           |
| Owner lacks permission to run pipelines in the project         | See item 5 above                                                         |

How to write trigger rules is in [Triggers](cicd-pipeline.md#trigger).

When a comment command gets no response, first look for the record on the "Comment commands" tab: no record — check that the code platform's webhook has the comment event enabled; the author column shows "No bound platform account" — the commenter has not bound their code source account, ask them to bind it under "Account binding" → "Code platform accounts" in account settings; the record is rejected with a prompt to rebind — most likely the code source gained authorized binding later while the commenter still has a typed, unverified binding, ask them to click "Re-authorize". See [Comment commands](cicd-pipeline.md#mr-command).

### How to investigate a failed job {#faq-failed}

Click the failed job in the job graph of the [run detail](cicd-pipeline.md#run-detail) and read the log of the failed step. With the permission you can click "Analyze with AI" for a failure class and suggested fixes, or open the "Debug" terminal for a failed job whose workspace was retained — conditions and limits in [Debug terminal](cicd-pipeline.md#debug). For one-off failures, use "Rerun failed jobs only".

A few common failures:

- A builtin step reports the executor is unsupported: the job's "Executor" was explicitly set to Kubernetes, see [Kubernetes executor](#runner-k8s).
- Upload artifact fails, or the cache never hits: the engine has no object storage configured for cache and artifacts; contact the deployment administrator.
- The deploy action says this run produced no image: no build-image step among the prerequisite jobs, or it did not push.
- Status "Unknown": the runner lost contact; rerun after confirming it is back.
- The run is "Cancelled" with the reason "Run timeout": the run timeout in the definition was exceeded, see [Pipeline definition](cicd-pipeline.md#definition).

### A job shows Skipped {#faq-skipped}

A job is "Skipped" for two reasons: its prerequisite jobs did not succeed, or its run condition evaluated to false.

The "deploy" job generated by built-in templates has the condition `event == 'push' && branch == 'main'` (`main` is the trunk branch template parameter), so only runs triggered by pushing to the trunk branch deploy; on manual runs and tag- and merge-request-triggered runs it showing "Skipped" is normal. The "build" job of a template is likewise skipped on merge-request runs. When your own condition does not behave as expected, check the variable names for typos: a non-existent name is not an error, its value is `null`. Built-in variable names are case-insensitive, see [Expressions and built-in variables](cicd-pipeline.md#expressions).

### The release button is greyed out or the release is refused {#faq-release}

Greyed-out button: hover for the hint. Common causes are an insufficient level ("Develop" for non-production environments, "Release" for production), a locked environment, or a release already in progress.

Refused when starting:

- "The environment is locked": someone locked it — ask them to unlock, see [Lock an environment](cicd-app.md#lock).
- "Promotion order not satisfied": this version has not yet been successfully released to the previous environment.
- "A release is already in progress for this application and environment": wait for it to finish or cancel it first.
- "No deployment binding yet": complete the [environment binding](cicd-app.md#env-binding) first.
- "The approval flow is unavailable": the environment requires approval but there is no usable approval ticket template, or the ticket was not created (for example the template is disabled, or its required fields cannot be filled by the system). Check "Approval ticket template" on the environment.
- "Argo Rollouts is not installed in the target cluster": canary, blue-green or Rollout workloads are in use, see [Canary and blue-green](cicd-app.md#rollout).
- Blocked by a policy: the message names the policy hit; contact an administrator to confirm or request an exemption, see [Hit records and exemptions](#policy-exemption).
- Told you lack cluster or namespace permission: releases execute as you through the container platform and need the Kubernetes data scope of the target cluster and namespace, see [Data scope](k8s-overview.md#data-scope).

Failures after the release starts:

- Deployment method "Form-generated manifest" with the form never filled: the onboarding wizard only recorded the method — complete it in the environment binding and release again.
- Deployment method "Set image" with no workload: the platform does not create workloads; create it in the cluster first or use another method.
- "The release cannot be promoted or aborted right now": the release is not waiting for a manual step.

### Saving a credential reports secrets cannot be saved {#faq-secret}

"The server has no master key configured; secrets cannot be saved" means the master key for encrypting secrets was not configured at deployment; contact the platform's deployment administrator.

### Other messages {#faq-errors}

| Message                                                                                                                        | Cause and action                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| "This feature has been turned off by an administrator"                                                                         | The matching [feature flag](#features) is off                                                                                                     |
| "CI/CD is in maintenance mode; new triggers are rejected"                                                                      | An administrator turned on [maintenance mode](#maintenance); wait for it to end                                                                   |
| "The AI assistant is currently unavailable"                                                                                    | The platform's AI service is unavailable; retry later or contact an administrator; pipelines can still be written by hand                         |
| "Debug terminal is unavailable: the job did not fail, the workspace has expired, or the runner is offline"                     | Check the conditions of the [debug terminal](cicd-pipeline.md#debug) one by one                                                                   |
| "The record was modified by someone else, refresh and retry"                                                                   | Someone saved the same record after you opened it; refresh the page and edit again                                                                |
| "The pipeline is disabled"                                                                                                     | Enable it under the pipeline's "Settings"                                                                                                         |
| "The config repo is not the app's own repository. Saving needs an administrator or the 'Bind external config repo' permission" | See [GitOps deploy](cicd-app.md#gitops)                                                                                                           |
| Saving the definition or variables reports plaintext credentials                                                               | Store the value as a credential and reference it by variable name, see [No plaintext credentials in the definition](cicd-pipeline.md#secret-scan) |
