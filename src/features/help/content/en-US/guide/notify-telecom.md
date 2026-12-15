# SMS and voice call notifications

SMS and voice calls are two notification channel types, sent by a cloud provider (Alibaba Cloud, Tencent Cloud). This page covers what to prepare before connecting, how to configure the channel, who receives the messages, how to avoid repeated disturbance, and the voice-call callback, key-press acknowledgement and redial. For channel operations in general see [Channels and templates](notify-channel.md); for routes and subscriptions see [Routes, silences and subscriptions](notify-rule.md).

> [!WARNING]
> SMS and calls are billed per message and per call, and they disturb people directly. Before going live, read [Deduplication and rate limiting](#dedup) and [Cost and quotas](#cost), and run a [test](#test) to confirm.

## What to prepare before connecting {#prepare}

In mainland China, SMS and voice content is not whatever the platform writes: the signature and the templates must first be registered with the cloud provider and pass review before anything can be sent. All the platform does is fill variables into the registered template. So before connecting, finish the following in the provider console:

| What to prepare    | SMS           | Voice call    | Notes                                                                                                                  |
| ------------------ | ------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Enable the service | Yes           | Yes           | SMS and voice services are enabled separately                                                                          |
| SMS signature      | Yes           | No            | A signature approved by review, for example a company or product name                                                  |
| Template           | Yes           | Yes           | An approved SMS template, or a voice notification (text-to-speech) template; note the template code and variable names |
| Access key         | Yes           | Yes           | A dedicated sub-account with SMS and voice permissions only is recommended; do not use the primary account's key       |
| App ID             | Tencent Cloud | Tencent Cloud | The SdkAppId of each SMS and voice application in the Tencent Cloud console                                            |
| Outbound number    | No            | Optional      | Alibaba Cloud can sell a dedicated caller number; without one the shared number pool is used                           |

How you word the template is up to you; the platform does not restrict it, but keeping the variables few and short is recommended. For example the SMS template "Alert: ${title}, severity ${level}, please handle promptly" maps to two variables, `title` and `level`.

## Create an SMS or voice channel {#create}

Click "Create channel" in [Channels](/notify/channel) and choose "SMS" or "Voice call" as the "Channel type"; the "Create Channel" permission is required. The type and the "Provider" cannot be changed after creation; to switch, create a new channel.

### What to fill in for each provider {#provider}

| Field                             | Alibaba Cloud                                      | Tencent Cloud                                          |
| --------------------------------- | -------------------------------------------------- | ------------------------------------------------------ |
| Access key ID                     | "AccessKey ID", required                           | "SecretId", required                                   |
| "Provider secret"                 | AccessKey Secret, required                         | SecretKey, required                                    |
| "Region"                          | Optional                                           | Required, for example `ap-guangzhou`                   |
| "App ID"                          | Not present                                        | Required; the SdkAppId of the SMS or voice application |
| "SMS signature"                   | SMS channels only, required, at most 32 characters | Same as left                                           |
| "Template code"                   | SMS like `SMS_…`, voice like `TTS_…`               | Template ID                                            |
| "Caller number"                   | Voice channels only, optional                      | Not present                                            |
| How template variables are passed | By variable name                                   | In the order of the "Template variables" list          |

The access key ID, App ID and template code may contain only letters, digits, underscores, dots and hyphens, at most 64 characters.

The "Provider secret" is write-only; no page ever shows it again after saving. Leave it empty on edit to keep it; changing the access key ID requires entering the secret again, otherwise the form cannot be saved.

### Template variables {#params}

"Template variables" is a list; each row maps to one variable of the provider template, 16 rows at most:

| Column          | Description                                                                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Variable name" | Starts with a letter or underscore, letters, digits and underscores only, at most 32 characters, no duplicates. Alibaba Cloud requires an exact match with the template |
| "Value source"  | What goes into this variable, see the table below                                                                                                                       |
| "Max length"    | Values longer than this are cut; 0 to 500, 500 when empty. Providers limit variable length and overlong values are rejected, so follow the template's limit             |

Tencent Cloud passes values in list order; variable names are only labels, rows are reordered with the up and down arrows, and the order must match the positions of `{1}`, `{2}` in the template.

Value sources:

| Source           | What gets filled in                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Event title      | The event's title as-is                                                                                                 |
| Rendered subject | The subject rendered by the [notification template](notify-channel.md#template)                                         |
| Rendered body    | The body rendered by the notification template                                                                          |
| Severity         | The wording of the event severity                                                                                       |
| Event time       | When the event occurred                                                                                                 |
| Aggregated count | How many events an aggregated notification merged; 1 for a single event                                                 |
| Payload field    | A field of the event payload; fill a dot-separated path on the right, for example `labels.instance`, at most 8 segments |
| Fixed text       | The text filled in on the right, passed as-is                                                                           |

Whatever the source, the value is flattened to one line; line breaks and extra whitespace are removed. With "Rendered subject" or "Rendered body" you can create a dedicated template for the "SMS" and "Voice call" channel types in [Templates](/notify/rule/template) and keep the content short; the rendered result is plain text and only the variable's value, not the full outgoing text.

### Numbers and quotas {#limits}

| Field                         | Description                                                                                                | When empty       |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------- |
| "Default country code"        | Appended to numbers without an international prefix, 1 to 4 digits, no plus sign                           | 86               |
| "Daily limit"                 | Messages / calls this channel sends per day at most, counted per UTC day, 0 for unlimited, 1000000 at most | 1000             |
| "Min interval per number (s)" | The shortest gap between two notifications to the same number, 0 to 3600, 0 for unlimited                  | Voice 120, SMS 0 |
| "Hourly limit per number"     | How many times one number receives per hour at most, 0 to 1000, 0 for unlimited                            | Voice 10, SMS 30 |

What these do is in [Deduplication and rate limiting](#dedup). The channel's generic rate limiting can still be configured; it controls the sending rate and does not substitute for the count limits here.

### Voice-only configuration {#voice-config}

| Field                     | Description                                                                                                        | When empty            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------- |
| "Caller number"           | Alibaba Cloud only. An outbound number purchased from Alibaba Cloud                                                | Shared number pool    |
| "Play count"              | How many times the template is read out after the call connects, 1 to 3                                            | 2                     |
| "Acknowledge key"         | A single digit. Pressing it after answering acknowledges the alert, see [Acknowledge by key press](#ack)           | Off                   |
| "Redials when unanswered" | How many more times to call when the call is not answered, 0 to 3, see [Redials when unanswered](#redial)          | 0, no redial          |
| "Redial interval (s)"     | Appears once redial is on, 30 to 600                                                                               | 60                    |
| "Callback token"          | The credential the provider presents when reporting call results and key presses, see [Voice callbacks](#callback) | No callbacks accepted |

Turning on "Acknowledge key" or "Redials when unanswered" requires a "Callback token", because both depend on the provider reporting the call outcome back to the platform.

## Who receives them {#recipients}

SMS and calls go to phone numbers. Where the number comes from depends on whether the event carries its own recipients:

- The event names recipients (an alert rule's recipients, an alert subscription, an escalation notification, a workflow to-do): sent to the phone numbers in those users' profiles. Users without a number in the profile receive nothing, and the route's fixed recipients or subscribers are not substituted.
- The event names nobody: sent to the phone numbers among the route's "Fixed recipients", plus users who subscribed to this kind of event with "SMS" or "Voice call" on (the route needs "Add subscribers" on).

Phone numbers can be entered directly in the route's "Fixed recipients", with a plus sign and country code allowed — for example `+86` followed by an 11-digit number; numbers without a prefix are completed with the channel's "Default country code". When one route has both an email channel and an SMS channel, emails and phone numbers can be written together: the email channel takes only the emails, and the SMS and voice channels take only the phone numbers.

A user's phone number is filled in the profile of [Account Settings](/account/settings). The platform currently does not verify numbers with a code; a wrong number makes the notification go to someone else, so remind users to double-check.

In [Subscriptions](/notify/subscription), "SMS" and "Voice call" are one switch each with no target to fill in; the number always comes from the subscriber's profile.

## Deduplication and rate limiting {#dedup}

Repeated SMS messages and calls annoy more than missed ones, so these two channel types have three layers of protection before sending:

1. The same event, number and method is sent only once. Even with several SMS channels in one route, or the same number appearing in both fixed recipients and subscribers written differently (with or without country code, with or without plus sign), the number receives one SMS and one call. SMS and calls are counted separately: with both channel types configured, a number receives one SMS plus one call.
2. Between different events there is the "Min interval per number". Notifications arriving inside the interval are not sent.
3. The "Hourly limit per number" caps how many one number receives per hour.

The last two are counted together across all channels of the same type. Dispatches blocked by items 2 and 3 have the status "Skipped" with the reason in "Last error"; it is not a fault — no retry, no dead letter. The same event's own retries and redials are not subject to these two.

The channel's "Daily limit" is a different thing: it protects the wallet. Once the day's count reaches it, further dispatches go straight to dead letters and can be replayed the next day in [Dead Letters](/notify/trace/dlq), see [Replay dead letters](notify-rule.md#replay).

> [!NOTE]
> Route aggregation still applies and is especially useful for SMS and calls: with an "Aggregation window" on the route, a group of alerts merges into one notification, and the "Aggregated count" template variable holds the merged number. See [Aggregation and suppression](notify-rule.md#aggregate).

## Voice callbacks {#callback}

Whether a dialled call connected and which key was pressed can only be known through the provider calling the platform back. Without a callback the call still goes out, but the platform sees no outcome, and key-press acknowledgement and redial do not work.

### Configure the callback {#callback-setup}

1. In the voice channel form, click "Generate" next to "Callback token", or fill your own random string of 24 to 128 characters using letters, digits, hyphens and underscores only.
2. Save. On success the dialog shows the callback path with the token, of the form `/callback/v1/voice/<provider>/<channel ID>/<callback token>`. This is the only time the full address is visible — copy it on the spot.
3. Put the notification service's public domain in front of the path to get the full callback address, for example `https://ops.example.com/callback/v1/voice/…`. With the gateway shipped in the installation package, that domain is simply the platform's own address.
4. Enter the full address in the provider console as the "call receipt" and "key press callback" address of the voice service (the two providers name them slightly differently; both mean the push of call status and key presses).

The notification service's `/callback/v1/voice/` path must be reachable from the internet. The gateway shipped in the installation package already forwards it; when there is another reverse proxy, load balancer or WAF in front of the platform, an administrator has to allow it through, see the [Configuration reference](../ops/configuration.md) under Operations.

After saving, the channel form shows only the path without the token, with a note that the token can no longer be viewed.

> [!NOTE]
> The callback formats of the two providers follow their public documentation and have not been verified one by one with a real account. On first connection, use a [test](#test) to call yourself, then expand the dispatch in [Dispatches](/notify/trace/dispatch) and confirm that "Provider receipts" shows the call outcome; when it does not, first check that the callback address is reachable from the internet and that the token matches.

### Callback security {#callback-security}

The token inside the callback address is the only credential of this entry point: whoever holds the full address can forge call results and key presses.

- The token must be a random string; prefer "Generate" over a memorable word.
- The callback address must use https.
- The token sits in the path, and gateway and reverse proxy access logs record the full address. The gateway shipped in the installation package keeps no access log for this path; for any reverse proxy, load balancer or WAF in front of the platform, turn off access logging for this path as well, or tighten access to the logs.
- The full address goes only into the provider console — never into tickets, chats or documents.

When you suspect the token has leaked, or forgot it, rotate it like this: edit the channel, "Generate" a new token, save, and enter the new address from the dialog in the provider console. The old address stops working the moment you save; calls placed before you update the console have their receipts rejected, show no outcome, and trigger no acknowledgement or redial.

When callbacks are no longer needed, first turn off "Acknowledge key" and "Redials when unanswered", then turn on "Remove callback token" and save. The token cannot be removed while either of the two is on.

### Acknowledge by key press {#ack}

With an "Acknowledge key" configured, the person called answers and presses that digit, and the platform acknowledges the corresponding alert for them — the same effect as clicking "Acknowledge" on the page. The template's spoken content must itself say which key to press, for example "press 1 to acknowledge"; the platform does not add that sentence automatically.

A key press acknowledges only when all of the following hold:

- The called number maps to a platform user, that is, the call went to a phone number in someone's profile. Calls to numbers from the route's fixed recipients do not acknowledge on key press.
- That user is a recipient of this alert notification.
- The pressed key is the one configured on the channel.
- The key-press receipt is processed within 1 hour of reaching the platform. Receipts are normally processed immediately; a key press handled more than 1 hour later because of a backlog no longer acknowledges — by then the moment has passed.

Expand the dispatch in [Dispatches](/notify/trace/dispatch): "Provider receipts" shows which key was pressed, whether it triggered an acknowledgement, and the acknowledgement's outcome. When it did not acknowledge, the outcome states the reason.

### Redials when unanswered {#redial}

With "Redials when unanswered" above 0, calls with no answer, a busy line, a powered-off phone or out of coverage are dialled again after the "Redial interval", up to the configured count. Rejections, empty numbers and other failures are not redialled.

A redial belongs to the same event and is not subject to the "Min interval per number" or the hourly limit, but every call counts toward the channel's "Daily limit" and is billed.

Once someone has taken over the alert, notifications not yet sent are dropped: after the alert is acknowledged, transferred, closed or recovered, its calls not yet dialled (queued or awaiting redial) and its SMS messages not yet sent turn "Skipped". Calls already dialled are not hung up.

## Failures and retries {#retry}

SMS and voice dispatches retry the same number of times and with the same waits as other channels, see [Retries and dead letters](notify-rule.md#retry). The two channel types differ when the outcome of the send is uncertain:

| Case                                                                                           | SMS                          | Voice call                         |
| ---------------------------------------------------------------------------------------------- | ---------------------------- | ---------------------------------- |
| The request definitely did not go out (cannot reach the provider)                              | Automatic retry with backoff | Automatic retry with backoff       |
| The provider explicitly returned a retryable error (throttling, service busy, …)               | Automatic retry with backoff | Automatic retry with backoff       |
| The request went to the provider but no answer arrived (timeout, broken connection)            | Retries as usual             | No retry; straight to dead letters |
| A notification service instance died during the send                                           | Retries as usual             | No retry; straight to dead letters |
| The provider explicitly refused (wrong key, template or signature mismatch, invalid number, …) | No retry; dead letter        | No retry; dead letter              |

Voice calls do not retry automatically when it is uncertain whether the call went out, because it may already have; calling again would disturb twice. SMS retries as usual in the same situation: one extra message costs less than one missed.

When a voice dispatch goes to dead letters for this, the "Failure reason" is one of these two:

| Failure reason starts with                                    | Meaning                                                         |
| ------------------------------------------------------------- | --------------------------------------------------------------- |
| `call outcome unknown, not retried to avoid a duplicate call` | The outbound request reached the provider but no answer arrived |
| `lease expired mid-call; outcome unknown`                     | The sending instance responsible for the call died mid-call     |

On these two dead letters, first check the provider console's call records by number and time to confirm whether the call went out; when it really did not and the notification is still needed, replay it by hand in [Dead Letters](/notify/trace/dlq), see [Replay dead letters](notify-rule.md#replay). In these two cases the daily quota and the per-number interval and hourly count already consumed by the call are still counted and not returned. Replaying the same event is not subject to the minimum interval but still counts toward the hourly count and daily quota; when the alert was acknowledged, transferred, closed or recovered in the meantime, the replayed dispatch shows "Skipped".

## Testing {#test}

The "Test" action of the channel list works for SMS and voice channels too; the flow is in [Test a channel](notify-channel.md#test), with two differences:

- The test goes only to yourself: the dialog has no "Recipients" field, and the SMS or call goes to the phone number in your profile. When the profile has none the dialog prompts for it; fill it in [Account Settings](/account/settings) first.
- The test really sends an SMS or places a call, is billed, and counts toward the daily limit and the per-number rate limiting.

As with other channels, a test event is sent only when an enabled route points at the channel under test.

## Reading the results {#trace}

In [Dispatches](/notify/trace/dispatch), the "Recipient" of SMS and voice dispatches is a phone number. Expand a row:

- "Matched user": the platform user behind the number; present only on dispatches sent to a profile number.
- "Provider receipts": voice channels only; lists call outcomes over time (answered, no answer, busy, rejected, powered off or out of coverage, empty number, other failures), call duration, key presses, and the raw status returned by the provider.

Among the dispatch statuses, "Sent" means the provider accepted the send request — not that the SMS was delivered or the call connected; whether a call connected is in "Provider receipts". For "Skipped" see [Deduplication and rate limiting](#dedup) and [Redials when unanswered](#redial).

## Cost and quotas {#cost}

- Every SMS message and every call (redials and tests included) is billed by the provider; longer SMS messages are billed as several.
- Providers rate-limit on their own too — per minute, per hour and per day per number, for example — and sends past the limit fail into retries or dead letters. Set the platform's "Hourly limit per number" below the provider's limit.
- The "Daily limit" defaults to 1000 when empty. Estimate a sensible number from team size and alert volume; 0 (unlimited) is not recommended: it is the last line of cost protection when a bad rule causes an alert storm.
- Use a sub-account with SMS and voice permissions only for the access key, and set a spending alert with the provider.

## Known limitations {#limits-known}

- Phone numbers are not verified with a code; the platform cannot confirm a number belongs to the user who entered it.
- Alibaba Cloud voice notifications support mainland China numbers only; numbers from other regions fail.
- The callback formats of the two providers have not been verified with a real account; verify on first connection as described in [Configure the callback](#callback-setup).
- For SMS, only whether the provider accepted the request is known; the platform receives no delivery receipts for SMS.
- Template registration and signature review happen at the provider; templates cannot be created or edited inside the platform.

## FAQ {#faq}

### The dispatch shows "Sent" but nothing arrived {#faq-not-received}

"Sent" only means the provider accepted the request. Query the send records in the provider console by number first: common causes are a mistyped number, carrier blocking, content that tripped the provider's review, or blocking configured on the phone. For voice calls, check the call outcome in "Provider receipts".

### A dispatch went to dead letters over a template or signature problem {#faq-template}

Most often "Template code" or "SMS signature" disagrees with the provider, the "Template variables" names (Alibaba Cloud) or count and order (Tencent Cloud) do not match the template, or a variable value exceeds the length the provider allows. Fix the channel configuration and replay in [Dead Letters](/notify/trace/dlq).

### Someone did not get the call {#faq-no-call}

Check in order: whether the person's profile has a phone number; whether a dispatch carries their number; whether the dispatch is "Skipped" (rate limiting, or the alert already handled); whether it went to dead letters (daily limit reached, or an uncertain outcome that was not retried, see [Failures and retries](#retry)).

### The key was pressed but nothing was acknowledged {#faq-ack}

Look for a key-press record under "Provider receipts" of the dispatch. No record means the callback never reached the platform — check the callback address and token; a record without acknowledgement means the reason is in the outcome, compare it against the conditions in [Acknowledge by key press](#ack).
