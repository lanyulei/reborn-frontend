# Incident configuration

[Incident Settings](/incident/config) decides how incidents are opened, who is notified and which playbooks are available. It has five tabs, each with its own permission, so you only see the ones you are allowed to; buttons such as create, edit and delete each carry a button permission as well.

| Tab                                    | Purpose                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------ |
| [Trigger Rules](/incident/rule)        | Which alerts correlate into incidents, and what the opened incident looks like |
| [Playbooks](/incident/playbook)        | Orchestrate jobs and workflows into recommendable, approvable response steps   |
| [Businesses](/incident/business)       | The businesses incidents belong to, with owners, schedules and notify groups   |
| [Sources & Webhooks](/incident/source) | Let external systems open incidents, and push incident events out              |
| [Settings](/incident/setting)          | Per-severity deadlines, general parameters, root cause categories              |

For a first configuration follow this order: Businesses → Settings → Playbooks → Trigger Rules. Rules reference the other three.

## Permissions {#permissions}

Each tab is a menu permission with button permissions below it, all assigned in [Roles](/system/role). Without a button permission the corresponding button is hidden.

| Tab                | Button permissions                                                          |
| ------------------ | --------------------------------------------------------------------------- |
| Trigger Rules      | Create rules, Edit rules, Delete rules, Replay test                         |
| Playbooks          | Create playbooks, Edit playbooks, Delete playbooks                          |
| Businesses         | Create businesses, Edit businesses, Delete businesses                       |
| Sources & Webhooks | Create / edit sources, Reset source tokens, Delete sources, Manage webhooks |
| Settings           | Save settings                                                               |

"Manage webhooks" covers creating, editing and deleting webhooks.

## Trigger rules {#rule}

Trigger rules correlate monitoring alerts into incidents automatically. Each alert matches rules in "Order" from smallest to largest and hits only the first one.

The list filters by keyword (rule name / description) and enabled state, and shows each rule's match condition summary, correlation key, severity, business and playbook, plus "Incidents": how many incidents this rule opened in the last 30 days.

An alert that fires is processed like this:

1. Silenced or inhibited alerts do not take part; alerts already linked to an active incident are not processed again.
2. The first enabled rule that matches in "Order" is found and the correlation key is computed.
3. When an active incident with the same correlation key already exists under that rule, the alert joins it directly, ignoring thresholds and the "Window (min)".
4. Otherwise the alert enters the candidate for this rule and correlation key. When the alert count and resource count in the candidate reach the thresholds, an incident opens; until then they keep accumulating in the candidate, until it expires after "Candidate TTL (min)" passes with no new alerts.
5. Once one rule has opened as many incidents as the "Storm threshold" within a minute, newly qualifying candidates no longer open incidents; they merge into the most recent active incident opened by that rule.

Creating, changing, enabling or disabling a rule takes effect for new alerts after about 30 seconds at most.

### Create a rule {#rule-create}

1. Click "New rule" in [Trigger Rules](/incident/rule).
2. "Basics": fill in the "Rule name" (required, up to 64 characters, must be unique) and "Order" (0 to 9999, default 100), confirm the "Enabled" switch (on by default), and optionally the "Description" (up to 255 characters).
3. "Match"; leaving every item empty matches all alerts:
   - "Minimum alert severity": alerts below this severity do not take part in correlation. It defaults to Critical on creation; "Any" means no severity filter.
   - "Resource types": enter model codes.
   - "Alert rule groups" and "Alert rules": narrow to specific groups or rules; at most 50 alert rules can be selected.
   - "Label matchers": filter by alert labels.
4. "Correlation & thresholds":
   - "Correlation keys": alerts with equal keys join one incident. Choose Business, Rule group, Alert rule, Resource (with upstream), or enter `label:<name>` to correlate by label, at most 5; empty means everything correlates into one incident. The default on creation is Business. With "Resource (with upstream)", a resource with an upstream correlates by its topmost upstream, so when the upstream has a problem the downstream alerts enter the same incident.
   - "Min alerts" and "Min resources": an incident opens when the thresholds are reached; below them the group first becomes a candidate. Both default to 1, meaning one alert opens an incident; "Min resources" of 1 means no limit. "Min alerts" accepts 1 to 1000 and "Min resources" 1 to 500.
   - "Window (min)": 1 to 1440, default 10. After an incident is auto-resolved, an alert with the same correlation key firing again within this period (30 minutes at most) reopens and joins the original incident. It is not the statistical window of the thresholds: how long a candidate accumulates is decided by "Candidate TTL (min)" in settings.
5. "Incident":
   - "Severity": a fixed severity, or "Derived from alerts" (fatal → S2, critical → S3, otherwise S4). The default on creation is derived from alerts.
   - "Title template": up to 255 characters. Left empty, an incident correlated into a business is titled "business name: alert rule name"; without a business, just the alert rule name. The variables are listed below.
   - "Business": always correlate into a fixed business; or fill in the "Business label key" and match the value of that alert label against the business's "Label values". When both are filled the fixed business wins and the label key has no effect; leave "Business" empty to route by label. When the label value matches no enabled business, the incident has none.
   - "Drill": when on, everything this rule opens is a drill.
6. "Responders":
   - Commander: pick the "Commander schedule" to take the person on duty, or name a "Fixed commander"; when both are filled the fixed commander wins. When neither is filled, or the schedule has nobody on duty at that moment or the fixed commander is disabled, the business's schedule and then the default schedule in settings are used in order.
   - Responders: turn on "Add backup on-call" (adds the current backup of the schedule the commander came from as a responder; no effect when the commander comes from "Fixed commander"; off by default), turn on "Add resource owners" (adds the owners of the affected resources as responders; on by default), pick "Add on-call group admins" (adds the administrators of the selected on-call group as responders, also notified at escalation level 2), or name "Fixed responders".
   - "Notify groups": which groups incidents opened by this rule notify, at most 10; left empty the business's groups are used. "Fixed responders" holds at most 20 people.
7. "Actions after opening":
   - "Playbook" and "Playbook mode": the two automatic modes take only the first runnable step of the playbook and propose one action; the remaining steps still have to be proposed by a person in the incident. "Recommend only" just shows the playbook in the incident overview; "Auto-propose (commander approves)" creates a remediation proposal that runs after the commander approves; "Auto-run per playbook approval policy" also creates a proposal, and whether it can run without approval follows the step's "Approval" and the auto-approve conditions. The two automatic modes require the playbook to have at least one step; a runbook-only playbook can only use "Recommend only".
   - "When all linked alerts recover": Hint only, Auto-mitigate, Auto-resolve; default Hint only. For S1, S2 and levels without "Allow auto-resolve" enabled under Severity policy, whatever is chosen only records "All linked alerts recovered" on the timeline.
   - "Generate AI summary": on by default; queued when the incident opens; requires a configured assistant model.
8. Before saving, click "Replay test" and confirm the result before submitting.

Variables available in the title template:

| Variable            | Meaning                                                             |
| ------------------- | ------------------------------------------------------------------- |
| `{{rule}}`          | Name of the alert rule of the first alert (not this trigger rule's) |
| `{{business}}`      | Business name; empty when there is no business                      |
| `{{count}}`         | Number of alerts in the group when the incident opens               |
| `{{labels.<name>}}` | Label value of the first alert; empty when the label is absent      |

The commander and responders must be active users and the "Commander schedule" must be an enabled schedule, otherwise saving shows "Invalid rule".

> [!NOTE]
> Without the alert-rule menu permission of Monitoring, "Alert rule groups" and "Alert rules" cannot be configured; matching by severity, labels and resource types still works.

### Replay test {#rule-test}

The replay test runs the rule currently in the form against real alerts from the last 24 hours and opens no incident. Calling it requires the "Replay test" button permission. The result shows how many alerts were scanned, how many matched and how many groups they formed, and whether each group "would open" an incident or only became a candidate.

The replay is an estimate and differs from real runs in a few ways: it scans at most 2000 alerts and lists at most 50 groups; it does not consider whether an earlier rule would match first; with "Resource (with upstream)" it does not look upstream; it does not simulate the storm threshold or candidate expiry.

A threshold set too low opens floods of incidents, too high and they never open; tune it with the replay result before going live.

### Edit, disable and delete rules {#rule-delete}

- Edit: click "Edit" on the row; the form is the same as for creation. Changes affect only alerts arriving afterwards; incidents already opened are unchanged.
- Disable: turn off "Enabled" while editing. A disabled rule no longer matches alerts; disable a rule you are not using for now instead of deleting it.
- Delete: click "Delete" and confirm. Incidents already opened are unaffected; candidates in progress expire.

## Playbooks {#playbook}

A playbook is a runbook plus an ordered set of steps, each running one job template or workflow. It appears in two places: "Recommended playbooks" in the incident overview (click the playbook name to view the runbook and steps), and as an option when proposing an action in the "Proposals" tab. Steps are optional: a runbook-only playbook is for recommendation only and cannot be proposed.

### Create a playbook {#playbook-create}

1. Click "New playbook" in [Playbooks](/incident/playbook), fill in the "Playbook name" (required, up to 64 characters, must be unique) and the "Description" (up to 255 characters).
2. "Agent account": steps run jobs or workflows as this account, whose permissions and risk gates apply as usual. Required when the playbook has steps; a runbook-only playbook can leave it empty.
3. Under "Steps" click "Add step", at most 20 steps, or none at all. Each step fills in:
   - "Step name": required.
   - "Type" and "Job template / workflow": what to run; "Type" defaults to job.
   - "Risk": low, medium or high risk; default medium.
   - "Approval": Run directly or After commander approval; default Run directly. "Run directly" does not skip approval but decides by risk: low risk, or medium risk proposed by a person, skips approval when the incident severity allows auto-approve; everything else still needs the commander. "After commander approval" always requires approval. Steps saved earlier as "Existing approval" keep showing as they were and behave like "Run directly".
   - "Targets": affected resources, upstream of affected resources, or the template default targets; default affected resources.
   - "Parameters": one `key=value` per line, at most 50, may reference the incident context; the variables are listed below.
4. "Recommendation": limits which incidents the playbook is recommended to; empty means no limit, and multiple filled items must all hold:
   - "Businesses": the incident's business is among the selected ones.
   - "Resource types": the incident has any affected resource of the given types.
   - "Label matchers": any linked alert of the incident has a label satisfying the condition.
5. "Runbook": instructions for responders, shown as plain text as written (line breaks kept), with URLs rendered as links; at most 64 KB (a CJK character takes about 3 bytes). Responders view it by clicking the playbook name under "Recommended playbooks" in the incident overview; viewing requires the "Playbooks" permission.
6. Confirm "Enabled" and submit. A disabled playbook no longer appears in recommendations or as a proposal option.

An incident's "Recommended playbooks" lists at most 10 enabled playbooks.

Parameter example:

```ini
ticket={{number}}
host={{ci.name}}
env={{labels.env}}
biz={{business}}
```

Variables available in parameters:

| Variable                                   | Meaning                                            |
| ------------------------------------------ | -------------------------------------------------- |
| `{{number}}` `{{title}}` `{{incident_id}}` | The incident's number, title and ID                |
| `{{severity}}`                             | Severity, `s1` to `s4`                             |
| `{{business}}`                             | Business name                                      |
| `{{labels.<name>}}`                        | Label value of the first linked alert              |
| `{{ci.name}}` `{{ci.attrs.<attr>}}`        | Name and attributes of the first affected resource |

> [!WARNING]
> High-risk steps always require the commander's approval before they run, whatever "Approval" says.

When saving shows "Invalid playbook", the usual causes are: the playbook has steps but no "Agent account"; the agent account is not an active user; or the agent account may not use a job template or workflow referenced by a step.

### Edit and delete playbooks {#playbook-edit}

The list filters by keyword (playbook name / description) and enabled state, and shows the steps, agent account, businesses and "Executions". "Executions" is how many times this playbook ran in the last 30 days and helps you see which playbooks are actually used.

- Edit: click "Edit" on the row; the form is the same as for creation.
- Delete: a playbook still referenced by trigger rules cannot be deleted and shows "Playbook is still referenced by rules"; replace or remove it in the rule first.

## Businesses {#business}

Businesses are the ownership dimension of incidents, used by filtering, statistics, notifications and on-call.

Click "New business" in [Businesses](/incident/business) and fill in:

| Field         | Description                                                                                                                                                                                                     | Default and limits                                                                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Code          | The open API identifies a business by its code                                                                                                                                                                  | Required; starts with a lowercase letter, may contain lowercase letters, digits, underscore and hyphen, up to 64 chars; must be unique and cannot be changed after creation |
| Name          | The name shown on incidents, in filters and statistics                                                                                                                                                          | Required, up to 64 characters                                                                                                                                               |
| Description   | A note                                                                                                                                                                                                          | Up to 255 characters                                                                                                                                                        |
| Owner         | The owner of this business                                                                                                                                                                                      | Must be an active user                                                                                                                                                      |
| Schedule      | The incident's commander defaults to the person on duty here. Schedules are created in the group detail of [Groups](/oncall/group)                                                                              | Must be an enabled schedule                                                                                                                                                 |
| Notify groups | Group identifiers of the notification domain, for example `$ops-pay`. Incident notifications are delivered via notification routes; how the identifier works is in [Notifications](incident-overview.md#notify) | Must start with `$` followed by 1 to 63 letters, digits or `:` `_` `.` `-`; at most 10                                                                                      |
| Resource      | The resources of this business                                                                                                                                                                                  | Optional                                                                                                                                                                    |
| Label values  | When a trigger rule reads one of these values from the "Business label key" of an alert, the incident belongs to this business                                                                                  | At most 50                                                                                                                                                                  |
| Order         | Position in the list                                                                                                                                                                                            | 0 to 9999, default 0                                                                                                                                                        |
| Enabled       | Disabled businesses do not take part in "Label values" matching                                                                                                                                                 | On by default                                                                                                                                                               |

The list filters by keyword (code / name) and enabled state. "Edit" changes everything except the code.

A business still referenced by unclosed incidents, trigger rules or sources cannot be deleted and shows "Business is still referenced"; you can turn off "Enabled" instead.

## Sources & Webhooks {#source}

This tab has two parts: "Sources" let external systems in, and "Webhooks" send incident events out.

### Sources {#source-token}

External systems use an access token to call the open API to open incidents, query them, append notes and mark resolution, and they can only act on incidents they created. Such incidents show "Open API" as their source.

1. Click "New source" in [Sources & Webhooks](/incident/source); requires the "Create / edit sources" button permission.
2. Fill in the "Name" (required, up to 64 characters, must be unique) and "Description", and pick the "Default severity" (S2 to S4, default S3; sources cannot open S1 incidents), "Business" and "Notify groups". "Business" is where the incident belongs when the request carries no `businessCode`; "Notify groups" follows the same rules as Businesses and falls back to the business's groups when empty.
3. "Allowed IPs" takes an IP or CIDR; empty means no restriction.
4. After submitting, a dialog shows the token and a usage example.

> [!WARNING]
> The token is shown only once. Copy it now. Afterwards the list shows only the "Token prefix".

Day-to-day maintenance:

- "Edit" changes the fields above; turning off "Enabled" makes this source's token unusable immediately.
- When the token is lost or leaked, click "Reset token" (button permission "Reset source tokens"); the old token stops working immediately and the caller must switch to the new one.
- "Delete" requires the "Delete sources" button permission.
- The "Last used" column tells whether the caller is still using it.

There are at most 100 sources.

### Open API {#open-api}

The open API does not use user sign-in; every request carries the header `Authorization: Bearer <access token>`, and both request body and response are JSON.

| Method and path                           | Purpose           |
| ----------------------------------------- | ----------------- |
| `POST /api/v1/open/incident`              | Open an incident  |
| `GET /api/v1/open/incident/{id}`          | Query an incident |
| `POST /api/v1/open/incident/{id}/note`    | Append a note     |
| `POST /api/v1/open/incident/{id}:resolve` | Mark resolution   |

`{id}` is the incident ID returned when opening. The last three only work on incidents opened by this source.

Request fields for opening an incident:

| Field          | Required | Description                                                                                         |
| -------------- | -------- | --------------------------------------------------------------------------------------------------- |
| `externalKey`  | Yes      | Idempotency key, 1 to 128 characters, usually the event ID in the external system                   |
| `title`        | Yes      | Title, up to 255 characters                                                                         |
| `severity`     | No       | 2, 3 and 4 map to S2, S3 and S4; omitted or 0 takes the source's "Default severity". 1 is rejected  |
| `summary`      | No       | Summary, up to 4000 characters                                                                      |
| `businessCode` | No       | The "Code" from Businesses; omitted takes the source's "Business". A missing code fails the request |
| `occurTime`    | No       | Occurrence time, RFC 3339 format; omitted takes the current time                                    |
| `ciNames`      | No       | Names of affected resources, up to 50, matched exactly by resource name; unmatched ones are ignored |

```bash
curl -X POST 'https://<platform address>/api/v1/open/incident' \
  -H 'Authorization: Bearer <access token>' \
  -H 'Content-Type: application/json' \
  -d '{
    "externalKey": "<external event ID>",
    "title": "支付网关 5xx 升高",
    "severity": 3,
    "summary": "错误率持续升高",
    "businessCode": "<business code>",
    "occurTime": "2026-01-01T08:00:00Z",
    "ciNames": ["<resource name>"]
  }'
```

All four endpoints return the same structure:

```json
{
  "id": "<incident ID>",
  "number": "INC-20260101-001",
  "title": "支付网关 5xx 升高",
  "severity": 3,
  "status": 1,
  "openTime": "2026-01-01T08:00:05Z",
  "resolveTime": null,
  "created": true,
  "url": "https://<platform address>/incident/detail/<incident ID>"
}
```

`status` values: 1 Open, 2 Responding, 3 Mitigated, 4 Resolved, 5 Closed, 6 Merged. `created` tells whether this call created an incident. `resolveTime` is `null` until the incident resolves. `url` is the incident detail page address, built from the site address configured on the platform plus `/incident/detail/<incident ID>`; without a configured site address only the path part is present. Links of the form `/incident/<incident ID>` issued by earlier versions still work and redirect to the detail page.

Idempotency: resubmitting the same `externalKey` from the same source does not open another incident but returns the first one, with `created` as `false` and the other fields of this request ignored. The same applies after the incident closes, so each external event must use a different `externalKey`.

Append a note and mark resolution:

```bash
curl -X POST 'https://<platform address>/api/v1/open/incident/<incident ID>/note' \
  -H 'Authorization: Bearer <access token>' \
  -H 'Content-Type: application/json' \
  -d '{"text": "外部系统补充的信息"}'

curl -X POST 'https://<platform address>/api/v1/open/incident/<incident ID>:resolve' \
  -H 'Authorization: Bearer <access token>' \
  -H 'Content-Type: application/json' \
  -d '{"note": "外部系统确认已恢复"}'
```

- The note's `text` is required, at most 8000 bytes, and appears as a comment on the incident timeline prefixed with the source name. Closed and merged incidents accept no notes.
- The resolution `note` is optional, at most 4000 characters. It works on active incidents only (Open, Responding, Mitigated) and behaves like clicking "Resolve" on the page, including deciding by severity whether a postmortem is required.

For incidents opened through the open API, the commander is taken from the business's "Schedule" and then the "Default schedule"; notify groups come from the source's "Notify groups", falling back to the business's. The API cannot name the commander or responders and cannot link alerts.

On error the matching HTTP status code is returned, and `reason` in the response body is the error code:

| Status | `reason`                                           | Cause                                                                                                              |
| ------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 400    | `VALIDATOR` `CODEC` `INCIDENT_INVALID`             | Missing, too long or malformed fields (including an `{id}` that is not an incident ID); the body is not valid JSON |
| 401    | `INCIDENT_SOURCE_UNAUTHORIZED`                     | No token, an invalid token, or the source is disabled                                                              |
| 403    | `INCIDENT_SOURCE_FORBIDDEN`                        | The source IP is not whitelisted; severity is 1; the incident was not opened by this source                        |
| 404    | `INCIDENT_NOT_FOUND` `INCIDENT_BUSINESS_NOT_FOUND` | The incident or business code does not exist                                                                       |
| 409    | `INCIDENT_STATE_INVALID`                           | The incident's current status does not allow this action                                                           |
| 429    | `INCIDENT_RATE_LIMITED`                            | Too many requests                                                                                                  |

Rate limiting counts per source IP: at most 120 requests per minute per IP; once an IP sends 20 requests with an invalid token within a minute, the rest of that minute is rejected too. On 429, retry later.

### Webhooks {#webhook}

Incident events are posted as JSON to the address you choose and retried with backoff on failure. Requires the "Manage webhooks" button permission.

1. Click "New webhook" and fill in the "Name" and "URL". The URL must be https without a username or password, for example `https://hooks.example.com/incident`; private and reserved addresses are rejected.
2. The "Signing secret" is required when creating, at least 16 characters. When editing, leave it empty to keep the current secret, or fill it in to rotate.
3. "Events": opened, severity changed, status changed, commander changed, alerts attached, comment, update, proposal, merged. Empty subscribes to all events.
4. Confirm "Enabled" and submit.

The "Delivery" column of the list shows the pending and failed counts; when failures keep growing, check whether the URL is reachable. There are at most 50 webhooks.

### Webhook delivery format {#webhook-delivery}

Each event is one `POST` request with `Content-Type` `application/json` and these headers:

| Header                 | Content                                           |
| ---------------------- | ------------------------------------------------- |
| `X-Incident-Event-Id`  | Unique ID of this event; unchanged across retries |
| `Idempotency-Key`      | Same as above, for receiver-side deduplication    |
| `X-Incident-Timestamp` | Unix seconds at send time                         |
| `X-Incident-Signature` | Signature, in the form `sha256=<hex digest>`      |

Request body:

```json
{
  "event": "status",
  "time": "2026-01-01T08:10:00Z",
  "incident": {
    "id": "<incident ID>",
    "number": "INC-20260101-001",
    "title": "支付网关 5xx 升高",
    "severity": 3,
    "status": 2,
    "business_id": "<business ID>",
    "commander_id": "<user ID>",
    "affected_ci_ids": ["<resource ID>"],
    "occur_time": "2026-01-01T08:00:00Z",
    "is_drill": false,
    "url": "https://<platform address>/incident/detail/<incident ID>"
  },
  "detail": { "from": 1, "to": 2, "action": "respond" }
}
```

`incident` is the incident's state after the event; `severity` is 1 to 4, `status` takes the same values as the open API, and `url` is built the same way. How `event` maps to `detail`:

| `event`     | Subscribed event  | Fields in `detail`                                                                                    |
| ----------- | ----------------- | ----------------------------------------------------------------------------------------------------- |
| `opened`    | Opened            | `alert_count`                                                                                         |
| `severity`  | Severity changed  | `from` `to`                                                                                           |
| `status`    | Status changed    | `from` `to` `action` (`respond` `mitigate` `resolve` `close` `reopen`)                                |
| `commander` | Commander changed | `commander_id` `from`                                                                                 |
| `alert`     | Alerts attached   | `attached` (list of alert IDs)                                                                        |
| `comment`   | Comment           | `text` (truncated past 2000 characters)                                                               |
| `update`    | Update            | `update_id` `kind` (1 opened, 2 progress, 3 resolved) `text`                                          |
| `proposal`  | Proposal          | `proposal_id` `status`, plus `title` `risk` `auto` when proposed and `result` when the execution ends |
| `merged`    | Merged            | `target_id` `target_number`                                                                           |

To verify the signature: compute HMAC-SHA256 of "the value of `X-Incident-Timestamp` + `.` + the raw request body" with the signing secret, in lowercase hex, prefix `sha256=`, and compare with `X-Incident-Signature`. Use the raw bytes as received; do not parse and re-serialize.

```bash
ts='<value of X-Incident-Timestamp>'
printf '%s.%s' "$ts" "$(cat body.json)" \
  | openssl dgst -sha256 -hmac '<signing secret>'
```

Delivery rules:

| Item             | Behaviour                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Success          | The receiver returns 2xx                                                                                                                  |
| Single timeout   | 10 seconds                                                                                                                                |
| Retried          | Network errors, timeouts, 5xx, 408 or 429                                                                                                 |
| Not retried      | Other status codes (including 3xx; redirects are not followed), or the URL resolves to a private or reserved address — recorded as failed |
| Retry interval   | 30 seconds after the first failure, then doubling, up to 30 minutes                                                                       |
| Attempts         | 8; still failing afterwards it is recorded as failed and not resent                                                                       |
| Disabled webhook | Events during the disablement produce no callbacks; undelivered ones are revoked and counted as failed                                    |
| Record retention | Finished delivery records are kept 30 days; the failed count in "Delivery" shrinks accordingly                                            |

The same event may be delivered more than once; receivers deduplicate by `X-Incident-Event-Id`. Strict arrival order between events is not guaranteed. Individual delivery details cannot be viewed on the page, and there is no manual resend.

## Settings {#setting}

The [Settings](/incident/setting) page requires the "Settings" permission; changes require the "Save settings" button permission, without which the page is read-only. The three blocks share one page; click "Save" once to submit them together.

### Severity policy {#setting-severity}

One row per severity, each set individually:

| Column                    | Meaning                                                                                                                                                                                                                                         | Range     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Respond within (min)      | When an Open incident passes this long with nobody responding, an escalation notification goes out; each further period escalates one level, up to 3. 0 means no escalation                                                                     | 0 to 1440 |
| Stale reminder (min)      | When a Responding or Mitigated incident goes this long without a new comment or update, remind the commander, then again every period. 0 means no reminder                                                                                      | 0 to 1440 |
| First update (min)        | The first update should go out within this long after opening. It has no reminder of its own: past this time with no update, the stale reminder carries an "update due" hint, so the stale reminder must be set for it to work. 0 means no hint | 0 to 1440 |
| Postmortem (working days) | The postmortem due date counted in working days from resolution. 0 means this level requires no postmortem                                                                                                                                      | 0 to 60   |
| Allow auto-resolve        | Whether linked alerts all recovering auto-mitigates or auto-resolves per the trigger rule; no effect for S1 and S2 even when on                                                                                                                 | Switch    |
| Allow auto-approve        | Whether proposals can run without approval; no effect for S1 and S2 even when on                                                                                                                                                                | Switch    |

Factory values:

| Severity | Respond within | Stale reminder | First update | Postmortem | Allow auto-resolve | Allow auto-approve |
| -------- | -------------- | -------------- | ------------ | ---------- | ------------------ | ------------------ |
| S1       | 5              | 30             | 30           | 3          | Off (no effect)    | Off (no effect)    |
| S2       | 15             | 60             | 60           | 7          | Off (no effect)    | Off (no effect)    |
| S3       | 30             | 0              | 0            | 0          | On                 | On                 |
| S4       | 0              | 0              | 0            | 0          | On                 | On                 |

In other words, with the settings unchanged S3 and S4 incidents require no postmortem, and S4 incidents do not escalate on overdue response. Who is notified at each escalation level is in [Escalation on overdue response](incident-handle.md#escalation); how the postmortem requirement is decided is in [Postmortem status](incident-overview.md#review-status).

A few notes:

- Stale reminders go to the commander; when the incident has none they go to the notify groups.
- One reminder within the last 24 hours before the postmortem due date and one after it goes overdue, to the commander and responders (when "Postmortem due" is checked under "Personal reminders").
- Drills do not escalate, get no stale or postmortem reminders, and require no postmortem.
- Changing the postmortem deadline affects only incidents resolved afterwards; already resolved ones are not recomputed.

### General {#setting-general}

| Setting             | Meaning                                                                                                                                                                            | Factory value                                                        | Range                                                            |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Default schedule    | Commander source when neither the rule nor the business has a schedule; escalation level 1 also takes its backup from here                                                         | Not set                                                              | Enabled schedules                                                |
| Personal reminders  | The checked actions also go to the commander and responders personally, besides the notify groups                                                                                  | Opened, Assigned, Escalated, Stale, Proposal pending, Postmortem due | Also available: Status changed, Severity changed, Update, Merged |
| Storm threshold     | Once one rule opens this many incidents within a minute, later alerts merge into the most recently opened one instead of opening more, to keep alert storms from flooding channels | 5                                                                    | 1 to 100                                                         |
| Candidate TTL (min) | A below-threshold candidate expires after this long with no new alerts                                                                                                             | 60                                                                   | 5 to 1440                                                        |
| Reopen window (h)   | Manual reopen is allowed within this period after resolution                                                                                                                       | 72                                                                   | 1 to 720                                                         |
| Auto-close (days)   | Auto-close this many days after resolution, provided no postmortem is required or it is completed                                                                                  | 7                                                                    | 1 to 90                                                          |
| Proposal TTL (min)  | Pending proposals expire after this long                                                                                                                                           | 30                                                                   | 5 to 1440                                                        |
| Verify window (min) | How long alerts are observed after a proposal runs                                                                                                                                 | 10                                                                   | 1 to 120                                                         |
| Change lookback (h) | The default lookback of "Recent changes" in the incident detail                                                                                                                    | 24                                                                   | 1 to 72                                                          |

Who actually receives each "Personal reminders" item is in [Notifications](incident-overview.md#notify). A few cautions:

- Assigned, Proposal pending and Postmortem due go to individuals only, never to notify groups. Unchecking "Assigned" stops assignment notifications; unchecking "Proposal pending" or "Postmortem due" stops naming individuals — only the route's fixed recipients and subscribers receive them.
- "Escalated" and "Stale" do not change what is sent: escalation on overdue response and stale reminders always go to the individuals concerned.

Saving takes effect after about 30 seconds at most. When saving shows "Modified by someone else; refresh and retry", someone saved after you opened the page; refresh and edit again.

### Root cause categories {#setting-rootcause}

Root cause categories are the choices when resolving an incident and writing its postmortem, and the by-root-cause dimension in statistics. Click "Add category", fill in the "Code" (starts with a lowercase letter, may contain lowercase letters, digits and underscore, up to 32 chars, must be unique) and the "Name" (up to 64 characters); both are required. Keep at least 1 and at most 50. Adding, deleting and changing all need the page's "Save" to take effect.

The installation ships with 8 categories: 「变更引入」, 「容量不足」, 「代码缺陷」, 「配置错误」, 「第三方依赖」, 「基础设施」, 「人为操作」, 「未知」. After deleting a category, incidents that used it show the category's code on the page.

## FAQ {#faq}

### Alerts arrive but no incident opens {#faq-no-incident}

Check in order:

1. Whether the rule is "Enabled", and whether an earlier rule matched the alert first.
2. Whether the alert severity is below "Minimum alert severity".
3. Whether "Min alerts" or "Min resources" has not been reached yet; the group is then in the "Candidates" tab of [Incident List](/incident/list?tab=candidate).
4. Whether the alert is silenced or inhibited: such alerts do not correlate; they are processed only after the silence or inhibition is lifted.
5. Whether the alert is already in an active incident: see "Incident" in the alert detail. When an active incident with the same correlation key exists, a new alert joins it instead of opening another.
6. Whether the storm threshold tripped: once one rule opens as many incidents as the "Storm threshold" within a minute, later alerts merge into the most recently opened incident, whose timeline has an "Alert storm merged" record.
7. Whether the rule was just saved: a new rule takes effect after about 30 seconds at most.
8. Open the rule and click "Replay test" to see whether such alerts matched in the last 24 hours.

### The incident has no commander {#faq-no-commander}

The rule's "Commander schedule", the business's "Schedule" and the "Default schedule" in settings are all unconfigured, or none of them has anyone on duty at the moment. When the rule's "Fixed commander" is disabled, these schedules are used instead. The "Incident opened" record on the timeline states the exact reason. Configure at least the "Default schedule" and confirm in the [Calendar](/oncall/calendar) that someone is on duty now. For incidents already opened, a responder or an administrator fills one in with "Change commander" under "More".

### A proposal did not run automatically {#faq-no-auto}

Check in order: whether the step is high risk (high risk always needs commander approval); whether a medium-risk step was auto-proposed by the trigger rule (medium risk auto-approves only when proposed by a person; trigger-rule proposals always need approval); whether the step's "Approval" is set to require the commander; whether the incident is S1 or S2 (always manual); whether the incident's level has "Allow auto-approve" on; and whether auto-approve was tripped for this incident. Handling a tripped auto-approve is in [Handling incidents](incident-handle.md#proposal).

### AI drafting and AI summaries are unavailable {#faq-ai}

When you see "Assistant model is not configured", an administrator must configure the assistant model first.

### The open API returns 401 or 403 {#faq-open-api}

401 is a token problem: whether the header is written as `Authorization: Bearer <access token>`, whether the token was not updated after a reset, and whether the source is disabled. For 403 check in order: whether the caller's outgoing IP is in "Allowed IPs"; whether `severity` was sent as 1; and whether the incident was opened by this source. The meaning of each status code is in [Open API](#open-api).

### The webhook failure count keeps growing {#faq-webhook}

Check in order: whether the URL is reachable from the network the platform runs in; whether it resolves to a private or reserved address; whether the certificate is valid; whether the receiver returns 2xx within 10 seconds; and whether it returned a redirect. A receiver that fails signature verification and returns 4xx is not retried and is recorded as failed; the verification method is in [Webhook delivery format](#webhook-delivery).
