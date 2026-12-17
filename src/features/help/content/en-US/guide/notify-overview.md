# Notifications overview

Notifications is the unified message outlet of the whole system. Modules such as Monitoring, On-call and Incidents only produce "events"; Notifications decides whether an event is sent at all, to which channel, to whom and with what content, and records the outcome of every delivery.

## Basic concepts {#concepts}

| Concept      | Description                                                                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Event        | A message waiting to be notified, carrying an event type, title, severity and payload. Sources are "Internal" or "Producer API"                     |
| Event type   | A lowercase dot-separated string, for example `monitor.alert.firing`. Routes, silences, templates and subscriptions all match on it                 |
| Severity     | Four levels from low to high: "Info", "Warning", "Critical", "Fatal"                                                                                |
| Channel      | A concrete sending outlet: a mail server, a group bot, a Webhook URL, or a channel plugin                                                           |
| Route        | A rule that matches events and picks the target channels and recipients                                                                             |
| Silence rule | Matched events are suppressed outright, nothing is sent                                                                                             |
| Template     | Decides the subject and body of a notification                                                                                                      |
| Subscription | A user's channel preference for a kind of event; takes effect when the route turns on "Add subscribers"                                             |
| Dispatch     | The individual sends split out per channel and recipient after a route matches                                                                      |
| Dead letter  | A dispatch that was never sent: retries exhausted, or an error that retrying cannot fix                                                             |
| Business     | The isolation identifier of notification configuration. Channels, routes, templates and the rest each belong to one business; empty means `default` |

### Event patterns {#event-pattern}

Routes, silence rules and subscriptions all use an "event pattern" to say which events they target. Three forms exist:

| Form            | Example                | Matches                                                                                         |
| --------------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| Exact           | `monitor.alert.firing` | Only this one event type                                                                        |
| Prefix wildcard | `monitor.alert.*`      | Events starting with `monitor.alert.` (not the `monitor.subscription.*` of alert subscriptions) |
| Match all       | `*`                    | Every event                                                                                     |

When you do not know the event type behind some notification, check the table below first; for types missing from it, find an event that already exists in [Events](/notify/trace/event) and read its "Event type" column.

### Built-in event types {#event-types}

The event types each module produces are listed below. Unless noted otherwise, events belong to the `default` business.

| Module        | Event types                                                                                                                                                                                                                                              | When they are produced                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Monitoring    | `monitor.alert.firing`, `monitor.alert.resolved`                                                                                                                                                                                                         | Alert rules firing (repeat notifications included) and recovering                                                                                                                                                                                                                                                                                                                                                         |
| Monitoring    | `monitor.alert.escalated`                                                                                                                                                                                                                                | Escalation notifications of escalation policies                                                                                                                                                                                                                                                                                                                                                                           |
| Monitoring    | `monitor.subscription.firing`, `monitor.subscription.resolved`                                                                                                                                                                                           | Notifications after an alert subscription matches                                                                                                                                                                                                                                                                                                                                                                         |
| Monitoring    | `monitor.engine.datasource_down`, `monitor.engine.datasource_recovered`, `monitor.engine.rule_failing`, `monitor.engine.rule_recovered`                                                                                                                  | Platform self-monitoring: a data source persistently unavailable, a rule persistently failing to evaluate, and their recovery                                                                                                                                                                                                                                                                                             |
| On-call       | `oncall.shift.remind`, `oncall.shift.changed`, `oncall.daily.digest`, `oncall.issue.detected`                                                                                                                                                            | Shift reminders, shift swaps, daily digest, schedule anomalies                                                                                                                                                                                                                                                                                                                                                            |
| Incidents     | `incident.<severity>.<action>`, severity `s1` to `s4`, for example `incident.s1.opened`                                                                                                                                                                  | Incident created, escalated, status or severity changed, progress updates, assignment, postmortem due, and more                                                                                                                                                                                                                                                                                                           |
| Workflow      | `workflow.task.assigned`, `workflow.task.cc`, `workflow.task.remind`, `workflow.instance.finished`, `workflow.service.failed`                                                                                                                            | To-dos, CCs, reminders, instances finished, service tasks failed                                                                                                                                                                                                                                                                                                                                                          |
| Tickets       | `ticket.sla.breached`, `ticket.action.failed`                                                                                                                                                                                                            | Ticket response or resolution overdue, automatic post-approval actions failed                                                                                                                                                                                                                                                                                                                                             |
| CI/CD         | `cicd.run.failed`, `cicd.release.pending_approval`, `cicd.release.finished`, `cicd.release.auto_rollback`, `cicd.batch.waiting`, `cicd.rollout.paused`, `cicd.fork.pending`, `cicd.train.pending_approval`, `cicd.train.finished`, `cicd.drift.detected` | Pipeline failed, releases pending approval and finished, auto rollback, batch waiting, canary paused, release trains, configuration drift                                                                                                                                                                                                                                                                                 |
| Job Center    | `job.execution.finished`                                                                                                                                                                                                                                 | A job execution finished                                                                                                                                                                                                                                                                                                                                                                                                  |
| Cost          | `cost.budget.exceeded`, `cost.budget.forecast`, `cost.advisor.digest`                                                                                                                                                                                    | Budget past a threshold, forecast to exceed the budget at month end, daily reminders of expiring and idle resources                                                                                                                                                                                                                                                                                                       |
| Provisioning  | `provision.plan.pending_approval`, `provision.permit.pending_approval`, `provision.state_restore.pending_approval`, `provision.plan.voided`, `provision.run.failed`, `provision.stack.needs_check`, `provision.stack.drifted`                            | Change plan pending approval, destroy permit pending approval, state version restore pending approval, change plan voided or expired, run failed, stack needs a check, stack drifted                                                                                                                                                                                                                                      |
| CMDB          | `cmdb.sync.failed`, `cmdb.sync.changed`, `cmdb.sync.disappeared`, `cmdb.sync.stale`                                                                                                                                                                      | Sync source failed, additions / updates, disappearances / retirements, resources marked stale (summarised hourly)                                                                                                                                                                                                                                                                                                         |
| CMDB          | `cmdb.ci.stale`, `cmdb.ci.retired`                                                                                                                                                                                                                       | Single-resource stale reminder (must be turned on in the sync service); a single resource retired (automatic retirement by sync, manual retirement on the page and cascading retirement with the upstream resource all fire; `cascaded` and `source_id` in the payload tell them apart); the recipient is the resource owner, see [Edit and delete](cmdb-sync.md#edit-delete) and [Status changes](cmdb-ci.md#transition) |
| Kubernetes    | `k8s.change.succeeded`, `k8s.change.failed`, `k8s.cluster.unreachable`, `k8s.cluster.recovered`, `k8s.inspection.report`, `k8s.event.<reason>`                                                                                                           | Change order results, cluster unreachable and recovered, inspection reports, cluster events                                                                                                                                                                                                                                                                                                                               |
| Agents        | `agent.run.waiting`, `agent.run.failed`, `agent.run.succeeded`                                                                                                                                                                                           | Agent runs waiting for a verdict, failed, succeeded                                                                                                                                                                                                                                                                                                                                                                       |
| Knowledge     | `knowledge.review_pending`, `knowledge.review_due`, `knowledge.review_rejected`, `knowledge.review_approved`                                                                                                                                             | Document submitted for review, review due, review rejected, review approved. Business is `knowledge`                                                                                                                                                                                                                                                                                                                      |
| System        | `permission.change`                                                                                                                                                                                                                                      | Role permission changed. Business is `core`                                                                                                                                                                                                                                                                                                                                                                               |
| Notifications | `notify.test`                                                                                                                                                                                                                                            | Default event type of channel tests; can be changed when testing                                                                                                                                                                                                                                                                                                                                                          |

A few notes:

- `monitor.alert.*` covers firing, recovery and escalation, but not `monitor.subscription.*` or `monitor.engine.*`; those two need a route each, see [Routes used by Monitoring](monitor-notify.md#routes).
- The incident severity is the second segment of the event type; to receive only S1 incident notifications use `incident.s1.*`.
- Routes only match events of their own business. Knowledge and permission-change events are not in the `default` business; create routes and channels under the matching business for them to be delivered.
- Some modules come with built-in routes at installation, but a built-in route is bound only to the channels enabled at that moment. On a fresh installation their "Target channels" are empty; after creating channels, edit the routes one by one and add them.

## How a notification is sent {#flow}

1. A module produces an event, for example an alert firing or a shift about to start.
2. Silence check: an event matched by any enabled silence rule is suppressed with the status "Silenced", and that is the end.
3. Route matching: among the enabled routes of the event's business, the routes whose event pattern, minimum severity and tags all match are hits; when several hit, the highest priority wins; on equal priority the more specific event pattern wins (exact before prefix wildcard, prefix wildcard before `*`). With no hit the status is "Routing failed" and no notification is sent.
4. Recipients are decided: an email channel sends only to the event's own recipients when it carries them (users receive the email from their profile); otherwise the route's "Fixed recipients" are used, plus the users who subscribed to this kind of event when "Add subscribers" is on. The built-in DingTalk, WeCom and Feishu bot channels send only to the group bound to the channel itself, and one event is sent only once per bot channel; plugin channels send per the group identifier when the event carries one.
5. Dispatches are created: each enabled target channel in the route gets one dispatch.
6. Content is rendered: the template is found by event type and channel type and the subject and body are generated; without a custom template the built-in default is used.
7. Sending: failures retry automatically, at most 6 attempts; once retries are exhausted, or on an error that retrying cannot fix, the dispatch enters the dead-letter queue. Retry intervals and dead-letter reasons are in [Retries and dead letters](notify-rule.md#retry).

The result of every step can be found in Delivery Trace, see [Troubleshooting deliveries](notify-rule.md#trace); the statuses of events, dispatches and dead letters and how they change are in [Status transitions](notify-rule.md#states).

> [!NOTE]
> A route is what makes a notification go out. A channel with no route pointing at it receives nothing.

Changes to channels, routes, silence rules, templates and sources do not take effect immediately: the notification service re-reads the configuration about every 10 seconds. An event produced right after a save may still be handled under the old configuration — for example, testing a channel right after creating a route may end in "Routing failed"; wait 10 seconds and retry.

## Menus and pages {#menu}

The menus under "Notifications":

| Menu                                  | Tabs                                                    | Purpose                                                         |
| ------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------- |
| [Channels](/notify/channel)           | —                                                       | Maintain channels and send test events                          |
| [Rules](/notify/rule)                 | "Routes", "Silence Rules", "Templates"                  | Decide how events are handled                                   |
| [Subscriptions](/notify/subscription) | —                                                       | Personal channel preferences per kind of event                  |
| [Sources](/notify/producer)           | —                                                       | Let external systems push events into Notifications             |
| [Delivery Trace](/notify/trace)       | "Events", "Dispatches", "Delivery Logs", "Dead Letters" | Trace where each notification went and handle failed deliveries |

Where each is documented: channels and templates in [Channels and templates](notify-channel.md); routes, silences, subscriptions and Delivery Trace in [Routes, silences and subscriptions](notify-rule.md).

## Permissions {#permissions}

Each menu and tab is permissioned on its own; you only see the ones you have. "Rules" and "Delivery Trace" appear once you hold the permission of any one of their tabs.

| Page          | Button permissions                                                    |
| ------------- | --------------------------------------------------------------------- |
| Channels      | "Create Channel", "Edit Channel", "Delete Channel", "Send Test Event" |
| Routes        | "Create Route", "Edit Route", "Delete Route"                          |
| Silence Rules | "Create Silence Rule", "Edit Silence Rule", "Delete Silence Rule"     |
| Templates     | "Create Template", "Edit Template", "Delete Template"                 |
| Subscriptions | "Save Subscription", "Delete Subscription"                            |
| Sources       | "Create Source", "Edit Source", "Rotate Token", "Delete Source"       |
| Events        | "Resend Event"                                                        |
| Dead Letters  | "Mark for Replay"                                                     |

Dispatches and Delivery Logs are read-only pages without button permissions.

### Business scope {#biz-scope}

A role can carry a "Notify business scope" that limits which businesses' notification configuration it can manage, see [Roles and permissions](system-role.md#biz-scope). Restricted users run into these differences:

- When creating a channel, route, silence rule, template, source or subscription, "Business" can only be chosen within the granted scope and becomes required.
- The "Business" filter of the channel, route, silence rule, template, source and event lists is required and defaults to the first in the scope. The subscription list has no business filter and is viewed by subscriber.
- "Dispatches", "Delivery Logs" and "Dead Letters" need a channel selected before they show data; the first selectable channel is chosen automatically when the page opens.

Unrestricted users can leave "Business" empty, meaning `default`. A business identifier is 1 to 64 lowercase letters, digits, underscores or hyphens and cannot be changed after creation. A route can only select channels of its own business, and an event is only handled by the routes, silence rules, templates and subscriptions of its own business.

## Division of work with other modules {#division}

- Monitoring decides who an alert notification goes to and how many times it is sent; which channel delivers it and what the content looks like is decided by Notifications. See [Notification and escalation](monitor-notify.md#who). Note that [alert subscriptions](/monitor/subscription) and [Subscriptions](/notify/subscription) here are two different things: the former subscribes to which alerts, the latter sets which channel receives a kind of event.
- On-call shift reminders, shift swaps, schedule anomalies and the daily digest are all delivered through Notifications, see [On-call notifications](oncall-overview.md#notify).
- The "notify groups" filled in by Incidents and Monitoring are group identifiers starting with `$`, for example `$group:ops`. They only matter to plugin channels; the built-in group bot channels ignore the identifier and always send to their own bound group.

## Event sources {#producer}

[Sources](/notify/producer) let external systems push events in, through the same routes, templates and channels as built-in events. In Events their "Source" shows "Producer API".

### Create a source {#producer-create}

Click "Create source"; the "Create Source" permission is required. Form fields:

| Field                  | Description                                                                                          | Default and limits                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| "Business"             | The source can only deliver events of this business                                                  | Empty is `default`; cannot be changed after creation     |
| "Name"                 | The name of the source                                                                               | Required, 1 to 64 characters, unique within the business |
| "Event type whitelist" | Limits which event types may be delivered; entries are written like [event patterns](#event-pattern) | Empty means no limit, at most 32 entries, no duplicates  |
| "Per-second limit"     | Events deliverable per second; requests above it are rejected                                        | Empty or 0 means unlimited, maximum 1000000              |
| "Per-day limit"        | Events deliverable per day, counted per UTC day; requests above it are rejected                      | Empty or 0 means unlimited, maximum 1000000000           |
| "Expires at"           | Past this moment every request of the source is rejected                                             | Empty means never; when filled it must be later than now |
| "Enabled"              | Turned off, every request of the source is rejected                                                  | On by default                                            |

After submitting, a dialog shows the access token and the source ID. The token is shown only this once, at creation and rotation, and can never be viewed again — copy and store it right away, then click "I have saved it".

### Manage sources {#producer-manage}

The list filters by keyword (name), business and enabled state. The "Source ID" can be copied at any time; "Event whitelist", "Ingress limit" and "Expires at" summarise the configuration, showing "Unlimited" or "Never" where nothing is limited.

| Action         | Permission      | Description                                                                                                                                                                                          |
| -------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Edit"         | "Edit Source"   | Change the name, whitelist, limits, expiry and "Enabled"; the business cannot be changed. Clearing "Expires at" on save makes the source never expire                                                |
| "Rotate Token" | "Rotate Token"  | After confirming, a new token is generated and shown once. The old one is revoked immediately (within about 10 seconds); the sending side must switch to it. Use this when a token is lost or leaked |
| "Delete"       | "Delete Source" | After confirming, the source is deleted, its token is revoked with it, and the name can be reused                                                                                                    |

To keep a source out temporarily, turn off "Enabled" instead of deleting. Source changes take effect after at most about 10 seconds, like every other configuration change.

### How an external system delivers events {#ingress}

Three things are needed before starting:

- The platform address. With the gateway shipped in the installation package, the ingress API sits under the same address as the pages, at the path `/ingress/v1/events`; the gateway must not rewrite this path — the signature covers it.
- The source ID: the unique identifier (UUID) of the source in the system. It can be copied any time from the "Source ID" column of the [Sources](/notify/producer) list and is also shown in the dialog after creating a source or rotating the token. It is not a secret and can go into a configuration file.
- The access token: the string starting with `npt_` shown in the dialog after creating a source or rotating the token.

There are two APIs, both POST with a JSON body:

| API                        | Purpose                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `/ingress/v1/events`       | Deliver one event; the body is `{"event": {...}}`                                    |
| `/ingress/v1/events:batch` | Deliver 1 to 500 at once; the body is `{"events": [{...}]}`; all succeed or all fail |

Fields of an event:

| Field        | Required | Description                                                                                                                                                    |
| ------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `biz_id`     | Yes      | Business identifier; must match the source's business                                                                                                          |
| `event_type` | Yes      | Event type: a dot-separated string starting with a lowercase letter or digit, at most 128 characters, for example `deploy.release.failed`                      |
| `severity`   | Yes      | Severity: 1 Info, 2 Warning, 3 Critical, 4 Fatal                                                                                                               |
| `title`      | Yes      | Event title, 1 to 255 characters                                                                                                                               |
| `payload`    | No       | Event payload: a piece of JSON text (an object is recommended so templates can reference fields), at most 32KB, filled in base64-encoded                       |
| `dedup_key`  | No       | Dedup key, at most 128 characters. Within one business, events with the same dedup key are accepted once in 24 hours; duplicates get the first event's ID back |
| `group_key`  | No       | Aggregation group key, at most 128 characters. When a route with aggregation matches, events with the same key are merged into one send                        |
| `recipients` | No       | Explicit recipients, at most 20. An email channel sends only to them when an email address or user ID is present here                                          |

Every request carries a signed header:

```text
Authorization: HMAC <source ID>:<signature>:<timestamp>
```

- The timestamp is the current Unix second. Requests more than 5 minutes away from server time are rejected.
- The signing key is the SHA-256 digest of the token (raw bytes); the token itself is not sent with the request.
- The string to sign is four lines joined by one newline each: the timestamp, the request method (`POST`), the request path (for example `/ingress/v1/events`), and the SHA-256 digest of the request body (lowercase hex).
- The signature is HMAC-SHA256 of the string to sign under the key above, in lowercase hex.

A Shell example that delivers one event — replace what is inside the angle brackets with your own:

```bash
PRODUCER_ID='<source ID>'
TOKEN='<access token>'
URL_PATH='/ingress/v1/events'

PAYLOAD=$(printf '%s' '{"service":"order","env":"prod"}' | base64 | tr -d '\n')
BODY='{"event":{"biz_id":"default","event_type":"deploy.release.failed","severity":3,"title":"order release failed","payload":"'"$PAYLOAD"'","dedup_key":"release-1024"}}'

TS=$(date +%s)
KEY=$(printf '%s' "$TOKEN" | openssl dgst -sha256 | awk '{print $NF}')
BODY_HASH=$(printf '%s' "$BODY" | openssl dgst -sha256 | awk '{print $NF}')
SIG=$(printf '%s\n%s\n%s\n%s' "$TS" 'POST' "$URL_PATH" "$BODY_HASH" \
  | openssl dgst -sha256 -mac HMAC -macopt "hexkey:$KEY" | awk '{print $NF}')

curl -sS -X POST "https://<platform address>$URL_PATH" \
  -H 'Content-Type: application/json' \
  -H "Authorization: HMAC $PRODUCER_ID:$SIG:$TS" \
  --data-binary "$BODY"
```

The signature is bound to the request body: what is sent must be byte-for-byte identical to what the digest was computed over. On success the API returns 200 with the event ID:

```json
{
  "eventId": "<event ID>",
  "deduplicated": false
}
```

A 200 means the event is stored; routing and sending afterwards are asynchronous, and the outcome is visible in [Events](/notify/trace/event) by event type. `deduplicated` being `true` means the dedup key matched and no new event was created.

Status codes on failure:

| Code | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Handling                                                                                                                          |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 400  | An event field is invalid, for example a payload that is not valid JSON or exceeds 32KB                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Fix the request following the returned message                                                                                    |
| 401  | Authentication failed: header missing or malformed, signature mismatch, timestamp beyond 5 minutes, source missing, disabled or expired. These are deliberately not distinguished to avoid leaking information                                                                                                                                                                                                                                                                                                                                                                           | Check the source ID, token, server time and signature algorithm                                                                   |
| 403  | `biz_id` does not match the source's business, or the event type is not in the whitelist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Correct the business identifier or adjust the source's whitelist                                                                  |
| 429  | The source's per-second or per-day ingress limit was exceeded and none of the events in the request were stored; or authentication failures (401) of the same source on the same source address reached 20 within one minute, and for the following minute every request of that source from that address is rejected. Failures are counted per source ID, so one source with a wrong token does not affect the other sources behind the same address (for example the same gateway); requests with a malformed header or a nonexistent source ID are counted together by source address | Retry with backoff or raise the limits; for the latter, fix the signature first and then honour the `Retry-After` of the response |

Keep in mind:

- The same signature can be used only once within 5 minutes. Re-sign with a fresh timestamp when retrying; a request whose events all carry a `dedup_key` can be resent as-is — deduplication keeps it from duplicating.
- A rejected request (nothing stored) can be resent as-is.
- A delivered event still needs a matching route before a notification goes out. New event types have no built-in template and are rendered with the built-in default (title, severity, time and payload); create a [notification template](notify-channel.md#template) to customise.
- The access token is as good as a password: keep it only in the sender's configuration or secret management, never in a code repository or documents.
