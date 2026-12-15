# FAQ

This page gathers frequently asked questions that cut across modules, grouped by topic. Each answer gives only the conclusion and where to look first; the details link to the document of the module involved. For a module's own questions, see the "FAQ" section at the end of its document.

## Sign-in and accounts {#account}

### Forgot the password {#forgot-password}

The sign-in page has no password recovery entry. Ask an administrator with the "Reset password" permission to reset it for you in [Users](/system/user); the new password is passed on by the administrator and the system sends no notice, see [Reset a password](system-user.md#reset-password). If you still remember the current password, change it yourself in [Security settings](/account/settings?tab=security).

### Asked to change the password first after signing in {#must-change-password}

When the deployment forces a change of the initial password (the `security.force_password_change` option, off by default) and the account still uses it, the page shows "This account still uses the initial password. Change it before using anything else." and takes you to "Security settings" in Account Settings. After the change you are returned to the sign-in page; sign in again with the new password, see [Change password](system-identity.md#change-password).

### Asked to turn on two-step verification first after signing in {#must-enable-mfa}

When the deployment requires two-step verification for sign-in (the `security.mfa.require` option, not required by default) and the account has not turned it on, the page shows "Two-step verification is required for this account. Turn it on under Security settings before using anything else." and takes you to "Security settings" in Account Settings. Turning on a one-time password or registering a passkey restores access immediately, without signing in again, see [Two-step verification](system-identity.md#mfa).

### Lost the authenticator or changed phones and cannot pass two-step verification {#mfa-lost}

At the second step of signing in, click "Use a recovery code", sign in with a recovery code saved when it was turned on, then re-bind under Security settings. When no recovery code is left, ask an administrator with the "Reset two-step verification" permission to reset it for you in [Users](/system/user), see [Reset two-step verification](system-user.md#reset-mfa).

### Signing in with a company account says no user is bound yet {#external-unbound}

This sign-in method does not create accounts automatically, and your external account is not linked to an existing user. Sign in with the password first and bind it in [Account binding](/account/settings?tab=binding); without an account, contact an administrator. See [External account not bound yet](system-identity.md#faq-unbound).

### An account suddenly cannot sign in {#cannot-login}

Four common causes:

- An administrator changed the account status to "Disabled", "Suspended" or "Resigned". None of these can sign in; changing it back to "Active" restores access, see [Change status](system-user.md#user-status).
- The password was changed or reset. After the owner changes it or an administrator resets it, existing sign-ins on all devices stop working immediately; sign in again with the new password.
- Two-step verification is on and the second step failed. For a wrong code see [The verification code is always reported wrong](system-identity.md#faq-mfa-code); without the authenticator at hand see [Lost the authenticator or changed phones](#mfa-lost).
- Too many wrong passwords in a row temporarily blocked sign-in. During the block even the correct password is refused; wait 1 minute and try again, see [Lockout rules for failed sign-ins](system-config.md#lockout).

## Permissions and missing menus {#permission}

### A new user sees almost nothing after signing in {#empty-after-login}

The newly created user has no role with permissions bound yet, only the permissions of the automatically bound default role. Ask an administrator to bind a role for them in [Users](/system/user), then have them refresh the page, see [Bind roles](system-user.md#bind-role). The four preset roles — read-only viewer, operations engineer, developer and on-call responder — are not bound to any user automatically, see [Preset and built-in roles](system-role.md#preset).

### A module is missing from the menu {#no-menu}

The top-bar groups and the sidebar show only pages you have permission for; a module none of whose pages you have permission for does not appear. Ask an administrator to tick the matching pages for your role in [Roles](/system/role), see [Grant permissions to a role](system-role.md#grant). When the administrator confirms they are ticked, go through [Pages ticked but the user still sees no menu](system-role.md#faq-no-menu) item by item.

### The administrator says permissions were granted but nothing changed here {#permission-not-effective}

After role permissions change, signed-in users must refresh the page for menus and buttons to follow the new permissions. When a refresh does not help, ask the administrator to confirm that the permission page was saved, that the role's status is "Enabled" and that the role is bound to you, see [How permissions take effect](system-role.md#effective).

### The page opens but has no "New" or "Edit" buttons {#no-button}

Your role has only the page permission, not the action permissions. Ticking only the page and none of its page tabs is read-only access to that page. Ask an administrator to tick the actions the role needs, see [Grant permissions to a role](system-role.md#grant).

### A button is grey, or clicking it reports no permission {#button-disabled}

Some modules have a second condition on top of button permissions; both must be satisfied to act:

| Module     | Second condition                                | See                                                       |
| ---------- | ----------------------------------------------- | --------------------------------------------------------- |
| Monitoring | "Manage" access on the rule group               | [Monitoring permissions](monitor-overview.md#permissions) |
| On-call    | Being an "Admin" of the on-call group           | [On-call permissions](oncall-overview.md#permissions)     |
| Incidents  | Being this incident's commander or responder    | [Roles in an incident](incident-overview.md#roles)        |
| Kubernetes | Enough data scope on the cluster and namespaces | [Two layers of permissions](k8s-overview.md#permissions)  |
| CI/CD      | Enough levels on the project                    | [CI/CD permissions](cicd-overview.md#permissions)         |

### The page opens but the list is empty {#empty-list}

Most likely no data scope is configured, not that there is no data. By module:

- CMDB: the role has no data scope configured, or none of the models in scope are enabled, see [The list is empty](cmdb-overview.md#faq-empty).
- Kubernetes: an empty cluster selector means no cluster is connected yet or the role has no data scope, see [The cluster selector is empty](k8s-overview.md#faq-no-cluster).
- Monitoring: the notice "No accessible rule groups. Ask an administrator for access." means the role has not been granted any group, see [Rule groups and access](monitor-rule.md#groups).
- CI/CD: only projects the role has been granted levels on are visible, see [Data scope](cicd-app.md#scope).
- Notifications: with a notification business scope on the role, the list shows only the data of the business selected in the "Business" filter, which defaults to the first in scope; switch to another business and look again, see [Business scope](notify-overview.md#biz-scope).

### A card or number is missing from the home page {#home-block}

Each block of the [Home](/home) page maps to a page permission; blocks you lack permission for are not shown: "Awaiting my action" and "Tickets I submitted" need the ticket list, "My on-call shifts" needs the on-call calendar, "My incidents" needs the incident list, "Resources I can see" needs resource instances. Entries under "Shortcuts" also appear by their own page's permission. A card that is present but empty means there really is no data, or that module cannot fetch it right now, see [Home](overview.md#home).

## Notifications not arriving {#notify}

### Channels are set up but no module's notifications arrive {#routes-empty}

Channels alone are not enough; a route must point to them. Routes are built in at installation for Monitoring, On-call, Incidents, Workflow, Tickets, CI/CD, Job Center, Kubernetes and other modules, but a fresh installation has no channel yet, so these routes' "Target channels" are empty and nothing is delivered. Open "Edit" on each route in [Routes](/notify/rule/route) and add the channel to "Target channels"; it takes effect about 10 seconds after saving, see [Enable a notification channel and test it](setup.md#notify).

### The channel test succeeded but no message arrived {#test-no-message}

A test does not send a message to the channel directly; it creates a test event that walks the full routing, template and delivery pipeline, so a route must match it. Look at the "Route status" of the event in [Events](/notify/trace/event); when it is "Routing failed", add a route whose event pattern is `notify.test` and whose target channel is the channel under test, see [Test a channel](notify-channel.md#test).

### An alert fired but no notification arrived {#alert-no-notice}

Open the alert's detail and look at the "Timeline" first: a "Muted" or "Inhibited" record means a noise-reduction rule stopped it; a notification record without you among the recipients means you should check the rule's recipients and who was on duty at that time; "No recipients" or "The notification was not delivered; it will be retried automatically" means you should check routes and channels in Notifications. The complete order is in [No notification received](monitor-notify.md#faq-no-notice).

### Finding which step a notification is stuck at {#trace}

Use [Delivery Trace](/notify/trace) and read the four tabs in order: the "Route status" under "Events", the "Status" and latest failure reason under "Dispatches", the result of every attempt in "Delivery Logs", and "Dead Letters". What to do for each state is in [Locating by step](notify-rule.md#trace-steps).

### Others receive email notifications but I do not {#no-email}

The recipient address of an email is taken from the email in the user's profile; without an email no email is produced. First complete the email under "Basic settings" in [Account Settings](/account/settings); when receiving through a subscription, also confirm that the matching route has "Add subscribers" on and an email channel among its target channels, see [Subscribed but not receiving](notify-rule.md#faq-subscription).

### Links in a notification do not open {#notice-link}

Detail links in notifications are built from the site's external address in the deployment configuration. Without it the link is a site-relative path, which does not open from an email or a group message. Ask an administrator to fill in the site's external address in the deployment configuration; the configuration keys are in the [Configuration reference](../ops/configuration.md) under Operations (visible to super administrators only).

### The person on duty did not get the shift reminder {#oncall-no-remind}

Confirm that the schedule has "Shift reminder" configured and enabled, then check whether the "Schedules" tab of the group detail shows the notice "On-call notifications cannot be delivered"; if so, follow it to add the route or channel in Notifications. "Send notification" can also resend once manually — the delivery result in the dialog shows which step is stuck, see [The person on duty did not get the shift reminder](oncall-schedule.md#faq-no-remind).

## Data missing or not updating {#data}

### An alert rule is enabled but no alert ever fires {#rule-no-alert}

Open the rule's "Evaluation records" and look at the "Evaluation result" and "Conclusion": a query error, the pending duration, being outside the active time, and being muted or dropped by a condition each have their own fix. With no evaluation records at all, check whether the evaluation engine is healthy in [Engine Status](/monitor/engine), see [Rule enabled but no alerts](monitor-rule.md#faq-no-alert).

### An alert arrived but no incident was opened automatically {#alert-no-incident}

Check in order whether the trigger rule is enabled, whether the alert was matched first by another rule earlier in the order, whether the alert severity is below the "Minimum alert severity", and whether it has not reached the threshold yet and sits in the "Candidates" tab of the [Incident List](/incident/list?tab=candidate), see [Alert arrived but no incident opened](incident-config.md#faq-no-incident).

### The container platform's list stops updating {#watch-stopped}

When "Auto-refresh stopped" appears above the list, auto-refresh has broken off — because of no permission, or concurrent connections over the limit. Click the notice to turn it back on, or click the refresh icon to refresh manually, see [Auto-refresh stopped](k8s-overview.md#faq-watch).

### A job or pipeline stays queued {#queued}

Both start executing only with an online, enabled, matching runner; note that their runners are registered separately. For Job Center executions see [Runners](/job/runner), see [Execution stays queued](job-run.md#faq-queued); for CI/CD runs see the [Runners](/cicd/runner) and the project's concurrency limit, see [Runs stay queued](cicd-ops.md#faq-queued).

### Saving a credential says no encryption key is configured {#secret-key}

Cluster credentials, job credentials, CI/CD credentials and other secrets are all encrypted with the encryption key from the deployment configuration. Without a key configured these cannot be saved, and there is no page to configure one; the deployment operator has to add it in the deployment configuration. The notice of each module is in [Cluster credentials](k8s-cluster.md#faq-secret-key), [Job credentials](job-manage.md#faq-secret) and [CI/CD secrets](cicd-ops.md#faq-secret).

### A module's pages do not open, or keep erroring {#module-error}

Ask an administrator with the "System Status" permission to open [System Status](/system/status): first check that the state in the top right corner of the "Versions" card is "Up to date", then that the "State" of the component under "Dependencies and planes" is "Available". When a state is "Unavailable", the "Details" column gives the reason, see [System status](system-config.md#status).

### AI summaries, AI drafting and the like do not work {#ai-unavailable}

The notice text differs slightly per module — for example Incidents shows "Assistant model is not configured" and the assistant shows "The assistant is not configured yet. Please contact an administrator." — but the cause is the same: the administrator has not configured an assistant model yet. An administrator can see in "Optional features" of [System Status](/system/status) whether "Chat model (assistant, AI summaries, agents)" is enabled and why not, see [Optional features](system-config.md#features).

### Finding who changed a piece of data {#who-changed}

In [Operation Log](/audit/operation-log) choose the "Module" and "Time range", or enter the data's identifier under "Object", and expand the matching record to inspect the request parameters, see [Operation log](system-config.md#operation-log). Container platform operations are in [Container Operations](/audit/k8s).

## Help documents {#help}

### Opening the document for the current page {#open-doc}

Click the question mark icon at the right of the top bar on a page to open that page's document in a new tab; when the page has no document yet, the help home opens. "Help" in the avatar menu also enters it, see [How to open it](welcome.md#entry).

### Searching the documents {#search-doc}

Click the search box, or press Ctrl K (⌘ K on a Mac) anywhere in the help. It searches every document in the current language, and results jump to the matched section, see [Search](welcome.md#search).

### The interface is in another language but the document is in Simplified Chinese {#doc-language}

Documents follow the interface language. When a document has no version in the current language, the Simplified Chinese version is shown with a notice at the top, see [Language](welcome.md#language).

## Still stuck {#still-stuck}

- First decide which module the problem belongs to and look in the "FAQ" section at the end of that module's document; the module list is in [Product overview](overview.md).
- On a freshly installed environment, many "cannot see" and "cannot send" problems come from initialization not being finished; check against [Initial setup](setup.md).
- To walk a complete chain from scratch, follow the tutorials: [Your first alert](tutorial-first-alert.md), [From alert to postmortem](tutorial-alert-to-incident.md), [Launch a ticket service](tutorial-service-request.md), [Deliver an app to a cluster](tutorial-deliver-app.md).
