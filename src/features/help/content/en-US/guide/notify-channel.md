# Channels and templates

Channels decide where notifications are sent from; templates decide their subject and body. This page explains how to configure and verify both; the overall flow is in [Notifications overview](notify-overview.md#flow).

## Supported channel types {#types}

| Channel type | Where it sends                                               | Credential                                            |
| ------------ | ------------------------------------------------------------ | ----------------------------------------------------- |
| Email (SMTP) | Sends email through your mail server                         | "SMTP password", required                             |
| Webhook      | Sends a POST request to an HTTPS URL                         | "HMAC signing secret", optional                       |
| DingTalk bot | A DingTalk group                                             | "Bot token", required                                 |
| WeCom bot    | A WeCom group                                                | "Bot key", required                                   |
| Feishu bot   | A Feishu group                                               | "Bot token", required                                 |
| Plugin       | Decided by the channel plugin                                | "Credential", optional; meaning defined by the plugin |
| SMS          | Phone numbers, sent by Alibaba Cloud or Tencent Cloud        | "Provider secret", required                           |
| Voice call   | Phone numbers, dialled out by Alibaba Cloud or Tencent Cloud | "Provider secret", required                           |

The configuration, recipients and deduplication rules of "SMS" and "Voice call" have their own page, see [SMS and voice call notifications](notify-telecom.md).

The "Plugin" type covers sending methods not listed above. The selectable plugins come from those registered under the "Notification channels" group in [Plugins](/system/plugin); disabled plugins cannot be selected.

## Create a channel {#create-channel}

Click "Create channel" in [Channels](/notify/channel); the "Create Channel" permission is required.

1. Fill in "Channel name": 1 to 128 characters, unique within the business.
2. "Business": empty means `default`. It cannot be changed after creation, and routes can only select channels of the same business.
3. Choose the "Channel type". The type decides which fields follow and cannot be changed after creation; to switch type, create a new channel.
4. Fill in the configuration and credential for the type, see the sections below.
5. Fill in rate limiting as needed, see [Rate limiting](#rate-limit).
6. Check the "Enabled" switch and submit; it is on by default.

A channel takes up to about 10 seconds after saving to be read by the notification service.

The list filters by keyword (channel name), business, type and enabled state. The "Config summary" column summarises each channel's main configuration: for email the server and port, for Webhook the target URL, for group bots the number of @ mentioned phones, for plugin channels the plugin name, and for SMS and voice the provider and template code.

A channel's target address is constrained by the deployment's outbound address policy, which by default allows public addresses only: when the SMTP server, the Webhook target URL or the card link points at an intranet, local or link-local address, the save is rejected or the send fails. When the target really is on the intranet, an administrator has to allow that network segment in the deployment configuration.

### Email {#email}

| Field           | Description                                                                            | Limits                       |
| --------------- | -------------------------------------------------------------------------------------- | ---------------------------- |
| "SMTP server"   | Host name of the mail server, for example `smtp.example.com`                           | Required, at most 253 chars  |
| "Port"          | Usually 25, 465 or 587                                                                 | Required, 1 to 65535         |
| "Auth username" | Username for signing in to the mail server                                             | Optional, at most 64 chars   |
| "From address"  | The sender of the email, for example `noreply@example.com`                             | Required, must be an address |
| "STARTTLS"      | Turn on when the mail server requires STARTTLS                                         | Off by default               |
| "SMTP password" | The SMTP authentication password. Required at creation even without an "Auth username" | 1 to 512 chars               |

Port and encryption combinations:

| Port          | Connection                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| 465           | Connects with TLS directly; the "STARTTLS" switch has no effect                                                  |
| 587, 25, etc. | Connects in clear text first; with "STARTTLS" on it upgrades to an encrypted connection, off it stays clear text |

When "STARTTLS" is on but the server does not support it, the email is not retried and goes straight to dead letters, with the failure reason stating that the server does not support STARTTLS. With an "Auth username" filled in, sign-in uses whatever the server supports; errors the server rejects explicitly — authentication failure, no such recipient — are not retried either.

An email channel carries no recipients of its own; addresses come from the event's own recipients, the route's "Fixed recipients", or subscribers' profile emails, see [Create a route](notify-rule.md#route-create). Each address is an independent dispatch that sends its own email; they do not affect each other.

### Webhook {#webhook}

- "Target URL": required, must start with `https://`, at most 2048 characters, for example `https://hooks.example.com/xxx`.
- "Extra headers": custom headers sent with the request, up to 16 pairs; both name (at most 128 characters) and value (at most 512 characters) are required. Credential headers such as `Authorization`, `Proxy-Authorization`, `Cookie`, `X-API-Key`, `X-Auth-Token` and `API-Key` are not accepted here; use the "HMAC signing secret" below when the receiver should verify the sender.
- "Outbound timeout (s)": required, 1-10 seconds, default 5.
- "HMAC signing secret": optional, 1 to 512 characters. When filled, requests carry an HMAC-SHA256 signature computed with it, which the receiver can use to verify the sender.

### The request the webhook receiver gets {#webhook-request}

Each dispatch sends one POST request to the target URL with `Content-Type` `application/json`; the body is a JSON object:

| Field         | Description                                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `event_id`    | Event ID                                                                                                                                         |
| `biz_id`      | Business identifier                                                                                                                              |
| `event_type`  | Event type                                                                                                                                       |
| `severity`    | Severity, 1 to 4                                                                                                                                 |
| `title`       | Event title                                                                                                                                      |
| `subject`     | Subject rendered by the template                                                                                                                 |
| `body`        | Body rendered by the template                                                                                                                    |
| `format`      | Output format of the template: `text`, `markdown`, `html` or `card`                                                                              |
| `payload`     | Event payload, passed through as-is; absent when the event has none                                                                              |
| `send_key`    | Idempotency key of this dispatch; unchanged across retries                                                                                       |
| `aggregate`   | Present only on aggregated notifications: `count` is the number of merged events, `samples` the event samples, `digest` `true` means digest mode |
| `occurred_at` | Time of this send                                                                                                                                |

Besides the "Extra headers", the request carries these headers:

| Header               | Description                                                                                   |
| -------------------- | --------------------------------------------------------------------------------------------- |
| `X-Notify-Event-Id`  | Event ID                                                                                      |
| `X-Notify-Send-Key`  | Idempotency key, same as `send_key` in the body; the `Idempotency-Key` header carries it too  |
| `X-Notify-Timestamp` | Unix seconds at send time                                                                     |
| `X-Notify-Signature` | Present only with an "HMAC signing secret"; `sha256=` followed by the lowercase hex signature |

Signature algorithm: HMAC-SHA256, keyed with the "HMAC signing secret", over the timestamp, one English full stop and the raw request body concatenated in that order. The receiver computes it the same way and compares, and also checks that the timestamp is not too far from the current time; that confirms the request comes from the platform and has not been replayed.

The receiver should note:

- A 2xx response counts as success. 5xx, 408, 429, timeouts and network errors are retried; any other status code is not retried and goes straight to dead letters. The platform does not follow redirects, so a 3xx is also treated as failure.
- One dispatch may arrive several times because of retries; deduplicate with `send_key`.
- When the response carries an `X-Request-Id` header, it is recorded as the "Provider message ID" in the delivery log.

### Group bots {#robot}

DingTalk, WeCom and Feishu bots share the same fields:

- Bot credential: adding a custom bot to a group yields a Webhook URL; the credential is one segment of it, not the whole URL. For DingTalk fill "Bot token" with the value after `access_token=`, for WeCom fill "Bot key" with the value after `key=`, and for Feishu fill "Bot token" with the value after `/hook/`.
- "Signing secret": DingTalk and Feishu only, optional. Fill the secret given by the bot's security settings when DingTalk "signing" or Feishu "signature verification" is on; leave it empty otherwise. It is a different value from the bot credential above, at most 512 characters.
- "@ mention phones": optional; the message @ mentions the group members with these phone numbers. Type and press Enter, up to 20, each 5 to 32 characters.
- "Card link" and "Card button text": effective when the template's output format is card; the link must start with `https://` and is at most 2048 characters; the button text is at most 32 characters, defaults to "View details", and the link must be filled before the text. When the link is empty, DingTalk and WeCom fall back to Markdown messages and Feishu cards have no button.

### Plugin channels {#plugin}

- "Plugin": required; the channel plugin to use, immutable after creation. Disabled plugins are marked "(disabled)" in the dropdown and cannot be selected.
- "Plugin config": a JSON object (not an array or any other type); which fields exist is defined by the plugin, see its documentation. Empty is treated as an empty object; the size must not exceed 64KB.
- "Credential": optional, handed to the plugin as-is.

A plugin config looks like this; the exact fields follow the plugin's documentation:

```json
{
  "url": "https://hooks.example.com/xxx"
}
```

> [!WARNING]
> Do not put passwords or tokens in "Plugin config"; credentials go in "Credential" below.

### Rate limiting {#rate-limit}

All three can be left empty:

- "Rate limit QPS" and "Burst limit": the sending rate per second and the momentary burst allowed; 0 means unlimited.
- "Per-minute quota": effective when rate limit QPS is 0. When both are 0 the channel-type default applies: DingTalk and WeCom 20 messages/min, Feishu 100/min, email and Webhook unlimited.

Group bot platforms rate-limit on their own; keep the defaults unless there is a special need. Dispatches above the limit do not count as failures; they stay "Pending" and wait for the next available moment.

## Edit, disable and delete {#edit-channel}

- On edit no credential is echoed back. An empty input keeps the current value; entering one replaces it, and the same applies to Webhook extra header values. Two cases require re-entry: an email channel whose "SMTP server" or "Port" changed, or whose "STARTTLS" was turned off, needs the "SMTP password" re-entered; a Webhook channel whose "Target URL" changed protocol, host or port (port alone counts too) needs the header values re-entered.
- DingTalk and Feishu channels gain a "Clear signing secret" switch on edit; saving with it on disables signing.
- With "Enabled" off, routes skip the channel and its row no longer shows "Test". Dispatches already created but not yet sent are not lost; they wait until the channel is enabled again.
- A channel still referenced by routes cannot be deleted; remove it from their "Target channels" first. After deletion the name can be reused and delivery history is unaffected.

## Test a channel {#test}

Enabled channels in the list have a "Test" action; the "Send Test Event" permission is required. A test does not send a message to the channel directly: it creates a test event and runs it through the full route, template and send path, so it also verifies routes and templates.

Before starting, confirm that an enabled route matches the test event and includes the channel under test in its "Target channels"; if the route was just saved, wait 10 seconds.

1. Click "Test". The dialog has four fields, all of which can stay at their defaults:
   - "Event type": defaults to `notify.test`. It must be a concrete event type; `*` or a prefix wildcard is not accepted.
   - "Event title": defaults to "Notify channel connectivity test", at most 255 characters.
   - "Recipients": leave empty to let the route's recipient policy decide — usually keep it empty. If filled, at most 20 entries: only yourself (selectable in the dropdown; an email channel sends to the email in your profile), the fixed recipients of routes pointing at this channel, or `$bot` for group bot and plugin channels (the channel's own default target). Any other email or group identifier is rejected.
   - "Extra payload (JSON)": optional, must be a JSON object; it provides test data for the template. The system always adds `test` (value `true`) and `channel_id` (the ID of the channel under test) to the payload; same-named fields you fill in are overwritten, and the merged payload must not exceed 32KB.
2. Click "Send". On success the dialog shows the event ID; with the dispatch permission you can click it to jump straight to [Dispatches](/notify/trace/dispatch) and see the delivery result of this event.

A test event is really delivered to the recipients, so a channel can be tested only once every 10 seconds; a shorter gap prompts that the action is too frequent — wait a moment and retry.

Tests of SMS and voice channels go only to yourself: the dialog has no "Recipients" field, and they really send an SMS or place a call, with billing, see [SMS and voice call notifications](notify-telecom.md#test).

> [!NOTE]
> A test event is really sent only when the "Target channels" of the route it matches include this channel, and it goes only to the channel under test. In a new environment, first create a route with event pattern `notify.test` pointing at the channel, or change "Event type" to one an existing route matches.

The severity of a test event is fixed at "Warning"; like a real event it passes silences and routes, so a few situations keep the test from going out:

| Symptom (route status of the event)         | Reason                                                                                                                                                                                                  | Handling                                                                 |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| "Routing failed"                            | No route matches the test's event type; or the matched route's (the highest-priority one) target channels do not include the channel under test; or the route's "Min severity" is "Critical" or "Fatal" | Create a `notify.test` route pointing at the channel                     |
| "Silenced"                                  | A silence rule covers this event type, and the default "Max severity" of silence rules is exactly "Warning"                                                                                             | Use an event type not silenced, or disable that silence rule for a while |
| The dialog says the test event was not sent | "Recipients" contains a recipient that is not allowed                                                                                                                                                   | Clear "Recipients" and retry                                             |
| "Routed" but nothing arrived                | The send failed, or the message went elsewhere                                                                                                                                                          | Check the dispatch's status and failure reason                           |

Test events do not take part in aggregation. When nothing arrives after a test, follow the steps in [Troubleshooting deliveries](notify-rule.md#trace).

## Notification templates {#template}

[Templates](/notify/rule/template) is a tab under "Rules". Without a custom template notifications use the built-in default; create one only to adjust the subject or body.

### How a template is chosen {#template-match}

Each template is identified by "Business", "Event type" and "Channel type"; a given combination can have only one template. "Event type" accepts a concrete type or `*`; "Channel type" accepts a concrete channel or "Any channel". At send time, among the templates of the event's business, the first existing and enabled template is picked in this order; disabled templates are skipped:

1. Event type and channel type both exact.
2. Event type exact, channel type "Any channel".
3. Event type `*`, channel type exact.
4. Event type `*`, channel type "Any channel".
5. The built-in default template.

A template's event type accepts only exact values or `*`, not prefix wildcards like `monitor.alert.*`.

### Create a template {#template-create}

The "Create Template" permission is required.

1. Click "Create template", fill in "Business" (empty is `default`, immutable after creation) and "Event type" (concrete type or `*`), and choose "Channel type".
2. "Subject template": required; the email subject or bot message title.
3. "Body template": required; the notification body.
4. Choose the "Output format"; Text by default:
   - Email: only HTML takes effect; the rest are sent as plain text.
   - Group bots: Card sends card messages, Markdown and HTML send Markdown messages, Text sends text messages.
   - Webhook: passed through as-is.
   - Plugin: handed to the plugin as-is; the plugin decides how to use it.
   - SMS and voice calls: always plain text. The rendered result is not the full outgoing text; it is filled into the provider's template only when a channel template variable is set to "Rendered subject" or "Rendered body", and it is flattened to one line, see [Template variables](notify-telecom.md#params).
5. Check "Enabled" and submit; on by default.

The subject template is at most 255 characters and the body template at most 32768; the rendered subject and body must each stay under 64KB. The subject is always rendered as plain text; the output format only affects the body. A template takes effect after up to about 10 seconds.

The list filters by keyword (event type, channel or subject), business, channel type and enabled state. Events of Monitoring, On-call and other modules come with templates at installation; edit them in the list instead of creating new ones.

### Template syntax {#template-syntax}

Subject and body use Go template syntax. Available variables:

| Variable     | Type   | Description                                                                                        |
| ------------ | ------ | -------------------------------------------------------------------------------------------------- |
| `.Title`     | Text   | Event title                                                                                        |
| `.Severity`  | Number | Severity, 1 to 4. Outputs a number directly; use the `severity` function for words                 |
| `.BizID`     | Text   | Business identifier                                                                                |
| `.EventTime` | Time   | Event time. Outputs a long raw string directly; format it with the `fmtTime` function              |
| `.Payload`   | Object | Event payload, referenced by field, for example `.Payload.rule_name`. Fields differ per event type |
| `.Count`     | Number | How many events this notification merged; 1 without aggregation                                    |
| `.Samples`   | List   | Event samples when aggregated, up to 20, each with `title`, `severity`, `create_time`, `event_id`  |

Available functions:

| Function                   | Effect                                                                                | Example                            |
| -------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------- |
| `fmtTime time [format]`    | Formats a time; the format is optional and defaults to the `2006-01-02 15:04:05` form | `{{ fmtTime .EventTime }}`         |
| `severity number`          | Turns severity 1 to 4 into `info`, `warning`, `critical`, `fatal`                     | `{{ severity .Severity }}`         |
| `json value`               | Outputs compact JSON text; often used to print the whole payload                      | `{{ json .Payload }}`              |
| `trunc text length`        | Truncates to the given number of characters and adds an ellipsis                      | `{{ trunc .Title 50 }}`            |
| `upper text`, `lower text` | Upper case, lower case                                                                | `{{ upper (severity .Severity) }}` |

The `if`, `range`, `eq`, `gt`, `printf` statements and functions built into Go templates can also be used, but not `define`, `template` or `block`, and `range` cannot nest. The `severity` function outputs English; use a conditional for level names in another language, as in the example below.

Which fields `.Payload` has depends on the event type. The most direct way is to find an event of the same type in [Events](/notify/trace/event) and expand the row to read the "Payload". Payload fields of Monitoring (`monitor.alert.*`, `monitor.subscription.*`):

| Field                                                   | Description                                                                                                       |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `rule_name`, `group_name`, `datasource_name`            | Rule name, rule group, data source                                                                                |
| `severity`, `status`                                    | Severity, status                                                                                                  |
| `labels`, `annotations`                                 | Event labels and extra info, both key-value pairs, for example `.Payload.labels.instance`                         |
| `value`, `recovery_value`                               | Trigger value and recovery value, already formatted as text; only recovery notifications carry the recovery value |
| `expr`                                                  | Trigger expression                                                                                                |
| `first_fire_time`, `duration`                           | First firing time and duration, already formatted as text                                                         |
| `notify_seq`                                            | Which notification this is in order                                                                               |
| `alert_url`                                             | Alert detail link                                                                                                 |
| `subscription_name`                                     | Subscription name, only on subscription notifications                                                             |
| `escalation_level`, `escalation_seq`, `escalation_name` | Escalated to which level, which reminder at that level, escalation policy name; only on escalation notifications  |
| `ci_name`                                               | Linked resource name, present only when a resource is linked                                                      |

Fields marked "only on …" do not exist in other notifications; guard them with `if` first, for example `{{ if .Payload.ci_name }}Resource: {{ .Payload.ci_name }}{{ end }}`.

An example Monitoring template:

```text
[{{ if eq .Severity 4 }}Fatal{{ else if eq .Severity 3 }}Critical{{ else if eq .Severity 2 }}Warning{{ else }}Info{{ end }}] {{ .Payload.rule_name }}
Value: {{ .Payload.value }}
First fired: {{ .Payload.first_fire_time }}, lasting {{ .Payload.duration }}
{{ range $k, $v := .Payload.labels }}{{ $k }} = {{ $v }}
{{ end }}Details: {{ .Payload.alert_url }}
```

When the route has aggregation on, one notification may merge several events; use `.Count` and `.Samples` to list them:

```text
{{ .Title }}
{{ if gt .Count 1 }}{{ .Count }} event(s):
{{ range .Samples }}- {{ .title }} ({{ fmtTime .create_time }})
{{ end }}{{ end }}
```

What happens with a faulty template: syntax errors, unknown functions and misspelled variable names (like `.Titel`) are rejected at save time. Referencing a payload field that does not exist is not an error; the position outputs placeholder text like `<no value>` (blank when the output format is HTML), so check field names against the real payload. Errors that only appear at execution make the dispatch fail to render — for example digging further into a missing field (`.Payload.host.ip` when the payload has no `host`), or referencing a `.Payload` field when the event has no payload at all. Such dispatches are not retried; they go straight to dead letters with a failure reason starting with `render:`. After fixing the template, replay from the dead-letter queue; the replay re-renders with the current template.

### Edit, disable and delete {#template-edit}

Editing needs the "Edit Template" permission; everything except the business can be changed, and the resulting business, event type and channel type combination must not duplicate another template. Every edit bumps the "Version" in the list. With "Enabled" off, the template is skipped when choosing, with the same effect as deletion but the content is kept. To confirm which template a notification actually used and what it rendered, expand the dispatch in [Dispatches](/notify/trace/dispatch) and read "Render template", "Rendered subject" and "Rendered body".

Deleting needs the "Delete Template" permission. After a template is deleted, such notifications fall back to the next template in the [selection order](#template-match); delivery history is unaffected.
