<!-- Translated from the zh-CN copy (itself synced from deploy/docs/backup-restore.md); update this translation when the source changes -->

# Backup and restore

A compose deployment uses `scripts/compose-backup.sh` / `compose-restore.sh`; a binary deployment uses `scripts/binary-backup.sh` / `binary-restore.sh`. All paths are relative to `deploy/`.
Related docs: installation (see `deploy/docs/install.md` in the installation package), [Upgrade](upgrade.md), [Configuration reference](configuration.md).

> [!WARNING]
> These four scripts have never actually been run. Before relying on them, do a restore drill as in section 5.

There is no matching backup script for Helm deployments; see section 6.

## 1. What to back up {#what-to-backup}

Three things, none of them optional:

| What              | Where                                                                                                                                  | If lost            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Database `reborn` | PostgreSQL                                                                                                                             | All business data  |
| Upload directory  | core's `uploads` (a data volume in compose; `/var/lib/reborn/core/uploads` for a binary deployment): system logo, avatars, attachments | The uploaded files |
| Key files         | compose: `compose/.env`; binary: the whole `/etc/reborn/` directory; Helm: the Secret                                                  | see below          |

The keys in the key files are not equal:

- `REBORN_NOTIFY_MASTER_KEY` (the credential encryption master key) is irreplaceable. Notification channels, cloud accounts, cluster tokens, job credentials, code-platform credentials and so on are encrypted with AES-256-GCM under it before landing in the database;
  without this key those ciphertexts cannot be decrypted and the credentials can only be re-entered one by one in the UI. Its fingerprint is also registered in the `system_key_check` table and checked by every service at startup — a mismatch fails startup outright.
- `REBORN_K8S_INTERNAL_KEY`, `REBORN_AI_INTERNAL_KEY`, `REBORN_CICD_INTERNAL_KEY`, and `REBORN_TELEMETRY_INTERNAL_KEY` when the logs and traces plane is enabled, are signing keys between services; they encrypt nothing stored in the database but are equally fingerprint-checked: with a changed value the services refuse to start.
  If truly lost they can be recovered: stop the services involved, delete the matching rows in `system_key_check` (`name` is `k8s_internal`, `ai_internal`, `cicd_internal`, `telemetry_internal` respectively), then start core first with the new key (it registers them again).
- `REBORN_SECURITY_JWT_SECRET` can simply be replaced; the cost is every user signing in again.
- `POSTGRES_PASSWORD` (compose) and the `NATS_PASSWORD_*` values: when restoring into a fresh environment, initialize them with the values from the backup; changing them on an existing data volume does not change the passwords already in the database.

A database backup must therefore be kept together with the key files from that moment. A backup with only the database and no master key is incomplete.

## 2. Backup {#backup}

compose (services can keep running; the postgres container must be running and healthy, and the core image must be present locally — the script starts a throwaway container with it to pack the upload directory):

```bash
scripts/compose-backup.sh                 # output to compose/backups/<project name>-<YYYYmmdd-HHMMSS>/
scripts/compose-backup.sh /data/backups   # choose the output root directory
```

Binary (root; `pg_dump` / `pg_dumpall` / `pg_restore` must be present locally, no older than the server):

```bash
sudo scripts/binary-backup.sh                 # output to /var/backups/reborn/<YYYYmmdd-HHMMSS>/
sudo scripts/binary-backup.sh /data/backups
```

The backup directory contains:

| File             | Content                                                                                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reborn.dump`    | `pg_dump` custom format, the entire database `reborn`                                                                                                                                                                          |
| `roles.sql`      | Cluster-level role definitions without passwords (NOLOGIN group roles created by migrations are not in a database-level backup). Export can fail when the connecting account is not a superuser; the script skips it and warns |
| `uploads.tar.gz` | core's local upload directory. Absent when `/var/lib/reborn/core/uploads` does not exist in a binary deployment                                                                                                                |
| `env.backup`     | compose: the current `.env` file; binary: the whole `/etc/reborn` directory. Mode 600 / 700; not copied with `BACKUP_INCLUDE_ENV=0`                                                                                            |

The backup directory is created readable and writable by its owner only. At the end the script verifies with `pg_restore -l` that the exported archive can be read and errors out if not; an empty database export errors as well.

What is not backed up:

- In-flight events in NATS JetStream.
- Prometheus data (optional self-monitoring).
- The CI/CD engine's dependency cache and artifacts (rebuildable).
- Uploaded files stored on S3-compatible object storage (files written after switching the upload driver to `s3` are not in `uploads`; they are protected by the object storage's own means).
- Images, packages and source. Restoring requires being able to rebuild, pull, or obtain the package of the matching version again.

`env.backup` is plaintext secrets: store the backup directory at the level of protection the keys deserve (encrypted, access-restricted, off-site).
If you do not want secrets and data in the same place, use `BACKUP_INCLUDE_ENV=0` — but then store a copy of the key files safely elsewhere, in a way that can be matched to this database backup.

## 3. Suggested backup schedule {#schedule}

- Once a day, in the quiet hours; once more by hand before an upgrade.
- The scripts do not clean old backups; how many to keep and how to clean them is up to you.
- Backups must leave the machine: a backup on the same disk survives no disk failure.
- Do restore drills regularly — a backup that has never been restored does not count.

A cron example (replace the paths with your own; the compose run user needs docker permission, the binary one runs as root):

```
0 3 * * * /srv/reborn/deploy/scripts/compose-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
0 3 * * * /opt/reborn/current/deploy/scripts/binary-backup.sh /data/backups >> /var/log/reborn-backup.log 2>&1
```

## 4. Restore {#restore}

```bash
scripts/compose-restore.sh <backup directory>          # asks interactively; enter yes to continue
scripts/compose-restore.sh <backup directory> --yes    # no prompt
sudo scripts/binary-restore.sh <backup directory> [--yes]
```

> [!WARNING]
> Restore overwrites the current database and upload directory; all existing data is lost and this cannot be undone.

Requirements:

|                  | compose                                                         | Binary                                            |
| ---------------- | --------------------------------------------------------------- | ------------------------------------------------- |
| Run as           | A user with docker permission                                   | root                                              |
| Environment      | `compose/.env` exists (or the file `REBORN_ENV_FILE` points to) | The program is installed with `install.sh binary` |
| Tools            | Docker Engine ≥ 23.0, compose plugin ≥ 2.20                     | `psql`, `pg_restore` locally (postgresql-client)  |
| Backup directory | Must contain a non-empty `reborn.dump`                          | Same as left                                      |

The script's steps:

1. Compare the keys (see below); abort on a mismatch, with nothing touched yet.
2. Ask for confirmation; only `yes` continues; `--yes` skips the prompt.
3. Stop the application services (compose keeps postgres and nats running and ensures they are up; binary stops every enabled `reborn@` service).
4. Disconnect existing connections, drop and recreate the database `reborn` (binary takes the database name from the DSN).
5. Restore roles: roles already present in `roles.sql` are skipped, and the superuser `postgres` is untouched. Skipped entirely when there is no `roles.sql`.
6. Restore the data. Any single error aborts.
7. Restore the upload directory: empty the current upload directory, then unpack. Skipped when the backup has no `uploads.tar.gz`; the current directory is left untouched.
8. Migrate the database to the running program's version (the backup may come from an earlier one).
9. Start the services and wait for health (core first).

When it fails partway from step 4 on, the database is in an incomplete state and the services are stopped: fix the cause and re-run the script; it always starts over from recreating the database.

You must use the key files from backup time. When the backup directory has `env.backup`, the script first compares `REBORN_NOTIFY_MASTER_KEY`, `REBORN_K8S_INTERNAL_KEY` and
`REBORN_AI_INTERNAL_KEY` (a binary deployment compares `env.backup/reborn.env`) and aborts when they differ from the current ones; without `env.backup` there is only a warning, and with wrong keys the services will fail to start.
`REBORN_CICD_INTERNAL_KEY`, `REBORN_TELEMETRY_INTERNAL_KEY` and `REBORN_SECURITY_JWT_SECRET` are not compared by the script — confirm yourself that you are using the values from backup time.

Restoring onto a brand-new host:

```bash
# compose
cp <backup directory>/env.backup compose/.env && chmod 600 compose/.env
RESTORE_BUILD=1 scripts/compose-restore.sh <backup directory>     # prepare the images first when none exist locally: pull by default, build when both source checkouts exist

# binary: install the same or a newer version first (--db can be anything reachable), then put the backup's /etc/reborn back
sudo ./install.sh binary --package <package> --db '<DSN>'
sudo rm -rf /etc/reborn && sudo cp -a <backup directory>/env.backup /etc/reborn
sudo scripts/binary-restore.sh <backup directory>
```

Two more things when restoring a binary deployment onto a new host:

- The `reborn.env` put back carries the original host's database DSN (`REBORN_DATA_DATABASE_SOURCE`), and the restore script connects through it. When the new environment's database address or account differs, edit that line before running the restore script.
- The backup script tightened `env.backup` to owner-readable only. When NATS runs as `reborn-nats.service` on this machine, it reads `/etc/reborn/nats.conf` as the `reborn` user; after putting the files back, restore the installation's group and permissions: `sudo chown root:reborn /etc/reborn && sudo chmod 750 /etc/reborn && sudo chmod 644 /etc/reborn/nats.conf`.

Notes:

- When the backup comes from a version newer than the running program, do not restore onto the older program; upgrade the program to at least the backup's version first.
- Restore does not handle NATS: in-flight events are not in the backup.
- What restore produces is the state at the moment of the backup; data created afterwards is gone.
- A binary restore connects with the account from `reborn.env`: recreating the database requires its `CREATEDB` privilege — otherwise `DROP DATABASE` / `CREATE DATABASE` by hand first, then run the script.

### When provisioning is in use: declare data recovery after a restore {#provision-recovery}

Provisioning stores the OpenTofu state files in the database. The restored state is the state at the moment of the backup; changes executed after it are not recorded in it. Continuing to make changes directly can make the platform create resources that already exist again, or treat resources it does not recognise as superfluous. So after a restore proceed in this order:

1. Before the restore, stop the provisioning runners and the provisioning engine and make sure nothing is executing.
2. Restore the database and start core and the provisioning engine. Do not start the runners yet, or pause dispatch first in "Provisioning → Cloud accounts" in the UI.
3. On the same page, under "Global switches", click "Declare data recovery" and type `RECOVER` to confirm. Every unexecuted plan and destroy permit is voided immediately.
4. Start the runners and resume dispatch, then click "Run consistency checks" on the same page: the platform submits one read-only check for each stack not checked since the recovery, or in the "Needs check" state, so there is no need to open every stack. At most 200 are submitted at a time; with more stacks, run it again once that batch has finished. Until the checks complete these stacks cannot generate new plans.
5. Stacks whose check is consistent return to normal. A drift means the stack was changed after the backup: confirm the actual state in the cloud vendor console, then handle it as described under drift in the help document "Stacks and Requesting Resources".

Declaring a data recovery cannot be undone; do not use it when the database has not been restored either.

## 5. Restore drill {#drill}

The point is to confirm the backup can really produce a system you can sign in to with working credentials. Do it on another, isolated host if possible; the steps are exactly "Restoring onto a brand-new host" in the previous section.

A compose drill on the same host works too, with a different project name and a separate env file; data volumes are isolated by project name and the production data is never touched:

```bash
cp <backup directory>/env.backup /tmp/reborn-drill.env && chmod 600 /tmp/reborn-drill.env
# edit /tmp/reborn-drill.env: change REBORN_HTTP_PORT to a free port (e.g. 18080)
REBORN_PROJECT=reborn-drill REBORN_ENV_FILE=/tmp/reborn-drill.env scripts/compose-restore.sh <backup directory> --yes
```

Be aware during the drill that what you restore is a system that really does work: it carries the production notification channels, monitoring rules, sync sources, scheduled jobs, pipelines and credentials, and its background loops run as usual once it starts —
it may send notifications to real channels and execute tasks against real targets. Do it in an environment cut off from external networks, or shut it down right after verifying.

Verification checklist:

1. You can sign in with the account from backup time.
2. In "System → System Status", the deployed components under "Dependencies and planes" are "Available" and "Versions" shows "Up to date".
3. Open any configuration with credentials (a notification channel, a cloud account or a cluster) and use its test function to confirm the credentials decrypt.
4. Open any attachment or avatar and confirm the uploaded files are restored.

Clean up the drill environment (deletes the drill project's data volumes):

```bash
docker compose -p reborn-drill --env-file /tmp/reborn-drill.env -f compose/docker-compose.yml down -v
rm /tmp/reborn-drill.env
```

## 6. Helm deployment {#helm}

There is no script; handle the three things separately:

- Database: an external PostgreSQL uses its own backup; the chart's single-node PostgreSQL uses `kubectl -n reborn exec <postgres pod> -- pg_dump -U postgres -Fc reborn > reborn.dump`.
- Upload directory: core's PVC (`core.uploads`), or the object storage's responsibility after switching to S3. `helm uninstall` keeps this PVC by default (`core.uploads.keep`).
- Keys: `kubectl -n reborn get secret reborn -o yaml > reborn-secret.backup.yaml`. `helm uninstall` does not delete this Secret (`secret.keep`), but deleting the namespace does. When using `existingSecret` to provide your own Secret, back that one up.

Restore: install the chart with the same Secret first (`kubectl apply -f reborn-secret.backup.yaml`), scale to 0 replicas or stop the planes, `pg_restore` the database, then `helm upgrade` so the pre-upgrade migration brings the database to the current version.

> [!NOTE]
> The procedure above is written from the scripts' content; the scripts themselves have never been run for real. When the first drill hits problems, treat the scripts' actual behaviour as authoritative and report back so this page can be fixed.
