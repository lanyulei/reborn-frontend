# System settings, status and audit

This page covers four things: changing the system's title, logo and footer in [System Config](/system/config); confirming every part of the system is healthy in [System Status](/system/status); registering, enabling and disabling plugin bundles in [Plugins](/system/plugin); and finding out who did what and when in the Audit pages.

## System configuration {#config}

Requires the "System Config" page permission. With only the page permission and no "Edit System Config" permission, the top of the page shows "Your role is not granted "Edit system config"; the content below is read-only.", the fields are disabled and there is no "Save config".

| Setting         | Description                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- |
| System title    | Shown in the header, the browser tab and the login page, at most 50 characters. Leave empty for the default title         |
| System subtitle | Shown on the login page only, as small text next to the title, at most 100 characters. Leave empty to hide                |
| System logo     | Shown in the header and on the login page; how to set it is in [Change the logo](#logo). Leave empty for the default logo |
| Footer text     | Copyright or description at the bottom of the page, at most 200 characters. Leave empty for the default                   |

All four are global and apply to every user, including the login page before anyone signs in.

To change them:

1. Adjust the settings you need.
2. Click "Save config".

Saving submits all four together. On success it says "System config saved"; the header, browser tab and footer of your current page update at once, no refresh needed. Other people and other open tabs get them after refreshing. Clearing a field and saving restores that field's default.

### Change the logo {#logo}

There are two ways to set the logo, pick one:

- "Upload" (default): click "Upload image" and pick a file; PNG, JPEG, SVG, WebP and ICO are supported, up to 2MB. A wrong format or size is not uploaded and the reason is shown.
- "Image URL": enter a reachable image address such as `https://example.com/logo.svg`, at most 500 characters.

A preview appears above once something is chosen. To go back to the default logo, switch to "Image URL", clear the address and save.

> [!NOTE]
> A successful upload says "Logo uploaded; save the config to apply it" — you still have to click "Save config". The system keeps only one uploaded logo; a new file replaces the previous one, so do not leave without saving after uploading.

## System status {#status}

Requires the "System Status" page permission. The page is read-only and serves to confirm every part of the system is ready after installation or an upgrade, or when a feature misbehaves.

The page queries once when opened and does not auto-refresh. The "Refresh" button sits at the top left, next to the time of the last query ("Updated at hh:mm:ss"); clicking it queries again. When a query fails, the top of the page shows "Failed to load system status" with a "Retry" button; the previous results stay visible below.

From top to bottom the page has three cards: "Versions", "Dependencies and planes" and "Optional features".

### Versions {#schema}

The card holds three items; the tag in the top right corner is the verdict:

| Field                           | Meaning                                          |
| ------------------------------- | ------------------------------------------------ |
| "Database schema"               | The schema version the database is on            |
| "Schema built into the program" | The schema version the current program needs     |
| "Pending migrations"            | How many migrations have not run; 0 when healthy |

| Verdict                            | Meaning and what to do                                                                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Up to date                         | Normal                                                                                                                                          |
| Migrations pending                 | The database schema is behind the program; some features may fail. The card tells you to run `make migrate` in the backend directory to upgrade |
| Migration failed midway            | The database schema may be incomplete. Check the migration output, fix the problem and run `make migrate` again                                 |
| Database is newer than the program | Usually caused by a program version rollback. Upgrade the program to a version matching the database                                            |
| Unknown                            | The schema version could not be read; refresh and retry later                                                                                   |

When the verdict is not "Up to date", the card adds a hint about what to do. The migration command runs on the server, not from the page; the upgrade steps are in the "Upgrade" page under Operations (visible to administrators only).

### Dependencies and planes {#components}

A table lists the 15 components the system depends on, one row with five columns: "Component", "State", "Version", "Live instances" and "Details". "Version" and "Live instances" come from each service instance's registration; components without registration leave the two columns empty, and when instances of one component differ in version, "Version" lists several.

| Component               | What it is                                   | What breaks when it is not healthy                                         |
| ----------------------- | -------------------------------------------- | -------------------------------------------------------------------------- |
| Platform service (core) | The main service behind pages and API        | Without an instance on background tasks, schedules and notifications stall |
| Database                | Storage of all data                          | Everything                                                                 |
| Event bus               | Carries events between services              | Cross-service links such as notifications, alerts                          |
| Notification pipeline   | The service that sends notifications         | Notifications and every module's notifications                             |
| Resource sync plane     | The service that runs resource sync          | Resource sync of the CMDB                                                  |
| Alert evaluation engine | The service that evaluates alert rules       | Monitoring                                                                 |
| Job engine              | The service that schedules jobs              | Job Center                                                                 |
| Job runners             | The nodes that actually run jobs             | Jobs keep queuing                                                          |
| Kubernetes plane        | The service that connects to clusters        | Kubernetes                                                                 |
| CI/CD engine            | The service that schedules pipelines         | CI/CD                                                                      |
| CI/CD runners           | The nodes that actually run pipelines        | Pipeline runs keep queuing                                                 |
| Provisioning engine     | The service that schedules provisioning runs | Provisioning                                                               |
| Provisioning runners    | The nodes that actually run OpenTofu         | Plans and runs keep queuing                                                |
| AI plane                | The service that provides model calls        | Assistant, agents, AI summaries                                            |
| Telemetry plane         | The service that runs log and trace queries  | Log search, trace search                                                   |

| State          | Meaning                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------- |
| Available      | Normal                                                                                                              |
| Down           | Configured but unreachable or without a live instance; the module's features suffer, reason in the "Details" column |
| Not configured | The component was not configured at deployment. Can be ignored when the module is unused                            |
| Unknown        | Cannot be judged right now; refresh later                                                                           |

### Reasons in the details column {#status-reasons}

When a state is not "Available" or "Enabled", the "Details" column gives the reason. These are the ones that need action:

| Details                                                                                       | Where it appears                                          | What to do                                                                                                                                                       |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unreachable                                                                                   | Database, AI plane, Telemetry plane                       | Check that the service is running and reachable over the network                                                                                                 |
| Disconnected                                                                                  | Event bus                                                 | Check that the event bus service is running                                                                                                                      |
| Connection URL is not configured                                                              | Event bus                                                 | The event bus address was not configured at deployment; add it in the deployment configuration                                                                   |
| No live instance                                                                              | Notification pipeline, resource sync plane, job engine, … | The service is not started or has exited; start it                                                                                                               |
| No instance runs background tasks (worker role); schedules and notifications will not advance | Platform service (core)                                   | Run at least one platform service instance with the worker role                                                                                                  |
| No runner registered yet                                                                      | Job runners, CI/CD runners, provisioning runners          | State is "Not configured". To use Job Center, CI/CD or provisioning, register in [Runners](/job/runner), [Runners](/cicd/runner) or [Runners](/provision/runner) |
| Internal key is not configured                                                                | Kubernetes plane                                          | State is "Not configured". To use Kubernetes, add the internal key in the deployment configuration                                                               |
| Service address or key is not configured                                                      | AI plane, Telemetry plane                                 | State is "Not configured". To use the AI features or log/trace search, add the plane's address and key in the deployment configuration                           |
| Probe failed or timed out                                                                     | Any component                                             | State is "Unknown". Refresh later; when it persists, check the database and the service                                                                          |
| AI plane is not configured, AI plane is unreachable                                           | Optional features                                         | First bring the "AI plane" row above to "Available"                                                                                                              |
| Model is not configured                                                                       | Chat model of Optional features                           | Configure the assistant model                                                                                                                                    |
| Model API key is not configured                                                               | Vector search of Optional features                        | Add the vector model's API key in the deployment configuration                                                                                                   |
| The pgvector extension is not installed in the database                                       | Vector search of Optional features                        | Install the pgvector extension in the database                                                                                                                   |
| Not configured                                                                                | Reranking of Optional features                            | No rerank model configured. Can be ignored when reranking is not needed                                                                                          |

The deployment configuration keys are in the "Configuration reference" page under Operations (visible to administrators only). This page only shows the state; none of it can be changed here.

### Optional features {#features}

A table lists the features that need extra configuration, one row with three columns: "Feature", "State" and "Details". The state is Enabled, Disabled or Unknown.

- Chat model (assistant, AI summaries, agents): all three kinds of features depend on it.
- Knowledge base vector search.
- Knowledge base reranking.

When disabled, the "Details" column gives the reason, such as "Model is not configured" or "Model API key is not configured"; how to handle each is in [the table of the previous section](#status-reasons).

## Plugins {#plugin}

[Plugins](/system/plugin) registers, upgrades, enables and disables plugin bundles; it requires the "Plugins" page permission. Plugins extend notification channels and resource collectors. Plugin files are put into the server's plugin directory by operators; the page only registers and manages them and cannot upload files.

Before starting: the service in question must have the plugin runtime enabled and the plugin files placed in its plugin directory, see [Enable the plugin runtime](../dev/plugin-manage.md#enable). Without that step, "Pending" is empty and the page says no file has been found.

### Register and upgrade {#plugin-register}

Registering a new bundle requires the "Create Plugin Bundle" permission; upgrading and rolling back a registered one require the "Edit Plugin Bundle" permission.

1. Click "Pending" above the list to open the discovered files.
2. Find a file in the "Pending" state and confirm that the "Instances" column shows every live instance already has the file and the "Signature" column reads "Verified".
3. Click "Register" on the row and confirm. When a bundle of the same name is already registered and this file is another version, the button is "Upgrade".

After registration each host instance loads it on its next comparison round; it does not take effect immediately. A file in the "Down" state cannot be registered; the row states the reason. What each state means is in [Register plugin bundles](../dev/plugin-manage.md#register).

### Bundle list and actions {#plugin-bundles}

The list shows "Bundle", "Group", "Version", "Plugins", "Instances", state and update time, searchable by "Bundle name / remark". The "Instances" column shows the counts of healthy and unhealthy instances.

| Action  | Permission required              | Effect                                                                                                                            |
| ------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Details | Page permission                  | View "Instances" and "History"                                                                                                    |
| Edit    | "Edit Plugin Bundle"             | Change the "Remark" and the "Resource and call limits"; limits left empty take the defaults                                       |
| Disable | "Enable / Disable Plugin Bundle" | Each instance stops its process; notification tasks using it go back to waiting, collection tasks fail, until it is enabled again |
| Enable  | "Enable / Disable Plugin Bundle" | Resume running                                                                                                                    |
| Restart | "Restart Plugin Bundle"          | Each instance starts a new process and switches only once it is ready; in-flight calls are unaffected                             |
| Delete  | "Delete Plugin Bundle"           | Each instance unloads it and stops the process. A bundle still referenced by business data cannot be deleted                      |

"Enable", "Disable", "Restart" and "Delete" sit under "More"; disable, restart and delete ask for confirmation. These actions run on each instance's next comparison round, not immediately.

When "Some host instances do not meet the security baseline" appears at the top of the page, an instance is running without required signatures or resource isolation, or several instances share one identity, see [The warning at the top of the page](../dev/plugin-manage.md#warnings). What each instance state means is in [Instance states](../dev/plugin-manage.md#instances); what each limit means is in [Resource and call limits](../dev/plugin-manage.md#limits).

## Audit {#audit}

The Audit pages collect the audit records of every module; all are read-only and cannot be changed or deleted. Each page has its own page permission, and pages without permission do not appear in the menu.

| Page                                    | What it records                                    |
| --------------------------------------- | -------------------------------------------------- |
| [Operation Log](/audit/operation-log)   | Every operation that modifies data                 |
| [Login Logs](/audit/login-log)          | Sign-in attempts                                   |
| [Change Records](/audit/event)          | Before and after of configuration changes          |
| [Resource Changes](/audit/cmdb)         | Changes of instances and models in the CMDB        |
| [Container Operations](/audit/k8s)      | Change records and terminal sessions of Kubernetes |
| [Log & Trace Queries](/audit/telemetry) | Every log and trace query                          |

The operation log, login log and change records are described in the next three sections; resource change audit, container operation audit and query audit each get a short section, with the details in their own module's documentation.

Operation log versus change records: the operation log records "which API was called, what was submitted, and whether it succeeded" and exists for every data-modifying operation; change records record "which object changed from what to what", exist only for modules wired into them, and only record successful changes.

The operation log and login log are kept for 180 days each by default; expired records are cleaned up automatically and cannot be recovered afterwards. The retention period is deployment configuration and cannot be changed on a page, see [Retention](#retention).

### Operation log {#operation-log}

Every operation that modifies data is recorded automatically, whether successful, refused or failed. Merely viewing data produces no record.

Click "Export CSV" at the top right of the list to download all records matching the current filters as a CSV file; above 5000 records, narrow the filters first.

The list shows time, operator, operation, target, result, IP address and latency (milliseconds). Operations without a signed-in identity show "Anonymous" as the operator. A failed result shows "Failed (status code)".

Filter by these conditions:

- "Time range".
- "Operator": username, fuzzy match.
- "Module": System, Resources, Containers, Monitoring, Incidents, On-call, Jobs, Delivery, Tickets, Workflow, Notifications, Knowledge, Agents, Assistant, Plugins, Files — 16 in total.
- "Target": the object's identifier, exact match.
- "Result": Success or Failure.
- "Log ID": the full ID is required.

Click the expand icon in front of a row for the details:

| Field                  | Description                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| API                    | Full name of the called API, copyable                                                                  |
| Permission code        | The API permission matching this API                                                                   |
| Error code             | Business error code on failure, empty on success                                                       |
| Log ID                 | Unique identifier of this record, copyable; can be pasted into the "Log ID" filter                     |
| Assistant conversation | When the assistant performed the operation, the matching conversation id; empty otherwise              |
| Request                | What this call submitted. Credentials such as passwords and keys are masked; long content is truncated |

When the result is a failure, the number in parentheses and the "Error code" together explain why.

When this operation has a more detailed record in resource change audit, container operation audit or change records and you have that page's permission, the details gain a "Change details" row; "View resource changes", "View container operations" or "View change records" jumps there. The other way round, "Operation log" links on other pages open this page with the log id and land directly on that record.

### Change records {#event}

[Change Records](/audit/event) puts the configuration changes of every module into one list: who, when, to which object, did what, and the content before and after. It requires the "Change Records" page permission; that permission sees the records of every connected module, so grant it with care.

What is recorded today:

| Module    | Objects                                                                | Actions recorded                                                                                                                                 |
| --------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| System    | Users, roles                                                           | Create, update, delete, enable, disable, password reset, self password change, role binding, permission changes                                  |
| Resources | Model groups, models, model fields, relation types, unique validations | Create, update, delete                                                                                                                           |
| Plugins   | Plugin bundles                                                         | Register, upgrade, update, enable, disable, restart, delete                                                                                      |
| On-call   | On-call groups, schedules                                              | Group and member changes; create, update, enable/disable and delete of schedules; manual notifications, substitutions, public address operations |
| CI/CD     | Code platform account bindings                                         | Hand-typed binding, verified binding, taking over an unverified binding, self unbind, administrator unbind                                       |

When a new module is connected later it appears in the "Module" filter by itself. The records the Resources, Plugins and On-call pages had of their own (the "Model changes" tab of resource change audit, the "History" of a bundle's details, the "Change records" tab of an on-call group) stay where they are and are the same data seen here. Instance-level resource changes and Kubernetes operations are large in volume and different in shape; they are not in this list and remain on their own audit pages.

The list shows time, module, object type, object, action, summary, operator and IP address. Records produced automatically by the backend show "System" as the operator.

Filter by these conditions:

- "Time range".
- "Module"; "Object Type" and "Action" can be chosen only after a module is selected.
- "Object": the object's name, identifier or summary, fuzzy match.
- "Operator": username, fuzzy match.
- "Object ID": the full identifier, exact match.
- "Request ID": the full request ID, exact match.

Click "Export CSV" to download all records matching the current filters as a CSV file that opens directly in spreadsheet apps; above 5000 records, narrow the filters first. The exported columns match the list, plus object ID, scope and request ID.

Click the expand icon in front of a row for the details:

| Field         | Description                                                                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Object ID     | The object's id or code, copyable                                                                                                                                    |
| Scope         | The object's parent, for example the model of a field or the group of a schedule; empty when there is none                                                           |
| Request ID    | The request id of this operation, the same as the operation log's log id; an "Operation log" link sits next to it when you have that permission                      |
| Change Detail | The content before and after. Credentials such as passwords and keys are masked; content too large is not stored and shows "Detail was too large and was not stored" |

A few notes:

- Password changes and resets record only that the event happened, never the password itself.
- When role permissions change, the detail holds the added and removed permission codes; beyond 200 changes in one save, only the first 200 and the total are stored.
- A save with no actual change (content identical to before) produces no record.
- Resource model changes, plugin operations, on-call changes and code platform account bindings that predate the upgrade to a version with change records have been migrated in; changes of users, roles and permissions are recorded only from the upgrade onwards.

### Login log {#login-log}

Sign-in attempts are recorded, showing username, result, IP address, User-Agent and sign-in time. Password sign-in and sign-in through LDAP, OIDC and the other [sign-in methods](system-identity.md) share the same set of results. Filter by username (fuzzy match), result and time range.

Click "Export CSV" at the top right of the list to download all records matching the current filters as a CSV file; above 5000 records, narrow the filters first.

Every password sign-in attempt is recorded. External sign-in methods record successful sign-ins, disabled accounts, token issuance failures, LDAP wrong passwords and lockouts, failed two-step verification, and these two failures: redirect-based sign-ins through OIDC, Feishu, DingTalk or WeCom that did not complete (authorization expired or reused, the identity source refused or returned an error), with the result "External sign-in not completed" — at that point the user is not yet known and the username is empty; and an external account that verified but has no matching user of this system (not bound, and auto create off for that method), with the result "User not found" and the external account's login as the username (the e-mail or display name when there is none). These two records hold only the source IP, User-Agent and result; authorization codes and identity source responses are not stored. Errors such as an unreachable LDAP directory server are not recorded. After 20 unfinished third-party sign-ins from one source within a minute, callbacks in that minute are refused outright and no longer recorded. During a temporary restriction after repeated failures, each round of restriction records only the first refused attempt with the result "Locked out"; the other refused attempts are not recorded.

| Result                         | Meaning                                                                                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Success                        | Signed in successfully                                                                                                                                                       |
| User not found                 | The entered username matches no account; for external methods, the external account has no matching user of this system                                                      |
| Wrong password                 | The password was incorrect                                                                                                                                                   |
| Account disabled               | The account is not active                                                                                                                                                    |
| Token issuance failed          | Internal error; when it persists, check [System status](#status)                                                                                                             |
| Locked out                     | Temporarily restricted after repeated failures; this attempt did not check the password                                                                                      |
| External sign-in not completed | A sign-in redirected to an external identity source did not complete, see [Verify after enabling](system-identity.md#verify)                                                 |
| Two-step verification failed   | The password or external account passed but the second step — code, recovery code or passkey — did not, see [Two-step verification at sign-in](system-identity.md#mfa-login) |

The sign-in page gives the same message for "User not found" and "Wrong password"; only here can they be told apart.

### Lockout rules for failed sign-ins {#lockout}

Reaching any of the thresholds below temporarily restricts sign-in:

| Counted over               | Failures |
| -------------------------- | -------- |
| Same username plus same IP | 5        |
| Same IP                    | 20       |
| Same username (any IP)     | 50       |

- The lockout lasts 1 minute; another attempt is possible afterwards.
- More than 10 minutes after the last failure, the counter resets.
- During the lockout no password is checked; a correct password is refused too.
- These numbers are fixed: there is no page to configure them and no way to lift a lockout manually; it expires on its own.

The main threshold counts "username plus IP", so someone mistyping the password from another address usually does not lock the account's owner out; several users behind one egress IP share the "same IP" counter.

### Resource change audit {#audit-cmdb}

[Resource Changes](/audit/cmdb) records who changed what and when in the CMDB; it requires the "Resource Changes" page permission. How to use it is in the CMDB documentation under [Resource change audit](cmdb-overview.md#audit).

### Container operation audit {#audit-k8s}

[Container Operations](/audit/k8s) records Kubernetes changes and terminal sessions on two tabs, "Change records" and "Terminal sessions"; it requires the "Container Operations" page permission. How to use it is in the Kubernetes documentation under [Operation audit](k8s-governance.md#audit); terminal replay is in [Terminal sessions and replay](k8s-governance.md#session).

### Query audit {#audit-telemetry}

[Log & Trace Queries](/audit/telemetry) records every log and trace query and requires the "Log & Trace Queries" page permission. How to use it is in the Logs & Traces documentation under [Query audit](telemetry-config.md#audit).

### Retention {#retention}

| Record                       | Default retention |
| ---------------------------- | ----------------- |
| Operation log                | 180 days          |
| Login log                    | 180 days          |
| Change records (all modules) | 365 days          |

Expired records are cleaned up once an hour; deletion is permanent. The retention is changed in the deployment configuration, see the "Configuration reference" page under Operations (visible to administrators only). Resource instance change history and container operation audit have their own retention configured per service, and the query audit retention is set under [Limits](telemetry-config.md#limits) of Logs & Traces; none of them are in the table above.

## FAQ {#faq}

### The title did not change after saving {#faq-title}

Confirm that "Save config" was clicked and the success message appeared. Other open browser tabs update only after a refresh.

### A module's pages will not open or keep failing {#faq-module}

Check [System status](#status) first: is the verdict in the top right of the "Versions" card "Up to date", and is the component in "Dependencies and planes" "Available"? When it is not, follow [Reasons in the details column](#status-reasons).

### The same user gets "Wrong password" repeatedly {#faq-brute}

Either the user forgot the password, or someone is trying to get in. Compare the IP address and User-Agent to judge the source; when needed, [Change status](system-user.md#user-status) or [Reset the password](system-user.md#reset-password) in Users. Repeated failures trigger a temporary lockout; the numbers are in [Lockout rules for failed sign-ins](#lockout).

### Find out who changed a record {#faq-who}

Pick the "Module" and "Time range" in the [Operation Log](/audit/operation-log), or type the record's identifier into "Target", then expand the matching row and read the request. Changes of users, roles, permissions, plugins and on-call configuration can also be seen before and after directly in [Change records](#event).

### A user says the password is right but cannot sign in {#faq-locked}

Filter by username in the [Login Logs](/audit/login-log). When the latest entry is "Locked out", a [lockout rule](#lockout) just triggered — wait 1 minute and retry; when it is "Account disabled", go to Users and [Change status](system-user.md#user-status).
