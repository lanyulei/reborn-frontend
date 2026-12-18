<!-- Translated from the zh-CN copy (itself synced from deploy/docs/upgrade.md); update this translation when the source changes -->

# Upgrade

All paths are relative to `deploy/`. Related docs: installation (see `deploy/docs/install.md` in the installation package), [Configuration reference](configuration.md), [Backup and restore](backup-restore.md).

> [!WARNING] > `compose-upgrade.sh` and `binary-upgrade.sh` have never actually been run, and the Helm chart upgrade has not been done on a real cluster either. Rehearse the first upgrade in a test environment, and always back up first.

## 1. Principles {#principles}

- One database, one set of migrations. The migration scripts live in `backend/core/migrations` and are compiled into core's binary (the `migrate` container in compose uses the core image; in the package it is `bin/migrate`).
- The release order is fixed: migrations → core → the planes → the frontend. Migrations only add, never change, and are designed for old and new versions to coexist briefly.
- core and cmdb must be released together at the same version. Both share the sync-source config structure in `kit/cmdbcontract`, which cmdb decodes strictly
  (an unknown field fails outright); adding or removing fields and upgrading only one side makes sync tasks fail to decode. The other planes should also match core's version. core and the frontend are released together too (permission codes and APIs change together).
- The shared keys used by all services must not change; keep the existing env files (or Secret).
- Required keys newly added by a release are added automatically to the existing env files by the install and upgrade scripts. Only keys whose name is entirely absent are added; a key that is present (even commented out or empty) is left alone — in compose a required key with an empty value makes the script stop with an error and you must fill it in. New non-secret options are not added automatically; compare against the template.

Pre-upgrade checks:

1. Read section 8, "Notes for this release", and do the checks or config changes it asks for first.
2. Back up ([Backup and restore](backup-restore.md) section 2). Restoring that backup is the only reliable way to roll the database back.
3. If you edited a service's config file, write down what you changed. A binary deployment replaces it with the new package's file on upgrade and the edits must be redone; compose override files and Helm's `configOverride` replace wholesale — compare against the new version's config file and add the new sections.
4. Job runners and CI/CD runners must match the platform version. After the platform upgrade, re-run `agent-install.sh` on each node with the new package and the same arguments (the env file is rewritten).

## 2. compose deployment {#compose}

```bash
scripts/compose-backup.sh                    # back up first, see backup-restore.md
scripts/compose-upgrade.sh --version 1.3.0   # sets .env's REBORN_VERSION to 1.3.0 and pulls that version's images (latest = newest release)
```

| Usage                                                 | Behaviour                                                                                                                                     |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `--version <version>`                                 | Changes `.env`'s `REBORN_VERSION` to this version (with or without `v`; `latest` resolves to the newest released version number) and upgrades |
| no arguments                                          | Re-pulls using the `REBORN_VERSION` already in `.env`. Rebuilds instead when both source checkouts exist locally                              |
| `REBORN_PULL=1` / `REBORN_BUILD=1` before the command | Force pull / force build from source; the two cannot be combined                                                                              |

Requirements: Docker Engine ≥ 23.0, compose plugin ≥ 2.20, and an existing `compose/.env` (without it the script errors — run `install.sh compose` first).

Source deployment (both checkouts on this machine): update both repositories to the target version's tag, then run `scripts/compose-upgrade.sh`.
The deployment package itself must be replaced as well: download the new version's package over `scripts/`, `compose/docker-compose.yml` and the rest (`get.sh` unpacks the new version into a new directory; copying the old directory's `compose/.env` over is enough; `.env` is not in the package).

The script's order:

1. Fill in the keys newly added by the new version and prepare the new images (pull or build).
2. Run the database migration with the new images while the old services are still running.
3. Update core and wait for it to be healthy; if it is not ready the script stops and the planes and frontend stay on the old version.
4. Update notify, cmdb, monitor, job, k8s, ai in turn (plus cicd and telemetry when the `cicd` and `telemetry` profiles are on), waiting for each to be healthy.
5. Update frontend and finally align the other changes in the compose file.

The script is re-runnable. When it fails midway, fix the cause and run it again:

| Where it stopped  | State at that moment                                                      | What to do                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Image pull failed | Nothing changed (`.env`'s `REBORN_VERSION` already points at the new one) | The version does not exist, or the registry is unreachable (change `REBORN_IMAGE_PREFIX` in `.env` to a mirror or your own registry) |
| Migration failed  | All services on the old version; the database may be dirty                | See section 7                                                                                                                        |
| core not ready    | Database on the new schema, core new, planes and frontend old             | Read the core logs the script printed, fix and re-run                                                                                |
| A plane not ready | Services before it new, the rest and the frontend old                     | Same as above                                                                                                                        |

Each service waits 300 seconds by default (`REBORN_WAIT`).

Post-upgrade check:

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml ps
```

Then open "System → System Status": "Versions" should show "Up to date", deployed components under "Dependencies and planes" should be "Available", and the "Version" column shows the version each service is actually running.

## 3. Binary deployment {#binary}

```bash
sudo scripts/binary-backup.sh                                  # back up first
sudo scripts/binary-upgrade.sh --version 1.3.0                 # downloads the package for this machine's architecture from Releases (latest = newest release)
sudo scripts/binary-upgrade.sh --package reborn-1.3.0-linux-amd64.tar.gz   # or use a local package
```

| Option           | Purpose                                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--version V`    | Downloads this version's package for the machine's architecture from Releases and verifies SHA256SUMS; `latest` = newest release                                               |
| `--package PATH` | Uses a local package (`.tar.gz` or the unpacked directory). Mutually exclusive with `--version`                                                                                |
| Neither          | When run from the `deploy/` inside the new package, installs that package; otherwise downloads the version the deployment package carries, and failing that the newest release |
| `--rollback`     | Switches back to the previous version, see below                                                                                                                               |
| `--keep N`       | How many recent version directories to keep after the upgrade, default 3                                                                                                       |
| `--prefix DIR`   | Install directory, default `/opt/reborn` (or the environment variable `REBORN_PREFIX`)                                                                                         |

Requirements: run as root; the machine was installed with `install.sh binary` (it has `/etc/reborn/reborn.env` and the `current` link); at least one `reborn@` service is enabled. The script refuses when the package's platform does not match the machine.

Order:

1. Download / unpack into `/opt/reborn/releases/<version>`.
2. Fill in the keys newly added to `reborn.env`; create `/etc/reborn/<service>.env` for enabled services that lack it (existing files are untouched).
3. Migrate with the new version's `bin/migrate` while the old services are still running. On migration failure the script stops and the services stay on the old version.
4. Switch the `current` link to the new version and reinstall the systemd units.
5. Restart core, wait for `/healthz`, then restart the enabled planes one by one.
6. Reload nginx (the frontend's static files follow the `current` switch).
7. Clean up old version directories.

What the upgrade does not do:

- It does not regenerate the nginx site config (`reborn.conf` keeps what was written at installation).
- It does not touch NATS (`reborn-nats.service` and `/etc/reborn/nats.conf`).
- It does not keep edited service config files: `current/configs` is replaced with the new package's, so edits must be redone ([Configuration reference](configuration.md) section 10).

When core is not ready the script stops: the planes are still on the old version but `current` already points at the new one; check `journalctl -u reborn@core`, fix and re-run, or roll back:

```bash
sudo scripts/binary-upgrade.sh --rollback      # switches back to the previous version and restarts every service (does not roll the database back, see section 7)
```

"The previous version" means the most recently modified directory under `/opt/reborn/releases/` other than the current version, so versions cleaned up by `--keep` cannot be returned to. With only one version present the script reports "no version to roll back to".

## 4. Helm deployment {#helm}

```bash
helm upgrade reborn oci://ghcr.io/lanyulei/charts/reborn --version <new version> -n reborn -f my-values.yaml
# or the script from the deployment package: ./install.sh helm --tag <new version> [-f my-values.yaml] [--oci] [--build]
```

Keep passing your own values with `-f my-values.yaml` as before (do not rely on `--reuse-values`; a new chart's new defaults would be overridden by the old values).
The migration runs as a pre-upgrade hook Job, and the Deployments are updated only after it succeeds. Unlike the scripts, Helm rolls every service at once after the migration completes.
Details in the "Upgrade" section of helm/reborn/README.md (see `deploy/helm/reborn/README.md` in the installation package).

## 5. Source deployment and local development {#source}

```bash
cd backend
make migrate            # migrates the dev database and the integration-test database (name reborn_test) to the latest; DSN from backend/.env
```

Then restart the services in the order "core → planes". Inside `backend/core/` there are also:

```bash
make migrate-version              # current version and dirty state
make migrate-down                 # roll back one version
make migrate-force VERSION=<n>    # writes the version number only, runs no SQL; for fixing dirty
```

## 6. Database schema version check {#schema-version}

At startup core can check whether the database version matches its embedded migrations, controlled by `REBORN_DATA_SCHEMA_CHECK`:

| Value            | Behaviour                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `off`            | No check                                                                                                                     |
| `warn` (default) | Logs one line and starts normally; on a mismatch `/healthz` gains a `schema: …` line and the system status page shows it too |
| `strict`         | Refuses to start when the database is behind or dirty; a database newer than the program is not blocked                      |

`strict` suits deployments that orchestrate their own release order, to prevent "started the new version without running the migration". All three install scripts already order migrations before core.
Value details in [Configuration reference](configuration.md).

"Versions" under "System → System Status" shows the same check plus two version numbers, "Database schema" and "Built-in schema":

| Page shows         | Meaning                                                                                  | What to do                                               |
| ------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Up to date         | Database and program match                                                               | Nothing                                                  |
| Migrations pending | Database behind the program; some features may error; "Pending migrations" counts them   | Run the migrations: re-run the upgrade script            |
| Migration failed   | Version table dirty; the schema may be incomplete                                        | See section 7                                            |
| Database newer     | Usually the program was rolled back, or an old instance is still up in a rolling release | Upgrade the program to the version matching the database |
| Unknown            | Version table unreadable, or the check is `off`                                          | Refresh later; confirm `REBORN_DATA_SCHEMA_CHECK`        |

The hint text on the page shows the source-deployment command (`make migrate`); for compose and binary deployments use the command from the matching section here.

## 7. Failed migrations, dirty state and rollback {#migration-failure}

When a migration script fails, the version table is marked dirty and no further migration runs. The remedy: repair the database according to the error, write the version number back to the one before the failure, then re-run.
The migration tool has four subcommands: `up` (run every unapplied migration; re-runnable), `version` (current version and dirty state), `force <version>` (write the version number only, no SQL) and `down` (roll back one version).

When a migration fails, the upgrade scripts say "see docs/upgrade.md section 6" — that is this section.

compose:

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml \
  run --rm --no-deps migrate -conf /app/configs version
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml \
  run --rm --no-deps migrate -conf /app/configs force <version from before the failure>
scripts/compose-upgrade.sh
```

Binary (the environment variables come from `/etc/reborn/reborn.env`; the lines below export it into the current shell):

```bash
set -a; . /etc/reborn/reborn.env; set +a
/opt/reborn/releases/<new version>/bin/migrate -conf /opt/reborn/releases/<new version>/configs/core version
/opt/reborn/releases/<new version>/bin/migrate -conf /opt/reborn/releases/<new version>/configs/core force <version from before the failure>
sudo scripts/binary-upgrade.sh --package <new package>
```

Source deployment: in `backend/core/`, `make migrate-force VERSION=<version from before the failure>`, then `make migrate`.

On rollback, in practice treat migrations as forward-only:

- Every migration currently ships a down file, but one `down` rolls back a single version, and many downs are lossy or conditional. For example, the down of a preset-data migration deletes only preset rows that were neither modified nor used and keeps the rest; downs that drop tables or columns lose data. Stepping back version by version has never been verified.
- The command to roll back one version exists (replace `force <version>` above with `down`; source: `make migrate-down`), but it must run with the new version's image / binary — the old version lacks the down files of the new migrations.
- Rolling back only the program and not the database usually works (`binary-upgrade.sh --rollback` does exactly that; compose checks the source out at the old version and re-runs the upgrade script, Helm uses `helm rollback`): migrations only add, and `strict` does not block "database newer than program" either. But this depends on what each release changed, is not guaranteed per version, and core and cmdb must still return to the same version.
- The reliable rollback is restoring the pre-upgrade backup (`compose-restore.sh` / `binary-restore.sh`), at the cost of losing everything produced after the upgrade. That is why backing up before upgrading is mandatory.

## 8. Notes for this release {#release-notes}

Migrations go up to 0202. The new migrations are all idempotent and do not overwrite existing data:

- 0142 cloud provider enum: adds six values to the "cloud provider" field of the built-in cloud resource models (Huawei Cloud huawei, Baidu AI Cloud baidu, Volcengine volcengine, Kingsoft Cloud ksyun, China Telecom Cloud ctyun, China Mobile Cloud ecloud). Only missing ones are appended; values and display names admins added themselves are kept as they are.
- 0143 preset roles: adds four roles, `builtin_viewer` (read-only viewer), `builtin_ops` (operations engineer), `builtin_developer` (developer) and `builtin_oncall` (on-call responder). They contain function permissions only (pages, page elements, APIs) and preset no data scope; they are not bound to any user automatically and do not touch existing roles, grants or user bindings. When a role with the same code already exists, the whole row is skipped.
- 0144 built-in agents: adds four agents (「故障初查」, 「告警降噪分析」, 「容量与到期巡检」, 「运维日报」), all read-only, disabled by default and with manual triggers only — they neither run nor call a model before being enabled. It also adds one account, `builtin_agent`: it cannot sign in (the password column is not a valid hash) and is bound to no role; for agents to see data an administrator must grant it a read-only role. When the username `builtin_agent` is already taken, neither the account nor the agents are created.
- 0145 built-in job scripts: adds seven read-only scripts to the script library (system overview, disk usage, top processes, listening ports, service status, log search, connectivity check). The scripts do not run on their own; they execute only when picked and submitted in "Quick Run", passing the high-risk-command rules and approval policies as usual.
- 0147 Audit permission codes: the menu entries of the four pages Login Log, Operation Log, Resource Changes and Container Operations move under "Audit", and their page permission codes move under `audit` (`audit.operation_log`, `audit.login_log`, `audit.cmdb`, `audit.k8s`, plus the element `audit.k8s.replay`). The migration rewrites the old codes in existing role grants verbatim into the new ones, so whoever could see a page before can still see it after the upgrade; API permission codes do not change. System, Resources and Kubernetes no longer have menu entries for these four pages, and the "Security audit" group of Kubernetes is renamed "Changes & Credentials". The page addresses move under `/audit/`, with the old addresses redirecting automatically. core and the frontend must be released together: upgrading only one makes the four pages temporarily invisible to non-super-administrators.
- 0148 third-party sign-in: adds tables for identity sources (OIDC / LDAP / Feishu / DingTalk / WeCom) and external account bindings. No identity source is preset; newly created ones are disabled by default, so sign-in methods are unchanged after the upgrade.
- 0149 service instance registry: every process of core and the planes periodically writes a heartbeat row, from which the system status page shows whether each plane is running, at which version, and how many instances are online.
- 0150 monitoring evaluation: evaluation tasks also record the "last completed evaluation" moment, from which the engine tolerates a few consecutive query errors, so a pending duration no longer restarts from zero because of one failed query round in the middle.
- 0151 login failure counting: the brute-force failure counter and the short lockout move from each instance's memory into the database, shared by all instances.
- 0152 code-platform account binding verification: a code source can register an OAuth app; once registered, binding a code-platform account requires authorizing on that platform. Existing bindings are all marked unverified and kept.
- 0153 preset role "Developer" loses global settings: `builtin_developer` no longer carries the two page elements "Maintenance mode / probe" and "Feature switches" of the Delivery overview page, nor the three write APIs behind them; the page itself stays visible. Only this one preset role changes; administrator-created roles are untouched. To let developers manage these global settings after all, tick them again for the role in Roles.
- 0154 protected tags: delivery apps gain protected-tag rules. Existing apps are unconfigured, which equals every tag protected — the same behaviour as before the upgrade.
- 0155 agents: adds an "input contains free text writable by platform users" flag; on runs and conversations carrying it, write operations are no longer auto-approved but go to a human decision. Existing runs and conversations keep the old behaviour.
- 0156 job credential scope: job credentials gain an "allowed roles" list. Existing credentials have it empty, meaning unrestricted; once configured, the submitter must be a super administrator or hold any one of the enabled roles, otherwise the run is refused (403 `JOB_CREDENTIAL_FORBIDDEN`).
- 0166 log and trace query audit: audit records gain a "show raw" flag column; queries that export or show raw text write an audit record first and fail with 503 `TELEMETRY_AUDIT_UNAVAILABLE` when the record cannot be written. Existing records have the flag set to no.
- 0168 built-in skill 「日志与链路排查」: the agent skill library gains a read-only skill (look up datasources, parse linking rules, search logs and traces), enabled by default but bound to no agent; it does not run on its own.
- 0169 log and trace datasource name list: the datasource dropdowns of the access scope, search settings and query audit pages switch to a list API carrying only ids and names (`telemetry.datasource.list_datasource_names`). The migration grants this new API to roles that could call the full list API or hold the menus of these three pages, so the pages keep working after the upgrade; the full list API's grants are not revoked.

SMS and voice call notifications (migration 0161): notification channels gain two types, "SMS" and "Voice call", delivered through Alibaba Cloud or Tencent Cloud. Three things to note when upgrading:

- The upgrade must reach migration 0161. It adds the tables SMS and voice need and the "skipped" status for delivery tasks, and changes no existing channel, route or subscription; without creating channels of these two types, notifications behave exactly as before.
- core and notify must upgrade to the same version. With only core upgraded, SMS and voice channels can be created on the pages but the old notify does not know these types and cannot send them; with only notify upgraded there is no place to configure them.
- Voice call outcomes, key acknowledgement and redial on no answer depend on the cloud provider calling back notify at `/callback/v1/voice/`. The gateway config shipped in the package already forwards the path; a binary deployment must re-apply the site config template, and a reverse proxy or WAF in front must allow it — see "Provider callback for voice notifications" in [configuration.md](configuration.md).

One new optional component: the logs and traces plane (telemetry, search over logs and traces). Not deployed by default; the upgrade needs no new variable for it, and core's environment and startup behaviour are as before. Users with the matching menu permission (super administrators and the four preset roles) see the new "Logs & Traces" menu; when the component is off, the log search and trace search pages say the service is unavailable. To hide it from a role, remove its menu permission in Roles. To enable it, follow components.md (see `deploy/docs/components.md` in the installation package) section 8; with both compose optional components (`cicd`, `telemetry`) on, raise `POSTGRES_MAX_CONNECTIONS` above 220.

Unified change records (migration 0162): the scattered per-module config-change trails merge into one table, `audit_event`, viewed on the new "Change Records" page in Audit. Notes for the upgrade:

- The upgrade must reach migration 0162. It creates `audit_event` and copies the existing rows of four old tables — resource model change audit, plugin operation records, on-call change records and code-platform account bindings — into it (record IDs and times unchanged; re-runnable). The old tables are not dropped this time; triggers are added on top: records written by an old-version process after the migration, or after rolling back to an old version, sync into the new table, so nothing is lost. The new version reads and writes only the new table. With many records this step takes time proportional to the old tables' row counts.
- Changes to users, roles and role grants are recorded from this version on (create, edit, delete, enable/disable, password reset, role binding, grant edits); there were no such records before.
- A new page permission "Change Records" (`audit.event`) and two API permissions (`audit.event.list_events`, `audit.event.list_modules`). The migration grants them to no existing role, so after the upgrade only super administrators see the page; tick it for roles that need it in Roles. It shows the change content of every connected module — grant with care. The existing record entries and permissions in resource model change audit, plugin details and on-call groups are unchanged.
- The "query audit" page of logs and traces moves under Audit: its menu permission code changes from `telemetry.audit` to `audit.telemetry`, the migration rewrites existing role grants verbatim, so visibility is unchanged; API permission codes do not change. The page address becomes `/audit/telemetry`, with the old address redirecting. core and the frontend must be released together: upgrading only one makes the page temporarily invisible to non-super-administrators.
- The retention `data.audit_retention.config_change` (default 365 days) now governs the whole `audit_event`, that is, the change records of all modules. Code-platform account bindings were never cleaned before; after the upgrade they are cleaned under this retention too. Set it to `0s` to keep them forever.
- Rollback: the down migration writes the rows belonging to the four old tables back into them and then drops the new table; the change records of users, roles and grants have no old table to return to and are lost. Rolling back only the program and not the database is safe.

Cost (migration 0163): a new module "Cost" pulls cloud bills into the platform daily, for viewing by product, region, project and department, with allocation rules and monthly budgets. Notes for the upgrade:

- The upgrade must reach migration 0163 (source deployments: core's `make migrate`; all three install scripts include it in their upgrade flow). It creates the module's tables, adds an index for looking up resource instances by external identifier (bills link to CMDB resources through it), and presets one notification route 「成本预算告警」 and two notification templates, changing no existing data. The route is bound only to the email channels enabled at the moment of migration; if there was no email channel then, pick a channel for the route in Routes, or budget alerts cannot go out.
- The migration grants Cost permissions to the four preset roles (those whose codes were not changed): `builtin_viewer`, `builtin_developer` and `builtin_oncall` get the Cost overview and Resource Cost pages, read-only, seeing only the cost of their own or managed departments (subordinates included) — with no allocation rule yet, all cost is unallocated and these three roles see empty pages; `builtin_ops` additionally gets every action of "View all costs", budgets, allocation rules and billing accounts. Administrator-created roles are untouched; tick what is needed in Roles. To keep a preset role from seeing Cost, remove its menu permission there. "View all costs" is a button permission under Cost overview that sees the amounts of all accounts and departments — grant it only as needed.
- Bill pulling is a core background task; no new service to deploy. API-pull cloud accounts require core to reach the provider's billing API outbound: Alibaba Cloud `business.aliyuncs.com`, Tencent Cloud `billing.tencentcloudapi.com`, AWS `ce.us-east-1.amazonaws.com`, Huawei Cloud `bss.myhuaweicloud.com` (HTTPS, port 443). Without outbound internet, only "file import" accounts can upload bill files.
- Billing-account keys are stored encrypted with the credential encryption master key (`REBORN_NOTIFY_MASTER_KEY`). Without a master key, API-pull accounts cannot be created (the page says no encryption master key is configured); file-import accounts are unaffected.
- core and the frontend are released together. Without billing accounts core contacts no provider billing API, and the other modules behave exactly as before the upgrade.

Expiry & Idle (migration 0164): Cost gains an "Expiry & Idle" page that scans the cloud hosts, cloud databases, cloud disks and EIPs in the CMDB every hour, listing subscription resources about to expire plus unattached cloud disks, unbound EIPs and stopped cloud hosts, with one reminder per day. Notes for the upgrade:

- The upgrade must reach migration 0164. It creates two tables (`cost_finding`, `cost_advisor_setting`) and presets one notification route 「到期与闲置提醒」 and one notification template (event type `cost.advisor.digest`), changing no existing data. The route is bound only to the email channels enabled at the moment of migration; if there was none, pick a channel for the route in Routes, or the reminder cannot go out.
- The migration grants permissions to the four preset roles (those whose codes were not changed): `builtin_viewer`, `builtin_developer` and `builtin_oncall` get the "Expiry & Idle" page, read-only, seeing only resources owned by their own or managed departments; `builtin_ops` additionally gets the two button permissions "Ignore and restore" and "Edit settings". Administrator-created roles are untouched; tick what is needed in Roles.
- The data comes from CMDB cloud discovery, not from bills: without a cloud sync source configured the page is empty. The last-30-days cost comes from Cost's bills; resources without bills simply show no cost.
- core and the cmdb collection service must upgrade together. Payment model and expiry time of cloud hosts are collected from this version on; Alibaba Cloud and Tencent Cloud hosts get expiry data only after the first post-upgrade collection completes — upgrading core alone means hosts never appear under "expiring". The frontend is released together as well.
- The daily reminder is on by default: after the upgrade, whenever matching resources are found, the day's reminder goes out after 9 a.m. (Beijing time), at most one per day. With no reminder recipients configured, the route 「到期与闲置提醒」 decides. To not receive it, turn the daily reminder off in the page's settings. The default expiry lead times are 30, 7 and 1 day and the idle observation window is 7 days, so idle resources are listed and reminded at the earliest 7 days after the upgrade.

Resources (migrations 0173, 0174, 0178 to 0182): this release gives the CMDB an environment dictionary, push-type sync sources, Kubernetes ingestion, cloud resource relations, ticket-driven status changes and registration completeness checks. Notes for the upgrade:

- 0173 environment dictionary: adds the table `cmdb_env` and backfills the environment identifiers already on resources, sync sources and container clusters. By default it only offers candidates and behaviour is as before; only with core's `cmdb.env_strict` enabled must the environment of resources and sync sources be an enabled dictionary entry.
- 0174 push-type sync sources: adds the table `cmdb_sync_push`; an external script or system POSTs a resource snapshot to the plane's push path (the callback path plus `/resources`, same token as the callback), after which it goes through the same reconciliation as other sources. 0180 adds a `mode` column to snapshots: `full` (full, default) or `merge` (incremental merge — updates only the listed resources, does not detect disappearance, accumulates across pushes). Without a push-type source created, the plane does nothing extra.
- 0178 relation type `vpc_has_database` (VPC → cloud database), created only when both endpoint models exist; models for VPCs and cloud databases with a configured detail layout gain a relation panel. The cloud collector now also declares the host a cloud disk is attached to (`host_attaches_disk`) and the subnet a host is in (`subnet_has_host`); both relation types were preset by 0098. The relations appear after the first post-upgrade collection; core and the cmdb collection service must upgrade together.
- 0179 Kubernetes ingestion into the CMDB: adds the group "Kubernetes", the models `container_cluster` (cluster) and `container_node` (node), the relation type `cluster_has_node` and two detail layouts. The data comes from sync sources whose provider is "Kubernetes": core's `cmdb` background loop group takes the clusters and nodes registered under Kubernetes into a snapshot each sync cycle. When deploying the worker separately, `SERVER_LOOPS` must include `cmdb` (empty = all groups, no change needed). Without such a source created, no resources are written.
- 0181 built-in job script: the script library gains 「上报主机事实到资源管理」 (`builtin_cmdb_report_host`), which reads the local hostname, IP, serial number, CPU, memory, disks and more and pushes them to a chosen push-type sync source in incremental mode. It sends one HTTP POST to the platform; everything else reads local information only. The push token is passed as a parameter and appears in the run record. It does not run on its own.
- 0182 read APIs for preset roles: the four roles preset by 0143 gain `cmdb.insight.list_envs` (environment dictionary candidates) and `cmdb.insight.list_tag_suggestions` (tag suggestions); only roles still holding the matching pages are topped up. Administrator-created roles are untouched; a custom role holding the resources page must tick these two APIs in Roles, or the environment dropdown and tag suggestions on the page come back empty.
- Ticket templates gain "change resource status automatically" under "after approval": once approved, the resources chosen in the form switch to the configured status, with the source shown in the change history as `ticket:<ticket number>`. Templates without it configured behave as before.
- Under data quality on the resource statistics page, "unregistered monitoring objects" appears: objects that alerted in the last 7 days but cannot be found in resources by their alert labels. The data comes from the Monitoring module's alert events; the section is hidden when Monitoring is not deployed.
- The field type "multi-select" is added, and fields can carry a default value (filled in only when creating a resource, never backfilled). Model definitions can be exported as JSON and imported into another environment (preview the diff first, then apply; adds only, never deletes), behind the page elements "Export model definition" and "Import model definition" and the API codes `cmdb.model.export_schema` and `cmdb.model.import_schema`. No preset role has them; tick them in Roles as needed.
- core, cmdb and the frontend are released together: the push-snapshot mode, the Kubernetes provider and the cloud resource relations are contracts shared by both services.

Provisioning (migration 0184): a new feature that creates, changes and destroys cloud resources from OpenTofu templates. When upgrading, note:

- 0184 creates the `provision_*` tables and the database role `provision_engine_role`; no existing table is changed.
- "Provisioning" appears under the "Infrastructure" group in the top navigation, visible only to roles granted the matching menu permission (administrators excepted). 0185 gives the four preset roles the matching pages and button permissions: the read-only viewer can see stacks, changes and destroy permits; the developer can request resources, submit changes, check and sync state, and request destroy permits, but cannot approve; the on-call responder can check and sync state and stop running jobs; the operations engineer gets every page and button except "Senior-approve change", "Senior-approve destroy permit" and "Declare data recovery", which an administrator grants explicitly to a small group.
- 0186 adds temporary credential issuance for the write credentials of cloud accounts (the credential fence): `provision_account.write_sts` and `provision_run.cred_expire_time`, plus for the engine database role the right to update one column. "Write credentials can be fenced" is now derived from the issuance configuration; for an account that had it set to true without an issuance configuration, the upgrade carries the effect over to "Allow production", so the stacks it can execute are the same before and after.
- 0187 adds to stacks the delivery project they belong to (`provision_stack.project_id`), records on runs the executor image used (`provision_run.executor_image`), and gives the engine database role the rights to update it and to register its instance heartbeat (so the system status page can show the provisioning engine and its runners). 0188 gives the four preset roles the query permission used to pick the owning project (`provision.stack.list_projects`); for administrator-created roles that have the "Stacks" page, tick this API in role management, otherwise the owning project drop-down cannot be loaded when creating or editing a stack. After upgrading to this version:
  - A stack can belong to a delivery project; who can then see or change it follows the level in that project (View to see, Develop to change, Release to change production stacks). Stacks that belong to no project — all stacks created before the upgrade — are not affected, and who can see or operate them is unchanged. A delivery project cannot be deleted while stacks belong to it.
  - Approving a plan that destroys or replaces resources, and approving a destroy permit, ask for the stack name to be typed.
  - Cross-stack references only go from an upper layer to lower ones (stacks in the same layer or the reverse direction cannot be chosen in the drop-down and are rejected on save). References registered before the upgrade that break the rule may stay as they are; they are marked "Wrong direction" in the References tab of the stack details, and have to follow the rule once changed. When an output of the lower stack changes, the upper stack shows "Inputs are out of date"; the plan details list the affected upper stacks.
  - A plan is blocked when a resource of a taggable type has no tags set (the default list is `provision.taggable_types` in the configuration reference). Existing resources that carried no tags before the upgrade: the next plan that touches them is blocked; add `var.platform_tags` in the template and generate the plan again.
  - Templates may include the dependency lock file `.terraform.lock.hcl`; when a version is published the platform raises two kinds of notices, stateful resources expanded by index and deletion protection left off; plans add notes on cascading deletes; failed runs show the error category.
  - The provisioning engine must be upgraded to this version together with core (it records the executor image when a run finishes, which needs the new column from 0187).
- 0189 presets the provisioning notifications: one built-in notification rule "资源编排通知" (matches `provision.*`, delivers to the enabled email channels and to personal subscriptions) and templates for four events — a plan was voided or expired, a run failed, a stack needs a check, a stack drifted. Recipients are the requester and the stack owner. With no enabled email channel the rule binds no channel and only personal subscriptions apply; an existing rule or template with the same name is not overwritten. To stop receiving them, disable this rule under the notification rules.
- 0190 lets a template version set its own run time limit (`provision_template_version.run_timeout_s`, 0 = use the platform setting `provision.run_timeout`). Existing template versions are all 0, so run time limits are unchanged by the upgrade; a new version may set 1 minute to 24 hours, which applies only to runs submitted afterwards.
- The static check at template version publishing now also refuses two block types: `import`, `removed`. Published template versions are unaffected, but versions containing these blocks already had their post-apply state refused by the platform; remove them in new versions. `moved` blocks may be used: a resource whose address changed shows as "Rename" in the plan, and the post-apply state check lets it through on that basis. This requires core, the provisioning engine and the runners to be upgraded together — an old runner still fails the plan when it meets `moved`. A run keeps at most 5 unadopted states.
- 0191 presets the templates for two pending-approval notifications: change plan pending approval (`provision.plan.pending_approval`) and destroy permit pending approval (`provision.permit.pending_approval`), sent to the people who can approve and whose level is high enough to change this stack (excluding the requester, at most 20 people; when there is none, to the super administrators). The route is the "资源编排通知" rule from 0189; an existing template for the same event is not overwritten.
- 0192 adds "restoring an older state version": it creates the table `provision_state_restore`, grants rights to the database roles of core and the provisioning engine, and presets the template for the pending-approval notification (`provision.state_restore.pending_approval`). The restore is carried out by the provisioning engine (one new background loop, on the same cadence as adopting unadopted states, using no extra database connections); when the engine has not been upgraded, an approved request keeps waiting and blocks new runs of that stack, and can be cancelled on the page.
- 0193 gives the preset roles the permissions for state version restores: all four preset roles that have the "Stacks" page can view restore requests; the operations engineer additionally gets the two buttons "Request state version restore" and "Review state version restores". Administrator-created roles are untouched; tick what is needed in role management.
- 0194 provisioning phase two, "out-of-band changes": creates five `provision_*` tables (drift items, handling requests, waivers, audit cursors and audit events), adds columns to stacks, cloud accounts, runs and plans (scheduled-check times, audit switch and automation identities, linked collection source, trigger, revert flag and so on) and grants the engine's database role. Behaviour changes after upgrading:
  - "Sync state" can no longer be started directly: for a drifted stack, request "adopt" in the "Out-of-band changes" tab, and the platform submits the run after another person approves; revert, waive and close work the same way, see the help docs. Scripts that call the `:sync` endpoint now get 409.
  - By default the platform runs a read-only check on every stack with resources once an hour (core setting `provision.check_interval`, `0s` turns it off). Checks use the read-only credential and change nothing, but they occupy runners; when the number of queued system checks reaches `provision.check_max_queued` (default 20), new ones wait.
  - Cloud accounts gain a "Use cloud audit log" switch, off by default. When on, the engine pulls the Alibaba Cloud / Tencent Cloud operation audit log with the read-only credential (which needs `actiontrail:LookupEvents` / `cloudaudit:DescribeEvents`). The engine gains two background loops (`audit-pull`, `audit-purge`) under a leader lock, without extra database connections; events are kept 90 days by default (engine setting `engine.audit_retention`). This part has not been verified against real cloud accounts.
  - Strict-tier stacks require the account to have the audit log connected. Stacks that were already strict are unaffected, but the next edit is rejected if the account is not connected; when a managed resource is changed outside the platform, the stack drops to standard automatically.
  - Resources synced into resource management by a cloud collection source that belong to a stack show the stack on their detail page and cannot be deleted in resource management (change them through the stack). For this to show, the cloud account must be linked to the collection source.
  - The runner protocol version rises to 2 (plan runs gained revert and waivers). core, the engine and the runners must be upgraded together: old runners cannot claim the new plan tasks and such runs stay queued.
- 0195 gives the preset roles the permissions for out-of-band changes: all four preset roles with the "Stacks" page can view drift items, handling requests and waivers; the operations engineer additionally gets the three buttons request, review and remove waiver, plus the audit progress query. It also presets the pending-approval notification template (`provision.drift.pending_approval`). Administrator-created roles are untouched; tick what is needed in role management.
- 0197 completes provisioning: adds a dependencies column to stack resources (`provision_stack_resource.depends_on`), columns on drift items and handling requests for writing values back to variables on adoption, and columns on cloud accounts for the fallback resource records and the orphan scan; adds a read-only "云上标签" (cloud tags) field to each of the seven cloud resource models; creates the outbox of the resource-management data plane, `cmdb_event_outbox` (the cmdb database role only has insert on it). Behavior changes after the upgrade:
  - Adopting the actual state: when a changed attribute is taken entirely from one variable, the platform writes the actual value back to the variable in a new revision once adoption succeeds (if a configuration was saved after the approval, the new revision is based on the latest one and variables already changed to another value are left alone); where it cannot be written back, the drift item states the reason. Before this, the configuration had to be edited by hand after adopting.
  - In resource management, the name and the sync-written fields of a resource managed by a stack can no longer be edited by hand, and it can no longer be retired or detached from sync by hand (previously only deletion was blocked); retiring another resource is refused as a whole when the cascade would reach it.
  - Cloud accounts without a linked cloud collection source: the platform creates a push sync source for the account, "资源编排 · <account name>", and records the stack-managed resources in resource management (identifier, type and region only). To opt out set `provision.inventory_fallback_off: true` in the core configuration. The core `provision` loop group gains one loop, `provision-inventory` (same group as the other provisioning loops; `SERVER_LOOPS` needs no change).
  - Cloud accounts with a linked cloud collection source: the Alibaba Cloud and Tencent Cloud collectors bring back the cloud tags, and every 30 minutes the platform scans each account; a resource that carries a stack tag but is not in the state is recorded as a suspected orphan (a hint only, the stack is not locked). Core gains one loop, `provision-orphan-scan`. Collecting cloud tags has not been verified against real cloud accounts.
  - When the cloud collection reconciliation changes the attributes of a synced resource, cmdb writes an event to `cmdb_event_outbox` and the event bus group of core publishes it on core's behalf (one more loop, `event-relay-cmdb`, in the same `bus` group as the existing `event-relay`; `SERVER_LOOPS` needs no change; cmdb itself does not connect to the event bus, so no new NATS account is needed), and provisioning schedules a read-only check for the stack that manages the resource. Without an event bus nothing is written or triggered.
  - The "Resources" tab of the stack details gains an "Inventory record" column and a "Dependencies" graph. Dependencies are recorded when the engine writes a state; states written before the upgrade have none, so arrows appear the next time the stack writes a state (an apply, a "State follows reality" run, or restoring a state version).
  - New configuration `provision.require_audit` (off by default): once on, a cloud account without the audit log connected cannot be used for a new stack and its stacks cannot submit a change plan.
  - Upgrade core, cmdb, the execution engine and the runners together, and migrate the database first in the order of section 1: the new engine writes states using the columns of 0197. With runners not yet upgraded, checks cannot read the resources' declarations and adoption does not write values back (the drift item states the reason); nothing else is affected.
- 0200 to 0202: provisioning phase 3 and a batch of fixes. Migrate the database to 0202 first, then roll out the new version; upgrading core, cmdb, the execution engine and the runners in the same batch is recommended. While old and new versions coexist every feature keeps its old behavior and nothing fails; the new behavior takes effect once everything is upgraded.
  - 0200 adds columns to runs, stacks, templates, template versions and plans, creates the tables for state operations, stack splits and merges and so on, relaxes several NOT NULL constraints on the run table, and grants rights to the database role of the engine; all of it is backward compatible. The runner protocol version goes up to 3.
  - 0201 adds an authoritative-scope column (`cmdb_sync_push.authoritative_models`) and an index to the push snapshot table of resource management, used to take resources recorded by provisioning through disappearance and retirement after they are destroyed; the column is empty for existing snapshots and their behavior is unchanged.
  - 0202 adds grants to the preset roles: the four preset roles that have the "Stacks" page gain the read APIs (template catalog, live options for variables, the list of state operations, lists and details of stack splits and merges); the operations engineer additionally gains importing existing resources, removing resources, exporting a stack, importing a state file, moving a stack off the platform, splitting and merging stacks, revalidating a template version and editing the cost estimation rules. Roles created by administrators are not touched; tick what is needed in role management.
  - The write entry points of the phase-3 features (importing and removing resources, importing a state file, moving a stack off the platform, splitting and merging stacks) are controlled by the core setting `provision.phase3_enabled`, off by default (the environment variable `REBORN_PROVISION_PHASE3_ENABLED` for compose and binary deployments, `provision.phase3Enabled` in Helm). Keep it off during a rolling upgrade and turn it on only after every instance is upgraded and the migrations have been applied: instances of the old version do not know these new run kinds, and turning it on early may let an old instance record a stack that was moved off the platform as in sync. The page entries for these features are all in the stack details: the "State operations" and "Transfers" tabs, plus "Import state file" and "Move off the platform" under "More". While the switch is off the entries are still shown, and submitting reports that the feature is not enabled.
  - Live options for variables and state export and import need core to reach the internal APIs of the execution engine: core has to know the engine's address (`REBORN_PROVISION_ENGINE_ADDR`) and both sides need the same signing key (`REBORN_PROVISION_INTERNAL_KEY`). On an installation that already runs the engine, one ordinary upgrade fills them in, and existing values are never overwritten: for compose run `scripts/compose-upgrade.sh` (it adds the address and a random key to `.env`); for binary deployments run `scripts/binary-upgrade.sh` (it adds them to `/etc/reborn/reborn.env`); for Helm run `helm upgrade` (the key is generated into the Secret created by the chart, and core and the engine roll once because they gain environment variables; with `existingSecret` you have to add this key to your own Secret). Until they are in place these return 503 and everything else works as before the upgrade.
  - The checks at template publishing are stricter: files with non-ASCII characters in identifiers or attribute names, with a BOM or control characters, with escapes or interpolation in block labels, with a malformed heredoc end marker, with an interpolation that spans lines or contains a comment, or with a multi-line block comment on the same line as code are rejected, and the reason names the file. Published template versions are unaffected; rewrite as indicated when publishing a new version.
  - While a stack has unadopted state awaiting review, every run other than a read-only check (generating a plan, applying, "State follows reality", requesting or approving a state version restore) is refused, asking you to handle the unadopted state first. A stack that already had unadopted state before the upgrade must adopt or discard it after the upgrade before it can be changed further.
  - When a run that changes the state fails and the runner cannot confirm that the state held by the platform is complete (the final state was only uploaded as unadopted state or left in the quarantine directory on the runner, the executor was killed or terminated for exceeding its memory limit, or the container exited abnormally), the stack enters "needs check" instead of "partially applied".
  - New configuration `provision.provider_sources` (unrestricted by default; environment variable `REBORN_PROVISION_PROVIDER_SOURCES`, comma-separated, `provision.providerSources` in Helm): the platform's list of allowed provider sources. Once configured, providers outside the list are rejected when publishing a template version, revalidating and submitting a run, and approved plans are voided at dispatch; after initialisation the runner also verifies that every provider actually installed is on the list declared by the template. Before tightening, confirm that the providers used by existing stacks are all on the list.
  - Variable value rules (length, regular expression, range, number of entries) are now validated on the server, and a configuration that breaks them cannot be saved; approving an "adopt" request requires a fresh check first when the stack's last check is more than an hour old (or older than the check interval, whichever is longer).
  - Fallback resource records (the "资源编排 · <account name>" sync source): after resources are destroyed or the account has no resources left, the resources recorded earlier are marked as disappeared and auto-retire after the grace period (one day by default); previously they kept showing as active. When a cloud account is linked to a cloud collection source later, the duplicate records in the fallback sync source auto-retire as well; the sync source is no longer created for an account with no resources to record. With more than 20000 resources under a single cloud account the recording is incremental, and destroyed resources are not retired automatically and have to be handled by hand.
  - Resource management: once the resources of a push sync source have been gone for longer than the grace period, the scheduler runs one more sync to retire them even without a new snapshot, and the run records show one extra scheduler-triggered record.
  - Each execution engine instance now holds up to 3 dedicated database connections outside the connection pool (2 before); reserve them per instance.
- The requirement production stacks place on the cloud account ("Allow production", or running with temporary credentials) is now checked earlier, when the stack is created and when a change plan is generated, instead of voiding the plan only at dispatch after approval. Existing stacks are unaffected, except that the next change plan is refused outright if the cloud account does not qualify.
- "Run consistency checks" now submits checks only for the stacks the current user is allowed to change, and stacks that already have a run in progress are no longer counted as "skipped".
- For runs to actually execute, deploy the provisioning engine and its runners: compose `COMPOSE_PROFILES` with `provision`, binary `--with-provision`, Helm `provision.enabled=true`; runners are installed with `scripts/agent-install.sh provision-runner`. Not deploying them does not affect other features.
- core gains the background loop group `provision` (this release adds the scheduled-check and audit-verdict loops to the same group). Deployments that split workers with `SERVER_LOOPS` must assign it to some process, otherwise plans are never generated, approved plans are never dispatched, and nothing reports an error.
- After restoring the database from a backup there is one more step, "Declare data recovery"; see [backup-restore.md](backup-restore.md).

The retention of config-change records now has a default: resource model change audit, plugin audit and on-call change records (all in Change Records now, see the previous paragraph) were previously kept forever; they now default to 365 days, and after the upgrade core deletes older records in batches in the background — irreversibly. To keep them forever, write `data.audit_retention.config_change: 0s` into core's config file before upgrading (see `configuration.md`).

One thing to check before upgrading: cloud discovery added six providers, and `huawei`, `baidu`, `volcengine`, `ksyun`, `ctyun` and `ecloud` are now reserved names of the built-in collectors;
newly registered plugins cannot use these names any more. If a CMDB collection plugin of the same name was installed before, the post-upgrade behaviour is unverified — check before upgrading:

```sql
SELECT i.name, b.name AS bundle
  FROM plugin_item i JOIN plugin_bundle b ON b.id = i.bundle_id
 WHERE i.group_code = 'cmdb'
   AND i.name IN ('huawei', 'baidu', 'volcengine', 'ksyun', 'ctyun', 'ecloud');
```

A compose deployment can run it like this:

```bash
docker compose -p reborn --env-file compose/.env -f compose/docker-compose.yml \
  exec -T postgres psql -U postgres -d reborn -c "<the SQL above>"
```

When the query returns rows, rename or retire the matching plugins first (together with the sync sources referencing them), then upgrade. In an environment where no plugin was ever installed the query returns nothing and the upgrade can proceed directly.
The `plugin_item` table was created by migration 0096; upgrading from an earlier version means the table does not exist and this concern does not apply.

Finally, this release extends the sync-source config structure of core and cmdb (multiple regions, more resource kinds, six new providers) — the two services must be released at the same version.
