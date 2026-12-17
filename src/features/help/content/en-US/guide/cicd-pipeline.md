# Pipelines and runs

This page covers how to create and edit pipelines, the ways a pipeline can be triggered, how to inspect runs and logs and deal with failures, and how administrators maintain pipeline templates. For concepts and the overall flow see the [CI/CD overview](cicd-overview.md).

Every action on this page requires both the button permission and a project level. Unless stated otherwise, creating, editing, deleting and running pipelines, and rerunning runs, requires at least the "Develop" level on the pipeline's project; what each level allows is in [What the levels allow](cicd-overview.md#levels).

## Pipeline list {#list}

[Pipelines](/cicd/pipeline) lists the pipelines in your data scope and refreshes every 15 seconds while the page is visible.

Filters: "Search" (name and description), "Project", "Group", "Tags" and "Favorites only".

| Column          | Description                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| "Name"          | Pipeline name and markers; the line below shows the project, bound application and group. Click the name to open the detail |
| "Recent runs"   | Status bar of the last 10 runs                                                                                              |
| "Last run"      | Creation time of the most recent run; "Never run" when there is none                                                        |
| "Tags", "Owner" | Tags and owner filled in the settings                                                                                       |
| "Next schedule" | Time of the next scheduled trigger; empty when there is no schedule rule                                                    |

Meaning of the markers next to the name:

- "Main build": the application's main build pipeline. The first build of the onboarding wizard and "Run build" on the application page both run it; there is exactly one per application. Pushes, tags and merge requests instead trigger every enabled pipeline of the application whose rules match, not only the main one.
- "Disabled": the pipeline is disabled and cannot be triggered in any way.
- "Invalid definition": the definition failed validation, or the most recent scheduled trigger failed. Hover to see the reason; open the detail to fix it.

The "release pipeline" is the pipeline a project uses to execute releases; it is created automatically the first time a release is started in the project. It does not appear in this list — its marker shows in the header of its own detail page. It cannot be deleted, edited or run manually from the pages; it only runs when a release is started.

Actions available on each row:

| Action   | Description                                                                                                      | Requires                                         |
| -------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Favorite | Click the star before the name. Favorites appear in the [Workbench](/cicd/workbench); click again to unfavorite  | "View" level on the project                      |
| "Run"    | See [Manual run](#run-manual). Not available for disabled pipelines or pipelines with an invalid definition      | "Run pipeline" permission and "Develop" level    |
| "View"   | Opens the pipeline detail                                                                                        | "View" level on the project                      |
| Delete   | Deleted after confirmation. Unfinished runs are cancelled; run records are kept for the project retention period | "Delete pipeline" permission and "Develop" level |

## Create a pipeline {#create}

Applications onboarded through the [Onboard application](cicd-app.md#create-app) wizard already come with a main build pipeline. When you need more:

1. Click "Create pipeline" in [Pipelines](/cicd/pipeline) (requires the "Create pipeline" permission and the "Develop" level).
2. Fill in the basics using the table below.
3. After saving you land in the pipeline detail; edit the content on the "Definition" tab. A new pipeline edited on the platform starts from a minimal initial definition: triggered by pushes to `main` and manually, with a single job that prints one line.

| Field                     | Description                                                                                                                                    | Limits and defaults                                                                                                                |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| "Project"                 | The project the pipeline belongs to                                                                                                            | Required; only projects where you have at least "Develop"; cannot be changed after creation                                        |
| "Application"             | When bound, the application's repository is the code source and build outputs are registered as its versions; unbound means a utility pipeline | Only applications of the same project                                                                                              |
| "Name"                    | Pipeline name                                                                                                                                  | Required, at most 64 characters, unique in the project                                                                             |
| "Definition source"       | "Edited here" edits on the page; "Repository file" reads the file from the repository at the triggering commit                                 | Default "Edited here"; "Repository file" requires a bound application                                                              |
| "File path in repository" | Filled when the definition source is "Repository file"                                                                                         | Required, must be a `.yml` or `.yaml` file; default `.reborn/pipeline.yaml`                                                        |
| "Group", "Tags"           | Used by the list filters                                                                                                                       | Group at most 64 characters; at most 10 tags of at most 32 characters each, letters, digits, dots, underscores and hyphens only    |
| "Owner"                   | Scheduled runs execute as the owner                                                                                                            | Empty means yourself; the owner needs the "Run pipeline" permission                                                                |
| "Description"             | Notes                                                                                                                                          | At most 255 characters                                                                                                             |
| "Enabled"                 | When off, the pipeline is no longer triggered                                                                                                  | On by default                                                                                                                      |
| "Status badge"            | Generates a public SVG status badge, see [Basics, enable/disable and badge](#pipeline-info)                                                    | Off by default                                                                                                                     |
| "Main build"              | Makes this pipeline the application's main build                                                                                               | Only appears when an application is bound; one per application                                                                     |
| "Variables"               | Pipeline-level variables; how the layers override each other is in [Variables](cicd-app.md#variables)                                          | At most 100; names start with a letter or underscore, letters, digits and underscores only, unique; values at most 4096 characters |

With the "AI pipeline generation" permission and the definition source set to "Edited here", the creation drawer offers "Generate with AI":

1. Select the project first, then click "Generate with AI".
2. Fill the "Description" (required, at most 4000 characters), optionally "Primary language" and "Deploy environment", and click "Generate".
3. The assistant returns YAML, "Assistant notes" and the lint result. If unsatisfied, change the description and click "Regenerate".
4. Click "Use it" and this definition replaces the initial one when the pipeline is saved. Do not use a definition that failed lint: saving at creation will be rejected with "The pipeline definition is invalid" — change the description and regenerate.

Credentials and variable values are never sent to the assistant. For "The AI assistant is currently unavailable" see [FAQ](cicd-ops.md#faq-errors).

### Basics, enable/disable and badge {#pipeline-info}

The header of the pipeline detail shows the name, project, bound application and markers, plus "Owner", "Triggers", "Last 30 days" (run count and success rate; hover for median duration and average queue) and "Updated"; when a group, schedule rules or a template are set it also shows "Group", "Next schedule" and "Template". Below the header are three tabs:

| Tab          | Content                                                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| "Definition" | View and edit the pipeline definition, see [Pipeline definition](#definition)                                          |
| "Runs"       | All runs of this pipeline; click the number to open the [run detail](#run-detail)                                      |
| "History"    | Historical versions of the definition; platform-edited pipelines only, see [History and template upgrades](#revisions) |

Actions in the header:

- Star: favorite or unfavorite.
- "Run": see [Manual run](#run-manual).
- "Settings" (requires the "Edit pipeline" permission and the "Develop" level): change everything filled in [Create a pipeline](#create) except "Project".
- "More": "API trigger" or "Reset token", see [API trigger](#run-api); with the status badge enabled and the "Edit pipeline" permission there is also "Status badge · Copy Markdown".

Three things commonly done in "Settings" after creation:

- Enable/disable: with "Enabled" off the pipeline is no longer triggered in any way; manual runs and API triggers report "The pipeline is disabled", and the list and detail show the "Disabled" marker.
- "Main build": when an application is bound, this pipeline can be made the application's main build; one per application.
- "Status badge": when on, a public SVG status badge is generated. After saving, click "Status badge · Copy Markdown" under "More" and paste the result into your README. The badge URL is reachable without signing in and shows the status of the most recent run; append `&branch=<branch>` to the URL to see the most recent run of one branch.

### No plaintext credentials in the definition {#secret-scan}

When a pipeline definition or any layer of variables is saved, the platform scans it for plaintext credentials and refuses the save, pointing at the line number or variable name:

- Tokens and private keys in known formats.
- Key names that look like credentials (containing password, secret, token, api_key, etc.) whose value is a fairly long random string.

Variable references (such as `${TOKEN}`) and placeholder or example values are not blocked. When blocked, store the value as a [credential](cicd-app.md#credential) and reference it by variable name in the definition.

## Pipeline definition {#definition}

The "Definition" tab of the pipeline detail has two views, "Canvas" and "YAML"; they are the same definition. Editing requires the "Edit pipeline" permission and the "Develop" level.

The structure: stages execute from left to right; jobs inside a stage run in parallel, jobs in one row run in series; each job consists of steps.

| Limit                      | Value                                 |
| -------------------------- | ------------------------------------- |
| Jobs per pipeline          | At most 50 (after matrix expansion)   |
| Steps per job              | At most 50                            |
| Service containers per job | At most 5                             |
| Size of the definition     | At most 256 KiB                       |
| Size of a single script    | At most 64 KiB                        |
| Variables in each place    | At most 100                           |
| Job timeout                | 1 hour by default, at most 4 hours    |
| Step timeout               | At most 4 hours                       |
| Run timeout                | 2 hours by default, at most 8 hours   |
| Job CPU, memory            | At most 64 cores, 512 GiB             |
| Log of a single job        | At most 64 MiB, truncated beyond that |

The run timeout counts from the moment the run starts executing; queue time does not count. On timeout the run is cancelled with the status "Cancelled" and the reason "Run timeout". Runs whose platform actions are still waiting for an external result such as an approval or a release are not cancelled on timeout.

### Editing on the canvas {#canvas}

1. Click the node in the "Triggers" column on the far left to open "Triggers & settings" and configure the trigger rules (see [Triggers](#trigger)), the "Run timeout", the "Concurrency group" and the global "Variables". Write durations as `90s`, `30m`, `2h`; leave empty for the default. Runs of one pipeline with the same "Concurrency group" execute one at a time: by default a new run queues until the previous one finishes; with "Cancel in-progress runs" on, a new run cancels the unfinished runs of the same group.
2. Add stages and jobs:
   - Click "New job" in the "New stage" area on the far right to create a stage; hover between two stages and click "Insert a stage here". Stage names can be changed with "Rename"; no whitespace or slashes, at most 32 characters, unique. Stages can be moved left, moved right and deleted; deleting a stage deletes its jobs with it.
   - Click "Parallel job" inside a stage to add a job parallel to the existing ones; click "Next job (runs after)" behind a job to add one that runs after it. Parallel rows can be moved up and down.
   - Job names start with a lowercase letter, lowercase letters, digits, underscores and hyphens only, at most 64 characters, unique. In the "Stage" field of the job form a job can be moved to another stage, or set to "No stage"; such jobs are ordered only by their own "Prerequisite jobs".

   Jobs come in two kinds:
   - "Script job": runs on a runner. Fill the "Image" (may stay empty when the job has only builtin steps), and as needed "Zone", "Runner labels", "Executor", "CPU" (e.g. `2`, `500m`), "Memory" (e.g. `512Mi`, `4Gi`), "Condition", "Timeout", "Environment variables" and "Service containers".
   - "Platform action": executed by the platform, with no container log. Choose "Deploy", "Wait" or "Observe", or "Other action / referenced job" (hand-written reference, for the remaining platform actions and reusable jobs from repositories), see [Platform actions](#platform-actions).
3. In a script job click "Add step". A step is either a "Script" or a "Builtin step"; for builtin steps not in the list choose "Other builtin step", write the name and version in "Uses" (e.g. `builtin/name@1`) and add each "Parameter":

| Builtin step      | Reference in YAML             | Purpose                                                           |
| ----------------- | ----------------------------- | ----------------------------------------------------------------- |
| Build image       | `builtin/build-image@1`       | Builds from a Dockerfile and pushes to the application's registry |
| Cache             | `builtin/cache@1`             | Saves and restores dependency directories by "Cache key"          |
| Test report       | `builtin/junit-report@1`      | Collects test results and shows them on the version               |
| Coverage report   | `builtin/coverage-report@1`   | Collects coverage and shows it on the version                     |
| Image scan        | `builtin/trivy@1`             | Scans the image for vulnerabilities, with an optional "Fail on"   |
| Generate SBOM     | `builtin/sbom@1`              | Generates a software bill of materials                            |
| Sign image        | `builtin/sign@1`              | Signs the image                                                   |
| Upload artifact   | `builtin/upload-artifact@1`   | Hands files to later jobs of the same run, kept for 7 days        |
| Download artifact | `builtin/download-artifact@1` | Fetches artifacts uploaded by prerequisite jobs                   |

4. To run the same job once per set of values, configure a "Matrix" in the job, see [Matrix jobs](#matrix).
5. Click "Save". When jobs are not fully configured, the count is shown above the canvas.

Fields of a script step:

| Field                   | Description                                                                                                                      |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| "Name"                  | Empty = the first line of the script                                                                                             |
| "Script"                | The commands to run, required                                                                                                    |
| "Shell"                 | `sh` or `bash`                                                                                                                   |
| "Image"                 | Overrides the job image; empty = the job image                                                                                   |
| "Working directory"     | A directory inside the workspace, relative                                                                                       |
| "Timeout"               | The duration limit of this step                                                                                                  |
| "Environment variables" | Apply to this step only                                                                                                          |
| "Run when"              | Only three forms: when previous steps succeeded (default, i.e. `success()`), `always()`, `failure()` when a previous step failed |
| "Continue on error"     | When on, a failure of this step does not affect later steps                                                                      |

Parameters of the builtin steps, with the YAML `with` key in parentheses:

| Builtin step      | Parameters                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build image       | "Build context" (`context`) default `.`; "Dockerfile" (`dockerfile`) default `Dockerfile`; "Image tags" (`tags`) comma-separated, empty = application image and version; "Build args" (`build_args`) comma-separated KEY=VALUE; "Push to registry" (`push`) on by default                                                                                                                            |
| Cache             | "Cache key" (`key`) required, may use `${hash(file glob)}` for the content hash of a lock file, e.g. `go-${hash(go.sum)}`; "Paths" (`paths`) required, one per line; "Restore keys" (`restore_keys`) one prefix per line, at most 5; when the key misses, the most recently used cache matching each prefix is restored in order, and the result is still saved under the key after the job succeeds |
| Test report       | "Report path" (`path`) is a glob of JUnit XML, default `**/junit*.xml`                                                                                                                                                                                                                                                                                                                               |
| Coverage report   | "Report path" (`path`) required; "Format" (`format`) one of lcov, cobertura, go, percent, empty = detect from content                                                                                                                                                                                                                                                                                |
| Image scan        | "Image" (`image`) empty = the image built by this job; "Fail on" (`fail_on`) `critical` fails on any critical vulnerability, `high` fails on critical or high, `none` or omitted only reports and never fails on vulnerabilities                                                                                                                                                                     |
| Upload artifact   | "Artifact name" (`name`) required, unique within the run, same name overwrites; "Paths" (`paths`) required                                                                                                                                                                                                                                                                                           |
| Download artifact | "Artifact name" (`name`) required, must have been uploaded by a prerequisite job of this run; "Extract to" (`path`) empty = workspace root                                                                                                                                                                                                                                                           |

The parameters of Generate SBOM and Sign image are in [Supply chain: SBOM and image signing](#supply-chain).

> [!WARNING]
> The canvas shows critical as the default of "Fail on", but keeping the default does not write the key into YAML, so the actual behaviour is to never fail on vulnerabilities. To block, switch to "YAML" and confirm the step's `with` contains `fail_on: critical` or `fail_on: high`, or use the quality gate of a [delivery policy](cicd-ops.md#policy).

Code checkout happens automatically at the start of every job; no step is needed. With "Prerequisite jobs" empty the dependencies follow the stages automatically; once set, the job waits only for the selected jobs and no longer for the rest of the previous stage. When a change would make jobs wait on each other, the canvas rejects it and asks to adjust the prerequisites or the stages.

The dependency cache is controlled by the project's "Dependency cache" and "Cache quota (MiB)"; a single cache entry is at most 2 GiB and entries unused for 14 days are cleaned up. Artifacts are at most 1 GiB each and at most 50 per run. Both the cache and artifacts rely on the object storage configured on the engine; without it the cache never hits and upload-artifact steps fail.

### Editing as YAML {#yaml}

Switch to "YAML" to edit the text directly. An example that tests first, then builds an image, and finally deploys to a development environment:

```yaml
version: 1
on:
  push:
    branches: [main]
  merge_request: {}
  manual: {}
jobs:
  test:
    stage: test
    image: golang:1.26
    steps:
      - name: Unit tests
        run: go test ./...
  build:
    stage: build
    needs: [test]
    if: "EVENT != 'merge_request'"
    steps:
      - uses: builtin/build-image@1
        with:
          dockerfile: Dockerfile
          tags: "${IMAGE}:${VERSION}"
  deploy-dev:
    stage: deploy
    needs: [build]
    uses: platform/deploy@1
    with:
      environment: dev
    if: "EVENT == 'push' && BRANCH == 'main'"
```

`environment` takes the name of an environment in the project; the application must already be bound to it.

Top-level keys of the definition:

| Key           | Meaning                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------- |
| `version`     | Always 1                                                                                             |
| `name`        | Optional name                                                                                        |
| `on`          | Trigger rules, see [Triggers](#trigger)                                                              |
| `concurrency` | `group` (concurrency group, may use variables such as `${PIPELINE}-${REF}`) and `cancel_in_progress` |
| `variables`   | Global variables                                                                                     |
| `timeout`     | Run timeout, e.g. `30m`                                                                              |
| `stages`      | Optional ordered list of stages; stages not listed follow in order of first appearance               |
| `jobs`        | Jobs, keyed by job name                                                                              |

Keys of a job:

| Key            | Meaning                                                                                                                                                                          |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `stage`        | The stage. Jobs with a stage and no `needs` automatically depend on every job of the previous stage                                                                              |
| `needs`        | List of prerequisite jobs                                                                                                                                                        |
| `if`           | Run condition, see [Expressions and built-in variables](#expressions)                                                                                                            |
| `runs_on`      | `zone`, `labels`, `executor` (`docker` or `kubernetes`, empty = any); with only a zone it can be written directly as `runs_on: cn-east`                                          |
| `image`        | Job image                                                                                                                                                                        |
| `resources`    | `cpu`, `memory`                                                                                                                                                                  |
| `services`     | Service containers, keyed by service name, each with `image`, `env`, `command`, reached by service name inside the job; with only an image it can be written as `redis: redis:7` |
| `env`          | Job-level environment variables                                                                                                                                                  |
| `timeout`      | Job timeout, written as `90s`, `30m`, `1h30m`; a plain number means seconds                                                                                                      |
| `strategy`     | Matrix, see [Matrix jobs](#matrix)                                                                                                                                               |
| `steps`        | Steps, each with `name`, `run` or `uses` plus `with`, `shell`, `image`, `env`, `if`, `working_dir`, `timeout`, `continue_on_error`                                               |
| `uses`, `with` | Reference and parameters of a platform action or reusable job; such jobs have no `steps`                                                                                         |

Things to note:

- A job that does not set `runs_on.executor` but uses a builtin step is dispatched only to Docker-executor runners, because builtin steps are supported by the Docker executor only.
- Validation runs automatically after you pause typing; the number of problems is shown above the editor and listed by line. Saving requires a valid definition. Runs already created are unaffected by edits.
- Constructs the canvas cannot read can only be edited as YAML; the canvas explains why. YAML comments are not kept once the canvas is edited.
- When "The pipeline definition was updated by someone else" appears, back up your changes, click "Discard changes" to load the latest definition, then edit again.
- Without the "Edit pipeline" permission both the canvas and the YAML are read-only.
- When the definition source is "Repository file" the page is read-only; commit code to change it. What is shown is the structure compiled by the most recent run, and there is no "History" tab.

### Expressions and built-in variables {#expressions}

A job's run condition (the YAML `if`) is an expression evaluated when the run is created; jobs that evaluate to false show "Skipped".

| Form               | Description                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Literals           | Single- or double-quoted strings, numbers, `true`, `false`, `null`                                                     |
| Comparison         | `==` `!=` `<` `<=` `>` `>=`, only between values of the same type; `==` is false across types                          |
| Logic              | `&&` `\|\|` `!`, parentheses allowed                                                                                   |
| Functions          | `contains(a, b)`, `startsWith(a, b)`, `endsWith(a, b)`                                                                 |
| Prior results      | `always()` runs regardless of prior job outcomes; `failure()` runs when a prior job failed; `success()` is the default |
| Built-in variables | Written by name, case-insensitive, e.g. `event`, `branch` (`EVENT`, `BRANCH` also work)                                |
| Variables          | `vars.NAME`, the merged variables (application, pipeline and definition); the `vars.` prefix cannot be omitted         |
| Manual inputs      | `inputs.CODE`                                                                                                          |

> [!NOTE]
> Built-in variable names in run conditions are case-insensitive: `event == 'push'` equals `EVENT == 'push'`; the built-in templates and the job form hints use the lowercase spelling. Names after `vars.` and `inputs.` must match the definition exactly. A non-existent variable name is not an error; its value is `null` and compares unequal to any string. Run conditions cannot reference outputs of prerequisite jobs (a `needs.` prefix is rejected by validation).

Built-in variables are produced by the platform when the run is created. They have the highest precedence and cannot be overridden by same-named variables:

| Variable          | Meaning                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `EVENT`           | Trigger source: `manual`, `push`, `tag`, `merge_request`, `schedule`, `api`, `upstream`, `release`                                                                    |
| `REF`             | The triggering reference                                                                                                                                              |
| `BRANCH`, `TAG`   | Branch name, tag name; empty when not applicable                                                                                                                      |
| `COMMIT`, `SHA`   | Commit hash                                                                                                                                                           |
| `COMMIT_SHORT`    | First 7 characters of the commit hash                                                                                                                                 |
| `PIPELINE`        | Pipeline name                                                                                                                                                         |
| `PROJECT`         | Project code                                                                                                                                                          |
| `APP`             | Application name, only on pipelines bound to an application                                                                                                           |
| `IMAGE`           | The application's image reference without tag (registry server / path prefix / image path), only on pipelines bound to an application                                 |
| `VERSION`         | Version name: the tag name for tag triggers, otherwise "branch-date-short commit" such as `main-20260101-1a2b3c4`; other characters in the branch name become hyphens |
| `RUN_NUMBER`      | Run number                                                                                                                                                            |
| `ACTOR`           | User ID of the triggerer                                                                                                                                              |
| `PIPELINE_SOURCE` | Definition source: `platform` or `repo`                                                                                                                               |

The layers merge in the order "application variables → pipeline variables → `variables` in the definition"; later layers override same-named earlier ones, and built-in variables override last.

Three ways to use built-in and layered variables:

- In run conditions: built-in variables by name, layered variables as `vars.NAME`.
- As `${NAME}` in a job's `image`, `env`, `with`, a service container's `image` and `env`, a step's `image`, `with`, `env`, and in the concurrency group, expanded when the run is created. Undefined variables expand to empty; `${...}` inside a variable value is not expanded again.
- As environment variables inside scripts. Script content is not pre-expanded; `$BRANCH` is resolved by the shell inside the container.

Jobs additionally receive these environment variables:

| Environment variable                           | Meaning                                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `CI`, `REBORN_CI`                              | Always `true`                                                                            |
| `REBORN_RUN_ID`, `REBORN_JOB_ID`, `REBORN_JOB` | Run ID, job ID, job name                                                                 |
| `INPUT_<UPPERCASED CODE>`                      | Input parameters filled on manual runs or API triggers                                   |
| `NEEDS_<JOB>_<KEY>`                            | Outputs of prerequisite jobs; job names uppercased, non-alphanumerics become underscores |
| `MATRIX_<UPPERCASED DIMENSION>`                | The value of this matrix job                                                             |
| A credential's variable name                   | The credential secret; "Username + password" credentials also add `<VARIABLE>_USERNAME`  |

To pass a value to later jobs, a step appends `key=value` lines to the file pointed to by `$REBORN_OUTPUT`. A job may have at most 50 outputs of at most 4 KiB each; outputs whose value contains a credential are dropped. The build-image step automatically outputs `IMAGE` and `IMAGE_DIGEST`, which downstream jobs read directly when no same-named variable exists.

```yaml
jobs:
  prepare:
    stage: prepare
    image: alpine:3.20
    steps:
      - run: echo "CHANNEL=beta" >> "$REBORN_OUTPUT"
  publish:
    stage: publish
    image: alpine:3.20
    if: "EVENT == 'tag' || (EVENT == 'manual' && inputs.force == true)"
    steps:
      - run: echo "channel is $NEEDS_PREPARE_CHANNEL"
```

### Platform actions {#platform-actions}

Platform actions are jobs executed by the platform rather than a runner, written as `uses: platform/<name>@1` plus `with` parameters, with no steps and no container log. On the canvas "Deploy", "Wait" and "Observe" have forms; for the rest choose "Other action / referenced job" and write the reference by hand.

| Action                | Purpose                                                                            | Parameters                                                                                                                                                                            | Outputs                            |
| --------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `platform/deploy@1`   | Releases the version built by this run to an environment and waits for the release | `environment`: environment name, required                                                                                                                                             | `RELEASE_ID`, `RELEASE_STATUS`     |
| `platform/wait@1`     | Waits for a while                                                                  | `seconds`: 1 to 86400                                                                                                                                                                 | none                               |
| `platform/observe@1`  | Watches a workload until ready; release pipelines only, fails elsewhere            | `timeout`: seconds, default 300                                                                                                                                                       | none                               |
| `platform/trigger@1`  | Triggers another pipeline of the same project                                      | `pipeline`: pipeline ID or name, required; `ref`: branch or tag; `wait`: with `true`, waits for the downstream run and takes its result; `inputs.<code>`: downstream input parameters | `RUN_ID`, `RUN_STATUS`             |
| `platform/job@1`      | Submits a Job Center job template and waits for the result                         | `template`: job template ID, required; `params.<name>`: template parameters; `ci_ids`: comma-separated targets, empty = all targets of the template                                   | `EXECUTION_ID`, `EXECUTION_STATUS` |
| `platform/approval@1` | Creates an approval ticket; passes when approved, fails when rejected or withdrawn | `template`: approval ticket template ID, required; `title`: optional                                                                                                                  | none                               |

Identity and limits:

- `platform/deploy@1` creates a release as the application owner and works only on pipelines bound to an application. It goes through the normal release flow: the owner needs the "Release / rollback" permission and the level to release to that environment, and promotion order, policies, approval and environment locks all apply. A prerequisite job must contain a build-image step that produced an image, otherwise it fails with a message that this run produced no image. While the job waits it shows "Waiting for an external result", and the "Release" link in the top right of its card points to the release it created.
- `platform/trigger@1`, `platform/job@1` and `platform/approval@1` execute as the user who triggered the run: the person who clicked for manual runs, the application owner for automatic triggers. Triggering a downstream pipeline requires that person to have the "Run pipeline" permission and the "Develop" level on the project; release pipelines and pipelines of other projects cannot be triggered; trigger chains are at most 5 deep. Triggered runs show "Upstream" as their trigger source.
- `platform/approval@1` requires an actual approval by someone other than the initiator; otherwise it counts as not approved.
- In runs triggered by merge requests, pipelines whose definition source is "Repository file" cannot execute `platform/deploy@1`, `platform/trigger@1` and `platform/job@1`, because the definition then comes from the merge request's commit and has not been reviewed on the target branch. Platform-edited pipelines are unaffected.
- When a "Repository file" pipeline runs on a branch or tag other than the default branch, these three actions follow the definition on the application's default branch: the default-branch definition must let a push of this branch or tag trigger the pipeline, and this platform job plus the platform jobs (approval, wait, etc.) on its prerequisite chain must exist with the same name and identical content in the default-branch definition, otherwise the job fails with the reason. Merging the change into the default branch makes it executable.
- The "Auto-deploy scope" of a policy can restrict which classes of environment `platform/deploy@1` may deploy to, see [Delivery policies](cicd-ops.md#policy).

```yaml
jobs:
  approve:
    stage: approval
    uses: platform/approval@1
    with:
      template: <approval ticket template ID>
      title: Confirm before go-live
  e2e:
    stage: verify
    needs: [approve]
    uses: platform/trigger@1
    with:
      pipeline: e2e-tests
      ref: main
      wait: "true"
      inputs.suite: smoke
```

### Matrix jobs {#matrix}

A matrix expands one job into several, one per combination of dimension values. Expand "Matrix" in the job form on the canvas:

1. Click "Add dimension", fill the dimension name (starts with a letter or underscore, letters, digits and underscores only, at most 32) and its values (press Enter after each).
2. "Exclude": one combination to drop per line, e.g. `go=1.26, os=debian`; a partial combination drops every match.
3. "Include": one extra combination per line, e.g. `go=1.27, os=alpine`.
4. "Stop the rest on first failure" is on by default: when a combination fails, combinations that have not started are skipped; running combinations are not interrupted.
5. "Max parallel": how many run at once; leave empty for no limit.

The YAML form:

```yaml
jobs:
  test:
    stage: test
    strategy:
      matrix:
        go: ["1.25", "1.26"]
        os: [alpine, debian]
        exclude:
          - { go: "1.25", os: debian }
      fail_fast: true
      max_parallel: 2
    image: golang:${{ matrix.go }}-${{ matrix.os }}
    steps:
      - run: go test ./...
```

| Item                | Rule                                                                                                                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Limits              | At most 5 dimensions, at most 64 combinations per job, values at most 64 bytes; after expansion the pipeline still respects the 50-job limit                                                               |
| Referencing values  | Write `${{ matrix.NAME }}` in the definition for images, environment variables, parameters, zones and runner labels; in scripts use `MATRIX_<UPPERCASED>`; in run conditions write `matrix.os == 'alpine'` |
| Expanded job names  | "name (value1, value2)"; the run detail and "Rerun failed jobs only" use the expanded names                                                                                                                |
| Dependencies        | A job that depends on a matrix job waits for all its combinations                                                                                                                                          |
| Artifacts and cache | Artifact names are unique within a run; matrix jobs put the values into the name, e.g. `report-${{ matrix.os }}`; same for cache keys                                                                      |

"Max parallel" is available only when: the job has no prerequisites; or its condition contains `always()`; or it has prerequisites, "Stop the rest on first failure" is on and the condition does not reference matrix values. Otherwise validation reports an error.

When the "Matrix jobs" feature flag is off, pipelines containing matrix jobs are rejected when a run is created.

### Referencing reusable jobs from a repository {#reusable-jobs}

Jobs shared by several pipelines can live in one repository and be referenced by path from other pipelines. The reference is written on the job:

```yaml
jobs:
  lint:
    stage: check
    uses: repo/<code source name or ID>/<group>/<repository>/<file path>@<branch or tag>
    with:
      args: "./..."
```

The referenced file is the definition of a single job and may declare inputs and defaults with `inputs`:

```yaml
inputs:
  args: "./..."
image: golang:1.26
steps:
  - run: go vet $INPUT_ARGS
```

Rules:

- The file may contain `image`, `steps`, `services`, `env`, `resources`, `timeout` and `inputs`, and must contain `steps`. Values from `with` enter the job as the environment variable `INPUT_<UPPERCASED NAME>`; when the file declares `inputs`, `with` must not contain undeclared inputs.
- The referencing side's `stage`, `needs`, `if` and `runs_on` are kept; the referencing side's `env` overrides same-named entries of the file.
- One level only: a referenced file cannot reference further jobs. The file must be `.yml` or `.yaml` and at most 64 KiB; a pipeline may contain at most 10 such jobs.
- The referenced repository must already be onboarded as an application. For validation and saving on the page you need at least the "View" level on the project of that application; for background triggers such as webhooks and schedules the referenced repository must be an application of the same project.
- The platform reads the file with the code source's access token; the code source must be enabled.
- On the canvas add such jobs with "Other action / referenced job" and fill the path in "Uses".

### Supply chain: SBOM and image signing {#supply-chain}

The "Generate SBOM" and "Sign image" builtin steps leave verifiable records on the image; the results show in the version's [Provenance](cicd-app.md#provenance).

Before you start:

1. Prepare a cosign key pair: private key `cosign.key` and public key `cosign.pub`.
2. Store the full text of `cosign.key` as a credential of kind "Single secret" (e.g. `COSIGN_KEY`); when the private key has a password, store another one (e.g. `COSIGN_PASSWORD`). Mark both "Protected" so merge requests and non-default-branch runs cannot access the signing key.
3. Confirm the job will be dispatched to a Docker-executor runner; the Kubernetes executor does not support these two steps.
4. Confirm the engine has object storage configured (the SBOM is stored as a run artifact) and the "Supply chain" feature flag is not off.

Add, in order, inside the same job that builds the image:

```yaml
jobs:
  image:
    stage: build
    steps:
      - uses: builtin/build-image@1
      - uses: builtin/sbom@1
      - uses: builtin/sign@1
        with:
          key: COSIGN_KEY
          key_password: COSIGN_PASSWORD
```

| Step          | Parameters                                                                                                                                                                                                                                                                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Generate SBOM | "Image" empty = the image built by this job; "Artifact name" default `sbom`, file inside the archive `sbom.cdx.json`, kept 7 days, at most 32 MiB; "Format" supports `cyclonedx-json` only                                                                                                                                                                                    |
| Sign image    | "Signing key credential" required; "Key password credential" empty = no password; "Image" empty = the image built by this job, signing is refused when no digest resolves; "Attest SBOM" empty = attached automatically when an earlier step of this job generated an SBOM for the same image; "Attest provenance" on by default; "Upload to transparency log" off by default |

Results: a "Signed" marker and an SBOM marker appear next to the version name; the provenance drawer shows the public key fingerprint, signing time and verification commands. The policy rules "Require signature" and "Require SBOM" check this at release time, see [Delivery policies](cicd-ops.md#policy).

Common problems:

- The signing step reports the credential as unavailable: the run is not on a tag or the application's default branch, so the protected credential was not injected.
- No "Signed" on the version after signing: the signature is recorded on the version only when the signed digest matches the version digest; confirm you signed the image built by this run.
- Signature or SBOM keys written into outputs by script steps are dropped; only builtin steps may write these outputs.

> [!WARNING]
> Credentials are injected as environment variables into every script step of the same job. For stronger isolation, put signing in a separate job or a separate pipeline.

### History and template upgrades {#revisions}

The "History" tab lists historical versions of the definition, the actor and the time; only platform-edited pipelines have it. Each pipeline keeps the most recent 50 versions.

- "View": shows this version's YAML.
- "Compare with current": shows the diff between this version and the current editor content.
- "Restore this version" (requires the "Edit pipeline" permission and the "Develop" level): loads it into the editor and returns to the "Definition" tab. After restoring you still have to click "Save"; unsaved changes are replaced.

Pipelines generated from a template show the template in their header. When the template has a new released version, the page offers an upgrade; with the "Edit pipeline" permission, clicking "Upgrade template" re-renders with the stored template parameters and overwrites the current definition — the previous definition can be recovered from "History". The upgrade overwrites manual changes you made on top of the template; re-apply them afterwards against the history.

## Triggers {#trigger}

Trigger rules live in the definition, configured under "Triggers & settings" on the canvas or under `on` in YAML. The "Triggers" field in the pipeline header lists the rules currently in effect; with no rule at all it shows "Manual / API only".

| Trigger       | Configuration                                                                                                                                                                                                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Push          | "Branches" supports globs such as `main`, `release/*`; empty matches all. Can be filtered further by changed files: with "Paths" filled, at least one changed file must match to trigger; nothing triggers when every changed file falls under "Ignored paths"                |
| Tag           | "Tag patterns" such as `v*`; empty matches all                                                                                                                                                                                                                                |
| Merge request | "Target branches", empty matches all; draft merge requests do not trigger by default, and also trigger once "Include drafts" is on                                                                                                                                            |
| Schedule      | Click "Add schedule" and fill a cron expression, time zone and branch. cron has 5 fields (minute hour day month weekday); forms like `@daily` are not supported; an empty time zone defaults to `Asia/Shanghai`; an empty branch defaults to the application's default branch |
| Manual        | Any pipeline can be run manually; with "Manual" on you can define "Inputs" filled at run time                                                                                                                                                                                 |
| API           | Trigger from external systems with the call token, see [API trigger](#run-api)                                                                                                                                                                                                |

Glob rules: `*` matches any characters except `/`, `**` matches any characters including `/`, `?` matches one character. So `release/*` matches `release/1.2` but not `release/1.2/hotfix`; to match every branch leave it empty or write `**`. When the application has a subdirectory configured, path filters only look at changes inside it, with paths written relative to the subdirectory.

```yaml
on:
  push:
    branches: [main, "release/*"]
    ignore_paths: ["docs/**"]
  tag:
    tags: ["v*"]
  merge_request:
    branches: [main]
    draft: false
  schedule:
    - cron: "0 2 * * *"
      branch: main
      tz: Asia/Shanghai
  manual:
    inputs:
      - code: force
        name: Force release
        type: bool
        default: false
```

Each input:

| Item       | Description                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| "Code"     | The YAML `code`. Starts with a lowercase letter, lowercase letters, digits, underscores and hyphens only, at most 64 characters, unique |
| Name       | The YAML `name`, the title shown in the run dialog; empty shows the code                                                                |
| Type       | The YAML `type`: `string` (single line, default), `text` (multi line), `int`, `bool` (switch), `enum` (dropdown)                        |
| "Required" | The run is refused when unfilled and without a default                                                                                  |
| "Default"  | Used when not filled at run time                                                                                                        |
| "Options"  | Required for `enum`; the value must be one of them                                                                                      |

Run-time inputs enter the job as the environment variable `INPUT_<UPPERCASED CODE>` and are referenced as `inputs.CODE` in run conditions. Text values are at most 4096 characters; passing a parameter not declared in the definition is rejected.

The run identity and the ref used by each trigger:

| Trigger                  | Run identity        | Which branch or tag it runs on                                            |
| ------------------------ | ------------------- | ------------------------------------------------------------------------- |
| Manual                   | The person clicking | The branch or tag chosen in the run dialog                                |
| Push, tag, merge request | Application owner   | The commit that triggered it                                              |
| Schedule                 | Pipeline owner      | The branch in the schedule rule; empty = the application's default branch |
| API                      | Token owner         | The `ref` of the request; when absent, the application's default branch   |

When the run identity lacks the "Run pipeline" permission or the "Develop" level on the project, the trigger is refused.

Things to note:

- Push, tag and merge request depend on the code platform's webhook. When the application's webhook state is not "Connected", configure the webhook manually on the code platform first; only then do these three triggers work. The state turns "Connected" after the first delivery arrives. See [FAQ](cicd-ops.md#faq-webhook).
- Pushes whose commit message contains `[skip ci]` or `[ci skip]` trigger no pipeline. Branch or tag deletion events do not trigger either.
- With several schedule rules on one pipeline, each fires by its own cron but all run on the first rule's branch. When a scheduled trigger fails (for example the owner lost permissions), the pipeline is marked "Invalid definition" with a reason starting with `schedule:`.
- Nothing triggers when the application or pipeline is disabled or CI/CD is in maintenance mode.
- After an automatically triggered run is created, the platform reports the run status back onto the commit on the code platform.

### Manual run {#run-manual}

1. Click "Run" in the pipeline list or detail (requires the "Run pipeline" permission and the "Develop" level). Disabled pipelines, pipelines with an invalid definition and release pipelines have no such button.
2. Fill "Branch / tag". Only pipelines bound to an application have this field; it is required. Opened from the detail page it is prefilled with the application's default branch and can be picked from the repository's branches.
3. Fill the inputs declared in the definition; defaults are already filled.
4. Click "Run"; after submitting you are taken straight to the run detail.

Common messages:

- "The pipeline is disabled": enable it under "Settings".
- "Invalid inputs": a required input was not filled, or the branch or tag cannot be resolved in the repository.
- "The project reached its concurrency limit; new runs are queued": the run was created and starts once earlier runs finish.
- "CI/CD is in maintenance mode; new triggers are rejected": wait for an administrator to turn maintenance mode off.

### API trigger {#run-api}

1. In the pipeline detail, under "More", click "API trigger" (requires the "API trigger token" permission and the "Develop" level, and you yourself must have the "Run pipeline" permission).
2. The dialog shows the call token and an example call. The token is owned by you; runs triggered with it afterwards execute as you.
3. Copy and save it, then click "I have saved it".

The token is shown in plaintext only once. The entry under "More" then becomes "Reset token"; resetting asks for confirmation, the old token is invalid immediately and every external caller still using it fails. The new token is owned by the person who reset it.

Call with the POST method, putting the token in the `Authorization: Bearer <token>` header; the URL follows the example in the dialog. The request body is JSON:

| Field       | Description                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------- |
| `ref`       | Branch or tag. Defaults to the application's default branch; not needed for pipelines without an application  |
| `inputs`    | Input parameters, keyed by code. Same rules as a manual run                                                   |
| `requestId` | Optional, the caller's own request identifier, recorded on the run for reconciliation, at most 128 characters |

The call is refused when the pipeline is disabled, the token owner lost the "Run pipeline" permission or the "Develop" level on the project, or CI/CD is in maintenance mode.

### Merge requests from forks {#fork}

Merge requests from forked repositories do not trigger pipelines by default; someone with the "Approve / reject fork merge requests" permission and at least the "Develop" level on the project must "Approve" or "Reject" each one in [Fork approvals](/cicd/fork-request). The page has no menu entry: when requests are pending, the application owner is notified and it appears in "Needs my attention" on the workbench — click through from there, or open the address above directly (the "Pipelines" menu is required).

An approval triggers one run with the original payload, under the approver's identity; such runs do not receive protected credentials. A rejection triggers nothing and the record is kept. Open the merge request and confirm the change is trustworthy before approving.

### Comment commands {#mr-command}

Comment commands trigger actions by commenting on a merge request; the command goes on the first line and is case-insensitive:

- `/retest`: for each pipeline, take the most recent run — rerun only the failed jobs, or the whole run when everything succeeded.
- `/cancel`: cancels every active run of the merge request.
- `/deploy <environment> [app]`: releases the version produced by the latest successful run of the head commit to an environment; only dev and test class environments are allowed; the app must be named when the repository is bound to several.
- `/help`: replies with the command reference.

Rules:

- Commands are authorized by the platform account bound to the commenter. `/retest` and `/cancel` require the "Run pipeline" permission and the "Develop" level on the project; `/deploy` follows the normal release flow — permissions, levels, policies, approval, environment locks and promotion order all apply.
- Merge requests from forks cannot `/deploy`; `/retest` only reruns runs already approved for the current head commit.
- One comment is processed once; at most 5 commands per merge request per minute; unknown commands are treated as ordinary comments.
- The result is posted as a new comment on the merge request. Processed records are listed on the "Comment commands" tab of [Integrations](/cicd/integration) (requires the "Webhook deliveries" permission), with results "Accepted", "Rejected" or "Ignored".
- Webhooks created earlier or configured by hand may not have the comment event checked; enable it by hand in the webhook settings of the repository on the code platform: GitLab "Comments", GitHub "Issue comments", Gitea "Issue Comment" and "Pull Request Comment", Gitee "评论". The platform does not add it for you.
- When the "Comment commands" feature flag is off, comments are still received but not processed.

> [!NOTE]
> Before using comment commands, the commenter must bind their account on that code source: open "Account binding" in [Account Settings](/account/settings?tab=binding) and find the code source under "Code platform accounts". When the code source has authorized binding configured, click "Authorize and bind"; the page redirects to the code platform to sign in and authorize, returns automatically when done, and the binding is marked "Verified". Otherwise click "Bind" and enter the login on the code platform (the username, not the email or display name, with the same capitalization as on the code platform); the binding is marked "Unverified". The platform only accepts accounts bound this way; mappings matched automatically by email or username are used for notifications and cannot run commands. When someone without a binding comments a command, they receive a reply prompting the binding, and the author column of the record on the "Comment commands" tab shows "No bound platform account".

Binding rules:

- One login on one code source can be bound to only one platform account, and one platform account binds only one login per code source.
- An authorized binding is proven by the code platform and cannot be displaced by someone else typing the same login by hand; a typed binding is only a claim. When told the login is already bound to another platform account, first confirm you typed your own login; if it is really yours, ask an administrator to release the other binding on the "Account bindings" tab of [Integrations](/cicd/integration) (requires the "Manage code platform account bindings" permission), then bind it yourself. Administrators can only release bindings, not bind on your behalf.
- Once a code source has authorized binding configured, typed bindings can no longer run commands: comment commands are rejected with a prompt to rebind, the binding shows "Unverified" in account settings, and clicking "Re-authorize" completes the verification. During authorization the platform only reads your account information on the code platform, uses it once and discards it, and does not store the code platform's access token.
- Bind only your own account. If you bind someone else's login, their comment commands execute with your permissions.
- The first time a comment command is used, the platform records the user that login corresponds to on the code platform. If the login is later renamed or registered by someone else, commands are rejected with a prompt to rebind.
- With a typed binding, "Change" switches to another login; after "Unbind" you can no longer use comment commands on merge requests of that code source.

## Viewing runs {#run-detail}

[Runs](/cicd/run) lists the runs in your data scope, newest first. The page refreshes every 5 seconds while a run is in progress.

Filters: "Project", "Status" (multi-select), "Trigger" (multi-select), "Branch", "Time range" and "Triggered by me".

| Column         | Description                                                                        |
| -------------- | ---------------------------------------------------------------------------------- |
| "No."          | The run number, increasing within the pipeline; click it to open the detail        |
| "Status"       | Run status, see [Run and job statuses](#run-status)                                |
| "Pipeline"     | Pipeline name; the line below shows the project and application                    |
| "Branch / tag" | The branch or tag of the run; the line below shows the short commit and message    |
| "Trigger"      | Trigger source: manual, push, tag, merge request, schedule, API, upstream, release |
| "Actor"        | Run identity                                                                       |
| "Progress"     | Finished jobs out of total jobs                                                    |
| "Duration"     | From start of execution to the end; changes in real time while running             |
| "Created"      | When the run was created                                                           |

The run detail from top to bottom:

- Header: pipeline name and number, status and failure class ("Code", "Configuration", "Policy", "Infrastructure"), plus project, application and trigger source; runs created by a release carry a "Release" marker that opens the release detail. When the run is linked to an application and you can use log search, the application name also has "View logs": it jumps to log search with the application name as the service and the run's start (creation time when not yet started) to its end (now when unfinished) as the time range; where it appears is in [Entries on other pages](telemetry-overview.md#entries). Below are "Branch / tag", "Commit", "Actor", "Duration", "Created", "Started", "Finished"; "Version" appears when the run produced one, and merge-request runs show a "Merge request" link. Failure reasons show here. When queued for over 30 seconds a hint to check runners and the concurrency quota appears.
- The "Jobs" graph: each job's status by stage. The combinations of a matrix job are grouped, with the count of successful ones on the group. Click a job to see its detail below.
- Job detail: job name, status, the runner that executed it and the attempt number, failure reason, "Outputs" (the job's output key-values, copyable) and the log. Jobs that have not started show what they are waiting for; skipped jobs show why.
- Log panel: live output while running; view by step, search keywords, toggle timestamps, line numbers and wrapping, copy and download. A single job's log is truncated past 64 MiB. Platform-action jobs have no container log; while they wait for a deployment or an approval they show "Waiting for an external result", and the "Release" link in the top right of the job card opens the related release.
- "Artifacts": the files produced by upload-artifact steps; appears only when there are artifacts. Only the name and digest, job, size, entry count, creation time and expiry are shown — no download; artifacts are fetched inside a pipeline with the download-artifact step.

While a run is unfinished, the detail refreshes every 3 seconds.

### Run and job statuses {#run-status}

Run statuses:

| Status    | Meaning                                                                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Queued    | The run was created and is waiting for the project concurrency quota, the previous run of the same concurrency group, or its first job to start |
| Running   | At least one job has started                                                                                                                    |
| Succeeded | All jobs finished with none failed, unknown or cancelled. Skipped jobs do not affect success                                                    |
| Failed    | All jobs finished and at least one failed. Failure class and reason come from the first failed job                                              |
| Unknown   | All jobs finished, none failed, but at least one job has an unknown result                                                                      |
| Cancelled | The run was cancelled or timed out, with no failed or unknown jobs                                                                              |

Job statuses:

| Status           | Meaning                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| Waiting          | Waiting for prerequisite jobs to finish                                                                     |
| Queued           | Prerequisites met, waiting for a runner to pick the job up                                                  |
| Running          | A runner is executing its steps                                                                             |
| Waiting external | A platform action waiting for a release, approval, downstream run or Job Center result                      |
| Succeeded        | The job executed successfully                                                                               |
| Failed           | The job failed; the reason shows in the job detail                                                          |
| Cancelled        | The run was cancelled before the job finished                                                               |
| Skipped          | The condition was false, prerequisites did not succeed, or another combination of the matrix already failed |
| Unknown          | The runner lost contact; the platform cannot confirm the result                                             |

How jobs move through the statuses:

1. When the run is created, each job's condition is evaluated; false jobs go straight to "Skipped", the rest to "Waiting".
2. When the prerequisite jobs finish, the condition decides what follows:
   - Default (`success()`): enters "Queued" only when all prerequisites succeeded; becomes "Skipped" when a prerequisite failed, was cancelled, was skipped or is unknown.
   - `always()`: enters "Queued" once all prerequisites finished, regardless of outcome.
   - `failure()`: enters "Queued" when all prerequisites finished and at least one failed or is unknown; becomes "Skipped" when none failed.
3. Picked up by a runner it becomes "Running", ending as "Succeeded" or "Failed". Jobs that failed for platform reasons such as an unpullable image or an executor fault, with no step started yet, are retried once automatically on another runner.
4. When a runner is lost for longer than the job lease, its jobs become "Unknown". Rerun after confirming the runner is back.
5. When all jobs finish, the run resolves to succeeded, failed, unknown or cancelled per the table above.

### Cancel, rerun and failure analysis {#run-actions}

| Action                   | When available                                                                                  | Effect                                                                                                                                                                                                                                                   | Requires                                                                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| "Cancel run"             | While the run is unfinished                                                                     | After confirmation, queued jobs are cancelled at once, running jobs are told by the runner to stop, waiting jobs never execute. The header shows "Cancelling" until all jobs finish                                                                      | "Cancel run" permission; "View" level to cancel your own runs, "Develop" to cancel others' |
| "Rerun"                  | After the run finishes; release pipeline runs cannot be rerun                                   | Creates a new run: same commit, same inputs, reusing the definition and variables the original run had at the time; later edits to the pipeline definition are not carried over. Trigger source unchanged, actor is you                                  | "Rerun" permission and "Develop" level                                                     |
| "Rerun failed jobs only" | In the "Rerun" dropdown; selectable when the original run has failed, cancelled or unknown jobs | Same as "Rerun", but jobs that succeeded are recorded as succeeded with their outputs reused and not executed again                                                                                                                                      | Same as "Rerun"                                                                            |
| "Analyze with AI"        | When the run status is "Failed"                                                                 | The assistant reads the failed job's steps and the tail of its log, gives a conclusion, likely causes and suggested fixes, and classifies the failure as code / tests, definition / config, policy block or platform issue. "Analyze again" is available | "AI failure explanation" permission                                                        |

Runs of the release pipeline require starting a new release, see [Releases and rollbacks](cicd-app.md#release).

### Debug terminal {#debug}

After a job fails you can enter the retained workspace to investigate. Click the failed job in the job graph; when "Debug" appears in the top right of the job card, click it to open the terminal.

When the "Debug" button appears:

- You have the "Debug terminal" permission and are the triggerer of this run. No one else may enter, even with the permission.
- Both the run and the selected job are in the failed state. Jobs ended by cancellation, timeout or a runner shutdown keep no workspace.
- The job ran on a Docker-executor runner, the runner has not turned workspace retention off, and the runner is still online. The Kubernetes executor keeps no workspace.
- The workspace is still within its retention period.

| Limit               | Value                                                                         |
| ------------------- | ----------------------------------------------------------------------------- |
| Workspace retention | 1 hour after the job failed (can be shortened or disabled on the runner side) |
| Idle timeout        | Disconnected after 15 minutes without input or output                         |
| Session duration    | At most 1 hour                                                                |
| Output recording    | At most 4 MiB per session, marked "Recording truncated" beyond                |

The terminal starts in the job image with only the retained workspace mounted; no credentials or variables are injected into the container. Sessions are recorded: "Debug sessions" below the job detail lists the user, start time, duration, end reason and traffic of every session.

When you see "Debug terminal is unavailable: the job did not fail, the workspace has expired, or the runner is offline", check the conditions above one by one; it is also unavailable when the platform lacks the engine address and internal key the debug terminal needs — contact the deployment administrator. When the "Debug terminal" feature flag is off, the entry is hidden.

## Template versions {#template}

The templates offered in the onboarding wizard are maintained by administrators in [Template versions](/cicd/template). It is a tab under "Administration"; viewing requires the "Template versions" menu, and creating, editing, self-testing, publishing and withdrawing require the "Manage template versions" permission.

The page groups by template; each template is a card titled with the template name and key, listing its versions; more than 20 versions paginate within the card. "Filter by template" shows one template only.

| Column            | Description                                                                      |
| ----------------- | -------------------------------------------------------------------------------- |
| "Version"         | Version number, increasing within the template. Click to open the version detail |
| "Status"          | See the table below                                                              |
| "Name"            | Name and description of the version                                              |
| "Languages"       | Languages the template applies to                                                |
| "Params"          | Number of parameters in the parameter table                                      |
| "Pipelines using" | How many pipelines use this version                                              |
| "Self-test"       | Status of the most recent self-test run; click to open that run                  |
| "Updated"         | Time and actor of the most recent change                                         |

### Version statuses {#template-status}

| Status    | Meaning                                                                                                        | Actions available                     |
| --------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Draft     | The state after creation; invisible to the onboarding wizard                                                   | Edit, "Self-test", "Publish"          |
| Canary    | Visible and usable only by the selected canary projects                                                        | "Publish", "Withdraw"                 |
| Released  | Fully released, available to every project. One released version per template                                  | "Withdraw"                            |
| Withdrawn | No longer recommended; pipelines already using it are unaffected                                               | None, only a source for a new version |
| Built-in  | Templates shipped with the platform. When a template has no released version, the wizard uses the built-in one | None, only a source for a new version |

How statuses move:

- A new version is a "Draft".
- Publishing a draft or canary version: with "Canary projects" selected it becomes "Canary" (publishing a canary again can change the projects); without a selection it becomes "Released", and the template's previously released version automatically becomes "Withdrawn".
- Withdrawing a canary or released version makes it "Withdrawn". Withdrawing does not restore the previous version.
- A released version cannot go back to canary; a withdrawn version cannot be published again. To adjust, derive a new version from it.

### Create, edit and publish {#template-edit}

1. Click "New version", pick a "Source" and fill in what the table below asks for; after creation you land in the version detail. The new version number is the template's current maximum plus one.

   | Source              | What to fill in                                                                                                                                                                         | Content of the new version                                     |
   | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
   | "Built-in template" | Pick a built-in template                                                                                                                                                                | Copies the built-in template's definition and parameters       |
   | "Existing version"  | Pick a "Source version"                                                                                                                                                                 | Copies that version's definition and parameters, same template |
   | "Save pipeline as"  | Pick a "Source pipeline" (platform-edited pipelines only) and fill a "Template key" (starts with a lowercase letter, lowercase letters, digits and hyphens only, at most 32 characters) | Copies the pipeline's YAML; the parameter table starts empty   |

   "Name" empty keeps the source name, at most 64 characters; "Description" at most 255 characters; "Note" at most 512 characters.

2. Edit in the version detail; only drafts are editable. To change a version in another state, derive a new version from it.
   - "Basics": name, languages, description and note.
   - "Definition" tab: edit the YAML; reference parameters as `${param.<code>}`.
   - "Parameters" tab: maintain the parameters, see the table below.
3. Click "Save". Saving renders the definition with the parameter defaults and compiles it; the save is refused when compilation fails, a parameter outside the table is referenced, or the definition contains plaintext credentials.
4. Click "Self-test" to start a self-test run and jump to the run detail; the result also shows in the version's "Self-test" column. Save unsaved changes first.
5. Click "Publish" (save unsaved changes first). With "Canary projects" selected only those projects can see and use the version; without a selection it is fully released, replacing the template's current released version — pipelines using the old version get an upgrade hint, see [History and template upgrades](#revisions).

Each parameter:

| Item        | Description                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| "Code"      | The name referenced in the definition. Starts with a lowercase letter or underscore, lowercase letters, digits and underscores only, at most 32 characters, unique |
| Name        | The title shown in the onboarding wizard, at most 64 characters                                                                                                    |
| "Type"      | `string`, `text`, `int`, `bool`, `enum`                                                                                                                            |
| "Required"  | Whether the wizard requires it                                                                                                                                     |
| "Default"   | The value used when not filled; `bool` must be `true` or `false`                                                                                                   |
| "Options"   | Required for `enum`, at most 50                                                                                                                                    |
| Description | At most 255 characters                                                                                                                                             |

A version has at most 50 parameters. The definition references them like this, where `main_branch` is the parameter's "Code":

```yaml
on:
  push:
    branches: ["${param.main_branch}"]
```

"Withdraw" can carry a reason. The "Compare" tab lines up the current version against another; the default comparison target is the current released version (or the built-in template when there is none), and a built-in template or another version of the same template can be chosen.

### Preconditions for the self-test {#template-selftest}

- The platform probe is configured in [Overview](/cicd/overview) and the probe pipeline is bound to an application. The self-test runs on that sample application of the probe pipeline; without the probe the self-test is refused, see [Platform probe](cicd-ops.md#probe).
- You have at least the "Develop" level on the project of that sample application.
- Only drafts can be self-tested; templates of the release pipeline cannot.

The self-test renders the definition with the parameter defaults and runs as you on the sample application's default branch. The platform maintains a pipeline named `tpl-selftest-<template key>` (group `selftest`, manual trigger only) in the sample application's project to carry the self-test runs; do not modify it by hand.
